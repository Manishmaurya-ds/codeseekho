// Python for data analysis, data science, machine learning and AI. Original lessons.
// "Common" holds the tools every one of those fields uses; the later sections are field-specific.
// TensorFlow, PyTorch, Hugging Face, OpenCV, Seaborn and LLM APIs can't run in the browser, so they are shown with run: false.
const c = String.raw;

const SALES_CSV = `order_id,date,city,product,category,qty,price
1001,2026-01-03,Delhi,Notebook,Stationery,10,60
1002,2026-01-03,Delhi,Calculator,Electronics,1,950
1003,2026-01-15,Patna,Gel pens,Stationery,2,120
1004,2026-02-01,Hyderabad,Mouse,Electronics,1,699
1005,2026-02-01,Hyderabad,Laptop stand,Accessories,1,1299
1006,2026-02-20,Kochi,Backpack,Accessories,1,1499
1007,2026-03-11,Chandigarh,Notebook,Stationery,5,60
1008,2026-03-11,Chandigarh,Geometry box,Stationery,2,150
1009,2026-04-02,Delhi,Desk lamp,Electronics,1,899
1010,2026-04-18,Patna,Water bottle,Accessories,3,349
1011,2026-05-09,Kolkata,Mouse,Electronics,2,699
1012,2026-05-23,Kochi,Gel pens,Stationery,1,120`;

export const dsCommon = {
  title: { en: 'Data science and AI: the common toolkit', hi: 'Data science aur AI: common toolkit' },
  lessons: [
    {
      id: 'ds-workflow-tools',
      title: { en: 'Data analysis, data science, ML and AI: the map and the tools', hi: 'Data analysis, data science, ML aur AI: naksha aur tools' },
      blocks: [
        { en: `Four related fields, often confused:

| Field | Main question | Typical output | Key tools beyond the common kit |
|---|---|---|---|
| **Data analysis** | What happened, and why? | reports, dashboards, insights for decisions | SQL, Excel, Power BI / Tableau |
| **Data science** | What will happen, what should we do? | statistical studies, experiments, predictive models | statistics, statsmodels, feature engineering |
| **Machine learning** | How can a program **learn** a pattern from examples? | trained models that predict or group | scikit-learn, XGBoost / LightGBM, MLflow |
| **AI / deep learning** | How can computers see, read, speak, reason? | neural networks, chatbots, vision and language systems | PyTorch, TensorFlow/Keras, Hugging Face, LLM APIs, OpenCV |

**Common to all four** (this section): Python, **NumPy** (fast arrays), **pandas** (tables), **Matplotlib** (charts; Seaborn and Plotly on top), **statistics** (SciPy), SQL, and notebooks.

**The shared workflow**: ask a clear question → collect data → **clean** it (often 60–80% of the work) → explore and visualise → model or analyse → communicate the result → (for ML) deploy and monitor.

**Where people work**: **Jupyter notebooks** mix code, output, charts and notes in cells (Shift+Enter runs a cell). Free options: **Google Colab** (with GPUs) and **Kaggle** (also thousands of datasets and competitions). Locally: \`pip install jupyterlab numpy pandas matplotlib seaborn scipy scikit-learn\` or the Anaconda distribution. In this course, NumPy, pandas, Matplotlib, SciPy and scikit-learn run right in your browser.`,
          hi: `Chaar jude hue kshetra, aksar ek doosre se uljhe:

| Kshetra | Mukhya sawaal | Aam output | Common kit ke alawa khaas tools |
|---|---|---|---|
| **Data analysis** | Kya hua, aur kyun? | reports, dashboards, faislon ke liye insights | SQL, Excel, Power BI / Tableau |
| **Data science** | Kya hoga, hume kya karna chahiye? | statistical studies, experiments, predictive models | statistics, statsmodels, feature engineering |
| **Machine learning** | Program examples se pattern kaise **seekhe**? | train kiye models jo predict ya group karein | scikit-learn, XGBoost / LightGBM, MLflow |
| **AI / deep learning** | Computer kaise dekhein, padhein, bolein, sochein? | neural networks, chatbots, vision aur language systems | PyTorch, TensorFlow/Keras, Hugging Face, LLM APIs, OpenCV |

**Chaaron mein common** (ye section): Python, **NumPy** (tez arrays), **pandas** (tables), **Matplotlib** (charts; upar Seaborn aur Plotly), **statistics** (SciPy), SQL, aur notebooks.

**Saajha workflow**: saaf sawaal poochho → data jama karo → use **saaf** karo (aksar 60–80% kaam) → explore aur visualise karo → model ya analysis → result batao → (ML ke liye) deploy aur monitor.

**Log kahan kaam karte hain**: **Jupyter notebooks** cells mein code, output, charts aur notes milate hain (Shift+Enter cell chalata hai). Free vikalp: **Google Colab** (GPUs ke saath) aur **Kaggle** (hazaaron datasets aur competitions bhi). Local: \`pip install jupyterlab numpy pandas matplotlib seaborn scipy scikit-learn\` ya Anaconda distribution. Is course mein NumPy, pandas, Matplotlib, SciPy aur scikit-learn aapke browser mein hi chalte hain.` },
        { code: c`import sys, numpy as np, pandas as pd, matplotlib
print("Python", sys.version.split()[0])
for lib in (np, pd, matplotlib):                     # SciPy and scikit-learn load when a lesson imports them
    print(f"{lib.__name__:<11}", lib.__version__)

# The whole workflow in miniature: question → data → clean → explore → model → answer
import io
csv = "hours,marks\n1,52\n2,58\n3,65\n4,71\n5,80\n2,\n6,86"
df = pd.read_csv(io.StringIO(csv))                 # collect
df = df.dropna()                                   # clean
print(df.describe().round(1))                      # explore
slope, intercept = np.polyfit(df["hours"], df["marks"], 1)   # model
print(f"Each extra hour of study ≈ {slope:.1f} more marks; 7 hours → about {slope * 7 + intercept:.0f}")` },
        { run: false, code: c`# On your computer
python -m venv .venv && source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install jupyterlab numpy pandas matplotlib seaborn scipy scikit-learn
jupyter lab                                              # opens notebooks in the browser

# Handy notebook "magics"
%timeit sum(range(10_000))       # time a line
%matplotlib inline               # show charts under the cell
!pip install plotly              # run a shell command from a cell
df.head()                        # the last expression in a cell is displayed automatically` },
        {
          exercise: {
            task: { en: 'Load the CSV text into a pandas DataFrame with `pd.read_csv(io.StringIO(csv))` and print its number of rows and columns as `rows=… columns=…`.', hi: 'CSV text ko `pd.read_csv(io.StringIO(csv))` se pandas DataFrame mein load karo aur uski rows aur columns `rows=… columns=…` ki tarah print karo.' },
            starter: 'import io\nimport pandas as pd\n\ncsv = "name,city,marks\\nAsha,Delhi,91\\nRavi,Pune,85\\nZoya,Kochi,78\\nOm,Patna,64"\n',
            expect: 'rows=4 columns=3',
            solution: 'import io\nimport pandas as pd\n\ncsv = "name,city,marks\\nAsha,Delhi,91\\nRavi,Pune,85\\nZoya,Kochi,78\\nOm,Patna,64"\ndf = pd.read_csv(io.StringIO(csv))\nrows, cols = df.shape\nprint(f"rows={rows} columns={cols}")',
          },
        },
      ],
    },
    {
      id: 'numpy-deep',
      title: { en: 'NumPy in depth: arrays, broadcasting, linear algebra', hi: 'NumPy gehraai se: arrays, broadcasting, linear algebra' },
      blocks: [
        { en: `*Used in: data analysis, data science, machine learning and AI. Every library in this section is built on NumPy.*

A NumPy **array** (\`ndarray\`) holds many numbers of one type in one block of memory, and maths on it runs in fast C code: **vectorisation**, often 10 to 100 times faster than a Python loop.

- Create: \`np.array([1, 2, 3])\`, \`np.arange(0, 10, 2)\`, \`np.linspace(0, 1, 5)\`, \`np.zeros((2, 3))\`, \`np.ones\`, \`np.full\`, \`np.eye(3)\`; random numbers with \`rng = np.random.default_rng(42)\` then \`rng.integers\`, \`rng.normal\`, \`rng.choice\`.
- Describe: \`.shape\` (rows, columns…), \`.ndim\`, \`.size\`, \`.dtype\` (\`int64\`, \`float64\`, \`bool\`…), \`.astype(float)\`.
- Reshape: \`.reshape(3, 4)\` (\`-1\` means "work it out"), \`.ravel()\`/\`.flatten()\`, \`.T\` (transpose), \`np.newaxis\`.
- Index: \`a[1, 2]\`, slices \`a[:, 0]\` (a column), **boolean masks** \`a[a > 50]\`, **fancy indexing** \`a[[0, 2]]\`. Slices are **views** (changing them changes the original); use \`.copy()\` when you need independence.
- Maths element by element: \`a + b\`, \`a * 2\`, \`a ** 2\`, \`np.sqrt(a)\`, \`np.log\`, \`np.exp\` (ufuncs); aggregates \`sum\`, \`mean\`, \`std\`, \`min\`, \`max\`, \`argmax\`, \`cumsum\`, with \`axis=0\` (down columns) or \`axis=1\` (across rows).
- **Broadcasting**: shapes that differ are stretched automatically when compatible (trailing dimensions equal or 1): a \`(3, 4)\` array minus a \`(4,)\` row subtracts that row from every row.
- Handy: \`np.where(cond, x, y)\`, \`np.clip\`, \`np.unique(return_counts=True)\`, \`np.sort\`/\`argsort\`, \`np.concatenate\`/\`vstack\`/\`hstack\`, \`np.nanmean\` (ignores NaN), \`np.isclose\`.
- **Linear algebra**: \`A @ B\` (matrix multiply), \`np.linalg.inv\`, \`solve\`, \`det\`, \`eig\`, \`norm\`.`,
          hi: `*Kahan use hota hai: data analysis, data science, machine learning aur AI. Is section ki har library NumPy par bani hai.*

NumPy **array** (\`ndarray\`) ek type ke bahut saare numbers memory ke ek block mein rakhta hai, aur uspar ganit tez C code mein chalta hai: **vectorisation**, aksar Python loop se 10 se 100 guna tez.

- Banao: \`np.array([1, 2, 3])\`, \`np.arange(0, 10, 2)\`, \`np.linspace(0, 1, 5)\`, \`np.zeros((2, 3))\`, \`np.ones\`, \`np.full\`, \`np.eye(3)\`; random numbers \`rng = np.random.default_rng(42)\` phir \`rng.integers\`, \`rng.normal\`, \`rng.choice\`.
- Batao: \`.shape\` (rows, columns…), \`.ndim\`, \`.size\`, \`.dtype\` (\`int64\`, \`float64\`, \`bool\`…), \`.astype(float)\`.
- Shape badlo: \`.reshape(3, 4)\` (\`-1\` matlab "khud hisaab lagao"), \`.ravel()\`/\`.flatten()\`, \`.T\` (transpose), \`np.newaxis\`.
- Index: \`a[1, 2]\`, slices \`a[:, 0]\` (ek column), **boolean masks** \`a[a > 50]\`, **fancy indexing** \`a[[0, 2]]\`. Slices **views** hain (unhe badalne se original badalta hai); alag chahiye to \`.copy()\`.
- Har element par ganit: \`a + b\`, \`a * 2\`, \`a ** 2\`, \`np.sqrt(a)\`, \`np.log\`, \`np.exp\` (ufuncs); aggregates \`sum\`, \`mean\`, \`std\`, \`min\`, \`max\`, \`argmax\`, \`cumsum\`, \`axis=0\` (columns neeche) ya \`axis=1\` (rows ke aar-paar) ke saath.
- **Broadcasting**: alag shapes compatible hon (pichhle dimensions barabar ya 1) to apne aap khinch jaate hain: \`(3, 4)\` array mein se \`(4,)\` row ghatao to har row mein se wo row ghat jaati hai.
- Kaam ke: \`np.where(cond, x, y)\`, \`np.clip\`, \`np.unique(return_counts=True)\`, \`np.sort\`/\`argsort\`, \`np.concatenate\`/\`vstack\`/\`hstack\`, \`np.nanmean\` (NaN ignore), \`np.isclose\`.
- **Linear algebra**: \`A @ B\` (matrix multiply), \`np.linalg.inv\`, \`solve\`, \`det\`, \`eig\`, \`norm\`.` },
        { code: c`import numpy as np, time

marks = np.array([[91, 78, 85], [64, 88, 72], [99, 95, 90], [55, 61, 70]])   # 4 students × 3 subjects
print(marks.shape, marks.ndim, marks.size, marks.dtype)
print("student 2:", marks[1], "| maths column:", marks[:, 0], "| last two students, first two subjects:\n", marks[2:, :2])
print("subject averages:", marks.mean(axis=0).round(1), "| student totals:", marks.sum(axis=1))
print("best student index:", marks.sum(axis=1).argmax(), "| scores above 90:", marks[marks > 90])
print("pass/fail:\n", np.where(marks >= 60, "pass", "FAIL"))

curved = np.clip(marks + 5, 0, 100)                 # broadcasting a scalar
centred = marks - marks.mean(axis=0)                # (4,3) - (3,) row: per-subject centring
print(curved[0], centred.round(1)[0])
weights = np.array([0.5, 0.3, 0.2])
print("weighted score:", (marks * weights).sum(axis=1))  # (4,3) * (3,)

a = np.arange(12).reshape(3, 4)
view = a[:, 1]; view[:] = -1                        # a slice is a view
print(a, a.T.shape, a.ravel()[:5])

rng = np.random.default_rng(42)
heights = rng.normal(165, 8, size=1000)
print(round(heights.mean(), 1), round(heights.std(), 1), np.percentile(heights, [25, 50, 75]).round(1))
values, counts = np.unique(rng.integers(1, 7, size=60), return_counts=True)
print(dict(zip(values.tolist(), counts.tolist())))
print(np.nanmean(np.array([1.0, np.nan, 3.0])), np.vstack([[1, 2], [3, 4]]).shape, np.linspace(0, 1, 5))

A = np.array([[2, 1], [1, 3]]); b = np.array([5, 10])
x = np.linalg.solve(A, b)                           # 2x + y = 5, x + 3y = 10
print("solution:", x, "| check:", A @ x, "| det:", round(np.linalg.det(A), 2), "| inverse:\n", np.linalg.inv(A).round(2))

big = np.arange(300_000)
t = time.perf_counter(); sum(i * i for i in range(300_000)); py = time.perf_counter() - t
t = time.perf_counter(); int((big * big).sum()); vec = time.perf_counter() - t
print(f"Python loop {py * 1000:.0f} ms vs NumPy {vec * 1000:.1f} ms")` },
        {
          exercise: {
            task: { en: 'Write `standardise(arr)` that returns z-scores **per column**: subtract each column\'s mean and divide by its standard deviation (use `axis=0` and broadcasting, no loops).', hi: '`standardise(arr)` likho jo **har column** ke z-scores lautaye: har column ka mean ghatao aur uske standard deviation se bhaag do (`axis=0` aur broadcasting, loops nahi).' },
            starter: 'import numpy as np\n\ndef standardise(arr):\n    return arr\n',
            test: 'import numpy as np\nx = np.array([[1.0, 10.0], [2.0, 20.0], [3.0, 60.0]])\nz = standardise(x)\nassert z.shape == x.shape\nassert np.allclose(z.mean(axis=0), 0) and np.allclose(z.std(axis=0), 1)\nassert np.allclose(z[:, 0], [-1.2247449, 0, 1.2247449])',
            solution: 'import numpy as np\n\ndef standardise(arr):\n    return (arr - arr.mean(axis=0)) / arr.std(axis=0)',
          },
        },
      ],
    },
    {
      id: 'pandas-clean',
      title: { en: 'pandas: load, inspect, select and clean data', hi: 'pandas: data load, inspect, select aur saaf karna' },
      blocks: [
        { en: `*Used in: data analysis, data science, machine learning and AI (preparing training data).*

**pandas** gives you the **DataFrame** (a table with named columns and an index) and the **Series** (one column).

**Load**: \`pd.read_csv(path_or_buffer)\`, \`read_excel\`, \`read_json\`, \`read_sql\`, \`read_parquet\`; options like \`sep=\`, \`parse_dates=\`, \`usecols=\`, \`na_values=\`.

**Inspect**: \`df.head()\`, \`tail()\`, \`sample()\`, \`shape\`, \`info()\` (types and missing values), \`describe()\`, \`dtypes\`, \`df["col"].value_counts()\`, \`nunique()\`.

**Select**: \`df["col"]\`, \`df[["a", "b"]]\`; \`df.loc[row_labels, col_labels]\`; \`df.iloc[row_positions, col_positions]\`; boolean filters \`df[df["marks"] > 80]\`, combined with \`&\`, \`|\`, \`~\` (brackets around each condition!), \`.isin([...])\`, \`.between()\`, or \`df.query("marks > 80 and city == 'Delhi'")\`.

**Clean** (most of real-world work):
- column names: \`df.columns = df.columns.str.strip().str.lower()\`, \`rename(columns={...})\`
- text: \`.str.strip()\`, \`.str.title()\`, \`.str.replace(...)\`, \`.str.contains(...)\`
- types: \`astype\`, \`pd.to_numeric(errors="coerce")\` (bad values → NaN), \`pd.to_datetime\`
- missing values: \`isna().sum()\`, \`fillna(value or df["col"].median())\`, \`dropna(subset=[...])\`
- duplicates: \`duplicated()\`, \`drop_duplicates(subset=[...])\`
- new columns: \`df["total"] = df["qty"] * df["price"]\`, \`assign(...)\`, \`map\` (dict lookup), \`apply\` (any function), \`np.where\`, \`pd.cut\` (bins)
- order: \`sort_values(["city", "marks"], ascending=[True, False])\`, \`reset_index(drop=True)\`
- save: \`to_csv("clean.csv", index=False)\`, \`to_excel\`, \`to_json\`.`,
          hi: `*Kahan use hota hai: data analysis, data science, machine learning aur AI (training data taiyaar karna).*

**pandas** **DataFrame** (naam wale columns aur index wali table) aur **Series** (ek column) deta hai.

**Load**: \`pd.read_csv(path_or_buffer)\`, \`read_excel\`, \`read_json\`, \`read_sql\`, \`read_parquet\`; options jaise \`sep=\`, \`parse_dates=\`, \`usecols=\`, \`na_values=\`.

**Dekhna**: \`df.head()\`, \`tail()\`, \`sample()\`, \`shape\`, \`info()\` (types aur missing values), \`describe()\`, \`dtypes\`, \`df["col"].value_counts()\`, \`nunique()\`.

**Chunna**: \`df["col"]\`, \`df[["a", "b"]]\`; \`df.loc[row_labels, col_labels]\`; \`df.iloc[row_positions, col_positions]\`; boolean filters \`df[df["marks"] > 80]\`, \`&\`, \`|\`, \`~\` se jode (har shart ke charon taraf brackets!), \`.isin([...])\`, \`.between()\`, ya \`df.query("marks > 80 and city == 'Delhi'")\`.

**Saaf karna** (asli duniya ka zyaadatar kaam):
- column names: \`df.columns = df.columns.str.strip().str.lower()\`, \`rename(columns={...})\`
- text: \`.str.strip()\`, \`.str.title()\`, \`.str.replace(...)\`, \`.str.contains(...)\`
- types: \`astype\`, \`pd.to_numeric(errors="coerce")\` (galat values → NaN), \`pd.to_datetime\`
- missing values: \`isna().sum()\`, \`fillna(value ya df["col"].median())\`, \`dropna(subset=[...])\`
- duplicates: \`duplicated()\`, \`drop_duplicates(subset=[...])\`
- naye columns: \`df["total"] = df["qty"] * df["price"]\`, \`assign(...)\`, \`map\` (dict lookup), \`apply\` (koi bhi function), \`np.where\`, \`pd.cut\` (bins)
- order: \`sort_values(["city", "marks"], ascending=[True, False])\`, \`reset_index(drop=True)\`
- save: \`to_csv("clean.csv", index=False)\`, \`to_excel\`, \`to_json\`.` },
        { code: c`import io
import numpy as np, pandas as pd

raw = """ Name , City ,Marks,Joined,Fee
asha sharma , delhi ,91,2025-06-01,"₹1,200"
Ravi Kumar,Pune,abc,2025-07-15,"₹1,500"
ZOYA KHAN,kochi,78,,₹900
asha sharma , delhi ,91,2025-06-01,"₹1,200"
Om Prakash,Patna,,2025-09-20,
"""
df = pd.read_csv(io.StringIO(raw))
print(df.shape); print(df.dtypes.to_dict())

df.columns = df.columns.str.strip().str.lower()                 # tidy column names
df["name"] = df["name"].str.strip().str.title()
df["city"] = df["city"].str.strip().str.title()
df["marks"] = pd.to_numeric(df["marks"], errors="coerce")       # "abc" → NaN
df["joined"] = pd.to_datetime(df["joined"])
df["fee"] = pd.to_numeric(df["fee"].str.replace(r"[₹,]", "", regex=True), errors="coerce")
df = df.drop_duplicates().reset_index(drop=True)
print("missing per column:", df.isna().sum().to_dict())
df["marks"] = df["marks"].fillna(df["marks"].median())
df["fee"] = df["fee"].fillna(0)
df["grade"] = pd.cut(df["marks"], bins=[0, 60, 80, 100], labels=["C", "B", "A"])
df["region"] = df["city"].map({"Delhi": "North", "Patna": "East", "Pune": "West", "Kochi": "South"})
df["name_len"] = df["name"].apply(len)
print(df)
df.info()

print(df.loc[df["marks"] >= 80, ["name", "marks"]])
print(df[(df["region"].isin(["North", "South"])) & (df["fee"] > 0)][["name", "city"]])
print(df.query("marks > 70 and fee >= 900")["name"].tolist())
print(df.iloc[0, :2].tolist(), df.sort_values(["grade", "marks"], ascending=[True, False])["name"].tolist())
print(df["city"].value_counts().to_dict(), df[["marks", "fee"]].describe().loc[["mean", "max"]].round(1).to_dict())
print(df.to_csv(index=False).splitlines()[0])` },
        {
          exercise: {
            task: { en: 'Write `clean_prices(series)` that turns text like `"₹1,200"`, `" 950 "` or `"n/a"` into floats (`1200.0`, `950.0`, and `NaN` for anything not a number).', hi: '`clean_prices(series)` likho jo `"₹1,200"`, `" 950 "` ya `"n/a"` jaise text ko floats (`1200.0`, `950.0`, aur jo number nahi uske liye `NaN`) bana de.' },
            starter: 'import pandas as pd\n\ndef clean_prices(series):\n    return series.astype(float)\n',
            test: 'import pandas as pd, math\nout = clean_prices(pd.Series(["₹1,200", " 950 ", "n/a", "₹75"]))\nassert out.iloc[0] == 1200.0 and out.iloc[1] == 950.0 and out.iloc[3] == 75.0\nassert math.isnan(out.iloc[2])',
            solution: 'import pandas as pd\n\ndef clean_prices(series):\n    cleaned = series.astype(str).str.replace(r"[₹,\\s]", "", regex=True)\n    return pd.to_numeric(cleaned, errors="coerce").astype(float)',
          },
        },
      ],
    },
    {
      id: 'pandas-analysis',
      title: { en: 'pandas analysis: groupby, merge, pivot, time series, SQL', hi: 'pandas analysis: groupby, merge, pivot, time series, SQL' },
      blocks: [
        { en: `*Used in: data analysis and data science daily; also for preparing ML features.*

**Group and summarise**: \`df.groupby("city")["revenue"].sum()\`; several at once with named aggregation: \`.agg(orders=("order_id", "count"), revenue=("revenue", "sum"), avg_qty=("qty", "mean"))\`. \`transform\` returns a value per original row (e.g. each order's share of its city's revenue).

**Combine tables**: \`pd.merge(orders, customers, on="customer_id", how="left")\` works like a SQL join (\`inner\`, \`left\`, \`right\`, \`outer\`); \`pd.concat([df1, df2])\` stacks tables.

**Reshape**: \`pivot_table(index="city", columns="category", values="revenue", aggfunc="sum", fill_value=0)\` (an Excel pivot), \`pd.crosstab\` (counts of combinations), \`melt\` (wide → long), \`stack\`/\`unstack\`.

**Time series**: parse dates with \`pd.to_datetime\`, use \`.dt.year\`, \`.dt.month\`, \`.dt.day_name()\`, \`.dt.to_period("M")\`; set a DatetimeIndex and \`resample("ME")\` (month end), \`"W"\`, \`"D"\`; \`rolling(3).mean()\` for moving averages, \`pct_change()\` for growth, \`shift()\` for previous values.

**SQL meets pandas**: \`pd.read_sql_query(sql, connection)\` runs SQL and returns a DataFrame; \`df.to_sql("table", connection)\` writes one. Many analysts filter and join in SQL, then finish in pandas.`,
          hi: `*Kahan use hota hai: data analysis aur data science mein roz; ML features taiyaar karne mein bhi.*

**Group aur saar**: \`df.groupby("city")["revenue"].sum()\`; named aggregation se ek saath kai: \`.agg(orders=("order_id", "count"), revenue=("revenue", "sum"), avg_qty=("qty", "mean"))\`. \`transform\` har asli row ke liye value lautata hai (jaise har order ka apne city ki revenue mein hissa).

**Tables jodna**: \`pd.merge(orders, customers, on="customer_id", how="left")\` SQL join ki tarah chalta hai (\`inner\`, \`left\`, \`right\`, \`outer\`); \`pd.concat([df1, df2])\` tables ko upar-neeche jodta hai.

**Shape badalna**: \`pivot_table(index="city", columns="category", values="revenue", aggfunc="sum", fill_value=0)\` (Excel pivot), \`pd.crosstab\` (combinations ki ginti), \`melt\` (chauda → lamba), \`stack\`/\`unstack\`.

**Time series**: \`pd.to_datetime\` se dates parse karo, \`.dt.year\`, \`.dt.month\`, \`.dt.day_name()\`, \`.dt.to_period("M")\` use karo; DatetimeIndex set karke \`resample("ME")\` (mahine ka ant), \`"W"\`, \`"D"\`; moving averages ke liye \`rolling(3).mean()\`, growth ke liye \`pct_change()\`, pichhli values ke liye \`shift()\`.

**SQL aur pandas saath**: \`pd.read_sql_query(sql, connection)\` SQL chala kar DataFrame lautata hai; \`df.to_sql("table", connection)\` likhta hai. Kai analysts SQL mein filter aur join karte hain, phir pandas mein khatam.` },
        { code: c`import io, sqlite3
import pandas as pd

orders = pd.read_csv(io.StringIO("""${SALES_CSV}"""), parse_dates=["date"])
orders["revenue"] = orders["qty"] * orders["price"]

by_city = (orders.groupby("city")
           .agg(orders=("order_id", "count"), revenue=("revenue", "sum"), avg_order=("revenue", "mean"))
           .sort_values("revenue", ascending=False))
print(by_city.round(0))
orders["share_of_city"] = (orders["revenue"] / orders.groupby("city")["revenue"].transform("sum")).round(2)
print(orders[["city", "product", "revenue", "share_of_city"]].head(4))

regions = pd.DataFrame({"city": ["Delhi", "Patna", "Hyderabad", "Kochi", "Chandigarh", "Kolkata"],
                        "region": ["North", "East", "South", "South", "North", "East"]})
full = orders.merge(regions, on="city", how="left")
print(full.pivot_table(index="region", columns="category", values="revenue", aggfunc="sum", fill_value=0))
print(pd.crosstab(full["region"], full["category"]))

monthly = orders.set_index("date")["revenue"].resample("ME").sum()
report = pd.DataFrame({"revenue": monthly, "growth_%": (monthly.pct_change() * 100).round(1),
                       "rolling_3m": monthly.rolling(3).mean().round(0)})
report.index = report.index.strftime("%Y-%m")
print(report)
print(orders["date"].dt.day_name().value_counts().to_dict())

wide = pd.DataFrame({"student": ["Asha", "Ravi"], "maths": [91, 78], "science": [88, 85]})
print(wide.melt(id_vars="student", var_name="subject", value_name="marks"))

conn = sqlite3.connect(":memory:")
orders.to_sql("orders", conn, index=False)
print(pd.read_sql_query("SELECT category, SUM(revenue) AS revenue FROM orders GROUP BY category ORDER BY revenue DESC", conn))` },
        {
          exercise: {
            task: { en: 'Write `monthly_revenue(df)` for a DataFrame with `date` (datetime), `qty` and `price` columns. Return a Series of total revenue (`qty * price`) indexed by month strings like `"2026-01"`, in month order.', hi: '`date` (datetime), `qty` aur `price` columns wali DataFrame ke liye `monthly_revenue(df)` likho. Kul revenue (`qty * price`) ki Series lautao jiska index `"2026-01"` jaisi month strings hon, mahine ke order mein.' },
            starter: 'import pandas as pd\n\ndef monthly_revenue(df):\n    return df["qty"] * df["price"]\n',
            test: 'import pandas as pd\ndf = pd.DataFrame({"date": pd.to_datetime(["2026-01-05", "2026-02-01", "2026-01-20", "2026-03-03"]), "qty": [2, 1, 3, 1], "price": [100, 500, 50, 20]})\nout = monthly_revenue(df)\nassert list(out.index) == ["2026-01", "2026-02", "2026-03"]\nassert [int(v) for v in out.values] == [350, 500, 20]',
            solution: 'import pandas as pd\n\ndef monthly_revenue(df):\n    revenue = df["qty"] * df["price"]\n    return revenue.groupby(df["date"].dt.strftime("%Y-%m")).sum().sort_index()',
          },
        },
      ],
    },
    {
      id: 'visualization',
      title: { en: 'Visualisation: Matplotlib in depth, pandas plots, Seaborn and Plotly', hi: 'Visualisation: Matplotlib gehraai se, pandas plots, Seaborn aur Plotly' },
      blocks: [
        { en: `*Used in: every field: exploring data, explaining results, checking models.*

**Choose the chart by the question**:

| Question | Chart |
|---|---|
| How does it change over time? | line |
| How do categories compare? | bar (horizontal \`barh\` for long names) |
| How are values distributed? | histogram, box plot |
| Are two variables related? | scatter (colour or size for a third) |
| Parts of a whole (few parts) | pie or donut; usually a bar is clearer |
| Many variables at once | heatmap of correlations, pair plot |

**Matplotlib's model**: a **Figure** holds one or more **Axes** (plots). The clear way: \`fig, axes = plt.subplots(rows, cols, figsize=(w, h))\`, then call methods on each axes: \`ax.plot\`, \`ax.bar\`, \`ax.barh\`, \`ax.scatter\`, \`ax.hist\`, \`ax.boxplot\`, \`ax.pie\`, \`ax.imshow\`, then \`ax.set_title\`, \`set_xlabel\`, \`legend\`, \`grid\`, \`annotate\`. Finish with \`fig.tight_layout()\` and \`fig.savefig("chart.png", dpi=150)\`.

**pandas plots** wrap Matplotlib: \`df.plot(x="month", y="revenue")\`, \`df["city"].value_counts().plot.bar()\`. **Seaborn** adds beautiful statistical charts in one line (\`sns.boxplot\`, \`sns.heatmap\`, \`sns.pairplot\`), and **Plotly** makes interactive charts for the web.`,
          hi: `*Kahan use hota hai: har kshetra mein: data explore karna, results samjhana, models check karna.*

**Sawaal ke hisaab se chart chuno**:

| Sawaal | Chart |
|---|---|
| Samay ke saath kaise badalta hai? | line |
| Categories kaise compare hoti hain? | bar (lambe naamon ke liye horizontal \`barh\`) |
| Values kaise faili hain? | histogram, box plot |
| Kya do variables jude hain? | scatter (teesre ke liye rang ya size) |
| Poore ke hisse (kam hisse) | pie ya donut; aam taur par bar zyada saaf |
| Ek saath kai variables | correlations ka heatmap, pair plot |

**Matplotlib ka model**: **Figure** ek ya zyada **Axes** (plots) rakhta hai. Saaf tareeka: \`fig, axes = plt.subplots(rows, cols, figsize=(w, h))\`, phir har axes par methods: \`ax.plot\`, \`ax.bar\`, \`ax.barh\`, \`ax.scatter\`, \`ax.hist\`, \`ax.boxplot\`, \`ax.pie\`, \`ax.imshow\`, phir \`ax.set_title\`, \`set_xlabel\`, \`legend\`, \`grid\`, \`annotate\`. Ant mein \`fig.tight_layout()\` aur \`fig.savefig("chart.png", dpi=150)\`.

**pandas plots** Matplotlib ko lapet-te hain: \`df.plot(x="month", y="revenue")\`, \`df["city"].value_counts().plot.bar()\`. **Seaborn** ek line mein sundar statistical charts jodta hai (\`sns.boxplot\`, \`sns.heatmap\`, \`sns.pairplot\`), aur **Plotly** web ke liye interactive charts banata hai.` },
        { code: c`import numpy as np, pandas as pd, matplotlib.pyplot as plt

rng = np.random.default_rng(7)
months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
online = np.array([42, 48, 55, 61, 70, 82]); store = np.array([60, 58, 63, 59, 64, 66])
hours = rng.uniform(1, 8, 60); marks = 45 + 6 * hours + rng.normal(0, 6, 60)

fig, axes = plt.subplots(2, 3, figsize=(12, 7))
ax = axes[0, 0]
ax.plot(months, online, marker="o", label="Online"); ax.plot(months, store, marker="s", label="Store")
ax.set_title("Sales (₹ thousand)"); ax.legend(); ax.grid(alpha=.3)
ax.annotate("best month", xy=(5, 82), xytext=(2.5, 78), arrowprops={"arrowstyle": "->"})

ax = axes[0, 1]
cities = ["Delhi", "Pune", "Kochi", "Patna"]; revenue = [3.2, 2.1, 1.7, 1.2]
bars = ax.barh(cities, revenue, color="#2E86DE"); ax.bar_label(bars, fmt="%.1f L"); ax.set_title("Revenue by city"); ax.invert_yaxis()

ax = axes[0, 2]
ax.scatter(hours, marks, c=marks, cmap="viridis", s=25)
slope, intercept = np.polyfit(hours, marks, 1)
ax.plot([1, 8], [slope + intercept, slope * 8 + intercept], color="crimson")
ax.set(title="Study hours vs marks", xlabel="hours", ylabel="marks")

axes[1, 0].hist(marks, bins=12, color="#7B4FE0", edgecolor="white"); axes[1, 0].set_title("Marks distribution")
axes[1, 1].boxplot([online, store])
axes[1, 1].set_xticks([1, 2], ["Online", "Store"]); axes[1, 1].set_title("Spread of monthly sales")
axes[1, 2].pie([45, 30, 25], labels=["Stationery", "Electronics", "Accessories"], autopct="%1.0f%%", wedgeprops={"width": 0.45})
axes[1, 2].set_title("Category share")
fig.suptitle("Six chart types in one figure", fontsize=14, fontweight="bold")
fig.tight_layout()
plt.show()

df = pd.DataFrame({"month": months, "online": online, "store": store}).set_index("month")
df.plot(kind="bar", figsize=(6, 3), title="pandas .plot() wraps Matplotlib", rot=0)
plt.show()

corr = pd.DataFrame({"hours": hours, "marks": marks, "sleep": rng.uniform(5, 9, 60)}).corr()
fig, ax = plt.subplots(figsize=(4, 3))
im = ax.imshow(corr, cmap="coolwarm", vmin=-1, vmax=1)
ax.set_xticks(range(3), corr.columns); ax.set_yticks(range(3), corr.columns)
for i in range(3):
    for j in range(3):
        ax.text(j, i, f"{corr.iloc[i, j]:.2f}", ha="center", va="center")
fig.colorbar(im); ax.set_title("Correlation heatmap"); plt.show()` },
        { run: false, code: c`# Seaborn (pip install seaborn): statistical charts in one line
import seaborn as sns
tips = sns.load_dataset("tips")
sns.set_theme(style="whitegrid")
sns.boxplot(data=tips, x="day", y="total_bill", hue="sex")
sns.histplot(data=tips, x="tip", kde=True)
sns.scatterplot(data=tips, x="total_bill", y="tip", hue="time", size="size")
sns.heatmap(tips.select_dtypes("number").corr(), annot=True, cmap="coolwarm")
sns.pairplot(tips, hue="smoker")

# Plotly (pip install plotly): interactive charts for dashboards and the web
import plotly.express as px
fig = px.line(df, x="month", y="online", title="Online sales", markers=True)
fig.show()
fig.write_html("sales.html")` },
        {
          exercise: {
            task: { en: 'Make one figure with **two** side-by-side axes: a bar chart titled `Sales` and a line chart titled `Trend` (any data). Use `plt.subplots(1, 2)`.', hi: '**Do** agal-bagal axes wala ek figure banao: `Sales` title wala bar chart aur `Trend` title wala line chart (koi bhi data). `plt.subplots(1, 2)` use karo.' },
            starter: 'import matplotlib.pyplot as plt\n\nplt.plot([1, 2, 3])\n',
            test: 'import matplotlib.pyplot as plt\nfig = plt.gcf()\naxes = fig.axes\nassert len(axes) == 2, "need two axes"\nassert axes[0].get_title() == "Sales" and len(axes[0].patches) > 0, "first axes: a bar chart titled Sales"\nassert axes[1].get_title() == "Trend" and len(axes[1].lines) > 0, "second axes: a line chart titled Trend"',
            solution: 'import matplotlib.pyplot as plt\n\nfig, (left, right) = plt.subplots(1, 2, figsize=(8, 3))\nleft.bar(["Mon", "Tue", "Wed"], [12, 18, 9])\nleft.set_title("Sales")\nright.plot([1, 2, 3, 4], [5, 7, 6, 9], marker="o")\nright.set_title("Trend")\nplt.show()',
          },
        },
      ],
    },
    {
      id: 'statistics-scipy',
      title: { en: 'Statistics for data work: distributions, correlation, hypothesis tests', hi: 'Data ke kaam ke liye statistics: distributions, correlation, hypothesis tests' },
      blocks: [
        { en: `*Used in: data science and analysis (to trust conclusions) and ML (to understand data and evaluate models).*

**Describe**: centre (\`mean\`, \`median\`; median resists outliers), spread (\`std\`, variance, range, **IQR** = Q3 − Q1), shape (skew). A common outlier rule: below Q1 − 1.5×IQR or above Q3 + 1.5×IQR.

**Distributions** (\`scipy.stats\`): the **normal** bell curve \`norm(mean, sd)\` with \`.pdf\`, \`.cdf\` (probability below a value), \`.ppf\` (value for a percentile); **binomial** (successes in n tries), **Poisson** (events per interval), uniform. The **central limit theorem**: averages of many samples are roughly normal whatever the original shape, which is why so many tests work.

**Relationships**: Pearson correlation \`r\` (linear, −1 to 1), Spearman (ranks, monotonic). **Correlation is not causation**: ice-cream sales and drownings both rise in summer.

**Hypothesis testing**: assume "no difference" (the null hypothesis), then ask how surprising your data would be if that were true. That surprise is the **p-value**. If p < 0.05 (a common threshold), call the difference **statistically significant**. Tests: \`ttest_ind\` (two group means: an A/B test), \`ttest_rel\` (before/after on the same people), \`chi2_contingency\` (are two categories related?), \`pearsonr\`. Always also report the **effect size**: a tiny difference can be "significant" with huge samples. A **confidence interval** gives a plausible range for the true value.`,
          hi: `*Kahan use hota hai: data science aur analysis (nateejon par bharosa karne ke liye) aur ML (data samajhne aur models jaanchne ke liye).*

**Batana**: beech (\`mean\`, \`median\`; median outliers se nahi hilta), phailaav (\`std\`, variance, range, **IQR** = Q3 − Q1), shape (skew). Aam outlier niyam: Q1 − 1.5×IQR se neeche ya Q3 + 1.5×IQR se upar.

**Distributions** (\`scipy.stats\`): **normal** bell curve \`norm(mean, sd)\` jisme \`.pdf\`, \`.cdf\` (kisi value se neeche ki sambhaavna), \`.ppf\` (percentile ki value); **binomial** (n koshishon mein safaltaayein), **Poisson** (har interval mein ghatnayein), uniform. **Central limit theorem**: kai samples ke averages lagbhag normal hote hain chahe asli shape kuch bhi ho, isiliye itne saare tests chalte hain.

**Rishte**: Pearson correlation \`r\` (seedha, −1 se 1), Spearman (ranks, monotonic). **Correlation causation nahi hai**: garmi mein ice-cream ki bikri aur doobne ki ghatnayein dono badhti hain.

**Hypothesis testing**: maano "koi farak nahi" (null hypothesis), phir poochho ki agar ye sach ho to aapka data kitna hairaan karne wala hoga. Wahi hairaani **p-value** hai. Agar p < 0.05 (aam seema), to farak ko **statistically significant** kaho. Tests: \`ttest_ind\` (do groups ke means: A/B test), \`ttest_rel\` (same logon par pehle/baad), \`chi2_contingency\` (kya do categories judi hain?), \`pearsonr\`. Hamesha **effect size** bhi batao: bahut bade samples mein chhota sa farak bhi "significant" ho sakta hai. **Confidence interval** asli value ki sambhav range deta hai.` },
        { code: c`import numpy as np
from scipy import stats

rng = np.random.default_rng(1)
salaries = np.append(rng.normal(55_000, 8_000, 200), [250_000, 300_000])   # two outliers
q1, med, q3 = np.percentile(salaries, [25, 50, 75]); iqr = q3 - q1
outliers = salaries[(salaries < q1 - 1.5 * iqr) | (salaries > q3 + 1.5 * iqr)]
print(f"mean {salaries.mean():,.0f} vs median {med:,.0f}; IQR {iqr:,.0f}; outliers: {np.sort(outliers).round(-3)}")
print("skew:", round(stats.skew(salaries), 2))

heights = stats.norm(loc=165, scale=8)
print(f"P(height < 150) = {heights.cdf(150):.3f}; 90th percentile = {heights.ppf(0.9):.1f} cm")
print(f"P(exactly 7 heads in 10 tosses) = {stats.binom.pmf(7, 10, 0.5):.3f}; P(≥ 7) = {stats.binom.sf(6, 10, 0.5):.3f}")
print(f"Poisson: P(0 calls in a minute | avg 2) = {stats.poisson.pmf(0, 2):.3f}")

skewed = rng.exponential(10, 100_000)
means = rng.choice(skewed, size=(2_000, 50)).mean(axis=1)
print(f"CLT: data skew {stats.skew(skewed):.2f}, sample-means skew {stats.skew(means):.2f} (close to 0 = bell shaped)")

hours = rng.uniform(1, 8, 80); marks = 45 + 6 * hours + rng.normal(0, 8, 80)
r, p = stats.pearsonr(hours, marks); rho, _ = stats.spearmanr(hours, marks)
print(f"Pearson r = {r:.2f} (p = {p:.1e}), Spearman ρ = {rho:.2f}")

old_page = rng.normal(3.1, 1.0, 400)        # minutes on page, design A
new_page = rng.normal(3.35, 1.0, 400)       # design B
t, p = stats.ttest_ind(new_page, old_page)
diff = new_page.mean() - old_page.mean()
se = np.sqrt(new_page.var(ddof=1) / 400 + old_page.var(ddof=1) / 400)
print(f"A/B test: difference {diff:.2f} min, t = {t:.2f}, p = {p:.4f} → {'significant' if p < 0.05 else 'not significant'}")
print(f"95% confidence interval for the difference: {diff - 1.96 * se:.2f} to {diff + 1.96 * se:.2f} min")

table = np.array([[120, 80], [90, 110]])    # rows: city/village, columns: prefers phone/laptop
chi2, p, dof, _ = stats.chi2_contingency(table)
print(f"chi-square p = {p:.4f}: device preference {'depends' if p < 0.05 else 'does not depend'} on location")` },
        {
          exercise: {
            task: { en: 'Write `is_significant(a, b, alpha=0.05)` that runs an independent two-sample t-test (`scipy.stats.ttest_ind`) and returns `True` if the p-value is below `alpha`.', hi: '`is_significant(a, b, alpha=0.05)` likho jo independent two-sample t-test (`scipy.stats.ttest_ind`) chalaye aur p-value `alpha` se kam ho to `True` lautaye.' },
            starter: 'from scipy import stats\n\ndef is_significant(a, b, alpha=0.05):\n    return a != b\n',
            test: 'import numpy as np\nrng = np.random.default_rng(0)\nx = rng.normal(10, 1, 200)\ny = rng.normal(11, 1, 200)\nz = rng.normal(10, 1, 200)\nassert is_significant(x, y)\nassert not is_significant(x, z)\nassert not is_significant([1, 2, 3, 4], [1, 2, 3, 5])',
            solution: 'from scipy import stats\n\ndef is_significant(a, b, alpha=0.05):\n    return bool(stats.ttest_ind(a, b).pvalue < alpha)',
          },
        },
      ],
    },
  ],
};

export const dsAnalysis = {
  title: { en: 'Data analysis', hi: 'Data analysis' },
  lessons: [
    {
      id: 'data-analysis-project',
      title: { en: 'Project: a complete sales analysis from messy data to insights', hi: 'Project: gande data se insights tak poora sales analysis' },
      blocks: [
        { en: `A data analyst turns raw data into **decisions**. This project walks the full path on a small shop's sales: the same steps scale to millions of rows.

1. **Question**: Which cities and products drive revenue? Is the business growing? What should we stock more of?
2. **Load and check**: shape, types, missing values, duplicates, impossible values.
3. **Clean**: fix types, standardise text, remove duplicates, handle missing values, drop invalid rows. Write down every decision.
4. **Enrich**: compute revenue, month, order value bands.
5. **Analyse**: totals, rankings, trends, shares, averages (KPIs such as revenue, number of orders, **average order value**).
6. **Visualise** the 2–3 charts that answer the question.
7. **Communicate**: short, specific insights with numbers, and a recommendation.

Tools analysts also use: **SQL** to pull and pre-aggregate data, **Excel** for quick checks and sharing, **Power BI / Tableau / Looker Studio** for interactive dashboards. pandas \`to_excel\` and \`to_csv\` hand results to them.`,
          hi: `Data analyst kachche data ko **faislon** mein badalta hai. Ye project ek chhoti dukaan ki sales par poora raasta chalta hai: yahi kadam lakhon rows tak chalte hain.

1. **Sawaal**: Kaunse cities aur products revenue laate hain? Kya business badh raha hai? Kya zyada stock karna chahiye?
2. **Load aur check**: shape, types, missing values, duplicates, asambhav values.
3. **Saaf karo**: types theek, text ek jaisa, duplicates hatao, missing values sambhalo, galat rows hatao. Har faisla likho.
4. **Badhao**: revenue, mahina, order value bands nikalo.
5. **Analyse**: totals, ranking, trends, hisse, averages (KPIs jaise revenue, orders ki ginti, **average order value**).
6. **Visualise**: wo 2–3 charts jo sawaal ka jawab dein.
7. **Batao**: numbers ke saath chhote, sateek insights, aur ek salaah.

Analysts ke aur tools: data nikalne aur pehle se jodne ke liye **SQL**, jaldi check aur share ke liye **Excel**, interactive dashboards ke liye **Power BI / Tableau / Looker Studio**. pandas ka \`to_excel\` aur \`to_csv\` results unhe dete hain.` },
        { code: c`import io
import numpy as np, pandas as pd, matplotlib.pyplot as plt

messy = """${SALES_CSV}
1012,2026-05-23,Kochi,Gel pens,Stationery,1,120
1013,2026-05-30, delhi ,Notebook,Stationery,-3,60
1014,2026-06-02,Pune,Backpack,Accessories,1,
1015,2026-06-02,Pune,Mouse,electronics,2,699
1016,2026-06-15,Delhi,Calculator,Electronics,1,950"""

# 2. Load and check
df = pd.read_csv(io.StringIO(messy), parse_dates=["date"])
print("raw shape:", df.shape, "| duplicates:", df.duplicated().sum(), "| missing:", df.isna().sum()[lambda s: s > 0].to_dict(),
      "| negative qty:", (df["qty"] < 0).sum())

# 3. Clean (each decision noted)
df = df.drop_duplicates()                                   # exact duplicate order
df["city"] = df["city"].str.strip().str.title()             # " delhi " → "Delhi"
df["category"] = df["category"].str.strip().str.title()     # "electronics" → "Electronics"
df = df[df["qty"] > 0]                                      # impossible negative quantity
df["price"] = df["price"].fillna(df.groupby("product")["price"].transform("median"))   # fill from same product
df = df.dropna(subset=["price"])
print("clean shape:", df.shape)

# 4. Enrich
df["revenue"] = df["qty"] * df["price"]
df["month"] = df["date"].dt.strftime("%Y-%m")

# 5. Analyse
kpis = {"revenue": int(df["revenue"].sum()), "orders": len(df), "avg_order_value": int(round(df["revenue"].mean()))}
print("KPIs:", kpis)
city = df.groupby("city")["revenue"].sum().sort_values(ascending=False)
product = df.groupby("product").agg(units=("qty", "sum"), revenue=("revenue", "sum")).sort_values("revenue", ascending=False)
monthly = df.groupby("month")["revenue"].sum()
share = (df.groupby("category")["revenue"].sum() / df["revenue"].sum() * 100).round(1)
print(city.head(3).to_dict()); print(product.head(3)); print(share.to_dict())

# 6. Visualise
fig, axes = plt.subplots(1, 3, figsize=(13, 3.5))
city.plot.barh(ax=axes[0], color="#2E86DE", title="Revenue by city (₹)").invert_yaxis()
monthly.plot(ax=axes[1], marker="o", title="Monthly revenue (₹)", color="#7B4FE0"); axes[1].grid(alpha=.3)
share.plot.pie(ax=axes[2], autopct="%1.0f%%", title="Category share", ylabel="")
fig.tight_layout(); plt.show()

# 7. Communicate
best_month, worst_month = monthly.idxmax(), monthly.idxmin()
print(f"""
INSIGHTS
• {city.index[0]} brings the most revenue (₹{city.iloc[0]:,.0f}, {city.iloc[0] / kpis['revenue']:.0%} of the total).
• {share.idxmax()} is {share.max():.0f}% of revenue; {product.index[0]} is the top product (₹{product['revenue'].iloc[0]:,.0f}).
• Best month {best_month} (₹{monthly.max():,.0f}); weakest {worst_month} (₹{monthly.min():,.0f}).
• Average order value is ₹{kpis['avg_order_value']:,}.
RECOMMENDATION: keep {product.index[0]} and other {share.idxmax().lower()} items well stocked, and
test a promotion in {city.index[-1]}, the smallest market.""")` },
        { run: false, code: c`# Hand results to Excel / BI tools (on your computer)
with pd.ExcelWriter("sales_report.xlsx") as xl:
    df.to_excel(xl, sheet_name="clean_data", index=False)
    city.to_frame("revenue").to_excel(xl, sheet_name="by_city")
    product.to_excel(xl, sheet_name="by_product")
df.to_csv("clean_sales.csv", index=False)          # import into Power BI / Tableau / Looker Studio` },
        {
          exercise: {
            task: { en: 'Write `top_city(df)` for a DataFrame with `city`, `qty` and `price` columns. Clean city names (strip spaces, title case), ignore rows with `qty <= 0`, and return the city with the highest total revenue (`qty * price`).', hi: '`city`, `qty` aur `price` columns wali DataFrame ke liye `top_city(df)` likho. City names saaf karo (spaces hatao, title case), `qty <= 0` wali rows ignore karo, aur sabse zyada kul revenue (`qty * price`) wala city lautao.' },
            starter: 'import pandas as pd\n\ndef top_city(df):\n    return df["city"].iloc[0]\n',
            test: 'import pandas as pd\ndf = pd.DataFrame({"city": ["Delhi", " pune", "Pune ", "delhi", "Kochi"], "qty": [1, 2, 3, -10, 1], "price": [100, 50, 50, 1000, 240]})\nassert top_city(df) == "Pune"\ndf2 = pd.DataFrame({"city": ["a", "b"], "qty": [1, 1], "price": [5, 9]})\nassert top_city(df2) == "B"',
            solution: 'import pandas as pd\n\ndef top_city(df):\n    d = df.copy()\n    d["city"] = d["city"].str.strip().str.title()\n    d = d[d["qty"] > 0]\n    revenue = (d["qty"] * d["price"]).groupby(d["city"]).sum()\n    return revenue.idxmax()',
          },
        },
      ],
    },
  ],
};

export const dsML = {
  title: { en: 'Machine learning', hi: 'Machine learning' },
  lessons: [
    {
      id: 'ml-basics-sklearn',
      title: { en: 'Machine learning basics with scikit-learn: regression and classification', hi: 'scikit-learn se machine learning basics: regression aur classification' },
      blocks: [
        { en: `**Machine learning** builds a model from **examples** instead of hand-written rules.

| Type | Learns from | Predicts | Examples |
|---|---|---|---|
| **Supervised: regression** | inputs + known numeric answers | a number | house price, marks, demand |
| **Supervised: classification** | inputs + known labels | a category | spam or not, disease, flower species |
| **Unsupervised: clustering** | inputs only | groups | customer segments |
| Reinforcement learning | rewards from actions | the best action | games, robots |

**Vocabulary**: **features** \`X\` (input columns), **target** \`y\` (the answer), **training** (fitting the model), **prediction**. Always hold back a **test set** the model never sees during training (\`train_test_split\`) to measure honest performance. **Overfitting** = memorising the training data and failing on new data; **underfitting** = too simple to capture the pattern.

**scikit-learn's API is the same for every model**: create it, \`model.fit(X_train, y_train)\`, \`model.predict(X_test)\`, \`model.score(X_test, y_test)\`.

**Metrics**: for regression, MAE (average error in the target's units), RMSE (punishes big errors), R² (share of variation explained, 1 is perfect); for classification, **accuracy** and the **confusion matrix** (which classes get mixed up).`,
          hi: `**Machine learning** haath se likhe niyamon ki jagah **examples** se model banata hai.

| Prakaar | Kisse seekhta hai | Kya predict karta hai | Examples |
|---|---|---|---|
| **Supervised: regression** | inputs + jaane hue number jawab | ek number | ghar ki keemat, marks, demand |
| **Supervised: classification** | inputs + jaane hue labels | ek category | spam ya nahi, bimari, phool ki prajati |
| **Unsupervised: clustering** | sirf inputs | groups | customer segments |
| Reinforcement learning | actions ke inaam | sabse accha action | games, robots |

**Shabdavali**: **features** \`X\` (input columns), **target** \`y\` (jawab), **training** (model fit karna), **prediction**. Hamesha ek **test set** alag rakho jise model training mein kabhi na dekhe (\`train_test_split\`), taaki imaandaar performance naap sako. **Overfitting** = training data ratt lena aur naye data par fail hona; **underfitting** = pattern pakadne ke liye bahut saada.

**scikit-learn ka API har model ke liye same hai**: banao, \`model.fit(X_train, y_train)\`, \`model.predict(X_test)\`, \`model.score(X_test, y_test)\`.

**Metrics**: regression ke liye MAE (target ki units mein average galti), RMSE (badi galtiyon ko zyada saza), R² (kitna badlaav samjhaya, 1 perfect); classification ke liye **accuracy** aur **confusion matrix** (kaunsi classes mil jaati hain).` },
        { code: c`import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

rng = np.random.default_rng(3)
hours = rng.uniform(0, 10, 120)
sleep = rng.uniform(4, 9, 120)
marks = 30 + 5.5 * hours + 2.5 * sleep + rng.normal(0, 5, 120)
X = np.column_stack([hours, sleep]); y = marks

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)
model = LinearRegression().fit(X_train, y_train)
pred = model.predict(X_test)
print("learnt: marks ≈ {:.1f} + {:.2f}×hours + {:.2f}×sleep".format(model.intercept_, *model.coef_))
print(f"MAE {mean_absolute_error(y_test, pred):.1f} marks | RMSE {np.sqrt(mean_squared_error(y_test, pred)):.1f} | R² {r2_score(y_test, pred):.3f}")
print("prediction for 6 hours study, 8 hours sleep:", round(float(model.predict([[6, 8]])[0]), 1))

# A too-flexible model overfits: perfect on training data, worse on new data
from sklearn.tree import DecisionTreeRegressor
deep = DecisionTreeRegressor(random_state=0).fit(X_train, y_train)
shallow = DecisionTreeRegressor(max_depth=3, random_state=0).fit(X_train, y_train)
for name, m in [("deep tree", deep), ("depth-3 tree", shallow), ("linear", model)]:
    print(f"{name:<13} train R² {m.score(X_train, y_train):.2f}  test R² {m.score(X_test, y_test):.2f}")` },
        { code: c`import pandas as pd
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.tree import DecisionTreeClassifier, export_text
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix

iris = load_iris(as_frame=True)
X, y = iris.data, iris.target
print(X.shape, iris.target_names.tolist(), X.head(3).to_dict("list"))
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42, stratify=y)

for model in (KNeighborsClassifier(n_neighbors=5), DecisionTreeClassifier(max_depth=3, random_state=0), LogisticRegression(max_iter=500)):
    model.fit(X_train, y_train)
    print(f"{type(model).__name__:<24} accuracy {accuracy_score(y_test, model.predict(X_test)):.3f}")

tree = DecisionTreeClassifier(max_depth=2, random_state=0).fit(X_train, y_train)
print(export_text(tree, feature_names=list(X.columns)))
print("confusion matrix (rows = true, columns = predicted):")
print(confusion_matrix(y_test, tree.predict(X_test)))
new_flower = pd.DataFrame([[5.9, 3.0, 5.1, 1.8]], columns=X.columns)
print("this flower is probably:", iris.target_names[tree.predict(new_flower)[0]])` },
        {
          exercise: {
            task: { en: 'Write `predict_marks(hours_list, marks_list, new_hours)` that fits a `LinearRegression` on the data (hours as the only feature) and returns the predicted marks for `new_hours` as a float.', hi: '`predict_marks(hours_list, marks_list, new_hours)` likho jo data par `LinearRegression` fit kare (hours hi akela feature) aur `new_hours` ke liye predicted marks float ki tarah lautaye.' },
            starter: 'from sklearn.linear_model import LinearRegression\n\ndef predict_marks(hours_list, marks_list, new_hours):\n    return 0.0\n',
            test: 'p = predict_marks([1, 2, 3, 4, 5], [50, 55, 60, 65, 70], 7)\nassert isinstance(p, float) and abs(p - 80.0) < 1e-6, p\nq = predict_marks([2, 4, 6], [30, 50, 70], 5)\nassert abs(q - 60.0) < 1e-6',
            solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef predict_marks(hours_list, marks_list, new_hours):\n    X = np.array(hours_list).reshape(-1, 1)\n    model = LinearRegression().fit(X, marks_list)\n    return float(model.predict([[new_hours]])[0])',
          },
        },
      ],
    },
    {
      id: 'ml-workflow',
      title: { en: 'The ML workflow: preprocessing, pipelines, cross-validation, tuning, clustering, PCA', hi: 'ML workflow: preprocessing, pipelines, cross-validation, tuning, clustering, PCA' },
      blocks: [
        { en: `Real projects need more than \`fit\` and \`predict\`:

- **Preprocessing**: models need numbers on comparable scales. \`StandardScaler\` (mean 0, sd 1) or \`MinMaxScaler\`; \`OneHotEncoder\` turns categories into 0/1 columns; \`SimpleImputer\` fills missing values.
- **ColumnTransformer** applies different preprocessing to numeric and text columns; a **Pipeline** chains preprocessing and the model, so the **same** steps run on training and new data, and nothing from the test set leaks into training.
- **Cross-validation** (\`cross_val_score\`, 5 folds): train and test 5 times on different splits for a more reliable score than one split.
- **Hyperparameter tuning**: \`GridSearchCV\` tries combinations (like the number of neighbours or tree depth) with cross-validation and keeps the best.
- **Better classification metrics**: when classes are imbalanced (1% fraud), accuracy misleads. **Precision** (of those flagged, how many were right), **recall** (of the real cases, how many we caught), **F1** (their balance); \`classification_report\` shows all.
- **Unsupervised**: \`KMeans\` groups similar rows (customer segments); **PCA** compresses many features into a few components (visualisation, speed).
- **Saving models**: \`joblib.dump(model, "model.joblib")\` and \`joblib.load\` to use it later in an app.
- Beyond scikit-learn: **XGBoost**, **LightGBM**, **CatBoost** (gradient boosting, top choice for tables), **MLflow** to track experiments.`,
          hi: `Asli projects ko \`fit\` aur \`predict\` se zyada chahiye:

- **Preprocessing**: models ko milte-julte scale par numbers chahiye. \`StandardScaler\` (mean 0, sd 1) ya \`MinMaxScaler\`; \`OneHotEncoder\` categories ko 0/1 columns banata hai; \`SimpleImputer\` missing values bharta hai.
- **ColumnTransformer** numeric aur text columns par alag preprocessing lagata hai; **Pipeline** preprocessing aur model ko jodta hai, taaki training aur naye data par **wahi** kadam chalein, aur test set ka kuch bhi training mein na rise.
- **Cross-validation** (\`cross_val_score\`, 5 folds): alag splits par 5 baar train aur test karo, ek split se zyada bharosemand score.
- **Hyperparameter tuning**: \`GridSearchCV\` combinations (jaise neighbours ki ginti ya tree ki gehraai) cross-validation ke saath try karke sabse accha rakhta hai.
- **Behtar classification metrics**: jab classes asantulit hon (1% fraud), accuracy dhokha deti hai. **Precision** (jinhe pakda unme kitne sahi), **recall** (asli cases mein se kitne pakde), **F1** (dono ka santulan); \`classification_report\` sab dikhata hai.
- **Unsupervised**: \`KMeans\` milti-julti rows ko group karta hai (customer segments); **PCA** kai features ko kuch components mein dabata hai (visualisation, speed).
- **Models save karna**: baad mein app mein use karne ke liye \`joblib.dump(model, "model.joblib")\` aur \`joblib.load\`.
- scikit-learn se aage: **XGBoost**, **LightGBM**, **CatBoost** (gradient boosting, tables ke liye top choice), experiments track karne ke liye **MLflow**.` },
        { code: c`import numpy as np, pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV
from sklearn.metrics import classification_report

rng = np.random.default_rng(5); n = 600
df = pd.DataFrame({
    "age": rng.integers(18, 60, n).astype(float),
    "monthly_spend": rng.gamma(2, 1500, n),
    "city_tier": rng.choice(["metro", "tier2", "village"], n, p=[.5, .3, .2]),
    "app_user": rng.choice(["yes", "no"], n),
})
df.loc[rng.choice(n, 30, replace=False), "age"] = np.nan                       # some missing ages
churn_score = -0.00045 * df["monthly_spend"] + (df["app_user"] == "no") * 1.2 + (df["city_tier"] == "village") * 0.8
df["churned"] = (churn_score + rng.normal(0, 0.8, n) > 0).astype(int)
X, y = df.drop(columns="churned"), df["churned"]

prep = ColumnTransformer([
    ("num", Pipeline([("impute", SimpleImputer(strategy="median")), ("scale", StandardScaler())]), ["age", "monthly_spend"]),
    ("cat", OneHotEncoder(handle_unknown="ignore"), ["city_tier", "app_user"]),
])
pipe = Pipeline([("prep", prep), ("model", RandomForestClassifier(n_estimators=60, random_state=0))])

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
print("5-fold CV accuracy:", cross_val_score(pipe, X_train, y_train, cv=5).round(3))

search = GridSearchCV(pipe, {"model__n_estimators": [30, 80], "model__max_depth": [3, 6]}, cv=3)
search.fit(X_train, y_train)
print("best settings:", search.best_params_, "| CV score:", round(search.best_score_, 3))
print(classification_report(y_test, search.predict(X_test), target_names=["stayed", "churned"]))
new = pd.DataFrame([{"age": 24, "monthly_spend": 400, "city_tier": "village", "app_user": "no"}])
print("churn probability for a new customer:", search.predict_proba(new)[0, 1].round(2))` },
        { code: c`import numpy as np, matplotlib.pyplot as plt
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.datasets import load_digits
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(0)
customers = np.vstack([rng.normal([2_000, 2], [400, 1], (60, 2)),          # low spend, few visits
                       rng.normal([9_000, 4], [900, 1], (60, 2)),          # high spend
                       rng.normal([4_500, 12], [600, 2], (60, 2))])        # frequent visitors
scaled = StandardScaler().fit_transform(customers)
km = KMeans(n_clusters=3, n_init=10, random_state=0).fit(scaled)
for k in range(3):
    group = customers[km.labels_ == k]
    print(f"segment {k}: {len(group)} customers, avg spend ₹{group[:, 0].mean():,.0f}, avg visits {group[:, 1].mean():.1f}")
inertias = [KMeans(n_clusters=k, n_init=10, random_state=0).fit(scaled).inertia_ for k in range(1, 7)]

digits = load_digits()                          # 1,797 images of 8×8 = 64 features
pca = PCA(n_components=2).fit(digits.data)
points = pca.transform(digits.data)
print("64 features → 2 components keep", f"{pca.explained_variance_ratio_.sum():.0%}", "of the variation")

fig, axes = plt.subplots(1, 3, figsize=(13, 3.6))
axes[0].scatter(customers[:, 0], customers[:, 1], c=km.labels_, cmap="viridis", s=15); axes[0].set(title="KMeans segments", xlabel="monthly spend", ylabel="visits")
axes[1].plot(range(1, 7), inertias, marker="o"); axes[1].set(title="Elbow method: pick k", xlabel="k", ylabel="inertia")
sc = axes[2].scatter(points[:, 0], points[:, 1], c=digits.target, cmap="tab10", s=6); axes[2].set_title("Digits after PCA (colour = digit)")
fig.colorbar(sc, ax=axes[2]); fig.tight_layout(); plt.show()` },
        { run: false, code: c`# Save a trained pipeline and use it in an app
import joblib
joblib.dump(search.best_estimator_, "churn_model.joblib")
model = joblib.load("churn_model.joblib")
print(model.predict_proba(new_customers_df)[:, 1])

# Gradient boosting libraries (pip install xgboost lightgbm)
from xgboost import XGBClassifier
xgb = XGBClassifier(n_estimators=300, max_depth=4, learning_rate=0.05).fit(X_train_prepared, y_train)

# Track experiments
import mlflow
with mlflow.start_run():
    mlflow.log_param("max_depth", 6); mlflow.log_metric("f1", 0.87); mlflow.sklearn.log_model(model, "model")` },
        {
          exercise: {
            task: { en: 'Write `make_model()` that returns a scikit-learn `Pipeline` of a `StandardScaler` followed by a `LogisticRegression(max_iter=1000)`. On the iris data it should reach a 5-fold cross-validation accuracy above 0.9.', hi: '`make_model()` likho jo scikit-learn `Pipeline` lautaye: pehle `StandardScaler`, phir `LogisticRegression(max_iter=1000)`. Iris data par iski 5-fold cross-validation accuracy 0.9 se upar honi chahiye.' },
            starter: 'from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef make_model():\n    return LogisticRegression()\n',
            test: 'from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.datasets import load_iris\nfrom sklearn.model_selection import cross_val_score\nm = make_model()\nassert isinstance(m, Pipeline), "return a Pipeline"\nassert isinstance(m.steps[0][1], StandardScaler), "first step: StandardScaler"\nX, y = load_iris(return_X_y=True)\nassert cross_val_score(m, X, y, cv=5).mean() > 0.9',
            solution: 'from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef make_model():\n    return Pipeline([\n        ("scale", StandardScaler()),\n        ("model", LogisticRegression(max_iter=1000)),\n    ])',
          },
        },
      ],
    },
  ],
};

export const dsAI = {
  title: { en: 'AI and deep learning', hi: 'AI aur deep learning' },
  lessons: [
    {
      id: 'neural-networks',
      title: { en: 'Neural networks from scratch, then TensorFlow/Keras and PyTorch', hi: 'Neural networks shuru se, phir TensorFlow/Keras aur PyTorch' },
      blocks: [
        { en: `A **neural network** is layers of simple units ("neurons"). Each neuron computes a weighted sum of its inputs plus a bias, then applies an **activation function** (ReLU, sigmoid, tanh) so the network can learn non-linear patterns.

**Training** repeats four steps over the data:
1. **Forward pass**: compute predictions.
2. **Loss**: measure how wrong they are (mean squared error, cross-entropy).
3. **Backpropagation**: use calculus (the chain rule) to find how each weight affects the loss: the **gradient**.
4. **Gradient descent**: nudge every weight a little against its gradient (the **learning rate** sets the step size).

One pass through all the data is an **epoch**. **Deep learning** means many layers, which, with enough data and GPU power, learn rich features by themselves:
- **CNNs** (convolutional networks) for images,
- **RNNs/LSTMs** (older) and **Transformers** (today) for sequences: text, speech, code. Large language models like Gemini, GPT and Claude are giant Transformers.

**Frameworks**: **PyTorch** (most research and many products) and **TensorFlow/Keras** (high-level, easy to start) compute gradients automatically and run on GPUs. They're too big for the browser, so we build a small network by hand in NumPy first (runs here), then use scikit-learn's \`MLPClassifier\`, and finally show the same ideas in Keras and PyTorch.`,
          hi: `**Neural network** saadi units ("neurons") ki layers hai. Har neuron apne inputs ka weighted sum aur bias nikalta hai, phir **activation function** (ReLU, sigmoid, tanh) lagata hai taaki network non-linear patterns seekh sake.

**Training** data par chaar kadam dohrata hai:
1. **Forward pass**: predictions nikalo.
2. **Loss**: naapo kitne galat hain (mean squared error, cross-entropy).
3. **Backpropagation**: calculus (chain rule) se pata karo ki har weight loss ko kaise badalta hai: **gradient**.
4. **Gradient descent**: har weight ko uske gradient ke ulat thoda khisakao (**learning rate** kadam ka size tay karta hai).

Saare data par ek chakkar ek **epoch** hai. **Deep learning** matlab bahut saari layers, jo kaafi data aur GPU taakat ke saath khud hi ameer features seekh leti hain:
- images ke liye **CNNs** (convolutional networks),
- sequences (text, awaaz, code) ke liye **RNNs/LSTMs** (purane) aur **Transformers** (aaj). Gemini, GPT aur Claude jaise large language models vishaal Transformers hain.

**Frameworks**: **PyTorch** (zyaadatar research aur kai products) aur **TensorFlow/Keras** (high-level, shuru karna aasaan) gradients apne aap nikalte hain aur GPUs par chalte hain. Ye browser ke liye bahut bade hain, isliye pehle NumPy mein haath se chhota network banate hain (yahan chalta hai), phir scikit-learn ka \`MLPClassifier\`, aur ant mein wahi ideas Keras aur PyTorch mein.` },
        { code: c`import numpy as np

# XOR: true when exactly one input is 1. A single straight line can't separate it, a hidden layer can.
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y = np.array([[0], [1], [1], [0]], dtype=float)

rng = np.random.default_rng(1)
W1, b1 = rng.normal(0, 1, (2, 8)), np.zeros(8)      # input → 8 hidden neurons
W2, b2 = rng.normal(0, 1, (8, 1)), np.zeros(1)      # hidden → 1 output
sigmoid = lambda z: 1 / (1 + np.exp(-z))
lr = 1.0

for epoch in range(1, 5001):
    # 1. forward pass
    h = np.tanh(X @ W1 + b1)
    out = sigmoid(h @ W2 + b2)
    # 2. loss (binary cross-entropy)
    loss = -np.mean(y * np.log(out + 1e-9) + (1 - y) * np.log(1 - out + 1e-9))
    # 3. backpropagation (chain rule)
    d_out = (out - y) / len(X)
    dW2, db2 = h.T @ d_out, d_out.sum(axis=0)
    d_h = (d_out @ W2.T) * (1 - h ** 2)             # derivative of tanh
    dW1, db1 = X.T @ d_h, d_h.sum(axis=0)
    # 4. gradient descent
    W1 -= lr * dW1; b1 -= lr * db1; W2 -= lr * dW2; b2 -= lr * db2
    if epoch in (1, 100, 1000, 5000):
        print(f"epoch {epoch:>4}: loss {loss:.4f}")

print("predictions:", out.ravel().round(3), "→", (out.ravel() > 0.5).astype(int), "target:", y.ravel().astype(int))` },
        { code: c`from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.preprocessing import StandardScaler
import matplotlib.pyplot as plt

digits = load_digits()                                   # 8×8 pictures of handwritten digits
X_train, X_test, y_train, y_test = train_test_split(digits.data, digits.target, test_size=0.25, random_state=0)
scaler = StandardScaler().fit(X_train)
net = MLPClassifier(hidden_layer_sizes=(64, 32), activation="relu", max_iter=300, random_state=0)
net.fit(scaler.transform(X_train), y_train)
print(f"test accuracy: {net.score(scaler.transform(X_test), y_test):.3f} after {net.n_iter_} epochs")

pred = net.predict(scaler.transform(X_test[:8]))
fig, axes = plt.subplots(1, 8, figsize=(10, 1.8))
for ax, img, p, t in zip(axes, X_test[:8], pred, y_test[:8]):
    ax.imshow(img.reshape(8, 8), cmap="gray_r"); ax.set_title(f"pred {p}" + ("" if p == t else " ✗"), fontsize=9); ax.axis("off")
plt.tight_layout(); plt.show()
plt.figure(figsize=(5, 2.5)); plt.plot(net.loss_curve_); plt.title("Training loss per epoch"); plt.xlabel("epoch"); plt.show()` },
        { run: false, code: c`# TensorFlow / Keras: a CNN for MNIST digits (pip install tensorflow) — use Google Colab for a free GPU
import tensorflow as tf
(x_train, y_train), (x_test, y_test) = tf.keras.datasets.mnist.load_data()
x_train, x_test = x_train[..., None] / 255.0, x_test[..., None] / 255.0
model = tf.keras.Sequential([
    tf.keras.layers.Input((28, 28, 1)),
    tf.keras.layers.Conv2D(32, 3, activation="relu"),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Conv2D(64, 3, activation="relu"),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dropout(0.3),
    tf.keras.layers.Dense(10, activation="softmax"),
])
model.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
model.fit(x_train, y_train, epochs=5, batch_size=128, validation_split=0.1)
print(model.evaluate(x_test, y_test))
model.save("digits.keras")

# PyTorch: the same idea with an explicit training loop (pip install torch torchvision)
import torch, torch.nn as nn
from torchvision import datasets, transforms
device = "cuda" if torch.cuda.is_available() else "cpu"
train = torch.utils.data.DataLoader(datasets.MNIST(".", train=True, download=True, transform=transforms.ToTensor()), batch_size=128, shuffle=True)
net = nn.Sequential(nn.Flatten(), nn.Linear(784, 128), nn.ReLU(), nn.Linear(128, 10)).to(device)
opt = torch.optim.Adam(net.parameters(), lr=1e-3)
loss_fn = nn.CrossEntropyLoss()
for epoch in range(3):
    for images, labels in train:
        images, labels = images.to(device), labels.to(device)
        loss = loss_fn(net(images), labels)      # forward + loss
        opt.zero_grad(); loss.backward()         # backpropagation (automatic!)
        opt.step()                               # gradient descent
    print(epoch, loss.item())
torch.save(net.state_dict(), "digits.pt")` },
        {
          exercise: {
            task: { en: 'Train a single **perceptron** for the AND gate. Write `train_perceptron(X, y, epochs=20, lr=0.1)` that starts with zero weights and bias and, for every example, predicts `1 if w·x + b > 0 else 0`, then updates `w += lr * (target - pred) * x` and `b += lr * (target - pred)`. Return `(w, b)`.', hi: 'AND gate ke liye ek **perceptron** train karo. `train_perceptron(X, y, epochs=20, lr=0.1)` likho jo zero weights aur bias se shuru kare aur har example ke liye `1 if w·x + b > 0 else 0` predict kare, phir `w += lr * (target - pred) * x` aur `b += lr * (target - pred)` update kare. `(w, b)` lautao.' },
            starter: 'import numpy as np\n\ndef train_perceptron(X, y, epochs=20, lr=0.1):\n    w = np.zeros(X.shape[1])\n    b = 0.0\n    return w, b\n',
            test: 'import numpy as np\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\ny = np.array([0, 0, 0, 1])\nw, b = train_perceptron(X, y)\npred = (X @ w + b > 0).astype(int)\nassert list(pred) == [0, 0, 0, 1], pred\nyo = np.array([0, 1, 1, 1])\nw2, b2 = train_perceptron(X, yo)\nassert list((X @ w2 + b2 > 0).astype(int)) == [0, 1, 1, 1]',
            solution: 'import numpy as np\n\ndef train_perceptron(X, y, epochs=20, lr=0.1):\n    w = np.zeros(X.shape[1])\n    b = 0.0\n    for _ in range(epochs):\n        for xi, target in zip(X, y):\n            pred = 1 if xi @ w + b > 0 else 0\n            w += lr * (target - pred) * xi\n            b += lr * (target - pred)\n    return w, b',
          },
        },
      ],
    },
    {
      id: 'nlp-ai-apps',
      title: { en: 'AI apps: text classification, search, LLM APIs, Hugging Face, computer vision', hi: 'AI apps: text classification, search, LLM APIs, Hugging Face, computer vision' },
      blocks: [
        { en: `**Natural language processing (NLP)**: computers working with text.
- **Preprocess**: lowercase, split into tokens, drop stop-words ("the", "is"), sometimes stem or lemmatise.
- **Turn text into numbers**: **bag of words** (\`CountVectorizer\`: word counts) or **TF-IDF** (\`TfidfVectorizer\`: words that are frequent here but rare elsewhere score high). Modern systems use **embeddings**: dense vectors from neural networks where similar meanings sit close together.
- **Classic models**: Naive Bayes and logistic regression are fast, strong baselines for spam filters and sentiment.
- **Search**: compare a query vector with document vectors using **cosine similarity**. That's the core of **RAG** (retrieval-augmented generation): find relevant documents, then give them to an LLM to answer from.

**Large language models (LLMs)** (Gemini, GPT, Claude, Llama) predict the next token, trained on huge text collections. You use them through an **API** with a **prompt**: clear instructions, context, examples, and the output format you want. Keep API keys in environment variables, never in code. **Hugging Face** \`transformers\` gives thousands of open models (sentiment, translation, summarisation, embeddings) in a few lines; **LangChain** and **LlamaIndex** help build RAG apps and agents.

**Computer vision**: **Pillow** and **OpenCV** handle images (resize, filters, face detection); pretrained **CNNs** and vision Transformers classify and detect objects.

**Responsible AI**: models learn the **biases** in their data, can state wrong things confidently ("hallucination"), and may see private data. Evaluate on real cases, keep a human in the loop for important decisions, and protect user data.`,
          hi: `**Natural language processing (NLP)**: computers ka text ke saath kaam.
- **Preprocess**: lowercase, tokens mein todo, stop-words ("the", "is") hatao, kabhi stem ya lemmatise.
- **Text ko numbers banao**: **bag of words** (\`CountVectorizer\`: shabdon ki ginti) ya **TF-IDF** (\`TfidfVectorizer\`: jo shabd yahan aksar par baaki jagah kam hon unka score zyada). Aaj ke systems **embeddings** use karte hain: neural networks se ghane vectors jisme milte-julte matlab paas-paas hote hain.
- **Classic models**: Naive Bayes aur logistic regression spam filters aur sentiment ke liye tez, mazboot shuruaat hain.
- **Search**: query vector ko documents ke vectors se **cosine similarity** se compare karo. Yahi **RAG** (retrieval-augmented generation) ka dil hai: relevant documents dhundho, phir LLM ko unse jawab dene ke liye do.

**Large language models (LLMs)** (Gemini, GPT, Claude, Llama) agla token predict karte hain, vishaal text par train hue. Inhe **API** se **prompt** ke saath use karte ho: saaf nirdesh, sandarbh, examples, aur chahiye wala output format. API keys environment variables mein rakho, code mein kabhi nahi. **Hugging Face** \`transformers\` kuch lines mein hazaaron open models deta hai (sentiment, translation, summary, embeddings); **LangChain** aur **LlamaIndex** RAG apps aur agents banane mein madad karte hain.

**Computer vision**: **Pillow** aur **OpenCV** images sambhalte hain (resize, filters, face detection); pretrained **CNNs** aur vision Transformers objects classify aur detect karte hain.

**Zimmedaar AI**: models apne data ke **bias** seekh lete hain, galat baatein bharose se keh sakte hain ("hallucination"), aur private data dekh sakte hain. Asli cases par jaancho, zaroori faislon mein insaan ko shaamil rakho, aur user ka data surakshit rakho.` },
        { code: c`from sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline
from sklearn.metrics.pairwise import cosine_similarity

reviews = ["great course, loved the examples", "very helpful and clear lessons", "the quiz was fun and easy",
           "excellent teacher, learnt a lot", "boring and confusing videos", "waste of time, too slow",
           "terrible audio and bad examples", "confusing explanations, did not help"]
labels = ["pos", "pos", "pos", "pos", "neg", "neg", "neg", "neg"]

bow = CountVectorizer(stop_words="english")
counts = bow.fit_transform(reviews)
print("vocabulary:", sorted(bow.vocabulary_)[:10], "… matrix shape", counts.shape)

clf = make_pipeline(TfidfVectorizer(), MultinomialNB()).fit(reviews, labels)
for text in ["clear and helpful examples", "slow and boring", "fun quiz but bad audio"]:
    proba = {str(label): round(float(p), 2) for label, p in zip(clf.classes_, clf.predict_proba([text])[0])}
    print(f"{text!r:32} → {clf.predict([text])[0]}  {proba}")

docs = ["How to install Python on Windows", "SQL joins explained with examples", "Python loops: for and while",
        "Making charts with Matplotlib", "Window functions in SQL", "Training a neural network in Python"]
tfidf = TfidfVectorizer().fit(docs)
def search(query, k=2):
    scores = cosine_similarity(tfidf.transform([query]), tfidf.transform(docs))[0]
    return [(docs[i], round(float(scores[i]), 2)) for i in scores.argsort()[::-1][:k]]
print(search("python for loop"))
print(search("sql examples"))` },
        { run: false, code: c`# Google Gemini API (pip install google-genai) — get a free key at aistudio.google.com
import os
from google import genai
client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])
reply = client.models.generate_content(
    model="gemini-2.5-flash",
    contents="Explain Python list comprehensions to a beginner in 3 short points, in Hinglish.",
)
print(reply.text)

# OpenAI-style chat API (pip install openai)
from openai import OpenAI
client = OpenAI()                                   # reads OPENAI_API_KEY
resp = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[{"role": "system", "content": "You are a patient coding tutor."},
              {"role": "user", "content": "Why does my loop print the last value only?"}],
)
print(resp.choices[0].message.content)

# Hugging Face transformers (pip install transformers torch)
from transformers import pipeline
sentiment = pipeline("sentiment-analysis")
print(sentiment(["I love this course!", "The video kept buffering."]))
summarise = pipeline("summarization", model="facebook/bart-large-cnn")
translate = pipeline("translation", model="Helsinki-NLP/opus-mt-en-hi")
print(translate("Practice a little every day.")[0]["translation_text"])

# Embeddings + similarity: the heart of RAG
from sentence_transformers import SentenceTransformer, util
emb = SentenceTransformer("all-MiniLM-L6-v2")
docs = ["Refunds take 5-7 days", "Courses are free forever", "Certificates need 80% marks"]
q = emb.encode("Do I have to pay?")
best = util.cos_sim(q, emb.encode(docs)).argmax()
print("context for the LLM:", docs[best])

# OpenCV: detect faces in a photo (pip install opencv-python)
import cv2
img = cv2.imread("class_photo.jpg")
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
detector = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
for (x, y, w, h) in detector.detectMultiScale(gray, 1.1, 5):
    cv2.rectangle(img, (x, y), (x + w, y + h), (0, 255, 0), 2)
cv2.imwrite("faces.jpg", img)` },
        { en: `**Prompt tips** for LLMs: say who it should act as, give the task and context, show one or two examples, ask for a specific format (bullets, JSON, a table), and set limits ("in under 100 words"). For apps, ask for **JSON** and validate it in code before using it.`,
          hi: `LLMs ke liye **prompt tips**: batao kis roop mein kaam kare, kaam aur sandarbh do, ek-do examples dikhao, khaas format maango (bullets, JSON, table), aur seema rakho ("100 shabdon se kam mein"). Apps ke liye **JSON** maango aur use karne se pehle code mein validate karo.` },
        {
          exercise: {
            task: { en: 'Write `train_classifier(texts, labels)` that returns a fitted scikit-learn pipeline of `CountVectorizer` and `MultinomialNB`. The check trains it on short "spam"/"ham" messages and tests new ones.', hi: '`train_classifier(texts, labels)` likho jo `CountVectorizer` aur `MultinomialNB` ki fit ki hui scikit-learn pipeline lautaye. Check ise chhote "spam"/"ham" messages par train karke naye messages test karta hai.' },
            starter: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\n\ndef train_classifier(texts, labels):\n    pass\n',
            test: 'texts = ["win a free prize now", "claim your free cash reward", "free lottery win click now", "lunch at 1 pm?", "see you in class tomorrow", "can you send the notes"]\nlabels = ["spam", "spam", "spam", "ham", "ham", "ham"]\nm = train_classifier(texts, labels)\nassert list(m.predict(["free prize click", "notes for class tomorrow"])) == ["spam", "ham"]',
            solution: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\n\ndef train_classifier(texts, labels):\n    model = make_pipeline(CountVectorizer(), MultinomialNB())\n    model.fit(texts, labels)\n    return model',
          },
        },
      ],
    },
  ],
};
