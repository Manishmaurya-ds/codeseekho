// DSA › Chapter 0 › Functions: def, parameters, return, scope, default values.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('zero-functions', '0.8 Functions: your own commands', '0.8 Functions: tumhare apne commands',
  p(`So far you used ready-made commands such as \`print\`, \`max\` and \`len\`. Now you make your own. A **function** is a named piece of code with an entrance and an exit:

- the **parameters** are the entrance: values that go in,
- \`return\` is the exit: the one result that comes out.

Think of a juice machine: put in fruit (parameters), press the button (call), get juice (return value). You don't need to know what happens inside to use it.

**From here on, almost every exercise says "write a function".** Interviews and the OPPE work the same way: they give you the name and the parameters, call your function with many test values, and look at what it returns.`,
    `Ab tak tumne bane-banaye commands use kiye, jaise \`print\`, \`max\`, \`len\`. Ab apne banao. **Function** code ka naam wala tukda hai jisme ek entrance aur ek exit hai:

- **parameters** entrance hain: jo values andar jaati hain,
- \`return\` exit hai: ek result jo bahar aata hai.

Juice machine socho: phal daalo (parameters), button dabao (call), juice milo (return value). Use karne ke liye andar kya hota hai jaanna zaroori nahi.

**Yahan se aage lagbhag har exercise kahegi "function likho".** Interviews aur OPPE bhi aise hi chalte hain: wo naam aur parameters dete hain, tumhara function kai test values se bulaate hain, aur dekhte hain ki kya return hua.`),
  ex('Define once, use many times', 'Ek baar banao, kai baar use karo', c`def bigger(a, b):
    if a > b:
        return a
    return b

print(bigger(3, 8))
x = bigger(10, 4) + 1
print(x)
print(bigger(bigger(5, 9), 7))`,
    `- \`def bigger(a, b):\` only **defines** the function. Nothing runs yet; Python just remembers the recipe.
- \`bigger(3, 8)\` **calls** it: a becomes 3, b becomes 8, and the lines inside run.
- \`return\` hands back the result **and ends the function at once**. That's why no \`else\` is needed: if the first return happened, the last line is never reached.
- \`bigger(10, 4) + 1\`: the call is replaced by its result 10, so x is 11.
- Calls can stand inside calls. The inner one is worked out first: bigger(9, 7) → 9.`,
    `- \`def bigger(a, b):\` sirf function ko **define** karta hai. Abhi kuch nahi chalta; Python bas recipe yaad rakhta hai.
- \`bigger(3, 8)\` use **call** karta hai: a 3 ho jaata hai, b 8, aur andar ki lines chalti hain.
- \`return\` result wapas deta hai **aur function ko turant khatam karta hai**. Isiliye \`else\` ki zaroorat nahi: pehla return ho gaya to aakhri line tak pahunchte hi nahi.
- \`bigger(10, 4) + 1\`: call ki jagah uska result 10 aa jaata hai, isliye x 11 hai.
- Call ke andar call ho sakta hai. Pehle andar wala hal hota hai: bigger(9, 7) → 9.`),
  h('return is not print', 'return, print nahi hai'),
  p(`This is the biggest stumbling block for beginners, so read it twice.

- \`print(x)\` writes x on the screen for a **human**. The program itself gets nothing.
- \`return x\` gives x to the **program**, so that it can go on calculating with it.

A function without \`return\` gives back the special value \`None\` ("nothing").`,
    `Beginners yahin sabse zyada atakte hain, isliye do baar padho.

- \`print(x)\` x ko **insaan** ke liye screen par likhta hai. Program ko khud kuch nahi milta.
- \`return x\` x ko **program** ko deta hai, taaki wo uske saath aage hisaab kar sake.

Jis function mein \`return\` nahi, wo khaas value \`None\` ("kuch nahi") deta hai.`),
  ex('The difference, seen in code', 'Fark, code mein', c`def add_print(a, b):
    print(a + b)

def add_return(a, b):
    return a + b

result = add_print(2, 3)
print("add_print gave back:", result)
result = add_return(2, 3)
print("add_return gave back:", result)
print("so we can go on:", result * 10)`,
    `- \`add_print\` shows 5 on the screen, but \`result\` is \`None\`. Trying \`result * 10\` with it would crash.
- \`add_return\` shows nothing by itself, but \`result\` is 5 and can be used.
- In an exercise that says "return …", printing the answer counts as **wrong**, because the checker receives \`None\`.`,
    `- \`add_print\` screen par 5 dikhata hai, par \`result\` \`None\` hai. Uske saath \`result * 10\` karne par crash hoga.
- \`add_return\` khud kuch nahi dikhata, par \`result\` 5 hai aur use ho sakta hai.
- Exercise mein "return karo" likha ho to jawab print karna **galat** gina jaata hai, kyunki checker ko \`None\` milta hai.`),
  h('Names inside a function are private', 'Function ke andar ke naam private hain'),
  p(`Variables created inside a function live only while it runs. They are called **local**. Another function can use the same names without any trouble, like two houses that both have a room called "kitchen".

So a function should get everything it needs through its **parameters** and give its result through **return**.

A parameter can have a **default value**: \`def power(x, times=2):\`. If the caller leaves it out, the default is used.`,
    `Function ke andar bane variables tabhi tak jeete hain jab tak wo chal raha hai. Inhe **local** kehte hain. Doosra function wahi naam bina dikkat use kar sakta hai, jaise do gharon mein dono ka ek kamra "kitchen" ho.

Isliye function ko jo chahiye wo **parameters** se lena chahiye aur result **return** se dena chahiye.

Parameter ki **default value** ho sakti hai: \`def power(x, times=2):\`. Call karne wala use chhod de to default lagti hai.`),
  ex('Local names, default values, two results', 'Local naam, default values, do results', c`total = 100

def add_up(n):
    total = 0                    # a new, private name; the outer total is safe
    for i in range(1, n + 1):
        total += i
    return total

print(add_up(4), total)

def power(x, times=2):
    result = 1
    for _ in range(times):
        result *= x
    return result

print(power(5), power(5, 3), power(2, times=10))

def split_time(minutes):
    return minutes // 60, minutes % 60     # two values, packed together

h, m = split_time(135)
print(h, "h", m, "min")`,
    `- The \`total\` inside \`add_up\` has nothing to do with the outer \`total\`, which is still 100.
- \`power(5)\` uses the default 2, \`power(5, 3)\` replaces it. In \`times=10\` we even name the parameter.
- \`return a, b\` gives back a pair (a tuple). \`h, m = …\` unpacks it into two names.`,
    `- \`add_up\` ke andar wale \`total\` ka bahar wale \`total\` se koi lena-dena nahi; wo ab bhi 100 hai.
- \`power(5)\` default 2 use karta hai, \`power(5, 3)\` use badal deta hai. \`times=10\` mein parameter ka naam bhi bata diya.
- \`return a, b\` jodi (tuple) deta hai. \`h, m = …\` use do naamon mein khol deta hai.`),
  h('return inside a loop', 'Loop ke andar return'),
  p(`\`return\` ends the function, even in the middle of a loop, even inside two loops. That makes searching very clean: return as soon as you know the answer, and put the "not found" answer **after** the loop.`,
    `\`return\` function ko khatam karta hai, chahe loop ke beech mein ho, chahe do loops ke andar. Isse dhoondhna bahut saaf ho jaata hai: jawab pata chalte hi return karo, aur "nahi mila" wala jawab loop ke **baad** likho.`),
  ex('Has a digit 7? All positive?', 'Digit 7 hai? Sab positive?', c`def has_seven(n):
    while n > 0:
        if n % 10 == 7:
            return True          # found one: finished
        n //= 10
    return False                 # looked at all digits, found none

def all_positive(nums):
    for x in nums:
        if x <= 0:
            return False         # one bad item is enough
    return True                  # nobody was bad

print(has_seven(4725), has_seven(123))
print(all_positive([3, 1, 4]), all_positive([3, -1, 4]))`,
    `- "Is there at least one?" → return True inside the loop, False after it.
- "Are all of them …?" → return False inside the loop, True after it.
- These two shapes will come back in dozens of problems.`,
    `- "Kya kam se kam ek hai?" → loop ke andar return True, baad mein False.
- "Kya sab …?" → loop ke andar return False, baad mein True.
- Ye do shaklein darjanon problems mein wapas aayengi.`),
  warn(`A classic mistake: \`else: return False\` **inside** the loop. Then the function decides after looking at the first item only. The "all fine" or "not found" answer belongs after the loop, at the same left edge as \`for\`.`,
    `Mashhoor galti: loop ke **andar** \`else: return False\`. Tab function sirf pehla item dekh kar faisla kar deta hai. "Sab theek" ya "nahi mila" wala jawab loop ke baad, \`for\` ke hi left edge par aata hai.`),
  tip(`**How the checker works:** press Check and your function is called with many values, including odd ones (empty, negative, very big). If one fails, the message shows the input, your answer and the right answer. Copy that input into your own \`print(your_function(...))\` line and dry run it.`,
    `**Checker kaise kaam karta hai:** Check dabao to tumhara function kai values se bulaya jaata hai, ajeeb bhi (khaali, negative, bahut badi). Ek bhi fail ho to message input, tumhara jawab aur sahi jawab dikhata hai. Wo input apni \`print(tumhara_function(...))\` line mein daalo aur dry run karo.`),

  quiz(
    out('def f(x):\n    return x + 1\n    print("hello")\nprint(f(4))', '5', 'Nothing after return runs.', 'return ke baad kuch nahi chalta.'),
    out('def f(x):\n    x + 1\nprint(f(4))', 'None', 'No return, so the result is None.', 'return nahi hai, isliye result None hai.'),
    out('def f(a, b=10):\n    return a - b\nprint(f(3), f(3, 1))', '-7 2', 'The default is used only when the value is left out.', 'Default tabhi lagta hai jab value na di ho.'),
    out('x = 5\ndef g():\n    x = 9\n    return x\ng()\nprint(x)', '5', 'The x inside g is a different, local name.', 'g ke andar ka x alag, local naam hai.'),
    mcq('What does `def` do?', '`def` kya karta hai?', [['It defines a function; the body runs only when it is called', 'Function define karta hai; andar ki lines call par hi chalti hain'], ['It runs the function once', 'Function ko ek baar chalata hai'], ['It prints the function', 'Function ko print karta hai']], 0, 'Defining and calling are two different things.', 'Define karna aur call karna do alag cheezein hain.'),
    out('def first_even(nums):\n    for x in nums:\n        if x % 2 == 0:\n            return x\n    return -1\nprint(first_even([3, 5, 8, 2]), first_even([1]))', '8 -1', 'It returns at the first even number; −1 only if the loop ends.', 'Pehle even par return; −1 tabhi jab loop khatam ho.'),
  ),

  h('Practice: write the function', 'Practice: function likho'),
  fn({ en: 'Return the last digit of `n` (n may be negative; then ignore the sign).', hi: '`n` ka aakhri digit return karo (n negative ho sakta hai; tab sign ko chhod do).', sig: 'ones_digit(n)', one: true, sol: c`def ones_digit(n):
    return abs(n) % 10`, gen: 'R.randint(-9999, 9999)', ex: ['ones_digit(4725) == 5', 'ones_digit(-38) == 8'] }),
  fn({ en: 'Return `True` if exactly **one** of a and b is even, else `False`.', hi: 'a aur b mein se theek **ek** even ho to `True`, warna `False` return karo.', sig: 'one_is_even(a, b)', sol: c`def one_is_even(a, b):
    return a % 2 != b % 2`, gen: '(R.randint(-20, 20), R.randint(-20, 20))', ex: ['one_is_even(3, 4) == True', 'one_is_even(2, 4) == False'], hint: ['A comparison already is True or False; you can return it directly.', 'Comparison khud True ya False hota hai; seedha return kar sakte ho.'] }),
  fn({ en: 'Return the value `x` pushed into the range from `low` to `high`: too small becomes low, too large becomes high.', hi: '`x` ko `low` se `high` ki range mein laakar return karo: bahut chhota ho to low, bahut bada ho to high.', sig: 'keep_between(x, low, high)', sol: c`def keep_between(x, low, high):
    if x < low:
        return low
    if x > high:
        return high
    return x`, gen: '(lambda a: (R.randint(-30, 30), a, a + R.randint(0, 20)))(R.randint(-20, 10))', ex: ['keep_between(12, 0, 10) == 10', 'keep_between(5, 0, 10) == 5'] }),
  fn({ en: 'Return the number of digits of `n` (0 has one digit; ignore a minus sign). Use a loop with `// 10`, not text.', hi: '`n` mein kitne digits hain return karo (0 mein ek digit; minus sign chhod do). `// 10` wala loop use karo, text nahi.', sig: 'digits_in(n)', one: true, forbid: ['str', 'len'], sol: c`def digits_in(n):
    n = abs(n)
    count = 1
    while n >= 10:
        n //= 10
        count += 1
    return count`, gen: 'R.choice([0, R.randint(-9, 9), R.randint(-10**8, 10**8)])', ex: ['digits_in(4725) == 4', 'digits_in(0) == 1'] }),
  fn({ en: 'Return the price after a discount: `price` minus `percent` percent. If `percent` is left out, use 10. Example: `sale_price(200)` → 180.0.', hi: 'Discount ke baad ka daam return karo: `price` mein se `percent` percent kam. `percent` na diya ho to 10. Example: `sale_price(200)` → 180.0.', sig: 'sale_price(price, percent=10)', mode: 'float', sol: c`def sale_price(price, percent=10):
    return price - price * percent / 100`, gen: '(R.randint(1, 900), R.randint(0, 100))', cases: '[(200,), (50, 0), (80, 25)]', ex: ['sale_price(200) == 180.0'] }),
  fn({ en: 'Return a pair: the quotient and the remainder of a // b and a % b, but if `b` is 0 return `None`.', hi: 'a // b aur a % b ki jodi return karo, par `b` 0 ho to `None` return karo.', sig: 'safe_divide(a, b)', sol: c`def safe_divide(a, b):
    if b == 0:
        return None
    return a // b, a % b`, gen: '(R.randint(0, 99), R.randint(0, 6))', ex: ['safe_divide(17, 5) == (3, 2)', 'safe_divide(4, 0) is None'], hint: ['Handle the special case first and leave the function early.', 'Khaas case pehle dekho aur function se jaldi nikal jao.'] }),
  fn({ en: 'Return `True` if `n` ≥ 2 is a prime number. Only try divisors d with d × d ≤ n. (Why is that enough? If n = a × b, the smaller of the two is at most √n.)', hi: '`n` ≥ 2 prime ho to `True` return karo. Sirf wo divisors d try karo jinka d × d ≤ n. (Ye kaafi kyun hai? n = a × b ho to chhota wala √n se bada nahi ho sakta.)', sig: 'prime_check(n)', one: true, big: '1000000007', limit: 2, sol: c`def prime_check(n):
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True`, gen: 'R.randint(2, 2000)', ex: ['prime_check(2) == True', 'prime_check(91) == False'] }),
  fn({ en: 'Use a helper. `count_primes_between(a, b)`: how many primes are there from a to b, both included (2 ≤ a ≤ b)? Write a second function for the prime test and call it.', hi: 'Helper use karo. `count_primes_between(a, b)`: a se b tak (dono shaamil, 2 ≤ a ≤ b) kitne primes hain? Prime test ke liye doosra function likho aur use call karo.', sig: 'count_primes_between(a, b)', sol: c`def is_it_prime(n):
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True

def count_primes_between(a, b):
    count = 0
    for x in range(a, b + 1):
        if is_it_prime(x):
            count += 1
    return count`, gen: '(lambda a: (a, a + R.randint(0, 60)))(R.randint(2, 200))', ex: ['count_primes_between(2, 10) == 4', 'count_primes_between(14, 16) == 0'] }),
  fn({ en: 'Return the largest of three numbers. Write it with **one** line that calls a helper `larger(a, b)` twice. Don\'t use `max`.', hi: 'Teen numbers mein se sabse bada return karo. **Ek** line mein helper `larger(a, b)` ko do baar call karke likho. `max` mat use karo.', sig: 'largest_of_three(a, b, c)', forbid: ['max', 'sorted'], starter: 'def larger(a, b):\n    pass\n\ndef largest_of_three(a, b, c):\n    pass\n', sol: c`def larger(a, b):
    return a if a > b else b

def largest_of_three(a, b, c):
    return larger(larger(a, b), c)`, gen: '(R.randint(-20, 20), R.randint(-20, 20), R.randint(-20, 20))', ex: ['largest_of_three(4, 9, 2) == 9'] }),
  fn({ en: 'Return the smallest number ≥ `n` that is a multiple of `k` (n ≥ 0, k > 0). No loop needed.', hi: '`n` se bada ya barabar sabse chhota number return karo jo `k` ka multiple ho (n ≥ 0, k > 0). Loop ki zaroorat nahi.', sig: 'round_up_to(n, k)', sol: c`def round_up_to(n, k):
    return (n + k - 1) // k * k`, gen: '(R.randint(0, 500), R.randint(1, 40))', ex: ['round_up_to(17, 5) == 20', 'round_up_to(20, 5) == 20'] }),
  fn({ en: 'Return the first power of 2 (1, 2, 4, 8, …) that is **strictly greater** than n ≥ 0.', hi: '2 ki pehli power (1, 2, 4, 8, …) return karo jo n ≥ 0 se **strictly badi** ho.', sig: 'next_power_of_two(n)', one: true, sol: c`def next_power_of_two(n):
    x = 1
    while x <= n:
        x *= 2
    return x`, gen: 'R.choice([0, 1, R.randint(2, 100), 2 ** R.randint(0, 20)])', ex: ['next_power_of_two(5) == 8', 'next_power_of_two(8) == 16', 'next_power_of_two(0) == 1'] }),
  fn({ en: 'Repair the function. It should tell whether **all** digits of n ≥ 0 are even, but it decides after the first digit.', hi: 'Function theek karo. Ise batana hai ki n ≥ 0 ke **sab** digits even hain ya nahi, par wo pehle digit par hi faisla kar deta hai.', sig: 'all_even_digits(n)', one: true, starter: 'def all_even_digits(n):\n    while n > 0:\n        if n % 2 == 0:\n            return True\n        else:\n            return False\n        n //= 10\n', sol: c`def all_even_digits(n):
    while n > 0:
        if n % 2 != 0:
            return False
        n //= 10
    return True`, gen: 'R.choice([0, R.randint(0, 99999), int("".join(R.choice("2468") for _ in range(R.randint(1, 6))))])', ex: ['all_even_digits(2468) == True', 'all_even_digits(2348) == False', 'all_even_digits(0) == True'] }),
  fn({ en: 'A taxi costs 50 rupees for the first 2 km and 14 rupees for every further km (km is a whole number ≥ 0; a ride of 0 km also costs 50). At night the whole price is 25% higher. Write `taxi_fare(km, night=False)` and return the price.', hi: 'Taxi pehle 2 km ke 50 rupaye aur har agle km ke 14 rupaye leti hai (km poora number ≥ 0; 0 km ke bhi 50). Raat ko poora daam 25% zyada. `taxi_fare(km, night=False)` likho aur daam return karo.', sig: 'taxi_fare(km, night=False)', mode: 'float', sol: c`def taxi_fare(km, night=False):
    price = 50
    if km > 2:
        price += (km - 2) * 14
    if night:
        price = price * 1.25
    return price`, cases: '[(0,), (2,), (10,)]', gen: '(R.randint(0, 40), R.choice([True, False]))', ex: ['taxi_fare(2) == 50', 'taxi_fare(4) == 78', 'taxi_fare(4, True) == 97.5'] }),
  fn({ en: 'Two friends run on a round track. One needs `a` minutes per round, the other `b` minutes. They start together. After how many minutes are they at the start **together** again? (The smallest common multiple of a and b. Count up in steps of a until b divides it.)', hi: 'Do dost gol track par daudte hain. Ek ko ek chakkar mein `a` minute lagte hain, doosre ko `b`. Saath shuru karte hain. Kitne minute baad dono phir **saath** shuruaat par honge? (a aur b ka sabse chhota common multiple. a-a ke kadam badhao jab tak b use divide na kare.)', sig: 'meet_again(a, b)', forbid: ['lcm', 'gcd'], sol: c`def meet_again(a, b):
    t = a
    while t % b != 0:
        t += a
    return t`, gen: '(R.randint(1, 60), R.randint(1, 60))', ex: ['meet_again(4, 6) == 12', 'meet_again(5, 5) == 5'] }),
  fn({ en: 'Functions can be given to other functions! `apply_twice(f, x)` returns f(f(x)). The tests pass small functions such as "add 3".', hi: 'Functions doosre functions ko diye ja sakte hain! `apply_twice(f, x)` f(f(x)) return karta hai. Tests chhote functions dete hain, jaise "3 jodo".', sig: 'apply_twice(f, x)', cases: '[(lambda x: x + 3, 10), (lambda x: x * x, 3), (lambda s: s + "!", "hi")]', sol: c`def apply_twice(f, x):
    return f(f(x))`, ex: ['apply_twice(lambda x: x + 3, 10) == 16'] }),
  fn({ en: '**Guess the number.** The secret is a whole number between 1 and `top` (up to 10¹⁵!). `ask(g)` returns `"higher"`, `"lower"` or `"correct"`. Return the secret. Always ask the **middle** of what is still possible; asking 1, 2, 3 … would take years. (This is binary search!)', hi: '**Number pehchaano.** Secret 1 aur `top` ke beech ka poora number hai (10¹⁵ tak!). `ask(g)` `"higher"`, `"lower"` ya `"correct"` return karta hai. Secret return karo. Hamesha jo bacha hai uska **beech** poocho; 1, 2, 3 … poochne mein saalon lagenge. (Yahi binary search hai!)', sig: 'guess_secret(ask, top)', cases: '[(lambda g, s=s: "correct" if g == s else "higher" if g < s else "lower", t) for s, t in ((1, 1), (7, 10), (100, 100), (64, 100), (987654321, 10**12), (10**15, 10**15))]', sol: c`def guess_secret(ask, top):
    lo, hi = 1, top
    while True:
        g = (lo + hi) // 2
        answer = ask(g)
        if answer == "correct":
            return g
        if answer == "higher":
            lo = g + 1
        else:
            hi = g - 1`, ex: ['guess_secret(lambda g: "correct" if g == 7 else "higher" if g < 7 else "lower", 10) == 7'] }),
);
