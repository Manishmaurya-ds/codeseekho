// SQL › Window functions › LAG, LEAD, FIRST_VALUE, LAST_VALUE, NTH_VALUE, PERCENT_RANK, CUME_DIST. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('window-offset', 'LAG, LEAD, FIRST_VALUE and friends: looking at other rows', 'LAG, LEAD, FIRST_VALUE aur saathi: doosri rows dekhna',
  p(`Some questions compare a row with **another specific row**: today's temperature vs **yesterday's**, this month's revenue vs **last month's**, each order vs the customer's **previous** order, each salary vs the **top** salary of the department. **Offset (value) window functions** fetch a value from another row of the window:

| Function | Returns |
|---|---|
| \`LAG(x, n, default)\` | x from **n rows before** (default n = 1) |
| \`LEAD(x, n, default)\` | x from **n rows after** |
| \`FIRST_VALUE(x)\` | x from the **first** row of the window frame |
| \`LAST_VALUE(x)\` | x from the **last** row of the frame (watch the default frame!) |
| \`NTH_VALUE(x, n)\` | x from the **nth** row of the frame |
| \`PERCENT_RANK()\` | relative rank from 0 to 1 |
| \`CUME_DIST()\` | fraction of rows at or below this value |

They replace the self joins on "date + 1 day" from the joins section with much simpler code, and they're how analysts compute **growth rates**, **gaps between events** and **percentiles**.`,
    `Kuch sawaal row ko **kisi khaas doosri row** se milate hain: aaj ka temperature vs **kal ka**, is mahine ka revenue vs **pichhle mahine ka**, har order vs customer ka **pichhla** order, har salary vs department ki **top** salary. **Offset (value) window functions** window ki doosri row se value laate hain:

| Function | Lautata hai |
|---|---|
| \`LAG(x, n, default)\` | **n rows pehle** ka x (default n = 1) |
| \`LEAD(x, n, default)\` | **n rows baad** ka x |
| \`FIRST_VALUE(x)\` | window frame ki **pehli** row ka x |
| \`LAST_VALUE(x)\` | frame ki **aakhri** row ka x (default frame se saavdhaan!) |
| \`NTH_VALUE(x, n)\` | frame ki **nth** row ka x |
| \`PERCENT_RANK()\` | 0 se 1 tak relative rank |
| \`CUME_DIST()\` | is value ya usse kam wali rows ka hissa |

Ye joins section ke "date + 1 day" wale self joins ko bahut aasaan code se badal dete hain, aur analysts isi se **growth rates**, **events ke beech gaps** aur **percentiles** nikaalte hain.`),

  h('LAG and LEAD', 'LAG aur LEAD'),
  ex('Yesterday and tomorrow next to today', 'Aaj ke saath kal aur parson', c`SELECT record_date, temperature,
       LAG(temperature)  OVER (ORDER BY record_date) AS yesterday,
       LEAD(temperature) OVER (ORDER BY record_date) AS tomorrow,
       temperature - LAG(temperature) OVER (ORDER BY record_date) AS change
FROM weather
WHERE city = 'Delhi'
ORDER BY record_date;`, 7,
    `- On 2 March: yesterday 24, tomorrow 26, change +3. The first row has no yesterday (NULL) and the last row no tomorrow (NULL).
- One line per comparison instead of a self join.`,
    `- 2 March: kal 24, agla din 26, change +3. Pehli row ka kal nahi (NULL) aur aakhri ka agla din nahi (NULL).
- Self join ki jagah har tulna ek line mein.`),
  ex('Offsets and defaults', 'Offsets aur defaults', c`SELECT record_date, temperature,
       LAG(temperature, 2)    OVER (ORDER BY record_date) AS two_days_ago,
       LAG(temperature, 1, 0) OVER (ORDER BY record_date) AS prev_or_zero
FROM weather
WHERE city = 'Mumbai'
ORDER BY record_date;`, 7,
    `- \`LAG(x, 2)\` looks 2 rows back (NULL for the first two days). The third argument is a **default** used instead of NULL when there is no such row.`,
    `- \`LAG(x, 2)\` 2 rows peeche dekhta hai (pehle do din NULL). Teesra argument **default** hai jo row na hone par NULL ki jagah aata hai.`),
  ex('Days warmer than the day before, the easy way', 'Pichhle din se garam din, aasaan tareeke se', c`WITH t AS (
  SELECT city, record_date, temperature,
         LAG(temperature) OVER (PARTITION BY city ORDER BY record_date) AS prev
  FROM weather
)
SELECT city, record_date, prev, temperature
FROM t
WHERE temperature > prev
ORDER BY city, record_date;`, 7,
    `- PARTITION BY city keeps Delhi and Mumbai separate. The same 7 rows as the self-join version (LeetCode 197). Note this compares with the previous **row**; if a date were missing, a self join on "date − 1 day" would be stricter.`,
    `- PARTITION BY city Delhi aur Mumbai ko alag rakhta hai. Self-join version jaisi hi 7 rows (LeetCode 197). Dhyan do ye pichhli **row** se milata hai; agar koi date missing hoti, to "date − 1 day" wala self join zyada sakht hota.`),
  ex('Days between a customer\'s orders', 'Customer ke orders ke beech din', c`SELECT customer_id, id, order_date,
       LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date, id) AS previous_order,
       julianday(order_date)
         - julianday(LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date, id)) AS gap_days
FROM orders
ORDER BY customer_id, order_date, id;`, 12,
    `- Ravi ordered twice on 3 Jan (gap 0) and again 89 days later. Sunita's two orders are 93 days apart. Each customer's first order has no previous one (NULL).
- "Average days between purchases" is a standard customer feature for churn prediction.`,
    `- Ravi ne 3 Jan ko do baar order kiya (gap 0) aur phir 89 din baad. Sunita ke do orders 93 din door. Har customer ke pehle order ka pichhla nahi (NULL).
- "Kharidaari ke beech average din" churn prediction ka standard customer feature hai.`),

  h('Growth: month over month', 'Growth: month over month'),
  ex('Monthly revenue and month-over-month growth', 'Monthly revenue aur month-over-month growth', c`WITH m AS (
  SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue
  FROM sales
  GROUP BY month
)
SELECT month, revenue,
       LAG(revenue) OVER (ORDER BY month) AS prev_month,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
             / LAG(revenue) OVER (ORDER BY month), 1) AS growth_pct
FROM m
ORDER BY month;`, 6,
    `- February −19.6%, March +18.9%, April +8.3%, May −9.0%, June −31.1%. Compare with the CTE lesson: the correlated subquery is replaced by \`LAG\`.`,
    `- February −19.6%, March +18.9%, April +8.3%, May −9.0%, June −31.1%. CTE lesson se milao: correlated subquery ki jagah \`LAG\`.`),

  h('FIRST_VALUE, LAST_VALUE and NTH_VALUE', 'FIRST_VALUE, LAST_VALUE aur NTH_VALUE'),
  p(`These read a value from a fixed position of the **frame**. Remember the default frame with ORDER BY: **from the start of the partition to the current row**. So:

- \`FIRST_VALUE\` works as expected (the first row is always in the frame).
- \`LAST_VALUE\` with the default frame returns the **current row** (it's the last row *so far*), which surprises everyone. Add \`ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING\` to see the whole partition.
- \`NTH_VALUE(x, 2)\` needs the frame to reach the 2nd row; with the full frame it's the same on every row.`,
    `Ye **frame** ki ek fixed position se value padhte hain. ORDER BY ke saath default frame yaad rakho: **partition ki shuruaat se current row tak**. Isliye:

- \`FIRST_VALUE\` ummeed ke hisaab se chalta hai (pehli row hamesha frame mein hai).
- Default frame ke saath \`LAST_VALUE\` **current row** lautata hai (wo *ab tak* ki aakhri row hai), jo sabko chaunka deta hai. Poora partition dekhne ke liye \`ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING\` jodo.
- \`NTH_VALUE(x, 2)\` ke liye frame ko 2nd row tak pahunchna chahiye; poore frame ke saath har row par same hota hai.`),
  ex('Top and bottom earner of each department', 'Har department ka top aur bottom earner', c`SELECT department, name, salary,
       FIRST_VALUE(name) OVER w AS top_earner,
       LAST_VALUE(name)  OVER w AS lowest_earner,
       NTH_VALUE(name, 2) OVER w AS second_earner
FROM employees
WHERE department IN ('Engineering', 'Sales')
WINDOW w AS (PARTITION BY department ORDER BY salary DESC
             ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)
ORDER BY department, salary DESC;`, 7,
    `- With the full frame every Engineering row shows top Neha, lowest Sneha, second Tanvi; every Sales row shows Vikram, Amit, Pooja.`,
    `- Poore frame ke saath har Engineering row top Neha, lowest Sneha, second Tanvi dikhati hai; har Sales row Vikram, Amit, Pooja.`),
  ex('The LAST_VALUE trap', 'LAST_VALUE ki galti', c`SELECT name, salary,
       LAST_VALUE(name) OVER (ORDER BY salary DESC) AS last_default,
       LAST_VALUE(name) OVER (ORDER BY salary DESC
                              ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS last_full
FROM employees
WHERE department = 'Engineering'
ORDER BY salary DESC;`, 4,
    `- \`last_default\` just repeats each row's own name (the frame ends at the current row). \`last_full\` correctly shows Sneha Kulkarni on every row.`,
    `- \`last_default\` bas har row ka apna naam dohraata hai (frame current row par khatam). \`last_full\` har row par sahi Sneha Kulkarni dikhata hai.`),
  ex('Gap to the department leader', 'Department leader se gap', c`SELECT department, name, salary,
       FIRST_VALUE(salary) OVER (PARTITION BY department ORDER BY salary DESC) - salary AS gap_to_top
FROM employees
ORDER BY department, salary DESC;`, 12,
    `- FIRST_VALUE with the default frame is safe. Tanvi is 53000 behind Neha; Pooja 28000 behind Vikram; heads show 0.`,
    `- Default frame ke saath FIRST_VALUE safe hai. Tanvi, Neha se 53000 peeche; Pooja, Vikram se 28000; heads 0 dikhate hain.`),

  h('PERCENT_RANK and CUME_DIST', 'PERCENT_RANK aur CUME_DIST'),
  p(`- \`PERCENT_RANK()\` = (rank − 1) / (rows − 1): 0 for the lowest, 1 for the highest. "This student did better than 60% of the class."
- \`CUME_DIST()\` = (rows with a value ≤ this one) / (all rows): the **cumulative distribution**, the fraction of rows at or below.
Multiply by 100 for percentiles. These are used for percentile scores in exams (like JEE percentiles), salary benchmarking and outlier detection.`,
    `- \`PERCENT_RANK()\` = (rank − 1) / (rows − 1): sabse kam ke liye 0, sabse zyada ke liye 1. "Is student ne class ke 60% se behtar kiya."
- \`CUME_DIST()\` = (is ya kam value wali rows) / (saari rows): **cumulative distribution**, is ya neeche wali rows ka hissa.
Percentiles ke liye 100 se guna karo. Inhe exams ke percentile scores (jaise JEE percentiles), salary benchmarking aur outliers dhoondhne mein use karte hain.`),
  ex('Percentiles of marks', 'Marks ke percentiles', c`SELECT name, marks,
       ROUND(100 * PERCENT_RANK() OVER (ORDER BY marks), 1) AS percent_rank,
       ROUND(100 * CUME_DIST()    OVER (ORDER BY marks), 1) AS cume_dist
FROM students
WHERE marks IS NOT NULL
ORDER BY marks;`, 11,
    `- Arjun (lowest) has percent_rank 0 and cume_dist 9.1 (1 of 11 students). Meera (81) is exactly in the middle: 50.0 and 54.5. Ananya (highest): 100 and 100.`,
    `- Arjun (sabse kam) ka percent_rank 0 aur cume_dist 9.1 (11 mein se 1 student). Meera (81) bilkul beech mein: 50.0 aur 54.5. Ananya (sabse zyada): 100 aur 100.`),
  other('The same functions elsewhere', 'Doosri jagah yahi functions', c`-- identical syntax in PostgreSQL, MySQL 8, SQL Server 2012+, Oracle
SELECT order_date, LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date) FROM orders;
-- PostgreSQL / Oracle also accept IGNORE NULLS in some value functions (Oracle, BigQuery, Snowflake)`),
  tip(`Repeating the same OVER (…) three times is error-prone. Use a CTE to compute \`LAG(x)\` once as a column, or a named \`WINDOW w AS (…)\`.`,
    `Same OVER (…) teen baar dohraana galti-bhara hai. CTE mein \`LAG(x)\` ek baar column ki tarah nikaalo, ya naam wali \`WINDOW w AS (…)\` use karo.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT p FROM (SELECT record_date, LAG(temperature) OVER (ORDER BY record_date) AS p FROM weather WHERE city = 'Delhi') WHERE record_date = '2026-03-05';", 29, 'Delhi on 4 March was 29.', '4 March ko Delhi 29.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT n FROM (SELECT record_date, LEAD(temperature) OVER (ORDER BY record_date) AS n FROM weather WHERE city = 'Mumbai') WHERE record_date = '2026-03-03';", 29, 'Mumbai on 4 March was 29.', '4 March ko Mumbai 29.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT f FROM (SELECT name, FIRST_VALUE(name) OVER (ORDER BY price) AS f FROM products) LIMIT 1;", 'Notebook (200 pages)', 'The cheapest product.', 'Sabse sasta product.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT l FROM (SELECT LAG(id, 1, -1) OVER (ORDER BY id) AS l FROM orders) LIMIT 1;", -1, 'The first row has no previous row, so the default is used.', 'Pehli row ki pichhli row nahi, isliye default.'),
    mcq('LAST_VALUE(x) OVER (ORDER BY d) without a frame returns…', 'Bina frame ke LAST_VALUE(x) OVER (ORDER BY d) kya lautata hai?', [['the current row\'s x', 'current row ka x'], ['the partition\'s last x', 'partition ka aakhri x'], ['NULL', 'NULL']], 0, 'The default frame ends at the current row.', 'Default frame current row par khatam hota hai.'),
    mcq('Which gives the previous month\'s revenue on each row?', 'Har row par pichhle mahine ka revenue kaun deta hai?', ['LEAD(revenue) OVER (ORDER BY month)', 'LAG(revenue) OVER (ORDER BY month)', 'FIRST_VALUE(revenue) OVER (ORDER BY month)'], 1, 'LAG looks backwards.', 'LAG peeche dekhta hai.'),
    mcq('PERCENT_RANK() of the highest value is…', 'Sabse badi value ka PERCENT_RANK() kya hai?', ['0', '0.5', '1'], 2, '(rank − 1) / (rows − 1) = (n − 1) / (n − 1).', '(rank − 1) / (rows − 1) = (n − 1) / (n − 1).'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each Mumbai `record_date`, `temperature` and the **previous day\'s temperature** `prev`, sorted by date.', 'Mumbai ke har `record_date`, `temperature` aur **pichhle din ka temperature** `prev`, date se sorted.', c`SELECT record_date, temperature, LAG(temperature) OVER (ORDER BY record_date) AS prev FROM weather WHERE city = 'Mumbai' ORDER BY record_date;`, c`SELECT record_date, temperature,
       …(temperature) OVER (ORDER BY record_date) AS prev
FROM weather
WHERE city = 'Mumbai'
`),
  task('Show each Delhi `record_date`, `temperature` and the **next day\'s temperature** `next_day`, sorted by date.', 'Delhi ke har `record_date`, `temperature` aur **agle din ka temperature** `next_day`, date se sorted.', c`SELECT record_date, temperature, LEAD(temperature) OVER (ORDER BY record_date) AS next_day FROM weather WHERE city = 'Delhi' ORDER BY record_date;`),
  task('Show each `city`, `record_date` and the **change from the previous day** `change` (per city), sorted by city then date.', 'Har `city`, `record_date` aur **pichhle din se badlaav** `change` (har city), city phir date se sorted.', c`SELECT city, record_date, temperature - LAG(temperature) OVER (PARTITION BY city ORDER BY record_date) AS change FROM weather ORDER BY city, record_date;`),
  task('Show `city` and `record_date` of days **colder than the previous day** (use LAG in a CTE), sorted by city then date.', '**Pichhle din se thande** dinon ka `city` aur `record_date` (CTE mein LAG), city phir date se sorted.', c`WITH t AS (SELECT city, record_date, temperature, LAG(temperature) OVER (PARTITION BY city ORDER BY record_date) AS prev FROM weather) SELECT city, record_date FROM t WHERE temperature < prev ORDER BY city, record_date;`),
  task('Show each sale `id`, `rep`, `amount` and the rep\'s **previous sale amount** `prev_amount` (by date then id), sorted by rep then date then id.', 'Har sale ka `id`, `rep`, `amount` aur rep ki **pichhli sale ka amount** `prev_amount` (date phir id se), rep phir date phir id se sorted.', c`SELECT id, rep, amount, LAG(amount) OVER (PARTITION BY rep ORDER BY sale_date, id) AS prev_amount FROM sales ORDER BY rep, sale_date, id;`),
  task('Show each order `id`, `customer_id`, `order_date` and the date of the customer\'s **next** order `next_order` (by date then id), sorted by customer then date then id.', 'Har order ka `id`, `customer_id`, `order_date` aur customer ke **agle** order ki date `next_order` (date phir id se), customer phir date phir id se sorted.', c`SELECT id, customer_id, order_date, LEAD(order_date) OVER (PARTITION BY customer_id ORDER BY order_date, id) AS next_order FROM orders ORDER BY customer_id, order_date, id;`),
  task('Show each login `user_id`, `login_date` and the **days since that user\'s previous login** `gap` (by date), sorted by user, date, then gap (a duplicate login gives 0).', 'Har login ka `user_id`, `login_date` aur us user ke **pichhle login se din** `gap` (date se), user, date phir gap se sorted (duplicate login 0 deta hai).', c`SELECT user_id, login_date, julianday(login_date) - julianday(LAG(login_date) OVER (PARTITION BY user_id ORDER BY login_date)) AS gap FROM logins ORDER BY user_id, login_date, gap;`),
  task('Show each month `month` (YYYY-MM), `revenue` and the **previous month\'s revenue** `prev` from a CTE of monthly revenue, sorted by month.', 'Monthly revenue ke CTE se har `month` (YYYY-MM), `revenue` aur **pichhle mahine ka revenue** `prev`, mahine se sorted.', c`WITH m AS (SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue FROM sales GROUP BY month) SELECT month, revenue, LAG(revenue) OVER (ORDER BY month) AS prev FROM m ORDER BY month;`),
  task('Show each month, `revenue` and the **change** from the previous month `change`, keeping only months where revenue **fell**, sorted by month.', 'Har mahina, `revenue` aur pichhle mahine se **badlaav** `change`, sirf jin mahinon revenue **gira**, mahine se sorted.', c`WITH m AS (SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue FROM sales GROUP BY month), g AS (SELECT month, revenue, revenue - LAG(revenue) OVER (ORDER BY month) AS change FROM m) SELECT month, revenue, change FROM g WHERE change < 0 ORDER BY month;`),
  task('Show each account `account`, `txn_date`, `amount` and the **previous transaction\'s type** `prev_type` in that account, sorted by account then date.', 'Har account ka `account`, `txn_date`, `amount` aur us account ki **pichhli transaction ka type** `prev_type`, account phir date se sorted.', c`SELECT account, txn_date, amount, LAG(txn_type) OVER (PARTITION BY account ORDER BY txn_date) AS prev_type FROM transactions ORDER BY account, txn_date;`),
  task('Show each employee `name`, `department`, `salary` and the **top salary of the department** `top_salary` (FIRST_VALUE), sorted by department then salary desc.', 'Har employee ka `name`, `department`, `salary` aur **department ki top salary** `top_salary` (FIRST_VALUE), department phir salary desc se sorted.', c`SELECT name, department, salary, FIRST_VALUE(salary) OVER (PARTITION BY department ORDER BY salary DESC) AS top_salary FROM employees ORDER BY department, salary DESC;`),
  task('Show each product `name`, `category` and the **cheapest product of its category** `cheapest` (FIRST_VALUE by price), sorted by category then price.', 'Har product ka `name`, `category` aur uski **category ka sabse sasta product** `cheapest` (price se FIRST_VALUE), category phir price se sorted.', c`SELECT name, category, FIRST_VALUE(name) OVER (PARTITION BY category ORDER BY price) AS cheapest FROM products ORDER BY category, price;`),
  task('Show each product `name`, `category` and the **most expensive product of its category** `dearest` using LAST_VALUE with the **full frame**, sorted by category then price.', '**Poore frame** wale LAST_VALUE se har product ka `name`, `category` aur uski **category ka sabse mehenga product** `dearest`, category phir price se sorted.', c`SELECT name, category, LAST_VALUE(name) OVER (PARTITION BY category ORDER BY price ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS dearest FROM products ORDER BY category, price;`),
  task('Show each `subject`, `student_id`, `score` and the **second best score of the subject** `second_best` (NTH_VALUE with the full frame, score high to low), sorted by subject then score desc then student_id.', 'Har `subject`, `student_id`, `score` aur **subject ka doosra sabse achha score** `second_best` (poore frame ke saath NTH_VALUE, score zyada se kam), subject phir score desc phir student_id se sorted.', c`SELECT subject, student_id, score, NTH_VALUE(score, 2) OVER (PARTITION BY subject ORDER BY score DESC ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS second_best FROM exam_scores ORDER BY subject, score DESC, student_id;`),
  task('Show each customer\'s **first product bought** (by order date then id): `customer_id` and `first_product` = FIRST_VALUE(product_id), one row per customer, sorted by customer_id.', 'Har customer ka **pehla khareeda product** (order date phir id se): `customer_id` aur `first_product` = FIRST_VALUE(product_id), har customer ki ek row, customer_id se sorted.', c`SELECT DISTINCT customer_id, FIRST_VALUE(product_id) OVER (PARTITION BY customer_id ORDER BY order_date, id) AS first_product FROM orders ORDER BY customer_id;`),
  task('Show each employee `name`, `salary` and their **percent rank** `pr` (0–100, 1 decimal) by salary ascending, sorted by salary.', 'Har employee ka `name`, `salary` aur salary ascending par **percent rank** `pr` (0–100, 1 decimal), salary se sorted.', c`SELECT name, salary, ROUND(100 * PERCENT_RANK() OVER (ORDER BY salary), 1) AS pr FROM employees ORDER BY salary;`),
  task('Show each product `name`, `price` and its **cumulative distribution** `cd` (2 decimals) by price, sorted by price.', 'Har product ka `name`, `price` aur price par **cumulative distribution** `cd` (2 decimals), price se sorted.', c`SELECT name, price, ROUND(CUME_DIST() OVER (ORDER BY price), 2) AS cd FROM products ORDER BY price;`),
  task('Show the `name` and `marks` of students in the **top 25%** by `PERCENT_RANK` (value ≥ 0.75 by marks ascending), sorted by marks desc.', '`PERCENT_RANK` se **top 25%** students (marks ascending par value ≥ 0.75) ka `name` aur `marks`, marks desc se sorted.', c`WITH p AS (SELECT name, marks, PERCENT_RANK() OVER (ORDER BY marks) AS pr FROM students WHERE marks IS NOT NULL) SELECT name, marks FROM p WHERE pr >= 0.75 ORDER BY marks DESC;`),
  task('Show each sale `id`, `sale_date`, `amount` and the amount of the sale **two sales later** `two_ahead` (LEAD by 2, by date then id), sorted by date then id.', 'Har sale ka `id`, `sale_date`, `amount` aur **do sales baad** wali sale ka amount `two_ahead` (date phir id se LEAD 2), date phir id se sorted.', c`SELECT id, sale_date, amount, LEAD(amount, 2) OVER (ORDER BY sale_date, id) AS two_ahead FROM sales ORDER BY sale_date, id;`),
  task('Show each student `name`, `marks` and the **marks of the next better student** `next_better` (LEAD by marks ascending; students with marks), sorted by marks.', 'Har student ka `name`, `marks` aur **agle behtar student ke marks** `next_better` (marks ascending par LEAD; marks wale students), marks se sorted.', c`SELECT name, marks, LEAD(marks) OVER (ORDER BY marks) AS next_better FROM students WHERE marks IS NOT NULL ORDER BY marks;`),
);
