// More Python sections. Every explanation and example here is original, written for CodeSeekho.
const c = String.raw;

export default [
  {
    title: { en: 'Writing better Python', hi: 'Behtar Python likhna' },
    lessons: [
      {
        id: 'slicing',
        title: { en: 'Indexing and slicing like a pro', hi: 'Indexing aur slicing' },
        blocks: [
          { en: `A **slice** takes part of a list, string or tuple: \`seq[start:stop:step]\`. \`start\` is included, \`stop\` is not. Leave a part empty to mean "from the beginning" or "to the end". Negative numbers count from the end.`,
            hi: `**Slice** list, string ya tuple ka hissa nikalta hai: \`seq[start:stop:step]\`. \`start\` shaamil hota hai, \`stop\` nahi. Koi hissa khaali chhodo to matlab "shuru se" ya "end tak". Minus numbers end se ginte hain.` },
          { code: c`nums = [10, 20, 30, 40, 50, 60]
print(nums[1:4])     # [20, 30, 40]
print(nums[:3])      # first three
print(nums[-2:])     # last two
print(nums[::2])     # every second item
print(nums[::-1])    # reversed

word = "programming"
print(word[3:7], word[-3:], word[::-1])

copy = nums[:]       # a new list with the same items
copy[0] = 99
print(nums[0], copy[0])

nums[1:3] = [21, 31]   # slices can replace parts of a list
print(nums)` },
          {
            exercise: {
              task: { en: 'A string `s` is a **palindrome** if it reads the same backwards. Print `True` or `False` for `s = "malayalam"` using a slice.', hi: 'String `s` **palindrome** hai agar ulta padhne par bhi same ho. Slice use karke `s = "malayalam"` ke liye `True` ya `False` print karo.' },
              starter: 's = "malayalam"\n',
              expect: 'True',
              solution: 's = "malayalam"\nprint(s == s[::-1])',
            },
          },
        ],
      },
      {
        id: 'comprehensions',
        title: { en: 'Comprehensions and generator expressions', hi: 'Comprehensions aur generator expressions' },
        blocks: [
          { en: `Comprehensions build collections in one readable line: \`[expression for item in items if condition]\`. The same idea works for **dicts** \`{k: v for ...}\` and **sets** \`{x for ...}\`.

With round brackets you get a **generator expression**: it produces values one at a time instead of building a whole list, which saves memory with big data.`,
            hi: `Comprehensions ek padhne-layak line mein collection banate hain: \`[expression for item in items if condition]\`. Yahi tareeka **dicts** \`{k: v for ...}\` aur **sets** \`{x for ...}\` ke liye bhi chalta hai.

Round brackets se **generator expression** banta hai: wo poori list banane ki jagah ek-ek value deta hai, jisse bade data mein memory bachti hai.` },
          { code: c`marks = {"Asha": 91, "Ravi": 58, "Meena": 76, "Kiran": 39}

passed = [name for name, m in marks.items() if m >= 40]
print(passed)

grades = {name: ("A" if m >= 75 else "B" if m >= 50 else "C") for name, m in marks.items()}
print(grades)

initials = {name[0] for name in marks}
print(sorted(initials))

matrix = [[r * 3 + c for c in range(3)] for r in range(3)]
print(matrix)
flat = [x for row in matrix for x in row]
print(flat)

print(sum(m * m for m in marks.values()))   # generator: no list is built` },
          {
            exercise: {
              task: { en: 'Make a dictionary `lengths` that maps every word in `words` to its length, using a dict comprehension, and print it.', hi: 'Dict comprehension se `lengths` dictionary banao jo `words` ke har word ko uski length se jode, aur print karo.' },
              starter: 'words = ["chai", "samosa", "jalebi"]\n',
              expect: "{'chai': 4, 'samosa': 6, 'jalebi': 6}",
              solution: 'words = ["chai", "samosa", "jalebi"]\nlengths = {w: len(w) for w in words}\nprint(lengths)',
            },
          },
        ],
      },
      {
        id: 'args-kwargs',
        title: { en: '*args, **kwargs and unpacking', hi: '*args, **kwargs aur unpacking' },
        blocks: [
          { en: `\`*args\` collects any number of extra **positional** arguments into a tuple. \`**kwargs\` collects extra **keyword** arguments into a dict. The same stars **unpack** lists and dicts when calling a function or building new ones.`,
            hi: `\`*args\` kitne bhi extra **positional** arguments ko tuple mein ikattha karta hai. \`**kwargs\` extra **keyword** arguments ko dict mein. Function call karte waqt ya naya list/dict banate waqt yahi stars **unpack** bhi karte hain.` },
          { code: c`def total(*args):
    print("got", args)
    return sum(args)

print(total(5, 10, 15))

def profile(name, **kwargs):
    print(name)
    for key, value in kwargs.items():
        print(" ", key, "=", value)

profile("Aarav", city="Delhi", course="DSA")

nums = [3, 1, 2]
print(max(*nums))                # same as max(3, 1, 2)
info = {"city": "Pune", "course": "ML"}
profile("Diya", **info)

first, *middle, last = [1, 2, 3, 4, 5]
print(first, middle, last)
merged = {**info, "year": 2}
print(merged)` },
          {
            exercise: {
              task: { en: 'Write `average(*nums)` that returns the average of any number of numbers. `average(4, 8, 6)` must return `6.0`.', hi: '`average(*nums)` likho jo kitne bhi numbers ka average return kare. `average(4, 8, 6)` ko `6.0` dena chahiye.' },
              starter: 'def average(*nums):\n    \n',
              test: 'assert average(4, 8, 6) == 6.0\nassert average(10) == 10\nassert average(1, 2) == 1.5',
              solution: 'def average(*nums):\n    return sum(nums) / len(nums)',
            },
          },
        ],
      },
      {
        id: 'functional',
        title: { en: 'Scope, lambda, map, filter and sorted', hi: 'Scope, lambda, map, filter aur sorted' },
        blocks: [
          { en: `**Scope** decides where a name can be seen. Variables made inside a function are **local**; it can read outer (global) ones but must say \`global\` (or \`nonlocal\` in a nested function) to change them.

Functions are values, so you can pass them around. \`lambda\` makes a tiny unnamed function, handy with \`map\`, \`filter\`, \`sorted(key=...)\`, \`min\` and \`max\`.`,
            hi: `**Scope** tay karta hai naam kahan dikhega. Function ke andar bane variables **local** hote hain; function bahar (global) wale padh sakta hai, lekin badalne ke liye \`global\` (nested function mein \`nonlocal\`) bolna padta hai.

Functions bhi values hain, unhe aage pass kar sakte ho. \`lambda\` chhota bina naam ka function banata hai, jo \`map\`, \`filter\`, \`sorted(key=...)\`, \`min\` aur \`max\` ke saath kaam aata hai.` },
          { code: c`count = 0
def visit():
    global count
    count += 1
visit(); visit()
print("visits:", count)

def make_counter():
    n = 0
    def step():
        nonlocal n
        n += 1
        return n
    return step
tick = make_counter()
print(tick(), tick(), tick())    # a closure remembers n

students = [("Asha", 91), ("Ravi", 58), ("Meena", 76)]
print(sorted(students, key=lambda s: s[1], reverse=True))
print(max(students, key=lambda s: s[1])[0])
print(list(map(lambda s: s[0].upper(), students)))
print(list(filter(lambda s: s[1] >= 60, students)))

from functools import reduce
print(reduce(lambda a, b: a * b, [1, 2, 3, 4, 5]))` },
          {
            exercise: {
              task: { en: 'Sort `cities` by the **length of the name** (shortest first) and print the sorted list.', hi: '`cities` ko **naam ki length** ke hisaab se sort karo (sabse chhota pehle) aur print karo.' },
              starter: 'cities = ["Mumbai", "Goa", "Bengaluru", "Pune"]\n',
              expect: "['Goa', 'Pune', 'Mumbai', 'Bengaluru']",
              solution: 'cities = ["Mumbai", "Goa", "Bengaluru", "Pune"]\nprint(sorted(cities, key=len))',
            },
          },
        ],
      },
      {
        id: 'recursion',
        title: { en: 'Recursion', hi: 'Recursion' },
        blocks: [
          { en: `A **recursive** function calls itself on a smaller version of the problem. Every recursive function needs:

1. a **base case** that stops (otherwise it never ends)
2. a **recursive case** that moves towards the base case

Recursion makes tree-shaped problems (folders, family trees, maths definitions) short and clear. \`functools.lru_cache\` remembers answers so repeated calls are instant.`,
            hi: `**Recursive** function problem ke chhote roop par khud ko hi call karta hai. Har recursive function ko chahiye:

1. **base case** jo rokta hai (warna kabhi khatam nahi hoga)
2. **recursive case** jo base case ki taraf badhta hai

Recursion tree jaise problems (folders, family tree, maths ki definitions) ko chhota aur saaf bana deta hai. \`functools.lru_cache\` jawab yaad rakhta hai, taaki dobara call turant ho.` },
          { code: c`def factorial(n):
    if n <= 1:            # base case
        return 1
    return n * factorial(n - 1)

print(factorial(5))

def countdown(n):
    if n == 0:
        print("Liftoff! 🚀")
        return
    print(n)
    countdown(n - 1)
countdown(3)

from functools import lru_cache
@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
print(fib(80))            # fast, thanks to the cache` },
          { warn: { en: 'Python stops very deep recursion (about 1000 calls) with `RecursionError`. For long sequences, a loop is usually better.', hi: 'Python bahut gehri recursion (lagbhag 1000 calls) ko `RecursionError` se rok deta hai. Lambi sequences ke liye loop aksar behtar hai.' } },
          {
            exercise: {
              task: { en: 'Write a recursive function `digit_sum(n)` that adds the digits of a positive number. `digit_sum(4096)` should return `19`. Don’t use `str()`.', hi: 'Recursive function `digit_sum(n)` likho jo positive number ke digits jode. `digit_sum(4096)` ko `19` dena chahiye. `str()` use mat karo.' },
              starter: 'def digit_sum(n):\n    \n',
              test: 'assert digit_sum(4096) == 19\nassert digit_sum(7) == 7\nassert digit_sum(0) == 0',
              hint: { en: 'The last digit is `n % 10`, the rest is `n // 10`. Base case: `n == 0`.', hi: 'Aakhri digit `n % 10` hai, baaki `n // 10`. Base case: `n == 0`.' },
              solution: 'def digit_sum(n):\n    if n == 0:\n        return 0\n    return n % 10 + digit_sum(n // 10)',
            },
          },
        ],
      },
    ],
  },
  {
    title: { en: 'Modules you’ll use every day', hi: 'Roz kaam aane wale modules' },
    lessons: [
      {
        id: 'math-random',
        title: { en: 'Modules: math and random', hi: 'Modules: math aur random' },
        blocks: [
          { en: `A **module** is a file of ready-made code. Python ships with hundreds (the **standard library**). Bring one in with \`import\`:

- \`import math\` then \`math.sqrt(16)\`
- \`from math import sqrt, pi\` to use names directly
- \`import random as rnd\` to give a short alias`,
            hi: `**Module** bane-banaye code ki file hai. Python ke saath saikdon aate hain (**standard library**). \`import\` se laao:

- \`import math\` phir \`math.sqrt(16)\`
- \`from math import sqrt, pi\` naam seedhe use karne ke liye
- \`import random as rnd\` chhota naam dene ke liye` },
          { code: c`import math
print(math.sqrt(144), math.pi, math.ceil(4.1), math.floor(4.9))
print(math.gcd(48, 36), math.factorial(6), round(math.log10(1000)))
print(math.hypot(3, 4))           # distance from (0, 0) to (3, 4)

import random
random.seed(7)                    # same "random" numbers every run
print(random.randint(1, 6))       # a dice roll
print(random.choice(["rock", "paper", "scissors"]))
cards = list(range(1, 11))
random.shuffle(cards)
print(cards)
print(random.sample(cards, 3))    # 3 different items` },
          {
            exercise: {
              task: { en: 'Using `math`, print the area of a circle with radius 7, rounded to 2 decimal places (area = π r²).', hi: '`math` se radius 7 wale circle ka area, 2 decimal tak round karke print karo (area = π r²).' },
              starter: 'import math\n',
              expect: '153.94',
              solution: 'import math\nprint(round(math.pi * 7 ** 2, 2))',
            },
          },
        ],
      },
      {
        id: 'datetime',
        title: { en: 'Dates and times', hi: 'Date aur time' },
        blocks: [
          { en: `The \`datetime\` module handles dates, times and the gap between them (\`timedelta\`). \`strftime\` turns a date into text in any format, and \`strptime\` reads text back into a date.

| Code | Means | Example |
|---|---|---|
| \`%d\` | day | 05 |
| \`%m\` / \`%B\` | month | 08 / August |
| \`%Y\` | year | 2026 |
| \`%A\` | weekday | Saturday |
| \`%H:%M\` | time | 14:30 |`,
            hi: `\`datetime\` module date, time aur unke beech ka antar (\`timedelta\`) sambhalta hai. \`strftime\` date ko kisi bhi format ke text mein badalta hai, aur \`strptime\` text ko wapas date mein.

| Code | Matlab | Example |
|---|---|---|
| \`%d\` | din | 05 |
| \`%m\` / \`%B\` | mahina | 08 / August |
| \`%Y\` | saal | 2026 |
| \`%A\` | vaar | Saturday |
| \`%H:%M\` | samay | 14:30 |` },
          { code: c`from datetime import date, datetime, timedelta

independence = date(1947, 8, 15)
print(independence.strftime("%d %B %Y was a %A"))

exam = datetime(2026, 3, 2, 10, 30)
print(exam.strftime("%d/%m/%Y at %H:%M"))
print("Reporting time:", (exam - timedelta(minutes=45)).strftime("%H:%M"))

d = datetime.strptime("26-01-2027", "%d-%m-%Y").date()
print(d, d.weekday())             # Monday is 0

gap = date(2026, 12, 31) - date(2026, 1, 1)
print(gap.days, "days")

print("Today is", date.today().strftime("%A"))` },
          {
            exercise: {
              task: { en: 'How many days are there from `2026-01-26` to `2026-08-15`? Print just the number.', hi: '`2026-01-26` se `2026-08-15` tak kitne din hain? Sirf number print karo.' },
              starter: 'from datetime import date\n',
              expect: '201',
              solution: 'from datetime import date\nprint((date(2026, 8, 15) - date(2026, 1, 26)).days)',
            },
          },
        ],
      },
      {
        id: 'collections',
        title: { en: 'collections: Counter, defaultdict, deque, namedtuple', hi: 'collections: Counter, defaultdict, deque, namedtuple' },
        blocks: [
          { en: `The \`collections\` module has smarter containers:

- **Counter** counts things and finds the most common
- **defaultdict** creates a default value for missing keys (no \`KeyError\`)
- **deque** adds and removes quickly at **both** ends (great for queues)
- **namedtuple** is a tuple whose fields have names`,
            hi: `\`collections\` module mein smart containers hain:

- **Counter** cheezein ginta hai aur sabse common batata hai
- **defaultdict** missing key ke liye default value bana deta hai (\`KeyError\` nahi)
- **deque** **dono** ends par jaldi jodta-hatata hai (queue ke liye badhiya)
- **namedtuple** aisa tuple jiske fields ke naam hon` },
          { code: c`from collections import Counter, defaultdict, deque, namedtuple

votes = ["BJP", "INC", "AAP", "INC", "BJP", "INC"]
tally = Counter(votes)
print(tally)
print(tally.most_common(1))

by_city = defaultdict(list)
for name, city in [("Asha", "Pune"), ("Ravi", "Delhi"), ("Meena", "Pune")]:
    by_city[city].append(name)
print(dict(by_city))

line = deque(["A", "B", "C"])
line.append("D")          # joins at the back
line.appendleft("VIP")    # jumps the queue
print(line.popleft(), line)

Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
print(p.x, p.y, p)` },
          {
            exercise: {
              task: { en: 'Use `Counter` to print the **most common letter** in `text` (just the letter).', hi: '`Counter` se `text` ka **sabse zyada aane wala letter** print karo (sirf letter).' },
              starter: 'from collections import Counter\ntext = "mississippi"\n',
              expect: 'i',
              solution: 'from collections import Counter\ntext = "mississippi"\nprint(Counter(text).most_common(1)[0][0])',
            },
          },
        ],
      },
      {
        id: 'files-json-csv',
        title: { en: 'Files, JSON and CSV', hi: 'Files, JSON aur CSV' },
        blocks: [
          { en: `\`open(path, mode)\` opens a file: \`"r"\` read, \`"w"\` write (replaces), \`"a"\` append. Always use \`with\`, which closes the file for you, even if an error happens.

On CodeSeekho, files live on a small in-browser disk that is cleared when you reload, so you can experiment freely.`,
            hi: `\`open(path, mode)\` file kholta hai: \`"r"\` padhna, \`"w"\` likhna (purana hata ke), \`"a"\` end mein jodna. Hamesha \`with\` use karo, ye file apne aap band kar deta hai, error aaye tab bhi.

CodeSeekho par files browser ke andar ki chhoti disk par rehti hain jo reload par saaf ho jaati hai, to befikr experiment karo.` },
          { code: c`with open("diary.txt", "w") as f:
    f.write("Day 1: learned print\n")
    f.write("Day 2: learned loops\n")

with open("diary.txt", "a") as f:
    f.write("Day 3: learned files\n")

with open("diary.txt") as f:
    for number, line in enumerate(f, start=1):
        print(number, line.strip())` },
          { en: `**JSON** is how apps store and send data. \`json.dumps\`/\`json.loads\` work with text, \`json.dump\`/\`json.load\` with files. **CSV** is a simple table format that Excel opens; the \`csv\` module reads and writes it correctly, even with commas inside values.`,
            hi: `**JSON** se apps data save aur send karti hain. \`json.dumps\`/\`json.loads\` text ke saath, \`json.dump\`/\`json.load\` files ke saath. **CSV** saada table format hai jo Excel kholta hai; \`csv\` module ise sahi se padhta-likhta hai, value ke andar comma ho tab bhi.` },
          { code: c`import json, csv

student = {"name": "Kabir", "marks": [88, 92], "active": True}
text = json.dumps(student, indent=2)
print(text)
print(json.loads(text)["marks"][1])

rows = [["name", "city", "marks"], ["Asha", "Pune", 91], ["Ravi", "New Delhi, India", 58]]
with open("marks.csv", "w", newline="") as f:
    csv.writer(f).writerows(rows)

with open("marks.csv") as f:
    for row in csv.DictReader(f):
        print(row["name"], "->", row["city"])` },
          {
            exercise: {
              task: { en: 'Write the numbers 1 to 5 into `nums.txt`, one per line. Then read the file back and print the **sum** of the numbers.', hi: '`nums.txt` mein 1 se 5 tak numbers likho, har line mein ek. Phir file padh ke numbers ka **sum** print karo.' },
              starter: '',
              expect: '15',
              solution: 'with open("nums.txt", "w") as f:\n    for i in range(1, 6):\n        f.write(f"{i}\\n")\n\nwith open("nums.txt") as f:\n    print(sum(int(line) for line in f))',
            },
          },
        ],
      },
      {
        id: 'regex',
        title: { en: 'Regular expressions', hi: 'Regular expressions (regex)' },
        blocks: [
          { en: `A **regular expression** is a pattern for text. The \`re\` module can search, extract and replace using patterns. Write patterns as raw strings \`r"..."\` so backslashes stay as they are.

| Pattern | Matches |
|---|---|
| \`\\d\` | a digit |
| \`\\w\` | a letter, digit or _ |
| \`\\s\` | a space |
| \`.\` | any character |
| \`+\` / \`*\` / \`?\` | one or more / zero or more / optional |
| \`{10}\` | exactly 10 times |
| \`^\` / \`$\` | start / end |
| \`[6-9]\` | one character from 6 to 9 |`,
            hi: `**Regular expression** text ka ek pattern hai. \`re\` module patterns se dhoondh, nikaal aur badal sakta hai. Patterns raw string \`r"..."\` mein likho taaki backslash waise hi rahein.

| Pattern | Match karta hai |
|---|---|
| \`\\d\` | ek digit |
| \`\\w\` | letter, digit ya _ |
| \`\\s\` | space |
| \`.\` | koi bhi character |
| \`+\` / \`*\` / \`?\` | ek ya zyada / zero ya zyada / optional |
| \`{10}\` | theek 10 baar |
| \`^\` / \`$\` | shuru / end |
| \`[6-9]\` | 6 se 9 tak ka ek character |` },
          { code: c`import re

text = "Call 9876543210 or 8123456789. Office: 0522-2345678. Mail: help@codeseekho.in"
print(re.findall(r"\b[6-9]\d{9}\b", text))     # Indian mobile numbers
print(re.findall(r"[\w.]+@[\w.]+\.\w+", text))  # email addresses

m = re.search(r"(\d{4})-(\d{7})", text)
print(m.group(0), "area code", m.group(1))

print(re.sub(r"\d{6}(\d{4})", r"******\1", text))   # hide most digits

for pin in ["226001", "22600", "0123456"]:
    print(pin, bool(re.fullmatch(r"[1-9]\d{5}", pin)))  # PIN code check` },
          {
            exercise: {
              task: { en: 'Print all the **hashtags** in `post` as a list (words that start with `#`).', hi: '`post` ke saare **hashtags** list mein print karo (`#` se shuru hone wale words).' },
              starter: 'import re\npost = "Learning #Python on #CodeSeekho, made in #India"\n',
              expect: "['#Python', '#CodeSeekho', '#India']",
              hint: { en: '`re.findall(r"#\\w+", post)`', hi: '`re.findall(r"#\\w+", post)`' },
              solution: 'import re\npost = "Learning #Python on #CodeSeekho, made in #India"\nprint(re.findall(r"#\\w+", post))',
            },
          },
        ],
      },
    ],
  },
  {
    title: { en: 'Advanced Python', hi: 'Advanced Python' },
    lessons: [
      {
        id: 'generators',
        title: { en: 'Iterators and generators', hi: 'Iterators aur generators' },
        blocks: [
          { en: `An **iterator** gives values one at a time with \`next()\`; a \`for\` loop uses one behind the scenes. A **generator** is the easy way to make your own: a function with \`yield\`. It pauses at each \`yield\` and continues from there on the next request, so it can even describe endless sequences.`,
            hi: `**Iterator** \`next()\` se ek-ek value deta hai; \`for\` loop andar se yahi use karta hai. Apna iterator banane ka aasaan tareeka hai **generator**: \`yield\` wala function. Wo har \`yield\` par rukta hai aur agli baar wahin se chalta hai, isliye kabhi na khatam hone wali series bhi bana sakta hai.` },
          { code: c`it = iter(["a", "b"])
print(next(it), next(it))

def countdown(n):
    while n > 0:
        yield n
        n -= 1

for x in countdown(3):
    print(x)

def evens():
    n = 0
    while True:          # endless, but only computed on demand
        yield n
        n += 2

from itertools import islice
print(list(islice(evens(), 5)))

def read_scores(lines):
    for line in lines:
        name, score = line.split(":")
        yield name, int(score)

data = ["asha:91", "ravi:58", "meena:76"]
print(max(read_scores(data), key=lambda p: p[1]))` },
          {
            exercise: {
              task: { en: 'Write a generator `squares(n)` that yields 1², 2², … n². `list(squares(4))` must be `[1, 4, 9, 16]`.', hi: 'Generator `squares(n)` likho jo 1², 2², … n² yield kare. `list(squares(4))` `[1, 4, 9, 16]` hona chahiye.' },
              starter: 'def squares(n):\n    \n',
              test: 'import types\nassert isinstance(squares(3), types.GeneratorType), "Use yield, not return"\nassert list(squares(4)) == [1, 4, 9, 16]',
              solution: 'def squares(n):\n    for i in range(1, n + 1):\n        yield i * i',
            },
          },
        ],
      },
      {
        id: 'decorators',
        title: { en: 'Decorators', hi: 'Decorators' },
        blocks: [
          { en: `A **decorator** wraps a function to add behaviour around it (timing, logging, checking, caching) without changing the function’s code. Writing \`@my_decorator\` above a function is short for \`func = my_decorator(func)\`. Use \`functools.wraps\` so the wrapped function keeps its name.`,
            hi: `**Decorator** ek function ko lapet ke uske aas-paas naya kaam jodta hai (timing, logging, checking, caching), function ka code badle bina. Function ke upar \`@my_decorator\` likhna \`func = my_decorator(func)\` ka chhota roop hai. \`functools.wraps\` lagao taaki function ka naam bana rahe.` },
          { code: c`import functools, time

def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        print(f"{func.__name__} took {time.perf_counter() - start:.4f}s")
        return result
    return wrapper

def repeat(times):                 # a decorator that takes an argument
    def deco(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(times):
                func(*args, **kwargs)
        return wrapper
    return deco

@timer
def slow_sum(n):
    return sum(range(n))

@repeat(3)
def cheer():
    print("Bharat Mata ki Jai!")

print(slow_sum(1_000_000))
cheer()
print(slow_sum.__name__)` },
          {
            exercise: {
              task: { en: 'Write a decorator `shout` that makes a function’s returned text UPPERCASE. With it on `greet`, `greet("riya")` must return `HELLO, RIYA`.', hi: 'Decorator `shout` likho jo function ke return kiye text ko CAPITAL kar de. `greet` par lagane se `greet("riya")` ko `HELLO, RIYA` dena chahiye.' },
              starter: 'def shout(func):\n    \n\n@shout\ndef greet(name):\n    return f"Hello, {name}"\n',
              test: 'assert greet("riya") == "HELLO, RIYA"',
              solution: 'def shout(func):\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs).upper()\n    return wrapper\n\n@shout\ndef greet(name):\n    return f"Hello, {name}"',
            },
          },
        ],
      },
      {
        id: 'context-managers',
        title: { en: 'Context managers and the with statement', hi: 'Context managers aur with statement' },
        blocks: [
          { en: `\`with\` runs setup code before a block and **always** runs clean-up after it, even when an error happens. Files use it to close themselves. You can write your own context manager as a class with \`__enter__\` and \`__exit__\`, or more simply with \`@contextmanager\` and one \`yield\`.`,
            hi: `\`with\` block se pehle setup code chalata hai aur baad mein clean-up **hamesha** chalata hai, error aaye tab bhi. Files isi se khud band hoti hain. Apna context manager \`__enter__\` aur \`__exit__\` wali class se, ya aasaani se \`@contextmanager\` aur ek \`yield\` se bana sakte ho.` },
          { code: c`from contextlib import contextmanager

@contextmanager
def section(title):
    print(f"--- {title} ---")
    try:
        yield
    finally:
        print(f"--- end of {title} ---")

with section("Attendance"):
    print("Asha present")
    print("Ravi present")

class Timer:
    def __enter__(self):
        import time
        self.start = time.perf_counter()
        return self
    def __exit__(self, exc_type, exc, tb):
        import time
        self.seconds = time.perf_counter() - self.start
        return False          # don't hide errors

with Timer() as t:
    total = sum(i * i for i in range(100_000))
print(total, t.seconds < 5)` },
          {
            exercise: {
              task: { en: 'Using `@contextmanager`, write `tag(name)` that prints `<name>` before the block and `</name>` after it. `with tag("b"): print("bold")` must print three lines: `<b>`, `bold`, `</b>`.', hi: '`@contextmanager` se `tag(name)` likho jo block se pehle `<name>` aur baad mein `</name>` print kare. `with tag("b"): print("bold")` teen lines de: `<b>`, `bold`, `</b>`.' },
              starter: 'from contextlib import contextmanager\n\n\nwith tag("b"):\n    print("bold")\n',
              expect: '<b>\nbold\n</b>',
              solution: 'from contextlib import contextmanager\n\n@contextmanager\ndef tag(name):\n    print(f"<{name}>")\n    yield\n    print(f"</{name}>")\n\nwith tag("b"):\n    print("bold")',
            },
          },
        ],
      },
      {
        id: 'oop-advanced',
        title: { en: 'Advanced OOP: properties, dunder methods, dataclasses', hi: 'Advanced OOP: properties, dunder methods, dataclasses' },
        blocks: [
          { en: `- **@property** makes a method look like an attribute, and lets you check values when they are set.
- **Dunder methods** (double underscore) let your objects work with Python’s operators and functions: \`__repr__\` and \`__str__\` (printing), \`__eq__\` (\`==\`), \`__lt__\` (\`<\`, sorting), \`__add__\` (\`+\`), \`__len__\` (\`len()\`).
- **@dataclass** writes \`__init__\`, \`__repr__\` and \`__eq__\` for you.
- **Abstract base classes** (\`abc\`) define methods that every subclass must provide.`,
            hi: `- **@property** method ko attribute jaisa banata hai, aur value set hote waqt check karne deta hai.
- **Dunder methods** (double underscore) aapke objects ko Python ke operators aur functions ke saath chalate hain: \`__repr__\` aur \`__str__\` (print), \`__eq__\` (\`==\`), \`__lt__\` (\`<\`, sorting), \`__add__\` (\`+\`), \`__len__\` (\`len()\`).
- **@dataclass** \`__init__\`, \`__repr__\` aur \`__eq__\` khud likh deta hai.
- **Abstract base classes** (\`abc\`) aise methods tay karti hain jo har subclass ko dene hi honge.` },
          { code: c`from dataclasses import dataclass, field

class Money:
    def __init__(self, rupees):
        self.rupees = rupees
    @property
    def rupees(self):
        return self._rupees
    @rupees.setter
    def rupees(self, value):
        if value < 0:
            raise ValueError("Money can't be negative")
        self._rupees = value
    def __add__(self, other):
        return Money(self.rupees + other.rupees)
    def __eq__(self, other):
        return self.rupees == other.rupees
    def __repr__(self):
        return f"Money({self.rupees})"

print(Money(50) + Money(70), Money(5) == Money(5))
try:
    Money(-1)
except ValueError as e:
    print("Error:", e)

@dataclass(order=True)
class Student:
    marks: int
    name: str = field(compare=False)

batch = [Student(76, "Meena"), Student(91, "Asha"), Student(58, "Ravi")]
print(sorted(batch)[0])
print(max(batch).name)` },
          { code: c`from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self): ...

class Square(Shape):
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side ** 2

print(Square(5).area())
try:
    Shape()
except TypeError as e:
    print("Can't make a plain Shape:", e)` },
          {
            exercise: {
              task: { en: 'Make a `@dataclass` called `Item` with fields `name: str` and `price: int`. Then `Item("Pen", 10) == Item("Pen", 10)` must be `True`, and `print(Item("Pen", 10))` must show `Item(name=\'Pen\', price=10)`.', hi: '`Item` naam ki `@dataclass` banao, fields `name: str` aur `price: int`. Phir `Item("Pen", 10) == Item("Pen", 10)` `True` ho, aur `print(Item("Pen", 10))` `Item(name=\'Pen\', price=10)` dikhaye.' },
              starter: 'from dataclasses import dataclass\n',
              test: 'assert Item("Pen", 10) == Item("Pen", 10)\nassert repr(Item("Pen", 10)) == "Item(name=\'Pen\', price=10)"',
              solution: 'from dataclasses import dataclass\n\n@dataclass\nclass Item:\n    name: str\n    price: int',
            },
          },
        ],
      },
      {
        id: 'type-hints-exceptions',
        title: { en: 'Type hints and custom exceptions', hi: 'Type hints aur apne exceptions' },
        blocks: [
          { en: `**Type hints** say what types a function expects and returns. Python doesn't enforce them, but editors and tools use them to catch mistakes, and they make code easier to read.

Your own **exception classes** make errors specific, so callers can catch exactly the problem they care about. \`raise\` throws one.`,
            hi: `**Type hints** batate hain function kaunse types leta aur return karta hai. Python unhe zabardasti lagu nahi karta, lekin editors aur tools inse galtiyan pakadte hain, aur code padhna aasaan hota hai.

Apni **exception classes** errors ko saaf bana deti hain, taaki call karne wala theek wahi problem pakde jo use chahiye. \`raise\` exception phenkta hai.` },
          { code: c`class InsufficientBalance(Exception):
    def __init__(self, needed: int):
        super().__init__(f"Need {needed} more rupees")
        self.needed = needed

def withdraw(balance: int, amount: int) -> int:
    if amount <= 0:
        raise ValueError("Amount must be positive")
    if amount > balance:
        raise InsufficientBalance(amount - balance)
    return balance - amount

def average(marks: list[float]) -> float | None:
    return sum(marks) / len(marks) if marks else None

print(withdraw(500, 200))
for amt in [800, -5]:
    try:
        withdraw(500, amt)
    except InsufficientBalance as e:
        print("Insufficient:", e, "| short by", e.needed)
    except ValueError as e:
        print("Bad input:", e)
print(average([7.5, 8.5]), average([]))` },
          {
            exercise: {
              task: { en: 'Create an exception `InvalidAge` and a function `check_age(age: int) -> int` that raises `InvalidAge` when age is below 0 or above 150, otherwise returns the age.', hi: 'Exception `InvalidAge` banao aur function `check_age(age: int) -> int` jo age 0 se kam ya 150 se zyada ho to `InvalidAge` raise kare, warna age return kare.' },
              starter: '',
              test: 'assert issubclass(InvalidAge, Exception)\nassert check_age(30) == 30\nfor bad in (-1, 151):\n    try:\n        check_age(bad)\n        raise AssertionError(f"check_age({bad}) should raise InvalidAge")\n    except InvalidAge:\n        pass',
              solution: 'class InvalidAge(Exception):\n    pass\n\ndef check_age(age: int) -> int:\n    if age < 0 or age > 150:\n        raise InvalidAge(f"{age} is not a valid age")\n    return age',
            },
          },
        ],
      },
      {
        id: 'pitfalls',
        title: { en: 'Common pitfalls (interview favourites)', hi: 'Common galtiyan (interview ke favourite)' },
        blocks: [
          { en: `These surprise even experienced programmers, and interviewers love them:

1. A **mutable default argument** (like \`[]\`) is created once and shared by every call.
2. \`is\` checks if two names point to the **same object**; \`==\` checks if values are **equal**. Use \`is\` only with \`None\`.
3. \`b = a\` doesn't copy a list; both names share one list. Use \`a.copy()\`, or \`copy.deepcopy\` for nested lists.
4. \`[[0] * 3] * 3\` repeats the **same** inner list three times.
5. \`0.1 + 0.2 != 0.3\` because of how computers store decimals. Use \`round\`, \`math.isclose\` or \`decimal\`.`,
            hi: `Ye experienced programmers ko bhi chakma dete hain, aur interviewers ko ye bahut pasand hain:

1. **Mutable default argument** (jaise \`[]\`) ek hi baar banta hai aur har call mein share hota hai.
2. \`is\` check karta hai dono naam **ek hi object** ki taraf hain ya nahi; \`==\` check karta hai values **barabar** hain ya nahi. \`is\` sirf \`None\` ke saath use karo.
3. \`b = a\` list copy nahi karta; dono naam ek hi list share karte hain. \`a.copy()\` use karo, ya nested list ke liye \`copy.deepcopy\`.
4. \`[[0] * 3] * 3\` **ek hi** andar wali list ko teen baar repeat karta hai.
5. \`0.1 + 0.2 != 0.3\`, kyunki computer decimals aise hi store karta hai. \`round\`, \`math.isclose\` ya \`decimal\` use karo.` },
          { code: c`def add_bad(item, bucket=[]):
    bucket.append(item)
    return bucket
print(add_bad("a"), add_bad("b"))       # surprise: shared list!

def add_good(item, bucket=None):
    if bucket is None:
        bucket = []
    bucket.append(item)
    return bucket
print(add_good("a"), add_good("b"))

a = [1, 2]
b = a
b.append(3)
print(a, a is b, a == [1, 2, 3], a is [1, 2, 3])

grid = [[0] * 3] * 3
grid[0][0] = 9
print(grid)                             # every row changed!
grid = [[0] * 3 for _ in range(3)]
grid[0][0] = 9
print(grid)

import math
print(0.1 + 0.2, 0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))` },
          {
            exercise: {
              task: { en: 'Fix `add_tag` so each call without a `tags` argument starts with a **fresh** empty list.', hi: '`add_tag` theek karo taaki `tags` diye bina har call **nayi** khaali list se shuru ho.' },
              starter: 'def add_tag(tag, tags=[]):\n    tags.append(tag)\n    return tags\n',
              test: 'assert add_tag("x") == ["x"]\nassert add_tag("y") == ["y"], "The second call should not remember the first tag"\nassert add_tag("z", ["a"]) == ["a", "z"]',
              solution: 'def add_tag(tag, tags=None):\n    if tags is None:\n        tags = []\n    tags.append(tag)\n    return tags',
            },
          },
        ],
      },
      {
        id: 'hashlib',
        title: { en: 'Hashing and storing passwords safely', hi: 'Hashing aur passwords ko safe rakhna' },
        blocks: [
          { en: `A **hash** turns any data into a fixed-length fingerprint. The same input always gives the same hash, a tiny change gives a totally different one, and you can’t turn a hash back into the input. That’s why websites store hashes of passwords instead of the passwords.

For passwords, plain \`sha256\` is too fast: attackers can try billions of guesses. Use a **salt** (random bytes per user) and a slow function like \`hashlib.pbkdf2_hmac\`, and compare with \`hmac.compare_digest\`.`,
            hi: `**Hash** kisi bhi data ko fixed length ke fingerprint mein badalta hai. Same input hamesha same hash deta hai, chhota sa badlav bilkul alag hash deta hai, aur hash se wapas input nahi nikalta. Isiliye websites password ki jagah uska hash save karti hain.

Passwords ke liye saada \`sha256\` bahut tez hai: hackers arabon guesses try kar sakte hain. Har user ke liye **salt** (random bytes) aur dheemi function jaise \`hashlib.pbkdf2_hmac\` use karo, aur \`hmac.compare_digest\` se compare karo.` },
          { code: c`import hashlib, hmac, os

print(hashlib.sha256(b"hello").hexdigest())
print(hashlib.sha256(b"hello!").hexdigest())   # one character more, totally different

def hash_password(password: str, salt: bytes = None):
    salt = salt or os.urandom(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 200_000)
    return salt, digest

def check_password(password: str, salt: bytes, digest: bytes) -> bool:
    return hmac.compare_digest(hash_password(password, salt)[1], digest)

salt, stored = hash_password("Chai@2026")
print("right password:", check_password("Chai@2026", salt, stored))
print("wrong password:", check_password("chai@2026", salt, stored))` },
          { tip: { en: 'This is the first step of the Cybersecurity track: never store or send passwords as plain text.', hi: 'Cybersecurity track ka pehla kadam: passwords kabhi plain text mein save ya send mat karo.' } },
          {
            exercise: {
              task: { en: 'Print the **first 10 characters** of the SHA-256 hex digest of the text `CodeSeekho`.', hi: 'Text `CodeSeekho` ke SHA-256 hex digest ke **pehle 10 characters** print karo.' },
              starter: 'import hashlib\n',
              expect: 'ab73afdc8c',
              solution: 'import hashlib\nprint(hashlib.sha256("CodeSeekho".encode()).hexdigest()[:10])',
            },
          },
        ],
      },
    ],
  },
  {
    title: { en: 'Data with Python', hi: 'Python se data' },
    lessons: [
      {
        id: 'matplotlib',
        title: { en: 'Charts with Matplotlib', hi: 'Matplotlib se charts' },
        blocks: [
          { en: `**Matplotlib** draws charts. Import \`matplotlib.pyplot as plt\`, add data with \`plot\` (lines), \`bar\`, \`scatter\`, \`hist\` or \`pie\`, label everything, then call \`plt.show()\`. On CodeSeekho the chart appears under your code. The first run downloads Matplotlib, so it takes a few seconds.`,
            hi: `**Matplotlib** charts banata hai. \`matplotlib.pyplot as plt\` import karo, \`plot\` (lines), \`bar\`, \`scatter\`, \`hist\` ya \`pie\` se data daalo, sab par label lagao, phir \`plt.show()\` chalao. CodeSeekho par chart code ke neeche dikhta hai. Pehli baar Matplotlib download hota hai, to kuch second lagte hain.` },
          { code: c`import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
sales = [120, 135, 160, 150, 190, 230]
target = [130] * 6

plt.figure(figsize=(6, 3.5))
plt.plot(months, sales, marker="o", label="Sales")
plt.plot(months, target, linestyle="--", label="Target")
plt.title("Chai stall sales (cups per day)")
plt.ylabel("Cups")
plt.legend()
plt.grid(alpha=0.3)
plt.show()` },
          { code: c`import matplotlib.pyplot as plt

subjects = ["Maths", "Science", "English", "Hindi"]
marks = [88, 72, 95, 81]
plt.figure(figsize=(5, 3))
bars = plt.bar(subjects, marks, color=["#3B6FB6", "#138A72", "#E4572E", "#7B4FE0"])
plt.bar_label(bars)
plt.ylim(0, 100)
plt.title("Term 1 marks")
plt.show()` },
          {
            exercise: {
              task: { en: 'Draw a **bar chart** of `languages` and `users`, give it any title, and show it. (The check looks for one chart with 4 bars.)', hi: '`languages` aur `users` ka **bar chart** banao, koi bhi title do, aur show karo. (Check 4 bars wala ek chart dhoondhega.)' },
              starter: 'import matplotlib.pyplot as plt\nlanguages = ["Python", "JavaScript", "SQL", "Java"]\nusers = [51, 62, 48, 30]\n',
              test: 'import matplotlib.pyplot as plt\nax = plt.gcf().axes[0]\nassert len(ax.patches) == 4, "Use plt.bar with the four languages"\nassert ax.get_title(), "Give the chart a title"',
              solution: 'import matplotlib.pyplot as plt\nlanguages = ["Python", "JavaScript", "SQL", "Java"]\nusers = [51, 62, 48, 30]\nplt.bar(languages, users)\nplt.title("Developers using each language (%)")\nplt.show()',
            },
          },
        ],
      },
      {
        id: 'pandas',
        title: { en: 'Pandas basics', hi: 'Pandas ki basics' },
        blocks: [
          { en: `**Pandas** is the most-used tool for working with tables of data in Python. A **DataFrame** is a table: rows, named columns, and fast operations on whole columns at once. It’s the starting point of the Data Analytics and Machine Learning tracks.

The first run downloads Pandas, so it takes a few seconds.`,
            hi: `**Pandas** Python mein data ki tables ke saath kaam karne ka sabse zyada use hone wala tool hai. **DataFrame** ek table hai: rows, naam wale columns, aur poore column par ek saath tez operations. Data Analytics aur Machine Learning tracks yahin se shuru hote hain.

Pehli baar Pandas download hota hai, to kuch second lagte hain.` },
          { code: c`import pandas as pd

df = pd.DataFrame({
    "name": ["Asha", "Ravi", "Meena", "Kiran", "Arjun"],
    "city": ["Pune", "Delhi", "Pune", "Patna", "Delhi"],
    "marks": [91, 58, 76, 39, 84],
})
print(df)
print()
print(df.describe().loc[["mean", "max"]])
print()
print(df[df["marks"] >= 60][["name", "marks"]])          # filter rows
print()
df["result"] = df["marks"].apply(lambda m: "Pass" if m >= 40 else "Fail")
print(df.sort_values("marks", ascending=False).head(3))
print()
print(df.groupby("city")["marks"].mean().round(1))` },
          {
            exercise: {
              task: { en: 'Using pandas, print the **average marks** in the `df` table, rounded to 1 decimal.', hi: 'Pandas se `df` table ke **average marks**, 1 decimal tak round karke print karo.' },
              starter: 'import pandas as pd\ndf = pd.DataFrame({"name": ["A", "B", "C", "D"], "marks": [70, 85, 64, 92]})\n',
              expect: '77.8',
              solution: 'import pandas as pd\ndf = pd.DataFrame({"name": ["A", "B", "C", "D"], "marks": [70, 85, 64, 92]})\nprint(round(df["marks"].mean(), 1))',
            },
          },
        ],
      },
      {
        id: 'cheat-sheet',
        title: { en: 'Python cheat sheet (runnable)', hi: 'Python cheat sheet (chalane layak)' },
        blocks: [
          { en: `A one-page revision of the whole course. Every box runs, so change things and see what happens. Bookmark this page before exams and interviews.`, hi: `Poore course ka ek page mein revision. Har box chalta hai, to badal ke dekho kya hota hai. Exams aur interviews se pehle ye page bookmark kar lo.` },
          { en: '### Values, types and conversion', hi: '### Values, types aur conversion' },
          { code: c`x, pi, name, ok, nothing = 42, 3.14, "Riya", True, None
print(type(x), type(pi), type(name), type(ok), type(nothing))
print(int("7") + 1, float("2.5"), str(10) + "!", bool(""), bool("a"), list("abc"))
print(isinstance(pi, float), 7 // 2, 7 % 2, 2 ** 5, abs(-3), round(2.675, 2))` },
          { en: '### Strings', hi: '### Strings' },
          { code: c`s = "  Learn Python  "
name, x, pi = "Riya", 42, 3.14
t = s.strip()
print(t.lower(), t.upper(), t.title(), t.replace("Python", "SQL"))
print(t.split(), "-".join(["a", "b", "c"]), t.startswith("Le"), "Py" in t)
print(t[0], t[-1], t[0:5], t[::-1], len(t), t.find("P"), t.count("n"))
print(f"{name} has {x} points, pi ≈ {pi:.1f}, padded: {x:05d}")` },
          { en: '### Collections', hi: '### Collections' },
          { code: c`nums = [3, 1, 4, 1, 5]
nums.append(9); nums.insert(0, 2); nums.remove(1)
print(nums, sorted(nums), nums.index(4), nums.count(1), sum(nums), min(nums), max(nums))
point = (3, 4)
uniq = {1, 2, 2, 3}
info = {"name": "Riya", "age": 20}
info["city"] = "Pune"
print(point[0], uniq, info.get("age"), list(info.keys()), list(info.items())[0])
print([n * 2 for n in nums if n > 2], {k: len(k) for k in info}, {n % 3 for n in nums})` },
          { en: '### Control flow and functions', hi: '### Control flow aur functions' },
          { code: c`for i, ch in enumerate("abc"):
    print(i, ch, end=" | ")
print()
for a, b in zip([1, 2, 3], ["x", "y", "z"]):
    print(a, b, end="  ")
print()
n = 0
while n < 3:
    n += 1
grade = "pass" if n >= 3 else "fail"

def greet(name, greeting="Hello", *args, **kwargs):
    return f"{greeting}, {name}!"
print(grade, greet("Asha"), greet("Ravi", greeting="Namaste"))
square = lambda v: v * v
print(list(map(square, range(4))), list(filter(lambda v: v % 2, range(6))))` },
          { en: '### Errors, classes and modules', hi: '### Errors, classes aur modules' },
          { code: c`try:
    int("abc")
except ValueError as e:
    print("ValueError:", e)
finally:
    print("always runs")

class Dog:
    species = "dog"                    # class attribute
    def __init__(self, name):
        self.name = name               # instance attribute
    def speak(self):
        return f"{self.name} says woof"

class Puppy(Dog):
    def speak(self):
        return super().speak() + " (squeaky)"

print(Puppy("Moti").speak(), Dog.species)

import math, random
from collections import Counter
print(math.sqrt(81), Counter("banana").most_common(1))` },
          {
            exercise: {
              task: { en: 'Revision challenge: from `words`, print a dictionary of each word that appears **more than once** and how many times it appears.', hi: 'Revision challenge: `words` mein jo word **ek se zyada baar** aaye, unka dictionary print karo, saath mein kitni baar aaye.' },
              starter: 'words = "to be or not to be that is the question to ask".split()\n',
              expect: "{'to': 3, 'be': 2}",
              hint: { en: '`Counter(words)`, then a dict comprehension that keeps counts above 1.', hi: 'Pehle `Counter(words)`, phir dict comprehension jo 1 se zyada wale counts rakhe.' },
              solution: 'from collections import Counter\nwords = "to be or not to be that is the question to ask".split()\nprint({w: n for w, n in Counter(words).items() if n > 1})',
            },
          },
        ],
      },
    ],
  },
];
