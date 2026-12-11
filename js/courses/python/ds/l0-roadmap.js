// Python › Data science › 0. The map: data analysis vs data science vs ML vs AI, the workflow, tools, and framing problems. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'ds-roadmap',
  title: { en: 'The data science map: fields, workflow, tools and framing a problem', hi: 'Data science ka naqsha: kshetra, workflow, tools aur problem ko frame karna' },
  blocks: [
    { en: `Before the libraries, the big picture. Four related fields are often confused:

| Field | Main question | Typical output | Key tools beyond the common kit |
|---|---|---|---|
| **Data analysis** | What happened, and why? | reports, dashboards, insights for decisions | SQL, Excel, Power BI / Tableau |
| **Data science** | What will happen, and what should we do? | studies, experiments (A/B tests), predictive models | statistics, statsmodels, feature engineering |
| **Machine learning** | How can a program **learn** patterns from examples? | trained models that predict or group | scikit-learn, XGBoost / LightGBM, MLflow |
| **AI / deep learning** | How can it see, read, listen, write? | image, speech and language models, chatbots | PyTorch, TensorFlow, Hugging Face, LLM APIs |

**The common kit** used by all four: Python, **Jupyter** notebooks (or Google Colab, free in the browser), **NumPy**, **pandas**, **Matplotlib/seaborn**, **SQL**, **Git/GitHub**, and statistics.

**The workflow** (every project, big or small):
1. **Frame the question**: what decision will this help? What would success look like, and how will we measure it?
2. **Collect data**: files, databases (SQL), APIs, scraping, surveys.
3. **Clean**: missing values, duplicates, wrong types, outliers.
4. **Explore (EDA)**: summaries, groups, charts, correlations.
5. **Model** (if needed): baseline first, then better models, evaluated honestly.
6. **Communicate**: a clear answer, a chart or two, limitations, next steps.

**Framing decides everything.** The same data can answer different questions: "predict next month's sales" (a number → **regression**), "will this customer leave?" (a category → **classification**), "which customers are alike?" (no labels → **clustering**). Choosing the problem type, the **metric**, the **baseline** and avoiding **data leakage** come before any code; the exercises in this lesson practise exactly that, and the following sections (NumPy → pandas → charts and statistics → machine learning → AI) teach the tools.`,
      hi: `Libraries se pehle badi tasveer. Chaar jude hue kshetra aksar uljhaaye jaate hain:

| Kshetra | Mukhya sawaal | Aam output | Common kit ke alawa mukhya tools |
|---|---|---|---|
| **Data analysis** | Kya hua, aur kyun? | reports, dashboards, faislon ke liye insights | SQL, Excel, Power BI / Tableau |
| **Data science** | Kya hoga, aur hamein kya karna chahiye? | studies, experiments (A/B tests), predictive models | statistics, statsmodels, feature engineering |
| **Machine learning** | Program examples se patterns kaise **seekhe**? | trained models jo predict ya group karein | scikit-learn, XGBoost / LightGBM, MLflow |
| **AI / deep learning** | Ye kaise dekhe, padhe, sune, likhe? | image, speech aur language models, chatbots | PyTorch, TensorFlow, Hugging Face, LLM APIs |

**Common kit** jo chaaron use karte hain: Python, **Jupyter** notebooks (ya Google Colab, browser mein muft), **NumPy**, **pandas**, **Matplotlib/seaborn**, **SQL**, **Git/GitHub**, aur statistics.

**Workflow** (har project, chhota ya bada):
1. **Sawaal frame karo**: ye kis faisle mein madad karega? Safalta kaisi dikhegi, aur kaise naapenge?
2. **Data ikattha karo**: files, databases (SQL), APIs, scraping, surveys.
3. **Saaf karo**: missing values, duplicates, galat types, outliers.
4. **Explore (EDA)**: saar, groups, charts, correlations.
5. **Model** (zaroorat ho to): pehle baseline, phir behtar models, imaandaari se jaanche hue.
6. **Batao**: saaf jawab, ek-do chart, seemayein, agle kadam.

**Framing sab tay karti hai.** Wahi data alag sawaalon ka jawab de sakta hai: "agle mahine ki sales predict karo" (number → **regression**), "kya ye customer chhod dega?" (category → **classification**), "kaunse customers milte-julte hain?" (labels nahi → **clustering**). Problem type, **metric**, **baseline** chunna aur **data leakage** se bachna kisi bhi code se pehle aata hai; is lesson ki exercises bilkul yahi practice karti hain, aur agle sections (NumPy → pandas → charts aur statistics → machine learning → AI) tools sikhaate hain.` },

    { h: { en: 'The whole workflow in miniature', hi: 'Poora workflow chhote roop mein' } },
    { title: { en: 'Question → data → clean → explore → model → answer', hi: 'Sawaal → data → saaf → explore → model → jawab' },
      code: c`import io
import sys
import numpy as np
import pandas as pd

print(sys.version_info[:2] >= (3, 10), np.__name__, pd.__name__)

# Question: how much does one extra hour of study add to marks?
csv = "hours,marks\n1,52\n2,58\n3,65\n4,71\n5,80\n2,\n6,86\n6,86"
df = pd.read_csv(io.StringIO(csv))                       # collect
print(len(df), int(df["marks"].isna().sum()), int(df.duplicated().sum()))
df = df.dropna().drop_duplicates()                       # clean
print(len(df), round(float(df["marks"].mean()), 1), round(float(df["hours"].corr(df["marks"])), 3))   # explore
slope, intercept = np.polyfit(df["hours"], df["marks"], 1)   # model
print(f"Each extra hour ≈ {slope:.1f} more marks; 7 hours → about {slope * 7 + intercept:.0f}")   # answer` },
    { how: { en: `- **Line 6** a quick check of the environment (versions matter when you share notebooks).
- **Lines 9–11** 8 rows read; one has a missing mark and one is a duplicate → 8 1 1.
- **Line 12** clean: drop the incomplete row and the duplicate.
- **Line 13** explore: 6 rows remain, average 68.7, and a very strong correlation 0.998 between hours and marks.
- **Lines 14–15** a straight-line model gives the answer in plain words → Each extra hour ≈ 6.9 more marks; 7 hours → about 93. (Remember: correlation in such data is not proof that studying **causes** the marks; but here it's a reasonable reading.)`,
      hi: `- **Line 6** environment ka jaldi check (notebooks share karte waqt versions maayne rakhte hain).
- **Line 9–11** 8 rows padhi; ek mein mark gayab aur ek duplicate → 8 1 1.
- **Line 12** saaf: adhoori row aur duplicate hatao.
- **Line 13** explore: 6 rows bachi, average 68.7, aur ghante-marks mein bahut mazboot correlation 0.998.
- **Line 14–15** seedhi-line model saadhe shabdon mein jawab deta hai → Each extra hour ≈ 6.9 more marks; 7 hours → about 93. (Yaad rakho: aise data mein correlation is baat ka saboot nahi ki padhai marks ka **kaaran** hai; par yahan ye samajhdaar padhna hai.)` } },
    { run: false, title: { en: 'Setting up on your computer', hi: 'Apne computer par setup' },
      code: c`python -m venv .venv && source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install jupyterlab numpy pandas matplotlib seaborn scipy scikit-learn
jupyter lab                                              # notebooks open in the browser

# Handy notebook "magics"
%timeit sum(range(10_000))       # time a line
%matplotlib inline               # show charts under the cell
%pip install plotly              # install into the notebook's environment
df.head()                        # the last expression in a cell is displayed automatically

# Free alternatives with no install: Google Colab, Kaggle Notebooks (free GPUs, thousands of datasets)` },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: '"Will this loan applicant repay?" is which kind of ML problem?', hi: '"Kya ye loan applicant chukaayega?" kis tarah ki ML problem hai?' }, options: ['classification', 'regression', 'clustering'], answer: 0, why: { en: 'The answer is a category (yes/no).', hi: 'Jawab ek category hai (haan/na).' } },
      { q: { en: '"Group our shoppers into similar types" (no labels) is…', hi: '"Hamare shoppers ko milte-julte prakaar mein baanto" (labels nahi) hai…' }, options: ['clustering', 'classification', 'regression'], answer: 0, why: { en: 'Unsupervised grouping.', hi: 'Unsupervised grouping.' } },
      { q: { en: 'Which step should come first in a data project?', hi: 'Data project mein pehla kadam kaunsa?' }, options: [{ en: 'Framing the question and the success metric', hi: 'Sawaal aur safalta ka metric frame karna' }, { en: 'Training a neural network', hi: 'Neural network train karna' }, { en: 'Making the final chart', hi: 'Aakhri chart banana' }], answer: 0, why: { en: 'Everything else depends on it.', hi: 'Baaki sab is par tika hai.' } },
      { q: { en: 'A dashboard showing last quarter\'s sales by region is mostly…', hi: 'Pichhli timahi ki region-wise sales wala dashboard zyaadatar hai…' }, options: ['data analysis', 'deep learning', 'reinforcement learning'], answer: 0, why: { en: 'What happened, and why.', hi: 'Kya hua, aur kyun.' } },
    ] },

    { h: { en: 'Practice: think like a data scientist', hi: 'Practice: data scientist ki tarah socho' } },
    { exercise: { task: { en: 'Write `problem_type(target)` where `target` is a list of example answers (or None when there are no labels): return "clustering" for None, "classification" if the values are strings/bools or there are at most 10 distinct values, otherwise "regression".', hi: '`problem_type(target)` likho jahan `target` example jawabon ki list hai (labels na hon to None): None par "clustering", values strings/bools hon ya 10 tak alag values hon to "classification", warna "regression".' }, starter: 'def problem_type(target):\n    pass\n',
      test: c`assert problem_type(None) == "clustering" and problem_type(["yes", "no", "yes"]) == "classification" and problem_type([True, False]) == "classification"
assert problem_type([0, 1, 1, 0]) == "classification" and problem_type([12.5, 30.1, 18.0, 22.2, 40.0, 9.9, 15.5, 27.3, 33.3, 21.0, 19.9]) == "regression"`, solution: 'def problem_type(target):\n    if target is None:\n        return "clustering"\n    if any(isinstance(v, (str, bool)) for v in target) or len(set(target)) <= 10:\n        return "classification"\n    return "regression"' } },
    { exercise: { task: { en: 'Choose a metric: `pick_metric(problem, imbalanced=False, big_errors_matter=False)` → for "regression": "RMSE" if big errors matter more, else "MAE"; for "classification": "F1 / recall" if imbalanced, else "accuracy"; for "clustering": "silhouette".', hi: 'Metric chuno: `pick_metric(problem, imbalanced=False, big_errors_matter=False)` → "regression" ke liye: bade errors zyada maayne rakhein to "RMSE", warna "MAE"; "classification" ke liye: imbalanced ho to "F1 / recall", warna "accuracy"; "clustering" ke liye "silhouette".' }, starter: 'def pick_metric(problem, imbalanced=False, big_errors_matter=False):\n    pass\n',
      test: c`assert pick_metric("regression") == "MAE" and pick_metric("regression", big_errors_matter=True) == "RMSE" and pick_metric("classification") == "accuracy" and pick_metric("classification", imbalanced=True) == "F1 / recall" and pick_metric("clustering") == "silhouette"`, solution: 'def pick_metric(problem, imbalanced=False, big_errors_matter=False):\n    if problem == "regression":\n        return "RMSE" if big_errors_matter else "MAE"\n    if problem == "classification":\n        return "F1 / recall" if imbalanced else "accuracy"\n    return "silhouette"' } },
    { exercise: { task: { en: 'Choose a chart: `pick_chart(x, y)` where x and y are column kinds "number", "category", "time" or None: one number → "histogram", one category → "bar (counts)", category + number → "bar or box", time + number → "line", number + number → "scatter", category + category → "heatmap of counts", anything else → "table".', hi: 'Chart chuno: `pick_chart(x, y)` jahan x aur y column prakaar "number", "category", "time" ya None hain: ek number → "histogram", ek category → "bar (counts)", category + number → "bar or box", time + number → "line", number + number → "scatter", category + category → "heatmap of counts", baaki → "table".' }, starter: 'def pick_chart(x, y):\n    pass\n',
      test: c`assert pick_chart("number", None) == "histogram" and pick_chart("category", None) == "bar (counts)" and pick_chart("category", "number") == "bar or box" and pick_chart("number", "category") == "bar or box"
assert pick_chart("time", "number") == "line" and pick_chart("number", "number") == "scatter" and pick_chart("category", "category") == "heatmap of counts" and pick_chart("time", None) == "table"`, solution: 'def pick_chart(x, y):\n    kinds = tuple(sorted(k for k in (x, y) if k))\n    return {\n        ("number",): "histogram",\n        ("category",): "bar (counts)",\n        ("category", "number"): "bar or box",\n        ("number", "time"): "line",\n        ("number", "number"): "scatter",\n        ("category", "category"): "heatmap of counts",\n    }.get(kinds, "table")' } },
    { exercise: { task: { en: 'Split sizes: `split_counts(n, test=0.2, val=0.1)` returns `(train, val, test)` row counts where test = round(n × test), val = round(n × val), and train gets the rest.', hi: 'Split sizes: `split_counts(n, test=0.2, val=0.1)` `(train, val, test)` row counts lautaye jahan test = round(n × test), val = round(n × val), aur baaki train ko.' }, starter: 'def split_counts(n, test=0.2, val=0.1):\n    pass\n',
      test: c`assert split_counts(1000) == (700, 100, 200) and split_counts(50, 0.2, 0) == (40, 0, 10) and sum(split_counts(333)) == 333`, solution: 'def split_counts(n, test=0.2, val=0.1):\n    t = round(n * test)\n    v = round(n * val)\n    return n - t - v, v, t' } },
    { exercise: { task: { en: 'Spot data leakage: `leaky_features(columns, known_at_prediction)` returns the sorted columns that are **not** known at the moment of prediction (so using them would cheat). `known_at_prediction` is a set of column names available then; ignore the "target" column.', hi: 'Data leakage pakdo: `leaky_features(columns, known_at_prediction)` un columns ko sorted lautaye jo prediction ke pal par **pata nahi** hote (unhe use karna cheating hoga). `known_at_prediction` us waqt maujood column naamon ka set hai; "target" column chhodo.' }, starter: 'def leaky_features(columns, known_at_prediction):\n    pass\n',
      test: c`cols = ["age", "plan", "refund_amount", "cancel_date", "target", "visits_last_month"]
assert leaky_features(cols, {"age", "plan", "visits_last_month"}) == ["cancel_date", "refund_amount"] and leaky_features(["target"], set()) == []`, solution: 'def leaky_features(columns, known_at_prediction):\n    return sorted(c for c in columns if c != "target" and c not in known_at_prediction)' } },
    { exercise: { task: { en: 'Baselines: `majority_baseline(labels)` returns `(most_common_label, accuracy)` if you always predicted the most common label (accuracy rounded to 3), and `mean_baseline_mae(values)` returns the mean absolute error of always predicting the mean (rounded to 2).', hi: 'Baselines: `majority_baseline(labels)` `(sabse aam label, accuracy)` lautaye agar hamesha sabse aam label predict karo (accuracy 3 round), aur `mean_baseline_mae(values)` hamesha mean predict karne ka mean absolute error (2 round).' }, starter: 'from collections import Counter\n\ndef majority_baseline(labels):\n    pass\n\ndef mean_baseline_mae(values):\n    pass\n',
      test: c`assert majority_baseline(["stay"] * 95 + ["leave"] * 5) == ("stay", 0.95) and majority_baseline(["a", "b", "b"]) == ("b", 0.667)
assert mean_baseline_mae([10, 20, 30]) == 6.67 and mean_baseline_mae([5, 5]) == 0`, solution: 'from collections import Counter\n\ndef majority_baseline(labels):\n    label, count = Counter(labels).most_common(1)[0]\n    return label, round(count / len(labels), 3)\n\ndef mean_baseline_mae(values):\n    m = sum(values) / len(values)\n    return round(sum(abs(v - m) for v in values) / len(values), 2)' } },
    { exercise: { task: { en: 'Put the workflow in order: `order_steps(steps)` sorts a shuffled list of step names into the standard order: "frame", "collect", "clean", "explore", "model", "evaluate", "communicate". Unknown steps → ValueError.', hi: 'Workflow ko kram mein lagao: `order_steps(steps)` step naamon ki ulti-pulti list ko standard kram mein lagaye: "frame", "collect", "clean", "explore", "model", "evaluate", "communicate". Anjaan steps → ValueError.' }, starter: 'ORDER = ["frame", "collect", "clean", "explore", "model", "evaluate", "communicate"]\n\ndef order_steps(steps):\n    pass\n',
      test: c`assert order_steps(["model", "frame", "communicate", "clean"]) == ["frame", "clean", "model", "communicate"]
try:
    order_steps(["deploy"]); ok = False
except ValueError:
    ok = True
assert ok`, solution: 'ORDER = ["frame", "collect", "clean", "explore", "model", "evaluate", "communicate"]\n\ndef order_steps(steps):\n    for s in steps:\n        if s not in ORDER:\n            raise ValueError(f"unknown step: {s}")\n    return sorted(steps, key=ORDER.index)' } },
    { exercise: { task: { en: 'Data quality report: `quality(df)` returns a dict with "rows", "duplicates", "missing" (dict column → count, only columns with missing values) and "constant" (sorted list of columns with only one distinct non-missing value).', hi: 'Data quality report: `quality(df)` dict lautaye jisme "rows", "duplicates", "missing" (dict column → ginti, sirf missing wale columns) aur "constant" (sirf ek alag non-missing value wale columns ki sorted list) ho.' }, starter: 'import pandas as pd\n\ndef quality(df):\n    pass\n',
      test: c`import pandas as pd
df = pd.DataFrame({"name": ["A", "B", "B", None], "country": ["IN", "IN", "IN", "IN"], "marks": [90, None, None, 70]})
assert quality(df) == {"rows": 4, "duplicates": 1, "missing": {"name": 1, "marks": 2}, "constant": ["country"]}`, solution: 'import pandas as pd\n\ndef quality(df):\n    missing = {c: int(n) for c, n in df.isna().sum().items() if n}\n    constant = sorted(c for c in df.columns if df[c].nunique(dropna=True) == 1)\n    return {"rows": len(df), "duplicates": int(df.duplicated().sum()), "missing": missing, "constant": constant}' } },
    { exercise: { task: { en: 'Guess column kinds: `column_kinds(df)` returns a dict column → "number" (numeric dtype), "time" (column name contains "date" or "time"), "category" (otherwise, if at most half the values are distinct) or "text".', hi: 'Column prakaar andaaza: `column_kinds(df)` dict column → "number" (numeric dtype), "time" (naam mein "date" ya "time" ho), "category" (warna, agar zyada se zyada aadhi values alag hon) ya "text" lautaye.' }, starter: 'import pandas as pd\n\ndef column_kinds(df):\n    pass\n',
      test: c`import pandas as pd
df = pd.DataFrame({"order_date": ["2025-01-01", "2025-01-02", "2025-01-02", "2025-01-03"], "city": ["Patna", "Agra", "Patna", "Patna"], "amount": [100, 250, 80, 40], "review": ["good", "bad item", "ok ok", "loved it"]})
assert column_kinds(df) == {"order_date": "time", "city": "category", "amount": "number", "review": "text"}`, solution: 'import pandas as pd\n\ndef column_kinds(df):\n    kinds = {}\n    for c in df.columns:\n        if pd.api.types.is_numeric_dtype(df[c]):\n            kinds[c] = "number"\n        elif "date" in c or "time" in c:\n            kinds[c] = "time"\n        elif df[c].nunique() <= len(df) / 2:\n            kinds[c] = "category"\n        else:\n            kinds[c] = "text"\n    return kinds' } },
    { exercise: { task: { en: 'Business KPIs for an online shop: `kpis(visits, orders)` where orders is a list of order amounts returns a dict: "revenue" (sum), "orders" (count), "aov" (average order value, rounded to 2) and "conversion_pct" (orders / visits × 100, rounded to 2).', hi: 'Online shop ke business KPIs: `kpis(visits, orders)` jahan orders order amounts ki list hai, dict lautaye: "revenue" (jod), "orders" (ginti), "aov" (average order value, 2 round) aur "conversion_pct" (orders / visits × 100, 2 round).' }, starter: 'def kpis(visits, orders):\n    pass\n',
      test: c`assert kpis(2000, [499, 1299, 250, 999]) == {"revenue": 3047, "orders": 4, "aov": 761.75, "conversion_pct": 0.2} and kpis(10, []) == {"revenue": 0, "orders": 0, "aov": 0, "conversion_pct": 0.0}`, solution: 'def kpis(visits, orders):\n    n = len(orders)\n    revenue = sum(orders)\n    return {\n        "revenue": revenue,\n        "orders": n,\n        "aov": round(revenue / n, 2) if n else 0,\n        "conversion_pct": round(n / visits * 100, 2) if visits else 0.0,\n    }' } },
    { exercise: { task: { en: 'A/B test read-out: `ab_summary(a_visits, a_buys, b_visits, b_buys)` returns `(rate_a, rate_b, lift_pct)` with rates in % rounded to 2 and lift = (rate_b − rate_a) / rate_a × 100 rounded to 1. (The Statistics lesson shows how to test whether such a lift is significant.)', hi: 'A/B test ka nateeja: `ab_summary(a_visits, a_buys, b_visits, b_buys)` `(rate_a, rate_b, lift_pct)` lautaye, rates % mein 2 round aur lift = (rate_b − rate_a) / rate_a × 100, 1 round. (Statistics lesson dikhata hai ki aisa lift significant hai ya nahi kaise test karein.)' }, starter: 'def ab_summary(a_visits, a_buys, b_visits, b_buys):\n    pass\n',
      test: c`assert ab_summary(5000, 150, 5000, 180) == (3.0, 3.6, 20.0) and ab_summary(1000, 50, 1200, 54) == (5.0, 4.5, -10.0)`, solution: 'def ab_summary(a_visits, a_buys, b_visits, b_buys):\n    ra = a_buys / a_visits * 100\n    rb = b_buys / b_visits * 100\n    return round(ra, 2), round(rb, 2), round((rb - ra) / ra * 100, 1)' } },
    { exercise: { task: { en: 'Outliers with the IQR rule: `outliers(values)` returns the sorted values below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR, using `numpy.percentile` for Q1 (25) and Q3 (75).', hi: 'IQR niyam se outliers: `outliers(values)` Q1 − 1.5 × IQR se neeche ya Q3 + 1.5 × IQR se upar wali values sorted lautaye, Q1 (25) aur Q3 (75) ke liye `numpy.percentile` use karke.' }, starter: 'import numpy as np\n\ndef outliers(values):\n    pass\n',
      test: c`assert outliers([10, 12, 11, 13, 12, 11, 95, -40, 12]) == [-40, 95] and outliers([1, 2, 3, 4]) == []`, solution: 'import numpy as np\n\ndef outliers(values):\n    q1, q3 = np.percentile(values, [25, 75])\n    iqr = q3 - q1\n    low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr\n    return sorted(v for v in values if v < low or v > high)' } },
    { exercise: { task: { en: 'Fairness check: `accuracy_by_group(rows)` where rows are `(group, actual, predicted)` returns a dict group → accuracy rounded to 2, and `gap(rows)` = difference between the best and worst group accuracy (rounded to 2). A big gap means the model treats groups unequally.', hi: 'Nishpakshta check: `accuracy_by_group(rows)` jahan rows `(group, actual, predicted)` hain, dict group → accuracy 2 round lautaye, aur `gap(rows)` = sabse achhe aur sabse kharab group accuracy ka antar (2 round). Bada antar matlab model groups se barabar vyavhaar nahi karta.' }, starter: 'from collections import defaultdict\n\ndef accuracy_by_group(rows):\n    pass\n\ndef gap(rows):\n    pass\n',
      test: c`rows = [("urban", 1, 1), ("urban", 0, 0), ("urban", 1, 1), ("urban", 0, 1), ("rural", 1, 0), ("rural", 0, 0), ("rural", 1, 0), ("rural", 0, 0)]
assert accuracy_by_group(rows) == {"urban": 0.75, "rural": 0.5} and gap(rows) == 0.25`, solution: 'from collections import defaultdict\n\ndef accuracy_by_group(rows):\n    hits, totals = defaultdict(int), defaultdict(int)\n    for group, actual, predicted in rows:\n        totals[group] += 1\n        hits[group] += actual == predicted\n    return {g: round(hits[g] / totals[g], 2) for g in totals}\n\ndef gap(rows):\n    acc = accuracy_by_group(rows).values()\n    return round(max(acc) - min(acc), 2)' } },
    { exercise: { task: { en: 'Mini workflow: `study_effect(csv_text)` reads a CSV with columns "hours" and "marks" from text, drops rows with missing values and duplicate rows, fits a straight line with `np.polyfit`, and returns `(rows_used, slope rounded to 1)`.', hi: 'Mini workflow: `study_effect(csv_text)` text se "hours" aur "marks" columns wali CSV padhe, missing values wali aur duplicate rows hataye, `np.polyfit` se seedhi line fit kare, aur `(rows_used, slope 1 round)` lautaye.' }, starter: 'import io\nimport numpy as np\nimport pandas as pd\n\ndef study_effect(csv_text):\n    pass\n',
      test: c`csv = "hours,marks\n1,52\n2,58\n3,65\n4,71\n5,80\n2,\n6,86\n6,86"
assert study_effect(csv) == (6, 6.9) and study_effect("hours,marks\n0,10\n1,20\n2,30") == (3, 10.0)`, solution: 'import io\nimport numpy as np\nimport pandas as pd\n\ndef study_effect(csv_text):\n    df = pd.read_csv(io.StringIO(csv_text)).dropna().drop_duplicates()\n    slope, _ = np.polyfit(df["hours"], df["marks"], 1)\n    return len(df), round(float(slope), 1)' } },
    { exercise: { task: { en: 'Which field? `field_for(question)` returns "data analysis" for questions starting with "what happened"/"how many"/"which region", "machine learning" for "predict"/"classify"/"recommend", "AI" for questions mentioning "image", "speech", "chatbot" or "translate", and "data science" otherwise (check AI words first, then ML words, then analysis openings; case-insensitive).', hi: 'Kaunsa kshetra? `field_for(question)` "what happened"/"how many"/"which region" se shuru sawaalon ke liye "data analysis", "predict"/"classify"/"recommend" ke liye "machine learning", "image", "speech", "chatbot" ya "translate" wale sawaalon ke liye "AI", warna "data science" lautaye (pehle AI shabd, phir ML shabd, phir analysis shuruaat jaancho; case-insensitive).' }, starter: 'def field_for(question):\n    pass\n',
      test: c`assert field_for("How many orders came from Patna last month?") == "data analysis" and field_for("Predict next week's demand") == "machine learning"
assert field_for("Build a chatbot for admissions") == "AI" and field_for("Classify X-ray image as normal or not") == "AI" and field_for("Did the new price change sales?") == "data science"`, solution: 'def field_for(question):\n    q = question.lower()\n    if any(w in q for w in ("image", "speech", "chatbot", "translate")):\n        return "AI"\n    if any(w in q for w in ("predict", "classify", "recommend")):\n        return "machine learning"\n    if q.startswith(("what happened", "how many", "which region")):\n        return "data analysis"\n    return "data science"' } },
  ],
};
