// SQL › Summarising data › Aggregate functions: COUNT, SUM, AVG, MIN, MAX. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('aggregate-functions', 'COUNT, SUM, AVG, MIN, MAX: summarising many rows', 'COUNT, SUM, AVG, MIN, MAX: kai rows ka saar',
  p(`So far each output row came from one table row. **Aggregate functions** do the opposite: they look at **many rows and return one value**. "How many orders?", "total sales?", "average salary?", "cheapest product?", "first joining date?" are all single numbers computed from a whole column.

| Function | Returns |
|---|---|
| \`COUNT(*)\` | number of rows |
| \`COUNT(col)\` | number of rows where \`col\` is **not NULL** |
| \`COUNT(DISTINCT col)\` | number of **different** non-NULL values |
| \`SUM(col)\` | total |
| \`AVG(col)\` | average (mean) |
| \`MIN(col)\`, \`MAX(col)\` | smallest / largest (also works on text and dates) |

These are the building blocks of every dashboard KPI (total revenue, average order value, number of active users) and of the feature tables used in ML (a customer's total spend, number of orders, average basket). This lesson covers each function, how they treat NULL, combining them with \`WHERE\`, and doing arithmetic on the results. The next lesson adds \`GROUP BY\` to get one summary **per group**.`,
    `Ab tak har output row ek table row se aati thi. **Aggregate functions** ulta karte hain: wo **kai rows dekhkar ek value** lautate hain. "Kitne orders?", "kul sales?", "average salary?", "sabse sasta product?", "sabse pehli joining date?" sab poore column se nikalne wale single numbers hain.

| Function | Lautata hai |
|---|---|
| \`COUNT(*)\` | rows ki ginti |
| \`COUNT(col)\` | jin rows mein \`col\` **NULL nahi** unki ginti |
| \`COUNT(DISTINCT col)\` | **alag** non-NULL values ki ginti |
| \`SUM(col)\` | jod |
| \`AVG(col)\` | average (mean) |
| \`MIN(col)\`, \`MAX(col)\` | sabse chhota / bada (text aur dates par bhi) |

Ye har dashboard KPI (kul revenue, average order value, active users ki ginti) aur ML ki feature tables (customer ka kul kharch, orders ki ginti, average basket) ke building blocks hain. Ye lesson har function, NULL ke saath unka bartaav, \`WHERE\` ke saath jodna, aur results par arithmetic sikhata hai. Agla lesson \`GROUP BY\` jodta hai taaki **har group** ki summary mile.`),

  h('COUNT: how many rows?', 'COUNT: kitni rows?'),
  ex('Counting rows three ways', 'Teen tarah se rows ginna', c`SELECT COUNT(*)              AS all_students,
       COUNT(marks)          AS with_marks,
       COUNT(DISTINCT course) AS courses
FROM students;`, 1,
    `- \`COUNT(*)\` counts every row: **12**.
- \`COUNT(marks)\` skips the NULL mark: **11**.
- \`COUNT(DISTINCT course)\` counts different courses: **4**.
- The result is always **one row**, however many rows the table has.`,
    `- \`COUNT(*)\` har row ginta hai: **12**.
- \`COUNT(marks)\` NULL mark chhod deta hai: **11**.
- \`COUNT(DISTINCT course)\` alag courses ginta hai: **4**.
- Result hamesha **ek row** hota hai, table mein kitni bhi rows hon.`),
  ex('COUNT with WHERE', 'WHERE ke saath COUNT', c`SELECT COUNT(*) AS engineers
FROM employees
WHERE department = 'Engineering';`, 1,
    `- \`WHERE\` runs **first** and keeps 4 rows; then \`COUNT(*)\` counts them → **4**.`,
    `- \`WHERE\` **pehle** chalta hai aur 4 rows rakhta hai; phir \`COUNT(*)\` unhe ginta hai → **4**.`),

  h('SUM and AVG', 'SUM aur AVG'),
  ex('Payroll totals', 'Payroll ka jod', c`SELECT SUM(salary)            AS payroll,
       AVG(salary)            AS average,
       ROUND(AVG(salary))     AS average_rounded,
       SUM(salary) / COUNT(*) AS by_hand
FROM employees;`, 1,
    `- payroll = 1066000. average = 88833.33… (\`AVG\` always gives a decimal), rounded 88833.
- by_hand = 88833: 1066000 / 12 with **whole-number division**. \`AVG\` is safer than dividing yourself.`,
    `- payroll = 1066000. average = 88833.33… (\`AVG\` hamesha decimal deta hai), rounded 88833.
- by_hand = 88833: 1066000 / 12 **poore-number bhaag** se. Khud bhaag karne se \`AVG\` zyada safe hai.`),
  ex('Units sold and stock on hand', 'Beche units aur stock', c`SELECT SUM(quantity)         AS units_ordered,
       COUNT(*)              AS orders,
       ROUND(AVG(quantity), 2) AS avg_units_per_order
FROM orders;`, 1,
    `- 30 units in 12 orders, 2.5 units per order on average.`,
    `- 12 orders mein 30 units, average 2.5 units har order.`),
  ex('Total value of the stock', 'Stock ki kul value', c`SELECT SUM(price * stock) AS stock_value,
       MAX(price * stock) AS biggest_line
FROM products;`, 1,
    `- Aggregates work on **expressions**, not just columns: SUM of price × stock over all products = 287295; the biggest single line is the Backpack, 52465.`,
    `- Aggregates **expressions** par bhi chalte hain, sirf columns par nahi: saare products ka price × stock ka SUM = 287295; sabse badi line Backpack, 52465.`),

  h('MIN and MAX on numbers, text and dates', 'Numbers, text aur dates par MIN aur MAX'),
  ex('Smallest and largest', 'Sabse chhota aur bada', c`SELECT MIN(price)     AS cheapest,
       MAX(price)     AS dearest,
       MAX(price) - MIN(price) AS price_range,
       MIN(name)      AS first_by_name,
       MAX(name)      AS last_by_name
FROM products;`, 1,
    `- cheapest 60, dearest 1499, range 1439. On text, MIN/MAX use dictionary order: 'Backpack' first, 'Wireless mouse' last.`,
    `- cheapest 60, dearest 1499, range 1439. Text par MIN/MAX dictionary kram use karte hain: 'Backpack' pehla, 'Wireless mouse' aakhri.`),
  ex('Joining dates', 'Joining dates', c`SELECT MIN(joined_on) AS first_hire,
       MAX(joined_on) AS newest_hire,
       julianday(MAX(joined_on)) - julianday(MIN(joined_on)) AS days_between
FROM employees;`, 1,
    `- 2018-06-01 (Neha) and 2025-02-10 (Manoj), 2446 days apart. You can do arithmetic on aggregate results.`,
    `- 2018-06-01 (Neha) aur 2025-02-10 (Manoj), 2446 din ka antar. Aggregate results par arithmetic kar sakte ho.`),

  h('Aggregates and NULL', 'Aggregates aur NULL'),
  p(`Aggregates **ignore NULLs** (except \`COUNT(*)\`, which counts rows):

- \`SUM\` and \`AVG\` add up and average only the known values. \`AVG(amount)\` over sales divides by 28, not 29.
- If **every** value is NULL (or there are no rows), \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\` return **NULL**, while \`COUNT\` returns 0. Use \`COALESCE(SUM(x), 0)\` when a report must show 0. (SQLite's \`total(x)\` returns 0.0 instead of NULL.)
- If NULL really means 0 for your question, say so: \`AVG(COALESCE(amount, 0))\` divides by 29.`,
    `Aggregates **NULLs ko ignore** karte hain (\`COUNT(*)\` ke alawa, jo rows ginta hai):

- \`SUM\` aur \`AVG\` sirf pata values jodte aur average karte hain. Sales par \`AVG(amount)\` 28 se bhaag deta hai, 29 se nahi.
- Agar **har** value NULL ho (ya koi row na ho), to \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\` **NULL** lautate hain, jabki \`COUNT\` 0. Report mein 0 dikhana ho to \`COALESCE(SUM(x), 0)\` use karo. (SQLite ka \`total(x)\` NULL ki jagah 0.0 deta hai.)
- Agar aapke sawaal ke liye NULL sach mein 0 hai, to saaf kaho: \`AVG(COALESCE(amount, 0))\` 29 se bhaag deta hai.`),
  ex('NULL changes the average', 'NULL average badal deta hai', c`SELECT COUNT(*)                AS sales,
       COUNT(amount)           AS known,
       ROUND(AVG(amount))      AS avg_known,
       ROUND(AVG(COALESCE(amount, 0))) AS avg_null_as_zero
FROM sales;`, 1,
    `- 29 sales, 28 known amounts. Average of known = 32893; treating the missing one as 0 = 31759. Which is right depends on what the NULL means.`,
    `- 29 sales, 28 pata amounts. Pata walon ka average = 32893; missing ko 0 maanne par = 31759. Kaunsa sahi, ye NULL ke matlab par depend karta hai.`),
  ex('No matching rows', 'Koi matching row nahi', c`SELECT COUNT(*)  AS n,
       SUM(price) AS total,
       COALESCE(SUM(price), 0) AS total_or_zero,
       total(price) AS sqlite_total
FROM products
WHERE category = 'Toys';`, 1,
    `- No product is a Toy: n = 0, total = NULL, total_or_zero = 0, sqlite_total = 0.0.`,
    `- Koi product Toy nahi: n = 0, total = NULL, total_or_zero = 0, sqlite_total = 0.0.`),

  h('Rules for using aggregates', 'Aggregates use karne ke niyam'),
  p(`- **You can't mix** a plain column with an aggregate without \`GROUP BY\`. \`SELECT name, MAX(salary) FROM employees\` asks for "the name" next to one maximum, which is ambiguous. MySQL (strict mode) and PostgreSQL reject it. SQLite allows it and, as a special case with \`MAX\`/\`MIN\`, shows the name from the row that has the max, but don't rely on this. The portable way to get "who earns the most" is \`ORDER BY salary DESC LIMIT 1\` or a subquery.
- **Aggregates can't go in WHERE**: \`WHERE salary > AVG(salary)\` is an error, because WHERE works one row at a time. Use a subquery (\`WHERE salary > (SELECT AVG(salary) FROM employees)\`) or \`HAVING\` with groups.
- Aggregates can go in \`SELECT\`, \`HAVING\` and \`ORDER BY\`.`,
    `- \`GROUP BY\` ke bina saada column aur aggregate **mila nahi sakte**. \`SELECT name, MAX(salary) FROM employees\` ek maximum ke saath "naam" maangta hai, jo ambiguous hai. MySQL (strict mode) aur PostgreSQL ise mana karte hain. SQLite maan leta hai aur \`MAX\`/\`MIN\` ke khaas case mein max wali row ka naam dikhata hai, lekin is par bharosa mat karo. "Sabse zyada kaun kamata hai" ka portable tareeka \`ORDER BY salary DESC LIMIT 1\` ya subquery hai.
- **Aggregates WHERE mein nahi ja sakte**: \`WHERE salary > AVG(salary)\` error hai, kyunki WHERE ek baar mein ek row dekhta hai. Subquery (\`WHERE salary > (SELECT AVG(salary) FROM employees)\`) ya groups ke saath \`HAVING\` use karo.
- Aggregates \`SELECT\`, \`HAVING\` aur \`ORDER BY\` mein ja sakte hain.`),
  ex('Above-average earners with a subquery', 'Subquery se average se zyada kamane wale', c`SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees)
ORDER BY salary DESC;`, 5,
    `- The inner query computes 88833.33 once; the outer WHERE compares each salary with it: Neha, Tanvi, Rahul, Sneha, Vikram → **5 rows**. (Subqueries get their own lessons.)`,
    `- Andar ki query ek baar 88833.33 nikalti hai; bahar ka WHERE har salary ko us se compare karta hai: Neha, Tanvi, Rahul, Sneha, Vikram → **5 rows**. (Subqueries ke alag lessons hain.)`),
  other('Fails in PostgreSQL and strict MySQL', 'PostgreSQL aur strict MySQL mein fail', c`SELECT name, MAX(salary) FROM employees;
-- ERROR: column "employees.name" must appear in the GROUP BY clause or be used in an aggregate function
SELECT name FROM employees WHERE salary > AVG(salary);
-- ERROR: aggregate functions are not allowed in WHERE`),
  tip(`Statistics such as **median**, **standard deviation** and **percentiles** are aggregates too. PostgreSQL has \`PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY x)\` and \`STDDEV(x)\`; MySQL has \`STDDEV()\`; the sql.js build here adds \`median()\`, \`stdev()\` and \`variance()\`. The duplicates-and-statistics lesson uses them.`,
    `**Median**, **standard deviation** aur **percentiles** jaise statistics bhi aggregates hain. PostgreSQL mein \`PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY x)\` aur \`STDDEV(x)\` hain; MySQL mein \`STDDEV()\`; yahan ke sql.js build mein \`median()\`, \`stdev()\` aur \`variance()\` jude hain. Duplicates-aur-statistics lesson inhe use karta hai.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT COUNT(*) FROM orders;', 12, 'There are 12 orders.', '12 orders hain.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT COUNT(manager_id) FROM employees;', 7, 'Five heads have NULL manager_id and are skipped.', 'Paanch heads ka manager_id NULL hai, chhoot jaate hain.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT SUM(quantity) FROM orders WHERE customer_id = 1;', 12, 'Orders 1, 2, 9: 10 + 1 + 1.', 'Orders 1, 2, 9: 10 + 1 + 1.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT MAX(temperature) FROM weather;', 33, 'Both cities reached 33.', 'Dono cities 33 tak gayi.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT MIN(name) FROM customers;', 'Gurpreet Kaur', 'G comes first alphabetically.', 'Alphabetically G pehle.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT SUM(amount) FROM payments WHERE method = 'Cash';", 300, 'Only one cash payment of 300.', 'Sirf ek cash payment, 300.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT AVG(score) FROM exam_scores WHERE student_id = 4;', 93.66666666666667, '(99 + 94 + 88) / 3.', '(99 + 94 + 88) / 3.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT COUNT(*) FROM students WHERE course = 'Robotics';", 0, 'COUNT of no rows is 0, not NULL.', 'Koi row nahi to COUNT 0 hai, NULL nahi.'),
    mcq('`COUNT(col)` counts…', '`COUNT(col)` kya ginta hai?', [['all rows', 'saari rows'], ['rows where col is not NULL', 'jahan col NULL nahi'], ['different values of col', 'col ki alag values']], 1, 'COUNT(*) counts all rows; COUNT(DISTINCT col) counts different values.', 'COUNT(*) saari rows; COUNT(DISTINCT col) alag values.'),
    mcq('What does `SUM(x)` return when every x is NULL?', 'Har x NULL ho to `SUM(x)` kya lautata hai?', ['0', 'NULL', ['An error', 'Error']], 1, 'Wrap it in COALESCE(…, 0) if you need 0.', '0 chahiye to COALESCE(…, 0) mein lapeto.'),
    mcq('Why is `WHERE salary > AVG(salary)` an error?', '`WHERE salary > AVG(salary)` error kyun hai?', [['WHERE checks one row at a time and cannot see the whole column', 'WHERE ek baar mein ek row dekhta hai, poora column nahi'], ['AVG needs ROUND', 'AVG ko ROUND chahiye'], ['salary is a reserved word', 'salary reserved word hai']], 0, 'Use a subquery or HAVING.', 'Subquery ya HAVING use karo.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show the **number of products**, named `products`.', '**Products ki ginti**, naam `products`.', c`SELECT COUNT(*) AS products FROM products;`, c`SELECT
FROM products;`),
  task('Show how many students are in **Data Science**, named `ds_students`.', '**Data Science** mein kitne students hain, naam `ds_students`.', c`SELECT COUNT(*) AS ds_students FROM students WHERE course = 'Data Science';`),
  task('Show the **total salary** of all employees, named `payroll`.', 'Saare employees ki **kul salary**, naam `payroll`.', c`SELECT SUM(salary) AS payroll FROM employees;`),
  task('Show the **average marks** of students rounded to 1 decimal, named `avg_marks`.', 'Students ke **average marks** 1 decimal round, naam `avg_marks`.', c`SELECT ROUND(AVG(marks), 1) AS avg_marks FROM students;`),
  task('Show the **cheapest** and **most expensive** product prices as `low` and `high`.', '**Sabse sasta** aur **sabse mehenga** price `low` aur `high` ki tarah.', c`SELECT MIN(price) AS low, MAX(price) AS high FROM products;`),
  task('Show the **total amount** of all sales, named `revenue` (the NULL is skipped).', 'Saari sales ka **kul amount**, naam `revenue` (NULL chhoot jaata hai).', c`SELECT SUM(amount) AS revenue FROM sales;`),
  task('Show the **total Laptop sales** amount, named `laptop_revenue`.', '**Laptop sales** ka kul amount, naam `laptop_revenue`.', c`SELECT SUM(amount) AS laptop_revenue FROM sales WHERE product = 'Laptop';`),
  task('Show the **number of sales** and the **average amount** (rounded) in the **West** region, as `n` and `avg_amount`.', '**West** region mein **sales ki ginti** aur **average amount** (rounded), `n` aur `avg_amount`.', c`SELECT COUNT(*) AS n, ROUND(AVG(amount)) AS avg_amount FROM sales WHERE region = 'West';`),
  task('Show the **earliest** and **latest** `order_date` as `first_order` and `last_order`.', '**Sabse pehli** aur **aakhri** `order_date`, `first_order` aur `last_order`.', c`SELECT MIN(order_date) AS first_order, MAX(order_date) AS last_order FROM orders;`),
  task('Show the **total stock value** (`price * stock`) of all products, named `value`.', 'Saare products ki **kul stock value** (`price * stock`), naam `value`.', c`SELECT SUM(price * stock) AS value FROM products;`),
  task('Show how many employees **have a manager**, named `with_manager`, using `COUNT(manager_id)`.', '`COUNT(manager_id)` se kitne employees ka **manager hai**, naam `with_manager`.', c`SELECT COUNT(manager_id) AS with_manager FROM employees;`),
  task('Show how many **different orders** have at least one payment, named `paid_orders`.', 'Kitne **alag orders** ka payment hua hai, naam `paid_orders`.', c`SELECT COUNT(DISTINCT order_id) AS paid_orders FROM payments;`),
  task('Show the **total amount paid by UPI**, named `upi_total`.', '**UPI se kul payment**, naam `upi_total`.', c`SELECT SUM(amount) AS upi_total FROM payments WHERE method = 'UPI';`),
  task('Show the **highest Physics score**, named `top_physics`.', '**Sabse zyada Physics score**, naam `top_physics`.', c`SELECT MAX(score) AS top_physics FROM exam_scores WHERE subject = 'Physics';`),
  task('Show the **average Delhi temperature** rounded to 1 decimal, named `delhi_avg`.', '**Delhi ka average temperature** 1 decimal round, naam `delhi_avg`.', c`SELECT ROUND(AVG(temperature), 1) AS delhi_avg FROM weather WHERE city = 'Delhi';`),
  task('Show the **balance of account A101**: deposits minus withdrawals, named `balance`. (Use `SUM(CASE …)`.)', '**Account A101 ka balance**: deposits minus withdrawals, naam `balance`. (`SUM(CASE …)` use karo.)', c`SELECT SUM(CASE WHEN txn_type = 'deposit' THEN amount ELSE -amount END) AS balance FROM transactions WHERE account = 'A101';`),
  task('Show the **total Toys revenue** from sales as **0** when there are none, named `toys` (use `COALESCE`).', 'Sales se **Toys revenue**, na ho to **0**, naam `toys` (`COALESCE` use karo).', c`SELECT COALESCE(SUM(amount), 0) AS toys FROM sales WHERE product = 'Toys';`),
  task('Show the **difference** between the highest and lowest salary, named `salary_range`.', 'Sabse zyada aur sabse kam salary ka **antar**, naam `salary_range`.', c`SELECT MAX(salary) - MIN(salary) AS salary_range FROM employees;`),
  task('Show the **average payment amount**, rounded to 2 decimals, named `avg_payment`.', '**Payments** ka average `amount`, 2 decimal round, naam `avg_payment`.', c`SELECT ROUND(AVG(amount), 2) AS avg_payment FROM payments;`),
  task('Show `name` and `salary` of employees earning **less than the average salary**, lowest first (use a subquery for the average).', '**Average salary se kam** kamane wale employees ka `name` aur `salary`, sabse kam pehle (average ke liye subquery).', c`SELECT name, salary FROM employees WHERE salary < (SELECT AVG(salary) FROM employees) ORDER BY salary;`),
);
