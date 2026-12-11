// Python › Advanced Python › 1. Iterators and generators. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'iterators-generators',
  title: { en: 'Iterators and generators: producing values one at a time', hi: 'Iterators aur generators: ek-ek karke values banana' },
  blocks: [
    { en: `A \`for\` loop works on lists, strings, dicts, files, \`range\`, \`zip\`… How does one loop handle all of them? Through two simple ideas:

- An **iterable** is anything you can loop over. It has \`__iter__\`, so \`iter(x)\` gives an iterator.
- An **iterator** hands out values **one at a time** with \`next()\`, and raises \`StopIteration\` when it runs out. It remembers where it is.

A **generator** is the easy way to make your own iterator: write a normal function but use \`yield\` instead of \`return\`. Each \`yield\` hands out one value and **pauses** the function until the next value is asked for.

Why it matters: generators are **lazy**. They produce values only when needed, so they use almost no memory, can describe endless sequences, and let you start processing before all the data exists.

| Where | What's happening |
|---|---|
| \`for line in open("huge.log")\` | the file hands out one line at a time; a 10 GB file works fine |
| ML data loaders | training code loops over batches produced on the fly |
| \`for chunk in response\` when streaming an AI model's reply | words arrive one piece at a time |
| \`range\`, \`zip\`, \`map\`, \`enumerate\`, \`itertools\` | all lazy iterators |`,
      hi: `\`for\` loop lists, strings, dicts, files, \`range\`, \`zip\`… sab par chalta hai. Ek hi loop sabko kaise sambhalta hai? Do saral vichaaron se:

- **Iterable** wo hai jis par loop chal sake. Uske paas \`__iter__\` hota hai, isliye \`iter(x)\` iterator deta hai.
- **Iterator** \`next()\` se values **ek-ek karke** deta hai, aur khatam hone par \`StopIteration\` raise karta hai. Use yaad rehta hai wo kahan hai.

**Generator** apna iterator banane ka aasaan tareeka hai: normal function likho par \`return\` ki jagah \`yield\` use karo. Har \`yield\` ek value deta hai aur agli value maangne tak function ko **rok** (pause) deta hai.

Kyun zaroori: generators **lazy** hote hain. Values tabhi banti hain jab chahiye, isliye lagbhag memory nahi lagti, ant-heen sequences ban sakti hain, aur poora data aane se pehle processing shuru ho sakti hai.

| Kahan | Kya ho raha hai |
|---|---|
| \`for line in open("huge.log")\` | file ek baar mein ek line deti hai; 10 GB ki file bhi chal jaati hai |
| ML data loaders | training code chalte-chalte bane batches par loop karta hai |
| AI model ka jawab stream karte waqt \`for chunk in response\` | shabd tukdon mein aate hain |
| \`range\`, \`zip\`, \`map\`, \`enumerate\`, \`itertools\` | sab lazy iterators hain |` },

    { h: { en: 'What a for loop really does', hi: 'for loop asal mein kya karta hai' } },
    { title: { en: 'iter(), next() and StopIteration', hi: 'iter(), next() aur StopIteration' },
      code: c`nums = [10, 20, 30]
it = iter(nums)
print(next(it), next(it), next(it))
try:
    next(it)
except StopIteration:
    print("no more items")
print(next(it, "default"))

it = iter("hi")
while True:
    try:
        ch = next(it)
    except StopIteration:
        break
    print("got", ch)` },
    { how: { en: `- **Line 2** \`iter(nums)\` asks the list for an iterator: an object that remembers a position.
- **Line 3** each \`next()\` hands out the next value → 10 20 30.
- **Lines 4–7** when nothing is left, \`next\` raises \`StopIteration\` → no more items.
- **Line 8** \`next(it, default)\` returns the default instead of raising → default.
- **Lines 10–16** this \`while\` loop is exactly what \`for ch in "hi":\` does behind the scenes → got h / got i.`,
      hi: `- **Line 2** \`iter(nums)\` list se iterator maangta hai: ek object jo position yaad rakhta hai.
- **Line 3** har \`next()\` agli value deta hai → 10 20 30.
- **Line 4–7** kuch na bache to \`next\` \`StopIteration\` raise karta hai → no more items.
- **Line 8** \`next(it, default)\` raise karne ki jagah default lautata hai → default.
- **Line 10–16** ye \`while\` loop bilkul wahi hai jo \`for ch in "hi":\` parde ke peeche karta hai → got h / got i.` } },
    { title: { en: 'Iterators get used up', hi: 'Iterators khatam ho jaate hain' },
      code: c`squares = map(lambda x: x * x, [1, 2, 3])
print(list(squares))
print(list(squares))

pairs = zip("ab", [1, 2])
print(dict(pairs), dict(pairs))

nums = [1, 2, 3]
print(iter(nums) is iter(nums))
it = iter(nums)
print(iter(it) is it)
print(list(nums), list(nums))` },
    { how: { en: `- **Lines 1–3** \`map\` returns an iterator. The first \`list()\` uses it up; the second finds nothing → [1, 4, 9] then [].
- **Lines 5–6** same with \`zip\` → {'a': 1, 'b': 2} {}.
- **Line 9** a **list** is an iterable, not an iterator: each \`iter()\` call gives a **fresh** iterator → False.
- **Line 11** an iterator's \`iter()\` returns **itself** → True.
- **Line 12** that's why you can loop over a list many times → [1, 2, 3] [1, 2, 3].

If you need the values twice, store them: \`values = list(iterator)\`.`,
      hi: `- **Line 1–3** \`map\` iterator lautata hai. Pehla \`list()\` use khatam kar deta hai; doosre ko kuch nahi milta → [1, 4, 9] phir [].
- **Line 5–6** \`zip\` ke saath bhi wahi → {'a': 1, 'b': 2} {}.
- **Line 9** **list** iterable hai, iterator nahi: har \`iter()\` call **naya** iterator deti hai → False.
- **Line 11** iterator ka \`iter()\` **khud ko** lautata hai → True.
- **Line 12** isiliye list par kai baar loop chal sakta hai → [1, 2, 3] [1, 2, 3].

Values do baar chahiye to rakh lo: \`values = list(iterator)\`.` } },

    { h: { en: 'Writing an iterator class', hi: 'Iterator class likhna' } },
    { title: { en: 'Countdown with __iter__ and __next__', hi: '__iter__ aur __next__ ke saath Countdown' },
      code: c`class Countdown:
    def __init__(self, start):
        self.current = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        value = self.current
        self.current -= 1
        return value


print(list(Countdown(5)))
c = Countdown(3)
print(next(c), list(c), list(c))
for n in Countdown(2):
    print("T minus", n)` },
    { how: { en: `- **Lines 5–6** an iterator returns itself from \`__iter__\`.
- **Lines 8–13** \`__next__\` returns the next value, or raises \`StopIteration\` when finished.
- **Line 16** → [5, 4, 3, 2, 1].
- **Line 18** the first \`next\` takes 3, \`list\` takes the rest, and then it's empty → 3 [2, 1] [].
- **Lines 19–20** → T minus 2 / T minus 1.

That's a lot of code for a simple idea. Generators do the same in a few lines.`,
      hi: `- **Line 5–6** iterator \`__iter__\` se khud ko lautata hai.
- **Line 8–13** \`__next__\` agli value lautata hai, ya khatam hone par \`StopIteration\` raise karta hai.
- **Line 16** → [5, 4, 3, 2, 1].
- **Line 18** pehla \`next\` 3 leta hai, \`list\` baaki le leta hai, phir khaali → 3 [2, 1] [].
- **Line 19–20** → T minus 2 / T minus 1.

Saral vichaar ke liye bahut code hai. Generators yahi kuch lines mein karte hain.` } },

    { h: { en: 'Generators: functions that yield', hi: 'Generators: yield karne wale functions' } },
    { title: { en: 'yield pauses the function', hi: 'yield function ko rok deta hai' },
      code: c`def countdown(start):
    print("starting")
    while start > 0:
        yield start
        start -= 1
    print("finished")


gen = countdown(3)
print(type(gen).__name__)
print(next(gen))
print(next(gen))
print(list(gen))
print(list(countdown(2)))` },
    { how: { en: `- **Line 4** any function containing \`yield\` is a **generator function**. Calling it doesn't run the body; it returns a **generator** object (an iterator).
- **Line 10** → generator. Notice "starting" hasn't printed yet!
- **Line 11** the first \`next\` runs the body until the first \`yield\`: prints starting, then hands out 3 and **pauses** right there.
- **Line 12** resumes after the yield (start becomes 2), loops, yields 2 → 2.
- **Line 13** \`list\` asks for the rest: yields 1, then the loop ends, "finished" prints, and the function's end means \`StopIteration\` → finished, then [1].
- **Line 14** a new generator starts fresh → starting / finished / [2, 1].

Local variables (\`start\`) survive between yields: the generator keeps its whole state while paused.`,
      hi: `- **Line 4** jis function mein \`yield\` ho wo **generator function** hai. Use bulane se body nahi chalti; ek **generator** object (iterator) milta hai.
- **Line 10** → generator. Dekho, "starting" abhi print nahi hua!
- **Line 11** pehla \`next\` body ko pehle \`yield\` tak chalata hai: starting print karta hai, phir 3 deta hai aur wahin **ruk** jaata hai.
- **Line 12** yield ke baad se phir chalta hai (start 2 ho jaata hai), loop karta hai, 2 yield karta hai → 2.
- **Line 13** \`list\` baaki maangta hai: 1 yield hota hai, phir loop khatam, "finished" print, aur function ka ant matlab \`StopIteration\` → finished, phir [1].
- **Line 14** naya generator shuru se → starting / finished / [2, 1].

Local variables (\`start\`) yields ke beech bache rehte hain: ruka hua generator apni poori state rakhta hai.` } },

    { title: { en: 'Generator expressions save memory', hi: 'Generator expressions memory bachate hain' },
      code: c`import sys

squares_list = [n * n for n in range(1_000_000)]
squares_gen = (n * n for n in range(1_000_000))
print(sys.getsizeof(squares_list) > 1_000_000, sys.getsizeof(squares_gen) < 500)

print(sum(n * n for n in range(1_000_000)))
print(max(len(w) for w in "the quick brown fox".split()))
print(any(n % 7 == 0 for n in [3, 5, 14, 9]))
print(", ".join(str(n) for n in range(5)))` },
    { how: { en: `- **Line 3** a list comprehension builds all million numbers at once (several megabytes).
- **Line 4** the same thing in **round brackets** is a **generator expression**: nothing is computed yet; it's a tiny object.
- **Line 5** → True True.
- **Line 7** when a generator expression is the only argument, you can drop the extra brackets: \`sum(n * n for ...)\` → 333332833333500000, without ever storing the million squares.
- **Lines 8–10** the same pattern with \`max\`, \`any\` and \`join\` → 5 / True / 0, 1, 2, 3, 4. \`any\` even stops early at 14.

Rule of thumb: if you only loop over the result once (sum, max, any, join, a for loop), use a generator expression. If you need indexing, \`len\` or several passes, use a list.`,
      hi: `- **Line 3** list comprehension saare das laakh numbers ek saath banata hai (kai megabytes).
- **Line 4** wahi **gol brackets** mein **generator expression** hai: abhi kuch calculate nahi hua; chhota sa object hai.
- **Line 5** → True True.
- **Line 7** jab generator expression akela argument ho to extra brackets hata sakte ho: \`sum(n * n for ...)\` → 333332833333500000, das laakh squares kabhi rakhe bina.
- **Line 8–10** \`max\`, \`any\` aur \`join\` ke saath wahi pattern → 5 / True / 0, 1, 2, 3, 4. \`any\` to 14 par hi ruk jaata hai.

Seedha niyam: agar result par sirf ek baar loop karna hai (sum, max, any, join, for loop), generator expression use karo. Indexing, \`len\` ya kai baar chalana ho to list.` } },

    { h: { en: 'Endless sequences and pipelines', hi: 'Ant-heen sequences aur pipelines' } },
    { title: { en: 'Infinite generators with islice', hi: 'islice ke saath ant-heen generators' },
      code: c`from itertools import islice


def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b


def order_ids(prefix):
    n = 1
    while True:
        yield f"{prefix}{n:03d}"
        n += 1


print(list(islice(fibonacci(), 10)))
ids = order_ids("ORD")
print(next(ids), next(ids), next(ids))
for f in fibonacci():
    if f > 100:
        print("first Fibonacci number above 100:", f)
        break` },
    { how: { en: `- **Lines 6–8** \`while True\` is fine in a generator: it only runs as far as someone asks.
- **Line 18** \`islice(gen, 10)\` takes the first 10 values (you can't slice a generator with \`[:10]\`) → [0, 1, 1, 2, 3, 5, 8, 13, 21, 34].
- **Lines 19–20** an ID maker that never runs out → ORD001 ORD002 ORD003.
- **Lines 21–24** loop over an endless generator and \`break\` when you have what you need → first Fibonacci number above 100: 144.`,
      hi: `- **Line 6–8** generator mein \`while True\` theek hai: ye utna hi chalta hai jitna koi maange.
- **Line 18** \`islice(gen, 10)\` pehli 10 values leta hai (generator ko \`[:10]\` se slice nahi kar sakte) → [0, 1, 1, 2, 3, 5, 8, 13, 21, 34].
- **Line 19–20** kabhi khatam na hone wala ID banane wala → ORD001 ORD002 ORD003.
- **Line 21–24** ant-heen generator par loop karo aur jo chahiye mil jaaye to \`break\` → first Fibonacci number above 100: 144.` } },
    { title: { en: 'A lazy log-processing pipeline', hi: 'Lazy log-processing pipeline' },
      code: c`log = """INFO start
ERROR disk full
INFO user login
ERROR timeout on api
WARN slow query"""


def read_lines(text):
    for line in text.splitlines():
        yield line


def only(level, lines):
    for line in lines:
        if line.startswith(level):
            yield line


def messages(lines):
    for line in lines:
        yield line.split(" ", 1)[1]


pipeline = messages(only("ERROR", read_lines(log)))
print(list(pipeline))
print(sum(1 for _ in only("INFO", read_lines(log))))` },
    { how: { en: `- Each stage is a small generator that takes an iterator and yields transformed items. Chained together they form a **pipeline**.
- **Line 24** nothing runs yet. When \`list()\` asks for an item, \`messages\` asks \`only\`, which asks \`read_lines\` for lines until one matches. **Only one line is in flight at a time**, so with a real file (\`open("app.log")\` instead of \`read_lines(log)\`) this works on gigabytes.
- **Line 25** → ['disk full', 'timeout on api'].
- **Line 26** counting with a generator expression → 2.`,
      hi: `- Har stage ek chhota generator hai jo iterator leta hai aur badle hue items yield karta hai. Jodne par ye **pipeline** banate hain.
- **Line 24** abhi kuch nahi chala. Jab \`list()\` item maangta hai, \`messages\` \`only\` se maangta hai, jo match milne tak \`read_lines\` se lines maangta hai. **Ek waqt par ek hi line chalti hai**, isliye asli file ke saath (\`read_lines(log)\` ki jagah \`open("app.log")\`) ye gigabytes par bhi chalta hai.
- **Line 25** → ['disk full', 'timeout on api'].
- **Line 26** generator expression se ginti → 2.` } },
    { title: { en: 'Batches and yield from', hi: 'Batches aur yield from' },
      code: c`def batches(items, size):
    for i in range(0, len(items), size):
        yield items[i:i + size]


def flatten(nested):
    for item in nested:
        if isinstance(item, list):
            yield from flatten(item)
        else:
            yield item


for batch in batches(list(range(10)), 4):
    print("training on", batch)
print(list(flatten([1, [2, [3, 4]], 5, [[6]]])))` },
    { how: { en: `- **Lines 1–3** splitting data into fixed-size batches is exactly what ML training loops do (models learn from, say, 32 examples at a time).
- **Lines 14–15** → training on [0, 1, 2, 3] / training on [4, 5, 6, 7] / training on [8, 9].
- **Line 9** \`yield from other\` yields every value of another iterator, here a recursive call. It's short for \`for x in flatten(item): yield x\`.
- **Line 16** → [1, 2, 3, 4, 5, 6].`,
      hi: `- **Line 1–3** data ko tay size ke batches mein todna bilkul wahi hai jo ML training loops karte hain (models ek baar mein, jaise, 32 examples se seekhte hain).
- **Line 14–15** → training on [0, 1, 2, 3] / training on [4, 5, 6, 7] / training on [8, 9].
- **Line 9** \`yield from other\` doosre iterator ki har value yield karta hai, yahan recursive call. Ye \`for x in flatten(item): yield x\` ka chhota roop hai.
- **Line 16** → [1, 2, 3, 4, 5, 6].` } },
    { tip: { en: `Generators can also **receive** values with \`gen.send(value)\` (the value becomes the result of the \`yield\` expression) and be stopped early with \`gen.close()\`. This is the idea that \`async\`/\`await\` grew from. You rarely need \`send\` in everyday code; \`yield\` and \`yield from\` cover almost everything.`,
      hi: `Generators \`gen.send(value)\` se values **le** bhi sakte hain (value \`yield\` expression ka result ban jaati hai) aur \`gen.close()\` se jaldi roke ja sakte hain. \`async\`/\`await\` isi vichaar se bana. Roz ke code mein \`send\` kam chahiye; \`yield\` aur \`yield from\` lagbhag sab sambhal lete hain.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'it = iter([1, 2, 3])\nnext(it)\nprint(list(it))', answer: '[2, 3]', out: true, why: { en: 'The first item was already taken.', hi: 'Pehla item pehle hi le liya gaya.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'm = map(str, [1, 2])\nprint(list(m), list(m))', answer: "['1', '2'] []", out: true, why: { en: 'map gives a one-shot iterator.', hi: 'map ek baar chalne wala iterator deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def g():\n    yield 1\n    yield 2\n\nprint(list(g()), sum(g()))', answer: '[1, 2] 3', out: true, why: { en: 'Each call makes a new generator.', hi: 'Har call naya generator banati hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def g():\n    print("A")\n    yield 1\n    print("B")\n\nx = g()\nprint("C")\nprint(next(x))', answer: 'C\nA\n1', out: true, why: { en: 'The body only starts running at the first next().', hi: 'Body pehle next() par hi chalna shuru hoti hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'gen = (x * 2 for x in range(4))\nprint(next(gen), list(gen))', answer: '0 [2, 4, 6]', out: true, why: { en: 'A generator expression is an iterator too.', hi: 'Generator expression bhi iterator hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def g():\n    yield from [1, 2]\n    yield from "ab"\n\nprint(list(g()))', answer: "[1, 2, 'a', 'b']", out: true, why: { en: 'yield from passes on every value.', hi: 'yield from har value aage deta hai.' } },
      { q: { en: 'Which is the best choice for adding up a billion numbers that are calculated one by one?', hi: 'Ek-ek karke calculate hone wale ek arab numbers jodne ke liye sabse achha kya hai?' }, options: [{ en: 'sum([f(n) for n in range(10**9)])', hi: 'sum([f(n) for n in range(10**9)])' }, { en: 'sum(f(n) for n in range(10**9))', hi: 'sum(f(n) for n in range(10**9))' }, { en: 'Both use the same memory', hi: 'Dono barabar memory lete hain' }], answer: 1, why: { en: 'The generator never stores all the values.', hi: 'Generator saari values kabhi nahi rakhta.' } },
      { q: { en: 'What does `next(iter([]), "empty")` return?', hi: '`next(iter([]), "empty")` kya lautata hai?' }, options: ['None', '"empty"', 'StopIteration'], answer: 1, why: { en: 'The default is returned instead of raising.', hi: 'Raise karne ki jagah default milta hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Using `iter()` and `next()` (no slicing), print the first item of `items`, then the second, then the rest as a list, each on its own line.', hi: '`iter()` aur `next()` se (bina slicing) `items` ka pehla item, phir doosra, phir baaki list ki tarah, har ek alag line mein print karo.' }, starter: 'items = ["chai", "samosa", "jalebi", "lassi"]\n',
      test: c`import linecache
assert ":" not in "".join(linecache.getlines("main.py")).split("\n", 1)[1], "Don't slice; use next()"
assert rerun() == "chai\nsamosa\n['jalebi', 'lassi']"
assert rerun(items=[1, 2]) == "1\n2\n[]"`, solution: 'items = ["chai", "samosa", "jalebi", "lassi"]\nit = iter(items)\nprint(next(it))\nprint(next(it))\nprint(list(it))' } },
    { exercise: { task: { en: 'Write an iterator class `Countdown(start)` with `__iter__` and `__next__` that gives start, start-1, …, 1.', hi: 'Iterator class `Countdown(start)` likho jisme `__iter__` aur `__next__` ho jo start, start-1, …, 1 de.' }, starter: 'class Countdown:\n    pass\n',
      test: c`assert list(Countdown(4)) == [4, 3, 2, 1] and list(Countdown(0)) == []
c = Countdown(3)
assert iter(c) is c, "__iter__ should return self"
assert next(c) == 3 and list(c) == [2, 1]
try:
    next(c)
    raise AssertionError("Should raise StopIteration when done")
except StopIteration:
    pass`, solution: 'class Countdown:\n    def __init__(self, start):\n        self.current = start\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        if self.current <= 0:\n            raise StopIteration\n        value = self.current\n        self.current -= 1\n        return value' } },
    { exercise: { task: { en: 'Write a reusable iterable `Span(start, stop, step=1)`: its `__iter__` is a generator (uses `yield`), so every loop starts fresh. Don\'t use `range`.', hi: 'Baar-baar chalne wala iterable `Span(start, stop, step=1)` likho: iska `__iter__` generator hai (`yield` use karta hai), isliye har loop naye sire se shuru ho. `range` mat use karo.' }, starter: 'class Span:\n    pass\n',
      test: c`import linecache
assert "range(" not in "".join(linecache.getlines("main.py")), "Don't use range"
s = Span(2, 10, 3)
assert list(s) == [2, 5, 8] and list(s) == [2, 5, 8], "Looping twice should give the same values"
assert list(Span(0, 4)) == [0, 1, 2, 3] and list(Span(5, 5)) == []
assert sum(Span(1, 101)) == 5050`, solution: 'class Span:\n    def __init__(self, start, stop, step=1):\n        self.start = start\n        self.stop = stop\n        self.step = step\n\n    def __iter__(self):\n        n = self.start\n        while n < self.stop:\n            yield n\n            n += self.step' } },
    { exercise: { task: { en: 'Write a generator `evens(n)` that yields the even numbers from 0 up to and including `n`.', hi: 'Generator `evens(n)` likho jo 0 se `n` tak (`n` samet) even numbers yield kare.' }, starter: 'def evens(n):\n    pass\n',
      test: c`import types
assert isinstance(evens(4), types.GeneratorType), "Use yield"
assert list(evens(10)) == [0, 2, 4, 6, 8, 10] and list(evens(7)) == [0, 2, 4, 6] and list(evens(0)) == [0]`, solution: 'def evens(n):\n    for x in range(0, n + 1, 2):\n        yield x' } },
    { exercise: { task: { en: 'Write an endless generator `fibonacci()` (0, 1, 1, 2, 3, …).', hi: 'Ant-heen generator `fibonacci()` likho (0, 1, 1, 2, 3, …).' }, starter: 'def fibonacci():\n    pass\n',
      test: c`from itertools import islice
assert list(islice(fibonacci(), 12)) == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89]
g = fibonacci()
for _ in range(100):
    v = next(g)
assert v == 218922995834555169026`, solution: 'def fibonacci():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b' } },
    { exercise: { task: { en: 'Write an endless generator `primes()` that yields 2, 3, 5, 7, 11, …', hi: 'Ant-heen generator `primes()` likho jo 2, 3, 5, 7, 11, … yield kare.' }, starter: 'def primes():\n    pass\n',
      test: c`from itertools import islice
assert list(islice(primes(), 10)) == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
assert list(islice(primes(), 99, 100)) == [541], "The 100th prime is 541"`, solution: 'def primes():\n    n = 2\n    while True:\n        d = 2\n        while d * d <= n and n % d:\n            d += 1\n        if d * d > n:\n            yield n\n        n += 1' } },
    { exercise: { task: { en: 'Write a generator `chunks(items, size)` that yields lists of `size` items (the last one may be shorter). It should work for **any** iterable, even a generator, so don\'t use `len` or slicing.', hi: 'Generator `chunks(items, size)` likho jo `size` items ki lists yield kare (aakhri chhoti ho sakti hai). Ye **kisi bhi** iterable par chale, generator par bhi, isliye `len` ya slicing mat use karo.' }, starter: 'def chunks(items, size):\n    pass\n',
      test: c`assert list(chunks([1, 2, 3, 4, 5], 2)) == [[1, 2], [3, 4], [5]]
assert list(chunks("abcdef", 3)) == [["a", "b", "c"], ["d", "e", "f"]]
assert list(chunks((n for n in range(5)), 4)) == [[0, 1, 2, 3], [4]], "Must work on a generator"
assert list(chunks([], 3)) == []`, solution: 'def chunks(items, size):\n    batch = []\n    for item in items:\n        batch.append(item)\n        if len(batch) == size:\n            yield batch\n            batch = []\n    if batch:\n        yield batch' } },
    { exercise: { task: { en: 'Write a generator `flatten(nested)` that yields every non-list item from lists nested to any depth, using `yield from`.', hi: 'Generator `flatten(nested)` likho jo kisi bhi gehraai tak nested lists se har non-list item yield kare, `yield from` use karke.' }, starter: 'def flatten(nested):\n    pass\n',
      test: c`assert list(flatten([1, [2, [3, [4]]], 5])) == [1, 2, 3, 4, 5]
assert list(flatten([[], ["a", ["b"]], []])) == ["a", "b"]
import linecache
assert "yield from" in "".join(linecache.getlines("main.py")), "Use yield from"`, solution: 'def flatten(nested):\n    for item in nested:\n        if isinstance(item, list):\n            yield from flatten(item)\n        else:\n            yield item' } },
    { exercise: { task: { en: 'Write a generator `read_numbers(lines)` that yields an int for each line that holds a whole number (after stripping), skipping blank lines, lines starting with `#`, and anything else. Then print the sum for `data`.', hi: 'Generator `read_numbers(lines)` likho jo har us line ke liye int yield kare jisme (strip ke baad) poora number ho, khaali lines, `#` se shuru lines aur baaki sab chhod kar. Phir `data` ka jod print karo.' }, starter: 'def read_numbers(lines):\n    pass\n\ndata = ["10", "  25 ", "", "# comment", "abc", "-5", "7"]\n',
      test: c`assert list(read_numbers(["1", "x", " 2 ", "#3"])) == [1, 2]
assert rerun() == "37"
assert rerun(data=["# none"]) == "0"`, solution: 'def read_numbers(lines):\n    for line in lines:\n        text = line.strip()\n        if not text or text.startswith("#"):\n            continue\n        try:\n            yield int(text)\n        except ValueError:\n            pass\n\ndata = ["10", "  25 ", "", "# comment", "abc", "-5", "7"]\nprint(sum(read_numbers(data)))' } },
    { exercise: { task: { en: 'Write a generator `running_total(nums)` that yields the running sum (10, 10+20, …) **without** `itertools.accumulate`.', hi: '`itertools.accumulate` **ke bina** generator `running_total(nums)` likho jo chalta jod (10, 10+20, …) yield kare.' }, starter: 'def running_total(nums):\n    pass\n',
      test: c`import linecache
assert "accumulate" not in "".join(linecache.getlines("main.py"))
assert list(running_total([10, 20, 5, -3])) == [10, 30, 35, 32] and list(running_total([])) == []
assert list(running_total(n for n in range(4))) == [0, 1, 3, 6]`, solution: 'def running_total(nums):\n    total = 0\n    for n in nums:\n        total += n\n        yield total' } },
    { exercise: { task: { en: 'Write a generator `differences(nums)` that yields the difference between each number and the one before it (`[3, 7, 4]` → 4, -3). It must work on any iterable, including generators.', hi: 'Generator `differences(nums)` likho jo har number aur usse pehle wale ka antar yield kare (`[3, 7, 4]` → 4, -3). Ye kisi bhi iterable par chale, generators samet.' }, starter: 'def differences(nums):\n    pass\n',
      test: c`assert list(differences([3, 7, 4, 4, 10])) == [4, -3, 0, 6]
assert list(differences([5])) == [] and list(differences([])) == []
assert list(differences(n * n for n in range(5))) == [1, 3, 5, 7], "Must work on a generator"`, solution: 'def differences(nums):\n    it = iter(nums)\n    prev = next(it, None)\n    for n in it:\n        yield n - prev\n        prev = n' } },
    { exercise: { task: { en: 'Write a generator `unique(items)` that yields each item the first time it appears. Because it\'s lazy, it must also work on an endless generator.', hi: 'Generator `unique(items)` likho jo har item pehli baar dikhne par yield kare. Lazy hone ki wajah se ye ant-heen generator par bhi chale.' }, starter: 'def unique(items):\n    pass\n',
      test: c`from itertools import islice, cycle
assert list(unique([3, 1, 3, 2, 1, 4])) == [3, 1, 2, 4] and list(unique("banana")) == ["b", "a", "n"]
def endless():
    n = 0
    while True:
        yield n % 5
        yield n
        n += 1
assert list(islice(unique(endless()), 8)) == [0, 1, 2, 3, 4, 5, 6, 7]`, solution: 'def unique(items):\n    seen = set()\n    for item in items:\n        if item not in seen:\n            seen.add(item)\n            yield item' } },
    { exercise: { task: { en: 'Print the sum of the squares of the **odd** numbers in `nums` using a **generator expression** inside `sum(...)` (no square brackets on that line).', hi: '`nums` ke **odd** numbers ke squares ka jod `sum(...)` ke andar **generator expression** se print karo (us line par square brackets nahi).' }, starter: 'nums = [1, 2, 3, 4, 5, 6, 7]\n',
      test: c`import linecache
lines = [l for l in linecache.getlines("main.py") if "sum(" in l]
assert lines and "[" not in lines[0], "Use a generator expression, not a list"
assert rerun() == "84"
assert rerun(nums=[2, 4]) == "0"`, solution: 'nums = [1, 2, 3, 4, 5, 6, 7]\nprint(sum(n * n for n in nums if n % 2 == 1))' } },
    { exercise: { task: { en: 'Write a generator `windows(items, k)` that yields tuples of `k` consecutive items (`[1, 2, 3, 4]`, 2 → (1, 2), (2, 3), (3, 4)). Then print the 3-day moving averages of `prices`, rounded to 1 decimal, as a list.', hi: 'Generator `windows(items, k)` likho jo lagataar `k` items ke tuples yield kare (`[1, 2, 3, 4]`, 2 → (1, 2), (2, 3), (3, 4)). Phir `prices` ke 3-din ke moving averages 1 decimal round karke list ki tarah print karo.' }, starter: 'def windows(items, k):\n    pass\n\nprices = [100, 102, 101, 105, 110, 108]\n',
      test: c`assert list(windows([1, 2, 3, 4], 2)) == [(1, 2), (2, 3), (3, 4)] and list(windows([1, 2], 3)) == []
assert rerun() == "[101.0, 102.7, 105.3, 107.7]"`, solution: 'def windows(items, k):\n    for i in range(len(items) - k + 1):\n        yield tuple(items[i:i + k])\n\nprices = [100, 102, 101, 105, 110, 108]\nprint([round(sum(w) / 3, 1) for w in windows(prices, 3)])' } },
    { exercise: { task: { en: 'Write a generator `collatz(n)` for the Collatz sequence: yield n; if n is even the next is n // 2, otherwise 3n + 1; stop after yielding 1. Then print how many numbers the sequence for `start` has.', hi: 'Collatz sequence ke liye generator `collatz(n)` likho: n yield karo; n even ho to agla n // 2, warna 3n + 1; 1 yield karne ke baad ruko. Phir print karo ki `start` ki sequence mein kitne numbers hain.' }, starter: 'def collatz(n):\n    pass\n\nstart = 27\n',
      test: c`assert list(collatz(6)) == [6, 3, 10, 5, 16, 8, 4, 2, 1] and list(collatz(1)) == [1]
assert rerun() == "112"
assert rerun(start=6) == "9"`, solution: 'def collatz(n):\n    while True:\n        yield n\n        if n == 1:\n            return\n        n = n // 2 if n % 2 == 0 else 3 * n + 1\n\nstart = 27\nprint(sum(1 for _ in collatz(start)))' } },
    { exercise: { task: { en: 'Write a generator `interleave(a, b)` that yields items from two iterables alternately (a, b, a, b, …); when one runs out, yield the rest of the other.', hi: 'Generator `interleave(a, b)` likho jo do iterables se baari-baari items yield kare (a, b, a, b, …); ek khatam ho to doosre ka baaki yield kare.' }, starter: 'def interleave(a, b):\n    pass\n',
      test: c`assert list(interleave([1, 2, 3], "ab")) == [1, "a", 2, "b", 3]
assert list(interleave([], [7, 8])) == [7, 8] and list(interleave("xyz", [])) == ["x", "y", "z"]
assert list(interleave(iter([1, 3]), iter([2, 4, 6, 8]))) == [1, 2, 3, 4, 6, 8]`, solution: 'def interleave(a, b):\n    ia, ib = iter(a), iter(b)\n    while True:\n        try:\n            x = next(ia)\n        except StopIteration:\n            yield from ib\n            return\n        yield x\n        try:\n            y = next(ib)\n        except StopIteration:\n            yield from ia\n            return\n        yield y' } },
    { exercise: { task: { en: 'Build a pipeline of two generators: `matching(word, lines)` yields lines containing `word` (case-insensitive), and `numbered(lines)` yields `"1: line"`, `"2: line"`, … Print the result for `log` and the word `error`, one per line.', hi: 'Do generators ki pipeline banao: `matching(word, lines)` `word` wali lines yield kare (case-insensitive), aur `numbered(lines)` `"1: line"`, `"2: line"`, … yield kare. `log` aur shabd `error` ka result har line mein ek print karo.' }, starter: 'log = ["boot ok", "Error: disk", "login", "ERROR: net", "error again"]\n',
      test: c`import types
assert isinstance(matching("x", []), types.GeneratorType) and isinstance(numbered([]), types.GeneratorType)
assert rerun() == "1: Error: disk\n2: ERROR: net\n3: error again"
assert rerun(log=["ok"]) == ""`, solution: 'def matching(word, lines):\n    for line in lines:\n        if word.lower() in line.lower():\n            yield line\n\n\ndef numbered(lines):\n    for i, line in enumerate(lines, 1):\n        yield f"{i}: {line}"\n\n\nlog = ["boot ok", "Error: disk", "login", "ERROR: net", "error again"]\nfor line in numbered(matching("error", log)):\n    print(line)' } },
  ],
};
