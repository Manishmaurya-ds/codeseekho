// SQL › Designing tables › ALTER, DROP, temporary tables and databases. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('ddl-alter-temp', 'ALTER TABLE, DROP, temporary tables and databases', 'ALTER TABLE, DROP, temporary tables aur databases',
  p(`Tables are never finished. A new feature needs a \`phone\` column, a column name turns out confusing, an old table is no longer used, a report needs a scratch table for an hour. This lesson covers changing a table's structure with **\`ALTER TABLE\`**, the safe "rebuild" pattern when ALTER can't do what you need, removing tables with **\`DROP\`** (and how it differs from DELETE and TRUNCATE), **temporary tables**, and working with several **databases/schemas**.

In companies these changes are written as **migrations**: small numbered SQL files (\`0007_add_phone_to_customers.sql\`) kept in Git and applied in order by tools like Flyway, Liquibase, Alembic (Python) or Django/Rails migrations, so every developer's database and production have the same structure.`,
    `Tables kabhi poori nahi hoti. Naye feature ko \`phone\` column chahiye, koi column naam uljhaane wala nikla, purani table ab use nahi hoti, report ko ek ghante ke liye scratch table chahiye. Ye lesson **\`ALTER TABLE\`** se table ka dhaancha badalna, jab ALTER zaroori kaam na kar sake tab safe "rebuild" pattern, **\`DROP\`** se tables hatana (aur ye DELETE aur TRUNCATE se kaise alag hai), **temporary tables**, aur kai **databases/schemas** ke saath kaam karna sikhata hai.

Companies mein ye badlaav **migrations** ki tarah likhe jaate hain: chhoti numbered SQL files (\`0007_add_phone_to_customers.sql\`) jo Git mein rehti hain aur Flyway, Liquibase, Alembic (Python) ya Django/Rails migrations jaise tools kram se laagu karte hain, taaki har developer ke database aur production ka dhaancha same rahe.`),

  h('ALTER TABLE in SQLite', 'SQLite mein ALTER TABLE'),
  p(`SQLite supports four ALTER forms:

\`\`\`sql
ALTER TABLE t ADD COLUMN col TYPE [constraints];
ALTER TABLE t RENAME COLUMN old TO new;
ALTER TABLE t RENAME TO new_table_name;
ALTER TABLE t DROP COLUMN col;
\`\`\`

- **ADD COLUMN** fills existing rows with the column's DEFAULT (or NULL). A \`NOT NULL\` column added to a table with rows **needs a DEFAULT**; the default must be a constant.
- **RENAME COLUMN / RENAME TO** also update references in views, triggers and foreign keys.
- **DROP COLUMN** fails if the column is a PRIMARY KEY, UNIQUE, indexed, or used by a foreign key, view or trigger.
- SQLite cannot change a column's type or add/remove a constraint with ALTER; use the rebuild pattern below.`,
    `SQLite chaar ALTER roop maanta hai:

\`\`\`sql
ALTER TABLE t ADD COLUMN col TYPE [constraints];
ALTER TABLE t RENAME COLUMN old TO new;
ALTER TABLE t RENAME TO new_table_name;
ALTER TABLE t DROP COLUMN col;
\`\`\`

- **ADD COLUMN** maujood rows ko column ke DEFAULT (ya NULL) se bharta hai. Rows wali table mein joda gaya \`NOT NULL\` column **DEFAULT maangta hai**; default constant hona chahiye.
- **RENAME COLUMN / RENAME TO** views, triggers aur foreign keys ke references bhi update karte hain.
- **DROP COLUMN** fail hota hai agar column PRIMARY KEY, UNIQUE, indexed ho, ya foreign key, view ya trigger use karta ho.
- SQLite ALTER se column ka type nahi badal sakta ya constraint jod/hata nahi sakta; neeche wala rebuild pattern use karo.`),
  ex('Add, rename and drop columns', 'Columns jodo, naam badlo aur hatao', c`ALTER TABLE customers ADD COLUMN phone TEXT;
ALTER TABLE customers ADD COLUMN is_active INTEGER NOT NULL DEFAULT 1;
ALTER TABLE customers RENAME COLUMN joined_on TO signup_date;
UPDATE customers SET phone = '98100 00001' WHERE id = 1;

SELECT * FROM customers ORDER BY id;`, 6,
    `- \`phone\` is added with NULL for all six customers, then filled for Ravi with UPDATE.
- \`is_active\` is NOT NULL, so it **needs** \`DEFAULT 1\`: every existing row gets 1.
- \`joined_on\` is now called \`signup_date\`; the data is unchanged.`,
    `- \`phone\` chhe customers ke liye NULL ke saath judta hai, phir UPDATE se Ravi ke liye bhara jaata hai.
- \`is_active\` NOT NULL hai, isliye use \`DEFAULT 1\` **chahiye**: har maujood row ko 1 milta hai.
- \`joined_on\` ab \`signup_date\` kehlata hai; data waisa hi hai.`),
  ex('Rename a table and drop a column', 'Table ka naam badlo aur column hatao', c`ALTER TABLE students RENAME TO learners;
ALTER TABLE learners DROP COLUMN course;

SELECT * FROM learners WHERE id <= 3;`, 3,
    `- The table is now \`learners\` (queries using \`students\` would fail now) and it has no \`course\` column. The other columns and all 12 rows are kept.`,
    `- Table ab \`learners\` hai (\`students\` use karne wali queries ab fail hongi) aur usme \`course\` column nahi. Baaki columns aur saari 12 rows rehti hain.`),

  h('The rebuild pattern (any change SQLite\'s ALTER can\'t do)', 'Rebuild pattern (SQLite ka ALTER jo na kar sake)'),
  ex('Add constraints to an existing table', 'Maujood table mein constraints jodna', c`BEGIN;
CREATE TABLE products_new (
  id       INTEGER PRIMARY KEY,
  name     TEXT    NOT NULL,
  category TEXT    NOT NULL,
  price    INTEGER NOT NULL CHECK (price > 0),
  stock    INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0)
);
INSERT INTO products_new (id, name, category, price, stock)
SELECT id, name, category, price, stock FROM products;
DROP TABLE products;
ALTER TABLE products_new RENAME TO products;
COMMIT;

SELECT COUNT(*) AS rows_kept FROM products;`, 1,
    `- Step 1: create the new table with the structure you want. Step 2: copy the data across. Step 3: drop the old table. Step 4: rename the new one. All inside a **transaction** so a failure leaves the original untouched.
- If any row broke a new CHECK, the INSERT would fail and nothing would change: a free data-quality test. All **10** rows are kept. (Recreate indexes, triggers and views on the table afterwards.)`,
    `- Kadam 1: chahe gaye dhaanche wali nayi table banao. Kadam 2: data copy karo. Kadam 3: purani table drop karo. Kadam 4: nayi ka naam badlo. Sab ek **transaction** mein taaki fail hone par original jaisi ki taisi rahe.
- Koi row naya CHECK todti to INSERT fail hota aur kuch na badalta: muft data-quality test. Saari **10** rows rehti hain. (Baad mein table ke indexes, triggers aur views dobara banao.)`),
  other('ALTER in MySQL and PostgreSQL', 'MySQL aur PostgreSQL mein ALTER', c`-- MySQL
ALTER TABLE customers ADD COLUMN phone VARCHAR(15) AFTER name;
ALTER TABLE customers MODIFY COLUMN name VARCHAR(150) NOT NULL;          -- change type/constraint
ALTER TABLE customers CHANGE COLUMN joined_on signup_date DATE;          -- rename + type
ALTER TABLE customers ADD CONSTRAINT uq_phone UNIQUE (phone);
ALTER TABLE customers DROP COLUMN phone, ADD INDEX idx_city (city);     -- several changes at once

-- PostgreSQL
ALTER TABLE customers ALTER COLUMN name TYPE VARCHAR(150);
ALTER TABLE customers ALTER COLUMN city SET NOT NULL;
ALTER TABLE customers ALTER COLUMN city SET DEFAULT 'Delhi';
ALTER TABLE customers ADD CONSTRAINT chk_name CHECK (length(name) > 1);`),
  warn(`On big production tables an ALTER can **lock the table** for minutes while it rewrites every row. Teams schedule such migrations for quiet hours, or use online tools (MySQL \`ALGORITHM=INPLACE\`, gh-ost, pt-online-schema-change; PostgreSQL adds nullable columns instantly).`,
    `Bade production tables par ALTER har row dobara likhte hue table ko minuton tak **lock** kar sakta hai. Teams aise migrations shaant ghanton mein rakhti hain, ya online tools use karti hain (MySQL \`ALGORITHM=INPLACE\`, gh-ost, pt-online-schema-change; PostgreSQL nullable columns turant jodta hai).`),

  h('DROP vs DELETE vs TRUNCATE', 'DROP vs DELETE vs TRUNCATE'),
  p(`| Statement | Rows | Table structure | Undo? |
|---|---|---|---|
| \`DELETE FROM t WHERE …\` | removes **some** rows | kept | inside a transaction |
| \`DELETE FROM t\` | removes **all** rows | kept | inside a transaction |
| \`TRUNCATE TABLE t\` (MySQL, PostgreSQL, SQL Server) | removes all rows, very fast, resets AUTO_INCREMENT | kept | usually not (MySQL commits immediately) |
| \`DROP TABLE t\` | gone | **gone** (with its indexes and triggers) | no (only from a backup) |

\`DROP TABLE IF EXISTS t\` doesn't fail when the table is missing. SQLite has no TRUNCATE: \`DELETE FROM t\` without WHERE is optimised to do the same.`,
    `| Statement | Rows | Table ka dhaancha | Undo? |
|---|---|---|---|
| \`DELETE FROM t WHERE …\` | **kuch** rows hatata hai | rehta hai | transaction ke andar |
| \`DELETE FROM t\` | **saari** rows hatata hai | rehta hai | transaction ke andar |
| \`TRUNCATE TABLE t\` (MySQL, PostgreSQL, SQL Server) | saari rows, bahut tez, AUTO_INCREMENT reset | rehta hai | aam taur par nahi (MySQL turant commit karta hai) |
| \`DROP TABLE t\` | gayab | **gayab** (indexes aur triggers ke saath) | nahi (sirf backup se) |

\`DROP TABLE IF EXISTS t\` table na ho to fail nahi hota. SQLite mein TRUNCATE nahi: bina WHERE \`DELETE FROM t\` waisa hi optimise hota hai.`),
  ex('Empty a table vs remove it', 'Table khaali karna vs hatana', c`CREATE TABLE log_copy AS SELECT * FROM logins;
DELETE FROM log_copy;                       -- table stays, 0 rows
DROP TABLE IF EXISTS old_report;            -- doesn't exist: no error
DROP TABLE weather;                         -- table gone

SELECT name FROM sqlite_master
WHERE type = 'table' AND name IN ('log_copy', 'weather', 'old_report');`, 1,
    `- Only \`log_copy\` is still listed (empty). \`weather\` no longer exists, and \`old_report\` never did; IF EXISTS kept that line from failing.`,
    `- Sirf \`log_copy\` ab bhi list mein hai (khaali). \`weather\` ab maujood nahi, aur \`old_report\` kabhi tha hi nahi; IF EXISTS ne us line ko fail hone se bachaya.`),
  other('A DROP that is refused', 'Mana kiya gaya DROP', c`PRAGMA foreign_keys = ON;
DROP TABLE customers;
-- Error: FOREIGN KEY constraint failed   (orders and logins still reference customers)`),

  h('Temporary tables', 'Temporary tables'),
  ex('A scratch table for a two-step report', 'Do-kadam report ke liye scratch table', c`CREATE TEMP TABLE customer_spend AS
SELECT o.customer_id, SUM(o.quantity * p.price) AS spend
FROM orders o
JOIN products p ON p.id = o.product_id
GROUP BY o.customer_id;

SELECT c.name, s.spend
FROM customer_spend s
JOIN customers c ON c.id = s.customer_id
ORDER BY s.spend DESC;`, 6,
    `- \`CREATE TEMP TABLE\` (MySQL: \`CREATE TEMPORARY TABLE\`; SQL Server: a name starting with \`#\`) lives only for **your connection** and disappears automatically when it closes. Other users never see it, and two people can each have their own \`customer_spend\`.
- Long reports save intermediate results in temp tables, index them, and reuse them in several queries. (A CTE does the same within a single query.)`,
    `- \`CREATE TEMP TABLE\` (MySQL: \`CREATE TEMPORARY TABLE\`; SQL Server: \`#\` se shuru naam) sirf **aapke connection** ke liye rehti hai aur band hote hi apne aap gayab. Doosre users use kabhi nahi dekhte, aur do log apni-apni \`customer_spend\` rakh sakte hain.
- Lambi reports beech ke results temp tables mein save karti hain, unpar index lagati hain, aur kai queries mein dobara use karti hain. (CTE yahi ek query ke andar karta hai.)`),

  h('Databases and schemas', 'Databases aur schemas'),
  p(`A database **server** holds many **databases** (MySQL calls them schemas too); inside PostgreSQL and SQL Server a database contains **schemas** (namespaces like \`public\`, \`sales\`, \`hr\`), and each schema contains tables. You refer to a table as \`schema.table\`.

SQLite keeps one database per file. With \`ATTACH DATABASE 'other.db' AS other\` you open a second file in the same connection and use \`other.table\`; \`main\` is your normal database and \`temp\` holds temp tables.`,
    `Database **server** mein kai **databases** hote hain (MySQL inhe schemas bhi kehta hai); PostgreSQL aur SQL Server mein database ke andar **schemas** hote hain (\`public\`, \`sales\`, \`hr\` jaise namespaces), aur har schema mein tables. Table ko \`schema.table\` ki tarah bulate ho.

SQLite har database ek file mein rakhta hai. \`ATTACH DATABASE 'other.db' AS other\` se usi connection mein doosri file kholte ho aur \`other.table\` use karte ho; \`main\` aapka normal database hai aur \`temp\` temp tables rakhta hai.`),
  ex('Attach a second database', 'Doosra database attach karo', c`ATTACH DATABASE ':memory:' AS archive;

CREATE TABLE archive.old_orders AS
SELECT * FROM main.orders WHERE order_date < '2026-02-01';

SELECT COUNT(*) AS archived FROM archive.old_orders;`, 1,
    `- \`':memory:'\` creates an empty in-memory database named \`archive\`. The CTAS copies January orders from \`main\` into it. The same commands with a file name would write a real archive file.`,
    `- \`':memory:'\` \`archive\` naam ka khaali in-memory database banata hai. CTAS January ke orders \`main\` se usme copy karta hai. File naam ke saath yahi commands asli archive file likhte.`),
  other('Databases in MySQL and PostgreSQL', 'MySQL aur PostgreSQL mein databases', c`-- MySQL
CREATE DATABASE IF NOT EXISTS shop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
SHOW DATABASES;
USE shop;
SHOW TABLES;
DROP DATABASE IF EXISTS old_shop;          -- deletes every table inside!

-- PostgreSQL
CREATE DATABASE shop;
\c shop                                    -- connect (psql)
CREATE SCHEMA sales;
CREATE TABLE sales.orders (id BIGINT PRIMARY KEY);
SET search_path TO sales, public;          -- look in sales first`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "ALTER TABLE products ADD COLUMN rating INTEGER DEFAULT 4; SELECT SUM(rating) FROM products;", 40, '10 existing rows each get the default 4.', '10 maujood rows ko default 4 milta hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', "CREATE TABLE x AS SELECT * FROM sales; DELETE FROM x; SELECT COUNT(*) FROM x;", 0, 'DELETE removes rows but keeps the table.', 'DELETE rows hatata hai, table rakhta hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', "ALTER TABLE courses RENAME COLUMN fee TO price; SELECT MAX(price) FROM courses;", 4999, 'Same data, new column name.', 'Same data, naya column naam.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "DROP TABLE weather; SELECT name FROM sqlite_master WHERE type = 'table';", 14, '15 tables minus weather.', '15 tables mein se weather kam.'),
    mcq('Which removes the table itself?', 'Kaunsa khud table hata deta hai?', ['DELETE FROM t', 'TRUNCATE TABLE t', 'DROP TABLE t', 'ALTER TABLE t'], 2, 'DELETE and TRUNCATE keep the empty table.', 'DELETE aur TRUNCATE khaali table rakhte hain.'),
    mcq('Adding `NOT NULL` column to a table with rows in SQLite needs…', 'SQLite mein rows wali table mein `NOT NULL` column jodne ke liye chahiye…', [['a DEFAULT value', 'DEFAULT value'], ['an index', 'index'], ['nothing', 'kuch nahi']], 0, 'Existing rows need a value.', 'Maujood rows ko value chahiye.'),
    mcq('How do you change a column type in SQLite?', 'SQLite mein column type kaise badalte ho?', [['Rebuild: new table, copy, drop old, rename', 'Rebuild: nayi table, copy, purani drop, rename'], ['ALTER TABLE … MODIFY', 'ALTER TABLE … MODIFY'], ['It is impossible', 'Namumkin hai']], 0, 'MySQL uses MODIFY, PostgreSQL ALTER COLUMN … TYPE.', 'MySQL MODIFY, PostgreSQL ALTER COLUMN … TYPE use karta hai.'),
    mcq('A temporary table is visible to…', 'Temporary table kisko dikhti hai?', [['Only the connection that created it', 'Sirf banane wale connection ko'], ['All users', 'Sab users'], ['Admins only', 'Sirf admins']], 0, 'It disappears when that connection closes.', 'Wo connection band hote hi gayab.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Add a column `email TEXT` to **customers**, set Sunita Devi\'s email to \'sunita@mail.com\', then show `name`, `email` ordered by id.', '**customers** mein `email TEXT` column jodo, Sunita Devi ka email \'sunita@mail.com\' karo, phir `name`, `email` id se sorted.', c`ALTER TABLE customers ADD COLUMN email TEXT; UPDATE customers SET email = 'sunita@mail.com' WHERE name = 'Sunita Devi'; SELECT name, email FROM customers ORDER BY id;`, c`ALTER TABLE customers ADD COLUMN `),
  task('Add `discount INTEGER NOT NULL DEFAULT 0` to **products**, then show the total of the discount column `total_discount`.', '**products** mein `discount INTEGER NOT NULL DEFAULT 0` jodo, phir discount column ka total `total_discount`.', c`ALTER TABLE products ADD COLUMN discount INTEGER NOT NULL DEFAULT 0; SELECT SUM(discount) AS total_discount FROM products;`),
  task('Add `country TEXT DEFAULT \'India\'` to **employees**, then show the distinct countries.', '**employees** mein `country TEXT DEFAULT \'India\'` jodo, phir distinct countries.', c`ALTER TABLE employees ADD COLUMN country TEXT DEFAULT 'India'; SELECT DISTINCT country FROM employees;`),
  task('Rename the column `duration_weeks` of **courses** to `weeks`, then show `title`, `weeks` ordered by weeks, title.', '**courses** ke column `duration_weeks` ka naam `weeks` karo, phir `title`, `weeks` weeks, title se sorted.', c`ALTER TABLE courses RENAME COLUMN duration_weeks TO weeks; SELECT title, weeks FROM courses ORDER BY weeks, title;`),
  task('Rename the table **weather** to `daily_weather`, then show its number of rows `n`.', 'Table **weather** ka naam `daily_weather` karo, phir uski rows ki ginti `n`.', c`ALTER TABLE weather RENAME TO daily_weather; SELECT COUNT(*) AS n FROM daily_weather;`),
  task('Drop the column `phone` from **contacts**, then list the remaining column names with `pragma_table_info`.', '**contacts** se column `phone` hatao, phir `pragma_table_info` se bache column naam.', c`ALTER TABLE contacts DROP COLUMN phone; SELECT name FROM pragma_table_info('contacts');`),
  task('Add a column `revenue_band TEXT` to **sales** and fill it with \'high\' when amount ≥ 50000, \'low\' otherwise (NULL amounts stay NULL); show the count per band `revenue_band`, `n` ordered by band.', '**sales** mein `revenue_band TEXT` column jodo aur amount ≥ 50000 par \'high\', warna \'low\' bharo (NULL amounts NULL rahein); har band ki ginti `revenue_band`, `n` band se sorted.', c`ALTER TABLE sales ADD COLUMN revenue_band TEXT; UPDATE sales SET revenue_band = CASE WHEN amount >= 50000 THEN 'high' ELSE 'low' END WHERE amount IS NOT NULL; SELECT revenue_band, COUNT(*) AS n FROM sales GROUP BY revenue_band ORDER BY revenue_band;`),
  task('Add `full_text TEXT` to **students** and set it to `name || \' (\' || city || \')\'`; show `full_text` for ids 1–3 ordered by id.', '**students** mein `full_text TEXT` jodo aur use `name || \' (\' || city || \')\'` karo; ids 1–3 ka `full_text` id se sorted.', c`ALTER TABLE students ADD COLUMN full_text TEXT; UPDATE students SET full_text = name || ' (' || city || ')'; SELECT full_text FROM students WHERE id <= 3 ORDER BY id;`),
  task('Rebuild **courses** so that `fee` is `NOT NULL CHECK (fee >= 0)`: create `courses_new`, copy, drop, rename (in a transaction); then show the number of courses `n`.', '**courses** ko rebuild karo taaki `fee` `NOT NULL CHECK (fee >= 0)` ho: `courses_new` banao, copy, drop, rename (transaction mein); phir courses ki ginti `n`.', c`BEGIN; CREATE TABLE courses_new (id INTEGER PRIMARY KEY, title TEXT NOT NULL, fee INTEGER NOT NULL CHECK (fee >= 0), duration_weeks INTEGER); INSERT INTO courses_new SELECT id, title, fee, duration_weeks FROM courses; DROP TABLE courses; ALTER TABLE courses_new RENAME TO courses; COMMIT; SELECT COUNT(*) AS n FROM courses;`),
  task('Rebuild **departments** with an extra column `head_count INTEGER DEFAULT 0` placed **after name**, copying the data; show the column names in order.', '**departments** ko ek extra column `head_count INTEGER DEFAULT 0` ke saath rebuild karo jo **name ke baad** aaye, data copy karte hue; column naam kram se dikhao.', c`BEGIN; CREATE TABLE departments_new (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE, head_count INTEGER DEFAULT 0, budget INTEGER, location TEXT); INSERT INTO departments_new (id, name, budget, location) SELECT id, name, budget, location FROM departments; DROP TABLE departments; ALTER TABLE departments_new RENAME TO departments; COMMIT; SELECT name FROM pragma_table_info('departments');`),
  task('After that rebuild, fill `head_count` from **employees** with a correlated subquery and show `name`, `head_count` ordered by head_count DESC, name.', 'Us rebuild ke baad **employees** se correlated subquery ke saath `head_count` bharo aur `name`, `head_count` head_count DESC, name se sorted.', c`BEGIN; CREATE TABLE departments_new (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE, head_count INTEGER DEFAULT 0, budget INTEGER, location TEXT); INSERT INTO departments_new (id, name, budget, location) SELECT id, name, budget, location FROM departments; DROP TABLE departments; ALTER TABLE departments_new RENAME TO departments; COMMIT; UPDATE departments SET head_count = (SELECT COUNT(*) FROM employees e WHERE e.department = departments.name); SELECT name, head_count FROM departments ORDER BY head_count DESC, name;`),
  task('Copy **logins** into `logins_backup`, empty the original with DELETE, and show both counts as `original`, `backup`.', '**logins** ko `logins_backup` mein copy karo, original ko DELETE se khaali karo, aur dono counts `original`, `backup` ki tarah dikhao.', c`CREATE TABLE logins_backup AS SELECT * FROM logins; DELETE FROM logins; SELECT (SELECT COUNT(*) FROM logins) AS original, (SELECT COUNT(*) FROM logins_backup) AS backup;`),
  task('Drop the **contacts** table, run `DROP TABLE IF EXISTS contacts` again (no error), and show the number of tables `n`.', '**contacts** table drop karo, `DROP TABLE IF EXISTS contacts` phir chalao (error nahi), aur tables ki ginti `n`.', c`DROP TABLE contacts; DROP TABLE IF EXISTS contacts; SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'table';`),
  task('Create a **temp** table `top_products` with product `name` and `units` (SUM quantity) from orders joined to products, then show the top 3 by units (ties by name).', 'Orders ko products se jodkar product `name` aur `units` (SUM quantity) ke saath **temp** table `top_products` banao, phir units se top 3 (barabari mein name).', c`CREATE TEMP TABLE top_products AS SELECT p.name, SUM(o.quantity) AS units FROM orders o JOIN products p ON p.id = o.product_id GROUP BY p.name; SELECT name, units FROM top_products ORDER BY units DESC, name LIMIT 3;`),
  task('Create a temp table `paid` with each order\'s total paid amount (`order_id`, `paid`) from payments, then join it to orders and products to show orders where `paid` is **less than** the order value: `order_id`, `value`, `paid`.', 'Payments se har order ke kul bhugtaan (`order_id`, `paid`) ki temp table `paid` banao, phir orders aur products se jodkar wo orders dikhao jahan `paid` order value se **kam** hai: `order_id`, `value`, `paid`.', c`CREATE TEMP TABLE paid AS SELECT order_id, SUM(amount) AS paid FROM payments GROUP BY order_id; SELECT o.id AS order_id, o.quantity * p.price AS value, pd.paid FROM orders o JOIN products p ON p.id = o.product_id JOIN paid pd ON pd.order_id = o.id WHERE pd.paid < o.quantity * p.price ORDER BY o.id;`),
  task('Show the names of **temporary** tables after creating `CREATE TEMP TABLE t1 (x)` and `CREATE TEMP TABLE t2 (y)`, using `temp.sqlite_master`, ordered.', '`CREATE TEMP TABLE t1 (x)` aur `CREATE TEMP TABLE t2 (y)` banane ke baad `temp.sqlite_master` se **temporary** tables ke naam sorted.', c`CREATE TEMP TABLE t1 (x); CREATE TEMP TABLE t2 (y); SELECT name FROM temp.sqlite_master WHERE type = 'table' ORDER BY name;`),
  task('Attach an in-memory database as `staging`, copy **products** of category Stationery into `staging.stationery`, and show its `name`s ordered by price.', 'In-memory database ko `staging` ki tarah attach karo, Stationery category ke **products** `staging.stationery` mein copy karo, aur uske `name` price se sorted.', c`ATTACH DATABASE ':memory:' AS staging; CREATE TABLE staging.stationery AS SELECT * FROM products WHERE category = 'Stationery'; SELECT name FROM staging.stationery ORDER BY price;`),
  task('Attach `:memory:` as `archive`, **move** the transactions before 2026-01-15 there (copy, then delete from main), and show counts `main_rows`, `archived_rows`.', '`:memory:` ko `archive` ki tarah attach karo, 2026-01-15 se pehle ki transactions wahan **move** karo (copy, phir main se delete), aur counts `main_rows`, `archived_rows`.', c`ATTACH DATABASE ':memory:' AS archive; CREATE TABLE archive.transactions AS SELECT * FROM main.transactions WHERE txn_date < '2026-01-15'; DELETE FROM main.transactions WHERE txn_date < '2026-01-15'; SELECT (SELECT COUNT(*) FROM main.transactions) AS main_rows, (SELECT COUNT(*) FROM archive.transactions) AS archived_rows;`),
  task('List the attached databases\' `name`s with `pragma_database_list` after attaching `:memory:` as `scratch`.', '`:memory:` ko `scratch` ki tarah attach karke `pragma_database_list` se databases ke `name`.', c`ATTACH DATABASE ':memory:' AS scratch; SELECT name FROM pragma_database_list;`),
  task('A migration: in one transaction add `status TEXT NOT NULL DEFAULT \'active\'` to **customers**, mark customers with **no logins** as \'inactive\', and show `name`, `status` ordered by id.', 'Ek migration: ek transaction mein **customers** mein `status TEXT NOT NULL DEFAULT \'active\'` jodo, **bina logins** wale customers ko \'inactive\' karo, aur `name`, `status` id se sorted.', c`BEGIN; ALTER TABLE customers ADD COLUMN status TEXT NOT NULL DEFAULT 'active'; UPDATE customers SET status = 'inactive' WHERE id NOT IN (SELECT user_id FROM logins); COMMIT; SELECT name, status FROM customers ORDER BY id;`),
);
