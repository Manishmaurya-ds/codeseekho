// DSA › Chapter 0 › Readiness test: 25 mixed problems. Original problems written for CodeSeekho.
import { c, p, h, tip, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

export default lesson('zero-ready-test', '0.23 Readiness test: can you start DSA?', '0.23 Taiyaari ka test: kya DSA shuru kar sakte ho?',
  p(`This test has 25 problems, in the order of the chapter. Take a sheet of paper, set a timer for **2 hours** and try them without looking back. There are no hints on purpose.

| Solved on your own | What to do |
|---|---|
| **20 – 25** | You are ready. Go to "Start here" in the next section. |
| **14 – 19** | Almost. Repeat the parts of the problems you missed (each problem names its part), then try those again. |
| **below 14** | No problem at all, nobody is watching. Work through the parts again and solve at least 10 exercises in each. Python gets easy by doing, not by reading. |

"On your own" means: with error messages, dry runs and thinking, but without a solution or a friend.`,
    `Is test mein 25 problems hain, chapter ke kram mein. Kaagaz lo, **2 ghante** ka timer lagao aur bina peeche dekhe try karo. Jaan-boojh kar hints nahi hain.

| Khud se hal kiye | Kya karna hai |
|---|---|
| **20 – 25** | Tum taiyaar ho. Agle section mein "Yahan se shuru karo" par jao. |
| **14 – 19** | Lagbhag. Jo problems chhooti unke parts dohrao (har problem par part likha hai), phir unhe dobara karo. |
| **14 se kam** | Koi baat nahi, koi dekh nahi raha. Parts dobara karo aur har ek mein kam se kam 10 exercises hal karo. Python padhne se nahi, karne se aasaan hoti hai. |

"Khud se" ka matlab: error messages, dry run aur sochne ke saath, par solution ya dost ki madad ke bina.`),
  quiz(
    out('a = [1, 2, 3]\nb = a\nb = b + [4]\nprint(a, b)', '[1, 2, 3] [1, 2, 3, 4]', '`b + [4]` builds a new list; a is not changed.', '`b + [4]` nayi list banata hai; a nahi badalti.'),
    out('n = 29\nc = 0\nwhile n:\n    c += n % 2\n    n //= 2\nprint(c)', '4', '29 is 11101 in binary: four ones.', '29 binary mein 11101 hai: chaar ones.'),
    out('d = {}\nfor w in ["a", "b", "a"]:\n    d[w] = d.get(w, 0) + 1\nprint(sorted(d.values()))', '[1, 2]', 'b once, a twice.', 'b ek baar, a do baar.'),
    out('print([x for x in range(20) if x % 3 == 0 if x % 2 == 1])', '[3, 9, 15]', 'Multiples of 3 that are odd.', '3 ke multiples jo odd hain.'),
    out('def f(n):\n    if n < 2:\n        return n\n    return f(n - 2) + n\nprint(f(7))', '16', '7 + 5 + 3 + 1.', '7 + 5 + 3 + 1.'),
    mcq('You must answer "is this word in the list?" a million times for a list of 100,000 words. What do you do first?', '100,000 words ki list mein "kya ye word hai?" das lakh baar poochna hai. Pehle kya karoge?', [['turn the list into a set', 'list ko set banaunga'], ['sort the list by length', 'list ko length se sort karunga'], ['reverse the list', 'list ko ulta karunga']], 0, 'Then every question is answered at once.', 'Tab har sawaal ka jawab turant milta hai.'),
  ),

  h('Numbers, decisions, loops', 'Numbers, faisle, loops'),
  prog({ en: '*(0.2, 0.3)* Read the number of rupees `n`. Notes of 500, 100 and 10 exist and n is a multiple of 10. Always use the largest notes first and print the three numbers of notes on one line.', hi: '*(0.2, 0.3)* Rupaye `n` padho. 500, 100 aur 10 ke notes hain aur n 10 ka multiple hai. Hamesha sabse bade note pehle use karo aur teeno notes ki ginti ek line mein print karo.', inputs: ['1870'], gen: 'str(R.randint(0, 600) * 10)', sol: c`n = int(input())
print(n // 500, n % 500 // 100, n % 100 // 10)` }),
  prog({ en: '*(0.4)* A parcel costs 40 rupees up to 500 g, 70 up to 2000 g, and above that 70 plus 15 for **each started** 500 g over 2000. Read the weight in grams and print the price.', hi: '*(0.4)* Parcel 500 g tak 40 rupaye, 2000 g tak 70, uske upar 70 plus 2000 se zyada ke **har shuru hue** 500 g ke 15. Weight grams mein padho aur daam print karo.', inputs: ['500', '501', '2001', '3000'], gen: 'str(R.randint(1, 5000))', sol: c`g = int(input())
if g <= 500:
    print(40)
elif g <= 2000:
    print(70)
else:
    print(70 + (g - 2000 + 499) // 500 * 15)` }),
  prog({ en: '*(0.5)* Read `n` ≥ 1. In each step subtract the largest digit of the number from it. Print how many steps it takes to reach 0. (27 → 20 → 18 → 10 → 9 → 0: 5)', hi: '*(0.5)* `n` ≥ 1 padho. Har step mein number se uska sabse bada digit ghatao. 0 tak pahunchne mein kitne steps, print karo. (27 → 20 → 18 → 10 → 9 → 0: 5)', inputs: ['27', '1'], gen: 'str(R.randint(1, 500))', sol: c`n = int(input())
steps = 0
while n > 0:
    big = 0
    m = n
    while m > 0:
        big = max(big, m % 10)
        m //= 10
    n -= big
    steps += 1
print(steps)` }),
  prog({ en: '*(0.6)* Read `a b` (1 ≤ a ≤ b). Print every number from a to b that is divisible by the **sum of its own digits**, on one line, or `none`.', hi: '*(0.6)* `a b` padho (1 ≤ a ≤ b). a se b tak ke wo numbers ek line mein print karo jo **apne digits ke jod** se divide hote hain, ya `none`.', inputs: ['10 24', '11 11'], gen: '(lambda a: f"{a} {a + R.randint(0, 30)}")(R.randint(1, 200))', sol: c`a, b = map(int, input().split())
found = []
for x in range(a, b + 1):
    s = 0
    m = x
    while m > 0:
        s += m % 10
        m //= 10
    if x % s == 0:
        found.append(x)
print(*found if found else ["none"])` }),
  prog({ en: '*(0.7)* Read `n` ≥ 1 and print this pattern (n = 3); no spaces at the end of a line:\n\n```\n* * *\n * *\n  *\n * *\n* * *\n```', hi: '*(0.7)* `n` ≥ 1 padho aur ye pattern print karo (n = 3); line ke ant mein space nahi:\n\n```\n* * *\n * *\n  *\n * *\n* * *\n```', inputs: ['3', '1'], gen: 'str(R.randint(1, 8))', sol: c`n = int(input())
for k in list(range(n, 0, -1)) + list(range(2, n + 1)):
    print(" " * (n - k) + " ".join("*" * k))` }),

  h('Functions and strings', 'Functions aur strings'),
  fn({ en: '*(0.8)* Return `True` if `n` ≥ 0 can be written as the sum of two **square numbers** (0, 1, 4, 9, 16 …).', hi: '*(0.8)* `n` ≥ 0 do **square numbers** (0, 1, 4, 9, 16 …) ka jod ho sakta ho to `True` return karo.', sig: 'two_squares(n)', one: true, sol: c`def two_squares(n):
    a = 0
    while a * a <= n:
        rest = n - a * a
        b = int(rest ** 0.5)
        if b * b == rest or (b + 1) * (b + 1) == rest:
            return True
        a += 1
    return False`, gen: 'R.randint(0, 300)', ex: ['two_squares(13) == True', 'two_squares(7) == False', 'two_squares(0) == True'] }),
  fn({ en: '*(0.9)* Return the text with the first and the last letter of **every word** exchanged. Words are separated by one space; one-letter words stay.', hi: '*(0.9)* Text return karo jisme **har word** ka pehla aur aakhri letter badla hua ho. Words ek space se alag; ek letter wale words waise hi.', sig: 'swap_word_ends(text)', one: true, sol: c`def swap_word_ends(text):
    out = []
    for w in text.split(" "):
        if len(w) > 1:
            w = w[-1] + w[1:-1] + w[0]
        out.append(w)
    return " ".join(out)`, gen: '" ".join(rand_str(R, R.randint(1, 5), "abcde") for _ in range(R.randint(1, 5)))', ex: ['swap_word_ends("a heap sorts") == "a peah sorts"'] }),
  fn({ en: '*(0.9)* Shorten runs of equal letters: a run of 3 or more becomes the letter and the length, shorter runs stay: `"aaabbc"` → `"a3bbc"`.', hi: '*(0.9)* Barabar letters ki lagataar line chhoti karo: 3 ya zyada ho to letter aur length, chhoti waisi hi: `"aaabbc"` → `"a3bbc"`.', sig: 'shorten_long_runs(s)', one: true, sol: c`def shorten_long_runs(s):
    out = []
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        run = j - i
        out.append(s[i] + str(run) if run >= 3 else s[i] * run)
        i = j
    return "".join(out)`, gen: 'rand_str(R, R.randint(0, 14), "ab")', ex: ['shorten_long_runs("aaabbc") == "a3bbc"', 'shorten_long_runs("") == ""'] }),
  fn({ en: '*(0.9)* How many different texts of length `k` (k ≥ 1) appear as pieces of neighbouring characters in `s`?', hi: '*(0.9)* `s` mein saath-saath characters ke `k` (k ≥ 1) length ke kitne alag tukde hain?', sig: 'different_pieces(s, k)', sol: c`def different_pieces(s, k):
    return len({s[i:i + k] for i in range(len(s) - k + 1)})`, gen: '(rand_str(R, R.randint(0, 12), "ab"), R.randint(1, 4))', ex: ['different_pieces("ababa", 2) == 2', 'different_pieces("ab", 5) == 0'] }),

  h('Lists and grids', 'Lists aur grids'),
  fn({ en: '*(0.10)* In place: replace every item by the sum of itself and its **original** right neighbour; the last item stays. Return nothing.', hi: '*(0.10)* In place: har item ko uske aur uske **asli** right padosi ke jod se badlo; aakhri waisa hi. Kuch return mat karo.', sig: 'add_right_neighbour(a)', one: true, mutate: 0, sol: c`def add_right_neighbour(a):
    for i in range(len(a) - 1):
        a[i] += a[i + 1]`, gen: 'rand_list(R, R.randint(1, 8))', ex: ['add_right_neighbour([1, 2, 3]) == [3, 5, 3]'] }),
  fn({ en: '*(0.10)* Two lists are sorted from small to large. Merge them into **one** list sorted from **large to small**: two pointers that start at the ends, **without** `sort`, `sorted` or reversing.', hi: '*(0.10)* Do lists chhote se bade sorted hain. Unse **ek** list banao jo **bade se chhote** sorted ho: do pointers jo ant se shuru hote hain, `sort`, `sorted` ya ulta kiye **bina**.', sig: 'join_downwards(a, b)', forbid: ['sort', 'sorted', 'reverse', 'reversed', '::'], sol: c`def join_downwards(a, b):
    out = []
    i, j = len(a) - 1, len(b) - 1
    while i >= 0 or j >= 0:
        if j < 0 or (i >= 0 and a[i] >= b[j]):
            out.append(a[i])
            i -= 1
        else:
            out.append(b[j])
            j -= 1
    return out`, gen: '(sorted(rand_list(R)), sorted(rand_list(R)))', ex: ['join_downwards([1, 5, 8], [2, 5]) == [8, 5, 5, 2, 1]'] }),
  fn({ en: '*(0.11)* Files `(name, size)`: return the names sorted by the extension after the last dot, then by size from large to small, then by name.', hi: '*(0.11)* Files `(name, size)`: naam return karo, pehle aakhri dot ke baad ke extension se sort, phir size bade se chhote, phir naam se.', sig: 'sort_files(files)', one: true, sol: c`def sort_files(files):
    ranked = sorted(files, key=lambda f: (f[0].split(".")[-1], -f[1], f[0]))
    return [name for name, size in ranked]`, gen: '[(rand_str(R, 2, "ab") + R.choice([".py", ".txt", ".v1.py"]), R.randint(1, 4)) for _ in range(R.randint(0, 7))]', ex: ['sort_files([("a.txt", 5), ("b.py", 1), ("c.py", 9)]) == ["c.py", "b.py", "a.txt"]'] }),
  fn({ en: '*(0.12)* The grid contains 0 and 1. How many cells with a 1 are **lonely**: none of the up to **8** cells around them (also diagonally) is a 1?', hi: '*(0.12)* Grid mein 0 aur 1 hain. Kitne 1 wale cells **akele** hain: unke aas-paas ke **8** tak cells (tirchhe bhi) mein koi 1 nahi?', sig: 'lonely_ones(grid)', one: true, sol: c`def lonely_ones(grid):
    rows, cols = len(grid), len(grid[0])
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 0:
                continue
            around = 0
            for nr in range(max(0, r - 1), min(rows, r + 2)):
                for nc in range(max(0, c - 1), min(cols, c + 2)):
                    around += grid[nr][nc]
            if around == 1:              # only the cell itself
                count += 1
    return count`, gen: '(lambda c: [[1 if R.random() < 0.3 else 0 for _ in range(c)] for _ in range(R.randint(1, 5))])(R.randint(1, 5))', ex: ['lonely_ones([[1, 0, 1], [0, 0, 0], [1, 1, 0]]) == 2', 'lonely_ones([[1, 0], [0, 1]]) == 0'] }),
  fn({ en: '*(0.12)* Return the list of the sums of all diagonals that run from top left to bottom right (r − c constant), starting with the one in the **bottom left** corner.', hi: '*(0.12)* Un sab diagonals ke jod ki list return karo jo upar left se neeche right chalte hain (r − c same), **neeche left** kone wale se shuru.', sig: 'diagonal_sums(grid)', one: true, sol: c`def diagonal_sums(grid):
    rows, cols = len(grid), len(grid[0])
    sums = [0] * (rows + cols - 1)
    for r in range(rows):
        for c in range(cols):
            sums[c - r + rows - 1] += grid[r][c]
    return sums`, gen: '(lambda c: [rand_list(R, c, lo=0, hi=9) for _ in range(R.randint(1, 4))])(R.randint(1, 4))', ex: ['diagonal_sums([[1, 2], [3, 4]]) == [3, 5, 2]'] }),

  h('Tuples, dicts, sets', 'Tuples, dicts, sets'),
  fn({ en: '*(0.13)* Appointments `(start, end, name)` in any order. Return the names of all appointments that begin **before the previous one (in order of start) has ended**. Starts are different.', hi: '*(0.13)* Appointments `(start, end, name)` kisi bhi kram mein. Un sab ke naam return karo jo **(start ke kram mein) pichhli wali khatam hone se pehle** shuru hoti hain. Sab starts alag hain.', sig: 'too_early(items)', one: true, sol: c`def too_early(items):
    items = sorted(items)
    return [b[2] for a, b in zip(items, items[1:]) if b[0] < a[1]]`, gen: '[(s, s + R.randint(1, 6), "n" + str(s)) for s in R.sample(range(20), R.randint(0, 6))]', ex: ['too_early([(5, 9, "b"), (1, 6, "a"), (9, 10, "c")]) == ["b"]'] }),
  fn({ en: '*(0.14)* Return the length of the **shortest** piece of the list that begins and ends with the same value (at least 2 items), or 0. One walk with a dict.', hi: '*(0.14)* List ke **sabse chhote** tukde ki length return karo jo ek hi value se shuru aur khatam hota ho (kam se kam 2 items), ya 0. Dict ke saath ek chakkar.', sig: 'shortest_return(a)', one: true, big: 'list(range(150000)) + [0]', limit: 2, sol: c`def shortest_return(a):
    last = {}
    best = 0
    for i, x in enumerate(a):
        if x in last:
            length = i - last[x] + 1
            if best == 0 or length < best:
                best = length
        last[x] = i
    return best`, gen: 'rand_list(R, lo=0, hi=6)', ex: ['shortest_return([4, 7, 2, 7, 4]) == 3', 'shortest_return([1, 2]) == 0'] }),
  fn({ en: '*(0.14)* `parent` maps each person to their boss; the top boss is not a key. Return the list of people from `name` up to the top.', hi: '*(0.14)* `parent` har insaan ko uske boss se jodta hai; sabse bada boss key nahi hai. `name` se upar tak ke logon ki list return karo.', sig: 'way_to_the_top(parent, name)', sol: c`def way_to_the_top(parent, name):
    way = [name]
    while name in parent:
        name = parent[name]
        way.append(name)
    return way`, gen: '(lambda n: ({f"p{i}": f"p{R.randrange(i)}" for i in range(1, n)}, f"p{R.randrange(n)}"))(R.randint(1, 7))', ex: ['way_to_the_top({"asha": "ravi", "ravi": "bina"}, "asha") == ["asha", "ravi", "bina"]', 'way_to_the_top({}, "bina") == ["bina"]'] }),
  fn({ en: '*(0.15)* Return the smallest number that is in **every** row of the grid, or `None`.', hi: '*(0.15)* Wo sabse chhota number return karo jo grid ki **har** row mein ho, ya `None`.', sig: 'common_smallest(grid)', one: true, sol: c`def common_smallest(grid):
    common = set(grid[0])
    for row in grid[1:]:
        common &= set(row)
    return min(common) if common else None`, gen: '[rand_list(R, R.randint(1, 5), lo=0, hi=5) for _ in range(R.randint(1, 4))]', ex: ['common_smallest([[4, 2, 9], [9, 4], [4, 9, 1]]) == 4', 'common_smallest([[1], [2]]) is None'] }),

  h('Debugging, classes, tools, records', 'Debugging, classes, tools, records'),
  fn({ en: '*(0.16)* The function should return the position of the first item that is larger than **both** neighbours, or −1 (the first and last item can\'t be it). It has two bugs. Repair it.', hi: '*(0.16)* Function ko pehle us item ki position return karni hai jo **dono** padosiyon se bada ho, ya −1 (pehla aur aakhri item nahi ho sakta). Do bugs hain. Theek karo.', sig: 'first_bump(a)', one: true, starter: 'def first_bump(a):\n    for i in range(len(a)):\n        if a[i] > a[i - 1] and a[i] > a[i + 1]:\n            return i\n        else:\n            return -1\n', sol: c`def first_bump(a):
    for i in range(1, len(a) - 1):
        if a[i] > a[i - 1] and a[i] > a[i + 1]:
            return i
    return -1`, gen: 'rand_list(R)', ex: ['first_bump([1, 2, 5, 3]) == 2', 'first_bump([3, 2, 1]) == -1', 'first_bump([]) == -1'] }),
  cls({ name: 'Playback', en: '*(0.17)* Write class `Playback(songs)` for a non-empty list of songs. It starts at the first song. `now()` returns the current song, `next()` moves on and returns the new song (after the last comes the first), `remove()` deletes the current song and returns it; then the song after it is the current one. When only one song is left, `remove()` returns `None` and changes nothing.', hi: '*(0.17)* Songs ki non-empty list ke liye class `Playback(songs)` likho. Pehle song se shuru. `now()` abhi ka song, `next()` aage badhkar naya song return karta hai (aakhri ke baad pehla), `remove()` abhi ka song hata kar return karta hai; phir uske baad wala abhi ka hai. Ek hi song bacha ho to `remove()` `None` deta hai aur kuch nahi badalta.', starter: 'class Playback:\n    def __init__(self, songs):\n        pass\n', sol: c`class Playback:
    def __init__(self, songs):
        self.songs = songs[:]
        self.i = 0

    def now(self):
        return self.songs[self.i]

    def next(self):
        self.i = (self.i + 1) % len(self.songs)
        return self.songs[self.i]

    def remove(self):
        if len(self.songs) == 1:
            return None
        song = self.songs.pop(self.i)
        self.i %= len(self.songs)
        return song`, ops: '[[(["a", "b", "c"],), ("next",), ("next",), ("remove",), ("now",), ("remove",), ("remove",), ("now",)]]', gen: '[(list("abcdef"[:R.randint(1, 6)]),)] + [(R.choice(["now", "next", "next", "remove"]),) for _ in range(R.randint(1, 10))]' }),
  fn({ en: '*(0.17)* Build a chain of `Node` objects from the list, then remove every node with the value `x` by changing `next` links, and return the remaining values as a list. The class is given.', hi: '*(0.17)* List se `Node` objects ki chain banao, phir `next` links badal kar value `x` wale sab nodes hatao, aur bachi values ki list return karo. Class di hai.', sig: 'chain_without(values, x)', starter: 'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef chain_without(values, x):\n    pass\n', sol: c`class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

def chain_without(values, x):
    start = Node(None)              # a helper node before the first one
    last = start
    for v in values:
        last.next = Node(v)
        last = last.next
    node = start
    while node.next is not None:
        if node.next.value == x:
            node.next = node.next.next      # jump over the unwanted node
        else:
            node = node.next
    out = []
    node = start.next
    while node is not None:
        out.append(node.value)
        node = node.next
    return out`, gen: '(rand_list(R, lo=0, hi=3), R.randint(0, 3))', ex: ['chain_without([4, 7, 4, 4, 1], 4) == [7, 1]', 'chain_without([4], 4) == []'] }),
  fn({ en: '*(0.18)* `limits` is a sorted list of marks, `letters` has one letter more. A mark below limits[0] gets letters[0], a mark from limits[0] up to (not including) limits[1] gets letters[1], and so on. Return the text of the letters for all `marks`. Use `bisect`.', hi: '*(0.18)* `limits` marks ki sorted list hai, `letters` mein ek letter zyada hai. limits[0] se kam mark ko letters[0], limits[0] se limits[1] tak (limits[1] nahi) ko letters[1], aise hi. Sab `marks` ke letters ka text return karo. `bisect` use karo.', sig: 'letters_for(marks, limits, letters)', sol: c`from bisect import bisect_right

def letters_for(marks, limits, letters):
    return "".join(letters[bisect_right(limits, m)] for m in marks)`, gen: '(rand_list(R, lo=0, hi=100), sorted(R.sample(range(10, 95), 3)), "DCBA")', ex: ['letters_for([95, 40, 39, 60], [40, 60, 90], "DCBA") == "ACDB"'] }),
  fn({ en: '*(0.18)* Recursively, without a loop: how many numbers of the list are **larger than the number directly before them**? (An empty list gives 0.)', hi: '*(0.18)* Recursion se, loop ke bina: list ke kitne numbers **theek pehle wale number se bade** hain? (Khaali list par 0.)', sig: 'climbs(a)', one: true, forbid: ['for', 'while', 'sum'], sol: c`def climbs(a):
    if len(a) < 2:
        return 0
    first = 1 if a[1] > a[0] else 0
    return first + climbs(a[1:])`, gen: 'rand_list(R, R.randint(0, 9))', ex: ['climbs([4, 9, 2, 5]) == 2', 'climbs([]) == 0'] }),
  fn({ en: '*(0.21)* `orders` is a list of dicts with `customer`, `items` (list of texts) and `total`. Return a dict customer → `(number of orders, number of different items, largest total)`.', hi: '*(0.21)* `orders` dicts ki list hai: `customer`, `items` (texts ki list) aur `total`. Dict customer → `(orders ki ginti, alag items ki ginti, sabse bada total)` return karo.', sig: 'customer_facts(orders)', one: true, sol: c`def customer_facts(orders):
    count, items, biggest = {}, {}, {}
    for o in orders:
        c = o["customer"]
        count[c] = count.get(c, 0) + 1
        items.setdefault(c, set()).update(o["items"])
        biggest[c] = max(biggest.get(c, 0), o["total"])
    return {c: (count[c], len(items[c]), biggest[c]) for c in count}`, gen: '[{"customer": R.choice(["asha", "ravi", "bina"]), "items": [R.choice(["tea", "bun", "rice"]) for _ in range(R.randint(1, 3))], "total": R.randint(1, 50) * 10} for _ in range(R.randint(0, 6))]', ex: ['customer_facts([{"customer": "asha", "items": ["tea", "bun"], "total": 40}, {"customer": "asha", "items": ["tea"], "total": 20}]) == {"asha": (2, 2, 40)}'] }),
  prog({ en: '*(0.20)* Read `n` and then `n` lines `name action`, where action is `in` or `out` (always sensible). Print the **largest number** of people inside at the same time, and on the next line who is still inside at the end, alphabetically, or `nobody`.', hi: '*(0.20)* `n` aur phir `n` lines `name action` padho, action `in` ya `out` (hamesha sahi). Ek saath andar logon ki **sabse badi ginti** print karo, aur agli line mein ant mein kaun andar hai, alphabetical, ya `nobody`.', inputs: ['5\nasha in\nravi in\nasha out\nbina in\nravi out', '2\nasha in\nasha out'], gen: '(lambda n: (lambda st: f"{n}\\n" + "\\n".join((lambda x: (x + (" out" if x in st else " in"), st.symmetric_difference_update({x}))[0])(R.choice(["asha", "ravi", "bina", "dev"])) for _ in range(n)))(set()))(R.randint(1, 10))', sol: c`n = int(input())
inside = set()
most = 0
for _ in range(n):
    name, action = input().split()
    if action == "in":
        inside.add(name)
        most = max(most, len(inside))
    else:
        inside.discard(name)
print(most)
print(*sorted(inside) if inside else ["nobody"])` }),
  tip(`Finished? Write down how many you solved and the date. Do the missed ones again in a week. Then: welcome to DSA!`,
    `Ho gaya? Likh lo kitne hal kiye aur aaj ki date. Jo chhoote unhe ek hafte baad phir karo. Phir: DSA mein swagat hai!`),
);
