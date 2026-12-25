// DSA › Arrays › 2. Dynamic arrays, amortised analysis, 2D layout. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

const DYN_GEN = '[()] + [R.choice([("append", R.randint(0, 9)), ("append", R.randint(0, 9)), ("append", R.randint(0, 9)), ("pop",), ("get", R.randint(-1, 6)), ("set", R.randint(-1, 6), R.randint(0, 9)), ("size",), ("capacity",)]) for _ in range(R.randint(1, 30))]';
const VEC_GEN = '[()] + [R.choice([("append", R.randint(0, 9)), ("insert", R.randint(-1, 5), R.randint(0, 9)), ("insert", 0, R.randint(0, 9)), ("remove_at", R.randint(-1, 5)), ("to_list",), ("capacity",), ("find", R.randint(0, 9))]) for _ in range(R.randint(1, 30))]';

export default lesson('dynamic-arrays', 'Dynamic arrays: how lists grow, amortised cost and 2D layout', 'Dynamic arrays: list kaise badhti hai, amortised cost aur 2D layout',
  p(`A plain array has a **fixed size** chosen when it is created. A **dynamic array** (Python \`list\`, Java \`ArrayList\`, C++ \`vector\`) hides that: it keeps a fixed block with some spare room, called its **capacity**, and a separate **size** (how many slots are in use). When an append finds the block full, it

1. allocates a new block, usually **twice** as large,
2. copies every element across (O(n) for that one append),
3. frees the old block.

That sounds slow, but because the capacity doubles, expensive copies become rarer and rarer. Appending n items copies at most 1 + 2 + 4 + … + n/2 < n elements in total, so the **amortised** (average over a long sequence) cost per append is O(1). This is the most important example of **amortised analysis**: an occasional expensive step is paid for by many cheap ones.

Growing by a constant amount (say +10 each time) does **not** work: copies add up to 10 + 20 + 30 + … ≈ n²/20, so appends become O(n) on average. Doubling (CPython actually grows by about 1.125× plus a constant, Java by 1.5×) is what keeps it O(1).

Shrinking uses the same idea in reverse: halve the capacity when the array is only a **quarter** full. Halving at half full would let one append and one pop alternately trigger copies (thrashing).`,
    `Saade array ka **size fixed** hota hai jo banate waqt chuna jaata hai. **Dynamic array** (Python \`list\`, Java \`ArrayList\`, C++ \`vector\`) ise chhupa deta hai: ye kuch khaali jagah wala fixed block rakhta hai, jise **capacity** kehte hain, aur alag se **size** (kitne slots use mein hain). Jab append ko block bhara mile, to wo

1. naya block banata hai, aam taur par **dugna** bada,
2. har element copy karta hai (us ek append ke liye O(n)),
3. purana block chhod deta hai.

Ye dheema lagta hai, lekin capacity dugni hone se mehnge copies kam se kam hote jaate hain. n items append karne mein kul 1 + 2 + 4 + … + n/2 < n elements copy hote hain, isliye har append ki **amortised** (lambi sequence par ausat) keemat O(1) hai. Ye **amortised analysis** ka sabse zaroori udaharan hai: kabhi-kabhaar ka mehnga kadam bahut saare saste kadmon se chuka diya jaata hai.

Fixed maatra se badhana (har baar +10) kaam **nahi** karta: copies 10 + 20 + 30 + … ≈ n²/20 ho jaate hain, isliye ausat append O(n) ban jaata hai. Dugna karna (CPython asal mein lagbhag 1.125× plus ek constant, Java 1.5×) hi ise O(1) rakhta hai.

Chhota karna isi idea ko ulta use karta hai: capacity tab aadhi karo jab array sirf **ek-chauthai** bhara ho. Aadha bhara hone par aadha karne se ek append aur ek pop baari-baari copies karwa sakte hain (thrashing).`),

  h('Watching a list grow', 'List ko badhte dekhna'),
  ex('Capacity jumps of a Python list', 'Python list ki capacity ki chhalaangein', c`import sys

a = []
last = sys.getsizeof(a)
print("len 0 ->", last, "bytes")
for i in range(40):
    a.append(i)
    size = sys.getsizeof(a)
    if size != last:          # the list just reallocated a bigger block
        print(f"len {len(a):2} -> {size} bytes")
        last = size`,
    `- \`sys.getsizeof\` reports the list object's memory, including its spare slots (4 bytes per pointer in the Python of this website, 8 bytes on your own computer: the numbers there are twice as big, 56, 88, 120 …).
- The size stays flat for a while and then jumps: each jump is a reallocation that copies all current pointers. The gaps between jumps get wider as the list grows, which is exactly why the average append is O(1).
- The exact numbers depend on the Python version; the pattern is what matters.`,
    `- \`sys.getsizeof\` list object ki memory batata hai, khaali slots samet (is website ke Python mein har pointer 4 bytes, tumhare apne computer par 8 bytes: wahan numbers dugne honge, 56, 88, 120 …).
- Size kuch der barabar rehta hai phir uchhalta hai: har uchhaal ek reallocation hai jo saare maujooda pointers copy karta hai. List badhne ke saath uchhaalon ke beech ki doori badhti jaati hai, isiliye ausat append O(1) hai.
- Sateek numbers Python version par nirbhar hain; pattern maayne rakhta hai.`),
  ex('Counting copies: doubling vs adding a constant', 'Copies ginna: dugna vs constant jodna', c`def copies(n, grow):
    cap, size, total = 1, 0, 0
    for _ in range(n):
        if size == cap:
            total += size          # copy every existing element
            cap = grow(cap)
        size += 1
    return total

n = 100_000
print("doubling :", copies(n, lambda c: 2 * c))
print("+100 each:", copies(n, lambda c: c + 100))`,
    `- With doubling the total number of copies stays below n (here 131,071 ≈ 1.3·n): O(1) per append on average.
- Growing by 100 each time copies about n²/200 ≈ 50 million elements for the same n: O(n) per append on average. Multiplying by any constant factor > 1 gives O(1); adding a constant does not.`,
    `- Dugna karne par kul copies n se kam rehti hain (yahan 131,071 ≈ 1.3·n): ausat har append O(1).
- Har baar 100 badhane par same n ke liye lagbhag n²/200 ≈ 5 crore elements copy hote hain: ausat har append O(n). 1 se bade kisi bhi constant se guna karna O(1) deta hai; constant jodna nahi.`),

  h('2D arrays in memory', 'Memory mein 2D arrays'),
  ex('Row-major indexing and the aliasing trap', 'Row-major indexing aur aliasing ka jaal', c`rows, cols = 3, 4
flat = list(range(rows * cols))         # one block, row after row
def at(r, c):
    return flat[r * cols + c]            # row-major address
print(at(1, 2), at(2, 3))

bad = [[0] * cols] * rows                # three references to ONE row
bad[0][0] = 9
print(bad)
good = [[0] * cols for _ in range(rows)] # three separate rows
good[0][0] = 9
print(good)`,
    `- NumPy, C and images store a grid as one flat block **row by row** (row-major). Cell (r, c) lives at index r·cols + c; reversing it, index k is row k // cols, column k % cols.
- \`[[0] * cols] * rows\` copies the **reference** to one inner list, so changing one row changes "all" of them. Always build 2D lists with a comprehension.`,
    `- NumPy, C aur images grid ko ek flat block mein **row dar row** rakhte hain (row-major). Cell (r, c) index r·cols + c par hai; ulta, index k row k // cols, column k % cols hai.
- \`[[0] * cols] * rows\` ek hi inner list ka **reference** copy karta hai, isliye ek row badalne se "saari" badal jaati hain. 2D lists hamesha comprehension se banao.`),
  tip(`When you know the final size, preallocate: \`out = [0] * n\` and fill by index. It avoids reallocations and is often faster than appending in a loop.`,
    `Jab aakhri size pata ho, pehle se jagah banao: \`out = [0] * n\` aur index se bharo. Isse reallocations bachte hain aur ye aksar loop mein append karne se tez hai.`),
  warn(`"Amortised O(1)" is an average, not a promise for each call. Real-time systems (audio, games) that can't tolerate one slow append preallocate or use structures without big copies.`,
    `"Amortised O(1)" ausat hai, har call ka vaada nahi. Real-time systems (audio, games) jo ek bhi dheema append nahi seh sakte, pehle se jagah banate hain ya bade copies ke bina structures use karte hain.`),

  quiz(
    mcq('Appending n items with capacity doubling copies about how many elements in total?', 'Capacity doubling ke saath n items append karne mein kul lagbhag kitne elements copy hote hain?', ['Fewer than 2n', 'About n²/2', 'n log n', 'Exactly n'], 0, '1 + 2 + 4 + … < 2n.', '1 + 2 + 4 + … < 2n.'),
    mcq('Why shrink at 1/4 full rather than 1/2?', '1/2 ke bajaye 1/4 bhara hone par kyun chhota karein?', [['To avoid copy thrashing when appends and pops alternate', 'Append aur pop baari-baari hone par copy thrashing se bachne'], ['To save more memory', 'Zyada memory bachane'], ['Python requires it', 'Python zaroori karta hai']], 0, 'After halving at 1/4 the array is half full, so it can grow or shrink a lot before the next copy.', '1/4 par aadha karne ke baad array aadha bhara hai, isliye agle copy se pehle bahut badh ya ghat sakta hai.'),
    mcq('In a row-major grid with 5 columns, where is cell (2, 3)?', '5 columns wale row-major grid mein cell (2, 3) kahan?', ['13', '17', '11', '23'], 0, '2·5 + 3.', '2·5 + 3.'),
    mcq('Growing a dynamic array by +k slots each time makes appends…', 'Dynamic array ko har baar +k slots badhane se appends…', [['O(n) amortised', 'O(n) amortised'], ['O(1) amortised', 'O(1) amortised'], ['O(log n)', 'O(log n)']], 0, 'Copies sum to about n²/(2k).', 'Copies jodkar lagbhag n²/(2k).'),
    out('g = [[0] * 2] * 2\ng[1][0] = 5\nprint(g)', '[[5, 0], [5, 0]]', 'Both rows are the same object.', 'Dono rows ek hi object.'),
    out('cols = 4\nk = 9\nprint(k // cols, k % cols)', '2 1', 'Index 9 is row 2, column 1.', 'Index 9 row 2, column 1.'),
  ),

  h('Practice: build your own dynamic array', 'Practice: apna dynamic array banao'),
  cls({ name: 'DynamicArray', en: 'Implement `DynamicArray` with an explicit capacity. Start with capacity 1 and size 0. `append(x)`: if full, double the capacity first. `get(i)` returns the item or −1 if i is out of range [0, size). `set(i, x)` stores x and returns True, or returns False if out of range. `pop()` removes and returns the last item (−1 if empty); afterwards, if capacity > 1 and size ≤ capacity // 4, halve the capacity. `size()` and `capacity()` return the numbers.', hi: 'Explicit capacity wala `DynamicArray` banao. Capacity 1 aur size 0 se shuru. `append(x)`: bhara ho to pehle capacity dugni karo. `get(i)` item return kare ya i range [0, size) se bahar ho to −1. `set(i, x)` x rakhe aur True return kare, ya range se bahar ho to False. `pop()` aakhri item hata kar return kare (khaali ho to −1); uske baad agar capacity > 1 aur size ≤ capacity // 4, capacity aadhi karo. `size()` aur `capacity()` numbers return karein.',
    starter: c`class DynamicArray:
    def __init__(self):
        pass
`,
    sol: c`class DynamicArray:
    def __init__(self):
        self._cap = 1
        self._n = 0
        self._data = [None] * self._cap

    def _resize(self, new_cap):
        new = [None] * new_cap
        for i in range(self._n):          # copy the used part
            new[i] = self._data[i]
        self._data, self._cap = new, new_cap

    def append(self, x):
        if self._n == self._cap:
            self._resize(2 * self._cap)
        self._data[self._n] = x
        self._n += 1

    def get(self, i):
        return self._data[i] if 0 <= i < self._n else -1

    def set(self, i, x):
        if 0 <= i < self._n:
            self._data[i] = x
            return True
        return False

    def pop(self):
        if self._n == 0:
            return -1
        self._n -= 1
        x = self._data[self._n]
        self._data[self._n] = None
        if self._cap > 1 and self._n <= self._cap // 4:
            self._resize(self._cap // 2)
        return x

    def size(self):
        return self._n

    def capacity(self):
        return self._cap`,
    ops: '[[(), ("append", 5), ("capacity",), ("append", 6), ("capacity",), ("append", 7), ("capacity",), ("get", 2), ("get", 3), ("set", 0, 9), ("get", 0), ("pop",), ("pop",), ("capacity",), ("pop",), ("pop",), ("capacity",), ("size",)]]', gen: DYN_GEN, n: 40 }),
  cls({ name: 'Vector', en: 'Extend the idea: `Vector` starts with capacity 2. `append(x)` doubles when full. `insert(i, x)` inserts before index i for 0 ≤ i ≤ size (shifting items right; double first if full) and returns True, else returns False. `remove_at(i)` removes and returns the item at i (shifting left) or returns −1 if out of range; then if capacity > 2 and size ≤ capacity // 4, halve the capacity. `find(x)` returns the first index of x or −1. `to_list()` returns the items as a list. `capacity()` returns the capacity.', hi: 'Idea aage badhao: `Vector` capacity 2 se shuru. `append(x)` bhara ho to dugna. `insert(i, x)` 0 ≤ i ≤ size ke liye index i se pehle daale (items right khiskaao; bhara ho to pehle dugna) aur True return kare, warna False. `remove_at(i)` i wala item hata kar return kare (left khiskaao) ya range se bahar ho to −1; phir agar capacity > 2 aur size ≤ capacity // 4, capacity aadhi karo. `find(x)` x ka pehla index ya −1. `to_list()` items list mein. `capacity()` capacity return kare.',
    starter: c`class Vector:
    def __init__(self):
        pass
`,
    sol: c`class Vector:
    def __init__(self):
        self.cap, self.n = 2, 0
        self.data = [None] * 2

    def _grow_to(self, new_cap):
        new = [None] * new_cap
        new[:self.n] = self.data[:self.n]
        self.data, self.cap = new, new_cap

    def append(self, x):
        self.insert(self.n, x)

    def insert(self, i, x):
        if not 0 <= i <= self.n:
            return False
        if self.n == self.cap:
            self._grow_to(2 * self.cap)
        for k in range(self.n, i, -1):     # shift right, from the end
            self.data[k] = self.data[k - 1]
        self.data[i] = x
        self.n += 1
        return True

    def remove_at(self, i):
        if not 0 <= i < self.n:
            return -1
        x = self.data[i]
        for k in range(i, self.n - 1):     # shift left
            self.data[k] = self.data[k + 1]
        self.n -= 1
        self.data[self.n] = None
        if self.cap > 2 and self.n <= self.cap // 4:
            self._grow_to(self.cap // 2)
        return x

    def find(self, x):
        for k in range(self.n):
            if self.data[k] == x:
                return k
        return -1

    def to_list(self):
        return self.data[:self.n]

    def capacity(self):
        return self.cap`,
    ops: '[[(), ("append", 1), ("append", 2), ("insert", 1, 9), ("to_list",), ("capacity",), ("insert", 5, 0), ("remove_at", 0), ("to_list",), ("find", 2), ("remove_at", 0), ("remove_at", 0), ("capacity",)]]', gen: VEC_GEN, n: 40 }),
  cls({ name: 'OrderedStream', en: '`OrderedStream(n)` receives n (id, value) pairs in any order, ids 1..n. `insert(id, value)` stores the value and returns the **longest run of values starting at the current pointer** that are now all present (the pointer starts at 1 and moves past the returned run). Return a list (possibly empty).', hi: '`OrderedStream(n)` n (id, value) jode kisi bhi kram mein leta hai, ids 1..n. `insert(id, value)` value rakhe aur **current pointer se shuru hone wali sabse lambi line** ki values return kare jo ab sab maujood hain (pointer 1 se shuru hota hai aur lautaayi line ke aage badhta hai). List return karo (khaali bhi ho sakti hai).',
    starter: c`class OrderedStream:
    def __init__(self, n):
        pass
`,
    sol: c`class OrderedStream:
    def __init__(self, n):
        self.values = [None] * (n + 2)
        self.ptr = 1

    def insert(self, id_key, value):
        self.values[id_key] = value
        out = []
        while self.values[self.ptr] is not None:
            out.append(self.values[self.ptr])
            self.ptr += 1
        return out`,
    ops: '[[(6,), (\'insert\', 2, \'b\'), (\'insert\', 4, \'d\'), (\'insert\', 3, \'c\'), (\'insert\', 1, \'a\'), (\'insert\', 6, \'f\'), (\'insert\', 5, \'e\')]]', gen: '(lambda n: [(n,)] + [("insert", i, chr(96 + i)) for i in R.sample(range(1, n + 1), n)])(R.randint(1, 9))', n: 20 }),
  cls({ name: 'CustomStack', en: '`CustomStack(max_size)`: `push(x)` adds x if the stack has fewer than max_size items. `pop()` removes and returns the top, or −1 if empty. `increment(k, val)` adds val to the **bottom** k items (all items if fewer). Use a plain list as the array.', hi: '`CustomStack(max_size)`: `push(x)` x jode agar stack mein max_size se kam items hon. `pop()` top hata kar return kare, ya khaali ho to −1. `increment(k, val)` **neeche ke** k items mein val jode (kam hon to sab mein). Array ke roop mein saadi list use karo.',
    starter: c`class CustomStack:
    def __init__(self, max_size):
        pass
`,
    sol: c`class CustomStack:
    def __init__(self, max_size):
        self.max_size = max_size
        self.items = []

    def push(self, x):
        if len(self.items) < self.max_size:
            self.items.append(x)

    def pop(self):
        return self.items.pop() if self.items else -1

    def increment(self, k, val):
        for i in range(min(k, len(self.items))):
            self.items[i] += val`,
    ops: '[[(2,), (\'increment\', 4, 1), (\'pop\',), (\'push\', 1), (\'increment\', 1, 3), (\'push\', 0), (\'push\', 3), (\'increment\', 5, 4), (\'increment\', 1, 5), (\'increment\', 3, 4), (\'pop\',), (\'pop\',)]]', gen: '[(R.randint(1, 4),)] + [R.choice([("push", R.randint(0, 9)), ("pop",), ("increment", R.randint(0, 5), R.randint(1, 9))]) for _ in range(R.randint(1, 20))]', n: 30 }),
  cls({ name: 'ParkingSystem', en: '`ParkingSystem(big, medium, small)` has that many free slots of each size. `add_car(car_type)` (1 = big, 2 = medium, 3 = small) parks the car if a slot of that size is free and returns True, else False. Store the counts in a small array indexed by car type.', hi: '`ParkingSystem(big, medium, small)` mein har size ke utne khaali slots hain. `add_car(car_type)` (1 = big, 2 = medium, 3 = small) us size ka slot khaali ho to car park kare aur True return kare, warna False. Counts car type se indexed chhote array mein rakho.',
    starter: c`class ParkingSystem:
    def __init__(self, big, medium, small):
        pass
`,
    sol: c`class ParkingSystem:
    def __init__(self, big, medium, small):
        self.free = [0, big, medium, small]

    def add_car(self, car_type):
        if self.free[car_type] > 0:
            self.free[car_type] -= 1
            return True
        return False`,
    ops: '[[(2, 2, 0), (\'add_car\', 3), (\'add_car\', 1), (\'add_car\', 2), (\'add_car\', 3), (\'add_car\', 3), (\'add_car\', 3)]]', gen: '[(R.randint(0, 2), R.randint(0, 2), R.randint(0, 2))] + [("add_car", R.randint(1, 3)) for _ in range(R.randint(1, 10))]', n: 20 }),
  cls({ name: 'Bank', en: '`Bank(balance)` gets a list; account i (1-indexed) has balance[i − 1]. `transfer(a, b, money)`, `deposit(a, money)` and `withdraw(a, money)` return True and apply the change if every account number is valid (1..n) and the paying account has enough money; otherwise return False and change nothing.', hi: '`Bank(balance)` ek list leta hai; account i (1-indexed) ka balance balance[i − 1]. `transfer(a, b, money)`, `deposit(a, money)` aur `withdraw(a, money)` True return karke badlaav karein agar har account number sahi (1..n) ho aur dene wale account mein kaafi paisa ho; warna False aur kuch mat badlo.',
    starter: c`class Bank:
    def __init__(self, balance):
        pass
`,
    sol: c`class Bank:
    def __init__(self, balance):
        self.bal = balance[:]

    def _ok(self, a):
        return 1 <= a <= len(self.bal)

    def transfer(self, a, b, money):
        if self._ok(a) and self._ok(b) and self.bal[a - 1] >= money:
            self.bal[a - 1] -= money
            self.bal[b - 1] += money
            return True
        return False

    def deposit(self, a, money):
        if self._ok(a):
            self.bal[a - 1] += money
            return True
        return False

    def withdraw(self, a, money):
        if self._ok(a) and self.bal[a - 1] >= money:
            self.bal[a - 1] -= money
            return True
        return False`,
    ops: '[[([27, 6, 49],), (\'transfer\', 1, 4, 23), (\'deposit\', 4, 30), (\'withdraw\', 2, 30), (\'deposit\', 4, 1), (\'withdraw\', 4, 16), (\'transfer\', 4, 0, 39)]]', gen: '(lambda n: [([R.randint(0, 50) for _ in range(n)],)] + [R.choice([("transfer", R.randint(0, n + 1), R.randint(0, n + 1), R.randint(0, 40)), ("deposit", R.randint(0, n + 1), R.randint(0, 40)), ("withdraw", R.randint(0, n + 1), R.randint(0, 40))]) for _ in range(R.randint(1, 15))])(R.randint(1, 4))', n: 25 }),

  h('Practice: costs, layouts and in-place edits', 'Practice: keemat, layouts aur in-place badlaav'),
  fn({ en: 'This array grows gently: it starts with 4 slots, and when full it goes from N slots to N + N // 4 (25% more). Return the total number of items copied during n appends. Compare it with n: the ratio stays below a constant, so appends are still O(1) amortised.', hi: 'Ye array dheere badhta hai: 4 slots se shuru, aur bharne par N slots se N + N // 4 (25% zyada). n appends mein kul kitne items copy hue, return karo. n se compare karo: ratio ek constant se neeche rehta hai, isliye appends ab bhi O(1) amortised hain.', sig: 'copies_quarter(n)', one: true,
    sol: c`def copies_quarter(n):
    cap, size, total = 4, 0, 0
    for _ in range(n):
        if size == cap:
            total += size
            cap += cap // 4
        size += 1
    return total`, ref: c`def copies_quarter(n):
    total, cap = 0, 4
    while cap < n:            # every time the array is full and one more item comes
        total += cap
        cap += cap // 4
    return total`, gen: 'R.randint(0, 5000)', ex: ['copies_quarter(4) == 0', 'copies_quarter(5) == 4', 'copies_quarter(7) == 15', 'copies_quarter(5000) < 5 * 5000'] }),
  fn({ en: 'Return the list of capacities a dynamic array passes through while n items are appended, starting at capacity `start` and multiplying by `factor` (rounding up with `math.ceil`, and always growing by at least 1) whenever it is full. Include the starting capacity.', hi: 'n items append karte waqt dynamic array jin capacities se guzarta hai unki list, capacity `start` se shuru aur bhara hone par `factor` se guna (`math.ceil` se upar round, aur hamesha kam se kam 1 badhna). Shuruaati capacity bhi shaamil karo.', sig: 'capacity_steps(n, start, factor)',
    sol: c`import math

def capacity_steps(n, start, factor):
    caps = [start]
    cap = start
    for size in range(n):
        if size == cap:
            cap = max(cap + 1, math.ceil(cap * factor))
            caps.append(cap)
    return caps`, gen: '(R.randint(0, 200), R.randint(1, 4), R.choice([1.5, 2, 1.125, 3]))', ex: ['capacity_steps(10, 1, 2) == [1, 2, 4, 8, 16]', 'capacity_steps(0, 4, 2) == [4]'] }),
  fn({ en: 'Create an n × m grid filled with `val` where every row is a **separate** list (changing one row must not change others).', hi: 'n × m grid `val` se bhara banao jahan har row **alag** list ho (ek row badalne se doosri na badle).', sig: 'make_grid(n, m, val)',
    mode: 'lambda g, w, a: g == w and len({id(r) for r in g}) == len(g)',
    sol: c`def make_grid(n, m, val):
    return [[val] * m for _ in range(n)]`, gen: '(R.randint(1, 5), R.randint(0, 5), R.randint(0, 9))', ex: ['make_grid(2, 3, 0) == [[0, 0, 0], [0, 0, 0]]'] }),
  fn({ en: 'Row-major addressing: an array of `rows × cols` elements of `size` bytes starts at byte address `base`. Return the byte address of element (r, c).', hi: 'Row-major addressing: `size` bytes ke `rows × cols` elements ka array byte address `base` se shuru hota hai. Element (r, c) ka byte address return karo.', sig: 'element_address(base, r, c, cols, size)',
    sol: c`def element_address(base, r, c, cols, size):
    return base + (r * cols + c) * size`, gen: '(R.randint(0, 5000), R.randint(0, 9), R.randint(0, 9), 10, R.choice([1, 2, 4, 8]))', ex: ['element_address(1000, 2, 3, 10, 4) == 1092'] }),
  fn({ en: 'Reshape the flat list `original` into an m × n 2D list row by row. If the sizes don\'t match, return `[]`.', hi: 'Flat list `original` ko row dar row m × n 2D list mein badlo. Size mel na khaaye to `[]`.', sig: 'construct_2d(original, m, n)',
    sol: c`def construct_2d(original, m, n):
    if m * n != len(original):
        return []
    return [original[r * n:(r + 1) * n] for r in range(m)]`, gen: '(lambda m, n: (rand_list(R, m * n + R.choice([0, 0, 0, 1])), m, n))(R.randint(1, 4), R.randint(1, 4))', ex: ['construct_2d([-12, -17, -9, 19], 2, 2) == [[-12, -17], [-9, 19]]', 'construct_2d([13, -14], 1, 2) == [[13, -14]]'] }),
  fn({ en: 'Reshape the matrix `mat` into r × c (same row-major order). If impossible, return the original matrix.', hi: 'Matrix `mat` ko r × c mein badlo (same row-major kram). Namumkin ho to asli matrix return karo.', sig: 'matrix_reshape(mat, r, c)',
    sol: c`def matrix_reshape(mat, r, c):
    m, n = len(mat), len(mat[0])
    if m * n != r * c:
        return mat
    out = [[0] * c for _ in range(r)]
    for k in range(m * n):
        out[k // c][k % c] = mat[k // n][k % n]
    return out`, gen: '(lambda m, n: ([[R.randint(0, 9) for _ in range(n)] for _ in range(m)], *R.choice([(1, m * n), (m * n, 1), (n, m), (R.randint(1, 3), R.randint(1, 3))])))(R.randint(1, 4), R.randint(1, 4))', ex: ['matrix_reshape([[9], [0], [1], [6]], 1, 2) == [[9], [0], [1], [6]]', 'matrix_reshape([[1], [9]], 3, 1) == [[1], [9]]'] }),
  fn({ en: 'Shift the grid k times: each element moves one step right, the last of a row goes to the start of the next row, and the very last goes to (0, 0). Treat the grid as one flat row-major array.', hi: 'Grid ko k baar shift karo: har element ek kadam right, row ka aakhri agli row ki shuruaat par, aur bilkul aakhri (0, 0) par. Grid ko ek flat row-major array samjho.', sig: 'shift_grid(grid, k)',
    sol: c`def shift_grid(grid, k):
    m, n = len(grid), len(grid[0])
    total = m * n
    out = [[0] * n for _ in range(m)]
    for idx in range(total):
        new = (idx + k) % total
        out[new // n][new % n] = grid[idx // n][idx % n]
    return out`, ref: c`def shift_grid(grid, k):
    m, n = len(grid), len(grid[0])
    flat = [x for row in grid for x in row]
    for _ in range(k):
        flat = [flat[-1]] + flat[:-1]
    return [flat[i * n:(i + 1) * n] for i in range(m)]`, gen: '((lambda m, n: [[R.randint(0, 9) for _ in range(n)] for _ in range(m)])(R.randint(1, 4), R.randint(1, 4)), R.randint(0, 30))', ex: ['shift_grid([[5, 5, 7], [3, 3, 2]], 3) == [[3, 3, 2], [5, 5, 7]]', 'shift_grid([[7, 9, 9]], 25) == [[9, 7, 9]]'] }),
  fn({ en: 'Start with an empty target. For each i, insert nums[i] at position index[i]. Return the target. Write the insertion yourself by shifting (no `insert`).', hi: 'Khaali target se shuru. Har i ke liye nums[i] ko position index[i] par daalo. Target return karo. Insertion khud shifting se likho (`insert` nahi).', sig: 'create_target(nums, index)', forbid: ['insert'],
    sol: c`def create_target(nums, index):
    target = []
    for x, pos in zip(nums, index):
        target.append(None)
        for k in range(len(target) - 1, pos, -1):
            target[k] = target[k - 1]
        target[pos] = x
    return target`, ref: c`def create_target(nums, index):
    t = []
    for x, i in zip(nums, index):
        t.insert(i, x)
    return t`, gen: '(lambda n: (rand_list(R, n), [R.randint(0, i) for i in range(n)]))(R.randint(0, 8))', ex: ['create_target([-9, -13, 10, 7], [0, 0, 2, 2]) == [-13, -9, 7, 10]', 'create_target([-13, 11], [0, 0]) == [11, -13]'] }),
  fn({ en: 'Duplicate each zero in the fixed-length list `arr`, shifting the rest right; items pushed past the end are lost. Modify **in place** and return nothing.', hi: 'Fixed-length list `arr` mein har zero dohrao, baaki ko right khiskaate hue; aakhir se bahar gaye items kho jaate hain. **Jagah par** badlo aur kuch return mat karo.', sig: 'duplicate_zeros(arr)', one: true, mutate: 0,
    sol: c`def duplicate_zeros(arr):
    n = len(arr)
    zeros = arr.count(0)
    for i in range(n - 1, -1, -1):          # walk backwards, writing to the shifted spot
        j = i + zeros
        if j < n:
            arr[j] = arr[i]
        if arr[i] == 0:
            zeros -= 1
            if i + zeros < n:
                arr[i + zeros] = 0`, ref: c`def duplicate_zeros(arr):
    out = []
    for x in arr:
        out += [0, 0] if x == 0 else [x]
    arr[:] = out[:len(arr)]`, gen: 'rand_list(R, lo=0, hi=3, nmax=10)', ex: ['duplicate_zeros([3, 0, 0, 0, 0, 0, 0, 3]) == [3, 0, 0, 0, 0, 0, 0, 0]', 'duplicate_zeros([1, 3, 1, 2]) == [1, 3, 1, 2]'] }),
  fn({ en: 'For i = 0..n−2 in order: if nums[i] == nums[i + 1], double nums[i] and set nums[i + 1] to 0. Then move all zeros to the end (keeping order). Return the result.', hi: 'i = 0..n−2 kram se: agar nums[i] == nums[i + 1], to nums[i] dugna karo aur nums[i + 1] ko 0. Phir saare zeros aakhir mein le jao (kram rakhte hue). Result return karo.', sig: 'apply_operations(nums)', one: true,
    sol: c`def apply_operations(nums):
    a = nums[:]
    for i in range(len(a) - 1):
        if a[i] == a[i + 1]:
            a[i] *= 2
            a[i + 1] = 0
    w = 0
    for x in a:
        if x:
            a[w] = x
            w += 1
    for k in range(w, len(a)):
        a[k] = 0
    return a`, gen: 'rand_list(R, lo=0, hi=3, nmax=10)', ex: ['apply_operations([3, 3, 3, 1, 0, 3, 0, 1]) == [6, 3, 1, 3, 1, 0, 0, 0]', 'apply_operations([0, 2, 1, 1]) == [2, 2, 0, 0]'] }),
  fn({ en: 'In the sorted list `arr`, exactly one value occurs more than 25% of the time. Return it. (It must sit at index i and i + n//4 for some i.)', hi: 'Sorted list `arr` mein bilkul ek value 25% se zyada baar aati hai. Use return karo. (Wo kisi i ke liye index i aur i + n//4 dono par hogi.)', sig: 'special_integer(arr)', one: true,
    sol: c`def special_integer(arr):
    q = len(arr) // 4
    for i in range(len(arr) - q):
        if arr[i] == arr[i + q]:
            return arr[i]`, ref: c`from collections import Counter

def special_integer(arr):
    return next(v for v, c in Counter(arr).items() if c * 4 > len(arr))`, gen: '(lambda base, v: sorted(base + [v] * (len(base) // 3 + 1)))(R.sample(range(40), R.randint(4, 12)), 50 + R.randint(0, 5))', ex: ['special_integer([16, 18, 27, 28, 31, 32, 33, 38, 55, 55, 55]) == 55', 'special_integer([21, 23, 29, 35, 53, 53]) == 53'] }),
  fn({ en: 'Return the indices where `target` would appear after sorting `nums`, without sorting: count the elements smaller than target (start) and equal to it (how many).', hi: 'Sort karne ke baad `target` jin indices par aata, unhe bina sort kiye return karo: target se chhote elements (shuruaat) aur barabar wale (kitne) gino.', sig: 'target_indices(nums, target)', forbid: ['sort', 'sorted'],
    sol: c`def target_indices(nums, target):
    smaller = sum(1 for x in nums if x < target)
    equal = sum(1 for x in nums if x == target)
    return list(range(smaller, smaller + equal))`, ref: c`def target_indices(nums, target):
    s = sorted(nums)
    return [i for i, x in enumerate(s) if x == target]`, gen: '(rand_list(R, lo=0, hi=5), R.randint(0, 5))', ex: ['target_indices([3, 1, 1, 2, 4, 0, 2, 1, 3, 1], 1) == [1, 2, 3, 4]', 'target_indices([0, 1, 5, 5, 1, 5, 2], 4) == []'] }),
  fn({ en: 'Return the **amortised** cost per operation, as a float, for a sequence of operations given as a list of their actual costs. (Total cost / number of operations; 0.0 for an empty list.) Use it to check: costs of doubling appends [1, 2, 3, 1, 5, 1, 1, 1, 9] average to 2.67.', hi: 'Operations ki asli keematon ki list se har operation ki **amortised** keemat float mein. (Kul keemat / operations ki ginti; khaali list ke liye 0.0.) Isse check karo: doubling appends ki keematein [1, 2, 3, 1, 5, 1, 1, 1, 9] ka ausat 2.67.', sig: 'amortised_cost(costs)', one: true, mode: 'float',
    sol: c`def amortised_cost(costs):
    return sum(costs) / len(costs) if costs else 0.0`, gen: 'rand_list(R, lo=1, hi=20)', ex: ['abs(amortised_cost([1, 2, 3, 1, 5, 1, 1, 1, 9]) - 24 / 9) < 1e-9', 'amortised_cost([]) == 0.0'] }),
  fn({ en: 'Return the list of actual costs of n appends into a dynamic array starting at capacity 1 that doubles when full: an append costs 1, plus the number of elements copied if it triggered a resize.', hi: 'Capacity 1 se shuru, bhara hone par dugne hone wale dynamic array mein n appends ki asli keematon ki list: append ki keemat 1, plus copy hue elements ki ginti agar usne resize karwaya.', sig: 'append_costs(n)', one: true,
    sol: c`def append_costs(n):
    cap, size, out = 1, 0, []
    for _ in range(n):
        cost = 1
        if size == cap:
            cost += size
            cap *= 2
        size += 1
        out.append(cost)
    return out`, gen: 'R.randint(0, 60)', ex: ['append_costs(9) == [1, 2, 3, 1, 5, 1, 1, 1, 9]'] }),
  fn({ en: '`arr` has distinct integers; `pieces` is a list of integer lists. Return `True` if arr can be formed by concatenating the pieces in some order **without** reordering inside a piece.', hi: '`arr` mein distinct integers hain; `pieces` integer lists ki list. Agar arr pieces ko kisi kram mein jodkar (piece ke andar kram badle **bina**) ban sake to `True`.', sig: 'can_form_array(arr, pieces)',
    sol: c`def can_form_array(arr, pieces):
    first = {p[0]: p for p in pieces}
    i = 0
    while i < len(arr):
        p = first.get(arr[i])
        if p is None or arr[i:i + len(p)] != p:
            return False
        i += len(p)
    return True`, ref: c`from itertools import permutations

def can_form_array(arr, pieces):
    return any([x for p in perm for x in p] == arr for perm in permutations(pieces))`, gen: '(lambda arr: (lambda cuts: (arr, R.sample([arr[a:b] for a, b in zip([0] + cuts, cuts + [len(arr)])], len(cuts) + 1) if R.random() < 0.7 else [arr[::-1]]))(sorted(R.sample(range(1, len(arr)), min(3, len(arr) - 1)))))(R.sample(range(1, 30), R.randint(2, 7)))', ex: ['can_form_array([20, 14, 28, 27], [[28], [27], [14], [20]]) is True', 'can_form_array([11, 17], [[17, 11]]) is False'] }),
);
