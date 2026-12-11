// Python › Data science › 5. pandas: groupby, pivot tables, merge, reshape, time series. Original lesson for CodeSeekho.
const c = String.raw;

// The orders CSV as one Python string literal (keeps example line numbers short).
const ORDERS = '"order_id,date,city,category,qty,price\\n1,2024-01-05,Varanasi,Books,2,250\\n2,2024-01-17,Patna,Stationery,10,20\\n3,2024-02-02,Varanasi,Stationery,5,20\\n4,2024-02-14,Lucknow,Books,1,450\\n5,2024-02-20,Patna,Books,3,250\\n6,2024-03-03,Varanasi,Electronics,1,1200\\n7,2024-03-15,Lucknow,Stationery,8,20\\n8,2024-03-28,Patna,Electronics,2,900\\n"';

// Test data (different from the examples).
const TD = c`import pandas as pd
def tord():
    return pd.DataFrame({
        "order_id": [11, 12, 13, 14, 15, 16, 17],
        "customer_id": [1, 2, 1, 3, 2, 9, 1],
        "city": ["Pune", "Delhi", "Pune", "Jaipur", "Delhi", "Delhi", "Pune"],
        "category": ["Toys", "Books", "Books", "Toys", "Toys", "Books", "Games"],
        "amount": [300, 120, 80, 500, 200, 60, 700],
        "date": pd.to_datetime(["2024-04-02", "2024-04-15", "2024-05-01", "2024-05-09", "2024-05-20", "2024-06-03", "2024-06-30"]),
    })
def tcust():
    return pd.DataFrame({"customer_id": [1, 2, 3, 4], "name": ["Dev", "Isha", "Neha", "Zoya"]})
`;

export default {
  id: 'pandas-grouping',
  title: { en: 'pandas: groupby, pivot tables, merging and time series', hi: 'pandas: groupby, pivot tables, merging aur time series' },
  blocks: [
    { en: `Once data is clean, analysis mostly means answering questions like "**which city** earns the most?", "**how many** orders per category per month?", "**who** are our top customers?". Three pandas ideas answer almost all of them:

1. **Split–apply–combine** with \`groupby\`: split rows into groups (by city), apply a calculation to each group (sum of sales), combine the answers into a table.
2. **Pivot tables**: a groupby by two things at once, shown as a grid (cities × categories), exactly like Excel's pivot tables.
3. **Joining tables** with \`merge\`: real data lives in several tables (orders, customers, products) linked by IDs, just like SQL \`JOIN\`.

Plus reshaping (\`melt\`/\`pivot\`) and **time series** (monthly totals, growth, moving averages).

In this lesson we use a small shop's orders: \`order_id, date, city, category, qty, price\`.`,
      hi: `Data saaf hone ke baad analysis ka matlab zyaadatar aise sawaalon ke jawab hain: "**kaunsi city** sabse zyada kamaati hai?", "har mahine har category mein **kitne** orders?", "hamare top customers **kaun** hain?". Teen pandas vichaar lagbhag sabke jawab dete hain:

1. \`groupby\` se **split–apply–combine**: rows ko groups mein todo (city se), har group par calculation lagao (sales ka jod), jawab ek table mein jodo.
2. **Pivot tables**: do cheezon se ek saath groupby, grid ki tarah (cities × categories), bilkul Excel ke pivot tables jaisa.
3. \`merge\` se **tables jodna**: asli data kai tables mein rehta hai (orders, customers, products) jo IDs se jude hote hain, bilkul SQL \`JOIN\` jaisa.

Saath mein reshaping (\`melt\`/\`pivot\`) aur **time series** (mahine ke totals, growth, moving averages).

Is lesson mein ek chhoti dukaan ke orders use karte hain: \`order_id, date, city, category, qty, price\`.` },

    { h: { en: 'groupby: split, apply, combine', hi: 'groupby: split, apply, combine' } },
    { title: { en: 'Revenue by city and category', hi: 'City aur category ke hisaab se revenue' },
      code: c`import io
import pandas as pd

orders = pd.read_csv(io.StringIO(${ORDERS}))
orders["amount"] = orders["qty"] * orders["price"]

print(orders.groupby("city")["amount"].sum())
print(orders.groupby("category")["amount"].agg(["count", "sum", "mean"]).round(1))
summary = orders.groupby("city").agg(
    orders=("order_id", "count"),
    revenue=("amount", "sum"),
    avg_qty=("qty", "mean"),
)
print(summary.sort_values("revenue", ascending=False).round(2))` },
    { how: { en: `- **Line 5** amount per order = qty × price.
- **Line 7** "for each city, the sum of amount". The cities become the index of the result → Lucknow 610 / Patna 2750 / Varanasi 1800.
- **Line 8** \`agg([...])\` runs several calculations per group → Books: count 3, sum 1700, mean 566.7 / Electronics: 2, 3000, 1500.0 / Stationery: 3, 460, 153.3.
- **Lines 9–13** **named aggregation**: \`new_column=(source_column, function)\`. This gives tidy, well-named summary tables.
- **Line 14** → Patna 3 orders 2750 revenue 5.0 avg qty / Varanasi 3, 1800, 2.67 / Lucknow 2, 610, 4.5.

Common functions: \`sum\`, \`mean\`, \`median\`, \`count\` (non-missing values), \`size\` (rows), \`min\`, \`max\`, \`std\`, \`nunique\`, \`first\`, \`last\`.`,
      hi: `- **Line 5** har order ka amount = qty × price.
- **Line 7** "har city ke liye amount ka jod". Cities result ka index ban jaati hain → Lucknow 610 / Patna 2750 / Varanasi 1800.
- **Line 8** \`agg([...])\` har group par kai calculations chalata hai → Books: count 3, sum 1700, mean 566.7 / Electronics: 2, 3000, 1500.0 / Stationery: 3, 460, 153.3.
- **Line 9–13** **named aggregation**: \`naya_column=(source_column, function)\`. Isse saaf, achhe naam wali summary tables milti hain.
- **Line 14** → Patna 3 orders 2750 revenue 5.0 avg qty / Varanasi 3, 1800, 2.67 / Lucknow 2, 610, 4.5.

Aam functions: \`sum\`, \`mean\`, \`median\`, \`count\` (non-missing values), \`size\` (rows), \`min\`, \`max\`, \`std\`, \`nunique\`, \`first\`, \`last\`.` } },
    { title: { en: 'transform, filter, value_counts, pivot_table, crosstab', hi: 'transform, filter, value_counts, pivot_table, crosstab' },
      code: c`import io
import pandas as pd

orders = pd.read_csv(io.StringIO(${ORDERS}))
orders["amount"] = orders["qty"] * orders["price"]

orders["city_total"] = orders.groupby("city")["amount"].transform("sum")
orders["share"] = (orders["amount"] / orders["city_total"] * 100).round(1)
print(orders[["order_id", "city", "amount", "share"]].head(4))

big = orders.groupby("city").filter(lambda g: g["amount"].sum() > 1500)
print(sorted(big["city"].unique()))
print(orders["category"].value_counts(normalize=True).round(3).to_dict())

table = orders.pivot_table(index="city", columns="category", values="amount", aggfunc="sum", fill_value=0)
print(table)
print(table.loc["Patna", "Electronics"], table.sum().to_dict())
print(pd.crosstab(orders["city"], orders["category"]))` },
    { how: { en: `- **Line 7** \`transform\` calculates per group but returns a value **for every row** (the row's city total), so it fits back into the table.
- **Lines 8–9** each order's share of its city's revenue → order 1: 500 of Varanasi's 1800 = 27.8%; order 4: 450 of 610 = 73.8%.
- **Line 11** \`filter\` keeps whole groups that pass a test: cities with revenue above 1500 → ['Patna', 'Varanasi'].
- **Line 13** \`normalize=True\` gives fractions instead of counts → {'Books': 0.375, 'Stationery': 0.375, 'Electronics': 0.25}.
- **Line 15** a **pivot table**: rows = city, columns = category, cells = sum of amount; \`fill_value=0\` where a city had no sales in a category.
- **Line 16** → Lucknow 450 0 160 / Patna 750 1800 200 / Varanasi 500 1200 100.
- **Line 17** → 1800 {'Books': 1700, 'Electronics': 3000, 'Stationery': 460}.
- **Line 18** \`crosstab\` counts how often each combination appears (here, every city–category pair appears at most once).`,
      hi: `- **Line 7** \`transform\` har group ke liye calculate karta hai par **har row** ke liye value lautata hai (row ki city ka total), isliye wapas table mein fit hota hai.
- **Line 8–9** har order ka apni city ke revenue mein hissa → order 1: Varanasi ke 1800 mein 500 = 27.8%; order 4: 610 mein 450 = 73.8%.
- **Line 11** \`filter\` test pass karne wale poore groups rakhta hai: 1500 se zyada revenue wali cities → ['Patna', 'Varanasi'].
- **Line 13** \`normalize=True\` ginti ki jagah hisse deta hai → {'Books': 0.375, 'Stationery': 0.375, 'Electronics': 0.25}.
- **Line 15** **pivot table**: rows = city, columns = category, cells = amount ka jod; jahan city mein category ki sale nahi hui wahan \`fill_value=0\`.
- **Line 16** → Lucknow 450 0 160 / Patna 750 1800 200 / Varanasi 500 1200 100.
- **Line 17** → 1800 {'Books': 1700, 'Electronics': 3000, 'Stationery': 460}.
- **Line 18** \`crosstab\` ginta hai har combination kitni baar aata hai (yahan har city–category joda zyada se zyada ek baar).` } },

    { h: { en: 'merge: joining tables', hi: 'merge: tables jodna' } },
    { title: { en: 'Orders + customers', hi: 'Orders + customers' },
      code: c`import pandas as pd

orders = pd.DataFrame({"order_id": [1, 2, 3, 4, 5], "customer_id": [101, 102, 101, 104, 103], "amount": [500, 200, 100, 450, 750]})
customers = pd.DataFrame({"customer_id": [101, 102, 103, 105], "name": ["Asha", "Ravi", "Meera", "Kabir"], "city": ["Varanasi", "Patna", "Lucknow", "Pune"]})

inner = orders.merge(customers, on="customer_id", how="inner")
print(inner)
left = orders.merge(customers, on="customer_id", how="left")
print(left["name"].fillna("?").tolist())
outer = orders.merge(customers, on="customer_id", how="outer")
print(len(inner), len(left), len(outer))

spend = orders.groupby("customer_id")["amount"].sum().reset_index()
report = customers.merge(spend, on="customer_id", how="left").fillna({"amount": 0})
print(report[["name", "amount"]])

april = pd.DataFrame({"order_id": [6, 7], "customer_id": [105, 102], "amount": [300, 80]})
all_orders = pd.concat([orders, april], ignore_index=True)
print(all_orders.shape, all_orders["order_id"].tolist())` },
    { how: { en: `- **Lines 3–4** two tables linked by \`customer_id\`. Order 4 is from customer 104, who isn't in the customer table; customer 105 (Kabir) has no orders.
- **Line 6** \`how="inner"\` keeps only rows with a match in **both** tables, so order 4 disappears → 4 rows with name and city attached.
- **Line 8** \`how="left"\` keeps **every** order; missing customer details become NaN → ['Asha', 'Ravi', 'Asha', '?', 'Meera'].
- **Line 10** \`how="outer"\` keeps everything from both sides → 4 5 6.
- **Lines 13–15** a typical report: total spend per customer, attached to **all** customers (left join), with 0 for those who bought nothing → Asha 600.0 / Ravi 200.0 / Meera 750.0 / Kabir 0.0.
- **Lines 17–19** \`pd.concat\` stacks tables with the same columns (e.g. April's orders under March's); \`ignore_index=True\` renumbers → (7, 3) [1, 2, 3, 4, 5, 6, 7].

| \`how\` | Keeps |
|---|---|
| \`"inner"\` | only matching keys (SQL INNER JOIN) |
| \`"left"\` | all rows of the left table |
| \`"right"\` | all rows of the right table |
| \`"outer"\` | all rows of both |

If the key columns have different names, use \`left_on="cust_id", right_on="id"\`.`,
      hi: `- **Line 3–4** do tables \`customer_id\` se jude. Order 4 customer 104 ka hai, jo customer table mein nahi; customer 105 (Kabir) ke koi orders nahi.
- **Line 6** \`how="inner"\` sirf **dono** tables mein match wali rows rakhta hai, isliye order 4 gayab → naam aur city ke saath 4 rows.
- **Line 8** \`how="left"\` **har** order rakhta hai; gayab customer details NaN ban jaati hain → ['Asha', 'Ravi', 'Asha', '?', 'Meera'].
- **Line 10** \`how="outer"\` dono taraf se sab rakhta hai → 4 5 6.
- **Line 13–15** aam report: har customer ka kul kharch, **saare** customers ke saath (left join), jinhone kuch nahi khareeda unke liye 0 → Asha 600.0 / Ravi 200.0 / Meera 750.0 / Kabir 0.0.
- **Line 17–19** \`pd.concat\` same columns wali tables ko upar-neeche jodta hai (jaise March ke neeche April ke orders); \`ignore_index=True\` dobara number deta hai → (7, 3) [1, 2, 3, 4, 5, 6, 7].

| \`how\` | Kya rakhta hai |
|---|---|
| \`"inner"\` | sirf match hone wali keys (SQL INNER JOIN) |
| \`"left"\` | left table ki saari rows |
| \`"right"\` | right table ki saari rows |
| \`"outer"\` | dono ki saari rows |

Key columns ke naam alag hon to \`left_on="cust_id", right_on="id"\` use karo.` } },

    { h: { en: 'Reshaping and time series', hi: 'Reshaping aur time series' } },
    { title: { en: 'melt, pivot, resample, pct_change, rolling', hi: 'melt, pivot, resample, pct_change, rolling' },
      code: c`import pandas as pd

wide = pd.DataFrame({"student": ["Asha", "Ravi"], "maths": [91, 64], "science": [78, 88]})
long = wide.melt(id_vars="student", var_name="subject", value_name="marks")
print(long)
print(long.pivot(index="student", columns="subject", values="marks"))

sales = pd.DataFrame({
    "date": pd.to_datetime(["2024-01-05", "2024-01-20", "2024-02-11", "2024-02-25", "2024-03-09", "2024-03-30"]),
    "amount": [500, 300, 900, 100, 1200, 600],
})
monthly = sales.set_index("date").resample("ME")["amount"].sum()
print(monthly.tolist(), [d.strftime("%b") for d in monthly.index])
print(monthly.pct_change().round(3).tolist())
print(monthly.diff().tolist(), monthly.shift(1).tolist())
print(sales["amount"].rolling(3).mean().round(1).tolist())
print(sales.groupby(sales["date"].dt.month)["amount"].sum().to_dict())` },
    { how: { en: `- **Line 4** \`melt\` turns a **wide** table (one column per subject) into a **long** one (one row per student–subject pair). Plotting libraries and groupby often prefer long data.
- **Line 5** → Asha maths 91 / Ravi maths 64 / Asha science 78 / Ravi science 88.
- **Line 6** \`pivot\` does the reverse: back to one column per subject.
- **Line 12** with dates as the index, \`resample("ME")\` groups by calendar **month end** → [800, 1000, 1800] ['Jan', 'Feb', 'Mar'].
- **Line 14** \`pct_change\`: growth versus the previous month (+25%, +80%) → [nan, 0.25, 0.8].
- **Line 15** \`diff\` = change in value; \`shift(1)\` = the previous value (useful as a feature for forecasting models) → [nan, 200.0, 800.0] [nan, 800.0, 1000.0].
- **Line 16** a 3-row **moving average** smooths ups and downs → [nan, nan, 566.7, 433.3, 733.3, 633.3].
- **Line 17** without resample: group by the month number → {1: 800, 2: 1000, 3: 1800}.`,
      hi: `- **Line 4** \`melt\` **wide** table (har subject ka column) ko **long** table (har student–subject jode ki ek row) banata hai. Plotting libraries aur groupby aksar long data pasand karte hain.
- **Line 5** → Asha maths 91 / Ravi maths 64 / Asha science 78 / Ravi science 88.
- **Line 6** \`pivot\` ulta karta hai: wapas har subject ka ek column.
- **Line 12** dates index hon to \`resample("ME")\` calendar **month end** se group karta hai → [800, 1000, 1800] ['Jan', 'Feb', 'Mar'].
- **Line 14** \`pct_change\`: pichhle mahine ke mukable growth (+25%, +80%) → [nan, 0.25, 0.8].
- **Line 15** \`diff\` = value mein badlav; \`shift(1)\` = pichhli value (forecasting models ke liye feature ki tarah kaam ki) → [nan, 200.0, 800.0] [nan, 800.0, 1000.0].
- **Line 16** 3-row **moving average** utaar-chadhaav smooth karta hai → [nan, nan, 566.7, 433.3, 733.3, 633.3].
- **Line 17** bina resample: month number se group → {1: 800, 2: 1000, 3: 1800}.` } },
    { tip: { en: `If you know SQL, you already know these ideas: \`groupby\` + \`agg\` = \`GROUP BY\` with \`SUM/COUNT/AVG\`; \`filter\` on groups = \`HAVING\`; \`merge\` = \`JOIN\`; \`concat\` = \`UNION ALL\`; \`sort_values\` = \`ORDER BY\`; boolean masks = \`WHERE\`.`,
      hi: `SQL aata hai to ye vichaar pehle se jaante ho: \`groupby\` + \`agg\` = \`SUM/COUNT/AVG\` ke saath \`GROUP BY\`; groups par \`filter\` = \`HAVING\`; \`merge\` = \`JOIN\`; \`concat\` = \`UNION ALL\`; \`sort_values\` = \`ORDER BY\`; boolean masks = \`WHERE\`.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\ndf = pd.DataFrame({"g": ["a", "b", "a"], "v": [1, 2, 3]})\nprint(df.groupby("g")["v"].sum().to_dict())', answer: "{'a': 4, 'b': 2}", out: true, why: { en: 'Group a: 1 + 3.', hi: 'Group a: 1 + 3.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\ndf = pd.DataFrame({"g": ["a", "b", "a"], "v": [1, 2, 3]})\nprint(df.groupby("g")["v"].transform("sum").tolist())', answer: '[4, 2, 4]', out: true, why: { en: 'transform gives one value per row.', hi: 'transform har row ki ek value deta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\na = pd.DataFrame({"k": [1, 2, 3]})\nb = pd.DataFrame({"k": [2, 3, 4], "x": [5, 6, 7]})\nprint(len(a.merge(b, on="k")), len(a.merge(b, on="k", how="left")))', answer: '2 3', out: true, why: { en: 'Inner keeps keys 2, 3; left keeps all of a.', hi: 'Inner 2, 3 rakhta hai; left a ki saari rows.' } },
      { q: { en: 'Which pandas operation is like SQL GROUP BY with SUM?', hi: 'Kaunsa pandas operation SQL ke SUM wale GROUP BY jaisa hai?' }, options: ['df.merge', 'df.groupby(...).sum()', 'pd.concat', 'df.melt'], answer: 1, why: { en: 'Split by groups, then aggregate.', hi: 'Groups mein todo, phir aggregate karo.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import pandas as pd\ns = pd.Series([100, 120, 90])\nprint(s.pct_change().round(2).tolist()[1:])', answer: '[0.2, -0.25]', out: true, why: { en: '+20%, then -25%.', hi: '+20%, phir -25%.' } },
      { q: { en: 'What does `melt` do?', hi: '`melt` kya karta hai?' }, options: [{ en: 'Turns a wide table into a long one', hi: 'Wide table ko long banata hai' }, { en: 'Joins two tables', hi: 'Do tables jodta hai' }, { en: 'Removes duplicates', hi: 'Duplicates hataata hai' }], answer: 0, why: { en: 'pivot does the opposite.', hi: 'pivot ulta karta hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { en: `The checker builds its own orders table with columns \`order_id, customer_id, city, category, amount, date\` and a customers table \`customer_id, name\`.`,
      hi: `Checker apni orders table banata hai jisme columns \`order_id, customer_id, city, category, amount, date\` hain aur customers table \`customer_id, name\`.` },
    { exercise: { task: { en: 'Write `revenue_by(df, col)` returning a dict group → total `amount`, grouped by column `col`.', hi: '`revenue_by(df, col)` likho jo column `col` se group karke dict group → kul `amount` lautaye.' }, starter: 'import pandas as pd\n\ndef revenue_by(df, col):\n    pass\n',
      test: TD + c`assert revenue_by(tord(), "city") == {"Delhi": 380, "Jaipur": 500, "Pune": 1080}
assert revenue_by(tord(), "category") == {"Books": 260, "Games": 700, "Toys": 1000}`, solution: 'import pandas as pd\n\ndef revenue_by(df, col):\n    return {k: int(v) for k, v in df.groupby(col)["amount"].sum().items()}' } },
    { exercise: { task: { en: 'Write `best_city(df)` returning the city with the highest total `amount` (use `groupby`, `sum` and `idxmax`).', hi: '`best_city(df)` likho jo sabse zyada kul `amount` wali city lautaye (`groupby`, `sum` aur `idxmax` use karo).' }, starter: 'import pandas as pd\n\ndef best_city(df):\n    pass\n',
      test: TD + c`assert best_city(tord()) == "Pune"
d = tord()
d.loc[d["city"] == "Jaipur", "amount"] = 5000
assert best_city(d) == "Jaipur"`, solution: 'import pandas as pd\n\ndef best_city(df):\n    return df.groupby("city")["amount"].sum().idxmax()' } },
    { exercise: { task: { en: 'Write `category_stats(df)` returning a DataFrame indexed by category with columns `count`, `sum` and `mean` of `amount` (mean rounded to 1 decimal).', hi: '`category_stats(df)` likho jo category se indexed DataFrame lautaye jisme `amount` ke `count`, `sum` aur `mean` columns hon (mean 1 decimal round).' }, starter: 'import pandas as pd\n\ndef category_stats(df):\n    pass\n',
      test: TD + c`s = category_stats(tord())
assert s.columns.tolist() == ["count", "sum", "mean"] and s.index.tolist() == ["Books", "Games", "Toys"]
assert s["count"].tolist() == [3, 1, 3] and s["sum"].tolist() == [260, 700, 1000] and s["mean"].tolist() == [86.7, 700.0, 333.3]`, solution: 'import pandas as pd\n\ndef category_stats(df):\n    out = df.groupby("category")["amount"].agg(["count", "sum", "mean"])\n    out["mean"] = out["mean"].round(1)\n    return out' } },
    { exercise: { task: { en: 'Write `city_summary(df)` using **named aggregation** to return a DataFrame indexed by city with columns `orders` (count of order_id), `revenue` (sum of amount) and `avg_order` (mean amount, rounded to 2), sorted by revenue, highest first.', hi: '**Named aggregation** se `city_summary(df)` likho jo city se indexed DataFrame lautaye jisme columns `orders` (order_id ki ginti), `revenue` (amount ka jod) aur `avg_order` (mean amount, 2 round) hon, revenue ke hisaab se sorted, sabse zyada pehle.' }, starter: 'import pandas as pd\n\ndef city_summary(df):\n    pass\n',
      test: TD + c`s = city_summary(tord())
assert s.index.tolist() == ["Pune", "Jaipur", "Delhi"] and s.columns.tolist() == ["orders", "revenue", "avg_order"]
assert s["orders"].tolist() == [3, 1, 3] and s["revenue"].tolist() == [1080, 500, 380] and s["avg_order"].tolist() == [360.0, 500.0, 126.67]`, solution: 'import pandas as pd\n\ndef city_summary(df):\n    out = df.groupby("city").agg(orders=("order_id", "count"), revenue=("amount", "sum"), avg_order=("amount", "mean"))\n    out["avg_order"] = out["avg_order"].round(2)\n    return out.sort_values("revenue", ascending=False)' } },
    { exercise: { task: { en: 'Write `add_share(df)` returning a copy with a column `share`: each order\'s amount as a percentage of its **city\'s** total, rounded to 1 decimal (use `transform`).', hi: '`add_share(df)` likho jo `share` column ke saath copy lautaye: har order ka amount apni **city** ke total ka percentage, 1 decimal round (`transform` use karo).' }, starter: 'import pandas as pd\n\ndef add_share(df):\n    pass\n',
      test: TD + c`d = tord()
out = add_share(d)
assert out["share"].tolist() == [27.8, 31.6, 7.4, 100.0, 52.6, 15.8, 64.8] and "share" not in d.columns`, solution: 'import pandas as pd\n\ndef add_share(df):\n    out = df.copy()\n    total = out.groupby("city")["amount"].transform("sum")\n    out["share"] = (out["amount"] / total * 100).round(1)\n    return out' } },
    { exercise: { task: { en: 'Write `above_category_average(df)` returning the list of `order_id`s whose amount is greater than the average amount of their **category**.', hi: '`above_category_average(df)` likho jo un `order_id`s ki list lautaye jinka amount apni **category** ke average amount se zyada ho.' }, starter: 'import pandas as pd\n\ndef above_category_average(df):\n    pass\n',
      test: TD + c`assert above_category_average(tord()) == [12, 14]`, solution: 'import pandas as pd\n\ndef above_category_average(df):\n    avg = df.groupby("category")["amount"].transform("mean")\n    return df.loc[df["amount"] > avg, "order_id"].tolist()' } },
    { exercise: { task: { en: 'Write `busy_cities(df, min_orders)` returning a sorted list of cities that have at least `min_orders` orders (use `groupby(...).filter` or `value_counts`).', hi: '`busy_cities(df, min_orders)` likho jo kam se kam `min_orders` orders wali cities ki sorted list lautaye (`groupby(...).filter` ya `value_counts` use karo).' }, starter: 'import pandas as pd\n\ndef busy_cities(df, min_orders):\n    pass\n',
      test: TD + c`assert busy_cities(tord(), 3) == ["Delhi", "Pune"] and busy_cities(tord(), 1) == ["Delhi", "Jaipur", "Pune"] and busy_cities(tord(), 4) == []`, solution: 'import pandas as pd\n\ndef busy_cities(df, min_orders):\n    kept = df.groupby("city").filter(lambda g: len(g) >= min_orders)\n    return sorted(kept["city"].unique().tolist())' } },
    { exercise: { task: { en: 'Write `category_mix(df)` returning a dict category → fraction of orders (rounded to 3 decimals), using `value_counts(normalize=True)`.', hi: '`value_counts(normalize=True)` se `category_mix(df)` likho jo dict category → orders ka hissa (3 decimal round) lautaye.' }, starter: 'import pandas as pd\n\ndef category_mix(df):\n    pass\n',
      test: TD + c`assert category_mix(tord()) == {"Toys": 0.429, "Books": 0.429, "Games": 0.143}`, solution: 'import pandas as pd\n\ndef category_mix(df):\n    return {k: float(v) for k, v in df["category"].value_counts(normalize=True).round(3).items()}' } },
    { exercise: { task: { en: 'Write `revenue_grid(df)` returning a pivot table with cities as rows, categories as columns and the **sum** of amount in each cell, with 0 where there were no sales.', hi: '`revenue_grid(df)` likho jo pivot table lautaye jisme rows cities, columns categories aur har cell mein amount ka **jod** ho, jahan sale nahi hui wahan 0.' }, starter: 'import pandas as pd\n\ndef revenue_grid(df):\n    pass\n',
      test: TD + c`g = revenue_grid(tord())
assert g.index.tolist() == ["Delhi", "Jaipur", "Pune"] and g.columns.tolist() == ["Books", "Games", "Toys"]
assert g.loc["Pune"].tolist() == [80, 700, 300] and g.loc["Delhi"].tolist() == [180, 0, 200] and g.loc["Jaipur", "Toys"] == 500`, solution: 'import pandas as pd\n\ndef revenue_grid(df):\n    return df.pivot_table(index="city", columns="category", values="amount", aggfunc="sum", fill_value=0)' } },
    { exercise: { task: { en: 'Write `customer_report(orders, customers)` returning a list of `(name, total_spent)` tuples for **every** customer (0 for those with no orders), sorted by total spent (highest first), then by name.', hi: '`customer_report(orders, customers)` likho jo **har** customer ke liye `(name, total_spent)` tuples ki list lautaye (bina orders walon ke liye 0), kul kharch se sorted (sabse zyada pehle), phir naam se.' }, starter: 'import pandas as pd\n\ndef customer_report(orders, customers):\n    pass\n',
      test: TD + c`assert customer_report(tord(), tcust()) == [("Dev", 1080), ("Neha", 500), ("Isha", 320), ("Zoya", 0)]`, solution: 'import pandas as pd\n\ndef customer_report(orders, customers):\n    spend = orders.groupby("customer_id")["amount"].sum().reset_index()\n    rep = customers.merge(spend, on="customer_id", how="left").fillna({"amount": 0})\n    rep = rep.sort_values(["amount", "name"], ascending=[False, True])\n    return [(n, int(a)) for n, a in zip(rep["name"], rep["amount"])]' } },
    { exercise: { task: { en: 'Write `order_names(orders, customers)` returning a list with the customer name of each order (in order_id order), using a **left** merge and `"Unknown"` when the customer isn\'t in the table.', hi: '`order_names(orders, customers)` likho jo har order ke customer ka naam (order_id ke kram mein) list mein lautaye, **left** merge se, aur customer table mein na ho to `"Unknown"`.' }, starter: 'import pandas as pd\n\ndef order_names(orders, customers):\n    pass\n',
      test: TD + c`assert order_names(tord(), tcust()) == ["Dev", "Isha", "Dev", "Neha", "Isha", "Unknown", "Dev"]`, solution: 'import pandas as pd\n\ndef order_names(orders, customers):\n    m = orders.merge(customers, on="customer_id", how="left").sort_values("order_id")\n    return m["name"].fillna("Unknown").tolist()' } },
    { exercise: { task: { en: 'Write `orphan_orders(orders, customers)` returning the list of `order_id`s whose customer_id is **not** in the customers table (data-quality check).', hi: '`orphan_orders(orders, customers)` likho jo un `order_id`s ki list lautaye jinka customer_id customers table mein **nahi** hai (data-quality check).' }, starter: 'import pandas as pd\n\ndef orphan_orders(orders, customers):\n    pass\n',
      test: TD + c`assert orphan_orders(tord(), tcust()) == [16]
assert orphan_orders(tord(), pd.DataFrame({"customer_id": [], "name": []})) == [11, 12, 13, 14, 15, 16, 17]`, solution: 'import pandas as pd\n\ndef orphan_orders(orders, customers):\n    return orders.loc[~orders["customer_id"].isin(customers["customer_id"]), "order_id"].tolist()' } },
    { exercise: { task: { en: 'Write `combine(frames)` that stacks a list of order tables with `pd.concat`, removes repeated `order_id`s (keep the first), sorts by order_id and renumbers the index.', hi: '`combine(frames)` likho jo order tables ki list ko `pd.concat` se jode, dohraaye `order_id`s hataye (pehla rakho), order_id se sort kare aur index dobara number kare.' }, starter: 'import pandas as pd\n\ndef combine(frames):\n    pass\n',
      test: TD + c`a = tord().iloc[:4]
b = tord().iloc[2:]
out = combine([b, a])
assert out["order_id"].tolist() == [11, 12, 13, 14, 15, 16, 17] and out.index.tolist() == list(range(7))`, solution: 'import pandas as pd\n\ndef combine(frames):\n    out = pd.concat(frames, ignore_index=True).drop_duplicates(subset="order_id")\n    return out.sort_values("order_id").reset_index(drop=True)' } },
    { exercise: { task: { en: 'Write `to_long(wide)` that turns a table with a `student` column and one column per subject into a long table with columns `student`, `subject`, `marks`, sorted by student then subject, with a fresh index.', hi: '`to_long(wide)` likho jo `student` column aur har subject ke column wali table ko `student`, `subject`, `marks` columns wali long table banaye, student phir subject se sorted, naye index ke saath.' }, starter: 'import pandas as pd\n\ndef to_long(wide):\n    pass\n',
      test: c`import pandas as pd
w = pd.DataFrame({"student": ["Ravi", "Asha"], "maths": [64, 91], "english": [72, 85]})
out = to_long(w)
assert out.columns.tolist() == ["student", "subject", "marks"] and out.index.tolist() == [0, 1, 2, 3]
assert out.values.tolist() == [["Asha", "english", 85], ["Asha", "maths", 91], ["Ravi", "english", 72], ["Ravi", "maths", 64]]`, solution: 'import pandas as pd\n\ndef to_long(wide):\n    long = wide.melt(id_vars="student", var_name="subject", value_name="marks")\n    return long.sort_values(["student", "subject"]).reset_index(drop=True)' } },
    { exercise: { task: { en: 'Write `monthly_revenue(df)` returning a dict `"YYYY-MM"` → total amount, using the `date` column (`dt.strftime("%Y-%m")` and `groupby`).', hi: '`date` column se (`dt.strftime("%Y-%m")` aur `groupby`) `monthly_revenue(df)` likho jo dict `"YYYY-MM"` → kul amount lautaye.' }, starter: 'import pandas as pd\n\ndef monthly_revenue(df):\n    pass\n',
      test: TD + c`assert monthly_revenue(tord()) == {"2024-04": 420, "2024-05": 780, "2024-06": 760}`, solution: 'import pandas as pd\n\ndef monthly_revenue(df):\n    months = df["date"].dt.strftime("%Y-%m")\n    return {m: int(v) for m, v in df.groupby(months)["amount"].sum().items()}' } },
    { exercise: { task: { en: 'Write `growth(values)` for a list of monthly totals: return the month-over-month change in percent, rounded to 1 decimal, as a list **without** the first (empty) value. Use `pd.Series(...).pct_change()`.', hi: 'Mahine ke totals ki list ke liye `growth(values)` likho: mahine-dar-mahine badlav percent mein, 1 decimal round, list mein lautao, pehli (khaali) value **ke bina**. `pd.Series(...).pct_change()` use karo.' }, starter: 'import pandas as pd\n\ndef growth(values):\n    pass\n',
      test: c`assert growth([420, 780, 760]) == [85.7, -2.6] and growth([100, 150, 75, 75]) == [50.0, -50.0, 0.0] and growth([5]) == []`, solution: 'import pandas as pd\n\ndef growth(values):\n    return (pd.Series(values).pct_change() * 100).round(1).dropna().tolist()' } },
    { exercise: { task: { en: 'Write `top_orders_per_city(df, n)` returning the `order_id`s of the `n` biggest orders in each city, ordered by city (A→Z) and then amount (highest first). Hint: sort, then `groupby("city").head(n)`.', hi: '`top_orders_per_city(df, n)` likho jo har city ke `n` sabse bade orders ke `order_id`s lautaye, city (A→Z) phir amount (sabse zyada pehle) ke kram mein. Hint: sort karo, phir `groupby("city").head(n)`.' }, starter: 'import pandas as pd\n\ndef top_orders_per_city(df, n):\n    pass\n',
      test: TD + c`assert top_orders_per_city(tord(), 1) == [15, 14, 17] and top_orders_per_city(tord(), 2) == [15, 12, 14, 17, 11]`, solution: 'import pandas as pd\n\ndef top_orders_per_city(df, n):\n    s = df.sort_values(["city", "amount"], ascending=[True, False])\n    return s.groupby("city").head(n)["order_id"].tolist()' } },
    { exercise: { task: { en: 'Write `smooth(values, k)` returning the k-point moving average of a list (rounded to 1 decimal) as a list, dropping the first k−1 empty values (`rolling`).', hi: '`smooth(values, k)` likho jo list ka k-point moving average (1 decimal round) list mein lautaye, pehli k−1 khaali values hata kar (`rolling`).' }, starter: 'import pandas as pd\n\ndef smooth(values, k):\n    pass\n',
      test: c`assert smooth([500, 300, 900, 100, 1200, 600], 3) == [566.7, 433.3, 733.3, 633.3] and smooth([1, 2], 1) == [1.0, 2.0]`, solution: 'import pandas as pd\n\ndef smooth(values, k):\n    return pd.Series(values).rolling(k).mean().round(1).dropna().tolist()' } },
    { exercise: { task: { en: 'Monthly totals with periods: `monthly_totals(dates, amounts)` builds a DataFrame, converts the date strings with `pd.to_datetime`, groups by `dt.to_period("M")` and returns a dict "YYYY-MM" → total. (To save results for Excel users: `df.to_excel("report.xlsx", index=False)` on your computer, which needs openpyxl.)', hi: 'Periods se mahine ke total: `monthly_totals(dates, amounts)` DataFrame banaye, date strings ko `pd.to_datetime` se badle, `dt.to_period("M")` se group kare aur dict "YYYY-MM" → total lautaye. (Excel users ke liye results save karna: apne computer par `df.to_excel("report.xlsx", index=False)`, jiske liye openpyxl chahiye.)' }, starter: 'import pandas as pd\n\ndef monthly_totals(dates, amounts):\n    pass\n',
      test: c`assert monthly_totals(["2025-01-05", "2025-01-20", "2025-02-03", "2024-12-31"], [100, 50, 70, 30]) == {"2024-12": 30, "2025-01": 150, "2025-02": 70}`, solution: 'import pandas as pd\n\ndef monthly_totals(dates, amounts):\n    df = pd.DataFrame({"date": pd.to_datetime(dates), "amount": amounts})\n    totals = df.groupby(df["date"].dt.to_period("M"))["amount"].sum()\n    return {str(k): int(v) for k, v in totals.items()}' } },
  ],
};
