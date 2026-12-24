// DSA › Chapter 0 › Classes and objects: just enough to build nodes, linked lists and stacks.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

const NODE = c`class Node:
    def __init__(self, value):
        self.value = value
        self.next = None
`;

export default lesson('zero-classes', '0.17 Classes: build your own kind of object', '0.17 Classes: apni tarah ka object banao',
  p(`So far you used types that Python gives you: numbers, lists, dicts. For linked lists and trees we need a new kind of thing, a **node**: a small box that holds a value **and** a link to another box. With a **class** you create such a type yourself.

- The **class** is the plan (like the drawing of a house).
- An **object** is one thing built from the plan (one real house). You can build as many as you like.
- **Attributes** are the data inside an object: \`box.value\`.
- **Methods** are functions that belong to the object: \`account.pay(50)\`.`,
    `Ab tak tumne Python ke diye types use kiye: numbers, lists, dicts. Linked lists aur trees ke liye nayi cheez chahiye, **node**: ek chhota box jisme value **aur** doosre box ka link hota hai. **Class** se aisa type khud bana sakte ho.

- **Class** plan hai (jaise ghar ka naksha).
- **Object** plan se bani ek asli cheez (ek asli ghar). Jitne chaho bana lo.
- **Attributes** object ke andar ka data hain: \`box.value\`.
- **Methods** object ke apne functions hain: \`account.pay(50)\`.`),
  ex('A class, line by line', 'Class, line by line', c`class Purse:
    def __init__(self, owner):
        self.owner = owner
        self.money = 0

    def add(self, rupees):
        self.money += rupees

    def pay(self, rupees):
        if rupees > self.money:
            return False
        self.money -= rupees
        return True

p = Purse("Asha")
q = Purse("Ravi")
p.add(100)
print(p.owner, p.money, "|", q.owner, q.money)
print(p.pay(30), p.pay(500), p.money)`,
    `- \`class Purse:\` starts the plan. Class names begin with a capital letter.
- \`__init__\` (two underscores on each side) runs **automatically** when you write \`Purse("Asha")\`. It fills the new object with its first values.
- \`self\` means "**this** object, the one we are working on". \`self.money\` is the money of this purse. You write \`self\` as the first parameter of every method, but you don't pass it yourself: \`p.add(100)\` means \`Purse.add(p, 100)\`.
- p and q are two separate objects. Adding money to p does not touch q.
- \`pay\` refuses if there is not enough money. The method protects the data.`,
    `- \`class Purse:\` plan shuru karta hai. Class ke naam capital letter se shuru hote hain.
- \`__init__\` (dono taraf do underscores) \`Purse("Asha")\` likhte hi **apne aap** chalta hai. Naye object ko pehli values deta hai.
- \`self\` ka matlab "**ye** object, jispar kaam kar rahe hain". \`self.money\` is purse ke paise hain. \`self\` har method ka pehla parameter hota hai, par khud nahi dete: \`p.add(100)\` ka matlab \`Purse.add(p, 100)\`.
- p aur q do alag objects hain. p mein paise daalne se q par asar nahi.
- Paise kam hon to \`pay\` mana kar deta hai. Method data ki raksha karta hai.`),
  h('A node: a box with a link', 'Node: link wala box'),
  ex('Three boxes in a chain', 'Chain mein teen boxes', c`class Node:
    def __init__(self, value):
        self.value = value
        self.next = None        # no neighbour yet

a = Node(10)
b = Node(20)
c = Node(30)
a.next = b                      # a now points to b
b.next = c
print(a.value, a.next.value, a.next.next.value)

node = a                        # walk along the chain
while node is not None:
    print(node.value, end=" -> ")
    node = node.next
print("None")`,
    `- Each box knows only the **next** box. \`None\` means "the chain ends here".
- \`a.next.next.value\`: go from a to b, from b to c, take the value: 30.
- The walking loop is the most important loop for linked lists: start at the first box, do something, move to \`node.next\`, stop at \`None\`.
- \`node = node.next\` moves only the **finger** \`node\`. The boxes themselves are not changed.
- If you did \`a = a.next\` instead, you would lose the first box: no name points to it any more.`,
    `- Har box sirf **agle** box ko jaanta hai. \`None\` ka matlab "chain yahin khatam".
- \`a.next.next.value\`: a se b, b se c, value lo: 30.
- Chalne wala loop linked lists ka sabse zaroori loop hai: pehle box se shuru, kuch karo, \`node.next\` par jao, \`None\` par ruko.
- \`node = node.next\` sirf **ungli** \`node\` ko khiskata hai. Boxes khud nahi badalte.
- Iski jagah \`a = a.next\` karte to pehla box kho jaata: koi naam uski taraf ishaara nahi karta.`),
  h('A data structure of your own', 'Tumhara apna data structure'),
  ex('A stack class, with len() and printing', 'Stack class, len() aur print ke saath', c`class Stack:
    def __init__(self):
        self._items = []

    def push(self, x):
        self._items.append(x)

    def pop(self):
        if not self._items:
            return None
        return self._items.pop()

    def __len__(self):
        return len(self._items)

    def __repr__(self):
        return f"Stack({self._items})"

s = Stack()
s.push(5)
s.push(8)
print(s, len(s))
print(s.pop(), s.pop(), s.pop(), len(s))`,
    `- The user of the stack only sees \`push\` and \`pop\`. That a list does the work inside is our secret. The underscore in \`_items\` says "please don't touch from outside".
- Names with double underscores are **special**: Python calls \`__len__\` for \`len(s)\` and \`__repr__\` for \`print(s)\`.
- This is how all data structures in the coming sections are built: data inside, a few clean methods outside.`,
    `- Stack use karne wala sirf \`push\` aur \`pop\` dekhta hai. Andar list kaam karti hai, ye humara raaz hai. \`_items\` ka underscore kehta hai "bahar se mat chhedo".
- Double underscore wale naam **khaas** hain: Python \`len(s)\` ke liye \`__len__\` aur \`print(s)\` ke liye \`__repr__\` bulaata hai.
- Aage ke sections ke sab data structures aise hi bante hain: data andar, kuch saaf methods bahar.`),
  warn(`The three classic mistakes: forgetting \`self\` in the parameter list (\`TypeError: takes 0 positional arguments but 1 was given\`), forgetting \`self.\` before an attribute (then it is only a local variable that disappears), and walking to \`node.next.value\` when \`node.next\` is \`None\`.`,
    `Teen mashhoor galtiyan: parameter list mein \`self\` bhoolna (\`TypeError: takes 0 positional arguments but 1 was given\`), attribute se pehle \`self.\` bhoolna (tab wo bas local variable hai jo gaayab ho jaata hai), aur \`node.next\` \`None\` hone par \`node.next.value\` tak jaana.`),

  quiz(
    mcq('When does `__init__` run?', '`__init__` kab chalta hai?', [['when an object is created', 'jab object banta hai'], ['when the class is written', 'jab class likhi jaati hai'], ['only if you call it', 'sirf tumhare bulaane par']], 0, '`Purse("Asha")` calls it automatically.', '`Purse("Asha")` use apne aap bulata hai.'),
    out('class A:\n    def __init__(self, x):\n        self.x = x\na = A(3)\nb = A(5)\na.x += b.x\nprint(a.x, b.x)', '8 5', 'Two separate objects.', 'Do alag objects.'),
    out('class N:\n    def __init__(self, v):\n        self.v = v\n        self.next = None\na = N(1)\nb = N(2)\na.next = b\nb.v = 9\nprint(a.next.v)', '9', 'a.next is the same object as b.', 'a.next aur b ek hi object hain.'),
    mcq('What does `self` stand for?', '`self` kiske liye hai?', [['the object on which the method was called', 'wo object jispar method bulaya gaya'], ['the class', 'class'], ['the first value of a list', 'list ki pehli value']], 0, 'p.add(5) → self is p.', 'p.add(5) → self yaani p.'),
    mcq('Which loop visits every node of a chain that starts at head?', 'head se shuru chain ke har node par kaunsa loop jaata hai?', ['`while node: … node = node.next`', '`while node.next: … node = node.next`', '`for node in head`'], 0, 'The second one stops before the last node.', 'Doosra aakhri node se pehle ruk jaata hai.'),
    mcq('`len(box)` for your own class works if you write…', 'Apni class ke liye `len(box)` tab chalta hai jab likho…', ['`__len__`', '`length`', '`size`'], 0, 'Python looks for the special method.', 'Python khaas method dhoondhta hai.'),
  ),

  h('Practice: small classes', 'Practice: chhoti classes'),
  cls({ name: 'Clicker', en: 'Write class `Clicker()`: a counter that starts at 0. `press()` adds 1 and returns the new number, `reset()` sets it to 0 (returns nothing), `value()` returns the number.', hi: 'Class `Clicker()` likho: 0 se shuru hone wala counter. `press()` 1 jodkar naya number return karta hai, `reset()` 0 kar deta hai (kuch return nahi), `value()` number return karta hai.', starter: 'class Clicker:\n    def __init__(self):\n        pass\n', sol: c`class Clicker:
    def __init__(self):
        self.count = 0

    def press(self):
        self.count += 1
        return self.count

    def reset(self):
        self.count = 0

    def value(self):
        return self.count`, ops: '[[(), ("press",), ("press",), ("value",), ("reset",), ("value",), ("press",)]]', gen: '[()] + [(R.choice(["press", "press", "reset", "value"]),) for _ in range(R.randint(1, 10))]' }),
  cls({ name: 'Box', en: 'Write class `Box(width, height)` with `area()`, `perimeter()`, and `grow(k)`, which multiplies both sides by k and returns nothing.', hi: 'Class `Box(width, height)` likho: `area()`, `perimeter()`, aur `grow(k)` jo dono sides ko k se guna karta hai aur kuch return nahi karta.', starter: 'class Box:\n    def __init__(self, width, height):\n        pass\n', sol: c`class Box:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

    def perimeter(self):
        return 2 * (self.width + self.height)

    def grow(self, k):
        self.width *= k
        self.height *= k`, ops: '[[(3, 4), ("area",), ("perimeter",), ("grow", 2), ("area",), ("perimeter",)]]', gen: '[(R.randint(1, 9), R.randint(1, 9))] + [R.choice([("area",), ("perimeter",), ("grow", R.randint(1, 3))]) for _ in range(R.randint(1, 7))]' }),
  cls({ name: 'ScoreCard', en: 'Write class `ScoreCard(name)`: `add(points)` stores a score, `best()` returns the highest score or `None` if there is none, `average()` returns the average or `None`, `count()` the number of scores.', hi: 'Class `ScoreCard(name)` likho: `add(points)` score rakhta hai, `best()` sabse bada score ya kuch na ho to `None`, `average()` ausat ya `None`, `count()` scores ki ginti return karta hai.', starter: 'class ScoreCard:\n    def __init__(self, name):\n        pass\n', sol: c`class ScoreCard:
    def __init__(self, name):
        self.name = name
        self.scores = []

    def add(self, points):
        self.scores.append(points)

    def best(self):
        return max(self.scores) if self.scores else None

    def average(self):
        if not self.scores:
            return None
        return sum(self.scores) / len(self.scores)

    def count(self):
        return len(self.scores)`, ops: '[[("asha",), ("best",), ("average",), ("add", 40), ("add", 60), ("best",), ("average",), ("count",)]]', gen: '[("x",)] + [R.choice([("add", R.randint(-5, 50)), ("add", R.randint(0, 50)), ("best",), ("average",), ("count",)]) for _ in range(R.randint(1, 10))]', hint: ['Every object needs its own list: create it in `__init__`.', 'Har object ko apni list chahiye: `__init__` mein banao.'] }),
  cls({ name: 'Bus', en: 'Write class `Bus(seats)`: `board(n)` lets as many of the n people in as there are free seats and returns how many had to stay outside; `leave(n)` lets n people out (at most as many as are inside) and returns nothing; `__len__` returns the number of people inside.', hi: 'Class `Bus(seats)` likho: `board(n)` n logon mein se utno ko chadhata hai jitni seats khaali hain, aur kitne bahar rahe ye return karta hai; `leave(n)` n logon ko utaarta hai (andar jitne hain usse zyada nahi) aur kuch return nahi karta; `__len__` andar ke logon ki ginti deta hai.', starter: 'class Bus:\n    def __init__(self, seats):\n        pass\n', sol: c`class Bus:
    def __init__(self, seats):
        self.seats = seats
        self.inside = 0

    def board(self, n):
        enter = min(n, self.seats - self.inside)
        self.inside += enter
        return n - enter

    def leave(self, n):
        self.inside -= min(n, self.inside)

    def __len__(self):
        return self.inside`, ops: '[[(5,), ("board", 3), ("board", 4), ("__len__",), ("leave", 2), ("__len__",), ("leave", 9), ("__len__",)]]', gen: '[(R.randint(1, 9),)] + [R.choice([("board", R.randint(0, 6)), ("leave", R.randint(0, 6)), ("__len__",)]) for _ in range(R.randint(1, 9))]' }),
  h('Practice: chains of nodes', 'Practice: nodes ki chain'),
  p(`The checker gives you a normal Python list and the class \`Node\` is ready in the starter code. Build the chain yourself first, then work with it.`,
    `Checker tumhe normal Python list deta hai aur starter code mein class \`Node\` taiyaar hai. Pehle chain khud banao, phir uske saath kaam karo.`),
  fn({ en: 'Build a chain of nodes from the list and walk along it to return the **sum** of the values. (An empty list gives 0.)', hi: 'List se nodes ki chain banao aur uspar chalkar values ka **jod** return karo. (Khaali list 0 deti hai.)', sig: 'chain_sum(values)', one: true, starter: NODE + '\ndef chain_sum(values):\n    pass\n', sol: NODE + c`
def chain_sum(values):
    head = None
    for v in reversed(values):       # build from the back to the front
        node = Node(v)
        node.next = head
        head = node
    total = 0
    node = head
    while node is not None:
        total += node.value
        node = node.next
    return total`, gen: 'rand_list(R)', ex: ['chain_sum([4, 7, 2]) == 13', 'chain_sum([]) == 0'], hint: ['Putting a new node in front of head is the easiest way: node.next = head, then head = node.', 'Naya node head ke aage lagana sabse aasaan: node.next = head, phir head = node.'] }),
  fn({ en: 'Complete `add_last(head, value)`: it adds a node with the value at the **end** of the chain and returns the first node (the chain may be empty, then the new node is the first). `run_chain` is given; it builds a chain with your function and returns its values.', hi: '`add_last(head, value)` poora karo: wo value wala node chain ke **ant** mein jodta hai aur pehla node return karta hai (chain khaali ho to naya node hi pehla). `run_chain` diya hai; wo tumhare function se chain banakar values return karta hai.', sig: 'run_chain(values)', one: true, starter: NODE + c`
def add_last(head, value):
    pass

# given: don't change this function
def run_chain(values):
    head = None
    for v in values:
        head = add_last(head, v)
    out = []
    while head is not None:
        out.append(head.value)
        head = head.next
    return out
`, sol: NODE + c`
def add_last(head, value):
    node = Node(value)
    if head is None:
        return node
    last = head
    while last.next is not None:     # stop AT the last node, not after it
        last = last.next
    last.next = node
    return head

def run_chain(values):
    head = None
    for v in values:
        head = add_last(head, v)
    out = []
    while head is not None:
        out.append(head.value)
        head = head.next
    return out`, gen: 'rand_list(R)', ex: ['run_chain([4, 7, 2]) == [4, 7, 2]'], hint: ['Here the loop condition is `last.next is not None`, because we need the last node itself.', 'Yahan loop ki shart `last.next is not None` hai, kyunki hume aakhri node khud chahiye.'] }),
  fn({ en: 'Build the chain and return the value of the node that is `k` steps after the first one (k = 0 is the first), or `None` if the chain is too short. Walk with `next`; don\'t index the list.', hi: 'Chain banao aur pehle node se `k` kadam aage wale node ki value return karo (k = 0 pehla), chain chhoti ho to `None`. `next` se chalo; list ka index mat use karo.', sig: 'k_steps(values, k)', starter: NODE + '\ndef k_steps(values, k):\n    pass\n', sol: NODE + c`
def k_steps(values, k):
    head = None
    for v in reversed(values):
        node = Node(v)
        node.next = head
        head = node
    node = head
    while node is not None and k > 0:
        node = node.next
        k -= 1
    return node.value if node is not None else None`, gen: '(rand_list(R), R.randint(0, 8))', ex: ['k_steps([4, 7, 2], 2) == 2', 'k_steps([4], 1) is None'] }),
  h('Practice: your own data structures', 'Practice: tumhare apne data structures'),
  cls({ name: 'BackButton', en: 'A browser remembers pages. Write class `BackButton(start)`: `visit(page)` opens a new page (returns nothing), `back()` goes back to the page before and returns it; on the first page `back()` stays there and returns it. `now()` returns the current page. Use a list as a stack.', hi: 'Browser pages yaad rakhta hai. Class `BackButton(start)` likho: `visit(page)` naya page kholta hai (kuch return nahi), `back()` pichhle page par jaakar use return karta hai; pehle page par `back()` wahin rehta hai aur use return karta hai. `now()` abhi ka page deta hai. List ko stack ki tarah use karo.', starter: 'class BackButton:\n    def __init__(self, start):\n        pass\n', sol: c`class BackButton:
    def __init__(self, start):
        self.pages = [start]

    def visit(self, page):
        self.pages.append(page)

    def back(self):
        if len(self.pages) > 1:
            self.pages.pop()
        return self.pages[-1]

    def now(self):
        return self.pages[-1]`, ops: '[[("home",), ("visit", "dsa"), ("visit", "sql"), ("back",), ("now",), ("back",), ("back",)]]', gen: '[("home",)] + [R.choice([("visit", R.choice("abcd")), ("back",), ("now",)]) for _ in range(R.randint(1, 10))]' }),
  cls({ name: 'WaitingLine', en: 'Write class `WaitingLine()` (a queue): `join(name)` puts a name at the end and returns the person\'s place in the line (1 = first); `serve()` removes and returns the first name, or `None`; `place_of(name)` returns the place, or 0 if the name is not waiting. No name waits twice.', hi: 'Class `WaitingLine()` (queue) likho: `join(name)` naam ko ant mein rakhta hai aur line mein uski jagah return karta hai (1 = pehla); `serve()` pehla naam hata kar return karta hai, ya `None`; `place_of(name)` jagah deta hai, naam na ho to 0. Koi naam do baar nahi khada.', starter: 'class WaitingLine:\n    def __init__(self):\n        pass\n', sol: c`class WaitingLine:
    def __init__(self):
        self.names = []

    def join(self, name):
        self.names.append(name)
        return len(self.names)

    def serve(self):
        if not self.names:
            return None
        return self.names.pop(0)

    def place_of(self, name):
        for i, n in enumerate(self.names, 1):
            if n == name:
                return i
        return 0`, ops: '[[(), ("serve",), ("join", "asha"), ("join", "ravi"), ("place_of", "ravi"), ("serve",), ("place_of", "ravi"), ("place_of", "asha")]]', gen: '[()] + (lambda names: [("join", names.pop()) if names and R.random() < 0.5 else R.choice([("serve",), ("place_of", R.choice("abcdef"))]) for _ in range(R.randint(1, 10))])(R.sample("abcdef", 6))' }),
  cls({ name: 'Rack', en: 'Write class `Rack()`: `put(item, n)` adds n pieces of an item, `take(item, n)` removes n pieces and returns True, or returns False and changes nothing if there are fewer than n. `items()` returns a sorted list of the items with at least one piece. Use a dict.', hi: 'Class `Rack()` likho: `put(item, n)` item ke n pieces jodta hai, `take(item, n)` n pieces hata kar True, ya n se kam hon to kuch badle bina False return karta hai. `items()` kam se kam ek piece wale items ki sorted list deta hai. Dict use karo.', starter: 'class Rack:\n    def __init__(self):\n        pass\n', sol: c`class Rack:
    def __init__(self):
        self.pieces = {}

    def put(self, item, n):
        self.pieces[item] = self.pieces.get(item, 0) + n

    def take(self, item, n):
        if self.pieces.get(item, 0) < n:
            return False
        self.pieces[item] -= n
        return True

    def items(self):
        return sorted(k for k, v in self.pieces.items() if v > 0)`, ops: '[[(), ("take", "pen", 1), ("put", "pen", 3), ("put", "book", 1), ("take", "pen", 2), ("items",), ("take", "pen", 1), ("items",)]]', gen: '[()] + [R.choice([("put", R.choice("abc"), R.randint(1, 4)), ("take", R.choice("abc"), R.randint(1, 4)), ("items",)]) for _ in range(R.randint(1, 12))]' }),
  fn({ en: 'Objects in a list: complete the class `Student` (attributes `name`, `marks`) and the function `class_ranking(pairs)`, which creates a Student for each `(name, marks)`, sorts the objects by marks from high to low (equal: by name) and returns the names.', hi: 'List mein objects: class `Student` (attributes `name`, `marks`) aur function `class_ranking(pairs)` poora karo. Function har `(name, marks)` ke liye Student banata hai, objects ko marks bade se chhote (barabar: naam se) sort karta hai aur naam return karta hai.', sig: 'class_ranking(pairs)', one: true, starter: 'class Student:\n    def __init__(self, name, marks):\n        pass\n\ndef class_ranking(pairs):\n    pass\n', sol: c`class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

def class_ranking(pairs):
    students = [Student(n, m) for n, m in pairs]
    students.sort(key=lambda s: (-s.marks, s.name))
    return [s.name for s in students]`, gen: '[(rand_str(R, 3, "abcd"), R.randint(60, 64)) for _ in range(R.randint(0, 7))]', ex: ['class_ranking([("asha", 82), ("ravi", 91), ("bina", 82)]) == ["ravi", "asha", "bina"]'] }),
  cls({ name: 'Money', en: 'Write class `Money(rupees, paise)`. Paise above 99 become rupees. `text()` returns e.g. `"5.07"` (two digits for paise), `plus(rupees, paise)` adds an amount to this object and returns the new `text()`.', hi: 'Class `Money(rupees, paise)` likho. 99 se zyada paise rupaye ban jaate hain. `text()` jaise `"5.07"` (paise do digits) return karta hai, `plus(rupees, paise)` is object mein rakam jodkar naya `text()` return karta hai.', starter: 'class Money:\n    def __init__(self, rupees, paise):\n        pass\n', sol: c`class Money:
    def __init__(self, rupees, paise):
        self.total = rupees * 100 + paise      # keep everything in paise

    def text(self):
        return f"{self.total // 100}.{self.total % 100:02d}"

    def plus(self, rupees, paise):
        self.total += rupees * 100 + paise
        return self.text()`, ops: '[[(4, 107), ("text",), ("plus", 0, 95), ("plus", 1, 0)]]', gen: '[(R.randint(0, 20), R.randint(0, 250))] + [R.choice([("text",), ("plus", R.randint(0, 9), R.randint(0, 150))]) for _ in range(R.randint(1, 5))]', hint: ['Store one number, the total in paise. Then nothing can get out of step.', 'Ek hi number rakho, kul paise. Tab kuch gadbad nahi hoga.'] }),
);
