// Python › Functions › 1. Defining functions and returning values. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'functions',
  title: { en: 'Functions: def, parameters and return', hi: 'Functions: def, parameters aur return' },
  blocks: [
    { en: `A **function** is a named, reusable block of code. You've been **using** functions all along: \`print()\`, \`len()\`, \`max()\`, \`round()\`. Now you'll **write** your own.

\`\`\`
def function_name(parameters):
    """What the function does (docstring)."""
    body
    return result
\`\`\`

Why functions matter:
- **Don't repeat yourself.** Write the logic once, call it many times.
- **Break big problems into small named steps**: \`clean_data()\`, \`train_model()\`, \`evaluate()\`. Real programs (and every ML pipeline) are built this way.
- **Test and fix in one place.** A bug fixed inside the function is fixed everywhere it's used.
- **LeetCode and interviews** always ask you to complete a function that **returns** the answer.

Vocabulary: the names in the \`def\` line are **parameters**; the values you pass when calling are **arguments**. \`return\` sends a value back to the caller and **ends** the function immediately.`,
      hi: `**Function** naam wala, dobara use hone wala code block hai. Aap shuru se functions **use** kar rahe ho: \`print()\`, \`len()\`, \`max()\`, \`round()\`. Ab apne khud ke **likhoge**.

\`\`\`
def function_name(parameters):
    """Function kya karta hai (docstring)."""
    body
    return result
\`\`\`

Functions kyun zaroori hain:
- **Khud ko mat dohraao.** Logic ek baar likho, kai baar call karo.
- **Bade problems ko chhote naam wale kadmon mein todo**: \`clean_data()\`, \`train_model()\`, \`evaluate()\`. Asli programs (aur har ML pipeline) aise hi bante hain.
- **Ek jagah test aur theek karo.** Function ke andar theek kiya bug har jagah theek ho jaata hai.
- **LeetCode aur interviews** hamesha aisa function poora karne ko kehte hain jo answer **return** kare.

Shabdavali: \`def\` line ke naam **parameters** hain; call karte waqt jo values dete ho wo **arguments** hain. \`return\` value caller ko wapas bhejta hai aur function ko turant **khatam** kar deta hai.` },

    { h: { en: 'Defining and calling', hi: 'Define aur call karna' } },
    { title: { en: 'Your first functions', hi: 'Aapke pehle functions' },
      code: c`def greet(name):
    """Print a welcome message for one person."""
    print(f"Namaste, {name}! Welcome to CodeSeekho.")

greet("Asha")
greet("Ravi")

def square(n):
    return n * n

print(square(7))
area = square(4) + square(3)
print(area)
print(square(square(2)))` },
    { how: { en: `- **Lines 1–3** \`def\` creates the function; nothing runs yet. The triple-quoted line is a **docstring** describing it (\`help(greet)\` shows it).
- **Lines 5–6** each **call** runs the body with \`name\` set to the argument.
- **Lines 8–9** \`square\` **returns** a value instead of printing it.
- **Lines 11–14** a returned value can be printed, stored, used in maths, or passed into another call: 49, 25, and square(square(2)) = square(4) = 16.`,
      hi: `- **Line 1–3** \`def\` function banata hai; abhi kuch nahi chalta. Triple-quote wali line **docstring** hai jo use samjhaati hai (\`help(greet)\` use dikhata hai).
- **Line 5–6** har **call** body chalata hai, \`name\` argument par set karke.
- **Line 8–9** \`square\` value print karne ki jagah **return** karta hai.
- **Line 11–14** returned value print, store, maths mein use ya doosre call mein di ja sakti hai: 49, 25, aur square(square(2)) = square(4) = 16.` } },

    { h: { en: 'return vs print', hi: 'return vs print' } },
    { en: `This is the most important idea of the lesson:
- \`print\` **shows** a value on the screen. The program can't use it afterwards.
- \`return\` **gives** the value back to the code that called the function, which can store or use it.

A function without a \`return\` (or with a bare \`return\`) gives back **\`None\`**. Most useful functions **return** results and let the caller decide whether to print them.`,
      hi: `Is lesson ka sabse zaroori idea:
- \`print\` value screen par **dikhata** hai. Program baad mein use use nahi kar sakta.
- \`return\` value us code ko **wapas deta** hai jisne function call kiya, jo use rakh ya use kar sakta hai.

Bina \`return\` (ya khaali \`return\`) wala function **\`None\`** lautata hai. Zyadatar kaam ke functions result **return** karte hain aur print karna caller par chhodte hain.` },
    { title: { en: 'The difference in action', hi: 'Farak dekho' },
      code: c`def add_print(a, b):
    print(a + b)

def add_return(a, b):
    return a + b

x = add_print(2, 3)
y = add_return(2, 3)
print("x =", x)
print("y =", y)
print(add_return(10, 20) * 2)` },
    { how: { en: `- **Line 7** add_print **shows** 5, but returns nothing, so x is **None**.
- **Line 8** add_return shows nothing, but y gets 5.
- **Lines 9–10** x = None, y = 5.
- **Line 11** only a returned value can be used further → 60. With add_print this would crash (None * 2 is a TypeError).`,
      hi: `- **Line 7** add_print 5 **dikhata** hai, par kuch return nahi karta, isliye x **None** hai.
- **Line 8** add_return kuch nahi dikhata, par y ko 5 milta hai.
- **Line 9–10** x = None, y = 5.
- **Line 11** sirf returned value aage use ho sakti hai → 60. add_print ke saath ye crash hota (None * 2 TypeError hai).` } },

    { h: { en: 'Several parameters, several return values, early return', hi: 'Kai parameters, kai return values, jaldi return' } },
    { title: { en: 'Useful small functions', hi: 'Kaam ke chhote functions' },
      code: c`def bmi(weight_kg, height_m):
    return round(weight_kg / height_m ** 2, 1)

def min_max_avg(nums):
    return min(nums), max(nums), sum(nums) / len(nums)

def grade(marks):
    if marks >= 90:
        return "A"
    if marks >= 75:
        return "B"
    if marks >= 33:
        return "C"
    return "F"

print(bmi(68, 1.72))
low, high, avg = min_max_avg([72, 88, 95, 64])
print(low, high, avg)
print([grade(m) for m in [95, 80, 50, 12]])` },
    { how: { en: `- **Lines 1–2** two parameters, matched by position: weight first, height second → 23.0.
- **Lines 4–5** \`return a, b, c\` returns a **tuple**; the caller unpacks it → 64 95 79.75.
- **Lines 7–14** **early return**: the first true \`if\` returns and the function stops, so no \`elif\`/\`else\` is needed. The last line runs only if nothing matched.
- **Line 19** functions combine nicely with comprehensions → ['A', 'B', 'C', 'F'].`,
      hi: `- **Line 1–2** do parameters, position se match: pehle weight, phir height → 23.0.
- **Line 4–5** \`return a, b, c\` **tuple** lautata hai; caller unpack karta hai → 64 95 79.75.
- **Line 7–14** **jaldi return**: pehla true \`if\` return karta hai aur function ruk jaata hai, isliye \`elif\`/\`else\` nahi chahiye. Aakhri line tabhi chalti hai jab kuch match na ho.
- **Line 19** functions comprehensions ke saath acche judte hain → ['A', 'B', 'C', 'F'].` } },
    { title: { en: 'Functions calling functions', hi: 'Functions jo functions call karte hain' },
      code: c`def is_prime(n):
    if n < 2:
        return False
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            return False
    return True

def primes_up_to(limit):
    return [n for n in range(2, limit + 1) if is_prime(n)]

def count_primes(limit):
    return len(primes_up_to(limit))

print(is_prime(97), is_prime(91))
print(primes_up_to(30))
print(count_primes(100))` },
    { how: { en: `- **Lines 1–7** \`return False\` inside the loop leaves the function as soon as a divisor is found; reaching the end means "no divisor" → True. No \`break\`/\`else\` needed.
- **Lines 9–13** small functions built on top of each other: each is easy to read and test.
- Output: True False (91 = 7 × 13), the primes up to 30, and 25 primes below 100.`,
      hi: `- **Line 1–7** loop ke andar \`return False\` divisor milte hi function chhod deta hai; end tak pahunchna matlab "koi divisor nahi" → True. \`break\`/\`else\` nahi chahiye.
- **Line 9–13** ek ke upar ek bane chhote functions: har ek padhne aur test karne mein aasaan.
- Output: True False (91 = 7 × 13), 30 tak ke primes, aur 100 se neeche 25 primes.` } },
    { tip: { en: `Good function habits: a **verb** name that says what it does (\`calculate_tax\`, \`is_valid_email\`), one clear job per function, a docstring, and **return** results instead of printing inside. Define functions **before** the line that calls them.`,
      hi: `Acchi function aadatein: **verb** wala naam jo bataaye kya karta hai (\`calculate_tax\`, \`is_valid_email\`), har function ka ek saaf kaam, docstring, aur andar print karne ki jagah result **return** karo. Functions ko call karne wali line se **pehle** define karo.` } },
    { run: false, title: { en: 'Common errors', hi: 'Aam errors' },
      code: c`greet("Asha")          # NameError: name 'greet' is not defined (called before def)
def greet(name):
    print("Hi", name)

greet()                # TypeError: greet() missing 1 required positional argument: 'name'
greet("A", "B")        # TypeError: greet() takes 1 positional argument but 2 were given` },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def f(x):\n    return x + 1\nprint(f(4) * 2)', answer: '10', out: true, why: { en: 'f(4) is 5; times 2.', hi: 'f(4) = 5; 2 se guna.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def f(x):\n    print(x)\nr = f(3)\nprint(r)', answer: '3\nNone', out: true, why: { en: 'f prints 3 but returns None.', hi: 'f 3 print karta hai par None lautata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def f():\n    return 1\n    print("after")\nprint(f())', answer: '1', out: true, why: { en: 'return ends the function; the print never runs.', hi: 'return function khatam karta hai; print kabhi nahi chalta.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def mm(a):\n    return min(a), max(a)\nprint(mm([3, 1, 2]))', answer: '(1, 3)', out: true, why: { en: 'Two return values form a tuple.', hi: 'Do return values tuple banati hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def sign(n):\n    if n > 0:\n        return "+"\n    if n < 0:\n        return "-"\n    return "0"\nprint(sign(-5) + sign(0) + sign(9))', answer: '-0+', out: true, why: { en: 'Early returns.', hi: 'Jaldi returns.' } },
      { q: { en: 'In def area(w, h):, what are w and h?', hi: 'def area(w, h): mein w aur h kya hain?' }, options: [{ en: 'arguments', hi: 'arguments' }, { en: 'parameters', hi: 'parameters' }, { en: 'return values', hi: 'return values' }], answer: 1, why: { en: 'Parameters are the names in the definition; arguments are the values passed in a call.', hi: 'Parameters definition ke naam hain; arguments call mein di gayi values.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def double(x):\n    return 2 * x\nprint(double(double(double(1))))', answer: '8', out: true, why: { en: '1 → 2 → 4 → 8.', hi: '1 → 2 → 4 → 8.' } },
    ] },

    { h: { en: 'Practice: write the functions', hi: 'Practice: functions likho' } },
    { exercise: { task: { en: 'Write `cube(n)` that **returns** n³. Then print `cube(3)`.', hi: '`cube(n)` likho jo n³ **return** kare. Phir `cube(3)` print karo.' }, starter: 'def cube(n):\n    pass\n\nprint(cube(3))\n',
      test: c`assert cube(3) == 27 and cube(-2) == -8 and cube(0) == 0, "cube must RETURN n ** 3"`, solution: 'def cube(n):\n    return n ** 3\n\nprint(cube(3))' } },
    { exercise: { task: { en: 'Write `is_even(n)` that returns `True` if n is even, otherwise `False`.', hi: '`is_even(n)` likho jo n even ho to `True`, warna `False` return kare.' }, starter: 'def is_even(n):\n    pass\n',
      test: c`for v, w in [(4, True), (7, False), (0, True), (-3, False)]:
    assert is_even(v) is w, f"is_even({v}) should return {w}"`, solution: 'def is_even(n):\n    return n % 2 == 0' } },
    { exercise: { task: { en: 'Write `celsius_to_f(c)` that returns the Fahrenheit temperature (c × 9/5 + 32).', hi: '`celsius_to_f(c)` likho jo Fahrenheit temperature (c × 9/5 + 32) return kare.' }, starter: 'def celsius_to_f(c):\n    pass\n',
      test: c`for v in [0, 100, 37, -40]:
    assert abs(celsius_to_f(v) - (v * 9 / 5 + 32)) < 1e-9, f"Check celsius_to_f({v})"`, solution: 'def celsius_to_f(c):\n    return c * 9 / 5 + 32' } },
    { exercise: { task: { en: 'Write `area_rectangle(w, h)` and `perimeter_rectangle(w, h)` that return the area and the perimeter.', hi: '`area_rectangle(w, h)` aur `perimeter_rectangle(w, h)` likho jo area aur perimeter return karein.' }, starter: 'def area_rectangle(w, h):\n    pass\n\ndef perimeter_rectangle(w, h):\n    pass\n',
      test: c`for w, h in [(3, 4), (1, 1), (2.5, 4)]:
    assert area_rectangle(w, h) == w * h, "area = w * h"
    assert perimeter_rectangle(w, h) == 2 * (w + h), "perimeter = 2 * (w + h)"`, solution: 'def area_rectangle(w, h):\n    return w * h\n\ndef perimeter_rectangle(w, h):\n    return 2 * (w + h)' } },
    { exercise: { task: { en: 'Write `grade(marks)` that returns `"A"` for 90+, `"B"` for 75–89, `"C"` for 33–74 and `"F"` below 33, using early returns.', hi: 'Early returns se `grade(marks)` likho jo 90+ par `"A"`, 75–89 par `"B"`, 33–74 par `"C"` aur 33 se neeche `"F"` return kare.' }, starter: 'def grade(marks):\n    pass\n',
      test: c`for m, g in [(95, "A"), (90, "A"), (89, "B"), (75, "B"), (74, "C"), (33, "C"), (32, "F"), (0, "F")]:
    assert grade(m) == g, f"grade({m}) should be {g}"`, solution: 'def grade(marks):\n    if marks >= 90:\n        return "A"\n    if marks >= 75:\n        return "B"\n    if marks >= 33:\n        return "C"\n    return "F"' } },
    { exercise: { task: { en: 'Write `is_prime(n)` that returns `True` for prime numbers (n < 2 is not prime). Test divisors up to √n and return early.', hi: '`is_prime(n)` likho jo prime numbers ke liye `True` return kare (n < 2 prime nahi). √n tak divisors test karo aur jaldi return karo.' }, starter: 'def is_prime(n):\n    pass\n',
      test: c`primes = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 97, 7919}
for v in list(range(-3, 30)) + [97, 91, 7919, 1000001]:
    assert is_prime(v) == (v in primes), f"Check is_prime({v})"`, solution: 'def is_prime(n):\n    if n < 2:\n        return False\n    for d in range(2, int(n ** 0.5) + 1):\n        if n % d == 0:\n            return False\n    return True' } },
    { exercise: { task: { en: 'Using your `is_prime` idea, write `primes_between(a, b)` that returns the list of primes from a to b (inclusive).', hi: '`is_prime` ke idea se `primes_between(a, b)` likho jo a se b (b samet) tak ke primes ki list return kare.' }, starter: 'def is_prime(n):\n    if n < 2:\n        return False\n    for d in range(2, int(n ** 0.5) + 1):\n        if n % d == 0:\n            return False\n    return True\n\ndef primes_between(a, b):\n    pass\n',
      test: c`assert primes_between(10, 30) == [11, 13, 17, 19, 23, 29]
assert primes_between(1, 2) == [2]
assert primes_between(24, 28) == []`, solution: 'def is_prime(n):\n    if n < 2:\n        return False\n    for d in range(2, int(n ** 0.5) + 1):\n        if n % d == 0:\n            return False\n    return True\n\ndef primes_between(a, b):\n    return [n for n in range(a, b + 1) if is_prime(n)]' } },
    { exercise: { task: { en: 'Write `stats(nums)` that returns three values: the minimum, the maximum and the average.', hi: '`stats(nums)` likho jo teen values return kare: minimum, maximum aur average.' }, starter: 'def stats(nums):\n    pass\n',
      test: c`for v in [[72, 88, 95, 64], [5], [-1, 1]]:
    assert stats(v) == (min(v), max(v), sum(v) / len(v)), f"Check stats({v})"`, solution: 'def stats(nums):\n    return min(nums), max(nums), sum(nums) / len(nums)' } },
    { exercise: { task: { en: 'Write `count_vowels(text)` that returns how many vowels (a, e, i, o, u, any case) `text` has.', hi: '`count_vowels(text)` likho jo `text` mein vowels (a, e, i, o, u, koi bhi case) ki ginti return kare.' }, starter: 'def count_vowels(text):\n    pass\n',
      test: c`for v in ["Artificial Intelligence", "rhythm", "AEIOU", ""]:
    assert count_vowels(v) == sum(ch in "aeiou" for ch in v.lower()), f"Check {v!r}"`, solution: 'def count_vowels(text):\n    return sum(1 for ch in text.lower() if ch in "aeiou")' } },
    { exercise: { task: { en: 'Write `is_palindrome(s)` that returns `True` if `s` reads the same backwards, ignoring case and spaces.', hi: '`is_palindrome(s)` likho jo case aur spaces ignore karke `s` ulta padhne par same ho to `True` return kare.' }, starter: 'def is_palindrome(s):\n    pass\n',
      test: c`for v in ["Madam", "Nurses run", "python", "a", ""]:
    t = v.replace(" ", "").lower()
    assert is_palindrome(v) == (t == t[::-1]), f"Check {v!r}"`, solution: 'def is_palindrome(s):\n    t = s.replace(" ", "").lower()\n    return t == t[::-1]' } },
    { exercise: { task: { en: 'Write `factorial(n)` that returns n! using a loop (0! = 1).', hi: 'Loop se `factorial(n)` likho jo n! return kare (0! = 1).' }, starter: 'def factorial(n):\n    pass\n',
      test: c`import math
for v in [0, 1, 5, 10]:
    assert factorial(v) == math.factorial(v), f"Check factorial({v})"`, solution: 'def factorial(n):\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result' } },
    { exercise: { task: { en: 'Write `fizzbuzz(n)` that **returns** a list of strings for 1..n ("Fizz", "Buzz", "FizzBuzz" or the number as text) — the LeetCode 412 style.', hi: '`fizzbuzz(n)` likho jo 1..n ke liye strings ki list **return** kare ("Fizz", "Buzz", "FizzBuzz" ya number text mein) — LeetCode 412 style.' }, starter: 'def fizzbuzz(n):\n    pass\n',
      test: c`def ref(n):
    return ["FizzBuzz" if i % 15 == 0 else "Fizz" if i % 3 == 0 else "Buzz" if i % 5 == 0 else str(i) for i in range(1, n + 1)]
for v in [15, 1, 3, 31]:
    assert fizzbuzz(v) == ref(v), f"Check fizzbuzz({v})"`, solution: 'def fizzbuzz(n):\n    result = []\n    for i in range(1, n + 1):\n        if i % 15 == 0:\n            result.append("FizzBuzz")\n        elif i % 3 == 0:\n            result.append("Fizz")\n        elif i % 5 == 0:\n            result.append("Buzz")\n        else:\n            result.append(str(i))\n    return result' } },
    { exercise: { task: { en: 'Fix the function: it prints the total instead of returning it, so `final` is `None`. Make `final` equal 115.', hi: 'Function theek karo: wo total return karne ki jagah print karta hai, isliye `final` `None` hai. `final` ko 115 banao.' }, starter: 'def bill_total(prices):\n    print(sum(prices))\n\nfinal = bill_total([40, 25, 50])\nprint("Final:", final)\n',
      test: c`assert bill_total([40, 25, 50]) == 115, "bill_total must RETURN the sum"
assert bill_total([]) == 0`, solution: 'def bill_total(prices):\n    return sum(prices)\n\nfinal = bill_total([40, 25, 50])\nprint("Final:", final)' } },
    { exercise: { task: { en: 'Write `digit_sum(n)` that returns the sum of the digits of a non-negative integer, and `digital_root(n)` that keeps applying `digit_sum` until one digit is left (call your first function).', hi: '`digit_sum(n)` likho jo non-negative integer ke digits ka jod return kare, aur `digital_root(n)` jo ek digit bachne tak `digit_sum` lagata rahe (pehla function call karo).' }, starter: 'def digit_sum(n):\n    pass\n\ndef digital_root(n):\n    pass\n',
      test: c`for v in [0, 9, 38, 98765, 999999]:
    assert digit_sum(v) == sum(int(d) for d in str(v)), f"Check digit_sum({v})"
    assert digital_root(v) == (0 if v == 0 else 1 + (v - 1) % 9), f"Check digital_root({v})"`, solution: 'def digit_sum(n):\n    total = 0\n    while n > 0:\n        total += n % 10\n        n //= 10\n    return total\n\ndef digital_root(n):\n    while n >= 10:\n        n = digit_sum(n)\n    return n' } },
    { exercise: { task: { en: 'Write `is_valid_email(email)` that returns `True` only if the email has exactly one `@`, no spaces, and a `.` somewhere after the `@` (not right after it, not at the end).', hi: '`is_valid_email(email)` likho jo sirf tab `True` return kare jab email mein bilkul ek `@` ho, koi space na ho, aur `@` ke baad kahin `.` ho (theek uske baad nahi, end mein nahi).' }, starter: 'def is_valid_email(email):\n    pass\n',
      test: c`cases = {"asha@example.com": True, "a@b.in": True, "asha.example.com": False, "a@@b.com": False,
         "a b@c.com": False, "a@.com": False, "a@com.": False, "a@com": False}
for e, w in cases.items():
    assert is_valid_email(e) == w, f"is_valid_email({e!r}) should be {w}"`, solution: 'def is_valid_email(email):\n    if email.count("@") != 1 or " " in email:\n        return False\n    user, domain = email.split("@")\n    if not user or "." not in domain:\n        return False\n    if domain.startswith(".") or domain.endswith("."):\n        return False\n    return True' } },
    { exercise: { task: { en: 'Write `simple_interest(p, r, t)` and `compound_interest(p, r, t)` (yearly compounding) that return the **interest** earned, rounded to 2 decimals. Then print the difference for p = 10000, r = 8, t = 5.', hi: '`simple_interest(p, r, t)` aur `compound_interest(p, r, t)` (saalana compounding) likho jo kamaaya **interest**, 2 decimal round, return karein. Phir p = 10000, r = 8, t = 5 ke liye farak print karo.' }, starter: 'def simple_interest(p, r, t):\n    pass\n\ndef compound_interest(p, r, t):\n    pass\n',
      test: c`for p, r, t in [(10000, 8, 5), (500, 10, 2), (1000, 0, 3)]:
    assert simple_interest(p, r, t) == round(p * r * t / 100, 2)
    assert compound_interest(p, r, t) == round(p * (1 + r / 100) ** t - p, 2)`, solution: 'def simple_interest(p, r, t):\n    return round(p * r * t / 100, 2)\n\ndef compound_interest(p, r, t):\n    return round(p * (1 + r / 100) ** t - p, 2)\n\nprint(round(compound_interest(10000, 8, 5) - simple_interest(10000, 8, 5), 2))' } },
  ],
};
