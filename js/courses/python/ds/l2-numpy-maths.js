// Python › Data science › 2. NumPy maths: axis, broadcasting, sorting, statistics, linear algebra, AI building blocks. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'numpy-maths',
  title: { en: 'NumPy maths: axis, broadcasting, statistics and the maths behind AI', hi: 'NumPy ganit: axis, broadcasting, statistics aur AI ke peeche ka ganit' },
  blocks: [
    { en: `This lesson covers the NumPy operations you'll use every day in data analysis and machine learning:

- **Aggregations along an axis**: totals per row, averages per column.
- **Broadcasting**: combining arrays of different shapes without loops.
- **Sorting and ranking**: \`sort\`, \`argsort\`, \`unique\`, top-k.
- **Statistics**: mean, median, standard deviation, percentiles, and handling missing values (\`NaN\`).
- **Linear algebra**: matrix multiplication with \`@\`, solving equations.
- **AI building blocks**: sigmoid, ReLU, softmax, cosine similarity, mean squared error: the formulas that neural networks and search engines use, each a single line of NumPy.

**The axis rule** (the most confusing part for beginners): \`axis=0\` means "go **down** the rows" (the result has one value **per column**); \`axis=1\` means "go **across** the columns" (one value **per row**).`,
      hi: `Ye lesson un NumPy operations ko cover karta hai jo data analysis aur machine learning mein roz kaam aate hain:

- **Axis ke saath aggregations**: har row ka total, har column ka average.
- **Broadcasting**: alag shapes ke arrays bina loop jodna.
- **Sorting aur ranking**: \`sort\`, \`argsort\`, \`unique\`, top-k.
- **Statistics**: mean, median, standard deviation, percentiles, aur missing values (\`NaN\`) sambhalna.
- **Linear algebra**: \`@\` se matrix multiplication, equations hal karna.
- **AI building blocks**: sigmoid, ReLU, softmax, cosine similarity, mean squared error: wo formulas jo neural networks aur search engines use karte hain, har ek NumPy ki ek line.

**Axis ka niyam** (naye logon ke liye sabse uljhan wala hissa): \`axis=0\` matlab "rows mein **neeche** jao" (result mein **har column** ki ek value); \`axis=1\` matlab "columns mein **aar-paar** jao" (**har row** ki ek value).` },

    { h: { en: 'Aggregating along an axis', hi: 'Axis ke saath aggregate karna' } },
    { title: { en: 'Report card maths', hi: 'Report card ka ganit' },
      code: c`import numpy as np

names = np.array(["Asha", "Ravi", "Meera", "Kabir"])
subjects = np.array(["Maths", "Science", "English"])
marks = np.array([
    [91, 78, 85],
    [64, 88, 72],
    [99, 95, 90],
    [55, 61, 70],
])
print(marks.sum(axis=1))
print(marks.mean(axis=0).round(1))
print(marks.max(axis=0), marks.std(axis=0).round(2))
print(names[marks.sum(axis=1).argmax()])
print(subjects[marks.argmax(axis=1)])
print(marks.sum(), marks.mean().round(2))` },
    { how: { en: `- **Line 11** \`axis=1\`: across each row → one total per **student** → [254 224 284 186].
- **Line 12** \`axis=0\`: down each column → one average per **subject** → [77.2 80.5 79.2].
- **Line 13** highest mark and spread (standard deviation) per subject → [99 95 90] [18.25 12.78  8.47].
- **Line 14** \`argmax\` gives the **position** of the largest value; use it to look up the name → Meera.
- **Line 15** \`argmax(axis=1)\`: each student's best subject position, then turned into names with fancy indexing → ['Maths' 'Science' 'Maths' 'English'].
- **Line 16** without an axis, the whole array → 948 79.0.`,
      hi: `- **Line 11** \`axis=1\`: har row ke aar-paar → har **student** ka ek total → [254 224 284 186].
- **Line 12** \`axis=0\`: har column mein neeche → har **subject** ka ek average → [77.2 80.5 79.2].
- **Line 13** har subject ke sabse zyada marks aur failaav (standard deviation) → [99 95 90] [18.25 12.78  8.47].
- **Line 14** \`argmax\` sabse badi value ki **position** deta hai; usse naam dhoondho → Meera.
- **Line 15** \`argmax(axis=1)\`: har student ke best subject ki position, phir fancy indexing se naam → ['Maths' 'Science' 'Maths' 'English'].
- **Line 16** bina axis ke poora array → 948 79.0.` } },

    { h: { en: 'Broadcasting', hi: 'Broadcasting' } },
    { en: `When two arrays have different shapes, NumPy **stretches** the smaller one (without copying data) if the shapes are compatible. Compare shapes **from the right**: each pair of sizes must be equal, or one of them must be 1.

| Shapes | Works? | What happens |
|---|---|---|
| (4, 3) and a single number | yes | the number is used everywhere |
| (4, 3) and (3,) | yes | the row is applied to **every row** |
| (4, 3) and (4, 1) | yes | the column is applied to **every column** |
| (3, 1) and (1, 3) | yes | result is (3, 3): every pair |
| (4, 3) and (4,) | **no** | 3 vs 4 don't match; reshape to (4, 1) first |`,
      hi: `Jab do arrays ke shapes alag hon, NumPy chhote wale ko (data copy kiye bina) **khinch** deta hai, agar shapes compatible hon. Shapes ko **daayein se** milao: har jode ke sizes barabar hon, ya unme se ek 1 ho.

| Shapes | Chalega? | Kya hota hai |
|---|---|---|
| (4, 3) aur ek number | haan | number har jagah lagta hai |
| (4, 3) aur (3,) | haan | row **har row** par lagti hai |
| (4, 3) aur (4, 1) | haan | column **har column** par lagta hai |
| (3, 1) aur (1, 3) | haan | result (3, 3): har joda |
| (4, 3) aur (4,) | **nahi** | 3 aur 4 mel nahi khaate; pehle (4, 1) mein reshape karo |` },
    { title: { en: 'Centring, weighting and tables without loops', hi: 'Bina loop centring, weighting aur tables' },
      code: c`import numpy as np

marks = np.array([[91, 78, 85], [64, 88, 72], [99, 95, 90], [55, 61, 70]])
centred = marks - marks.mean(axis=0)
print(centred)

weights = np.array([0.5, 0.3, 0.2])
print(marks * weights)
print(marks @ weights)

bonus = np.array([[5], [0], [0], [10]])
print((marks + bonus)[:, 0])

n = np.arange(1, 4)
print(n[:, np.newaxis] * n[np.newaxis, :])
try:
    marks + np.array([1, 2, 3, 4])
except ValueError as e:
    print("ValueError: shapes don't fit")` },
    { how: { en: `- **Line 4** (4, 3) minus (3,): each subject's average is subtracted from that subject's column. This "centring" is a standard preprocessing step in ML → [[ 13.75  -2.5    5.75] / [-13.25   7.5   -7.25] / [ 21.75  14.5   10.75] / [-22.25 -19.5   -9.25]].
- **Line 8** each column multiplied by its weight.
- **Line 9** \`@\` (matrix × vector) multiplies **and adds** across each row: the weighted score per student → [85.9 72.8 96.  59.8].
- **Lines 11–12** a (4, 1) column: a different bonus for each student, added to all their subjects → [96 64 99 65].
- **Line 15** \`np.newaxis\` turns (3,) into (3, 1) or (1, 3); multiplying them gives every pair: a times table → [[1 2 3] / [2 4 6] / [3 6 9]].
- **Lines 16–19** (4, 3) + (4,) doesn't fit → ValueError: shapes don't fit. The fix would be \`np.array([1, 2, 3, 4])[:, np.newaxis]\`.`,
      hi: `- **Line 4** (4, 3) minus (3,): har subject ka average us subject ke column se ghat jaata hai. Ye "centring" ML ka aam preprocessing kadam hai → [[ 13.75  -2.5    5.75] / [-13.25   7.5   -7.25] / [ 21.75  14.5   10.75] / [-22.25 -19.5   -9.25]].
- **Line 8** har column apne weight se guna.
- **Line 9** \`@\` (matrix × vector) har row mein guna **aur jod** karta hai: har student ka weighted score → [85.9 72.8 96.  59.8].
- **Line 11–12** (4, 1) column: har student ka alag bonus, uske saare subjects mein juda → [96 64 99 65].
- **Line 15** \`np.newaxis\` (3,) ko (3, 1) ya (1, 3) banata hai; unka guna har joda deta hai: pahada → [[1 2 3] / [2 4 6] / [3 6 9]].
- **Line 16–19** (4, 3) + (4,) fit nahi hota → ValueError: shapes don't fit. Fix hota \`np.array([1, 2, 3, 4])[:, np.newaxis]\`.` } },

    { h: { en: 'Sorting, ranking and counting', hi: 'Sorting, ranking aur counting' } },
    { title: { en: 'sort, argsort, unique, cumsum, percentile', hi: 'sort, argsort, unique, cumsum, percentile' },
      code: c`import numpy as np

names = np.array(["Asha", "Ravi", "Meera", "Kabir"])
totals = np.array([254, 224, 284, 186])
print(np.sort(totals), np.sort(totals)[::-1])
order = np.argsort(-totals)
print(names[order], totals[order])
print(names[order[:2]])

ratings = np.array([5, 3, 5, 4, 5, 3, 1])
values, counts = np.unique(ratings, return_counts=True)
print(values, counts, values[counts.argmax()])

print(np.cumsum([500, -200, -100, 300]))
print(np.median([40, 55, 62, 70, 85, 90, 95]), np.percentile([40, 55, 62, 70, 85, 90, 95], [25, 75]))` },
    { how: { en: `- **Line 5** \`np.sort\` returns a sorted copy; \`[::-1]\` reverses it → [186 224 254 284] [284 254 224 186].
- **Line 6** \`argsort\` returns the **positions** that would sort the array. Sorting \`-totals\` gives highest first.
- **Line 7** use those positions to reorder **another** array: a ranking → ['Meera' 'Asha' 'Ravi' 'Kabir'] [284 254 224 186].
- **Line 8** top 2 → ['Meera' 'Asha'].
- **Lines 11–12** \`unique(..., return_counts=True)\` = distinct values and how often each appears; the most common rating → [1 3 4 5] [1 2 1 3] 5.
- **Line 14** running total of a bank balance → [500 300 200 500].
- **Line 15** median (middle value) and the 25th/75th percentiles (quarter and three-quarter points) → 70.0 [58.5 87.5].`,
      hi: `- **Line 5** \`np.sort\` sorted copy lautata hai; \`[::-1]\` ulta karta hai → [186 224 254 284] [284 254 224 186].
- **Line 6** \`argsort\` wo **positions** lautata hai jinse array sort hoga. \`-totals\` sort karne se sabse bada pehle.
- **Line 7** un positions se **doosra** array kram mein lagao: ranking → ['Meera' 'Asha' 'Ravi' 'Kabir'] [284 254 224 186].
- **Line 8** top 2 → ['Meera' 'Asha'].
- **Line 11–12** \`unique(..., return_counts=True)\` = alag values aur har ek kitni baar; sabse aam rating → [1 3 4 5] [1 2 1 3] 5.
- **Line 14** bank balance ka chalta total → [500 300 200 500].
- **Line 15** median (beech ki value) aur 25th/75th percentiles (chauthai aur teen-chauthai point) → 70.0 [58.5 87.5].` } },
    { title: { en: 'Missing values: NaN', hi: 'Missing values: NaN' },
      code: c`import numpy as np

temps = np.array([31.5, np.nan, 33.0, 29.5, np.nan])
print(temps.mean(), np.nanmean(temps), np.nanmax(temps))
print(np.isnan(temps), np.isnan(temps).sum())
print(temps[~np.isnan(temps)])
filled = np.where(np.isnan(temps), np.nanmean(temps), temps)
print(filled.round(2))
print(np.nan == np.nan)` },
    { how: { en: `- **Line 3** \`np.nan\` ("not a number") marks a missing value. It's a float.
- **Line 4** any maths with NaN gives NaN, so \`mean\` is nan; the \`nan…\` versions skip missing values → nan 31.333333333333332 33.0.
- **Line 5** \`np.isnan\` finds them → [False  True False False  True] 2.
- **Line 6** \`~\` flips the mask: keep only real values → [31.5 33.  29.5].
- **Lines 7–8** fill gaps with the average (a simple **imputation**) → [31.5  31.33 33.   29.5  31.33].
- **Line 9** → False: NaN isn't equal even to itself, so always test with \`np.isnan\`, never \`== np.nan\`.`,
      hi: `- **Line 3** \`np.nan\` ("not a number") gayab value ko chinhit karta hai. Ye float hai.
- **Line 4** NaN ke saath koi bhi ganit NaN deta hai, isliye \`mean\` nan hai; \`nan…\` versions gayab values chhod dete hain → nan 31.333333333333332 33.0.
- **Line 5** \`np.isnan\` unhe dhoondhta hai → [False  True False False  True] 2.
- **Line 6** \`~\` mask palat deta hai: sirf asli values rakho → [31.5 33.  29.5].
- **Line 7–8** khaali jagah average se bharo (saral **imputation**) → [31.5  31.33 33.   29.5  31.33].
- **Line 9** → False: NaN khud ke barabar bhi nahi, isliye hamesha \`np.isnan\` se test karo, \`== np.nan\` se kabhi nahi.` } },

    { h: { en: 'Linear algebra', hi: 'Linear algebra' } },
    { title: { en: 'Solving equations and a neural-network layer', hi: 'Equations hal karna aur neural-network layer' },
      code: c`import numpy as np

# 2 pens + 3 notebooks = 130 rupees; 1 pen - 1 notebook = -15 rupees
A = np.array([[2, 3], [1, -1]])
b = np.array([130, -15])
pen, notebook = np.linalg.solve(A, b)
print(round(float(pen), 2), round(float(notebook), 2), round(float(np.linalg.det(A)), 6))

X = np.array([[1.0, 2.0], [0.5, -1.0]])
W = np.array([[0.2, -0.5, 1.0], [0.4, 0.3, -0.2]])
bias = np.array([0.1, 0.0, -0.1])
z = X @ W + bias
print(X.shape, W.shape, z.shape)
print(z)
print(np.maximum(z, 0))` },
    { how: { en: `- **Lines 4–6** write the equations as a matrix \`A\` (coefficients) and vector \`b\` (right-hand sides); \`np.linalg.solve\` finds the unknowns → 17.0 32.0, with determinant -5.0 (non-zero means there's exactly one solution).
- **Lines 9–12** this is **one layer of a neural network**: 2 examples with 2 features each (\`X\`), 3 neurons with their weights (\`W\`, one column each) and biases.
- **Line 13** for \`X @ W\` the inner sizes must match: (2, **2**) @ (**2**, 3) → (2, 3) → (2, 2) (2, 3) (2, 3).
- **Line 14** each output = sum of input × weight, plus bias → [[ 1.1   0.1   0.5 ] / [-0.2  -0.55  0.6 ]].
- **Line 15** **ReLU** (\`max(0, z)\`) is the most common activation function: negatives become 0 → [[1.1 0.1 0.5] / [0.  0.  0.6]].

Deep learning libraries like PyTorch do exactly this, with millions of weights, on a GPU.`,
      hi: `- **Line 4–6** equations ko matrix \`A\` (coefficients) aur vector \`b\` (daayein ki values) mein likho; \`np.linalg.solve\` anjaan nikaalta hai → 17.0 32.0, determinant -5.0 (non-zero matlab bilkul ek hal).
- **Line 9–12** ye **neural network ki ek layer** hai: 2 examples, har ek mein 2 features (\`X\`), 3 neurons apne weights ke saath (\`W\`, har ek ka ek column) aur biases.
- **Line 13** \`X @ W\` ke liye andar ke sizes milne chahiye: (2, **2**) @ (**2**, 3) → (2, 3) → (2, 2) (2, 3) (2, 3).
- **Line 14** har output = input × weight ka jod, plus bias → [[ 1.1   0.1   0.5 ] / [-0.2  -0.55  0.6 ]].
- **Line 15** **ReLU** (\`max(0, z)\`) sabse aam activation function hai: negatives 0 ban jaate hain → [[1.1 0.1 0.5] / [0.  0.  0.6]].

PyTorch jaisi deep learning libraries bilkul yahi karti hain, laakhon weights ke saath, GPU par.` } },

    { h: { en: 'The maths behind AI, in one line each', hi: 'AI ke peeche ka ganit, har ek ek line mein' } },
    { title: { en: 'sigmoid, softmax and cosine similarity', hi: 'sigmoid, softmax aur cosine similarity' },
      code: c`import numpy as np

z = np.array([-2.0, 0.0, 2.0])
print((1 / (1 + np.exp(-z))).round(3))

scores = np.array([2.0, 1.0, 0.1])
exp = np.exp(scores - scores.max())
probs = exp / exp.sum()
print(probs.round(3), round(float(probs.sum()), 6))

cat = np.array([0.9, 0.1, 0.3])
dog = np.array([0.8, 0.2, 0.35])
car = np.array([0.1, 0.9, 0.0])


def cosine(a, b):
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))


print(round(cosine(cat, dog), 3), round(cosine(cat, car), 3))` },
    { how: { en: `- **Line 4** **sigmoid** squashes any number into 0–1, so it can be read as a probability (used in logistic regression and yes/no classifiers) → [0.119 0.5   0.881].
- **Lines 6–9** **softmax** turns a list of scores into probabilities that add up to 1 (the last step of image classifiers and of a language model choosing the next word). Subtracting the max first avoids overflow with big scores → [0.659 0.242 0.099] 1.0.
- **Lines 11–13** pretend these are **embeddings**: lists of numbers that describe meaning.
- **Lines 16–17** **cosine similarity** measures how closely two vectors point the same way: 1 = same direction, 0 = unrelated.
- **Line 20** "cat" is much closer to "dog" than to "car" → 0.989 0.208. AI search, recommendations and "chat with your documents" (RAG) systems use exactly this to find similar items.`,
      hi: `- **Line 4** **sigmoid** kisi bhi number ko 0–1 mein dabaata hai, taaki use probability ki tarah padha ja sake (logistic regression aur haan/na classifiers mein) → [0.119 0.5   0.881].
- **Line 6–9** **softmax** scores ki list ko aisi probabilities banata hai jinka jod 1 ho (image classifiers ka aakhri kadam, aur language model ka agla shabd chunna). Pehle max ghataane se bade scores par overflow nahi hota → [0.659 0.242 0.099] 1.0.
- **Line 11–13** maan lo ye **embeddings** hain: matlab batane wali numbers ki lists.
- **Line 16–17** **cosine similarity** naapta hai do vectors kitna ek hi disha mein hain: 1 = ek disha, 0 = koi sambandh nahi.
- **Line 20** "cat" "car" se zyada "dog" ke paas hai → 0.989 0.208. AI search, recommendations aur "apne documents se baat karo" (RAG) systems milti-julti cheezein dhoondhne ke liye bilkul yahi use karte hain.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\nm = np.array([[1, 2], [3, 4]])\nprint(m.sum(axis=0))', answer: '[4 6]', out: true, why: { en: 'axis=0 adds down each column.', hi: 'axis=0 har column mein neeche jodta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\nm = np.array([[1, 2], [3, 4]])\nprint(m.sum(axis=1))', answer: '[3 7]', out: true, why: { en: 'axis=1 adds across each row.', hi: 'axis=1 har row mein aar-paar jodta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\nprint(np.argsort(np.array([30, 10, 20])))', answer: '[1 2 0]', out: true, why: { en: 'Positions of the smallest, then the next, …', hi: 'Sabse chhote ki position, phir agle ki, …' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\nm = np.ones((2, 3))\nprint((m * np.array([1, 2, 3])).sum())', answer: '12.0', out: true, why: { en: 'The row [1, 2, 3] is broadcast to both rows: 6 + 6.', hi: 'Row [1, 2, 3] dono rows par lagti hai: 6 + 6.' } },
      { q: { en: 'What is the shape of `A @ B` if A is (5, 3) and B is (3, 2)?', hi: 'A (5, 3) aur B (3, 2) ho to `A @ B` ka shape kya hai?' }, options: ['(5, 2)', '(3, 3)', '(5, 3)', 'error'], answer: 0, why: { en: 'Outer sizes remain: (5, 2).', hi: 'Bahar ke sizes bachte hain: (5, 2).' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\nx = np.array([1.0, np.nan, 3.0])\nprint(np.nanmean(x))', answer: '2.0', out: true, why: { en: 'nanmean skips the missing value.', hi: 'nanmean gayab value chhod deta hai.' } },
      { q: { en: 'Which shapes can be broadcast together?', hi: 'Kaunse shapes broadcast ho sakte hain?' }, options: ['(4, 3) and (3,)', '(4, 3) and (4, 1)', '(4, 3) and (4,)', '(2, 1) and (1, 5)'], answer: [0, 1, 3], why: { en: 'Compare from the right; sizes must match or be 1.', hi: 'Daayein se milao; sizes barabar hon ya 1.' } },
      { q: { en: 'Softmax outputs always…', hi: 'Softmax outputs hamesha…' }, options: [{ en: 'add up to 1', hi: 'jod 1 hota hai' }, { en: 'are integers', hi: 'integers hote hain' }, { en: 'are negative', hi: 'negative hote hain' }], answer: 0, why: { en: 'They are probabilities.', hi: 'Ye probabilities hain.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `subject_toppers(marks)`: for a (students × subjects) array, return a Python list with the **student index** of the top scorer in each subject.', hi: '`subject_toppers(marks)` likho: (students × subjects) array ke liye har subject ke topper ka **student index** Python list mein lautao.' }, starter: 'import numpy as np\n\ndef subject_toppers(marks):\n    pass\n',
      test: c`import numpy as np
m = np.array([[91, 78, 85], [64, 88, 72], [99, 95, 90], [55, 61, 70]])
assert subject_toppers(m) == [2, 2, 2]
assert subject_toppers(np.array([[1, 9], [5, 2]])) == [1, 0]`, solution: 'import numpy as np\n\ndef subject_toppers(marks):\n    return marks.argmax(axis=0).tolist()' } },
    { exercise: { task: { en: 'Write `percentages(marks, max_marks=100)` that returns each student\'s overall percentage (total ÷ (subjects × max_marks) × 100), rounded to 1 decimal, as a NumPy array.', hi: '`percentages(marks, max_marks=100)` likho jo har student ka kul percentage (total ÷ (subjects × max_marks) × 100), 1 decimal round karke, NumPy array mein lautaye.' }, starter: 'import numpy as np\n\ndef percentages(marks, max_marks=100):\n    pass\n',
      test: c`import numpy as np
m = np.array([[91, 78, 85], [64, 88, 72], [99, 95, 90]])
assert np.allclose(percentages(m), [84.7, 74.7, 94.7])
assert np.allclose(percentages(np.array([[40, 50]]), 50), [90.0])`, solution: 'import numpy as np\n\ndef percentages(marks, max_marks=100):\n    return (marks.sum(axis=1) / (marks.shape[1] * max_marks) * 100).round(1)' } },
    { exercise: { task: { en: 'Write `standardize_columns(X)` that returns X with each column turned into z-scores: (value − column mean) ÷ column standard deviation. Use broadcasting, no loops.', hi: '`standardize_columns(X)` likho jo X ke har column ko z-scores mein badle: (value − column mean) ÷ column standard deviation. Broadcasting use karo, loops nahi.' }, starter: 'import numpy as np\n\ndef standardize_columns(X):\n    pass\n',
      test: c`import numpy as np, linecache
assert "for " not in "".join(linecache.getlines("main.py")), "No loops"
X = np.array([[1.0, 10.0], [2.0, 20.0], [3.0, 60.0]])
Z = standardize_columns(X)
assert Z.shape == (3, 2) and np.allclose(Z.mean(axis=0), 0) and np.allclose(Z.std(axis=0), 1)
assert np.allclose(Z[:, 0], [-1.224744871, 0, 1.224744871])`, solution: 'import numpy as np\n\ndef standardize_columns(X):\n    return (X - X.mean(axis=0)) / X.std(axis=0)' } },
    { exercise: { task: { en: 'Write `weighted_scores(marks, weights)` returning each student\'s weighted score with `@`, rounded to 2 decimals. Raise `ValueError` if the weights don\'t add up to 1 (use `np.isclose`).', hi: '`weighted_scores(marks, weights)` likho jo `@` se har student ka weighted score, 2 decimal round karke lautaye. Weights ka jod 1 na ho to `ValueError` do (`np.isclose` use karo).' }, starter: 'import numpy as np\n\ndef weighted_scores(marks, weights):\n    pass\n',
      test: c`import numpy as np
m = np.array([[91, 78, 85], [64, 88, 72]])
assert np.allclose(weighted_scores(m, np.array([0.5, 0.3, 0.2])), [85.9, 72.8])
try:
    weighted_scores(m, np.array([0.5, 0.5, 0.5]))
    raise AssertionError("Weights not adding to 1 should raise ValueError")
except ValueError:
    pass`, solution: 'import numpy as np\n\ndef weighted_scores(marks, weights):\n    if not np.isclose(weights.sum(), 1):\n        raise ValueError("weights must add up to 1")\n    return (marks @ weights).round(2)' } },
    { exercise: { task: { en: 'Write `times_table(n)` returning the n×n multiplication table (1…n) as a NumPy array, using broadcasting and **no loops**.', hi: '`times_table(n)` likho jo n×n pahada (1…n) NumPy array mein lautaye, broadcasting se aur **bina loops**.' }, starter: 'import numpy as np\n\ndef times_table(n):\n    pass\n',
      test: c`import numpy as np, linecache
src = "".join(linecache.getlines("main.py"))
assert "for " not in src and "while" not in src, "Use broadcasting"
t = times_table(5)
assert t.shape == (5, 5) and t[2, 3] == 12 and t[4].tolist() == [5, 10, 15, 20, 25] and times_table(1).tolist() == [[1]]`, solution: 'import numpy as np\n\ndef times_table(n):\n    a = np.arange(1, n + 1)\n    return a[:, np.newaxis] * a[np.newaxis, :]' } },
    { exercise: { task: { en: 'Write `rank_names(names, scores)` returning a Python list of names from highest to lowest score, using `argsort`.', hi: '`argsort` se `rank_names(names, scores)` likho jo naamon ko sabse zyada se sabse kam score tak Python list mein lautaye.' }, starter: 'import numpy as np\n\ndef rank_names(names, scores):\n    pass\n',
      test: c`import numpy as np
names = np.array(["Asha", "Ravi", "Meera", "Kabir"])
assert rank_names(names, np.array([254, 224, 284, 186])) == ["Meera", "Asha", "Ravi", "Kabir"]
assert rank_names(np.array(["x"]), np.array([1])) == ["x"]`, solution: 'import numpy as np\n\ndef rank_names(names, scores):\n    return names[np.argsort(-scores)].tolist()' } },
    { exercise: { task: { en: 'Write `top_k(a, k)` returning the k largest values, largest first, as a Python list.', hi: '`top_k(a, k)` likho jo k sabse badi values, sabse badi pehle, Python list mein lautaye.' }, starter: 'import numpy as np\n\ndef top_k(a, k):\n    pass\n',
      test: c`import numpy as np
assert top_k(np.array([4, 9, 1, 7, 9, 3]), 3) == [9, 9, 7] and top_k(np.array([2.5, -1.0]), 1) == [2.5] and top_k(np.array([5]), 0) == []`, solution: 'import numpy as np\n\ndef top_k(a, k):\n    return np.sort(a)[::-1][:k].tolist()' } },
    { exercise: { task: { en: 'Write `most_common(a)` returning a tuple `(value, count)` for the most frequent value (the smallest value wins a tie) as Python ints, using `np.unique(..., return_counts=True)`.', hi: '`np.unique(..., return_counts=True)` se `most_common(a)` likho jo sabse zyada baar aane wali value ka tuple `(value, count)` Python ints mein lautaye (barabari mein sabse chhoti value jeete).' }, starter: 'import numpy as np\n\ndef most_common(a):\n    pass\n',
      test: c`import numpy as np
r = most_common(np.array([5, 3, 5, 4, 5, 3, 1]))
assert r == (5, 3) and all(type(x) is int for x in r), f"Got {r!r}"
assert most_common(np.array([2, 1, 2, 1])) == (1, 2)`, solution: 'import numpy as np\n\ndef most_common(a):\n    values, counts = np.unique(a, return_counts=True)\n    i = counts.argmax()\n    return int(values[i]), int(counts[i])' } },
    { exercise: { task: { en: 'Write `balances(start, transactions)` returning the balance after each transaction as a NumPy array (use `np.cumsum`). Then write `first_negative(start, transactions)` returning the index of the first transaction that makes the balance negative, or -1.', hi: '`balances(start, transactions)` likho jo har transaction ke baad ka balance NumPy array mein lautaye (`np.cumsum` use karo). Phir `first_negative(start, transactions)` likho jo us pehle transaction ka index lautaye jisse balance negative ho, ya -1.' }, starter: 'import numpy as np\n\ndef balances(start, transactions):\n    pass\n\ndef first_negative(start, transactions):\n    pass\n',
      test: c`import numpy as np
t = np.array([-200, -100, 300, -700, 50])
assert balances(500, t).tolist() == [300, 200, 500, -200, -150]
assert first_negative(500, t) == 3 and first_negative(1000, t) == -1 and first_negative(0, np.array([-1])) == 0`, solution: 'import numpy as np\n\ndef balances(start, transactions):\n    return start + np.cumsum(transactions)\n\ndef first_negative(start, transactions):\n    neg = np.nonzero(balances(start, transactions) < 0)[0]\n    return int(neg[0]) if len(neg) else -1' } },
    { exercise: { task: { en: 'Write `moving_average(a, k)` returning the average of every window of `k` consecutive values (length n − k + 1), using `np.cumsum` (or `np.convolve`), not a loop. This smooths noisy data like daily prices.', hi: '`moving_average(a, k)` likho jo lagataar `k` values ki har window ka average lautaye (lambai n − k + 1), loop nahi, `np.cumsum` (ya `np.convolve`) se. Ye rozana prices jaise shor wale data ko smooth karta hai.' }, starter: 'import numpy as np\n\ndef moving_average(a, k):\n    pass\n',
      test: c`import numpy as np, linecache
assert "for " not in "".join(linecache.getlines("main.py")), "No loops"
assert np.allclose(moving_average(np.array([100, 102, 101, 105, 110, 108]), 3), [101, 102.6666667, 105.3333333, 107.6666667])
assert np.allclose(moving_average(np.array([1.0, 2.0]), 1), [1, 2]) and len(moving_average(np.arange(10), 10)) == 1`, solution: 'import numpy as np\n\ndef moving_average(a, k):\n    c = np.cumsum(np.insert(a.astype(float), 0, 0))\n    return (c[k:] - c[:-k]) / k' } },
    { exercise: { task: { en: 'Write `fill_missing(X)` for a 2-D float array: replace each NaN with its **column\'s** mean (ignoring NaNs). Return a new array.', hi: '2-D float array ke liye `fill_missing(X)` likho: har NaN ko uske **column** ke mean (NaNs chhod kar) se badlo. Naya array lautao.' }, starter: 'import numpy as np\n\ndef fill_missing(X):\n    pass\n',
      test: c`import numpy as np
X = np.array([[1.0, np.nan], [3.0, 4.0], [np.nan, 8.0]])
out = fill_missing(X)
assert np.allclose(out, [[1, 6], [3, 4], [2, 8]]) and np.isnan(X).sum() == 2, "Return a new array; don't change X"`, solution: 'import numpy as np\n\ndef fill_missing(X):\n    means = np.nanmean(X, axis=0)\n    return np.where(np.isnan(X), means, X)' } },
    { exercise: { task: { en: 'Write the two most common activation functions, vectorised: `sigmoid(z)` = 1 / (1 + e^(−z)) and `relu(z)` = max(0, z).', hi: 'Do sabse aam activation functions vectorised likho: `sigmoid(z)` = 1 / (1 + e^(−z)) aur `relu(z)` = max(0, z).' }, starter: 'import numpy as np\n\ndef sigmoid(z):\n    pass\n\ndef relu(z):\n    pass\n',
      test: c`import numpy as np
z = np.array([-2.0, 0.0, 3.0])
assert np.allclose(sigmoid(z), [0.11920292, 0.5, 0.95257413]) and np.allclose(relu(z), [0, 0, 3])
assert relu(np.array([[-1.0, 2.0]])).shape == (1, 2)`, solution: 'import numpy as np\n\ndef sigmoid(z):\n    return 1 / (1 + np.exp(-z))\n\ndef relu(z):\n    return np.maximum(z, 0)' } },
    { exercise: { task: { en: 'Write a numerically stable `softmax(z)` for a 1-D array (subtract the max before `exp`). It must work even for scores like `[1000, 1001]` without overflowing.', hi: '1-D array ke liye numerically stable `softmax(z)` likho (`exp` se pehle max ghatao). `[1000, 1001]` jaise scores par bhi bina overflow chale.' }, starter: 'import numpy as np\n\ndef softmax(z):\n    pass\n',
      test: c`import numpy as np
p = softmax(np.array([2.0, 1.0, 0.1]))
assert np.allclose(p, [0.65900114, 0.24243297, 0.09856589]) and np.isclose(p.sum(), 1)
big = softmax(np.array([1000.0, 1001.0]))
assert not np.isnan(big).any() and np.allclose(big, [0.26894142, 0.73105858])`, solution: 'import numpy as np\n\ndef softmax(z):\n    e = np.exp(z - z.max())\n    return e / e.sum()' } },
    { exercise: { task: { en: 'Write `cosine(a, b)` (a Python float) and `most_similar(query, matrix)` that returns the **row index** of `matrix` most similar to `query` by cosine similarity, computing all rows at once (no loop).', hi: '`cosine(a, b)` (Python float) aur `most_similar(query, matrix)` likho jo cosine similarity se `query` ke sabse milte `matrix` ke **row index** ko lautaye, saari rows ek saath calculate karke (bina loop).' }, starter: 'import numpy as np\n\ndef cosine(a, b):\n    pass\n\ndef most_similar(query, matrix):\n    pass\n',
      test: c`import numpy as np, linecache
assert "for " not in "".join(linecache.getlines("main.py")), "No loops"
cat, dog, car = np.array([0.9, 0.1, 0.3]), np.array([0.8, 0.2, 0.35]), np.array([0.1, 0.9, 0.0])
assert isinstance(cosine(cat, dog), float) and round(cosine(cat, dog), 3) == 0.989 and np.isclose(cosine(cat, cat), 1)
M = np.vstack([car, dog, np.array([0.0, 0.0, 1.0])])
assert most_similar(cat, M) == 1 and most_similar(np.array([0.2, 1.0, 0.0]), M) == 0`, solution: 'import numpy as np\n\ndef cosine(a, b):\n    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))\n\ndef most_similar(query, matrix):\n    sims = matrix @ query / (np.linalg.norm(matrix, axis=1) * np.linalg.norm(query))\n    return int(sims.argmax())' } },
    { exercise: { task: { en: 'Write the two most common model scores: `mse(y_true, y_pred)` (mean of squared errors, for regression) and `accuracy(y_true, y_pred)` (fraction of exact matches, for classification). Return Python floats.', hi: 'Do sabse aam model scores likho: `mse(y_true, y_pred)` (squared errors ka mean, regression ke liye) aur `accuracy(y_true, y_pred)` (bilkul match hone ka hissa, classification ke liye). Python floats lautao.' }, starter: 'import numpy as np\n\ndef mse(y_true, y_pred):\n    pass\n\ndef accuracy(y_true, y_pred):\n    pass\n',
      test: c`import numpy as np
r = mse(np.array([3.0, 5.0, 2.0]), np.array([2.5, 5.0, 4.0]))
assert isinstance(r, float) and np.isclose(r, 1.4166666667)
a = accuracy(np.array([1, 0, 1, 1]), np.array([1, 1, 1, 0]))
assert isinstance(a, float) and a == 0.5 and accuracy(np.array([2, 2]), np.array([2, 2])) == 1.0`, solution: 'import numpy as np\n\ndef mse(y_true, y_pred):\n    return float(((y_true - y_pred) ** 2).mean())\n\ndef accuracy(y_true, y_pred):\n    return float((y_true == y_pred).mean())' } },
    { exercise: { task: { en: 'Two shops: 3 kg rice + 2 kg dal cost Rs 360; 1 kg rice + 4 kg dal cost Rs 420. Write `solve_prices(A, b)` returning the solution of A·x = b rounded to 2 decimals as a Python list, then print the prices for these two shops.', hi: 'Do dukaanein: 3 kg chawal + 2 kg dal Rs 360; 1 kg chawal + 4 kg dal Rs 420. `solve_prices(A, b)` likho jo A·x = b ka hal 2 decimal round karke Python list mein lautaye, phir in do dukaano ke liye prices print karo.' }, starter: 'import numpy as np\n',
      test: c`import numpy as np
assert solve_prices(np.array([[2, 3], [1, -1]]), np.array([130, -15])) == [17.0, 32.0]
assert rerun() == "[60.0, 90.0]"`, solution: 'import numpy as np\n\n\ndef solve_prices(A, b):\n    return np.linalg.solve(A, b).round(2).tolist()\n\n\nA = np.array([[3, 2], [1, 4]])\nb = np.array([360, 420])\nprint(solve_prices(A, b))' } },
    { exercise: { task: { en: 'Write `dense_layer(X, W, b)`: one neural-network layer that returns `relu(X @ W + b)`. Check the shapes first and raise `ValueError` if X\'s columns don\'t match W\'s rows.', hi: '`dense_layer(X, W, b)` likho: ek neural-network layer jo `relu(X @ W + b)` lautaye. Pehle shapes check karo aur X ke columns W ki rows se na milein to `ValueError` do.' }, starter: 'import numpy as np\n\ndef dense_layer(X, W, b):\n    pass\n',
      test: c`import numpy as np
X = np.array([[1.0, 2.0], [0.5, -1.0]])
W = np.array([[0.2, -0.5, 1.0], [0.4, 0.3, -0.2]])
out = dense_layer(X, W, np.array([0.1, 0.0, -0.1]))
assert out.shape == (2, 3) and np.allclose(out, [[1.1, 0.1, 0.5], [0, 0, 0.6]])
try:
    dense_layer(X, np.ones((3, 2)), np.zeros(2))
    raise AssertionError("Shape mismatch should raise ValueError")
except ValueError:
    pass`, solution: 'import numpy as np\n\ndef dense_layer(X, W, b):\n    if X.shape[1] != W.shape[0]:\n        raise ValueError(f"X has {X.shape[1]} columns but W has {W.shape[0]} rows")\n    return np.maximum(X @ W + b, 0)' } },
    { exercise: { task: { en: 'Write `nearest(points, q)` returning the index of the point (a row of `points`) closest to `q` by straight-line distance, computing all distances at once with broadcasting and `np.linalg.norm(..., axis=1)`. This is the heart of the k-nearest-neighbours algorithm.', hi: '`nearest(points, q)` likho jo `q` ke sabse paas wale point (`points` ki row) ka index seedhi doori se lautaye, broadcasting aur `np.linalg.norm(..., axis=1)` se saari dooriyan ek saath nikaal kar. Ye k-nearest-neighbours algorithm ka dil hai.' }, starter: 'import numpy as np\n\ndef nearest(points, q):\n    pass\n',
      test: c`import numpy as np, linecache
assert "for " not in "".join(linecache.getlines("main.py")), "No loops"
pts = np.array([[0, 0], [5, 5], [1, 2], [-3, 1]])
assert nearest(pts, np.array([1, 1])) == 2 and nearest(pts, np.array([4, 6])) == 1 and nearest(pts, np.array([-2, 0])) == 3
assert type(nearest(pts, np.array([0, 0]))) is int`, solution: 'import numpy as np\n\ndef nearest(points, q):\n    distances = np.linalg.norm(points - q, axis=1)\n    return int(distances.argmin())' } },
    { exercise: { task: { en: 'Matrix inverse: write `inverse_check(a)` returning `(inverse rounded to 2 as a list of lists, True/False whether a @ inverse ≈ identity)` using `np.linalg.inv` and `np.allclose`; for a singular matrix (determinant ≈ 0) return `(None, False)`.', hi: 'Matrix inverse: `np.linalg.inv` aur `np.allclose` se `inverse_check(a)` likho jo `(2 round inverse lists ki list, a @ inverse ≈ identity hai ya nahi)` lautaye; singular matrix (determinant ≈ 0) par `(None, False)`.' }, starter: 'import numpy as np\n\ndef inverse_check(a):\n    pass\n',
      test: c`assert inverse_check([[4, 7], [2, 6]]) == ([[0.6, -0.7], [-0.2, 0.4]], True) and inverse_check([[1, 2], [2, 4]]) == (None, False)`, solution: 'import numpy as np\n\ndef inverse_check(a):\n    a = np.array(a, dtype=float)\n    if abs(np.linalg.det(a)) < 1e-12:\n        return None, False\n    inv = np.linalg.inv(a)\n    return inv.round(2).tolist(), bool(np.allclose(a @ inv, np.eye(len(a))))' } },
  ],
};
