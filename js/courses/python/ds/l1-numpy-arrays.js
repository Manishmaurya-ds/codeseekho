// Python › Data science › 1. NumPy arrays: creating, shaping, indexing, masks. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'numpy-arrays',
  title: { en: 'NumPy arrays: creating, reshaping, indexing and filtering', hi: 'NumPy arrays: banana, shape badalna, indexing aur filtering' },
  blocks: [
    { en: `**NumPy** (Numerical Python) is the foundation of data science and AI in Python. pandas tables, scikit-learn models, images, audio and PyTorch tensors all work on the same idea: the NumPy **array** (\`ndarray\`).

An array is like a list, with three big differences:

1. **One type for all items** (all floats, or all ints), stored side by side in memory.
2. **Maths on the whole array at once**: \`prices * 1.18\` multiplies every price, with no loop. This is called **vectorisation** and runs in fast C code, often 50–100× faster than a Python loop.
3. **Many dimensions**: a 1-D array is a row of numbers, 2-D is a table (rows × columns), 3-D can be a colour image (height × width × 3 colours), 4-D a batch of images.

| Data | As a NumPy array |
|---|---|
| marks of 30 students in 5 subjects | shape \`(30, 5)\` |
| a 28×28 grayscale digit image | shape \`(28, 28)\`, values 0–255 |
| a 1080p colour photo | shape \`(1080, 1920, 3)\` |
| one sentence turned into an AI embedding | shape \`(768,)\` or similar |

Install on your computer with \`pip install numpy\`; it's already available here. Everyone imports it as \`np\`.`,
      hi: `**NumPy** (Numerical Python) Python mein data science aur AI ki neev hai. pandas tables, scikit-learn models, images, audio aur PyTorch tensors sab ek hi vichaar par chalte hain: NumPy **array** (\`ndarray\`).

Array list jaisa hai, teen bade farak ke saath:

1. **Saare items ka ek type** (sab floats, ya sab ints), memory mein saath-saath rakhe.
2. **Poore array par ek saath ganit**: \`prices * 1.18\` har price ko guna karta hai, bina loop. Ise **vectorisation** kehte hain aur ye tez C code mein chalta hai, aksar Python loop se 50–100× tez.
3. **Kai dimensions**: 1-D array numbers ki ek row, 2-D table (rows × columns), 3-D rangeen image (height × width × 3 rang), 4-D images ka batch.

| Data | NumPy array ki tarah |
|---|---|
| 30 students ke 5 subjects ke marks | shape \`(30, 5)\` |
| 28×28 grayscale digit image | shape \`(28, 28)\`, values 0–255 |
| 1080p rangeen photo | shape \`(1080, 1920, 3)\` |
| AI embedding mein badla ek sentence | shape \`(768,)\` ya aisa |

Apne computer par \`pip install numpy\` se install karo; yahan pehle se hai. Sab ise \`np\` naam se import karte hain.` },

    { h: { en: 'Lists vs arrays', hi: 'Lists vs arrays' } },
    { title: { en: 'Vectorised maths', hi: 'Vectorised ganit' },
      code: c`import numpy as np

prices_list = [100, 250, 80]
prices = np.array([100, 250, 80])
print(prices_list * 2)
print(prices * 2)
print(prices * 1.18)
print(prices + np.array([10, 20, 30]), prices > 90)
print(prices.sum(), prices.max(), prices.mean())
print(type(prices).__name__, prices.tolist())` },
    { how: { en: `- **Line 4** \`np.array(list)\` makes an array.
- **Line 5** \`*\` on a **list** repeats it → [100, 250, 80, 100, 250, 80].
- **Line 6** \`*\` on an **array** multiplies each item → [200 500 160]. (Arrays print without commas.)
- **Line 7** int × float gives a float array → [118.  295.   94.4].
- **Line 8** two arrays of the same size combine item by item; comparisons give a **boolean array** → [110 270 110] [ True  True False].
- **Line 9** built-in methods → 430 250 143.33333333333334.
- **Line 10** \`.tolist()\` converts back to a normal Python list → ndarray [100, 250, 80].`,
      hi: `- **Line 4** \`np.array(list)\` array banata hai.
- **Line 5** **list** par \`*\` use dohraata hai → [100, 250, 80, 100, 250, 80].
- **Line 6** **array** par \`*\` har item ko guna karta hai → [200 500 160]. (Arrays bina commas ke print hote hain.)
- **Line 7** int × float se float array → [118.  295.   94.4].
- **Line 8** ek size ke do arrays item-by-item judte hain; comparisons **boolean array** dete hain → [110 270 110] [ True  True False].
- **Line 9** built-in methods → 430 250 143.33333333333334.
- **Line 10** \`.tolist()\` wapas normal Python list banata hai → ndarray [100, 250, 80].` } },
    { title: { en: 'How much faster?', hi: 'Kitna tez?' },
      code: c`import time
import numpy as np

n = 1_000_000
nums = list(range(n))
arr = np.arange(n, dtype=np.float64)

start = time.perf_counter()
squares = [x * x for x in nums]
loop_time = time.perf_counter() - start

start = time.perf_counter()
squares_np = arr * arr
numpy_time = time.perf_counter() - start

print(squares[-1] == squares_np[-1], numpy_time < loop_time)
print(f"NumPy was about {loop_time / numpy_time:.0f}x faster here")` },
    { how: { en: `- **Line 6** \`np.arange(n)\` is NumPy's \`range\`; \`dtype=np.float64\` asks for 64-bit floats.
- **Lines 8–14** time the same job both ways.
- **Line 16** → True True.
- **Line 17** → something like "NumPy was about 30x faster here" (the exact number depends on the computer).

That's why data science code avoids Python loops over numbers: you describe the operation on the **whole array** and NumPy runs the loop in C.`,
      hi: `- **Line 6** \`np.arange(n)\` NumPy ka \`range\` hai; \`dtype=np.float64\` 64-bit floats maangta hai.
- **Line 8–14** ek hi kaam dono tareekon se naapo.
- **Line 16** → True True.
- **Line 17** → kuch aisa "NumPy was about 30x faster here" (sahi number computer par nirbhar).

Isiliye data science code numbers par Python loops se bachta hai: tum **poore array** par operation batate ho aur NumPy loop C mein chalata hai.` } },

    { h: { en: 'Creating arrays', hi: 'Arrays banana' } },
    { title: { en: 'arange, linspace, zeros, ones, full, eye, random', hi: 'arange, linspace, zeros, ones, full, eye, random' },
      code: c`import numpy as np

print(np.arange(5), np.arange(2, 10, 3))
print(np.linspace(0, 1, 5))
print(np.zeros(3), np.ones(4, dtype=int))
print(np.full((2, 3), 7))
print(np.eye(3))

rng = np.random.default_rng(seed=42)
dice = rng.integers(1, 7, size=10)
print(dice.min() >= 1, dice.max() <= 6, len(dice))
noise = rng.normal(loc=0, scale=1, size=1000)
print(abs(noise.mean()) < 0.1, round(float(noise.std()), 1))` },
    { how: { en: `- **Line 3** \`arange(start, stop, step)\` works like \`range\` → [0 1 2 3 4] [2 5 8].
- **Line 4** \`linspace(a, b, n)\` gives **n evenly spaced** numbers including both ends (great for plotting) → [0.   0.25 0.5  0.75 1.  ].
- **Line 5** → [0. 0. 0.] [1 1 1 1]. \`zeros\`/\`ones\` give floats unless you set \`dtype\`.
- **Line 6** pass a **shape tuple** for 2-D → [[7 7 7] / [7 7 7]].
- **Line 7** the 3×3 **identity matrix** (1s on the diagonal).
- **Lines 9–11** \`default_rng(seed)\` makes a random number generator. The same seed gives the same "random" numbers every run, which makes ML experiments repeatable. \`integers(1, 7)\` → dice values 1–6 → True True 10.
- **Lines 12–13** 1000 numbers from a **normal (bell-curve) distribution** with mean 0 and standard deviation 1: the sample mean is very close to 0 and the spread close to 1 → True 1.0.`,
      hi: `- **Line 3** \`arange(start, stop, step)\` \`range\` ki tarah → [0 1 2 3 4] [2 5 8].
- **Line 4** \`linspace(a, b, n)\` dono siron samet **n barabar doori wale** numbers deta hai (plotting ke liye badhiya) → [0.   0.25 0.5  0.75 1.  ].
- **Line 5** → [0. 0. 0.] [1 1 1 1]. \`dtype\` na do to \`zeros\`/\`ones\` floats dete hain.
- **Line 6** 2-D ke liye **shape tuple** do → [[7 7 7] / [7 7 7]].
- **Line 7** 3×3 **identity matrix** (diagonal par 1).
- **Line 9–11** \`default_rng(seed)\` random number generator banata hai. Wahi seed har baar wahi "random" numbers deta hai, jisse ML experiments dohraaye ja sakte hain. \`integers(1, 7)\` → dice values 1–6 → True True 10.
- **Line 12–13** **normal (ghanta-aakaar) distribution** se 1000 numbers, mean 0 aur standard deviation 1: sample ka mean 0 ke bahut paas aur failaav 1 ke paas → True 1.0.` } },

    { h: { en: 'Shape, reshape and dimensions', hi: 'Shape, reshape aur dimensions' } },
    { title: { en: 'From a row of numbers to a table', hi: 'Numbers ki row se table tak' },
      code: c`import numpy as np

a = np.arange(1, 13)
print(a.shape, a.ndim, a.size)
m = a.reshape(3, 4)
print(m)
print(m.shape, m.ndim, m.size)
print(a.reshape(2, -1).shape, a.reshape(-1, 1).shape)
print(m.T)
print(m.T.shape, m.ravel()[:5])

f = np.array([1.5, 2.7, -3.9])
print(f.dtype, f.astype(int), f.round())` },
    { how: { en: `- **Line 4** \`shape\` is a tuple of sizes per dimension; \`ndim\` the number of dimensions; \`size\` the total count → (12,) 1 12.
- **Line 5** \`reshape(3, 4)\` arranges the same 12 numbers as 3 rows × 4 columns (row by row). The sizes must multiply to 12.
- **Line 6** → [[ 1  2  3  4] / [ 5  6  7  8] / [ 9 10 11 12]].
- **Line 7** → (3, 4) 2 12.
- **Line 8** \`-1\` means "work out this size for me" → (2, 6) (12, 1). A column shape like (12, 1) is what scikit-learn expects for one feature.
- **Line 9** \`.T\` **transposes**: rows become columns.
- **Line 10** → (4, 3) [1 2 3 4 5]. \`ravel()\` flattens back to 1-D.
- **Lines 12–13** \`astype(int)\` **chops** the decimal part (towards zero), while \`round()\` rounds → float64 [ 1  2 -3] [ 2.  3. -4.].`,
      hi: `- **Line 4** \`shape\` har dimension ke size ka tuple; \`ndim\` dimensions ki ginti; \`size\` kul ginti → (12,) 1 12.
- **Line 5** \`reshape(3, 4)\` wahi 12 numbers 3 rows × 4 columns mein rakhta hai (row-by-row). Sizes ka guna 12 hona chahiye.
- **Line 6** → [[ 1  2  3  4] / [ 5  6  7  8] / [ 9 10 11 12]].
- **Line 7** → (3, 4) 2 12.
- **Line 8** \`-1\` matlab "ye size khud nikaalo" → (2, 6) (12, 1). (12, 1) jaisa column shape scikit-learn ek feature ke liye maangta hai.
- **Line 9** \`.T\` **transpose** karta hai: rows columns ban jaati hain.
- **Line 10** → (4, 3) [1 2 3 4 5]. \`ravel()\` wapas 1-D banata hai.
- **Line 12–13** \`astype(int)\` decimal hissa **kaat** deta hai (zero ki taraf), jabki \`round()\` round karta hai → float64 [ 1  2 -3] [ 2.  3. -4.].` } },

    { h: { en: 'Indexing and slicing', hi: 'Indexing aur slicing' } },
    { title: { en: 'Rows, columns and blocks', hi: 'Rows, columns aur blocks' },
      code: c`import numpy as np

marks = np.array([
    [91, 78, 85],
    [64, 88, 72],
    [99, 95, 90],
    [55, 61, 70],
])
print(marks[0], marks[-1])
print(marks[1, 2], marks[1][2])
print(marks[:, 0])
print(marks[1:3, :2])
print(marks[::2])
print(marks[:, [2, 0]])` },
    { how: { en: `- 4 students (rows) × 3 subjects (columns).
- **Line 9** one index picks a **row** → [91 78 85] [55 61 70].
- **Line 10** \`[row, column]\` picks one value (\`marks[1][2]\` also works but is slower) → 72 72.
- **Line 11** \`:\` means "all rows": the first **column** (everyone's first subject) → [91 64 99 55].
- **Line 12** rows 1–2, columns 0–1: a block → [[64 88] / [99 95]].
- **Line 13** every second row → [[91 78 85] / [99 95 90]].
- **Line 14** a **list** of indices picks columns in any order (*fancy indexing*) → [[85 91] / [72 64] / [90 99] / [70 55]].`,
      hi: `- 4 students (rows) × 3 subjects (columns).
- **Line 9** ek index ek **row** chunta hai → [91 78 85] [55 61 70].
- **Line 10** \`[row, column]\` ek value chunta hai (\`marks[1][2]\` bhi chalta hai par dheema hai) → 72 72.
- **Line 11** \`:\` matlab "saari rows": pehla **column** (sabka pehla subject) → [91 64 99 55].
- **Line 12** rows 1–2, columns 0–1: ek block → [[64 88] / [99 95]].
- **Line 13** har doosri row → [[91 78 85] / [99 95 90]].
- **Line 14** indices ki **list** columns ko kisi bhi kram mein chunti hai (*fancy indexing*) → [[85 91] / [72 64] / [90 99] / [70 55]].` } },
    { title: { en: 'Slices are views, not copies', hi: 'Slices views hain, copies nahi' },
      code: c`import numpy as np

a = np.array([1, 2, 3, 4, 5])
part = a[1:4]
part[0] = 99
print(a)

safe = a[1:4].copy()
safe[0] = -1
print(a, safe)

lst = [1, 2, 3, 4, 5]
lst_part = lst[1:4]
lst_part[0] = 99
print(lst)` },
    { how: { en: `- **Lines 4–6** a NumPy slice is a **view**: a window onto the same memory. Changing it changes the original → [ 1 99  3  4  5]. (This saves memory with big data, but surprises beginners.)
- **Lines 8–10** use \`.copy()\` when you want an independent array → [ 1 99  3  4  5] [-1  3  4].
- **Lines 12–15** Python **lists** are different: slicing a list makes a copy → [1, 2, 3, 4, 5].`,
      hi: `- **Line 4–6** NumPy slice ek **view** hai: usi memory ki khidki. Use badalne se original badalta hai → [ 1 99  3  4  5]. (Bade data mein memory bachti hai, par naye logon ko hairaan karta hai.)
- **Line 8–10** alag array chahiye to \`.copy()\` use karo → [ 1 99  3  4  5] [-1  3  4].
- **Line 12–15** Python **lists** alag hain: list ki slicing copy banati hai → [1, 2, 3, 4, 5].` } },

    { h: { en: 'Boolean masks: filtering without loops', hi: 'Boolean masks: bina loop filtering' } },
    { title: { en: 'Selecting by condition', hi: 'Condition se chunna' },
      code: c`import numpy as np

marks = np.array([45, 92, 38, 76, 55, 30, 88])
passed = marks >= 40
print(passed)
print(marks[passed], marks[marks < 40])
print(passed.sum(), passed.mean())
print(marks[(marks >= 50) & (marks < 90)], marks[(marks < 40) | (marks > 90)])
print(np.where(marks >= 40, "pass", "fail"))
print(np.where(marks < 40, 40, marks))
print(np.nonzero(marks > 80)[0], np.any(marks == 100), np.all(marks > 20))` },
    { how: { en: `- **Lines 4–5** a comparison gives a **mask**: one True/False per item → [ True  True False  True  True False  True].
- **Line 6** putting a mask inside \`[ ]\` keeps the items where it's True → [45 92 76 55 88] [38 30].
- **Line 7** True counts as 1, so \`sum\` counts and \`mean\` gives the fraction → 5 0.7142857142857143.
- **Line 8** combine masks with \`&\` (and), \`|\` (or), \`~\` (not), **with brackets around each condition** (\`and\`/\`or\` don't work on arrays) → [76 55 88] [92 38 30].
- **Line 9** \`np.where(cond, a, b)\`: a vectorised if/else → ['pass' 'pass' 'fail' 'pass' 'pass' 'fail' 'pass'].
- **Line 10** grace marks: anything below 40 becomes 40 → [45 92 40 76 55 40 88].
- **Line 11** \`nonzero\` gives the **positions** where it's True; \`any\`/\`all\` ask about the whole array → [1 6] False True.`,
      hi: `- **Line 4–5** comparison **mask** deta hai: har item ka ek True/False → [ True  True False  True  True False  True].
- **Line 6** mask ko \`[ ]\` mein daalne se wahi items bachte hain jahan True hai → [45 92 76 55 88] [38 30].
- **Line 7** True 1 gina jaata hai, isliye \`sum\` ginta hai aur \`mean\` hissa deta hai → 5 0.7142857142857143.
- **Line 8** masks ko \`&\` (and), \`|\` (or), \`~\` (not) se jodo, **har condition ke aas-paas brackets ke saath** (arrays par \`and\`/\`or\` nahi chalte) → [76 55 88] [92 38 30].
- **Line 9** \`np.where(cond, a, b)\`: vectorised if/else → ['pass' 'pass' 'fail' 'pass' 'pass' 'fail' 'pass'].
- **Line 10** grace marks: 40 se neeche sab 40 ho jaata hai → [45 92 40 76 55 40 88].
- **Line 11** \`nonzero\` True wali **positions** deta hai; \`any\`/\`all\` poore array ke baare mein poochte hain → [1 6] False True.` } },

    { h: { en: 'Joining arrays', hi: 'Arrays jodna' } },
    { title: { en: 'concatenate, vstack, hstack, column_stack', hi: 'concatenate, vstack, hstack, column_stack' },
      code: c`import numpy as np

jan = np.array([120, 95, 130])
feb = np.array([110, 105, 140])
print(np.concatenate([jan, feb]))
print(np.vstack([jan, feb]))
heights = np.array([150.0, 162.5, 171.0])
weights = np.array([48.0, 55.5, 68.0])
X = np.column_stack([heights, weights])
print(X)
print(X.shape, np.hstack([jan, feb]).shape)` },
    { how: { en: `- **Line 5** \`concatenate\` joins end to end → [120  95 130 110 105 140].
- **Line 6** \`vstack\` stacks as **rows** → [[120  95 130] / [110 105 140]].
- **Line 9** \`column_stack\` puts 1-D arrays side by side as **columns**: this is how you build a **feature matrix X** for machine learning (one row per example, one column per feature).
- **Line 10** → [[150.   48. ] / [162.5  55.5] / [171.   68. ]].
- **Line 11** → (3, 2) (6,).`,
      hi: `- **Line 5** \`concatenate\` ek ke baad ek jodta hai → [120  95 130 110 105 140].
- **Line 6** \`vstack\` **rows** ki tarah rakhta hai → [[120  95 130] / [110 105 140]].
- **Line 9** \`column_stack\` 1-D arrays ko **columns** ki tarah saath rakhta hai: machine learning ke liye **feature matrix X** aise hi banti hai (har example ki ek row, har feature ka ek column).
- **Line 10** → [[150.   48. ] / [162.5  55.5] / [171.   68. ]].
- **Line 11** → (3, 2) (6,).` } },
    { tip: { en: `When a NumPy result looks strange, print \`.shape\` first. Most bugs in data science and deep learning code are **shape mismatches**: a (100,) array where (100, 1) was needed, or rows and columns swapped.`,
      hi: `NumPy ka result ajeeb lage to pehle \`.shape\` print karo. Data science aur deep learning code ke zyaadatar bugs **shape mismatch** hote hain: jahan (100, 1) chahiye tha wahan (100,) array, ya rows aur columns ulte.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\nprint(np.array([1, 2, 3]) * 3)', answer: '[3 6 9]', out: true, why: { en: 'Each item is multiplied.', hi: 'Har item guna hota hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\nprint(np.arange(12).reshape(3, 4).shape)', answer: '(3, 4)', out: true, why: { en: '3 rows × 4 columns.', hi: '3 rows × 4 columns.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\nm = np.arange(1, 10).reshape(3, 3)\nprint(m[:, 1])', answer: '[2 5 8]', out: true, why: { en: 'All rows, column 1.', hi: 'Saari rows, column 1.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\na = np.array([5, 12, 7, 20])\nprint(a[a > 6])', answer: '[12  7 20]', out: true, why: { en: 'The mask keeps items above 6.', hi: 'Mask 6 se upar wale items rakhta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\na = np.array([1, 2, 3])\nb = a[:2]\nb[0] = 50\nprint(a[0])', answer: '50', out: true, why: { en: 'A slice is a view on the same data.', hi: 'Slice usi data ka view hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\nprint(np.linspace(0, 10, 3))', answer: '[ 0.  5. 10.]', out: true, why: { en: '3 evenly spaced numbers including both ends.', hi: 'Dono siron samet 3 barabar doori wale numbers.' } },
      { q: { en: 'Which correctly keeps values between 10 and 20?', hi: 'Kaunsa 10 aur 20 ke beech ki values sahi rakhta hai?' }, options: ['a[a > 10 and a < 20]', 'a[(a > 10) & (a < 20)]', 'a[a > 10 & a < 20]'], answer: 1, why: { en: 'Use & with brackets around each comparison.', hi: 'Har comparison ke aas-paas brackets ke saath & use karo.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\nprint((np.array([3, 8, 1, 9]) > 2).sum())', answer: '3', out: true, why: { en: 'True counts as 1.', hi: 'True 1 gina jaata hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Using `np.arange` and **no loop**, print the squares of the numbers 1 to `n` as a Python list (use `.tolist()`).', hi: '`np.arange` se aur **bina loop**, 1 se `n` tak ke numbers ke squares Python list ki tarah print karo (`.tolist()` use karo).' }, starter: 'import numpy as np\n\nn = 10\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "for " not in src and "while" not in src, "No loops: use array maths"
assert rerun() == str([i * i for i in range(1, 11)])
assert rerun(n=3) == "[1, 4, 9]"`, solution: 'import numpy as np\n\nn = 10\nnums = np.arange(1, n + 1)\nprint((nums ** 2).tolist())' } },
    { exercise: { task: { en: 'Write `to_fahrenheit(celsius)` that takes a NumPy array of Celsius temperatures and returns a NumPy array in Fahrenheit (F = C × 9/5 + 32), with no loop.', hi: '`to_fahrenheit(celsius)` likho jo Celsius temperatures ka NumPy array le aur Fahrenheit (F = C × 9/5 + 32) ka NumPy array lautaye, bina loop.' }, starter: 'import numpy as np\n\ndef to_fahrenheit(celsius):\n    pass\n',
      test: c`import numpy as np, linecache
assert "for " not in "".join(linecache.getlines("main.py")), "No loops"
out = to_fahrenheit(np.array([0, 100, 37, -40]))
assert isinstance(out, np.ndarray) and np.allclose(out, [32, 212, 98.6, -40]), f"Got {out}"`, solution: 'import numpy as np\n\ndef to_fahrenheit(celsius):\n    return celsius * 9 / 5 + 32' } },
    { exercise: { task: { en: 'Make a 3×4 matrix of the numbers 0–11 with `arange` and `reshape`. Print its shape, then its second row as a list, then its last column as a list (one per line).', hi: '`arange` aur `reshape` se 0–11 numbers ka 3×4 matrix banao. Uska shape print karo, phir doosri row list ki tarah, phir aakhri column list ki tarah (har ek alag line mein).' }, starter: 'import numpy as np\n',
      test: c`assert rerun() == "(3, 4)\n[4, 5, 6, 7]\n[3, 7, 11]"`, solution: 'import numpy as np\n\nm = np.arange(12).reshape(3, 4)\nprint(m.shape)\nprint(m[1].tolist())\nprint(m[:, -1].tolist())' } },
    { exercise: { task: { en: 'Write `checkerboard(n)` returning an n×n integer array of 0s and 1s in a checkerboard pattern, with 0 in the top-left corner. Use slicing with steps, not loops.', hi: '`checkerboard(n)` likho jo checkerboard pattern mein 0 aur 1 ka n×n integer array lautaye, top-left kone mein 0. Loops nahi, step wali slicing use karo.' }, starter: 'import numpy as np\n\ndef checkerboard(n):\n    pass\n',
      test: c`import numpy as np, linecache
assert "for " not in "".join(linecache.getlines("main.py")), "Use slicing, not loops"
assert checkerboard(4).tolist() == [[0, 1, 0, 1], [1, 0, 1, 0], [0, 1, 0, 1], [1, 0, 1, 0]]
assert checkerboard(1).tolist() == [[0]] and checkerboard(3).sum() == 4`, solution: 'import numpy as np\n\ndef checkerboard(n):\n    board = np.zeros((n, n), dtype=int)\n    board[::2, 1::2] = 1\n    board[1::2, ::2] = 1\n    return board' } },
    { exercise: { task: { en: 'Write `frame(n)`: an n×n integer array with 1s on the border and 0s inside (n ≥ 2). Hint: start with ones and set the inner block to 0.', hi: '`frame(n)` likho: n×n integer array jiske kinaaron par 1 aur andar 0 ho (n ≥ 2). Hint: ones se shuru karke andar ka block 0 karo.' }, starter: 'import numpy as np\n\ndef frame(n):\n    pass\n',
      test: c`assert frame(4).tolist() == [[1, 1, 1, 1], [1, 0, 0, 1], [1, 0, 0, 1], [1, 1, 1, 1]]
assert frame(2).tolist() == [[1, 1], [1, 1]] and frame(5).sum() == 16`, solution: 'import numpy as np\n\ndef frame(n):\n    m = np.ones((n, n), dtype=int)\n    m[1:-1, 1:-1] = 0\n    return m' } },
    { exercise: { task: { en: 'Write `passed(marks, cutoff=40)` that returns a NumPy array of only the marks at or above `cutoff`, using a boolean mask.', hi: '`passed(marks, cutoff=40)` likho jo boolean mask se sirf `cutoff` ya usse upar ke marks ka NumPy array lautaye.' }, starter: 'import numpy as np\n\ndef passed(marks, cutoff=40):\n    pass\n',
      test: c`import numpy as np
m = np.array([45, 92, 38, 76, 40, 30])
assert passed(m).tolist() == [45, 92, 76, 40] and passed(m, 80).tolist() == [92] and passed(m, 100).tolist() == []`, solution: 'import numpy as np\n\ndef passed(marks, cutoff=40):\n    return marks[marks >= cutoff]' } },
    { exercise: { task: { en: 'Write `count_between(a, lo, hi)` returning how many values satisfy lo ≤ x ≤ hi, as a Python int, using a combined mask and `.sum()`.', hi: '`count_between(a, lo, hi)` likho jo lautaye ki kitni values lo ≤ x ≤ hi hain, Python int ki tarah, jode hue mask aur `.sum()` se.' }, starter: 'import numpy as np\n\ndef count_between(a, lo, hi):\n    pass\n',
      test: c`import numpy as np
a = np.array([5, 10, 15, 20, 25, 30])
r = count_between(a, 10, 25)
assert r == 4 and isinstance(r, int), f"Got {r!r}; convert with int()"
assert count_between(a, 31, 40) == 0 and count_between(np.array([1.5, 2.5]), 1.5, 1.5) == 1`, solution: 'import numpy as np\n\ndef count_between(a, lo, hi):\n    return int(((a >= lo) & (a <= hi)).sum())' } },
    { exercise: { task: { en: 'Write `clean_readings(a)` that returns a **new** array where negative readings (sensor errors) become 0, using `np.where`. The original array must not change.', hi: '`clean_readings(a)` likho jo `np.where` se **naya** array lautaye jisme negative readings (sensor errors) 0 ho jaayein. Original array nahi badalna chahiye.' }, starter: 'import numpy as np\n\ndef clean_readings(a):\n    pass\n',
      test: c`import numpy as np
a = np.array([3.5, -1.0, 2.0, -0.5])
out = clean_readings(a)
assert out.tolist() == [3.5, 0.0, 2.0, 0.0] and a.tolist() == [3.5, -1.0, 2.0, -0.5], "Don't change the original"`, solution: 'import numpy as np\n\ndef clean_readings(a):\n    return np.where(a < 0, 0, a)' } },
    { exercise: { task: { en: 'Write `min_max_scale(a)` that rescales an array to the range 0–1: (x − min) / (max − min). This is a standard step before training ML models. If all values are equal, return an array of zeros.', hi: '`min_max_scale(a)` likho jo array ko 0–1 range mein badle: (x − min) / (max − min). ML models train karne se pehle ye aam kadam hai. Saari values barabar hon to zeros ka array lautao.' }, starter: 'import numpy as np\n\ndef min_max_scale(a):\n    pass\n',
      test: c`import numpy as np
assert np.allclose(min_max_scale(np.array([10, 20, 30, 50])), [0, 0.25, 0.5, 1])
assert np.allclose(min_max_scale(np.array([7, 7, 7])), [0, 0, 0])
assert np.allclose(min_max_scale(np.array([-5.0, 5.0])), [0, 1])`, solution: 'import numpy as np\n\ndef min_max_scale(a):\n    lo, hi = a.min(), a.max()\n    if hi == lo:\n        return np.zeros(a.shape)\n    return (a - lo) / (hi - lo)' } },
    { exercise: { task: { en: 'Write `split_alternate(a)` that returns a tuple: (items at even positions, items at odd positions), both as NumPy arrays, using step slicing.', hi: '`split_alternate(a)` likho jo tuple lautaye: (even positions ke items, odd positions ke items), dono NumPy arrays, step slicing se.' }, starter: 'import numpy as np\n\ndef split_alternate(a):\n    pass\n',
      test: c`import numpy as np
e, o = split_alternate(np.array([10, 11, 12, 13, 14]))
assert e.tolist() == [10, 12, 14] and o.tolist() == [11, 13]
e2, o2 = split_alternate(np.array([1]))
assert e2.tolist() == [1] and o2.tolist() == []`, solution: 'import numpy as np\n\ndef split_alternate(a):\n    return a[::2], a[1::2]' } },
    { exercise: { task: { en: '**[LeetCode 1572: Matrix Diagonal Sum](https://leetcode.com/problems/matrix-diagonal-sum/)**, the NumPy way. Write `diagonal_sum(m)` for a square array: the sum of both diagonals, counting the centre only once. Use fancy indexing (`m[i, i]` with an array of i), not loops. Return a Python int.', hi: '**[LeetCode 1572: Matrix Diagonal Sum](https://leetcode.com/problems/matrix-diagonal-sum/)**, NumPy tareeke se. Square array ke liye `diagonal_sum(m)` likho: dono diagonals ka jod, beech wala sirf ek baar. Loops nahi, fancy indexing (`i` ke array ke saath `m[i, i]`) use karo. Python int lautao.' }, starter: 'import numpy as np\n\ndef diagonal_sum(m):\n    pass\n',
      test: c`import numpy as np, linecache
assert "for " not in "".join(linecache.getlines("main.py")), "No loops"
assert diagonal_sum(np.arange(1, 10).reshape(3, 3)) == 25
assert diagonal_sum(np.ones((4, 4), dtype=int)) == 8 and diagonal_sum(np.array([[5]])) == 5
assert isinstance(diagonal_sum(np.array([[5]])), int)`, solution: 'import numpy as np\n\ndef diagonal_sum(m):\n    n = len(m)\n    i = np.arange(n)\n    total = m[i, i].sum() + m[i, n - 1 - i].sum()\n    if n % 2 == 1:\n        total -= m[n // 2, n // 2]\n    return int(total)' } },
    { exercise: { task: { en: 'Write `one_hot(labels, n_classes)`: for an integer array of class labels, return a 2-D float array with one row per label and a 1.0 in that label\'s column (used to train classifiers). Use fancy indexing.', hi: '`one_hot(labels, n_classes)` likho: class labels ke integer array ke liye 2-D float array lautao jisme har label ki ek row ho aur us label ke column mein 1.0 (classifiers train karne mein use hota hai). Fancy indexing use karo.' }, starter: 'import numpy as np\n\ndef one_hot(labels, n_classes):\n    pass\n',
      test: c`import numpy as np
out = one_hot(np.array([0, 2, 1, 2]), 3)
assert out.shape == (4, 3) and out.tolist() == [[1, 0, 0], [0, 0, 1], [0, 1, 0], [0, 0, 1]], f"Got {out}"
assert one_hot(np.array([4]), 5).tolist() == [[0, 0, 0, 0, 1]]`, solution: 'import numpy as np\n\ndef one_hot(labels, n_classes):\n    out = np.zeros((len(labels), n_classes))\n    out[np.arange(len(labels)), labels] = 1.0\n    return out' } },
    { exercise: { task: { en: 'A grayscale image is a 2-D array. Write `crop(img, top, left, h, w)` returning the h×w block starting at (top, left), and `mirror(img)` returning the image flipped left-to-right.', hi: 'Grayscale image 2-D array hai. `crop(img, top, left, h, w)` likho jo (top, left) se shuru h×w block lautaye, aur `mirror(img)` jo image ko baayein-daayein palat kar lautaye.' }, starter: 'import numpy as np\n\ndef crop(img, top, left, h, w):\n    pass\n\ndef mirror(img):\n    pass\n',
      test: c`import numpy as np
img = np.arange(20).reshape(4, 5)
assert crop(img, 1, 2, 2, 3).tolist() == [[7, 8, 9], [12, 13, 14]]
assert mirror(img)[0].tolist() == [4, 3, 2, 1, 0] and mirror(img).shape == (4, 5)
assert crop(img, 0, 0, 4, 5).tolist() == img.tolist()`, solution: 'import numpy as np\n\ndef crop(img, top, left, h, w):\n    return img[top:top + h, left:left + w]\n\ndef mirror(img):\n    return img[:, ::-1]' } },
    { exercise: { task: { en: 'Write `feature_matrix(*columns)` that takes any number of equal-length 1-D arrays and returns a 2-D array with one column per input (use `np.column_stack`). Then print the shape for `heights`, `weights` and `ages`.', hi: '`feature_matrix(*columns)` likho jo barabar lambai ke kitne bhi 1-D arrays le aur har input ka ek column wala 2-D array lautaye (`np.column_stack` use karo). Phir `heights`, `weights` aur `ages` ke liye shape print karo.' }, starter: 'import numpy as np\n\nheights = np.array([150, 162, 171, 158])\nweights = np.array([48, 55, 68, 52])\nages = np.array([19, 20, 22, 21])\n',
      test: c`import numpy as np
X = feature_matrix(np.array([1, 2]), np.array([3, 4]))
assert X.tolist() == [[1, 3], [2, 4]]
assert rerun() == "(4, 3)"`, solution: 'import numpy as np\n\n\ndef feature_matrix(*columns):\n    return np.column_stack(columns)\n\n\nheights = np.array([150, 162, 171, 158])\nweights = np.array([48, 55, 68, 52])\nages = np.array([19, 20, 22, 21])\nprint(feature_matrix(heights, weights, ages).shape)' } },
    { exercise: { task: { en: 'Write `double_first_row(m)` that returns a **new** matrix with the first row doubled, leaving `m` unchanged (remember: slices are views).', hi: '`double_first_row(m)` likho jo pehli row double karke **naya** matrix lautaye, `m` ko bina badle (yaad rakho: slices views hain).' }, starter: 'import numpy as np\n\ndef double_first_row(m):\n    pass\n',
      test: c`import numpy as np
m = np.array([[1, 2], [3, 4]])
out = double_first_row(m)
assert out.tolist() == [[2, 4], [3, 4]] and m.tolist() == [[1, 2], [3, 4]], "m must not change"`, solution: 'import numpy as np\n\ndef double_first_row(m):\n    out = m.copy()\n    out[0] *= 2\n    return out' } },
    { exercise: { task: { en: 'Grace marks: write `apply_grace(marks, grace=5)` that adds `grace` only to marks **below 40**, but never takes a mark above 40 (so 37 → 40, 30 → 35, 50 → 50). Use `np.where` and `np.minimum`.', hi: 'Grace marks: `apply_grace(marks, grace=5)` likho jo sirf **40 se neeche** ke marks mein `grace` jode, par kisi mark ko 40 se upar na le jaaye (37 → 40, 30 → 35, 50 → 50). `np.where` aur `np.minimum` use karo.' }, starter: 'import numpy as np\n\ndef apply_grace(marks, grace=5):\n    pass\n',
      test: c`import numpy as np
assert apply_grace(np.array([37, 30, 50, 40, 39])).tolist() == [40, 35, 50, 40, 40]
assert apply_grace(np.array([20, 35]), grace=10).tolist() == [30, 40]`, solution: 'import numpy as np\n\ndef apply_grace(marks, grace=5):\n    return np.where(marks < 40, np.minimum(marks + grace, 40), marks)' } },
    { exercise: { task: { en: 'Write `top_students(names, marks, cutoff)` where `names` and `marks` are NumPy arrays of the same length: return a Python list of the names whose mark is at least `cutoff`, in the original order.', hi: '`top_students(names, marks, cutoff)` likho jahan `names` aur `marks` barabar lambai ke NumPy arrays hain: jinke marks kam se kam `cutoff` hon unke naam original kram mein Python list ki tarah lautao.' }, starter: 'import numpy as np\n\ndef top_students(names, marks, cutoff):\n    pass\n',
      test: c`import numpy as np
names = np.array(["Asha", "Ravi", "Meera", "Kabir"])
marks = np.array([88, 72, 95, 60])
assert top_students(names, marks, 80) == ["Asha", "Meera"] and top_students(names, marks, 100) == []
assert type(top_students(names, marks, 0)) is list`, solution: 'import numpy as np\n\ndef top_students(names, marks, cutoff):\n    return names[marks >= cutoff].tolist()' } },
  ],
};
