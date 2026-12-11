// Python › Machine learning › 1. ML basics and regression with scikit-learn. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'ml-regression',
  title: { en: 'Machine learning basics: predicting numbers with regression', hi: 'Machine learning ki buniyaad: regression se numbers predict karna' },
  blocks: [
    { en: `**Machine learning (ML)** means learning a pattern from examples instead of writing the rules by hand. You show the computer many houses with their prices, and it learns a rule that predicts the price of a house it has never seen.

**Words you'll use every day:**

| Word | Meaning | Example |
|---|---|---|
| **features** \`X\` | the inputs, one row per example, one column per feature | area, bedrooms, age |
| **target / label** \`y\` | what we want to predict | price |
| **model** | the learned rule | price ≈ 0.035 × area + 4 × bedrooms … |
| **training** | finding the rule from examples: \`model.fit(X, y)\` | |
| **prediction** | using it on new rows: \`model.predict(X_new)\` | |
| **test set** | examples kept aside to check the model honestly | |

**Kinds of ML:**
- **Supervised** (we have the answers \`y\`): **regression** predicts a number (price, temperature, marks); **classification** predicts a category (spam/not spam, disease/healthy). This lesson: regression; next lesson: classification.
- **Unsupervised** (no answers): find groups or structure (customer segments).
- **Deep learning** uses neural networks for images, speech and language; large language models are deep learning at huge scale.

**scikit-learn** (\`pip install scikit-learn\`, imported as \`sklearn\`) gives every model the same three-step interface: \`model = SomeModel()\`, \`model.fit(X_train, y_train)\`, \`model.predict(X_test)\`. Learn it once and you can try dozens of models.`,
      hi: `**Machine learning (ML)** ka matlab hai niyam haath se likhne ki jagah examples se pattern seekhna. Tum computer ko kai ghar unke daamon ke saath dikhate ho, aur wo aisa niyam seekhta hai jo kabhi na dekhe ghar ka daam predict kare.

**Roz use hone wale shabd:**

| Shabd | Matlab | Udaharan |
|---|---|---|
| **features** \`X\` | inputs, har example ki ek row, har feature ka ek column | area, bedrooms, age |
| **target / label** \`y\` | jo predict karna hai | price |
| **model** | seekha hua niyam | price ≈ 0.035 × area + 4 × bedrooms … |
| **training** | examples se niyam dhoondhna: \`model.fit(X, y)\` | |
| **prediction** | nayi rows par use karna: \`model.predict(X_new)\` | |
| **test set** | model ko imaandaari se jaanchne ke liye alag rakhe examples | |

**ML ke prakaar:**
- **Supervised** (jawab \`y\` hamare paas hain): **regression** number predict karta hai (daam, taapmaan, marks); **classification** category predict karta hai (spam/not spam, rog/swasth). Is lesson mein regression; agle mein classification.
- **Unsupervised** (jawab nahi): groups ya banaavat dhoondhna (customer segments).
- **Deep learning** images, awaaz aur bhasha ke liye neural networks use karta hai; large language models bahut bade paimaane par deep learning hain.

**scikit-learn** (\`pip install scikit-learn\`, import \`sklearn\` naam se) har model ko ek jaisa teen-kadam interface deta hai: \`model = SomeModel()\`, \`model.fit(X_train, y_train)\`, \`model.predict(X_test)\`. Ek baar seekho aur darjanon models try kar sakte ho.` },

    { h: { en: 'Your first model: a straight line', hi: 'Pehla model: seedhi line' } },
    { title: { en: 'Flat price from area', hi: 'Area se flat ka daam' },
      code: c`import numpy as np
from sklearn.linear_model import LinearRegression

area = np.array([500, 650, 800, 900, 1000, 1100, 1250, 1400, 1500, 1800])
price = np.array([22, 27, 33, 35, 41, 43, 50, 55, 60, 70])

X = area.reshape(-1, 1)
model = LinearRegression()
model.fit(X, price)
print(round(float(model.coef_[0]), 4), round(float(model.intercept_), 2))
print(model.predict([[1200], [2000]]).round(1))
print(round(model.score(X, price), 3))` },
    { how: { en: `- **Lines 4–5** ten flats: area in square feet, price in lakh rupees.
- **Line 7** scikit-learn always wants \`X\` as a **2-D** table (rows × features), even with one feature, so reshape to (10, 1). \`y\` stays 1-D.
- **Lines 8–9** create and **train** the model: it finds the best straight line price = coef × area + intercept (the line with the smallest squared errors).
- **Line 10** → 0.0376 2.64: each extra square foot adds about Rs 0.0376 lakh (≈ Rs 3,760).
- **Line 11** predictions for 1200 and 2000 sq ft → [47.7 77.8]. Note that 2000 is outside the training range; predictions far outside the data you trained on are risky.
- **Line 12** \`score\` for regression is **R²** (between 0 and 1, higher is better) → 0.997.`,
      hi: `- **Line 4–5** das flats: area square feet mein, price lakh rupaye mein.
- **Line 7** scikit-learn \`X\` ko hamesha **2-D** table (rows × features) maangta hai, ek feature ho tab bhi, isliye (10, 1) mein reshape. \`y\` 1-D rehta hai.
- **Line 8–9** model banao aur **train** karo: ye sabse achhi seedhi line price = coef × area + intercept dhoondhta hai (sabse kam squared errors wali line).
- **Line 10** → 0.0376 2.64: har extra square foot lagbhag Rs 0.0376 lakh (≈ Rs 3,760) jodta hai.
- **Line 11** 1200 aur 2000 sq ft ke predictions → [47.7 77.8]. Dhyaan do, 2000 training range ke bahar hai; train kiye data se bahut door ke predictions jokhim bhare hain.
- **Line 12** regression ke liye \`score\` **R²** hai (0 aur 1 ke beech, zyada behtar) → 0.997.` } },

    { h: { en: 'Train/test split and error metrics', hi: 'Train/test split aur error metrics' } },
    { en: `A model can memorise its training examples, so judging it on them is like a student grading their own homework. Always keep a **test set** aside (commonly 20–25%) and measure on it.

| Metric | Formula idea | Read it as |
|---|---|---|
| **MAE** mean absolute error | average of \\|error\\| | "on average we're off by X" (same units as y) |
| **MSE** mean squared error | average of error² | punishes big errors more |
| **RMSE** | √MSE | like MAE but big errors count more; same units as y |
| **R²** | 1 − (model error ÷ error of always guessing the mean) | 1 = perfect, 0 = no better than the mean, < 0 = worse |`,
      hi: `Model apne training examples rat sakta hai, isliye unhi par jaanchna aisa hai jaise student apna homework khud jaanche. Hamesha ek **test set** alag rakho (aam taur par 20–25%) aur usi par naapo.

| Metric | Formula ka vichaar | Aise padho |
|---|---|---|
| **MAE** mean absolute error | \\|error\\| ka average | "average mein hum X se chookte hain" (y ki units mein) |
| **MSE** mean squared error | error² ka average | badi galtiyon ko zyada saza |
| **RMSE** | √MSE | MAE jaisa par badi galtiyaan zyada ginti hain; y ki units |
| **R²** | 1 − (model ki galti ÷ hamesha mean guess karne ki galti) | 1 = perfect, 0 = mean se behtar nahi, < 0 = bura |` },
    { title: { en: 'Several features, honest evaluation', hi: 'Kai features, imaandaar jaanch' },
      code: c`import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

rng = np.random.default_rng(0)
n = 200
area = rng.uniform(400, 2000, n)
bedrooms = rng.integers(1, 5, n)
age = rng.uniform(0, 30, n)
price = 0.035 * area + 4 * bedrooms - 0.5 * age + 5 + rng.normal(0, 3, n)

X = np.column_stack([area, bedrooms, age])
X_train, X_test, y_train, y_test = train_test_split(X, price, test_size=0.2, random_state=42)
print(X_train.shape, X_test.shape)

model = LinearRegression().fit(X_train, y_train)
print(model.coef_.round(3), round(float(model.intercept_), 2))
pred = model.predict(X_test)
print(round(mean_absolute_error(y_test, pred), 2), round(float(np.sqrt(mean_squared_error(y_test, pred))), 2), round(r2_score(y_test, pred), 3))` },
    { how: { en: `- **Lines 6–11** we **simulate** 200 houses whose price follows a known rule plus random noise, so we can see whether the model recovers the rule.
- **Line 13** the feature matrix: 200 rows × 3 columns.
- **Line 14** \`train_test_split\` shuffles and splits: 80% to train, 20% to test. \`random_state\` makes the split repeatable.
- **Line 15** → (160, 3) (40, 3).
- **Line 17** \`fit\` returns the model itself, so you can chain it.
- **Line 18** one coefficient per feature, in column order → [ 0.035  3.893 -0.547] 5.76, very close to the true 0.035, 4, −0.5 and 5. Linear models are **interpretable**: "each extra bedroom adds about 3.9 lakh, each year of age subtracts about 0.55 lakh".
- **Line 20** on the unseen test houses: MAE 3.01, RMSE 3.68, R² 0.968. The errors are about the size of the noise we added (3), which is as good as any model can do.`,
      hi: `- **Line 6–11** hum 200 gharon ka **simulation** karte hain jinka daam ek jaane niyam plus random shor se banta hai, taaki dekh sakein model niyam dhoondh paata hai ya nahi.
- **Line 13** feature matrix: 200 rows × 3 columns.
- **Line 14** \`train_test_split\` mila kar baant-ta hai: 80% train, 20% test. \`random_state\` split ko dohraane laayak banata hai.
- **Line 15** → (160, 3) (40, 3).
- **Line 17** \`fit\` khud model lautata hai, isliye chain kar sakte ho.
- **Line 18** har feature ka ek coefficient, column ke kram mein → [ 0.035  3.893 -0.547] 5.76, asli 0.035, 4, −0.5 aur 5 ke bahut paas. Linear models **samjhne laayak** hain: "har extra bedroom lagbhag 3.9 lakh jodta hai, har saal ki umar lagbhag 0.55 lakh ghataati hai".
- **Line 20** na dekhe test gharon par: MAE 3.01, RMSE 3.68, R² 0.968. Galtiyaan humare jode shor (3) ke barabar hain, jo koi bhi model kar sakta hai usse behtar nahi ho sakta.` } },

    { h: { en: 'Underfitting, overfitting and regularisation', hi: 'Underfitting, overfitting aur regularisation' } },
    { title: { en: 'Too simple, just right, too complex', hi: 'Bahut saral, theek, bahut complex' },
      code: c`import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.metrics import mean_squared_error

rng = np.random.default_rng(3)
f = lambda x: 0.5 * x ** 3 - x ** 2 + 2
x_train = np.sort(rng.uniform(-3, 3, 20)).reshape(-1, 1)
x_test = np.sort(rng.uniform(-3, 3, 50)).reshape(-1, 1)
y_train = f(x_train).ravel() + rng.normal(0, 1.5, 20)
y_test = f(x_test).ravel() + rng.normal(0, 1.5, 50)

for degree in [1, 3, 12]:
    model = make_pipeline(PolynomialFeatures(degree), StandardScaler(), LinearRegression())
    model.fit(x_train, y_train)
    train_err = mean_squared_error(y_train, model.predict(x_train))
    test_err = mean_squared_error(y_test, model.predict(x_test))
    print(degree, round(train_err, 2), test_err < 5)

ridge = make_pipeline(PolynomialFeatures(12), StandardScaler(), Ridge(alpha=1.0)).fit(x_train, y_train)
print("ridge", round(mean_squared_error(y_test, ridge.predict(x_test)), 1) < 50)` },
    { how: { en: `- **Lines 7–12** the true pattern is a curve (x³ − x² shape); we only get 20 noisy training points.
- **Line 15** \`make_pipeline\` chains steps: \`PolynomialFeatures(d)\` adds x², x³, … up to x^d as new features, \`StandardScaler\` puts them on similar scales, then a straight-line model fits them. That turns linear regression into a curve.
- **Line 19** prints degree, training error, and whether test error is small:
  - degree 1 → 12.11 False: a straight line is **too simple** (**underfitting**): bad on both sets.
  - degree 3 → 2.06 True: matches the true shape, good on new data.
  - degree 12 → 1.49 False: the **lowest training error** but a terrible test error (in the tens of thousands here). It bent itself through every noisy point: **overfitting**, memorising instead of learning.
- **Lines 21–22** **Ridge** regression adds a penalty for large coefficients (**regularisation**), which keeps the wiggly model calmer → ridge True. (\`Lasso\` is similar and can set some coefficients exactly to 0.)

The golden rule: choose models by their error on data they **didn't** train on.`,
      hi: `- **Line 7–12** asli pattern ek curve hai (x³ − x² ka aakaar); humein sirf 20 shor wale training points milte hain.
- **Line 15** \`make_pipeline\` kadmon ko jodta hai: \`PolynomialFeatures(d)\` x², x³, … x^d tak naye features jodta hai, \`StandardScaler\` unhe milti-julti scale par laata hai, phir seedhi-line model unhe fit karta hai. Isse linear regression curve ban jaata hai.
- **Line 19** degree, training error, aur test error chhota hai ya nahi print karta hai:
  - degree 1 → 12.11 False: seedhi line **bahut saral** (**underfitting**): dono sets par kharab.
  - degree 3 → 2.06 True: asli aakaar se milta hai, naye data par achha.
  - degree 12 → 1.49 False: **sabse kam training error** par bhayanak test error (yahan hazaaron mein). Ye har shor wale point se guzarne ke liye mud gaya: **overfitting**, seekhne ki jagah ratna.
- **Line 21–22** **Ridge** regression bade coefficients par saza jodta hai (**regularisation**), jo lehrate model ko shaant rakhta hai → ridge True. (\`Lasso\` milta-julta hai aur kuch coefficients ko bilkul 0 kar sakta hai.)

Sunehra niyam: models ko us data par error se chuno jis par unhone train **nahi** kiya.` } },

    { h: { en: 'How models learn: gradient descent', hi: 'Models kaise seekhte hain: gradient descent' } },
    { title: { en: 'Learning y = 2x + 3 step by step', hi: 'Kadam-kadam y = 2x + 3 seekhna' },
      code: c`import numpy as np

x = np.array([1, 2, 3, 4, 5, 6], dtype=float)
y = np.array([5, 7, 9, 11, 13, 15], dtype=float)
w, b, lr = 0.0, 0.0, 0.02

for epoch in range(2001):
    pred = w * x + b
    error = pred - y
    w -= lr * 2 * (error * x).mean()
    b -= lr * 2 * error.mean()
    if epoch % 500 == 0:
        print(epoch, round(float((error ** 2).mean()), 4), round(w, 3), round(b, 3))` },
    { how: { en: `- **Line 5** start with a wrong guess (w = 0, b = 0). \`lr\` is the **learning rate**: how big each correction step is.
- **Lines 8–9** predict, and measure the error.
- **Lines 10–11** the **gradients** \`2·mean(error·x)\` and \`2·mean(error)\` say which direction makes the MSE bigger; we step the **opposite** way. Repeat.
- **Line 13** → 0 111.6667 1.633 0.4 / 500 0.0007 2.014 2.939 / 1000 0.0 2.0 2.998 / … The error falls and w, b approach 2 and 3.

This loop is **gradient descent**, the engine behind training almost every modern model, including neural networks and large language models (with millions or billions of weights instead of two). Too large a learning rate makes it overshoot and blow up; too small makes it slow.`,
      hi: `- **Line 5** galat andaaze se shuru (w = 0, b = 0). \`lr\` **learning rate** hai: har sudhaar kadam kitna bada.
- **Line 8–9** predict karo, aur error naapo.
- **Line 10–11** **gradients** \`2·mean(error·x)\` aur \`2·mean(error)\` batate hain kis disha mein MSE badhta hai; hum **ulti** disha mein kadam lete hain. Dohrao.
- **Line 13** → 0 111.6667 1.633 0.4 / 500 0.0007 2.014 2.939 / 1000 0.0 2.0 2.998 / … Error ghatta hai aur w, b 2 aur 3 ke paas pahunchte hain.

Ye loop **gradient descent** hai, lagbhag har aadhunik model ko train karne ka engine, neural networks aur large language models samet (do ki jagah laakhon ya arabon weights ke saath). Bahut bada learning rate aage nikal kar bigad jaata hai; bahut chhota dheema karta hai.` } },

    { h: { en: 'Trying many models on real data', hi: 'Asli data par kai models try karna' } },
    { title: { en: 'Diabetes progression: four regressors', hi: 'Diabetes progression: chaar regressors' },
      code: c`from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor
from sklearn.neighbors import KNeighborsRegressor

data = load_diabetes()
X, y = data.data, data.target
print(X.shape, data.feature_names[:4])
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)

models = {
    "linear": LinearRegression(),
    "tree": DecisionTreeRegressor(max_depth=3, random_state=0),
    "forest": RandomForestRegressor(n_estimators=100, random_state=0),
    "knn": KNeighborsRegressor(n_neighbors=10),
}
for name, model in models.items():
    model.fit(X_train, y_train)
    print(name, round(model.score(X_test, y_test), 2))

forest = models["forest"]
top = sorted(zip(forest.feature_importances_, data.feature_names), reverse=True)[:3]
print([name for _, name in top])` },
    { how: { en: `- **Lines 8–10** a real medical dataset that ships with scikit-learn: 442 patients, 10 measurements (age, sex, BMI, blood pressure, six blood tests), target = disease progression after a year → (442, 10) ['age', 'sex', 'bmi', 'bp'].
- **Lines 13–18** four very different models, same interface:
  - **LinearRegression**: a weighted sum of features.
  - **DecisionTreeRegressor**: a flowchart of yes/no questions ("bmi > 0.01?"); \`max_depth\` limits how many questions.
  - **RandomForestRegressor**: averages 100 trees trained on random parts of the data: usually strong.
  - **KNeighborsRegressor**: averages the 10 most similar patients.
- **Line 21** test R² → linear 0.36, tree 0.09, forest 0.22, knn 0.26. Real data is hard and noisy, and the simplest model wins here: never assume the fancier model is better; **measure**.
- **Lines 23–25** tree-based models report **feature importances** → ['bmi', 's5', 'bp']: BMI matters most.`,
      hi: `- **Line 8–10** scikit-learn ke saath aane wala asli medical dataset: 442 marees, 10 maap (age, sex, BMI, blood pressure, chhah blood tests), target = ek saal baad bimaari ki badhat → (442, 10) ['age', 'sex', 'bmi', 'bp'].
- **Line 13–18** chaar bilkul alag models, ek hi interface:
  - **LinearRegression**: features ka weighted jod.
  - **DecisionTreeRegressor**: haan/na sawaalon ka flowchart ("bmi > 0.01?"); \`max_depth\` sawaalon ki ginti seemit karta hai.
  - **RandomForestRegressor**: data ke random hisson par train hue 100 trees ka average: aam taur par mazboot.
  - **KNeighborsRegressor**: 10 sabse milte-julte mareezon ka average.
- **Line 21** test R² → linear 0.36, tree 0.09, forest 0.22, knn 0.26. Asli data mushkil aur shor bhara hai, aur yahan sabse saral model jeetta hai: kabhi mat maano ki fancy model behtar hai; **naapo**.
- **Line 23–25** tree-based models **feature importances** batate hain → ['bmi', 's5', 'bp']: BMI sabse zyada maayne rakhta hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'Predicting tomorrow\'s temperature in °C is…', hi: 'Kal ka taapmaan °C mein predict karna…' }, options: [{ en: 'regression', hi: 'regression' }, { en: 'classification', hi: 'classification' }, { en: 'clustering', hi: 'clustering' }], answer: 0, why: { en: 'The target is a number.', hi: 'Target ek number hai.' } },
      { q: { en: 'What shape must X have for one feature and 50 rows?', hi: 'Ek feature aur 50 rows ke liye X ka shape kya ho?' }, options: ['(50,)', '(50, 1)', '(1, 50)'], answer: 1, why: { en: 'scikit-learn wants rows × features.', hi: 'scikit-learn rows × features maangta hai.' } },
      { q: { en: 'Training error is tiny but test error is huge. This is…', hi: 'Training error bahut chhota par test error bahut bada. Ye hai…' }, options: [{ en: 'overfitting', hi: 'overfitting' }, { en: 'underfitting', hi: 'underfitting' }, { en: 'a perfect model', hi: 'perfect model' }], answer: 0, why: { en: 'It memorised the training data.', hi: 'Usne training data rat liya.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\nm = LinearRegression().fit(np.array([[1], [2], [3]]), [3, 5, 7])\nprint(round(float(m.predict([[10]])[0]), 1))', answer: '21.0', out: true, why: { en: 'The line is y = 2x + 1.', hi: 'Line y = 2x + 1 hai.' } },
      { q: { en: 'R² = 0 means…', hi: 'R² = 0 matlab…' }, options: [{ en: 'perfect predictions', hi: 'perfect predictions' }, { en: 'no better than always predicting the mean', hi: 'hamesha mean predict karne se behtar nahi' }, { en: 'all predictions are 0', hi: 'saare predictions 0' }], answer: 1, why: { en: 'R² compares with the mean baseline.', hi: 'R² mean baseline se tulna karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from sklearn.metrics import mean_absolute_error\nprint(mean_absolute_error([10, 20, 30], [12, 18, 33]))', answer: '2.3333333333333335', out: true, why: { en: '(2 + 2 + 3) / 3.', hi: '(2 + 2 + 3) / 3.' } },
      { q: { en: 'Why keep a test set?', hi: 'Test set kyun rakhein?' }, options: [{ en: 'To check performance on data the model never saw', hi: 'Model ne kabhi na dekhe data par performance jaanchne ke liye' }, { en: 'To train faster', hi: 'Tez train karne ke liye' }, { en: 'scikit-learn requires it', hi: 'scikit-learn ko chahiye' }], answer: 0, why: { en: 'That is the honest estimate.', hi: 'Wahi imaandaar andaaza hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `fit_line(x, y)` that trains a `LinearRegression` on one feature and returns `(slope, intercept)` rounded to 2 decimals.', hi: '`fit_line(x, y)` likho jo ek feature par `LinearRegression` train kare aur `(slope, intercept)` 2 decimal round karke lautaye.' }, starter: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef fit_line(x, y):\n    pass\n',
      test: c`assert fit_line([1, 2, 3, 4], [5, 7, 9, 11]) == (2.0, 3.0) and fit_line([0, 10], [100, 50]) == (-5.0, 100.0)`, solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef fit_line(x, y):\n    model = LinearRegression().fit(np.array(x).reshape(-1, 1), y)\n    return round(float(model.coef_[0]), 2), round(float(model.intercept_), 2)' } },
    { exercise: { task: { en: 'Train a `LinearRegression` on `area`/`price` and print the predicted price (rounded to 1 decimal) for each area in `new_areas`, as a list.', hi: '`area`/`price` par `LinearRegression` train karo aur `new_areas` ke har area ka predicted price (1 decimal round) list ki tarah print karo.' }, starter: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\narea = [500, 650, 800, 900, 1000, 1100, 1250, 1400, 1500, 1800]\nprice = [22, 27, 33, 35, 41, 43, 50, 55, 60, 70]\nnew_areas = [700, 1200]\n',
      test: c`import numpy as np
from sklearn.linear_model import LinearRegression
m = LinearRegression().fit(np.array([500, 650, 800, 900, 1000, 1100, 1250, 1400, 1500, 1800]).reshape(-1, 1), [22, 27, 33, 35, 41, 43, 50, 55, 60, 70])
want = [round(float(v), 1) for v in m.predict(np.array([[700], [1200], [1600]]))]
assert rerun(new_areas=[700, 1200, 1600]) == str(want)`, solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\narea = [500, 650, 800, 900, 1000, 1100, 1250, 1400, 1500, 1800]\nprice = [22, 27, 33, 35, 41, 43, 50, 55, 60, 70]\nnew_areas = [700, 1200]\nmodel = LinearRegression().fit(np.array(area).reshape(-1, 1), price)\nprint([round(float(p), 1) for p in model.predict(np.array(new_areas).reshape(-1, 1))])' } },
    { exercise: { task: { en: 'Write `split(X, y)` that uses `train_test_split` with 25% test data and `random_state=42`, and returns the four parts in the usual order.', hi: '`split(X, y)` likho jo 25% test data aur `random_state=42` ke saath `train_test_split` use kare aur chaaron hisse aam kram mein lautaye.' }, starter: 'from sklearn.model_selection import train_test_split\n\ndef split(X, y):\n    pass\n',
      test: c`import numpy as np
X = np.arange(40).reshape(20, 2)
y = np.arange(20)
Xtr, Xte, ytr, yte = split(X, y)
assert Xtr.shape == (15, 2) and Xte.shape == (5, 2) and len(ytr) == 15
assert sorted(yte.tolist() + ytr.tolist()) == list(range(20)) and (Xte[:, 0] // 2 == yte).all()
assert split(X, y)[3].tolist() == yte.tolist(), "Use random_state=42 for a repeatable split"`, solution: 'from sklearn.model_selection import train_test_split\n\ndef split(X, y):\n    return train_test_split(X, y, test_size=0.25, random_state=42)' } },
    { exercise: { task: { en: 'Write the metrics **yourself** with NumPy: `mae(y, p)`, `rmse(y, p)` and `r2(y, p)` (1 − Σ(y−p)² / Σ(y−ȳ)²). Return Python floats.', hi: 'NumPy se metrics **khud** likho: `mae(y, p)`, `rmse(y, p)` aur `r2(y, p)` (1 − Σ(y−p)² / Σ(y−ȳ)²). Python floats lautao.' }, starter: 'import numpy as np\n\ndef mae(y, p):\n    pass\n\ndef rmse(y, p):\n    pass\n\ndef r2(y, p):\n    pass\n',
      test: c`import numpy as np
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
y = [3.0, 5.0, 2.5, 7.0]
p = [2.5, 5.0, 4.0, 8.0]
assert isinstance(mae(y, p), float) and np.isclose(mae(y, p), mean_absolute_error(y, p))
assert np.isclose(rmse(y, p), np.sqrt(mean_squared_error(y, p))) and np.isclose(r2(y, p), r2_score(y, p))
assert r2([1, 2, 3], [2, 2, 2]) == 0.0`, solution: 'import numpy as np\n\ndef mae(y, p):\n    y, p = np.asarray(y, dtype=float), np.asarray(p, dtype=float)\n    return float(np.abs(y - p).mean())\n\ndef rmse(y, p):\n    y, p = np.asarray(y, dtype=float), np.asarray(p, dtype=float)\n    return float(np.sqrt(((y - p) ** 2).mean()))\n\ndef r2(y, p):\n    y, p = np.asarray(y, dtype=float), np.asarray(p, dtype=float)\n    return float(1 - ((y - p) ** 2).sum() / ((y - y.mean()) ** 2).sum())' } },
    { exercise: { task: { en: 'Write `train_and_score(model, X_train, X_test, y_train, y_test)` that fits the model and returns a dict `{"train_r2": …, "test_r2": …}` rounded to 3 decimals.', hi: '`train_and_score(model, X_train, X_test, y_train, y_test)` likho jo model fit kare aur dict `{"train_r2": …, "test_r2": …}` 3 decimal round karke lautaye.' }, starter: 'def train_and_score(model, X_train, X_test, y_train, y_test):\n    pass\n',
      test: c`import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor
rng = np.random.default_rng(5)
X = rng.uniform(0, 10, (100, 1)); y = 3 * X.ravel() + rng.normal(0, 2, 100)
r = train_and_score(LinearRegression(), X[:80], X[80:], y[:80], y[80:])
assert set(r) == {"train_r2", "test_r2"} and r["train_r2"] > 0.9 and r["test_r2"] > 0.9
t = train_and_score(DecisionTreeRegressor(random_state=0), X[:80], X[80:], y[:80], y[80:])
assert t["train_r2"] == 1.0 and t["test_r2"] < t["train_r2"], "An unlimited tree memorises training data"`, solution: 'def train_and_score(model, X_train, X_test, y_train, y_test):\n    model.fit(X_train, y_train)\n    return {"train_r2": round(model.score(X_train, y_train), 3), "test_r2": round(model.score(X_test, y_test), 3)}' } },
    { exercise: { task: { en: 'Write `coefficients(df, features, target)` that trains a `LinearRegression` on those DataFrame columns and returns a dict feature → coefficient rounded to 2.', hi: '`coefficients(df, features, target)` likho jo un DataFrame columns par `LinearRegression` train kare aur dict feature → coefficient 2 round karke lautaye.' }, starter: 'import pandas as pd\nfrom sklearn.linear_model import LinearRegression\n\ndef coefficients(df, features, target):\n    pass\n',
      test: c`import numpy as np, pandas as pd
rng = np.random.default_rng(2)
df = pd.DataFrame({"area": rng.uniform(400, 2000, 300), "age": rng.uniform(0, 30, 300)})
df["price"] = 0.04 * df["area"] - 0.6 * df["age"] + 10
assert coefficients(df, ["area", "age"], "price") == {"area": 0.04, "age": -0.6}`, solution: 'import pandas as pd\nfrom sklearn.linear_model import LinearRegression\n\ndef coefficients(df, features, target):\n    model = LinearRegression().fit(df[features], df[target])\n    return {f: round(float(c), 2) for f, c in zip(features, model.coef_)}' } },
    { exercise: { task: { en: 'Write `poly_model(degree)` returning a pipeline of `PolynomialFeatures(degree)`, `StandardScaler()` and `LinearRegression()` (use `make_pipeline`).', hi: '`make_pipeline` se `poly_model(degree)` likho jo `PolynomialFeatures(degree)`, `StandardScaler()` aur `LinearRegression()` ki pipeline lautaye.' }, starter: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures, StandardScaler\nfrom sklearn.linear_model import LinearRegression\n\ndef poly_model(degree):\n    pass\n',
      test: c`import numpy as np
x = np.linspace(-3, 3, 40).reshape(-1, 1)
y = x.ravel() ** 2
m = poly_model(2).fit(x, y)
assert np.isclose(m.predict([[2.0]])[0], 4.0) and len(m.steps) == 3
assert poly_model(1).fit(x, y).score(x, y) < 0.1, "A straight line can't fit a parabola"`, solution: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures, StandardScaler\nfrom sklearn.linear_model import LinearRegression\n\ndef poly_model(degree):\n    return make_pipeline(PolynomialFeatures(degree), StandardScaler(), LinearRegression())' } },
    { exercise: { task: { en: 'Write `best_degree(x_train, y_train, x_val, y_val, degrees)` that fits a polynomial model (as in the previous exercise) for each degree and returns the degree with the **lowest validation MSE**.', hi: '`best_degree(x_train, y_train, x_val, y_val, degrees)` likho jo har degree ke liye polynomial model (pichhli exercise jaisa) fit kare aur **sabse kam validation MSE** wali degree lautaye.' }, starter: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures, StandardScaler\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\n\ndef best_degree(x_train, y_train, x_val, y_val, degrees):\n    pass\n',
      test: c`import numpy as np
rng = np.random.default_rng(3)
f = lambda x: 0.5 * x ** 3 - x ** 2 + 2
xt = np.sort(rng.uniform(-3, 3, 30)).reshape(-1, 1); xv = np.sort(rng.uniform(-3, 3, 60)).reshape(-1, 1)
yt = f(xt).ravel() + rng.normal(0, 1.5, 30); yv = f(xv).ravel() + rng.normal(0, 1.5, 60)
assert best_degree(xt, yt, xv, yv, [1, 2, 3, 12]) == 3`, solution: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures, StandardScaler\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\n\ndef best_degree(x_train, y_train, x_val, y_val, degrees):\n    errors = {}\n    for d in degrees:\n        m = make_pipeline(PolynomialFeatures(d), StandardScaler(), LinearRegression()).fit(x_train, y_train)\n        errors[d] = mean_squared_error(y_val, m.predict(x_val))\n    return min(errors, key=errors.get)' } },
    { exercise: { task: { en: 'Write `gradient_descent(x, y, lr=0.02, epochs=3000)` that learns w and b for y ≈ w·x + b from scratch (as in the lesson) and returns them rounded to 2 decimals.', hi: '`gradient_descent(x, y, lr=0.02, epochs=3000)` likho jo y ≈ w·x + b ke liye w aur b shuru se seekhe (lesson jaisa) aur 2 decimal round karke lautaye.' }, starter: 'import numpy as np\n\ndef gradient_descent(x, y, lr=0.02, epochs=3000):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "sklearn" not in src and "polyfit" not in src and "lstsq" not in src, "Do it with gradient descent"
assert gradient_descent([1, 2, 3, 4, 5, 6], [5, 7, 9, 11, 13, 15]) == (2.0, 3.0)
assert gradient_descent([0, 1, 2, 3], [1, -1, -3, -5]) == (-2.0, 1.0)`, solution: 'import numpy as np\n\ndef gradient_descent(x, y, lr=0.02, epochs=3000):\n    x, y = np.asarray(x, dtype=float), np.asarray(y, dtype=float)\n    w = b = 0.0\n    for _ in range(epochs):\n        error = w * x + b - y\n        w -= lr * 2 * (error * x).mean()\n        b -= lr * 2 * error.mean()\n    return round(float(w), 2), round(float(b), 2)' } },
    { exercise: { task: { en: 'Linear regression can also be solved in one step with linear algebra. Write `least_squares(X, y)` that adds a column of ones to X (for the intercept), solves with `np.linalg.lstsq`, and returns the weights (intercept first) rounded to 2 as a list.', hi: 'Linear regression ek kadam mein linear algebra se bhi hal hota hai. `least_squares(X, y)` likho jo X mein ones ka column jode (intercept ke liye), `np.linalg.lstsq` se hal kare, aur weights (pehle intercept) 2 round karke list mein lautaye.' }, starter: 'import numpy as np\n\ndef least_squares(X, y):\n    pass\n',
      test: c`import numpy as np
X = np.array([[1, 2], [2, 0], [3, 1], [4, 5], [5, 3]], dtype=float)
y = 1.5 + 2 * X[:, 0] - 0.5 * X[:, 1]
assert least_squares(X, y) == [1.5, 2.0, -0.5]`, solution: 'import numpy as np\n\ndef least_squares(X, y):\n    A = np.column_stack([np.ones(len(X)), X])\n    w, *_ = np.linalg.lstsq(A, y, rcond=None)\n    return [round(float(v), 2) for v in w]' } },
    { exercise: { task: { en: 'Write `compare_regressors(X_train, X_test, y_train, y_test)` that trains `LinearRegression()`, `DecisionTreeRegressor(max_depth=4, random_state=0)` and `RandomForestRegressor(n_estimators=100, random_state=0)` and returns a dict name (`"linear"`, `"tree"`, `"forest"`) → test R² rounded to 3.', hi: '`compare_regressors(X_train, X_test, y_train, y_test)` likho jo `LinearRegression()`, `DecisionTreeRegressor(max_depth=4, random_state=0)` aur `RandomForestRegressor(n_estimators=100, random_state=0)` train kare aur dict naam (`"linear"`, `"tree"`, `"forest"`) → test R² 3 round karke lautaye.' }, starter: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.tree import DecisionTreeRegressor\nfrom sklearn.ensemble import RandomForestRegressor\n\ndef compare_regressors(X_train, X_test, y_train, y_test):\n    pass\n',
      test: c`import numpy as np
rng = np.random.default_rng(0)
X = rng.uniform(-3, 3, (300, 2)); y = np.sin(X[:, 0]) * 3 + (X[:, 1] > 0) * 2 + rng.normal(0, 0.2, 300)
r = compare_regressors(X[:240], X[240:], y[:240], y[240:])
assert set(r) == {"linear", "tree", "forest"} and all(isinstance(v, float) for v in r.values())
assert r["forest"] > r["linear"], "On this curvy data the forest should beat the straight line"`, solution: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.tree import DecisionTreeRegressor\nfrom sklearn.ensemble import RandomForestRegressor\n\ndef compare_regressors(X_train, X_test, y_train, y_test):\n    models = {\n        "linear": LinearRegression(),\n        "tree": DecisionTreeRegressor(max_depth=4, random_state=0),\n        "forest": RandomForestRegressor(n_estimators=100, random_state=0),\n    }\n    return {name: round(m.fit(X_train, y_train).score(X_test, y_test), 3) for name, m in models.items()}' } },
    { exercise: { task: { en: 'Show that regularisation shrinks weights: write `total_weight(model, X, y)` that fits the model and returns the sum of absolute coefficients. Check in your own code that `Ridge(alpha=10)` gives a smaller total than `LinearRegression()` on `X`, `y` and print both rounded to 2.', hi: 'Dikhao ki regularisation weights chhote karta hai: `total_weight(model, X, y)` likho jo model fit kare aur coefficients ke absolute ka jod lautaye. Apne code mein check karo ki `X`, `y` par `Ridge(alpha=10)` `LinearRegression()` se chhota total deta hai aur dono 2 round karke print karo.' }, starter: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression, Ridge\n\nrng = np.random.default_rng(4)\nX = rng.normal(size=(30, 8))\ny = X[:, 0] * 3 + rng.normal(0, 1, 30)\n',
      test: c`import numpy as np
from sklearn.linear_model import LinearRegression, Ridge
lin = total_weight(LinearRegression(), X, y)
rid = total_weight(Ridge(alpha=10), X, y)
assert rid < lin and isinstance(lin, float)
out = rerun().split()
assert [float(v) for v in out] == [round(lin, 2), round(rid, 2)]`, solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression, Ridge\n\nrng = np.random.default_rng(4)\nX = rng.normal(size=(30, 8))\ny = X[:, 0] * 3 + rng.normal(0, 1, 30)\n\n\ndef total_weight(model, X, y):\n    model.fit(X, y)\n    return float(np.abs(model.coef_).sum())\n\n\nprint(round(total_weight(LinearRegression(), X, y), 2), round(total_weight(Ridge(alpha=10), X, y), 2))' } },
    { exercise: { task: { en: 'Write `worst_prediction(y_true, y_pred)` returning a tuple `(index, error)` of the prediction with the largest absolute error (error = predicted − true, as a Python float). Looking at the worst cases is how you find data problems.', hi: '`worst_prediction(y_true, y_pred)` likho jo sabse bade absolute error wale prediction ka tuple `(index, error)` lautaye (error = predicted − true, Python float). Sabse buri cases dekhna data problems dhoondhne ka tareeka hai.' }, starter: 'import numpy as np\n\ndef worst_prediction(y_true, y_pred):\n    pass\n',
      test: c`assert worst_prediction([10, 20, 30, 40], [11, 26, 29, 37]) == (1, 6.0) and worst_prediction([5, 5], [1, 5]) == (0, -4.0)`, solution: 'import numpy as np\n\ndef worst_prediction(y_true, y_pred):\n    err = np.asarray(y_pred, dtype=float) - np.asarray(y_true, dtype=float)\n    i = int(np.abs(err).argmax())\n    return i, float(err[i])' } },
    { exercise: { task: { en: 'Write `diabetes_r2(random_state=0)` that loads `load_diabetes`, splits 25% test with that random_state, trains `LinearRegression`, and returns the test R² rounded to 2.', hi: '`diabetes_r2(random_state=0)` likho jo `load_diabetes` load kare, us random_state ke saath 25% test split kare, `LinearRegression` train kare, aur test R² 2 round karke lautaye.' }, starter: 'from sklearn.datasets import load_diabetes\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\n\ndef diabetes_r2(random_state=0):\n    pass\n',
      test: c`from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
X, y = load_diabetes(return_X_y=True)
for rs in [0, 7]:
    a, b, c_, d = train_test_split(X, y, test_size=0.25, random_state=rs)
    assert diabetes_r2(rs) == round(LinearRegression().fit(a, c_).score(b, d), 2)`, solution: 'from sklearn.datasets import load_diabetes\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\n\ndef diabetes_r2(random_state=0):\n    X, y = load_diabetes(return_X_y=True)\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=random_state)\n    return round(LinearRegression().fit(X_train, y_train).score(X_test, y_test), 2)' } },
    { exercise: { task: { en: 'Write `knn_predict(X_train, y_train, X_new, k)` using `KNeighborsRegressor(n_neighbors=k)` and returning the predictions rounded to 1 as a list. Then check by hand: with k = 2 the prediction is the average of the two closest examples.', hi: '`KNeighborsRegressor(n_neighbors=k)` se `knn_predict(X_train, y_train, X_new, k)` likho jo predictions 1 round karke list mein lautaye. Phir haath se check karo: k = 2 par prediction do sabse paas wale examples ka average hai.' }, starter: 'from sklearn.neighbors import KNeighborsRegressor\n\ndef knn_predict(X_train, y_train, X_new, k):\n    pass\n',
      test: c`X = [[1], [2], [3], [10], [11]]
y = [10, 12, 14, 50, 52]
assert knn_predict(X, y, [[2.4], [10.6]], 2) == [13.0, 51.0] and knn_predict(X, y, [[0]], 1) == [10.0]`, solution: 'from sklearn.neighbors import KNeighborsRegressor\n\ndef knn_predict(X_train, y_train, X_new, k):\n    model = KNeighborsRegressor(n_neighbors=k).fit(X_train, y_train)\n    return [round(float(p), 1) for p in model.predict(X_new)]' } },
    { exercise: { task: { en: 'Write `most_important_feature(df, target)` that trains `RandomForestRegressor(n_estimators=100, random_state=0)` on all other columns and returns the name of the column with the highest `feature_importances_`.', hi: '`most_important_feature(df, target)` likho jo baaki saare columns par `RandomForestRegressor(n_estimators=100, random_state=0)` train kare aur sabse zyada `feature_importances_` wale column ka naam lautaye.' }, starter: 'import pandas as pd\nfrom sklearn.ensemble import RandomForestRegressor\n\ndef most_important_feature(df, target):\n    pass\n',
      test: c`import numpy as np, pandas as pd
rng = np.random.default_rng(1)
df = pd.DataFrame(rng.normal(size=(300, 4)), columns=["rain", "temp", "wind", "noise"])
df["crop_yield"] = 5 * df["temp"] + 0.5 * df["rain"] + rng.normal(0, 0.5, 300)
assert most_important_feature(df, "crop_yield") == "temp"
df["crop_yield"] = 5 * df["wind"] + rng.normal(0, 0.5, 300)
assert most_important_feature(df, "crop_yield") == "wind"`, solution: 'import pandas as pd\nfrom sklearn.ensemble import RandomForestRegressor\n\ndef most_important_feature(df, target):\n    X = df.drop(columns=[target])\n    model = RandomForestRegressor(n_estimators=100, random_state=0).fit(X, df[target])\n    return X.columns[model.feature_importances_.argmax()]' } },
  ],
};
