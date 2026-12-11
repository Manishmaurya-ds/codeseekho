// Python › Loops › 1. for loops and range(). Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'for-loops',
  title: { en: 'for loops and range()', hi: 'for loop aur range()' },
  blocks: [
    { en: `A **loop** repeats a block of code. Without loops, printing the numbers 1 to 1000 would take 1000 lines; with a loop it takes two. Loops are behind almost everything computers do at scale: going through every row of a dataset, every pixel of an image, every word in a document, every epoch while training a machine-learning model.

Python's \`for\` loop takes the items of a **sequence** one at a time:

\`\`\`
for item in sequence:
    do something with item
\`\`\`

- The line ends with a **colon**, and the body is **indented** (4 spaces), just like \`if\`.
- \`item\` is a variable you name; on each round (**iteration**) it holds the next item.
- The sequence can be a string (characters), a list, a \`range\` of numbers, and many other things (files, dictionaries...).`,
      hi: `**Loop** code ke ek block ko repeat karta hai. Loop ke bina 1 se 1000 tak numbers print karne mein 1000 lines lagti; loop se do. Computers bade paimaane par jo kuch karte hain uske peeche loops hain: dataset ki har row, image ka har pixel, document ka har shabd, machine-learning model training ka har epoch.

Python ka \`for\` loop ek **sequence** ke items ek-ek karke leta hai:

\`\`\`
for item in sequence:
    item ke saath kuch karo
\`\`\`

- Line **colon** par khatam hoti hai, aur body **indent** hoti hai (4 spaces), bilkul \`if\` ki tarah.
- \`item\` ek variable hai jiska naam aap rakhte ho; har round (**iteration**) mein usme agla item hota hai.
- Sequence string (characters), list, numbers ka \`range\` aur bahut kuch ho sakta hai (files, dictionaries...).` },

    { h: { en: 'Looping over a string or a list', hi: 'String ya list par loop' },
    },
    { title: { en: 'One item per round', hi: 'Har round ek item' },
      code: c`for ch in "Python":
    print(ch)

fruits = ["apple", "mango", "kiwi"]
for fruit in fruits:
    print("I like", fruit)
print("Done!")` },
    { how: { en: `- **Lines 1–2** the loop runs 6 times; \`ch\` is "P", then "y", "t", "h", "o", "n". Each \`print\` puts one letter on its own line.
- **Lines 5–6** the loop runs once per fruit, 3 times.
- **Line 7** is **not indented**, so it is outside the loop and runs once, after the loop finishes.`,
      hi: `- **Line 1–2** loop 6 baar chalta hai; \`ch\` pehle "P", phir "y", "t", "h", "o", "n". Har \`print\` ek letter alag line mein.
- **Line 5–6** har fruit ke liye ek baar, 3 baar.
- **Line 7** **indent nahi** hai, isliye loop ke bahar hai aur loop khatam hone ke baad ek baar chalti hai.` } },

    { h: { en: 'range(): looping over numbers', hi: 'range(): numbers par loop' } },
    { en: `\`range\` produces a sequence of whole numbers without storing them all, so \`range(1_000_000)\` costs almost no memory.

| Call | Numbers | Rule |
|---|---|---|
| \`range(5)\` | 0 1 2 3 4 | start at 0, stop **before** 5 |
| \`range(2, 6)\` | 2 3 4 5 | start at 2, stop before 6 |
| \`range(1, 10, 2)\` | 1 3 5 7 9 | step 2 |
| \`range(10, 0, -1)\` | 10 9 ... 1 | count down (stop before 0) |
| \`range(0, 20, 5)\` | 0 5 10 15 | multiples of 5 |
| \`range(5, 2)\` | (nothing) | start ≥ stop with a positive step |

The stop value is **never included**, exactly like slicing. \`range(n)\` runs **n** times. To count 1 to n inclusive, write \`range(1, n + 1)\`. \`list(range(5))\` shows the numbers as a list.`,
      hi: `\`range\` poore numbers ka sequence banata hai bina sabko store kiye, isliye \`range(1_000_000)\` lagbhag koi memory nahi leta.

| Call | Numbers | Niyam |
|---|---|---|
| \`range(5)\` | 0 1 2 3 4 | 0 se shuru, 5 se **pehle** ruko |
| \`range(2, 6)\` | 2 3 4 5 | 2 se shuru, 6 se pehle ruko |
| \`range(1, 10, 2)\` | 1 3 5 7 9 | step 2 |
| \`range(10, 0, -1)\` | 10 9 ... 1 | ulti ginti (0 se pehle ruko) |
| \`range(0, 20, 5)\` | 0 5 10 15 | 5 ke multiples |
| \`range(5, 2)\` | (kuch nahi) | positive step mein start ≥ stop |

Stop value **kabhi shaamil nahi** hoti, bilkul slicing ki tarah. \`range(n)\` **n** baar chalta hai. 1 se n tak (n samet) ginne ke liye \`range(1, n + 1)\` likho. \`list(range(5))\` numbers ko list ki tarah dikhata hai.` },
    { title: { en: 'Counting with range', hi: 'range se ginti' },
      code: c`for i in range(5):
    print(i, end=" ")
print()

for i in range(1, 6):
    print(i, end=" ")
print()

print(list(range(1, 10, 2)))
print(list(range(10, 0, -3)))
print(list(range(5, 2)))` },
    { how: { en: `- **Lines 1–3** \`end=" "\` keeps the numbers on one line: 0 1 2 3 4. The empty \`print()\` ends the line.
- **Lines 5–7** 1 to 5 inclusive needs \`range(1, 6)\`.
- **Line 9** odd numbers [1, 3, 5, 7, 9]. **Line 10** counting down in 3s: [10, 7, 4, 1].
- **Line 11** start is already past stop → [] (the loop body would run 0 times).`,
      hi: `- **Line 1–3** \`end=" "\` numbers ek line mein rakhta hai: 0 1 2 3 4. Khaali \`print()\` line khatam karta hai.
- **Line 5–7** 1 se 5 (5 samet) ke liye \`range(1, 6)\`.
- **Line 9** odd numbers [1, 3, 5, 7, 9]. **Line 10** 3-3 karke ulti ginti: [10, 7, 4, 1].
- **Line 11** start pehle hi stop se aage → [] (loop body 0 baar chalti).` } },
    { title: { en: 'Tables and repeated work', hi: 'Pahaade aur baar-baar ka kaam' },
      code: c`n = 7
for i in range(1, 11):
    print(f"{n} x {i:2} = {n * i:3}")

for _ in range(3):
    print("Hip hip hooray!")` },
    { how: { en: `- **Lines 2–3** \`i\` goes 1 to 10; each round prints one line of the table of 7. The format widths \`:2\` and \`:3\` keep the columns straight.
- **Lines 5–6** when you don't need the counter, call it \`_\`. The body simply repeats 3 times.`,
      hi: `- **Line 2–3** \`i\` 1 se 10; har round 7 ke pahaade ki ek line. Format widths \`:2\` aur \`:3\` columns seedhe rakhti hain.
- **Line 5–6** jab counter ki zaroorat na ho to use \`_\` kaho. Body bas 3 baar repeat hoti hai.` } },

    { h: { en: 'Indexes with range(len(...))', hi: 'range(len(...)) se indexes' } },
    { en: `Sometimes you need the **position** as well as the item, e.g. to compare a character with its neighbour. \`for i in range(len(s))\` gives every valid index 0 to len − 1, and \`s[i]\` is the item. (The next lessons show the neater \`enumerate\` for "index + item" and \`zip\` for walking two sequences together.)`,
      hi: `Kabhi item ke saath uski **position** bhi chahiye, jaise character ko uske padosi se compare karna. \`for i in range(len(s))\` har sahi index 0 se len − 1 deta hai, aur \`s[i]\` item hai. (Agle lessons "index + item" ke liye saaf \`enumerate\` aur do sequences saath chalne ke liye \`zip\` dikhayenge.)` },
    { title: { en: 'Positions and neighbours', hi: 'Positions aur padosi' },
      code: c`word = "hello"
for i in range(len(word)):
    print(i, word[i])

s = "aabccc"
for i in range(1, len(s)):
    if s[i] == s[i - 1]:
        print("Repeat at", i, ":", s[i])` },
    { how: { en: `- **Lines 2–3** indexes 0 to 4 with their letters.
- **Lines 6–8** start at 1 so that \`s[i - 1]\` exists; whenever a character equals the previous one, print it → repeats at 1 (a), 4 (c) and 5 (c).`,
      hi: `- **Line 2–3** index 0 se 4 apne letters ke saath.
- **Line 6–8** 1 se shuru taaki \`s[i - 1]\` maujood ho; jab bhi character pichhle ke barabar ho, print → 1 (a), 4 (c) aur 5 (c) par repeat.` } },

    { h: { en: 'Loops with if', hi: 'if ke saath loops' } },
    { title: { en: 'Choosing inside a loop', hi: 'Loop ke andar chunna' },
      code: c`for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)` },
    { how: { en: `The classic **FizzBuzz** ([LeetCode 412](https://leetcode.com/problems/fizz-buzz/)): for each number, check divisibility by 15 **first** (otherwise 15 would print just "Fizz"), then 3, then 5. The \`if\` is indented inside the \`for\`, and its own body is indented once more.`,
      hi: `Classic **FizzBuzz** ([LeetCode 412](https://leetcode.com/problems/fizz-buzz/)): har number ke liye **pehle** 15 se divisibility check karo (warna 15 sirf "Fizz" print karta), phir 3, phir 5. \`if\` \`for\` ke andar indent hai, aur uski apni body ek baar aur indent.` } },
    { warn: { en: `Changing the loop variable inside the body does **not** change the next round: \`for i in range(5): i = 10\` still runs with 0, 1, 2, 3, 4. The \`for\` takes the next value from the sequence each time.`,
      hi: `Body ke andar loop variable badalne se agla round **nahi** badalta: \`for i in range(5): i = 10\` phir bhi 0, 1, 2, 3, 4 ke saath chalta hai. \`for\` har baar sequence se agli value leta hai.` } },
    { run: false, title: { en: 'Error: forgetting the colon or the indent', hi: 'Error: colon ya indent bhoolna' },
      code: c`for i in range(3)
    print(i)
# SyntaxError: expected ':'

for i in range(3):
print(i)
# IndentationError: expected an indented block` },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'How many times does the body run?', hi: 'Body kitni baar chalegi?' }, code: 'for i in range(4):\n    print(i)', options: ['3', '4', '5'], answer: 1, why: { en: 'range(4) is 0, 1, 2, 3.', hi: 'range(4) 0, 1, 2, 3 hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(list(range(2, 8, 2)))', answer: '[2, 4, 6]', out: true, why: { en: '8 is not included.', hi: '8 shaamil nahi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(list(range(5, 0, -2)))', answer: '[5, 3, 1]', out: true, why: { en: 'Counting down in 2s, stopping before 0.', hi: '2-2 ulti ginti, 0 se pehle ruko.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'for ch in "abc":\n    print(ch, end="-")', answer: 'a-b-c-', out: true, why: { en: 'end="-" after every character.', hi: 'Har character ke baad end="-".' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)', answer: '10', out: true, why: { en: '1 + 2 + 3 + 4.', hi: '1 + 2 + 3 + 4.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(len(range(10, 20)))', answer: '10', out: true, why: { en: '20 − 10 numbers.', hi: '20 − 10 numbers.' } },
      { q: { en: 'Which range gives 1, 2, ..., 10?', hi: 'Kaunsa range 1, 2, ..., 10 deta hai?' }, options: ['range(10)', 'range(1, 10)', 'range(1, 11)', 'range(0, 11)'], answer: 2, why: { en: 'Stop must be one more than 10.', hi: 'Stop 10 se ek zyada hona chahiye.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'for i in range(3):\n    i = 10\n    print(i, end=" ")', answer: '10 10 10', out: true, why: { en: 'Each round sets i to 10 before printing; the loop still runs 3 times.', hi: 'Har round print se pehle i ko 10 karta hai; loop phir bhi 3 baar chalta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'for i in range(5, 2):\n    print("hi")\nprint("end")', answer: 'end', out: true, why: { en: 'The range is empty, so the body never runs.', hi: 'Range khaali hai, body kabhi nahi chalti.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = "abc"\nfor i in range(len(s)):\n    print(i, end="")', answer: '012', out: true, why: { en: 'Indexes 0, 1, 2.', hi: 'Index 0, 1, 2.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the numbers from 1 to `n`, one per line.', hi: '1 se `n` tak numbers, har line mein ek, print karo.' }, starter: 'n = 5\n',
      test: c`for v in [5, 1, 12]:
    assert rerun(n=v) == "\n".join(str(i) for i in range(1, v + 1))`, solution: 'n = 5\nfor i in range(1, n + 1):\n    print(i)' } },
    { exercise: { task: { en: 'Print the numbers from `n` down to 1 on one line, separated by spaces.', hi: '`n` se 1 tak numbers ek line mein spaces ke saath print karo.' }, starter: 'n = 5\n',
      test: c`for v in [5, 1, 10]:
    assert rerun(n=v) == " ".join(str(i) for i in range(v, 0, -1))`, solution: 'n = 5\nfor i in range(n, 0, -1):\n    print(i, end=" ")' } },
    { exercise: { task: { en: 'Print all **even** numbers from 2 to `n` (inclusive if even) on one line, using a step in `range`.', hi: '2 se `n` tak saare **even** numbers (even ho to n samet) ek line mein print karo, `range` mein step se.' }, starter: 'n = 10\n',
      test: c`for v in [10, 11, 2, 1]:
    assert rerun(n=v) == " ".join(str(i) for i in range(2, v + 1, 2))`, solution: 'n = 10\nfor i in range(2, n + 1, 2):\n    print(i, end=" ")' } },
    { exercise: { task: { en: 'Print the multiplication table of `n` from 1 to 10 in the form `7 x 1 = 7`.', hi: '`n` ka pahaada 1 se 10 tak `7 x 1 = 7` ki tarah print karo.' }, starter: 'n = 7\n',
      test: c`for v in [7, 12, 1]:
    assert rerun(n=v) == "\n".join(f"{v} x {i} = {v * i}" for i in range(1, 11))`, solution: 'n = 7\nfor i in range(1, 11):\n    print(n, "x", i, "=", n * i)' } },
    { exercise: { task: { en: 'Print the sum of all numbers from 1 to `n` using a loop (not a formula, not `sum`).', hi: 'Loop se 1 se `n` tak saare numbers ka jod print karo (formula ya `sum` nahi).' }, starter: 'n = 100\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "for" in src and "sum(" not in src, "Use a for loop and add step by step"
for v in [100, 1, 7, 0]:
    assert rerun(n=v) == str(v * (v + 1) // 2)`, solution: 'n = 100\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint(total)' } },
    { exercise: { task: { en: 'Print every character of `word` on its own line, in capitals.', hi: '`word` ka har character alag line mein capital mein print karo.' }, starter: 'word = "india"\n',
      test: c`for v in ["india", "a", "Py3"]:
    assert rerun(word=v) == "\n".join(ch.upper() for ch in v)`, solution: 'word = "india"\nfor ch in word:\n    print(ch.upper())' } },
    { exercise: { task: { en: 'Print `n!` (n factorial = 1 × 2 × ... × n) using a loop. 0! is 1.', hi: 'Loop se `n!` (n factorial = 1 × 2 × ... × n) print karo. 0! = 1.' }, starter: 'n = 5\n',
      test: c`import math, linecache
assert "factorial" not in "".join(linecache.getlines("main.py")), "Use a loop, not math.factorial"
for v in [5, 0, 1, 10]:
    assert rerun(n=v) == str(math.factorial(v))`, solution: 'n = 5\nresult = 1\nfor i in range(2, n + 1):\n    result *= i\nprint(result)' } },
    { exercise: { task: { en: 'Print the squares of 1 to `n` on one line separated by spaces (`1 4 9 16 ...`).', hi: '1 se `n` tak ke squares ek line mein spaces ke saath print karo (`1 4 9 16 ...`).' }, starter: 'n = 5\n',
      test: c`for v in [5, 1, 8]:
    assert rerun(n=v) == " ".join(str(i * i) for i in range(1, v + 1))`, solution: 'n = 5\nfor i in range(1, n + 1):\n    print(i * i, end=" ")' } },
    { exercise: { task: { en: 'FizzBuzz from 1 to `n`: print `FizzBuzz` for multiples of 15, `Fizz` for 3, `Buzz` for 5, else the number.', hi: '1 se `n` tak FizzBuzz: 15 ke multiples par `FizzBuzz`, 3 par `Fizz`, 5 par `Buzz`, warna number.' }, starter: 'n = 15\n',
      test: c`def fb(i):
    return "FizzBuzz" if i % 15 == 0 else "Fizz" if i % 3 == 0 else "Buzz" if i % 5 == 0 else str(i)
for v in [15, 5, 31]:
    assert rerun(n=v) == "\n".join(fb(i) for i in range(1, v + 1))`, solution: 'n = 15\nfor i in range(1, n + 1):\n    if i % 15 == 0:\n        print("FizzBuzz")\n    elif i % 3 == 0:\n        print("Fizz")\n    elif i % 5 == 0:\n        print("Buzz")\n    else:\n        print(i)' } },
    { exercise: { task: { en: 'Print every number from 1 to `n` that is divisible by 7 but **not** by 5, on one line.', hi: '1 se `n` tak har number jo 7 se divisible ho par 5 se **nahi**, ek line mein print karo.' }, starter: 'n = 50\n',
      test: c`for v in [50, 100, 6]:
    assert rerun(n=v) == " ".join(str(i) for i in range(1, v + 1) if i % 7 == 0 and i % 5 != 0)`, solution: 'n = 50\nfor i in range(1, n + 1):\n    if i % 7 == 0 and i % 5 != 0:\n        print(i, end=" ")' } },
    { exercise: { task: { en: 'Print each character of `word` with its index, like `0 h`, one per line, using `range(len(word))`.', hi: '`range(len(word))` se `word` ka har character uske index ke saath, jaise `0 h`, har line mein ek print karo.' }, starter: 'word = "hello"\n',
      test: c`for v in ["hello", "ab"]:
    assert rerun(word=v) == "\n".join(f"{i} {ch}" for i, ch in enumerate(v))`, solution: 'word = "hello"\nfor i in range(len(word)):\n    print(i, word[i])' } },
    { exercise: { task: { en: 'Print the characters at **odd** indexes of `s` (1, 3, 5, ...) on one line with no spaces, using a loop with `range`.', hi: 'Loop aur `range` se `s` ke **odd** indexes (1, 3, 5, ...) wale characters ek line mein bina space print karo.' }, starter: 's = "abcdefg"\n',
      test: c`for v in ["abcdefg", "ab", "python"]:
    assert rerun(s=v) == v[1::2]`, solution: 's = "abcdefg"\nfor i in range(1, len(s), 2):\n    print(s[i], end="")' } },
    { exercise: { task: { en: 'Print `Happy Birthday!` exactly `times` times, each on a new line, using `_` as the loop variable.', hi: '`_` ko loop variable bana kar `Happy Birthday!` bilkul `times` baar, har baar nayi line mein print karo.' }, starter: 'times = 3\n',
      test: c`for v in [3, 1, 5]:
    assert rerun(times=v) == "\n".join(["Happy Birthday!"] * v)`, solution: 'times = 3\nfor _ in range(times):\n    print("Happy Birthday!")' } },
    { exercise: { task: { en: 'Print the powers of 2 from 2⁰ to 2ⁿ on one line (`1 2 4 8 ...`).', hi: '2⁰ se 2ⁿ tak 2 ki powers ek line mein print karo (`1 2 4 8 ...`).' }, starter: 'n = 5\n',
      test: c`for v in [5, 0, 10]:
    assert rerun(n=v) == " ".join(str(2 ** i) for i in range(v + 1))`, solution: 'n = 5\nfor i in range(n + 1):\n    print(2 ** i, end=" ")' } },
    { exercise: { task: { en: 'A savings account starts with `amount` and grows by `rate` percent each year. Print the balance after each year for `years` years, rounded to 2 decimals, as `Year 1: 1050.0`.', hi: 'Bachat khaata `amount` se shuru hota hai aur har saal `rate` percent badhta hai. `years` saal tak har saal ke baad balance, 2 decimal tak round, `Year 1: 1050.0` ki tarah print karo.' }, starter: 'amount = 1000\nrate = 5\nyears = 3\n',
      test: c`for a, r, y in [(1000, 5, 3), (500, 10, 2), (100, 0, 1)]:
    lines = []
    bal = a
    for i in range(1, y + 1):
        bal = bal * (1 + r / 100)
        lines.append(f"Year {i}: {round(bal, 2)}")
    assert rerun(amount=a, rate=r, years=y) == "\n".join(lines)`, solution: 'amount = 1000\nrate = 5\nyears = 3\nfor year in range(1, years + 1):\n    amount = amount * (1 + rate / 100)\n    print(f"Year {year}: {round(amount, 2)}")' } },
    { exercise: { task: { en: 'Print the positions (indexes) where `s` has the same character as the one before it, on one line.', hi: 'Jin positions (indexes) par `s` mein pichhle jaisa hi character hai, unhe ek line mein print karo.' }, starter: 's = "aabccc"\n',
      test: c`for v in ["aabccc", "abc", "zzzz"]:
    assert rerun(s=v) == " ".join(str(i) for i in range(1, len(v)) if v[i] == v[i - 1])`, solution: 's = "aabccc"\nfor i in range(1, len(s)):\n    if s[i] == s[i - 1]:\n        print(i, end=" ")' } },
    { exercise: { task: { en: 'Read a number `n` with `input()`, then print the sum of the squares 1² + 2² + ... + n².', hi: '`input()` se number `n` lo, phir 1² + 2² + ... + n² ka jod print karo.' }, starter: '', stdin: '4',
      test: c`for v in [4, 1, 10]:
    assert rerun(_input=[str(v)]) == str(sum(i * i for i in range(1, v + 1)))`, solution: 'n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    total += i * i\nprint(total)' } },
  ],
};
