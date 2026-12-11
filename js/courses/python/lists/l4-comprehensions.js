// Python › Lists › 4. List comprehensions and generator expressions. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'list-comprehensions',
  title: { en: 'List comprehensions: building lists in one line', hi: 'List comprehensions: ek line mein lists banana' },
  blocks: [
    { en: `So far you've built lists with the "empty list + loop + append" pattern. A **list comprehension** does the same in one readable line:

\`\`\`
squares = []                      squares = [n * n for n in range(1, 6)]
for n in range(1, 6):
    squares.append(n * n)
\`\`\`

Read it as "**n × n for each n in range(1, 6)**". The general shapes:

| Shape | Meaning |
|---|---|
| \`[expr for x in seq]\` | transform every item |
| \`[expr for x in seq if cond]\` | keep only items where cond is True (a **filter**) |
| \`[a if cond else b for x in seq]\` | choose between two values for every item |
| \`[expr for x in seq1 for y in seq2]\` | nested loops (outer loop first) |

Comprehensions are idiomatic Python: clear, short, and a little faster than append loops. Data scientists use them constantly for cleaning lists of values, building features, and preparing data before it goes into pandas or NumPy.`,
      hi: `Ab tak lists "khaali list + loop + append" pattern se banayi hain. **List comprehension** yahi kaam ek saaf line mein karta hai:

\`\`\`
squares = []                      squares = [n * n for n in range(1, 6)]
for n in range(1, 6):
    squares.append(n * n)
\`\`\`

Ise padho "**range(1, 6) ke har n ke liye n × n**". Aam shaklein:

| Shakl | Matlab |
|---|---|
| \`[expr for x in seq]\` | har item badlo |
| \`[expr for x in seq if cond]\` | sirf wo items rakho jahan cond True (**filter**) |
| \`[a if cond else b for x in seq]\` | har item ke liye do values mein se chuno |
| \`[expr for x in seq1 for y in seq2]\` | nested loops (bahar wala loop pehle) |

Comprehensions asli Python style hain: saaf, chhote, aur append loops se thode tez. Data scientists inhe values ki lists saaf karne, features banane aur data ko pandas ya NumPy mein bhejne se pehle taiyaar karne mein lagaataar use karte hain.` },

    { h: { en: 'Transforming every item', hi: 'Har item badalna' } },
    { title: { en: 'Map-style comprehensions', hi: 'Map jaisi comprehensions' },
      code: c`nums = [1, 2, 3, 4, 5]
print([n * n for n in nums])
print([n * 2 + 1 for n in nums])

names = ["  asha ", "RAVI", "mEera"]
print([name.strip().title() for name in names])
print([len(name.strip()) for name in names])

prices = ["120", "45.5", "300"]
print([float(p) for p in prices])
print([c for c in "hello"])` },
    { how: { en: `- **Lines 2–3** squares [1, 4, 9, 16, 25] and 2n + 1 → [3, 5, 7, 9, 11].
- **Line 6** clean every name: ['Asha', 'Ravi', 'Meera'].
- **Line 7** lengths after stripping: [4, 4, 5].
- **Line 10** convert text to numbers, a typical first step with data read from a file → [120.0, 45.5, 300.0].
- **Line 11** characters of a string → ['h', 'e', 'l', 'l', 'o'] (same as \`list("hello")\`).`,
      hi: `- **Line 2–3** squares [1, 4, 9, 16, 25] aur 2n + 1 → [3, 5, 7, 9, 11].
- **Line 6** har naam saaf: ['Asha', 'Ravi', 'Meera'].
- **Line 7** strip ke baad lambai: [4, 4, 5].
- **Line 10** text ko numbers mein badlo, file se padhe data ka aam pehla kadam → [120.0, 45.5, 300.0].
- **Line 11** string ke characters → ['h', 'e', 'l', 'l', 'o'] (\`list("hello")\` jaisa).` } },

    { h: { en: 'Filtering with if', hi: 'if se filter' } },
    { title: { en: 'Keeping only some items', hi: 'Sirf kuch items rakhna' },
      code: c`marks = [72, 28, 95, 31, 81, 33]
print([m for m in marks if m >= 33])
print([m for m in marks if m < 33])
print(len([m for m in marks if m >= 80]))

words = ["data", "AI", "python", "ML", "pandas"]
print([w for w in words if len(w) > 2])
print([w.upper() for w in words if w.islower()])

text = "R2-D2 & C-3PO"
print("".join([ch for ch in text if ch.isalpha()]))` },
    { how: { en: `- **Lines 2–3** passed [72, 95, 81, 33] and failed [28, 31].
- **Line 4** count with a filter: 2 marks are 80+.
- **Line 7** words longer than 2 letters.
- **Line 8** filter **and** transform: only the lowercase words, made uppercase → ['DATA', 'PYTHON', 'PANDAS'].
- **Line 11** keep letters and join back → RDCPO.`,
      hi: `- **Line 2–3** pass [72, 95, 81, 33] aur fail [28, 31].
- **Line 4** filter se ginti: 2 marks 80+ hain.
- **Line 7** 2 letters se lambe shabd.
- **Line 8** filter **aur** transform: sirf lowercase shabd, uppercase karke → ['DATA', 'PYTHON', 'PANDAS'].
- **Line 11** letters rakho aur wapas jodo → RDCPO.` } },

    { h: { en: 'if-else inside: choosing a value', hi: 'Andar if-else: value chunna' } },
    { en: `Don't mix up the two kinds of \`if\`:
- \`[x for x in seq if cond]\` — the \`if\` goes **at the end** and **removes** items.
- \`[a if cond else b for x in seq]\` — the conditional expression goes **at the front** and **keeps every item**, choosing a or b for each. It needs an \`else\`.`,
      hi: `Do tarah ke \`if\` mein confuse mat hona:
- \`[x for x in seq if cond]\` — \`if\` **end mein** jaata hai aur items **hata deta** hai.
- \`[a if cond else b for x in seq]\` — conditional expression **aage** jaata hai aur **har item rakhta** hai, har ek ke liye a ya b chunta hai. Isme \`else\` chahiye.` },
    { title: { en: 'Labels, clipping and both ifs together', hi: 'Labels, clipping aur dono if saath' },
      code: c`marks = [72, 28, 95, 31]
print(["Pass" if m >= 33 else "Fail" for m in marks])

readings = [12, -3, 7, -8, 0]
print([r if r > 0 else 0 for r in readings])

nums = range(1, 11)
print(["even" if n % 2 == 0 else "odd" for n in nums if n > 6])` },
    { how: { en: `- **Line 2** one label per mark: ['Pass', 'Fail', 'Pass', 'Fail'].
- **Line 5** replace negatives with 0 (this is exactly the **ReLU** function used in neural networks) → [12, 0, 7, 0, 0].
- **Line 8** both kinds: the end \`if\` keeps only 7..10, the front \`if-else\` labels them → ['odd', 'even', 'odd', 'even'].`,
      hi: `- **Line 2** har mark ka ek label: ['Pass', 'Fail', 'Pass', 'Fail'].
- **Line 5** negatives ko 0 se badlo (ye bilkul neural networks ka **ReLU** function hai) → [12, 0, 7, 0, 0].
- **Line 8** dono tarah: end wala \`if\` sirf 7..10 rakhta hai, aage wala \`if-else\` unhe label karta hai → ['odd', 'even', 'odd', 'even'].` } },

    { h: { en: 'Nested comprehensions', hi: 'Nested comprehensions' } },
    { title: { en: 'Pairs, flattening and grids', hi: 'Jodiyaan, flatten aur grids' },
      code: c`pairs = [(x, y) for x in [1, 2, 3] for y in "ab"]
print(pairs)

matrix = [[1, 2, 3], [4, 5, 6]]
flat = [x for row in matrix for x in row]
print(flat)

grid = [[r * 3 + col for col in range(3)] for r in range(3)]
print(grid)
print([[x * 10 for x in row] for row in matrix])` },
    { how: { en: `- **Line 1** two \`for\`s read left to right like nested loops (x outer, y inner) → (1, 'a'), (1, 'b'), (2, 'a'), ...
- **Line 5** **flatten** a 2-D list: "for each row, for each x in that row, take x" → [1, 2, 3, 4, 5, 6].
- **Line 8** a comprehension **inside** a comprehension builds a grid: [[0, 1, 2], [3, 4, 5], [6, 7, 8]]. The inner one makes one row; the outer one repeats it for each r.
- **Line 10** transform every cell of a matrix.`,
      hi: `- **Line 1** do \`for\` baayein se daayein nested loops ki tarah padhe jaate hain (x bahar, y andar) → (1, 'a'), (1, 'b'), (2, 'a'), ...
- **Line 5** 2-D list **flatten**: "har row ke liye, us row ke har x ke liye, x lo" → [1, 2, 3, 4, 5, 6].
- **Line 8** comprehension ke **andar** comprehension grid banata hai: [[0, 1, 2], [3, 4, 5], [6, 7, 8]]. Andar wala ek row banata hai; bahar wala har r ke liye repeat.
- **Line 10** matrix ke har cell ko badlo.` } },

    { h: { en: 'Generator expressions with sum, any, all, max', hi: 'sum, any, all, max ke saath generator expressions' } },
    { en: `Drop the square brackets inside a function call and you get a **generator expression**: \`sum(x * x for x in nums)\`. It produces items one by one without building the whole list in memory, which matters for millions of items. You've already seen it with \`any()\` and \`all()\`.`,
      hi: `Function call ke andar square brackets hata do to **generator expression** milta hai: \`sum(x * x for x in nums)\`. Ye poori list memory mein banaye bina items ek-ek karke deta hai, jo laakhon items ke liye maayne rakhta hai. \`any()\` aur \`all()\` ke saath pehle dekh chuke ho.` },
    { title: { en: 'Summaries without temporary lists', hi: 'Temporary lists ke bina saar' },
      code: c`nums = [3, 8, -2, 7, 10]
print(sum(x * x for x in nums))
print(sum(1 for x in nums if x > 5))
print(max(len(w) for w in ["data", "science", "AI"]))
print(any(x < 0 for x in nums), all(x != 0 for x in nums))

errors = [2, -1, 3]
mse = sum(e * e for e in errors) / len(errors)
print("Mean squared error:", round(mse, 3))` },
    { how: { en: `- **Line 2** sum of squares 226. **Line 3** count items > 5 → 3.
- **Line 4** the longest word length → 7.
- **Line 5** True (−2 is negative), True (no zeros).
- **Lines 7–9** the **mean squared error**, the most common loss in machine learning: average of the squared errors → 4.667.`,
      hi: `- **Line 2** squares ka jod 226. **Line 3** 5 se bade items gino → 3.
- **Line 4** sabse lambe shabd ki lambai → 7.
- **Line 5** True (−2 negative), True (koi zero nahi).
- **Line 7–9** **mean squared error**, machine learning ka sabse aam loss: squared errors ka average → 4.667.` } },
    { tip: { en: `Use a comprehension when it reads naturally in one line. If you need several statements, \`print\`s, or deeply nested logic, a normal \`for\` loop is clearer. Readability first.`,
      hi: `Comprehension tab use karo jab wo ek line mein naturally padha jaaye. Kai statements, \`print\` ya gehra nested logic chahiye to normal \`for\` loop zyada saaf hai. Pehle padhne mein aasaani.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print([x + 1 for x in [1, 2, 3]])', answer: '[2, 3, 4]', out: true, why: { en: 'Each item plus 1.', hi: 'Har item + 1.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print([x for x in range(10) if x % 3 == 0])', answer: '[0, 3, 6, 9]', out: true, why: { en: 'Multiples of 3 below 10.', hi: '10 se neeche 3 ke multiples.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(["hi" if x > 0 else "lo" for x in [1, -1, 2]])', answer: "['hi', 'lo', 'hi']", out: true, why: { en: 'One value chosen per item.', hi: 'Har item ke liye ek value chuni.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print([a * b for a in [1, 2] for b in [10, 100]])', answer: '[10, 100, 20, 200]', out: true, why: { en: 'a is the outer loop.', hi: 'a bahar wala loop hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print([x for row in [[1, 2], [3]] for x in row])', answer: '[1, 2, 3]', out: true, why: { en: 'Flattening.', hi: 'Flatten.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(sum(len(w) for w in ["ab", "cde"]))', answer: '5', out: true, why: { en: '2 + 3.', hi: '2 + 3.' } },
      { q: { en: 'Which is a syntax error?', hi: 'Kaunsa syntax error hai?' }, options: ['[x for x in s if x > 0]', '[x if x > 0 else 0 for x in s]', '[x if x > 0 for x in s]', '[0 for x in s]'], answer: 2, why: { en: 'A front if needs an else.', hi: 'Aage wale if ko else chahiye.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print([[0] * 2 for _ in range(2)])', answer: '[[0, 0], [0, 0]]', out: true, why: { en: 'Two separate rows of two zeros.', hi: 'Do zeros ki do alag rows.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print a list of the cubes of 1 to `n` using a list comprehension.', hi: 'List comprehension se 1 se `n` tak ke cubes ki list print karo.' }, starter: 'n = 5\n',
      test: c`import linecache
assert "for" in "".join(linecache.getlines("main.py")) and "[" in "".join(linecache.getlines("main.py")), "Use a list comprehension"
for v in [5, 1, 0]:
    assert rerun(n=v) == str([i ** 3 for i in range(1, v + 1)])`, solution: 'n = 5\nprint([i ** 3 for i in range(1, n + 1)])' } },
    { exercise: { task: { en: 'Convert the Celsius temperatures to Fahrenheit (F = C × 9/5 + 32) with a comprehension and print the list.', hi: 'Comprehension se Celsius temperatures ko Fahrenheit (F = C × 9/5 + 32) mein badlo aur list print karo.' }, starter: 'celsius = [0, 25, 37, 100]\n',
      test: c`for v in [[0, 25, 37, 100], [-40], []]:
    assert rerun(celsius=v) == str([cc * 9 / 5 + 32 for cc in v])`, solution: 'celsius = [0, 25, 37, 100]\nprint([c * 9 / 5 + 32 for c in celsius])' } },
    { exercise: { task: { en: 'Clean the list of names: strip spaces and use title case, in one comprehension. Print the list.', hi: 'Naamon ki list saaf karo: spaces hatao aur title case, ek comprehension mein. List print karo.' }, starter: 'names = ["  asha ", "RAVI", "mEera  "]\n',
      test: c`for v in [["  asha ", "RAVI", "mEera  "], ["x"]]:
    assert rerun(names=v) == str([n.strip().title() for n in v])`, solution: 'names = ["  asha ", "RAVI", "mEera  "]\nprint([n.strip().title() for n in names])' } },
    { exercise: { task: { en: 'Keep only the even numbers of `nums` with a comprehension and print the list.', hi: 'Comprehension se `nums` ke sirf even numbers rakho aur list print karo.' }, starter: 'nums = [3, 8, 5, 12, 7, 6]\n',
      test: c`for v in [[3, 8, 5, 12, 7, 6], [1, 3], [0]]:
    assert rerun(nums=v) == str([x for x in v if x % 2 == 0])`, solution: 'nums = [3, 8, 5, 12, 7, 6]\nprint([x for x in nums if x % 2 == 0])' } },
    { exercise: { task: { en: 'Print the words of `sentence` that start with a vowel, in lowercase, as a list.', hi: '`sentence` ke wo shabd jo vowel se shuru hote hain, lowercase mein list ki tarah print karo.' }, starter: 'sentence = "An apple is Every Data scientist\'s Option"\n',
      test: c`for v in ["An apple is Every Data scientist's Option", "xyz pqr"]:
    assert rerun(sentence=v) == str([w.lower() for w in v.split() if w[0].lower() in "aeiou"])`, solution: 'sentence = "An apple is Every Data scientist\'s Option"\nprint([w.lower() for w in sentence.split() if w[0].lower() in "aeiou"])' } },
    { exercise: { task: { en: 'Label each mark `Distinction` (75+), `Pass` (33–74) or `Fail` (below 33) with one comprehension using nested conditional expressions. Print the list.', hi: 'Ek comprehension mein nested conditional expressions se har mark ko `Distinction` (75+), `Pass` (33–74) ya `Fail` (33 se kam) label karo. List print karo.' }, starter: 'marks = [82, 45, 20, 75, 33]\n',
      test: c`for v in [[82, 45, 20, 75, 33], [0, 100]]:
    assert rerun(marks=v) == str(["Distinction" if m >= 75 else "Pass" if m >= 33 else "Fail" for m in v])`, solution: 'marks = [82, 45, 20, 75, 33]\nprint(["Distinction" if m >= 75 else "Pass" if m >= 33 else "Fail" for m in marks])' } },
    { exercise: { task: { en: 'Apply ReLU to `values` (negative numbers become 0, others stay) with a comprehension and print the list.', hi: 'Comprehension se `values` par ReLU lagao (negative numbers 0, baaki waise hi) aur list print karo.' }, starter: 'values = [1.5, -2, 0, 3, -0.5]\n',
      test: c`for v in [[1.5, -2, 0, 3, -0.5], [-1], []]:
    assert rerun(values=v) == str([x if x > 0 else 0 for x in v])`, solution: 'values = [1.5, -2, 0, 3, -0.5]\nprint([x if x > 0 else 0 for x in values])' } },
    { exercise: { task: { en: 'Flatten the 2-D list `matrix` into one list with a nested comprehension.', hi: 'Nested comprehension se 2-D list `matrix` ko ek list mein flatten karo.' }, starter: 'matrix = [[1, 2, 3], [4, 5], [6]]\n',
      test: c`for v in [[[1, 2, 3], [4, 5], [6]], [[]], [[9]]]:
    assert rerun(matrix=v) == str([x for r in v for x in r])`, solution: 'matrix = [[1, 2, 3], [4, 5], [6]]\nprint([x for row in matrix for x in row])' } },
    { exercise: { task: { en: 'Build the `n` × `n` multiplication table as a 2-D list (row i, column j holds (i+1)·(j+1)) with a nested comprehension and print it.', hi: 'Nested comprehension se `n` × `n` pahaada 2-D list ki tarah banao (row i, column j mein (i+1)·(j+1)) aur print karo.' }, starter: 'n = 3\n',
      test: c`for v in [3, 1, 4]:
    assert rerun(n=v) == str([[(i + 1) * (j + 1) for j in range(v)] for i in range(v)])`, solution: 'n = 3\nprint([[(i + 1) * (j + 1) for j in range(n)] for i in range(n)])' } },
    { exercise: { task: { en: 'Print every pair `(shirt, pant)` as a list of tuples, using two `for`s in one comprehension.', hi: 'Ek comprehension mein do `for` se har jodi `(shirt, pant)` tuples ki list ki tarah print karo.' }, starter: 'shirts = ["red", "blue"]\npants = ["black", "grey"]\n',
      test: c`for s, p in [(["red", "blue"], ["black", "grey"]), (["x"], ["y", "z"])]:
    assert rerun(shirts=s, pants=p) == str([(a, b) for a in s for b in p])`, solution: 'shirts = ["red", "blue"]\npants = ["black", "grey"]\nprint([(s, p) for s in shirts for p in pants])' } },
    { exercise: { task: { en: 'Print the sum of the squares of the odd numbers in `nums` using a generator expression inside `sum()`.', hi: '`sum()` ke andar generator expression se `nums` ke odd numbers ke squares ka jod print karo.' }, starter: 'nums = [1, 2, 3, 4, 5]\n',
      test: c`for v in [[1, 2, 3, 4, 5], [2, 4], [7]]:
    assert rerun(nums=v) == str(sum(x * x for x in v if x % 2))`, solution: 'nums = [1, 2, 3, 4, 5]\nprint(sum(x * x for x in nums if x % 2 == 1))' } },
    { exercise: { task: { en: 'Print the mean squared error between `predicted` and `actual` (average of (p − a)²), rounded to 3 decimals, using `zip` in a generator expression.', hi: '`zip` wale generator expression se `predicted` aur `actual` ka mean squared error ((p − a)² ka average), 3 decimal tak round karke print karo.' }, starter: 'predicted = [2.5, 0.0, 2.1, 7.8]\nactual = [3.0, -0.5, 2.0, 7.0]\n',
      test: c`for p, a in [([2.5, 0.0, 2.1, 7.8], [3.0, -0.5, 2.0, 7.0]), ([1, 2], [1, 2]), ([0], [3])]:
    assert rerun(predicted=p, actual=a) == str(round(sum((x - y) ** 2 for x, y in zip(p, a)) / len(p), 3))`, solution: 'predicted = [2.5, 0.0, 2.1, 7.8]\nactual = [3.0, -0.5, 2.0, 7.0]\nmse = sum((p - a) ** 2 for p, a in zip(predicted, actual)) / len(actual)\nprint(round(mse, 3))' } },
    { exercise: { task: { en: 'Normalise `data` to the range 0–1 with min-max scaling: (x − min) / (max − min), rounded to 2 decimals, in one comprehension. (Used to prepare features for ML.)', hi: 'Min-max scaling se `data` ko 0–1 range mein laao: (x − min) / (max − min), 2 decimal tak round, ek comprehension mein. (ML ke features taiyaar karne mein use.)' }, starter: 'data = [10, 20, 15, 30, 25]\n',
      test: c`for v in [[10, 20, 15, 30, 25], [0, 5], [3, 1, 2]]:
    lo, hi = min(v), max(v)
    assert rerun(data=v) == str([round((x - lo) / (hi - lo), 2) for x in v])`, solution: 'data = [10, 20, 15, 30, 25]\nlo, hi = min(data), max(data)\nprint([round((x - lo) / (hi - lo), 2) for x in data])' } },
    { exercise: { task: { en: 'Print the positions (indexes) of all words longer than 4 letters in `words`, using `enumerate` in a comprehension.', hi: 'Comprehension mein `enumerate` se `words` ke 4 letters se lambe saare shabdon ki positions (indexes) print karo.' }, starter: 'words = ["data", "science", "is", "really", "fun"]\n',
      test: c`for v in [["data", "science", "is", "really", "fun"], ["abcde"], ["a"]]:
    assert rerun(words=v) == str([i for i, w in enumerate(v) if len(w) > 4])`, solution: 'words = ["data", "science", "is", "really", "fun"]\nprint([i for i, w in enumerate(words) if len(w) > 4])' } },
    { exercise: { task: { en: 'Rewrite the loop as a single list comprehension that prints the same list.', hi: 'Loop ko ek list comprehension mein likho jo wahi list print kare.' }, starter: 'result = []\nfor w in ["apple", "kiwi", "banana", "fig"]:\n    if len(w) > 3:\n        result.append(w[0].upper())\nprint(result)\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "append" not in src, "Use a comprehension instead of append"
assert rerun() == "['A', 'K', 'B']"`, solution: 'print([w[0].upper() for w in ["apple", "kiwi", "banana", "fig"] if len(w) > 3])' } },
    { exercise: { task: { en: 'Print all Pythagorean triples `(a, b, c)` with a < b < c ≤ `n` and a² + b² = c², as a list, using a comprehension with three `for`s.', hi: 'Saare Pythagorean triples `(a, b, c)` jahan a < b < c ≤ `n` aur a² + b² = c², list ki tarah print karo, teen `for` wale comprehension se.' }, starter: 'n = 20\n',
      test: c`for v in [20, 5, 4]:
    want = [(a, b, cc) for a in range(1, v + 1) for b in range(a + 1, v + 1) for cc in range(b + 1, v + 1) if a * a + b * b == cc * cc]
    assert rerun(n=v) == str(want)`, solution: 'n = 20\nprint([(a, b, c) for a in range(1, n + 1) for b in range(a + 1, n + 1) for c in range(b + 1, n + 1) if a * a + b * b == c * c])' } },
  ],
};
