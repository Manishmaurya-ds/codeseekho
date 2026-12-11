// Python › Loops › 6. break, continue, else and pass. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'break-continue',
  title: { en: 'Controlling loops: break, continue, else and pass', hi: 'Loops control karna: break, continue, else aur pass' },
  blocks: [
    { en: `Four keywords give you finer control over loops:

| Keyword | What it does | Typical use |
|---|---|---|
| \`break\` | leaves the loop **immediately** | stop searching once you've found it; quit a menu |
| \`continue\` | skips the rest of **this round** and goes to the next | ignore blank lines, invalid data, unwanted items |
| \`else\` (on a loop) | runs only if the loop finished **without** \`break\` | "searched everything, found nothing" (e.g. prime check) |
| \`pass\` | does nothing; a placeholder where Python needs a statement | an empty loop/if/function you'll fill in later |

\`break\` and \`continue\` work in both \`for\` and \`while\` loops and always affect the **innermost** loop they are in.`,
      hi: `Chaar keywords loops par baareek control dete hain:

| Keyword | Kya karta hai | Aam use |
|---|---|---|
| \`break\` | loop se **turant** bahar | mil jaane par dhoondhna band; menu se quit |
| \`continue\` | **is round** ka baaki hissa chhod kar agle par | khaali lines, galat data, anchahe items ignore |
| \`else\` (loop par) | sirf tab chalta hai jab loop **bina** \`break\` ke poora hua | "sab dhoondh liya, kuch nahi mila" (jaise prime check) |
| \`pass\` | kuch nahi karta; jahan Python ko statement chahiye wahan placeholder | khaali loop/if/function jo baad mein bharoge |

\`break\` aur \`continue\` \`for\` aur \`while\` dono mein chalte hain aur hamesha **sabse andar wale** loop par asar karte hain.` },

    { h: { en: 'break: stop early', hi: 'break: jaldi ruko' } },
    { title: { en: 'Stop at the first match', hi: 'Pehle match par ruko' },
      code: c`readings = [12, 7, -3, 18, -5]
for r in readings:
    print("checking", r)
    if r < 0:
        print("First negative:", r)
        break
print("Loop over")

total = 0
for n in range(1, 100):
    total += n
    if total > 50:
        break
print("Stopped at n =", n, "total =", total)` },
    { how: { en: `- **Lines 2–6** the loop checks 12, 7, then −3: it prints and **breaks**, so 18 and −5 are never checked. Searching a million items and finding the answer at position 3 saves 999,997 checks.
- **Lines 10–13** add 1 + 2 + 3 + ... and stop as soon as the total passes 50 → n = 10, total = 55. After a \`break\`, the loop variable keeps its last value.`,
      hi: `- **Line 2–6** loop 12, 7, phir −3 check karta hai: print karke **break**, isliye 18 aur −5 kabhi check nahi hote. Das lakh items mein jawab position 3 par mile to 999,997 checks bachte hain.
- **Line 10–13** 1 + 2 + 3 + ... jodo aur total 50 paar hote hi ruko → n = 10, total = 55. \`break\` ke baad loop variable apni aakhri value rakhta hai.` } },

    { h: { en: 'while True with break', hi: 'break ke saath while True' } },
    { en: `\`while True:\` looks like an infinite loop, and it would be, except a \`break\` inside ends it. This is the cleanest shape when the exit check is in the **middle** of the body, e.g. "read a command; if it's 'quit', stop; otherwise process it". It avoids writing the \`input()\` line twice.`,
      hi: `\`while True:\` infinite loop jaisa dikhta hai, aur hota bhi, bas andar ka \`break\` use khatam karta hai. Jab exit check body ke **beech** mein ho tab ye sabse saaf shakl hai, jaise "command padho; 'quit' ho to ruko; warna process karo". Isse \`input()\` line do baar likhni nahi padti.` },
    { title: { en: 'A tiny menu', hi: 'Chhota menu' },
      stdin: 'add 5\nadd 7\nshow\nquit',
      code: c`total = 0
while True:
    cmd = input("> ")
    if cmd == "quit":
        print("Bye!")
        break
    elif cmd.startswith("add "):
        total += int(cmd[4:])
    elif cmd == "show":
        print("Total is", total)
    else:
        print("Unknown command")` },
    { how: { en: `- The Input box holds four commands. "add 5" and "add 7" update the total, "show" prints 12, and "quit" prints Bye! and breaks out.
- Every chatbot, game loop and command-line app has this structure at its core.`,
      hi: `- Input box mein chaar commands hain. "add 5" aur "add 7" total badhate hain, "show" 12 print karta hai, aur "quit" Bye! print karke bahar nikalta hai.
- Har chatbot, game loop aur command-line app ke dil mein yahi dhaancha hai.` } },

    { h: { en: 'continue: skip this round', hi: 'continue: ye round chhodo' } },
    { title: { en: 'Skipping unwanted items', hi: 'Anchahe items chhodna' },
      code: c`for n in range(1, 11):
    if n % 3 == 0:
        continue
    print(n, end=" ")
print()

lines = ["Asha,91", "", "# comment", "Ravi,78", "   "]
for line in lines:
    if line.strip() == "" or line.startswith("#"):
        continue
    name, mark = line.split(",")
    print(name, "->", mark)` },
    { how: { en: `- **Lines 1–4** multiples of 3 hit \`continue\`, so the \`print\` below is skipped for them → 1 2 4 5 7 8 10.
- **Lines 7–12** a typical data-cleaning loop: skip blank lines and comments **first**, so the rest of the body only deals with good lines. This "guard and continue" style keeps code flat instead of deeply nested \`if\`s.`,
      hi: `- **Line 1–4** 3 ke multiples \`continue\` par pahunchte hain, isliye unke liye neeche wala \`print\` chhoot jaata hai → 1 2 4 5 7 8 10.
- **Line 7–12** aam data-cleaning loop: khaali lines aur comments **pehle** chhodo, taaki baaki body sirf acchi lines sambhale. Ye "guard aur continue" style code ko gehre nested \`if\` ki jagah seedha rakhta hai.` } },
    { warn: { en: `In a \`while\` loop, make sure the update happens **before** \`continue\`, otherwise the update is skipped and you get an infinite loop.`,
      hi: `\`while\` loop mein dhyaan rakho ki update \`continue\` se **pehle** ho, warna update chhoot jaata hai aur infinite loop ban jaata hai.` } },

    { h: { en: 'The loop else', hi: 'Loop ka else' } },
    { en: `A \`for\` or \`while\` loop can have an \`else\` block. It runs when the loop ends **normally** (the sequence ran out or the condition became False), and is **skipped** if the loop ended with \`break\`. Read it as "**no break**". It replaces the "found flag" pattern in search loops.`,
      hi: `\`for\` ya \`while\` loop ka \`else\` block ho sakta hai. Ye tab chalta hai jab loop **normal** tareeke se khatam ho (sequence khatam ya condition False), aur **chhoot** jaata hai agar loop \`break\` se khatam hua. Ise "**break nahi hua**" padho. Ye search loops mein "found flag" pattern ki jagah leta hai.` },
    { title: { en: 'Is it prime?', hi: 'Kya ye prime hai?' },
      code: c`n = 97
for d in range(2, int(n ** 0.5) + 1):
    if n % d == 0:
        print(n, "is not prime; divisible by", d)
        break
else:
    print(n, "is prime")

primes = []
for num in range(2, 30):
    for d in range(2, int(num ** 0.5) + 1):
        if num % d == 0:
            break
    else:
        primes.append(num)
print(primes)` },
    { how: { en: `- **Line 2** a divisor (if any) must appear at or below √n, so we only test up to \`int(n ** 0.5)\`: for 97 that's 2..9, not 2..96.
- **Lines 3–5** a divisor means "not prime" and we break.
- **Lines 6–7** the \`else\` lines up with \`for\` (not with \`if\`!). It runs only if no divisor was found → 97 is prime.
- **Lines 10–15** the same test inside another loop. The \`break\` leaves only the **inner** loop; the outer one continues with the next number → [2, 3, 5, 7, 11, 13, 17, 19, 23, 29].`,
      hi: `- **Line 2** divisor (agar ho) √n ya usse neeche hoga, isliye sirf \`int(n ** 0.5)\` tak test karte hain: 97 ke liye 2..9, 2..96 nahi.
- **Line 3–5** divisor mila matlab "prime nahi" aur break.
- **Line 6–7** \`else\` \`for\` ke seedh mein hai (\`if\` ke nahi!). Sirf tab chalta hai jab koi divisor na mile → 97 prime hai.
- **Line 10–15** wahi test ek aur loop ke andar. \`break\` sirf **andar** wale loop se nikalta hai; bahar wala agle number ke saath chalta rehta hai → [2, 3, 5, 7, 11, 13, 17, 19, 23, 29].` } },

    { h: { en: 'pass and a note on any() / all()', hi: 'pass aur any() / all() par note' } },
    { en: `- \`pass\` is an empty statement. Python doesn't allow an empty block, so \`pass\` holds the place: \`for item in data: pass  # TODO\`.
- For simple "is there any..." / "are all..." questions, Python has \`any()\` and \`all()\`, which stop early just like a loop with \`break\`: \`any(x < 0 for x in nums)\`, \`all(m >= 33 for m in marks)\`. The \`x < 0 for x in nums\` part is a *generator expression*, covered with comprehensions later.`,
      hi: `- \`pass\` khaali statement hai. Python khaali block allow nahi karta, isliye \`pass\` jagah rakhta hai: \`for item in data: pass  # TODO\`.
- Saade "kya koi..." / "kya sab..." sawaalon ke liye Python mein \`any()\` aur \`all()\` hain, jo \`break\` wale loop ki tarah jaldi ruk jaate hain: \`any(x < 0 for x in nums)\`, \`all(m >= 33 for m in marks)\`. \`x < 0 for x in nums\` wala hissa *generator expression* hai, comprehensions ke saath aage.` },
    { title: { en: 'pass, any and all', hi: 'pass, any aur all' },
      code: c`for i in range(3):
    pass
print("pass did nothing, i =", i)

marks = [72, 45, 88, 33]
print(any(m < 35 for m in marks), all(m >= 33 for m in marks))` },
    { how: { en: `- **Lines 1–3** the loop runs but does nothing; i ends at 2.
- **Line 6** is any mark below 35? True (33). Did all pass with 33+? True.`,
      hi: `- **Line 1–3** loop chalta hai par kuch nahi karta; i 2 par khatam.
- **Line 6** koi mark 35 se neeche? True (33). Sab 33+ se pass? True.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'for i in range(10):\n    if i == 4:\n        break\n    print(i, end=" ")', answer: '0 1 2 3', out: true, why: { en: 'The loop stops before printing 4.', hi: 'Loop 4 print karne se pehle rukta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'for i in range(6):\n    if i % 2 == 0:\n        continue\n    print(i, end=" ")', answer: '1 3 5', out: true, why: { en: 'Even numbers are skipped.', hi: 'Even numbers chhoote.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'for i in range(3):\n    pass\nelse:\n    print("finished")', answer: 'finished', out: true, why: { en: 'No break, so else runs.', hi: 'break nahi, isliye else chala.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'for i in range(3):\n    if i == 1:\n        break\nelse:\n    print("finished")\nprint(i)', answer: '1', out: true, why: { en: 'break skips the else; i stays 1.', hi: 'break ne else chhudwaaya; i 1 raha.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'n = 0\nwhile True:\n    n += 1\n    if n == 3:\n        break\nprint(n)', answer: '3', out: true, why: { en: 'break ends the while True loop.', hi: 'break while True loop khatam karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'for i in range(1, 3):\n    for j in range(1, 4):\n        if j == 2:\n            break\n        print(i, j, end=" | ")', answer: '1 1 | 2 1 |', out: true, why: { en: 'break leaves only the inner loop.', hi: 'break sirf andar wale loop se nikalta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(any(x > 5 for x in [1, 9, 2]), all(x > 0 for x in [1, -1]))', options: ['True False', 'True True', 'False False', 'False True'], answer: 0, out: true, why: { en: '9 > 5; -1 is not > 0.', hi: '9 > 5; -1 > 0 nahi.' } },
      { q: { en: 'When does the else block of a loop run?', hi: 'Loop ka else block kab chalta hai?' }, options: [{ en: 'when the loop body never runs', hi: 'jab loop body kabhi na chale' }, { en: 'when the loop ends without break', hi: 'jab loop bina break ke khatam ho' }, { en: 'when an error happens', hi: 'jab error aaye' }, { en: 'after every round', hi: 'har round ke baad' }], answer: 1, why: { en: 'Think of it as "no break".', hi: 'Ise "break nahi hua" samjho.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the first number in `nums` that is divisible by 7, then stop. Print `None found` if there is none (use the loop `else`).', hi: '`nums` mein 7 se divisible pehla number print karo, phir ruko. Na ho to `None found` print karo (loop `else` use karo).' }, starter: 'nums = [10, 22, 35, 49, 14]\n',
      test: c`for v in [[10, 22, 35, 49, 14], [1, 2], [7], []]:
    first = next((x for x in v if x % 7 == 0), None)
    assert rerun(nums=v) == (str(first) if first is not None else "None found"), f"For {v}"`, solution: 'nums = [10, 22, 35, 49, 14]\nfor n in nums:\n    if n % 7 == 0:\n        print(n)\n        break\nelse:\n    print("None found")' } },
    { exercise: { task: { en: 'Print `True` if `n` (≥ 2) is prime, otherwise `False`. Test divisors only up to √n and use `break` with the loop `else`.', hi: 'Agar `n` (≥ 2) prime hai to `True`, warna `False` print karo. Divisors sirf √n tak test karo aur `break` ke saath loop `else` use karo.' }, starter: 'n = 97\n',
      test: c`for v in [97, 2, 9, 49, 7919, 1000001, 3]:
    want = str(all(v % d for d in range(2, int(v ** 0.5) + 1)))
    assert rerun(n=v) == want, f"For {v} print {want}"`, solution: 'n = 97\nfor d in range(2, int(n ** 0.5) + 1):\n    if n % d == 0:\n        print(False)\n        break\nelse:\n    print(True)' } },
    { exercise: { task: { en: 'Print all prime numbers from 2 to `n` on one line.', hi: '2 se `n` tak saare prime numbers ek line mein print karo.' }, starter: 'n = 30\n',
      test: c`for v in [30, 2, 50]:
    ps = [x for x in range(2, v + 1) if all(x % d for d in range(2, int(x ** 0.5) + 1))]
    assert rerun(n=v) == " ".join(map(str, ps))`, solution: 'n = 30\nfor num in range(2, n + 1):\n    for d in range(2, int(num ** 0.5) + 1):\n        if num % d == 0:\n            break\n    else:\n        print(num, end=" ")' } },
    { exercise: { task: { en: 'Print the numbers from 1 to `n` on one line, skipping multiples of 3 and 5, using `continue`.', hi: '`continue` se 3 aur 5 ke multiples chhod kar 1 se `n` tak numbers ek line mein print karo.' }, starter: 'n = 20\n',
      test: c`import linecache
assert "continue" in "".join(linecache.getlines("main.py")), "Use continue"
for v in [20, 5, 1]:
    assert rerun(n=v) == " ".join(str(i) for i in range(1, v + 1) if i % 3 and i % 5)`, solution: 'n = 20\nfor i in range(1, n + 1):\n    if i % 3 == 0 or i % 5 == 0:\n        continue\n    print(i, end=" ")' } },
    { exercise: { task: { en: 'Print `text` with all vowels removed, using a loop with `continue`.', hi: '`continue` wale loop se `text` ko saare vowels hata kar print karo.' }, starter: 'text = "Programming is fun"\n',
      test: c`import linecache
assert "continue" in "".join(linecache.getlines("main.py")), "Use continue"
for v in ["Programming is fun", "AEIOU x", "xyz"]:
    assert rerun(text=v) == "".join(ch for ch in v if ch.lower() not in "aeiou").strip()`, solution: 'text = "Programming is fun"\nresult = ""\nfor ch in text:\n    if ch.lower() in "aeiou":\n        continue\n    result += ch\nprint(result)' } },
    { exercise: { task: { en: 'Add up the numbers in `values` but **ignore** negative numbers (`continue`) and **stop** completely at the first `0` (`break`). Print the total.', hi: '`values` ke numbers jodo par negative numbers **ignore** karo (`continue`) aur pehle `0` par poori tarah **ruk** jao (`break`). Total print karo.' }, starter: 'values = [5, -2, 8, -1, 0, 100]\n',
      test: c`for v in [[5, -2, 8, -1, 0, 100], [1, 2, 3], [0, 9], [-5, -5]]:
    t = 0
    for x in v:
        if x == 0:
            break
        if x < 0:
            continue
        t += x
    assert rerun(values=v) == str(t), f"For {v}"`, solution: 'values = [5, -2, 8, -1, 0, 100]\ntotal = 0\nfor x in values:\n    if x == 0:\n        break\n    if x < 0:\n        continue\n    total += x\nprint(total)' } },
    { exercise: { task: { en: 'Print the letter of `s` whose **second** appearance comes first ([LeetCode 2351](https://leetcode.com/problems/first-letter-to-appear-twice/)). Build up a string of seen characters and `break` when you see one again.', hi: '`s` ka wo character print karo jiski **doosri** occurrence sabse pehle aati hai ([LeetCode 2351](https://leetcode.com/problems/first-letter-to-appear-twice/)). Dekhe hue characters ki string banao aur dobara milte hi `break` karo.' }, starter: 's = "abccbaacz"\n',
      test: c`for v in ["abccbaacz", "abcdd", "aa"]:
    seen = ""
    for ch in v:
        if ch in seen:
            ans = ch
            break
        seen += ch
    assert rerun(s=v) == ans`, solution: 's = "abccbaacz"\nseen = ""\nfor ch in s:\n    if ch in seen:\n        print(ch)\n        break\n    seen += ch' } },
    { exercise: { task: { en: 'Using `while True` and `break`, read numbers with `input()` until the user types `done`, then print the largest number entered.', hi: '`while True` aur `break` se `input()` se numbers tab tak padho jab tak user `done` type na kare, phir sabse bada number print karo.' }, starter: '', stdin: '4\n17\n9\ndone',
      test: c`for vals in [[4, 17, 9], [-3, -1], [5]]:
    assert rerun(_input=[str(x) for x in vals] + ["done"]) == str(max(vals))`, solution: 'largest = None\nwhile True:\n    text = input()\n    if text == "done":\n        break\n    n = int(text)\n    if largest is None or n > largest:\n        largest = n\nprint(largest)' } },
    { exercise: { task: { en: 'A user has 3 attempts to enter the password `python123`. Read attempts with `input()`; print `Access granted` and stop on success, or `Wrong` after a failure; after 3 failures print `Account locked`. Use `for` + `break` + `else`.', hi: 'User ke paas password `python123` daalne ke 3 mauke hain. `input()` se koshishein padho; sahi hone par `Access granted` print karke ruko, galat par `Wrong`; 3 galat ke baad `Account locked`. `for` + `break` + `else` use karo.' }, starter: '', stdin: 'abc\npython123',
      test: c`for tries, want in [(["abc", "python123"], "Wrong\nAccess granted"), (["python123"], "Access granted"), (["a", "b", "c"], "Wrong\nWrong\nWrong\nAccount locked")]:
    assert rerun(_input=tries) == want`, solution: 'for attempt in range(3):\n    if input() == "python123":\n        print("Access granted")\n        break\n    print("Wrong")\nelse:\n    print("Account locked")' } },
    { exercise: { task: { en: '[LeetCode 1550](https://leetcode.com/problems/three-consecutive-odds/): print `True` if `arr` has three odd numbers in a row, otherwise `False`. Stop as soon as you find them.', hi: '[LeetCode 1550](https://leetcode.com/problems/three-consecutive-odds/): agar `arr` mein lagaatar teen odd numbers hain to `True`, warna `False`. Milte hi ruko.' }, starter: 'arr = [1, 2, 34, 3, 4, 5, 7, 23, 12]\n',
      test: c`for v in [[1, 2, 34, 3, 4, 5, 7, 23, 12], [2, 6, 4, 1], [1, 3, 5], [1, 1]]:
    want = str(any(v[i] % 2 and v[i + 1] % 2 and v[i + 2] % 2 for i in range(len(v) - 2)))
    assert rerun(arr=v) == want, f"For {v}"`, solution: 'arr = [1, 2, 34, 3, 4, 5, 7, 23, 12]\nrun = 0\nfor x in arr:\n    if x % 2 == 1:\n        run += 1\n        if run == 3:\n            print(True)\n            break\n    else:\n        run = 0\nelse:\n    print(False)' } },
    { exercise: { task: { en: '[LeetCode 2108](https://leetcode.com/problems/find-first-palindromic-string-in-the-array/): print the first word in `words` that is a palindrome, or an empty line if there is none.', hi: '[LeetCode 2108](https://leetcode.com/problems/find-first-palindromic-string-in-the-array/): `words` mein pehla palindrome shabd print karo, na ho to khaali line.' }, starter: 'words = ["abc", "car", "ada", "racecar", "cool"]\n',
      test: c`for v in [["abc", "car", "ada", "racecar", "cool"], ["notapalindrome", "racecar"], ["def", "ghi"]]:
    ans = next((w for w in v if w == w[::-1]), "")
    assert rerun(words=v) == ans`, solution: 'words = ["abc", "car", "ada", "racecar", "cool"]\nfor w in words:\n    if w == w[::-1]:\n        print(w)\n        break\nelse:\n    print("")' } },
    { exercise: { task: { en: 'Print the smallest number greater than `n` that is divisible by both 6 and 8, using `while True` and `break`.', hi: '`while True` aur `break` se `n` se bada sabse chhota number print karo jo 6 aur 8 dono se divisible ho.' }, starter: 'n = 50\n',
      test: c`for v in [50, 0, 48, 100]:
    x = v + 1
    while x % 24:
        x += 1
    assert rerun(n=v) == str(x)`, solution: 'n = 50\nx = n + 1\nwhile True:\n    if x % 6 == 0 and x % 8 == 0:\n        break\n    x += 1\nprint(x)' } },
    { exercise: { task: { en: 'Print each line of `data` that is not blank and does not start with `#`, stripped of spaces. Use `continue`.', hi: '`data` ki har wo line jo khaali na ho aur `#` se shuru na ho, spaces hata kar print karo. `continue` use karo.' }, starter: 'data = ["Asha,91", "", "# header", "  Ravi,78  ", "   "]\n',
      test: c`for v in [["Asha,91", "", "# header", "  Ravi,78  ", "   "], ["#x"], ["a", "b"]]:
    assert rerun(data=v) == "\n".join(l.strip() for l in v if l.strip() and not l.startswith("#"))`, solution: 'data = ["Asha,91", "", "# header", "  Ravi,78  ", "   "]\nfor line in data:\n    if line.strip() == "" or line.startswith("#"):\n        continue\n    print(line.strip())' } },
    { exercise: { task: { en: 'Find the first pair of positions `i < j` in `nums` whose values add up to `target`, print `i j` and stop **both** loops. Print `No pair` if none. (Hint: use a flag to break the outer loop too.)', hi: '`nums` mein positions `i < j` ki pehli jodi dhoondho jinki values ka jod `target` ho, `i j` print karo aur **dono** loops roko. Na ho to `No pair`. (Hint: bahar wala loop bhi todne ke liye flag use karo.)' }, starter: 'nums = [3, 8, 4, 5, 1]\ntarget = 9\n',
      test: c`for nums, t in [([3, 8, 4, 5, 1], 9), ([1, 2], 7), ([5, 4, 4], 8)]:
    ans = next((f"{i} {j}" for i in range(len(nums)) for j in range(i + 1, len(nums)) if nums[i] + nums[j] == t), "No pair")
    assert rerun(nums=nums, target=t) == ans`, solution: 'nums = [3, 8, 4, 5, 1]\ntarget = 9\nfound = False\nfor i in range(len(nums)):\n    for j in range(i + 1, len(nums)):\n        if nums[i] + nums[j] == target:\n            print(i, j)\n            found = True\n            break\n    if found:\n        break\nif not found:\n    print("No pair")' } },
    { exercise: { task: { en: 'Use `any()` to print `True` if any word in `words` starts with a capital letter, and on the next line use `all()` to print `True` if every word is longer than 2 letters.', hi: '`any()` se `True` print karo agar `words` mein koi shabd capital letter se shuru ho, aur agli line mein `all()` se `True` agar har shabd 2 letters se lamba ho.' }, starter: 'words = ["data", "Science", "is", "fun"]\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "any(" in src and "all(" in src, "Use any() and all()"
for v in [["data", "Science", "is", "fun"], ["abc", "def"], ["Xyz"]]:
    assert rerun(words=v) == f"{any(w[0].isupper() for w in v)}\n{all(len(w) > 2 for w in v)}"`, solution: 'words = ["data", "Science", "is", "fun"]\nprint(any(w[0].isupper() for w in words))\nprint(all(len(w) > 2 for w in words))' } },
    { exercise: { task: { en: 'Number guessing: the secret is `secret`. Read guesses with `input()`; print `Too low` or `Too high` for wrong guesses, and `Correct in N tries` when right (then stop).', hi: 'Number guessing: secret `secret` hai. `input()` se guesses padho; galat par `Too low` ya `Too high`, aur sahi par `Correct in N tries` print karo (phir ruko).' }, starter: 'secret = 42\n', stdin: '50\n25\n42',
      test: c`for guesses in [[50, 25, 42], [42], [1, 100, 43, 41, 42]]:
    out = []
    for k, g in enumerate(guesses, 1):
        if g < 42:
            out.append("Too low")
        elif g > 42:
            out.append("Too high")
        else:
            out.append(f"Correct in {k} tries")
            break
    assert rerun(_input=[str(g) for g in guesses]) == "\n".join(out)`, solution: 'secret = 42\ntries = 0\nwhile True:\n    guess = int(input())\n    tries += 1\n    if guess < secret:\n        print("Too low")\n    elif guess > secret:\n        print("Too high")\n    else:\n        print(f"Correct in {tries} tries")\n        break' } },
  ],
};
