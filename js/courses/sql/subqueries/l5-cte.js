// SQL › Subqueries and CTEs › Common Table Expressions (WITH). Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('cte', 'CTEs: naming steps with WITH', 'CTEs: WITH se steps ko naam dena',
  p(`Derived tables work, but nesting them makes queries read **inside-out**, and if you need the same summary twice you must write it twice. A **Common Table Expression (CTE)** fixes both. You write the steps **first**, each with a name, and then the final query that uses them:

\`\`\`sql
WITH step1 AS (SELECT …),
     step2 AS (SELECT … FROM step1 …)
SELECT … FROM step2 …;
\`\`\`

The query now reads **top to bottom like a recipe**, each step can use the steps above it, and a step can be used many times. CTEs are the standard way analysts and data engineers write long queries (dbt models, Airflow jobs and Spark SQL are full of them), and they're a favourite in interviews. This lesson covers single and multiple CTEs, column lists, reusing a CTE, CTEs vs derived tables vs views, and CTEs with INSERT / UPDATE / DELETE. The next lesson covers **recursive** CTEs.`,
    `Derived tables kaam karti hain, lekin unki nesting se queries **andar-se-bahar** padhni padti hain, aur same summary do baar chahiye to do baar likhni padti hai. **Common Table Expression (CTE)** dono theek karta hai. Aap steps **pehle** likhte ho, har ek ko naam dekar, aur phir final query jo unhe use kare:

\`\`\`sql
WITH step1 AS (SELECT …),
     step2 AS (SELECT … FROM step1 …)
SELECT … FROM step2 …;
\`\`\`

Ab query **upar se neeche recipe ki tarah** padhi jaati hai, har step apne upar ke steps use kar sakta hai, aur ek step kai baar use ho sakta hai. Analysts aur data engineers lambi queries CTEs se hi likhte hain (dbt models, Airflow jobs aur Spark SQL inse bhare hain), aur interviews ka favourite hain. Ye lesson single aur multiple CTEs, column lists, CTE dobara use karna, CTEs vs derived tables vs views, aur INSERT / UPDATE / DELETE ke saath CTEs sikhata hai. Agla lesson **recursive** CTEs sikhata hai.`),

  h('One CTE', 'Ek CTE'),
  ex('Revenue per rep, then filter', 'Har rep ka revenue, phir filter', c`WITH rep_revenue AS (
  SELECT rep, SUM(amount) AS revenue
  FROM sales
  GROUP BY rep
)
SELECT rep, revenue
FROM rep_revenue
WHERE revenue > 150000
ORDER BY revenue DESC;`, 3,
    `- **Lines 1–5** define a temporary named result \`rep_revenue\` (it exists only while this statement runs).
- **Lines 6–9** query it like a table: Sara, Arjun, Ravi → **3 rows**. Same result as the derived-table version, but the steps read in order.`,
    `- **Lines 1–5** ek temporary naam wala result \`rep_revenue\` banati hain (sirf is statement ke chalne tak rehta hai).
- **Lines 6–9** use table ki tarah query karti hain: Sara, Arjun, Ravi → **3 rows**. Derived-table version jaisa result, lekin steps kram mein padhe jaate hain.`),
  ex('Column names in the CTE header', 'CTE header mein column names', c`WITH dept_pay(department, people, payroll) AS (
  SELECT department, COUNT(*), SUM(salary)
  FROM employees
  GROUP BY department
)
SELECT department, people, payroll, payroll / people AS avg_pay
FROM dept_pay
ORDER BY avg_pay DESC;`, 5,
    `- \`dept_pay(department, people, payroll)\` names the columns in the header, so the inner SELECT needs no aliases. Engineering's average is 133750, Support's 45000.`,
    `- \`dept_pay(department, people, payroll)\` header mein columns ke naam rakhta hai, isliye andar ke SELECT ko aliases nahi chahiye. Engineering ka average 133750, Support ka 45000.`),

  h('Several CTEs, each building on the last', 'Kai CTEs, har ek pichhle par'),
  p(`Separate CTEs with **commas** (write \`WITH\` only once). A later CTE can read from any earlier one. Name each step by what it contains (\`monthly_revenue\`, \`ranked_reps\`), so the final query explains itself.`,
    `CTEs ko **commas** se alag karo (\`WITH\` sirf ek baar likho). Baad wala CTE kisi bhi pehle wale se padh sakta hai. Har step ko usme kya hai us naam se pukaro (\`monthly_revenue\`, \`ranked_reps\`), taaki final query khud samjhaaye.`),
  ex('Each rep versus the best rep in their region', 'Har rep apne region ke best rep ke mukable', c`WITH rep_revenue AS (
  SELECT region, rep, SUM(amount) AS revenue
  FROM sales
  GROUP BY region, rep
),
region_best AS (
  SELECT region, MAX(revenue) AS top_revenue
  FROM rep_revenue
  GROUP BY region
)
SELECT r.region, r.rep, r.revenue, b.top_revenue - r.revenue AS gap
FROM rep_revenue r
JOIN region_best b ON b.region = r.region
ORDER BY r.region, gap;`, 7,
    `- The same report as in the derived-tables lesson, but \`rep_revenue\` is written **once** and used twice (inside \`region_best\` and in the final query). East: Arjun leads with gap 0; North: Ravi 0, Kiran 72000.`,
    `- Derived-tables lesson wali hi report, lekin \`rep_revenue\` **ek baar** likha aur do baar use (\`region_best\` ke andar aur final query mein). East: Arjun aage, gap 0; North: Ravi 0, Kiran 72000.`),
  ex('Ordered vs paid per customer, step by step', 'Har customer ka ordered vs paid, step by step', c`WITH order_value AS (
  SELECT o.id, o.customer_id, o.quantity * p.price AS value
  FROM orders o JOIN products p ON p.id = o.product_id
),
paid AS (
  SELECT order_id, SUM(amount) AS paid
  FROM payments
  GROUP BY order_id
),
per_order AS (
  SELECT v.customer_id, v.value, COALESCE(pd.paid, 0) AS paid
  FROM order_value v LEFT JOIN paid pd ON pd.order_id = v.id
)
SELECT c.name, SUM(value) AS ordered, SUM(paid) AS paid, SUM(value) - SUM(paid) AS due
FROM per_order po JOIN customers c ON c.id = po.customer_id
GROUP BY c.name
ORDER BY due DESC, c.name;`, 6,
    `- Three named steps avoid the fan-out trap naturally: order values, payments per order, one row per order with both, then one row per customer. Nikhil owes 698, Gurpreet 300, Lakshmi 120.`,
    `- Teen naam wale steps fan-out se apne aap bachate hain: order values, har order ke payments, har order ki dono ke saath ek row, phir har customer ki ek row. Nikhil par 698, Gurpreet par 300, Lakshmi par 120 baaki.`),
  ex('Monthly revenue and growth', 'Monthly revenue aur growth', c`WITH monthly AS (
  SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue
  FROM sales
  GROUP BY month
),
with_prev AS (
  SELECT m.month, m.revenue,
         (SELECT p.revenue FROM monthly p WHERE p.month < m.month ORDER BY p.month DESC LIMIT 1) AS prev_revenue
  FROM monthly m
)
SELECT month, revenue, prev_revenue,
       ROUND(100.0 * (revenue - prev_revenue) / prev_revenue, 1) AS growth_pct
FROM with_prev
ORDER BY month;`, 6,
    `- \`monthly\` is used twice: as the main rows and inside the correlated subquery that finds the previous month. February: 137500 vs 171000 → −19.6%; March +18.9%; April +8.3%; May −9.0%; June −31.1%. (Window functions' \`LAG()\` makes the second step one line.)`,
    `- \`monthly\` do baar use hota hai: mukhya rows ki tarah aur pichhla mahina dhoondhne wali correlated subquery ke andar. February: 137500 vs 171000 → −19.6%; March +18.9%; April +8.3%; May −9.0%; June −31.1%. (Window functions ka \`LAG()\` doosre step ko ek line ka bana deta hai.)`),

  h('CTE, derived table or view?', 'CTE, derived table ya view?'),
  p(`| | Derived table | CTE | View |
|---|---|---|---|
| Written | inside FROM | before the query, with WITH | once, with CREATE VIEW |
| Lives | for one query | for one statement | permanently, until dropped |
| Reuse in the same query | write again | **use the name again** | use the name |
| Reuse in other queries | no | no | **yes** |
| Recursion | no | **yes** (WITH RECURSIVE) | no |

Performance is usually the same for a CTE and a derived table. Some databases may compute a CTE once and store it (PostgreSQL lets you choose with \`AS MATERIALIZED\` / \`AS NOT MATERIALIZED\`). MySQL supports CTEs from version 8.0.`,
    `| | Derived table | CTE | View |
|---|---|---|---|
| Kahan likhte hain | FROM ke andar | query se pehle, WITH ke saath | ek baar, CREATE VIEW se |
| Kab tak | ek query | ek statement | hamesha, drop hone tak |
| Usi query mein dobara | phir likho | **naam phir use karo** | naam use karo |
| Doosri queries mein | nahi | nahi | **haan** |
| Recursion | nahi | **haan** (WITH RECURSIVE) | nahi |

CTE aur derived table ki performance aksar same hoti hai. Kuch databases CTE ek baar nikaal ke rakh sakte hain (PostgreSQL \`AS MATERIALIZED\` / \`AS NOT MATERIALIZED\` se chunne deta hai). MySQL version 8.0 se CTEs support karta hai.`),

  h('CTEs with INSERT, UPDATE and DELETE', 'INSERT, UPDATE aur DELETE ke saath CTEs'),
  p(`A CTE can also prepare data for a change. In SQLite and PostgreSQL the \`WITH\` comes before the \`INSERT\` / \`UPDATE\` / \`DELETE\`. (The examples change the practice copy only; every run starts fresh.)`,
    `CTE kisi badlaav ke liye data bhi taiyaar kar sakta hai. SQLite aur PostgreSQL mein \`WITH\`, \`INSERT\` / \`UPDATE\` / \`DELETE\` se pehle aata hai. (Examples sirf practice copy badalte hain; har run fresh shuru hota hai.)`),
  ex('Give a bonus to above-average earners in each department', 'Har department ke average se upar walon ko bonus', c`WITH dept_avg AS (
  SELECT department, AVG(salary) AS avg_salary FROM employees GROUP BY department
)
UPDATE employees
SET salary = salary + 5000
WHERE salary > (SELECT avg_salary FROM dept_avg WHERE dept_avg.department = employees.department);

SELECT name, salary FROM employees WHERE id IN (1, 4, 7, 9) ORDER BY id;`, 4,
    `- The CTE computes department averages; the UPDATE adds ₹5000 to the 4 people above their department's average (Neha, Vikram, Kavya, Farah). The SELECT shows their new salaries.`,
    `- CTE department averages nikaalta hai; UPDATE apne department ke average se upar ke 4 logon (Neha, Vikram, Kavya, Farah) ko ₹5000 jodta hai. SELECT unki nayi salaries dikhata hai.`),
  ex('Delete duplicate logins, keeping the first copy', 'Duplicate logins delete karo, pehli copy rakho', c`WITH keep AS (
  SELECT MIN(rowid) AS rid FROM logins GROUP BY user_id, login_date
)
DELETE FROM logins WHERE rowid NOT IN (SELECT rid FROM keep);

SELECT COUNT(*) AS logins_left FROM logins;`, 1,
    `- \`keep\` holds the first rowid of every (user, day) pair; everything else is deleted. 16 rows → **15**.`,
    `- \`keep\` har (user, din) jodi ki pehli rowid rakhta hai; baaki sab delete. 16 rows → **15**.`),
  tip(`Write long queries as CTEs even when you could nest them: give each step one job and a clear name, test each step by temporarily ending the query with \`SELECT * FROM that_step\`, and your future self (and code reviewers) will thank you.`,
    `Lambi queries ko CTEs mein likho chahe nest kar sakte ho: har step ko ek kaam aur saaf naam do, har step ko query ke end mein temporarily \`SELECT * FROM that_step\` likhkar test karo, aur aapka future self (aur code reviewers) shukriya kahenge.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', 'WITH t AS (SELECT COUNT(*) AS n FROM orders) SELECT n * 2 FROM t;', 24, '12 orders × 2.', '12 orders × 2.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'WITH a AS (SELECT 5 AS x), b AS (SELECT x + 1 AS y FROM a) SELECT y FROM b;', 6, 'b uses a.', 'b, a ko use karta hai.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "WITH big AS (SELECT * FROM products WHERE price > 500) SELECT * FROM big WHERE stock > 30;", 3, 'Calculator 40, Mouse 75, Backpack 35.', 'Calculator 40, Mouse 75, Backpack 35.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "WITH r AS (SELECT region, SUM(amount) AS rev FROM sales GROUP BY region) SELECT * FROM r a JOIN r b ON a.rev > b.rev;", 6, 'A CTE used twice: pairs of regions where one earns more (4 × 3 / 2).', 'Do baar use hua CTE: regions ki jodiyan jahan ek zyada kamata hai (4 × 3 / 2).'),
    mcq('How do you write two CTEs?', 'Do CTEs kaise likhte hain?', ['WITH a AS (…) WITH b AS (…)', 'WITH a AS (…), b AS (…)', 'WITH a, b AS (…)'], 1, 'One WITH, steps separated by commas.', 'Ek WITH, steps commas se alag.'),
    mcq('How long does a CTE exist?', 'CTE kab tak rehta hai?', [['Only during the statement it belongs to', 'Sirf apne statement ke chalne tak'], ['Until the database restarts', 'Database restart tak'], ['Forever, like a view', 'Hamesha, view ki tarah']], 0, 'Use a VIEW for a saved, reusable query.', 'Saved, dobara use hone wali query ke liye VIEW.'),
    mcq('What can a CTE do that a derived table cannot?', 'CTE kya kar sakta hai jo derived table nahi?', [['Be used twice by name and be recursive', 'Naam se do baar use hona aur recursive hona'], ['Use GROUP BY', 'GROUP BY use karna'], ['Join tables', 'Tables jodna']], 0, 'Derived tables must be repeated and can\'t recurse.', 'Derived tables dohraani padti hain aur recurse nahi kar sakti.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Using a CTE `cat` with total stock per `category`, show categories with **more than 120** units: `category`, `units`.', 'Har `category` ke kul stock wale CTE `cat` se **120 se zyada** units wali categories: `category`, `units`.', c`WITH cat AS (SELECT category, SUM(stock) AS units FROM products GROUP BY category) SELECT category, units FROM cat WHERE units > 120;`, c`WITH cat AS (
  SELECT category, SUM(stock) AS units
  FROM products
  GROUP BY category
)
SELECT `),
  task('Using a CTE of revenue per `product`, show the product with the **highest revenue**: `product`, `revenue`.', 'Har `product` ke revenue wale CTE se **sabse zyada revenue** wala product: `product`, `revenue`.', c`WITH pr AS (SELECT product, SUM(amount) AS revenue FROM sales GROUP BY product) SELECT product, revenue FROM pr ORDER BY revenue DESC LIMIT 1;`),
  task('Using a CTE `student_avg(student_id, avg_score)`, show student `name` and `avg_score` (1 decimal) for averages **≥ 85**.', 'CTE `student_avg(student_id, avg_score)` se **≥ 85** average wale students ka `name` aur `avg_score` (1 decimal).', c`WITH student_avg(student_id, avg_score) AS (SELECT student_id, ROUND(AVG(score), 1) FROM exam_scores GROUP BY student_id) SELECT s.name, a.avg_score FROM student_avg a JOIN students s ON s.id = a.student_id WHERE a.avg_score >= 85;`),
  task('Using a CTE for the company average salary, show `name` and `salary` of employees **above it**.', 'Company average salary ke CTE se usse **upar** wale employees ka `name` aur `salary`.', c`WITH company AS (SELECT AVG(salary) AS avg_salary FROM employees) SELECT e.name, e.salary FROM employees e, company WHERE e.salary > company.avg_salary;`),
  task('With two CTEs (`dept_pay`: payroll per department; `big`: departments with payroll over 1.5 lakh), show `department` and `payroll` from `big`.', 'Do CTEs (`dept_pay`: har department ka payroll; `big`: 1.5 lakh se zyada payroll wale) se `big` ka `department` aur `payroll`.', c`WITH dept_pay AS (SELECT department, SUM(salary) AS payroll FROM employees GROUP BY department), big AS (SELECT * FROM dept_pay WHERE payroll > 150000) SELECT department, payroll FROM big;`),
  task('Using a CTE of units per customer, show each customer `name` and `units`, **most first**, ties by name.', 'Har customer ke units wale CTE se har customer ka `name` aur `units`, **zyada pehle**, barabari naam se.', c`WITH u AS (SELECT customer_id, SUM(quantity) AS units FROM orders GROUP BY customer_id) SELECT c.name, u.units FROM u JOIN customers c ON c.id = u.customer_id ORDER BY u.units DESC, c.name;`),
  task('Using a CTE `monthly` (month, revenue), show the **best month** and its revenue.', 'CTE `monthly` (month, revenue) se **sabse achha mahina** aur uska revenue.', c`WITH monthly AS (SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue FROM sales GROUP BY month) SELECT month, revenue FROM monthly ORDER BY revenue DESC LIMIT 1;`),
  task('Using a CTE `monthly`, show months whose revenue is **above the average month** (use `monthly` twice).', 'CTE `monthly` se wo mahine jinka revenue **average mahine se upar** hai (`monthly` do baar use karo).', c`WITH monthly AS (SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue FROM sales GROUP BY month) SELECT month, revenue FROM monthly WHERE revenue > (SELECT AVG(revenue) FROM monthly);`),
  task('Using a CTE `region_rev`, show each region\'s `revenue` and its **share of total** `pct` (1 decimal), where the total also comes from `region_rev`.', 'CTE `region_rev` se har region ka `revenue` aur **total mein hissa** `pct` (1 decimal), total bhi `region_rev` se.', c`WITH region_rev AS (SELECT region, SUM(amount) AS revenue FROM sales GROUP BY region) SELECT region, revenue, ROUND(100.0 * revenue / (SELECT SUM(revenue) FROM region_rev), 1) AS pct FROM region_rev;`),
  task('Using a CTE `maxes` (department, top_salary), show the `name`, `department` and `salary` of the **top earner per department**.', 'CTE `maxes` (department, top_salary) se **har department ke top earner** ka `name`, `department`, `salary`.', c`WITH maxes AS (SELECT department, MAX(salary) AS top_salary FROM employees GROUP BY department) SELECT e.name, e.department, e.salary FROM employees e JOIN maxes m ON m.department = e.department AND m.top_salary = e.salary;`),
  task('Using CTEs `order_value` (order id, customer_id, value) and `paid` (order_id, paid), show the `id`s of orders **not fully paid**.', 'CTEs `order_value` (order id, customer_id, value) aur `paid` (order_id, paid) se **poore paid nahi** orders ke `id`.', c`WITH order_value AS (SELECT o.id, o.customer_id, o.quantity * p.price AS value FROM orders o JOIN products p ON p.id = o.product_id), paid AS (SELECT order_id, SUM(amount) AS paid FROM payments GROUP BY order_id) SELECT v.id FROM order_value v LEFT JOIN paid pd ON pd.order_id = v.id WHERE COALESCE(pd.paid, 0) < v.value;`),
  task('Using a CTE `active` of distinct (user_id, login_date), show each `user_id` and their number of active days `days`.', 'Alag (user_id, login_date) wale CTE `active` se har `user_id` aur active din `days`.', c`WITH active AS (SELECT DISTINCT user_id, login_date FROM logins) SELECT user_id, COUNT(*) AS days FROM active GROUP BY user_id;`),
  task('Using a CTE `balances` (account, balance), show the account with the **lowest balance**: `account`, `balance`.', 'CTE `balances` (account, balance) se **sabse kam balance** wala account: `account`, `balance`.', c`WITH balances AS (SELECT account, SUM(CASE WHEN txn_type = 'deposit' THEN amount ELSE -amount END) AS balance FROM transactions GROUP BY account) SELECT account, balance FROM balances ORDER BY balance LIMIT 1;`),
  task('Using a CTE `course_counts`, show the course `title`(s) with the **most** students.', 'CTE `course_counts` se **sabse zyada** students wale course ka `title`.', c`WITH course_counts AS (SELECT course_id, COUNT(*) AS n FROM enrollments GROUP BY course_id) SELECT c.title FROM course_counts cc JOIN courses c ON c.id = cc.course_id WHERE cc.n = (SELECT MAX(n) FROM course_counts);`),
  task('Using a CTE `subject_avg`, show `student_id`, `subject`, `score` of scores **above their subject average**.', 'CTE `subject_avg` se apne **subject average se upar** wale scores ka `student_id`, `subject`, `score`.', c`WITH subject_avg AS (SELECT subject, AVG(score) AS avg_score FROM exam_scores GROUP BY subject) SELECT e.student_id, e.subject, e.score FROM exam_scores e JOIN subject_avg a ON a.subject = e.subject WHERE e.score > a.avg_score;`),
  task('With a CTE, **raise** all Stationery prices by 10%, then show `name` and `price` of Stationery products (the CTE lists the Stationery ids).', 'CTE ke saath saare Stationery prices **10% badhao**, phir Stationery products ka `name` aur `price` (CTE Stationery ids list kare).', c`WITH st AS (SELECT id FROM products WHERE category = 'Stationery') UPDATE products SET price = ROUND(price * 1.1) WHERE id IN (SELECT id FROM st); SELECT name, price FROM products WHERE category = 'Stationery';`),
  task('With a CTE of employees who manage nobody, **count** them as `individual_contributors`.', 'Kisi ko manage na karne wale employees ke CTE se unki **ginti** `individual_contributors`.', c`WITH ic AS (SELECT e.id FROM employees e WHERE NOT EXISTS (SELECT 1 FROM employees r WHERE r.manager_id = e.id)) SELECT COUNT(*) AS individual_contributors FROM ic;`),
  task('Using CTEs, compare each region\'s **Laptop revenue** with its **total revenue**: `region`, `laptop`, `total`, `laptop_pct` (1 decimal).', 'CTEs se har region ki **Laptop revenue** ko **kul revenue** se milao: `region`, `laptop`, `total`, `laptop_pct` (1 decimal).', c`WITH laptop AS (SELECT region, SUM(amount) AS laptop FROM sales WHERE product = 'Laptop' GROUP BY region), total AS (SELECT region, SUM(amount) AS total FROM sales GROUP BY region) SELECT t.region, l.laptop, t.total, ROUND(100.0 * l.laptop / t.total, 1) AS laptop_pct FROM total t JOIN laptop l ON l.region = t.region;`),
  task('Using a CTE `rep_rev`, show each `rep`, `revenue` and its **difference from the average rep** `vs_avg` (rounded).', 'CTE `rep_rev` se har `rep`, `revenue` aur **average rep se antar** `vs_avg` (rounded).', c`WITH rep_rev AS (SELECT rep, SUM(amount) AS revenue FROM sales GROUP BY rep) SELECT rep, revenue, ROUND(revenue - (SELECT AVG(revenue) FROM rep_rev)) AS vs_avg FROM rep_rev;`),
  task('With a CTE `keep` (first rowid per user and day), **delete duplicate logins**, then show `user_id` and `login_date` of **user 5** in date order.', 'CTE `keep` (har user aur din ki pehli rowid) se **duplicate logins delete** karo, phir **user 5** ke `user_id` aur `login_date`, date ke kram mein.', c`WITH keep AS (SELECT MIN(rowid) AS rid FROM logins GROUP BY user_id, login_date) DELETE FROM logins WHERE rowid NOT IN (SELECT rid FROM keep); SELECT user_id, login_date FROM logins WHERE user_id = 5 ORDER BY login_date;`),
);
