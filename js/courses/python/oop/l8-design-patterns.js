// Python › OOP › 8. Design patterns and design principles, the Pythonic way. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'design-patterns',
  title: { en: 'Design patterns and SOLID principles, the Pythonic way', hi: 'Design patterns aur SOLID principles, Pythonic tareeke se' },
  blocks: [
    { en: `A **design pattern** is a proven, named solution to a problem that keeps coming up when designing programs. Knowing the names lets teams talk quickly ("use a strategy here", "this needs an adapter"), and interviewers for backend and SDE roles ask about them.

Many patterns were described for Java and C++. In Python several shrink to a few lines, because **functions are objects**, modules are natural singletons, and we have decorators, generators and duck typing.

| Pattern | Problem it solves | Pythonic form |
|---|---|---|
| **Strategy** | swap an algorithm at runtime | pass a **function** (or an object with one method) |
| **Factory** | choose which class to create from data | a **dict** name → class, or a \`@classmethod\` constructor |
| **Singleton** | exactly one shared object | a **module-level** object; \`__new__\` only if needed |
| **Observer** / event bus | notify many listeners when something happens | a list of **callbacks** |
| **Decorator** | add behaviour around a function/object | \`@decorator\` syntax, or a wrapper class |
| **Adapter** | make an incompatible class fit an interface | a small wrapper class |
| **Facade** | one simple entry point to a complex subsystem | a class/function hiding many steps |
| **Command** | turn actions into objects (undo, queues, logs) | objects with \`execute\`/\`undo\`, or functions |
| **State** | behaviour changes with an object's state | a state object/dict of handlers |
| **Builder** | create complex objects step by step | chained methods returning \`self\`, or keyword arguments |
| **Iterator** | walk through items one by one | generators with \`yield\` |
| **Template method** | fixed steps, some customisable | a base class method calling hooks overridden by subclasses |
| **Chain of responsibility** | pass a request through handlers | a list of functions (web **middleware**) |
| **Repository** | hide where data is stored | a class with \`add/get/list\`, swappable (memory ↔ database) |

**SOLID principles** (the five guidelines behind good class design):
- **S**ingle responsibility: a class should have one reason to change.
- **O**pen/closed: add new behaviour by adding code (a new strategy/subclass), not by editing working code.
- **L**iskov substitution: a subclass must work anywhere its parent is expected.
- **I**nterface segregation: many small interfaces beat one giant one.
- **D**ependency inversion: depend on abstractions; **pass dependencies in** (dependency injection) so they can be swapped, e.g. a fake payment gateway in tests.

And the most useful rule of all: **favour composition over inheritance** (an object *has* a helper rather than *is* a subclass of it).`,
      hi: `**Design pattern** programs design karte waqt baar-baar aane wali problem ka aazmaya hua, naam wala hal hai. Naam jaanne se teams jaldi baat kar paati hain ("yahan strategy use karo", "ise adapter chahiye"), aur backend aur SDE roles ke interviewers inke baare mein poochhte hain.

Kai patterns Java aur C++ ke liye likhe gaye the. Python mein kai kuch lines ke reh jaate hain, kyunki **functions objects hain**, modules natural singletons hain, aur hamare paas decorators, generators aur duck typing hai.

| Pattern | Kaunsi problem hal karta hai | Pythonic roop |
|---|---|---|
| **Strategy** | runtime par algorithm badalna | **function** bhejo (ya ek method wala object) |
| **Factory** | data se tay karna kaunsi class banani hai | naam → class wala **dict**, ya \`@classmethod\` constructor |
| **Singleton** | bilkul ek saanjha object | **module-level** object; zaroori ho tabhi \`__new__\` |
| **Observer** / event bus | kuch hone par kai sunne walon ko batana | **callbacks** ki list |
| **Decorator** | function/object ke aas-paas vyavhaar jodna | \`@decorator\` syntax, ya wrapper class |
| **Adapter** | alag class ko interface mein fit karna | chhoti wrapper class |
| **Facade** | jatil system ka ek saral darwaza | kai kadam chhupane wali class/function |
| **Command** | actions ko objects banana (undo, queues, logs) | \`execute\`/\`undo\` wale objects, ya functions |
| **State** | object ki state ke saath vyavhaar badalna | state object/handlers ka dict |
| **Builder** | jatil objects kadam-kadam banana | \`self\` lautane wale chained methods, ya keyword arguments |
| **Iterator** | items ek-ek karke dekhna | \`yield\` wale generators |
| **Template method** | fixed kadam, kuch badalne laayak | base class method jo subclasses ke override kiye hooks bulaye |
| **Chain of responsibility** | request ko handlers se guzaarna | functions ki list (web **middleware**) |
| **Repository** | data kahan rakha hai ye chhupana | \`add/get/list\` wali class, badli ja sakti hai (memory ↔ database) |

**SOLID principles** (achhe class design ke peeche paanch niyam):
- **S**ingle responsibility: class ke badalne ka ek hi kaaran ho.
- **O**pen/closed: naya vyavhaar code **jod** kar (nayi strategy/subclass), chalte code ko badal kar nahi.
- **L**iskov substitution: subclass har jagah chale jahan parent ki ummeed ho.
- **I**nterface segregation: ek bade interface se kai chhote behtar.
- **D**ependency inversion: abstractions par tiko; **dependencies andar bhejo** (dependency injection) taaki badli ja sakein, jaise tests mein nakli payment gateway.

Aur sabse kaam ka niyam: **inheritance se zyada composition** (object ek helper *rakhta hai*, uski subclass *nahi hai*).` },

    { h: { en: 'Strategy, factory, observer and singleton', hi: 'Strategy, factory, observer aur singleton' } },
    { title: { en: 'Four patterns in a shop', hi: 'Ek dukaan mein chaar patterns' },
      code: c`# Strategy: shipping rules are plain functions
def flat(amount):
    return 40

def free_above_500(amount):
    return 0 if amount >= 500 else 40

def by_weight(amount, kg=2):
    return 20 + 15 * kg

def checkout(amount, shipping=flat):
    return amount + shipping(amount)

print(checkout(450), checkout(600, free_above_500), checkout(600, by_weight))

# Factory: choose a class from a name
class PdfReport:
    def render(self, data): return f"PDF({len(data)} rows)"

class CsvReport:
    def render(self, data): return "\n".join(",".join(map(str, r)) for r in data)

REPORTS = {"pdf": PdfReport, "csv": CsvReport}

def make_report(kind):
    try:
        return REPORTS[kind]()
    except KeyError:
        raise ValueError(f"unknown report type: {kind}") from None

print(make_report("pdf").render([[1, 2], [3, 4]]))

# Observer: an order notifies everyone who subscribed
class Order:
    def __init__(self):
        self._listeners = []
    def subscribe(self, callback):
        self._listeners.append(callback)
    def place(self, item):
        for notify in self._listeners:
            notify(item)

log = []
order = Order()
order.subscribe(lambda item: log.append(f"SMS: {item} ordered"))
order.subscribe(lambda item: log.append(f"Stock -1 for {item}"))
order.place("kurta")
print(log)` },
    { how: { en: `- **Lines 2–14 (Strategy)** the shipping rule is a parameter. Adding a new rule means writing a new function, never touching \`checkout\` (open/closed principle) → 490 600 650.
- **Lines 17–31 (Factory)** the dict maps names (from a config file, URL or user choice) to classes, replacing a long if/elif. \`from None\` hides the KeyError behind a clearer error → PDF(2 rows).
- **Lines 34–49 (Observer)** \`Order\` doesn't know who is listening: SMS, stock, analytics… can be added without changing it. GUIs (button clicks), Django signals and JavaScript's \`addEventListener\` are all observers → ['SMS: kurta ordered', 'Stock -1 for kurta'].
- **Singleton in Python:** a module is imported only once, so a module-level object (\`settings = Settings()\` in settings.py) is already shared everywhere. You saw the \`__new__\` version in the previous lesson; use it rarely, since global state makes testing harder.`,
      hi: `- **Line 2–14 (Strategy)** shipping niyam ek parameter hai. Naya niyam matlab naya function likhna, \`checkout\` ko kabhi na chhoona (open/closed principle) → 490 600 650.
- **Line 17–31 (Factory)** dict naamon (config file, URL ya user ki pasand se) ko classes se jodta hai, lambi if/elif ki jagah. \`from None\` KeyError ko saaf error ke peeche chhupata hai → PDF(2 rows).
- **Line 34–49 (Observer)** \`Order\` nahi jaanta kaun sun raha hai: SMS, stock, analytics… use badle bina jode ja sakte hain. GUIs (button clicks), Django signals aur JavaScript ka \`addEventListener\` sab observers hain → ['SMS: kurta ordered', 'Stock -1 for kurta'].
- **Python mein Singleton:** module sirf ek baar import hota hai, isliye module-level object (settings.py mein \`settings = Settings()\`) pehle se har jagah share hota hai. \`__new__\` wala roop pichhle lesson mein dekha; kam use karo, kyunki global state testing mushkil banati hai.` } },

    { h: { en: 'Adapter, command with undo, and dependency injection', hi: 'Adapter, undo wala command, aur dependency injection' } },
    { title: { en: 'Wrapping, undoing and swapping parts', hi: 'Lapetna, undo karna aur hisse badalna' },
      code: c`# Adapter: an old SMS library with a different method name
class OldSmsLib:
    def send_text_message(self, number, body):
        return f"old-lib sent '{body}' to {number}"

class SmsAdapter:
    def __init__(self, lib):
        self.lib = lib
    def send(self, to, message):                 # the interface our app expects
        return self.lib.send_text_message(number=to, body=message)

print(SmsAdapter(OldSmsLib()).send("98xxxx", "OTP 4821"))

# Command with undo: a tiny text editor
class Editor:
    def __init__(self):
        self.text = ""
        self.history = []

    def run(self, command):
        command.execute(self)
        self.history.append(command)

    def undo(self):
        if self.history:
            self.history.pop().undo(self)

class Append:
    def __init__(self, s):
        self.s = s
    def execute(self, ed):
        ed.text += self.s
    def undo(self, ed):
        ed.text = ed.text[: -len(self.s)]

ed = Editor()
for word in ["Hello", " world", "!"]:
    ed.run(Append(word))
ed.undo()
print(repr(ed.text), len(ed.history))

# Dependency injection: pass the payment gateway in, so tests can use a fake
class Checkout:
    def __init__(self, gateway):
        self.gateway = gateway
    def pay(self, amount):
        return "paid" if self.gateway.charge(amount) else "failed"

class FakeGateway:
    def __init__(self, succeed):
        self.succeed, self.charged = succeed, []
    def charge(self, amount):
        self.charged.append(amount)
        return self.succeed

fake = FakeGateway(succeed=True)
print(Checkout(fake).pay(499), fake.charged, Checkout(FakeGateway(False)).pay(10))` },
    { how: { en: `- **Lines 2–12 (Adapter)** our app calls \`send(to, message)\`; the library has a different name and parameters. The adapter translates, so the rest of the app never knows → old-lib sent 'OTP 4821' to 98xxxx. Used when switching SMS/payment/email providers.
- **Lines 15–39 (Command)** every action is an object that knows how to \`execute\` and \`undo\` itself. The editor keeps a **history** stack, so undo pops the last command → 'Hello world' 2. The same idea powers undo/redo in editors, database migrations (up/down) and job queues.
- **Lines 42–56 (Dependency injection)** \`Checkout\` doesn't create a real gateway itself; it receives one. In production pass the real Razorpay/Stripe client; in tests pass a fake that records calls → paid [499] failed. This is the "D" in SOLID and what makes code testable.`,
      hi: `- **Line 2–12 (Adapter)** hamari app \`send(to, message)\` bulati hai; library ka naam aur parameters alag hain. Adapter anuvaad karta hai, isliye baaki app ko kabhi pata nahi chalta → old-lib sent 'OTP 4821' to 98xxxx. SMS/payment/email providers badalne par use hota hai.
- **Line 15–39 (Command)** har action ek object hai jo khud ko \`execute\` aur \`undo\` karna jaanta hai. Editor **history** stack rakhta hai, isliye undo aakhri command nikaalta hai → 'Hello world' 2. Yahi vichaar editors ke undo/redo, database migrations (up/down) aur job queues chalata hai.
- **Line 42–56 (Dependency injection)** \`Checkout\` khud asli gateway nahi banata; use ek milta hai. Production mein asli Razorpay/Stripe client do; tests mein calls record karne wala nakli do → paid [499] failed. Ye SOLID ka "D" hai aur yahi code ko testable banata hai.` } },

    { h: { en: 'Template method, state, builder and middleware', hi: 'Template method, state, builder aur middleware' } },
    { title: { en: 'Four more patterns you\'ll meet in frameworks', hi: 'Frameworks mein milne wale chaar aur patterns' },
      code: c`# Template method: fixed steps, customisable parts
class DataImporter:
    def run(self, raw):
        rows = self.parse(raw)
        rows = [r for r in rows if self.is_valid(r)]
        return self.save(rows)
    def is_valid(self, row):                 # default hook
        return bool(row)
    def save(self, rows):
        return f"saved {len(rows)} rows"

class CsvImporter(DataImporter):
    def parse(self, raw):
        return [line.split(",") for line in raw.splitlines()]
    def is_valid(self, row):
        return len(row) == 2

print(CsvImporter().run("a,1\nbad\nb,2"))

# State: allowed actions depend on the current state
TRANSITIONS = {
    "pending": {"pay": "paid", "cancel": "cancelled"},
    "paid": {"ship": "shipped", "refund": "refunded"},
    "shipped": {"deliver": "delivered"},
}

def next_state(state, action):
    try:
        return TRANSITIONS[state][action]
    except KeyError:
        raise ValueError(f"cannot {action} when {state}") from None

s = "pending"
for action in ["pay", "ship", "deliver"]:
    s = next_state(s, action)
print(s)
try:
    next_state("pending", "ship")
except ValueError as e:
    print(e)

# Builder: chained methods that return self
class QueryBuilder:
    def __init__(self, table):
        self.table, self.wheres, self.order = table, [], ""
    def where(self, cond):
        self.wheres.append(cond)
        return self
    def order_by(self, col):
        self.order = f" ORDER BY {col}"
        return self
    def build(self):
        where = f" WHERE {' AND '.join(self.wheres)}" if self.wheres else ""
        return f"SELECT * FROM {self.table}{where}{self.order}"

print(QueryBuilder("students").where("marks > 80").where("city = ?").order_by("name").build())

# Chain of responsibility: web middleware
def auth(request, next_handler):
    if not request.get("user"):
        return "401 login required"
    return next_handler(request)

def logger(request, next_handler):
    request.setdefault("log", []).append(request["path"])
    return next_handler(request)

def view(request):
    return f"200 hello {request['user']}"

def build_chain(middlewares, final):
    handler = final
    for mw in reversed(middlewares):
        handler = (lambda mw, nxt: lambda req: mw(req, nxt))(mw, handler)
    return handler

app = build_chain([logger, auth], view)
print(app({"path": "/home", "user": "asha"}), app({"path": "/admin"}))` },
    { how: { en: `- **Lines 2–18 (Template method)** \`run\` fixes the order of steps; subclasses fill in \`parse\` and may override the \`is_valid\` hook → saved 2 rows. Django's class-based views and unittest's \`setUp\`/\`tearDown\` work like this.
- **Lines 21–40 (State)** the allowed actions are data, not scattered if-statements; invalid moves raise errors → delivered, then cannot ship when pending. (The match/case lesson built a traffic light the same way.)
- **Lines 43–56 (Builder)** each method returns \`self\`, so calls chain into a readable sentence → SELECT * FROM students WHERE marks > 80 AND city = ? ORDER BY name. pandas method chaining and SQLAlchemy queries use this style. (In Python, keyword arguments often replace builders for simple objects.)
- **Lines 59–77 (Chain of responsibility)** each middleware can handle the request itself (auth returns 401) or pass it on with \`next_handler\`. \`build_chain\` wraps them from the inside out → 200 hello asha 401 login required. Django and FastAPI middleware, and Express in JavaScript, follow this pattern.`,
      hi: `- **Line 2–18 (Template method)** \`run\` kadamon ka kram tay karta hai; subclasses \`parse\` bharti hain aur \`is_valid\` hook override kar sakti hain → saved 2 rows. Django ke class-based views aur unittest ke \`setUp\`/\`tearDown\` aise kaam karte hain.
- **Line 21–40 (State)** allowed actions data hain, bikhre if-statements nahi; galat chaal par errors → delivered, phir cannot ship when pending. (match/case lesson ne traffic light aise hi banayi thi.)
- **Line 43–56 (Builder)** har method \`self\` lautata hai, isliye calls padhne laayak vaakya mein judti hain → SELECT * FROM students WHERE marks > 80 AND city = ? ORDER BY name. pandas method chaining aur SQLAlchemy queries ye style use karte hain. (Python mein saadhe objects ke liye keyword arguments aksar builders ki jagah le lete hain.)
- **Line 59–77 (Chain of responsibility)** har middleware request khud sambhal sakta hai (auth 401 lautata hai) ya \`next_handler\` se aage bhej sakta hai. \`build_chain\` unhe andar se bahar lapet-ta hai → 200 hello asha 401 login required. Django aur FastAPI middleware, aur JavaScript ka Express, ye pattern follow karte hain.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'You want to add a new discount rule without editing the checkout function. Which pattern?', hi: 'Checkout function badle bina naya discount niyam jodna hai. Kaunsa pattern?' }, options: ['Strategy', 'Singleton', 'Adapter'], answer: 0, why: { en: 'Pass the rule in as a function.', hi: 'Niyam function ki tarah bhejo.' } },
      { q: { en: 'Your app expects `send(to, msg)` but a new library has `dispatch(phone, text)`. Which pattern?', hi: 'App `send(to, msg)` chahti hai par nayi library mein `dispatch(phone, text)` hai. Kaunsa pattern?' }, options: ['Adapter', 'Observer', 'Builder'], answer: 0, why: { en: 'Wrap and translate.', hi: 'Lapeto aur anuvaad karo.' } },
      { q: { en: 'Which pattern makes undo easy?', hi: 'Kaunsa pattern undo aasaan banata hai?' }, options: ['Command', 'Factory', 'Facade'], answer: 0, why: { en: 'Each action knows how to undo itself.', hi: 'Har action khud ko undo karna jaanta hai.' } },
      { q: { en: 'Why pass a payment gateway into `Checkout(gateway)` instead of creating it inside?', hi: '`Checkout(gateway)` mein gateway andar banane ki jagah bhejna kyun?' }, options: [{ en: 'So it can be swapped (e.g. a fake in tests)', hi: 'Taaki badla ja sake (jaise tests mein nakli)' }, { en: 'It runs faster', hi: 'Tez chalta hai' }, { en: 'Python requires it', hi: 'Python iski maang karta hai' }], answer: 0, why: { en: 'Dependency injection.', hi: 'Dependency injection.' } },
      { q: { en: 'What does "composition over inheritance" mean?', hi: '"Composition over inheritance" ka matlab?' }, options: [{ en: 'Prefer objects that contain helpers over deep subclass trees', hi: 'Gehre subclass pedon se behtar helpers rakhne wale objects' }, { en: 'Never use classes', hi: 'Classes kabhi mat use karo' }, { en: 'Always use multiple inheritance', hi: 'Hamesha multiple inheritance' }], answer: 0, why: { en: 'Has-a instead of is-a.', hi: 'Is-a ki jagah has-a.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Strategy: write discount functions `no_discount(total)`, `festival(total)` (10% off) and `coupon_100(total)` (₹100 off, never below 0), and `final_price(total, strategy=no_discount)` returning the rounded (2) result.', hi: 'Strategy: discount functions `no_discount(total)`, `festival(total)` (10% kam) aur `coupon_100(total)` (₹100 kam, 0 se neeche kabhi nahi), aur `final_price(total, strategy=no_discount)` likho jo round (2) result lautaye.' }, starter: 'def final_price(total, strategy=None):\n    pass\n',
      test: c`assert final_price(999) == 999 and final_price(999, festival) == 899.1 and final_price(80, coupon_100) == 0 and final_price(500, coupon_100) == 400
assert final_price(1000, lambda t: t / 2) == 500`, solution: 'def no_discount(total):\n    return total\n\ndef festival(total):\n    return total * 0.9\n\ndef coupon_100(total):\n    return max(0, total - 100)\n\ndef final_price(total, strategy=no_discount):\n    return round(strategy(total), 2)' } },
    { exercise: { task: { en: 'Sorting strategies: `sort_products(products, by)` where `by` is "price", "rating" (highest first) or "name"; use a dict of key functions (and a reverse flag) instead of if/elif. Unknown → ValueError.', hi: 'Sorting strategies: `sort_products(products, by)` jahan `by` "price", "rating" (sabse zyada pehle) ya "name" ho; if/elif ki jagah key functions (aur reverse flag) ka dict use karo. Anjaan → ValueError.' }, starter: 'def sort_products(products, by):\n    pass\n',
      test: c`import linecache
assert "elif" not in "".join(linecache.getlines("main.py"))
ps = [{"name": "pen", "price": 10, "rating": 4.1}, {"name": "bag", "price": 500, "rating": 4.8}, {"name": "cap", "price": 150, "rating": 3.9}]
assert [p["name"] for p in sort_products(ps, "price")] == ["pen", "cap", "bag"] and [p["name"] for p in sort_products(ps, "rating")] == ["bag", "pen", "cap"] and [p["name"] for p in sort_products(ps, "name")] == ["bag", "cap", "pen"]
try:
    sort_products(ps, "colour"); ok = False
except ValueError:
    ok = True
assert ok`, solution: 'SORTS = {\n    "price": (lambda p: p["price"], False),\n    "rating": (lambda p: p["rating"], True),\n    "name": (lambda p: p["name"], False),\n}\n\ndef sort_products(products, by):\n    if by not in SORTS:\n        raise ValueError(f"cannot sort by {by}")\n    key, reverse = SORTS[by]\n    return sorted(products, key=key, reverse=reverse)' } },
    { exercise: { task: { en: 'Factory with a registration decorator: `@register("upi")` adds a payment class to `METHODS`; `create_payment(kind, amount)` builds it (unknown → ValueError). Register classes `Upi` and `Card` whose `pay()` returns "UPI ₹<amount>" / "Card ₹<amount>".', hi: 'Registration decorator wala factory: `@register("upi")` payment class ko `METHODS` mein jode; `create_payment(kind, amount)` use banaye (anjaan → ValueError). Classes `Upi` aur `Card` register karo jinka `pay()` "UPI ₹<amount>" / "Card ₹<amount>" lautaye.' }, starter: 'METHODS = {}\n\ndef register(kind):\n    pass\n\ndef create_payment(kind, amount):\n    pass\n',
      test: c`assert create_payment("upi", 250).pay() == "UPI ₹250" and create_payment("card", 99).pay() == "Card ₹99" and set(METHODS) == {"upi", "card"}
try:
    create_payment("cash", 1); ok = False
except ValueError:
    ok = True
assert ok`, solution: 'METHODS = {}\n\ndef register(kind):\n    def decorator(cls):\n        METHODS[kind] = cls\n        return cls\n    return decorator\n\n@register("upi")\nclass Upi:\n    def __init__(self, amount):\n        self.amount = amount\n    def pay(self):\n        return f"UPI ₹{self.amount}"\n\n@register("card")\nclass Card:\n    def __init__(self, amount):\n        self.amount = amount\n    def pay(self):\n        return f"Card ₹{self.amount}"\n\ndef create_payment(kind, amount):\n    if kind not in METHODS:\n        raise ValueError(f"unknown payment method: {kind}")\n    return METHODS[kind](amount)' } },
    { exercise: { task: { en: 'Alternative constructors (factory methods): class `Student(name, marks)` with `@classmethod`s `from_csv("Asha,91")` and `from_dict({"name": ..., "marks": ...})`.', hi: 'Vaikalpik constructors (factory methods): class `Student(name, marks)` jisme `@classmethod` `from_csv("Asha,91")` aur `from_dict({"name": ..., "marks": ...})` hon.' }, starter: 'class Student:\n    def __init__(self, name, marks):\n        self.name, self.marks = name, marks\n',
      test: c`a = Student.from_csv("Asha,91"); b = Student.from_dict({"name": "Ravi", "marks": 78})
assert (a.name, a.marks, b.name, b.marks) == ("Asha", 91, "Ravi", 78) and type(a) is Student
class Topper(Student):
    pass
assert type(Topper.from_csv("Meena,99")) is Topper`, solution: 'class Student:\n    def __init__(self, name, marks):\n        self.name, self.marks = name, marks\n\n    @classmethod\n    def from_csv(cls, line):\n        name, marks = line.split(",")\n        return cls(name.strip(), int(marks))\n\n    @classmethod\n    def from_dict(cls, d):\n        return cls(d["name"], d["marks"])' } },
    { exercise: { task: { en: 'Event bus (observer): class `EventBus` with `on(event, handler)`, `off(event, handler)` and `emit(event, *args)` which calls every handler of that event in order and returns the list of their results.', hi: 'Event bus (observer): class `EventBus` jisme `on(event, handler)`, `off(event, handler)` aur `emit(event, *args)` ho jo us event ke har handler ko kram se bulaye aur unke results ki list lautaye.' }, starter: 'class EventBus:\n    def __init__(self):\n        pass\n',
      test: c`bus = EventBus()
h1 = lambda name: f"welcome {name}"
h2 = lambda name: f"email {name}"
bus.on("signup", h1); bus.on("signup", h2)
assert bus.emit("signup", "Asha") == ["welcome Asha", "email Asha"] and bus.emit("login", "x") == []
bus.off("signup", h1)
assert bus.emit("signup", "Ravi") == ["email Ravi"]`, solution: 'from collections import defaultdict\n\nclass EventBus:\n    def __init__(self):\n        self.handlers = defaultdict(list)\n\n    def on(self, event, handler):\n        self.handlers[event].append(handler)\n\n    def off(self, event, handler):\n        self.handlers[event].remove(handler)\n\n    def emit(self, event, *args):\n        return [h(*args) for h in self.handlers.get(event, [])]' } },
    { exercise: { task: { en: 'Price alerts: `Stock(symbol, price)` has `watch(callback, above)` and a `price` property; setting a new price calls every callback whose threshold the new price crosses upward (old ≤ above < new) with `(symbol, new_price)`.', hi: 'Price alerts: `Stock(symbol, price)` mein `watch(callback, above)` aur `price` property ho; naya price set karne par har us callback ko `(symbol, new_price)` ke saath bulao jiski seema naya price upar paar kare (old ≤ above < new).' }, starter: 'class Stock:\n    def __init__(self, symbol, price):\n        pass\n',
      test: c`alerts = []
s = Stock("TCS", 3900)
s.watch(lambda sym, p: alerts.append((sym, p, "4000")), above=4000)
s.watch(lambda sym, p: alerts.append((sym, p, "4100")), above=4100)
s.price = 3950; s.price = 4050; s.price = 3990; s.price = 4200
assert alerts == [("TCS", 4050, "4000"), ("TCS", 4200, "4000"), ("TCS", 4200, "4100")] and s.price == 4200`, solution: 'class Stock:\n    def __init__(self, symbol, price):\n        self.symbol = symbol\n        self._price = price\n        self._watchers = []\n\n    def watch(self, callback, above):\n        self._watchers.append((callback, above))\n\n    @property\n    def price(self):\n        return self._price\n\n    @price.setter\n    def price(self, new):\n        old, self._price = self._price, new\n        for callback, above in self._watchers:\n            if old <= above < new:\n                callback(self.symbol, new)' } },
    { exercise: { task: { en: 'Adapter: our app uses `notifier.send(to, message)`. Write `EmailAdapter(client)` for a library client that only has `deliver_mail(address=..., subject=..., text=...)`, using the first 20 characters of the message as the subject.', hi: 'Adapter: hamari app `notifier.send(to, message)` use karti hai. Library client ke liye `EmailAdapter(client)` likho jiske paas sirf `deliver_mail(address=..., subject=..., text=...)` hai, message ke pehle 20 characters ko subject banaate hue.' }, starter: 'class EmailAdapter:\n    pass\n',
      test: c`class FakeMailClient:
    def __init__(self): self.sent = []
    def deliver_mail(self, address, subject, text):
        self.sent.append((address, subject, text)); return True
client = FakeMailClient()
n = EmailAdapter(client)
assert n.send("a@x.in", "Your class starts at 5 pm today") is True
assert client.sent == [("a@x.in", "Your class starts at", "Your class starts at 5 pm today")]`, solution: 'class EmailAdapter:\n    def __init__(self, client):\n        self.client = client\n\n    def send(self, to, message):\n        return self.client.deliver_mail(address=to, subject=message[:20], text=message)' } },
    { exercise: { task: { en: 'Facade: `place_order(cart, inventory, payments)` hides three steps: check every item is in stock (`inventory[item] >= qty`, else return "out of stock: <item>"), charge `payments.charge(total)` using `PRICES` (False → "payment failed"), then reduce stock and return "order placed: ₹<total>".', hi: 'Facade: `place_order(cart, inventory, payments)` teen kadam chhupaye: har item stock mein ho (`inventory[item] >= qty`, warna "out of stock: <item>"), `PRICES` se `payments.charge(total)` (False → "payment failed"), phir stock ghatao aur "order placed: ₹<total>" lautao.' }, starter: 'PRICES = {"pen": 10, "book": 250, "bag": 700}\n\ndef place_order(cart, inventory, payments):\n    pass\n',
      test: c`class Pay:
    def __init__(self, ok): self.ok, self.calls = ok, []
    def charge(self, amount): self.calls.append(amount); return self.ok
inv = {"pen": 5, "book": 1, "bag": 0}
assert place_order({"pen": 2, "book": 1}, inv, Pay(True)) == "order placed: ₹270" and inv == {"pen": 3, "book": 0, "bag": 0}
p = Pay(True)
assert place_order({"bag": 1}, inv, p) == "out of stock: bag" and p.calls == []
assert place_order({"pen": 1}, inv, Pay(False)) == "payment failed" and inv["pen"] == 3`, solution: 'PRICES = {"pen": 10, "book": 250, "bag": 700}\n\ndef place_order(cart, inventory, payments):\n    for item, qty in cart.items():\n        if inventory.get(item, 0) < qty:\n            return f"out of stock: {item}"\n    total = sum(PRICES[item] * qty for item, qty in cart.items())\n    if not payments.charge(total):\n        return "payment failed"\n    for item, qty in cart.items():\n        inventory[item] -= qty\n    return f"order placed: ₹{total}"' } },
    { exercise: { task: { en: 'Command with undo for a bank account: classes `Deposit(amount)` and `Withdraw(amount)` with `execute(acc)`/`undo(acc)`, and `Account` with `balance`, `run(cmd)` (keeps history) and `undo()`. A withdraw larger than the balance raises ValueError and is not added to history.', hi: 'Bank account ke liye undo wala command: classes `Deposit(amount)` aur `Withdraw(amount)` jinme `execute(acc)`/`undo(acc)` ho, aur `Account` jisme `balance`, `run(cmd)` (history rakhe) aur `undo()`. Balance se bada withdraw ValueError de aur history mein na jaaye.' }, starter: 'class Account:\n    def __init__(self):\n        self.balance = 0\n',
      test: c`a = Account()
a.run(Deposit(500)); a.run(Withdraw(200))
assert a.balance == 300
try:
    a.run(Withdraw(1000)); ok = False
except ValueError:
    ok = True
assert ok and a.balance == 300
a.undo(); assert a.balance == 500
a.undo(); assert a.balance == 0
a.undo(); assert a.balance == 0`, solution: 'class Account:\n    def __init__(self):\n        self.balance = 0\n        self.history = []\n\n    def run(self, cmd):\n        cmd.execute(self)\n        self.history.append(cmd)\n\n    def undo(self):\n        if self.history:\n            self.history.pop().undo(self)\n\nclass Deposit:\n    def __init__(self, amount):\n        self.amount = amount\n    def execute(self, acc):\n        acc.balance += self.amount\n    def undo(self, acc):\n        acc.balance -= self.amount\n\nclass Withdraw:\n    def __init__(self, amount):\n        self.amount = amount\n    def execute(self, acc):\n        if self.amount > acc.balance:\n            raise ValueError("insufficient balance")\n        acc.balance -= self.amount\n    def undo(self, acc):\n        acc.balance += self.amount' } },
    { exercise: { task: { en: 'State machine for an exam application: states "draft" → submit → "submitted" → approve → "approved" or reject → "rejected"; "rejected" → edit → "draft". Write class `Application` with `state` and `do(action)` that changes state or raises ValueError("cannot <action> in <state>"). Keep the rules in a dict.', hi: 'Exam application ki state machine: states "draft" → submit → "submitted" → approve → "approved" ya reject → "rejected"; "rejected" → edit → "draft". Class `Application` likho jisme `state` aur `do(action)` ho jo state badle ya ValueError("cannot <action> in <state>") raise kare. Niyam dict mein rakho.' }, starter: 'class Application:\n    pass\n',
      test: c`a = Application()
assert a.state == "draft"
for act in ["submit", "reject", "edit", "submit", "approve"]:
    a.do(act)
assert a.state == "approved"
try:
    a.do("edit"); ok = False
except ValueError as e:
    ok = str(e) == "cannot edit in approved"
assert ok`, solution: 'RULES = {\n    "draft": {"submit": "submitted"},\n    "submitted": {"approve": "approved", "reject": "rejected"},\n    "rejected": {"edit": "draft"},\n    "approved": {},\n}\n\nclass Application:\n    def __init__(self):\n        self.state = "draft"\n\n    def do(self, action):\n        if action not in RULES[self.state]:\n            raise ValueError(f"cannot {action} in {self.state}")\n        self.state = RULES[self.state][action]' } },
    { exercise: { task: { en: 'Builder: class `PizzaBuilder` with chainable `size(s)`, `add(topping)` (no duplicates, keep order) and `extra_cheese()`, and `build()` returning a dict `{"size": ..., "toppings": [...], "cheese": "extra" or "normal"}`. Default size "medium".', hi: 'Builder: class `PizzaBuilder` jisme chain hone wale `size(s)`, `add(topping)` (duplicates nahi, kram wahi) aur `extra_cheese()`, aur `build()` jo dict `{"size": ..., "toppings": [...], "cheese": "extra" ya "normal"}` lautaye. Default size "medium".' }, starter: 'class PizzaBuilder:\n    pass\n',
      test: c`p = PizzaBuilder().size("large").add("onion").add("paneer").add("onion").extra_cheese().build()
assert p == {"size": "large", "toppings": ["onion", "paneer"], "cheese": "extra"} and PizzaBuilder().build() == {"size": "medium", "toppings": [], "cheese": "normal"}`, solution: 'class PizzaBuilder:\n    def __init__(self):\n        self._size = "medium"\n        self._toppings = []\n        self._cheese = "normal"\n\n    def size(self, s):\n        self._size = s\n        return self\n\n    def add(self, topping):\n        if topping not in self._toppings:\n            self._toppings.append(topping)\n        return self\n\n    def extra_cheese(self):\n        self._cheese = "extra"\n        return self\n\n    def build(self):\n        return {"size": self._size, "toppings": list(self._toppings), "cheese": self._cheese}' } },
    { exercise: { task: { en: 'Template method: base class `Report` has `generate(data)` = `self.header() + "\\n" + "\\n".join(self.row(x) for x in data) + "\\n" + self.footer(data)`, with default `header()` = "REPORT" and `footer(data)` = f"{len(data)} items". Write subclass `MarksReport` overriding `row(x)` → "name: marks" (x is a tuple) and `footer` → "average: <avg rounded 1>".', hi: 'Template method: base class `Report` mein `generate(data)` = `self.header() + "\\n" + "\\n".join(self.row(x) for x in data) + "\\n" + self.footer(data)`, default `header()` = "REPORT" aur `footer(data)` = f"{len(data)} items". Subclass `MarksReport` likho jo `row(x)` → "name: marks" (x tuple hai) aur `footer` → "average: <avg 1 round>" override kare.' }, starter: 'class Report:\n    pass\n\nclass MarksReport(Report):\n    pass\n',
      test: c`data = [("Asha", 91), ("Ravi", 78)]
assert MarksReport().generate(data) == "REPORT\nAsha: 91\nRavi: 78\naverage: 84.5"
class Plain(Report):
    def row(self, x): return str(x)
assert Plain().generate([1, 2]) == "REPORT\n1\n2\n2 items"`, solution: 'class Report:\n    def generate(self, data):\n        return self.header() + "\\n" + "\\n".join(self.row(x) for x in data) + "\\n" + self.footer(data)\n\n    def header(self):\n        return "REPORT"\n\n    def footer(self, data):\n        return f"{len(data)} items"\n\nclass MarksReport(Report):\n    def row(self, x):\n        name, marks = x\n        return f"{name}: {marks}"\n\n    def footer(self, data):\n        return f"average: {round(sum(m for _, m in data) / len(data), 1)}"' } },
    { exercise: { task: { en: 'Middleware chain: write `chain(*handlers)` returning a function `process(request)` that passes the request dict through each handler in order; a handler returns the (possibly changed) request to continue, or a **string** to stop and respond. If all continue, return "200 OK".', hi: 'Middleware chain: `chain(*handlers)` likho jo function `process(request)` lautaye jo request dict ko har handler se kram mein guzaare; handler aage badhne ke liye (shaayad badli) request lautata hai, ya rukne aur jawab dene ke liye **string**. Sab aage badhein to "200 OK".' }, starter: 'def chain(*handlers):\n    pass\n',
      test: c`def add_time(req):
    req["time"] = 1; return req
def need_login(req):
    return req if req.get("user") else "401"
def block_bad_ip(req):
    return "403" if req.get("ip") == "6.6.6.6" else req
app = chain(add_time, block_bad_ip, need_login)
assert app({"user": "asha", "ip": "1.1.1.1"}) == "200 OK" and app({"ip": "1.1.1.1"}) == "401" and app({"user": "x", "ip": "6.6.6.6"}) == "403"`, solution: 'def chain(*handlers):\n    def process(request):\n        for handler in handlers:\n            result = handler(request)\n            if isinstance(result, str):\n                return result\n            request = result\n        return "200 OK"\n    return process' } },
    { exercise: { task: { en: 'Repository + dependency injection: write `InMemoryStudentRepo` with `add(name, marks)` (returns a new id 1, 2, …), `get(id)` (None if missing) and `top(n)` (names sorted by marks, highest first). Then `ReportService(repo)` with `toppers(n)` returning "1. Name (marks)" lines, using only the repo methods.', hi: 'Repository + dependency injection: `InMemoryStudentRepo` likho jisme `add(name, marks)` (nayi id 1, 2, … lautaye), `get(id)` (na ho to None) aur `top(n)` (marks ke hisaab se naam, sabse zyada pehle). Phir `ReportService(repo)` jiska `toppers(n)` "1. Name (marks)" lines lautaye, sirf repo methods use karke.' }, starter: 'class InMemoryStudentRepo:\n    pass\n\nclass ReportService:\n    pass\n',
      test: c`repo = InMemoryStudentRepo()
ids = [repo.add(n, m) for n, m in [("Asha", 91), ("Ravi", 78), ("Meena", 95)]]
assert ids == [1, 2, 3] and repo.get(2) == ("Ravi", 78) and repo.get(9) is None
assert ReportService(repo).toppers(2) == ["1. Meena (95)", "2. Asha (91)"]
class FakeRepo:
    def top(self, n): return [("X", 1)][:n]
    def get(self, i): return None
assert ReportService(FakeRepo()).toppers(5) == ["1. X (1)"]`, solution: 'class InMemoryStudentRepo:\n    def __init__(self):\n        self._rows = {}\n        self._next = 1\n\n    def add(self, name, marks):\n        sid = self._next\n        self._rows[sid] = (name, marks)\n        self._next += 1\n        return sid\n\n    def get(self, sid):\n        return self._rows.get(sid)\n\n    def top(self, n):\n        return sorted(self._rows.values(), key=lambda r: -r[1])[:n]\n\nclass ReportService:\n    def __init__(self, repo):\n        self.repo = repo\n\n    def toppers(self, n):\n        return [f"{i}. {name} ({marks})" for i, (name, marks) in enumerate(self.repo.top(n), 1)]' } },
    { exercise: { task: { en: 'Composition over inheritance: instead of subclasses like `LoggedDatabaseCachedRepo`, write `Repo` that **has** optional `cache` (a dict) and `logger` (a list) passed in. `get(key)` reads from `self.data`, uses the cache if given (checking it first and filling it), and appends "get <key>" to the logger if given.', hi: 'Inheritance se zyada composition: `LoggedDatabaseCachedRepo` jaisi subclasses ki jagah `Repo` likho jiske **paas** optional `cache` (dict) aur `logger` (list) bheje gaye hon. `get(key)` `self.data` se padhe, cache diya ho to use kare (pehle jaanche aur bhare), aur logger diya ho to "get <key>" jode.' }, starter: 'class Repo:\n    def __init__(self, data, cache=None, logger=None):\n        pass\n',
      test: c`data = {"a": 1, "b": 2}
plain = Repo(data)
assert plain.get("a") == 1
cache, log = {}, []
r = Repo(data, cache=cache, logger=log)
assert r.get("b") == 2 and cache == {"b": 2}
data["b"] = 99
assert r.get("b") == 2 and plain.get("b") == 99 and log == ["get b", "get b"]`, solution: 'class Repo:\n    def __init__(self, data, cache=None, logger=None):\n        self.data = data\n        self.cache = cache\n        self.logger = logger\n\n    def get(self, key):\n        if self.logger is not None:\n            self.logger.append(f"get {key}")\n        if self.cache is not None:\n            if key not in self.cache:\n                self.cache[key] = self.data[key]\n            return self.cache[key]\n        return self.data[key]' } },
  ],
};
