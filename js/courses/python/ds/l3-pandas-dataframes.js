// Python › Data science › 3. pandas basics: Series, DataFrame, reading CSV, selecting, filtering, sorting, new columns. Original lesson for CodeSeekho.
const c = String.raw;

const CSV = `"""name,city,maths,science,english,attendance
Asha,Varanasi,91,78,85,0.95
Ravi,Patna,64,88,72,0.81
Meera,Lucknow,99,95,90,0.98
Kabir,Varanasi,55,61,70,0.66
Sana,Patna,82,74,93,0.90
"""`;

const CSV1 = '"name,city,maths,science,english,attendance\\nAsha,Varanasi,91,78,85,0.95\\nRavi,Patna,64,88,72,0.81\\nMeera,Lucknow,99,95,90,0.98\\nKabir,Varanasi,55,61,70,0.66\\nSana,Patna,82,74,93,0.90\\n"';

// Test helper: a different class so tests can't be passed by hard-coding.
const TDF = c`import io
import pandas as pd
_T = """name,city,maths,science,english,attendance
Dev,Pune,72,81,66,0.88
Isha,Pune,95,89,91,0.97
Arjun,Delhi,48,52,61,0.70
Neha,Delhi,88,93,79,0.92
Rohan,Jaipur,67,58,74,0.79
Zoya,Pune,88,70,85,0.85
"""
def tdf():
    return pd.read_csv(io.StringIO(_T))
`;

export default {
  id: 'pandas-dataframes',
  title: { en: 'pandas basics: Series, DataFrames, selecting and filtering', hi: 'pandas ki buniyaad: Series, DataFrames, chunna aur filter karna' },
  blocks: [
    { en: `**pandas** is Python's spreadsheet: it holds **tables** of data with named columns and lets you load, clean, filter, summarise and save them with short, readable code. Almost every data analysis and machine-learning project starts with pandas.

- A **DataFrame** is a table: rows (each with an **index** label) and named **columns**. Each column has one type.
- A **Series** is a single column: values plus an index.
- pandas is built on NumPy, so column maths is vectorised and fast.

| You want to… | pandas |
|---|---|
| load a CSV / Excel / SQL table | \`pd.read_csv("file.csv")\`, \`pd.read_excel\`, \`pd.read_sql\` |
| look at it | \`df.head()\`, \`df.shape\`, \`df.columns\`, \`df.describe()\`, \`df.info()\` |
| pick columns / rows | \`df["col"]\`, \`df[["a", "b"]]\`, \`df.loc[label, col]\`, \`df.iloc[pos]\` |
| filter rows | \`df[df["marks"] > 80]\`, \`isin\`, \`between\`, \`query\` |
| sort | \`df.sort_values("marks", ascending=False)\`, \`nlargest\` |
| add a column | \`df["total"] = df["a"] + df["b"]\` |
| save | \`df.to_csv("out.csv", index=False)\` |

Install with \`pip install pandas\`; everyone imports it as \`pd\`. In this lesson we use a small class of five students.`,
      hi: `**pandas** Python ki spreadsheet hai: ye naam wale columns ke saath data ki **tables** rakhta hai aur chhote, padhne mein aasaan code se unhe load, saaf, filter, summarise aur save karne deta hai. Lagbhag har data analysis aur machine-learning project pandas se shuru hota hai.

- **DataFrame** ek table hai: rows (har ek ka **index** label) aur naam wale **columns**. Har column ka ek type.
- **Series** ek akela column hai: values plus index.
- pandas NumPy par bana hai, isliye column ka ganit vectorised aur tez hai.

| Tumhe chahiye… | pandas |
|---|---|
| CSV / Excel / SQL table load karna | \`pd.read_csv("file.csv")\`, \`pd.read_excel\`, \`pd.read_sql\` |
| dekhna | \`df.head()\`, \`df.shape\`, \`df.columns\`, \`df.describe()\`, \`df.info()\` |
| columns / rows chunna | \`df["col"]\`, \`df[["a", "b"]]\`, \`df.loc[label, col]\`, \`df.iloc[pos]\` |
| rows filter karna | \`df[df["marks"] > 80]\`, \`isin\`, \`between\`, \`query\` |
| sort karna | \`df.sort_values("marks", ascending=False)\`, \`nlargest\` |
| column jodna | \`df["total"] = df["a"] + df["b"]\` |
| save karna | \`df.to_csv("out.csv", index=False)\` |

\`pip install pandas\` se install karo; sab ise \`pd\` naam se import karte hain. Is lesson mein paanch students ki chhoti class use karte hain.` },

    { h: { en: 'Series: one labelled column', hi: 'Series: ek label wala column' } },
    { title: { en: 'A Series of marks', hi: 'Marks ki Series' },
      code: c`import pandas as pd

marks = pd.Series([91, 64, 99, 55], index=["Asha", "Ravi", "Meera", "Kabir"], name="maths")
print(marks)
print(marks["Meera"], marks.iloc[0], marks.max(), marks.idxmax())
print((marks + 5).tolist(), marks[marks >= 60].index.tolist())` },
    { how: { en: `- **Line 3** values, their **index** labels, and a name.
- **Line 4** prints each label with its value, then the name and type → Asha 91 / Ravi 64 / Meera 99 / Kabir 55 / Name: maths, dtype: int64.
- **Line 5** \`marks["Meera"]\` looks up by **label**; \`.iloc[0]\` by **position**; \`idxmax()\` gives the **label** of the largest value → 99 91 99 Meera.
- **Line 6** maths and masks work like NumPy, but the labels travel with the values → [96, 69, 104, 60] ['Asha', 'Ravi', 'Meera'].`,
      hi: `- **Line 3** values, unke **index** labels, aur ek naam.
- **Line 4** har label uski value ke saath, phir naam aur type print hota hai → Asha 91 / Ravi 64 / Meera 99 / Kabir 55 / Name: maths, dtype: int64.
- **Line 5** \`marks["Meera"]\` **label** se dhoondhta hai; \`.iloc[0]\` **position** se; \`idxmax()\` sabse badi value ka **label** deta hai → 99 91 99 Meera.
- **Line 6** ganit aur masks NumPy ki tarah chalte hain, par labels values ke saath chalte hain → [96, 69, 104, 60] ['Asha', 'Ravi', 'Meera'].` } },

    { h: { en: 'DataFrames: loading and looking', hi: 'DataFrames: load karna aur dekhna' } },
    { title: { en: 'Reading a CSV', hi: 'CSV padhna' },
      code: c`import io
import pandas as pd

csv_text = ${CSV}
df = pd.read_csv(io.StringIO(csv_text))
print(df.head(3))
print(df.shape, df.columns.tolist())
print(df.describe().round(2))` },
    { how: { en: `- **Line 11** on your computer you'd write \`pd.read_csv("students.csv")\`. Here the CSV text is wrapped in \`io.StringIO\` so it behaves like a file. pandas reads the header row as column names and works out each column's type.
- **Line 12** \`head(n)\` shows the first rows (default 5). The left-most numbers 0, 1, 2 are the **index**.
- **Line 13** \`shape\` = (rows, columns) → (5, 6) ['name', 'city', 'maths', 'science', 'english', 'attendance'].
- **Line 14** \`describe()\` summarises every number column: count, mean, std, min, quartiles, max. For maths: mean 78.2, min 55, median (50%) 82, max 99. This is usually the first thing you run on new data.

Also useful: \`df.info()\` (column types and missing values), \`df.tail()\`, \`df.sample(3)\` (random rows).`,
      hi: `- **Line 11** apne computer par \`pd.read_csv("students.csv")\` likhoge. Yahan CSV text \`io.StringIO\` mein lapeta hai taaki file ki tarah chale. pandas header row ko column names ki tarah padhta hai aur har column ka type khud samajhta hai.
- **Line 12** \`head(n)\` pehli rows dikhata hai (default 5). Sabse baayein 0, 1, 2 **index** hain.
- **Line 13** \`shape\` = (rows, columns) → (5, 6) ['name', 'city', 'maths', 'science', 'english', 'attendance'].
- **Line 14** \`describe()\` har number column ka saar deta hai: count, mean, std, min, quartiles, max. Maths ke liye: mean 78.2, min 55, median (50%) 82, max 99. Naye data par aam taur par sabse pehle yahi chalate hain.

Aur kaam ke: \`df.info()\` (column types aur missing values), \`df.tail()\`, \`df.sample(3)\` (random rows).` } },

    { h: { en: 'Selecting columns and rows: [], loc and iloc', hi: 'Columns aur rows chunna: [], loc aur iloc' } },
    { title: { en: 'Picking exactly what you need', hi: 'Bilkul jo chahiye wahi chunna' },
      code: c`import io
import pandas as pd

df = pd.read_csv(io.StringIO(${CSV1}))
print(df["maths"].tolist())
print(df[["name", "maths"]].head(2))
print(df.iloc[0]["name"], df.iloc[-1]["city"])
print(df.loc[2, "name"], df.loc[2, ["maths", "english"]].tolist())

df = df.set_index("name")
print(df.loc["Meera", "science"], df.loc[["Asha", "Kabir"], "city"].tolist())
print(df.iloc[1:3, :2])` },
    { how: { en: `- **Line 5** one column name in \`[]\` gives a **Series** → [91, 64, 99, 55, 82].
- **Line 6** a **list** of names gives a smaller **DataFrame** (note the double brackets).
- **Line 7** \`iloc\` = **position**: the first row's name, the last row's city → Asha Patna.
- **Line 8** \`loc\` = **labels**: \`df.loc[row_label, column]\`. With the default index, row labels are 0, 1, 2… → Meera [99, 90].
- **Line 10** \`set_index("name")\` makes names the row labels, so you can look students up by name.
- **Line 11** → 95 ['Varanasi', 'Varanasi'].
- **Line 12** \`iloc\` slices by position: rows 1–2, first two columns → a small table for Ravi and Meera with city and maths.

Remember: **\`loc\` uses labels, \`iloc\` uses integer positions.** And with \`loc\`, slices include the end label.`,
      hi: `- **Line 5** \`[]\` mein ek column naam **Series** deta hai → [91, 64, 99, 55, 82].
- **Line 6** naamon ki **list** chhota **DataFrame** deti hai (double brackets dekho).
- **Line 7** \`iloc\` = **position**: pehli row ka naam, aakhri row ki city → Asha Patna.
- **Line 8** \`loc\` = **labels**: \`df.loc[row_label, column]\`. Default index mein row labels 0, 1, 2… hain → Meera [99, 90].
- **Line 10** \`set_index("name")\` naamon ko row labels bana deta hai, taaki students ko naam se dhoondh sako.
- **Line 11** → 95 ['Varanasi', 'Varanasi'].
- **Line 12** \`iloc\` position se slice karta hai: rows 1–2, pehle do columns → Ravi aur Meera ki city aur maths wali chhoti table.

Yaad rakho: **\`loc\` labels use karta hai, \`iloc\` integer positions.** Aur \`loc\` mein slices aakhri label bhi shaamil karte hain.` } },

    { h: { en: 'Filtering rows', hi: 'Rows filter karna' } },
    { title: { en: 'Boolean masks, isin, between and query', hi: 'Boolean masks, isin, between aur query' },
      code: c`import io
import pandas as pd

df = pd.read_csv(io.StringIO(${CSV1}))
print(df[df["maths"] >= 80]["name"].tolist())
print(df[(df["city"] == "Patna") & (df["english"] > 80)]["name"].tolist())
print(df[df["city"].isin(["Lucknow", "Varanasi"])]["name"].tolist())
print(df[df["attendance"].between(0.8, 0.95)]["name"].tolist())
print(df.query("maths > 60 and science > 75")["name"].tolist())
print(df.loc[df["attendance"] < 0.75, ["name", "attendance"]])` },
    { how: { en: `- **Line 5** \`df["maths"] >= 80\` is a True/False Series; putting it in \`df[...]\` keeps matching rows → ['Asha', 'Meera', 'Sana'].
- **Line 6** combine with \`&\` and \`|\`, each condition in brackets (like NumPy) → ['Sana'].
- **Line 7** \`isin\`: value is one of a list → ['Asha', 'Meera', 'Kabir'].
- **Line 8** \`between(a, b)\` includes both ends → ['Asha', 'Ravi', 'Sana'].
- **Line 9** \`query\` lets you write the condition as text, which reads nicely for long filters → ['Asha', 'Ravi', 'Meera'].
- **Line 10** the usual professional form: \`df.loc[row_mask, columns]\` filters rows **and** picks columns in one step → Kabir 0.66 (with index 3).`,
      hi: `- **Line 5** \`df["maths"] >= 80\` True/False Series hai; use \`df[...]\` mein daalne se match hone wali rows bachti hain → ['Asha', 'Meera', 'Sana'].
- **Line 6** \`&\` aur \`|\` se jodo, har condition brackets mein (NumPy ki tarah) → ['Sana'].
- **Line 7** \`isin\`: value list mein se ek ho → ['Asha', 'Meera', 'Kabir'].
- **Line 8** \`between(a, b)\` dono sire shaamil → ['Asha', 'Ravi', 'Sana'].
- **Line 9** \`query\` condition text ki tarah likhne deta hai, lambe filters mein achha padhta hai → ['Asha', 'Ravi', 'Meera'].
- **Line 10** aam professional roop: \`df.loc[row_mask, columns]\` ek kadam mein rows filter **aur** columns chunta hai → Kabir 0.66 (index 3 ke saath).` } },

    { h: { en: 'New columns and sorting', hi: 'Naye columns aur sorting' } },
    { title: { en: 'Totals, results and rankings', hi: 'Totals, results aur rankings' },
      code: c`import io
import numpy as np
import pandas as pd

df = pd.read_csv(io.StringIO(${CSV1}))
df["total"] = df["maths"] + df["science"] + df["english"]
df["percent"] = (df["total"] / 300 * 100).round(1)
df["result"] = np.where(df["percent"] >= 75, "distinction", "pass")
print(df[["name", "total", "percent", "result"]])

print(df.sort_values("total", ascending=False)["name"].tolist())
print(df.nlargest(2, "maths")[["name", "maths"]])
print(df.sort_values(["city", "total"], ascending=[True, False])[["city", "name"]].values.tolist())

df = df.rename(columns={"attendance": "att"}).drop(columns=["result"])
print(df.columns.tolist())` },
    { how: { en: `- **Line 6** assigning to a new column name creates it; the maths runs on whole columns at once.
- **Line 8** \`np.where\` works on Series too: a label per row.
- **Line 9** → Asha 254 84.7 distinction / Ravi 224 74.7 pass / Meera 284 94.7 distinction / Kabir 186 62.0 pass / Sana 249 83.0 distinction.
- **Line 11** sort by a column, highest first → ['Meera', 'Asha', 'Sana', 'Ravi', 'Kabir'].
- **Line 12** \`nlargest(n, col)\` is a shortcut for "top n" → Meera 99, Asha 91.
- **Line 13** sort by several columns: city A→Z, then total high→low inside each city → [['Lucknow', 'Meera'], ['Patna', 'Sana'], ['Patna', 'Ravi'], ['Varanasi', 'Asha'], ['Varanasi', 'Kabir']].
- **Line 15** \`rename\` and \`drop\` return a **new** DataFrame, so assign the result back.
- **Line 16** → ['name', 'city', 'maths', 'science', 'english', 'att', 'total', 'percent'].`,
      hi: `- **Line 6** naye column naam par assign karne se wo ban jaata hai; ganit poore columns par ek saath chalta hai.
- **Line 8** \`np.where\` Series par bhi chalta hai: har row ka ek label.
- **Line 9** → Asha 254 84.7 distinction / Ravi 224 74.7 pass / Meera 284 94.7 distinction / Kabir 186 62.0 pass / Sana 249 83.0 distinction.
- **Line 11** column se sort, sabse zyada pehle → ['Meera', 'Asha', 'Sana', 'Ravi', 'Kabir'].
- **Line 12** \`nlargest(n, col)\` "top n" ka shortcut → Meera 99, Asha 91.
- **Line 13** kai columns se sort: city A→Z, phir har city ke andar total zyada→kam → [['Lucknow', 'Meera'], ['Patna', 'Sana'], ['Patna', 'Ravi'], ['Varanasi', 'Asha'], ['Varanasi', 'Kabir']].
- **Line 15** \`rename\` aur \`drop\` **naya** DataFrame lautate hain, isliye result wapas assign karo.
- **Line 16** → ['name', 'city', 'maths', 'science', 'english', 'att', 'total', 'percent'].` } },
    { warn: { en: `To change values in some rows, always use **one** \`.loc[...]\`: \`df.loc[df["name"] == "Ravi", "maths"] = 70\`. Writing it in two steps, \`df[df["name"] == "Ravi"]["maths"] = 70\`, changes a temporary copy and the real table stays the same (newer pandas versions make this rule strict).`,
      hi: `Kuch rows ki values badalne ke liye hamesha **ek** \`.loc[...]\` use karo: \`df.loc[df["name"] == "Ravi", "maths"] = 70\`. Do kadam mein likhna, \`df[df["name"] == "Ravi"]["maths"] = 70\`, ek temporary copy badalta hai aur asli table waisi hi rehti hai (naye pandas versions ye niyam sakht karte hain).` } },

    { h: { en: 'Summaries, building and saving', hi: 'Saar, banana aur save karna' } },
    { title: { en: 'Quick statistics, DataFrames from Python data, to_csv', hi: 'Jaldi statistics, Python data se DataFrames, to_csv' },
      code: c`import io
import pandas as pd

df = pd.read_csv(io.StringIO(${CSV1}))
print(df["maths"].mean(), df["maths"].median(), df["science"].max())
print(df[["maths", "science", "english"]].mean().round(1).tolist())
print(sorted(df["city"].value_counts().items()))
print(df["city"].nunique(), sorted(df["city"].unique()))
print(df.loc[df["english"].idxmax(), "name"])

df.to_csv("report.csv", index=False)
print(open("report.csv").read().splitlines()[:2])

rows = [{"name": "Dev", "maths": 70}, {"name": "Isha", "maths": 88}]
print(pd.DataFrame(rows))
print(pd.DataFrame({"x": [1, 2], "y": [3.5, 4.5]}).to_dict(orient="list"))` },
    { how: { en: `- **Line 5** → 78.2 82.0 95.
- **Line 6** \`mean()\` on several columns gives one value per column → [78.2, 79.2, 82.0].
- **Line 7** \`value_counts()\` counts each value → [('Lucknow', 1), ('Patna', 2), ('Varanasi', 2)].
- **Line 8** number of distinct values and the values themselves → 3 ['Lucknow', 'Patna', 'Varanasi'].
- **Line 9** \`idxmax\` gives the **row label** of the best English mark; \`loc\` turns it into the name → Sana.
- **Lines 11–12** save as CSV; \`index=False\` leaves out the 0, 1, 2… column → ['name,city,maths,science,english,attendance', 'Asha,Varanasi,91,78,85,0.95'].
- **Lines 14–15** build a DataFrame from a **list of dicts** (one dict per row, like JSON from an API) → Dev 70 / Isha 88.
- **Line 16** or from a **dict of lists** (one list per column); \`to_dict\` converts back → {'x': [1, 2], 'y': [3.5, 4.5]}.`,
      hi: `- **Line 5** → 78.2 82.0 95.
- **Line 6** kai columns par \`mean()\` har column ki ek value deta hai → [78.2, 79.2, 82.0].
- **Line 7** \`value_counts()\` har value ginta hai → [('Lucknow', 1), ('Patna', 2), ('Varanasi', 2)].
- **Line 8** alag values ki ginti aur khud values → 3 ['Lucknow', 'Patna', 'Varanasi'].
- **Line 9** \`idxmax\` sabse achhe English marks ka **row label** deta hai; \`loc\` use naam banata hai → Sana.
- **Line 11–12** CSV mein save; \`index=False\` 0, 1, 2… wala column chhod deta hai → ['name,city,maths,science,english,attendance', 'Asha,Varanasi,91,78,85,0.95'].
- **Line 14–15** **dicts ki list** se DataFrame (har row ki ek dict, API ke JSON jaisi) → Dev 70 / Isha 88.
- **Line 16** ya **lists ki dict** se (har column ki ek list); \`to_dict\` wapas badalta hai → {'x': [1, 2], 'y': [3.5, 4.5]}.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\ndf = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})\nprint(df.shape)', answer: '(3, 2)', out: true, why: { en: '3 rows, 2 columns.', hi: '3 rows, 2 columns.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\ndf = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})\nprint(df["b"].sum())', answer: '15', out: true, why: { en: 'Sum of one column.', hi: 'Ek column ka jod.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\ndf = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})\nprint(df[df["a"] > 1]["b"].tolist())', answer: '[5, 6]', out: true, why: { en: 'Rows where a > 1, then column b.', hi: 'Jahan a > 1, phir column b.' } },
      { q: { en: 'What is the difference between `loc` and `iloc`?', hi: '`loc` aur `iloc` mein kya farak hai?' }, options: [{ en: 'loc uses labels, iloc uses integer positions', hi: 'loc labels use karta hai, iloc integer positions' }, { en: 'loc is for columns, iloc for rows', hi: 'loc columns ke liye, iloc rows ke liye' }, { en: 'There is no difference', hi: 'Koi farak nahi' }], answer: 0, why: { en: 'Both can select rows and columns.', hi: 'Dono rows aur columns chun sakte hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\ns = pd.Series([10, 30, 20], index=["x", "y", "z"])\nprint(s.idxmax(), s["z"])', answer: 'y 20', out: true, why: { en: 'idxmax gives the label of the largest value.', hi: 'idxmax sabse badi value ka label deta hai.' } },
      { q: { en: 'Which gives a DataFrame (not a Series)?', hi: 'Kaunsa DataFrame deta hai (Series nahi)?' }, options: ['df["name"]', 'df[["name"]]', 'df.name'], answer: 1, why: { en: 'A list of columns gives a DataFrame.', hi: 'Columns ki list DataFrame deti hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\ndf = pd.DataFrame({"m": [5, 9, 7]})\nprint(df.sort_values("m", ascending=False)["m"].tolist())', answer: '[9, 7, 5]', out: true, why: { en: 'Highest first.', hi: 'Sabse zyada pehle.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { en: `In these exercises your functions receive a DataFrame like the one above (columns \`name, city, maths, science, english, attendance\`). The checker tests them on a **different** class, so don't hard-code answers.`,
      hi: `In exercises mein tumhare functions upar jaisa DataFrame paate hain (columns \`name, city, maths, science, english, attendance\`). Checker inhe **alag** class par test karta hai, isliye jawab hard-code mat karo.` },
    { exercise: { task: { en: 'Build a DataFrame from the dict `data` and print its shape and its column names as a list (one per line).', hi: 'Dict `data` se DataFrame banao aur uska shape aur column names list ki tarah print karo (har ek alag line mein).' }, starter: 'import pandas as pd\n\ndata = {"city": ["Varanasi", "Patna", "Pune"], "temp": [31.5, 33.0, 28.4], "rain_mm": [12, 0, 4]}\n',
      test: c`assert rerun() == "(3, 3)\n['city', 'temp', 'rain_mm']"
assert rerun(data={"a": [1]}) == "(1, 1)\n['a']"`, solution: 'import pandas as pd\n\ndata = {"city": ["Varanasi", "Patna", "Pune"], "temp": [31.5, 33.0, 28.4], "rain_mm": [12, 0, 4]}\ndf = pd.DataFrame(data)\nprint(df.shape)\nprint(df.columns.tolist())' } },
    { exercise: { task: { en: 'Write `top_in(df, subject)` returning the **name** of the student with the highest mark in `subject` (use `idxmax` and `loc`).', hi: '`top_in(df, subject)` likho jo `subject` mein sabse zyada marks wale student ka **naam** lautaye (`idxmax` aur `loc` use karo).' }, starter: 'import pandas as pd\n\ndef top_in(df, subject):\n    pass\n',
      test: TDF + c`assert top_in(tdf(), "maths") == "Isha" and top_in(tdf(), "science") == "Neha" and top_in(tdf(), "english") == "Isha"`, solution: 'import pandas as pd\n\ndef top_in(df, subject):\n    return df.loc[df[subject].idxmax(), "name"]' } },
    { exercise: { task: { en: 'Write `students_in(df, city)` returning a sorted Python list of the names of students from `city`.', hi: '`students_in(df, city)` likho jo `city` ke students ke naamon ki sorted Python list lautaye.' }, starter: 'import pandas as pd\n\ndef students_in(df, city):\n    pass\n',
      test: TDF + c`assert students_in(tdf(), "Pune") == ["Dev", "Isha", "Zoya"] and students_in(tdf(), "Mumbai") == []`, solution: 'import pandas as pd\n\ndef students_in(df, city):\n    return sorted(df.loc[df["city"] == city, "name"])' } },
    { exercise: { task: { en: 'Write `with_totals(df)` that returns a **new** DataFrame with two extra columns: `total` (maths + science + english) and `grade` (`"A"` if total ≥ 250, else `"B"`). Don\'t change the original.', hi: '`with_totals(df)` likho jo do extra columns ke saath **naya** DataFrame lautaye: `total` (maths + science + english) aur `grade` (total ≥ 250 ho to `"A"`, warna `"B"`). Original mat badlo.' }, starter: 'import numpy as np\nimport pandas as pd\n\ndef with_totals(df):\n    pass\n',
      test: TDF + c`d = tdf()
out = with_totals(d)
assert out["total"].tolist() == [219, 275, 161, 260, 199, 243] and out["grade"].tolist() == ["B", "A", "B", "A", "B", "B"]
assert "total" not in d.columns, "Don't change the original DataFrame"`, solution: 'import numpy as np\nimport pandas as pd\n\ndef with_totals(df):\n    out = df.copy()\n    out["total"] = out["maths"] + out["science"] + out["english"]\n    out["grade"] = np.where(out["total"] >= 250, "A", "B")\n    return out' } },
    { exercise: { task: { en: 'Write `eligible(df, min_attendance, min_maths)` returning a list of names (in table order) with attendance ≥ `min_attendance` **and** maths ≥ `min_maths`.', hi: '`eligible(df, min_attendance, min_maths)` likho jo un naamon ki list (table ke kram mein) lautaye jinki attendance ≥ `min_attendance` **aur** maths ≥ `min_maths` ho.' }, starter: 'import pandas as pd\n\ndef eligible(df, min_attendance, min_maths):\n    pass\n',
      test: TDF + c`assert eligible(tdf(), 0.85, 80) == ["Isha", "Neha", "Zoya"] and eligible(tdf(), 0.9, 90) == ["Isha"] and eligible(tdf(), 1.0, 0) == []`, solution: 'import pandas as pd\n\ndef eligible(df, min_attendance, min_maths):\n    mask = (df["attendance"] >= min_attendance) & (df["maths"] >= min_maths)\n    return df.loc[mask, "name"].tolist()' } },
    { exercise: { task: { en: 'Write `ranking(df)` returning names ordered by total marks (maths + science + english), highest first; equal totals in alphabetical order.', hi: '`ranking(df)` likho jo kul marks (maths + science + english) ke hisaab se naam lautaye, sabse zyada pehle; barabar total alphabetical kram mein.' }, starter: 'import pandas as pd\n\ndef ranking(df):\n    pass\n',
      test: TDF + c`assert ranking(tdf()) == ["Isha", "Neha", "Zoya", "Dev", "Rohan", "Arjun"]
import io, pandas as pd
tie = pd.read_csv(io.StringIO("name,city,maths,science,english,attendance\nB,x,50,50,50,1\nA,y,60,40,50,1\nC,z,90,90,90,1\n"))
assert ranking(tie) == ["C", "A", "B"]`, solution: 'import pandas as pd\n\ndef ranking(df):\n    out = df.assign(total=df["maths"] + df["science"] + df["english"])\n    return out.sort_values(["total", "name"], ascending=[False, True])["name"].tolist()' } },
    { exercise: { task: { en: 'Write `subject_means(df)` returning a dict `{"maths": …, "science": …, "english": …}` of column averages rounded to 1 decimal (Python floats).', hi: '`subject_means(df)` likho jo column averages ki dict `{"maths": …, "science": …, "english": …}` 1 decimal round karke (Python floats) lautaye.' }, starter: 'import pandas as pd\n\ndef subject_means(df):\n    pass\n',
      test: TDF + c`r = subject_means(tdf())
assert r == {"maths": 76.3, "science": 73.8, "english": 76.0}, f"Got {r}"
assert all(type(v) is float for v in r.values())`, solution: 'import pandas as pd\n\ndef subject_means(df):\n    means = df[["maths", "science", "english"]].mean().round(1)\n    return {k: float(v) for k, v in means.items()}' } },
    { exercise: { task: { en: 'Write `city_counts(df)` returning a dict city → number of students, using `value_counts`.', hi: '`value_counts` se `city_counts(df)` likho jo dict city → students ki ginti lautaye.' }, starter: 'import pandas as pd\n\ndef city_counts(df):\n    pass\n',
      test: TDF + c`assert city_counts(tdf()) == {"Pune": 3, "Delhi": 2, "Jaipur": 1}`, solution: 'import pandas as pd\n\ndef city_counts(df):\n    return {city: int(n) for city, n in df["city"].value_counts().items()}' } },
    { exercise: { task: { en: 'Write `count_above(csv_text, subject, cutoff)` that reads CSV **text** with `pd.read_csv(io.StringIO(...))` and returns how many students scored more than `cutoff` in `subject` (a Python int).', hi: '`count_above(csv_text, subject, cutoff)` likho jo CSV **text** ko `pd.read_csv(io.StringIO(...))` se padhe aur lautaye ki kitne students ne `subject` mein `cutoff` se zyada score kiya (Python int).' }, starter: 'import io\nimport pandas as pd\n\ndef count_above(csv_text, subject, cutoff):\n    pass\n',
      test: TDF + c`r = count_above(_T, "maths", 80)
assert r == 3 and type(r) is int and count_above(_T, "english", 90) == 1`, solution: 'import io\nimport pandas as pd\n\ndef count_above(csv_text, subject, cutoff):\n    df = pd.read_csv(io.StringIO(csv_text))\n    return int((df[subject] > cutoff).sum())' } },
    { exercise: { task: { en: 'Write `tidy_columns(df)` returning a new DataFrame where `attendance` is renamed to `att` and the `city` column is dropped.', hi: '`tidy_columns(df)` likho jo naya DataFrame lautaye jisme `attendance` ka naam `att` ho aur `city` column hata diya ho.' }, starter: 'import pandas as pd\n\ndef tidy_columns(df):\n    pass\n',
      test: TDF + c`d = tdf()
out = tidy_columns(d)
assert out.columns.tolist() == ["name", "maths", "science", "english", "att"] and "city" in d.columns`, solution: 'import pandas as pd\n\ndef tidy_columns(df):\n    return df.rename(columns={"attendance": "att"}).drop(columns=["city"])' } },
    { exercise: { task: { en: 'Write `percent(df)` returning a Series named `"percent"`: each student\'s total over 300 as a percentage, rounded to 1 decimal.', hi: '`percent(df)` likho jo `"percent"` naam ki Series lautaye: har student ka total 300 mein se percentage, 1 decimal round.' }, starter: 'import pandas as pd\n\ndef percent(df):\n    pass\n',
      test: TDF + c`s = percent(tdf())
assert isinstance(s, pd.Series) and s.name == "percent" and s.tolist() == [73.0, 91.7, 53.7, 86.7, 66.3, 81.0]`, solution: 'import pandas as pd\n\ndef percent(df):\n    total = df["maths"] + df["science"] + df["english"]\n    return (total / 300 * 100).round(1).rename("percent")' } },
    { exercise: { task: { en: 'Write `nth_best(df, subject, n)` returning the name of the student with the n-th highest mark in `subject` (n = 1 is the best). Use `nlargest`.', hi: '`nth_best(df, subject, n)` likho jo `subject` mein n-ve sabse zyada marks wale student ka naam lautaye (n = 1 sabse achha). `nlargest` use karo.' }, starter: 'import pandas as pd\n\ndef nth_best(df, subject, n):\n    pass\n',
      test: TDF + c`assert nth_best(tdf(), "science", 1) == "Neha" and nth_best(tdf(), "science", 2) == "Isha" and nth_best(tdf(), "maths", 6) == "Arjun"`, solution: 'import pandas as pd\n\ndef nth_best(df, subject, n):\n    return df.nlargest(n, subject).iloc[-1]["name"]' } },
    { exercise: { task: { en: 'Write `prices_with_tax(prices, rate)` for a Series of prices (index = item names): return a new Series rounded to 2 decimals. Then write `expensive(prices, limit)` returning a list of item names priced above `limit`.', hi: 'Prices ki Series (index = item naam) ke liye `prices_with_tax(prices, rate)` likho: 2 decimal round ki nayi Series lautao. Phir `expensive(prices, limit)` likho jo `limit` se mehenge items ke naamon ki list lautaye.' }, starter: 'import pandas as pd\n\ndef prices_with_tax(prices, rate):\n    pass\n\ndef expensive(prices, limit):\n    pass\n',
      test: c`import pandas as pd
p = pd.Series([100, 250.5, 80], index=["pen", "bag", "book"])
t = prices_with_tax(p, 0.18)
assert isinstance(t, pd.Series) and t.to_dict() == {"pen": 118.0, "bag": 295.59, "book": 94.4}
assert expensive(p, 90) == ["pen", "bag"] and expensive(p, 1000) == []`, solution: 'import pandas as pd\n\ndef prices_with_tax(prices, rate):\n    return (prices * (1 + rate)).round(2)\n\ndef expensive(prices, limit):\n    return prices[prices > limit].index.tolist()' } },
    { exercise: { task: { en: 'Write `correct_mark(df, name, subject, new_mark)` returning a **copy** of `df` where that student\'s mark in `subject` is replaced, using a single `.loc[row_mask, subject] = …`.', hi: '`correct_mark(df, name, subject, new_mark)` likho jo `df` ki **copy** lautaye jisme us student ka `subject` mark badla ho, ek hi `.loc[row_mask, subject] = …` se.' }, starter: 'import pandas as pd\n\ndef correct_mark(df, name, subject, new_mark):\n    pass\n',
      test: TDF + c`d = tdf()
out = correct_mark(d, "Arjun", "maths", 58)
assert out.loc[out["name"] == "Arjun", "maths"].tolist() == [58] and out["maths"].sum() == d["maths"].sum() + 10
assert d.loc[d["name"] == "Arjun", "maths"].tolist() == [48], "Don't change the original"`, solution: 'import pandas as pd\n\ndef correct_mark(df, name, subject, new_mark):\n    out = df.copy()\n    out.loc[out["name"] == name, subject] = new_mark\n    return out' } },
    { exercise: { task: { en: 'Write `in_band(df, subject, lo, hi)` returning the names (table order) whose mark in `subject` is between `lo` and `hi` inclusive, using `between`.', hi: '`between` se `in_band(df, subject, lo, hi)` likho jo un naamon ko (table ke kram mein) lautaye jinke `subject` marks `lo` aur `hi` ke beech (dono shaamil) hon.' }, starter: 'import pandas as pd\n\ndef in_band(df, subject, lo, hi):\n    pass\n',
      test: TDF + c`assert in_band(tdf(), "maths", 67, 88) == ["Dev", "Neha", "Rohan", "Zoya"] and in_band(tdf(), "english", 0, 60) == []`, solution: 'import pandas as pd\n\ndef in_band(df, subject, lo, hi):\n    return df.loc[df[subject].between(lo, hi), "name"].tolist()' } },
    { exercise: { task: { en: 'Turn the list of order dicts `orders` into a DataFrame, add a column `amount` = qty × price, and print the total of all amounts.', hi: 'Order dicts ki list `orders` ko DataFrame banao, column `amount` = qty × price jodo, aur saare amounts ka total print karo.' }, starter: 'import pandas as pd\n\norders = [{"item": "pen", "qty": 3, "price": 10}, {"item": "bag", "qty": 1, "price": 450}, {"item": "book", "qty": 2, "price": 120}]\n',
      test: c`assert rerun() == "720"
assert rerun(orders=[{"item": "x", "qty": 5, "price": 2}]) == "10"`, solution: 'import pandas as pd\n\norders = [{"item": "pen", "qty": 3, "price": 10}, {"item": "bag", "qty": 1, "price": 450}, {"item": "book", "qty": 2, "price": 120}]\ndf = pd.DataFrame(orders)\ndf["amount"] = df["qty"] * df["price"]\nprint(df["amount"].sum())' } },
    { exercise: { task: { en: 'Write `report(df)` returning a DataFrame with only `name` and `total` columns for students whose attendance is at least 0.8, sorted by total (highest first), with a fresh 0, 1, 2… index (`reset_index(drop=True)`).', hi: '`report(df)` likho jo sirf `name` aur `total` columns wala DataFrame lautaye un students ka jinki attendance kam se kam 0.8 ho, total ke hisaab se sorted (sabse zyada pehle), naye 0, 1, 2… index ke saath (`reset_index(drop=True)`).' }, starter: 'import pandas as pd\n\ndef report(df):\n    pass\n',
      test: TDF + c`r = report(tdf())
assert r.columns.tolist() == ["name", "total"] and r.index.tolist() == [0, 1, 2, 3]
assert r["name"].tolist() == ["Isha", "Neha", "Zoya", "Dev"] and r["total"].tolist() == [275, 260, 243, 219]`, solution: 'import pandas as pd\n\ndef report(df):\n    out = df.assign(total=df["maths"] + df["science"] + df["english"])\n    out = out.loc[out["attendance"] >= 0.8, ["name", "total"]]\n    return out.sort_values("total", ascending=False).reset_index(drop=True)' } },
  ],
};
