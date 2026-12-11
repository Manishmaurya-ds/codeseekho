// Python › Modules › 1. Importing modules; random and statistics. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'modules-random-statistics',
  title: { en: 'Modules: import, random and statistics', hi: 'Modules: import, random aur statistics' },
  blocks: [
    { en: `A **module** is a file of Python code you can reuse. Python ships with a huge **standard library** of modules ("batteries included"): \`math\`, \`random\`, \`statistics\`, \`datetime\`, \`collections\`, \`itertools\`, \`re\`, \`json\`, \`csv\`, \`os\`, \`pathlib\`... and thousands more can be installed with \`pip\` (NumPy, pandas, scikit-learn).

Ways to import:

| Code | Then use |
|---|---|
| \`import random\` | \`random.randint(1, 6)\` |
| \`import statistics as st\` | \`st.mean(data)\` (short alias) |
| \`from random import choice, shuffle\` | \`choice(items)\` directly |
| \`from math import *\` | ⚠️ avoid: dumps every name into your program |

Imports go at the **top** of the file. \`dir(module)\` lists what's inside and \`help(module.function)\` shows its documentation.

This lesson covers two modules data people use constantly:
- **random** — simulations, games, shuffling data, sampling, train/test splits, initial weights of neural networks.
- **statistics** — mean, median, mode, standard deviation, variance, quantiles for quick data analysis without pandas.`,
      hi: `**Module** Python code ki ek file hai jise dobara use kar sakte ho. Python modules ki vishaal **standard library** ke saath aata hai ("batteries included"): \`math\`, \`random\`, \`statistics\`, \`datetime\`, \`collections\`, \`itertools\`, \`re\`, \`json\`, \`csv\`, \`os\`, \`pathlib\`... aur hazaaron aur \`pip\` se install ho sakte hain (NumPy, pandas, scikit-learn).

Import ke tareeke:

| Code | Phir use |
|---|---|
| \`import random\` | \`random.randint(1, 6)\` |
| \`import statistics as st\` | \`st.mean(data)\` (chhota alias) |
| \`from random import choice, shuffle\` | seedha \`choice(items)\` |
| \`from math import *\` | ⚠️ bacho: har naam program mein bhar deta hai |

Imports file ke **upar** jaate hain. \`dir(module)\` andar ki cheezein dikhata hai aur \`help(module.function)\` uski documentation.

Ye lesson do modules cover karta hai jo data waale log lagaataar use karte hain:
- **random** — simulations, games, data shuffle karna, sampling, train/test splits, neural networks ke shuruaati weights.
- **statistics** — mean, median, mode, standard deviation, variance, quantiles, pandas ke bina jaldi data analysis ke liye.` },

    { h: { en: 'random: numbers, choices and shuffling', hi: 'random: numbers, choices aur shuffling' } },
    { en: `| Function | Gives |
|---|---|
| \`random.random()\` | a float in [0, 1) |
| \`random.uniform(a, b)\` | a float between a and b |
| \`random.randint(a, b)\` | an int from a to b **inclusive** |
| \`random.randrange(a, b, step)\` | like a random item of \`range(a, b, step)\` |
| \`random.choice(seq)\` | one random item |
| \`random.choices(seq, k=n, weights=...)\` | n items **with** replacement (can repeat), optional weights |
| \`random.sample(seq, k)\` | k **different** items (no repeats) |
| \`random.shuffle(list)\` | shuffles the list **in place** (returns None) |
| \`random.gauss(mu, sigma)\` | a number from a normal (bell-curve) distribution |
| \`random.seed(n)\` | makes the "random" sequence repeatable |

Computer randomness is **pseudo-random**: a formula produces numbers that look random. With the same seed you get the same sequence every time, which is vital for reproducible experiments (ML papers always report their seed). For passwords and tokens use the \`secrets\` module instead.`,
      hi: `| Function | Deta hai |
|---|---|
| \`random.random()\` | [0, 1) mein float |
| \`random.uniform(a, b)\` | a aur b ke beech float |
| \`random.randint(a, b)\` | a se b tak int, **dono samet** |
| \`random.randrange(a, b, step)\` | \`range(a, b, step)\` ka random item jaisa |
| \`random.choice(seq)\` | ek random item |
| \`random.choices(seq, k=n, weights=...)\` | replacement **ke saath** n items (repeat ho sakte), optional weights |
| \`random.sample(seq, k)\` | k **alag** items (repeat nahi) |
| \`random.shuffle(list)\` | list ko **jagah par** shuffle karta hai (None lautata hai) |
| \`random.gauss(mu, sigma)\` | normal (bell-curve) distribution se number |
| \`random.seed(n)\` | "random" sequence ko dohraane layak banata hai |

Computer ki randomness **pseudo-random** hai: ek formula aise numbers banata hai jo random dikhte hain. Same seed se har baar same sequence milta hai, jo reproducible experiments ke liye zaroori hai (ML papers hamesha apna seed batate hain). Passwords aur tokens ke liye iski jagah \`secrets\` module use karo.` },
    { title: { en: 'Dice, lucky draws and shuffling', hi: 'Paasa, lucky draw aur shuffling' },
      code: c`import random

random.seed(42)
print([random.randint(1, 6) for _ in range(10)])

students = ["Asha", "Ravi", "Meera", "Kabir", "Zoya", "Om"]
print("Winner:", random.choice(students))
print("Team of 3:", random.sample(students, 3))
print("Coin tosses:", random.choices(["H", "T"], k=8))
print("Loaded die:", random.choices([1, 2, 3, 4, 5, 6], weights=[1, 1, 1, 1, 1, 5], k=10))

deck = list(range(1, 11))
random.shuffle(deck)
print("Shuffled:", deck)

random.seed(42)
print("Same again:", [random.randint(1, 6) for _ in range(10)])` },
    { how: { en: `- **Line 3** fixing the seed makes this run's numbers repeatable (your exact numbers depend on the seed).
- **Line 7** one random winner. **Line 8** three **different** students. **Line 9** 8 tosses, repeats allowed.
- **Line 10** \`weights\` make 6 five times as likely as each other face.
- **Lines 12–14** \`shuffle\` changes the list itself (don't write \`deck = random.shuffle(deck)\`: it returns None).
- **Lines 16–17** the same seed gives exactly the same ten dice rolls as line 4.`,
      hi: `- **Line 3** seed fix karne se is run ke numbers dohraaye ja sakte hain (aapke bilkul numbers seed par nirbhar).
- **Line 7** ek random winner. **Line 8** teen **alag** students. **Line 9** 8 tosses, repeat allowed.
- **Line 10** \`weights\` 6 ko har doosre face se paanch guna sambhav banate hain.
- **Line 12–14** \`shuffle\` list hi badalta hai (\`deck = random.shuffle(deck)\` mat likho: ye None lautata hai).
- **Line 16–17** same seed line 4 jaise bilkul wahi das rolls deta hai.` } },
    { title: { en: 'A Monte Carlo simulation', hi: 'Monte Carlo simulation' },
      code: c`import random

random.seed(1)
trials = 100_000
sixes = sum(1 for _ in range(trials) if random.randint(1, 6) == 6)
print("P(six) ≈", round(sixes / trials, 3), "(exact 1/6 =", round(1 / 6, 3), ")")

inside = 0
for _ in range(trials):
    x, y = random.random(), random.random()
    if x * x + y * y <= 1:
        inside += 1
print("π ≈", round(4 * inside / trials, 2))` },
    { how: { en: `**Monte Carlo** = estimate something by simulating it many times.
- **Lines 4–6** roll a die 100,000 times: the share of sixes comes out very close to 1/6 ≈ 0.167.
- **Lines 8–13** throw random points into a 1 × 1 square; the fraction inside the quarter circle is π/4, so 4 × fraction ≈ 3.14. The same idea prices financial risk and tests systems under random load.`,
      hi: `**Monte Carlo** = kisi cheez ko kai baar simulate karke andaaza lagaana.
- **Line 4–6** paasa 100,000 baar phenko: sixes ka hissa 1/6 ≈ 0.167 ke bahut paas aata hai.
- **Line 8–13** 1 × 1 square mein random points phenko; quarter circle ke andar wala hissa π/4 hai, isliye 4 × hissa ≈ 3.14. Yahi idea financial risk ka daam lagaata hai aur systems ko random load mein test karta hai.` } },

    { h: { en: 'statistics: describing data', hi: 'statistics: data ka varnan' } },
    { en: `| Function | Meaning |
|---|---|
| \`mean(data)\` | average |
| \`median(data)\` | middle value (robust to outliers) |
| \`mode(data)\` / \`multimode(data)\` | most common value(s) |
| \`stdev(data)\` / \`pstdev(data)\` | standard deviation (sample / population): how spread out |
| \`variance(data)\` / \`pvariance(data)\` | the square of the standard deviation |
| \`quantiles(data, n=4)\` | cut points that split data into n equal groups (quartiles) |
| \`correlation(x, y)\` (3.10+) | how strongly two lists move together (−1 to 1) |`,
      hi: `| Function | Matlab |
|---|---|
| \`mean(data)\` | average |
| \`median(data)\` | beech ki value (outliers se kam prabhavit) |
| \`mode(data)\` / \`multimode(data)\` | sabse aam value(s) |
| \`stdev(data)\` / \`pstdev(data)\` | standard deviation (sample / population): kitna faila hua |
| \`variance(data)\` / \`pvariance(data)\` | standard deviation ka square |
| \`quantiles(data, n=4)\` | cut points jo data ko n barabar groups mein baantte hain (quartiles) |
| \`correlation(x, y)\` (3.10+) | do lists kitni saath chalti hain (−1 se 1) |` },
    { title: { en: 'Salaries with an outlier', hi: 'Outlier ke saath salaries' },
      code: c`import statistics as st

salaries = [32, 35, 36, 38, 40, 41, 45, 250]
print("Mean:", st.mean(salaries))
print("Median:", st.median(salaries))
print("Stdev:", round(st.stdev(salaries), 1))
print("Quartiles:", st.quantiles(salaries, n=4))

votes = ["A", "B", "A", "C", "B", "A"]
print(st.mode(votes), st.multimode([1, 1, 2, 2, 3]))

hours = [1, 2, 3, 4, 5, 6]
marks = [52, 55, 61, 68, 74, 80]
print("Correlation:", round(st.correlation(hours, marks), 3))` },
    { how: { en: `- **Lines 3–5** one very high salary (250) pulls the mean up to 64.625, while the median (39.0) still describes a "typical" person. That's why news reports use median income.
- **Line 6** a large standard deviation (≈ 75.0) warns that the data is very spread out.
- **Line 7** the three cut points splitting the data into quarters.
- **Line 10** the most common vote → A; several modes → [1, 2].
- **Lines 12–14** study hours and marks rise together → correlation ≈ 0.995 (close to 1). Remember: correlation is not causation!`,
      hi: `- **Line 3–5** ek bahut oonchi salary (250) mean ko 64.625 tak kheench leti hai, jabki median (39.0) abhi bhi "aam" insaan dikhata hai. Isiliye news reports median income use karti hain.
- **Line 6** badi standard deviation (≈ 75.0) chetaavani hai ki data bahut faila hai.
- **Line 7** data ko chauthaai mein baantne wale teen cut points.
- **Line 10** sabse aam vote → A; kai modes → [1, 2].
- **Line 12–14** padhai ke ghante aur marks saath badhte hain → correlation ≈ 0.995 (1 ke paas). Yaad rakho: correlation causation nahi hai!` } },
    { tip: { en: `For one-off analysis these modules are perfect. For large datasets, NumPy and pandas do the same calculations much faster: \`np.mean(arr)\`, \`df["salary"].median()\`, \`df.describe()\`.`,
      hi: `Ek baar ke analysis ke liye ye modules perfect hain. Bade datasets ke liye NumPy aur pandas yahi calculations kahin tez karte hain: \`np.mean(arr)\`, \`df["salary"].median()\`, \`df.describe()\`.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'random.randint(1, 6) can return…', hi: 'random.randint(1, 6) kya lauta sakta hai?' }, options: [{ en: '1 to 5', hi: '1 se 5' }, { en: '1 to 6 (both included)', hi: '1 se 6 (dono samet)' }, { en: '0 to 6', hi: '0 se 6' }], answer: 1, why: { en: 'randint includes both ends.', hi: 'randint dono ends shaamil karta hai.' } },
      { q: { en: 'Which picks 3 different items from a list?', hi: 'List se 3 alag items kaun chunta hai?' }, options: ['random.choices(x, k=3)', 'random.sample(x, 3)', 'random.choice(x)'], answer: 1, why: { en: 'choices can repeat; sample cannot.', hi: 'choices repeat kar sakta hai; sample nahi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import random\nx = [1, 2, 3]\nprint(random.shuffle(x))', answer: 'None', out: true, why: { en: 'shuffle works in place and returns None.', hi: 'shuffle jagah par kaam karta hai aur None lautata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import random\nrandom.seed(7)\na = random.random()\nrandom.seed(7)\nprint(a == random.random())', answer: 'True', out: true, why: { en: 'The same seed repeats the sequence.', hi: 'Same seed sequence dohraata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import statistics as st\nprint(st.median([5, 1, 9, 3]))', answer: '4.0', out: true, why: { en: 'Sorted 1, 3, 5, 9: the average of 3 and 5.', hi: 'Sorted 1, 3, 5, 9: 3 aur 5 ka average.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import statistics as st\nprint(st.mean([2, 4, 9]), st.mode([3, 1, 3]))', answer: '5 3', out: true, why: { en: 'Average 15/3; most common 3.', hi: 'Average 15/3; sabse aam 3.' } },
      { q: { en: 'With an extreme outlier, which describes a "typical" value better?', hi: 'Bahut bade outlier ke saath "aam" value kaun behtar batata hai?' }, options: [{ en: 'mean', hi: 'mean' }, { en: 'median', hi: 'median' }], answer: 1, why: { en: 'The median ignores how extreme the outlier is.', hi: 'Median outlier ki atiyata ko nazarandaz karta hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Simulate rolling a die `n` times with `random.randint` and print a list of how many times each face 1–6 appeared. (The checker only verifies the counts add up to n and every roll is 1–6.)', hi: '`random.randint` se paasa `n` baar phenkna simulate karo aur list print karo ki har face 1–6 kitni baar aaya. (Checker sirf ye dekhta hai ki counts ka jod n ho aur har roll 1–6 ho.)' }, starter: 'import random\nn = 600\n',
      test: c`import ast
for v in [600, 6, 1]:
    out = ast.literal_eval(rerun(n=v))
    assert isinstance(out, list) and len(out) == 6, "Print a list of 6 counts"
    assert sum(out) == v and all(x >= 0 for x in out)`, solution: 'import random\nn = 600\ncounts = [0] * 6\nfor _ in range(n):\n    counts[random.randint(1, 6) - 1] += 1\nprint(counts)' } },
    { exercise: { task: { en: 'Pick a random winner from `names` with `random.choice` and print `Winner: NAME`.', hi: '`random.choice` se `names` mein se random winner chuno aur `Winner: NAME` print karo.' }, starter: 'import random\nnames = ["Asha", "Ravi", "Meera", "Kabir"]\n',
      test: c`for _ in range(5):
    out = rerun()
    assert out.startswith("Winner: ") and out[8:] in ["Asha", "Ravi", "Meera", "Kabir"]`, solution: 'import random\nnames = ["Asha", "Ravi", "Meera", "Kabir"]\nprint("Winner:", random.choice(names))' } },
    { exercise: { task: { en: 'Make a 6-digit OTP string from random digits (each 0–9, leading zeros allowed) and print it.', hi: 'Random digits (har ek 0–9, shuru mein zero chalega) se 6-digit OTP string banao aur print karo.' }, starter: 'import random\n',
      test: c`for _ in range(5):
    out = rerun()
    assert len(out) == 6 and out.isdigit(), "Print exactly 6 digits"`, solution: 'import random\notp = "".join(str(random.randint(0, 9)) for _ in range(6))\nprint(otp)' } },
    { exercise: { task: { en: 'Split `students` into two random teams of equal size: shuffle a **copy**, print the first half and the second half as lists. The original list must not change; print it last.', hi: '`students` ko barabar size ki do random teams mein baanto: **copy** shuffle karo, pehla aadha aur doosra aadha lists ki tarah print karo. Original list na badle; use aakhir mein print karo.' }, starter: 'import random\nstudents = ["Asha", "Ravi", "Meera", "Kabir", "Zoya", "Om"]\n',
      test: c`import ast
out = rerun().split("\n")
a, b, orig = (ast.literal_eval(x) for x in out)
assert len(a) == 3 and len(b) == 3 and sorted(a + b) == sorted(["Asha", "Ravi", "Meera", "Kabir", "Zoya", "Om"])
assert orig == ["Asha", "Ravi", "Meera", "Kabir", "Zoya", "Om"], "Don't shuffle the original"`, solution: 'import random\nstudents = ["Asha", "Ravi", "Meera", "Kabir", "Zoya", "Om"]\nmixed = students.copy()\nrandom.shuffle(mixed)\nhalf = len(mixed) // 2\nprint(mixed[:half])\nprint(mixed[half:])\nprint(students)' } },
    { exercise: { task: { en: 'Use `random.seed(10)` and then print 5 random ints from 1 to 100 as a list. Then seed again with 10 and print another 5: the two lists must be equal (print `True`).', hi: '`random.seed(10)` ke baad 1 se 100 ke 5 random ints list ki tarah print karo. Phir 10 se dobara seed karke 5 aur print karo: dono lists barabar honi chahiye (`True` print karo).' }, starter: 'import random\n',
      test: c`import random
random.seed(10)
first = [random.randint(1, 100) for _ in range(5)]
assert rerun() == f"{first}\n{first}\nTrue"`, solution: 'import random\nrandom.seed(10)\na = [random.randint(1, 100) for _ in range(5)]\nprint(a)\nrandom.seed(10)\nb = [random.randint(1, 100) for _ in range(5)]\nprint(b)\nprint(a == b)' } },
    { exercise: { task: { en: 'Write `train_test_split(data, test_ratio, seed)` that shuffles a copy of data with `random.Random(seed)` and returns `(train, test)`, where test has `round(len(data) * test_ratio)` items.', hi: '`train_test_split(data, test_ratio, seed)` likho jo `random.Random(seed)` se data ki copy shuffle kare aur `(train, test)` return kare, jahan test mein `round(len(data) * test_ratio)` items hon.' }, starter: 'import random\n\ndef train_test_split(data, test_ratio, seed):\n    pass\n',
      test: c`data = list(range(20))
tr, te = train_test_split(data, 0.25, 0)
assert len(te) == 5 and len(tr) == 15 and sorted(tr + te) == data
assert train_test_split(data, 0.25, 0) == (tr, te), "Same seed must give the same split"
assert data == list(range(20)), "Don't change the input"`, solution: 'import random\n\ndef train_test_split(data, test_ratio, seed):\n    items = list(data)\n    random.Random(seed).shuffle(items)\n    n_test = round(len(items) * test_ratio)\n    return items[n_test:], items[:n_test]' } },
    { exercise: { task: { en: 'Estimate the probability of getting at least one 6 in 4 dice rolls by simulating `trials` games with seed 0. Print the estimate rounded to 2 decimals (the exact value is about 0.52).', hi: 'Seed 0 ke saath `trials` games simulate karke 4 dice rolls mein kam se kam ek 6 aane ki probability ka andaaza lagao. Andaaza 2 decimal round karke print karo (sahi value lagbhag 0.52).' }, starter: 'import random\ntrials = 20000\n',
      test: c`out = float(rerun())
assert abs(out - 0.5177) < 0.03, "Your estimate should be close to 0.52"`, solution: 'import random\ntrials = 20000\nrandom.seed(0)\nwins = 0\nfor _ in range(trials):\n    if any(random.randint(1, 6) == 6 for _ in range(4)):\n        wins += 1\nprint(round(wins / trials, 2))' } },
    { exercise: { task: { en: 'Print the mean, median and mode of `marks` on one line using the `statistics` module.', hi: '`statistics` module se `marks` ka mean, median aur mode ek line mein print karo.' }, starter: 'import statistics\nmarks = [72, 88, 95, 64, 88, 79, 88, 70]\n',
      test: c`import statistics as st
for v in [[72, 88, 95, 64, 88, 79, 88, 70], [1, 2, 2]]:
    assert rerun(marks=v) == f"{st.mean(v)} {st.median(v)} {st.mode(v)}"`, solution: 'import statistics\nmarks = [72, 88, 95, 64, 88, 79, 88, 70]\nprint(statistics.mean(marks), statistics.median(marks), statistics.mode(marks))' } },
    { exercise: { task: { en: 'Print the sample standard deviation of `heights` rounded to 2 decimals, then the population standard deviation rounded to 2 decimals.', hi: '`heights` ki sample standard deviation 2 decimal round karke, phir population standard deviation 2 decimal round karke print karo.' }, starter: 'import statistics as st\nheights = [150, 160, 165, 170, 175, 180]\n',
      test: c`import statistics as st
h = [150, 160, 165, 170, 175, 180]
assert rerun() == f"{round(st.stdev(h), 2)}\n{round(st.pstdev(h), 2)}"`, solution: 'import statistics as st\nheights = [150, 160, 165, 170, 175, 180]\nprint(round(st.stdev(heights), 2))\nprint(round(st.pstdev(heights), 2))' } },
    { exercise: { task: { en: 'Find the outliers in `values`: items more than 2 standard deviations away from the mean. Print them as a list.', hi: '`values` ke outliers dhoondho: jo mean se 2 standard deviations se zyada door hain. Unhe list ki tarah print karo.' }, starter: 'import statistics as st\nvalues = [10, 12, 11, 13, 12, 11, 40, 12, 10, 11]\n',
      test: c`import statistics as st
for v in [[10, 12, 11, 13, 12, 11, 40, 12, 10, 11], [5, 5, 5, 6]]:
    m, s = st.mean(v), st.stdev(v)
    assert rerun(values=v) == str([x for x in v if abs(x - m) > 2 * s])`, solution: 'import statistics as st\nvalues = [10, 12, 11, 13, 12, 11, 40, 12, 10, 11]\nm = st.mean(values)\ns = st.stdev(values)\nprint([x for x in values if abs(x - m) > 2 * s])' } },
    { exercise: { task: { en: 'Standardise `scores` to z-scores: (x − mean) / stdev, each rounded to 2 decimals. Print the list.', hi: '`scores` ko z-scores mein badlo: (x − mean) / stdev, har ek 2 decimal round. List print karo.' }, starter: 'import statistics as st\nscores = [55, 60, 65, 70, 75]\n',
      test: c`import statistics as st
for v in [[55, 60, 65, 70, 75], [1, 2, 3, 10]]:
    m, s = st.mean(v), st.stdev(v)
    assert rerun(scores=v) == str([round((x - m) / s, 2) for x in v])`, solution: 'import statistics as st\nscores = [55, 60, 65, 70, 75]\nm, s = st.mean(scores), st.stdev(scores)\nprint([round((x - m) / s, 2) for x in scores])' } },
    { exercise: { task: { en: 'Print the quartiles of `data` (`statistics.quantiles(data, n=4)`) and the interquartile range (Q3 − Q1) on the next line.', hi: '`data` ke quartiles (`statistics.quantiles(data, n=4)`) aur agli line mein interquartile range (Q3 − Q1) print karo.' }, starter: 'import statistics\ndata = [3, 7, 8, 5, 12, 14, 21, 13, 18]\n',
      test: c`import statistics
q = statistics.quantiles([3, 7, 8, 5, 12, 14, 21, 13, 18], n=4)
assert rerun() == f"{q}\n{q[2] - q[0]}"`, solution: 'import statistics\ndata = [3, 7, 8, 5, 12, 14, 21, 13, 18]\nq = statistics.quantiles(data, n=4)\nprint(q)\nprint(q[2] - q[0])' } },
    { exercise: { task: { en: 'Print the correlation between `ads` (money spent) and `sales`, rounded to 3 decimals, and on the next line `strong` if it is above 0.8, otherwise `weak`.', hi: '`ads` (kharch) aur `sales` ka correlation 3 decimal round karke, aur agli line mein 0.8 se upar ho to `strong`, warna `weak` print karo.' }, starter: 'import statistics as st\nads = [10, 20, 30, 40, 50]\nsales = [25, 41, 58, 79, 96]\n',
      test: c`import statistics as st
for a, s in [([10, 20, 30, 40, 50], [25, 41, 58, 79, 96]), ([1, 2, 3, 4], [4, 1, 3, 2])]:
    r = st.correlation(a, s)
    assert rerun(ads=a, sales=s) == f"{round(r, 3)}\n{'strong' if r > 0.8 else 'weak'}"`, solution: 'import statistics as st\nads = [10, 20, 30, 40, 50]\nsales = [25, 41, 58, 79, 96]\nr = st.correlation(ads, sales)\nprint(round(r, 3))\nprint("strong" if r > 0.8 else "weak")' } },
    { exercise: { task: { en: 'Generate 1000 numbers from `random.gauss(170, 10)` (heights in cm) with seed 3, then print their mean and stdev rounded to 0 decimals as ints (should be close to 170 and 10).', hi: 'Seed 3 ke saath `random.gauss(170, 10)` se 1000 numbers (cm mein heights) banao, phir unka mean aur stdev 0 decimal round karke ints ki tarah print karo (170 aur 10 ke paas hone chahiye).' }, starter: 'import random\nimport statistics as st\n',
      test: c`m, s = map(int, rerun().split())
assert 167 <= m <= 173 and 8 <= s <= 12, "Mean ≈ 170 and stdev ≈ 10 expected"`, solution: 'import random\nimport statistics as st\nrandom.seed(3)\nheights = [random.gauss(170, 10) for _ in range(1000)]\nprint(int(round(st.mean(heights))), int(round(st.stdev(heights))))' } },
    { exercise: { task: { en: 'Import only `choice` and `randint` from `random` (with `from ... import ...`) and print a random greeting from `greetings` followed by a random number 1–10.', hi: '`random` se sirf `choice` aur `randint` import karo (`from ... import ...` se) aur `greetings` se random greeting ke baad 1–10 ka random number print karo.' }, starter: 'greetings = ["Hi", "Hello", "Namaste"]\n',
      test: c`import linecache
assert "from random import" in "".join(linecache.getlines("main.py")), "Use from random import choice, randint"
for _ in range(5):
    g, n = rerun().split()
    assert g in ["Hi", "Hello", "Namaste"] and 1 <= int(n) <= 10`, solution: 'from random import choice, randint\ngreetings = ["Hi", "Hello", "Namaste"]\nprint(choice(greetings), randint(1, 10))' } },
  ],
};
