// DSA › Arrays › Array-based classes: list growth experiments, score boards, ciphers, grids. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});

const SUBST = c`class SubstitutionCipher:
    """Replaces each capital letter by the letter at the same place in key."""

    def __init__(self, key):
        self._forward = key
        back = [""] * 26
        for i, ch in enumerate(key):
            back[ord(ch) - 65] = chr(i + 65)
        self._backward = "".join(back)

    def _change(self, text, table):
        return "".join(table[ord(ch) - 65] if "A" <= ch <= "Z" else ch for ch in text)

    def encrypt(self, text):
        return self._change(text, self._forward)

    def decrypt(self, text):
        return self._change(text, self._backward)
`;

export default lesson('array-classes', 'Array-based classes: how lists grow, score boards, ciphers and grids', 'Array-based classes: lists kaise badhti hain, score boards, ciphers aur grids',
  p(`This lesson looks **inside** Python's list, and then builds useful classes on top of arrays.

**What a list really stores.** A Python list is a *referential array*: a row of equal-sized slots, and each slot holds only the **address** of an object. It is like a school register that lists locker numbers, not the bags themselves. That is why one list can mix numbers, strings and other lists, and why two slots can point to the same object.

**Compact arrays.** A string stores its characters directly, side by side: a *compact array*. For numbers you can use the module \`array\`: \`array("i", [3, 5, 8])\` stores the raw integers. It uses much less memory (4 bytes per number instead of an 8-byte address plus a whole number object) and is faster to walk through, but every item must have the same type. NumPy arrays, the base of machine learning in Python, are compact arrays too.`,
    `Ye lesson Python ki list ke **andar** dekhta hai, phir arrays ke upar kaam ki classes banata hai.

**List asal mein kya rakhti hai.** Python list ek *referential array* hai: barabar size ke slots ki row, aur har slot mein sirf ek object ka **pata**. Jaise school register jisme locker numbers likhe hon, khud bags nahi. Isiliye ek list mein numbers, strings aur doosri lists mil sakti hain, aur do slots ek hi object ki taraf ishaara kar sakte hain.

**Compact arrays.** String apne characters seedhe, saath-saath rakhti hai: *compact array*. Numbers ke liye module \`array\` hai: \`array("i", [3, 5, 8])\` asli integers rakhta hai. Memory bahut kam lagti hai (8-byte pata plus poora number object ki jagah 4 bytes per number) aur chalna tez hai, par har item ka type same hona chahiye. NumPy arrays, Python mein machine learning ki neev, bhi compact arrays hain.`),

  h('Watching a list grow', 'List ko badhte dekhna'),
  ex('Measure the memory after every append', 'Har append ke baad memory naapo', c`import sys
from array import array

data, last = [], None
for k in range(20):
    size = sys.getsizeof(data)          # bytes used by the list object itself
    if size != last:
        print("length", k, "->", size, "bytes")
        last = size
    data.append(None)

print("1000 numbers as a compact array:", sys.getsizeof(array("i", range(1000))), "bytes")
print("the same as a list of addresses:", sys.getsizeof(list(range(1000))), "bytes (plus the numbers)")`,
    `- The size stays the same for a while and then jumps. At each jump Python moved the list to a bigger block with **spare room**, so the next appends are free of copying.
- The jumps get further apart as the list grows. That is the reason why append is O(1) **on average** (amortised).
- An address takes 4 bytes in the Python of this website and 8 bytes on your own computer (there the list starts at 56 bytes and the 1000 addresses need about 8,000). So the last two lines look alike here, but the list needs its 1000 number objects **on top**, about 16 to 28 bytes each.
- The exact numbers depend on the Python version, but the staircase shape is always there.`,
    `- Size kuch der same rehta hai, phir uchhalta hai. Har uchhaal par Python list ko bade block mein le gaya jisme **extra jagah** hai, isliye agle appends mein copy nahi hoti.
- List badhne par uchhaal door-door hote jaate hain. Isiliye append **ausat** mein O(1) hai (amortised).
- Ek pata is website ke Python mein 4 bytes leta hai, tumhare apne computer par 8 bytes (wahan list 56 bytes se shuru hoti hai aur 1000 pate lagbhag 8,000 bytes lete hain). Isliye yahan aakhri do lines milti-julti hain, par list ko apne 1000 number objects **alag se** chahiye, har ek lagbhag 16 se 28 bytes.
- Sahi numbers Python version par nirbhar hain, par seedhi jaisa shape hamesha rahega.`),
  p(`**Paying with savings.** Here is a nice way to see why doubling is cheap. Say storing one item costs 1 coin, and copying k items to a new block costs k coins. Charge every append **3 coins**: 1 for itself, and 2 go into a piggy bank. When the array of size k is full, the k/2 newest items have saved 2 coins each, that is k coins: exactly enough to pay for copying k items. The bank never goes below zero, so n appends cost at most 3n coins in total: O(n).

If instead you add a **fixed** number of slots each time (say 10 more), the copies are 10 + 20 + 30 + …, which grows like n². No fixed charge can cover that.

**Shrinking.** When many items are removed, memory should be given back. Halve the array when it is less than a **quarter** full. If you shrink as soon as it is less than *half* full, an unlucky mix of append and pop makes it grow and shrink again and again: every operation would cost O(n).`,
    `**Bachat se paisa dena.** Doubling saste kyun hai, ye dekhne ka accha tareeka: maano ek item rakhne ka 1 coin, aur k items naye block mein copy karne ke k coins. Har append se **3 coins** lo: 1 apne liye, aur 2 gullak mein. Jab size k ka array bhar jaaye, k/2 naye items ne 2-2 coins bachaaye hain, yaani k coins: k items copy karne ke liye bilkul kaafi. Gullak kabhi zero se neeche nahi jaati, isliye n appends kul zyada se zyada 3n coins: O(n).

Agar har baar **fixed** slots jodo (maano 10 aur), to copies 10 + 20 + 30 + … hoti hain, jo n² jaisi badhti hain. Koi fixed charge ise cover nahi kar sakta.

**Shrink karna.** Bahut items hatne par memory wapas deni chahiye. Array ko aadha karo jab wo **chauthai** se kam bhara ho. Agar *aadhe* se kam hote hi shrink karoge, to append aur pop ka bura mel use baar-baar badhaayega aur ghataayega: har operation O(n) ho jaayega.`),

  h('Which list operations are slow?', 'Kaunse list operations dheeme hain?'),
  ex('Same job, different speed', 'Wahi kaam, alag speed', c`import time

def seconds(job):
    runs, spent = 0, 0
    start = time.perf_counter()
    while spent < 0.05:                 # repeat quick jobs: one run is too short for the clock
        job()
        runs += 1
        spent = time.perf_counter() - start
    return spent / runs

n = 20000
def pop_front():
    a = list(range(n))
    while a: a.pop(0)
def pop_back():
    a = list(range(n))
    while a: a.pop()
def build_append():
    a = []
    for i in range(n): a.append(i)
def build_extend():
    a = []
    a.extend(range(n))
def build_comprehension():
    a = [i for i in range(n)]

print("pop(0) is slower than pop() by about", round(seconds(pop_front) / seconds(pop_back)), "times")
print("append loop / extend        :", round(seconds(build_append) / seconds(build_extend), 1))
print("append loop / comprehension :", round(seconds(build_append) / seconds(build_comprehension), 1))`,
    `- \`pop(0)\` shifts all remaining items one slot left: O(n) each time. \`pop()\` removes the last item: O(1). For 20,000 items the gap is large, and it grows with n.
- \`extend\` and comprehensions have the same Big-O as an append loop, but run inside fast built-in code and can reserve the memory once, so they win by a constant factor.
- Measured numbers change from run to run. What matters is the **pattern**.`,
    `- \`pop(0)\` baaki saare items ko ek slot left khiskaata hai: har baar O(n). \`pop()\` aakhri item hataata hai: O(1). 20,000 items par antar bada hai, aur n ke saath badhta hai.
- \`extend\` aur comprehensions ka Big-O append loop jaisa hi hai, par wo tez built-in code mein chalte hain aur memory ek hi baar le sakte hain, isliye constant factor se jeette hain.
- Naape gaye numbers har baar badalte hain. Zaroori baat **pattern** hai.`),
  tip(`Building a long string? Collect the pieces in a list and call \`"".join(pieces)\` once. Repeated \`s += piece\` may copy the whole string every time.`,
    `Lambi string bana rahe ho? Tukde list mein jamaa karo aur ek baar \`"".join(pieces)\` bulao. Baar-baar \`s += piece\` har baar poori string copy kar sakta hai.`),
  warn(`\`[[0] * 3] * 2\` makes one inner list and puts its address in both rows, so changing one row changes "both". Write \`[[0] * 3 for _ in range(2)]\`.`,
    `\`[[0] * 3] * 2\` ek hi andar wali list banata hai aur uska pata dono rows mein rakhta hai, isliye ek row badalne par "dono" badalti hain. \`[[0] * 3 for _ in range(2)]\` likho.`),

  quiz(
    mcq('What does each slot of a Python list hold?', 'Python list ke har slot mein kya hota hai?', [['The address (reference) of an object', 'Ek object ka pata (reference)'], ['The object itself', 'Khud object'], ['The type of the object', 'Object ka type']], 0, 'That is why lists can mix types.', 'Isiliye lists mein types mil sakte hain.'),
    mcq('Growing from k to 2k slots now costs **3k** coins instead of k, and storing an item costs 1. What fixed charge per append is enough?', 'k se 2k slots badhne ki keemat ab k ki jagah **3k** coins hai, aur item rakhne ki 1. Har append ka kitna fixed charge kaafi hai?', ['7', '3', '4', '6'], 0, 'When 2k slots are full, the k newest items must have saved 3·2k = 6k coins: 6 each, plus 1 for storing.', 'Jab 2k slots bharte hain, k naye items ne 3·2k = 6k coins bachaaye hone chahiye: har ek 6, plus rakhne ka 1.'),
    mcq('An array grows by 25% each time it is full (N → N + N/4). n appends cost…', 'Array har baar bharne par 25% badhta hai (N → N + N/4). n appends ki keemat…', ['O(n)', 'O(n²)', 'O(n log n)', 'O(2ⁿ)'], 0, 'Any percentage growth works: the copies form a geometric series.', 'Koi bhi percentage badhat chalti hai: copies geometric series banati hain.'),
    mcq('The array is cut to **exactly** its number of items whenever it is less than half full. Alternating append and pop near that border costs…', 'Array aadhe se kam bharte hi **bilkul** items ki ginti jitna kaat diya jaata hai. Us border ke paas baari-baari append aur pop ki keemat…', [['O(n) each: O(n²) in total', 'Har ek O(n): kul O(n²)'], ['O(1) each', 'Har ek O(1)'], ['O(log n) each', 'Har ek O(log n)']], 0, 'After cutting it is full, so the next append doubles it, and a couple of pops cut it again.', 'Kaatne ke baad wo bhara hota hai, isliye agla append dugna karta hai, aur ek-do pops phir kaat dete hain.'),
    mcq('Cost of `data.remove(x)` on a list of n items, x in the middle?', 'n items ki list par `data.remove(x)`, x beech mein ho to keemat?', ['O(n)', 'O(1)', 'O(log n)'], 0, 'It searches from the front and then shifts everything behind x.', 'Wo aage se dhoondhta hai aur phir x ke peeche ka sab khiskaata hai.'),
    mcq('To find a value that is missing from an unsorted list, every correct method must look at all n items. Why?', 'Unsorted list mein jo value nahi hai use dhoondhne ke liye har sahi tareeke ko saare n items dekhne padte hain. Kyun?', [['An item you skipped could be exactly the value you answer', 'Jo item tumne chhoda wahi value ho sakti hai jo tum bataoge'], ['Lists are stored backwards', 'Lists ulti rakhi hoti hain'], ['Python forbids skipping', 'Python chhodne nahi deta']], 0, 'This is a lower bound argument: Ω(n).', 'Ye lower bound ki daleel hai: Ω(n).'),
    out('row = [0] * 2\ngrid = [row, row]\ngrid[0][1] = 5\nprint(grid)', '[[0, 5], [0, 5]]', 'Both rows are the same list.', 'Dono rows ek hi list hain.'),
    out('a = [1, 2, 3, 4]\na.insert(1, 9)\na.pop(0)\nprint(a, len(a))', '[9, 2, 3, 4] 4', 'insert shifts right, pop(0) shifts left.', 'insert right khiskaata hai, pop(0) left.'),
  ),

  h('Practice: how lists grow', 'Practice: lists kaise badhti hain'),
  fn({ en: '**Experiment.** Start with an empty list and append `None` n times. Return the lengths k (1 ≤ k ≤ n) at which `sys.getsizeof` of the list became **bigger** right after the k-th append: the moments when the old capacity was used up. (The checker runs the same experiment on the same Python.)', hi: '**Experiment.** Khaali list se shuru karke n baar `None` append karo. Wo lengths k (1 ≤ k ≤ n) return karo jin par k-ve append ke theek baad list ka `sys.getsizeof` **badh** gaya: wo pal jab purani capacity khatam hui. (Checker usi Python par wahi experiment chalata hai.)', sig: 'growth_points(n)', one: true, n: 6,
    sol: c`import sys

def growth_points(n):
    data, points = [], []
    size = sys.getsizeof(data)
    for k in range(1, n + 1):
        data.append(None)
        now = sys.getsizeof(data)
        if now > size:
            points.append(k)
            size = now
    return points`, gen: 'R.randint(0, 3000)', ex: ['growth_points(1) == [1]', 'len(growth_points(100)) < 25'] }),
  fn({ en: '**Experiment.** Build a list of n items by appending, then `pop()` until it is empty. Return the lengths left right after those pops that made `sys.getsizeof` **smaller** (Python gives memory back only sometimes).', hi: '**Experiment.** Append karke n items ki list banao, phir khaali hone tak `pop()` karo. Wo bachi lengths return karo jo un pops ke theek baad thi jinse `sys.getsizeof` **ghata** (Python memory kabhi-kabhi hi wapas deta hai).', sig: 'shrink_points(n)', one: true, n: 6,
    sol: c`import sys

def shrink_points(n):
    data = []
    for _ in range(n):
        data.append(None)
    points, size = [], sys.getsizeof(data)
    while data:
        data.pop()
        now = sys.getsizeof(data)
        if now < size:
            points.append(len(data))
        size = now
    return points`, gen: 'R.randint(0, 2000)', ex: ['shrink_points(0) == []', 'len(shrink_points(500)) >= 1'] }),
  fn({ en: '**Experiment.** Does it matter how the list was born? Create `data = [None] * start`, then append `extra` more items. Return the lengths at which `sys.getsizeof` grew. Try start = 0, 4, 7, 100 and compare.', hi: '**Experiment.** Kya farak padta hai ki list kaise bani? `data = [None] * start` banao, phir `extra` items aur append karo. Wo lengths return karo jin par `sys.getsizeof` badha. start = 0, 4, 7, 100 try karke compare karo.', sig: 'growth_from(start, extra)', n: 8,
    sol: c`import sys

def growth_from(start, extra):
    data = [None] * start
    points, size = [], sys.getsizeof(data)
    for _ in range(extra):
        data.append(None)
        now = sys.getsizeof(data)
        if now > size:
            points.append(len(data))
            size = now
    return points`, gen: '(R.randint(0, 200), R.randint(0, 300))', ex: ['growth_from(5, 1) == [6]'] }),
  fn({ en: '**Piggy bank.** An array starts with 1 slot and doubles when full. Every append brings in `charge` coins; storing the item costs 1 coin, and growing from k to 2k slots costs `copy_cost`·k coins (paid just before storing). Return the **lowest** bank balance seen during n appends (start with balance 0; look after each append). If it is never negative, the charge is enough.', hi: '**Gullak.** Array 1 slot se shuru hota hai aur bharne par dugna. Har append `charge` coins laata hai; item rakhne ka 1 coin lagta hai, aur k se 2k slots badhne ke `copy_cost`·k coins (rakhne se theek pehle). n appends ke dauraan **sabse kam** balance return karo (balance 0 se shuru; har append ke baad dekho). Kabhi negative na ho to charge kaafi hai.', sig: 'lowest_balance(n, charge, copy_cost)',
    sol: c`def lowest_balance(n, charge, copy_cost):
    slots, bank, lowest = 1, 0, None
    for used in range(n):
        bank += charge
        if used == slots:
            bank -= copy_cost * slots      # move everything to a block twice as big
            slots *= 2
        bank -= 1
        if lowest is None or bank < lowest:
            lowest = bank
    return lowest`, gen: '(R.randint(1, 200), R.randint(1, 8), R.randint(1, 4))', ex: ['lowest_balance(100, 3, 1) >= 0', 'lowest_balance(100, 2, 1) < 0', 'lowest_balance(1000, 7, 3) >= 0'] }),
  fn({ en: '**Compare shrinking rules.** `ops` is a string of `"a"` (append) and `"p"` (pop; never on an empty array). The array starts with 1 slot and doubles when full. After a pop with n items left and N slots, the rule decides: `"half"`: if n < N/4, go to N // 2 slots; `"exact4"`: if n < N/4, go to max(n, 1) slots; `"exact2"`: if n < N/2, go to max(n, 1) slots. Each op costs 1, and each resize costs the number of items copied. Return the total cost.', hi: '**Shrink ke niyam compare karo.** `ops` mein `"a"` (append) aur `"p"` (pop; khaali array par kabhi nahi). Array 1 slot se shuru aur bharne par dugna. Pop ke baad n items aur N slots hon to niyam: `"half"`: n < N/4 ho to N // 2 slots; `"exact4"`: n < N/4 ho to max(n, 1) slots; `"exact2"`: n < N/2 ho to max(n, 1) slots. Har op ki keemat 1, aur har resize ki keemat copy hue items. Kul keemat return karo.', sig: 'total_cost(ops, rule)',
    sol: c`def total_cost(ops, rule):
    n, slots, cost = 0, 1, 0
    for op in ops:
        cost += 1
        if op == "a":
            if n == slots:
                cost += n
                slots *= 2
            n += 1
            continue
        n -= 1
        if rule == "half" and 4 * n < slots and slots > 1:
            cost += n
            slots //= 2
        elif rule == "exact4" and 4 * n < slots and slots > 1:
            cost += n
            slots = max(n, 1)
        elif rule == "exact2" and 2 * n < slots and slots > 1:
            cost += n
            slots = max(n, 1)
    return cost`, gen: '((lambda: (lambda s: s)("a" * R.randint(1, 20) + "".join(R.choice(["apap", "pa", "a", "ppaa"]) for _ in range(R.randint(0, 6)))))(), R.choice(["half", "exact4", "exact2"]))', ex: ['total_cost("aaaa", "half") == 7', 'total_cost("a" * 65 + "ppa" * 20 + "a" * 20, "exact2") > 2 * total_cost("a" * 65 + "ppa" * 20 + "a" * 20, "half")'] }),
  cls({ name: 'TightArray', en: 'Build a dynamic array that never moves an item twice. Capacity starts at 1 and doubles when full. `insert(i, x)` (0 ≤ i ≤ size): if the array is full, copy every item **directly to its final slot** in the new block; otherwise shift the items behind i. `get(i)` allows negative indexes like a Python list and raises `IndexError` outside the range. `size()`, and `writes()`: the total number of slots written so far (each item copied, shifted or stored counts 1).', hi: 'Aisa dynamic array banao jo kisi item ko do baar na hilaye. Capacity 1 se shuru, bharne par dugni. `insert(i, x)` (0 ≤ i ≤ size): array bhara ho to har item ko naye block mein **seedhe uske aakhri slot** mein copy karo; warna i ke peeche ke items khiskaao. `get(i)` Python list ki tarah negative indexes leta hai aur range se bahar `IndexError` deta hai. `size()`, aur `writes()`: ab tak kul kitne slots likhe gaye (copy, shift ya store hua har item 1).',
    starter: c`class TightArray:
    def __init__(self):
        self._slots = [None]
        self._n = 0

    def insert(self, i, x):
        pass

    def get(self, i):
        pass

    def size(self):
        pass

    def writes(self):
        pass
`,
    sol: c`class TightArray:
    def __init__(self):
        self._slots = [None]
        self._n = 0
        self._writes = 0

    def insert(self, i, x):
        n = self._n
        if n == len(self._slots):
            new = [None] * (2 * n)
            for k in range(i):
                new[k] = self._slots[k]
            for k in range(i, n):
                new[k + 1] = self._slots[k]        # already in the final place
            self._slots = new
            self._writes += n
        else:
            for k in range(n, i, -1):
                self._slots[k] = self._slots[k - 1]
            self._writes += n - i
        self._slots[i] = x
        self._writes += 1
        self._n += 1

    def get(self, i):
        if i < 0:
            i += self._n
        if not 0 <= i < self._n:
            raise IndexError("index out of range")
        return self._slots[i]

    def size(self):
        return self._n

    def writes(self):
        return self._writes`,
    ops: '[[(), ("insert", 0, 5), ("insert", 0, 7), ("insert", 1, 9), ("get", 0), ("get", 1), ("get", -1), ("get", 3), ("writes",), ("size",)]]',
    gen: '(lambda k: [()] + [x for j in range(k) for x in (("insert", R.randint(0, j), R.randint(0, 99)), ("get", R.randint(-k, k)))] + [("writes",), ("size",)])(R.randint(1, 12))' }),
  fn({ en: 'Removing the **value** at index i from a list of n items: `remove` first compares items 0..i (i + 1 comparisons) and then shifts the n − 1 − i items behind it. Return `(comparisons, shifts, total)`. Look at the totals: what do you notice?', hi: 'n items ki list se index i par rakhi **value** hataana: `remove` pehle items 0..i compare karta hai (i + 1 comparisons) aur phir peeche ke n − 1 − i items khiskaata hai. `(comparisons, shifts, total)` return karo. Totals dekho: kya dikhta hai?', sig: 'remove_work(n, i)',
    sol: c`def remove_work(n, i):
    comparisons, shifts = i + 1, n - 1 - i
    return comparisons, shifts, comparisons + shifts      # always n, wherever the value is`, gen: '(lambda n: (n, R.randrange(n)))(R.randint(1, 500))', ex: ['remove_work(10, 0) == (1, 9, 10)', 'remove_work(10, 9) == (10, 0, 10)'] }),
  fn({ en: 'Strings can\'t be changed, so `s = s + piece` copies all characters of s and of the piece into a new string. Starting from an empty string, the pieces have the given lengths. Return `(characters copied by repeated +, characters copied by one join)`.', hi: 'Strings badli nahi ja sakti, isliye `s = s + piece` s aur piece ke saare characters nayi string mein copy karta hai. Khaali string se shuru, tukdon ki lengths di hain. `(baar-baar + se copy hue characters, ek join se copy hue characters)` return karo.', sig: 'copy_work(lengths)', one: true,
    sol: c`def copy_work(lengths):
    size = plus = 0
    for k in lengths:
        size += k
        plus += size            # the whole new string is written again
    return plus, size`, gen: 'rand_list(R, lo=1, hi=9)', ex: ['copy_work([1, 1, 1, 1]) == (10, 4)', 'copy_work([]) == (0, 0)'] }),

  h('Practice: using arrays well', 'Practice: arrays ka accha use'),
  fn({ en: 'A list of n ≥ 6 numbers should contain 1..n − 5 once each, but five **extra** copies slipped in (n numbers in total, all between 1 and n − 5). Return the five extra values in increasing order, in O(n) with a list of marks. (A value may be extra more than once.)', hi: 'n ≥ 6 numbers ki list mein 1..n − 5 ek-ek baar hone chahiye the, par paanch **extra** copies aa gayi (kul n numbers, sab 1 aur n − 5 ke beech). Paanch extra values badhte kram mein, marks ki list se O(n) mein return karo. (Koi value ek se zyada baar extra ho sakti hai.)', sig: 'five_extras(nums)', one: true, forbid: ['Counter'],
    sol: c`def five_extras(nums):
    seen = [False] * (len(nums) - 4)
    extras = []
    for x in nums:
        if seen[x]:
            extras.append(x)
        seen[x] = True
    return sorted(extras)                 # always five items, so sorting is O(1)`, gen: '(lambda m: R.sample((lambda base: base + [R.randint(1, m) for _ in range(5)])(list(range(1, m + 1))), m + 5))(R.randint(1, 12))', ex: ['five_extras([1, 2, 3, 3, 3, 1, 2, 2]) == [1, 2, 2, 3, 3]', 'five_extras([1, 1, 1, 1, 1, 1]) == [1, 1, 1, 1, 1]'] }),
  fn({ en: 'Ticket codes are whole numbers written with k bits (0 to 2ᵏ − 1). `used` holds n codes and n < 2ᵏ. Return any code that is **not** used, in O(n) time: a list of n + 1 marks is enough, because among 0..n at least one code is free.', hi: 'Ticket codes k bits mein likhe whole numbers hain (0 se 2ᵏ − 1). `used` mein n codes hain aur n < 2ᵏ. Koi bhi code return karo jo use **nahi** hua, O(n) mein: n + 1 marks ki list kaafi hai, kyunki 0..n mein kam se kam ek code free hai.', sig: 'free_code(used, k)', mode: 'lambda g, w, a: isinstance(g, int) and 0 <= g < 2 ** a[1] and g not in a[0]',
    sol: c`def free_code(used, k):
    n = len(used)
    taken = [False] * (n + 1)
    for code in used:
        if code <= n:                    # bigger codes can't fill a place in 0..n
            taken[code] = True
    return taken.index(False)`, gen: '(lambda k: ([R.randint(0, 2 ** k - 1) for _ in range(R.randint(0, 2 ** k - 1))], k))(R.randint(1, 5))', ex: ['free_code([0, 1, 2], 2) == 3', 'free_code([], 1) in (0, 1)'] }),
  fn({ en: '**Joining two tables.** A holds pairs `(city, state)`, B holds pairs `(state, capital)`. Return all triples `(city, state, capital)` where the state matches, in any order. Group B by state in a dict first, so the work is O(n + m + number of answers), not n·m.', hi: '**Do tables jodna.** A mein jodiyan `(city, state)`, B mein `(state, capital)` hain. Saare triples `(city, state, capital)` return karo jahan state match kare, kisi bhi kram mein. Pehle B ko dict mein state se group karo, taaki kaam O(n + m + jawabon ki ginti) ho, n·m nahi.', sig: 'join_tables(A, B)', mode: 'sorted', big: '([(i, i % 5000) for i in range(20000)], [(i, -i) for i in range(20000)])', limit: 3,
    sol: c`def join_tables(A, B):
    by_key = {}
    for y, z in B:
        by_key.setdefault(y, []).append(z)
    return [(x, y, z) for x, y in A for z in by_key.get(y, [])]`, ref: c`def join_tables(A, B):
    return [(x, y, z) for x, y in A for y2, z in B if y == y2]`, gen: '([(R.choice("abc"), R.choice("xyz")) for _ in range(R.randint(0, 5))], [(R.choice("xyzw"), R.randint(1, 5)) for _ in range(R.randint(0, 5))])', ex: ['join_tables([("Pune", "MH"), ("Agra", "UP")], [("MH", "Mumbai"), ("GJ", "Gandhinagar")]) == [("Pune", "MH", "Mumbai")]'] }),
  fn({ en: 'A long message was cut into `n` parts numbered 0..n − 1, and the parts `(number, text)` arrived in any order. Some may be missing. Return the whole message, or the sorted list of missing numbers if it is incomplete. O(n): put each part straight into its slot.', hi: 'Lamba message `n` hisson mein kata, number 0..n − 1, aur hisse `(number, text)` kisi bhi kram mein aaye. Kuch gayab ho sakte hain. Poora message return karo, ya adhoora ho to gayab numbers ki sorted list. O(n): har hissa seedha apne slot mein rakho.', sig: 'assemble(parts, n)', forbid: ['sorted', 'sort'],
    sol: c`def assemble(parts, n):
    slots = [None] * n
    for number, text in parts:
        slots[number] = text
    missing = [i for i in range(n) if slots[i] is None]
    return missing if missing else "".join(slots)`, gen: '(lambda n: (lambda ps: (R.sample(ps, len(ps) if R.random() < 0.6 else R.randint(0, len(ps))), n))([(i, rand_str(R, R.randint(1, 3), "abc ")) for i in range(n)]))(R.randint(1, 7))', ex: ['assemble([(2, "do!"), (0, "Hel"), (1, "lo ")], 3) == "Hello do!"', 'assemble([(1, "b")], 3) == [0, 2]'] }),
  fn({ en: '**Replay a shuffle.** Fisher–Yates walks i from the last index down to 1 and swaps item i with item `picks[0]`, then `picks[1]`, … (each pick is between 0 and the current i). Given the picks, return the shuffled copy.', hi: '**Shuffle dohraao.** Fisher–Yates i ko aakhri index se 1 tak le jaata hai aur item i ko item `picks[0]`, phir `picks[1]`, … se swap karta hai (har pick 0 aur current i ke beech). Picks diye hain, shuffled copy return karo.', sig: 'replay_shuffle(items, picks)',
    sol: c`def replay_shuffle(items, picks):
    a = items[:]
    for step, j in enumerate(picks):
        i = len(a) - 1 - step
        a[i], a[j] = a[j], a[i]
    return a`, gen: '(lambda n: (R.sample(range(30), n), [R.randint(0, i) for i in range(n - 1, 0, -1)]))(R.randint(1, 7))', ex: ['replay_shuffle(["a", "b", "c"], [0, 1]) == ["c", "b", "a"]', 'replay_shuffle([5], []) == [5]'] }),
  cls({ name: 'ScoreBoard', en: '**Top scores.** `ScoreBoard(places)` keeps the best `places` results of a game in an array, highest first. `add(name, score)` inserts the result if it is good enough and returns its place (1 = first) or 0 if it did not make it; on equal scores the earlier result stays ahead. Shift items inside the array, as in insertion sort. `remove(place)` removes and returns the `(name, score)` at that place (raise `IndexError` if there is none). `table()` returns the list of `(name, score)`.', hi: '**Top scores.** `ScoreBoard(places)` game ke sabse acche `places` results array mein rakhta hai, sabse zyada pehle. `add(name, score)` result kaafi accha ho to daalta hai aur uski jagah (1 = pehli) return karta hai, warna 0; barabar scores par pehle wala aage rehta hai. Items array ke andar khiskaao, jaise insertion sort mein. `remove(place)` us jagah ka `(name, score)` hata kar return karta hai (na ho to `IndexError`). `table()` `(name, score)` ki list deta hai.', forbid: ['sorted', 'sort', 'bisect'],
    starter: c`class ScoreBoard:
    def __init__(self, places):
        self._board = [None] * places
        self._n = 0

    def add(self, name, score):
        pass

    def remove(self, place):
        pass

    def table(self):
        pass
`,
    sol: c`class ScoreBoard:
    def __init__(self, places):
        self._board = [None] * places
        self._n = 0

    def add(self, name, score):
        full = self._n == len(self._board)
        if full and (self._n == 0 or score <= self._board[-1][1]):
            return 0
        if not full:
            self._n += 1                       # one more place is used
        j = self._n - 1                        # start at the last used place
        while j > 0 and self._board[j - 1][1] < score:
            self._board[j] = self._board[j - 1]     # shift smaller scores right
            j -= 1
        self._board[j] = (name, score)
        return j + 1

    def remove(self, place):
        if not 1 <= place <= self._n:
            raise IndexError("no such place")
        gone = self._board[place - 1]
        for k in range(place - 1, self._n - 1):
            self._board[k] = self._board[k + 1]
        self._n -= 1
        self._board[self._n] = None
        return gone

    def table(self):
        return self._board[:self._n]`,
    ops: '[[(3,), ("add", "asha", 50), ("add", "ravi", 80), ("add", "bina", 50), ("add", "dev", 40), ("table",), ("add", "tara", 60), ("table",), ("remove", 1), ("remove", 5), ("table",)]]',
    gen: '[(R.randint(1, 4),)] + [R.choice([("add", R.choice("abcdef"), R.randint(0, 9)), ("add", R.choice("abcdef"), R.randint(0, 9)), ("remove", R.randint(1, 4)), ("table",)]) for _ in range(14)]' }),

  h('Practice: secret writing', 'Practice: gupt likhai'),
  p(`The oldest trick for hiding a message is the **Caesar cipher**: move every letter a fixed number of places forward, and wrap around at the end. To read it, move back. With letters as numbers 0..25 the rule is \`(x + shift) % 26\`: the \`%\` does the wrapping.

A **substitution cipher** is more general: any shuffled alphabet serves as the table. A becomes the first letter of the table, B the second, and so on. Both are easy to break today (letter frequencies give them away), but they are a perfect exercise for arrays: a character becomes an index, and the index picks a character from a table.`,
    `Message chhupane ki sabse purani trick **Caesar cipher** hai: har letter ko fixed jagah aage le jao, aur ant mein ghoom kar shuru par aao. Padhne ke liye peeche le jao. Letters ko 0..25 maano to niyam \`(x + shift) % 26\` hai: \`%\` ghumaata hai.

**Substitution cipher** aur aam hai: koi bhi mila-jula alphabet table ban jaata hai. A table ka pehla letter banta hai, B doosra, aur aise hi. Aaj dono aasaani se tootte hain (letters ki frequency pol khol deti hai), par arrays ke liye ye perfect exercise hain: character index banta hai, aur index table se character chunta hai.`),
  fn({ en: 'Build the two tables of a Caesar cipher with shift k (0 ≤ k ≤ 25) using `join` and a comprehension: `forward[i]` is the letter that the i-th capital letter becomes, and `backward` undoes it. Return `(forward, backward)` as strings of 26 letters.', hi: 'Shift k (0 ≤ k ≤ 25) wale Caesar cipher ki dono tables `join` aur comprehension se banao: `forward[i]` wo letter hai jo i-va capital letter banta hai, aur `backward` use wapas karta hai. `(forward, backward)` 26 letters ki strings mein return karo.', sig: 'shift_tables(k)', one: true,
    sol: c`def shift_tables(k):
    forward = "".join(chr((i + k) % 26 + ord("A")) for i in range(26))
    backward = "".join(chr((i - k) % 26 + ord("A")) for i in range(26))
    return forward, backward`, gen: 'R.randint(0, 25)', ex: ['shift_tables(3)[0][:4] == "DEFG"', 'shift_tables(3)[1][:4] == "XYZA"'] }),
  fn({ en: 'Shift both capital and small letters by k (any integer, wrapping), keeping their case. Leave all other characters unchanged.', hi: 'Capital aur small dono letters ko k (koi bhi integer, ghoomkar) se khiskaao, unka case rakhte hue. Baaki characters waise hi rahen.', sig: 'shift_both_cases(text, k)',
    sol: c`def shift_both_cases(text, k):
    out = []
    for ch in text:
        if "a" <= ch <= "z":
            base = ord("a")
        elif "A" <= ch <= "Z":
            base = ord("A")
        else:
            out.append(ch)
            continue
        out.append(chr((ord(ch) - base + k) % 26 + base))
    return "".join(out)`, gen: '(rand_str(R, R.randint(0, 12), "abyzABYZ ,!"), R.randint(-40, 40))', ex: ['shift_both_cases("Zebra, run!", 2) == "Bgdtc, twp!"', 'shift_both_cases("Bgdtc", -2) == "Zebra"'] }),
  fn({ en: 'A cipher for **any** alphabet: `alphabet` is a string of different characters (Greek letters, Devanagari digits, …). Shift every character of `text` that is in the alphabet by k places inside it, wrapping around; leave the rest. Build a dict character → position once.', hi: '**Kisi bhi** alphabet ka cipher: `alphabet` alag-alag characters ki string hai (Greek letters, Devanagari digits, …). `text` ka jo character alphabet mein hai use usi mein k jagah khiskaao, ghoomkar; baaki chhodo. Character → position ka dict ek baar banao.', sig: 'shift_in_alphabet(text, alphabet, k)',
    sol: c`def shift_in_alphabet(text, alphabet, k):
    where = {ch: i for i, ch in enumerate(alphabet)}
    size = len(alphabet)
    return "".join(alphabet[(where[ch] + k) % size] if ch in where else ch for ch in text)`, gen: '(lambda alpha: (rand_str(R, R.randint(0, 8), alpha + " ?"), alpha, R.randint(-15, 15)))(R.choice(["\\u0966\\u0967\\u0968\\u0969\\u096a", "\\u03b1\\u03b2\\u03b3\\u03b4", "0123456789", "xyz"]))', ex: ['shift_in_alphabet("90-10", "0123456789", 3) == "23-43"', 'shift_in_alphabet("cab", "abc", 1) == "abc"'] }),
  cls({ name: 'SubstitutionCipher', en: 'Write `SubstitutionCipher(key)`, where key is a string with the 26 capital letters in any order (otherwise raise `ValueError`). `encrypt(text)` replaces A by key[0], B by key[1], …; `decrypt(text)` undoes it using a backward table that you build **from the key**. Other characters stay.', hi: '`SubstitutionCipher(key)` likho, jahan key mein 26 capital letters kisi bhi kram mein hon (warna `ValueError`). `encrypt(text)` A ko key[0], B ko key[1], … se badalta hai; `decrypt(text)` use wapas karta hai, backward table se jo tum **key se** banaate ho. Baaki characters waise hi.', 
    starter: c`class SubstitutionCipher:
    def __init__(self, key):
        pass

    def check(self):
        return self._forward, self._backward

    def encrypt(self, text):
        pass

    def decrypt(self, text):
        pass
`,
    sol: c`class SubstitutionCipher:
    def __init__(self, key):
        if sorted(key) != [chr(65 + i) for i in range(26)]:
            raise ValueError("key must contain every capital letter once")
        self._forward = key
        back = [""] * 26
        for i, ch in enumerate(key):
            back[ord(ch) - 65] = chr(65 + i)      # key[i] must turn back into letter i
        self._backward = "".join(back)

    def check(self):
        return self._forward, self._backward

    def _change(self, text, table):
        return "".join(table[ord(ch) - 65] if "A" <= ch <= "Z" else ch for ch in text)

    def encrypt(self, text):
        return self._change(text, self._forward)

    def decrypt(self, text):
        return self._change(text, self._backward)`,
    ops: '[[("QWERTYUIOPASDFGHJKLZXCVBNM",), ("encrypt", "HELLO, YOU"), ("decrypt", "ITSSG, NGX"), ("check",)]]',
    gen: '[("".join(R.sample("ABCDEFGHIJKLMNOPQRSTUVWXYZ", 26)),)] + [R.choice([("encrypt", rand_str(R, 8, "ABCXYZ mn!")), ("decrypt", rand_str(R, 8, "ABCXYZ mn!")), ("check",)]) for _ in range(5)]' }),
  fn({ en: 'The class `SubstitutionCipher` is given. Write `ShiftCipher(k)` as a **subclass** whose constructor only builds the right key and hands it to `super().__init__`. Everything else is inherited.', hi: 'Class `SubstitutionCipher` di hai. `ShiftCipher(k)` ko **subclass** ki tarah likho jiska constructor bas sahi key banaakar `super().__init__` ko de. Baaki sab inherit hota hai.', sig: 'run(k, text)',
    ...withRun(SUBST + c`

class ShiftCipher(SubstitutionCipher):
    pass`, SUBST + c`

class ShiftCipher(SubstitutionCipher):
    def __init__(self, k):
        super().__init__("".join(chr((i + k) % 26 + 65) for i in range(26)))`, c`def run(k, text):
    cipher = ShiftCipher(k)
    hidden = cipher.encrypt(text)
    return hidden, cipher.decrypt(hidden), "encrypt" in ShiftCipher.__dict__`), gen: '(R.randint(0, 30), rand_str(R, 8, "ABCXYZ !"))', ex: ['run(3, "WAX") == ("ZDA", "WAX", False)'] }),
  fn({ en: 'Another subclass: `RandomCipher()` picks a **random** key each time an object is created. The helper checks that messages survive encrypt + decrypt, that the key is a real permutation, and that two ciphers almost never agree.', hi: 'Ek aur subclass: `RandomCipher()` har object bante waqt **random** key chunti hai. Helper dekhta hai ki message encrypt + decrypt ke baad sahi rahe, key asli permutation ho, aur do ciphers lagbhag kabhi same na hon.', sig: 'run(text, seed)',
    ...withRun('import random\n\n\n' + SUBST + c`

class RandomCipher(SubstitutionCipher):
    pass`, 'import random\n\n\n' + SUBST + c`

class RandomCipher(SubstitutionCipher):
    def __init__(self):
        letters = [chr(65 + i) for i in range(26)]
        random.shuffle(letters)
        super().__init__("".join(letters))`, c`def run(text, seed):
    random.seed(seed)
    try:
        a, b = RandomCipher(), RandomCipher()
    except TypeError:
        return "RandomCipher() must work without arguments"
    full = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    key = a.encrypt(full)
    return a.decrypt(a.encrypt(text)) == text, sorted(key) == list(full), key != b.encrypt(full)`), gen: '(rand_str(R, 10, "ABCXYZ .!"), R.randint(0, 999))', ex: ['run("MEET ME AT NINE", 4) == (True, True, True)'] }),

  h('Practice: grids and boxes', 'Practice: grids aur boxes'),
  fn({ en: 'Return the sum of all numbers in a grid (list of lists) as **one expression**: the built-in `sum` with a comprehension.', hi: 'Grid (lists ki list) ke saare numbers ka jod **ek expression** mein: built-in `sum` aur comprehension.', sig: 'grid_sum(grid)', one: true, forbid: ['+=', 'append', 'while'],
    sol: c`def grid_sum(grid):
    return sum(sum(row) for row in grid)`, gen: '[rand_list(R, R.randint(0, 4)) for _ in range(R.randint(0, 4))]', ex: ['grid_sum([[1, 2], [3, 4]]) == 10', 'grid_sum([]) == 0'] }),
  fn({ en: 'The same sum **recursively**, with no loops and no `sum`: treat the grid as "first number + the rest", moving to the next row at the end of a row. Use parameters for row and column.', hi: 'Wahi jod **recursively**, loops aur `sum` ke bina: grid ko "pehla number + baaki" maano, row khatam hone par agli row par jao. Row aur column ke parameters use karo.', sig: 'grid_sum_recursive(grid)', one: true, forbid: ['for', 'while', 'sum'],
    sol: c`def grid_sum_recursive(grid):
    def go(r, c):
        if r == len(grid):
            return 0
        if c == len(grid[r]):
            return go(r + 1, 0)            # next row
        return grid[r][c] + go(r, c + 1)
    return go(0, 0)`, ref: c`def grid_sum_recursive(grid):
    return sum(x for row in grid for x in row)`, gen: '[rand_list(R, R.randint(0, 6)) for _ in range(R.randint(0, 6))]', ex: ['grid_sum_recursive([[1, 2], [3, 4]]) == 10', 'grid_sum_recursive([[]]) == 0'] }),
  fn({ en: 'Two 3D boxes of numbers have the same shape: `a[x][y][z]`. Return a new box with the sums of matching cells.', hi: 'Numbers ke do 3D boxes ka shape same hai: `a[x][y][z]`. Naya box return karo jisme matching cells ke jod hon.', sig: 'add_boxes(a, b)',
    sol: c`def add_boxes(a, b):
    return [[[p + q for p, q in zip(line1, line2)]
             for line1, line2 in zip(layer1, layer2)]
            for layer1, layer2 in zip(a, b)]`, gen: '(lambda x, y, z: tuple([[[R.randint(-9, 9) for _ in range(z)] for _ in range(y)] for _ in range(x)] for _ in range(2)))(R.randint(1, 3), R.randint(1, 3), R.randint(1, 3))', ex: ['add_boxes([[[1, 2]]], [[[10, 20]]]) == [[[11, 22]]]'] }),
  fn({ en: 'Write a class `Matrix(rows)` with `+` and `*` (matrix product: entry (i, j) is row i of the first times column j of the second). Raise `ValueError` when the shapes don\'t fit. Give it a method `rows()` returning a list of lists.', hi: 'Class `Matrix(rows)` likho jisme `+` aur `*` ho (matrix product: entry (i, j) = pehle ki row i guna doosre ka column j). Shapes fit na hon to `ValueError`. Method `rows()` lists ki list return kare.', sig: 'run(a, b, op)',
    ...withRun(c`class Matrix:
    def __init__(self, rows):
        self._rows = [list(r) for r in rows]

    def rows(self):
        return self._rows`, c`class Matrix:
    def __init__(self, rows):
        self._rows = [list(r) for r in rows]

    def rows(self):
        return self._rows

    def shape(self):
        return len(self._rows), len(self._rows[0])

    def __add__(self, other):
        if self.shape() != other.shape():
            raise ValueError("shapes must match")
        return Matrix([x + y for x, y in zip(r, s)] for r, s in zip(self._rows, other._rows))

    def __mul__(self, other):
        if self.shape()[1] != other.shape()[0]:
            raise ValueError("columns of the first must equal rows of the second")
        columns = list(zip(*other._rows))
        return Matrix([sum(x * y for x, y in zip(r, col)) for col in columns] for r in self._rows)`, c`def run(a, b, op):
    x, y = Matrix(a), Matrix(b)
    answer = x + y if op == "+" else x * y
    return answer.rows(), x.rows()`), gen: '(lambda m, k, n: ([[R.randint(-3, 5) for _ in range(k)] for _ in range(m)], [[R.randint(-3, 5) for _ in range(n)] for _ in range(k)], R.choice("+*")))(R.randint(1, 3), R.randint(1, 3), R.randint(1, 3))', n: 40, ex: ['run([[1, 2], [3, 4]], [[0, 1], [1, 0]], "*") == ([[2, 1], [4, 3]], [[1, 2], [3, 4]])', 'run([[1, 2]], [[5, 5]], "+") == ([[6, 7]], [[1, 2]])'] }),
  cls({ name: 'TicTacToe', en: '**Tic-tac-toe.** `TicTacToe()` starts an empty 3 × 3 board with X to move. `mark(r, c)` puts the current player\'s mark and switches the player; raise `ValueError` if the cell is outside the board or taken, or the game is already over. `winner()` returns `"X"`, `"O"`, `"tie"` (full board, no winner) or `None` (game goes on). `board()` returns a list of three strings such as `"X.O"`.', hi: '**Tic-tac-toe.** `TicTacToe()` khaali 3 × 3 board se shuru hota hai, X ki chaal. `mark(r, c)` current player ka nishaan lagata hai aur player badalta hai; cell board se bahar ho, bhara ho, ya game khatam ho to `ValueError`. `winner()` `"X"`, `"O"`, `"tie"` (board bhara, koi winner nahi) ya `None` (game chalu) deta hai. `board()` teen strings ki list deta hai jaise `"X.O"`.',
    starter: c`class TicTacToe:
    def __init__(self):
        pass

    def mark(self, r, c):
        pass

    def winner(self):
        pass

    def board(self):
        pass
`,
    sol: c`class TicTacToe:
    def __init__(self):
        self._b = [["."] * 3 for _ in range(3)]     # three separate rows
        self._player = "X"

    def mark(self, r, c):
        if not (0 <= r < 3 and 0 <= c < 3) or self._b[r][c] != "." or self.winner():
            raise ValueError("illegal move")
        self._b[r][c] = self._player
        self._player = "O" if self._player == "X" else "X"

    def winner(self):
        b = self._b
        lines = b + [list(col) for col in zip(*b)]
        lines += [[b[i][i] for i in range(3)], [b[i][2 - i] for i in range(3)]]
        for line in lines:
            if line[0] != "." and line[0] == line[1] == line[2]:
                return line[0]
        if all(cell != "." for row in b for cell in row):
            return "tie"
        return None

    def board(self):
        return ["".join(row) for row in self._b]`,
    ops: '[[(), ("mark", 0, 0), ("mark", 1, 1), ("mark", 0, 1), ("mark", 0, 0), ("mark", 2, 2), ("mark", 0, 2), ("winner",), ("board",), ("mark", 1, 0)]]',
    gen: '[()] + [x for _ in range(R.randint(4, 14)) for x in (("mark", R.randint(0, 2), R.randint(0, 2)), ("winner",))] + [("mark", 3, 0), ("board",)]' }),
);
