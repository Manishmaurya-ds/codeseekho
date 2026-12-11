// Python › Functions › 3. Scope, global/nonlocal, passing objects, closures. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'function-scope',
  title: { en: 'Scope: local, global, nonlocal, and how arguments are passed', hi: 'Scope: local, global, nonlocal, aur arguments kaise jaate hain' },
  blocks: [
    { en: `**Scope** is the region of code where a name (variable) can be seen.

- A variable created **inside** a function is **local**: it exists only while the function runs and can't be seen outside.
- A variable created at the top level of the file is **global**: functions can **read** it.
- To **assign** to a global name inside a function you must declare \`global name\`; for a variable of an enclosing function, \`nonlocal name\`.

Python looks names up in the order **L-E-G-B**: **L**ocal → **E**nclosing function → **G**lobal → **B**uilt-in (like \`len\`, \`print\`).

Also important: Python passes **the object itself** to a function (not a copy). If the function **changes** a mutable object (appends to a list, sets a dict key), the caller sees the change. Re-assigning the parameter name inside the function does not affect the caller.`,
      hi: `**Scope** code ka wo hissa hai jahan koi naam (variable) dikhta hai.

- Function ke **andar** bana variable **local** hai: sirf function chalne tak rehta hai aur bahar nahi dikhta.
- File ke top level par bana variable **global** hai: functions use **padh** sakte hain.
- Function ke andar global naam par **assign** karne ke liye \`global name\` declare karna padta hai; bahar wale function ke variable ke liye \`nonlocal name\`.

Python naam is kram mein dhoondhta hai **L-E-G-B**: **L**ocal → **E**nclosing function → **G**lobal → **B**uilt-in (jaise \`len\`, \`print\`).

Ye bhi zaroori: Python function ko **object khud** deta hai (copy nahi). Agar function mutable object ko **badalta** hai (list mein append, dict key set), to caller ko badlaav dikhta hai. Function ke andar parameter naam par dobara assign karne se caller par asar nahi padta.` },

    { h: { en: 'Local and global', hi: 'Local aur global' } },
    { title: { en: 'Who can see what', hi: 'Kaun kya dekh sakta hai' },
      code: c`rate = 18

def tax(amount):
    result = amount * rate / 100
    return result

print(tax(1000))
print(rate)

def change_rate_wrong():
    rate = 5
    return rate

print(change_rate_wrong(), rate)

def change_rate():
    global rate
    rate = 5

change_rate()
print(rate)` },
    { how: { en: `- **Lines 3–5** \`tax\` **reads** the global \`rate\`; \`result\` is local and disappears after the call.
- **Lines 10–14** assigning \`rate = 5\` inside the function creates a **new local** \`rate\`; the global stays 18 → 5 18.
- **Lines 16–21** with \`global rate\`, the assignment changes the global → 5.`,
      hi: `- **Line 3–5** \`tax\` global \`rate\` **padhta** hai; \`result\` local hai aur call ke baad gayab.
- **Line 10–14** function ke andar \`rate = 5\` ek **naya local** \`rate\` banata hai; global 18 hi rehta hai → 5 18.
- **Line 16–21** \`global rate\` ke saath assignment global badalta hai → 5.` } },
    { warn: { en: `**UnboundLocalError:** if a function assigns to a name anywhere in its body, that name is local in the **whole** function. So \`count += 1\` on a global \`count\` fails with "local variable referenced before assignment". Fix it with \`global count\`, or better, pass the value in and return the new value.`,
      hi: `**UnboundLocalError:** agar function body mein kahin bhi kisi naam par assign hota hai, to wo naam **poore** function mein local hai. Isliye global \`count\` par \`count += 1\` "local variable referenced before assignment" ke saath fail hota hai. \`global count\` se theek karo, ya behtar, value andar bhejo aur nayi value return karo.` } },
    { run: false, title: { en: 'The error', hi: 'Error' },
      code: c`count = 0
def bump():
    count += 1      # UnboundLocalError: cannot access local variable 'count'
bump()` },
    { tip: { en: `Globals make programs hard to follow and test. Prefer **parameters in, return value out**: \`count = bump(count)\`. Use \`global\` rarely (e.g. a module-level setting).`,
      hi: `Globals programs ko samajhna aur test karna mushkil banate hain. **Parameters andar, return value bahar** behtar hai: \`count = bump(count)\`. \`global\` kam use karo (jaise module-level setting).` } },

    { h: { en: 'Passing lists and dicts', hi: 'Lists aur dicts bhejna' } },
    { title: { en: 'Changing vs replacing', hi: 'Badalna vs badal dena' },
      code: c`def add_bonus(marks):
    for i in range(len(marks)):
        marks[i] += 5

def replace(marks):
    marks = [0, 0, 0]

def with_bonus(marks):
    return [m + 5 for m in marks]

scores = [70, 80, 90]
add_bonus(scores)
print(scores)
replace(scores)
print(scores)
new = with_bonus(scores)
print(scores, new)` },
    { how: { en: `- **Lines 1–3, 12** the function receives the **same** list object and changes its items, so the caller's list changes → [75, 85, 95].
- **Lines 5–6, 14** assigning a new list to the parameter only re-points the **local** name; the caller's list is untouched → still [75, 85, 95].
- **Lines 8–9, 16** the safest style: build and **return a new list**, leaving the input alone → [75, 85, 95] [80, 90, 100].`,
      hi: `- **Line 1–3, 12** function ko **wahi** list object milta hai aur wo uske items badalta hai, isliye caller ki list badalti hai → [75, 85, 95].
- **Line 5–6, 14** parameter par nayi list assign karna sirf **local** naam ko doosri taraf karta hai; caller ki list nahi chhooti → abhi bhi [75, 85, 95].
- **Line 8–9, 16** sabse surakshit style: **nayi list bana kar return** karo, input ko na chhedo → [75, 85, 95] [80, 90, 100].` } },

    { h: { en: 'Nested functions, nonlocal and closures', hi: 'Nested functions, nonlocal aur closures' } },
    { en: `A function can be defined **inside** another function. The inner function can read the outer function's variables, even **after** the outer function has finished: this is a **closure**. Closures let you build customised functions ("function factories") and keep private state. To **change** an outer variable from the inner function, declare it \`nonlocal\`.`,
      hi: `Function doosre function ke **andar** define ho sakta hai. Andar wala function bahar wale ke variables padh sakta hai, bahar wala function khatam hone ke **baad** bhi: ise **closure** kehte hain. Closures se customised functions ("function factories") bana sakte ho aur private state rakh sakte ho. Andar se bahar ka variable **badalne** ke liye use \`nonlocal\` declare karo.` },
    { title: { en: 'Function factories and a private counter', hi: 'Function factories aur private counter' },
      code: c`def make_multiplier(n):
    def multiply(x):
        return x * n
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)
print(double(10), triple(10))

def make_counter():
    count = 0
    def step():
        nonlocal count
        count += 1
        return count
    return step

tick = make_counter()
tick()
tick()
print(tick())
other = make_counter()
print(other())` },
    { how: { en: `- **Lines 1–4** \`make_multiplier\` **returns a function** that remembers its own n.
- **Lines 6–8** two different functions from the same factory → 20 30.
- **Lines 10–16** \`count\` lives in the outer function; \`nonlocal\` lets \`step\` update it. Each counter keeps its own private count.
- **Lines 18–23** tick has been called 3 times → 3; a new counter starts again → 1.`,
      hi: `- **Line 1–4** \`make_multiplier\` ek **function return** karta hai jo apna n yaad rakhta hai.
- **Line 6–8** ek hi factory se do alag functions → 20 30.
- **Line 10–16** \`count\` bahar wale function mein rehta hai; \`nonlocal\` \`step\` ko use update karne deta hai. Har counter apni private ginti rakhta hai.
- **Line 18–23** tick 3 baar call hua → 3; naya counter phir se shuru → 1.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 10\ndef f():\n    x = 20\n    return x\nprint(f(), x)', answer: '20 10', out: true, why: { en: 'The inner x is local.', hi: 'Andar ka x local hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 10\ndef f():\n    global x\n    x = 20\nf()\nprint(x)', answer: '20', out: true, why: { en: 'global lets f change the global x.', hi: 'global f ko global x badalne deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def f(a):\n    a.append(4)\nnums = [1, 2, 3]\nf(nums)\nprint(nums)', answer: '[1, 2, 3, 4]', out: true, why: { en: 'The same list object is changed.', hi: 'Wahi list object badla.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def f(a):\n    a = [9]\nnums = [1]\nf(nums)\nprint(nums)', answer: '[1]', out: true, why: { en: 'Re-assigning the parameter does not affect the caller.', hi: 'Parameter par dobara assign caller par asar nahi karta.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def outer():\n    n = 5\n    def inner():\n        return n * 2\n    return inner\nprint(outer()())', answer: '10', out: true, why: { en: 'inner remembers n (a closure).', hi: 'inner n yaad rakhta hai (closure).' } },
      { q: { en: 'In which order does Python look up a name?', hi: 'Python naam kis kram mein dhoondhta hai?' }, options: ['Global, Local, Built-in, Enclosing', 'Local, Enclosing, Global, Built-in', 'Built-in, Global, Local, Enclosing'], answer: 1, why: { en: 'LEGB.', hi: 'LEGB.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Fix the UnboundLocalError: make `add_visit()` increase the global `visits` by 1 using `global`.', hi: 'UnboundLocalError theek karo: `global` se `add_visit()` global `visits` ko 1 badhaaye.' }, starter: 'visits = 0\n\ndef add_visit():\n    visits += 1\n\nadd_visit()\nadd_visit()\nprint(visits)\n',
      test: c`assert rerun() == "2"`, solution: 'visits = 0\n\ndef add_visit():\n    global visits\n    visits += 1\n\nadd_visit()\nadd_visit()\nprint(visits)' } },
    { exercise: { task: { en: 'Rewrite without globals: `add_visit(visits)` should **return** visits + 1, and the program should print 2.', hi: 'Globals ke bina dobara likho: `add_visit(visits)` visits + 1 **return** kare, aur program 2 print kare.' }, starter: 'visits = 0\n\ndef add_visit(visits):\n    pass\n',
      test: c`import linecache
assert "global" not in "".join(linecache.getlines("main.py")), "Don't use global"
assert add_visit(0) == 1 and add_visit(41) == 42
assert rerun() == "2"`, solution: 'visits = 0\n\ndef add_visit(visits):\n    return visits + 1\n\nvisits = add_visit(visits)\nvisits = add_visit(visits)\nprint(visits)' } },
    { exercise: { task: { en: 'Write `apply_discount(prices, pct)` that changes the list **in place** (each price reduced by pct %, rounded to 2 decimals) and returns nothing.', hi: '`apply_discount(prices, pct)` likho jo list ko **jagah par** badle (har daam pct % kam, 2 decimal round) aur kuch return na kare.' }, starter: 'def apply_discount(prices, pct):\n    pass\n',
      test: c`p = [100, 250, 80]
r = apply_discount(p, 10)
assert r is None, "Return nothing"
assert p == [90.0, 225.0, 72.0], "Change the list itself"`, solution: 'def apply_discount(prices, pct):\n    for i in range(len(prices)):\n        prices[i] = round(prices[i] * (1 - pct / 100), 2)' } },
    { exercise: { task: { en: 'Write `discounted(prices, pct)` that returns a **new** list and leaves the original unchanged.', hi: '`discounted(prices, pct)` likho jo **nayi** list return kare aur original ko na badle.' }, starter: 'def discounted(prices, pct):\n    pass\n',
      test: c`p = [100, 250, 80]
r = discounted(p, 10)
assert r == [90.0, 225.0, 72.0]
assert p == [100, 250, 80], "Don't change the original list"`, solution: 'def discounted(prices, pct):\n    return [round(x * (1 - pct / 100), 2) for x in prices]' } },
    { exercise: { task: { en: 'Write `make_multiplier(n)` that returns a function multiplying its argument by n.', hi: '`make_multiplier(n)` likho jo aisa function return kare jo apne argument ko n se guna kare.' }, starter: 'def make_multiplier(n):\n    pass\n',
      test: c`d = make_multiplier(2)
t = make_multiplier(3)
assert d(10) == 20 and t(10) == 30 and make_multiplier(0)(99) == 0`, solution: 'def make_multiplier(n):\n    def multiply(x):\n        return x * n\n    return multiply' } },
    { exercise: { task: { en: 'Write `make_counter()` that returns a function; each call of that function returns the next number 1, 2, 3, ... (use `nonlocal`). Different counters are independent.', hi: '`make_counter()` likho jo function return kare; us function ka har call agla number 1, 2, 3, ... return kare (`nonlocal` use karo). Alag counters ek doosre se azaad.' }, starter: 'def make_counter():\n    pass\n',
      test: c`a = make_counter()
b = make_counter()
assert [a(), a(), a()] == [1, 2, 3]
assert b() == 1 and a() == 4`, solution: 'def make_counter():\n    count = 0\n    def step():\n        nonlocal count\n        count += 1\n        return count\n    return step' } },
    { exercise: { task: { en: 'Write `make_greeter(greeting)` that returns a function `f(name)` returning `"GREETING, NAME!"`.', hi: '`make_greeter(greeting)` likho jo function `f(name)` return kare jo `"GREETING, NAME!"` lautaaye.' }, starter: 'def make_greeter(greeting):\n    pass\n',
      test: c`hi = make_greeter("Hi")
nm = make_greeter("Namaste")
assert hi("Asha") == "Hi, Asha!" and nm("Ravi") == "Namaste, Ravi!"`, solution: 'def make_greeter(greeting):\n    def greet(name):\n        return f"{greeting}, {name}!"\n    return greet' } },
    { exercise: { task: { en: 'Write `make_accumulator(start)` returning a function `add(x)` that adds x to a running total (starting at `start`) and returns the new total.', hi: '`make_accumulator(start)` likho jo function `add(x)` return kare jo x ko running total (`start` se shuru) mein jode aur naya total return kare.' }, starter: 'def make_accumulator(start):\n    pass\n',
      test: c`acc = make_accumulator(100)
assert acc(10) == 110 and acc(-30) == 80 and acc(0) == 80
assert make_accumulator(0)(5) == 5`, solution: 'def make_accumulator(start):\n    total = start\n    def add(x):\n        nonlocal total\n        total += x\n        return total\n    return add' } },
    { exercise: { task: { en: 'Write `make_tax_calculator(rate)` returning a function that takes an amount and returns the amount **including** tax at that rate, rounded to 2 decimals. Create `gst18` and print `gst18(1000)`.', hi: '`make_tax_calculator(rate)` likho jo function return kare jo amount lekar us rate se tax **samet** amount, 2 decimal round, lautaaye. `gst18` banao aur `gst18(1000)` print karo.' }, starter: 'def make_tax_calculator(rate):\n    pass\n',
      test: c`assert make_tax_calculator(18)(1000) == 1180.0
assert make_tax_calculator(5)(199.99) == round(199.99 * 1.05, 2)
assert rerun() == "1180.0"`, solution: 'def make_tax_calculator(rate):\n    def calc(amount):\n        return round(amount * (1 + rate / 100), 2)\n    return calc\n\ngst18 = make_tax_calculator(18)\nprint(gst18(1000))' } },
    { exercise: { task: { en: 'Write `add_item(cart, item)` that appends to the given list and returns the same list. Show that after calling it, the original `my_cart` also changed by printing it.', hi: '`add_item(cart, item)` likho jo di gayi list mein append kare aur wahi list return kare. Call ke baad original `my_cart` bhi badla, ye print karke dikhao.' }, starter: 'my_cart = ["pen"]\n',
      test: c`c0 = ["a"]
assert add_item(c0, "b") is c0 and c0 == ["a", "b"]
assert rerun() == "['pen', 'book']"`, solution: 'my_cart = ["pen"]\n\ndef add_item(cart, item):\n    cart.append(item)\n    return cart\n\nadd_item(my_cart, "book")\nprint(my_cart)' } },
    { exercise: { task: { en: 'Write `safe_append(items, x)` that returns a **new** list with x added at the end, without changing `items`.', hi: '`safe_append(items, x)` likho jo end mein x jodi **nayi** list return kare, `items` badle bina.' }, starter: 'def safe_append(items, x):\n    pass\n',
      test: c`a = [1, 2]
b = safe_append(a, 3)
assert b == [1, 2, 3] and a == [1, 2] and b is not a`, solution: 'def safe_append(items, x):\n    return items + [x]' } },
    { exercise: { task: { en: 'Write `update_stock(stock, item, change)` that updates the dict in place (missing items start at 0) and returns the new count for that item.', hi: '`update_stock(stock, item, change)` likho jo dict ko jagah par update kare (missing items 0 se) aur us item ki nayi ginti return kare.' }, starter: 'def update_stock(stock, item, change):\n    pass\n',
      test: c`s = {"pen": 10}
assert update_stock(s, "pen", -3) == 7
assert update_stock(s, "ink", 5) == 5
assert s == {"pen": 7, "ink": 5}`, solution: 'def update_stock(stock, item, change):\n    stock[item] = stock.get(item, 0) + change\n    return stock[item]' } },
    { exercise: { task: { en: 'Write `make_limited_counter(limit)` whose returned function counts 1, 2, ... but returns `"Limit reached"` once the count would go past `limit`.', hi: '`make_limited_counter(limit)` likho jiska lautaaya function 1, 2, ... gine par jab ginti `limit` se aage jaaye to `"Limit reached"` return kare.' }, starter: 'def make_limited_counter(limit):\n    pass\n',
      test: c`f = make_limited_counter(2)
assert [f(), f(), f(), f()] == [1, 2, "Limit reached", "Limit reached"]`, solution: 'def make_limited_counter(limit):\n    count = 0\n    def step():\n        nonlocal count\n        if count >= limit:\n            return "Limit reached"\n        count += 1\n        return count\n    return step' } },
    { exercise: { task: { en: 'Write `memo_square()` returning a function `sq(n)` that keeps results in a private dict (a cache). `sq(n)` returns a tuple `(n², from_cache)`: `from_cache` is `False` the first time n is seen and `True` for repeats.', hi: '`memo_square()` likho jo function `sq(n)` return kare jo results private dict mein yaad rakhe: `(value, from_cache)` return kare, jahan value n² hai aur dobara aaye n ke liye `from_cache` True.' }, starter: 'def memo_square():\n    pass\n',
      test: c`sq = memo_square()
assert sq(4) == (16, False)
assert sq(4) == (16, True)
assert sq(5) == (25, False)
other = memo_square()
assert other(4) == (16, False), "Each memo has its own cache"`, solution: 'def memo_square():\n    cache = {}\n    def sq(n):\n        if n in cache:\n            return cache[n], True\n        cache[n] = n * n\n        return cache[n], False\n    return sq' } },
    { exercise: { task: { en: 'Write `outer()` that defines a local list `log`, an inner function `record(msg)` that appends to it, calls `record` three times with "a", "b", "c", and returns `log`.', hi: '`outer()` likho jo local list `log` define kare, andar ka function `record(msg)` jo usme append kare, `record` ko "a", "b", "c" ke saath teen baar call kare, aur `log` return kare.' }, starter: 'def outer():\n    pass\n',
      test: c`assert outer() == ["a", "b", "c"]
assert outer() == ["a", "b", "c"], "A new list on every call"`, solution: 'def outer():\n    log = []\n    def record(msg):\n        log.append(msg)\n    record("a")\n    record("b")\n    record("c")\n    return log' } },
  ],
};
