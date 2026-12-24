// DSA › Exam practice › Set 1: Python, complexity, searching, sorting. Original problems for CodeSeekho.
import { c, p, h, tip, warn, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

export default lesson('oppe-1', 'Exam set 1: Python, searching, sorting', 'Exam set 1: Python, searching, sorting',
  p(`This is practice for a programming exam like the OPPE of the IITM BS course *Programming, Data Structures and Algorithms using Python*. All questions here are our own; the **style** is the one of such exams: a short story, a function or a program to complete, hidden tests, and little time.

**How to work in the exam**

1. Read the whole question twice. What comes in, what goes out? Return or print?
2. Do the example by hand.
3. Look at the limits. n up to 10⁵ means: no two nested loops.
4. Write the simplest correct version. Make it fast only if you must.
5. Test the edge cases: empty list, one element, all equal, negative numbers.
6. Two marks for an easy question are as good as two marks for a hard one. Do the easy ones first!

**Plan for this set:** 20 questions, two hours. Weeks 1 and 2: Python basics, efficiency, searching, sorting.`,
    `Ye IITM BS ke course *Programming, Data Structures and Algorithms using Python* ke OPPE jaise programming exam ki practice hai. Saare sawaal hamare apne hain; **style** aise exams ka hai: chhoti kahani, poora karne ke liye function ya program, chhupe tests, aur kam time.

**Exam mein kaise kaam karein**

1. Poora sawaal do baar padho. Kya andar aata hai, kya bahar? Return ya print?
2. Example haath se karo.
3. Limits dekho. n 10⁵ tak matlab: do nested loops nahi.
4. Sabse aasaan sahi version likho. Tez tabhi karo jab zaroori ho.
5. Edge cases test karo: khaali list, ek element, sab barabar, negative numbers.
6. Aasaan sawaal ke do marks mushkil ke do marks jitne hi achhe. Pehle aasaan karo!

**Is set ka plan:** 20 sawaal, do ghante. Week 1 aur 2: Python basics, efficiency, searching, sorting.`),
  quiz(
    mcq('A function must RETURN a list, but you print it. What happens in the exam?', 'Function ko list RETURN karni hai, par tum print karte ho. Exam mein kya hoga?', [['The tests see None: zero marks', 'Tests ko None milega: zero marks'], ['It counts as correct', 'Sahi maana jaayega'], ['Half marks', 'Aadhe marks']], 0, 'Read "return" and "print" very carefully.', '"Return" aur "print" bahut dhyaan se padho.'),
    mcq('n = 200 000 and the time limit is 2 seconds. Which algorithm is safe in Python?', 'n = 200 000 aur time limit 2 second. Python mein kaunsa algorithm safe?', ['O(n log n)', 'O(n²)', 'O(n · √n · log n)', 'O(2ⁿ)'], 0, 'n² would be 4 · 10¹⁰ steps.', 'n², 4 · 10¹⁰ steps hota.'),
    out('def f(x, seen=[]):\n    seen.append(x)\n    return len(seen)\nprint(f(1), f(2), f(3))', '1 2 3', 'The default list is made only once and shared by all calls. A favourite trap!', 'Default list sirf ek baar banti hai aur saari calls share karti hain. Exam ka pasandeeda jaal!'),
  ),

  h('Part A: Python basics', 'Part A: Python basics'),
  fn({ en: 'A parking machine prints tickets like `"KA05-1432"`: letters, digits, a dash, digits. Return the sum of **all digits** on the ticket.', hi: 'Parking machine `"KA05-1432"` jaise ticket chhaapti hai: letters, digits, dash, digits. Ticket ke **saare digits** ka jod return karo.', sig: 'ticket_sum(ticket)', one: true,
    sol: c`def ticket_sum(ticket):
    return sum(int(ch) for ch in ticket if ch.isdigit())`, gen: 'rand_str(R, 2, "ABCDEKMH") + rand_str(R, 2, "0123456789") + "-" + rand_str(R, 4, "0123456789")', ex: ['ticket_sum("KA05-1432") == 15'] }),
  fn({ en: '`marks` is a dict: name → list of marks. Return the names of the students whose **average is above** the average of all marks together, sorted alphabetically.', hi: '`marks` dict hai: naam → marks ki list. Un students ke naam return karo jinka **average** saare marks ke average se **upar** hai, alphabet ke kram mein.', sig: 'above_average(marks)', one: true,
    sol: c`def above_average(marks):
    every = [m for row in marks.values() for m in row]
    average = sum(every) / len(every)
    return sorted(name for name, row in marks.items() if sum(row) / len(row) > average)`, gen: '{name: rand_list(R, R.randint(1, 4), 0, 100) for name in R.sample(["Asha", "Bilal", "Chitra", "Dev", "Esha", "Farid"], R.randint(1, 6))}', ex: ['above_average({"Asha": [90, 80], "Bilal": [50, 40], "Chitra": [70]}) == ["Asha", "Chitra"]'] }),
  fn({ en: 'Two shift plans are lists of worker numbers (without repeats inside a plan). Return a tuple of three sorted lists: only in the first, in both, only in the second.', hi: 'Do shift plans worker numbers ki lists hain (plan ke andar repeat nahi). Teen sorted lists ka tuple return karo: sirf pehle mein, dono mein, sirf doosre mein.', sig: 'compare_shifts(a, b)',
    sol: c`def compare_shifts(a, b):
    a, b = set(a), set(b)
    return sorted(a - b), sorted(a & b), sorted(b - a)`, gen: '(R.sample(range(1, 15), R.randint(0, 8)), R.sample(range(1, 15), R.randint(0, 8)))', ex: ['compare_shifts([3, 1, 2], [2, 5, 3]) == ([1], [2, 3], [5])'] }),
  fn({ en: 'A number is *lonely* if none of its neighbours (left, right) has the same parity (even/odd) as itself. Return the list of all lonely numbers in their order. A single number is lonely.', hi: 'Number *akela* hai agar uske kisi padosi (baayan, daayan) ki parity (even/odd) uske jaisi nahi. Saare akele numbers apne kram mein return karo. Ek hi number ho to wo akela hai.', sig: 'lonely_numbers(nums)', one: true,
    sol: c`def lonely_numbers(nums):
    out = []
    for i, x in enumerate(nums):
        near = nums[max(0, i - 1):i] + nums[i + 1:i + 2]
        if all((x + y) % 2 for y in near):
            out.append(x)
    return out`, gen: 'rand_list(R, R.randint(0, 10), 0, 20)', ex: ['lonely_numbers([2, 3, 4, 6, 7]) == [2, 3, 7]', 'lonely_numbers([5]) == [5]'] }),
  prog({ en: 'Read n, then n lines `item price quantity`. Print a bill: each item with its total, in the order of the **first** appearance (the same item can come several times: add up), then a line `TOTAL x`.', hi: 'n, phir n lines `item price quantity` padho. Bill print karo: har item apne total ke saath, **pehli** baar aane ke kram mein (same item kai baar aa sakta hai: jodo), phir line `TOTAL x`.',
    sol: c`n = int(input())
bill = {}
for _ in range(n):
    item, price, quantity = input().split()
    bill[item] = bill.get(item, 0) + int(price) * int(quantity)
for item, total in bill.items():
    print(item, total)
print("TOTAL", sum(bill.values()))`, inputs: ['3\npen 10 3\nbook 50 1\npen 12 1', '0'], gen: '(lambda n: f"{n}\\n" + "\\n".join(f"{R.choice(["pen", "book", "ink", "bag"])} {R.randint(1, 90)} {R.randint(1, 5)}" for _ in range(n)))(R.randint(0, 7))' }),
  cls({ name: 'Wallet', en: 'Write the class `Wallet(owner)`: `add(x)` puts money in and returns the balance; `pay(x)` returns True and takes the money if there is enough, else False; `history()` returns the list of all successful changes (+x or −x); `undo()` cancels the last successful change and returns the new balance (nothing to undo: None).', hi: 'Class `Wallet(owner)` likho: `add(x)` paisa daalta hai aur balance return karta hai; `pay(x)` paisa kaafi ho to kaat kar True, warna False; `history()` saare safal badlaav (+x ya −x) ki list; `undo()` aakhri safal badlaav wapas leta hai aur naya balance return karta hai (kuch na ho: None).',
    starter: c`class Wallet:
    def __init__(self, owner):
        pass

    def add(self, x):
        pass

    def pay(self, x):
        pass

    def history(self):
        pass

    def undo(self):
        pass
`,
    sol: c`class Wallet:
    def __init__(self, owner):
        self.owner = owner
        self._changes = []

    def add(self, x):
        self._changes.append(x)
        return sum(self._changes)

    def pay(self, x):
        if sum(self._changes) < x:
            return False
        self._changes.append(-x)
        return True

    def history(self):
        return self._changes[:]

    def undo(self):
        if not self._changes:
            return None
        self._changes.pop()
        return sum(self._changes)`,
    ops: '[[("Mina",), ("undo",), ("add", 50), ("pay", 70), ("pay", 20), ("history",), ("undo",), ("history",)]]', gen: '[("X",)] + [R.choice([("add", R.randint(1, 50)), ("pay", R.randint(1, 60)), ("history",), ("undo",)]) for _ in range(12)]' }),

  h('Part B: efficiency', 'Part B: efficiency'),
  fn({ en: 'A shop writes down its balance every evening. Return `(start, end)`, the first and last day (from 0) of the **longest** stretch on which the balance never falls from one day to the next. Several equally long: the earliest one. The list is not empty.', hi: 'Dukaan har shaam apna balance likhti hai. **Sabse lambe** aise daur ka pehla aur aakhri din `(start, end)` (0 se) return karo jisme balance ek din se agle din kabhi nahi girta. Barabar lambe ho to sabse pehla. List khaali nahi.', sig: 'steady_stretch(balance)',
    sol: c`def steady_stretch(balance):
    best, start = (0, 0), 0
    for day in range(1, len(balance)):
        if balance[day] < balance[day - 1]:
            start = day                      # a fall: a new stretch begins
        if day - start > best[1] - best[0]:
            best = (start, day)
    return best`, ref: c`def steady_stretch(balance):
    n = len(balance)
    all_ = [(i, j) for i in range(n) for j in range(i, n) if balance[i:j + 1] == sorted(balance[i:j + 1])]
    return max(all_, key=lambda t: (t[1] - t[0], -t[0]))`, gen: 'rand_list(R, R.randint(1, 12), 0, 9)', one: true, ex: ['steady_stretch([5, 3, 4, 4, 2, 6]) == (1, 3)', 'steady_stretch([7]) == (0, 0)'] }),
  fn({ en: 'Two numbers in the list are *partners* if they add up to `total`. Return the number of partner pairs i < j. n up to 10⁵.', hi: 'List ke do numbers *partner* hain agar unka jod `total` ho. Partner pairs i < j ki ginti return karo. n 10⁵ tak.', sig: 'partner_pairs(nums, total)',
    sol: c`def partner_pairs(nums, total):
    seen, pairs = {}, 0
    for x in nums:
        pairs += seen.get(total - x, 0)
        seen[x] = seen.get(x, 0) + 1
    return pairs`, ref: c`def partner_pairs(nums, total):
    return sum(nums[i] + nums[j] == total for i in range(len(nums)) for j in range(i + 1, len(nums)))`, gen: '(rand_list(R, R.randint(0, 12), 0, 9), R.randint(0, 18))', big: '([1, 2] * 50000, 3)', ex: ['partner_pairs([1, 5, 3, 3, 5], 6) == 3'] }),
  fn({ en: 'A machine makes numbers: start with x; if it is even, halve it, else 3x + 1; stop at 1. Return the start value from 1 to n that needs the **most** steps (the smallest one if equal). Remember known step counts, n up to 10⁵.', hi: 'Machine numbers banati hai: x se shuru; even ho to aadha, warna 3x + 1; 1 par ruko. 1 se n tak ki wo shuruaat return karo jise **sabse zyada** steps lagein (barabar ho to sabse chhoti). Pata steps yaad rakho, n 10⁵ tak.', sig: 'longest_machine(n)', one: true,
    sol: c`def longest_machine(n):
    steps = {1: 0}
    for start in range(1, n + 1):
        path, x = [], start
        while x not in steps:
            path.append(x)
            x = x // 2 if x % 2 == 0 else 3 * x + 1
        k = steps[x]
        for y in reversed(path):
            k += 1
            steps[y] = k
    return max(range(1, n + 1), key=lambda x: (steps[x], -x))`, ref: c`def longest_machine(n):
    def f(x):
        k = 0
        while x != 1:
            x, k = (x // 2 if x % 2 == 0 else 3 * x + 1), k + 1
        return k
    return max(range(1, n + 1), key=lambda x: (f(x), -x))`, gen: 'R.randint(1, 400)', ex: ['longest_machine(10) == 9', 'longest_machine(1) == 1'] }),
  fn({ en: 'Light switches 1 … n are all off. Person k (k = 1 … n) presses every k-th switch. Return the numbers of the lamps that are on at the end. Find the pattern.', hi: 'Switches 1 … n sab band. Insaan k (k = 1 … n) har k-va switch dabata hai. Ant mein jalne wale lamps ke numbers return karo. Pattern dhoondho.', sig: 'lamps_on(n)', one: true,
    sol: c`def lamps_on(n):
    out, k = [], 1
    while k * k <= n:                       # only square numbers have an odd number of divisors
        out.append(k * k)
        k += 1
    return out`, ref: c`def lamps_on(n):
    on = [False] * (n + 1)
    for k in range(1, n + 1):
        for i in range(k, n + 1, k):
            on[i] = not on[i]
    return [i for i in range(n + 1) if on[i]]`, gen: 'R.randint(0, 120)', ex: ['lamps_on(10) == [1, 4, 9]'] }),

  h('Part C: searching', 'Part C: searching'),
  fn({ en: 'The bus times are sorted (minutes after midnight). You reach the stop at minute t. Return the time of the first bus you can catch (≥ t) or −1. O(log n), without `bisect`.', hi: 'Bus ke times sorted hain (aadhi raat ke baad minutes). Tum minute t par stop pahunchte ho. Pehli pakad sakne wali bus (≥ t) ka time ya −1 return karo. O(log n), bina `bisect`.', sig: 'next_bus(times, t)', forbid: ['bisect', 'min', 'filter'],
    sol: c`def next_bus(times, t):
    low, high = 0, len(times)
    while low < high:
        mid = (low + high) // 2
        if times[mid] >= t:
            high = mid
        else:
            low = mid + 1
    return times[low] if low < len(times) else -1`, ref: c`def next_bus(times, t):
    return next((x for x in times if x >= t), -1)`, gen: '(sorted(rand_list(R, R.randint(0, 12), 0, 60)), R.randint(0, 65))', ex: ['next_bus([10, 25, 40], 11) == 25', 'next_bus([10, 25, 40], 41) == -1'] }),
  fn({ en: 'A sorted list was sorted by an old program that put the even numbers first (increasing) and after them the odd numbers (increasing). Return the index of x or −1, in O(log n).', hi: 'Ek purane program ne list aise sort ki: pehle even numbers (badhte), phir odd numbers (badhte). x ka index ya −1 return karo, O(log n) mein. (Saare numbers alag.)', sig: 'find_in_halves(nums, x)',
    sol: c`def find_in_halves(nums, x):
    low, high = 0, len(nums) - 1
    key = lambda y: (y % 2, y)                    # this order is increasing over the whole list
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == x:
            return mid
        if key(nums[mid]) < key(x):
            low = mid + 1
        else:
            high = mid - 1
    return -1`, ref: c`def find_in_halves(nums, x):
    return nums.index(x) if x in nums else -1`, gen: '(sorted(R.sample(range(40), R.randint(0, 14)), key=lambda y: (y % 2, y)), R.randint(0, 40))', ex: ['find_in_halves([2, 4, 10, 1, 7], 7) == 4', 'find_in_halves([2, 4, 10, 1, 7], 8) == -1'] }),
  fn({ en: 'The numbers were written in equal steps (such as 4, 7, 10, 13, 16), then **one from the middle** was rubbed out. Return the missing number in O(log n). (At least 3 numbers are left; the step is not 0 and may be negative.)', hi: 'Numbers barabar kadam se likhe the (jaise 4, 7, 10, 13, 16), phir **beech ka ek** mita diya gaya. Gayab number O(log n) mein return karo. (Kam se kam 3 numbers bache hain; kadam 0 nahi, negative ho sakta hai.)', sig: 'rubbed_out(nums)',
    sol: c`def rubbed_out(nums):
    n = len(nums)
    step = (nums[-1] - nums[0]) // n         # n + 1 numbers had n steps
    lo, hi = 0, n - 1
    while hi - lo > 1:
        mid = (lo + hi) // 2
        if nums[mid] == nums[0] + mid * step:
            lo = mid                         # everything up to mid is complete
        else:
            hi = mid
    return nums[lo] + step`, ref: c`def rubbed_out(nums):
    step = min((b - a for a, b in zip(nums, nums[1:])), key=abs)
    return next(a + step for a, b in zip(nums, nums[1:]) if b - a != step)`, gen: '(lambda a, d, n: (lambda full: (lambda k: full[:k] + full[k + 1:])(R.randint(1, n - 1)))([a + i * d for i in range(n + 1)]))(R.randint(-20, 20), R.choice([-5, -3, -1, 1, 2, 4, 7]), R.randint(3, 14))', one: true, ex: ['rubbed_out([4, 7, 13, 16]) == 10', 'rubbed_out([9, 5, 3]) == 7'] }),
  fn({ en: 'A printer prints one page of type A in a seconds and another printer one page in b seconds; both work at the same time. Return the smallest number of whole seconds after which at least n pages are ready. n up to 10¹⁵: binary search on the answer.', hi: 'Ek printer ek page a seconds mein, doosra b seconds mein; dono ek saath chalte hain. Kam se kam n pages ready hone tak ke sabse kam poore seconds return karo. n 10¹⁵ tak: answer par binary search.', sig: 'printing_time(a, b, n)',
    sol: c`def printing_time(a, b, n):
    low, high = 0, min(a, b) * n
    while low < high:
        mid = (low + high) // 2
        if mid // a + mid // b >= n:
            high = mid
        else:
            low = mid + 1
    return low`, ref: c`def printing_time(a, b, n):
    t = 0
    while t // a + t // b < n:
        t += 1
    return t`, gen: '(R.randint(1, 9), R.randint(1, 9), R.randint(0, 40))', ex: ['printing_time(2, 3, 5) == 6', 'printing_time(1, 1, 7) == 4'] }),

  h('Part D: sorting', 'Part D: sorting'),
  fn({ en: 'Write **selection sort** yourself, but return the list after **every** round (a list of lists; the round k puts the smallest rest element to place k by one swap; n − 1 rounds). Don\'t change the input.', hi: '**Selection sort** khud likho, par **har** round ke baad ki list return karo (lists ki list; round k sabse chhote bache element ko ek swap se jagah k par rakhta hai; n − 1 rounds). Input mat badlo.', sig: 'selection_rounds(nums)', one: true, forbid: ['sort', 'sorted'],
    sol: c`def selection_rounds(nums):
    a, out = nums[:], []
    for k in range(len(a) - 1):
        m = k
        for i in range(k + 1, len(a)):
            if a[i] < a[m]:
                m = i
        a[k], a[m] = a[m], a[k]
        out.append(a[:])
    return out`, gen: 'rand_list(R, R.randint(0, 7), 0, 20)', ex: ['selection_rounds([3, 1, 2]) == [[1, 3, 2], [1, 2, 3]]'] }),
  fn({ en: 'Results are tuples `(name, points, minutes)`. Sort: more points first; equal points: fewer minutes first; still equal: name A–Z. Return only the names.', hi: 'Results `(name, points, minutes)` tuples hain. Sort: zyada points pehle; barabar points: kam minutes pehle; phir bhi barabar: naam A–Z. Sirf naam return karo.', sig: 'ranking(results)', one: true,
    sol: c`def ranking(results):
    return [name for name, points, minutes in sorted(results, key=lambda r: (-r[1], r[2], r[0]))]`, gen: '[(x, R.randint(0, 3) * 10, R.randint(1, 3) * 5) for x in R.sample(["Ali", "Bina", "Chen", "Dina", "Emil", "Fay"], R.randint(0, 6))]', ex: ['ranking([("Ali", 30, 50), ("Bina", 40, 60), ("Chen", 30, 45)]) == ["Bina", "Chen", "Ali"]'] }),
  fn({ en: '**Merge three.** Three sorted lists. Merge them into one sorted list in O(total length) without `sort`, `sorted` or `heapq`.', hi: '**Teen merge karo.** Teen sorted lists. Bina `sort`, `sorted` ya `heapq` ke O(kul length) mein ek sorted list banao.', sig: 'merge_three(a, b, d)', forbid: ['sort', 'sorted', 'heapq'],
    sol: c`def merge_three(a, b, d):
    def merge(x, y):
        out, i, j = [], 0, 0
        while i < len(x) and j < len(y):
            if x[i] <= y[j]:
                out.append(x[i])
                i += 1
            else:
                out.append(y[j])
                j += 1
        return out + x[i:] + y[j:]

    return merge(merge(a, b), d)`, ref: c`def merge_three(a, b, d):
    return sorted(a + b + d)`, gen: '(sorted(rand_list(R, R.randint(0, 6), 0, 20)), sorted(rand_list(R, R.randint(0, 6), 0, 20)), sorted(rand_list(R, R.randint(0, 6), 0, 20)))', ex: ['merge_three([1, 4], [2], [0, 9]) == [0, 1, 2, 4, 9]'] }),
  fn({ en: 'Merge the two sorted lists and **count the comparisons**: compare the two front elements only while both lists still have some; for equal ones take the one from a. Return `(merged list, comparisons)`.', hi: 'Do sorted lists merge karo aur **comparisons gino**: aage ke do elements tabhi compare karo jab dono lists mein kuch bacha ho; barabar ho to a wala lo. `(merged list, comparisons)` return karo.', sig: 'merge_counted(a, b)',
    sol: c`def merge_counted(a, b):
    i = j = count = 0
    out = []
    while i < len(a) and j < len(b):
        count += 1
        if a[i] <= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    return out + a[i:] + b[j:], count`, ref: c`def merge_counted(a, b):
    whole = sorted([(x, 0) for x in a] + [(x, 1) for x in b])
    tail = 0
    while tail < len(whole) and whole[-1 - tail][1] == whole[-1][1]:
        tail += 1                                  # the rest that is copied without comparing
    return [x for x, _ in whole], (len(whole) - tail if a and b else 0)`, gen: '(sorted(rand_list(R, R.randint(0, 7), 0, 9)), sorted(rand_list(R, R.randint(0, 7), 0, 9)))', ex: ['merge_counted([1, 5, 6], [2, 3]) == ([1, 2, 3, 5, 6], 3)', 'merge_counted([], [4]) == ([4], 0)'] }),
  fn({ en: 'Only the values "S", "M", "L", "XL" occur, n up to 10⁶. Sort them by size **without** comparing (count them).', hi: 'Sirf "S", "M", "L", "XL" aate hain, n 10⁶ tak. **Bina** compare kiye (ginkar) size ke hisaab se sort karo.', sig: 'sort_shirts(shirts)', one: true, forbid: ['sort', 'sorted'],
    sol: c`def sort_shirts(shirts):
    out = []
    for size in ("S", "M", "L", "XL"):
        out += [size] * shirts.count(size)
    return out`, gen: '[R.choice(["S", "M", "L", "XL"]) for _ in range(R.randint(0, 12))]', ex: ['sort_shirts(["L", "S", "XL", "S"]) == ["S", "S", "L", "XL"]'] }),
  prog({ en: '**Full program.** Read lines `name city age` until the line `stop`. Print, for each city in alphabetical order, one line `city: name1, name2` with the names sorted by age (youngest first; equal age: in the order of input).', hi: '**Poora program.** Line `stop` tak `name city age` lines padho. Har city ke liye, alphabet ke kram mein, line `city: name1, name2` print karo, naam age se sorted (sabse chhota pehle; barabar: input ke kram mein).',
    sol: c`people = {}
while (line := input()) != "stop":
    name, city, age = line.split()
    people.setdefault(city, []).append((int(age), name))
for city in sorted(people):
    row = sorted(people[city], key=lambda x: x[0])           # sort is stable
    print(f"{city}: {', '.join(name for _, name in row)}")`, inputs: ['Ravi Pune 30\nLata Agra 22\nOm Pune 19\nstop', 'stop'], gen: '"".join(f"{n} {R.choice(["Pune", "Agra", "Kochi"])} {R.randint(18, 22)}\\n" for n in R.sample(["Ravi", "Lata", "Om", "Zoya", "Ira", "Jai"], R.randint(0, 6))) + "stop"' }),
);
