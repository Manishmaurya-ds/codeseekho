// SQL › Subqueries and CTEs › Derived tables: subqueries in FROM. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('derived-tables', 'Derived tables: a subquery in FROM', 'Derived tables: FROM mein subquery',
  p(`The result of any query is itself a table. So you can put a whole query in brackets **in the FROM clause**, give it a name (an alias), and query it like a real table. This is called a **derived table** (or inline view). It lets you work in **steps**: first compute a summary, then filter, group, join or aggregate that summary.

Typical uses: "the **average of totals**" (average revenue per rep), "how many customers placed 1, 2 or 3 orders" (a **distribution**), filtering on a computed column without repeating it, joining a pre-aggregated summary (the fan-out fix from the joins lessons), and "top row per group" patterns.`,
    `Kisi bhi query ka result khud ek table hai. Isliye poori query ko brackets mein **FROM clause mein** rakh sakte ho, use naam (alias) de sakte ho, aur asli table ki tarah query kar sakte ho. Ise **derived table** (ya inline view) kehte hain. Isse **steps** mein kaam hota hai: pehle summary nikaalo, phir us summary ko filter, group, join ya aggregate karo.

Aam use: "**totals ka average**" (har rep ka average revenue), "kitne customers ne 1, 2 ya 3 orders diye" (**distribution**), computed column par use dohraaye bina filter, pre-aggregated summary jodna (joins lessons ka fan-out fix), aur "har group ki top row" patterns.`),

  h('Querying a summary', 'Summary ko query karna'),
  p(`\`\`\`sql
SELECT …
FROM (SELECT rep, SUM(amount) AS revenue FROM sales GROUP BY rep) AS t
WHERE t.revenue > 150000;
\`\`\`

- The inner query runs first and produces a small table \`t\` with columns \`rep\` and \`revenue\`.
- The outer query treats \`t\` like any table: filter it, sort it, aggregate it, join it.
- **Give every column a name** in the inner query (\`AS revenue\`) so the outer query can refer to it. MySQL and PostgreSQL require an alias for the derived table itself (\`AS t\`); SQLite makes it optional, but always write one.`,
    `\`\`\`sql
SELECT …
FROM (SELECT rep, SUM(amount) AS revenue FROM sales GROUP BY rep) AS t
WHERE t.revenue > 150000;
\`\`\`

- Andar ki query pehle chalti hai aur \`rep\` aur \`revenue\` columns wali chhoti table \`t\` banati hai.
- Bahar ki query \`t\` ko kisi bhi table ki tarah maanti hai: filter, sort, aggregate, join.
- Andar ki query mein **har column ko naam do** (\`AS revenue\`) taaki bahar ki query use bula sake. MySQL aur PostgreSQL derived table ke liye bhi alias maangte hain (\`AS t\`); SQLite mein optional, lekin hamesha likho.`),
  ex('Reps above ₹1.5 lakh, filtering on the computed column', '₹1.5 lakh se upar ke reps, computed column par filter', c`SELECT t.rep, t.revenue
FROM (SELECT rep, SUM(amount) AS revenue
      FROM sales
      GROUP BY rep) AS t
WHERE t.revenue > 150000
ORDER BY t.revenue DESC;`, 3,
    `- Same answer as \`HAVING SUM(amount) > 150000\` (Sara, Arjun, Ravi), but now \`revenue\` is a real column of \`t\`: you can use it in WHERE, in calculations, in joins, without repeating \`SUM(amount)\`.`,
    `- \`HAVING SUM(amount) > 150000\` jaisa hi jawab (Sara, Arjun, Ravi), lekin ab \`revenue\` \`t\` ka asli column hai: WHERE, calculations, joins mein \`SUM(amount)\` dohraaye bina use kar sakte ho.`),
  ex('The average of totals', 'Totals ka average', c`SELECT ROUND(AVG(revenue)) AS avg_rep_revenue,
       MAX(revenue)          AS best_rep_revenue
FROM (SELECT rep, SUM(amount) AS revenue
      FROM sales
      GROUP BY rep) AS per_rep;`, 1,
    `- Aggregates can't be nested directly (\`AVG(SUM(amount))\` is an error), so compute the totals first and average them in the outer query: 131571 on average per rep, best 194000.`,
    `- Aggregates seedhe ek ke andar ek nahi chalte (\`AVG(SUM(amount))\` error hai), isliye pehle totals nikaalo aur bahar ki query mein average karo: har rep ka average 131571, best 194000.`),
  ex('Average of department averages vs overall average', 'Department averages ka average vs overall average', c`SELECT ROUND(AVG(dept_avg)) AS average_of_departments,
       (SELECT ROUND(AVG(salary)) FROM employees) AS average_of_people
FROM (SELECT department, AVG(salary) AS dept_avg
      FROM employees
      GROUP BY department) AS d;`, 1,
    `- 77350 vs 88833: averaging the 5 department averages treats tiny Support (1 person) as heavily as Engineering (4). Which average is "right" depends on the question; derived tables let you compute either.`,
    `- 77350 vs 88833: 5 department averages ka average chhote Support (1 vyakti) ko Engineering (4) jitna wazan deta hai. Kaunsa average "sahi" hai ye sawaal par depend karta hai; derived tables dono nikaalne deti hain.`),

  h('Distributions: grouping a summary again', 'Distributions: summary ko phir group karna'),
  ex('How many customers placed 1, 2, 3 orders?', 'Kitne customers ne 1, 2, 3 orders diye?', c`SELECT orders_count, COUNT(*) AS customers
FROM (SELECT customer_id, COUNT(*) AS orders_count
      FROM orders
      GROUP BY customer_id) AS per_customer
GROUP BY orders_count
ORDER BY orders_count;`, 3,
    `- Step 1 (inner): orders per customer. Step 2 (outer): how many customers have each count → 1 order: 1 customer, 2 orders: 4, 3 orders: 1.
- A "histogram of a histogram": the basis of order-frequency and engagement reports.`,
    `- Step 1 (andar): har customer ke orders. Step 2 (bahar): har ginti wale kitne customers → 1 order: 1 customer, 2 orders: 4, 3 orders: 1.
- "Histogram ka histogram": order-frequency aur engagement reports ka aadhaar.`),
  ex('Mark bands, counted', 'Mark bands ki ginti', c`SELECT band, COUNT(*) AS students
FROM (SELECT name,
             CASE WHEN marks >= 80 THEN 'high'
                  WHEN marks >= 60 THEN 'mid'
                  ELSE 'low' END AS band
      FROM students
      WHERE marks IS NOT NULL) AS b
GROUP BY band
ORDER BY students DESC;`, 3,
    `- Label rows in the inner query, count labels in the outer: high 6, mid 4, low 1. (You could also GROUP BY the CASE directly; the derived table keeps the steps readable.)`,
    `- Andar ki query mein rows par label lagao, bahar mein labels gino: high 6, mid 4, low 1. (CASE se seedha GROUP BY bhi kar sakte ho; derived table steps ko padhne layak rakhti hai.)`),

  h('Joining derived tables', 'Derived tables jodna'),
  ex('Each rep versus the best rep in their region', 'Har rep apne region ke best rep ke mukable', c`SELECT r.region, r.rep, r.revenue, best.top_revenue,
       best.top_revenue - r.revenue AS gap
FROM (SELECT region, rep, SUM(amount) AS revenue
      FROM sales GROUP BY region, rep) AS r
JOIN (SELECT region, MAX(revenue) AS top_revenue
      FROM (SELECT region, rep, SUM(amount) AS revenue
            FROM sales GROUP BY region, rep)
      GROUP BY region) AS best ON best.region = r.region
ORDER BY r.region, gap;`, 7,
    `- \`r\`: revenue per rep. \`best\`: the top rep revenue per region (itself built from a nested derived table). Joining them gives each rep's gap to the regional leader: in the North, Ravi leads (162000) and Kiran is 72000 behind.
- Nesting gets hard to read; the next lesson rewrites this with a CTE so \`r\` is written only once.`,
    `- \`r\`: har rep ka revenue. \`best\`: har region ka top rep revenue (khud nested derived table se bana). Dono ko jodne se har rep ka regional leader se gap milta hai: North mein Ravi aage (162000) aur Kiran 72000 peeche.
- Nesting padhna mushkil ho jaata hai; agla lesson ise CTE se dobara likhta hai taaki \`r\` sirf ek baar likha jaaye.`),
  ex('Top earner per department with a derived table', 'Derived table se har department ka top earner', c`SELECT e.department, e.name, e.salary
FROM employees e
JOIN (SELECT department, MAX(salary) AS max_salary
      FROM employees
      GROUP BY department) AS m
  ON m.department = e.department AND m.max_salary = e.salary
ORDER BY e.department;`, 5,
    `- The derived table holds one max per department; the join keeps employees whose salary equals it: Neha, Kavya, Farah, Vikram, Manoj. Same idea as the \`(department, salary) IN (…)\` version.`,
    `- Derived table har department ka ek max rakhti hai; join wo employees rakhta hai jinki salary uske barabar ho: Neha, Kavya, Farah, Vikram, Manoj. \`(department, salary) IN (…)\` version jaisa hi idea.`),
  h('LATERAL: a derived table that sees the outer row', 'LATERAL: bahar ki row dekhne wali derived table'),
  p(`A normal derived table is computed once and can't refer to the other tables in FROM. **\`LATERAL\`** (PostgreSQL, MySQL 8.0.14+, Oracle; SQL Server calls it \`CROSS APPLY\` / \`OUTER APPLY\`) lets the subquery use columns of the tables **to its left**, so it runs once per outer row. Its classic use is "top N per group": for each customer, their 2 biggest orders.

SQLite has no LATERAL; the same results come from a **correlated scalar subquery** (one value per row) or from \`ROW_NUMBER() OVER (PARTITION BY …)\` (several rows per group, see the window lessons).`,
    `Normal derived table ek baar banti hai aur FROM ki doosri tables ka hawala nahi de sakti. **\`LATERAL\`** (PostgreSQL, MySQL 8.0.14+, Oracle; SQL Server ise \`CROSS APPLY\` / \`OUTER APPLY\` kehta hai) subquery ko **apne baayen** wali tables ke columns use karne deta hai, isliye wo har bahar ki row ke liye ek baar chalti hai. Iska classic upyog "har group ka top N" hai: har customer ke 2 sabse bade orders.

SQLite mein LATERAL nahi; wahi results **correlated scalar subquery** (har row ki ek value) ya \`ROW_NUMBER() OVER (PARTITION BY …)\` (har group ki kai rows, window lessons dekho) se aate hain.`),
  other('LATERAL and APPLY', 'LATERAL aur APPLY', c`-- PostgreSQL / MySQL 8.0.14+: each customer's 2 biggest orders
SELECT c.name, top2.id, top2.amount
FROM customers c
CROSS JOIN LATERAL (
  SELECT o.id, o.quantity * p.price AS amount
  FROM orders o JOIN products p ON p.id = o.product_id
  WHERE o.customer_id = c.id            -- uses the outer row
  ORDER BY amount DESC
  LIMIT 2
) AS top2;

-- SQL Server
SELECT c.name, t.id FROM customers c CROSS APPLY (SELECT TOP 2 o.id FROM orders o WHERE o.customer_id = c.id ORDER BY o.id DESC) t;
-- LEFT JOIN LATERAL (…) ON true / OUTER APPLY keep customers with no rows`),
  ex('The SQLite way: a correlated subquery per row', 'SQLite ka tareeka: har row ki correlated subquery', c`SELECT c.name,
       (SELECT p.name
        FROM orders o JOIN products p ON p.id = o.product_id
        WHERE o.customer_id = c.id
        ORDER BY o.quantity * p.price DESC
        LIMIT 1) AS biggest_item
FROM customers c
ORDER BY c.id;`, 6,
    `- For each customer row the subquery finds their most valuable order's product: Ravi's is the scientific calculator (950), Lakshmi's the backpack. This is "LATERAL with LIMIT 1"; for LIMIT 2 or more, use ROW_NUMBER in a derived table.`,
    `- Har customer row ke liye subquery unke sabse keemti order ka product dhoondhti hai: Ravi ka scientific calculator (950), Lakshmi ka backpack. Ye "LIMIT 1 wala LATERAL" hai; LIMIT 2 ya zyada ke liye derived table mein ROW_NUMBER use karo.`),
  tip(`Build derived tables from the inside out: write and run the inner query alone, check its result, then wrap it in brackets and write the outer query. Debugging a query you can't see is much harder.`,
    `Derived tables andar se bahar banao: andar ki query akeli likho aur chalao, result check karo, phir brackets mein lapeto aur bahar ki query likho. Jo query dikh na rahi ho use debug karna bahut mushkil hai.`),
  other('MySQL / PostgreSQL need the alias', 'MySQL / PostgreSQL ko alias chahiye', c`SELECT AVG(revenue) FROM (SELECT SUM(amount) AS revenue FROM sales GROUP BY rep);
-- MySQL: ERROR 1248: Every derived table must have its own alias
SELECT AVG(revenue) FROM (SELECT SUM(amount) AS revenue FROM sales GROUP BY rep) AS t;   -- works everywhere`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT MAX(n) FROM (SELECT customer_id, COUNT(*) AS n FROM orders GROUP BY customer_id) t;', 3, 'Ravi has the most orders: 3.', 'Ravi ke sabse zyada orders: 3.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT COUNT(*) FROM (SELECT DISTINCT city FROM students) t;', 11, '11 different student cities.', '11 alag student cities.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT AVG(units) FROM (SELECT customer_id, SUM(quantity) AS units FROM orders GROUP BY customer_id) t;', 5, '30 units over 6 customers.', '6 customers par 30 units.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM (SELECT department, COUNT(*) AS n FROM employees GROUP BY department) t WHERE t.n >= 2;', 4, 'Support has only 1.', 'Support mein sirf 1.'),
    mcq('Why is `AVG(SUM(amount))` an error?', '`AVG(SUM(amount))` error kyun hai?', [['Aggregates can\'t be nested; compute SUM in a derived table first', 'Aggregates nest nahi hote; pehle derived table mein SUM nikaalo'], ['AVG needs ROUND', 'AVG ko ROUND chahiye'], ['amount is text', 'amount text hai']], 0, 'Step 1 sums per group, step 2 averages the sums.', 'Step 1 har group ka sum, step 2 sums ka average.'),
    mcq('Which database requires an alias for every derived table?', 'Kaunsa database har derived table ke liye alias maangta hai?', ['SQLite', 'MySQL', ['Neither', 'Koi nahi']], 1, 'MySQL error 1248; PostgreSQL also required it before version 16.', 'MySQL error 1248; PostgreSQL bhi version 16 se pehle maangta tha.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('From a derived table of revenue per `region`, show regions with revenue **above 2 lakh**: `region`, `revenue`.', 'Har `region` ke revenue wali derived table se **2 lakh se upar** wale regions: `region`, `revenue`.', c`SELECT t.region, t.revenue FROM (SELECT region, SUM(amount) AS revenue FROM sales GROUP BY region) AS t WHERE t.revenue > 200000;`, c`SELECT t.region, t.revenue
FROM (SELECT region, SUM(amount) AS revenue
      FROM sales
      GROUP BY region) AS t
`),
  task('Show the **average number of units per customer** `avg_units` (sum per customer first).', '**Har customer ke average units** `avg_units` (pehle har customer ka sum).', c`SELECT AVG(units) AS avg_units FROM (SELECT customer_id, SUM(quantity) AS units FROM orders GROUP BY customer_id) AS t;`),
  task('Show the **highest department payroll** `max_payroll` (payroll per department first).', '**Sabse bada department payroll** `max_payroll` (pehle har department ka payroll).', c`SELECT MAX(payroll) AS max_payroll FROM (SELECT department, SUM(salary) AS payroll FROM employees GROUP BY department) AS t;`),
  task('Show the **average of the subject averages** of exam scores, rounded to 1 decimal, `avg_of_avgs`.', 'Exam scores ke **subject averages ka average**, 1 decimal round, `avg_of_avgs`.', c`SELECT ROUND(AVG(a), 1) AS avg_of_avgs FROM (SELECT subject, AVG(score) AS a FROM exam_scores GROUP BY subject) AS t;`),
  task('Show how many students have **1, 2 or 3 exam scores**: `tests`, `students`, sorted by tests.', 'Kitne students ke **1, 2 ya 3 exam scores** hain: `tests`, `students`, tests se sorted.', c`SELECT tests, COUNT(*) AS students FROM (SELECT student_id, COUNT(*) AS tests FROM exam_scores GROUP BY student_id) AS t GROUP BY tests ORDER BY tests;`),
  task('Show how many reps made **2, 3, 5 or 6 sales**: `sales_made`, `reps`, sorted by sales_made.', 'Kitne reps ne **2, 3, 5 ya 6 sales** ki: `sales_made`, `reps`, sales_made se sorted.', c`SELECT sales_made, COUNT(*) AS reps FROM (SELECT rep, COUNT(*) AS sales_made FROM sales GROUP BY rep) AS t GROUP BY sales_made ORDER BY sales_made;`),
  task('Label products as `cheap` (< 500) or `costly` in a derived table, then show each `label` with its **total stock** `units`.', 'Derived table mein products ko `cheap` (< 500) ya `costly` label karo, phir har `label` ka **kul stock** `units`.', c`SELECT label, SUM(stock) AS units FROM (SELECT stock, CASE WHEN price < 500 THEN 'cheap' ELSE 'costly' END AS label FROM products) AS t GROUP BY label;`),
  task('Show each customer `name` with their total `units`, using a JOIN to a derived table of units per customer.', 'Har customer ka `name` aur kul `units`, har customer ke units wali derived table se JOIN karke.', c`SELECT c.name, t.units FROM customers c JOIN (SELECT customer_id, SUM(quantity) AS units FROM orders GROUP BY customer_id) AS t ON t.customer_id = c.id;`),
  task('Show each student `name` with their average score `avg_score` (1 decimal) via a derived table, only students averaging **80 or more**.', 'Derived table se har student ka `name` aur average score `avg_score` (1 decimal), sirf **80 ya zyada** average wale.', c`SELECT s.name, t.avg_score FROM students s JOIN (SELECT student_id, ROUND(AVG(score), 1) AS avg_score FROM exam_scores GROUP BY student_id) AS t ON t.student_id = s.id WHERE t.avg_score >= 80;`),
  task('Show `name`, `department`, `salary` of the **lowest earner per department** via a JOIN to a derived table of MIN salary.', 'MIN salary wali derived table se JOIN karke **har department ka sabse kam kamane wala**: `name`, `department`, `salary`.', c`SELECT e.name, e.department, e.salary FROM employees e JOIN (SELECT department, MIN(salary) AS min_salary FROM employees GROUP BY department) AS m ON m.department = e.department AND m.min_salary = e.salary;`),
  task('Show `id`, `region`, `amount` of the **biggest sale per region** via a derived table of MAX amount per region.', 'Har region ke MAX amount wali derived table se **har region ki sabse badi sale**: `id`, `region`, `amount`.', c`SELECT s.id, s.region, s.amount FROM sales s JOIN (SELECT region, MAX(amount) AS max_amount FROM sales GROUP BY region) AS m ON m.region = s.region AND m.max_amount = s.amount;`),
  task('Show each `month` (YYYY-MM) and revenue, keeping only months whose revenue is **above the average monthly revenue** (derived table + subquery).', 'Har `month` (YYYY-MM) aur revenue, sirf jin mahinon ka revenue **average monthly revenue se upar** hai (derived table + subquery).', c`SELECT month, revenue FROM (SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue FROM sales GROUP BY month) AS t WHERE revenue > (SELECT AVG(revenue) FROM (SELECT SUM(amount) AS revenue FROM sales GROUP BY strftime('%Y-%m', sale_date)));`),
  task('Show each department `name` and its **share of total payroll** in percent `pct` (1 decimal), using a derived table of payroll per department.', 'Har department ka `name` aur **kul payroll mein hissa** percent `pct` (1 decimal), har department ke payroll wali derived table se.', c`SELECT department AS name, ROUND(100.0 * payroll / (SELECT SUM(salary) FROM employees), 1) AS pct FROM (SELECT department, SUM(salary) AS payroll FROM employees GROUP BY department) AS t;`),
  task('Show the **number of distinct active days** per user, then the **average** of those numbers `avg_days` (1 decimal).', 'Har user ke **alag active din**, phir un numbers ka **average** `avg_days` (1 decimal).', c`SELECT ROUND(AVG(days), 1) AS avg_days FROM (SELECT user_id, COUNT(DISTINCT login_date) AS days FROM logins GROUP BY user_id) AS t;`),
  task('Show each account and its **balance** from a derived table, and keep accounts with balance **at least 1000**: `account`, `balance`.', 'Derived table se har account ka **balance**, aur **kam se kam 1000** balance wale rakho: `account`, `balance`.', c`SELECT account, balance FROM (SELECT account, SUM(CASE WHEN txn_type = 'deposit' THEN amount ELSE -amount END) AS balance FROM transactions GROUP BY account) AS t WHERE balance >= 1000;`),
  task('Show the **largest number of orders placed on a single day** `max_orders_day` (orders per day first).', '**Ek din mein diye gaye sabse zyada orders** `max_orders_day` (pehle har din ke orders).', c`SELECT MAX(n) AS max_orders_day FROM (SELECT order_date, COUNT(*) AS n FROM orders GROUP BY order_date) AS t;`),
  task('Show the course `title`s whose number of students equals the **maximum** enrollment count (derived table of counts + subquery for the max).', 'Jin courses ke students ki ginti **maximum** enrollment count ke barabar hai unke `title` (counts ki derived table + max ke liye subquery).', c`SELECT c.title FROM courses c JOIN (SELECT course_id, COUNT(*) AS n FROM enrollments GROUP BY course_id) AS t ON t.course_id = c.id WHERE t.n = (SELECT MAX(n) FROM (SELECT COUNT(*) AS n FROM enrollments GROUP BY course_id));`),
  task('For each region, show the **average sale** `avg_sale` and the **number of sales above that region\'s average** `above_avg` (join sales to a derived table of region averages).', 'Har region ka **average sale** `avg_sale` aur **us region ke average se upar wali sales ki ginti** `above_avg` (sales ko region averages ki derived table se jodo).', c`SELECT s.region, ROUND(a.avg_sale) AS avg_sale, SUM(CASE WHEN s.amount > a.avg_sale THEN 1 ELSE 0 END) AS above_avg FROM sales s JOIN (SELECT region, AVG(amount) AS avg_sale FROM sales GROUP BY region) AS a ON a.region = s.region GROUP BY s.region, a.avg_sale;`),
  task('Show each product `name`, the units ordered `units` (0 if none) using a LEFT JOIN to a derived table of units per product.', 'Har product ka `name` aur order hue units `units` (na ho to 0), har product ke units wali derived table se LEFT JOIN.', c`SELECT p.name, COALESCE(t.units, 0) AS units FROM products p LEFT JOIN (SELECT product_id, SUM(quantity) AS units FROM orders GROUP BY product_id) AS t ON t.product_id = p.id;`),
  task('Show the `rep` with the **highest revenue** using a derived table and ORDER BY … LIMIT 1, with `revenue`.', 'Derived table aur ORDER BY … LIMIT 1 se **sabse zyada revenue** wala `rep`, `revenue` ke saath.', c`SELECT rep, revenue FROM (SELECT rep, SUM(amount) AS revenue FROM sales GROUP BY rep) AS t ORDER BY revenue DESC LIMIT 1;`),
);
