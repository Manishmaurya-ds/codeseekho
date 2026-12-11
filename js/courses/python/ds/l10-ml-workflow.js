// Python › Machine learning › 3. The ML workflow: preprocessing, pipelines, cross-validation, tuning, saving. Original lesson for CodeSeekho.
const c = String.raw;

const CHURN = c`import numpy as np
import pandas as pd

def churn_data(n=400, seed=0):
    rng = np.random.default_rng(seed)
    df = pd.DataFrame({
        "age": rng.integers(18, 60, n).astype(float),
        "income": rng.normal(40, 15, n).round(1),
        "city": rng.choice(["Patna", "Pune", "Delhi"], n),
        "plan": rng.choice(["basic", "pro"], n),
    })
    df.loc[rng.choice(n, 30, replace=False), "income"] = np.nan
    score = 0.05 * df["age"] - 0.04 * df["income"].fillna(40) + (df["plan"] == "basic") * 1.2 + (df["city"] == "Patna") * 0.8
    df["churn"] = (score + rng.normal(0, 0.7, n) > 1.3).astype(int)
    return df
`;

export default {
  id: 'ml-workflow',
  title: { en: 'The ML workflow: preprocessing, pipelines, cross-validation and tuning', hi: 'ML workflow: preprocessing, pipelines, cross-validation aur tuning' },
  blocks: [
    { en: `Real projects don't start with a clean NumPy array. The data has text categories, missing values and columns on wildly different scales, and you must pick settings for the model. A professional ML workflow looks like this:

1. **Define the problem** and the metric (predict which customers will leave; measure recall and precision).
2. **Split** off a test set first and don't touch it until the end.
3. **Preprocess**: fill missing values (*imputation*), turn categories into numbers (*encoding*), scale numbers, create useful new features (*feature engineering*).
4. **Choose models** and compare them with **cross-validation** on the training data.
5. **Tune** hyperparameters (settings like \`max_depth\` or \`C\`) with \`GridSearchCV\`.
6. **Evaluate once** on the test set.
7. **Save** the trained pipeline and use it for new data.

scikit-learn's **Pipeline** and **ColumnTransformer** bundle every preprocessing step with the model into one object. That object can be fitted, cross-validated, tuned and saved as a unit, and it applies exactly the same steps to new data, which prevents **data leakage** (accidentally letting test information influence training).

| Step | scikit-learn |
|---|---|
| fill missing values | \`SimpleImputer(strategy="median" / "most_frequent")\` |
| categories → columns of 0/1 | \`OneHotEncoder(handle_unknown="ignore")\` |
| ordered categories → 0, 1, 2 | \`OrdinalEncoder(categories=[[...]])\` |
| scale numbers | \`StandardScaler\`, \`MinMaxScaler\` |
| different steps for different columns | \`ColumnTransformer\` |
| chain steps + model | \`Pipeline\` / \`make_pipeline\` |
| reliable score | \`cross_val_score\`, \`KFold\`, \`StratifiedKFold\` |
| tune settings | \`GridSearchCV\`, \`RandomizedSearchCV\` |
| save / load | \`pickle\` or \`joblib\` |`,
      hi: `Asli projects saaf NumPy array se shuru nahi hote. Data mein text categories, missing values aur bilkul alag scales wale columns hote hain, aur model ki settings chunni padti hain. Professional ML workflow aisa dikhta hai:

1. **Problem aur metric tay karo** (kaunse customers chhod denge predict karo; recall aur precision naapo).
2. Pehle test set **alag karo** aur ant tak use mat chhuo.
3. **Preprocess**: missing values bharo (*imputation*), categories ko numbers banao (*encoding*), numbers scale karo, kaam ke naye features banao (*feature engineering*).
4. **Models chuno** aur training data par **cross-validation** se compare karo.
5. \`GridSearchCV\` se hyperparameters (jaise \`max_depth\` ya \`C\` jaisi settings) **tune** karo.
6. Test set par **ek baar jaancho**.
7. Train hui pipeline **save** karo aur naye data par use karo.

scikit-learn ki **Pipeline** aur **ColumnTransformer** har preprocessing kadam ko model ke saath ek object mein baandhte hain. Wo object ek saath fit, cross-validate, tune aur save hota hai, aur naye data par bilkul wahi kadam lagata hai, jisse **data leakage** (galti se test ki jaankari ka training par asar) rukta hai.

| Kadam | scikit-learn |
|---|---|
| missing values bharna | \`SimpleImputer(strategy="median" / "most_frequent")\` |
| categories → 0/1 ke columns | \`OneHotEncoder(handle_unknown="ignore")\` |
| kram wali categories → 0, 1, 2 | \`OrdinalEncoder(categories=[[...]])\` |
| numbers scale karna | \`StandardScaler\`, \`MinMaxScaler\` |
| alag columns ke liye alag kadam | \`ColumnTransformer\` |
| kadam + model jodna | \`Pipeline\` / \`make_pipeline\` |
| bharosemand score | \`cross_val_score\`, \`KFold\`, \`StratifiedKFold\` |
| settings tune karna | \`GridSearchCV\`, \`RandomizedSearchCV\` |
| save / load | \`pickle\` ya \`joblib\` |` },

    { h: { en: 'A complete pipeline for messy tabular data', hi: 'Bikhre tabular data ke liye poori pipeline' } },
    { title: { en: 'Which customers will leave? (churn prediction)', hi: 'Kaunse customers chhod denge? (churn prediction)' },
      code: CHURN + c`
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

df = churn_data()
print(df.shape, round(float(df["churn"].mean()), 2), int(df["income"].isna().sum()))

numeric = ["age", "income"]
categorical = ["city", "plan"]
prep = ColumnTransformer([
    ("num", Pipeline([("impute", SimpleImputer(strategy="median")), ("scale", StandardScaler())]), numeric),
    ("cat", OneHotEncoder(handle_unknown="ignore"), categorical),
])
model = Pipeline([("prep", prep), ("clf", LogisticRegression(max_iter=1000))])

X, y = df[numeric + categorical], df["churn"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
model.fit(X_train, y_train)
print(round(model.score(X_test, y_test), 3))
print(model.named_steps["prep"].get_feature_names_out().tolist())

new = pd.DataFrame([{"age": 45, "income": np.nan, "city": "Patna", "plan": "basic"},
                    {"age": 22, "income": 70, "city": "Mumbai", "plan": "pro"}])
print(model.predict(new), model.predict_proba(new)[:, 1].round(2))` },
    { how: { en: `- **\`churn_data\`** builds a realistic table: age, income (with 30 missing values), city and plan (text), and whether the customer left (\`churn\`). In real work this comes from \`pd.read_csv\` or a database.
- The first print → (400, 5) 0.47 30.
- **\`ColumnTransformer\`** sends different columns through different steps:
  - numbers: fill missing values with the **median**, then **scale**;
  - text: **one-hot encode**: "city" becomes three 0/1 columns (city_Delhi, city_Patna, city_Pune). \`handle_unknown="ignore"\` means a city never seen in training (like Mumbai) becomes all zeros instead of crashing.
- **\`Pipeline\`** = preprocessing then the classifier, as one model. \`fit\` learns the medians, scaling and encoding **from the training rows only**, then trains the classifier.
- Test accuracy → 0.83.
- \`get_feature_names_out\` shows the columns the model actually sees → ['num__age', 'num__income', 'cat__city_Delhi', 'cat__city_Patna', 'cat__city_Pune', 'cat__plan_basic', 'cat__plan_pro'].
- **Predicting new customers** works on raw data, even with a missing income and an unknown city → [1 0] and churn probabilities [0.95 0.]. The pipeline does every preprocessing step for you.`,
      hi: `- **\`churn_data\`** asli jaisi table banata hai: age, income (30 missing values ke saath), city aur plan (text), aur customer chhoda ya nahi (\`churn\`). Asli kaam mein ye \`pd.read_csv\` ya database se aata hai.
- Pehla print → (400, 5) 0.47 30.
- **\`ColumnTransformer\`** alag columns ko alag kadmon se guzaarta hai:
  - numbers: missing values **median** se bharo, phir **scale** karo;
  - text: **one-hot encode**: "city" teen 0/1 columns ban jaata hai (city_Delhi, city_Patna, city_Pune). \`handle_unknown="ignore"\` ka matlab training mein na dekhi city (jaise Mumbai) crash ki jagah saare zero ban jaati hai.
- **\`Pipeline\`** = preprocessing phir classifier, ek model ki tarah. \`fit\` medians, scaling aur encoding **sirf training rows se** seekhta hai, phir classifier train karta hai.
- Test accuracy → 0.83.
- \`get_feature_names_out\` wo columns dikhata hai jo model sach mein dekhta hai → ['num__age', 'num__income', 'cat__city_Delhi', 'cat__city_Patna', 'cat__city_Pune', 'cat__plan_basic', 'cat__plan_pro'].
- **Naye customers ka prediction** kachche data par chalta hai, gayab income aur anjaan city ke saath bhi → [1 0] aur churn probabilities [0.95 0.]. Pipeline har preprocessing kadam tumhare liye karti hai.` } },

    { h: { en: 'Cross-validation: a more reliable score', hi: 'Cross-validation: zyada bharosemand score' } },
    { en: `One train/test split can be lucky or unlucky. **k-fold cross-validation** splits the training data into k parts (folds), trains k times, each time testing on a different fold, and averages the k scores. You get a more stable estimate **and** a feel for how much it varies. \`StratifiedKFold\` (the default for classifiers) keeps class proportions the same in every fold.`,
      hi: `Ek train/test split kismat wala ya bad-kismat ho sakta hai. **k-fold cross-validation** training data ko k hisson (folds) mein todta hai, k baar train karta hai, har baar alag fold par test karta hai, aur k scores ka average leta hai. Zyada sthir andaaza milta hai **aur** ye bhi pata chalta hai ki wo kitna badalta hai. \`StratifiedKFold\` (classifiers ka default) har fold mein classes ka anupaat ek jaisa rakhta hai.` },
    { title: { en: 'cross_val_score, GridSearchCV and saving the model', hi: 'cross_val_score, GridSearchCV aur model save karna' },
      code: c`import pickle
from sklearn.datasets import load_breast_cancer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.model_selection import GridSearchCV, cross_val_score, train_test_split

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)

pipe = make_pipeline(StandardScaler(), SVC())
scores = cross_val_score(pipe, X_train, y_train, cv=5)
print(scores.round(3), round(float(scores.mean()), 3))

grid = GridSearchCV(pipe, {"svc__C": [0.1, 1, 10], "svc__kernel": ["linear", "rbf"]}, cv=5)
grid.fit(X_train, y_train)
print(grid.best_params_, round(grid.best_score_, 3))
print(round(grid.score(X_test, y_test), 3))

with open("cancer_model.pkl", "wb") as f:
    pickle.dump(grid.best_estimator_, f)
with open("cancer_model.pkl", "rb") as f:
    loaded = pickle.load(f)
print(round(loaded.score(X_test, y_test), 3), bool((loaded.predict(X_test) == grid.predict(X_test)).all()))` },
    { how: { en: `- **Line 11** \`make_pipeline\` names steps automatically after the class ("standardscaler", "svc").
- **Lines 12–13** 5-fold cross-validation on the **training** data: five scores between 0.93 and 0.99, mean 0.965. The spread shows how much one lucky or unlucky split could mislead you. Because the scaler is inside the pipeline, it is re-fitted on each training fold, so there is no leakage.
- **Line 15** \`GridSearchCV\` tries **every combination** of the settings (3 values of C × 2 kernels = 6 models), each with 5-fold CV, and keeps the best. Parameter names are \`step__parameter\`.
- **Line 17** → {'svc__C': 0.1, 'svc__kernel': 'linear'} 0.967.
- **Line 18** after the search, \`grid\` is refitted on all training data with the best settings; score it **once** on the untouched test set → 0.986.
- **Lines 20–24** \`pickle\` saves the whole fitted pipeline to a file and loads it back (in a web app or another script) → 0.986 True. \`joblib.dump\`/\`joblib.load\` work the same and are faster for big NumPy arrays. Only load pickle files you trust: they can run code.`,
      hi: `- **Line 11** \`make_pipeline\` kadmon ka naam class ke naam par apne aap rakhta hai ("standardscaler", "svc").
- **Line 12–13** **training** data par 5-fold cross-validation: 0.93 aur 0.99 ke beech paanch scores, mean 0.965. Ye failaav dikhata hai ki ek kismat wala ya bad-kismat split kitna gumraah kar sakta hai. Scaler pipeline ke andar hai, isliye har training fold par dobara fit hota hai, koi leakage nahi.
- **Line 15** \`GridSearchCV\` settings ka **har combination** try karta hai (C ki 3 values × 2 kernels = 6 models), har ek 5-fold CV ke saath, aur sabse achha rakhta hai. Parameter names \`step__parameter\` hote hain.
- **Line 17** → {'svc__C': 0.1, 'svc__kernel': 'linear'} 0.967.
- **Line 18** search ke baad \`grid\` sabse achhi settings ke saath poore training data par dobara fit hota hai; ise achhoote test set par **ek baar** jaancho → 0.986.
- **Line 20–24** \`pickle\` poori fit hui pipeline file mein save karke wapas load karta hai (web app ya doosri script mein) → 0.986 True. \`joblib.dump\`/\`joblib.load\` waise hi chalte hain aur bade NumPy arrays ke liye tez hain. Sirf bharosemand pickle files load karo: wo code chala sakti hain.` } },
    { warn: { en: `**Data leakage** is the most common reason a model looks great in testing and fails in real life. Examples: scaling or imputing using the whole dataset before splitting; using a feature that's only known after the outcome (e.g. "refund_issued" to predict "complaint"); duplicates of the same customer in both train and test; tuning on the test set. Keep the test set locked away and put all preprocessing inside the pipeline.`,
      hi: `**Data leakage** sabse aam kaaran hai ki model testing mein shaandaar dikhe aur asli zindagi mein fail ho. Udaharan: split se pehle poore dataset se scaling ya imputing; aisa feature use karna jo result ke baad hi pata chalta hai (jaise "complaint" predict karne ke liye "refund_issued"); ek hi customer ke duplicates train aur test dono mein; test set par tuning. Test set band rakho aur saara preprocessing pipeline ke andar daalo.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\ndf = pd.DataFrame({"city": ["Pune", "Delhi", "Pune"]})\nprint(pd.get_dummies(df, columns=["city"]).columns.tolist())', answer: "['city_Delhi', 'city_Pune']", out: true, why: { en: 'One 0/1 column per category.', hi: 'Har category ka ek 0/1 column.' } },
      { q: { en: 'Why put the scaler inside a Pipeline?', hi: 'Scaler ko Pipeline ke andar kyun rakhein?' }, options: [{ en: 'So it is fitted only on training data in every fold (no leakage)', hi: 'Taaki har fold mein sirf training data par fit ho (koi leakage nahi)' }, { en: 'It makes the model bigger', hi: 'Model bada ho jaata hai' }, { en: 'Pipelines are required', hi: 'Pipelines zaroori hain' }], answer: 0, why: { en: 'Preprocessing must learn from training data only.', hi: 'Preprocessing sirf training data se seekhe.' } },
      { q: { en: 'GridSearchCV with 4 values of C, 3 of gamma and cv=5 trains how many models (before the final refit)?', hi: 'C ki 4 values, gamma ki 3 aur cv=5 ke saath GridSearchCV kitne models train karta hai (aakhri refit se pehle)?' }, options: ['12', '20', '60'], answer: 2, why: { en: '4 × 3 combinations × 5 folds.', hi: '4 × 3 combinations × 5 folds.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\nfrom sklearn.impute import SimpleImputer\nprint(SimpleImputer(strategy="median").fit_transform(np.array([[1.0], [np.nan], [5.0], [3.0]])).ravel())', answer: '[1. 3. 5. 3.]', out: true, why: { en: 'The median of 1, 5, 3 is 3.', hi: '1, 5, 3 ka median 3 hai.' } },
      { q: { en: 'Which is data leakage?', hi: 'Data leakage kaunsa hai?' }, options: [{ en: 'Filling missing values with the mean of the whole dataset before splitting', hi: 'Split se pehle poore dataset ke mean se missing values bharna' }, { en: 'Using cross-validation on the training set', hi: 'Training set par cross-validation' }, { en: 'Saving a model with pickle', hi: 'pickle se model save karna' }], answer: 0, why: { en: 'Test rows influenced the preprocessing.', hi: 'Test rows ne preprocessing ko prabhavit kiya.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `split_columns(df, target)` returning `(numeric, categorical)`: two lists of column names (excluding `target`) using `select_dtypes(include="number")` for numbers and everything else as categorical.', hi: '`split_columns(df, target)` likho jo `(numeric, categorical)` lautaye: column names ki do lists (`target` chhod kar), numbers ke liye `select_dtypes(include="number")` aur baaki sab categorical.' }, starter: 'import pandas as pd\n\ndef split_columns(df, target):\n    pass\n',
      test: CHURN + c`num, cat = split_columns(churn_data(), "churn")
assert num == ["age", "income"] and cat == ["city", "plan"]`, solution: 'import pandas as pd\n\ndef split_columns(df, target):\n    X = df.drop(columns=[target])\n    numeric = X.select_dtypes(include="number").columns.tolist()\n    categorical = [col for col in X.columns if col not in numeric]\n    return numeric, categorical' } },
    { exercise: { task: { en: 'Write `dummies(df, cols)` returning `pd.get_dummies(df, columns=cols)` with the 0/1 columns as integers (`dtype=int`).', hi: '`dummies(df, cols)` likho jo `pd.get_dummies(df, columns=cols)` lautaye, 0/1 columns integers (`dtype=int`) ke roop mein.' }, starter: 'import pandas as pd\n\ndef dummies(df, cols):\n    pass\n',
      test: c`import pandas as pd
d = dummies(pd.DataFrame({"size": ["S", "L", "M"], "price": [10, 30, 20]}), ["size"])
assert d.columns.tolist() == ["price", "size_L", "size_M", "size_S"] and d["size_L"].tolist() == [0, 1, 0]`, solution: 'import pandas as pd\n\ndef dummies(df, cols):\n    return pd.get_dummies(df, columns=cols, dtype=int)' } },
    { exercise: { task: { en: 'Write `ordinal(s, order)` that maps each value of a Series to its position in `order` (e.g. `["S", "M", "L"]` → 0, 1, 2) and returns a list. Use ordinal encoding when categories have a natural order.', hi: '`ordinal(s, order)` likho jo Series ki har value ko `order` mein uski position se badle (jaise `["S", "M", "L"]` → 0, 1, 2) aur list lautaye. Jab categories ka prakritik kram ho tab ordinal encoding use karo.' }, starter: 'import pandas as pd\n\ndef ordinal(s, order):\n    pass\n',
      test: c`import pandas as pd
assert ordinal(pd.Series(["M", "S", "L", "M"]), ["S", "M", "L"]) == [1, 0, 2, 1]
assert ordinal(pd.Series(["high", "low"]), ["low", "medium", "high"]) == [2, 0]`, solution: 'import pandas as pd\n\ndef ordinal(s, order):\n    mapping = {value: i for i, value in enumerate(order)}\n    return s.map(mapping).tolist()' } },
    { exercise: { task: { en: 'Write `numeric_steps()` returning a `Pipeline` with a `SimpleImputer(strategy="median")` step named `"impute"` and a `StandardScaler()` step named `"scale"`.', hi: '`numeric_steps()` likho jo `Pipeline` lautaye jisme `"impute"` naam ka `SimpleImputer(strategy="median")` aur `"scale"` naam ka `StandardScaler()` kadam ho.' }, starter: 'from sklearn.pipeline import Pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler\n\ndef numeric_steps():\n    pass\n',
      test: c`import numpy as np
p = numeric_steps()
assert [name for name, _ in p.steps] == ["impute", "scale"]
out = p.fit_transform(np.array([[1.0], [np.nan], [5.0], [3.0]]))
assert np.isclose(out.mean(), 0) and not np.isnan(out).any()`, solution: 'from sklearn.pipeline import Pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler\n\ndef numeric_steps():\n    return Pipeline([("impute", SimpleImputer(strategy="median")), ("scale", StandardScaler())])' } },
    { exercise: { task: { en: 'Write `make_preprocessor(numeric, categorical)` returning a `ColumnTransformer` with `("num", <median impute + scale>, numeric)` and `("cat", OneHotEncoder(handle_unknown="ignore"), categorical)`.', hi: '`make_preprocessor(numeric, categorical)` likho jo `("num", <median impute + scale>, numeric)` aur `("cat", OneHotEncoder(handle_unknown="ignore"), categorical)` wala `ColumnTransformer` lautaye.' }, starter: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\ndef make_preprocessor(numeric, categorical):\n    pass\n',
      test: CHURN + c`df = churn_data()
p = make_preprocessor(["age", "income"], ["city", "plan"])
out = p.fit_transform(df)
assert out.shape == (400, 7) and not np.isnan(np.asarray(out, dtype=float)).any()
assert p.get_feature_names_out().tolist() == ["num__age", "num__income", "cat__city_Delhi", "cat__city_Patna", "cat__city_Pune", "cat__plan_basic", "cat__plan_pro"]`, solution: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\ndef make_preprocessor(numeric, categorical):\n    num = Pipeline([("impute", SimpleImputer(strategy="median")), ("scale", StandardScaler())])\n    return ColumnTransformer([\n        ("num", num, numeric),\n        ("cat", OneHotEncoder(handle_unknown="ignore"), categorical),\n    ])' } },
    { exercise: { task: { en: 'Write `churn_model(numeric, categorical)` returning a full `Pipeline` with steps `"prep"` (the preprocessor from the previous exercise) and `"clf"` (`LogisticRegression(max_iter=1000)`). It must handle missing incomes and unseen cities when predicting.', hi: '`churn_model(numeric, categorical)` likho jo poori `Pipeline` lautaye jisme `"prep"` (pichhli exercise ka preprocessor) aur `"clf"` (`LogisticRegression(max_iter=1000)`) kadam hon. Predict karte waqt gayab incomes aur anjaan cities sambhale.' }, starter: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef churn_model(numeric, categorical):\n    pass\n',
      test: CHURN + c`df = churn_data()
m = churn_model(["age", "income"], ["city", "plan"])
m.fit(df.iloc[:300], df["churn"].iloc[:300])
assert m.score(df.iloc[300:], df["churn"].iloc[300:]) > 0.7
new = pd.DataFrame([{"age": 45, "income": np.nan, "city": "Mumbai", "plan": "basic"}])
assert m.predict(new).tolist() in ([0], [1]) and [n for n, _ in m.steps] == ["prep", "clf"]`, solution: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef churn_model(numeric, categorical):\n    num = Pipeline([("impute", SimpleImputer(strategy="median")), ("scale", StandardScaler())])\n    prep = ColumnTransformer([\n        ("num", num, numeric),\n        ("cat", OneHotEncoder(handle_unknown="ignore"), categorical),\n    ])\n    return Pipeline([("prep", prep), ("clf", LogisticRegression(max_iter=1000))])' } },
    { exercise: { task: { en: 'Write `scale_correctly(X_train, X_test)` that fits a `StandardScaler` on `X_train` **only** and returns the transformed `(X_train, X_test)`.', hi: '`scale_correctly(X_train, X_test)` likho jo `StandardScaler` **sirf** `X_train` par fit kare aur transform hue `(X_train, X_test)` lautaye.' }, starter: 'from sklearn.preprocessing import StandardScaler\n\ndef scale_correctly(X_train, X_test):\n    pass\n',
      test: c`import numpy as np
tr = np.array([[1.0], [2.0], [3.0]]); te = np.array([[10.0]])
a, b = scale_correctly(tr, te)
assert np.isclose(a.mean(), 0) and np.isclose(b[0, 0], (10 - 2) / tr.std()), "Use the training mean and std for the test data"`, solution: 'from sklearn.preprocessing import StandardScaler\n\ndef scale_correctly(X_train, X_test):\n    scaler = StandardScaler().fit(X_train)\n    return scaler.transform(X_train), scaler.transform(X_test)' } },
    { exercise: { task: { en: 'Write `cv_mean(model, X, y, k=5)` returning the mean of `cross_val_score` with `cv=k`, rounded to 3, and `fold_sizes(n, k)` returning the list of test-fold sizes from `KFold(n_splits=k)` on n rows.', hi: '`cv_mean(model, X, y, k=5)` likho jo `cv=k` ke saath `cross_val_score` ka mean 3 round karke lautaye, aur `fold_sizes(n, k)` jo n rows par `KFold(n_splits=k)` ke test-fold sizes ki list lautaye.' }, starter: 'import numpy as np\nfrom sklearn.model_selection import cross_val_score, KFold\n\ndef cv_mean(model, X, y, k=5):\n    pass\n\ndef fold_sizes(n, k):\n    pass\n',
      test: c`from sklearn.datasets import load_iris
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import cross_val_score
X, y = load_iris(return_X_y=True)
assert cv_mean(KNeighborsClassifier(), X, y) == round(cross_val_score(KNeighborsClassifier(), X, y, cv=5).mean(), 3)
assert fold_sizes(10, 3) == [4, 3, 3] and fold_sizes(150, 5) == [30] * 5`, solution: 'import numpy as np\nfrom sklearn.model_selection import cross_val_score, KFold\n\ndef cv_mean(model, X, y, k=5):\n    return round(float(cross_val_score(model, X, y, cv=k).mean()), 3)\n\ndef fold_sizes(n, k):\n    return [len(test) for _, test in KFold(n_splits=k).split(np.arange(n))]' } },
    { exercise: { task: { en: 'Write `best_by_cv(models, X, y)` where `models` is a dict name → model: return the name with the highest 5-fold CV mean accuracy.', hi: '`best_by_cv(models, X, y)` likho jahan `models` dict naam → model hai: sabse zyada 5-fold CV mean accuracy wala naam lautao.' }, starter: 'from sklearn.model_selection import cross_val_score\n\ndef best_by_cv(models, X, y):\n    pass\n',
      test: c`from sklearn.datasets import load_breast_cancer
from sklearn.dummy import DummyClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
X, y = load_breast_cancer(return_X_y=True)
assert best_by_cv({"dummy": DummyClassifier(), "logistic": make_pipeline(StandardScaler(), LogisticRegression())}, X, y) == "logistic"`, solution: 'from sklearn.model_selection import cross_val_score\n\ndef best_by_cv(models, X, y):\n    means = {name: cross_val_score(m, X, y, cv=5).mean() for name, m in models.items()}\n    return max(means, key=means.get)' } },
    { exercise: { task: { en: 'Write `tune_knn(X, y)` that runs `GridSearchCV` on `make_pipeline(StandardScaler(), KNeighborsClassifier())` over `n_neighbors` in [1, 3, 5, 7, 9, 11] with cv=5, and returns `(best_k, best_score)` with the score rounded to 3.', hi: '`tune_knn(X, y)` likho jo `make_pipeline(StandardScaler(), KNeighborsClassifier())` par `n_neighbors` [1, 3, 5, 7, 9, 11] ke upar cv=5 ke saath `GridSearchCV` chalaye, aur `(best_k, best_score)` lautaye, score 3 round.' }, starter: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.model_selection import GridSearchCV\n\ndef tune_knn(X, y):\n    pass\n',
      test: c`from sklearn.datasets import load_wine
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import GridSearchCV
X, y = load_wine(return_X_y=True)
g = GridSearchCV(make_pipeline(StandardScaler(), KNeighborsClassifier()), {"kneighborsclassifier__n_neighbors": [1, 3, 5, 7, 9, 11]}, cv=5).fit(X, y)
assert tune_knn(X, y) == (g.best_params_["kneighborsclassifier__n_neighbors"], round(g.best_score_, 3))`, solution: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.model_selection import GridSearchCV\n\ndef tune_knn(X, y):\n    pipe = make_pipeline(StandardScaler(), KNeighborsClassifier())\n    grid = GridSearchCV(pipe, {"kneighborsclassifier__n_neighbors": [1, 3, 5, 7, 9, 11]}, cv=5).fit(X, y)\n    return grid.best_params_["kneighborsclassifier__n_neighbors"], round(float(grid.best_score_), 3)' } },
    { exercise: { task: { en: 'Write `three_way_split(X, y)` that makes a 60% train / 20% validation / 20% test split with two calls to `train_test_split` (`random_state=0` both times) and returns `(X_train, X_val, X_test, y_train, y_val, y_test)`.', hi: '`three_way_split(X, y)` likho jo `train_test_split` ki do calls (dono baar `random_state=0`) se 60% train / 20% validation / 20% test split banaye aur `(X_train, X_val, X_test, y_train, y_val, y_test)` lautaye.' }, starter: 'from sklearn.model_selection import train_test_split\n\ndef three_way_split(X, y):\n    pass\n',
      test: c`import numpy as np
X = np.arange(200).reshape(100, 2); y = np.arange(100)
parts = three_way_split(X, y)
assert [len(p) for p in parts] == [60, 20, 20, 60, 20, 20]
assert sorted(np.concatenate(parts[3:]).tolist()) == list(range(100)), "Every row must be used exactly once"`, solution: 'from sklearn.model_selection import train_test_split\n\ndef three_way_split(X, y):\n    X_rest, X_test, y_rest, y_test = train_test_split(X, y, test_size=0.2, random_state=0)\n    X_train, X_val, y_train, y_val = train_test_split(X_rest, y_rest, test_size=0.25, random_state=0)\n    return X_train, X_val, X_test, y_train, y_val, y_test' } },
    { exercise: { task: { en: 'Write `save_model(model, path)` and `load_model(path)` using `pickle` (binary files). The loaded model must make exactly the same predictions.', hi: '`pickle` (binary files) se `save_model(model, path)` aur `load_model(path)` likho. Load hua model bilkul wahi predictions kare.' }, starter: 'import pickle\n\ndef save_model(model, path):\n    pass\n\ndef load_model(path):\n    pass\n',
      test: c`from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier
X, y = load_iris(return_X_y=True)
m = DecisionTreeClassifier(random_state=0).fit(X, y)
save_model(m, "iris_tree.pkl")
m2 = load_model("iris_tree.pkl")
assert m2 is not m and (m2.predict(X) == m.predict(X)).all()`, solution: 'import pickle\n\ndef save_model(model, path):\n    with open(path, "wb") as f:\n        pickle.dump(model, f)\n\ndef load_model(path):\n    with open(path, "rb") as f:\n        return pickle.load(f)' } },
    { exercise: { task: { en: 'Feature engineering: write `add_features(df)` for columns `date` (text "YYYY-MM-DD"), `price` and `area`. Return a copy with `month`, `weekday` (0 = Monday), `is_weekend` (1/0) and `price_per_sqft` (rounded to 2).', hi: 'Feature engineering: `date` (text "YYYY-MM-DD"), `price` aur `area` columns ke liye `add_features(df)` likho. `month`, `weekday` (0 = Monday), `is_weekend` (1/0) aur `price_per_sqft` (2 round) ke saath copy lautao.' }, starter: 'import pandas as pd\n\ndef add_features(df):\n    pass\n',
      test: c`import pandas as pd
d = pd.DataFrame({"date": ["2024-08-15", "2024-08-17", "2024-12-01"], "price": [5000000, 3200000, 7000000], "area": [1250, 800, 1500]})
out = add_features(d)
assert out["month"].tolist() == [8, 8, 12] and out["weekday"].tolist() == [3, 5, 6] and out["is_weekend"].tolist() == [0, 1, 1]
assert out["price_per_sqft"].tolist() == [4000.0, 4000.0, 4666.67] and "month" not in d.columns`, solution: 'import pandas as pd\n\ndef add_features(df):\n    out = df.copy()\n    dates = pd.to_datetime(out["date"], format="%Y-%m-%d")\n    out["month"] = dates.dt.month\n    out["weekday"] = dates.dt.weekday\n    out["is_weekend"] = (out["weekday"] >= 5).astype(int)\n    out["price_per_sqft"] = (out["price"] / out["area"]).round(2)\n    return out' } },
    { exercise: { task: { en: 'Write `top_permutation_feature(model, X_test, y_test, names)` that uses `sklearn.inspection.permutation_importance` (`n_repeats=10, random_state=0`) and returns the name of the feature whose shuffling hurts the score most. This works for **any** model.', hi: '`top_permutation_feature(model, X_test, y_test, names)` likho jo `sklearn.inspection.permutation_importance` (`n_repeats=10, random_state=0`) use kare aur us feature ka naam lautaye jise milaane (shuffle) se score sabse zyada girta hai. Ye **kisi bhi** model ke liye chalta hai.' }, starter: 'from sklearn.inspection import permutation_importance\n\ndef top_permutation_feature(model, X_test, y_test, names):\n    pass\n',
      test: c`import numpy as np
from sklearn.linear_model import LogisticRegression
rng = np.random.default_rng(0)
X = rng.normal(size=(500, 3)); y = (2 * X[:, 2] + 0.2 * X[:, 0] > 0).astype(int)
m = LogisticRegression().fit(X[:400], y[:400])
assert top_permutation_feature(m, X[400:], y[400:], ["age", "income", "visits"]) == "visits"`, solution: 'from sklearn.inspection import permutation_importance\n\ndef top_permutation_feature(model, X_test, y_test, names):\n    result = permutation_importance(model, X_test, y_test, n_repeats=10, random_state=0)\n    return names[int(result.importances_mean.argmax())]' } },
    { exercise: { task: { en: 'Put it all together: using `churn_data()` (given), split 25% test with `random_state=0, stratify=y`, build the full pipeline, run `GridSearchCV` over `clf__C` in [0.01, 0.1, 1, 10] (cv=5), and print the best C and the test accuracy rounded to 3, separated by a space.', hi: 'Sab jodo: `churn_data()` (diya hua) se `random_state=0, stratify=y` ke saath 25% test split karo, poori pipeline banao, `clf__C` [0.01, 0.1, 1, 10] par `GridSearchCV` (cv=5) chalao, aur best C aur test accuracy (3 round) space se alag print karo.' }, starter: CHURN + c`
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GridSearchCV, train_test_split

df = churn_data()
`,
      test: c`out = rerun().split()
assert len(out) == 2 and float(out[0]) in (0.01, 0.1, 1.0, 10.0) and 0.75 <= float(out[1]) <= 1.0, f"Got {out}"`, solution: CHURN + c`
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GridSearchCV, train_test_split

df = churn_data()
numeric, categorical = ["age", "income"], ["city", "plan"]
X, y = df[numeric + categorical], df["churn"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
num = Pipeline([("impute", SimpleImputer(strategy="median")), ("scale", StandardScaler())])
prep = ColumnTransformer([("num", num, numeric), ("cat", OneHotEncoder(handle_unknown="ignore"), categorical)])
model = Pipeline([("prep", prep), ("clf", LogisticRegression(max_iter=1000))])
grid = GridSearchCV(model, {"clf__C": [0.01, 0.1, 1, 10]}, cv=5).fit(X_train, y_train)
print(grid.best_params_["clf__C"], round(grid.score(X_test, y_test), 3))` } },
  ],
};
