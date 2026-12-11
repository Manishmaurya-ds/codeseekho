// Python › Data science › 4. Cleaning data with pandas. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'pandas-cleaning',
  title: { en: 'Cleaning messy data with pandas', hi: 'pandas se bikhra data saaf karna' },
  blocks: [
    { en: `Real data is messy. A form filled by hundreds of people, a spreadsheet passed around an office, or data scraped from websites will have:

- **missing values** (blank cells, "NA", "not known");
- **inconsistent text** ("varanasi", " VARANASI ", "Varanasi");
- **numbers stored as text** ("1,200", "Rs 950");
- **duplicates**, **impossible values** (age 250), **dates as text** in odd formats, and **codes** that mean the same thing ("F", "female").

Data scientists often say that 60–80% of their time goes into cleaning, because a model trained on dirty data gives wrong answers ("garbage in, garbage out"). The good news: pandas has a tool for each problem.

| Problem | Tools |
|---|---|
| find problems | \`df.info()\`, \`df.isna().sum()\`, \`df.duplicated().sum()\`, \`df["col"].unique()\`, \`describe()\` |
| messy column names | \`df.columns.str.strip().str.lower().str.replace(" ", "_")\` |
| messy text | \`.str.strip()\`, \`.str.lower()\`/\`.str.title()\`, \`.str.replace(...)\`, \`.replace({...})\` |
| numbers as text | \`pd.to_numeric(..., errors="coerce")\` (bad values become NaN) |
| missing values | \`dropna()\`, \`fillna(value)\`, \`ffill()\`, \`interpolate()\` |
| duplicates | \`drop_duplicates(subset=..., keep=...)\` |
| impossible values | \`between\`, \`where\`, \`clip\` |
| codes and categories | \`.map({...})\`, \`pd.cut\` for ranges |
| dates | \`pd.to_datetime(..., format=..., errors="coerce")\`, \`.dt.year\`, \`.dt.month\` |
| text patterns | \`.str.contains\`, \`.str.extract(regex)\`, \`.str.split\` |`,
      hi: `Asli data bikhra hota hai. Saikdon logon ka bhara form, office mein ghoomti spreadsheet, ya websites se nikala data mein hoga:

- **missing values** (khaali cells, "NA", "not known");
- **bemel text** ("varanasi", " VARANASI ", "Varanasi");
- **text mein rakhe numbers** ("1,200", "Rs 950");
- **duplicates**, **asambhav values** (age 250), ajeeb formats mein **text wali dates**, aur ek hi matlab wale **codes** ("F", "female").

Data scientists aksar kehte hain ki unka 60–80% samay safaai mein jaata hai, kyunki gande data par train hua model galat jawab deta hai ("garbage in, garbage out"). Achhi khabar: pandas mein har problem ka tool hai.

| Problem | Tools |
|---|---|
| problems dhoondhna | \`df.info()\`, \`df.isna().sum()\`, \`df.duplicated().sum()\`, \`df["col"].unique()\`, \`describe()\` |
| bikhre column names | \`df.columns.str.strip().str.lower().str.replace(" ", "_")\` |
| bikhra text | \`.str.strip()\`, \`.str.lower()\`/\`.str.title()\`, \`.str.replace(...)\`, \`.replace({...})\` |
| text mein numbers | \`pd.to_numeric(..., errors="coerce")\` (galat values NaN ban jaati hain) |
| missing values | \`dropna()\`, \`fillna(value)\`, \`ffill()\`, \`interpolate()\` |
| duplicates | \`drop_duplicates(subset=..., keep=...)\` |
| asambhav values | \`between\`, \`where\`, \`clip\` |
| codes aur categories | \`.map({...})\`, ranges ke liye \`pd.cut\` |
| dates | \`pd.to_datetime(..., format=..., errors="coerce")\`, \`.dt.year\`, \`.dt.month\` |
| text patterns | \`.str.contains\`, \`.str.extract(regex)\`, \`.str.split\` |` },

    { h: { en: 'Step 1: find the problems', hi: 'Step 1: problems dhoondho' } },
    { title: { en: 'A messy admissions sheet', hi: 'Bikhri admissions sheet' },
      code: c`import io
import pandas as pd

raw = """ Name ,City,Fees Paid,Join Date,Age,Gender
asha devi,  varanasi ,"1,200",15-07-2024,19,F
RAVI KUMAR,Patna,800,02-08-2024,,M
meera,LUCKNOW,,20-08-2024,21,female
Kabir,Varanasi,"Rs 950",05-09-2024,250,m
asha devi,  varanasi ,"1,200",15-07-2024,19,F
Sana,,700,not known,22,F
"""
df = pd.read_csv(io.StringIO(raw))
print(df.columns.tolist())
print(df.shape, df.duplicated().sum())
print(df.isna().sum().to_dict())
print(df["Gender"].unique().tolist())` },
    { how: { en: `- **Lines 4–11** six rows with almost every kind of mess. Look closely: spaces around names and cities, mixed capitals, "1,200" and "Rs 950" as text, a blank age, age 250, a duplicated row, "not known" as a date, and four ways of writing gender.
- **Line 13** even the column names are messy → [' Name ', 'City', 'Fees Paid', 'Join Date', 'Age', 'Gender'].
- **Line 14** \`duplicated()\` marks rows that repeat an earlier row → (6, 6) 1.
- **Line 15** \`isna().sum()\` counts missing values per column; blank cells became NaN → {' Name ': 0, 'City': 1, 'Fees Paid': 1, 'Join Date': 0, 'Age': 1, 'Gender': 0}.
- **Line 16** \`unique()\` reveals inconsistent codes → ['F', 'M', 'female', 'm'].

Write down every problem **before** fixing anything; then fix them one at a time.`,
      hi: `- **Line 4–11** chhah rows jinme lagbhag har tarah ka bikhraav hai. Dhyaan se dekho: naamon aur cities ke aas-paas spaces, mile-jule capitals, text mein "1,200" aur "Rs 950", khaali age, age 250, dohraayi row, date ki jagah "not known", aur gender likhne ke chaar tareeke.
- **Line 13** column names bhi bikhre hain → [' Name ', 'City', 'Fees Paid', 'Join Date', 'Age', 'Gender'].
- **Line 14** \`duplicated()\` pichhli row dohraane wali rows chinhit karta hai → (6, 6) 1.
- **Line 15** \`isna().sum()\` har column ki missing values ginta hai; khaali cells NaN ban gaye → {' Name ': 0, 'City': 1, 'Fees Paid': 1, 'Join Date': 0, 'Age': 1, 'Gender': 0}.
- **Line 16** \`unique()\` bemel codes dikhata hai → ['F', 'M', 'female', 'm'].

Kuch bhi theek karne se **pehle** har problem likh lo; phir ek-ek karke theek karo.` } },

    { h: { en: 'Step 2: names, text and duplicates', hi: 'Step 2: names, text aur duplicates' } },
    { title: { en: 'Tidying column names and text', hi: 'Column names aur text saaf karna' },
      code: c`import io
import pandas as pd

raw = " Name ,City,Fees Paid\nasha devi,  varanasi ,1200\nRAVI KUMAR,Patna,800\nmeera,LUCKNOW,\nasha devi,  varanasi ,1200\nSana,,700\n"
df = pd.read_csv(io.StringIO(raw))

df.columns = df.columns.str.strip().str.lower().str.replace(" ", "_")
df = df.drop_duplicates().reset_index(drop=True)
df["name"] = df["name"].str.strip().str.title()
df["city"] = df["city"].str.strip().str.title().replace({"Bombay": "Mumbai"})
print(df.columns.tolist())
print(df["name"].tolist())
print(df["city"].tolist())
print(df["city"].fillna("Unknown").tolist())` },
    { how: { en: `- **Line 7** \`df.columns\` supports the same \`.str\` methods as text columns: strip spaces, lowercase, spaces → underscores. Names like \`fees_paid\` are easy to type and work as \`df.fees_paid\` too.
- **Line 8** \`drop_duplicates()\` removes exact repeats; \`reset_index(drop=True)\` renumbers rows 0, 1, 2…
- **Line 9** \`.str.strip().str.title()\` cleans and capitalises each word → ['Asha Devi', 'Ravi Kumar', 'Meera', 'Sana'].
- **Line 10** \`replace({old: new})\` fixes known aliases (no Bombay here, but this is how you'd merge old city names).
- **Lines 11–13** → ['name', 'city', 'fees_paid'] and cities ['Varanasi', 'Patna', 'Lucknow', nan]. String methods skip missing values safely.
- **Line 14** \`fillna("Unknown")\` fills the gap with a label → ['Varanasi', 'Patna', 'Lucknow', 'Unknown'].`,
      hi: `- **Line 7** \`df.columns\` text columns jaise hi \`.str\` methods support karta hai: spaces hatao, lowercase, spaces → underscores. \`fees_paid\` jaise naam type karne mein aasaan aur \`df.fees_paid\` ki tarah bhi chalte hain.
- **Line 8** \`drop_duplicates()\` bilkul dohraaye hataata hai; \`reset_index(drop=True)\` rows ko 0, 1, 2… dobara number deta hai.
- **Line 9** \`.str.strip().str.title()\` har shabd saaf aur capital karta hai → ['Asha Devi', 'Ravi Kumar', 'Meera', 'Sana'].
- **Line 10** \`replace({old: new})\` jaane-pehchaane aliases theek karta hai (yahan Bombay nahi, par purane city naam aise milate hain).
- **Line 11–13** → ['name', 'city', 'fees_paid'] aur cities ['Varanasi', 'Patna', 'Lucknow', nan]. String methods missing values ko surakshit chhod dete hain.
- **Line 14** \`fillna("Unknown")\` khaali jagah label se bharta hai → ['Varanasi', 'Patna', 'Lucknow', 'Unknown'].` } },

    { h: { en: 'Step 3: numbers, missing values, impossible values, codes', hi: 'Step 3: numbers, missing values, asambhav values, codes' } },
    { title: { en: 'Making columns usable for maths', hi: 'Columns ko ganit ke laayak banana' },
      code: c`import numpy as np
import pandas as pd

df = pd.DataFrame({
    "fees_paid": ["1,200", "800", None, "Rs 950", "700", "free"],
    "age": [19, np.nan, 21, 250, 22, 18],
    "gender": ["F", "M", "female", "m", "F", "x"],
})
digits = df["fees_paid"].str.replace(r"[^\d.]", "", regex=True)
df["fees_paid"] = pd.to_numeric(digits, errors="coerce")
print(df["fees_paid"].tolist())

df["age"] = df["age"].where(df["age"].between(5, 100))
print(df["age"].tolist())
df["age"] = df["age"].fillna(df["age"].median())
df["fees_paid"] = df["fees_paid"].fillna(0)
print(df["age"].tolist(), df["fees_paid"].tolist())

codes = {"f": "Female", "female": "Female", "m": "Male", "male": "Male"}
df["gender"] = df["gender"].str.lower().map(codes).fillna("Unknown")
print(df["gender"].tolist())` },
    { how: { en: `- **Line 9** a regular expression: remove every character that's **not** a digit or a dot. "1,200" → "1200", "Rs 950" → "950", "free" → "".
- **Line 10** \`pd.to_numeric(..., errors="coerce")\` converts to numbers; anything that can't be converted (like "") becomes NaN instead of crashing → [1200.0, 800.0, nan, 950.0, 700.0, nan].
- **Line 13** \`where(condition)\` keeps values where the condition is True and puts NaN elsewhere: age 250 is impossible, so it becomes missing → [19.0, nan, 21.0, nan, 22.0, 18.0].
- **Line 15** fill missing ages with the **median** (20.0), which isn't pulled around by extreme values the way the mean is.
- **Line 16** for fees, a missing value probably means nothing was paid, so 0 → [19.0, 20.0, 21.0, 20.0, 22.0, 18.0] [1200.0, 800.0, 0.0, 950.0, 700.0, 0.0].
- **Lines 19–20** lowercase first, then \`map\` each known code to one clean label; unknown codes become NaN, which we label → ['Female', 'Male', 'Female', 'Male', 'Female', 'Unknown'].

**Choosing a fill value is a decision, not a formula**: think about what a missing value *means* in that column, and keep a note of what you did.`,
      hi: `- **Line 9** regular expression: har wo character hatao jo digit ya dot **nahi** hai. "1,200" → "1200", "Rs 950" → "950", "free" → "".
- **Line 10** \`pd.to_numeric(..., errors="coerce")\` numbers mein badalta hai; jo na badle (jaise "") crash ki jagah NaN ban jaata hai → [1200.0, 800.0, nan, 950.0, 700.0, nan].
- **Line 13** \`where(condition)\` jahan condition True hai wahan values rakhta hai aur baaki jagah NaN: age 250 asambhav hai, isliye missing ban jaati hai → [19.0, nan, 21.0, nan, 22.0, 18.0].
- **Line 15** missing ages ko **median** (20.0) se bharo, jo mean ki tarah chhoti-badi values se kheencha nahi jaata.
- **Line 16** fees mein missing ka matlab shayad kuch nahi diya, isliye 0 → [19.0, 20.0, 21.0, 20.0, 22.0, 18.0] [1200.0, 800.0, 0.0, 950.0, 700.0, 0.0].
- **Line 19–20** pehle lowercase, phir \`map\` har jaane code ko ek saaf label deta hai; anjaan codes NaN bante hain, jinhe label dete hain → ['Female', 'Male', 'Female', 'Male', 'Female', 'Unknown'].

**Fill value chunna faisla hai, formula nahi**: socho us column mein missing ka *matlab* kya hai, aur jo kiya uska note rakho.` } },

    { h: { en: 'Step 4: dates, ranges and text patterns', hi: 'Step 4: dates, ranges aur text patterns' } },
    { title: { en: 'to_datetime, pd.cut, str.extract, ffill', hi: 'to_datetime, pd.cut, str.extract, ffill' },
      code: c`import pandas as pd

dates = pd.Series(["15-07-2024", "02-08-2024", "20-08-2024", "not known"])
parsed = pd.to_datetime(dates, format="%d-%m-%Y", errors="coerce")
print(parsed.dt.strftime("%Y-%m-%d").tolist())
print(parsed.dt.month.tolist(), parsed.dt.day_name().tolist())
print(parsed.isna().sum(), (parsed.max() - parsed.min()).days)

ages = pd.Series([4, 17, 25, 42, 67])
groups = pd.cut(ages, bins=[0, 12, 19, 59, 120], labels=["child", "teen", "adult", "senior"])
print(groups.astype(str).tolist())

addresses = pd.Series(["Lanka, Varanasi 221005", "Boring Road Patna-800001", "no pin here"])
print(addresses.str.extract(r"(\d{6})")[0].fillna("missing").tolist())
print(addresses.str.contains("Patna").tolist(), addresses.str.split(",").str[0].tolist())

prices = pd.Series([100.0, None, None, 104.0, None])
print(prices.ffill().tolist())
print(prices.interpolate().round(2).tolist())` },
    { how: { en: `- **Line 4** \`to_datetime\` with an explicit \`format\` (day-month-year here, as in India) avoids confusing 02-08 with 8 February. \`errors="coerce"\` turns "not known" into **NaT** (not a time).
- **Line 5** → ['2024-07-15', '2024-08-02', '2024-08-20', nan].
- **Line 6** the \`.dt\` accessor reads parts of dates → [7.0, 8.0, 8.0, nan] ['Monday', 'Friday', 'Tuesday', nan].
- **Line 7** subtracting dates gives a duration → 1 36.
- **Lines 10–11** \`pd.cut\` puts numbers into labelled **ranges** (bins (0, 12], (12, 19]…) → ['child', 'teen', 'adult', 'adult', 'senior'].
- **Line 14** \`str.extract\` pulls out the part of each text matching a regex group, here a 6-digit PIN code → ['221005', '800001', 'missing'].
- **Line 15** → [False, True, False] ['Lanka', 'Boring Road Patna-800001', 'no pin here'].
- **Line 18** for time series like daily prices, \`ffill\` (forward fill) carries the last known value forward → [100.0, 100.0, 100.0, 104.0, 104.0].
- **Line 19** \`interpolate\` draws a straight line between known values → [100.0, 101.33, 102.67, 104.0, 104.0].`,
      hi: `- **Line 4** saaf \`format\` (yahan din-mahina-saal, jaise Bharat mein) ke saath \`to_datetime\` 02-08 ko 8 February samajhne ki galti se bachata hai. \`errors="coerce"\` "not known" ko **NaT** (not a time) bana deta hai.
- **Line 5** → ['2024-07-15', '2024-08-02', '2024-08-20', nan].
- **Line 6** \`.dt\` accessor dates ke hisse padhta hai → [7.0, 8.0, 8.0, nan] ['Monday', 'Friday', 'Tuesday', nan].
- **Line 7** dates ghataane se avadhi milti hai → 1 36.
- **Line 10–11** \`pd.cut\` numbers ko label wali **ranges** mein daalta hai (bins (0, 12], (12, 19]…) → ['child', 'teen', 'adult', 'adult', 'senior'].
- **Line 14** \`str.extract\` har text se regex group se match hone wala hissa nikaalta hai, yahan 6-digit PIN code → ['221005', '800001', 'missing'].
- **Line 15** → [False, True, False] ['Lanka', 'Boring Road Patna-800001', 'no pin here'].
- **Line 18** daily prices jaisi time series ke liye \`ffill\` (forward fill) aakhri jaani value aage le jaata hai → [100.0, 100.0, 100.0, 104.0, 104.0].
- **Line 19** \`interpolate\` jaani values ke beech seedhi line kheenchta hai → [100.0, 101.33, 102.67, 104.0, 104.0].` } },
    { title: { en: 'Row-by-row logic with apply', hi: 'apply se row-by-row logic' },
      code: c`import pandas as pd

people = pd.DataFrame({"name": ["Asha", "Ravi", "Meera"], "height_cm": [158, 175, 165], "weight_kg": [52, 90, 60]})
people["bmi"] = (people["weight_kg"] / (people["height_cm"] / 100) ** 2).round(1)


def category(bmi):
    if bmi < 18.5:
        return "under"
    if bmi < 25:
        return "normal"
    return "over"


people["category"] = people["bmi"].apply(category)
people["label"] = people.apply(lambda row: f"{row['name']} ({row['category']})", axis=1)
print(people[["name", "bmi", "category"]])
print(people["label"].tolist())` },
    { how: { en: `- **Line 4** vectorised maths on whole columns: always the first choice, fast and short.
- **Lines 7–12** some rules are easier to write as a normal function.
- **Line 15** \`Series.apply(func)\` calls the function once per value → normal / over / normal.
- **Line 16** \`DataFrame.apply(func, axis=1)\` calls it once per **row** (the row is a Series), when the rule needs several columns.
- **Line 17** → Asha 20.8 normal / Ravi 29.4 over / Meera 22.0 normal.
- **Line 18** → ['Asha (normal)', 'Ravi (over)', 'Meera (normal)'].

\`apply\` is a Python loop in disguise, so it's slower than vectorised code on big data. Prefer column maths, \`np.where\`, \`map\` or \`pd.cut\` when they fit.`,
      hi: `- **Line 4** poore columns par vectorised ganit: hamesha pehla chunaav, tez aur chhota.
- **Line 7–12** kuch niyam normal function ki tarah likhna aasaan hota hai.
- **Line 15** \`Series.apply(func)\` har value ke liye function ek baar bulata hai → normal / over / normal.
- **Line 16** \`DataFrame.apply(func, axis=1)\` har **row** ke liye ek baar bulata hai (row ek Series hai), jab niyam ko kai columns chahiye.
- **Line 17** → Asha 20.8 normal / Ravi 29.4 over / Meera 22.0 normal.
- **Line 18** → ['Asha (normal)', 'Ravi (over)', 'Meera (normal)'].

\`apply\` chhupa hua Python loop hai, isliye bade data par vectorised code se dheema hai. Jab fit ho to column ganit, \`np.where\`, \`map\` ya \`pd.cut\` chuno.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\ns = pd.Series(["5", "x", "7"])\nprint(pd.to_numeric(s, errors="coerce").tolist())', answer: '[5.0, nan, 7.0]', out: true, why: { en: 'Bad values become NaN, so the column is float.', hi: 'Galat values NaN banti hain, isliye column float hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\ns = pd.Series(["  Pune", "PUNE ", "pune"])\nprint(s.str.strip().str.title().nunique())', answer: '1', out: true, why: { en: 'All three become "Pune".', hi: 'Teeno "Pune" ban jaate hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\ns = pd.Series([1.0, None, 3.0])\nprint(s.fillna(s.mean()).tolist())', answer: '[1.0, 2.0, 3.0]', out: true, why: { en: 'The mean ignores the missing value: (1 + 3) / 2.', hi: 'Mean missing value chhod deta hai: (1 + 3) / 2.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\ndf = pd.DataFrame({"a": [1, 1, 2], "b": [5, 5, 6]})\nprint(len(df.drop_duplicates()))', answer: '2', out: true, why: { en: 'The second row repeats the first.', hi: 'Doosri row pehli ko dohraati hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\ns = pd.Series([10.0, None, None, 13.0])\nprint(s.ffill().tolist())', answer: '[10.0, 10.0, 10.0, 13.0]', out: true, why: { en: 'Forward fill copies the last known value.', hi: 'Forward fill aakhri jaani value copy karta hai.' } },
      { q: { en: 'Why give `to_datetime` an explicit `format`?', hi: '`to_datetime` ko saaf `format` kyun dein?' }, options: [{ en: 'So 02-08 is read the way your data means it (day-month or month-day)', hi: 'Taaki 02-08 waise padha jaaye jaise data ka matlab hai (din-mahina ya mahina-din)' }, { en: 'It is required', hi: 'Ye zaroori hai' }, { en: 'To make dates into strings', hi: 'Dates ko strings banane ke liye' }], answer: 0, why: { en: 'Guessing can silently swap day and month.', hi: 'Andaaza chupchaap din aur mahina badal sakta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\nprint(pd.cut(pd.Series([5, 15]), bins=[0, 10, 20], labels=["low", "high"]).astype(str).tolist())', answer: "['low', 'high']", out: true, why: { en: 'Each number falls in one range.', hi: 'Har number ek range mein girta hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `clean_columns(df)` returning a copy whose column names are stripped, lowercased, and have spaces (and dashes) replaced by underscores.', hi: '`clean_columns(df)` likho jo aisi copy lautaye jiske column names strip, lowercase hon, aur spaces (aur dashes) underscores se badle hon.' }, starter: 'import pandas as pd\n\ndef clean_columns(df):\n    pass\n',
      test: c`import pandas as pd
d = pd.DataFrame(columns=[" Student Name", "Fees Paid ", "Roll-No", "AGE"])
out = clean_columns(d)
assert out.columns.tolist() == ["student_name", "fees_paid", "roll_no", "age"], f"Got {out.columns.tolist()}"
assert d.columns.tolist()[0] == " Student Name", "Don't change the original"`, solution: 'import pandas as pd\n\ndef clean_columns(df):\n    out = df.copy()\n    out.columns = out.columns.str.strip().str.lower().str.replace(r"[ -]+", "_", regex=True)\n    return out' } },
    { exercise: { task: { en: 'Write `missing_report(df)` returning a dict column → number of missing values, **only** for columns that have at least one missing value.', hi: '`missing_report(df)` likho jo dict column → missing values ki ginti lautaye, **sirf** un columns ke liye jinme kam se kam ek missing value ho.' }, starter: 'import pandas as pd\n\ndef missing_report(df):\n    pass\n',
      test: c`import numpy as np, pandas as pd
d = pd.DataFrame({"a": [1, np.nan, 3], "b": ["x", "y", "z"], "c": [None, None, 1.0]})
assert missing_report(d) == {"a": 1, "c": 2} and missing_report(pd.DataFrame({"x": [1]})) == {}`, solution: 'import pandas as pd\n\ndef missing_report(df):\n    counts = df.isna().sum()\n    return {col: int(n) for col, n in counts.items() if n > 0}' } },
    { exercise: { task: { en: 'Write `fill_median(df, col)` returning a copy where missing values in `col` are replaced by that column\'s median.', hi: '`fill_median(df, col)` likho jo copy lautaye jisme `col` ki missing values us column ke median se badli hon.' }, starter: 'import pandas as pd\n\ndef fill_median(df, col):\n    pass\n',
      test: c`import numpy as np, pandas as pd
d = pd.DataFrame({"age": [19, np.nan, 25, 21, np.nan], "x": [1, 2, 3, 4, 5]})
out = fill_median(d, "age")
assert out["age"].tolist() == [19, 21, 25, 21, 21] and d["age"].isna().sum() == 2`, solution: 'import pandas as pd\n\ndef fill_median(df, col):\n    out = df.copy()\n    out[col] = out[col].fillna(out[col].median())\n    return out' } },
    { exercise: { task: { en: 'Write `drop_incomplete(df, required)` that removes rows with a missing value in **any** of the `required` columns (other columns may be missing) and renumbers the index.', hi: '`drop_incomplete(df, required)` likho jo `required` columns mein se **kisi bhi** mein missing value wali rows hataye (baaki columns missing ho sakte hain) aur index dobara number kare.' }, starter: 'import pandas as pd\n\ndef drop_incomplete(df, required):\n    pass\n',
      test: c`import numpy as np, pandas as pd
d = pd.DataFrame({"name": ["A", None, "C", "D"], "phone": ["1", "2", None, "4"], "notes": [None, "x", "y", None]})
out = drop_incomplete(d, ["name", "phone"])
assert out["name"].tolist() == ["A", "D"] and out.index.tolist() == [0, 1]
assert len(drop_incomplete(d, ["notes"])) == 2`, solution: 'import pandas as pd\n\ndef drop_incomplete(df, required):\n    return df.dropna(subset=required).reset_index(drop=True)' } },
    { exercise: { task: { en: 'Write `clean_city(s)` for a Series of city names: strip spaces, title-case, map old names (`"Bombay"` → `"Mumbai"`, `"Calcutta"` → `"Kolkata"`, `"Madras"` → `"Chennai"`), and fill missing with `"Unknown"`. Return a Series.', hi: 'City naamon ki Series ke liye `clean_city(s)` likho: spaces hatao, title-case karo, purane naam badlo (`"Bombay"` → `"Mumbai"`, `"Calcutta"` → `"Kolkata"`, `"Madras"` → `"Chennai"`), aur missing ko `"Unknown"` se bharo. Series lautao.' }, starter: 'import pandas as pd\n\ndef clean_city(s):\n    pass\n',
      test: c`import pandas as pd
s = pd.Series(["  bombay", "PUNE ", None, "calcutta", "madras", "Mumbai"])
assert clean_city(s).tolist() == ["Mumbai", "Pune", "Unknown", "Kolkata", "Chennai", "Mumbai"]`, solution: 'import pandas as pd\n\nOLD = {"Bombay": "Mumbai", "Calcutta": "Kolkata", "Madras": "Chennai"}\n\ndef clean_city(s):\n    return s.str.strip().str.title().replace(OLD).fillna("Unknown")' } },
    { exercise: { task: { en: 'Write `parse_money(s)` that turns a Series of texts like `"Rs 1,200"`, `"₹450.50"`, `"300"`, `""` or `"free"` into floats (NaN where there is no number). Remove everything except digits and the dot, then use `pd.to_numeric(..., errors="coerce")`.', hi: '`parse_money(s)` likho jo `"Rs 1,200"`, `"₹450.50"`, `"300"`, `""` ya `"free"` jaise texts ki Series ko floats banaye (jahan number na ho wahan NaN). Digits aur dot ke alawa sab hatao, phir `pd.to_numeric(..., errors="coerce")` use karo.' }, starter: 'import pandas as pd\n\ndef parse_money(s):\n    pass\n',
      test: c`import pandas as pd
out = parse_money(pd.Series(["Rs 1,200", "₹450.50", "300", "", "free", None]))
assert out.iloc[:3].tolist() == [1200.0, 450.5, 300.0] and out.iloc[3:].isna().all()`, solution: 'import pandas as pd\n\ndef parse_money(s):\n    digits = s.str.replace(r"[^\\d.]", "", regex=True)\n    return pd.to_numeric(digits, errors="coerce")' } },
    { exercise: { task: { en: 'Students sometimes submit a form twice. Write `latest_submissions(df)` that keeps only the **last** row for each `email` (emails compared ignoring case and spaces), keeps the original row order of what remains, and renumbers the index.', hi: 'Students kabhi form do baar bhar dete hain. `latest_submissions(df)` likho jo har `email` ki sirf **aakhri** row rakhe (emails case aur spaces ignore karke compare), bachi rows ka asli kram rakhe, aur index dobara number kare.' }, starter: 'import pandas as pd\n\ndef latest_submissions(df):\n    pass\n',
      test: c`import pandas as pd
d = pd.DataFrame({"email": ["a@x.com", "B@x.com ", "A@X.com", "c@x.com", "b@x.com"], "answer": [1, 2, 3, 4, 5]})
out = latest_submissions(d)
assert out["answer"].tolist() == [3, 4, 5] and out.index.tolist() == [0, 1, 2], f"Got {out['answer'].tolist()}"`, solution: 'import pandas as pd\n\ndef latest_submissions(df):\n    key = df["email"].str.strip().str.lower()\n    return df[~key.duplicated(keep="last")].reset_index(drop=True)' } },
    { exercise: { task: { en: 'Write `orders_per_month(dates)` for a Series of `"DD-MM-YYYY"` texts (some invalid): parse them with `format="%d-%m-%Y"` and `errors="coerce"`, ignore the invalid ones, and return a dict month number → number of orders.', hi: '`"DD-MM-YYYY"` texts ki Series (kuch galat) ke liye `orders_per_month(dates)` likho: `format="%d-%m-%Y"` aur `errors="coerce"` se parse karo, galat wale chhodo, aur dict month number → orders ki ginti lautao.' }, starter: 'import pandas as pd\n\ndef orders_per_month(dates):\n    pass\n',
      test: c`import pandas as pd
s = pd.Series(["15-07-2024", "02-08-2024", "20-08-2024", "31-02-2024", "soon", "01-12-2023"])
assert orders_per_month(s) == {7: 1, 8: 2, 12: 1}, f"Got {orders_per_month(s)}"`, solution: 'import pandas as pd\n\ndef orders_per_month(dates):\n    parsed = pd.to_datetime(dates, format="%d-%m-%Y", errors="coerce").dropna()\n    return {int(m): int(n) for m, n in parsed.dt.month.value_counts().items()}' } },
    { exercise: { task: { en: 'Write `age_groups(ages)` returning a list of labels using `pd.cut` with bins 0–12 `"child"`, 13–19 `"teen"`, 20–59 `"adult"`, 60–120 `"senior"`.', hi: '`pd.cut` se `age_groups(ages)` likho jo labels ki list lautaye: bins 0–12 `"child"`, 13–19 `"teen"`, 20–59 `"adult"`, 60–120 `"senior"`.' }, starter: 'import pandas as pd\n\ndef age_groups(ages):\n    pass\n',
      test: c`import pandas as pd
assert age_groups(pd.Series([4, 12, 13, 19, 20, 59, 60, 95])) == ["child", "child", "teen", "teen", "adult", "adult", "senior", "senior"]`, solution: 'import pandas as pd\n\ndef age_groups(ages):\n    groups = pd.cut(ages, bins=[0, 12, 19, 59, 120], labels=["child", "teen", "adult", "senior"])\n    return groups.astype(str).tolist()' } },
    { exercise: { task: { en: 'Write `clean_gender(s)` mapping any capitalisation of `"m"`, `"male"` to `"Male"` and `"f"`, `"female"` to `"Female"` (after stripping spaces); everything else (including missing) becomes `"Unknown"`.', hi: '`clean_gender(s)` likho jo (spaces hata kar) `"m"`, `"male"` ke kisi bhi capitalisation ko `"Male"` aur `"f"`, `"female"` ko `"Female"` banaye; baaki sab (missing samet) `"Unknown"`.' }, starter: 'import pandas as pd\n\ndef clean_gender(s):\n    pass\n',
      test: c`import pandas as pd
s = pd.Series(["F", " male", "FEMALE", "m", "x", None, "Female "])
assert clean_gender(s).tolist() == ["Female", "Male", "Female", "Male", "Unknown", "Unknown", "Female"]`, solution: 'import pandas as pd\n\nCODES = {"m": "Male", "male": "Male", "f": "Female", "female": "Female"}\n\ndef clean_gender(s):\n    return s.str.strip().str.lower().map(CODES).fillna("Unknown")' } },
    { exercise: { task: { en: 'Write `remove_impossible(df, col, lo, hi)` returning a copy where values in `col` outside lo…hi (inclusive) become NaN (use `where` and `between`).', hi: '`remove_impossible(df, col, lo, hi)` likho jo copy lautaye jisme `col` ki lo…hi (dono shaamil) ke bahar ki values NaN ban jaayein (`where` aur `between` use karo).' }, starter: 'import pandas as pd\n\ndef remove_impossible(df, col, lo, hi):\n    pass\n',
      test: c`import pandas as pd
d = pd.DataFrame({"age": [19, 250, -3, 45, 5]})
out = remove_impossible(d, "age", 5, 100)
assert out["age"].isna().tolist() == [False, True, True, False, False] and d["age"].tolist() == [19, 250, -3, 45, 5]`, solution: 'import pandas as pd\n\ndef remove_impossible(df, col, lo, hi):\n    out = df.copy()\n    out[col] = out[col].where(out[col].between(lo, hi))\n    return out' } },
    { exercise: { task: { en: 'Write `iqr_outliers(s)` returning a sorted list of values below Q1 − 1.5·IQR or above Q3 + 1.5·IQR, where Q1/Q3 are the 25th/75th percentiles (`s.quantile`) and IQR = Q3 − Q1. This is the rule box plots use.', hi: '`iqr_outliers(s)` likho jo Q1 − 1.5·IQR se kam ya Q3 + 1.5·IQR se zyada values ki sorted list lautaye, jahan Q1/Q3 25th/75th percentiles (`s.quantile`) aur IQR = Q3 − Q1. Box plots yahi niyam use karte hain.' }, starter: 'import pandas as pd\n\ndef iqr_outliers(s):\n    pass\n',
      test: c`import pandas as pd
assert iqr_outliers(pd.Series([52, 55, 58, 60, 61, 63, 65, 140, 3])) == [3, 140]
assert iqr_outliers(pd.Series([10, 11, 12, 13])) == []`, solution: 'import pandas as pd\n\ndef iqr_outliers(s):\n    q1, q3 = s.quantile(0.25), s.quantile(0.75)\n    iqr = q3 - q1\n    out = s[(s < q1 - 1.5 * iqr) | (s > q3 + 1.5 * iqr)]\n    return sorted(out.tolist())' } },
    { exercise: { task: { en: 'Write `pincodes(addresses)` returning a list with the 6-digit PIN code found in each address (use `str.extract`), or `"missing"` when there isn\'t one.', hi: '`pincodes(addresses)` likho jo har address mein mila 6-digit PIN code list mein lautaye (`str.extract` use karo), ya na mile to `"missing"`.' }, starter: 'import pandas as pd\n\ndef pincodes(addresses):\n    pass\n',
      test: c`import pandas as pd
s = pd.Series(["Lanka, Varanasi 221005", "Sector 62, Noida-201309", "Near temple", "Pin: 110001, Delhi"])
assert pincodes(s) == ["221005", "201309", "missing", "110001"]`, solution: 'import pandas as pd\n\ndef pincodes(addresses):\n    return addresses.str.extract(r"(\\d{6})")[0].fillna("missing").tolist()' } },
    { exercise: { task: { en: 'Write `domain_counts(emails)` returning a dict email domain (the part after `@`, lowercased and stripped) → count.', hi: '`domain_counts(emails)` likho jo dict email domain (`@` ke baad ka hissa, lowercase aur strip) → ginti lautaye.' }, starter: 'import pandas as pd\n\ndef domain_counts(emails):\n    pass\n',
      test: c`import pandas as pd
s = pd.Series(["a@Gmail.com", "b@gmail.com ", "c@iitm.ac.in", "d@yahoo.co.in", "e@IITM.ac.in"])
assert domain_counts(s) == {"gmail.com": 2, "iitm.ac.in": 2, "yahoo.co.in": 1}`, solution: 'import pandas as pd\n\ndef domain_counts(emails):\n    domains = emails.str.strip().str.lower().str.split("@").str[1]\n    return {d: int(n) for d, n in domains.value_counts().items()}' } },
    { exercise: { task: { en: 'Write `fill_prices(s)` for a Series of daily prices with gaps: forward-fill, and if the **first** values are missing, fill those with the first known price (back-fill). Return a list.', hi: 'Gaps wali daily prices ki Series ke liye `fill_prices(s)` likho: forward-fill karo, aur agar **pehli** values missing hon to unhe pehli jaani price se bharo (back-fill). List lautao.' }, starter: 'import pandas as pd\n\ndef fill_prices(s):\n    pass\n',
      test: c`import pandas as pd
assert fill_prices(pd.Series([None, None, 100.0, None, 104.0, None])) == [100.0, 100.0, 100.0, 100.0, 104.0, 104.0]`, solution: 'import pandas as pd\n\ndef fill_prices(s):\n    return s.ffill().bfill().tolist()' } },
    { exercise: { task: { en: 'Write `add_bmi(df)` returning a copy with `bmi` = weight_kg ÷ (height_cm/100)², rounded to 1 decimal, and `category` (`"under"` < 18.5 ≤ `"normal"` < 25 ≤ `"over"`), using `pd.cut` **or** `apply`.', hi: '`add_bmi(df)` likho jo copy lautaye jisme `bmi` = weight_kg ÷ (height_cm/100)², 1 decimal round, aur `category` (`"under"` < 18.5 ≤ `"normal"` < 25 ≤ `"over"`) ho, `pd.cut` **ya** `apply` se.' }, starter: 'import pandas as pd\n\ndef add_bmi(df):\n    pass\n',
      test: c`import pandas as pd
d = pd.DataFrame({"height_cm": [158, 175, 165, 180], "weight_kg": [44, 90, 60, 81]})
out = add_bmi(d)
assert out["bmi"].tolist() == [17.6, 29.4, 22.0, 25.0] and out["category"].astype(str).tolist() == ["under", "over", "normal", "over"]
assert "bmi" not in d.columns`, solution: 'import pandas as pd\n\ndef category(bmi):\n    if bmi < 18.5:\n        return "under"\n    if bmi < 25:\n        return "normal"\n    return "over"\n\ndef add_bmi(df):\n    out = df.copy()\n    out["bmi"] = (out["weight_kg"] / (out["height_cm"] / 100) ** 2).round(1)\n    out["category"] = out["bmi"].apply(category)\n    return out' } },
    { exercise: { task: { en: 'Write a full cleaning pipeline `clean_marks(df)` for columns `name` and `marks` (text): strip and title-case names, turn marks into numbers (bad values → NaN), drop rows with no name, fill missing marks with 0, drop duplicate names keeping the **first**, and return the result sorted by marks (highest first; equal marks keep their order, so use `kind="stable"`) with a fresh index.', hi: '`name` aur `marks` (text) columns ke liye poori cleaning pipeline `clean_marks(df)` likho: naam strip aur title-case karo, marks ko numbers banao (galat values → NaN), bina naam wali rows hatao, missing marks 0 se bharo, duplicate naamon mein **pehla** rakho, aur result marks ke hisaab se sorted (sabse zyada pehle; barabar marks apna kram rakhein, isliye `kind="stable"`) naye index ke saath lautao.' }, starter: 'import pandas as pd\n\ndef clean_marks(df):\n    pass\n',
      test: c`import pandas as pd
d = pd.DataFrame({"name": ["  asha", "RAVI", None, "meera ", "Asha", "kabir"], "marks": ["88", "absent", "70", " 92", "50", None]})
out = clean_marks(d)
assert out["name"].tolist() == ["Meera", "Asha", "Ravi", "Kabir"], f"Got {out['name'].tolist()}"
assert out["marks"].tolist() == [92, 88, 0, 0] and out.index.tolist() == [0, 1, 2, 3]`, solution: 'import pandas as pd\n\ndef clean_marks(df):\n    out = df.copy()\n    out["name"] = out["name"].str.strip().str.title()\n    out["marks"] = pd.to_numeric(out["marks"].str.strip(), errors="coerce")\n    out = out.dropna(subset=["name"])\n    out["marks"] = out["marks"].fillna(0)\n    out = out.drop_duplicates(subset="name", keep="first")\n    return out.sort_values("marks", ascending=False, kind="stable").reset_index(drop=True)' } },
  ],
};
