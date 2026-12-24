// DSA › Maths for coding › 1. Working with digits and number properties. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('number-basics', 'Numbers and digits: the building blocks of maths problems', 'Numbers aur digits: maths problems ki neev',
  p(`A big share of beginner coding rounds, OPPE questions and "warm-up" problems are about **numbers**: reverse a number, check a palindrome number, find an Armstrong number, convert between bases, count trailing zeros. They test whether you can turn a mathematical idea into a precise loop.

Two tools do almost everything:
- **\`n % 10\`** gives the last digit and **\`n // 10\`** removes it. Looping until n becomes 0 visits every digit in O(number of digits) = O(log₁₀ n).
- For base b, use **\`n % b\`** and **\`n // b\`** the same way.

Converting to a string (\`str(n)\`) is often shorter, and fine in practice, but interviewers frequently ask for the arithmetic version, and it's needed when the number is huge or the base isn't 10.`,
    `Beginner coding rounds, OPPE questions aur "warm-up" problems ka bada hissa **numbers** ke baare mein hota hai: number ulta karo, palindrome number check karo, Armstrong number dhoondho, bases ke beech badlo, trailing zeros gino. Ye test karte hain ki kya aap ganit ke idea ko sateek loop mein badal sakte ho.

Do tools lagbhag sab kuch karte hain:
- **\`n % 10\`** aakhri digit deta hai aur **\`n // 10\`** use hata deta hai. n ke 0 hone tak loop har digit ko O(digits ki ginti) = O(log₁₀ n) mein dekhta hai.
- Base b ke liye **\`n % b\`** aur **\`n // b\`** isi tarah.

String mein badalna (\`str(n)\`) aksar chhota aur practice mein theek hai, lekin interviewers aksar arithmetic wala roop maangte hain, aur number bahut bada ho ya base 10 na ho tab wahi chahiye.`),

  h('Peeling off digits', 'Digits utaarna'),
  ex('Reverse, sum and count digits', 'Digits ulta karna, jodna aur ginna', c`def digits_info(n):
    rev = total = count = 0
    while n > 0:
        d = n % 10          # last digit
        rev = rev * 10 + d  # append it to the reversed number
        total += d
        count += 1
        n //= 10            # drop the last digit
    return rev, total, count

print(digits_info(12345))
print(digits_info(1200))`,
    `- Each iteration takes the last digit \`d\`, shifts \`rev\` left by one decimal place and adds \`d\`, so 12345 → 54321.
- 1200 reverses to **21**, not 0021: leading zeros vanish in integers (an edge case interviewers love).
- The loop runs once per digit: O(log₁₀ n).`,
    `- Har iteration aakhri digit \`d\` leti hai, \`rev\` ko ek decimal jagah baayen khiskaati hai aur \`d\` jodti hai, isliye 12345 → 54321.
- 1200 ulta hokar **21** banta hai, 0021 nahi: integers mein aage ke zeros gayab hote hain (interviewers ka pasandeeda edge case).
- Loop har digit par ek baar chalta hai: O(log₁₀ n).`),
  ex('Any base: to base b and back', 'Koi bhi base: base b mein aur wapas', c`DIGITS = "0123456789ABCDEF"

def to_base(n, b):
    if n == 0:
        return "0"
    out = []
    while n > 0:
        out.append(DIGITS[n % b])   # remainders give the digits from right to left
        n //= b
    return "".join(reversed(out))

def from_base(s, b):
    value = 0
    for ch in s:
        value = value * b + DIGITS.index(ch)   # Horner's rule
    return value

print(to_base(255, 2), to_base(255, 16), to_base(255, 8))
print(from_base("FF", 16), int("FF", 16))`,
    `- **to_base**: repeated division by b; the remainders are the digits in reverse. 255 = 11111111₂ = FF₁₆ = 377₈.
- **from_base** uses **Horner's rule**: value = value·b + digit, left to right. Python's \`int(s, b)\` does the same, and \`bin\`, \`oct\`, \`hex\` convert the other way for bases 2, 8, 16.`,
    `- **to_base**: b se baar-baar bhaag; remainders ulte kram mein digits hain. 255 = 11111111₂ = FF₁₆ = 377₈.
- **from_base** **Horner ka niyam** use karta hai: value = value·b + digit, left se right. Python ka \`int(s, b)\` yahi karta hai, aur \`bin\`, \`oct\`, \`hex\` bases 2, 8, 16 ke liye ulta badalte hain.`),
  ex('Trailing zeros of n! without computing n!', 'n! nikaale bina uske trailing zeros', c`def trailing_zeros(n):
    count = 0
    power = 5
    while power <= n:
        count += n // power     # multiples of 5, 25, 125, ... each add a factor of 5
        power *= 5
    return count

print(trailing_zeros(10), trailing_zeros(100), trailing_zeros(10**9))`,
    `- A trailing zero needs a factor 10 = 2 × 5. Factorials have far more 2s than 5s, so count the 5s: n//5 numbers give one 5, n//25 give a second, n//125 a third…
- 100! ends with **24** zeros; 10⁹! with 249,999,998, computed instantly although 10⁹! has billions of digits.`,
    `- Trailing zero ko factor 10 = 2 × 5 chahiye. Factorials mein 5 se kahin zyada 2 hote hain, isliye 5 gino: n//5 numbers ek 5 dete hain, n//25 doosra, n//125 teesra…
- 100! **24** zeros par khatam hota hai; 10⁹! 249,999,998 par, turant nikla jabki 10⁹! mein arabon digits hain.`),
  tip(`Special numbers asked in exams: **palindrome** (reads the same reversed), **Armstrong** (sum of digits each raised to the number of digits equals the number: 153 = 1³ + 5³ + 3³), **perfect** (sum of proper divisors equals the number: 28), **strong** (sum of factorials of digits: 145), **neon** (digit sum of n² equals n: 9 → 81 → 9), **Harshad** (divisible by its digit sum), **automorphic** (n² ends with n: 25 → 625).`,
    `Exams mein poochhe jaane wale khaas numbers: **palindrome** (ulta padhne par same), **Armstrong** (digits ki ginti jitni power mein har digit ka jod number ke barabar: 153 = 1³ + 5³ + 3³), **perfect** (proper divisors ka jod number ke barabar: 28), **strong** (digits ke factorials ka jod: 145), **neon** (n² ke digits ka jod n: 9 → 81 → 9), **Harshad** (apne digit jod se divisible), **automorphic** (n² n par khatam: 25 → 625).`),
  warn(`Negative numbers: in Python \`-7 // 10 == -1\` and \`-7 % 10 == 3\` (floor division). Work with \`abs(n)\` and put the sign back at the end, as in "reverse integer".`,
    `Negative numbers: Python mein \`-7 // 10 == -1\` aur \`-7 % 10 == 3\` (floor division). \`abs(n)\` ke saath kaam karo aur aakhir mein sign wapas lagao, jaise "reverse integer" mein.`),

  quiz(
    out('print(9876 % 10, 9876 // 10)', '6 987', '% 10 is the last digit; // 10 drops it.', '% 10 aakhri digit; // 10 use hata deta hai.'),
    out('print(-7 // 2, -7 % 2)', '-4 1', 'Floor division rounds down towards −∞.', 'Floor division −∞ ki taraf neeche round karta hai.'),
    out('print(int("1011", 2), bin(11), hex(255))', '11 0b1011 0xff', 'int(s, base) parses; bin/hex format.', 'int(s, base) padhta hai; bin/hex format karte hain.'),
    mcq('How many loop iterations does peeling the digits of n take?', 'n ke digits utaarne mein kitni loop iterations?', ['O(log n)', 'O(n)', 'O(√n)', 'O(1)'], 0, 'One per digit; n has about log₁₀ n digits.', 'Har digit ek; n mein lagbhag log₁₀ n digits.'),
    mcq('Which is an Armstrong number?', 'Kaunsa Armstrong number hai?', ['153', '154', '100', '12'], 0, '1 + 125 + 27 = 153.', '1 + 125 + 27 = 153.'),
    mcq('Trailing zeros of 25!?', '25! ke trailing zeros?', ['6', '5', '2', '25'], 0, '25//5 + 25//25 = 5 + 1.', '25//5 + 25//25 = 5 + 1.'),
    mcq('Which is a perfect number?', 'Kaunsa perfect number hai?', ['28', '12', '15', '30'], 0, '1 + 2 + 4 + 7 + 14 = 28.', '1 + 2 + 4 + 7 + 14 = 28.'),
    out('n = 121\nprint(str(n) == str(n)[::-1])', 'True', '121 is a palindrome.', '121 palindrome hai.'),
    out('x = 0\nfor d in "2024":\n    x = x * 10 + int(d)\nprint(x + 1)', 2025, "Horner's rule rebuilds 2024.", 'Horner ka niyam 2024 dobara banata hai.'),
  ),

  h('Practice: numbers and digits', 'Practice: numbers aur digits'),
  fn({ en: 'Return the reverse of a non-negative integer using `% 10` and `// 10` (no strings). `1200` → `21`.', hi: 'Non-negative integer ka ulta `% 10` aur `// 10` se (strings nahi). `1200` → `21`.', sig: 'reverse_num(n)', one: true, forbid: ['str', '[::-1]'],
    sol: c`def reverse_num(n):
    rev = 0
    while n > 0:
        rev = rev * 10 + n % 10
        n //= 10
    return rev`, ref: c`def reverse_num(n):
    return int(str(n)[::-1])`, gen: 'R.randint(0, 10**R.randint(1, 12))', ex: ['reverse_num(12345) == 54321', 'reverse_num(1200) == 21'] }),
  fn({ en: 'Reverse the digits of a signed 32-bit integer `x`, keeping the sign. If the result is outside [−2³¹, 2³¹ − 1], return 0.', hi: 'Signed 32-bit integer `x` ke digits ulte karo, sign rakhte hue. Result [−2³¹, 2³¹ − 1] ke bahar ho to 0.', sig: 'reverse_int(x)', one: true,
    sol: c`def reverse_int(x):
    sign = -1 if x < 0 else 1
    x = abs(x)
    rev = 0
    while x:
        rev = rev * 10 + x % 10
        x //= 10
    rev *= sign
    return rev if -2**31 <= rev <= 2**31 - 1 else 0`, cases: '[123, -123, 120, 0, 1534236469, -2147483648]', gen: 'R.randint(-2**31, 2**31 - 1) // 10**R.randint(0, 8)', ex: ['reverse_int(-2003230281) == -1820323002', 'reverse_int(-161418973) == -379814161'] }),
  fn({ en: 'Return `True` if the integer `x` is a palindrome (negative numbers are not). Do it without converting to a string.', hi: 'Agar integer `x` palindrome hai to `True` (negative numbers nahi). String mein badle bina karo.', sig: 'is_pal_number(x)', one: true, forbid: ['str'],
    sol: c`def is_pal_number(x):
    if x < 0:
        return False
    original, rev = x, 0
    while x > 0:
        rev = rev * 10 + x % 10
        x //= 10
    return rev == original`, ref: c`def is_pal_number(x):
    return str(x) == str(x)[::-1]`, gen: '(lambda s: int(s + s[::-1][R.randint(0, 1):]) if R.random() < 0.5 else int(s))(str(R.randint(0, 9999))) * R.choice([1, 1, 1, -1])', ex: ['is_pal_number(-31688613) is False', 'is_pal_number(52744725) is True'] }),
  fn({ en: 'Return the product of the digits of n ≥ 0 (the product for 0 is 0).', hi: 'n ≥ 0 ke digits ka guna (0 ke liye 0).', sig: 'digit_product(n)', one: true,
    sol: c`def digit_product(n):
    if n == 0:
        return 0
    prod = 1
    while n > 0:
        prod *= n % 10
        n //= 10
    return prod`, gen: 'R.randint(0, 10**8)', ex: ['digit_product(234) == 24', 'digit_product(105) == 0'] }),
  fn({ en: 'Return the largest digit of n ≥ 0.', hi: 'n ≥ 0 ka sabse bada digit.', sig: 'max_digit(n)', one: true,
    sol: c`def max_digit(n):
    best = 0
    while True:
        best = max(best, n % 10)
        n //= 10
        if n == 0:
            return best`, gen: 'R.randint(0, 10**9)', ex: ['max_digit(4192) == 9', 'max_digit(0) == 0'] }),
  fn({ en: 'Return how many times the digit `d` (0–9) appears in n ≥ 0.', hi: 'n ≥ 0 mein digit `d` (0–9) kitni baar aata hai.', sig: 'count_digit(n, d)',
    sol: c`def count_digit(n, d):
    return str(n).count(str(d))`, gen: '(R.randint(0, 10**9), R.randint(0, 9))', ex: ['count_digit(1001, 0) == 2', 'count_digit(0, 0) == 1'] }),
  fn({ en: 'Return `True` if n ≥ 1 is an **Armstrong** number: the sum of its digits, each raised to the power of the number of digits, equals n (153, 370, 9474).', hi: 'Agar n ≥ 1 **Armstrong** number hai to `True`: digits ki ginti jitni power mein har digit ka jod n ke barabar (153, 370, 9474).', sig: 'is_armstrong(n)', one: true,
    sol: c`def is_armstrong(n):
    s = str(n)
    return sum(int(d) ** len(s) for d in s) == n`, cases: '[153, 370, 371, 407, 9474, 9475, 1, 10]', gen: 'R.randint(1, 10000)', ex: ['is_armstrong(153) is True', 'is_armstrong(154) is False'] }),
  fn({ en: 'Return all Armstrong numbers in `[lo, hi]` in increasing order.', hi: '`[lo, hi]` ke saare Armstrong numbers badhte kram mein.', sig: 'armstrong_range(lo, hi)',
    sol: c`def armstrong_range(lo, hi):
    out = []
    for n in range(lo, hi + 1):
        s = str(n)
        if sum(int(d) ** len(s) for d in s) == n:
            out.append(n)
    return out`, gen: '(lambda a: (a, a + R.randint(0, 2000)))(R.randint(1, 9000))', ex: ['armstrong_range(100, 999) == [153, 370, 371, 407]'] }),
  fn({ en: 'Return `True` if n ≥ 1 is a **perfect** number (the sum of its divisors smaller than n equals n). Check divisors only up to √n.', hi: 'Agar n ≥ 1 **perfect** number hai to `True` (n se chhote divisors ka jod n ke barabar). Divisors sirf √n tak check karo.', sig: 'is_perfect(n)', one: true,
    sol: c`def is_perfect(n):
    if n < 2:
        return False
    total = 1
    d = 2
    while d * d <= n:
        if n % d == 0:
            total += d
            if d != n // d:
                total += n // d
        d += 1
    return total == n`, ref: c`def is_perfect(n):
    return n > 1 and sum(d for d in range(1, n) if n % d == 0) == n`, cases: '[1, 6, 28, 496, 8128, 12, 27]', gen: 'R.randint(1, 3000)', ex: ['is_perfect(28) is True', 'is_perfect(12) is False'] }),
  fn({ en: 'Return `True` if n is a **strong** number: the sum of the factorials of its digits equals n (1, 2, 145, 40585).', hi: 'Agar n **strong** number hai to `True`: digits ke factorials ka jod n ke barabar (1, 2, 145, 40585).', sig: 'is_strong(n)', one: true,
    sol: c`import math

def is_strong(n):
    return sum(math.factorial(int(d)) for d in str(n)) == n`, cases: '[1, 2, 145, 40585, 146, 10]', gen: 'R.randint(1, 50000)', ex: ['is_strong(145) is True', 'is_strong(146) is False'] }),
  fn({ en: 'Return `True` if n ≥ 0 is a **neon** number: the sum of the digits of n² equals n (0, 1, 9).', hi: 'Agar n ≥ 0 **neon** number hai to `True`: n² ke digits ka jod n ke barabar (0, 1, 9).', sig: 'is_neon(n)', one: true,
    sol: c`def is_neon(n):
    return sum(int(d) for d in str(n * n)) == n`, gen: 'R.randint(0, 200)', ex: ['is_neon(9) is True', 'is_neon(8) is False'] }),
  fn({ en: 'Return `True` if n ≥ 1 is a **Harshad** (Niven) number: divisible by the sum of its digits (18: 1 + 8 = 9 divides 18).', hi: 'Agar n ≥ 1 **Harshad** (Niven) number hai to `True`: apne digits ke jod se divisible (18: 1 + 8 = 9, 18 ko divide karta hai).', sig: 'is_harshad(n)', one: true,
    sol: c`def is_harshad(n):
    return n % sum(int(d) for d in str(n)) == 0`, gen: 'R.randint(1, 10**6)', ex: ['is_harshad(18) is True', 'is_harshad(19) is False'] }),
  fn({ en: 'Return `True` if n ≥ 0 is **automorphic**: n² ends with the digits of n (5 → 25, 76 → 5776).', hi: 'Agar n ≥ 0 **automorphic** hai to `True`: n² n ke digits par khatam hota hai (5 → 25, 76 → 5776).', sig: 'is_automorphic(n)', one: true,
    sol: c`def is_automorphic(n):
    return (n * n) % (10 ** len(str(n))) == n`, cases: '[0, 1, 5, 6, 25, 76, 376, 7, 10]', gen: 'R.randint(0, 10**5)', ex: ['is_automorphic(76) is True', 'is_automorphic(7) is False'] }),
  fn({ en: 'A number is **happy** if repeatedly replacing it by the sum of the squares of its digits eventually reaches 1 (otherwise it loops forever). Return `True` if n ≥ 1 is happy; remember seen numbers in a set to detect the loop.', hi: 'Number **happy** hai agar use baar-baar uske digits ke squares ke jod se badalte rehne par aakhir 1 aaye (warna hamesha ghoomta hai). n ≥ 1 happy ho to `True`; ghoomna pakadne ke liye dekhe numbers set mein yaad rakho.', sig: 'is_happy(n)', one: true,
    sol: c`def is_happy(n):
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        n = sum(int(d) ** 2 for d in str(n))
    return n == 1`, gen: 'R.randint(1, 10**6)', ex: ['is_happy(907697) is False', 'is_happy(364412) is True'] }),
  fn({ en: 'An **ugly** number is a positive integer whose only prime factors are 2, 3 and 5. Return `True` if n is ugly (1 counts as ugly; n ≤ 0 is not).', hi: '**Ugly** number wo positive integer hai jiske prime factors sirf 2, 3 aur 5 hain. n ugly ho to `True` (1 ugly maana jaata hai; n ≤ 0 nahi).', sig: 'is_ugly(n)', one: true,
    sol: c`def is_ugly(n):
    if n <= 0:
        return False
    for p in (2, 3, 5):
        while n % p == 0:
            n //= p
    return n == 1`, gen: 'R.choice([2, 3, 5, 7]) ** R.randint(0, 4) * R.choice([2, 3, 5, 7, 11]) ** R.randint(0, 3) * R.choice([1, 1, -1])', ex: ['is_ugly(3195731) is False', 'is_ugly(15625) is True'] }),
  fn({ en: 'Return the number of trailing zeros of n! in O(log n) by counting factors of 5.', hi: 'n! ke trailing zeros O(log n) mein, 5 ke factors gin kar.', sig: 'trailing_zeros(n)', one: true,
    sol: c`def trailing_zeros(n):
    count = 0
    while n:
        n //= 5
        count += n
    return count`, ref: c`import math

def trailing_zeros(n):
    s = str(math.factorial(n)) if n < 1000 else None
    if s is None:
        count, p = 0, 5
        while p <= n:
            count += n // p
            p *= 5
        return count
    return len(s) - len(s.rstrip("0"))`, cases: '[0, 3, 5, 25, 100, 10**9]', gen: 'R.randint(0, 2000)', ex: ['trailing_zeros(1783) == 443', 'trailing_zeros(1098) == 271'] }),
  fn({ en: 'Convert n ≥ 0 to base `b` (2 ≤ b ≤ 16) and return the digits as an upper-case string (`255, 16` → `"FF"`). Don\'t use `bin`/`hex`/`format`.', hi: 'n ≥ 0 ko base `b` (2 ≤ b ≤ 16) mein badlo aur digits upper-case string mein return karo (`255, 16` → `"FF"`). `bin`/`hex`/`format` nahi.', sig: 'to_base(n, b)', forbid: ['bin', 'hex', 'oct', 'format'],
    sol: c`def to_base(n, b):
    digits = "0123456789ABCDEF"
    if n == 0:
        return "0"
    out = ""
    while n > 0:
        out = digits[n % b] + out
        n //= b
    return out`, ref: c`def to_base(n, b):
    digits = []
    while True:
        n, r = divmod(n, b)
        digits.append("0123456789ABCDEF"[r])
        if n == 0:
            return "".join(reversed(digits))`, gen: '(R.randint(0, 10**6), R.randint(2, 16))', ex: ['to_base(255, 16) == "FF"', 'to_base(10, 2) == "1010"'] }),
  fn({ en: 'Convert the string `s` of digits in base `b` (2 ≤ b ≤ 16, upper-case letters) to an int using Horner\'s rule. Don\'t use `int(s, b)`.', hi: 'Base `b` (2 ≤ b ≤ 16, upper-case letters) ki digits wali string `s` ko Horner niyam se int mein badlo. `int(s, b)` nahi.', sig: 'from_base(s, b)',
    sol: c`def from_base(s, b):
    digits = "0123456789ABCDEF"
    value = 0
    for ch in s:
        value = value * b + digits.index(ch)
    return value`, ref: c`def from_base(s, b):
    return int(s, b)`, gen: '(lambda b: ("".join(R.choice("0123456789ABCDEF"[:b]) for _ in range(R.randint(1, 8))), b))(R.randint(2, 16))', ex: ['from_base("FF", 16) == 255', 'from_base("1010", 2) == 10'] }),
  fn({ en: 'Excel columns are named A, B, …, Z, AA, AB, …. Return the column number of the title (A = 1, Z = 26, AA = 27).', hi: 'Excel columns A, B, …, Z, AA, AB, … naam ke hote hain. Title ka column number return karo (A = 1, Z = 26, AA = 27).', sig: 'column_number(title)', one: true,
    sol: c`def column_number(title):
    n = 0
    for ch in title:
        n = n * 26 + (ord(ch) - ord("A") + 1)
    return n`, gen: '"".join(R.choice("ABCDEFGHIJKLMNOPQRSTUVWXYZ") for _ in range(R.randint(1, 4)))', ex: ['column_number(\'TEDG\') == 355011', 'column_number(\'QBQV\') == 300608'] }),
  fn({ en: 'The reverse: return the Excel column title of the number n ≥ 1 (28 → "AB"). Careful: there is no zero digit, so subtract 1 before each division.', hi: 'Ulta: number n ≥ 1 ka Excel column title return karo (28 → "AB"). Dhyaan: zero digit nahi hai, isliye har bhaag se pehle 1 ghatao.', sig: 'column_title(n)', one: true,
    sol: c`def column_title(n):
    out = ""
    while n > 0:
        n -= 1
        out = chr(ord("A") + n % 26) + out
        n //= 26
    return out`, ref: c`def column_title(n):
    s = ""
    while n:
        n, r = divmod(n - 1, 26)
        s = chr(65 + r) + s
    return s`, cases: '[1, 26, 27, 28, 52, 701, 702, 703]', gen: 'R.randint(1, 10**6)', ex: ['column_title(597662) == \'AGZBZ\'', 'column_title(687303) == \'AMBRS\''] }),
  fn({ en: 'Return `True` if n is a power of two (1, 2, 4, 8, …). Use the bit trick `n > 0 and n & (n − 1) == 0`.', hi: 'Agar n do ki ghaat hai (1, 2, 4, 8, …) to `True`. Bit trick `n > 0 and n & (n − 1) == 0` use karo.', sig: 'is_power_of_two(n)', one: true,
    sol: c`def is_power_of_two(n):
    return n > 0 and n & (n - 1) == 0`, ref: c`def is_power_of_two(n):
    if n <= 0:
        return False
    while n % 2 == 0:
        n //= 2
    return n == 1`, gen: 'R.choice([2 ** R.randint(0, 40), R.randint(-10, 10**6)])', ex: ['is_power_of_two(1099511627776) is True', 'is_power_of_two(873424) is False'] }),
  fn({ en: 'Return `True` if n is a power of three (1, 3, 9, 27, …).', hi: 'Agar n teen ki ghaat hai (1, 3, 9, 27, …) to `True`.', sig: 'is_power_of_three(n)', one: true,
    sol: c`def is_power_of_three(n):
    if n <= 0:
        return False
    while n % 3 == 0:
        n //= 3
    return n == 1`, ref: c`def is_power_of_three(n):
    return n > 0 and 3 ** 40 % n == 0`, gen: 'R.choice([3 ** R.randint(0, 25), R.randint(-5, 10**6)])', ex: ['is_power_of_three(282429536481) is True', 'is_power_of_three(506820) is False'] }),
  fn({ en: 'A **self-dividing** number is divisible by every one of its digits (and has no zero digit). Return all self-dividing numbers in `[left, right]`.', hi: '**Self-dividing** number apne har digit se divisible hota hai (aur usme zero digit nahi). `[left, right]` ke saare self-dividing numbers return karo.', sig: 'self_dividing(left, right)',
    sol: c`def self_dividing(left, right):
    out = []
    for n in range(left, right + 1):
        digits = [int(d) for d in str(n)]
        if 0 not in digits and all(n % d == 0 for d in digits):
            out.append(n)
    return out`, gen: '(lambda a: (a, a + R.randint(0, 300)))(R.randint(1, 10000))', ex: ['self_dividing(9246, 9466) == [9288, 9315, 9324, 9333, 9396, 9432]', 'self_dividing(7034, 7207) == [7112, 7119, 7175]'] }),
  fn({ en: 'Return the number of divisors of n ≥ 1 in O(√n) (pair each divisor d ≤ √n with n // d).', hi: 'n ≥ 1 ke divisors ki ginti O(√n) mein (har divisor d ≤ √n ko n // d ke saath jodo).', sig: 'count_divisors(n)', one: true,
    sol: c`def count_divisors(n):
    count = 0
    d = 1
    while d * d <= n:
        if n % d == 0:
            count += 1 if d * d == n else 2
        d += 1
    return count`, ref: c`def count_divisors(n):
    return sum(1 for d in range(1, n + 1) if n % d == 0)`, gen: 'R.randint(1, 5000)', ex: ['count_divisors(12) == 6', 'count_divisors(16) == 5'] }),
  fn({ en: 'Return the sorted list of all divisors of n ≥ 1 in O(√n).', hi: 'n ≥ 1 ke saare divisors ki sorted list O(√n) mein.', sig: 'divisors(n)', one: true,
    sol: c`def divisors(n):
    small, large = [], []
    d = 1
    while d * d <= n:
        if n % d == 0:
            small.append(d)
            if d != n // d:
                large.append(n // d)
        d += 1
    return small + large[::-1]`, ref: c`def divisors(n):
    return [d for d in range(1, n + 1) if n % d == 0]`, gen: 'R.randint(1, 5000)', ex: ['divisors(12) == [1, 2, 3, 4, 6, 12]'] }),
  fn({ en: 'Return the **alternating digit sum** of n ≥ 0, read from the left: first digit +, second −, third +, … (5213 → 5 − 2 + 1 − 3 = 1).', hi: 'n ≥ 0 ka **alternating digit sum**, left se padhte hue: pehla digit +, doosra −, teesra +, … (5213 → 5 − 2 + 1 − 3 = 1).', sig: 'alt_digit_sum(n)', one: true,
    sol: c`def alt_digit_sum(n):
    return sum(int(d) * (1 if i % 2 == 0 else -1) for i, d in enumerate(str(n)))`, gen: 'R.randint(0, 10**9)', ex: ['alt_digit_sum(644904184) == -10', 'alt_digit_sum(383738870) == -13'] }),
  fn({ en: 'Return the next number greater than n ≥ 0 that is a palindrome (e.g. 123 → 131, 99 → 101). A simple loop that tries n + 1, n + 2, … is fine for n ≤ 10⁵.', hi: 'n ≥ 0 se bada agla palindrome number (jaise 123 → 131, 99 → 101). n ≤ 10⁵ ke liye n + 1, n + 2, … aazmaane wala saada loop theek hai.', sig: 'next_palindrome(n)', one: true,
    sol: c`def next_palindrome(n):
    n += 1
    while str(n) != str(n)[::-1]:
        n += 1
    return n`, gen: 'R.randint(0, 100000)', ex: ['next_palindrome(123) == 131', 'next_palindrome(99) == 101'] }),
  fn({ en: 'Return `True` if n is a **spy number**: the sum of its digits equals the product of its digits (1124: 1+1+2+4 = 8 = 1·1·2·4).', hi: 'Agar n **spy number** hai to `True`: digits ka jod digits ke guna ke barabar (1124: 1+1+2+4 = 8 = 1·1·2·4).', sig: 'is_spy(n)', one: true,
    sol: c`def is_spy(n):
    total, prod = 0, 1
    for d in str(n):
        total += int(d)
        prod *= int(d)
    return total == prod`, cases: '[1124, 123, 22, 1, 0, 1412]', gen: 'R.randint(0, 10**5)', ex: ['is_spy(1124) is True', 'is_spy(1234) is False'] }),
  fn({ en: 'Return the sum of all digits of all numbers from 1 to n (e.g. n = 12: 1+…+9 + (1+0) + (1+1) + (1+2) = 51). A direct loop is fine for n ≤ 10⁵.', hi: '1 se n tak ke saare numbers ke saare digits ka jod (jaise n = 12: 1+…+9 + (1+0) + (1+1) + (1+2) = 51). n ≤ 10⁵ ke liye seedha loop theek hai.', sig: 'digit_sum_upto(n)', one: true,
    sol: c`def digit_sum_upto(n):
    return sum(sum(map(int, str(k))) for k in range(1, n + 1))`, gen: 'R.randint(0, 20000)', ex: ['digit_sum_upto(12) == 51'] }),
  fn({ en: 'Return the **Kaprekar** routine count: starting from a 4-digit number with at least two different digits, repeat "arrange digits descending minus ascending" (keep 4 digits, pad with zeros) until reaching 6174. Return the number of steps.', hi: '**Kaprekar** routine ki ginti: kam se kam do alag digits wale 4-digit number se shuru karke "digits ghatte kram minus badhte kram" (4 digits rakho, zeros se pad karo) dohrao jab tak 6174 na aaye. Kadmon ki ginti return karo.', sig: 'kaprekar_steps(n)', one: true,
    sol: c`def kaprekar_steps(n):
    steps = 0
    while n != 6174:
        s = f"{n:04d}"
        n = int("".join(sorted(s, reverse=True))) - int("".join(sorted(s)))
        steps += 1
    return steps`, gen: '(lambda x: x if len(set(f"{x:04d}")) > 1 else 1234)(R.randint(1000, 9999))', ex: ['kaprekar_steps(3524) == 3', 'kaprekar_steps(6174) == 0'] }),
);
