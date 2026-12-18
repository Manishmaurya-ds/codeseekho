// SQL › Summarising data › Conditional aggregation and pivots. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('conditional-aggregation', 'Conditional aggregation and pivot tables', 'Conditional aggregation aur pivot tables',
  p(`Managers love reports like this:

| region | Laptop | Phone | Tablet | total |
|---|---|---|---|---|
| East | 99000 | 36000 | 48500 | 183500 |

Each **column** is a different slice of the data. Building it needs **conditional aggregation**: an aggregate that only counts or adds the rows that meet a condition, written as \`SUM(CASE WHEN condition THEN value ELSE 0 END)\`. With it you can count several categories in **one pass**, compute **rates and percentages** (pass rate, conversion rate, share of UPI payments), and turn rows into columns: a **pivot**.

This lesson covers SUM/COUNT/AVG with CASE, the \`FILTER (WHERE …)\` shortcut, boolean sums, pivots with \`MAX(CASE …)\`, percentages of a total, and the traps with NULL and division.`,
    `Managers ko aisi reports pasand hain:

| region | Laptop | Phone | Tablet | total |
|---|---|---|---|---|
| East | 99000 | 36000 | 48500 | 183500 |

Har **column** data ka alag tukda hai. Ise banane ke liye **conditional aggregation** chahiye: aisa aggregate jo sirf condition maanne wali rows ginta ya jodta hai, likha jaata hai \`SUM(CASE WHEN condition THEN value ELSE 0 END)\`. Isse aap **ek hi baar mein** kai categories gin sakte ho, **rates aur percentages** nikaal sakte ho (pass rate, conversion rate, UPI payments ka hissa), aur rows ko columns bana sakte ho: **pivot**.

Ye lesson CASE ke saath SUM/COUNT/AVG, \`FILTER (WHERE …)\` shortcut, boolean sums, \`MAX(CASE …)\` se pivots, total ke percentages, aur NULL aur bhaag ki galtiyan sikhata hai.`),

  h('Counting with conditions', 'Conditions ke saath ginti'),
  p(`Three ways to count only some rows inside one query:

- \`SUM(CASE WHEN cond THEN 1 ELSE 0 END)\`: works in every database.
- \`COUNT(CASE WHEN cond THEN 1 END)\`: no ELSE, so non-matching rows give NULL, and COUNT skips NULLs.
- \`COUNT(*) FILTER (WHERE cond)\`: the standard shortcut (PostgreSQL, SQLite 3.30+; not MySQL).

In SQLite and MySQL a comparison is already 1 or 0, so \`SUM(marks >= 80)\` works too (not in PostgreSQL, where it's a boolean).`,
    `Ek query ke andar sirf kuch rows ginne ke teen tareeke:

- \`SUM(CASE WHEN cond THEN 1 ELSE 0 END)\`: har database mein chalta hai.
- \`COUNT(CASE WHEN cond THEN 1 END)\`: ELSE nahi, isliye na milne wali rows NULL deti hain, aur COUNT NULLs chhod deta hai.
- \`COUNT(*) FILTER (WHERE cond)\`: standard shortcut (PostgreSQL, SQLite 3.30+; MySQL nahi).

SQLite aur MySQL mein comparison pehle se 1 ya 0 hai, isliye \`SUM(marks >= 80)\` bhi chalta hai (PostgreSQL mein nahi, wahan boolean hai).`),
  ex('One query, many counts', 'Ek query, kai ginti', c`SELECT COUNT(*)                                       AS students,
       SUM(CASE WHEN marks >= 80 THEN 1 ELSE 0 END)   AS distinction,
       COUNT(CASE WHEN marks < 60 THEN 1 END)         AS below_60,
       COUNT(*) FILTER (WHERE course = 'Data Science') AS data_science,
       SUM(age < 20)                                  AS teenagers
FROM students;`, 1,
    `- 12 students, 6 with distinction, 1 below 60, 4 in Data Science, 4 teenagers (Aarav, Ananya, Saanvi, Ishita).
- Four different filters, computed in **one scan** of the table instead of four queries.`,
    `- 12 students, 6 distinction, 1 60 se neeche, 4 Data Science mein, 4 teenagers (Aarav, Ananya, Saanvi, Ishita).
- Chaar alag filters, chaar queries ki jagah table ke **ek scan** mein.`),
  ex('Per-group conditional counts', 'Har group mein conditional ginti', c`SELECT department,
       COUNT(*)                                          AS people,
       SUM(CASE WHEN city = 'Mumbai' THEN 1 ELSE 0 END)  AS in_mumbai,
       SUM(CASE WHEN salary >= 90000 THEN 1 ELSE 0 END)  AS high_paid
FROM employees
GROUP BY department;`, 5,
    `- Combined with GROUP BY, each department gets its own counts: Sales has 3 people, 2 in Mumbai, 1 high-paid (Vikram 90000); Engineering has 4 people, none in Mumbai, and all 4 earn at least 90000.`,
    `- GROUP BY ke saath har department ki apni ginti: Sales mein 3 log, 2 Mumbai mein, 1 high-paid (Vikram 90000); Engineering 4 log, Mumbai mein 0, aur 4 high-paid (Sneha bhi 98000).`),

  h('Conditional sums', 'Conditional sums'),
  ex('Deposits and withdrawals side by side', 'Deposits aur withdrawals saath-saath', c`SELECT account,
       SUM(CASE WHEN txn_type = 'deposit'    THEN amount ELSE 0 END) AS deposits,
       SUM(CASE WHEN txn_type = 'withdrawal' THEN amount ELSE 0 END) AS withdrawals,
       SUM(CASE WHEN txn_type = 'deposit' THEN amount ELSE -amount END) AS balance
FROM transactions
GROUP BY account;`, 3,
    `- A101: 7500 in, 5200 out, balance 2300. A102: 9500 in, 9000 out, 500. A103: 3500 in, 500 out, 3000.`,
    `- A101: 7500 aaya, 5200 gaya, balance 2300. A102: 9500 aaya, 9000 gaya, 500. A103: 3500 aaya, 500 gaya, 3000.`),

  h('Pivot: rows into columns', 'Pivot: rows ko columns banana'),
  p(`A **pivot** turns the values of one column (product: Laptop, Phone, Tablet) into **separate columns**. Group by the row label, then write one conditional aggregate per new column:

\`\`\`sql
SELECT region,
       SUM(CASE WHEN product = 'Laptop' THEN amount ELSE 0 END) AS laptop,
       SUM(CASE WHEN product = 'Phone'  THEN amount ELSE 0 END) AS phone,
       …
FROM sales GROUP BY region;
\`\`\`

When each cell has **one** value (a student has one Maths score), use \`MAX(CASE WHEN … THEN value END)\`: it simply picks that value, and gives NULL when it's missing. This is how "long" data (one row per student per subject) becomes "wide" data (one row per student), exactly what ML libraries expect as a feature table. pandas calls it \`pivot_table\`.`,
    `**Pivot** ek column ki values (product: Laptop, Phone, Tablet) ko **alag columns** bana deta hai. Row label se group karo, phir har naye column ke liye ek conditional aggregate likho:

\`\`\`sql
SELECT region,
       SUM(CASE WHEN product = 'Laptop' THEN amount ELSE 0 END) AS laptop,
       SUM(CASE WHEN product = 'Phone'  THEN amount ELSE 0 END) AS phone,
       …
FROM sales GROUP BY region;
\`\`\`

Jab har cell mein **ek** value ho (student ka ek Maths score), \`MAX(CASE WHEN … THEN value END)\` use karo: wo bas wahi value uthata hai, aur missing ho to NULL. Isi tarah "long" data (har student har subject ki ek row) "wide" data (har student ki ek row) banta hai, bilkul wahi jo ML libraries feature table ki tarah chahti hain. pandas ise \`pivot_table\` kehta hai.`),
  ex('Sales pivot: region × product', 'Sales pivot: region × product', c`SELECT region,
       SUM(CASE WHEN product = 'Laptop' THEN amount ELSE 0 END) AS laptop,
       SUM(CASE WHEN product = 'Phone'  THEN amount ELSE 0 END) AS phone,
       SUM(CASE WHEN product = 'Tablet' THEN amount ELSE 0 END) AS tablet,
       SUM(amount)                                              AS total
FROM sales
GROUP BY region
ORDER BY total DESC;`, 4,
    `- West: Laptop 184000, Phone 39000, Tablet 54000, total 277000. Each column filters to one product before adding.
- The South laptop with a NULL amount adds nothing, because CASE returns NULL for it and SUM skips NULL.`,
    `- West: Laptop 184000, Phone 39000, Tablet 54000, total 277000. Har column jodne se pehle ek product tak filter karta hai.
- South ka NULL amount wala laptop kuch nahi jodta, kyunki CASE uske liye NULL deta hai aur SUM NULL chhod deta hai.`),
  ex('Exam scores: long to wide', 'Exam scores: long se wide', c`SELECT student_id,
       MAX(CASE WHEN subject = 'Maths'   THEN score END) AS maths,
       MAX(CASE WHEN subject = 'Physics' THEN score END) AS physics,
       MAX(CASE WHEN subject = 'English' THEN score END) AS english
FROM exam_scores
GROUP BY student_id
ORDER BY student_id;`, 11,
    `- 31 rows become **11 rows**, one per student, with a column per subject.
- Student 7 has no English score and student 11 no Physics score: those cells are NULL (no ELSE).`,
    `- 31 rows **11 rows** ban jaati hain, har student ki ek, har subject ka ek column.
- Student 7 ka English score nahi aur student 11 ka Physics nahi: wo cells NULL (ELSE nahi).`),
  ex('Monthly pivot by region', 'Region ke hisaab se monthly pivot', c`SELECT strftime('%Y-%m', sale_date) AS month,
       SUM(CASE WHEN region = 'North' THEN amount ELSE 0 END) AS north,
       SUM(CASE WHEN region = 'South' THEN amount ELSE 0 END) AS south,
       SUM(CASE WHEN region = 'East'  THEN amount ELSE 0 END) AS east,
       SUM(CASE WHEN region = 'West'  THEN amount ELSE 0 END) AS west
FROM sales
GROUP BY month
ORDER BY month;`, 6,
    `- A month × region grid, ready to paste into a chart: January North 67000, South 18000, …`,
    `- Mahina × region grid, chart mein lagane ke liye taiyaar: January North 67000, South 18000, …`),
  other('PIVOT keyword in SQL Server and Oracle', 'SQL Server aur Oracle mein PIVOT keyword', c`SELECT * FROM (SELECT region, product, amount FROM sales) s
PIVOT (SUM(amount) FOR product IN ([Laptop], [Phone], [Tablet])) p;   -- SQL Server
-- PostgreSQL has crosstab() in the tablefunc extension; MySQL and SQLite use SUM(CASE …)`),

  h('Rates and percentages', 'Rates aur percentages'),
  p(`A rate is "matching rows ÷ all rows". Two clean ways:

- \`100.0 * SUM(CASE WHEN cond THEN 1 ELSE 0 END) / COUNT(*)\`
- \`100.0 * AVG(CASE WHEN cond THEN 1 ELSE 0 END)\` (the average of 1s and 0s **is** the fraction)

Be careful with NULL: \`AVG(marks >= 80)\` ignores the student with no marks (6 / 11 = 54.5%), while dividing by \`COUNT(*)\` includes her (6 / 12 = 50%). Decide which one your question needs. For a share of the **total**, divide each group's sum by the overall sum (a subquery now, a window function later).`,
    `Rate matlab "milne wali rows ÷ saari rows". Do saaf tareeke:

- \`100.0 * SUM(CASE WHEN cond THEN 1 ELSE 0 END) / COUNT(*)\`
- \`100.0 * AVG(CASE WHEN cond THEN 1 ELSE 0 END)\` (1 aur 0 ka average **hi** fraction hai)

NULL se saavdhaan: \`AVG(marks >= 80)\` bina marks wali student ko ignore karta hai (6 / 11 = 54.5%), jabki \`COUNT(*)\` se bhaag use shaamil karta hai (6 / 12 = 50%). Tay karo aapke sawaal ko kaunsa chahiye. **Total** mein hissa nikaalne ke liye har group ka sum poore sum se bhaag do (abhi subquery, baad mein window function).`),
  ex('Distinction rate per course', 'Har course ka distinction rate', c`SELECT course,
       COUNT(*) AS students,
       ROUND(100.0 * SUM(CASE WHEN marks >= 80 THEN 1 ELSE 0 END) / COUNT(*), 1) AS pct_distinction
FROM students
GROUP BY course
ORDER BY pct_distinction DESC;`, 4,
    `- Machine Learning 66.7% (2 of 3), Data Science 50.0% (2 of 4), Cyber Security 50.0% (1 of 2), Web Development 33.3% (only Diya, 92).`,
    `- Machine Learning 66.7% (3 mein se 2), Data Science 50.0% (4 mein se 2), Cyber Security 50.0% (2 mein se 1), Web Development 33.3% (sirf Diya 92).`),
  ex('Share of payments by method', 'Method ke hisaab se payments ka hissa', c`SELECT method,
       SUM(amount) AS amount,
       ROUND(100.0 * SUM(amount) / (SELECT SUM(amount) FROM payments), 1) AS pct_of_total
FROM payments
GROUP BY method
ORDER BY pct_of_total DESC;`, 3,
    `- Card 48.5%, UPI 47.8%, Cash 3.6% of the 8233 rupees paid. The subquery computes the overall total once.`,
    `- Kul 8233 rupaye mein Card 48.5%, UPI 47.8%, Cash 3.6%. Subquery poora total ek baar nikalti hai.`),
  ex('Hot-day rate per city', 'Har city ka garam-din rate', c`SELECT city,
       ROUND(100.0 * AVG(CASE WHEN temperature >= 30 THEN 1 ELSE 0 END), 1) AS pct_hot_days
FROM weather
GROUP BY city;`, 2,
    `- Delhi 42.9% (3 of 7 days), Mumbai 85.7% (6 of 7). \`AVG\` of the 1/0 flag is the fraction directly.`,
    `- Delhi 42.9% (7 mein se 3 din), Mumbai 85.7% (7 mein se 6). 1/0 flag ka \`AVG\` seedha fraction hai.`),
  warn(`Always multiply by **100.0** (not 100) before dividing, or integer division will turn 2 / 3 into 0. And guard divisions whose denominator can be 0 with \`NULLIF(…, 0)\`.`,
    `Bhaag se pehle hamesha **100.0** (100 nahi) se guna karo, warna integer division 2 / 3 ko 0 bana dega. Aur jin divisions ka denominator 0 ho sakta hai unhe \`NULLIF(…, 0)\` se bachao.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT SUM(CASE WHEN category = 'Electronics' THEN 1 ELSE 0 END) FROM products;", 4, 'Calculator, Mouse, Cable, Lamp.', 'Calculator, Mouse, Cable, Lamp.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT COUNT(CASE WHEN stock = 0 THEN 1 END) FROM products;", 1, 'Only the USB-C cable; the other rows give NULL and are skipped.', 'Sirf USB-C cable; baaki rows NULL deti hain aur chhoot jaati hain.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT SUM(CASE WHEN method = 'UPI' THEN amount ELSE 0 END) FROM payments;", 3938, '600 + 240 + 1000 + 499 + 899 + 700.', '600 + 240 + 1000 + 499 + 899 + 700.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT COUNT(*) FILTER (WHERE txn_type = 'deposit') FROM transactions;", 6, 'Six deposits.', 'Chhe deposits.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT AVG(CASE WHEN product = 'Laptop' THEN 1 ELSE 0 END) * 29 FROM sales;", 11, '11 of the 29 sales are laptops.', '29 mein se 11 sales laptops hain.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT MAX(CASE WHEN subject = 'English' THEN score END) FROM exam_scores WHERE student_id = 2;", 95, "Student 2's English score.", 'Student 2 ka English score.'),
    mcq('In a pivot, which aggregate picks the single value of a cell?', 'Pivot mein cell ki single value kaunsa aggregate uthata hai?', ['COUNT', 'MAX (or MIN)', 'AVG only', 'GROUP_CONCAT'], 1, 'With one value per cell, MAX(CASE …) returns it, or NULL if missing.', 'Har cell mein ek value ho to MAX(CASE …) wahi deta hai, ya missing par NULL.'),
    mcq('Which is NOT available in MySQL?', 'MySQL mein kya NAHI hai?', ['SUM(CASE …)', 'COUNT(*) FILTER (WHERE …)', 'SUM(x > 5)'], 1, 'FILTER is standard SQL supported by PostgreSQL and SQLite.', 'FILTER standard SQL hai, PostgreSQL aur SQLite support karte hain.'),
    mcq('`100 * 2 / 3` in SQLite gives…', 'SQLite mein `100 * 2 / 3` deta hai…', ['66', '66.67', '0'], 0, '200 / 3 in whole numbers is 66. Use 100.0 for 66.67.', 'Poore numbers mein 200 / 3 = 66. 66.67 ke liye 100.0.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('In one row, count products that are **in stock** (`in_stock`) and **out of stock** (`out_of_stock`).', 'Ek row mein **stock mein** (`in_stock`) aur **out of stock** (`out_of_stock`) products gino.', c`SELECT SUM(CASE WHEN stock > 0 THEN 1 ELSE 0 END) AS in_stock, SUM(CASE WHEN stock = 0 THEN 1 ELSE 0 END) AS out_of_stock FROM products;`, c`SELECT SUM(CASE WHEN … THEN 1 ELSE 0 END) AS in_stock
FROM products;`),
  task('In one row, count employees earning **≥ 1 lakh** (`high`), **60k–99,999** (`mid`) and **< 60k** (`low`).', 'Ek row mein **≥ 1 lakh** (`high`), **60k–99,999** (`mid`) aur **< 60k** (`low`) kamane wale employees gino.', c`SELECT SUM(CASE WHEN salary >= 100000 THEN 1 ELSE 0 END) AS high, SUM(CASE WHEN salary >= 60000 AND salary < 100000 THEN 1 ELSE 0 END) AS mid, SUM(CASE WHEN salary < 60000 THEN 1 ELSE 0 END) AS low FROM employees;`),
  task('For each `course`, show the count of students with **marks ≥ 75** as `good` and **below 75** as `rest`.', 'Har `course` ke liye **marks ≥ 75** wale `good` aur **75 se kam** wale `rest` gino.', c`SELECT course, SUM(CASE WHEN marks >= 75 THEN 1 ELSE 0 END) AS good, SUM(CASE WHEN marks < 75 THEN 1 ELSE 0 END) AS rest FROM students GROUP BY course;`),
  task('For each `region`, show the number of **Laptop**, **Phone** and **Tablet** sales as `laptops`, `phones`, `tablets`.', 'Har `region` ke liye **Laptop**, **Phone** aur **Tablet** sales ki ginti `laptops`, `phones`, `tablets`.', c`SELECT region, SUM(CASE WHEN product = 'Laptop' THEN 1 ELSE 0 END) AS laptops, SUM(CASE WHEN product = 'Phone' THEN 1 ELSE 0 END) AS phones, SUM(CASE WHEN product = 'Tablet' THEN 1 ELSE 0 END) AS tablets FROM sales GROUP BY region;`),
  task('For each `rep`, show **laptop revenue** `laptop` and **other revenue** `other` (NULL amounts count as nothing).', 'Har `rep` ka **laptop revenue** `laptop` aur **baaki revenue** `other` (NULL amounts kuch nahi).', c`SELECT rep, SUM(CASE WHEN product = 'Laptop' THEN amount ELSE 0 END) AS laptop, SUM(CASE WHEN product <> 'Laptop' THEN amount ELSE 0 END) AS other FROM sales GROUP BY rep;`),
  task('Pivot payments: for each `order_id` show the amount paid by **UPI** (`upi`), **Card** (`card`) and **Cash** (`cash`), 0 when none.', 'Payments pivot: har `order_id` ke liye **UPI** (`upi`), **Card** (`card`) aur **Cash** (`cash`) se paid amount, na ho to 0.', c`SELECT order_id, SUM(CASE WHEN method = 'UPI' THEN amount ELSE 0 END) AS upi, SUM(CASE WHEN method = 'Card' THEN amount ELSE 0 END) AS card, SUM(CASE WHEN method = 'Cash' THEN amount ELSE 0 END) AS cash FROM payments GROUP BY order_id;`),
  task('Pivot exam scores: one row per `student_id` with columns `maths`, `physics`, `english` (NULL if missing).', 'Exam scores pivot: har `student_id` ki ek row, columns `maths`, `physics`, `english` (missing par NULL).', c`SELECT student_id, MAX(CASE WHEN subject = 'Maths' THEN score END) AS maths, MAX(CASE WHEN subject = 'Physics' THEN score END) AS physics, MAX(CASE WHEN subject = 'English' THEN score END) AS english FROM exam_scores GROUP BY student_id;`),
  task('Pivot weather: one row per `record_date` with columns `delhi` and `mumbai` temperatures, in date order.', 'Weather pivot: har `record_date` ki ek row, columns `delhi` aur `mumbai` temperatures, date ke kram mein.', c`SELECT record_date, MAX(CASE WHEN city = 'Delhi' THEN temperature END) AS delhi, MAX(CASE WHEN city = 'Mumbai' THEN temperature END) AS mumbai FROM weather GROUP BY record_date ORDER BY record_date;`),
  task('Using the weather pivot idea, show each `record_date` and **how much hotter Mumbai was than Delhi** named `diff`, in date order.', 'Weather pivot se har `record_date` aur **Mumbai Delhi se kitna garam tha**, naam `diff`, date ke kram mein.', c`SELECT record_date, MAX(CASE WHEN city = 'Mumbai' THEN temperature END) - MAX(CASE WHEN city = 'Delhi' THEN temperature END) AS diff FROM weather GROUP BY record_date ORDER BY record_date;`),
  task('Show the **percentage of sales that are Laptops**, rounded to 1 decimal, named `laptop_pct`.', '**Laptop wali sales ka percentage**, 1 decimal round, naam `laptop_pct`.', c`SELECT ROUND(100.0 * SUM(CASE WHEN product = 'Laptop' THEN 1 ELSE 0 END) / COUNT(*), 1) AS laptop_pct FROM sales;`),
  task('For each `subject`, show the **pass rate** (score ≥ 60) as a percent rounded to 1 decimal, named `pass_pct`.', 'Har `subject` ka **pass rate** (score ≥ 60) percent mein 1 decimal round, naam `pass_pct`.', c`SELECT subject, ROUND(100.0 * AVG(CASE WHEN score >= 60 THEN 1 ELSE 0 END), 1) AS pass_pct FROM exam_scores GROUP BY subject;`),
  task('For each `department`, show the percent of employees **based in Mumbai**, rounded to 1 decimal, named `mumbai_pct`.', 'Har `department` mein **Mumbai wale** employees ka percent, 1 decimal round, naam `mumbai_pct`.', c`SELECT department, ROUND(100.0 * SUM(CASE WHEN city = 'Mumbai' THEN 1 ELSE 0 END) / COUNT(*), 1) AS mumbai_pct FROM employees GROUP BY department;`),
  task('For each `region`, show its **share of total revenue** in percent (1 decimal) named `share`, biggest first.', 'Har `region` ka **kul revenue mein hissa** percent mein (1 decimal), naam `share`, sabse bada pehle.', c`SELECT region, ROUND(100.0 * SUM(amount) / (SELECT SUM(amount) FROM sales), 1) AS share FROM sales GROUP BY region ORDER BY share DESC;`),
  task('In one row, use `COUNT(*) FILTER (WHERE …)` to count **deposits** (`deposits`) and **withdrawals** (`withdrawals`).', 'Ek row mein `COUNT(*) FILTER (WHERE …)` se **deposits** (`deposits`) aur **withdrawals** (`withdrawals`) gino.', c`SELECT COUNT(*) FILTER (WHERE txn_type = 'deposit') AS deposits, COUNT(*) FILTER (WHERE txn_type = 'withdrawal') AS withdrawals FROM transactions;`),
  task('For each `user_id`, count logins **in the first 3 days of March** (`early`, dates up to 2026-03-03) and **later** (`late`).', 'Har `user_id` ke **March ke pehle 3 din** (`early`, 2026-03-03 tak) aur **baad** (`late`) ke logins gino.', c`SELECT user_id, SUM(CASE WHEN login_date <= '2026-03-03' THEN 1 ELSE 0 END) AS early, SUM(CASE WHEN login_date > '2026-03-03' THEN 1 ELSE 0 END) AS late FROM logins GROUP BY user_id;`),
  task('For each `category`, show the **total stock** of products priced under 500 (`cheap_units`) and 500 or more (`dear_units`).', 'Har `category` ke liye 500 se saste products ka **kul stock** (`cheap_units`) aur 500 ya mehenge ka (`dear_units`).', c`SELECT category, SUM(CASE WHEN price < 500 THEN stock ELSE 0 END) AS cheap_units, SUM(CASE WHEN price >= 500 THEN stock ELSE 0 END) AS dear_units FROM products GROUP BY category;`),
  task('For each `customer_id`, count their orders placed **before March** (`early_orders`) and **from March** (`later_orders`).', 'Har `customer_id` ke **March se pehle** (`early_orders`) aur **March se** (`later_orders`) wale orders gino.', c`SELECT customer_id, SUM(CASE WHEN order_date < '2026-03-01' THEN 1 ELSE 0 END) AS early_orders, SUM(CASE WHEN order_date >= '2026-03-01' THEN 1 ELSE 0 END) AS later_orders FROM orders GROUP BY customer_id;`),
  task('Monthly pivot of revenue by product: one row per `month` (YYYY-MM) with `laptop`, `phone`, `tablet`, in month order.', 'Product ke hisaab se monthly revenue pivot: har `month` (YYYY-MM) ki row, `laptop`, `phone`, `tablet`, mahine ke kram mein.', c`SELECT strftime('%Y-%m', sale_date) AS month, SUM(CASE WHEN product = 'Laptop' THEN amount ELSE 0 END) AS laptop, SUM(CASE WHEN product = 'Phone' THEN amount ELSE 0 END) AS phone, SUM(CASE WHEN product = 'Tablet' THEN amount ELSE 0 END) AS tablet FROM sales GROUP BY month ORDER BY month;`),
  task('Show each `student_id` with **at least one score of 90+**, using `HAVING SUM(CASE WHEN score >= 90 THEN 1 ELSE 0 END) >= 1`, and the count `nineties`.', 'Jinka **kam se kam ek score 90+** hai un `student_id` ko `HAVING SUM(CASE …) >= 1` se dikhao, ginti `nineties` ke saath.', c`SELECT student_id, SUM(CASE WHEN score >= 90 THEN 1 ELSE 0 END) AS nineties FROM exam_scores GROUP BY student_id HAVING SUM(CASE WHEN score >= 90 THEN 1 ELSE 0 END) >= 1;`),
  task('For each `account`, show the **largest deposit** (`max_deposit`) and **largest withdrawal** (`max_withdrawal`).', 'Har `account` ka **sabse bada deposit** (`max_deposit`) aur **sabse badi withdrawal** (`max_withdrawal`).', c`SELECT account, MAX(CASE WHEN txn_type = 'deposit' THEN amount END) AS max_deposit, MAX(CASE WHEN txn_type = 'withdrawal' THEN amount END) AS max_withdrawal FROM transactions GROUP BY account;`),
);
