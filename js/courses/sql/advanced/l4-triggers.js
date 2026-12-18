// SQL › Advanced › Triggers. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('triggers', 'Triggers: SQL that runs automatically', 'Triggers: apne aap chalne wala SQL',
  p(`A **trigger** is SQL stored in the database that runs **automatically** when rows are inserted, updated or deleted in a table. Nobody calls it: whatever app, script or person changes the data, the trigger fires.

Common uses:
- **Audit trails**: record who changed a salary or price, from what to what (banks and hospitals are legally required to keep such logs).
- **Derived data**: keep a stock count, an order total or an \`updated_at\` timestamp up to date.
- **Extra validation**: rules too complex for a CHECK constraint (e.g. "no price increase above 50% at once").
- **Updatable views**: \`INSTEAD OF\` triggers decide what writing to a view means.

This lesson covers the syntax, BEFORE vs AFTER, the \`NEW\` and \`OLD\` rows, \`WHEN\` conditions, \`UPDATE OF\` specific columns, \`RAISE\` to reject changes, INSTEAD OF triggers, and the risks of overusing triggers.`,
    `**Trigger** database mein rakha SQL hai jo table mein rows insert, update ya delete hone par **apne aap** chalta hai. Koi use call nahi karta: data koi bhi app, script ya insaan badle, trigger chalta hai.

Aam upyog:
- **Audit trails**: kisne salary ya price badla, kya se kya, darj karo (banks aur hospitals ko kanoonan aise logs rakhne padte hain).
- **Nikala hua data**: stock count, order total ya \`updated_at\` timestamp taaza rakho.
- **Extra validation**: CHECK constraint ke liye bahut ulajhe niyam (jaise "ek baar mein 50% se zyada price nahi badhega").
- **Updatable views**: \`INSTEAD OF\` triggers tay karte hain ki view mein likhne ka matlab kya hai.

Ye lesson syntax, BEFORE vs AFTER, \`NEW\` aur \`OLD\` rows, \`WHEN\` conditions, khaas columns ke liye \`UPDATE OF\`, badlaav thukraane ke liye \`RAISE\`, INSTEAD OF triggers, aur triggers ke zyada istemaal ke khatre sikhata hai.`),

  h('Syntax, NEW and OLD', 'Syntax, NEW aur OLD'),
  p(`\`\`\`sql
CREATE TRIGGER trigger_name
{BEFORE | AFTER | INSTEAD OF} {INSERT | UPDATE [OF col, …] | DELETE}
ON table_name
FOR EACH ROW
[WHEN condition]
BEGIN
  statement; statement; …
END;
\`\`\`

- Inside the body, **\`NEW.col\`** is the row's value **after** the change (INSERT, UPDATE) and **\`OLD.col\`** the value **before** it (UPDATE, DELETE).
- **BEFORE** triggers run before the row is written (good for validation); **AFTER** triggers run after (good for logs and updating other tables).
- \`FOR EACH ROW\`: the body runs once per affected row (an UPDATE touching 3 rows fires it 3 times).
- \`DROP TRIGGER [IF EXISTS] name\` removes it; \`sqlite_master\` lists triggers with \`type = 'trigger'\`.`,
    `\`\`\`sql
CREATE TRIGGER trigger_name
{BEFORE | AFTER | INSTEAD OF} {INSERT | UPDATE [OF col, …] | DELETE}
ON table_name
FOR EACH ROW
[WHEN condition]
BEGIN
  statement; statement; …
END;
\`\`\`

- Body ke andar **\`NEW.col\`** badlaav ke **baad** ki row value hai (INSERT, UPDATE) aur **\`OLD.col\`** uske **pehle** ki (UPDATE, DELETE).
- **BEFORE** triggers row likhe jaane se pehle chalte hain (validation ke liye achhe); **AFTER** triggers baad mein (logs aur doosri tables update karne ke liye achhe).
- \`FOR EACH ROW\`: body har prabhavit row ke liye ek baar chalti hai (3 rows chhoone wala UPDATE ise 3 baar chalata hai).
- \`DROP TRIGGER [IF EXISTS] name\` hatata hai; \`sqlite_master\` triggers ko \`type = 'trigger'\` ke saath dikhata hai.`),
  ex('An audit log of price changes', 'Price badlaav ka audit log', c`CREATE TABLE price_audit (
  product_id INTEGER, old_price INTEGER, new_price INTEGER, changed_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TRIGGER trg_price_audit
AFTER UPDATE OF price ON products
FOR EACH ROW
WHEN NEW.price <> OLD.price
BEGIN
  INSERT INTO price_audit (product_id, old_price, new_price)
  VALUES (NEW.id, OLD.price, NEW.price);
END;

UPDATE products SET price = price + 10 WHERE category = 'Stationery';
UPDATE products SET stock = 1 WHERE id = 1;          -- not a price change: no log

SELECT product_id, old_price, new_price FROM price_audit ORDER BY product_id;`, 3,
    `- The first UPDATE touches 3 Stationery products, so the trigger fires **3 times**, logging 60→70, 120→130, 150→160.
- \`UPDATE OF price\` means changes to other columns (stock) don't fire it; \`WHEN NEW.price <> OLD.price\` skips "updates" that set the same value.`,
    `- Pehla UPDATE 3 Stationery products chhoota hai, isliye trigger **3 baar** chalta hai, 60→70, 120→130, 150→160 darj karta hai.
- \`UPDATE OF price\` ka matlab doosre columns (stock) ke badlaav ise nahi chalate; \`WHEN NEW.price <> OLD.price\` same value set karne wale "updates" chhod deta hai.`),
  ex('Keeping stock in sync with orders', 'Orders ke saath stock sync rakhna', c`CREATE TRIGGER trg_order_stock
AFTER INSERT ON orders
FOR EACH ROW
BEGIN
  UPDATE products SET stock = stock - NEW.quantity WHERE id = NEW.product_id;
END;

INSERT INTO orders (customer_id, product_id, quantity, order_date) VALUES (1, 2, 5, '2026-06-01');

SELECT name, stock FROM products WHERE id = 2;`, 1,
    `- Inserting an order for 5 gel pen packs automatically reduces their stock 300 → **295**. The app only inserts the order; the database keeps stock right.`,
    `- 5 gel pen packs ka order daalne se unka stock apne aap 300 → **295** ho jaata hai. App sirf order daalti hai; database stock sahi rakhta hai.`),
  ex('Logging deleted rows', 'Delete hui rows darj karna', c`CREATE TABLE deleted_orders AS SELECT * FROM orders WHERE 0;

CREATE TRIGGER trg_keep_deleted
BEFORE DELETE ON orders
FOR EACH ROW
BEGIN
  INSERT INTO deleted_orders SELECT * FROM orders WHERE id = OLD.id;
END;

DELETE FROM orders WHERE customer_id = 1;

SELECT id, customer_id, quantity FROM deleted_orders ORDER BY id;`, 3,
    `- Ravi's 3 orders are deleted from \`orders\` but copied into \`deleted_orders\` first (a BEFORE trigger can still read the row). An "undo bin" for data.`,
    `- Ravi ke 3 orders \`orders\` se delete hote hain lekin pehle \`deleted_orders\` mein copy hote hain (BEFORE trigger abhi bhi row padh sakta hai). Data ke liye "recycle bin".`),

  h('Rejecting changes with RAISE', 'RAISE se badlaav thukraana'),
  p(`Inside a trigger, \`SELECT RAISE(ABORT, 'message')\` stops the statement with an error (and undoes its changes), and \`SELECT RAISE(IGNORE)\` silently skips the current row. Use them in **BEFORE** triggers for validation rules.`,
    `Trigger ke andar \`SELECT RAISE(ABORT, 'message')\` statement ko error ke saath rokta hai (aur uske badlaav undo karta hai), aur \`SELECT RAISE(IGNORE)\` chup-chaap current row chhod deta hai. Validation niyamon ke liye inhe **BEFORE** triggers mein use karo.`),
  ex('Silently skip bad rows', 'Kharab rows chup-chaap chhodo', c`CREATE TRIGGER trg_no_free_products
BEFORE INSERT ON products
FOR EACH ROW
WHEN NEW.price IS NULL OR NEW.price <= 0
BEGIN
  SELECT RAISE(IGNORE);
END;

INSERT INTO products (name, category, price, stock) VALUES
  ('Free sticker', 'Stationery', 0, 100),
  ('Highlighter set', 'Stationery', 180, 60);

SELECT name, price FROM products WHERE id > 10;`, 1,
    `- The sticker (price 0) is skipped, the highlighter set is inserted. With \`RAISE(ABORT, 'price must be positive')\` the whole INSERT would fail instead and show that message.`,
    `- Sticker (price 0) chhoot jaata hai, highlighter set insert hota hai. \`RAISE(ABORT, 'price must be positive')\` ke saath poora INSERT fail hota aur wo message dikhata.`),
  other('An error with a clear message', 'Saaf message wala error', c`CREATE TRIGGER trg_limit_raise
BEFORE UPDATE OF salary ON employees
FOR EACH ROW
WHEN NEW.salary > OLD.salary * 1.5
BEGIN
  SELECT RAISE(ABORT, 'salary increase above 50% needs approval');
END;

UPDATE employees SET salary = 200000 WHERE id = 12;
-- Error: salary increase above 50% needs approval`),

  h('INSTEAD OF triggers: writable views', 'INSTEAD OF triggers: likhne layak views'),
  ex('Insert through a view', 'View ke zariye insert', c`CREATE VIEW v_customer_signup AS
SELECT id, name, city FROM customers;

CREATE TRIGGER trg_signup
INSTEAD OF INSERT ON v_customer_signup
FOR EACH ROW
BEGIN
  INSERT INTO customers (name, city, joined_on)
  VALUES (trim(NEW.name), upper(substr(NEW.city, 1, 1)) || lower(substr(NEW.city, 2)), '2026-06-15');
END;

INSERT INTO v_customer_signup (name, city) VALUES ('  Zoya Khan ', 'PUNE');

SELECT * FROM customers WHERE id = 7;`, 1,
    `- SQLite views are read-only, but an \`INSTEAD OF INSERT\` trigger says what an insert into the view should do: here it cleans the name and city and fills the join date. The stored row is (7, 'Zoya Khan', 'Pune', '2026-06-15').`,
    `- SQLite views read-only hote hain, lekin \`INSTEAD OF INSERT\` trigger batata hai ki view mein insert ka kya matlab hai: yahan wo naam aur city saaf karta hai aur join date bharta hai. Rakhi row (7, 'Zoya Khan', 'Pune', '2026-06-15') hai.`),

  h('Triggers in other databases', 'Doosre databases mein triggers'),
  other('MySQL and PostgreSQL triggers', 'MySQL aur PostgreSQL triggers', c`-- MySQL: body uses NEW/OLD; change DELIMITER in the mysql client for multi-statement bodies
DELIMITER //
CREATE TRIGGER trg_products_updated
BEFORE UPDATE ON products
FOR EACH ROW
BEGIN
  SET NEW.updated_at = NOW();           -- BEFORE triggers can modify NEW
  IF NEW.price < 0 THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'price cannot be negative';
  END IF;
END //
DELIMITER ;

-- PostgreSQL: a trigger calls a function
CREATE FUNCTION set_updated_at() RETURNS trigger AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END $$ LANGUAGE plpgsql;

CREATE TRIGGER trg_products_updated
BEFORE UPDATE ON products
FOR EACH ROW EXECUTE FUNCTION set_updated_at();`),
  ex('An updated_at column in SQLite', 'SQLite mein updated_at column', c`ALTER TABLE products ADD COLUMN updated_at TEXT;

CREATE TRIGGER trg_products_touch
AFTER UPDATE OF price, stock ON products
FOR EACH ROW
BEGIN
  UPDATE products SET updated_at = '2026-06-15 10:00:00' WHERE id = NEW.id;
END;

UPDATE products SET stock = stock + 5 WHERE id IN (3, 4);

SELECT id, stock, updated_at FROM products WHERE id IN (3, 4, 5) ORDER BY id;`, 3,
    `- SQLite can't assign to NEW, so an AFTER trigger updates the row again (in real code: \`datetime('now')\`; a fixed time is used here so the result is predictable). Products 3 and 4 get the timestamp, 5 stays NULL.
- The trigger's own UPDATE changes \`updated_at\`, which is **not** in \`UPDATE OF price, stock\`, so it doesn't fire itself again in a loop.`,
    `- SQLite NEW ko assign nahi kar sakta, isliye AFTER trigger row ko phir update karta hai (asli code mein: \`datetime('now')\`; yahan fixed time taaki result pakka rahe). Products 3 aur 4 ko timestamp milta hai, 5 NULL rehta hai.
- Trigger ka apna UPDATE \`updated_at\` badalta hai, jo \`UPDATE OF price, stock\` mein **nahi** hai, isliye wo khud ko loop mein dobara nahi chalata.`),
  warn(`Triggers are invisible: someone reading app code doesn't see that inserting an order also changes stock. Too many triggers (or triggers that fire other triggers) make bugs hard to find and slow down bulk loads. Use them for audit and integrity, document them, and keep business logic mostly in the app or in explicit transactions.`,
    `Triggers dikhte nahi: app code padhne wala nahi dekhta ki order daalne se stock bhi badalta hai. Bahut triggers (ya doosre triggers chalane wale triggers) bugs dhoondhna mushkil aur bulk loads dheeme karte hain. Inhe audit aur integrity ke liye use karo, likh kar rakho, aur business logic zyadatar app ya saaf transactions mein rakho.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "CREATE TABLE log (msg TEXT); CREATE TRIGGER t AFTER INSERT ON customers BEGIN INSERT INTO log VALUES (NEW.name); END; INSERT INTO customers (name) VALUES ('A'), ('B'); SELECT COUNT(*) FROM log;", 2, 'FOR EACH ROW: once per inserted row.', 'FOR EACH ROW: har daali row ke liye ek baar.'),
    valq('What does this return?', 'Ye kya lautata hai?', "CREATE TRIGGER t BEFORE INSERT ON courses WHEN NEW.fee < 0 BEGIN SELECT RAISE(IGNORE); END; INSERT INTO courses (title, fee) VALUES ('X', -5), ('Y', 10); SELECT COUNT(*) FROM courses;", 6, "'X' is skipped, 'Y' is added.", "'X' chhoota, 'Y' juda."),
    valq('What does this return?', 'Ye kya lautata hai?', "CREATE TABLE log (old INTEGER, new INTEGER); CREATE TRIGGER t AFTER UPDATE OF stock ON products BEGIN INSERT INTO log VALUES (OLD.stock, NEW.stock); END; UPDATE products SET stock = 99 WHERE id = 10; SELECT old FROM log;", 60, 'OLD.stock is the value before the update.', 'OLD.stock update se pehle ki value hai.'),
    mcq('In a DELETE trigger, which row values exist?', 'DELETE trigger mein kaunsi row values hoti hain?', [['OLD only', 'Sirf OLD'], ['NEW only', 'Sirf NEW'], ['Both', 'Dono']], 0, 'INSERT has NEW, DELETE has OLD, UPDATE has both.', 'INSERT mein NEW, DELETE mein OLD, UPDATE mein dono.'),
    mcq('Which trigger type is best for rejecting invalid data?', 'Galat data thukraane ke liye kaunsa trigger sabse achha?', ['BEFORE', 'AFTER', 'INSTEAD OF'], 0, 'Reject the row before it is written.', 'Likhe jaane se pehle row thukraao.'),
    mcq('What makes a SQLite view accept INSERTs?', 'SQLite view ko INSERTs kaise maanne dete hain?', [['An INSTEAD OF INSERT trigger on the view', 'View par INSTEAD OF INSERT trigger'], ['WITH CHECK OPTION', 'WITH CHECK OPTION'], ['Nothing, it already does', 'Kuch nahi, pehle se karta hai']], 0, 'The trigger says what the insert means.', 'Trigger batata hai insert ka matlab.'),
    mcq('`AFTER UPDATE OF price` fires when…', '`AFTER UPDATE OF price` kab chalta hai?', [['An UPDATE sets the price column', 'Jab UPDATE price column set kare'], ['Any column changes', 'Koi bhi column badle'], ['A row is inserted', 'Row insert ho']], 0, 'Even if the new value equals the old one; add WHEN to skip that.', 'Nayi value purani jaisi ho tab bhi; use chhodne ke liye WHEN jodo.'),
    mcq('Main risk of many triggers?', 'Bahut triggers ka mukhya khatra?', [['Hidden logic that is hard to debug and slows bulk writes', 'Chhupa logic jo debug mein mushkil aur bulk writes dheema'], ['They stop SELECTs', 'SELECTs rok dete hain'], ['They delete indexes', 'Indexes delete karte hain']], 0, 'Document and use them sparingly.', 'Likh kar rakho aur kam use karo.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Create `signup_log(name TEXT)` and an AFTER INSERT trigger on customers that logs `NEW.name`; insert customers \'Aman\' and \'Bela\', then show the log ordered by name.', '`signup_log(name TEXT)` aur customers par AFTER INSERT trigger banao jo `NEW.name` darj kare; customers \'Aman\' aur \'Bela\' daalo, phir log name se sorted.', c`CREATE TABLE signup_log (name TEXT); CREATE TRIGGER trg_signup_log AFTER INSERT ON customers BEGIN INSERT INTO signup_log VALUES (NEW.name); END; INSERT INTO customers (name, city) VALUES ('Aman', 'Delhi'), ('Bela', 'Goa'); SELECT name FROM signup_log ORDER BY name;`, c`CREATE TABLE signup_log (name TEXT);
CREATE TRIGGER trg_signup_log
AFTER INSERT ON customers
BEGIN

END;`),
  task('Create `salary_audit(emp_id, old_salary, new_salary)` and a trigger that logs salary changes; give Engineering a 10000 raise; show the audit rows ordered by emp_id.', '`salary_audit(emp_id, old_salary, new_salary)` aur salary badlaav darj karne wala trigger banao; Engineering ko 10000 raise do; audit rows emp_id se sorted.', c`CREATE TABLE salary_audit (emp_id INTEGER, old_salary INTEGER, new_salary INTEGER); CREATE TRIGGER trg_salary_audit AFTER UPDATE OF salary ON employees BEGIN INSERT INTO salary_audit VALUES (NEW.id, OLD.salary, NEW.salary); END; UPDATE employees SET salary = salary + 10000 WHERE department = 'Engineering'; SELECT * FROM salary_audit ORDER BY emp_id;`),
  task('Same audit trigger but with `WHEN NEW.salary <> OLD.salary`; run `UPDATE employees SET salary = salary` (no real change) and then raise Manoj (id 12) by 5000; show the number of audit rows `n`.', 'Wahi audit trigger `WHEN NEW.salary <> OLD.salary` ke saath; `UPDATE employees SET salary = salary` chalao (asli badlaav nahi) phir Manoj (id 12) ko 5000 badhao; audit rows ki ginti `n`.', c`CREATE TABLE salary_audit (emp_id INTEGER, old_salary INTEGER, new_salary INTEGER); CREATE TRIGGER trg_salary_audit AFTER UPDATE OF salary ON employees WHEN NEW.salary <> OLD.salary BEGIN INSERT INTO salary_audit VALUES (NEW.id, OLD.salary, NEW.salary); END; UPDATE employees SET salary = salary; UPDATE employees SET salary = salary + 5000 WHERE id = 12; SELECT COUNT(*) AS n FROM salary_audit;`),
  task('Create an AFTER INSERT trigger on orders that reduces product stock by `NEW.quantity`; insert an order of 4 Water bottles (product 10, customer 2, \'2026-06-02\'); show the bottle\'s `stock`.', 'Orders par AFTER INSERT trigger banao jo product stock `NEW.quantity` se ghataye; 4 Water bottles ka order daalo (product 10, customer 2, \'2026-06-02\'); bottle ka `stock`.', c`CREATE TRIGGER trg_order_stock AFTER INSERT ON orders BEGIN UPDATE products SET stock = stock - NEW.quantity WHERE id = NEW.product_id; END; INSERT INTO orders (customer_id, product_id, quantity, order_date) VALUES (2, 10, 4, '2026-06-02'); SELECT stock FROM products WHERE id = 10;`),
  task('Add an AFTER DELETE trigger on orders that **gives the stock back** (`+ OLD.quantity`); delete order 1 (10 notebooks); show the notebook `stock`.', 'Orders par AFTER DELETE trigger jodo jo **stock wapas de** (`+ OLD.quantity`); order 1 (10 notebooks) delete karo; notebook ka `stock`.', c`CREATE TRIGGER trg_order_return AFTER DELETE ON orders BEGIN UPDATE products SET stock = stock + OLD.quantity WHERE id = OLD.product_id; END; DELETE FROM orders WHERE id = 1; SELECT stock FROM products WHERE id = 1;`),
  task('An AFTER UPDATE OF quantity trigger on orders adjusts stock by `OLD.quantity - NEW.quantity`; change order 7\'s quantity from 5 to 8; show the notebook `stock`.', 'Orders par AFTER UPDATE OF quantity trigger stock ko `OLD.quantity - NEW.quantity` se adjust kare; order 7 ki quantity 5 se 8 karo; notebook ka `stock`.', c`CREATE TRIGGER trg_order_qty AFTER UPDATE OF quantity ON orders BEGIN UPDATE products SET stock = stock + OLD.quantity - NEW.quantity WHERE id = NEW.product_id; END; UPDATE orders SET quantity = 8 WHERE id = 7; SELECT stock FROM products WHERE id = 1;`),
  task('A BEFORE INSERT trigger on students skips rows with marks **above 100** (`RAISE(IGNORE)`); insert (\'Test A\', 150) and (\'Test B\', 77) with name and marks; show the names of students with id > 12.', 'Students par BEFORE INSERT trigger **100 se zyada** marks wali rows chhode (`RAISE(IGNORE)`); name aur marks ke saath (\'Test A\', 150) aur (\'Test B\', 77) daalo; id > 12 wale students ke naam.', c`CREATE TRIGGER trg_marks_check BEFORE INSERT ON students WHEN NEW.marks > 100 BEGIN SELECT RAISE(IGNORE); END; INSERT INTO students (name, marks) VALUES ('Test A', 150), ('Test B', 77); SELECT name FROM students WHERE id > 12;`),
  task('A BEFORE UPDATE trigger on products ignores updates that would make **stock negative**; run `UPDATE products SET stock = stock - 30` for all; show `name`, `stock` of products with stock under 50 ordered by stock.', 'Products par BEFORE UPDATE trigger wo updates ignore kare jo **stock minus** kar dein; sab par `UPDATE products SET stock = stock - 30` chalao; 50 se kam stock wale products ka `name`, `stock`, stock se sorted.', c`CREATE TRIGGER trg_no_negative BEFORE UPDATE OF stock ON products WHEN NEW.stock < 0 BEGIN SELECT RAISE(IGNORE); END; UPDATE products SET stock = stock - 30; SELECT name, stock FROM products WHERE stock < 50 ORDER BY stock;`),
  task('Keep a counter: create `customer_stats(customer_id INTEGER PRIMARY KEY, orders INTEGER)` filled from orders (GROUP BY), plus an AFTER INSERT trigger that adds 1 for the customer; insert 2 orders for customer 6; show customer 6\'s `orders`.', 'Counter rakho: orders se (GROUP BY) bhari `customer_stats(customer_id INTEGER PRIMARY KEY, orders INTEGER)` banao, saath mein AFTER INSERT trigger jo customer ke liye 1 jode; customer 6 ke 2 orders daalo; customer 6 ka `orders`.', c`CREATE TABLE customer_stats (customer_id INTEGER PRIMARY KEY, orders INTEGER); INSERT INTO customer_stats SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id; CREATE TRIGGER trg_count_orders AFTER INSERT ON orders BEGIN UPDATE customer_stats SET orders = orders + 1 WHERE customer_id = NEW.customer_id; END; INSERT INTO orders (customer_id, product_id, quantity, order_date) VALUES (6, 1, 1, '2026-06-03'), (6, 2, 1, '2026-06-03'); SELECT orders FROM customer_stats WHERE customer_id = 6;`),
  task('Upsert counter in a trigger: create `daily_logins(day TEXT PRIMARY KEY, n INTEGER)` and an AFTER INSERT trigger on logins with `INSERT … ON CONFLICT(day) DO UPDATE SET n = n + 1`; insert 3 logins on \'2026-04-01\'; show the table.', 'Trigger mein upsert counter: `daily_logins(day TEXT PRIMARY KEY, n INTEGER)` aur logins par `INSERT … ON CONFLICT(day) DO UPDATE SET n = n + 1` wala AFTER INSERT trigger banao; \'2026-04-01\' ko 3 logins daalo; table dikhao.', c`CREATE TABLE daily_logins (day TEXT PRIMARY KEY, n INTEGER); CREATE TRIGGER trg_daily AFTER INSERT ON logins BEGIN INSERT INTO daily_logins VALUES (NEW.login_date, 1) ON CONFLICT (day) DO UPDATE SET n = n + 1; END; INSERT INTO logins VALUES (1, '2026-04-01'), (2, '2026-04-01'), (3, '2026-04-01'); SELECT * FROM daily_logins;`),
  task('Create a "recycle bin": `deleted_customers` (copy of columns, `WHERE 0`) and a BEFORE DELETE trigger that copies the row there; delete customers from **Kochi** and **Kolkata**; show the bin\'s `name`s ordered.', '"Recycle bin" banao: `deleted_customers` (columns ki copy, `WHERE 0`) aur BEFORE DELETE trigger jo row wahan copy kare; **Kochi** aur **Kolkata** ke customers delete karo; bin ke `name` sorted.', c`CREATE TABLE deleted_customers AS SELECT * FROM customers WHERE 0; CREATE TRIGGER trg_bin BEFORE DELETE ON customers BEGIN INSERT INTO deleted_customers SELECT * FROM customers WHERE id = OLD.id; END; DELETE FROM customers WHERE city IN ('Kochi', 'Kolkata'); SELECT name FROM deleted_customers ORDER BY name;`),
  task('A trigger that **normalises** data: AFTER INSERT on contacts, set the new row\'s email to `lower(trim(email))`; insert (\'Test\', \'  HELLO@Mail.COM \'); show that row\'s `email`.', 'Data **normalise** karne wala trigger: contacts par AFTER INSERT, nayi row ka email `lower(trim(email))` karo; (\'Test\', \'  HELLO@Mail.COM \') daalo; us row ka `email`.', c`CREATE TRIGGER trg_clean_email AFTER INSERT ON contacts BEGIN UPDATE contacts SET email = lower(trim(NEW.email)) WHERE id = NEW.id; END; INSERT INTO contacts (full_name, email) VALUES ('Test', '  HELLO@Mail.COM '); SELECT email FROM contacts WHERE full_name = 'Test';`),
  task('Create view `v_sales_entry(rep, amount)` on sales and an INSTEAD OF INSERT trigger that inserts into sales with region **\'West\'**, product \'Misc\' and date \'2026-07-01\'; insert (\'Sara\', 12000) through the view; show West\'s total `revenue`.', 'Sales par view `v_sales_entry(rep, amount)` aur INSTEAD OF INSERT trigger banao jo sales mein region **\'West\'**, product \'Misc\' aur date \'2026-07-01\' ke saath daale; view se (\'Sara\', 12000) daalo; West ka kul `revenue`.', c`CREATE VIEW v_sales_entry AS SELECT rep, amount FROM sales; CREATE TRIGGER trg_sales_entry INSTEAD OF INSERT ON v_sales_entry BEGIN INSERT INTO sales (region, rep, product, amount, sale_date) VALUES ('West', NEW.rep, 'Misc', NEW.amount, '2026-07-01'); END; INSERT INTO v_sales_entry (rep, amount) VALUES ('Sara', 12000); SELECT SUM(amount) AS revenue FROM sales WHERE region = 'West';`),
  task('INSTEAD OF DELETE on a view: create `v_active_courses` (all courses) and a trigger that, instead of deleting, sets the course `fee` to **NULL**; "delete" course 5 through the view; show course 5\'s `title`, `fee`.', 'View par INSTEAD OF DELETE: `v_active_courses` (saare courses) aur trigger banao jo delete ke bajaye course ki `fee` **NULL** kare; view se course 5 "delete" karo; course 5 ka `title`, `fee`.', c`CREATE VIEW v_active_courses AS SELECT * FROM courses; CREATE TRIGGER trg_soft_delete INSTEAD OF DELETE ON v_active_courses BEGIN UPDATE courses SET fee = NULL WHERE id = OLD.id; END; DELETE FROM v_active_courses WHERE id = 5; SELECT title, fee FROM courses WHERE id = 5;`),
  task('Create two triggers on payments named `trg_a` and `trg_b` (any simple body), then list trigger `name`s with their table `tbl_name` from `sqlite_master`, ordered by name.', 'Payments par `trg_a` aur `trg_b` naam ke do triggers banao (koi bhi saadi body), phir `sqlite_master` se trigger `name` aur unki table `tbl_name`, name se sorted.', c`CREATE TABLE t_log (x); CREATE TRIGGER trg_a AFTER INSERT ON payments BEGIN INSERT INTO t_log VALUES (1); END; CREATE TRIGGER trg_b AFTER DELETE ON payments BEGIN INSERT INTO t_log VALUES (2); END; SELECT name, tbl_name FROM sqlite_master WHERE type = 'trigger' ORDER BY name;`),
  task('Create a stock-reducing trigger on orders, **drop it**, then insert an order of 3 gel pen packs (product 2) and show their `stock` (unchanged, 300).', 'Orders par stock ghatane wala trigger banao, **drop karo**, phir 3 gel pen packs (product 2) ka order daalo aur unka `stock` dikhao (badla nahi, 300).', c`CREATE TRIGGER trg_order_stock AFTER INSERT ON orders BEGIN UPDATE products SET stock = stock - NEW.quantity WHERE id = NEW.product_id; END; DROP TRIGGER trg_order_stock; INSERT INTO orders (customer_id, product_id, quantity, order_date) VALUES (1, 2, 3, '2026-06-04'); SELECT stock FROM products WHERE id = 2;`),
  task('A trigger with a WHEN on the new row: log only **big** sales (amount ≥ 60000) into `big_sales(rep, amount)`; insert sales of 70000 (Ravi) and 20000 (Kiran) in North on \'2026-07-02\'; show `big_sales`.', 'Nayi row par WHEN wala trigger: sirf **badi** sales (amount ≥ 60000) `big_sales(rep, amount)` mein darj karo; North mein \'2026-07-02\' ko 70000 (Ravi) aur 20000 (Kiran) ki sales daalo; `big_sales` dikhao.', c`CREATE TABLE big_sales (rep TEXT, amount INTEGER); CREATE TRIGGER trg_big AFTER INSERT ON sales WHEN NEW.amount >= 60000 BEGIN INSERT INTO big_sales VALUES (NEW.rep, NEW.amount); END; INSERT INTO sales (region, rep, product, amount, sale_date) VALUES ('North', 'Ravi', 'X', 70000, '2026-07-02'), ('North', 'Kiran', 'Y', 20000, '2026-07-02'); SELECT * FROM big_sales;`),
  task('Mark orders as paid automatically: add `paid INTEGER DEFAULT 0` to orders and an AFTER INSERT trigger on payments that sets `paid = 1` for `NEW.order_id`; insert a payment for order **8**; show order 8\'s `paid`.', 'Orders ko apne aap paid mark karo: orders mein `paid INTEGER DEFAULT 0` jodo aur payments par AFTER INSERT trigger jo `NEW.order_id` ke liye `paid = 1` kare; order **8** ka payment daalo; order 8 ka `paid`.', c`ALTER TABLE orders ADD COLUMN paid INTEGER DEFAULT 0; CREATE TRIGGER trg_paid AFTER INSERT ON payments BEGIN UPDATE orders SET paid = 1 WHERE id = NEW.order_id; END; INSERT INTO payments (order_id, amount, method, paid_on) VALUES (8, 300, 'UPI', '2026-03-12'); SELECT paid FROM orders WHERE id = 8;`),
  task('A BEFORE INSERT validation using another table: skip enrollments whose `course_id` doesn\'t exist in courses; insert (1, 99, \'2026-06-01\') and (2, 2, \'2026-06-01\'); show the number of enrollments `n`.', 'Doosri table se BEFORE INSERT validation: jinka `course_id` courses mein nahi, wo enrollments chhodo; (1, 99, \'2026-06-01\') aur (2, 2, \'2026-06-01\') daalo; enrollments ki ginti `n`.', c`CREATE TRIGGER trg_enroll_check BEFORE INSERT ON enrollments WHEN NOT EXISTS (SELECT 1 FROM courses WHERE id = NEW.course_id) BEGIN SELECT RAISE(IGNORE); END; INSERT INTO enrollments VALUES (1, 99, '2026-06-01'), (2, 2, '2026-06-01'); SELECT COUNT(*) AS n FROM enrollments;`),
  task('An `updated_at` trigger: add `updated_at TEXT` to customers and an AFTER UPDATE OF city trigger setting it to \'2026-06-20\'; move Imran Ali to Pune; show `name`, `city`, `updated_at` of rows where updated_at is not NULL.', '`updated_at` trigger: customers mein `updated_at TEXT` jodo aur AFTER UPDATE OF city trigger jo use \'2026-06-20\' kare; Imran Ali ko Pune le jao; jahan updated_at NULL nahi un rows ka `name`, `city`, `updated_at`.', c`ALTER TABLE customers ADD COLUMN updated_at TEXT; CREATE TRIGGER trg_touch AFTER UPDATE OF city ON customers BEGIN UPDATE customers SET updated_at = '2026-06-20' WHERE id = NEW.id; END; UPDATE customers SET city = 'Pune' WHERE name = 'Imran Ali'; SELECT name, city, updated_at FROM customers WHERE updated_at IS NOT NULL;`),
);
