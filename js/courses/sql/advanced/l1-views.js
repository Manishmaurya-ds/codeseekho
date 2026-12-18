// SQL › Advanced › Views and materialized views. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('views', 'Views and materialized views', 'Views aur materialized views',
  p(`A **view** is a saved SELECT with a name. It stores **no data**: every time you query the view, the database runs its query on the current tables. You use it exactly like a table: \`SELECT … FROM my_view WHERE …\`, join it, group it.

Why companies use views everywhere:
- **Reuse**: a 20-line join that defines "active customer revenue" is written once, and every report, dashboard and analyst uses the same definition.
- **Simplicity**: analysts query \`v_order_details\` instead of remembering four joins.
- **Security**: a view can show only some columns or rows (no salary, only my region) and users are given access to the view, not the table.
- **Stability**: the tables underneath can be restructured while the view keeps the same columns, so apps don't break.

A **materialized view** (PostgreSQL, Oracle, Snowflake…) is different: it *does* store the query's result and must be **refreshed**, trading freshness for speed.`,
    `**View** naam wala save kiya SELECT hai. Wo **koi data nahi** rakhta: har baar view query karne par database uski query abhi ki tables par chalata hai. Use bilkul table ki tarah use karte ho: \`SELECT … FROM my_view WHERE …\`, join karo, group karo.

Companies har jagah views kyun use karti hain:
- **Dobara use**: "active customer revenue" tay karne wala 20 line ka join ek baar likha jaata hai, aur har report, dashboard aur analyst same definition use karta hai.
- **Saralta**: analysts chaar joins yaad rakhne ke bajaye \`v_order_details\` query karte hain.
- **Security**: view sirf kuch columns ya rows dikha sakta hai (salary nahi, sirf mera region) aur users ko table nahi, view ka access diya jaata hai.
- **Sthirta**: neeche ki tables ka dhaancha badal sakta hai jabki view same columns rakhta hai, isliye apps nahi tootte.

**Materialized view** (PostgreSQL, Oracle, Snowflake…) alag hai: wo query ka result *rakhta* hai aur use **refresh** karna padta hai, taazgi ke badle speed.`),

  h('CREATE VIEW', 'CREATE VIEW'),
  ex('A view over a join', 'Join par view', c`CREATE VIEW v_order_details AS
SELECT o.id        AS order_id,
       o.order_date,
       c.name      AS customer,
       c.city,
       p.name      AS product,
       p.category,
       o.quantity,
       o.quantity * p.price AS amount
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN products  p ON p.id = o.product_id;

SELECT customer, product, amount
FROM v_order_details
WHERE category = 'Electronics'
ORDER BY amount DESC;`, 4,
    `- The view hides the two joins and the calculation. The final SELECT reads like a simple one-table query: Electronics orders by amount.
- The WHERE and ORDER BY are applied to the view's result; the database merges them into the view's query and optimises the whole thing.`,
    `- View do joins aur calculation chhupa deta hai. Aakhri SELECT saadi ek-table query ki tarah padhta hai: amount ke hisaab se Electronics orders.
- WHERE aur ORDER BY view ke result par lagte hain; database unhe view ki query mein milakar poori cheez optimise karta hai.`),
  ex('Views always show current data', 'Views hamesha taaza data dikhate hain', c`CREATE VIEW v_low_stock AS
SELECT id, name, stock FROM products WHERE stock < 50;

SELECT * FROM v_low_stock;            -- before

UPDATE products SET stock = 100 WHERE id = 3;

SELECT * FROM v_low_stock;            -- after: the calculator has gone`, 4,
    `- Nothing is copied when the view is created. After the UPDATE, the scientific calculator (now 100 in stock) no longer appears: the view re-ran its query. The result shown is the last SELECT: 4 products.`,
    `- View banne par kuch copy nahi hota. UPDATE ke baad scientific calculator (ab stock 100) nahi dikhta: view ne apni query dobara chalayi. Dikha result aakhri SELECT ka hai: 4 products.`),
  ex('An aggregate view and a view on a view', 'Aggregate view aur view par view', c`CREATE VIEW v_dept_stats AS
SELECT department, COUNT(*) AS staff, AVG(salary) AS avg_salary, MAX(salary) AS top_salary
FROM employees
GROUP BY department;

CREATE VIEW v_big_depts AS
SELECT * FROM v_dept_stats WHERE staff >= 3;

SELECT * FROM v_big_depts ORDER BY staff DESC;`, 2,
    `- \`v_dept_stats\` is one row per department. \`v_big_depts\` is built **on top of** it: Engineering (4) and Sales (3). Layered views are how analytics teams build "bronze → silver → gold" models (tools like dbt are built around this idea).`,
    `- \`v_dept_stats\` har department ki ek row hai. \`v_big_depts\` uske **upar** bana hai: Engineering (4) aur Sales (3). Parat-dar-parat views se analytics teams "bronze → silver → gold" models banati hain (dbt jaise tools isi idea par bane hain).`),
  ex('Naming the columns of a view', 'View ke columns ko naam dena', c`CREATE VIEW v_city_list (customer_name, customer_city) AS
SELECT name, city FROM customers;

SELECT * FROM v_city_list WHERE customer_city LIKE 'K%';`, 2,
    `- The column list after the view name renames the columns, so the inner SELECT doesn't need aliases. Kochi and Kolkata match.`,
    `- View naam ke baad column list columns ka naam badalti hai, isliye andar ke SELECT ko aliases nahi chahiye. Kochi aur Kolkata match hote hain.`),

  h('Views for security and clean interfaces', 'Security aur saaf interface ke liye views'),
  ex('Hide sensitive columns', 'Sensitive columns chhupao', c`CREATE VIEW v_staff_directory AS
SELECT name, department, city
FROM employees;                     -- no salary, no manager_id

SELECT * FROM v_staff_directory WHERE department = 'Engineering' ORDER BY name;`, 4,
    `- In MySQL/PostgreSQL you would then \`GRANT SELECT ON v_staff_directory TO hr_intern;\` and give no access to \`employees\` itself: the intern can see the directory but never salaries.`,
    `- MySQL/PostgreSQL mein phir \`GRANT SELECT ON v_staff_directory TO hr_intern;\` karte aur khud \`employees\` ka koi access nahi dete: intern directory dekh sakta hai lekin salaries kabhi nahi.`),

  h('Changing and removing views', 'Views badalna aur hatana'),
  p(`- \`DROP VIEW [IF EXISTS] v;\` removes the view (the tables are untouched).
- To change a view in SQLite, drop and create it again. MySQL and PostgreSQL have \`CREATE OR REPLACE VIEW v AS …\` and \`ALTER VIEW\`.
- \`CREATE TEMP VIEW\` lives only for your connection.
- **Updating through a view**: in SQLite views are read-only (\`INSERT INTO v …\` gives "cannot modify v because it is a view") unless you add an \`INSTEAD OF\` trigger (triggers lesson). MySQL and PostgreSQL allow INSERT/UPDATE/DELETE on **simple** views (one table, no GROUP BY/DISTINCT/aggregates); \`WITH CHECK OPTION\` stops changes that would make a row disappear from the view.
- If a table used by a view is dropped or a column renamed badly, the view fails when queried. \`sqlite_master\` lists views with \`type = 'view'\`.`,
    `- \`DROP VIEW [IF EXISTS] v;\` view hatata hai (tables ko kuch nahi hota).
- SQLite mein view badalne ke liye drop karke dobara banao. MySQL aur PostgreSQL mein \`CREATE OR REPLACE VIEW v AS …\` aur \`ALTER VIEW\` hain.
- \`CREATE TEMP VIEW\` sirf aapke connection ke liye rehta hai.
- **View ke zariye update**: SQLite mein views read-only hain (\`INSERT INTO v …\` "cannot modify v because it is a view" deta hai) jab tak \`INSTEAD OF\` trigger na jodo (triggers lesson). MySQL aur PostgreSQL **saade** views (ek table, GROUP BY/DISTINCT/aggregates nahi) par INSERT/UPDATE/DELETE allow karte hain; \`WITH CHECK OPTION\` aise badlaav rokta hai jisse row view se gayab ho jaaye.
- View ki use ki table drop ho ya column ka naam galat badle, to query karne par view fail hota hai. \`sqlite_master\` views ko \`type = 'view'\` ke saath dikhata hai.`),
  ex('Replace a view and list views', 'View replace karo aur views ki list', c`CREATE VIEW v_top_products AS SELECT name, price FROM products ORDER BY price DESC LIMIT 3;
DROP VIEW v_top_products;
CREATE VIEW v_top_products AS SELECT name, price FROM products ORDER BY price DESC LIMIT 5;
CREATE VIEW v_cheap AS SELECT name FROM products WHERE price < 200;

SELECT name, type FROM sqlite_master WHERE type = 'view' ORDER BY name;`, 2,
    `- The first version showed 3 products; dropping and recreating it changes it to 5. \`sqlite_master\` now lists 2 views.`,
    `- Pehla version 3 products dikhata tha; drop karke dobara banane se 5 ho jaata hai. \`sqlite_master\` ab 2 views dikhata hai.`),
  other('MySQL / PostgreSQL view features', 'MySQL / PostgreSQL view features', c`CREATE OR REPLACE VIEW v_sales_north AS
SELECT * FROM sales WHERE region = 'North'
WITH CHECK OPTION;                           -- inserts through the view must be North

UPDATE v_sales_north SET amount = amount + 100 WHERE id = 1;   -- allowed: simple view
INSERT INTO v_sales_north (region, rep, amount) VALUES ('South', 'X', 10);   -- refused by CHECK OPTION

SHOW FULL TABLES WHERE Table_type = 'VIEW';  -- MySQL: list views
SHOW CREATE VIEW v_sales_north;`),

  h('Materialized views', 'Materialized views'),
  p(`A normal view re-runs its query every time. If that query scans 500 million rows, every dashboard refresh is slow and expensive. A **materialized view** runs the query once and **stores the result** like a table; you refresh it on a schedule (every hour, every night).

SQLite and MySQL don't have materialized views; teams build the same thing with a **summary table** that a scheduled job rebuilds (\`DELETE\` + \`INSERT … SELECT\`, or \`DROP\` + \`CREATE TABLE AS\`).`,
    `Normal view har baar apni query dobara chalata hai. Agar wo query 50 crore rows scan kare, to har dashboard refresh dheema aur mehnga hai. **Materialized view** query ek baar chalakar **result rakh leta** hai table ki tarah; use schedule par refresh karte ho (har ghante, har raat).

SQLite aur MySQL mein materialized views nahi; teams wahi cheez **summary table** se banati hain jise scheduled job dobara banata hai (\`DELETE\` + \`INSERT … SELECT\`, ya \`DROP\` + \`CREATE TABLE AS\`).`),
  other('PostgreSQL materialized view', 'PostgreSQL materialized view', c`CREATE MATERIALIZED VIEW mv_monthly_revenue AS
SELECT date_trunc('month', sale_date) AS month, region, SUM(amount) AS revenue
FROM sales
GROUP BY 1, 2;

CREATE UNIQUE INDEX ON mv_monthly_revenue (month, region);
REFRESH MATERIALIZED VIEW CONCURRENTLY mv_monthly_revenue;   -- readers aren't blocked`),
  ex('A "materialized view" as a summary table in SQLite', 'SQLite mein summary table ki tarah "materialized view"', c`CREATE TABLE mv_region_revenue AS
SELECT region, SUM(amount) AS revenue, COUNT(*) AS sales FROM sales GROUP BY region;

-- new data arrives…
INSERT INTO sales (region, rep, product, amount, sale_date) VALUES ('East', 'Arjun', 'Laptop', 70000, '2026-07-01');

-- the nightly refresh
DELETE FROM mv_region_revenue;
INSERT INTO mv_region_revenue
SELECT region, SUM(amount), COUNT(*) FROM sales GROUP BY region;

SELECT * FROM mv_region_revenue ORDER BY revenue DESC;`, 4,
    `- Between the INSERT and the refresh, the summary would show **old** numbers: that staleness is the price of speed. After the refresh, East includes the new 70000 sale.
- Dashboards read this tiny 4-row table instead of scanning every sale.`,
    `- INSERT aur refresh ke beech summary **purane** numbers dikhati: speed ki keemat ye baasi-pan hai. Refresh ke baad East mein nayi 70000 ki sale shaamil hai.
- Dashboards har sale scan karne ke bajaye ye chhoti 4-row table padhte hain.`),
  tip(`Name views clearly (\`v_\` or \`vw_\` prefix, or a separate \`reporting\` schema), avoid \`SELECT *\` inside views (new table columns can silently change them), and avoid ORDER BY inside views except with LIMIT: sort in the query that uses the view.`,
    `Views ke naam saaf rakho (\`v_\` ya \`vw_\` prefix, ya alag \`reporting\` schema), views ke andar \`SELECT *\` se bacho (nayi table columns chup-chaap unhe badal sakti hain), aur LIMIT ke siva views ke andar ORDER BY se bacho: view use karne wali query mein sort karo.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "CREATE VIEW v AS SELECT * FROM students WHERE marks >= 90; UPDATE students SET marks = 95 WHERE id = 1; SELECT COUNT(*) FROM v;", 4, 'Aarav (now 95) joins the 3 who already had 90+: the view always uses current data.', 'Aarav (ab 95) pehle se 90+ wale 3 mein judta hai: view hamesha taaza data use karta hai.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "CREATE VIEW v AS SELECT department, COUNT(*) AS n FROM employees GROUP BY department; SELECT * FROM v WHERE n = 2;", 2, 'HR and Marketing.', 'HR aur Marketing.'),
    valq('What does this return?', 'Ye kya lautata hai?', "CREATE VIEW v1 AS SELECT * FROM products WHERE category = 'Stationery'; CREATE VIEW v2 AS SELECT * FROM v1 WHERE price > 100; SELECT COUNT(*) FROM v2;", 2, 'Gel pen pack and geometry box.', 'Gel pen pack aur geometry box.'),
    mcq('How much data does a normal view store?', 'Normal view kitna data rakhta hai?', [['None, only the query', 'Kuch nahi, sirf query'], ['A full copy', 'Poori copy'], ['The first 100 rows', 'Pehli 100 rows']], 0, 'It runs the query each time.', 'Har baar query chalata hai.'),
    mcq('What does a materialized view trade?', 'Materialized view kya badalta hai?', [['Freshness for speed', 'Speed ke badle taazgi'], ['Security for speed', 'Speed ke badle security'], ['Nothing', 'Kuch nahi']], 0, 'Stored results are fast but must be refreshed.', 'Rakhe results tez hain lekin refresh chahiye.'),
    mcq('Why give users a view instead of the table?', 'Users ko table ke bajaye view kyun do?', [['To hide columns/rows they must not see', 'Jo columns/rows unhe nahi dekhne wo chhupane'], ['Views are always faster', 'Views hamesha tez'], ['Tables can\'t be queried', 'Tables query nahi hoti']], 0, 'GRANT on the view, not the table.', 'View par GRANT, table par nahi.'),
    mcq('In SQLite, `INSERT INTO some_view …` …', 'SQLite mein `INSERT INTO some_view …` …', [['fails unless an INSTEAD OF trigger exists', 'INSTEAD OF trigger na ho to fail'], ['inserts into the base table', 'base table mein insert'], ['creates a table', 'table banata hai']], 0, 'SQLite views are read-only by default.', 'SQLite views default read-only hain.'),
    mcq('How do you change a view in SQLite?', 'SQLite mein view kaise badalte ho?', [['DROP VIEW then CREATE VIEW', 'DROP VIEW phir CREATE VIEW'], ['ALTER VIEW', 'ALTER VIEW'], ['UPDATE VIEW', 'UPDATE VIEW']], 0, 'MySQL/PostgreSQL also have CREATE OR REPLACE VIEW.', 'MySQL/PostgreSQL mein CREATE OR REPLACE VIEW bhi hai.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Create a view `v_delhi_students` with `name`, `marks` of students from Delhi, then select everything from it ordered by name.', 'Delhi ke students ke `name`, `marks` wala view `v_delhi_students` banao, phir usse sab kuch name se sorted.', c`CREATE VIEW v_delhi_students AS SELECT name, marks FROM students WHERE city = 'Delhi'; SELECT * FROM v_delhi_students ORDER BY name;`, c`CREATE VIEW v_delhi_students AS
SELECT `),
  task('Create `v_expensive` (products with price **above 800**: `name`, `price`) and show how many rows it has `n`.', '`v_expensive` banao (**800 se zyada** price wale products: `name`, `price`) aur uski rows `n`.', c`CREATE VIEW v_expensive AS SELECT name, price FROM products WHERE price > 800; SELECT COUNT(*) AS n FROM v_expensive;`),
  task('Create `v_order_details` (order id `order_id`, customer `customer`, product `product`, `amount` = quantity × price) and show the **3 biggest** orders by amount (ties by order_id).', '`v_order_details` banao (order id `order_id`, customer `customer`, product `product`, `amount` = quantity × price) aur amount se **3 sabse bade** orders (barabari mein order_id).', c`CREATE VIEW v_order_details AS SELECT o.id AS order_id, c.name AS customer, p.name AS product, o.quantity * p.price AS amount FROM orders o JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id; SELECT * FROM v_order_details ORDER BY amount DESC, order_id LIMIT 3;`),
  task('Using the same view, show each customer\'s total `spend`, ordered by spend DESC.', 'Wahi view use karke har customer ka kul `spend`, spend DESC se sorted.', c`CREATE VIEW v_order_details AS SELECT o.id AS order_id, c.name AS customer, p.name AS product, o.quantity * p.price AS amount FROM orders o JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id; SELECT customer, SUM(amount) AS spend FROM v_order_details GROUP BY customer ORDER BY spend DESC;`),
  task('Create `v_dept_stats` (`department`, `staff`, `avg_salary`) and show departments whose avg salary is **above 70000**, ordered by avg_salary DESC.', '`v_dept_stats` (`department`, `staff`, `avg_salary`) banao aur **70000 se zyada** avg salary wale departments, avg_salary DESC se.', c`CREATE VIEW v_dept_stats AS SELECT department, COUNT(*) AS staff, AVG(salary) AS avg_salary FROM employees GROUP BY department; SELECT * FROM v_dept_stats WHERE avg_salary > 70000 ORDER BY avg_salary DESC;`),
  task('Create `v_staff_directory` without salary (`name`, `department`, `city`) and list the people in **Bengaluru** ordered by name.', 'Salary ke bina `v_staff_directory` (`name`, `department`, `city`) banao aur **Bengaluru** ke log name se sorted.', c`CREATE VIEW v_staff_directory AS SELECT name, department, city FROM employees; SELECT name FROM v_staff_directory WHERE city = 'Bengaluru' ORDER BY name;`),
  task('Create `v_low_stock` (stock **< 50**), then restock the **desk lamp** (id 8) to 80, and show the view\'s `name`s ordered by name.', '`v_low_stock` (stock **< 50**) banao, phir **desk lamp** (id 8) ka stock 80 karo, aur view ke `name` name se sorted.', c`CREATE VIEW v_low_stock AS SELECT id, name, stock FROM products WHERE stock < 50; UPDATE products SET stock = 80 WHERE id = 8; SELECT name FROM v_low_stock ORDER BY name;`),
  task('Create `v_region_month` with `region`, `month` (`strftime(\'%Y-%m\', sale_date)`) and `revenue`, then show North\'s rows ordered by month.', '`region`, `month` (`strftime(\'%Y-%m\', sale_date)`) aur `revenue` wala `v_region_month` banao, phir North ki rows month se sorted.', c`CREATE VIEW v_region_month AS SELECT region, strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue FROM sales GROUP BY region, month; SELECT * FROM v_region_month WHERE region = 'North' ORDER BY month;`),
  task('Build a view on a view: `v_scores` (student name `name`, `subject`, `score` from exam_scores + students), then `v_toppers` = rows with score **≥ 90**; show v_toppers ordered by score DESC, name.', 'View par view banao: `v_scores` (exam_scores + students se student `name`, `subject`, `score`), phir `v_toppers` = score **≥ 90** wali rows; v_toppers score DESC, name se sorted.', c`CREATE VIEW v_scores AS SELECT s.name, x.subject, x.score FROM exam_scores x JOIN students s ON s.id = x.student_id; CREATE VIEW v_toppers AS SELECT * FROM v_scores WHERE score >= 90; SELECT * FROM v_toppers ORDER BY score DESC, name;`),
  task('Create `v_customer_spend (customer, spend)` using a **column list** after the view name, and show the customer with the **smallest** spend.', 'View naam ke baad **column list** ke saath `v_customer_spend (customer, spend)` banao, aur **sabse kam** spend wala customer.', c`CREATE VIEW v_customer_spend (customer, spend) AS SELECT c.name, SUM(o.quantity * p.price) FROM orders o JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id GROUP BY c.id, c.name; SELECT * FROM v_customer_spend ORDER BY spend LIMIT 1;`),
  task('Create `v_unpaid_orders` (orders with **no payment**: `id`, `customer_id`) and show its rows ordered by id.', '`v_unpaid_orders` banao (**bina payment** wale orders: `id`, `customer_id`) aur uski rows id se sorted.', c`CREATE VIEW v_unpaid_orders AS SELECT id, customer_id FROM orders o WHERE NOT EXISTS (SELECT 1 FROM payments p WHERE p.order_id = o.id); SELECT * FROM v_unpaid_orders ORDER BY id;`),
  task('Create `v_balances` with each account\'s balance (`account`, `balance` = deposits − withdrawals) and show accounts with balance **above 2000**.', 'Har account ke balance (`account`, `balance` = deposits − withdrawals) wala `v_balances` banao aur **2000 se zyada** balance wale accounts.', c`CREATE VIEW v_balances AS SELECT account, SUM(CASE WHEN txn_type = 'deposit' THEN amount ELSE -amount END) AS balance FROM transactions GROUP BY account; SELECT * FROM v_balances WHERE balance > 2000 ORDER BY account;`),
  task('Create `v_rep_rank` with `rep`, `revenue` and `RANK() OVER (ORDER BY revenue DESC) AS rnk`, then show the top 3 by rnk (ties by rep).', '`rep`, `revenue` aur `RANK() OVER (ORDER BY revenue DESC) AS rnk` wala `v_rep_rank` banao, phir rnk se top 3 (barabari mein rep).', c`CREATE VIEW v_rep_rank AS SELECT rep, SUM(amount) AS revenue, RANK() OVER (ORDER BY SUM(amount) DESC) AS rnk FROM sales GROUP BY rep; SELECT * FROM v_rep_rank ORDER BY rnk, rep LIMIT 3;`),
  task('Create `v_clean_contacts` with `id`, cleaned name `proper(lower(trim(full_name)))` as `full_name`, and `lower(trim(email))` as `email`; show rows with a non-NULL email ordered by id.', '`id`, saaf naam `proper(lower(trim(full_name)))` `full_name` ki tarah, aur `lower(trim(email))` `email` ki tarah wala `v_clean_contacts` banao; non-NULL email wali rows id se sorted.', c`CREATE VIEW v_clean_contacts AS SELECT id, proper(lower(trim(full_name))) AS full_name, lower(trim(email)) AS email FROM contacts; SELECT * FROM v_clean_contacts WHERE email IS NOT NULL ORDER BY id;`),
  task('Create `v_cheap` (price < 200), **drop it**, recreate it as price **< 400**, and show its `name`s ordered by price.', '`v_cheap` (price < 200) banao, **drop karo**, price **< 400** ke saath dobara banao, aur uske `name` price se sorted.', c`CREATE VIEW v_cheap AS SELECT name, price FROM products WHERE price < 200; DROP VIEW v_cheap; CREATE VIEW v_cheap AS SELECT name, price FROM products WHERE price < 400; SELECT name FROM v_cheap ORDER BY price;`),
  task('Create views `v_a` and `v_b` (any simple SELECT), then list all view names from `sqlite_master` ordered.', 'Views `v_a` aur `v_b` banao (koi bhi saada SELECT), phir `sqlite_master` se saare view naam sorted.', c`CREATE VIEW v_a AS SELECT 1 AS x; CREATE VIEW v_b AS SELECT 2 AS y; SELECT name FROM sqlite_master WHERE type = 'view' ORDER BY name;`),
  task('Create a **temp view** `tv_recent_logins` of logins on or after 2026-03-05 and show the number of distinct users `users`.', '2026-03-05 ya baad ke logins ka **temp view** `tv_recent_logins` banao aur distinct users ki ginti `users`.', c`CREATE TEMP VIEW tv_recent_logins AS SELECT * FROM logins WHERE login_date >= '2026-03-05'; SELECT COUNT(DISTINCT user_id) AS users FROM tv_recent_logins;`),
  task('Make a "materialized" summary table `mv_category_stock` (`category`, `units` = SUM stock), then sell 100 notebooks (`UPDATE products SET stock = stock - 100 WHERE id = 1`), **refresh** it (DELETE + INSERT … SELECT) and show it ordered by category.', '"Materialized" summary table `mv_category_stock` (`category`, `units` = SUM stock) banao, phir 100 notebooks becho (`UPDATE products SET stock = stock - 100 WHERE id = 1`), use **refresh** karo (DELETE + INSERT … SELECT) aur category se sorted dikhao.', c`CREATE TABLE mv_category_stock AS SELECT category, SUM(stock) AS units FROM products GROUP BY category; UPDATE products SET stock = stock - 100 WHERE id = 1; DELETE FROM mv_category_stock; INSERT INTO mv_category_stock SELECT category, SUM(stock) FROM products GROUP BY category; SELECT * FROM mv_category_stock ORDER BY category;`),
  task('Show the difference between a view and a summary table: create view `v_total` and table `t_total` both as `SELECT SUM(amount) AS total FROM payments`, then delete payment 1 and show `(SELECT total FROM v_total) AS view_total, (SELECT total FROM t_total) AS table_total`.', 'View aur summary table ka fark dikhao: view `v_total` aur table `t_total` dono `SELECT SUM(amount) AS total FROM payments` se banao, phir payment 1 delete karo aur `(SELECT total FROM v_total) AS view_total, (SELECT total FROM t_total) AS table_total` dikhao.', c`CREATE VIEW v_total AS SELECT SUM(amount) AS total FROM payments; CREATE TABLE t_total AS SELECT SUM(amount) AS total FROM payments; DELETE FROM payments WHERE id = 1; SELECT (SELECT total FROM v_total) AS view_total, (SELECT total FROM t_total) AS table_total;`),
  task('Create `v_weather_stats` with `city`, `MIN`, `MAX` and rounded `AVG` temperature (`min_t`, `max_t`, `avg_t`), and show it ordered by city.', '`city`, temperature ke `MIN`, `MAX` aur rounded `AVG` (`min_t`, `max_t`, `avg_t`) wala `v_weather_stats` banao, city se sorted.', c`CREATE VIEW v_weather_stats AS SELECT city, MIN(temperature) AS min_t, MAX(temperature) AS max_t, ROUND(AVG(temperature), 1) AS avg_t FROM weather GROUP BY city; SELECT * FROM v_weather_stats ORDER BY city;`),
);
