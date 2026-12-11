// Python › Loops › 2. Loop patterns: accumulate, count, max/min, search, build. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'loop-patterns',
  title: { en: 'Loop patterns: total, count, maximum, search, build', hi: 'Loop patterns: total, count, maximum, search, build' },
  blocks: [
    { en: `Most loops you'll ever write follow one of a handful of **patterns**. Once you recognise them, new problems become "which pattern is this?". Every pattern has the same three parts:

1. **Before the loop:** create a variable with a starting value (\`total = 0\`, \`count = 0\`, \`best = first item\`, \`found = False\`, \`result = ""\`, \`items = []\`).
2. **Inside the loop:** update it using the current item.
3. **After the loop:** use the final value (print it, return it).

| Pattern | Start | Update | Example |
|---|---|---|---|
| Total (accumulate) | \`total = 0\` | \`total += x\` | sum of marks |
| Product | \`p = 1\` | \`p *= x\` | factorial |
| Count | \`count = 0\` | \`if cond: count += 1\` | how many failed |
| Maximum / minimum | \`best = first\` | \`if x > best: best = x\` | top score |
| Search (flag) | \`found = False\` | \`if match: found = True\` | is there a negative? |
| Build a string | \`s = ""\` | \`s += piece\` | reverse, filter letters |
| Build a list | \`items = []\` | \`items.append(x)\` | collect passing marks |

These are exactly what \`sum()\`, \`max()\`, \`min()\`, \`len()\`, \`any()\` do inside. Writing them yourself teaches you how to handle the cases the built-ins can't (e.g. "maximum of only the even numbers" or "position of the maximum").`,
      hi: `Aap jo bhi loops likhoge unme se zyadatar kuch gine-chune **patterns** mein se ek hote hain. Inhe pehchaan lo to naye problems "ye kaunsa pattern hai?" ban jaate hain. Har pattern ke teen hisse hote hain:

1. **Loop se pehle:** shuruaati value ke saath variable banao (\`total = 0\`, \`count = 0\`, \`best = pehla item\`, \`found = False\`, \`result = ""\`, \`items = []\`).
2. **Loop ke andar:** current item se use update karo.
3. **Loop ke baad:** final value use karo (print, return).

| Pattern | Shuru | Update | Example |
|---|---|---|---|
| Total (jodna) | \`total = 0\` | \`total += x\` | marks ka jod |
| Product | \`p = 1\` | \`p *= x\` | factorial |
| Count | \`count = 0\` | \`if cond: count += 1\` | kitne fail |
| Maximum / minimum | \`best = pehla\` | \`if x > best: best = x\` | top score |
| Search (flag) | \`found = False\` | \`if match: found = True\` | koi negative hai? |
| String banana | \`s = ""\` | \`s += piece\` | ulta, letters filter |
| List banana | \`items = []\` | \`items.append(x)\` | pass marks ikattha |

\`sum()\`, \`max()\`, \`min()\`, \`len()\`, \`any()\` andar yahi karte hain. Khud likhne se wo cases sambhalna aata hai jo built-ins nahi kar sakte (jaise "sirf even numbers ka maximum" ya "maximum ki position").` },

    { h: { en: 'Total and average', hi: 'Total aur average' } },
    { title: { en: 'Adding up marks', hi: 'Marks jodna' },
      code: c`marks = [72, 88, 95, 64, 81]
total = 0
for m in marks:
    total += m
print("Total:", total)
print("Average:", total / len(marks))

running = 0
for m in marks:
    running += m
    print(m, "-> running total", running)` },
    { how: { en: `- **Line 2** start at 0, the "nothing added yet" value.
- **Lines 3–4** each round adds one mark: 0 → 72 → 160 → 255 → 319 → 400.
- **Lines 5–6** after the loop: total 400, average 80.0.
- **Lines 8–11** printing **inside** the loop shows the running total at every step, the way a bank statement shows a balance after each transaction.`,
      hi: `- **Line 2** 0 se shuru, "abhi kuch nahi joda" wali value.
- **Line 3–4** har round ek mark jodta hai: 0 → 72 → 160 → 255 → 319 → 400.
- **Line 5–6** loop ke baad: total 400, average 80.0.
- **Line 8–11** loop ke **andar** print har kadam par running total dikhata hai, jaise bank statement har transaction ke baad balance dikhata hai.` } },

    { h: { en: 'Counting with a condition', hi: 'Condition ke saath ginna' } },
    { title: { en: 'How many passed, how many vowels', hi: 'Kitne pass, kitne vowels' },
      code: c`marks = [72, 28, 95, 31, 81, 33]
passed = 0
failed = 0
for m in marks:
    if m >= 33:
        passed += 1
    else:
        failed += 1
print("Passed:", passed, "Failed:", failed)

text = "Programming is fun"
vowels = 0
for ch in text.lower():
    if ch in "aeiou":
        vowels += 1
print("Vowels:", vowels)` },
    { how: { en: `- **Lines 2–8** two counters; each mark increases exactly one of them → Passed: 4 Failed: 2.
- **Lines 12–15** loop over the lower-cased text; \`ch in "aeiou"\` checks whether the character is one of the five vowels → Vowels: 5. (\`text.count\` can count one thing; a loop can count anything matching a rule.)`,
      hi: `- **Line 2–8** do counters; har mark unme se bilkul ek badhata hai → Passed: 4 Failed: 2.
- **Line 12–15** lower kiye text par loop; \`ch in "aeiou"\` check karta hai ki character paanch vowels mein se hai ya nahi → Vowels: 5. (\`text.count\` ek cheez gin sakta hai; loop niyam se match hone wali kuch bhi gin sakta hai.)` } },

    { h: { en: 'Maximum and minimum by hand', hi: 'Haath se maximum aur minimum' } },
    { en: `Start \`best\` with the **first item** (not 0: if all numbers were negative, 0 would wrongly win). Then compare every item. To remember **where** the best was, keep its index too.`,
      hi: `\`best\` ko **pehle item** se shuru karo (0 se nahi: agar saare numbers negative hote to 0 galti se jeet jaata). Phir har item compare karo. Best **kahan** tha ye yaad rakhne ke liye uska index bhi rakho.` },
    { title: { en: 'Top score and its position', hi: 'Top score aur uski position' },
      code: c`temps = [-5, -2, -9, -1, -7]
highest = temps[0]
lowest = temps[0]
for t in temps:
    if t > highest:
        highest = t
    if t < lowest:
        lowest = t
print("Highest:", highest, "Lowest:", lowest)

names = ["Asha", "Ravi", "Meera", "Kabir"]
scores = [82, 95, 91, 95]
best_i = 0
for i in range(1, len(scores)):
    if scores[i] > scores[best_i]:
        best_i = i
print("Topper:", names[best_i], scores[best_i])` },
    { how: { en: `- **Lines 2–8** with all-negative temperatures, starting from the first item gives the right answer: Highest −1, Lowest −9. Starting from 0 would wrongly say 0.
- **Lines 13–16** track the **index** of the best so far; \`>\` (not \`>=\`) keeps the **first** topper when there is a tie → Topper: Ravi 95.`,
      hi: `- **Line 2–8** saare negative temperatures ke saath, pehle item se shuru karna sahi jawab deta hai: Highest −1, Lowest −9. 0 se shuru karne par galat 0 aata.
- **Line 13–16** ab tak ke best ka **index** rakho; \`>\` (\`>=\` nahi) barabari mein **pehla** topper rakhta hai → Topper: Ravi 95.` } },

    { h: { en: 'Searching with a flag', hi: 'Flag se dhoondhna' } },
    { title: { en: 'Is there any negative number?', hi: 'Kya koi negative number hai?' },
      code: c`readings = [12, 7, -3, 18, 5]
has_negative = False
for r in readings:
    if r < 0:
        has_negative = True
print("Any negative?", has_negative)

password = "secret42"
has_digit = False
has_upper = False
for ch in password:
    if ch.isdigit():
        has_digit = True
    if ch.isupper():
        has_upper = True
print("Digit:", has_digit, "Capital:", has_upper)` },
    { how: { en: `- **Line 2** start by assuming "not found".
- **Lines 3–5** if any reading is negative, flip the flag to True. It never flips back.
- **Lines 8–15** a password strength check with two flags: it contains a digit (True) but no capital letter (False). Remember: \`password.isdigit()\` would ask whether **all** characters are digits; the loop asks whether **any** is. (The next lessons show how \`break\` can stop the search early, and the built-in \`any()\`.)`,
      hi: `- **Line 2** shuru mein maano "nahi mila".
- **Line 3–5** agar koi reading negative ho to flag True kar do. Ye wapas nahi palatta.
- **Line 8–15** do flags se password strength check: digit hai (True) par capital letter nahi (False). Yaad rakho: \`password.isdigit()\` poochhta ki kya **saare** characters digits hain; loop poochhta hai kya **koi** hai. (Agle lessons dikhayenge ki \`break\` search jaldi kaise rokta hai, aur built-in \`any()\`.)` } },

    { h: { en: 'Building strings and lists', hi: 'Strings aur lists banana' } },
    { en: `- Start with \`result = ""\` and add pieces with \`+=\`. Adding each new character to the **front** (\`result = ch + result\`) reverses a string.
- Start with \`items = []\` and add with \`items.append(x)\`, a **list method** that adds one item to the end (lists get a full chapter later).`,
      hi: `- \`result = ""\` se shuru karo aur \`+=\` se tukde jodo. Har naya character **aage** jodne se (\`result = ch + result\`) string ulti ho jaati hai.
- \`items = []\` se shuru karo aur \`items.append(x)\` se jodo, ye ek **list method** hai jo end mein ek item jodta hai (lists ka poora chapter aage).` },
    { title: { en: 'Filtering and reversing', hi: 'Filter aur ulta karna' },
      code: c`text = "R2-D2 & C-3PO!"
letters = ""
digits = ""
for ch in text:
    if ch.isalpha():
        letters += ch
    elif ch.isdigit():
        digits += ch
print(letters, digits)

word = "python"
rev = ""
for ch in word:
    rev = ch + rev
print(rev)

marks = [72, 28, 95, 31, 81]
toppers = []
for m in marks:
    if m >= 80:
        toppers.append(m)
print(toppers, len(toppers))` },
    { how: { en: `- **Lines 1–9** split one messy string into its letters "RDCPO" and digits "223".
- **Lines 11–15** each character is put **in front**: p → yp → typ → htyp → ohtyp → nohtyp.
- **Lines 17–21** collect marks ≥ 80 into a new list → [95, 81] 2.`,
      hi: `- **Line 1–9** ek bikhri string ko uske letters "RDCPO" aur digits "223" mein baanto.
- **Line 11–15** har character **aage** rakha jaata hai: p → yp → typ → htyp → ohtyp → nohtyp.
- **Line 17–21** ≥ 80 wale marks nayi list mein → [95, 81] 2.` } },

    { h: { en: 'Digits of a number', hi: 'Number ke digits' } },
    { title: { en: 'Digit sum two ways', hi: 'Digit sum do tareeke se' },
      code: c`n = 98765
total = 0
for d in str(n):
    total += int(d)
print("Digit sum:", total)

count_even = 0
for d in str(n):
    if int(d) % 2 == 0:
        count_even += 1
print("Even digits:", count_even)` },
    { how: { en: `- **Line 3** turning the number into a string lets you loop over its digits: "9", "8", "7", "6", "5".
- **Line 4** convert each back to int and add → 35.
- **Lines 7–10** count the even digits (8 and 6) → 2. (A purely mathematical way with \`% 10\` and \`// 10\` comes in the while-loop lesson.)`,
      hi: `- **Line 3** number ko string banane se uske digits par loop chal sakta hai: "9", "8", "7", "6", "5".
- **Line 4** har ek ko wapas int banao aur jodo → 35.
- **Line 7–10** even digits (8 aur 6) gino → 2. (\`% 10\` aur \`// 10\` wala shuddh ganit tareeka while-loop lesson mein.)` } },
    { tip: { en: `Common bug: putting the starting value **inside** the loop (\`total = 0\` indented under \`for\`) resets it every round, so you only get the last item. Starting values go **before** the loop.`,
      hi: `Aam bug: shuruaati value loop ke **andar** rakhna (\`total = 0\` \`for\` ke neeche indent) use har round reset kar deta hai, aur sirf aakhri item milta hai. Shuruaati values loop se **pehle** jaati hain.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'nums = [3, 5, 2]\ntotal = 0\nfor n in nums:\n    total += n\nprint(total)', answer: '10', out: true, why: { en: '3 + 5 + 2.', hi: '3 + 5 + 2.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'nums = [3, 5, 2]\nfor n in nums:\n    total = 0\n    total += n\nprint(total)', answer: '2', out: true, why: { en: 'total is reset every round; only the last item survives.', hi: 'total har round reset; sirf aakhri item bachta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'count = 0\nfor ch in "banana":\n    if ch == "a":\n        count += 1\nprint(count)', answer: '3', out: true, why: { en: 'Three a\'s.', hi: 'Teen a.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'p = 1\nfor i in range(1, 5):\n    p *= i\nprint(p)', answer: '24', out: true, why: { en: '1 × 2 × 3 × 4.', hi: '1 × 2 × 3 × 4.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'r = ""\nfor ch in "abc":\n    r = ch + r\nprint(r)', answer: 'cba', out: true, why: { en: 'Each character goes in front.', hi: 'Har character aage jaata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'best = 0\nfor x in [-4, -2, -8]:\n    if x > best:\n        best = x\nprint(best)', answer: '0', out: true, why: { en: 'Starting from 0 is a bug: no item beats it. Start from the first item.', hi: '0 se shuru karna bug hai: koi item use nahi harata. Pehle item se shuru karo.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'out = []\nfor n in range(1, 8):\n    if n % 3 == 0:\n        out.append(n)\nprint(out)', answer: '[3, 6]', out: true, why: { en: 'Multiples of 3 up to 7.', hi: '7 tak 3 ke multiples.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'found = False\nfor w in ["hi", "yo", "ok"]:\n    if w == "yo":\n        found = True\nprint(found)', options: ['True', 'False'], answer: 0, out: true, why: { en: 'The flag flips once and stays True.', hi: 'Flag ek baar palta aur True raha.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = 0\nfor d in str(405):\n    s += int(d)\nprint(s)', answer: '9', out: true, why: { en: '4 + 0 + 5.', hi: '4 + 0 + 5.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the total and the average (2 decimals) of `prices`, on two lines, using a loop (no `sum`).', hi: 'Loop se (`sum` ke bina) `prices` ka total aur average (2 decimal) do lines mein print karo.' }, starter: 'prices = [120, 45.5, 300, 89]\n',
      test: c`import linecache
assert "sum(" not in "".join(linecache.getlines("main.py")), "Add with a loop"
for p in [[120, 45.5, 300, 89], [10], [1, 2]]:
    t = 0
    for x in p:
        t += x
    assert rerun(prices=p) == f"{t}\n{t / len(p):.2f}"`, solution: 'prices = [120, 45.5, 300, 89]\ntotal = 0\nfor p in prices:\n    total += p\nprint(total)\nprint(f"{total / len(prices):.2f}")' } },
    { exercise: { task: { en: 'Count how many numbers in `nums` are negative and print the count.', hi: '`nums` mein kitne numbers negative hain gin kar print karo.' }, starter: 'nums = [4, -2, 0, -7, 9, -1]\n',
      test: c`for v in [[4, -2, 0, -7, 9, -1], [1, 2], [-1]]:
    assert rerun(nums=v) == str(len([x for x in v if x < 0]))`, solution: 'nums = [4, -2, 0, -7, 9, -1]\ncount = 0\nfor n in nums:\n    if n < 0:\n        count += 1\nprint(count)' } },
    { exercise: { task: { en: 'Find the largest number in `nums` **without** `max()` and print it. The list may contain only negatives.', hi: '`max()` **ke bina** `nums` ka sabse bada number dhoondh kar print karo. List mein sirf negatives bhi ho sakte hain.' }, starter: 'nums = [3, 17, 8, 21, 5]\n',
      test: c`import linecache
assert "max(" not in "".join(linecache.getlines("main.py")), "Don't use max()"
for v in [[3, 17, 8, 21, 5], [-5, -2, -9], [7]]:
    assert rerun(nums=v) == str(max(v)), f"For {v}"`, solution: 'nums = [3, 17, 8, 21, 5]\nbest = nums[0]\nfor n in nums:\n    if n > best:\n        best = n\nprint(best)' } },
    { exercise: { task: { en: 'Print the smallest number in `nums` and its index (first one if tied), without `min()`.', hi: '`min()` ke bina `nums` ka sabse chhota number aur uska index (barabari mein pehla) print karo.' }, starter: 'nums = [8, 3, 9, 3, 7]\n',
      test: c`import linecache
assert "min(" not in "".join(linecache.getlines("main.py")), "Don't use min()"
for v in [[8, 3, 9, 3, 7], [5], [-1, -9, 0]]:
    assert rerun(nums=v) == f"{min(v)} {v.index(min(v))}"`, solution: 'nums = [8, 3, 9, 3, 7]\nbest_i = 0\nfor i in range(1, len(nums)):\n    if nums[i] < nums[best_i]:\n        best_i = i\nprint(nums[best_i], best_i)' } },
    { exercise: { task: { en: 'Print the sum of only the **even** numbers in `nums`.', hi: '`nums` ke sirf **even** numbers ka jod print karo.' }, starter: 'nums = [3, 8, 5, 12, 7, 6]\n',
      test: c`for v in [[3, 8, 5, 12, 7, 6], [1, 3], [2, -4]]:
    assert rerun(nums=v) == str(sum(x for x in v if x % 2 == 0))`, solution: 'nums = [3, 8, 5, 12, 7, 6]\ntotal = 0\nfor n in nums:\n    if n % 2 == 0:\n        total += n\nprint(total)' } },
    { exercise: { task: { en: 'Count the vowels in `text` (any case) with a loop.', hi: 'Loop se `text` mein vowels (koi bhi case) gino.' }, starter: 'text = "Artificial Intelligence"\n',
      test: c`for v in ["Artificial Intelligence", "rhythm", "AEIOU"]:
    assert rerun(text=v) == str(sum(1 for ch in v.lower() if ch in "aeiou"))`, solution: 'text = "Artificial Intelligence"\ncount = 0\nfor ch in text.lower():\n    if ch in "aeiou":\n        count += 1\nprint(count)' } },
    { exercise: { task: { en: 'Print `word` reversed by building a new string in a loop (no slicing with `[::-1]`).', hi: 'Loop mein nayi string bana kar `word` ulta print karo (`[::-1]` slicing ke bina).' }, starter: 'word = "python"\n',
      test: c`import linecache
assert "::-1" not in "".join(linecache.getlines("main.py")), "Build the string in a loop"
for v in ["python", "a", "racecar", "ab cd"]:
    assert rerun(word=v) == v[::-1]`, solution: 'word = "python"\nrev = ""\nfor ch in word:\n    rev = ch + rev\nprint(rev)' } },
    { exercise: { task: { en: 'Keep only the letters of `text` (drop digits, spaces and symbols) and print them.', hi: '`text` ke sirf letters rakho (digits, spaces aur symbols hatao) aur print karo.' }, starter: 'text = "R2-D2 & C-3PO!"\n',
      test: c`for v in ["R2-D2 & C-3PO!", "123", "a b c"]:
    assert rerun(text=v) == "".join(ch for ch in v if ch.isalpha())`, solution: 'text = "R2-D2 & C-3PO!"\nletters = ""\nfor ch in text:\n    if ch.isalpha():\n        letters += ch\nprint(letters)' } },
    { exercise: { task: { en: 'Print `True` if `password` contains at least one digit **and** at least one capital letter, otherwise `False`.', hi: 'Agar `password` mein kam se kam ek digit **aur** kam se kam ek capital letter hai to `True`, warna `False`.' }, starter: 'password = "Secret42"\n',
      test: c`for v in ["Secret42", "secret42", "SECRET", "Ab1", ""]:
    want = str(any(c.isdigit() for c in v) and any(c.isupper() for c in v))
    assert rerun(password=v) == want, f"For {v!r} print {want}"`, solution: 'password = "Secret42"\nhas_digit = False\nhas_upper = False\nfor ch in password:\n    if ch.isdigit():\n        has_digit = True\n    if ch.isupper():\n        has_upper = True\nprint(has_digit and has_upper)' } },
    { exercise: { task: { en: 'Make a new list `passed` with the marks that are 33 or more, then print the list and how many there are.', hi: '33 ya usse zyada wale marks ki nayi list `passed` banao, phir list aur unki ginti print karo.' }, starter: 'marks = [72, 28, 95, 31, 81, 33]\n',
      test: c`for v in [[72, 28, 95, 31, 81, 33], [10, 20], [33]]:
    p = [m for m in v if m >= 33]
    assert rerun(marks=v) == f"{p} {len(p)}"`, solution: 'marks = [72, 28, 95, 31, 81, 33]\npassed = []\nfor m in marks:\n    if m >= 33:\n        passed.append(m)\nprint(passed, len(passed))' } },
    { exercise: { task: { en: 'Print the sum of the digits of `n` by looping over `str(n)`.', hi: '`str(n)` par loop karke `n` ke digits ka jod print karo.' }, starter: 'n = 98765\n',
      test: c`for v in [98765, 0, 1001, 9]:
    assert rerun(n=v) == str(sum(int(d) for d in str(v)))`, solution: 'n = 98765\ntotal = 0\nfor d in str(n):\n    total += int(d)\nprint(total)' } },
    { exercise: { task: { en: 'Print the product of all numbers in `nums`.', hi: '`nums` ke saare numbers ka guna print karo.' }, starter: 'nums = [2, 3, 4, 5]\n',
      test: c`import math
for v in [[2, 3, 4, 5], [7], [1, -2, 3], [0, 9]]:
    assert rerun(nums=v) == str(math.prod(v))`, solution: 'nums = [2, 3, 4, 5]\nproduct = 1\nfor n in nums:\n    product *= n\nprint(product)' } },
    { exercise: { task: { en: 'Print the running balance after each transaction in `txns` (positive = deposit, negative = withdrawal), starting from `balance`, one per line.', hi: '`balance` se shuru karke `txns` ke har transaction (positive = jama, negative = nikaasi) ke baad running balance, har line mein ek, print karo.' }, starter: 'balance = 1000\ntxns = [500, -200, -1000, 300]\n',
      test: c`for start, t in [(1000, [500, -200, -1000, 300]), (0, [10]), (50, [-20, -20])]:
    out = []
    b = start
    for x in t:
        b += x
        out.append(str(b))
    assert rerun(balance=start, txns=t) == "\n".join(out)`, solution: 'balance = 1000\ntxns = [500, -200, -1000, 300]\nfor t in txns:\n    balance += t\n    print(balance)' } },
    { exercise: { task: { en: 'Print the longest word in `sentence` (the first one if several have the same length), using a loop over `split()`.', hi: '`split()` par loop karke `sentence` ka sabse lamba shabd print karo (barabar lambai mein pehla).' }, starter: 'sentence = "Python makes data science enjoyable"\n',
      test: c`for v in ["Python makes data science enjoyable", "a bb cc", "one"]:
    best = ""
    for w in v.split():
        if len(w) > len(best):
            best = w
    assert rerun(sentence=v) == best`, solution: 'sentence = "Python makes data science enjoyable"\nlongest = ""\nfor word in sentence.split():\n    if len(word) > len(longest):\n        longest = word\nprint(longest)' } },
    { exercise: { task: { en: 'Count how many words in `sentence` start with a capital letter.', hi: '`sentence` mein kitne shabd capital letter se shuru hote hain gino.' }, starter: 'sentence = "Asha and Ravi went to Delhi with meera"\n',
      test: c`for v in ["Asha and Ravi went to Delhi with meera", "no capitals here", "A B C"]:
    assert rerun(sentence=v) == str(sum(1 for w in v.split() if w[0].isupper()))`, solution: 'sentence = "Asha and Ravi went to Delhi with meera"\ncount = 0\nfor word in sentence.split():\n    if word[0].isupper():\n        count += 1\nprint(count)' } },
    { exercise: { task: { en: 'Print the second largest **different** value in `nums` (all values are not equal). Track `first` and `second` in one loop.', hi: '`nums` mein doosri sabse badi **alag** value print karo (saari values barabar nahi). Ek loop mein `first` aur `second` rakho.' }, starter: 'nums = [12, 45, 7, 45, 30]\n',
      test: c`for v in [[12, 45, 7, 45, 30], [1, 2], [-5, -1, -3], [3, 3, 1]]:
    u = sorted(set(v))
    assert rerun(nums=v) == str(u[-2]), f"For {v}"`, solution: 'nums = [12, 45, 7, 45, 30]\nfirst = nums[0]\nsecond = None\nfor n in nums:\n    if n > first:\n        second = first\n        first = n\n    elif n < first and (second is None or n > second):\n        second = n\nprint(second)' } },
    { exercise: { task: { en: 'Read 5 numbers, one per line, with `input()` inside a loop, and print their total.', hi: 'Loop ke andar `input()` se 5 numbers, har line mein ek, padho aur unka total print karo.' }, starter: '', stdin: '10\n20\n30\n40\n50',
      test: c`for vals in [[10, 20, 30, 40, 50], [1, 1, 1, 1, 1], [-5, 5, 0, 2, 3]]:
    assert rerun(_input=[str(x) for x in vals]) == str(sum(vals))`, solution: 'total = 0\nfor _ in range(5):\n    total += int(input())\nprint(total)' } },
  ],
};
