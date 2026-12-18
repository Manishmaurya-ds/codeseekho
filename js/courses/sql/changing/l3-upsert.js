// SQL › Changing data › Upsert (INSERT OR IGNORE / REPLACE / ON CONFLICT), RETURNING and MERGE. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('dml-deep', 'Upsert, RETURNING and MERGE', 'Upsert, RETURNING aur MERGE',
  p(`A very common need: "**insert this row, but if it already exists, update it instead**" (or skip it). Syncing products from a supplier's file, counting page views per day, saving a user's settings, loading the same CSV twice without creating duplicates: all need an **upsert** (update + insert). Doing it with "SELECT to check, then INSERT or UPDATE" is slow and breaks when two users do it at the same moment, so databases offer it as one statement.

This lesson covers SQLite's \`INSERT OR IGNORE\` and \`INSERT OR REPLACE\`, the standard-style \`INSERT … ON CONFLICT … DO NOTHING / DO UPDATE\` (SQLite and PostgreSQL) with the special \`excluded\` row, **\`RETURNING\`** (get back the rows you changed), and the MySQL and SQL Server / Oracle equivalents (\`ON DUPLICATE KEY UPDATE\`, \`MERGE\`). An upsert needs a **UNIQUE or PRIMARY KEY** constraint to know what "already exists" means.`,
    `Bahut aam zaroorat: "**ye row insert karo, lekin pehle se ho to update karo**" (ya chhod do). Supplier ki file se products sync karna, har din ke page views ginna, user ki settings save karna, ek hi CSV do baar load karna bina duplicates ke: sabko **upsert** (update + insert) chahiye. "Pehle SELECT se check, phir INSERT ya UPDATE" dheema hai aur do users ek saath karein to toot jaata hai, isliye databases ise ek statement ki tarah dete hain.

Ye lesson SQLite ke \`INSERT OR IGNORE\` aur \`INSERT OR REPLACE\`, standard-style \`INSERT … ON CONFLICT … DO NOTHING / DO UPDATE\` (SQLite aur PostgreSQL) khaas \`excluded\` row ke saath, **\`RETURNING\`** (badli rows wapas lo), aur MySQL aur SQL Server / Oracle ke barabar (\`ON DUPLICATE KEY UPDATE\`, \`MERGE\`) sikhata hai. Upsert ko "pehle se maujood" samajhne ke liye **UNIQUE ya PRIMARY KEY** constraint chahiye.`),

  h('INSERT OR IGNORE: skip duplicates', 'INSERT OR IGNORE: duplicates chhodo'),
  ex('Skip a row whose key already exists', 'Maujood key wali row chhodo', c`CREATE TABLE stock (sku TEXT PRIMARY KEY, qty INTEGER);
INSERT INTO stock VALUES ('NB-200', 500), ('GP-10', 300);

INSERT OR IGNORE INTO stock VALUES ('NB-200', 999), ('USB-C', 40);

SELECT * FROM stock ORDER BY sku;`, 3,
    `- 'NB-200' already exists, so that row is **silently skipped** (its qty stays 500); 'USB-C' is new and is inserted → **3 rows**.
- MySQL writes \`INSERT IGNORE INTO …\`; PostgreSQL \`… ON CONFLICT DO NOTHING\`.`,
    `- 'NB-200' pehle se hai, isliye wo row **chup-chaap chhoot** jaati hai (qty 500 hi rehti hai); 'USB-C' naya hai aur insert hota hai → **3 rows**.
- MySQL \`INSERT IGNORE INTO …\` likhta hai; PostgreSQL \`… ON CONFLICT DO NOTHING\`.`),

  h('INSERT OR REPLACE: delete and re-insert', 'INSERT OR REPLACE: delete karke dobara insert'),
  ex('Replace an existing row', 'Maujood row replace karo', c`CREATE TABLE stock (sku TEXT PRIMARY KEY, qty INTEGER, note TEXT);
INSERT INTO stock VALUES ('NB-200', 500, 'top seller');

INSERT OR REPLACE INTO stock (sku, qty) VALUES ('NB-200', 450);

SELECT * FROM stock;`, 1,
    `- REPLACE **deletes** the old row and inserts the new one. Because \`note\` wasn't given, it becomes **NULL**: 'top seller' is lost. That surprise is why \`ON CONFLICT DO UPDATE\` is usually better. (MySQL has \`REPLACE INTO\` with the same behaviour.)`,
    `- REPLACE purani row **delete** karke nayi insert karta hai. \`note\` nahi diya, isliye wo **NULL** ban jaata hai: 'top seller' kho gaya. Isi chaunkane wali baat ki wajah se \`ON CONFLICT DO UPDATE\` aksar behtar hai. (MySQL mein \`REPLACE INTO\` same bartaav ke saath.)`),

  h('INSERT … ON CONFLICT … DO UPDATE', 'INSERT … ON CONFLICT … DO UPDATE'),
  p(`\`\`\`sql
INSERT INTO t (key, col) VALUES (…)
ON CONFLICT (key) DO UPDATE SET col = excluded.col;
\`\`\`

- \`ON CONFLICT (key)\` names the unique column(s) that define "the same row".
- Inside DO UPDATE, **\`excluded\`** is the row you **tried** to insert; the plain column name is the **existing** value. So \`SET qty = qty + excluded.qty\` adds the new amount to the old one.
- You can add \`WHERE\` to update only in some cases, or use \`DO NOTHING\`.
- Other columns of the existing row are kept (unlike REPLACE).`,
    `\`\`\`sql
INSERT INTO t (key, col) VALUES (…)
ON CONFLICT (key) DO UPDATE SET col = excluded.col;
\`\`\`

- \`ON CONFLICT (key)\` un unique column(s) ka naam deta hai jo "same row" tay karte hain.
- DO UPDATE ke andar **\`excluded\`** wo row hai jise aapne insert **karne ki koshish** ki; saada column naam **maujood** value hai. Isliye \`SET qty = qty + excluded.qty\` naya amount purane mein jodta hai.
- Kuch case mein hi update ke liye \`WHERE\` jod sakte ho, ya \`DO NOTHING\` use karo.
- Maujood row ke baaki columns rehte hain (REPLACE ke ulat).`),
  ex('Add to the stock if the product exists', 'Product ho to stock mein jodo', c`CREATE TABLE stock (sku TEXT PRIMARY KEY, qty INTEGER, note TEXT);
INSERT INTO stock VALUES ('NB-200', 500, 'top seller');

INSERT INTO stock (sku, qty) VALUES ('NB-200', 120), ('PEN-5', 60)
ON CONFLICT (sku) DO UPDATE SET qty = qty + excluded.qty;

SELECT * FROM stock ORDER BY sku;`, 2,
    `- 'NB-200' exists: qty becomes 500 + 120 = **620** and the note 'top seller' is kept. 'PEN-5' is new and is inserted with 60.`,
    `- 'NB-200' maujood: qty 500 + 120 = **620** ban jaati hai aur note 'top seller' rehta hai. 'PEN-5' naya hai aur 60 ke saath insert hota hai.`),
  ex('Daily page-view counter', 'Roz ka page-view counter', c`CREATE TABLE daily_views (day TEXT PRIMARY KEY, views INTEGER);

INSERT INTO daily_views VALUES ('2026-03-01', 1) ON CONFLICT (day) DO UPDATE SET views = views + 1;
INSERT INTO daily_views VALUES ('2026-03-01', 1) ON CONFLICT (day) DO UPDATE SET views = views + 1;
INSERT INTO daily_views VALUES ('2026-03-02', 1) ON CONFLICT (day) DO UPDATE SET views = views + 1;

SELECT * FROM daily_views ORDER BY day;`, 2,
    `- The first visit of a day inserts 1; later visits add 1. 1 March: **2** views, 2 March: **1**. Analytics systems keep counters exactly like this.`,
    `- Din ki pehli visit 1 insert karti hai; baad ki visits 1 jodti hain. 1 March: **2** views, 2 March: **1**. Analytics systems counters bilkul aise rakhte hain.`),
  ex('Update only if the new value is newer', 'Sirf tab update jab nayi value nayi ho', c`CREATE TABLE prices (sku TEXT PRIMARY KEY, price INTEGER, updated TEXT);
INSERT INTO prices VALUES ('NB-200', 60, '2026-03-01');

INSERT INTO prices VALUES ('NB-200', 55, '2026-02-15')
ON CONFLICT (sku) DO UPDATE SET price = excluded.price, updated = excluded.updated
WHERE excluded.updated > prices.updated;

SELECT * FROM prices;`, 1,
    `- The incoming row is dated 15 Feb, older than the stored 1 March, so the WHERE blocks the update: price stays **60**. This protects against old files overwriting fresh data.`,
    `- Aane wali row 15 Feb ki hai, rakhe 1 March se purani, isliye WHERE update rok deta hai: price **60** hi rehta hai. Ye purani files ko taaza data overwrite karne se bachata hai.`),

  h('RETURNING: see what you changed', 'RETURNING: dekho kya badla'),
  p(`Add \`RETURNING columns\` at the end of INSERT, UPDATE or DELETE to get the affected rows back, like a SELECT (SQLite 3.35+, PostgreSQL, MariaDB; SQL Server uses \`OUTPUT\`). Apps use it to get generated ids without a second query, and it's a great way to check what an UPDATE or DELETE really did.`,
    `INSERT, UPDATE ya DELETE ke aakhir mein \`RETURNING columns\` jodo to asar hui rows SELECT ki tarah wapas milti hain (SQLite 3.35+, PostgreSQL, MariaDB; SQL Server \`OUTPUT\` use karta hai). Apps isse doosri query ke bina bani ids paati hain, aur ye dekhne ka badhiya tareeka hai ki UPDATE ya DELETE ne sach mein kya kiya.`),
  ex('INSERT … RETURNING', 'INSERT … RETURNING', c`INSERT INTO customers (name, city, joined_on)
VALUES ('Anjali Rawat', 'Dehradun', '2026-06-01')
RETURNING id, name;`, 1,
    `- Returns the new row's id (7) and name straight from the INSERT.`,
    `- INSERT se seedha nayi row ki id (7) aur naam lautata hai.`),
  ex('UPDATE … RETURNING and DELETE … RETURNING', 'UPDATE … RETURNING aur DELETE … RETURNING', c`UPDATE products SET price = price + 5
WHERE category = 'Stationery'
RETURNING id, name, price;`, 3,
    `- The 3 updated rows with their **new** prices: 65, 125, 155. With \`DELETE … RETURNING *\` you'd see the rows that were removed, handy for writing them to an audit log.`,
    `- 3 updated rows unke **naye** prices ke saath: 65, 125, 155. \`DELETE … RETURNING *\` se hatayi gayi rows dikhti, audit log mein likhne ke liye kaam ki.`),

  h('Upsert in MySQL, SQL Server and Oracle', 'MySQL, SQL Server aur Oracle mein upsert'),
  other('MySQL: ON DUPLICATE KEY UPDATE', 'MySQL: ON DUPLICATE KEY UPDATE', c`INSERT INTO stock (sku, qty) VALUES ('NB-200', 120)
ON DUPLICATE KEY UPDATE qty = qty + VALUES(qty);          -- MySQL 8.0.20+: AS new … qty = qty + new.qty
INSERT IGNORE INTO stock (sku, qty) VALUES ('NB-200', 1);   -- skip duplicates`),
  other('MERGE (SQL Server, Oracle, PostgreSQL 15+)', 'MERGE (SQL Server, Oracle, PostgreSQL 15+)', c`MERGE INTO stock AS t
USING incoming AS s ON t.sku = s.sku
WHEN MATCHED THEN UPDATE SET qty = t.qty + s.qty
WHEN NOT MATCHED THEN INSERT (sku, qty) VALUES (s.sku, s.qty);`,
    `- MERGE compares a source table with a target and says what to do when rows match or don't (even \`WHEN NOT MATCHED BY SOURCE THEN DELETE\` in SQL Server). It's the standard tool for loading data warehouses.`,
    `- MERGE source table ko target se milata hai aur batata hai ki rows match hon ya na hon to kya karna hai (SQL Server mein \`WHEN NOT MATCHED BY SOURCE THEN DELETE\` bhi). Data warehouses load karne ka standard tool hai.`),
  warn(`Upserts only work when there is a **UNIQUE or PRIMARY KEY** on the conflict column(s). Without one, every insert "succeeds" and you get duplicates. Also remember that \`INSERT OR REPLACE\` fires delete + insert (triggers, foreign keys, lost columns).`,
    `Upserts tabhi chalte hain jab conflict column(s) par **UNIQUE ya PRIMARY KEY** ho. Uske bina har insert "safal" hota hai aur duplicates ban jaate hain. Aur yaad rakho \`INSERT OR REPLACE\` delete + insert chalata hai (triggers, foreign keys, khoye columns).`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "CREATE TABLE t (k TEXT PRIMARY KEY, v INTEGER); INSERT INTO t VALUES ('a', 1); INSERT OR IGNORE INTO t VALUES ('a', 5); SELECT v FROM t;", 1, 'The duplicate was ignored.', 'Duplicate ignore hua.'),
    valq('What does this return?', 'Ye kya lautata hai?', "CREATE TABLE t (k TEXT PRIMARY KEY, v INTEGER); INSERT INTO t VALUES ('a', 1); INSERT OR REPLACE INTO t VALUES ('a', 5); SELECT v FROM t;", 5, 'The old row was replaced.', 'Purani row replace hui.'),
    valq('What does this return?', 'Ye kya lautata hai?', "CREATE TABLE t (k TEXT PRIMARY KEY, v INTEGER); INSERT INTO t VALUES ('a', 1); INSERT INTO t VALUES ('a', 5) ON CONFLICT (k) DO UPDATE SET v = v + excluded.v; SELECT v FROM t;", 6, '1 + 5.', '1 + 5.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "DELETE FROM orders WHERE quantity > 4 RETURNING id;", 2, 'Orders 1 (10) and 7 (5).', 'Orders 1 (10) aur 7 (5).'),
    mcq('Inside ON CONFLICT DO UPDATE, `excluded.qty` is…', 'ON CONFLICT DO UPDATE ke andar `excluded.qty` kya hai?', [['the qty you tried to insert', 'jo qty insert karne ki koshish ki'], ['the qty already stored', 'pehle se rakhi qty'], ['always NULL', 'hamesha NULL']], 0, 'The plain qty is the stored value.', 'Saada qty rakhi hui value hai.'),
    mcq('Why can INSERT OR REPLACE lose data?', 'INSERT OR REPLACE data kyun kho sakta hai?', [['It deletes the old row and inserts a new one, so unlisted columns become NULL/default', 'Purani row delete karke nayi daalta hai, isliye na likhe columns NULL/default ho jaate hain'], ['It ignores the new row', 'Nayi row ignore karta hai'], ['It drops the table', 'Table drop karta hai']], 0, 'Use ON CONFLICT DO UPDATE to keep other columns.', 'Baaki columns rakhne ke liye ON CONFLICT DO UPDATE.'),
    mcq('MySQL\'s upsert syntax is…', 'MySQL ka upsert syntax?', ['ON CONFLICT DO UPDATE', 'ON DUPLICATE KEY UPDATE', 'MERGE only', 'UPSERT INTO'], 1, 'MySQL: INSERT … ON DUPLICATE KEY UPDATE.', 'MySQL: INSERT … ON DUPLICATE KEY UPDATE.'),
    mcq('What does an upsert need in the table?', 'Upsert ko table mein kya chahiye?', [['A UNIQUE or PRIMARY KEY constraint', 'UNIQUE ya PRIMARY KEY constraint'], ['An index on every column', 'Har column par index'], ['A trigger', 'Trigger']], 0, 'It defines when two rows are "the same".', 'Ye tay karta hai ki do rows kab "same" hain.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Insert customer id **1** again with `INSERT OR IGNORE` (name \'Copy\', city \'X\'), then show customer 1\'s `name` (unchanged).', '`INSERT OR IGNORE` se customer id **1** phir daalo (name \'Copy\', city \'X\'), phir customer 1 ka `name` (badla nahi).', c`INSERT OR IGNORE INTO customers (id, name, city) VALUES (1, 'Copy', 'X'); SELECT name FROM customers WHERE id = 1;`, c`INSERT OR IGNORE INTO customers (id, name, city)
VALUES (`),
  task('Insert departments **HR** (budget 999) and **Design** (700000, Pune) with `INSERT OR IGNORE` (name is UNIQUE), then show all `name`, `budget` ordered by name.', '`INSERT OR IGNORE` se departments **HR** (budget 999) aur **Design** (700000, Pune) daalo (name UNIQUE hai), phir saare `name`, `budget` naam se sorted.', c`INSERT OR IGNORE INTO departments (name, budget, location) VALUES ('HR', 999, 'X'), ('Design', 700000, 'Pune'); SELECT name, budget FROM departments ORDER BY name;`),
  task('Create `tags(name TEXT UNIQUE)`, insert \'sql\', \'python\', \'sql\', \'excel\' in **one** `INSERT OR IGNORE`, then show the tags ordered by name.', '`tags(name TEXT UNIQUE)` banao, **ek** `INSERT OR IGNORE` mein \'sql\', \'python\', \'sql\', \'excel\' daalo, phir tags naam se sorted.', c`CREATE TABLE tags (name TEXT UNIQUE); INSERT OR IGNORE INTO tags VALUES ('sql'), ('python'), ('sql'), ('excel'); SELECT name FROM tags ORDER BY name;`),
  task('Use `INSERT OR REPLACE` to set product **id 6** to (\'USB-C cable v2\', \'Electronics\', 349, 25), then show product 6.', '`INSERT OR REPLACE` se product **id 6** ko (\'USB-C cable v2\', \'Electronics\', 349, 25) karo, phir product 6 dikhao.', c`INSERT OR REPLACE INTO products (id, name, category, price, stock) VALUES (6, 'USB-C cable v2', 'Electronics', 349, 25); SELECT * FROM products WHERE id = 6;`),
  task('Upsert department **Sales** with budget **1800000** using `ON CONFLICT (name) DO UPDATE SET budget = excluded.budget`, then show Sales\' `budget` and `location`.', '`ON CONFLICT (name) DO UPDATE SET budget = excluded.budget` se department **Sales** ka budget **1800000** upsert karo, phir Sales ka `budget` aur `location`.', c`INSERT INTO departments (name, budget, location) VALUES ('Sales', 1800000, 'X') ON CONFLICT (name) DO UPDATE SET budget = excluded.budget; SELECT budget, location FROM departments WHERE name = 'Sales';`),
  task('Upsert department **Design** (650000, Pune) the same way (it\'s new, so it is inserted), then show the number of departments `n`.', 'Department **Design** (650000, Pune) waise hi upsert karo (naya hai, isliye insert hoga), phir departments ki ginti `n`.', c`INSERT INTO departments (name, budget, location) VALUES ('Design', 650000, 'Pune') ON CONFLICT (name) DO UPDATE SET budget = excluded.budget; SELECT COUNT(*) AS n FROM departments;`),
  task('Create `stock(sku TEXT PRIMARY KEY, qty INTEGER)` with (\'A\', 10); then upsert (\'A\', 5) and (\'B\', 7) **adding** to existing qty; show the table ordered by sku.', '(\'A\', 10) ke saath `stock(sku TEXT PRIMARY KEY, qty INTEGER)` banao; phir (\'A\', 5) aur (\'B\', 7) upsert karo maujood qty mein **jodte** hue; table sku se sorted dikhao.', c`CREATE TABLE stock (sku TEXT PRIMARY KEY, qty INTEGER); INSERT INTO stock VALUES ('A', 10); INSERT INTO stock VALUES ('A', 5), ('B', 7) ON CONFLICT (sku) DO UPDATE SET qty = qty + excluded.qty; SELECT * FROM stock ORDER BY sku;`),
  task('Create `visits(page TEXT PRIMARY KEY, n INTEGER)`; record visits to \'home\', \'home\', \'about\' with upserts that add 1; show the table ordered by page.', '`visits(page TEXT PRIMARY KEY, n INTEGER)` banao; \'home\', \'home\', \'about\' ki visits 1 jodne wale upserts se record karo; table page se sorted dikhao.', c`CREATE TABLE visits (page TEXT PRIMARY KEY, n INTEGER); INSERT INTO visits VALUES ('home', 1) ON CONFLICT (page) DO UPDATE SET n = n + 1; INSERT INTO visits VALUES ('home', 1) ON CONFLICT (page) DO UPDATE SET n = n + 1; INSERT INTO visits VALUES ('about', 1) ON CONFLICT (page) DO UPDATE SET n = n + 1; SELECT * FROM visits ORDER BY page;`),
  task('Create `daily(day TEXT PRIMARY KEY, logins INTEGER)` and fill it from `logins` with one row per day and its count (INSERT … SELECT … GROUP BY), then show it ordered by day.', '`daily(day TEXT PRIMARY KEY, logins INTEGER)` banao aur `logins` se har din ki ek row aur ginti ke saath bharo (INSERT … SELECT … GROUP BY), phir day se sorted dikhao.', c`CREATE TABLE daily (day TEXT PRIMARY KEY, logins INTEGER); INSERT INTO daily SELECT login_date, COUNT(*) FROM logins GROUP BY login_date; SELECT * FROM daily ORDER BY day;`),
  task('Run the same INSERT … SELECT into `daily` **twice** without errors by adding `ON CONFLICT (day) DO NOTHING` to the second one; show the number of rows `n`.', '`daily` mein wahi INSERT … SELECT **do baar** bina errors chalao, doosre mein `ON CONFLICT (day) DO NOTHING` jodkar; rows ki ginti `n`.', c`CREATE TABLE daily (day TEXT PRIMARY KEY, logins INTEGER); INSERT INTO daily SELECT login_date, COUNT(*) FROM logins GROUP BY login_date; INSERT INTO daily SELECT login_date, COUNT(*) FROM logins WHERE true GROUP BY login_date ON CONFLICT (day) DO NOTHING; SELECT COUNT(*) AS n FROM daily;`, '', ['In SQLite, a SELECT feeding an upsert needs a WHERE clause (even `WHERE true`) before ON CONFLICT.', 'SQLite mein upsert ko data dene wale SELECT mein ON CONFLICT se pehle WHERE chahiye (`WHERE true` bhi chalega).']),
  task('Create `prices(sku TEXT PRIMARY KEY, price INTEGER, updated TEXT)` with (\'X\', 100, \'2026-03-01\'); upsert (\'X\', 120, \'2026-04-01\') only if **newer**; show the row.', '(\'X\', 100, \'2026-03-01\') ke saath `prices(sku TEXT PRIMARY KEY, price INTEGER, updated TEXT)` banao; (\'X\', 120, \'2026-04-01\') sirf **naya** ho to upsert karo; row dikhao.', c`CREATE TABLE prices (sku TEXT PRIMARY KEY, price INTEGER, updated TEXT); INSERT INTO prices VALUES ('X', 100, '2026-03-01'); INSERT INTO prices VALUES ('X', 120, '2026-04-01') ON CONFLICT (sku) DO UPDATE SET price = excluded.price, updated = excluded.updated WHERE excluded.updated > prices.updated; SELECT * FROM prices;`),
  task('Insert a new course **Excel Pro** (fee 1299, 3 weeks) and get its `id` and `title` back with **RETURNING**.', 'Naya course **Excel Pro** (fee 1299, 3 hafte) insert karo aur **RETURNING** se uska `id` aur `title` wapas lo.', c`INSERT INTO courses (title, fee, duration_weeks) VALUES ('Excel Pro', 1299, 3) RETURNING id, title;`),
  task('Give a **₹1000 discount** on courses costing **3000 or more**, returning `title` and the new `fee`.', '**3000 ya zyada** wale courses par **₹1000 discount** do, `title` aur nayi `fee` lautate hue.', c`UPDATE courses SET fee = fee - 1000 WHERE fee >= 3000 RETURNING title, fee;`),
  task('Delete all **Cash** payments and return the deleted `id` and `amount`.', 'Saare **Cash** payments delete karo aur delete hue `id` aur `amount` lautao.', c`DELETE FROM payments WHERE method = 'Cash' RETURNING id, amount;`),
  task('Increase stock by 10 for products with stock **under 30**, returning `name` and the new `stock`.', '**30 se kam** stock wale products ka stock 10 badhao, `name` aur naya `stock` lautate hue.', c`UPDATE products SET stock = stock + 10 WHERE stock < 30 RETURNING name, stock;`),
  task('Insert two employees (\'Neel Shah\', Support, 40000, Patna, 2026-06-01, 12) and (\'Asha Roy\', Support, 42000, Patna, 2026-06-02, 12), returning their `id`s and `name`s.', 'Do employees (\'Neel Shah\', Support, 40000, Patna, 2026-06-01, 12) aur (\'Asha Roy\', Support, 42000, Patna, 2026-06-02, 12) insert karo, unke `id` aur `name` lautate hue.', c`INSERT INTO employees (name, department, salary, city, joined_on, manager_id) VALUES ('Neel Shah', 'Support', 40000, 'Patna', '2026-06-01', 12), ('Asha Roy', 'Support', 42000, 'Patna', '2026-06-02', 12) RETURNING id, name;`),
  task('Create `scores_best(student_id INTEGER PRIMARY KEY, best INTEGER)` and for every exam score upsert keeping the **maximum** (`SET best = max(best, excluded.best)`); show it ordered by student_id.', '`scores_best(student_id INTEGER PRIMARY KEY, best INTEGER)` banao aur har exam score ke liye **maximum** rakhte hue upsert karo (`SET best = max(best, excluded.best)`); student_id se sorted dikhao.', c`CREATE TABLE scores_best (student_id INTEGER PRIMARY KEY, best INTEGER); INSERT INTO scores_best SELECT student_id, score FROM exam_scores WHERE true ON CONFLICT (student_id) DO UPDATE SET best = max(best, excluded.best); SELECT * FROM scores_best ORDER BY student_id;`),
  task('Create `contacts_clean(email TEXT PRIMARY KEY, full_name TEXT)` and load contacts with `INSERT OR IGNORE` using `lower(trim(email))` (skip NULL emails); show the number of rows `n`.', '`contacts_clean(email TEXT PRIMARY KEY, full_name TEXT)` banao aur `lower(trim(email))` ke saath `INSERT OR IGNORE` se contacts load karo (NULL emails chhodo); rows ki ginti `n`.', c`CREATE TABLE contacts_clean (email TEXT PRIMARY KEY, full_name TEXT); INSERT OR IGNORE INTO contacts_clean SELECT lower(trim(email)), trim(full_name) FROM contacts WHERE email IS NOT NULL; SELECT COUNT(*) AS n FROM contacts_clean;`),
  task('Create `rep_totals(rep TEXT PRIMARY KEY, revenue INTEGER)` from sales (INSERT … SELECT), then upsert a new sale of **10000 for Vikas** by adding it; show Vikas\'s `revenue`.', 'Sales se `rep_totals(rep TEXT PRIMARY KEY, revenue INTEGER)` banao (INSERT … SELECT), phir **Vikas ke 10000** ki nayi sale jodkar upsert karo; Vikas ka `revenue`.', c`CREATE TABLE rep_totals (rep TEXT PRIMARY KEY, revenue INTEGER); INSERT INTO rep_totals SELECT rep, SUM(amount) FROM sales GROUP BY rep; INSERT INTO rep_totals VALUES ('Vikas', 10000) ON CONFLICT (rep) DO UPDATE SET revenue = revenue + excluded.revenue; SELECT revenue FROM rep_totals WHERE rep = 'Vikas';`),
  task('Mark orders 8 and 12 as unpaid in a new table `unpaid(order_id INTEGER PRIMARY KEY)` using INSERT … SELECT with NOT EXISTS, returning the inserted `order_id`s.', 'Nayi table `unpaid(order_id INTEGER PRIMARY KEY)` mein NOT EXISTS wale INSERT … SELECT se orders 8 aur 12 ko unpaid mark karo, daale gaye `order_id` lautate hue.', c`CREATE TABLE unpaid (order_id INTEGER PRIMARY KEY); INSERT INTO unpaid SELECT o.id FROM orders o WHERE NOT EXISTS (SELECT 1 FROM payments p WHERE p.order_id = o.id) RETURNING order_id;`),
);
