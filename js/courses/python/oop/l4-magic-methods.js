// Python › Classes and objects › 4. Magic (dunder) methods: operators, comparisons, hashing, containers, callables. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'magic-methods',
  title: { en: 'Magic methods: making objects work with +, ==, len(), [] and for', hi: 'Magic methods: objects ko +, ==, len(), [] aur for ke saath chalana' },
  blocks: [
    { en: `Why does \`len("hello")\` work, and \`[1, 2] + [3]\`, and \`for ch in "abc"\`? Because Python turns each of these into a call to a **special method** with double underscores on both sides, called a **dunder** ("double underscore") or **magic method**. Define the same methods in your class and your objects work with Python's operators and built-ins too.

| You write | Python calls | Use it for |
|---|---|---|
| \`str(x)\`, \`print(x)\` / \`repr(x)\` | \`x.__str__()\` / \`x.__repr__()\` | text for users / developers |
| \`a + b\`, \`a - b\`, \`a * b\`, \`a / b\` | \`a.__add__(b)\`, \`__sub__\`, \`__mul__\`, \`__truediv__\` | maths on your objects |
| \`a @ b\` | \`a.__matmul__(b)\` | matrix multiplication (NumPy uses it) |
| \`3 * a\`, \`0 + a\` | \`a.__rmul__(3)\`, \`a.__radd__(0)\` | when your object is on the **right** |
| \`a == b\`, \`a < b\`, \`a <= b\` … | \`__eq__\`, \`__lt__\`, \`__le__\` … | comparing, sorting, \`max\` |
| \`hash(a)\`, \`{a}\`, \`d[a]\` | \`a.__hash__()\` | use in sets and as dict keys |
| \`len(a)\` | \`a.__len__()\` | size |
| \`a[i]\`, \`a[i] = v\`, \`del a[i]\` | \`__getitem__\`, \`__setitem__\`, \`__delitem__\` | indexing and slicing |
| \`x in a\` | \`a.__contains__(x)\` | membership |
| \`for x in a\` | \`a.__iter__()\` | looping |
| \`bool(a)\`, \`if a:\` | \`a.__bool__()\` (or \`__len__\`) | truthiness |
| \`a(5)\` | \`a.__call__(5)\` | objects that act like functions |
| \`abs(a)\`, \`-a\` | \`__abs__\`, \`__neg__\` | |

This is how libraries feel natural: NumPy arrays support \`a + b\` and \`a @ b\`, pandas supports \`df["col"]\` and \`len(df)\`, and calling a PyTorch model \`model(x)\` runs its \`__call__\`, which runs your \`forward\` method.`,
      hi: `\`len("hello")\` kyun chalta hai, aur \`[1, 2] + [3]\`, aur \`for ch in "abc"\`? Kyunki Python inme se har ek ko dono taraf double underscores wale **special method** ki call mein badal deta hai, jise **dunder** ("double underscore") ya **magic method** kehte hain. Wahi methods apni class mein likho aur tumhare objects bhi Python ke operators aur built-ins ke saath chalenge.

| Tum likhte ho | Python bulata hai | Kis kaam ka |
|---|---|---|
| \`str(x)\`, \`print(x)\` / \`repr(x)\` | \`x.__str__()\` / \`x.__repr__()\` | users / developers ke liye text |
| \`a + b\`, \`a - b\`, \`a * b\`, \`a / b\` | \`a.__add__(b)\`, \`__sub__\`, \`__mul__\`, \`__truediv__\` | objects par maths |
| \`a @ b\` | \`a.__matmul__(b)\` | matrix multiplication (NumPy use karta hai) |
| \`3 * a\`, \`0 + a\` | \`a.__rmul__(3)\`, \`a.__radd__(0)\` | jab object **daayein** ho |
| \`a == b\`, \`a < b\`, \`a <= b\` … | \`__eq__\`, \`__lt__\`, \`__le__\` … | compare, sort, \`max\` |
| \`hash(a)\`, \`{a}\`, \`d[a]\` | \`a.__hash__()\` | sets mein aur dict keys ki tarah |
| \`len(a)\` | \`a.__len__()\` | size |
| \`a[i]\`, \`a[i] = v\`, \`del a[i]\` | \`__getitem__\`, \`__setitem__\`, \`__delitem__\` | indexing aur slicing |
| \`x in a\` | \`a.__contains__(x)\` | membership |
| \`for x in a\` | \`a.__iter__()\` | looping |
| \`bool(a)\`, \`if a:\` | \`a.__bool__()\` (ya \`__len__\`) | truthiness |
| \`a(5)\` | \`a.__call__(5)\` | function ki tarah chalne wale objects |
| \`abs(a)\`, \`-a\` | \`__abs__\`, \`__neg__\` | |

Isi se libraries natural lagti hain: NumPy arrays \`a + b\` aur \`a @ b\` support karte hain, pandas \`df["col"]\` aur \`len(df)\`, aur PyTorch model ko \`model(x)\` bulana uska \`__call__\` chalata hai, jo tumhara \`forward\` method chalata hai.` },

    { h: { en: 'Arithmetic operators', hi: 'Arithmetic operators' } },
    { title: { en: 'A 2D Vector', hi: '2D Vector' },
      code: c`class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __sub__(self, other):
        return Vector(self.x - other.x, self.y - other.y)

    def __mul__(self, k):
        return Vector(self.x * k, self.y * k)

    def __rmul__(self, k):
        return self * k

    def __neg__(self):
        return Vector(-self.x, -self.y)

    def __abs__(self):
        return (self.x ** 2 + self.y ** 2) ** 0.5

    def __eq__(self, other):
        return isinstance(other, Vector) and (self.x, self.y) == (other.x, other.y)


a = Vector(1, 2)
b = Vector(3, 4)
print(a + b, b - a, a * 3, 3 * a, -a)
print(abs(b), a + b == Vector(4, 6), a == (1, 2))
a += b
print(a)` },
    { how: { en: `- **Lines 9–10** \`a + b\` becomes \`a.__add__(b)\`. We return a **new** Vector, leaving both inputs unchanged (just like \`1 + 2\` doesn't change 1).
- **Lines 15–16** \`a * 3\` → \`a.__mul__(3)\`.
- **Lines 18–19** \`3 * a\`: Python first tries \`int.__mul__(3, a)\`, which doesn't know Vectors, so it tries the **reflected** method \`a.__rmul__(3)\`. We reuse \`__mul__\`.
- **Lines 27–28** without \`__eq__\`, \`==\` only checks whether it's the **same object**. Ours compares the values, and returns False for non-Vectors.
- **Line 34** → Vector(4, 6) Vector(2, 2) Vector(3, 6) Vector(3, 6) Vector(-1, -2).
- **Line 35** → 5.0 True False.
- **Lines 36–37** we never wrote \`__iadd__\`, so \`a += b\` falls back to \`a = a + b\` → Vector(4, 6).`,
      hi: `- **Line 9–10** \`a + b\` \`a.__add__(b)\` ban jaata hai. Hum **naya** Vector lautate hain, dono inputs waise hi rehte hain (jaise \`1 + 2\` 1 ko nahi badalta).
- **Line 15–16** \`a * 3\` → \`a.__mul__(3)\`.
- **Line 18–19** \`3 * a\`: Python pehle \`int.__mul__(3, a)\` try karta hai, jo Vectors nahi jaanta, to **reflected** method \`a.__rmul__(3)\` try karta hai. Hum \`__mul__\` dobara use karte hain.
- **Line 27–28** \`__eq__\` ke bina \`==\` sirf check karta hai ki **wahi object** hai ya nahi. Hamara values compare karta hai, aur non-Vectors ke liye False deta hai.
- **Line 34** → Vector(4, 6) Vector(2, 2) Vector(3, 6) Vector(3, 6) Vector(-1, -2).
- **Line 35** → 5.0 True False.
- **Line 36–37** humne \`__iadd__\` nahi likha, isliye \`a += b\` \`a = a + b\` par wapas jaata hai → Vector(4, 6).` } },

    { title: { en: 'Money that works with sum()', hi: 'Money jo sum() ke saath chale' },
      code: c`class Money:
    def __init__(self, rupees):
        self.rupees = round(rupees, 2)

    def __add__(self, other):
        if isinstance(other, Money):
            return Money(self.rupees + other.rupees)
        if isinstance(other, (int, float)):
            return Money(self.rupees + other)
        return NotImplemented

    def __radd__(self, other):
        return self + other

    def __str__(self):
        return f"Rs {self.rupees:,.2f}"


bill = [Money(1250.5), Money(99), Money(30.25)]
print(sum(bill))
print(Money(10) + 5, 5 + Money(10))
try:
    Money(10) + "ten"
except TypeError as e:
    print("TypeError:", e)` },
    { how: { en: `- **Lines 5–10** accept another Money or a plain number. For anything else, return the special value \`NotImplemented\` (not raise). That tells Python "I don't know how", so Python tries the other side, and if nothing works it raises a clear \`TypeError\`.
- **Lines 12–13** \`sum(bill)\` starts with \`0 + bill[0]\`. \`int\` can't add Money, so Python calls \`bill[0].__radd__(0)\`. Without \`__radd__\`, \`sum\` would fail.
- **Line 20** → Rs 1,379.75.
- **Line 21** → Rs 15.00 Rs 15.00.
- **Lines 22–25** → TypeError: unsupported operand type(s) for +: 'Money' and 'str'.`,
      hi: `- **Line 5–10** doosra Money ya saada number lo. Baaki kisi cheez ke liye khaas value \`NotImplemented\` lautao (raise nahi). Ye Python ko batata hai "mujhe nahi aata", to Python doosri taraf try karta hai, aur kuch na chale to saaf \`TypeError\` deta hai.
- **Line 12–13** \`sum(bill)\` \`0 + bill[0]\` se shuru hota hai. \`int\` Money nahi jod sakta, to Python \`bill[0].__radd__(0)\` bulata hai. \`__radd__\` ke bina \`sum\` fail hota.
- **Line 20** → Rs 1,379.75.
- **Line 21** → Rs 15.00 Rs 15.00.
- **Line 22–25** → TypeError: unsupported operand type(s) for +: 'Money' and 'str'.` } },

    { h: { en: 'Comparisons and sorting', hi: 'Comparisons aur sorting' } },
    { title: { en: 'Comparable versions with total_ordering', hi: 'total_ordering se comparable versions' },
      code: c`from functools import total_ordering


@total_ordering
class Version:
    def __init__(self, text):
        self.parts = tuple(int(p) for p in text.split("."))

    def __eq__(self, other):
        return self.parts == other.parts

    def __lt__(self, other):
        return self.parts < other.parts

    def __repr__(self):
        return ".".join(map(str, self.parts))


print("1.10.0" < "1.9.2", Version("1.10.0") < Version("1.9.2"))
releases = [Version(v) for v in ["1.10.0", "1.2.5", "1.9.2", "2.0"]]
print(sorted(releases), max(releases))
print(Version("3.1") >= Version("3.1.0"), Version("2.0") != Version("2.0"))` },
    { how: { en: `- **Line 7** "1.10.0" becomes the tuple (1, 10, 0). Tuples compare item by item, which is exactly how versions compare.
- **Lines 9–13** we write only \`__eq__\` and \`__lt__\`. The \`@total_ordering\` decorator fills in \`<=\`, \`>\` and \`>=\` from them.
- **Line 19** comparing **strings** gives the wrong answer (they match up to "1.", then the character "1" is less than "9"), comparing Versions gives the right one → True False.
- **Line 21** \`sorted\` and \`max\` use \`<\`, so no \`key\` is needed → [1.2.5, 1.9.2, 1.10.0, 2.0] 2.0.
- **Line 22** (3, 1) < (3, 1, 0) because the shorter tuple runs out first, so >= is False; and \`!=\` is automatically the opposite of \`__eq__\` → False False.`,
      hi: `- **Line 7** "1.10.0" tuple (1, 10, 0) ban jaata hai. Tuples item-by-item compare hote hain, bilkul versions ki tarah.
- **Line 9–13** hum sirf \`__eq__\` aur \`__lt__\` likhte hain. \`@total_ordering\` decorator unse \`<=\`, \`>\` aur \`>=\` bhar deta hai.
- **Line 19** **strings** compare karna galat jawab deta hai ("1." tak barabar, phir character "1" "9" se chhota), Versions compare karna sahi → True False.
- **Line 21** \`sorted\` aur \`max\` \`<\` use karte hain, isliye \`key\` nahi chahiye → [1.2.5, 1.9.2, 1.10.0, 2.0] 2.0.
- **Line 22** (3, 1) < (3, 1, 0) kyunki chhota tuple pehle khatam ho jaata hai, to >= False; aur \`!=\` apne aap \`__eq__\` ka ulta hai → False False.` } },

    { h: { en: 'Hashing: objects in sets and as dict keys', hi: 'Hashing: sets mein aur dict keys ki tarah objects' } },
    { title: { en: '__eq__ needs a matching __hash__', hi: '__eq__ ke saath milta __hash__ chahiye' },
      code: c`class City:
    def __init__(self, name, state):
        self.name = name
        self.state = state

    def __eq__(self, other):
        return (self.name, self.state) == (other.name, other.state)


class Place(City):
    def __hash__(self):
        return hash((self.name, self.state))

    def __repr__(self):
        return self.name


print(City.__hash__)
try:
    {City("Varanasi", "UP")}
except TypeError as e:
    print("TypeError:", e)

visited = {Place("Varanasi", "UP"), Place("Pune", "MH"), Place("Varanasi", "UP")}
print(len(visited), sorted(visited, key=lambda p: p.name))
distance = {Place("Pune", "MH"): 1500}
print(distance[Place("Pune", "MH")])` },
    { how: { en: `- Sets and dict keys use a **hash** (a number computed from the value) to find items fast.
- **Lines 6–7, 18** when you define \`__eq__\`, Python sets \`__hash__\` to **None**, because the default hash (based on identity) would disagree with your new \`==\` → None.
- **Lines 19–22** so a City can't go in a set → TypeError: unhashable type: 'City'.
- **Lines 11–12** the rule: objects that are **equal must have equal hashes**. Hash the same fields that \`__eq__\` compares, packed in a tuple.
- **Line 25** the duplicate Varanasi collapses → 2 [Pune, Varanasi].
- **Lines 26–27** a new but equal Place finds the same dict entry → 1500.

Only make objects hashable if those fields **won't change** later; changing a key's fields after putting it in a set or dict "loses" it.`,
      hi: `- Sets aur dict keys items jaldi dhoondhne ke liye **hash** (value se nikla ek number) use karte hain.
- **Line 6–7, 18** jab tum \`__eq__\` likhte ho, Python \`__hash__\` ko **None** kar deta hai, kyunki default hash (identity par based) tumhare naye \`==\` se mel nahi khaata → None.
- **Line 19–22** isliye City set mein nahi ja sakti → TypeError: unhashable type: 'City'.
- **Line 11–12** niyam: jo objects **barabar hain unke hash barabar hone chahiye**. Wahi fields hash karo jo \`__eq__\` compare karta hai, tuple mein baandh kar.
- **Line 25** doosra Varanasi mil jaata hai → 2 [Pune, Varanasi].
- **Line 26–27** naya par barabar Place wahi dict entry dhoondh leta hai → 1500.

Objects ko hashable tabhi banao jab wo fields baad mein **na badlein**; set ya dict mein daalne ke baad key ke fields badalne se wo "kho" jaati hai.` } },

    { h: { en: 'Containers: len, [], in, for', hi: 'Containers: len, [], in, for' } },
    { title: { en: 'A Playlist that behaves like a list', hi: 'Playlist jo list ki tarah chale' },
      code: c`class Playlist:
    def __init__(self, name, songs):
        self.name = name
        self._songs = list(songs)

    def __len__(self):
        return len(self._songs)

    def __getitem__(self, index):
        return self._songs[index]

    def __contains__(self, song):
        return song.lower() in (s.lower() for s in self._songs)

    def __bool__(self):
        return len(self._songs) > 0


p = Playlist("Road trip", ["Kesariya", "Ilahi", "Safarnama", "Musafir"])
print(len(p), p[0], p[-1], p[1:3])
print("ILAHI" in p, "Hawa" in p)
for i, song in enumerate(p, 1):
    print(i, song)
print(bool(p), bool(Playlist("Empty", [])), sorted(p)[0])` },
    { how: { en: `- **Lines 6–7** \`len(p)\` → \`p.__len__()\`.
- **Lines 9–10** \`p[0]\` → \`p.__getitem__(0)\`. Because we pass the index straight to the list, negative indexes and **slices** (\`p[1:3]\` passes a slice object) work too.
- **Line 20** → 4 Kesariya Musafir ['Ilahi', 'Safarnama'].
- **Lines 12–13** custom membership: case-insensitive → True False.
- **Lines 22–23** we never wrote \`__iter__\`! If a class has \`__getitem__\` with 0, 1, 2…, Python can loop over it, so \`for\`, \`enumerate\`, \`sorted\`, \`list()\` all work.
- **Line 24** → True False Ilahi.`,
      hi: `- **Line 6–7** \`len(p)\` → \`p.__len__()\`.
- **Line 9–10** \`p[0]\` → \`p.__getitem__(0)\`. Kyunki hum index seedha list ko dete hain, negative indexes aur **slices** (\`p[1:3]\` slice object deta hai) bhi chalte hain.
- **Line 20** → 4 Kesariya Musafir ['Ilahi', 'Safarnama'].
- **Line 12–13** apni membership: case-insensitive → True False.
- **Line 22–23** humne \`__iter__\` likha hi nahi! Agar class mein 0, 1, 2… ke saath \`__getitem__\` ho, Python us par loop kar leta hai, isliye \`for\`, \`enumerate\`, \`sorted\`, \`list()\` sab chalte hain.
- **Line 24** → True False Ilahi.` } },
    { title: { en: 'A Matrix with [i, j], + and @', hi: '[i, j], + aur @ wala Matrix' },
      code: c`class Matrix:
    def __init__(self, rows):
        self.rows = [list(r) for r in rows]
        self.n, self.m = len(rows), len(rows[0])

    def __getitem__(self, pos):
        i, j = pos
        return self.rows[i][j]

    def __setitem__(self, pos, value):
        i, j = pos
        self.rows[i][j] = value

    def __add__(self, other):
        return Matrix([[self[i, j] + other[i, j] for j in range(self.m)] for i in range(self.n)])

    def __matmul__(self, other):
        if self.m != other.n:
            raise ValueError("columns of A must equal rows of B")
        return Matrix([[sum(self[i, k] * other[k, j] for k in range(self.m))
                        for j in range(other.m)] for i in range(self.n)])

    def __repr__(self):
        return "\n".join(" ".join(f"{x:3}" for x in row) for row in self.rows)


A = Matrix([[1, 2], [3, 4]])
B = Matrix([[5, 6], [7, 8]])
print(A[1, 0])
print(A + B)
print(A @ B)
A[0, 0] = 10
print(A.rows)` },
    { how: { en: `- **Lines 6–8** \`A[1, 0]\` passes the **tuple** \`(1, 0)\` to \`__getitem__\`, so we unpack row and column. NumPy and pandas (\`df.loc[row, col]\`) use exactly this trick.
- **Lines 10–12** \`A[0, 0] = 10\` → \`__setitem__((0, 0), 10)\`.
- **Lines 17–21** \`A @ B\` → \`__matmul__\`: the matrix multiplication from the lists section, now as an operator, with a size check.
- **Line 29** → 3.
- **Line 30** →  6   8 / 10  12.
- **Line 31** →  19  22 / 43  50.
- **Line 33** → [[10, 2], [3, 4]].`,
      hi: `- **Line 6–8** \`A[1, 0]\` \`__getitem__\` ko **tuple** \`(1, 0)\` deta hai, isliye row aur column unpack karte hain. NumPy aur pandas (\`df.loc[row, col]\`) bilkul yahi chaal use karte hain.
- **Line 10–12** \`A[0, 0] = 10\` → \`__setitem__((0, 0), 10)\`.
- **Line 17–21** \`A @ B\` → \`__matmul__\`: lists section wala matrix multiplication, ab operator ki tarah, size check ke saath.
- **Line 29** → 3.
- **Line 30** →  6   8 / 10  12.
- **Line 31** →  19  22 / 43  50.
- **Line 33** → [[10, 2], [3, 4]].` } },

    { h: { en: 'Callable objects: __call__', hi: 'Callable objects: __call__' } },
    { title: { en: 'Objects you can call like functions', hi: 'Function ki tarah bulaye jaane wale objects' },
      code: c`class Multiplier:
    def __init__(self, factor):
        self.factor = factor

    def __call__(self, x):
        return x * self.factor


class RunningAverage:
    def __init__(self):
        self.total = 0
        self.count = 0

    def __call__(self, value):
        self.total += value
        self.count += 1
        return self.total / self.count


double = Multiplier(2)
print(double(21), list(map(Multiplier(10), [1, 2, 3])), callable(double))
avg = RunningAverage()
for marks in [80, 90, 70, 100]:
    print(avg(marks), end=" ")
print()` },
    { how: { en: `- **Lines 5–6** \`double(21)\` → \`double.__call__(21)\`.
- **Line 21** callable objects can be passed anywhere a function is expected, like \`map\` → 42 [10, 20, 30] True.
- **Lines 9–17** unlike a plain function, a callable object **remembers state** between calls (total and count).
- **Lines 23–24** → 80.0 85.0 80.0 85.0.

In PyTorch, \`output = model(x)\` works because \`nn.Module\` defines \`__call__\`, which runs some bookkeeping and then your \`forward(x)\`.`,
      hi: `- **Line 5–6** \`double(21)\` → \`double.__call__(21)\`.
- **Line 21** callable objects wahan bheje ja sakte hain jahan function chahiye, jaise \`map\` → 42 [10, 20, 30] True.
- **Line 9–17** saade function ke ulat, callable object calls ke beech **state yaad rakhta** hai (total aur count).
- **Line 23–24** → 80.0 85.0 80.0 85.0.

PyTorch mein \`output = model(x)\` isliye chalta hai kyunki \`nn.Module\` \`__call__\` define karta hai, jo kuch hisaab-kitaab karke tumhara \`forward(x)\` chalata hai.` } },
    { tip: { en: `Write magic methods only where the meaning is **obvious**: \`+\` for Vectors and Money makes sense, \`+\` to "add a student to a class" is confusing; use a normal method like \`enroll()\` for that. And keep \`__eq__\` and \`__hash__\` in agreement.`,
      hi: `Magic methods sirf wahan likho jahan matlab **saaf** ho: Vectors aur Money ke liye \`+\` samajh aata hai, "class mein student jodne" ke liye \`+\` uljhata hai; uske liye \`enroll()\` jaisa normal method use karo. Aur \`__eq__\` aur \`__hash__\` mein mel rakho.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'Which method does `len(obj)` call?', hi: '`len(obj)` kaunsa method bulata hai?' }, options: ['obj.len()', 'obj.__len__()', 'obj.__size__()', 'obj.length'], answer: 1, why: { en: 'Built-ins call dunder methods.', hi: 'Built-ins dunder methods bulate hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class N:\n    def __init__(self, v):\n        self.v = v\n    def __add__(self, o):\n        return N(self.v + o.v)\n\nprint((N(2) + N(3)).v)', answer: '5', out: true, why: { en: '+ called __add__.', hi: '+ ne __add__ bulaya.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class P:\n    def __init__(self, x):\n        self.x = x\n\nprint(P(1) == P(1))', answer: 'False', out: true, why: { en: 'Without __eq__, == checks identity.', hi: '__eq__ ke bina == identity check karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class Box:\n    def __init__(self, items):\n        self.items = items\n    def __len__(self):\n        return len(self.items)\n\nprint(len(Box([1, 2, 3])), bool(Box([])))', answer: '3 False', out: true, why: { en: 'bool falls back to __len__.', hi: 'bool __len__ par wapas jaata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class Sq:\n    def __getitem__(self, i):\n        if i >= 4:\n            raise IndexError\n        return i * i\n\nprint(list(Sq()), 9 in Sq())', answer: '[0, 1, 4, 9] True', out: true, why: { en: '__getitem__ alone makes the object iterable, and in uses that.', hi: 'Akela __getitem__ object ko iterable banata hai, aur in usi ko use karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class Add:\n    def __init__(self, n):\n        self.n = n\n    def __call__(self, x):\n        return x + self.n\n\nf = Add(5)\nprint(f(10), f(f(0)))', answer: '15 10', out: true, why: { en: '__call__ makes the object callable.', hi: '__call__ object ko callable banata hai.' } },
      { q: { en: 'Your class defines `__eq__`. What happens to `__hash__` if you don\'t define it?', hi: 'Tumhari class `__eq__` define karti hai. `__hash__` define na karo to kya hota hai?' }, options: [{ en: 'It keeps the default', hi: 'Default rehta hai' }, { en: 'It is set to None, so objects are unhashable', hi: 'None ho jaata hai, objects unhashable ho jaate hain' }, { en: 'Python generates one from __eq__', hi: 'Python __eq__ se bana deta hai' }], answer: 1, why: { en: 'Equal objects must hash equally, so Python removes the default.', hi: 'Barabar objects ka hash barabar hona chahiye, isliye Python default hata deta hai.' } },
      { q: { en: 'Why is `__radd__` needed for `sum(list_of_money)`?', hi: '`sum(list_of_money)` ke liye `__radd__` kyun chahiye?' }, options: [{ en: 'sum starts with 0 + first item, and int cannot add Money', hi: 'sum 0 + pehla item se shuru hota hai, aur int Money nahi jod sakta' }, { en: 'sum adds from right to left', hi: 'sum daayein se baayein jodta hai' }, { en: 'It is not needed', hi: 'Zaroori nahi' }], answer: 0, why: { en: 'Python then tries money.__radd__(0).', hi: 'Tab Python money.__radd__(0) try karta hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `Vector(x, y)` with `__add__`, `__sub__`, `__mul__` (by a number), `__rmul__`, `__eq__` and `__repr__` returning `Vector(x, y)`.', hi: '`Vector(x, y)` likho jisme `__add__`, `__sub__`, `__mul__` (number se), `__rmul__`, `__eq__` aur `Vector(x, y)` lautane wala `__repr__` ho.' }, starter: 'class Vector:\n    pass\n',
      test: c`a, b = Vector(1, 2), Vector(3, 5)
assert repr(a + b) == "Vector(4, 7)", f"a + b gave {a + b!r}"
assert b - a == Vector(2, 3) and a * 3 == Vector(3, 6) and 2 * b == Vector(6, 10)
assert a != b and Vector(0, 0) == Vector(0, 0)
assert (a.x, a.y) == (1, 2), "Operators must not change the inputs"`, solution: 'class Vector:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\n\n    def __sub__(self, other):\n        return Vector(self.x - other.x, self.y - other.y)\n\n    def __mul__(self, k):\n        return Vector(self.x * k, self.y * k)\n\n    def __rmul__(self, k):\n        return self * k\n\n    def __eq__(self, other):\n        return (self.x, self.y) == (other.x, other.y)\n\n    def __repr__(self):\n        return f"Vector({self.x}, {self.y})"' } },
    { exercise: { task: { en: 'Write `Money(rupees)` with `__add__` (Money + Money or Money + number, returning Money; `NotImplemented` otherwise), `__radd__` so `sum()` works, `__eq__`, and `__str__` returning `Rs 1,250.50` style text.', hi: '`Money(rupees)` likho jisme `__add__` (Money + Money ya Money + number, Money lautaye; baaki par `NotImplemented`), `__radd__` taaki `sum()` chale, `__eq__`, aur `Rs 1,250.50` jaisa text lautane wala `__str__` ho.' }, starter: 'class Money:\n    pass\n',
      test: c`total = sum([Money(1250.5), Money(99), Money(30.25)])
assert isinstance(total, Money) and str(total) == "Rs 1,379.75", f"Got {total}"
assert Money(10) + 5 == Money(15) and 5 + Money(10) == Money(15)
try:
    Money(1) + "x"
    raise AssertionError("Money + str should raise TypeError")
except TypeError:
    pass`, solution: 'class Money:\n    def __init__(self, rupees):\n        self.rupees = round(rupees, 2)\n\n    def __add__(self, other):\n        if isinstance(other, Money):\n            return Money(self.rupees + other.rupees)\n        if isinstance(other, (int, float)):\n            return Money(self.rupees + other)\n        return NotImplemented\n\n    def __radd__(self, other):\n        return self + other\n\n    def __eq__(self, other):\n        return isinstance(other, Money) and self.rupees == other.rupees\n\n    def __str__(self):\n        return f"Rs {self.rupees:,.2f}"' } },
    { exercise: { task: { en: 'Write `Fraction(n, d)` that stores itself in lowest terms (use `math.gcd`; the denominator is always positive), with `__add__`, `__mul__`, `__eq__` and `__str__` returning `n/d`.', hi: '`Fraction(n, d)` likho jo khud ko sabse chhote roop mein rakhe (`math.gcd` use karo; denominator hamesha positive), aur `__add__`, `__mul__`, `__eq__` aur `n/d` lautane wala `__str__` ho.' }, starter: 'import math\n\nclass Fraction:\n    pass\n',
      test: c`assert str(Fraction(6, 8)) == "3/4", f"Fraction(6, 8) should print 3/4, got {Fraction(6, 8)}"
assert str(Fraction(1, -2)) == "-1/2", "Keep the denominator positive"
assert Fraction(1, 2) + Fraction(1, 3) == Fraction(5, 6)
assert str(Fraction(1, 2) + Fraction(1, 2)) == "1/1"
assert Fraction(2, 3) * Fraction(3, 4) == Fraction(1, 2)
assert Fraction(2, 4) == Fraction(1, 2)`, solution: 'import math\n\nclass Fraction:\n    def __init__(self, n, d):\n        if d < 0:\n            n, d = -n, -d\n        g = math.gcd(n, d)\n        self.n = n // g\n        self.d = d // g\n\n    def __add__(self, other):\n        return Fraction(self.n * other.d + other.n * self.d, self.d * other.d)\n\n    def __mul__(self, other):\n        return Fraction(self.n * other.n, self.d * other.d)\n\n    def __eq__(self, other):\n        return (self.n, self.d) == (other.n, other.d)\n\n    def __str__(self):\n        return f"{self.n}/{self.d}"' } },
    { exercise: { task: { en: 'Write `Version(text)` (like `"1.10.2"`) that compares correctly. Use `@total_ordering` with `__eq__` and `__lt__`, and `__repr__` returning the original dotted text. Then print the versions in `releases` sorted, as a list.', hi: '`Version(text)` (jaise `"1.10.2"`) likho jo sahi compare ho. `__eq__` aur `__lt__` ke saath `@total_ordering` use karo, aur `__repr__` original dotted text lautaye. Phir `releases` ke versions sorted list ki tarah print karo.' }, starter: 'from functools import total_ordering\n\nreleases = ["1.10.0", "1.2.5", "1.9.2", "2.0", "1.2.10"]\n',
      test: c`assert Version("1.10.0") > Version("1.9.2") and Version("2.0") >= Version("2.0") and Version("1.2") <= Version("1.2.1")
assert Version("3.0") == Version("3.0") and not (Version("3.0") < Version("3.0"))
assert rerun() == "[1.2.5, 1.2.10, 1.9.2, 1.10.0, 2.0]"
assert rerun(releases=["0.1", "0.0.9"]) == "[0.0.9, 0.1]"`, solution: 'from functools import total_ordering\n\n\n@total_ordering\nclass Version:\n    def __init__(self, text):\n        self.text = text\n        self.parts = tuple(int(p) for p in text.split("."))\n\n    def __eq__(self, other):\n        return self.parts == other.parts\n\n    def __lt__(self, other):\n        return self.parts < other.parts\n\n    def __repr__(self):\n        return self.text\n\n\nreleases = ["1.10.0", "1.2.5", "1.9.2", "2.0", "1.2.10"]\nprint(sorted(Version(v) for v in releases))' } },
    { exercise: { task: { en: 'Write `Student(name, marks)` with `__lt__` comparing marks (and `__repr__` returning the name), so that `sorted(students)` and `max(students)` work without a `key`.', hi: '`Student(name, marks)` likho jisme marks compare karne wala `__lt__` (aur naam lautane wala `__repr__`) ho, taaki `sorted(students)` aur `max(students)` bina `key` ke chalein.' }, starter: 'class Student:\n    pass\n',
      test: c`group = [Student("Asha", 88), Student("Ravi", 72), Student("Meera", 95)]
assert repr(sorted(group)) == "[Ravi, Asha, Meera]", f"Got {sorted(group)!r}"
assert repr(max(group)) == "Meera" and repr(min(group)) == "Ravi"
assert Student("A", 1) < Student("B", 2)`, solution: 'class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n\n    def __lt__(self, other):\n        return self.marks < other.marks\n\n    def __repr__(self):\n        return self.name' } },
    { exercise: { task: { en: 'Write a hashable `Point(x, y)`: `__eq__` and `__hash__` based on `(x, y)`, so duplicates disappear in a set and equal points find the same dict entry.', hi: 'Hashable `Point(x, y)` likho: `(x, y)` par based `__eq__` aur `__hash__`, taaki set mein duplicates hat jaayein aur barabar points wahi dict entry dhoondh lein.' }, starter: 'class Point:\n    pass\n',
      test: c`pts = {Point(1, 2), Point(1, 2), Point(2, 1)}
assert len(pts) == 2, f"The set should hold 2 points, got {len(pts)}"
d = {Point(0, 0): "origin"}
assert d[Point(0, 0)] == "origin"
assert Point(3, 4) == Point(3, 4) and Point(3, 4) != Point(4, 3)
assert hash(Point(5, 6)) == hash(Point(5, 6))`, solution: 'class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __eq__(self, other):\n        return (self.x, self.y) == (other.x, other.y)\n\n    def __hash__(self):\n        return hash((self.x, self.y))' } },
    { exercise: { task: { en: 'Write `Playlist(songs)` with `__len__`, `__getitem__` (index or slice, passed to the list), case-insensitive `__contains__`, and `__iter__` (return `iter(...)` of the list).', hi: '`Playlist(songs)` likho jisme `__len__`, `__getitem__` (index ya slice, list ko pass), case-insensitive `__contains__`, aur `__iter__` (list ka `iter(...)` lautao) ho.' }, starter: 'class Playlist:\n    pass\n',
      test: c`p = Playlist(["Kesariya", "Ilahi", "Safarnama"])
assert len(p) == 3 and p[0] == "Kesariya" and p[-1] == "Safarnama" and p[0:2] == ["Kesariya", "Ilahi"]
assert "ILAHI" in p and "Hawa" not in p
assert list(p) == ["Kesariya", "Ilahi", "Safarnama"] and [s[0] for s in p] == ["K", "I", "S"]
for name in ["__len__", "__getitem__", "__contains__", "__iter__"]:
    assert name in Playlist.__dict__, f"Define {name}"`, solution: 'class Playlist:\n    def __init__(self, songs):\n        self.songs = list(songs)\n\n    def __len__(self):\n        return len(self.songs)\n\n    def __getitem__(self, index):\n        return self.songs[index]\n\n    def __contains__(self, song):\n        return song.lower() in [s.lower() for s in self.songs]\n\n    def __iter__(self):\n        return iter(self.songs)' } },
    { exercise: { task: { en: 'Write `Deck`: 52 cards as strings like `"10♥"`, made with `for suit in "♠♥♦♣"` then `for rank in ["2", ..., "10", "J", "Q", "K", "A"]`. Add only `__len__` and `__getitem__`, and check that `len`, indexing, slicing, `in` and loops all work.', hi: '`Deck` likho: `"10♥"` jaise strings mein 52 cards, `for suit in "♠♥♦♣"` phir `for rank in ["2", ..., "10", "J", "Q", "K", "A"]` se bane. Sirf `__len__` aur `__getitem__` jodo, aur dekho ki `len`, indexing, slicing, `in` aur loops sab chalte hain.' }, starter: 'class Deck:\n    pass\n',
      test: c`d = Deck()
assert len(d) == 52 and d[0] == "2♠" and d[12] == "A♠" and d[13] == "2♥" and d[-1] == "A♣"
assert d[:3] == ["2♠", "3♠", "4♠"] and "Q♥" in d and "1♠" not in d
assert sum(1 for card in d if card.startswith("10")) == 4
assert "__iter__" not in Deck.__dict__, "No __iter__ needed: __getitem__ is enough"`, solution: 'class Deck:\n    RANKS = [str(n) for n in range(2, 11)] + ["J", "Q", "K", "A"]\n\n    def __init__(self):\n        self.cards = [rank + suit for suit in "♠♥♦♣" for rank in self.RANKS]\n\n    def __len__(self):\n        return len(self.cards)\n\n    def __getitem__(self, index):\n        return self.cards[index]' } },
    { exercise: { task: { en: 'Write `Matrix(rows)` with `__getitem__` taking `(i, j)`, `__add__`, `__matmul__` (raise `ValueError` if the sizes don\'t fit) and `__eq__` comparing rows. Results are new Matrix objects.', hi: '`Matrix(rows)` likho jisme `(i, j)` lene wala `__getitem__`, `__add__`, `__matmul__` (size mel na khaaye to `ValueError`) aur rows compare karne wala `__eq__` ho. Results naye Matrix objects hon.' }, starter: 'class Matrix:\n    pass\n',
      test: c`A = Matrix([[1, 2], [3, 4]])
B = Matrix([[5, 6], [7, 8]])
assert A[1, 0] == 3
assert A + B == Matrix([[6, 8], [10, 12]])
assert A @ B == Matrix([[19, 22], [43, 50]]), "Check your matrix multiplication"
C = Matrix([[1, 2, 3]])
D = Matrix([[1], [2], [3]])
assert C @ D == Matrix([[14]]) and D @ C == Matrix([[1, 2, 3], [2, 4, 6], [3, 6, 9]])
try:
    C @ C
    raise AssertionError("1x3 @ 1x3 should raise ValueError")
except ValueError:
    pass`, solution: 'class Matrix:\n    def __init__(self, rows):\n        self.rows = [list(r) for r in rows]\n        self.n, self.m = len(rows), len(rows[0])\n\n    def __getitem__(self, pos):\n        i, j = pos\n        return self.rows[i][j]\n\n    def __add__(self, other):\n        return Matrix([[self[i, j] + other[i, j] for j in range(self.m)] for i in range(self.n)])\n\n    def __matmul__(self, other):\n        if self.m != other.n:\n            raise ValueError("sizes do not fit")\n        return Matrix([[sum(self[i, k] * other[k, j] for k in range(self.m))\n                        for j in range(other.m)] for i in range(self.n)])\n\n    def __eq__(self, other):\n        return self.rows == other.rows' } },
    { exercise: { task: { en: 'Write `Polynomial(coeffs)` where `[1, 0, 2]` means 1 + 0x + 2x². Add `__call__(x)` to evaluate it, `__add__` (add coefficient by coefficient; lists can have different lengths) and `__repr__` returning `Polynomial([...])`.', hi: '`Polynomial(coeffs)` likho jahan `[1, 0, 2]` matlab 1 + 0x + 2x². Evaluate karne ke liye `__call__(x)`, `__add__` (coefficient-by-coefficient jodo; lists ki lambai alag ho sakti hai) aur `Polynomial([...])` lautane wala `__repr__` jodo.' }, starter: 'class Polynomial:\n    pass\n',
      test: c`p = Polynomial([1, 0, 2])
assert p(0) == 1 and p(3) == 19 and p(-1) == 3, "p(x) = 1 + 2x^2"
q = Polynomial([5, 1])
assert repr(p + q) == "Polynomial([6, 1, 2])", f"Got {p + q!r}"
assert repr(q + p) == "Polynomial([6, 1, 2])"
assert list(map(Polynomial([0, 1]), [4, 5])) == [4, 5]`, solution: 'class Polynomial:\n    def __init__(self, coeffs):\n        self.coeffs = list(coeffs)\n\n    def __call__(self, x):\n        return sum(c * x ** i for i, c in enumerate(self.coeffs))\n\n    def __add__(self, other):\n        n = max(len(self.coeffs), len(other.coeffs))\n        a = self.coeffs + [0] * (n - len(self.coeffs))\n        b = other.coeffs + [0] * (n - len(other.coeffs))\n        return Polynomial([x + y for x, y in zip(a, b)])\n\n    def __repr__(self):\n        return f"Polynomial({self.coeffs})"' } },
    { exercise: { task: { en: 'Write a callable `Multiplier(factor)`, then use it with `map` to print the list `nums` multiplied by `factor`.', hi: 'Callable `Multiplier(factor)` likho, phir `map` ke saath use karke `nums` ki list ko `factor` se guna karke print karo.' }, starter: 'class Multiplier:\n    pass\n\nnums = [1, 2, 3, 4]\nfactor = 3\n',
      test: c`assert Multiplier(4)(5) == 20 and callable(Multiplier(1))
assert rerun() == "[3, 6, 9, 12]"
assert rerun(nums=[10, -1], factor=-2) == "[-20, 2]"
import linecache
assert "map(" in "".join(linecache.getlines("main.py")), "Use map with a Multiplier"`, solution: 'class Multiplier:\n    def __init__(self, factor):\n        self.factor = factor\n\n    def __call__(self, x):\n        return x * self.factor\n\nnums = [1, 2, 3, 4]\nfactor = 3\nprint(list(map(Multiplier(factor), nums)))' } },
    { exercise: { task: { en: 'Write a callable `RunningAverage`: each call `avg(value)` adds the value and returns the average so far, rounded to 2 decimals. It is falsy (`__bool__`) before the first value.', hi: 'Callable `RunningAverage` likho: har call `avg(value)` value jode aur ab tak ka average 2 decimal round karke lautaye. Pehli value se pehle ye falsy (`__bool__`) ho.' }, starter: 'class RunningAverage:\n    pass\n',
      test: c`avg = RunningAverage()
assert not avg, "Should be falsy before any value"
assert [avg(v) for v in [80, 90, 70, 100, 61]] == [80.0, 85.0, 80.0, 85.0, 80.2]
assert avg
other = RunningAverage()
assert other(5) == 5.0, "Each RunningAverage keeps its own numbers"`, solution: 'class RunningAverage:\n    def __init__(self):\n        self.total = 0\n        self.count = 0\n\n    def __call__(self, value):\n        self.total += value\n        self.count += 1\n        return round(self.total / self.count, 2)\n\n    def __bool__(self):\n        return self.count > 0' } },
    { exercise: { task: { en: 'Write `EvenNumbers(limit)` for the even numbers from 0 up to (not including) `limit`. `__len__` and `__contains__` must work **without building a list** (use maths), and `__iter__` can return `iter(range(...))`.', hi: '0 se `limit` tak (`limit` chhod kar) even numbers ke liye `EvenNumbers(limit)` likho. `__len__` aur `__contains__` **list banaye bina** (maths se) chalein, aur `__iter__` `iter(range(...))` lauta sakta hai.' }, starter: 'class EvenNumbers:\n    pass\n',
      test: c`e = EvenNumbers(10)
assert list(e) == [0, 2, 4, 6, 8] and len(e) == 5
assert 4 in e and 5 not in e and 10 not in e and -2 not in e
assert len(EvenNumbers(11)) == 6 and len(EvenNumbers(0)) == 0
big = EvenNumbers(10 ** 15)
assert len(big) == 5 * 10 ** 14 and (10 ** 15 - 2) in big`, solution: 'class EvenNumbers:\n    def __init__(self, limit):\n        self.limit = limit\n\n    def __len__(self):\n        return (self.limit + 1) // 2\n\n    def __contains__(self, n):\n        return n % 2 == 0 and 0 <= n < self.limit\n\n    def __iter__(self):\n        return iter(range(0, self.limit, 2))' } },
    { exercise: { task: { en: 'Write `Sentence(text)` where `len()` is the number of words, `s[i]` is word i, loops go over words, `in` checks a word case-insensitively, and `str()` returns the text.', hi: '`Sentence(text)` likho jahan `len()` shabdon ki ginti ho, `s[i]` shabd i ho, loops shabdon par chalein, `in` shabd ko case ignore karke check kare, aur `str()` text lautaye.' }, starter: 'class Sentence:\n    pass\n',
      test: c`s = Sentence("Practice makes a coder Perfect")
assert len(s) == 5 and s[0] == "Practice" and s[-1] == "Perfect"
assert [w.lower() for w in s][:2] == ["practice", "makes"]
assert "perfect" in s and "PRACTICE" in s and "fect" not in s
assert str(s) == "Practice makes a coder Perfect"`, solution: 'class Sentence:\n    def __init__(self, text):\n        self.text = text\n        self.words = text.split()\n\n    def __len__(self):\n        return len(self.words)\n\n    def __getitem__(self, i):\n        return self.words[i]\n\n    def __contains__(self, word):\n        return word.lower() in [w.lower() for w in self.words]\n\n    def __str__(self):\n        return self.text' } },
    { exercise: { task: { en: 'Write `Stock` that works like a dict of item → quantity: `s["rice"]` gives 0 for unknown items, `s["rice"] = 5` raises `ValueError` for negative numbers, `del s["rice"]` removes it, `len(s)` counts items, and `"rice" in s` is True only when the quantity is above 0.', hi: '`Stock` likho jo item → quantity ki dict ki tarah chale: anjaan items par `s["rice"]` 0 de, `s["rice"] = 5` negative par `ValueError` de, `del s["rice"]` hata de, `len(s)` items gine, aur `"rice" in s` tabhi True ho jab quantity 0 se zyada ho.' }, starter: 'class Stock:\n    pass\n',
      test: c`s = Stock()
assert s["rice"] == 0
s["rice"] = 10
s["dal"] = 0
s["rice"] += 5
assert s["rice"] == 15 and len(s) == 2
assert "rice" in s and "dal" not in s and "salt" not in s
try:
    s["oil"] = -1
    raise AssertionError("A negative quantity should raise ValueError")
except ValueError:
    pass
del s["rice"]
assert s["rice"] == 0 and len(s) == 1`, solution: 'class Stock:\n    def __init__(self):\n        self.items = {}\n\n    def __getitem__(self, item):\n        return self.items.get(item, 0)\n\n    def __setitem__(self, item, qty):\n        if qty < 0:\n            raise ValueError("quantity cannot be negative")\n        self.items[item] = qty\n\n    def __delitem__(self, item):\n        del self.items[item]\n\n    def __len__(self):\n        return len(self.items)\n\n    def __contains__(self, item):\n        return self.items.get(item, 0) > 0' } },
    { exercise: { task: { en: 'Write `Duration(minutes)` with `__add__`, `__sub__` (raise `ValueError` if the result would be negative), `@total_ordering` comparisons, `__bool__` (False for 0) and `__str__` like `1h 05m`.', hi: '`Duration(minutes)` likho jisme `__add__`, `__sub__` (result negative ho to `ValueError`), `@total_ordering` comparisons, `__bool__` (0 par False) aur `1h 05m` jaisa `__str__` ho.' }, starter: 'from functools import total_ordering\n\nclass Duration:\n    pass\n',
      test: c`a, b = Duration(65), Duration(50)
assert str(a) == "1h 05m" and str(a + b) == "1h 55m" and str(a - b) == "0h 15m"
assert b < a and a >= b and Duration(30) == Duration(30) and not Duration(0) and Duration(1)
assert str(max([Duration(10), Duration(125), Duration(60)])) == "2h 05m"
try:
    b - a
    raise AssertionError("A negative duration should raise ValueError")
except ValueError:
    pass`, solution: 'from functools import total_ordering\n\n\n@total_ordering\nclass Duration:\n    def __init__(self, minutes):\n        self.minutes = minutes\n\n    def __add__(self, other):\n        return Duration(self.minutes + other.minutes)\n\n    def __sub__(self, other):\n        if other.minutes > self.minutes:\n            raise ValueError("duration cannot be negative")\n        return Duration(self.minutes - other.minutes)\n\n    def __eq__(self, other):\n        return self.minutes == other.minutes\n\n    def __lt__(self, other):\n        return self.minutes < other.minutes\n\n    def __bool__(self):\n        return self.minutes != 0\n\n    def __str__(self):\n        h, m = divmod(self.minutes, 60)\n        return f"{h}h {m:02d}m"' } },
  ],
};
