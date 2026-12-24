// DSA › Chapter 0 › Python OPPE pattern, section 1: short functions.
// All problems are original, written for CodeSeekho; only the kind of skill follows the usual exam style.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('zero-oppe-quick', '0.19 Python OPPE practice 1: quick functions', '0.19 Python OPPE practice 1: chhote functions',
  p(`The next four parts train the style of a **proctored programming exam** such as the Python OPPE of the IITM BS degree. The questions are our own, but the skills are the ones that come up again and again.

A typical set has about seven tasks in three groups:

| Group | What you get | Time to plan |
|---|---|---|
| **1. Quick functions** (this part) | 3 tiny functions: a condition, a digit trick, a slice | 5 minutes each |
| **2. Medium tasks** (0.20) | 2 functions with a loop, dict or text | 15 minutes each |
| **3. Long tasks** (0.21, 0.22) | 1 data analysis with several questions, 1 pattern or text output | 25 minutes each |

**Rules that save marks**

1. Read whether you must **return** or **print**. That's the number one reason for zero marks.
2. Copy function names and output texts exactly, letter by letter.
3. Solve the quick ones first. Marks are marks.
4. Test with the odd cases: empty, one item, negative, equal values.
5. If a task has several parts, submit what works. Partial marks count in many exams.`,
    `Agle chaar parts **proctored programming exam** ke style ki training hain, jaise IITM BS degree ka Python OPPE. Sawaal hamare apne hain, par skills wahi hain jo baar-baar aati hain.

Aam taur par ek set mein teen groups mein lagbhag saat kaam hote hain:

| Group | Kya milta hai | Sochne ka samay |
|---|---|---|
| **1. Chhote functions** (ye part) | 3 chhote functions: condition, digit trick, slice | 5 minute har ek |
| **2. Medium kaam** (0.20) | 2 functions loop, dict ya text ke saath | 15 minute har ek |
| **3. Lambe kaam** (0.21, 0.22) | 1 data analysis kai sawaalon ke saath, 1 pattern ya text output | 25 minute har ek |

**Marks bachane wale rules**

1. Padho ki **return** karna hai ya **print**. Zero marks ki sabse badi wajah yahi hai.
2. Function ke naam aur output text bilkul waise hi likho, letter by letter.
3. Pehle chhote wale karo. Marks marks hain.
4. Ajeeb cases test karo: khaali, ek item, negative, barabar values.
5. Kaam ke kai hisse hon to jo chale wo submit karo. Kai exams mein partial marks milte hain.`),
  h('Three solved examples', 'Teen hal kiye examples'),
  ex('Condition, digit trick, slice', 'Condition, digit trick, slice', c`# 1. "Return True if n is a two-digit number whose digits differ by more than 3."
def wide_digits(n):
    return 10 <= n <= 99 and abs(n // 10 - n % 10) > 3

# 2. "n may be negative. Double its last digit, keep the sign."
def last_doubled(n):
    sign = -1 if n < 0 else 1
    return sign * (abs(n) % 10 * 2)

# 3. "Exchange the two halves of a list; with odd length the middle item stays."
def swap_halves(a):
    k = len(a) // 2
    middle = a[k:len(a) - k]          # empty for even length, one item for odd
    return a[len(a) - k:] + middle + a[:k]

print(wide_digits(27), wide_digits(56), wide_digits(127))
print(last_doubled(-47), last_doubled(12))
print(swap_halves([1, 2, 3, 4]), swap_halves([1, 2, 3, 4, 5]))`,
    `- **1.** Turn the sentence into a condition piece by piece: "two-digit" → \`10 <= n <= 99\`, "digits differ by more than 3" → \`abs(tens - ones) > 3\`. A comparison is already True or False, so return it directly.
- **2.** In Python \`-47 % 10\` is 3, not 7! For digit tasks with negative numbers always work with \`abs(n)\` and put the sign back at the end.
- **3.** For halves, calculate \`k = len(a) // 2\` once and name the pieces. Then check with an even **and** an odd length.`,
    `- **1.** Sentence ko tukda-tukda condition mein badlo: "two-digit" → \`10 <= n <= 99\`, "digits ka fark 3 se zyada" → \`abs(tens - ones) > 3\`. Comparison pehle se True ya False hai, seedha return karo.
- **2.** Python mein \`-47 % 10\` 3 hai, 7 nahi! Negative numbers wale digit kaam mein hamesha \`abs(n)\` ke saath kaam karo aur ant mein sign wapas lagao.
- **3.** Aadhe hisson ke liye \`k = len(a) // 2\` ek baar nikaalo aur tukdon ko naam do. Phir even **aur** odd length dono se check karo.`),
  quiz(
    out('print(-47 % 10, abs(-47) % 10)', '3 7', 'The remainder of a negative number is not its last digit.', 'Negative number ka remainder uska aakhri digit nahi hai.'),
    mcq('The task says "print the result". Your function returns it. What happens in the exam?', 'Task kehta hai "result print karo". Tumhara function return karta hai. Exam mein kya hoga?', [['Usually wrong: nothing is printed', 'Aam taur par galat: kuch print nahi hota'], ['It is the same thing', 'Ek hi baat hai'], ['It is faster', 'Ye tez hai']], 0, 'Follow the word used in the task.', 'Task mein jo word likha hai wahi karo.'),
    out('a = [1, 2, 3]\nk = len(a) // 2\nprint(a[k:len(a) - k])', '[2]', 'k is 1, so the slice is a[1:2].', 'k 1 hai, isliye slice a[1:2].'),
  ),

  h('Numbers and conditions', 'Numbers aur conditions'),
  fn({ en: '`n` has exactly five digits and may be negative. Return (first digit × last digit) − middle digit, with the sign of n put in front of the result.', hi: '`n` mein theek paanch digits hain aur negative ho sakta hai. (Pehla digit × aakhri digit) − beech ka digit return karo, aur result ke aage n ka sign lagao.', sig: 'outer_minus_middle(n)', one: true, sol: c`def outer_minus_middle(n):
    m = abs(n)
    result = (m // 10000) * (m % 10) - m // 100 % 10
    return -result if n < 0 else result`, gen: 'R.choice([1, -1]) * R.randint(10000, 99999)', ex: ['outer_minus_middle(42713) == 5', 'outer_minus_middle(-42713) == -5'] }),
  fn({ en: 'Return `True` if every digit of `n` ≥ 10 is **at least 2 larger** than the digit before it (for example 1469: 1 → 4 → 6 → 9).', hi: '`n` ≥ 10 ka har digit apne pehle wale se **kam se kam 2 bada** ho to `True` (jaise 1469: 1 → 4 → 6 → 9).', sig: 'steep_number(n)', one: true, sol: c`def steep_number(n):
    s = str(n)
    return all(int(s[i]) - int(s[i - 1]) >= 2 for i in range(1, len(s)))`, gen: 'R.choice([R.randint(10, 9999), int("".join(sorted(R.sample("13579", R.randint(2, 4)))))])', ex: ['steep_number(1469) == True', 'steep_number(1245) == False'] }),
  fn({ en: 'Return the multiple of `k` (k > 0) that is nearest to `n` ≥ 0. If two are equally near, the **larger** one.', hi: '`n` ≥ 0 ke sabse paas wala `k` (k > 0) ka multiple return karo. Do barabar paas hon to **bada** wala.', sig: 'nearest_multiple(n, k)', sol: c`def nearest_multiple(n, k):
    low = n // k * k
    high = low + k
    return low if n - low < high - n else high`, gen: '(R.randint(0, 200), R.randint(1, 20))', ex: ['nearest_multiple(17, 5) == 15', 'nearest_multiple(15, 10) == 20', 'nearest_multiple(20, 5) == 20'] }),
  fn({ en: 'Is `d` a divisor of **exactly one** of the numbers a and b? (d > 0)', hi: 'Kya `d` a aur b mein se **theek ek** ko divide karta hai? (d > 0)', sig: 'divides_exactly_one(d, a, b)', sol: c`def divides_exactly_one(d, a, b):
    return (a % d == 0) != (b % d == 0)`, gen: '(R.randint(1, 6), R.randint(0, 40), R.randint(0, 40))', ex: ['divides_exactly_one(4, 12, 18) == True', 'divides_exactly_one(2, 12, 18) == False'] }),
  fn({ en: 'The digits of the 3-digit number `n` are taken as side lengths. Return `True` if they form a **right triangle** (a² + b² = c²) in some order, without a side 0.', hi: '3-digit number `n` ke digits ko sides maano. Kisi bhi kram mein **right triangle** (a² + b² = c²) banta ho to `True`, side 0 nahi.', sig: 'digit_triangle(n)', one: true, sol: c`def digit_triangle(n):
    a, b, c = sorted([n // 100, n // 10 % 10, n % 10])
    return a > 0 and a * a + b * b == c * c`, gen: 'R.choice([345, 543, 453, R.randint(100, 999), 505])', ex: ['digit_triangle(453) == True', 'digit_triangle(123) == False', 'digit_triangle(505) == False'] }),
  fn({ en: 'A number with an even number of digits is **balanced** if the digits of its first half and of its second half have the same sum (4325: 4 + 3 = 2 + 5, yes; 5223: 5 + 2 ≠ 2 + 3, no). With an odd number of digits return `False`.', hi: 'Even digits wala number **balanced** hai agar pehle aadhe aur doosre aadhe ke digits ka jod barabar ho (4325: 4 + 3 = 2 + 5, haan; 5223: 5 + 2 ≠ 2 + 3, nahi). Odd digits hon to `False`.', sig: 'balanced_number(n)', one: true, sol: c`def balanced_number(n):
    s = str(n)
    if len(s) % 2 == 1:
        return False
    half = len(s) // 2
    return sum(map(int, s[:half])) == sum(map(int, s[half:]))`, gen: 'R.choice([4325, 77, 1010, R.randint(1, 9999), R.randint(1000, 9999)])', ex: ['balanced_number(4325) == True', 'balanced_number(5223) == False', 'balanced_number(121) == False'] }),
  fn({ en: 'Is `n` ≥ 1 divisible by the number made of its **last two digits**? (7 has the tail 7; if the tail is 0, return `False`.)', hi: 'Kya `n` ≥ 1 apne **aakhri do digits** se bane number se divide hota hai? (7 ka tail 7 hai; tail 0 ho to `False`.)', sig: 'divisible_by_tail(n)', one: true, sol: c`def divisible_by_tail(n):
    tail = n % 100
    return tail != 0 and n % tail == 0`, gen: 'R.choice([R.randint(1, 9) * 100, R.randint(1, 5000), R.randint(1, 60) * 100 + R.choice([5, 10, 20, 25, 50])])', ex: ['divisible_by_tail(1225) == True', 'divisible_by_tail(300) == False'] }),
  fn({ en: 'The line y = m·x + b. Return `"above"`, `"below"` or `"on"` for the point (x, y).', hi: 'Line y = m·x + b. Point (x, y) ke liye `"above"`, `"below"` ya `"on"` return karo.', sig: 'side_of_line(m, b, x, y)', sol: c`def side_of_line(m, b, x, y):
    on_line = m * x + b
    if y > on_line:
        return "above"
    if y < on_line:
        return "below"
    return "on"`, gen: '(R.randint(-3, 3), R.randint(-3, 3), R.randint(-3, 3), R.randint(-6, 6))', ex: ['side_of_line(2, 1, 3, 7) == "on"', 'side_of_line(1, 0, 2, 5) == "above"'] }),
  fn({ en: 'Roller coaster: allowed if the height is at least 140 cm, or at least 120 cm **together with an adult**. Nobody under 8 years may ride, whatever the height. Return `True` or `False`.', hi: 'Roller coaster: height kam se kam 140 cm ho, ya kam se kam 120 cm **aur saath mein bada** ho to allowed. 8 saal se kam wale nahi, height kuch bhi ho. `True` ya `False` return karo.', sig: 'may_ride(age, height, with_adult)', sol: c`def may_ride(age, height, with_adult):
    if age < 8:
        return False
    return height >= 140 or (height >= 120 and with_adult)`, gen: '(R.randint(5, 12), R.choice([110, 119, 120, 130, 139, 140, 150]), R.choice([True, False]))', ex: ['may_ride(10, 130, True) == True', 'may_ride(10, 130, False) == False', 'may_ride(7, 150, True) == False'] }),
  fn({ en: 'A train has `free` seats and a group asks for `ask` seats. Return `"confirmed"` if all fit, `"waiting"` if there is no free seat at all, and otherwise `"partly N"` with the number of seats they get.', hi: 'Train mein `free` seats hain aur group `ask` seats maangta hai. Sab aa jaayen to `"confirmed"`, ek bhi seat khaali na ho to `"waiting"`, warna `"partly N"` jahan N milne wali seats.', sig: 'booking_status(free, ask)', sol: c`def booking_status(free, ask):
    if ask <= free:
        return "confirmed"
    if free == 0:
        return "waiting"
    return f"partly {free}"`, gen: '(R.randint(0, 5), R.randint(1, 7))', ex: ['booking_status(2, 4) == "partly 2"', 'booking_status(0, 1) == "waiting"'] }),
  fn({ en: 'Times are `"HH:MM"` on a 24-hour clock that goes round and round. Return the smaller distance between them in minutes (`"23:50"` and `"00:10"`: 20).', hi: 'Times 24 ghante ki gol ghadi par `"HH:MM"` hain. Unke beech ki chhoti doori minutes mein return karo (`"23:50"` aur `"00:10"`: 20).', sig: 'time_gap(a, b)', sol: c`def time_gap(a, b):
    def minutes(t):
        h, m = t.split(":")
        return int(h) * 60 + int(m)
    d = abs(minutes(a) - minutes(b))
    return min(d, 24 * 60 - d)`, gen: '(f"{R.randint(0, 23):02d}:{R.randint(0, 59):02d}", f"{R.randint(0, 23):02d}:{R.randint(0, 59):02d}")', ex: ['time_gap("23:50", "00:10") == 20', 'time_gap("09:00", "10:30") == 90'] }),
  fn({ en: 'Water bill: the first 10 units cost 5 rupees each, the next 15 units 8 rupees each, everything above 12 rupees each. If the bill is over 300 rupees, 10% is added. Return the bill.', hi: 'Paani ka bill: pehle 10 units 5 rupaye, agle 15 units 8 rupaye, uske upar 12 rupaye har unit. Bill 300 se zyada ho to 10% aur judta hai. Bill return karo.', sig: 'water_bill(units)', one: true, mode: 'float', sol: c`def water_bill(units):
    bill = min(units, 10) * 5
    if units > 10:
        bill += min(units - 10, 15) * 8
    if units > 25:
        bill += (units - 25) * 12
    if bill > 300:
        bill += bill * 0.10
    return bill`, gen: 'R.randint(0, 60)', ex: ['water_bill(12) == 66', 'water_bill(40) == 385.0'] }),

  h('Texts', 'Texts'),
  fn({ en: 'Does `s` consist of one piece repeated **exactly k times** (k ≥ 1)? `is_echo("ababab", 3)` is `True`, and so is `is_echo("aaaa", 2)`. The empty text: `True`.', hi: 'Kya `s` ek tukda **theek k baar** (k ≥ 1) dohrane se bana hai? `is_echo("ababab", 3)` `True`, `is_echo("aaaa", 2)` bhi. Khaali text: `True`.', sig: 'is_echo(s, k)', sol: c`def is_echo(s, k):
    if len(s) % k != 0:
        return False
    piece = s[:len(s) // k]
    return piece * k == s`, gen: '(lambda t, k: (t * k if R.random() < 0.6 else rand_str(R, R.randint(0, 6), "ab"), k))(rand_str(R, R.randint(0, 3), "ab"), R.randint(1, 4))', ex: ['is_echo("ababab", 3) == True', 'is_echo("ababa", 2) == False'] }),
  fn({ en: 'Code a word of small letters (length ≥ 2): the first letter becomes the **next** one in the alphabet, the last letter the one **before** (z → a, a → z). The middle stays.', hi: 'Chhote letters ke word (length ≥ 2) ko code karo: pehla letter alphabet mein **agla** ban jaaye, aakhri **pichhla** (z → a, a → z). Beech wahi rahe.', sig: 'tilt_ends(word)', one: true, sol: c`def tilt_ends(word):
    first = chr((ord(word[0]) - 97 + 1) % 26 + 97)
    last = chr((ord(word[-1]) - 97 - 1) % 26 + 97)
    return first + word[1:-1] + last`, gen: 'rand_str(R, R.randint(2, 6), "abyzm")', ex: ['tilt_ends("stack") == "ttacj"', 'tilt_ends("za") == "az"'] }),
  fn({ en: 'Does `text` end with `tail`, ignoring capitals, and is `text` **longer** than `tail`?', hi: 'Kya `text` `tail` par khatam hota hai (capital ka fark nahi) aur `text` `tail` se **lamba** hai?', sig: 'true_ending(text, tail)', sol: c`def true_ending(text, tail):
    return len(text) > len(tail) and text.lower().endswith(tail.lower())`, gen: '(lambda s: (s, R.choice([s[-2:].upper(), s, "ab", ""])))(rand_str(R, R.randint(0, 5), "abAB"))', ex: ['true_ending("Notes.PDF", ".pdf") == True', 'true_ending("pdf", "PDF") == False'] }),
  fn({ en: 'Make a user code: the first three letters of `name` in capitals (or all of them if it is shorter), the last two digits of `year`, and the number of vowels in `name`: `user_code("Manish", 2026)` → `"MAN262"`.', hi: 'User code banao: `name` ke pehle teen letters capital mein (chhota ho to sab), `year` ke aakhri do digits, aur `name` mein vowels ki ginti: `user_code("Manish", 2026)` → `"MAN262"`.', sig: 'user_code(name, year)', sol: c`def user_code(name, year):
    vowels = sum(1 for ch in name.lower() if ch in "aeiou")
    return f"{name[:3].upper()}{year % 100:02d}{vowels}"`, gen: '(R.choice(["Asha", "Ravi", "Om", "Uma", "Bina", "Krsh"]), R.randint(1990, 2030))', ex: ['user_code("Manish", 2026) == "MAN262"', 'user_code("Om", 2005) == "OM051"'], hint: ['Two digits, so 2005 must give 05: `:02d`.', 'Do digits, isliye 2005 se 05 aana chahiye: `:02d`.'] }),
  fn({ en: '`b` was made by moving some characters from the front of `a` to its end. Return how many were moved (the smallest number), or −1 if b can\'t be made this way.', hi: '`a` ke aage ke kuch characters ant mein le jaakar `b` bana. Kitne le gaye (sabse kam) return karo, ya aise ban hi na sakta ho to −1.', sig: 'rotation_steps(a, b)', sol: c`def rotation_steps(a, b):
    if len(a) != len(b):
        return -1
    return (a + a).find(b)`, gen: '(lambda s: (lambda k: (s, s[k:] + s[:k] if R.random() < 0.8 else rand_str(R, len(s), "ab")))(R.randint(0, len(s))))(rand_str(R, R.randint(1, 6), "ab"))', ex: ['rotation_steps("abcde", "cdeab") == 2', 'rotation_steps("ab", "aa") == -1'], hint: ['Every rotation of a occurs inside a + a.', 'a ka har rotation a + a ke andar hota hai.'] }),
  fn({ en: 'Capitalise the `k`-th character **counted from the right** (k = 1 is the last). If there is no such character, return the text unchanged.', hi: '**Right se ginkar** `k`-va character capital karo (k = 1 aakhri). Aisa character na ho to text waisa hi return karo.', sig: 'capital_from_right(s, k)', sol: c`def capital_from_right(s, k):
    if k < 1 or k > len(s):
        return s
    i = len(s) - k
    return s[:i] + s[i].upper() + s[i + 1:]`, gen: '(rand_str(R, R.randint(0, 6), "abc"), R.randint(0, 7))', ex: ['capital_from_right("queue", 1) == "queuE"', 'capital_from_right("ab", 5) == "ab"'] }),
  fn({ en: 'Hide an email address: keep the first character of the name and the whole domain, replace the rest of the name by exactly three stars: `"asha.k@site.in"` → `"a***@site.in"`.', hi: 'Email chhupao: naam ka pehla character aur poora domain rakho, naam ka baaki hissa theek teen stars: `"asha.k@site.in"` → `"a***@site.in"`.', sig: 'hide_email(mail)', one: true, sol: c`def hide_email(mail):
    name, domain = mail.split("@")
    return f"{name[0]}***@{domain}"`, gen: 'rand_str(R, R.randint(1, 6), "abc.") + "@" + R.choice(["site.in", "mail.com"])', ex: ['hide_email("asha.k@site.in") == "a***@site.in"'] }),
  fn({ en: 'If the text has at least 2 characters and begins and ends with the **same quotation mark** (`\'` or `"`), return it without these two marks; otherwise unchanged.', hi: 'Text mein kam se kam 2 characters hon aur wo **ek hi quote mark** (`\'` ya `"`) se shuru aur khatam ho to un dono ke bina return karo; warna waisa hi.', sig: 'strip_quotes(s)', one: true, sol: c`def strip_quotes(s):
    if len(s) >= 2 and s[0] == s[-1] and s[0] in "'\"":
        return s[1:-1]
    return s`, gen: 'R.choice(["", "\'", \'"\']) + rand_str(R, R.randint(0, 4), "ab") + R.choice(["", "\'", \'"\'])', ex: ['strip_quotes("\'hi\'") == "hi"', 'strip_quotes("\'") == "\'"', 'strip_quotes("\'hi") == "\'hi"'] }),
  fn({ en: 'Return the pairs from outside to inside: `"stack"` → `["sk", "tc"]` (first + last, second + second last, …). A single middle character is left out.', hi: 'Bahar se andar ki jodiyan return karo: `"stack"` → `["sk", "tc"]` (pehla + aakhri, doosra + aakhri se doosra, …). Akela beech wala chhod do.', sig: 'outer_pairs(s)', one: true, sol: c`def outer_pairs(s):
    return [s[i] + s[-1 - i] for i in range(len(s) // 2)]`, gen: 'rand_str(R, R.randint(0, 8), "abcdef")', ex: ['outer_pairs("stack") == ["sk", "tc"]', 'outer_pairs("a") == []'] }),
  fn({ en: 'Which small letters a–z are **missing** in the text (capitals count as small)? Return them as one string in alphabetical order.', hi: 'Text mein a–z ke kaunse letters **nahi** hain (capital bhi chhota gina jaaye)? Unhe alphabetical kram mein ek string mein return karo.', sig: 'missing_letters(text)', one: true, sol: c`def missing_letters(text):
    text = text.lower()
    return "".join(ch for ch in "abcdefghijklmnopqrstuvwxyz" if ch not in text)`, gen: '"".join(ch for ch in "The quick brown fox jumps over a lazy dog" if R.random() < 0.85)', ex: ['missing_letters("The quick brown fox jumps over a lazy dog") == ""', 'missing_letters("abcdefghijklmnopqrstuvw") == "xyz"'] }),

  h('Lists, tuples and dicts', 'Lists, tuples aur dicts'),
  fn({ en: 'People sit around a round table. Return the name of the person `steps` seats after position `start` (steps may be negative = the other way round, or larger than the table).', hi: 'Log gol table ke chaaron taraf baithe hain. Position `start` se `steps` seats aage wale ka naam return karo (steps negative = ulti taraf, ya table se bada ho sakta hai).', sig: 'at_the_table(names, start, steps)', sol: c`def at_the_table(names, start, steps):
    return names[(start + steps) % len(names)]`, gen: '(lambda n: (list("abcdefgh"[:n]), R.randrange(n), R.randint(-20, 20)))(R.randint(1, 8))', ex: ['at_the_table(["a", "b", "c"], 2, 2) == "b"', 'at_the_table(["a", "b", "c"], 0, -1) == "c"'] }),
  fn({ en: 'Stretch the middle of a tuple with **odd** length: the middle item appears `k` times (k ≥ 0) instead of once.', hi: '**Odd** length ke tuple ka beech kheencho: beech wala item ek ki jagah `k` baar (k ≥ 0) aaye.', sig: 'stretch_middle(t, k)', sol: c`def stretch_middle(t, k):
    m = len(t) // 2
    return t[:m] + (t[m],) * k + t[m + 1:]`, gen: '(tuple(rand_list(R, R.choice([1, 3, 5]))), R.randint(0, 4))', ex: ['stretch_middle((1, 7, 2), 3) == (1, 7, 7, 7, 2)', 'stretch_middle((5,), 0) == ()'] }),
  fn({ en: 'A tuple has even length ≥ 2. Take out its two middle items and put the left one at the very **front** and the right one at the very **end**: `(1, 2, 3, 4)` → `(2, 1, 4, 3)`.', hi: 'Tuple ki length even ≥ 2 hai. Beech ke do items nikaalo; left wala bilkul **aage** aur right wala bilkul **ant** mein: `(1, 2, 3, 4)` → `(2, 1, 4, 3)`.', sig: 'middle_out(t)', one: true, sol: c`def middle_out(t):
    m = len(t) // 2
    return (t[m - 1],) + t[:m - 1] + t[m + 1:] + (t[m],)`, gen: 'tuple(rand_list(R, R.choice([2, 4, 6])))', ex: ['middle_out((1, 2, 3, 4)) == (2, 1, 4, 3)', 'middle_out((8, 9)) == (8, 9)'] }),
  fn({ en: 'Return a new list without the items at the positions `i` and `j` (they may be equal; both exist).', hi: 'Positions `i` aur `j` ke items ke bina nayi list return karo (dono barabar ho sakte hain; dono maujood hain).', sig: 'without_two(a, i, j)', sol: c`def without_two(a, i, j):
    return [x for k, x in enumerate(a) if k != i and k != j]`, gen: '(lambda a: (a, R.randrange(len(a)), R.randrange(len(a))))(rand_list(R, R.randint(1, 7)))', ex: ['without_two([5, 6, 7, 8], 0, 2) == [6, 8]'] }),
  fn({ en: 'Describe a container: return for example `"list of 3"`, `"dict of 2"`, `"empty tuple"`; for anything that is not a list, tuple, dict or set return `"no container"`. Use `isinstance` or `type(x).__name__`.', hi: 'Container batao: jaise `"list of 3"`, `"dict of 2"`, `"empty tuple"` return karo; list, tuple, dict ya set na ho to `"no container"`. `isinstance` ya `type(x).__name__` use karo.', sig: 'container_info(x)', one: true, sol: c`def container_info(x):
    name = type(x).__name__
    if name not in ("list", "tuple", "dict", "set"):
        return "no container"
    if len(x) == 0:
        return "empty " + name
    return f"{name} of {len(x)}"`, cases: '[[1, 2, 3], [], (), (5,), {"a": 1, "b": 2}, {}, {1, 2}, set(), "abc", 7, None]', ex: ['container_info([1, 2, 3]) == "list of 3"', 'container_info("abc") == "no container"'] }),
  fn({ en: '`d` maps names to texts (at least 1 character). Exchange the **last characters** of the texts of `k1` and `k2` and return a new dict.', hi: '`d` naam se text (kam se kam 1 character) deta hai. `k1` aur `k2` ke texts ke **aakhri characters** aapas mein badlo aur naya dict return karo.', sig: 'swap_tails(d, k1, k2)', sol: c`def swap_tails(d, k1, k2):
    out = dict(d)
    a, b = d[k1], d[k2]
    out[k1] = a[:-1] + b[-1]
    out[k2] = b[:-1] + a[-1]
    return out`, gen: '({x: rand_str(R, R.randint(1, 4), "abcd") for x in "pqr"}, *R.sample("pqr", 2))', ex: ['swap_tails({"p": "cat", "q": "dog"}, "p", "q") == {"p": "cag", "q": "dot"}'] }),
  fn({ en: 'If the **two middle items** of an even-length list are both strings, exchange them; otherwise return the list as it is. (Return a new list; odd length: unchanged.)', hi: 'Even length ki list ke **beech ke do items** dono strings hon to unhe badlo; warna list waisi hi return karo. (Nayi list; odd length: waisi hi.)', sig: 'swap_middle_words(a)', one: true, sol: c`def swap_middle_words(a):
    out = a[:]
    n = len(out)
    if n >= 2 and n % 2 == 0:
        i, j = n // 2 - 1, n // 2
        if isinstance(out[i], str) and isinstance(out[j], str):
            out[i], out[j] = out[j], out[i]
    return out`, gen: '[R.choice(["a", "b", "c", 1, 2]) for _ in range(R.randint(0, 6))]', ex: ['swap_middle_words([1, "a", "b", 2]) == [1, "b", "a", 2]', 'swap_middle_words(["a", 5]) == ["a", 5]'] }),
);
