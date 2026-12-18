// SQL › Practice › SQL interview questions and classic queries. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('sql-interview', 'SQL interview questions and classic queries', 'SQL interview questions aur classic queries',
  p(`SQL interviews (data analyst, data scientist, BI, data engineer, backend) usually have three parts: **concept questions** you answer in words, **live queries** on a small schema, and a **business case** ("how would you measure retention?"). This lesson collects the concept questions asked most often with crisp answers, two classic queries solved step by step, and 20 classic interview queries on the practice database.

| Question | Short answer |
|---|---|
| WHERE vs HAVING | WHERE filters rows before grouping; HAVING filters groups after aggregation. |
| UNION vs UNION ALL | UNION removes duplicates (extra sort); UNION ALL keeps all rows and is faster. |
| DELETE vs TRUNCATE vs DROP | DELETE removes chosen rows (logged, can roll back); TRUNCATE empties the table fast; DROP removes the table itself. |
| ROW_NUMBER vs RANK vs DENSE_RANK | ties: 1,2,3 / 1,1,3 / 1,1,2. |
| COUNT(*) vs COUNT(col) vs COUNT(DISTINCT col) | all rows / non-NULL values / different non-NULL values. |
| Primary key vs unique key | PK: one per table, never NULL, identifies the row; UNIQUE: many allowed, NULLs allowed. |
| INNER vs LEFT vs FULL JOIN | matches only / all left rows / all rows from both sides. |
| Correlated subquery | an inner query that uses a column of the outer row, re-evaluated per row. |
| Clustered vs non-clustered index | clustered = the table is stored in index order (one per table, InnoDB's PK); non-clustered = separate structure pointing to rows. |
| Normalisation | store each fact once (1NF atomic values, 2NF no partial dependency, 3NF no transitive dependency). |
| ACID | atomicity, consistency, isolation, durability of transactions. |
| CHAR vs VARCHAR | fixed length padded with spaces vs variable length. |
| View vs materialized view | saved query (always fresh) vs stored result (fast, must refresh). |
| OLTP vs OLAP | many small reads/writes (apps) vs big analytic reads (warehouses). |`,
    `SQL interviews (data analyst, data scientist, BI, data engineer, backend) mein aam taur par teen hisse hote hain: shabdon mein jawab dene wale **concept questions**, chhote schema par **live queries**, aur ek **business case** ("retention kaise naapoge?"). Ye lesson sabse zyada poochhe jaane wale concept questions ke chust jawab, kadam-dar-kadam hal kiye do classic queries, aur practice database par 20 classic interview queries jama karta hai.

| Sawaal | Chhota jawab |
|---|---|
| WHERE vs HAVING | WHERE grouping se pehle rows filter karta hai; HAVING aggregation ke baad groups. |
| UNION vs UNION ALL | UNION duplicates hatata hai (extra sort); UNION ALL saari rows rakhta hai aur tez hai. |
| DELETE vs TRUNCATE vs DROP | DELETE chuni rows hatata hai (logged, rollback ho sakta hai); TRUNCATE table jaldi khaali karta hai; DROP khud table hatata hai. |
| ROW_NUMBER vs RANK vs DENSE_RANK | ties: 1,2,3 / 1,1,3 / 1,1,2. |
| COUNT(*) vs COUNT(col) vs COUNT(DISTINCT col) | saari rows / non-NULL values / alag non-NULL values. |
| Primary key vs unique key | PK: table mein ek, kabhi NULL nahi, row pehchaanti hai; UNIQUE: kai ho sakti hain, NULLs allowed. |
| INNER vs LEFT vs FULL JOIN | sirf match / saari left rows / dono taraf ki saari rows. |
| Correlated subquery | andar ki query jo bahar ki row ka column use karti hai, har row ke liye dobara chalti hai. |
| Clustered vs non-clustered index | clustered = table index ke kram mein rakhi jaati hai (table mein ek, InnoDB ka PK); non-clustered = alag dhaancha jo rows ki taraf ishara karta hai. |
| Normalisation | har fact ek baar rakho (1NF atomic values, 2NF partial dependency nahi, 3NF transitive dependency nahi). |
| ACID | transactions ki atomicity, consistency, isolation, durability. |
| CHAR vs VARCHAR | spaces se bhari fixed length vs badalti length. |
| View vs materialized view | saved query (hamesha taaza) vs rakha result (tez, refresh chahiye). |
| OLTP vs OLAP | bahut chhote reads/writes (apps) vs bade analytic reads (warehouses). |`),

  h('Classic 1: the median without a median function', 'Classic 1: median function ke bina median'),
  ex('Median salary with window functions', 'Window functions se median salary', c`WITH ordered AS (
  SELECT salary,
         ROW_NUMBER() OVER (ORDER BY salary) AS rn,
         COUNT(*) OVER ()                    AS n
  FROM employees
)
SELECT AVG(salary) AS median_salary
FROM ordered
WHERE rn IN ((n + 1) / 2, (n + 2) / 2);`, 1,
    `- Number the sorted salaries 1…n. For odd n, \`(n+1)/2\` and \`(n+2)/2\` are the same middle row; for even n (here 12) they are the two middle rows 6 and 7 (integer division), and AVG of them is the median: (75000 + 88000) / 2 = **81500**.
- Interviewers ask this because many databases (MySQL, SQL Server before 2022) have no MEDIAN function. PostgreSQL: \`percentile_cont(0.5) WITHIN GROUP (ORDER BY salary)\`.`,
    `- Sorted salaries ko 1…n number do. Odd n ke liye \`(n+1)/2\` aur \`(n+2)/2\` same beech ki row hain; even n (yahan 12) ke liye wo beech ki do rows 6 aur 7 hain (integer division), aur unka AVG median hai: (75000 + 88000) / 2 = **81500**.
- Interviewers ye isliye poochhte hain kyunki kai databases (MySQL, 2022 se pehle SQL Server) mein MEDIAN function nahi. PostgreSQL: \`percentile_cont(0.5) WITHIN GROUP (ORDER BY salary)\`.`),
  h('Classic 2: login streaks (gaps and islands)', 'Classic 2: login streaks (gaps and islands)'),
  ex('Longest run of consecutive login days per user', 'Har user ke lagataar login dinon ka sabse lamba daur', c`WITH days AS (
  SELECT DISTINCT user_id, login_date FROM logins
),
grouped AS (
  SELECT user_id, login_date,
         julianday(login_date) - ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) AS grp
  FROM days
)
SELECT user_id, MAX(streak) AS longest_streak
FROM (SELECT user_id, grp, COUNT(*) AS streak FROM grouped GROUP BY user_id, grp)
GROUP BY user_id
ORDER BY longest_streak DESC, user_id;`, 5,
    `- Step 1 removes the duplicate login (user 5 twice on 2 March).
- Step 2: inside a run of consecutive dates, the date number and the row number both grow by 1, so their **difference is constant**: that difference labels the run ("island").
- Step 3 counts each island and keeps the longest per user: user 3 logged in 4 days in a row, user 1 had runs of 3 and 2. Apps use exactly this for "daily streaks".`,
    `- Kadam 1 dohraaya login hatata hai (user 5 do baar 2 March ko).
- Kadam 2: lagataar dates ke daur mein date number aur row number dono 1-1 badhte hain, isliye unka **fark sthir** rehta hai: wo fark daur ("island") ka label hai.
- Kadam 3 har island ginta hai aur har user ka sabse lamba rakhta hai: user 3 ne lagataar 4 din login kiya, user 1 ke daur 3 aur 2 ke the. Apps "daily streaks" ke liye bilkul yahi use karti hain.`),
  tip(`In a live interview: (1) ask clarifying questions (ties? NULLs? time zone?), (2) say your plan, (3) write the query in CTE steps, (4) test it mentally on a tiny example, including an edge case, (5) mention performance (indexes) if time allows.`,
    `Live interview mein: (1) saaf karne wale sawaal poochho (ties? NULLs? time zone?), (2) apna plan bolo, (3) query CTE kadmon mein likho, (4) chhote example par, edge case samet, mann mein test karo, (5) samay ho to performance (indexes) ka zikr karo.`),

  quiz(
    mcq('Which keeps duplicates and is faster?', 'Kaun duplicates rakhta hai aur tez hai?', ['UNION ALL', 'UNION', 'INTERSECT'], 0, 'UNION must sort/hash to remove duplicates.', 'UNION ko duplicates hataane ke liye sort/hash karna padta hai.'),
    mcq('Ties at 90, 90, 80: what does RANK give?', '90, 90, 80 par ties: RANK kya deta hai?', ['1, 1, 3', '1, 1, 2', '1, 2, 3'], 0, 'DENSE_RANK gives 1, 1, 2; ROW_NUMBER 1, 2, 3.', 'DENSE_RANK 1, 1, 2; ROW_NUMBER 1, 2, 3.'),
    mcq('COUNT(col) ignores…', 'COUNT(col) kya ignore karta hai?', ['NULL values', 'Duplicates', 'Zeros'], 0, 'COUNT(*) counts every row.', 'COUNT(*) har row ginta hai.'),
    mcq('How many clustered indexes can a table have?', 'Ek table ke kitne clustered indexes ho sakte hain?', ['One', 'One per column', 'Unlimited'], 0, 'The rows can be physically ordered only one way.', 'Rows sirf ek tarah se physically sorted ho sakti hain.'),
    mcq('A LEFT JOIN returns fewer rows than the left table when…', 'LEFT JOIN left table se kam rows kab lautata hai?', [['Never: it returns at least one row per left row (more if several match)', 'Kabhi nahi: har left row ke liye kam se kam ek row (kai match hon to zyada)'], ['When there are NULLs', 'Jab NULLs hon'], ['Always', 'Hamesha']], 0, 'Unless a WHERE on the right table removes them.', 'Jab tak right table par WHERE unhe na hata de.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT department FROM employees GROUP BY department HAVING AVG(salary) > 70000;", 2, 'Engineering (133750) and Marketing (74500). Sales averages exactly 70000, which is not greater.', 'Engineering (133750) aur Marketing (74500). Sales ka average bilkul 70000 hai, jo zyada nahi.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT COUNT(*) - COUNT(marks) FROM students;", 1, 'One student has NULL marks.', 'Ek student ke marks NULL hain.'),
    mcq('TRUNCATE differs from DELETE because it…', 'TRUNCATE DELETE se alag kyunki wo…', [['Empties the whole table quickly, cannot use WHERE, resets auto-increment', 'Poori table jaldi khaali karta hai, WHERE nahi le sakta, auto-increment reset karta hai'], ['Drops the table', 'Table drop karta hai'], ['Only works on views', 'Sirf views par chalta hai']], 0, 'DROP removes the structure too.', 'DROP dhaancha bhi hatata hai.'),
  ),

  h('Practice: classic interview queries', 'Practice: classic interview queries'),
  task('Find **duplicate contacts** by cleaned email (`lower(trim(email))`): show `email`, `copies` for emails appearing more than once.', 'Saaf email (`lower(trim(email))`) se **duplicate contacts** dhoondho: ek se zyada baar aane wale emails ka `email`, `copies`.', c`SELECT lower(trim(email)) AS email, COUNT(*) AS copies FROM contacts WHERE email IS NOT NULL GROUP BY lower(trim(email)) HAVING COUNT(*) > 1;`),
  task('**Delete** duplicate contacts keeping the **lowest id** per cleaned email (NULL emails stay), then show the remaining `id`s ordered.', 'Har saaf email ki **sabse chhoti id** rakhte hue duplicate contacts **delete** karo (NULL emails rahein), phir bachi `id` sorted.', c`DELETE FROM contacts WHERE email IS NOT NULL AND id NOT IN (SELECT MIN(id) FROM contacts WHERE email IS NOT NULL GROUP BY lower(trim(email))); SELECT id FROM contacts ORDER BY id;`),
  task('The **3rd highest distinct salary** among employees as `third_highest` (use DENSE_RANK).', 'Employees mein **teesri sabse badi distinct salary** `third_highest` ki tarah (DENSE_RANK use karo).', c`SELECT DISTINCT salary AS third_highest FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS r FROM employees) WHERE r = 3;`),
  task('Employees earning **more than their department\'s average**: `name`, `department`, `salary` ordered by department, salary DESC.', '**Apne department ke average se zyada** kamane wale employees: `name`, `department`, `salary` department, salary DESC se sorted.', c`SELECT name, department, salary FROM employees e WHERE salary > (SELECT AVG(salary) FROM employees x WHERE x.department = e.department) ORDER BY department, salary DESC;`),
  task('**Running total** of sales revenue by date: `sale_date`, `daily`, `running_total` (sum of daily totals so far), ordered by date, for dates in **January**.', 'Date ke hisaab se sales revenue ka **running total**: `sale_date`, `daily`, `running_total` (ab tak ke daily totals ka jod), date se sorted, **January** ki dates ke liye.', c`SELECT sale_date, SUM(amount) AS daily, SUM(SUM(amount)) OVER (ORDER BY sale_date) AS running_total FROM sales WHERE sale_date < '2026-02-01' GROUP BY sale_date ORDER BY sale_date;`),
  task('**Month-over-month growth**: `month`, `revenue`, `growth_pct` = (revenue − previous month) ÷ previous × 100 rounded to 1, ordered by month.', '**Month-over-month growth**: `month`, `revenue`, `growth_pct` = (revenue − pichhla mahina) ÷ pichhla × 100, 1 tak round, month se sorted.', c`WITH m AS (SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue FROM sales GROUP BY month) SELECT month, revenue, ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month), 1) AS growth_pct FROM m ORDER BY month;`),
  task('**Top 2 most expensive products in each category**: `category`, `name`, `price` ordered by category, price DESC.', '**Har category ke 2 sabse mehnge products**: `category`, `name`, `price` category, price DESC se sorted.', c`SELECT category, name, price FROM (SELECT category, name, price, ROW_NUMBER() OVER (PARTITION BY category ORDER BY price DESC) AS rn FROM products) WHERE rn <= 2 ORDER BY category, price DESC;`),
  task('Customers who ordered in **January 2026** but **not in February 2026** (`name`, ordered).', 'Jinhone **January 2026** mein order kiya lekin **February 2026 mein nahi** wo customers (`name`, sorted).', c`SELECT c.name FROM customers c WHERE c.id IN (SELECT customer_id FROM orders WHERE order_date LIKE '2026-01%') AND c.id NOT IN (SELECT customer_id FROM orders WHERE order_date LIKE '2026-02%') ORDER BY c.name;`),
  task('Each customer\'s **second most recent** order (by date, then id): `customer_id`, `order_id`, `order_date` ordered by customer_id. Customers with one order don\'t appear.', 'Har customer ka **doosra sabse naya** order (date, phir id se): `customer_id`, `order_id`, `order_date` customer_id se sorted. Ek order wale customers nahi aayenge.', c`SELECT customer_id, id AS order_id, order_date FROM (SELECT customer_id, id, order_date, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, id DESC) AS rn FROM orders) WHERE rn = 2 ORDER BY customer_id;`),
  task('**Pivot**: one row per region with revenue for Q1 (Jan–Mar) and Q2 (Apr–Jun) as `region`, `q1`, `q2`, ordered by region.', '**Pivot**: har region ki ek row, Q1 (Jan–Mar) aur Q2 (Apr–Jun) revenue ke saath `region`, `q1`, `q2`, region se sorted.', c`SELECT region, SUM(CASE WHEN sale_date < '2026-04-01' THEN amount ELSE 0 END) AS q1, SUM(CASE WHEN sale_date >= '2026-04-01' THEN amount ELSE 0 END) AS q2 FROM sales GROUP BY region ORDER BY region;`),
  task('Users who logged in on **3 or more consecutive days** at least once (`user_id`, ordered). Use the gaps-and-islands trick.', 'Jo users kam se kam ek baar **3 ya zyada lagataar din** login hue (`user_id`, sorted). Gaps-and-islands trick use karo.', c`WITH d AS (SELECT DISTINCT user_id, login_date FROM logins), g AS (SELECT user_id, julianday(login_date) - ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) AS grp FROM d) SELECT DISTINCT user_id FROM g GROUP BY user_id, grp HAVING COUNT(*) >= 3 ORDER BY user_id;`),
  task('Each region\'s **share of total revenue** in percent (rounded to 1): `region`, `share_pct` ordered by share_pct DESC.', 'Har region ka **kul revenue mein hissa** pratishat mein (1 tak round): `region`, `share_pct` share_pct DESC se sorted.', c`SELECT region, ROUND(100.0 * SUM(amount) / (SELECT SUM(amount) FROM sales), 1) AS share_pct FROM sales GROUP BY region ORDER BY share_pct DESC;`),
  task('**Median** student marks **without** `median()`: use ROW_NUMBER and COUNT over the non-NULL marks, as `median_marks`.', '`median()` ke **bina** students ke marks ka **median**: non-NULL marks par ROW_NUMBER aur COUNT, `median_marks` ki tarah.', c`WITH o AS (SELECT marks, ROW_NUMBER() OVER (ORDER BY marks) AS rn, COUNT(*) OVER () AS n FROM students WHERE marks IS NOT NULL) SELECT AVG(marks) AS median_marks FROM o WHERE rn IN ((n + 1) / 2, (n + 2) / 2);`),
  task('Every employee with their **manager\'s name** (NULL for top bosses): `employee`, `manager` ordered by employee.', 'Har employee aur unke **manager ka naam** (top bosses ke liye NULL): `employee`, `manager` employee se sorted.', c`SELECT e.name AS employee, m.name AS manager FROM employees e LEFT JOIN employees m ON m.id = e.manager_id ORDER BY employee;`),
  task('**Org depth** with a recursive CTE: each employee\'s `level` (top bosses = 1), shown as `name`, `level` ordered by level, name.', 'Recursive CTE se **org depth**: har employee ka `level` (top bosses = 1), `name`, `level` level, name se sorted.', c`WITH RECURSIVE org(id, name, level) AS (SELECT id, name, 1 FROM employees WHERE manager_id IS NULL UNION ALL SELECT e.id, e.name, org.level + 1 FROM employees e JOIN org ON e.manager_id = org.id) SELECT name, level FROM org ORDER BY level, name;`),
  task('**New customers per month**: count customers by the month of their **first** order: `month`, `new_customers` ordered by month.', '**Har mahine naye customers**: customers ko unke **pehle** order ke mahine se gino: `month`, `new_customers` month se sorted.', c`SELECT strftime('%Y-%m', first_order) AS month, COUNT(*) AS new_customers FROM (SELECT customer_id, MIN(order_date) AS first_order FROM orders GROUP BY customer_id) GROUP BY month ORDER BY month;`),
  task('**Missing invoice numbers**: create `invoices(no INTEGER)` with 101, 102, 104, 105, 108, then list the missing numbers between the min and max as `missing`.', '**Gayab invoice numbers**: 101, 102, 104, 105, 108 ke saath `invoices(no INTEGER)` banao, phir min aur max ke beech gayab numbers `missing` ki tarah.', c`CREATE TABLE invoices (no INTEGER); INSERT INTO invoices VALUES (101), (102), (104), (105), (108); WITH RECURSIVE r(n) AS (SELECT MIN(no) FROM invoices UNION ALL SELECT n + 1 FROM r WHERE n < (SELECT MAX(no) FROM invoices)) SELECT n AS missing FROM r WHERE n NOT IN (SELECT no FROM invoices) ORDER BY n;`),
  task('**Compare two tables**: which product ids appear in `orders` but **not** in a new table `shipped(product_id)` containing 1, 2, 3, 4? Use EXCEPT, ordered.', '**Do tables milao**: kaunsi product ids `orders` mein hain lekin 1, 2, 3, 4 wali nayi table `shipped(product_id)` mein **nahi**? EXCEPT use karo, sorted.', c`CREATE TABLE shipped (product_id INTEGER); INSERT INTO shipped VALUES (1), (2), (3), (4); SELECT product_id FROM orders EXCEPT SELECT product_id FROM shipped ORDER BY product_id;`),
  task('**Days between first and last order** for each customer with 2+ orders: `customer_id`, `days` ordered by days DESC, customer_id.', '2+ orders wale har customer ke **pehle aur aakhri order ke beech din**: `customer_id`, `days` days DESC, customer_id se sorted.', c`SELECT customer_id, CAST(julianday(MAX(order_date)) - julianday(MIN(order_date)) AS INTEGER) AS days FROM orders GROUP BY customer_id HAVING COUNT(*) >= 2 ORDER BY days DESC, customer_id;`),
  task('**Highest-paid employee per city**, ties included: `city`, `name`, `salary` ordered by city, name.', '**Har city ka sabse zyada paane wala employee**, ties samet: `city`, `name`, `salary` city, name se sorted.', c`SELECT city, name, salary FROM employees e WHERE salary = (SELECT MAX(salary) FROM employees x WHERE x.city = e.city) ORDER BY city, name;`),
);
