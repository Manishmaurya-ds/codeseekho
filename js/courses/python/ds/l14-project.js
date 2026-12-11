// Python › AI › 3. End-to-end data science project. Original lesson for CodeSeekho.
const c = String.raw;

const SD = c`import numpy as np
import pandas as pd

def student_data(n=300, seed=7):
    rng = np.random.default_rng(seed)
    df = pd.DataFrame({
        "student_id": np.arange(1, n + 1),
        "school": rng.choice(["Govt", "govt ", "Private", "PRIVATE"], n, p=[0.35, 0.2, 0.3, 0.15]),
        "attendance": rng.uniform(0.5, 1.0, n).round(2),
        "study_hours": rng.gamma(2.0, 1.5, n).round(1),
        "sleep_hours": rng.normal(7, 1, n).round(1),
        "internet": rng.choice(["yes", "no"], n, p=[0.7, 0.3]),
        "prev_marks": rng.normal(62, 12, n).clip(20, 100).round(),
    })
    noise = rng.normal(0, 6, n)
    df["final_marks"] = (0.55 * df["prev_marks"] + 4.0 * df["study_hours"] + 30 * df["attendance"]
                         + 2 * (df["internet"] == "yes") - 1.5 * (df["sleep_hours"] < 6) + noise - 8).clip(0, 100).round()
    df.loc[rng.choice(n, 15, replace=False), "study_hours"] = np.nan
    df.loc[rng.choice(n, 10, replace=False), "attendance"] = np.nan
    return pd.concat([df, df.iloc[[3, 50, 120]]], ignore_index=True)
`;

export default {
  id: 'ds-project',
  title: { en: 'End-to-end project: from messy data to a model and a report', hi: 'End-to-end project: bikhre data se model aur report tak' },
  blocks: [
    { en: `This lesson puts the whole data science course together in one realistic project: **predict students' final exam marks** and find out what matters most, so teachers know where to help.

**The project workflow** (the same in a company, a research lab, or a Kaggle competition):

1. **Question**: what exactly do we want to know or predict, and how will we measure success? (Predict final marks; measure mean absolute error in marks.)
2. **Get the data** and **audit** it: size, types, missing values, duplicates, odd values.
3. **Clean** it, writing down every decision.
4. **Explore (EDA)**: summaries, group comparisons, correlations, charts. Form hypotheses.
5. **Features**: create useful new columns from domain knowledge.
6. **Model**: start with a dumb **baseline**, compare models with cross-validation, then evaluate the chosen one **once** on the test set.
7. **Interpret**: which features matter and how much? Are there worrying errors?
8. **Communicate**: a short report with the key numbers, a chart or two, limitations and recommendations. Save the model and the cleaned data.

The data is a simulated class of 300 students (with 3 duplicated rows): school type (written inconsistently), attendance, study hours per day, sleep hours, internet at home, previous marks, and final marks. Some attendance and study-hour values are missing, just like real survey data.`,
      hi: `Ye lesson poore data science course ko ek asli jaise project mein jodta hai: **students ke final exam marks predict karo** aur pata karo sabse zyada kya maayne rakhta hai, taaki teachers jaanein kahan madad karni hai.

**Project workflow** (company, research lab, ya Kaggle competition mein ek jaisa):

1. **Sawaal**: hum bilkul kya jaanna ya predict karna chahte hain, aur safalta kaise naapenge? (Final marks predict karo; marks mein mean absolute error naapo.)
2. **Data lo** aur **audit** karo: size, types, missing values, duplicates, ajeeb values.
3. Use **saaf** karo, har faisla likhte hue.
4. **Explore (EDA)**: saar, groups ki tulna, correlations, charts. Anumaan banao.
5. **Features**: domain ki samajh se kaam ke naye columns banao.
6. **Model**: buddhu **baseline** se shuru karo, cross-validation se models compare karo, phir chune hue ko test set par **ek baar** jaancho.
7. **Samjho**: kaunse features maayne rakhte hain aur kitna? Koi chinta wali galtiyaan?
8. **Batao**: mukhya numbers, ek-do chart, seemayein aur sujhaav wali chhoti report. Model aur saaf data save karo.

Data 300 students ki simulated class hai (3 dohraayi rows ke saath): school ka prakaar (alag-alag tarah likha), attendance, roz padhai ke ghante, neend ke ghante, ghar par internet, pichhle marks, aur final marks. Kuch attendance aur study-hour values gayab hain, bilkul asli survey data ki tarah.` },

    { h: { en: 'Steps 2–3: audit and clean', hi: 'Step 2–3: audit aur safaai' } },
    { title: { en: 'Look first, then fix', hi: 'Pehle dekho, phir theek karo' },
      code: SD + c`
raw = student_data()
print(raw.shape, int(raw.duplicated().sum()))
print({k: int(v) for k, v in raw.isna().sum().items() if v})
print(sorted(raw["school"].unique()))

df = raw.drop_duplicates().reset_index(drop=True)
df["school"] = df["school"].str.strip().str.title()
print(df.shape, df["school"].value_counts().to_dict())
print(df[["attendance", "study_hours", "sleep_hours", "prev_marks", "final_marks"]].describe().round(1).loc[["mean", "min", "max"]])` },
    { how: { en: `- **Audit** → (303, 8) 3: 303 rows, 3 exact duplicates. Missing values → {'attendance': 10, 'study_hours': 15}. School is written four ways → ['Govt', 'PRIVATE', 'Private', 'govt '].
- **Clean**: drop duplicates; strip spaces and title-case school names → (300, 8) {'Govt': 158, 'Private': 142}.
- The **describe** table checks ranges: attendance 0.5–1.0, study hours 0.2–11.5, sleep 4.2–9.8, final marks 25–100. No impossible values, so nothing else to remove.
- **Missing values are left for the pipeline**: imputing inside the model pipeline (median from training data only) avoids leakage. Note the decision: "missing study hours filled with the training median".`,
      hi: `- **Audit** → (303, 8) 3: 303 rows, 3 bilkul duplicate. Missing values → {'attendance': 10, 'study_hours': 15}. School chaar tarah likha hai → ['Govt', 'PRIVATE', 'Private', 'govt '].
- **Safaai**: duplicates hatao; school naamon ke spaces hatao aur title-case karo → (300, 8) {'Govt': 158, 'Private': 142}.
- **describe** table ranges jaanchti hai: attendance 0.5–1.0, study hours 0.2–11.5, neend 4.2–9.8, final marks 25–100. Koi asambhav value nahi, to aur kuch nahi hataana.
- **Missing values pipeline ke liye chhode**: model pipeline ke andar imputing (sirf training data ka median) leakage se bachata hai. Faisla note karo: "gayab study hours training median se bhare".` } },

    { h: { en: 'Step 4: explore', hi: 'Step 4: explore' } },
    { title: { en: 'What goes with higher marks?', hi: 'Zyada marks ke saath kya chalta hai?' },
      code: SD + c`
import matplotlib.pyplot as plt

df = student_data().drop_duplicates().reset_index(drop=True)
df["school"] = df["school"].str.strip().str.title()

print(df.groupby("school")["final_marks"].mean().round(1).to_dict())
print(df.groupby("internet")["final_marks"].mean().round(1).to_dict())
corr = df.drop(columns="student_id").corr(numeric_only=True)["final_marks"].drop("final_marks")
print(corr.sort_values(ascending=False).round(2).to_dict())

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 3.8))
ax1.scatter(df["study_hours"], df["final_marks"], alpha=0.5)
ax1.set_xlabel("Study hours per day")
ax1.set_ylabel("Final marks")
ax1.set_title("More study, higher marks")
df.boxplot(column="final_marks", by="internet", ax=ax2)
ax2.set_title("Internet at home")
ax2.set_xlabel("")
fig.suptitle("")
fig.tight_layout()
plt.show()` },
    { how: { en: `- **Group means**: school type makes almost no difference (Govt 61.8 vs Private 61.7); internet at home goes with about 3.4 more marks (no 59.4, yes 62.8).
- **Correlations with final marks** → {'study_hours': 0.68, 'prev_marks': 0.47, 'attendance': 0.35, 'sleep_hours': 0.05}: study hours look most important, then previous marks and attendance; sleep shows almost no straight-line relationship.
- **Charts** make it visible: a clear upward cloud for study hours, and slightly higher boxes for students with internet.
- **Hypotheses** to carry forward: study hours, previous marks and attendance drive marks; very little sleep might hurt (a straight-line correlation can miss that, so we'll add a "low sleep" feature).
- Remember: these are associations. Students who study more may also differ in other ways.`,
      hi: `- **Group means**: school ka prakaar lagbhag koi farak nahi daalta (Govt 61.8 vs Private 61.7); ghar par internet ke saath lagbhag 3.4 marks zyada (no 59.4, yes 62.8).
- **Final marks ke saath correlations** → {'study_hours': 0.68, 'prev_marks': 0.47, 'attendance': 0.35, 'sleep_hours': 0.05}: study hours sabse zaroori lagte hain, phir pichhle marks aur attendance; neend lagbhag koi seedhi-line sambandh nahi dikhati.
- **Charts** ise dikhate hain: study hours ke liye saaf upar jaata badal, aur internet wale students ke boxes thode oonche.
- Aage le jaane wale **anumaan**: study hours, pichhle marks aur attendance marks badhaate hain; bahut kam neend nuksaan kar sakti hai (seedhi-line correlation ise chook sakta hai, isliye "low sleep" feature jodenge).
- Yaad rakho: ye sambandh hain. Zyada padhne wale students doosre tareekon se bhi alag ho sakte hain.` } },

    { h: { en: 'Steps 5–7: features, models, evaluation, interpretation', hi: 'Step 5–7: features, models, jaanch, samajh' } },
    { title: { en: 'Baseline vs linear vs forest', hi: 'Baseline vs linear vs forest' },
      code: SD + c`
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
from sklearn.dummy import DummyRegressor
from sklearn.metrics import mean_absolute_error

df = student_data().drop_duplicates().reset_index(drop=True)
df["school"] = df["school"].str.strip().str.title()
df["low_sleep"] = (df["sleep_hours"] < 6).astype(int)

numeric = ["attendance", "study_hours", "sleep_hours", "prev_marks", "low_sleep"]
categorical = ["school", "internet"]
X, y = df[numeric + categorical], df["final_marks"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=0)

prep = ColumnTransformer([
    ("num", Pipeline([("impute", SimpleImputer(strategy="median")), ("scale", StandardScaler())]), numeric),
    ("cat", OneHotEncoder(handle_unknown="ignore"), categorical),
])
candidates = {
    "baseline": DummyRegressor(strategy="mean"),
    "linear": LinearRegression(),
    "forest": RandomForestRegressor(n_estimators=200, random_state=0),
}
for name, estimator in candidates.items():
    pipe = Pipeline([("prep", prep), ("model", estimator)])
    mae = -cross_val_score(pipe, X_train, y_train, cv=5, scoring="neg_mean_absolute_error").mean()
    print(name, round(mae, 2))

best = Pipeline([("prep", prep), ("model", LinearRegression())]).fit(X_train, y_train)
print(round(mean_absolute_error(y_test, best.predict(X_test)), 2), round(best.score(X_test, y_test), 3))
names = best.named_steps["prep"].get_feature_names_out()
weights = best.named_steps["model"].coef_
print(sorted(((n.split("__")[1], round(float(w), 2)) for n, w in zip(names, weights)), key=lambda p: -abs(p[1]))[:4])` },
    { how: { en: `- **Feature engineering**: \`low_sleep\` (under 6 hours) captures a threshold effect a straight line on sleep hours can't.
- **Cross-validated MAE** on the training set (lower is better) → baseline 10.64, linear 5.08, forest 5.76. Both real models halve the baseline's error; the simpler **linear** model wins, so we choose it (simpler models are also easier to explain to teachers).
- **One final test** → MAE 5.05, R² 0.761: on new students the predictions are typically about 5 marks off, and the model explains about 76% of the variation. The test score matches cross-validation, a good sign that we didn't overfit.
- **Interpretation**: the biggest standardised coefficients → [('study_hours', 8.89), ('prev_marks', 5.7), ('attendance', 4.71), ('low_sleep', -1.19)]. Because numeric features are scaled, these are comparable: one standard deviation more study time (about 2 hours a day) goes with about 9 more marks.`,
      hi: `- **Feature engineering**: \`low_sleep\` (6 ghante se kam) threshold asar pakadta hai jo neend ke ghanton par seedhi line nahi pakad sakti.
- Training set par **cross-validated MAE** (kam behtar) → baseline 10.64, linear 5.08, forest 5.76. Dono asli models baseline ki galti aadhi karte hain; saral **linear** model jeetta hai, isliye wahi chunte hain (saral models teachers ko samjhaana bhi aasaan).
- **Ek aakhri test** → MAE 5.05, R² 0.761: naye students par predictions aam taur par lagbhag 5 marks door, aur model lagbhag 76% badlaav samjhaata hai. Test score cross-validation se milta hai, achha sanket ki overfit nahi hua.
- **Samajh**: sabse bade standardised coefficients → [('study_hours', 8.89), ('prev_marks', 5.7), ('attendance', 4.71), ('low_sleep', -1.19)]. Numeric features scaled hain, isliye ye tulna laayak hain: ek standard deviation zyada padhai (roz lagbhag 2 ghante) ke saath lagbhag 9 marks zyada.` } },
    { en: `**Step 8: the report** (what you'd actually send to the school):

> **Predicting final marks: summary.** We cleaned data for 300 students (removed 3 duplicates, standardised school names; missing attendance and study hours were filled with typical values). A linear model predicts final marks to within about **5 marks** on average (R² 0.76), versus 10.6 marks for simply guessing the class average.
> **What matters most:** daily study hours, then previous marks, then attendance. Students sleeping under 6 hours score slightly lower. School type made no difference.
> **Recommendations:** encourage regular study schedules and attendance; give extra support early to students with weak previous marks.
> **Limitations:** one class of simulated data; associations, not proven causes; study hours are self-reported. Next step: collect a second term's data and re-check.

Keep the code in a **Jupyter notebook or script** with a README, put it on **GitHub**, and if you want a demo, wrap the saved model in a small **Streamlit** app with sliders for study hours and attendance. That is a portfolio project.

**Project ideas with free Indian and global data:** data.gov.in (rainfall, crop prices, census), RBI and MOSPI statistics, Kaggle (IPL matches, Indian food, house prices, student performance), UCI repository, your own college's anonymised results, or your Kaagaz/CodeSeekho site's usage logs.`,
      hi: `**Step 8: report** (jo tum sach mein school ko bhejoge):

> **Final marks predict karna: saar.** Humne 300 students ka data saaf kiya (3 duplicates hataaye, school ke naam ek jaise kiye; gayab attendance aur study hours aam values se bhare). Linear model final marks average mein lagbhag **5 marks** ke andar predict karta hai (R² 0.76), jabki sirf class average guess karne par 10.6 marks.
> **Sabse zyada kya maayne rakhta hai:** roz ke padhai ke ghante, phir pichhle marks, phir attendance. 6 ghante se kam sone wale students thode kam laate hain. School ke prakaar se farak nahi pada.
> **Sujhaav:** niyamit padhai aur attendance ko badhaava do; kamzor pichhle marks wale students ko jaldi extra madad do.
> **Seemayein:** ek class ka simulated data; sambandh, saabit kaaran nahi; study hours students ne khud bataaye. Agla kadam: doosre term ka data ikattha karke phir jaancho.

Code ko README ke saath **Jupyter notebook ya script** mein rakho, **GitHub** par daalo, aur demo chahiye to save kiye model ko study hours aur attendance ke sliders wali chhoti **Streamlit** app mein lapeto. Yahi portfolio project hai.

**Muft Bharatiya aur global data ke saath project ideas:** data.gov.in (baarish, fasal ke daam, census), RBI aur MOSPI statistics, Kaggle (IPL matches, Indian food, ghar ke daam, student performance), UCI repository, apne college ke bina naam wale results, ya tumhari Kaagaz/CodeSeekho site ke usage logs.` },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What should you build first when modelling?', hi: 'Modelling mein sabse pehle kya banana chahiye?' }, options: [{ en: 'A simple baseline (e.g. always predict the mean)', hi: 'Saral baseline (jaise hamesha mean predict karna)' }, { en: 'The most complex model', hi: 'Sabse complex model' }, { en: 'A web app', hi: 'Web app' }], answer: 0, why: { en: 'It tells you whether a model adds anything.', hi: 'Batata hai ki model kuch jodta hai ya nahi.' } },
      { q: { en: 'How many times should you evaluate on the test set?', hi: 'Test set par kitni baar jaanchna chahiye?' }, options: [{ en: 'Once, at the end', hi: 'Ek baar, ant mein' }, { en: 'After every change', hi: 'Har badlav ke baad' }, { en: 'Never', hi: 'Kabhi nahi' }], answer: 0, why: { en: 'Use cross-validation for choices; the test set gives the final honest number.', hi: 'Faislon ke liye cross-validation; test set aakhri imaandaar number deta hai.' } },
      { q: { en: 'Cross-validation MAE is 5.1 and test MAE is 5.0. This suggests…', hi: 'Cross-validation MAE 5.1 aur test MAE 5.0. Iska matlab…' }, options: [{ en: 'the model generalises as expected', hi: 'model ummeed ke mutabik naye data par chalta hai' }, { en: 'heavy overfitting', hi: 'bhaari overfitting' }, { en: 'data leakage for sure', hi: 'pakka data leakage' }], answer: 0, why: { en: 'Similar scores mean no surprise on new data.', hi: 'Milte scores matlab naye data par koi jhatka nahi.' } },
      { q: { en: 'Which belongs in a good project report?', hi: 'Achhi project report mein kya hona chahiye?' }, options: [{ en: 'Key numbers, main findings, recommendations', hi: 'Mukhya numbers, khojein, sujhaav' }, { en: 'Limitations and next steps', hi: 'Seemayein aur agle kadam' }, { en: 'Every line of code', hi: 'Code ki har line' }, { en: 'How the data was cleaned', hi: 'Data kaise saaf kiya' }], answer: [0, 1, 3], why: { en: 'Code goes in the notebook or repository, not the report.', hi: 'Code notebook ya repository mein jaata hai, report mein nahi.' } },
    ] },

    { h: { en: 'Practice: build the project step by step', hi: 'Practice: project kadam-kadam banao' } },
    { en: `Every exercise below uses \`student_data()\` (given in each starter). Together they form the complete project.`,
      hi: `Neeche ki har exercise \`student_data()\` (har starter mein diya) use karti hai. Saath mein ye poora project banati hain.` },
    { exercise: { task: { en: 'Write `audit(df)` returning a dict: `rows`, `duplicates` (count of duplicated rows), `missing` (dict column → count, only columns with missing values) and `school_spellings` (number of distinct raw values in `school`).', hi: '`audit(df)` likho jo dict lautaye: `rows`, `duplicates` (duplicate rows ki ginti), `missing` (dict column → ginti, sirf missing values wale columns) aur `school_spellings` (`school` mein alag raw values ki ginti).' }, starter: SD + '\ndef audit(df):\n    pass\n',
      test: c`assert audit(student_data()) == {"rows": 303, "duplicates": 3, "missing": {"attendance": 10, "study_hours": 15}, "school_spellings": 4}`, solution: SD + '\ndef audit(df):\n    return {\n        "rows": len(df),\n        "duplicates": int(df.duplicated().sum()),\n        "missing": {k: int(v) for k, v in df.isna().sum().items() if v},\n        "school_spellings": int(df["school"].nunique()),\n    }\n' } },
    { exercise: { task: { en: 'Write `clean(df)` that removes duplicate rows, renumbers the index, and standardises `school` to `"Govt"` / `"Private"` (strip + title case). Return the new DataFrame.', hi: '`clean(df)` likho jo duplicate rows hataye, index dobara number kare, aur `school` ko `"Govt"` / `"Private"` (strip + title case) mein ek jaisa kare. Naya DataFrame lautao.' }, starter: SD + '\ndef clean(df):\n    pass\n',
      test: c`d = clean(student_data())
assert d.shape == (300, 8) and d.index.tolist() == list(range(300))
assert d["school"].value_counts().to_dict() == {"Govt": 158, "Private": 142}`, solution: SD + '\ndef clean(df):\n    out = df.drop_duplicates().reset_index(drop=True)\n    out["school"] = out["school"].str.strip().str.title()\n    return out\n' } },
    { exercise: { task: { en: 'Write `group_means(df, col)` returning a dict group → mean `final_marks` rounded to 1, after cleaning (drop duplicates, fix school names). Use it to compare `school` and `internet`.', hi: '`group_means(df, col)` likho jo safaai ke baad (duplicates hatao, school naam theek karo) dict group → mean `final_marks` 1 round karke lautaye. Ise `school` aur `internet` compare karne mein use karo.' }, starter: SD + '\ndef group_means(df, col):\n    pass\n',
      test: c`raw = student_data()
assert group_means(raw, "school") == {"Govt": 61.8, "Private": 61.7} and group_means(raw, "internet") == {"no": 59.4, "yes": 62.8}`, solution: SD + '\ndef group_means(df, col):\n    d = df.drop_duplicates().copy()\n    d["school"] = d["school"].str.strip().str.title()\n    return {k: float(v) for k, v in d.groupby(col)["final_marks"].mean().round(1).items()}\n' } },
    { exercise: { task: { en: 'Write `ranked_correlations(df)` returning a list of `(column, r)` pairs for every numeric column except `student_id` and `final_marks`, giving each column\'s correlation with `final_marks` (rounded to 2), strongest first.', hi: '`ranked_correlations(df)` likho jo `student_id` aur `final_marks` ke alawa har numeric column ke liye `(column, r)` jodon ki list lautaye, har column ka `final_marks` ke saath correlation (2 round), sabse mazboot pehle.' }, starter: SD + '\ndef ranked_correlations(df):\n    pass\n',
      test: c`r = ranked_correlations(student_data().drop_duplicates())
assert [name for name, _ in r] == ["study_hours", "prev_marks", "attendance", "sleep_hours"] and r[0] == ("study_hours", 0.68)`, solution: SD + '\ndef ranked_correlations(df):\n    corr = df.drop(columns="student_id").corr(numeric_only=True)["final_marks"].drop("final_marks")\n    pairs = [(k, round(float(v), 2)) for k, v in corr.items()]\n    return sorted(pairs, key=lambda p: -abs(p[1]))\n' } },
    { exercise: { task: { en: 'Write `study_chart(df)` that draws a scatter of `study_hours` (x) vs `final_marks` (y) with axis labels `"Study hours per day"` and `"Final marks"` and a title, and returns `ax`.', hi: '`study_chart(df)` likho jo `study_hours` (x) vs `final_marks` (y) ka scatter banaye, axis labels `"Study hours per day"` aur `"Final marks"` aur ek title ke saath, aur `ax` lautaye.' }, starter: SD + 'import matplotlib.pyplot as plt\n\ndef study_chart(df):\n    pass\n',
      test: c`import matplotlib.pyplot as plt
ax = study_chart(student_data())
assert len(ax.collections) == 1 and len(ax.collections[0].get_offsets()) == 303
assert ax.get_xlabel() == "Study hours per day" and ax.get_ylabel() == "Final marks" and ax.get_title() != ""
plt.close("all")`, solution: SD + 'import matplotlib.pyplot as plt\n\ndef study_chart(df):\n    fig, ax = plt.subplots()\n    ax.scatter(df["study_hours"], df["final_marks"], alpha=0.5)\n    ax.set_xlabel("Study hours per day")\n    ax.set_ylabel("Final marks")\n    ax.set_title("More study, higher marks")\n    return ax\n' } },
    { exercise: { task: { en: 'Write `add_features(df)` returning a copy with `low_sleep` (1 if sleep_hours < 6 else 0) and `attendance_pct` (attendance × 100, rounded to 0 decimals; missing stays missing).', hi: '`add_features(df)` likho jo copy lautaye jisme `low_sleep` (sleep_hours < 6 ho to 1 warna 0) aur `attendance_pct` (attendance × 100, 0 decimal round; missing missing hi rahe) ho.' }, starter: SD + '\ndef add_features(df):\n    pass\n',
      test: c`d = student_data()
out = add_features(d)
assert out["low_sleep"].sum() == int((d["sleep_hours"] < 6).sum()) and set(out["low_sleep"].unique()) <= {0, 1}
assert out["attendance_pct"].isna().sum() == 10 and out["attendance_pct"].max() <= 100 and "low_sleep" not in d.columns`, solution: SD + '\ndef add_features(df):\n    out = df.copy()\n    out["low_sleep"] = (out["sleep_hours"] < 6).astype(int)\n    out["attendance_pct"] = (out["attendance"] * 100).round(0)\n    return out\n' } },
    { exercise: { task: { en: 'Write `make_xy(df)` that cleans the data, adds `low_sleep`, and returns `(X, y)` where X has columns `["attendance", "study_hours", "sleep_hours", "prev_marks", "low_sleep", "school", "internet"]` and y is `final_marks`.', hi: '`make_xy(df)` likho jo data saaf kare, `low_sleep` jode, aur `(X, y)` lautaye jahan X ke columns `["attendance", "study_hours", "sleep_hours", "prev_marks", "low_sleep", "school", "internet"]` hon aur y `final_marks` ho.' }, starter: SD + '\ndef make_xy(df):\n    pass\n',
      test: c`X, y = make_xy(student_data())
assert X.shape == (300, 7) and len(y) == 300 and X.columns.tolist() == ["attendance", "study_hours", "sleep_hours", "prev_marks", "low_sleep", "school", "internet"]
assert set(X["school"]) == {"Govt", "Private"}`, solution: SD + '\ndef make_xy(df):\n    d = df.drop_duplicates().reset_index(drop=True)\n    d["school"] = d["school"].str.strip().str.title()\n    d["low_sleep"] = (d["sleep_hours"] < 6).astype(int)\n    cols = ["attendance", "study_hours", "sleep_hours", "prev_marks", "low_sleep", "school", "internet"]\n    return d[cols], d["final_marks"]\n' } },
    { exercise: { task: { en: 'Write `make_pipeline_for(estimator)` returning `Pipeline([("prep", <ColumnTransformer>), ("model", estimator)])` where numeric columns `["attendance", "study_hours", "sleep_hours", "prev_marks", "low_sleep"]` get median imputation + scaling and `["school", "internet"]` get one-hot encoding (`handle_unknown="ignore"`).', hi: '`make_pipeline_for(estimator)` likho jo `Pipeline([("prep", <ColumnTransformer>), ("model", estimator)])` lautaye jahan numeric columns `["attendance", "study_hours", "sleep_hours", "prev_marks", "low_sleep"]` ko median imputation + scaling aur `["school", "internet"]` ko one-hot encoding (`handle_unknown="ignore"`) mile.' }, starter: SD + 'from sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\ndef make_pipeline_for(estimator):\n    pass\n',
      test: c`from sklearn.linear_model import LinearRegression
d = student_data().drop_duplicates().reset_index(drop=True)
d["school"] = d["school"].str.strip().str.title()
d["low_sleep"] = (d["sleep_hours"] < 6).astype(int)
p = make_pipeline_for(LinearRegression())
p.fit(d.drop(columns=["final_marks", "student_id"]), d["final_marks"])
assert [n for n, _ in p.steps] == ["prep", "model"] and len(p.named_steps["prep"].get_feature_names_out()) == 9`, solution: SD + 'from sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\nNUMERIC = ["attendance", "study_hours", "sleep_hours", "prev_marks", "low_sleep"]\nCATEGORICAL = ["school", "internet"]\n\ndef make_pipeline_for(estimator):\n    prep = ColumnTransformer([\n        ("num", Pipeline([("impute", SimpleImputer(strategy="median")), ("scale", StandardScaler())]), NUMERIC),\n        ("cat", OneHotEncoder(handle_unknown="ignore"), CATEGORICAL),\n    ])\n    return Pipeline([("prep", prep), ("model", estimator)])\n' } },
    { exercise: { task: { en: 'Write `cv_mae(pipe, X, y)` returning the 5-fold cross-validated **mean absolute error** (positive number, rounded to 2) using `scoring="neg_mean_absolute_error"`.', hi: '`scoring="neg_mean_absolute_error"` se `cv_mae(pipe, X, y)` likho jo 5-fold cross-validated **mean absolute error** (positive number, 2 round) lautaye.' }, starter: 'from sklearn.model_selection import cross_val_score\n\ndef cv_mae(pipe, X, y):\n    pass\n',
      test: c`import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.dummy import DummyRegressor
rng = np.random.default_rng(0)
X = rng.normal(size=(200, 2)); y = 3 * X[:, 0] + rng.normal(0, 1, 200)
a, b = cv_mae(LinearRegression(), X, y), cv_mae(DummyRegressor(), X, y)
assert 0 < a < 1.1 and b > 2 and isinstance(a, float)`, solution: 'from sklearn.model_selection import cross_val_score\n\ndef cv_mae(pipe, X, y):\n    return round(float(-cross_val_score(pipe, X, y, cv=5, scoring="neg_mean_absolute_error").mean()), 2)' } },
    { exercise: { task: { en: 'Write `pick_model(results)` where `results` is a dict model name → cross-validated MAE: return the name with the lowest error, but if two are within 0.25 of the best, prefer `"linear"` if it is among them (simpler is better).', hi: '`pick_model(results)` likho jahan `results` dict model naam → cross-validated MAE hai: sabse kam error wala naam lautao, par agar do sabse achhe ke 0.25 ke andar hon aur `"linear"` unme ho to `"linear"` chuno (saral behtar).' }, starter: 'def pick_model(results):\n    pass\n',
      test: c`assert pick_model({"baseline": 10.64, "linear": 5.08, "forest": 5.76}) == "linear"
assert pick_model({"linear": 5.2, "forest": 5.0}) == "linear" and pick_model({"linear": 6.0, "forest": 5.0}) == "forest"`, solution: 'def pick_model(results):\n    best = min(results, key=results.get)\n    if "linear" in results and results["linear"] - results[best] <= 0.25:\n        return "linear"\n    return best' } },
    { exercise: { task: { en: 'Write `final_test(pipe, X, y)` that splits 20% test (`random_state=0`), fits on the training part, and returns `(mae, r2)` on the test part rounded to 2 and 3.', hi: '`final_test(pipe, X, y)` likho jo 20% test split kare (`random_state=0`), training hisse par fit kare, aur test hisse par `(mae, r2)` 2 aur 3 round karke lautaye.' }, starter: 'from sklearn.model_selection import train_test_split\nfrom sklearn.metrics import mean_absolute_error, r2_score\n\ndef final_test(pipe, X, y):\n    pass\n',
      test: SD + c`from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LinearRegression
d = student_data().drop_duplicates().reset_index(drop=True)
d["school"] = d["school"].str.strip().str.title()
d["low_sleep"] = (d["sleep_hours"] < 6).astype(int)
num = ["attendance", "study_hours", "sleep_hours", "prev_marks", "low_sleep"]
prep = ColumnTransformer([("num", Pipeline([("i", SimpleImputer(strategy="median")), ("s", StandardScaler())]), num), ("cat", OneHotEncoder(handle_unknown="ignore"), ["school", "internet"])])
assert final_test(Pipeline([("prep", prep), ("model", LinearRegression())]), d[num + ["school", "internet"]], d["final_marks"]) == (5.05, 0.761)`, solution: 'from sklearn.model_selection import train_test_split\nfrom sklearn.metrics import mean_absolute_error, r2_score\n\ndef final_test(pipe, X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=0)\n    pipe.fit(X_train, y_train)\n    pred = pipe.predict(X_test)\n    return round(float(mean_absolute_error(y_test, pred)), 2), round(float(r2_score(y_test, pred)), 3)' } },
    { exercise: { task: { en: 'Write `top_drivers(pipe, k)` for a fitted pipeline whose last step is a linear model: return the `k` features with the largest absolute coefficients as `(name, coef)` pairs, with the `"num__"`/`"cat__"` prefix removed and coefficients rounded to 2.', hi: 'Fit hui pipeline ke liye jiska aakhri kadam linear model ho, `top_drivers(pipe, k)` likho: sabse bade absolute coefficients wale `k` features `(name, coef)` jodon mein lautao, `"num__"`/`"cat__"` prefix hata kar aur coefficients 2 round.' }, starter: 'def top_drivers(pipe, k):\n    pass\n',
      test: SD + c`from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
d = student_data().drop_duplicates().reset_index(drop=True)
d["school"] = d["school"].str.strip().str.title()
d["low_sleep"] = (d["sleep_hours"] < 6).astype(int)
num = ["attendance", "study_hours", "sleep_hours", "prev_marks", "low_sleep"]
prep = ColumnTransformer([("num", Pipeline([("i", SimpleImputer(strategy="median")), ("s", StandardScaler())]), num), ("cat", OneHotEncoder(handle_unknown="ignore"), ["school", "internet"])])
a, b, c_, e = train_test_split(d[num + ["school", "internet"]], d["final_marks"], test_size=0.2, random_state=0)
p = Pipeline([("prep", prep), ("model", LinearRegression())]).fit(a, c_)
assert top_drivers(p, 3) == [("study_hours", 8.89), ("prev_marks", 5.7), ("attendance", 4.71)]`, solution: 'def top_drivers(pipe, k):\n    names = pipe.steps[0][1].get_feature_names_out()\n    coefs = pipe.steps[-1][1].coef_\n    pairs = [(n.split("__", 1)[1], round(float(c), 2)) for n, c in zip(names, coefs)]\n    return sorted(pairs, key=lambda p: -abs(p[1]))[:k]' } },
    { exercise: { task: { en: 'Write `predict_student(pipe, **student)` that builds a one-row DataFrame from keyword arguments (all 7 feature columns; `low_sleep` should be computed from `sleep_hours` if not given) and returns the predicted marks rounded to 1.', hi: '`predict_student(pipe, **student)` likho jo keyword arguments se ek-row DataFrame banaye (saare 7 feature columns; `low_sleep` na diya ho to `sleep_hours` se nikaalo) aur predicted marks 1 round karke lautaye.' }, starter: 'import pandas as pd\n\ndef predict_student(pipe, **student):\n    pass\n',
      test: SD + c`from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
d = student_data().drop_duplicates().reset_index(drop=True)
d["school"] = d["school"].str.strip().str.title()
d["low_sleep"] = (d["sleep_hours"] < 6).astype(int)
num = ["attendance", "study_hours", "sleep_hours", "prev_marks", "low_sleep"]
prep = ColumnTransformer([("num", Pipeline([("i", SimpleImputer(strategy="median")), ("s", StandardScaler())]), num), ("cat", OneHotEncoder(handle_unknown="ignore"), ["school", "internet"])])
a, b, c_, e = train_test_split(d[num + ["school", "internet"]], d["final_marks"], test_size=0.2, random_state=0)
p = Pipeline([("prep", prep), ("model", LinearRegression())]).fit(a, c_)
assert predict_student(p, school="Govt", attendance=0.9, study_hours=4, sleep_hours=7, internet="no", prev_marks=65) == 71.9
assert predict_student(p, school="Govt", attendance=0.9, study_hours=4, sleep_hours=5, internet="no", prev_marks=65) < 71.9`, solution: 'import pandas as pd\n\ndef predict_student(pipe, **student):\n    row = dict(student)\n    row.setdefault("low_sleep", int(row["sleep_hours"] < 6))\n    return round(float(pipe.predict(pd.DataFrame([row]))[0]), 1)' } },
    { exercise: { task: { en: 'Write `at_risk(df, pipe, cutoff=45)` returning the sorted list of `student_id`s whose **predicted** marks are below `cutoff` (so teachers can help them early). `df` is already cleaned and has `low_sleep`.', hi: '`at_risk(df, pipe, cutoff=45)` likho jo un `student_id`s ki sorted list lautaye jinke **predicted** marks `cutoff` se kam hon (taaki teachers jaldi madad karein). `df` pehle se saaf hai aur usme `low_sleep` hai.' }, starter: 'def at_risk(df, pipe, cutoff=45):\n    pass\n',
      test: SD + c`from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LinearRegression
d = student_data().drop_duplicates().reset_index(drop=True)
d["school"] = d["school"].str.strip().str.title()
d["low_sleep"] = (d["sleep_hours"] < 6).astype(int)
num = ["attendance", "study_hours", "sleep_hours", "prev_marks", "low_sleep"]
cols = num + ["school", "internet"]
prep = ColumnTransformer([("num", Pipeline([("i", SimpleImputer(strategy="median")), ("s", StandardScaler())]), num), ("cat", OneHotEncoder(handle_unknown="ignore"), ["school", "internet"])])
p = Pipeline([("prep", prep), ("model", LinearRegression())]).fit(d[cols], d["final_marks"])
want = sorted(d.loc[p.predict(d[cols]) < 45, "student_id"].tolist())
assert at_risk(d, p) == want and len(want) > 0`, solution: 'def at_risk(df, pipe, cutoff=45):\n    cols = ["attendance", "study_hours", "sleep_hours", "prev_marks", "low_sleep", "school", "internet"]\n    pred = pipe.predict(df[cols])\n    return sorted(df.loc[pred < cutoff, "student_id"].tolist())' } },
    { exercise: { task: { en: 'Write `report(mae, r2, baseline_mae, drivers)` returning the summary text exactly like:\n`Model error: 5.05 marks (baseline 10.64). R2: 0.76. Top drivers: study_hours, prev_marks, attendance.`\n(r2 rounded to 2; `drivers` is a list of names.)', hi: '`report(mae, r2, baseline_mae, drivers)` likho jo saar text bilkul aisa lautaye:\n`Model error: 5.05 marks (baseline 10.64). R2: 0.76. Top drivers: study_hours, prev_marks, attendance.`\n(r2 2 round; `drivers` naamon ki list.)' }, starter: 'def report(mae, r2, baseline_mae, drivers):\n    pass\n',
      test: c`assert report(5.05, 0.761, 10.64, ["study_hours", "prev_marks", "attendance"]) == "Model error: 5.05 marks (baseline 10.64). R2: 0.76. Top drivers: study_hours, prev_marks, attendance."
assert report(3.5, 0.9, 7.0, ["x"]) == "Model error: 3.5 marks (baseline 7.0). R2: 0.9. Top drivers: x."`, solution: 'def report(mae, r2, baseline_mae, drivers):\n    return f"Model error: {mae} marks (baseline {baseline_mae}). R2: {round(r2, 2)}. Top drivers: {\', \'.join(drivers)}."' } },
    { exercise: { task: { en: 'Write `save_outputs(df, pipe, folder)` that creates `folder` if needed, saves the cleaned data to `clean_students.csv` (no index) and the fitted pipeline to `marks_model.pkl` with pickle, and returns the sorted list of file names in the folder.', hi: '`save_outputs(df, pipe, folder)` likho jo zaroorat ho to `folder` banaye, saaf data `clean_students.csv` (bina index) mein aur fit hui pipeline pickle se `marks_model.pkl` mein save kare, aur folder ki file names ki sorted list lautaye.' }, starter: 'import os\nimport pickle\n\ndef save_outputs(df, pipe, folder):\n    pass\n',
      test: c`import os, pickle, tempfile
import pandas as pd
from sklearn.linear_model import LinearRegression
df = pd.DataFrame({"x": [1, 2, 3], "y": [2, 4, 6]})
m = LinearRegression().fit(df[["x"]], df["y"])
folder = os.path.join(tempfile.mkdtemp(), "outputs")
assert save_outputs(df, m, folder) == ["clean_students.csv", "marks_model.pkl"]
assert pd.read_csv(os.path.join(folder, "clean_students.csv")).equals(df)
with open(os.path.join(folder, "marks_model.pkl"), "rb") as f:
    assert round(float(pickle.load(f).predict(pd.DataFrame({"x": [10]}))[0]), 1) == 20.0`, solution: 'import os\nimport pickle\n\ndef save_outputs(df, pipe, folder):\n    os.makedirs(folder, exist_ok=True)\n    df.to_csv(os.path.join(folder, "clean_students.csv"), index=False)\n    with open(os.path.join(folder, "marks_model.pkl"), "wb") as f:\n        pickle.dump(pipe, f)\n    return sorted(os.listdir(folder))' } },
  ],
};
