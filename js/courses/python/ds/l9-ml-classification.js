// Python › Machine learning › 2. Classification: logistic regression, KNN, trees, forests, metrics. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'ml-classification',
  title: { en: 'Classification: predicting categories and measuring mistakes', hi: 'Classification: categories predict karna aur galtiyaan naapna' },
  blocks: [
    { en: `**Classification** predicts a **category**: spam or not, pass or fail, which flower species, which digit is in an image, is this transaction fraud. Most classifiers can also give a **probability** for each class.

**Popular classifiers in scikit-learn** (all with \`fit\`/\`predict\`):

| Model | Idea | Good to know |
|---|---|---|
| \`LogisticRegression\` | weighted sum → sigmoid → probability | fast, interpretable, a strong baseline; scale features |
| \`KNeighborsClassifier\` | vote of the k most similar examples | needs scaled features; slow on huge data |
| \`DecisionTreeClassifier\` | a flowchart of yes/no questions | easy to explain; overfits if too deep |
| \`RandomForestClassifier\` | many trees vote | strong default for tables of data |
| \`GradientBoostingClassifier\` / XGBoost / LightGBM | trees built one after another to fix earlier mistakes | often the best on tabular data |
| \`SVC\` | widest possible margin between classes | good on medium data |
| \`GaussianNB\` | probabilities with Bayes' rule | very fast, decent for text |

**Accuracy is not enough.** If 99% of transactions are genuine, a model that always says "genuine" is 99% accurate and completely useless. So we look at the **confusion matrix** and **precision / recall**:

| | Predicted positive | Predicted negative |
|---|---|---|
| **Actually positive** | TP (caught) | FN (missed!) |
| **Actually negative** | FP (false alarm) | TN |

- **Precision** = TP ÷ (TP + FP): of the cases we flagged, how many were real?
- **Recall** = TP ÷ (TP + FN): of the real cases, how many did we catch?
- **F1** = the balance (harmonic mean) of the two.

For cancer screening, missing a patient (FN) is worse, so we want high **recall**. For a spam filter, deleting a real email (FP) is worse, so we want high **precision**.`,
      hi: `**Classification** ek **category** predict karta hai: spam hai ya nahi, pass ya fail, kaunsi phool ki prajati, image mein kaunsa digit, ye transaction fraud hai ya nahi. Zyaadatar classifiers har class ki **probability** bhi de sakte hain.

**scikit-learn ke lokpriya classifiers** (sab \`fit\`/\`predict\` ke saath):

| Model | Vichaar | Jaanne laayak |
|---|---|---|
| \`LogisticRegression\` | weighted jod → sigmoid → probability | tez, samajhne laayak, mazboot baseline; features scale karo |
| \`KNeighborsClassifier\` | k sabse milte examples ka vote | scaled features chahiye; bahut bade data par dheema |
| \`DecisionTreeClassifier\` | haan/na sawaalon ka flowchart | samjhana aasaan; bahut gehra ho to overfit |
| \`RandomForestClassifier\` | kai trees vote karte hain | data tables ke liye mazboot default |
| \`GradientBoostingClassifier\` / XGBoost / LightGBM | ek ke baad ek trees jo pichhli galtiyaan sudhaarein | tabular data par aksar sabse achha |
| \`SVC\` | classes ke beech sabse chaudi margin | madhyam data par achha |
| \`GaussianNB\` | Bayes ke niyam se probabilities | bahut tez, text ke liye theek |

**Sirf accuracy kaafi nahi.** Agar 99% transactions asli hain, to hamesha "asli" kehne wala model 99% accurate aur bilkul bekaar hai. Isliye hum **confusion matrix** aur **precision / recall** dekhte hain:

| | Predicted positive | Predicted negative |
|---|---|---|
| **Asal mein positive** | TP (pakda) | FN (chhoot gaya!) |
| **Asal mein negative** | FP (jhootha alarm) | TN |

- **Precision** = TP ÷ (TP + FP): jinhe humne chinhit kiya, unme kitne asli the?
- **Recall** = TP ÷ (TP + FN): asli cases mein se kitne pakde?
- **F1** = dono ka santulan (harmonic mean).

Cancer screening mein mareez chhootna (FN) zyada bura hai, isliye **recall** ooncha chahiye. Spam filter mein asli email delete hona (FP) zyada bura hai, isliye **precision** oonchi chahiye.` },

    { h: { en: 'Logistic regression: probabilities for yes/no', hi: 'Logistic regression: haan/na ki probabilities' } },
    { title: { en: 'Will a student pass?', hi: 'Student pass hoga?' },
      code: c`import numpy as np
from sklearn.linear_model import LogisticRegression

hours = np.array([0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6]).reshape(-1, 1)
passed = np.array([0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1])

model = LogisticRegression().fit(hours, passed)
print(model.predict([[1.5], [3.0], [5.0]]))
print(model.predict_proba([[1.5], [3.0], [5.0]]).round(2))
print(round(float(-model.intercept_[0] / model.coef_[0][0]), 2))` },
    { how: { en: `- **Lines 4–5** hours studied and the result (1 = passed). Notice the overlap around 2.5–4 hours: real data is never perfectly separated.
- **Line 7** logistic regression computes a weighted sum like linear regression, then squeezes it through the **sigmoid** (lesson on NumPy maths) into a probability between 0 and 1.
- **Line 8** \`predict\` gives the class, using a 0.5 probability cut-off → [0 0 1].
- **Line 9** \`predict_proba\` gives [P(fail), P(pass)] for each input → [[0.85 0.15] / [0.56 0.44] / [0.15 0.85]]: at 3 hours it's nearly a coin toss.
- **Line 10** the **decision boundary**, where P(pass) = 0.5 → 3.25 hours.`,
      hi: `- **Line 4–5** padhai ke ghante aur result (1 = pass). 2.5–4 ghante ke aas-paas milawat dekho: asli data kabhi poori tarah alag nahi hota.
- **Line 7** logistic regression linear regression ki tarah weighted jod nikaalta hai, phir use **sigmoid** (NumPy maths wala lesson) se 0 aur 1 ke beech probability mein dabaata hai.
- **Line 8** \`predict\` 0.5 probability cut-off se class deta hai → [0 0 1].
- **Line 9** \`predict_proba\` har input ke liye [P(fail), P(pass)] deta hai → [[0.85 0.15] / [0.56 0.44] / [0.15 0.85]]: 3 ghante par lagbhag sikka uchhalna.
- **Line 10** **decision boundary**, jahan P(pass) = 0.5 → 3.25 ghante.` } },

    { h: { en: 'A real medical classifier and its metrics', hi: 'Asli medical classifier aur uske metrics' } },
    { title: { en: 'Breast cancer: accuracy, confusion matrix, precision, recall', hi: 'Breast cancer: accuracy, confusion matrix, precision, recall' },
      code: c`from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix, precision_score, recall_score, f1_score

data = load_breast_cancer()
X, y = data.data, data.target
print(X.shape, data.target_names.tolist(), int((y == 0).sum()), int((y == 1).sum()))

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)
scaler = StandardScaler().fit(X_train)
model = LogisticRegression(max_iter=1000).fit(scaler.transform(X_train), y_train)
pred = model.predict(scaler.transform(X_test))

print(round(accuracy_score(y_test, pred), 3))
print(confusion_matrix(y_test, pred))
print(round(precision_score(y_test, pred), 3), round(recall_score(y_test, pred), 3), round(f1_score(y_test, pred), 3))` },
    { how: { en: `- **Lines 7–9** 569 tumour samples, 30 measurements each; class 0 = malignant (212), 1 = benign (357) → (569, 30) ['malignant', 'benign'] 212 357.
- **Line 11** \`stratify=y\` keeps the same class proportions in train and test, which matters when classes are unequal.
- **Line 12** \`StandardScaler\` learns each feature's mean and std **from the training data only**, then the same scaling is applied to the test data. Learning it from all the data would leak test information into training (**data leakage**).
- **Line 16** accuracy → 0.986.
- **Line 17** confusion matrix (rows = actual, columns = predicted, classes 0 then 1) → [[52 1] / [1 89]]: 1 malignant tumour was predicted benign. In medicine, that one error matters most.
- **Line 18** precision, recall and F1 for class 1 (benign) → 0.989 0.989 0.989. \`classification_report(y_test, pred)\` prints all of these for every class at once.`,
      hi: `- **Line 7–9** 569 tumour samples, har ek mein 30 maap; class 0 = malignant (212), 1 = benign (357) → (569, 30) ['malignant', 'benign'] 212 357.
- **Line 11** \`stratify=y\` train aur test mein classes ka wahi anupaat rakhta hai, jo classes asamaan hon tab zaroori hai.
- **Line 12** \`StandardScaler\` har feature ka mean aur std **sirf training data se** seekhta hai, phir wahi scaling test data par lagti hai. Saare data se seekhna test ki jaankari training mein ghusa deta (**data leakage**).
- **Line 16** accuracy → 0.986.
- **Line 17** confusion matrix (rows = asli, columns = predicted, classes pehle 0 phir 1) → [[52 1] / [1 89]]: 1 malignant tumour ko benign predict kiya. Medicine mein wahi ek galti sabse zyada maayne rakhti hai.
- **Line 18** class 1 (benign) ke liye precision, recall aur F1 → 0.989 0.989 0.989. \`classification_report(y_test, pred)\` har class ke liye ye sab ek saath print karta hai.` } },
    { title: { en: 'Moving the threshold: catch more cancers', hi: 'Threshold badalna: zyada cancers pakadna' },
      code: c`from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import recall_score, precision_score

X, y = load_breast_cancer(return_X_y=True)
y = 1 - y
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)
scaler = StandardScaler().fit(X_train)
model = LogisticRegression(max_iter=1000).fit(scaler.transform(X_train), y_train)
prob = model.predict_proba(scaler.transform(X_test))[:, 1]

for threshold in [0.5, 0.3, 0.1]:
    pred = (prob >= threshold).astype(int)
    print(threshold, round(recall_score(y_test, pred), 3), round(precision_score(y_test, pred), 3))` },
    { how: { en: `- **Line 8** flip the labels so **1 = malignant**: the class we want to catch is the "positive" one.
- **Line 12** column 1 of \`predict_proba\` = probability of malignant.
- **Lines 14–16** instead of the default 0.5, flag a tumour as malignant at lower probabilities:
  - 0.5 → recall 0.925, precision 0.98
  - 0.3 → recall 0.962, precision 0.981
  - 0.1 → recall 0.981, precision 0.897
- A lower threshold **catches more real cancers** (higher recall) at the cost of **more false alarms** (lower precision). Which threshold is right is a decision about costs, made with doctors, not by the algorithm.`,
      hi: `- **Line 8** labels palto taaki **1 = malignant**: jo class pakadni hai wahi "positive" ho.
- **Line 12** \`predict_proba\` ka column 1 = malignant ki probability.
- **Line 14–16** default 0.5 ki jagah kam probabilities par hi tumour ko malignant chinhit karo:
  - 0.5 → recall 0.925, precision 0.98
  - 0.3 → recall 0.962, precision 0.981
  - 0.1 → recall 0.981, precision 0.897
- Neecha threshold **zyada asli cancers pakadta hai** (zyada recall) par **zyada jhoothe alarm** ki keemat par (kam precision). Kaunsa threshold sahi hai ye kharche ka faisla hai, doctors ke saath liya jaata hai, algorithm nahi leta.` } },

    { h: { en: 'Many classifiers, many classes', hi: 'Kai classifiers, kai classes' } },
    { title: { en: 'Iris flowers with four models, and a tree you can read', hi: 'Chaar models ke saath Iris phool, aur padhne laayak tree' },
      code: c`from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.tree import DecisionTreeClassifier, export_text
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix

iris = load_iris()
X_train, X_test, y_train, y_test = train_test_split(iris.data, iris.target, test_size=0.3, random_state=1, stratify=iris.target)
models = {
    "logistic": LogisticRegression(max_iter=1000),
    "knn": KNeighborsClassifier(n_neighbors=5),
    "tree": DecisionTreeClassifier(max_depth=3, random_state=0),
    "forest": RandomForestClassifier(n_estimators=100, random_state=0),
}
for name, model in models.items():
    model.fit(X_train, y_train)
    print(name, round(accuracy_score(y_test, model.predict(X_test)), 3))

print(export_text(models["tree"], feature_names=list(iris.feature_names), max_depth=2))
new_flowers = [[5.0, 3.4, 1.5, 0.2], [6.7, 3.0, 5.2, 2.3]]
print(iris.target_names[models["forest"].predict(new_flowers)].tolist())
print(confusion_matrix(y_test, models["knn"].predict(X_test)))` },
    { how: { en: `- **Lines 9–10** 150 flowers, 4 measurements, **3 classes** (setosa, versicolor, virginica). Classifiers handle several classes automatically.
- **Lines 17–19** all four score 0.978 on this easy dataset (44 of 45 correct). On harder data the differences grow.
- **Line 21** \`export_text\` prints the tree's rules: "petal width ≤ 0.75 → class 0 (setosa); otherwise check petal length ≤ 4.75 → class 1…". A doctor or manager can read and question these rules, which is why trees are popular when decisions must be explained.
- **Lines 22–23** predict species for new flowers → ['setosa', 'virginica'].
- **Line 24** a 3×3 confusion matrix: the single mistake was a virginica predicted as versicolor → [[15 0 0] / [0 15 0] / [0 1 14]].`,
      hi: `- **Line 9–10** 150 phool, 4 maap, **3 classes** (setosa, versicolor, virginica). Classifiers kai classes apne aap sambhalte hain.
- **Line 17–19** is aasaan dataset par chaaron 0.978 laate hain (45 mein se 44 sahi). Mushkil data par farak badhte hain.
- **Line 21** \`export_text\` tree ke niyam print karta hai: "petal width ≤ 0.75 → class 0 (setosa); warna petal length ≤ 4.75 check karo → class 1…". Doctor ya manager ye niyam padh kar sawaal kar sakta hai, isiliye jab faisle samjhaane hon tab trees lokpriya hain.
- **Line 22–23** naye phoolon ki prajati predict karo → ['setosa', 'virginica'].
- **Line 24** 3×3 confusion matrix: ek hi galti thi, virginica ko versicolor predict kiya → [[15 0 0] / [0 15 0] / [0 1 14]].` } },
    { tip: { en: `**Imbalanced classes** (fraud, rare diseases): use \`stratify=y\` when splitting, look at recall/precision/F1 instead of accuracy, try \`class_weight="balanced"\` in LogisticRegression/RandomForest, and tune the threshold. Always compare with a dumb baseline (\`DummyClassifier(strategy="most_frequent")\`): if your model doesn't beat it, it hasn't learned anything useful.`,
      hi: `**Asamaan classes** (fraud, durlabh rog): split karte waqt \`stratify=y\` use karo, accuracy ki jagah recall/precision/F1 dekho, LogisticRegression/RandomForest mein \`class_weight="balanced"\` try karo, aur threshold tune karo. Hamesha buddhu baseline se tulna karo (\`DummyClassifier(strategy="most_frequent")\`): tumhara model use na hara sake to usne kuch kaam ka nahi seekha.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: '95% of emails are not spam. A model always predicts "not spam". Its accuracy is…', hi: '95% emails spam nahi hain. Model hamesha "not spam" kehta hai. Uski accuracy…' }, options: ['5%', '50%', '95%'], answer: 2, why: { en: 'High accuracy, but it catches no spam at all: recall = 0.', hi: 'Oonchi accuracy, par ek bhi spam nahi pakadta: recall = 0.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from sklearn.metrics import confusion_matrix\nprint(confusion_matrix([1, 0, 1, 1, 0], [1, 0, 0, 1, 1]))', answer: '[[1 1]\n [1 2]]', out: true, why: { en: 'Rows actual 0/1, columns predicted 0/1.', hi: 'Rows asli 0/1, columns predicted 0/1.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from sklearn.metrics import precision_score, recall_score\ny = [1, 1, 1, 0, 0]\np = [1, 0, 0, 1, 0]\nprint(precision_score(y, p), round(recall_score(y, p), 2))', answer: '0.5 0.33', out: true, why: { en: 'TP=1, FP=1, FN=2.', hi: 'TP=1, FP=1, FN=2.' } },
      { q: { en: 'For detecting a dangerous disease, which metric matters most?', hi: 'Khatarnaak rog pakadne ke liye kaunsa metric sabse zaroori?' }, options: [{ en: 'Recall', hi: 'Recall' }, { en: 'Precision', hi: 'Precision' }, { en: 'Training accuracy', hi: 'Training accuracy' }], answer: 0, why: { en: 'Missing a sick person (FN) is the worst error.', hi: 'Beemaar ko chhodna (FN) sabse buri galti hai.' } },
      { q: { en: 'Where should StandardScaler learn its mean and std?', hi: 'StandardScaler apna mean aur std kahan se seekhe?' }, options: [{ en: 'From the training data only', hi: 'Sirf training data se' }, { en: 'From all the data', hi: 'Saare data se' }, { en: 'From the test data', hi: 'Test data se' }], answer: 0, why: { en: 'Otherwise test information leaks into training.', hi: 'Warna test ki jaankari training mein ghus jaati hai.' } },
      { q: { en: 'Lowering the probability threshold usually…', hi: 'Probability threshold kam karna aam taur par…' }, options: [{ en: 'raises recall and lowers precision', hi: 'recall badhata hai aur precision ghataata hai' }, { en: 'raises both', hi: 'dono badhata hai' }, { en: 'changes nothing', hi: 'kuch nahi badalta' }], answer: 0, why: { en: 'More positives are flagged, including false alarms.', hi: 'Zyada positive chinhit hote hain, jhoothe alarm samet.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `pass_probability(hours, passed, new_hours)` that trains `LogisticRegression` on one feature and returns P(pass) for `new_hours`, rounded to 2.', hi: '`pass_probability(hours, passed, new_hours)` likho jo ek feature par `LogisticRegression` train kare aur `new_hours` ke liye P(pass) 2 round karke lautaye.' }, starter: 'import numpy as np\nfrom sklearn.linear_model import LogisticRegression\n\ndef pass_probability(hours, passed, new_hours):\n    pass\n',
      test: c`h = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6]
p = [0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1]
assert pass_probability(h, p, 5.0) == 0.85 and pass_probability(h, p, 1.5) == 0.15
assert pass_probability(h, p, 10) > 0.95`, solution: 'import numpy as np\nfrom sklearn.linear_model import LogisticRegression\n\ndef pass_probability(hours, passed, new_hours):\n    model = LogisticRegression().fit(np.array(hours).reshape(-1, 1), passed)\n    return round(float(model.predict_proba([[new_hours]])[0][1]), 2)' } },
    { exercise: { task: { en: 'Write the confusion counts **yourself**: `counts(y_true, y_pred)` returning a dict with `tp`, `fp`, `fn`, `tn` (positive class = 1), using NumPy masks.', hi: 'Confusion counts **khud** likho: `counts(y_true, y_pred)` jo `tp`, `fp`, `fn`, `tn` wali dict lautaye (positive class = 1), NumPy masks se.' }, starter: 'import numpy as np\n\ndef counts(y_true, y_pred):\n    pass\n',
      test: c`import linecache
assert "sklearn" not in "".join(linecache.getlines("main.py"))
assert counts([1, 0, 1, 1, 0, 0], [1, 1, 0, 1, 0, 0]) == {"tp": 2, "fp": 1, "fn": 1, "tn": 2}
assert all(type(v) is int for v in counts([1], [1]).values())`, solution: 'import numpy as np\n\ndef counts(y_true, y_pred):\n    t, p = np.asarray(y_true), np.asarray(y_pred)\n    return {\n        "tp": int(((t == 1) & (p == 1)).sum()),\n        "fp": int(((t == 0) & (p == 1)).sum()),\n        "fn": int(((t == 1) & (p == 0)).sum()),\n        "tn": int(((t == 0) & (p == 0)).sum()),\n    }' } },
    { exercise: { task: { en: 'Write `scores(tp, fp, fn, tn)` returning a dict with `accuracy`, `precision`, `recall`, `f1`, rounded to 3 (use 0.0 when a denominator is 0).', hi: '`scores(tp, fp, fn, tn)` likho jo `accuracy`, `precision`, `recall`, `f1` wali dict 3 round karke lautaye (denominator 0 ho to 0.0).' }, starter: 'def scores(tp, fp, fn, tn):\n    pass\n',
      test: c`assert scores(89, 1, 1, 52) == {"accuracy": 0.986, "precision": 0.989, "recall": 0.989, "f1": 0.989}
assert scores(0, 0, 10, 990) == {"accuracy": 0.99, "precision": 0.0, "recall": 0.0, "f1": 0.0}`, solution: 'def scores(tp, fp, fn, tn):\n    total = tp + fp + fn + tn\n    precision = tp / (tp + fp) if tp + fp else 0.0\n    recall = tp / (tp + fn) if tp + fn else 0.0\n    f1 = 2 * precision * recall / (precision + recall) if precision + recall else 0.0\n    return {"accuracy": round((tp + tn) / total, 3), "precision": round(precision, 3), "recall": round(recall, 3), "f1": round(f1, 3)}' } },
    { exercise: { task: { en: 'Write `cancer_model()` that loads `load_breast_cancer`, splits 25% test (`random_state=42`, `stratify=y`), scales with a `StandardScaler` fitted on the training part only, trains `LogisticRegression(max_iter=1000)`, and returns the test accuracy rounded to 3.', hi: '`cancer_model()` likho jo `load_breast_cancer` load kare, 25% test split kare (`random_state=42`, `stratify=y`), sirf training hisse par fit hue `StandardScaler` se scale kare, `LogisticRegression(max_iter=1000)` train kare, aur test accuracy 3 round karke lautaye.' }, starter: 'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef cancer_model():\n    pass\n',
      test: c`from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
X, y = load_breast_cancer(return_X_y=True)
a, b, c_, d = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)
s = StandardScaler().fit(a)
want = round(LogisticRegression(max_iter=1000).fit(s.transform(a), c_).score(s.transform(b), d), 3)
assert cancer_model() == want`, solution: 'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef cancer_model():\n    X, y = load_breast_cancer(return_X_y=True)\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\n    scaler = StandardScaler().fit(X_train)\n    model = LogisticRegression(max_iter=1000).fit(scaler.transform(X_train), y_train)\n    return round(model.score(scaler.transform(X_test), y_test), 3)' } },
    { exercise: { task: { en: 'Write `predict_with_threshold(probs, threshold)` returning a NumPy int array of 1s where prob ≥ threshold, else 0. Then write `best_threshold(y_true, probs, min_recall)` returning the **highest** threshold from 0.9, 0.8, …, 0.1 whose recall is at least `min_recall`.', hi: '`predict_with_threshold(probs, threshold)` likho jo NumPy int array lautaye jahan prob ≥ threshold wahan 1, warna 0. Phir `best_threshold(y_true, probs, min_recall)` likho jo 0.9, 0.8, …, 0.1 mein se wo **sabse ooncha** threshold lautaye jiska recall kam se kam `min_recall` ho.' }, starter: 'import numpy as np\nfrom sklearn.metrics import recall_score\n\ndef predict_with_threshold(probs, threshold):\n    pass\n\ndef best_threshold(y_true, probs, min_recall):\n    pass\n',
      test: c`import numpy as np
probs = np.array([0.95, 0.7, 0.45, 0.35, 0.2, 0.05])
y = np.array([1, 1, 1, 0, 1, 0])
assert predict_with_threshold(probs, 0.5).tolist() == [1, 1, 0, 0, 0, 0]
assert best_threshold(y, probs, 0.75) == 0.4 and best_threshold(y, probs, 1.0) == 0.2 and best_threshold(y, probs, 0.25) == 0.9`, solution: 'import numpy as np\nfrom sklearn.metrics import recall_score\n\ndef predict_with_threshold(probs, threshold):\n    return (np.asarray(probs) >= threshold).astype(int)\n\ndef best_threshold(y_true, probs, min_recall):\n    for t in [0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1]:\n        if recall_score(y_true, predict_with_threshold(probs, t)) >= min_recall:\n            return t\n    return None' } },
    { exercise: { task: { en: 'Write `compare_classifiers(X_train, X_test, y_train, y_test)` returning a dict name → test accuracy (rounded to 3) for `"logistic"` (`LogisticRegression(max_iter=1000)`), `"knn"` (k=5), `"tree"` (`max_depth=3, random_state=0`) and `"forest"` (`n_estimators=100, random_state=0`).', hi: '`compare_classifiers(X_train, X_test, y_train, y_test)` likho jo `"logistic"` (`LogisticRegression(max_iter=1000)`), `"knn"` (k=5), `"tree"` (`max_depth=3, random_state=0`) aur `"forest"` (`n_estimators=100, random_state=0`) ke liye dict naam → test accuracy (3 round) lautaye.' }, starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\n\ndef compare_classifiers(X_train, X_test, y_train, y_test):\n    pass\n',
      test: c`import warnings
warnings.filterwarnings("ignore")
from sklearn.datasets import load_wine
from sklearn.model_selection import train_test_split
X, y = load_wine(return_X_y=True)
a, b, c_, d = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)
r = compare_classifiers(a, b, c_, d)
assert set(r) == {"logistic", "knn", "tree", "forest"} and all(0 <= v <= 1 for v in r.values())
assert r["forest"] > r["knn"], "On unscaled wine data the forest should beat KNN"`, solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\n\ndef compare_classifiers(X_train, X_test, y_train, y_test):\n    models = {\n        "logistic": LogisticRegression(max_iter=1000),\n        "knn": KNeighborsClassifier(n_neighbors=5),\n        "tree": DecisionTreeClassifier(max_depth=3, random_state=0),\n        "forest": RandomForestClassifier(n_estimators=100, random_state=0),\n    }\n    return {n: round(m.fit(X_train, y_train).score(X_test, y_test), 3) for n, m in models.items()}' } },
    { exercise: { task: { en: 'KNN needs scaled features. Write `knn_accuracy(X_train, X_test, y_train, y_test, scale)`: if `scale` is True, fit a `StandardScaler` on the training data and transform both; then train `KNeighborsClassifier(5)` and return test accuracy rounded to 3.', hi: 'KNN ko scaled features chahiye. `knn_accuracy(X_train, X_test, y_train, y_test, scale)` likho: `scale` True ho to training data par `StandardScaler` fit karke dono transform karo; phir `KNeighborsClassifier(5)` train karke test accuracy 3 round karke lautao.' }, starter: 'from sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\n\ndef knn_accuracy(X_train, X_test, y_train, y_test, scale):\n    pass\n',
      test: c`from sklearn.datasets import load_wine
from sklearn.model_selection import train_test_split
X, y = load_wine(return_X_y=True)
a, b, c_, d = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)
raw, scaled = knn_accuracy(a, b, c_, d, False), knn_accuracy(a, b, c_, d, True)
assert scaled > raw + 0.15, f"Scaling should help a lot: {raw} vs {scaled}"`, solution: 'from sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\n\ndef knn_accuracy(X_train, X_test, y_train, y_test, scale):\n    if scale:\n        scaler = StandardScaler().fit(X_train)\n        X_train, X_test = scaler.transform(X_train), scaler.transform(X_test)\n    model = KNeighborsClassifier(n_neighbors=5).fit(X_train, y_train)\n    return round(model.score(X_test, y_test), 3)' } },
    { exercise: { task: { en: 'Write `knn_from_scratch(X_train, y_train, x, k)` that predicts the class of one point `x` by majority vote of its `k` nearest training points (Euclidean distance, NumPy, `collections.Counter`). Ties go to the class that appears first among the nearest.', hi: '`knn_from_scratch(X_train, y_train, x, k)` likho jo ek point `x` ki class uske `k` sabse paas training points ke bahumat vote se predict kare (Euclidean doori, NumPy, `collections.Counter`). Barabari mein wo class jeete jo sabse paas walon mein pehle aaye.' }, starter: 'import numpy as np\nfrom collections import Counter\n\ndef knn_from_scratch(X_train, y_train, x, k):\n    pass\n',
      test: c`import numpy as np, linecache
assert "sklearn" not in "".join(linecache.getlines("main.py"))
X = np.array([[1, 1], [1, 2], [2, 1], [8, 8], [8, 9], [9, 8]])
y = np.array(["red", "red", "red", "blue", "blue", "blue"])
assert knn_from_scratch(X, y, np.array([1.5, 1.5]), 3) == "red" and knn_from_scratch(X, y, np.array([7, 7]), 3) == "blue"
assert knn_from_scratch(X, y, np.array([2, 2]), 1) == "red"`, solution: 'import numpy as np\nfrom collections import Counter\n\ndef knn_from_scratch(X_train, y_train, x, k):\n    distances = np.linalg.norm(np.asarray(X_train) - x, axis=1)\n    nearest = np.argsort(distances, kind="stable")[:k]\n    return Counter(np.asarray(y_train)[nearest].tolist()).most_common(1)[0][0]' } },
    { exercise: { task: { en: 'Write `tree_rules(X, y, feature_names, depth)` that trains `DecisionTreeClassifier(max_depth=depth, random_state=0)` and returns the text from `export_text`. Then print the rules for iris with depth 1.', hi: '`tree_rules(X, y, feature_names, depth)` likho jo `DecisionTreeClassifier(max_depth=depth, random_state=0)` train kare aur `export_text` ka text lautaye. Phir iris ke liye depth 1 ke rules print karo.' }, starter: 'from sklearn.datasets import load_iris\nfrom sklearn.tree import DecisionTreeClassifier, export_text\n',
      test: c`from sklearn.datasets import load_iris
iris = load_iris()
t = tree_rules(iris.data, iris.target, list(iris.feature_names), 1)
assert "petal" in t and t.count("class:") == 2
assert "petal" in rerun() and rerun().count("class:") == 2`, solution: 'from sklearn.datasets import load_iris\nfrom sklearn.tree import DecisionTreeClassifier, export_text\n\n\ndef tree_rules(X, y, feature_names, depth):\n    model = DecisionTreeClassifier(max_depth=depth, random_state=0).fit(X, y)\n    return export_text(model, feature_names=feature_names)\n\n\niris = load_iris()\nprint(tree_rules(iris.data, iris.target, list(iris.feature_names), 1))' } },
    { exercise: { task: { en: 'Write `tree_depth_scores(X_train, X_test, y_train, y_test, depths)` returning a dict depth → (train accuracy, test accuracy), both rounded to 3, for `DecisionTreeClassifier(max_depth=d, random_state=0)`. Use `None` in depths for "no limit".', hi: '`DecisionTreeClassifier(max_depth=d, random_state=0)` ke liye `tree_depth_scores(X_train, X_test, y_train, y_test, depths)` likho jo dict depth → (train accuracy, test accuracy), dono 3 round, lautaye. "Koi seema nahi" ke liye depths mein `None` use karo.' }, starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef tree_depth_scores(X_train, X_test, y_train, y_test, depths):\n    pass\n',
      test: c`from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
X, y = load_breast_cancer(return_X_y=True)
a, b, c_, d = train_test_split(X, y, test_size=0.3, random_state=3)
r = tree_depth_scores(a, b, c_, d, [1, 3, None])
assert set(r) == {1, 3, None} and r[None][0] == 1.0, "An unlimited tree fits the training data perfectly"
assert r[1][0] < r[3][0] <= r[None][0]`, solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef tree_depth_scores(X_train, X_test, y_train, y_test, depths):\n    out = {}\n    for d in depths:\n        m = DecisionTreeClassifier(max_depth=d, random_state=0).fit(X_train, y_train)\n        out[d] = (round(m.score(X_train, y_train), 3), round(m.score(X_test, y_test), 3))\n    return out' } },
    { exercise: { task: { en: 'Write `beats_baseline(model, X_train, X_test, y_train, y_test)` that trains the model and a `DummyClassifier(strategy="most_frequent")`, and returns `(model_acc, baseline_acc, model_acc > baseline_acc)` with accuracies rounded to 3.', hi: '`beats_baseline(model, X_train, X_test, y_train, y_test)` likho jo model aur `DummyClassifier(strategy="most_frequent")` train kare, aur `(model_acc, baseline_acc, model_acc > baseline_acc)` lautaye, accuracies 3 round.' }, starter: 'from sklearn.dummy import DummyClassifier\n\ndef beats_baseline(model, X_train, X_test, y_train, y_test):\n    pass\n',
      test: c`import numpy as np
from sklearn.linear_model import LogisticRegression
rng = np.random.default_rng(0)
X = rng.normal(size=(1000, 3)); y = (X[:, 0] + rng.normal(0, 0.2, 1000) > 1.2).astype(int)
m, b, ok = beats_baseline(LogisticRegression(), X[:800], X[800:], y[:800], y[800:])
assert b > 0.8 and ok and m > b, "A model must beat the 'always majority class' baseline"`, solution: 'from sklearn.dummy import DummyClassifier\n\ndef beats_baseline(model, X_train, X_test, y_train, y_test):\n    model_acc = round(model.fit(X_train, y_train).score(X_test, y_test), 3)\n    base = DummyClassifier(strategy="most_frequent").fit(X_train, y_train)\n    base_acc = round(base.score(X_test, y_test), 3)\n    return model_acc, base_acc, model_acc > base_acc' } },
    { exercise: { task: { en: 'Fraud is rare. Write `fraud_recall(X_train, X_test, y_train, y_test, balanced)` training `LogisticRegression(max_iter=1000, class_weight="balanced" if balanced else None)` and returning test recall rounded to 3. Balanced weights should catch more fraud.', hi: 'Fraud durlabh hai. `fraud_recall(X_train, X_test, y_train, y_test, balanced)` likho jo `LogisticRegression(max_iter=1000, class_weight="balanced" if balanced else None)` train kare aur test recall 3 round karke lautaye. Balanced weights zyada fraud pakadne chahiye.' }, starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score\n\ndef fraud_recall(X_train, X_test, y_train, y_test, balanced):\n    pass\n',
      test: c`import numpy as np
rng = np.random.default_rng(1)
X = rng.normal(size=(4000, 4)); score = X[:, 0] * 1.2 + X[:, 1] + rng.normal(0, 1, 4000)
y = (score > 3.2).astype(int)
assert 0.005 < y.mean() < 0.06
plain, bal = fraud_recall(X[:3000], X[3000:], y[:3000], y[3000:], False), fraud_recall(X[:3000], X[3000:], y[:3000], y[3000:], True)
assert bal > plain, f"Balanced recall {bal} should beat plain recall {plain}"`, solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score\n\ndef fraud_recall(X_train, X_test, y_train, y_test, balanced):\n    model = LogisticRegression(max_iter=1000, class_weight="balanced" if balanced else None)\n    model.fit(X_train, y_train)\n    return round(recall_score(y_test, model.predict(X_test)), 3)' } },
    { exercise: { task: { en: 'Write `name_predictions(model, X_new, class_names)` that returns a list of class **names** (not numbers) for the predictions. Then train a `RandomForestClassifier(n_estimators=100, random_state=0)` on all of iris and print the names for `flowers`.', hi: '`name_predictions(model, X_new, class_names)` likho jo predictions ke liye class **naam** (numbers nahi) ki list lautaye. Phir poore iris par `RandomForestClassifier(n_estimators=100, random_state=0)` train karke `flowers` ke naam print karo.' }, starter: 'from sklearn.datasets import load_iris\nfrom sklearn.ensemble import RandomForestClassifier\n\nflowers = [[5.0, 3.4, 1.5, 0.2], [6.7, 3.0, 5.2, 2.3], [5.9, 2.8, 4.3, 1.3]]\n',
      test: c`assert rerun() == "['setosa', 'virginica', 'versicolor']"
assert rerun(flowers=[[5.1, 3.5, 1.4, 0.2]]) == "['setosa']"`, solution: 'from sklearn.datasets import load_iris\nfrom sklearn.ensemble import RandomForestClassifier\n\nflowers = [[5.0, 3.4, 1.5, 0.2], [6.7, 3.0, 5.2, 2.3], [5.9, 2.8, 4.3, 1.3]]\n\n\ndef name_predictions(model, X_new, class_names):\n    return [str(class_names[i]) for i in model.predict(X_new)]\n\n\niris = load_iris()\nmodel = RandomForestClassifier(n_estimators=100, random_state=0).fit(iris.data, iris.target)\nprint(name_predictions(model, flowers, iris.target_names))' } },
    { exercise: { task: { en: 'Write `top_confusion(y_true, y_pred, labels)` returning `(actual, predicted, count)` for the most common **mistake** (off-diagonal cell of the confusion matrix), using the label names; return `None` if there are no mistakes.', hi: '`top_confusion(y_true, y_pred, labels)` likho jo sabse aam **galti** (confusion matrix ka off-diagonal cell) ke liye label naamon ke saath `(actual, predicted, count)` lautaye; galti na ho to `None`.' }, starter: 'import numpy as np\nfrom sklearn.metrics import confusion_matrix\n\ndef top_confusion(y_true, y_pred, labels):\n    pass\n',
      test: c`yt = ["cat", "dog", "dog", "fox", "dog", "cat", "fox"]
yp = ["cat", "fox", "fox", "fox", "dog", "dog", "fox"]
assert top_confusion(yt, yp, ["cat", "dog", "fox"]) == ("dog", "fox", 2)
assert top_confusion(["a", "b"], ["a", "b"], ["a", "b"]) is None`, solution: 'import numpy as np\nfrom sklearn.metrics import confusion_matrix\n\ndef top_confusion(y_true, y_pred, labels):\n    cm = confusion_matrix(y_true, y_pred, labels=labels)\n    np.fill_diagonal(cm, 0)\n    if cm.max() == 0:\n        return None\n    i, j = np.unravel_index(cm.argmax(), cm.shape)\n    return labels[i], labels[j], int(cm[i, j])' } },
    { exercise: { task: { en: 'Write `digit_accuracy()` that loads `load_digits` (8×8 images of handwritten digits), splits 25% test (`random_state=0`), trains `LogisticRegression(max_iter=2000)` on the pixel values, and returns test accuracy rounded to 2. Your first image classifier!', hi: '`digit_accuracy()` likho jo `load_digits` (haath se likhe digits ki 8×8 images) load kare, 25% test split kare (`random_state=0`), pixel values par `LogisticRegression(max_iter=2000)` train kare, aur test accuracy 2 round karke lautaye. Tumhara pehla image classifier!' }, starter: 'from sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\n\ndef digit_accuracy():\n    pass\n',
      test: c`r = digit_accuracy()
assert isinstance(r, float) and r >= 0.93, f"Got {r}"`, solution: 'from sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\n\ndef digit_accuracy():\n    X, y = load_digits(return_X_y=True)\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    model = LogisticRegression(max_iter=2000).fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 2)' } },
  ],
};
