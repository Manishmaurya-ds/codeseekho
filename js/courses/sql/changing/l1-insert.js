// SQL › Changing data › INSERT in depth. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('modify', 'INSERT: adding rows', 'INSERT: rows jodna',
  p(`Until now every query only **read** data. The **DML** commands change it: \`INSERT\` adds rows, \`UPDATE\` changes them, \`DELETE\` removes them. Every sign-up form, every order placed in an app, every sensor reading arrives in a database through an \`INSERT\`.

This lesson covers all the forms of \`INSERT\`: one row, several rows, naming the columns, defaults and NULLs, auto-generated ids, copying rows from a query (\`INSERT … SELECT\`), and the errors you'll meet when a row breaks a rule. Every example changes the practice copy and then runs a \`SELECT\` so you can see the result; the next run starts fresh again.`,
    `Ab tak har query sirf data **padhti** thi. **DML** commands use badalte hain: \`INSERT\` rows jodta hai, \`UPDATE\` badalta hai, \`DELETE\` hatata hai. Har sign-up form, app mein diya har order, har sensor reading database mein \`INSERT\` se hi aata hai.

Ye lesson \`INSERT\` ke saare roop sikhata hai: ek row, kai rows, columns ke naam dena, defaults aur NULLs, apne aap bani ids, query se rows copy karna (\`INSERT … SELECT\`), aur jab row kisi niyam ko tode tab aane wale errors. Har example practice copy badalta hai aur phir \`SELECT\` chalata hai taaki result dikhe; agla run phir fresh shuru hota hai.`),

  h('INSERT one row', 'Ek row INSERT'),
  p(`\`\`\`sql
INSERT INTO table_name (column1, column2, …)
VALUES (value1, value2, …);
\`\`\`

- **Name the columns.** Values are matched to columns **by position** in your list, so the list makes the statement clear and keeps working if someone later adds or reorders columns.
- Columns you leave out get their **DEFAULT** value, or **NULL** if there is no default.
- An \`INTEGER PRIMARY KEY\` column (\`id\`) you leave out gets the **next number automatically** (MySQL: \`AUTO_INCREMENT\`; PostgreSQL: \`SERIAL\` / \`IDENTITY\`).`,
    `\`\`\`sql
INSERT INTO table_name (column1, column2, …)
VALUES (value1, value2, …);
\`\`\`

- **Columns ke naam likho.** Values aapki list mein **position** se columns se milti hain, isliye list statement ko saaf banati hai aur baad mein koi columns jode ya kram badle tab bhi chalti hai.
- Jo columns chhod do unhe unki **DEFAULT** value milti hai, ya default na ho to **NULL**.
- Chhoda gaya \`INTEGER PRIMARY KEY\` column (\`id\`) **agla number apne aap** paata hai (MySQL: \`AUTO_INCREMENT\`; PostgreSQL: \`SERIAL\` / \`IDENTITY\`).`),
  ex('Add a new student', 'Naya student jodo', c`INSERT INTO students (name, city, age, course, marks)
VALUES ('Manish Kumar', 'Prayagraj', 20, 'Data Science', 94);

SELECT * FROM students WHERE name = 'Manish Kumar';`, 1,
    `- 5 values for the 5 named columns. \`id\` was not given, so the database chose the next one: **13**.`,
    `- 5 named columns ke liye 5 values. \`id\` nahi diya, isliye database ne agla chuna: **13**.`),
  ex('Leaving columns out', 'Columns chhodna', c`INSERT INTO products (name, category, price)
VALUES ('Sticky notes', 'Stationery', 45);

SELECT * FROM products ORDER BY id DESC LIMIT 1;`, 1,
    `- \`stock\` wasn't listed and has no default, so it is **NULL**; the new id is 11. If the table had \`stock INTEGER DEFAULT 0\`, it would be 0.`,
    `- \`stock\` list mein nahi tha aur uska default nahi, isliye **NULL**; nayi id 11. Agar table mein \`stock INTEGER DEFAULT 0\` hota, to 0 hota.`),
  ex('The id of the row you just inserted', 'Abhi daali row ki id', c`INSERT INTO customers (name, city, joined_on)
VALUES ('Anjali Rawat', 'Dehradun', '2026-06-01');

SELECT last_insert_rowid() AS new_id;`, 1,
    `- \`last_insert_rowid()\` returns 7, the id just created, which an app needs right away (for example to insert the customer's first order). MySQL: \`LAST_INSERT_ID()\`; PostgreSQL: \`INSERT … RETURNING id\` (next-but-one lesson).`,
    `- \`last_insert_rowid()\` 7 lautata hai, abhi bani id, jo app ko turant chahiye (jaise customer ka pehla order daalne ke liye). MySQL: \`LAST_INSERT_ID()\`; PostgreSQL: \`INSERT … RETURNING id\` (aage ka lesson).`),

  h('INSERT several rows at once', 'Ek saath kai rows INSERT'),
  p(`Put several value lists after \`VALUES\`, separated by commas. One statement with 1000 rows is **much faster** than 1000 separate INSERTs (fewer round trips, one transaction), which is how bulk imports and ETL jobs load data.`,
    `\`VALUES\` ke baad kai value lists commas se alag likho. 1000 rows wala ek statement 1000 alag INSERTs se **bahut tez** hai (kam round trips, ek transaction), bulk imports aur ETL jobs isi tarah data load karte hain.`),
  ex('Three courses in one statement', 'Ek statement mein teen courses', c`INSERT INTO courses (title, fee, duration_weeks) VALUES
  ('Excel for Business', 999, 3),
  ('Power BI Dashboards', 1999, 5),
  ('Statistics Basics', 0, 4);

SELECT id, title, fee FROM courses ORDER BY id;`, 8,
    `- 3 rows added in one go; they get ids 6, 7, 8 → the table now has **8 rows**.`,
    `- Ek baar mein 3 rows judi; unhe ids 6, 7, 8 milti hain → table mein ab **8 rows**.`),

  h('INSERT … SELECT: copying rows from a query', 'INSERT … SELECT: query se rows copy karna'),
  p(`Instead of \`VALUES\`, any **SELECT** can supply the rows: \`INSERT INTO target (cols) SELECT … FROM source WHERE …\`. Use it to archive old records, fill a summary table, or copy data between tables. The SELECT's columns must line up with the target's column list.`,
    `\`VALUES\` ki jagah koi bhi **SELECT** rows de sakta hai: \`INSERT INTO target (cols) SELECT … FROM source WHERE …\`. Isse purane records archive karo, summary table bharo, ya tables ke beech data copy karo. SELECT ke columns target ki column list se line mein hone chahiye.`),
  ex('Archive January orders', 'January ke orders archive karo', c`CREATE TABLE orders_archive (id INTEGER, customer_id INTEGER, quantity INTEGER, order_date TEXT);

INSERT INTO orders_archive (id, customer_id, quantity, order_date)
SELECT id, customer_id, quantity, order_date
FROM orders
WHERE order_date < '2026-02-01';

SELECT * FROM orders_archive;`, 3,
    `- The SELECT finds orders 1, 2 and 3; INSERT copies them into the new table → **3 rows**. (CREATE TABLE is covered in the design section.)`,
    `- SELECT orders 1, 2 aur 3 dhoondhta hai; INSERT unhe nayi table mein copy karta hai → **3 rows**. (CREATE TABLE design section mein.)`),
  ex('Fill a summary table', 'Summary table bharo', c`CREATE TABLE region_totals (region TEXT, revenue INTEGER);

INSERT INTO region_totals (region, revenue)
SELECT region, SUM(amount) FROM sales GROUP BY region;

SELECT * FROM region_totals ORDER BY revenue DESC;`, 4,
    `- Pre-computed summary tables make dashboards fast: they read 4 rows instead of summing all sales every time.`,
    `- Pehle se nikali summary tables dashboards ko tez banati hain: har baar saari sales jodne ke bajaye 4 rows padhte hain.`),

  h('When an INSERT is refused', 'Jab INSERT mana ho'),
  p(`Constraints protect the data. An insert that breaks one fails with an error and **nothing** is inserted:

- **NOT NULL**: \`INSERT INTO students (city) VALUES ('Delhi')\` → "NOT NULL constraint failed: students.name".
- **UNIQUE / PRIMARY KEY**: inserting \`id = 1\` into customers again → "UNIQUE constraint failed: customers.id".
- **CHECK** and **FOREIGN KEY** rules (design section) work the same way.

Read the error message: it names the table and column. The upsert lesson shows how to say "insert, but if it already exists, do this instead".`,
    `Constraints data ko bachate hain. Unhe todne wala insert error ke saath fail hota hai aur **kuch bhi** nahi judta:

- **NOT NULL**: \`INSERT INTO students (city) VALUES ('Delhi')\` → "NOT NULL constraint failed: students.name".
- **UNIQUE / PRIMARY KEY**: customers mein phir se \`id = 1\` daalna → "UNIQUE constraint failed: customers.id".
- **CHECK** aur **FOREIGN KEY** niyam (design section) bhi aise hi kaam karte hain.

Error message padho: wo table aur column ka naam batata hai. Upsert lesson dikhata hai ki "insert karo, lekin pehle se ho to ye karo" kaise kehte hain.`),
  other('These fail', 'Ye fail hote hain', c`INSERT INTO students (city) VALUES ('Delhi');                 -- NOT NULL constraint failed: students.name
INSERT INTO customers (id, name) VALUES (1, 'Duplicate');      -- UNIQUE constraint failed: customers.id
INSERT INTO products (name, price) VALUES ('Pen', 10, 'extra'); -- 3 values for 2 columns`),
  warn(`\`INSERT INTO t VALUES (…)\` **without** a column list depends on the exact column order of the table and must give a value for every column. It breaks as soon as the table changes. Always list the columns in saved code.`,
    `Column list ke **bina** \`INSERT INTO t VALUES (…)\` table ke columns ke bilkul kram par depend karta hai aur har column ki value maangta hai. Table badalte hi toot jaata hai. Saved code mein hamesha columns list karo.`),
  other('INSERT in other databases', 'Doosre databases mein INSERT', c`-- MySQL: auto ids and the last id
CREATE TABLE t (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(50));
INSERT INTO t (name) VALUES ('a'), ('b');
SELECT LAST_INSERT_ID();
-- PostgreSQL: get the new id back immediately
INSERT INTO customers (name, city) VALUES ('Anjali', 'Dehradun') RETURNING id;`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "INSERT INTO departments (name, budget, location) VALUES ('Design', 700000, 'Pune'); SELECT COUNT(*) FROM departments;", 8, 'There were 7 departments.', '7 departments the.'),
    valq('What does this return?', 'Ye kya lautata hai?', "INSERT INTO products (name, price) VALUES ('Eraser', 10); SELECT category IS NULL FROM products WHERE name = 'Eraser';", 1, 'category was not given and has no default: NULL.', 'category nahi diya aur default nahi: NULL.'),
    valq('What does this return?', 'Ye kya lautata hai?', "INSERT INTO orders (customer_id, product_id, quantity, order_date) VALUES (2, 6, 4, '2026-06-01'); SELECT MAX(id) FROM orders;", 13, 'The next id after 12.', '12 ke baad agli id.'),
    valq('What does this return?', 'Ye kya lautata hai?', "INSERT INTO weather (city, record_date, temperature) SELECT city, '2026-03-08', MAX(temperature) FROM weather GROUP BY city; SELECT COUNT(*) FROM weather;", 16, 'INSERT … SELECT added one row per city (2).', 'INSERT … SELECT ne har city ki ek row (2) jodi.'),
    mcq('Why name the columns in an INSERT?', 'INSERT mein columns ke naam kyun likhein?', [['Values match by position; the list keeps it correct if the table changes', 'Values position se milti hain; table badle tab bhi list sahi rakhti hai'], ['It is required by SQL', 'SQL ko zaroori hai'], ['It makes it faster', 'Tez hota hai']], 0, 'Without a list you must give every column in table order.', 'List ke bina table ke kram mein har column dena padta hai.'),
    mcq('What does a column left out of an INSERT get?', 'INSERT mein chhoda gaya column kya paata hai?', [['Its DEFAULT, or NULL', 'Uska DEFAULT, ya NULL'], ['0', '0'], ['An error always', 'Hamesha error']], 0, 'Unless it is NOT NULL without a default: then the insert fails.', 'Jab tak wo bina default NOT NULL na ho: tab insert fail hota hai.'),
    mcq('Which is fastest for loading 1000 rows?', '1000 rows load karne ke liye sabse tez?', [['One INSERT with 1000 value lists', '1000 value lists wala ek INSERT'], ['1000 separate INSERTs', '1000 alag INSERTs']], 0, 'Fewer statements and one transaction.', 'Kam statements aur ek transaction.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Insert a customer **Arjun Mehta** from **Indore** who joined **2026-06-10**, then show all customers ordered by `id`.', 'Customer **Arjun Mehta** (**Indore**, joined **2026-06-10**) insert karo, phir saare customers `id` se sorted dikhao.', c`INSERT INTO customers (name, city, joined_on) VALUES ('Arjun Mehta', 'Indore', '2026-06-10'); SELECT * FROM customers ORDER BY id;`, c`INSERT INTO customers (name, city, joined_on)
VALUES (`),
  task('Insert a product **Highlighter set** (Stationery, price 85, stock 200), then show `name`, `price`, `stock` of Stationery products ordered by price.', 'Product **Highlighter set** (Stationery, price 85, stock 200) insert karo, phir Stationery products ka `name`, `price`, `stock` price se sorted.', c`INSERT INTO products (name, category, price, stock) VALUES ('Highlighter set', 'Stationery', 85, 200); SELECT name, price, stock FROM products WHERE category = 'Stationery' ORDER BY price;`),
  task('Insert an employee **Ritika Bansal**, Marketing, salary 72000, city Mumbai, joined 2026-05-01, manager 9; then show `name`, `manager_id` of Marketing employees ordered by name.', 'Employee **Ritika Bansal**, Marketing, salary 72000, city Mumbai, joined 2026-05-01, manager 9 insert karo; phir Marketing employees ka `name`, `manager_id` naam se sorted.', c`INSERT INTO employees (name, department, salary, city, joined_on, manager_id) VALUES ('Ritika Bansal', 'Marketing', 72000, 'Mumbai', '2026-05-01', 9); SELECT name, manager_id FROM employees WHERE department = 'Marketing' ORDER BY name;`),
  task('Insert **two** departments in one statement: **Design** (budget 700000, Pune) and **Research** (budget 2500000, Bengaluru); then show all department `name`s ordered by name.', 'Ek statement mein **do** departments insert karo: **Design** (budget 700000, Pune) aur **Research** (budget 2500000, Bengaluru); phir saare department `name` naam se sorted.', c`INSERT INTO departments (name, budget, location) VALUES ('Design', 700000, 'Pune'), ('Research', 2500000, 'Bengaluru'); SELECT name FROM departments ORDER BY name;`),
  task('Insert three logins for user **6** on 2026-03-06, 2026-03-07 and 2026-03-08 in one statement, then show `user_id`, `login_date` for user 6 ordered by date.', 'User **6** ke liye 2026-03-06, 2026-03-07 aur 2026-03-08 ke teen logins ek statement mein insert karo, phir user 6 ke `user_id`, `login_date` date se sorted.', c`INSERT INTO logins (user_id, login_date) VALUES (6, '2026-03-06'), (6, '2026-03-07'), (6, '2026-03-08'); SELECT user_id, login_date FROM logins WHERE user_id = 6 ORDER BY login_date;`),
  task('Insert a student **Kavita Rao** with only `name` and `course` (\'Web Development\'), then show her `name`, `city`, `marks` (the missing values appear as NULL).', 'Student **Kavita Rao** sirf `name` aur `course` (\'Web Development\') ke saath insert karo, phir uska `name`, `city`, `marks` (missing values NULL dikhengi).', c`INSERT INTO students (name, course) VALUES ('Kavita Rao', 'Web Development'); SELECT name, city, marks FROM students WHERE name = 'Kavita Rao';`),
  task('Insert a new order (customer 6, product 3, quantity 1, 2026-06-02) and show `last_insert_rowid()` as `new_id`.', 'Naya order (customer 6, product 3, quantity 1, 2026-06-02) insert karo aur `last_insert_rowid()` `new_id` ki tarah dikhao.', c`INSERT INTO orders (customer_id, product_id, quantity, order_date) VALUES (6, 3, 1, '2026-06-02'); SELECT last_insert_rowid() AS new_id;`),
  task('Insert a **payment** of 120 by UPI on 2026-05-24 for order **12**, then show order 12\'s total paid `paid`.', 'Order **12** ke liye 2026-05-24 ko UPI se 120 ka **payment** insert karo, phir order 12 ka kul paid `paid`.', c`INSERT INTO payments (order_id, amount, method, paid_on) VALUES (12, 120, 'UPI', '2026-05-24'); SELECT SUM(amount) AS paid FROM payments WHERE order_id = 12;`),
  task('Insert an English score of **80** for student **7**, then show student 7\'s `subject` and `score` ordered by subject.', 'Student **7** ka **80** English score insert karo, phir student 7 ke `subject` aur `score` subject se sorted.', c`INSERT INTO exam_scores (student_id, subject, score) VALUES (7, 'English', 80); SELECT subject, score FROM exam_scores WHERE student_id = 7 ORDER BY subject;`),
  task('Create `vip(customer_id INTEGER, units INTEGER)` and fill it with customers who ordered **5 or more units** in total (INSERT … SELECT), then `SELECT * FROM vip ORDER BY customer_id`.', '`vip(customer_id INTEGER, units INTEGER)` banao aur kul **5 ya zyada units** order karne wale customers se bharo (INSERT … SELECT), phir `SELECT * FROM vip ORDER BY customer_id`.', c`CREATE TABLE vip (customer_id INTEGER, units INTEGER); INSERT INTO vip (customer_id, units) SELECT customer_id, SUM(quantity) FROM orders GROUP BY customer_id HAVING SUM(quantity) >= 5; SELECT * FROM vip ORDER BY customer_id;`),
  task('Create `old_staff(name TEXT, joined_on TEXT)` and copy employees who joined **before 2020** into it, then show it ordered by joined_on.', '`old_staff(name TEXT, joined_on TEXT)` banao aur **2020 se pehle** jude employees copy karo, phir joined_on se sorted dikhao.', c`CREATE TABLE old_staff (name TEXT, joined_on TEXT); INSERT INTO old_staff (name, joined_on) SELECT name, joined_on FROM employees WHERE joined_on < '2020-01-01'; SELECT * FROM old_staff ORDER BY joined_on;`),
  task('Create `monthly(month TEXT, revenue INTEGER)`, fill it with revenue per month from `sales`, then show it ordered by month.', '`monthly(month TEXT, revenue INTEGER)` banao, `sales` se har mahine ke revenue se bharo, phir mahine se sorted dikhao.', c`CREATE TABLE monthly (month TEXT, revenue INTEGER); INSERT INTO monthly (month, revenue) SELECT strftime('%Y-%m', sale_date), SUM(amount) FROM sales GROUP BY 1; SELECT * FROM monthly ORDER BY month;`),
  task('Insert a weather reading for **Delhi on 2026-03-08 at 34°**, then show Delhi\'s **3 latest** `record_date`, `temperature` (newest first).', '**Delhi, 2026-03-08, 34°** ki weather reading insert karo, phir Delhi ki **3 latest** `record_date`, `temperature` (naya pehle).', c`INSERT INTO weather (city, record_date, temperature) VALUES ('Delhi', '2026-03-08', 34); SELECT record_date, temperature FROM weather WHERE city = 'Delhi' ORDER BY record_date DESC LIMIT 3;`),
  task('Insert a **deposit of 3000** for account **A103** on 2026-02-05, then show A103\'s **balance** `balance`.', 'Account **A103** ke liye 2026-02-05 ko **3000 ka deposit** insert karo, phir A103 ka **balance** `balance`.', c`INSERT INTO transactions (account, txn_type, amount, txn_date) VALUES ('A103', 'deposit', 3000, '2026-02-05'); SELECT SUM(CASE WHEN txn_type = 'deposit' THEN amount ELSE -amount END) AS balance FROM transactions WHERE account = 'A103';`),
  task('Enroll **every student without an enrollment** into course **1** on 2026-06-01 using INSERT … SELECT, then show the number of course-1 enrollments `n`.', 'INSERT … SELECT se **har bina-enrollment student** ko 2026-06-01 ko course **1** mein enroll karo, phir course-1 enrollments ki ginti `n`.', c`INSERT INTO enrollments (student_id, course_id, enrolled_on) SELECT id, 1, '2026-06-01' FROM students WHERE id NOT IN (SELECT student_id FROM enrollments); SELECT COUNT(*) AS n FROM enrollments WHERE course_id = 1;`),
  task('Add a **sale** for rep **Kiran** (North, Phone, 19000, 2026-06-30), then show Kiran\'s number of sales `n` and total `revenue`.', 'Rep **Kiran** ki **sale** (North, Phone, 19000, 2026-06-30) jodo, phir Kiran ki sales ki ginti `n` aur kul `revenue`.', c`INSERT INTO sales (region, rep, product, amount, sale_date) VALUES ('North', 'Kiran', 'Phone', 19000, '2026-06-30'); SELECT COUNT(*) AS n, SUM(amount) AS revenue FROM sales WHERE rep = 'Kiran';`),
  task('Copy every **Laptop** sale of the **West** region into a new table `west_laptops(id, amount)` and show the table ordered by id.', '**West** region ki har **Laptop** sale ko nayi table `west_laptops(id, amount)` mein copy karo aur id se sorted dikhao.', c`CREATE TABLE west_laptops (id INTEGER, amount INTEGER); INSERT INTO west_laptops (id, amount) SELECT id, amount FROM sales WHERE region = 'West' AND product = 'Laptop'; SELECT * FROM west_laptops ORDER BY id;`),
  task('Insert a contact **Pooja Sharma** (email `pooja@gmail.com`, no phone), then show contacts with **no phone** ordered by id: `id`, `full_name`.', 'Contact **Pooja Sharma** (email `pooja@gmail.com`, phone nahi) insert karo, phir **bina phone** wale contacts id se sorted: `id`, `full_name`.', c`INSERT INTO contacts (full_name, email) VALUES ('Pooja Sharma', 'pooja@gmail.com'); SELECT id, full_name FROM contacts WHERE phone IS NULL ORDER BY id;`),
  task('Insert **three new courses** at once — **Data Engineering** (5999, 14), **Cloud Basics** (2499, 6), **Git & GitHub** (0, 2) — then show the **number of free courses** `free_courses`.', 'Ek saath **teen naye courses** insert karo — **Data Engineering** (5999, 14), **Cloud Basics** (2499, 6), **Git & GitHub** (0, 2) — phir **free courses ki ginti** `free_courses`.', c`INSERT INTO courses (title, fee, duration_weeks) VALUES ('Data Engineering', 5999, 14), ('Cloud Basics', 2499, 6), ('Git & GitHub', 0, 2); SELECT COUNT(*) AS free_courses FROM courses WHERE fee = 0;`),
  task('Create `score_summary(subject TEXT, best INTEGER, average REAL)` filled from exam_scores (MAX and AVG rounded to 1 decimal per subject), then show it ordered by subject.', 'exam_scores se bhari `score_summary(subject TEXT, best INTEGER, average REAL)` banao (har subject ka MAX aur 1 decimal round AVG), phir subject se sorted dikhao.', c`CREATE TABLE score_summary (subject TEXT, best INTEGER, average REAL); INSERT INTO score_summary (subject, best, average) SELECT subject, MAX(score), ROUND(AVG(score), 1) FROM exam_scores GROUP BY subject; SELECT * FROM score_summary ORDER BY subject;`),
);
