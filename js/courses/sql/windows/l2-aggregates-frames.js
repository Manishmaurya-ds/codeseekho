// SQL › Window functions › Aggregate windows: totals, shares, running totals, moving averages and frames. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('window-deep', 'SUM, AVG, COUNT OVER: running totals and moving averages', 'SUM, AVG, COUNT OVER: running totals aur moving averages',
  p(`Every aggregate (\`SUM\`, \`AVG\`, \`COUNT\`, \`MIN\`, \`MAX\`) can also be used as a **window function** by adding \`OVER (…)\`. Then it doesn't collapse rows; it puts the aggregate **on every row**:

- \`SUM(salary) OVER ()\`: the grand total on every row (an empty window = all rows).
- \`SUM(salary) OVER (PARTITION BY department)\`: the department total on each row of that department.
- \`SUM(amount) OVER (ORDER BY sale_date)\`: a **running total** (everything up to this row).
- \`AVG(temperature) OVER (ORDER BY record_date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)\`: a **3-day moving average**.

This lesson covers each of these, percentages of a group or of the total, running balances, and **frames** (\`ROWS\` vs \`RANGE\`, \`PRECEDING\`, \`FOLLOWING\`), the part that decides which rows are in the window. Running totals and moving averages are the basis of financial reports, stock charts and time-series features in ML.`,
    `Har aggregate (\`SUM\`, \`AVG\`, \`COUNT\`, \`MIN\`, \`MAX\`) \`OVER (…)\` jodkar **window function** ki tarah bhi use ho sakta hai. Tab wo rows nahi dabata; aggregate **har row par** rakh deta hai:

- \`SUM(salary) OVER ()\`: grand total har row par (khaali window = saari rows).
- \`SUM(salary) OVER (PARTITION BY department)\`: department ka total us department ki har row par.
- \`SUM(amount) OVER (ORDER BY sale_date)\`: **running total** (is row tak sab kuch).
- \`AVG(temperature) OVER (ORDER BY record_date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)\`: **3-din ka moving average**.

Ye lesson inme se har ek, group ya total ke percentages, running balances, aur **frames** (\`ROWS\` vs \`RANGE\`, \`PRECEDING\`, \`FOLLOWING\`) sikhata hai, jo tay karta hai ki window mein kaunsi rows hain. Running totals aur moving averages financial reports, stock charts aur ML ke time-series features ka aadhaar hain.`),

  h('Totals on every row', 'Har row par totals'),
  ex('Each salary next to its department total and average', 'Har salary uske department total aur average ke saath', c`SELECT name, department, salary,
       SUM(salary) OVER (PARTITION BY department)        AS dept_total,
       ROUND(AVG(salary) OVER (PARTITION BY department)) AS dept_avg,
       COUNT(*) OVER (PARTITION BY department)           AS dept_size,
       SUM(salary) OVER ()                               AS company_total
FROM employees
ORDER BY department, salary DESC;`, 12,
    `- All 12 rows remain. Sales rows show dept_total 210000, dept_avg 70000, dept_size 3; every row shows company_total 1066000.
- With GROUP BY you'd get either the details or the totals; with windows you get both in one result.`,
    `- Saari 12 rows rehti hain. Sales rows dept_total 210000, dept_avg 70000, dept_size 3 dikhati hain; har row company_total 1066000.
- GROUP BY se ya to details milti ya totals; windows se dono ek hi result mein.`),
  ex('Share of the department and of the company', 'Department aur company mein hissa', c`SELECT name, department, salary,
       ROUND(100.0 * salary / SUM(salary) OVER (PARTITION BY department), 1) AS pct_of_dept,
       ROUND(100.0 * salary / SUM(salary) OVER (), 1)                         AS pct_of_company
FROM employees
WHERE department IN ('HR', 'Sales')
ORDER BY department, salary DESC;`, 5,
    `- Kavya takes 59.1% of HR's payroll; Vikram 42.9% of Sales. The WHERE runs first, so "company" here means the 5 filtered rows (the window only sees rows that passed WHERE).`,
    `- Kavya HR payroll ka 59.1% leti hai; Vikram Sales ka 42.9%. WHERE pehle chalta hai, isliye yahan "company" ka matlab filtered 5 rows hai (window sirf WHERE paas karne wali rows dekhti hai).`),
  ex('Difference from the group average', 'Group average se antar', c`SELECT subject, student_id, score,
       ROUND(score - AVG(score) OVER (PARTITION BY subject), 1) AS vs_subject_avg
FROM exam_scores
WHERE student_id IN (4, 7)
ORDER BY student_id, subject;`, 5,
    `- Careful: the average is computed over the rows **left after WHERE** (students 4 and 7 only), not the whole subject. To compare with the full subject average, compute the window in a CTE first and filter afterwards (see the practice).`,
    `- Dhyan do: average **WHERE ke baad bachi rows** par nikalta hai (sirf students 4 aur 7), poore subject par nahi. Poore subject average se milane ke liye pehle CTE mein window nikaalo aur baad mein filter karo (practice dekho).`),

  h('Running totals', 'Running totals'),
  p(`Adding \`ORDER BY\` inside OVER changes the meaning: the window becomes **"all rows from the start up to the current one"**. So \`SUM(x) OVER (ORDER BY date)\` is a **running (cumulative) total**, \`COUNT(*) OVER (ORDER BY date)\` a running count, \`MAX(x) OVER (ORDER BY date)\` the best value so far. Add \`PARTITION BY\` to restart the running total for each account, rep or region.`,
    `OVER ke andar \`ORDER BY\` jodne se matlab badal jaata hai: window **"shuru se current row tak ki saari rows"** ban jaati hai. Isliye \`SUM(x) OVER (ORDER BY date)\` **running (cumulative) total** hai, \`COUNT(*) OVER (ORDER BY date)\` running count, \`MAX(x) OVER (ORDER BY date)\` ab tak ki best value. Har account, rep ya region ke liye running total phir shuru karne ke liye \`PARTITION BY\` jodo.`),
  ex('Running revenue in the North', 'North mein running revenue', c`SELECT id, sale_date, amount,
       SUM(amount) OVER (ORDER BY sale_date, id) AS running_total
FROM sales
WHERE region = 'North'
ORDER BY sale_date, id;`, 8,
    `- 52000, 67000, 89000, 147000, … 252000: each row adds its amount to everything before it. The last value equals the region's total.`,
    `- 52000, 67000, 89000, 147000, … 252000: har row apna amount pichhle sab mein jodti hai. Aakhri value region ke total ke barabar hai.`),
  ex('Running bank balance per account', 'Har account ka running bank balance', c`SELECT account, txn_date, txn_type, amount,
       SUM(CASE WHEN txn_type = 'deposit' THEN amount ELSE -amount END)
         OVER (PARTITION BY account ORDER BY txn_date) AS balance
FROM transactions
ORDER BY account, txn_date;`, 11,
    `- PARTITION BY restarts the sum for each account. A102 goes 8000 → 5000 → **−1000** (overdrawn on 20 Jan!) → 500. A bank statement is exactly this query.`,
    `- PARTITION BY har account ke liye sum phir shuru karta hai. A102: 8000 → 5000 → **−1000** (20 Jan ko overdrawn!) → 500. Bank statement bilkul yahi query hai.`),
  ex('Running count and best so far', 'Running count aur ab tak ka best', c`SELECT record_date, temperature,
       COUNT(*)         OVER (ORDER BY record_date) AS day_no,
       MAX(temperature) OVER (ORDER BY record_date) AS hottest_so_far
FROM weather
WHERE city = 'Mumbai'
ORDER BY record_date;`, 7,
    `- hottest_so_far climbs 30, 31, 31, 31, 32, 33, 33: the record only changes when a new high is set.`,
    `- hottest_so_far 30, 31, 31, 31, 32, 33, 33 chadhta hai: record tabhi badalta hai jab naya high bane.`),

  h('Frames: ROWS and RANGE', 'Frames: ROWS aur RANGE'),
  p(`The **frame** says exactly which rows around the current one are in the window:

\`\`\`sql
OVER (ORDER BY … ROWS BETWEEN <start> AND <end>)
\`\`\`

| Bound | Meaning |
|---|---|
| \`UNBOUNDED PRECEDING\` | the first row of the partition |
| \`n PRECEDING\` | n rows before the current one |
| \`CURRENT ROW\` | the current row |
| \`n FOLLOWING\` | n rows after |
| \`UNBOUNDED FOLLOWING\` | the last row of the partition |

- **\`ROWS\`** counts physical rows. \`ROWS BETWEEN 2 PRECEDING AND CURRENT ROW\` = this row and the 2 before it (a 3-row moving window).
- **\`RANGE\`** works on **values**: rows with the **same ORDER BY value** as the current row are included together.
- **The default** when you write ORDER BY without a frame is \`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\`. So when two rows share a date, a "running total" gives **both** rows the total including both. Write \`ROWS\` (and a unique tie-breaker) for a true row-by-row running total.`,
    `**Frame** batata hai ki current row ke aas-paas ki kaunsi rows window mein hain:

\`\`\`sql
OVER (ORDER BY … ROWS BETWEEN <start> AND <end>)
\`\`\`

| Bound | Matlab |
|---|---|
| \`UNBOUNDED PRECEDING\` | partition ki pehli row |
| \`n PRECEDING\` | current se n rows pehle |
| \`CURRENT ROW\` | current row |
| \`n FOLLOWING\` | n rows baad |
| \`UNBOUNDED FOLLOWING\` | partition ki aakhri row |

- **\`ROWS\`** physical rows ginta hai. \`ROWS BETWEEN 2 PRECEDING AND CURRENT ROW\` = ye row aur usse pehle ki 2 (3-row moving window).
- **\`RANGE\`** **values** par kaam karta hai: current row jaisi **same ORDER BY value** wali rows saath mein shaamil hoti hain.
- Frame ke bina ORDER BY likho to **default** \`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\` hai. Isliye jab do rows ki date same ho, "running total" **dono** rows ko dono samet total deta hai. Sachcha row-by-row running total ke liye \`ROWS\` (aur unique tie-breaker) likho.`),
  ex('RANGE vs ROWS when dates repeat', 'Dates repeat hon to RANGE vs ROWS', c`SELECT id, order_date, quantity,
       SUM(quantity) OVER (ORDER BY order_date)                          AS range_total,
       SUM(quantity) OVER (ORDER BY order_date ROWS UNBOUNDED PRECEDING) AS rows_total
FROM orders
ORDER BY order_date, id;`, 12,
    `- Orders 1 and 2 share 2026-01-03. With the default RANGE, both rows show **11** (10 + 1); with ROWS, they show 10 then 11. Same story on 1 Feb and 11 Mar.
- \`ROWS UNBOUNDED PRECEDING\` is short for \`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\`.`,
    `- Orders 1 aur 2 ki date 2026-01-03 same hai. Default RANGE ke saath dono rows **11** (10 + 1) dikhati hain; ROWS ke saath 10 phir 11. 1 Feb aur 11 Mar par bhi yahi.
- \`ROWS UNBOUNDED PRECEDING\`, \`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\` ka chhota roop hai.`),
  ex('3-day moving average temperature', '3-din ka moving average temperature', c`SELECT record_date, temperature,
       ROUND(AVG(temperature) OVER (ORDER BY record_date
                                    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1) AS avg_3day
FROM weather
WHERE city = 'Delhi'
ORDER BY record_date;`, 7,
    `- 1 Mar: only itself (24.0); 2 Mar: avg of 24, 27 = 25.5; from 3 Mar on, always 3 days: 25.7, 27.3, 28.7, 30.0, 31.3.
- Moving averages smooth out daily noise so trends are easier to see; stock charts show 50-day and 200-day ones.`,
    `- 1 Mar: sirf khud (24.0); 2 Mar: 24, 27 ka avg = 25.5; 3 Mar se hamesha 3 din: 25.7, 27.3, 28.7, 30.0, 31.3.
- Moving averages roz ka shor chikna karte hain taaki trends dikhein; stock charts 50-din aur 200-din wale dikhate hain.`),
  ex('A centred window: previous, current and next day', 'Beech wali window: pichhla, aaj aur agla din', c`SELECT record_date, temperature,
       MIN(temperature) OVER w AS low_3,
       MAX(temperature) OVER w AS high_3
FROM weather
WHERE city = 'Mumbai'
WINDOW w AS (ORDER BY record_date ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING)
ORDER BY record_date;`, 7,
    `- Each row looks one day back and one day ahead: 4 Mar (29) sees 31, 29, 32 → low 29, high 32. The first and last days only have two days in their frame.`,
    `- Har row ek din peeche aur ek din aage dekhti hai: 4 Mar (29) 31, 29, 32 dekhta hai → low 29, high 32. Pehle aur aakhri din ki frame mein sirf do din.`),
  ex('GROUPS frames: count peer groups, not rows', 'GROUPS frames: rows nahi, peer groups gino', c`SELECT login_date,
       COUNT(*) OVER (ORDER BY login_date GROUPS BETWEEN 1 PRECEDING AND CURRENT ROW) AS this_and_prev_date,
       COUNT(*) OVER (ORDER BY login_date ROWS   BETWEEN 1 PRECEDING AND CURRENT ROW) AS this_and_prev_row
FROM logins
ORDER BY login_date;`, 16,
    `- A third frame type, **GROUPS**, counts **peer groups** (rows with the same ORDER BY value) instead of rows. \`GROUPS BETWEEN 1 PRECEDING AND CURRENT ROW\` = "all rows of this date plus all rows of the previous date that exists": 2 March has 4 logins and 1 March 3, so every 2 March row shows **7**. ROWS just counts the row before (2).
- On 8 March the "previous group" is 6 March (7 March has no logins), so GROUPS follows the data, not the calendar. For true calendar windows use RANGE with dates (PostgreSQL) or join a calendar.`,
    `- Teesra frame type, **GROUPS**, rows ke bajaye **peer groups** (same ORDER BY value wali rows) ginta hai. \`GROUPS BETWEEN 1 PRECEDING AND CURRENT ROW\` = "is date ki saari rows plus maujood pichhli date ki saari rows": 2 March ke 4 logins aur 1 March ke 3, isliye har 2 March row **7** dikhati hai. ROWS sirf pichhli row ginta hai (2).
- 8 March ka "pichhla group" 6 March hai (7 March ko koi login nahi), isliye GROUPS data ke saath chalta hai, calendar ke saath nahi. Asli calendar windows ke liye dates ke saath RANGE (PostgreSQL) ya calendar join karo.`),
  other('Frame syntax in other databases', 'Doosre databases mein frame syntax', c`-- 7-day moving sum by dates (not rows), PostgreSQL / SQLite 3.28+
SUM(amount) OVER (ORDER BY sale_date RANGE BETWEEN INTERVAL '6 days' PRECEDING AND CURRENT ROW)   -- PostgreSQL
-- SQL Server: ROWS frames work the same; RANGE supports only UNBOUNDED / CURRENT ROW`),
  warn(`Window functions run **after** WHERE, GROUP BY and HAVING. They only see rows that survived those steps, and you can't filter on them in the same query's WHERE. Compute them in a CTE, then filter outside.`,
    `Window functions WHERE, GROUP BY aur HAVING ke **baad** chalte hain. Wo sirf un steps se bachi rows dekhte hain, aur usi query ke WHERE mein unpar filter nahi kar sakte. CTE mein nikaalo, phir bahar filter karo.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT SUM(salary) OVER () FROM employees LIMIT 1;", 1066000, 'The grand total, shown on every row.', 'Grand total, har row par.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT t FROM (SELECT name, SUM(salary) OVER (PARTITION BY department) AS t FROM employees) WHERE name = 'Harsh Pandey';", 149000, 'Marketing payroll: 88000 + 61000.', 'Marketing payroll: 88000 + 61000.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT r FROM (SELECT id, SUM(quantity) OVER (ORDER BY id) AS r FROM orders) WHERE id = 3;", 13, '10 + 1 + 2.', '10 + 1 + 2.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT c FROM (SELECT id, COUNT(*) OVER (PARTITION BY customer_id) AS c FROM orders) WHERE id = 9;", 3, 'Order 9 belongs to Ravi, who has 3 orders.', 'Order 9 Ravi ka hai, jiske 3 orders hain.'),
    mcq('`SUM(x) OVER (ORDER BY d)` gives…', '`SUM(x) OVER (ORDER BY d)` kya deta hai?', [['A running total up to each row', 'Har row tak running total'], ['The grand total on every row', 'Har row par grand total'], ['One row per d', 'Har d ki ek row']], 0, 'ORDER BY inside OVER makes the window grow row by row.', 'OVER ke andar ORDER BY window ko row-by-row badhata hai.'),
    mcq('What is the default frame when OVER has ORDER BY but no frame?', 'OVER mein ORDER BY ho lekin frame na ho to default frame?', ['ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW', 'RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW', 'the whole partition'], 1, 'That is why ties share the same running total.', 'Isi wajah se barabar rows ka running total same hota hai.'),
    mcq('Which frame is a 7-row moving window ending at the current row?', 'Current row par khatam hone wali 7-row moving window kaunsi frame hai?', ['ROWS BETWEEN 7 PRECEDING AND CURRENT ROW', 'ROWS BETWEEN 6 PRECEDING AND CURRENT ROW', 'RANGE 7 PRECEDING'], 1, '6 before + the current row = 7 rows.', '6 pehle + current row = 7 rows.'),
    mcq('Do window functions see rows removed by WHERE?', 'Kya window functions WHERE se hati rows dekhte hain?', [['No', 'Nahi'], ['Yes', 'Haan']], 0, 'They run after WHERE.', 'Wo WHERE ke baad chalte hain.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each product `name`, `category`, `price` and the **category average price** `cat_avg` (rounded), sorted by category then price.', 'Har product ka `name`, `category`, `price` aur **category ka average price** `cat_avg` (rounded), category phir price se sorted.', c`SELECT name, category, price, ROUND(AVG(price) OVER (PARTITION BY category)) AS cat_avg FROM products ORDER BY category, price;`, c`SELECT name, category, price,
       ROUND(AVG(price) OVER (PARTITION BY category)) AS cat_avg
FROM products
`),
  task('Show each product `name`, `stock` and the **total stock of all products** `all_stock` on every row, sorted by name.', 'Har product ka `name`, `stock` aur har row par **saare products ka kul stock** `all_stock`, naam se sorted.', c`SELECT name, stock, SUM(stock) OVER () AS all_stock FROM products ORDER BY name;`),
  task('Show each product `name`, `stock` and its **share of all stock** in percent `pct` (1 decimal), sorted by pct desc.', 'Har product ka `name`, `stock` aur **poore stock mein hissa** percent `pct` (1 decimal), pct desc se sorted.', c`SELECT name, stock, ROUND(100.0 * stock / SUM(stock) OVER (), 1) AS pct FROM products ORDER BY pct DESC;`),
  task('Show each employee `name`, `department`, `salary` and the **number of people in their department** `team_size`, sorted by department then name.', 'Har employee ka `name`, `department`, `salary` aur **department mein logon ki ginti** `team_size`, department phir naam se sorted.', c`SELECT name, department, salary, COUNT(*) OVER (PARTITION BY department) AS team_size FROM employees ORDER BY department, name;`),
  task('Show each employee `name`, `salary` and how far they are from their **department\'s highest salary** `below_top`, sorted by department then salary desc.', 'Har employee ka `name`, `salary` aur apne **department ki sabse oonchi salary** se kitna door `below_top`, department phir salary desc se sorted.', c`SELECT name, salary, MAX(salary) OVER (PARTITION BY department) - salary AS below_top FROM employees ORDER BY department, salary DESC;`),
  task('Show each sale `id`, `rep`, `amount` and the **rep\'s total revenue** `rep_total`, sorted by rep then id.', 'Har sale ka `id`, `rep`, `amount` aur **rep ka kul revenue** `rep_total`, rep phir id se sorted.', c`SELECT id, rep, amount, SUM(amount) OVER (PARTITION BY rep) AS rep_total FROM sales ORDER BY rep, id;`),
  task('Show each sale `id`, `rep`, `amount` and its **share of the rep\'s revenue** in percent `pct` (1 decimal), for **Sara**, sorted by id.', '**Sara** ki har sale ka `id`, `rep`, `amount` aur **rep ke revenue mein hissa** percent `pct` (1 decimal), id se sorted.', c`SELECT id, rep, amount, ROUND(100.0 * amount / SUM(amount) OVER (PARTITION BY rep), 1) AS pct FROM sales WHERE rep = 'Sara' ORDER BY id;`),
  task('Show each sale `id`, `sale_date`, `amount` and the **running total of all sales** `running` by date then id (use ROWS), sorted by date then id.', 'Har sale ka `id`, `sale_date`, `amount` aur date phir id se **saari sales ka running total** `running` (ROWS use karo), date phir id se sorted.', c`SELECT id, sale_date, amount, SUM(amount) OVER (ORDER BY sale_date, id ROWS UNBOUNDED PRECEDING) AS running FROM sales ORDER BY sale_date, id;`),
  task('Show each sale `id`, `region`, `amount` and the **running total within the region** `region_running` (by date then id), sorted by region then date then id.', 'Har sale ka `id`, `region`, `amount` aur **region ke andar running total** `region_running` (date phir id se), region phir date phir id se sorted.', c`SELECT id, region, amount, SUM(amount) OVER (PARTITION BY region ORDER BY sale_date, id) AS region_running FROM sales ORDER BY region, sale_date, id;`),
  task('Show each transaction `account`, `txn_date` and the **running balance** `balance` per account, sorted by account then date.', 'Har transaction ka `account`, `txn_date` aur har account ka **running balance** `balance`, account phir date se sorted.', c`SELECT account, txn_date, SUM(CASE WHEN txn_type = 'deposit' THEN amount ELSE -amount END) OVER (PARTITION BY account ORDER BY txn_date) AS balance FROM transactions ORDER BY account, txn_date;`),
  task('Show each payment `id`, `paid_on`, `amount` and the **running total of money received** `received` by paid_on then id (ROWS), sorted by paid_on then id.', 'Har payment ka `id`, `paid_on`, `amount` aur paid_on phir id se **mile paise ka running total** `received` (ROWS), paid_on phir id se sorted.', c`SELECT id, paid_on, amount, SUM(amount) OVER (ORDER BY paid_on, id ROWS UNBOUNDED PRECEDING) AS received FROM payments ORDER BY paid_on, id;`),
  task('Show each Mumbai `record_date`, `temperature` and the **3-day moving average** `ma3` (1 decimal; this row and 2 before), sorted by date.', 'Mumbai ke har `record_date`, `temperature` aur **3-din ka moving average** `ma3` (1 decimal; ye row aur 2 pehle), date se sorted.', c`SELECT record_date, temperature, ROUND(AVG(temperature) OVER (ORDER BY record_date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1) AS ma3 FROM weather WHERE city = 'Mumbai' ORDER BY record_date;`),
  task('Show each Delhi `record_date`, `temperature` and the **highest temperature so far** `record_high`, sorted by date.', 'Delhi ke har `record_date`, `temperature` aur **ab tak ka sabse zyada temperature** `record_high`, date se sorted.', c`SELECT record_date, temperature, MAX(temperature) OVER (ORDER BY record_date) AS record_high FROM weather WHERE city = 'Delhi' ORDER BY record_date;`),
  task('Show each month (`YYYY-MM`) `month`, revenue `revenue` and the **cumulative revenue** `cumulative` (window over the grouped rows), sorted by month.', 'Har mahina (`YYYY-MM`) `month`, revenue `revenue` aur **cumulative revenue** `cumulative` (grouped rows par window), mahine se sorted.', c`SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue, SUM(SUM(amount)) OVER (ORDER BY strftime('%Y-%m', sale_date)) AS cumulative FROM sales GROUP BY month ORDER BY month;`),
  task('Show each month `month`, revenue `revenue` and its **share of the 6-month total** `pct` (1 decimal), sorted by month.', 'Har mahina `month`, revenue `revenue` aur **6-mahine ke total mein hissa** `pct` (1 decimal), mahine se sorted.', c`SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue, ROUND(100.0 * SUM(amount) / SUM(SUM(amount)) OVER (), 1) AS pct FROM sales GROUP BY month ORDER BY month;`),
  task('Show each order `id`, `order_date`, `quantity` and the **running count of orders** `nth_order` by date then id (ROWS), sorted by date then id.', 'Har order ka `id`, `order_date`, `quantity` aur date phir id se **orders ki running ginti** `nth_order` (ROWS), date phir id se sorted.', c`SELECT id, order_date, quantity, COUNT(*) OVER (ORDER BY order_date, id ROWS UNBOUNDED PRECEDING) AS nth_order FROM orders ORDER BY order_date, id;`),
  task('Show each score `student_id`, `subject`, `score` and the **difference from the full subject average** `vs_avg` (1 decimal), but only for **student 7** (compute the window in a CTE first), sorted by subject.', 'Har score ka `student_id`, `subject`, `score` aur **poore subject average se antar** `vs_avg` (1 decimal), sirf **student 7** ke liye (pehle CTE mein window), subject se sorted.', c`WITH w AS (SELECT student_id, subject, score, ROUND(score - AVG(score) OVER (PARTITION BY subject), 1) AS vs_avg FROM exam_scores) SELECT student_id, subject, score, vs_avg FROM w WHERE student_id = 7 ORDER BY subject;`),
  task('Show each sale `id`, `amount` and the **average of the previous 2 sales and this one** `avg3` by id (ROWS 2 PRECEDING), rounded, sorted by id.', 'Har sale ka `id`, `amount` aur id ke hisaab se **pichhli 2 sales aur is ek ka average** `avg3` (ROWS 2 PRECEDING), rounded, id se sorted.', c`SELECT id, amount, ROUND(AVG(amount) OVER (ORDER BY id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)) AS avg3 FROM sales ORDER BY id;`),
  task('Show each employee `name`, `salary` and the **sum of the salaries of the next two higher-paid people** `next_two` (sort by salary; use ROWS BETWEEN 1 FOLLOWING AND 2 FOLLOWING), sorted by salary.', 'Har employee ka `name`, `salary` aur **agle do zyada salary walon ki salaries ka jod** `next_two` (salary se sort; ROWS BETWEEN 1 FOLLOWING AND 2 FOLLOWING), salary se sorted.', c`SELECT name, salary, SUM(salary) OVER (ORDER BY salary ROWS BETWEEN 1 FOLLOWING AND 2 FOLLOWING) AS next_two FROM employees ORDER BY salary;`),
  task('Show each rep `rep`, total `revenue` and the **running total across reps** ordered by revenue high to low `cumulative`, plus `cum_pct` = cumulative as a percent of all revenue (1 decimal), sorted by revenue desc (a Pareto table).', 'Har rep `rep`, kul `revenue` aur revenue zyada se kam ke kram mein **reps par running total** `cumulative`, plus `cum_pct` = cumulative poore revenue ka percent (1 decimal), revenue desc se sorted (Pareto table).', c`SELECT rep, SUM(amount) AS revenue, SUM(SUM(amount)) OVER (ORDER BY SUM(amount) DESC) AS cumulative, ROUND(100.0 * SUM(SUM(amount)) OVER (ORDER BY SUM(amount) DESC) / SUM(SUM(amount)) OVER (), 1) AS cum_pct FROM sales GROUP BY rep ORDER BY revenue DESC;`),
);
