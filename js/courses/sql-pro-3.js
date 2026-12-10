// SQL, part 3: performance, transactions, triggers, procedures, JSON, regex, security, MySQL administration, metadata, interview. Original lessons.
// Runnable blocks use SQLite (in the browser). MySQL, PostgreSQL and SQL Server syntax is shown with run: false.
const c = (s, ...v) => String.raw(s, ...v).replaceAll('‹', '`');

export const sqlAdvanced = {
  title: { en: 'Advanced SQL', hi: 'Advanced SQL' },
  lessons: [
    {
      id: 'indexes-explain',
      title: { en: 'Indexes, EXPLAIN, full-text search and performance', hi: 'Indexes, EXPLAIN, full-text search aur performance' },
      blocks: [
        { en: `An **index** is like the index at the back of a book: instead of reading every page (a **full table scan**), the database jumps straight to the matching rows. Most indexes are B-trees, sorted so lookups, ranges and sorting are fast.

- \`CREATE INDEX idx_orders_customer ON orders (customer_id);\`
- \`CREATE UNIQUE INDEX …\` also forbids duplicates. Primary keys and \`UNIQUE\` columns are indexed automatically.
- **Composite index** \`(city, joined_on)\` helps queries filtering on \`city\`, or on \`city\` and \`joined_on\`, but not on \`joined_on\` alone: the **leftmost prefix** rule.
- A **covering index** contains every column a query needs, so the table itself is never read.

**Costs**: indexes take space and slow down \`INSERT\`/\`UPDATE\`/\`DELETE\` (each index must be updated). Index the columns you search, join and sort on, not everything.

**When an index can't help**: a function on the column (\`WHERE upper(name) = …\`), a leading wildcard (\`LIKE '%sharma'\`), mismatched types, or a condition that matches most of the table.

**EXPLAIN** shows the plan the database chose: SQLite \`EXPLAIN QUERY PLAN\`, MySQL \`EXPLAIN\` and \`EXPLAIN ANALYZE\` (actually runs it and shows timings), \`DESCRIBE\` for table structure.`,
          hi: `**Index** kitaab ke peeche wale index jaisa hai: har page padhne (**full table scan**) ki jagah database seedha match hone wali rows par pahunchta hai. Zyaadatar indexes B-trees hote hain, sorted, isliye dhundhna, ranges aur sorting tez hote hain.

- \`CREATE INDEX idx_orders_customer ON orders (customer_id);\`
- \`CREATE UNIQUE INDEX …\` duplicates par bhi rok lagata hai. Primary keys aur \`UNIQUE\` columns apne aap indexed hote hain.
- **Composite index** \`(city, joined_on)\` \`city\` par, ya \`city\` aur \`joined_on\` dono par filter karne wali queries ki madad karta hai, lekin sirf \`joined_on\` par nahi: **leftmost prefix** niyam.
- **Covering index** mein query ke saare columns hote hain, isliye table khud kabhi padhi nahi jaati.

**Kharcha**: indexes jagah lete hain aur \`INSERT\`/\`UPDATE\`/\`DELETE\` dheema karte hain (har index update hota hai). Jin columns par search, join aur sort karte ho unhe index karo, sab ko nahi.

**Kab index kaam nahi aata**: column par function (\`WHERE upper(name) = …\`), shuru mein wildcard (\`LIKE '%sharma'\`), types ka mismatch, ya aisi shart jo table ka zyaadatar hissa match kare.

**EXPLAIN** database ka chuna plan dikhata hai: SQLite \`EXPLAIN QUERY PLAN\`, MySQL \`EXPLAIN\` aur \`EXPLAIN ANALYZE\` (sach mein chala ke timings dikhata hai), table structure ke liye \`DESCRIBE\`.` },
        { code: c`EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 3;        -- SCAN orders (reads every row)

CREATE INDEX idx_orders_customer ON orders (customer_id);
EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 3;        -- SEARCH orders USING INDEX

CREATE INDEX idx_emp_city_joined ON employees (city, joined_on);
EXPLAIN QUERY PLAN SELECT name FROM employees WHERE city = 'Mumbai' AND joined_on > '2020-01-01';
EXPLAIN QUERY PLAN SELECT name FROM employees WHERE joined_on > '2020-01-01';   -- can't use it: not leftmost
EXPLAIN QUERY PLAN SELECT name FROM employees WHERE upper(city) = 'MUMBAI';    -- function hides the index

CREATE INDEX idx_products_cat_price ON products (category, price);
EXPLAIN QUERY PLAN SELECT category, price FROM products WHERE category = 'Electronics';  -- COVERING INDEX
SELECT name, tbl_name FROM sqlite_master WHERE type = 'index';` },
        { en: `**Full-text search** finds words inside long text quickly and ranks the results, which \`LIKE '%word%'\` can't do well. MySQL: a \`FULLTEXT\` index with \`MATCH (title, body) AGAINST ('python loops')\`, in natural-language or boolean mode (\`+python -java\`). SQLite: the FTS5 extension (a virtual table you search with \`MATCH\`). PostgreSQL: \`tsvector\` and \`to_tsquery\`.

**Everyday performance tips**: select only the columns you need (not \`SELECT *\`); filter early with indexed \`WHERE\` conditions; use \`LIMIT\`; avoid running one query per row from app code (the "N+1" problem; use a join); keep statistics fresh (\`ANALYZE\`); and turn on MySQL's **slow query log** to find the real culprits.`,
          hi: `**Full-text search** lambe text ke andar shabd jaldi dhundhta hai aur results ko rank karta hai, jo \`LIKE '%word%'\` theek se nahi kar paata. MySQL: \`FULLTEXT\` index aur \`MATCH (title, body) AGAINST ('python loops')\`, natural-language ya boolean mode (\`+python -java\`) mein. SQLite: FTS5 extension (ek virtual table jise \`MATCH\` se search karte ho). PostgreSQL: \`tsvector\` aur \`to_tsquery\`.

**Roz ki performance tips**: sirf zaroori columns select karo (\`SELECT *\` nahi); indexed \`WHERE\` shartein se jaldi filter karo; \`LIMIT\` use karo; app code se har row ke liye ek query mat chalao ("N+1" problem; join use karo); statistics taaza rakho (\`ANALYZE\`); aur asli gunahgaar dhundhne ke liye MySQL ka **slow query log** chalu karo.` },
        { run: false, code: c`-- MySQL
CREATE INDEX idx_orders_customer ON orders (customer_id);
CREATE UNIQUE INDEX idx_users_email ON users (email);
SHOW INDEX FROM orders;
DROP INDEX idx_orders_customer ON orders;
EXPLAIN SELECT * FROM orders WHERE customer_id = 3;        -- look at "type" (ALL = full scan, ref = index) and "rows"
EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 3;
ANALYZE TABLE orders;                                       -- refresh statistics

-- Full-text search
CREATE TABLE articles (id INT PRIMARY KEY AUTO_INCREMENT, title VARCHAR(200), body TEXT, FULLTEXT (title, body)) ENGINE = InnoDB;
SELECT id, title, MATCH (title, body) AGAINST ('python loops') AS score
FROM articles WHERE MATCH (title, body) AGAINST ('python loops') ORDER BY score DESC;
SELECT title FROM articles WHERE MATCH (title, body) AGAINST ('+python -java' IN BOOLEAN MODE);

-- SQLite FTS5
CREATE VIRTUAL TABLE docs USING fts5(title, body);
SELECT title FROM docs WHERE docs MATCH 'python AND loops' ORDER BY rank;` },
        {
          exercise: {
            task: { en: 'Create an index called `idx_students_city` on `students(city)`. Then list it by selecting `name` from `sqlite_master` where `type = \'index\'` and the name is `idx_students_city`.', hi: '`students(city)` par `idx_students_city` naam ka index banao. Phir `sqlite_master` se `name` select karke use dikhao jahan `type = \'index\'` aur naam `idx_students_city` ho.' },
            starter: "SELECT name FROM sqlite_master WHERE type = 'index' AND name = 'idx_students_city';",
            expect: "CREATE INDEX idx_students_city ON students (city); SELECT name FROM sqlite_master WHERE type = 'index' AND name = 'idx_students_city';",
            solution: "CREATE INDEX idx_students_city ON students (city);\nSELECT name FROM sqlite_master WHERE type = 'index' AND name = 'idx_students_city';",
          },
        },
      ],
    },
    {
      id: 'transactions-locks',
      title: { en: 'Transactions, isolation, locks and error codes', hi: 'Transactions, isolation, locks aur error codes' },
      blocks: [
        { en: `A **transaction** groups statements so they succeed or fail **together**. Moving ₹500 from Asha to Ravi is two updates; if the second fails, the first must be undone.

- \`BEGIN\` (MySQL also \`START TRANSACTION\`) … \`COMMIT\` saves everything; \`ROLLBACK\` undoes everything since \`BEGIN\`.
- \`SAVEPOINT name\`, \`ROLLBACK TO name\`, \`RELEASE name\` undo part of a transaction.
- Without \`BEGIN\`, each statement is its own transaction (**autocommit**).

**ACID** describes what transactions guarantee: **Atomic** (all or nothing), **Consistent** (constraints hold before and after), **Isolated** (running transactions don't see each other's half-done work), **Durable** (once committed, it survives a crash).

**Isolation levels** trade safety for speed: \`READ UNCOMMITTED\` (can see others' uncommitted "dirty" data), \`READ COMMITTED\`, \`REPEATABLE READ\` (MySQL InnoDB's default: re-reading a row gives the same answer), \`SERIALIZABLE\` (as if transactions ran one at a time).`,
          hi: `**Transaction** statements ko group karta hai taaki wo **saath** safal ya fail hon. Asha se Ravi ko ₹500 bhejna do updates hain; doosra fail ho to pehla wapas hona chahiye.

- \`BEGIN\` (MySQL mein \`START TRANSACTION\` bhi) … \`COMMIT\` sab save karta hai; \`ROLLBACK\` \`BEGIN\` ke baad ka sab ulta karta hai.
- \`SAVEPOINT name\`, \`ROLLBACK TO name\`, \`RELEASE name\` transaction ka ek hissa ulta karte hain.
- \`BEGIN\` ke bina har statement apna transaction hai (**autocommit**).

**ACID** batata hai transactions kya pakka karte hain: **Atomic** (sab ya kuch nahi), **Consistent** (pehle aur baad constraints sahi), **Isolated** (chal rahe transactions ek doosre ka adhoora kaam nahi dekhte), **Durable** (commit ke baad crash mein bhi bacha rahe).

**Isolation levels** suraksha aur speed ke beech saude hain: \`READ UNCOMMITTED\` (doosron ka bina commit "dirty" data dikh sakta hai), \`READ COMMITTED\`, \`REPEATABLE READ\` (MySQL InnoDB ka default: row dobara padhne par same jawab), \`SERIALIZABLE\` (jaise transactions ek-ek karke chale).` },
        { code: c`CREATE TABLE accounts (name TEXT PRIMARY KEY, balance INTEGER NOT NULL CHECK (balance >= 0));
INSERT INTO accounts VALUES ('Asha', 1000), ('Ravi', 200);

-- A transfer that we cancel
BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE name = 'Asha';
UPDATE accounts SET balance = balance + 500 WHERE name = 'Ravi';
ROLLBACK;                                     -- as if nothing happened
SELECT 'after rollback' AS step, * FROM accounts;

-- A transfer that we keep, with a savepoint for a fee we change our mind about
BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE name = 'Asha';
UPDATE accounts SET balance = balance + 500 WHERE name = 'Ravi';
SAVEPOINT before_fee;
UPDATE accounts SET balance = balance - 10 WHERE name = 'Ravi';
ROLLBACK TO before_fee;                       -- undo only the fee
COMMIT;
SELECT 'after commit' AS step, * FROM accounts;` },
        { en: `**Locks** stop two transactions changing the same data at once. InnoDB locks individual **rows**; \`SELECT … FOR UPDATE\` locks the rows you read so nobody changes them before you update. Two transactions each waiting for the other's lock is a **deadlock**: MySQL kills one of them (error 1213) and the app should retry. MySQL also has whole-table \`LOCK TABLES … READ/WRITE\` and \`UNLOCK TABLES\`, mostly for maintenance. The old MyISAM engine has table locks only and **no transactions**.

**MySQL error codes you'll meet**: 1045 access denied (wrong user or password), 1049 unknown database, 1054 unknown column, 1062 duplicate entry (unique key), 1064 syntax error, 1146 table doesn't exist, 1205 lock wait timeout, 1213 deadlock, 1216/1451/1452 foreign key failures, 2002/2003 can't connect to the server.`,
          hi: `**Locks** do transactions ko ek hi data ek saath badalne se rokte hain. InnoDB alag-alag **rows** lock karta hai; \`SELECT … FOR UPDATE\` padhi hui rows lock kar deta hai taaki aapke update se pehle koi unhe na badle. Do transactions ka ek doosre ke lock ka intezaar karna **deadlock** hai: MySQL ek ko khatam kar deta hai (error 1213) aur app ko dobara koshish karni chahiye. MySQL mein poori table ke \`LOCK TABLES … READ/WRITE\` aur \`UNLOCK TABLES\` bhi hain, zyaadatar maintenance ke liye. Purane MyISAM engine mein sirf table locks hain aur **transactions nahi**.

**MySQL error codes jo milenge**: 1045 access denied (galat user ya password), 1049 unknown database, 1054 unknown column, 1062 duplicate entry (unique key), 1064 syntax error, 1146 table nahi hai, 1205 lock wait timeout, 1213 deadlock, 1216/1451/1452 foreign key failures, 2002/2003 server se connect nahi hua.` },
        { run: false, code: c`-- MySQL
SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;
SELECT @@transaction_isolation, @@autocommit;

START TRANSACTION;
SELECT balance FROM accounts WHERE name = 'Asha' FOR UPDATE;   -- lock Asha's row
UPDATE accounts SET balance = balance - 500 WHERE name = 'Asha';
UPDATE accounts SET balance = balance + 500 WHERE name = 'Ravi';
COMMIT;

LOCK TABLES accounts WRITE;          -- nobody else can read or write it now
-- ... maintenance ...
UNLOCK TABLES;

SHOW ENGINE INNODB STATUS;           -- includes the latest deadlock

-- SQL Server: TRY/CATCH around a transaction
BEGIN TRY
  BEGIN TRANSACTION;
  UPDATE accounts SET balance = balance - 500 WHERE name = 'Asha';
  UPDATE accounts SET balance = balance + 500 WHERE name = 'Ravi';
  COMMIT;
END TRY
BEGIN CATCH
  ROLLBACK;
  SELECT ERROR_NUMBER() AS code, ERROR_MESSAGE() AS message;
END CATCH;` },
        {
          exercise: {
            task: { en: 'Inside a transaction, move ₹300 from `Asha` to `Ravi` and commit. Then select every account ordered by `name`.', hi: 'Ek transaction ke andar `Asha` se `Ravi` ko ₹300 bhejo aur commit karo. Phir saare accounts `name` ke order mein select karo.' },
            starter: "CREATE TABLE accounts (name TEXT PRIMARY KEY, balance INTEGER);\nINSERT INTO accounts VALUES ('Asha', 1000), ('Ravi', 200);\n-- transfer here\n",
            expect: "CREATE TABLE accounts (name TEXT PRIMARY KEY, balance INTEGER); INSERT INTO accounts VALUES ('Asha', 1000), ('Ravi', 200); BEGIN; UPDATE accounts SET balance = balance - 300 WHERE name = 'Asha'; UPDATE accounts SET balance = balance + 300 WHERE name = 'Ravi'; COMMIT; SELECT * FROM accounts ORDER BY name;",
            solution: "CREATE TABLE accounts (name TEXT PRIMARY KEY, balance INTEGER);\nINSERT INTO accounts VALUES ('Asha', 1000), ('Ravi', 200);\nBEGIN;\nUPDATE accounts SET balance = balance - 300 WHERE name = 'Asha';\nUPDATE accounts SET balance = balance + 300 WHERE name = 'Ravi';\nCOMMIT;\nSELECT * FROM accounts ORDER BY name;",
          },
        },
      ],
    },
    {
      id: 'triggers',
      title: { en: 'Triggers', hi: 'Triggers' },
      blocks: [
        { en: `A **trigger** is SQL that runs **automatically** when rows change: \`BEFORE\` or \`AFTER\` an \`INSERT\`, \`UPDATE\` or \`DELETE\`, once \`FOR EACH ROW\`.

- Inside it, \`NEW.col\` is the row being inserted or the updated values; \`OLD.col\` is the row before an update or delete.
- \`WHEN condition\` (SQLite) limits when it fires; MySQL uses \`IF … THEN … END IF\` inside the body.
- Common uses: **audit logs** (who changed what), keeping **stock or totals** in sync, filling \`updated_at\`, and **validation** (SQLite \`RAISE(ABORT, 'message')\` or \`RAISE(IGNORE)\`; MySQL \`SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = '…'\`).
- \`INSTEAD OF\` triggers on views make the view writable.

Use triggers carefully: the logic is hidden from anyone reading only the app code, and chains of triggers get hard to debug.`,
          hi: `**Trigger** wo SQL hai jo rows badalne par **apne aap** chalta hai: \`INSERT\`, \`UPDATE\` ya \`DELETE\` ke \`BEFORE\` ya \`AFTER\`, \`FOR EACH ROW\` ek baar.

- Andar \`NEW.col\` daali ja rahi row ya nayi values hai; \`OLD.col\` update ya delete se pehle ki row.
- \`WHEN condition\` (SQLite) tay karta hai kab chale; MySQL body ke andar \`IF … THEN … END IF\` use karta hai.
- Aam use: **audit logs** (kisne kya badla), **stock ya totals** ko sync rakhna, \`updated_at\` bharna, aur **validation** (SQLite \`RAISE(ABORT, 'message')\` ya \`RAISE(IGNORE)\`; MySQL \`SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = '…'\`).
- Views par \`INSTEAD OF\` triggers view ko writable banate hain.

Triggers dhyaan se use karo: sirf app code padhne wale se logic chhupa rehta hai, aur triggers ki chain debug karna mushkil hai.` },
        { code: c`-- 1. Audit log of salary changes
CREATE TABLE salary_log (employee_id INTEGER, old_salary INTEGER, new_salary INTEGER, changed_on TEXT);
CREATE TRIGGER log_salary AFTER UPDATE OF salary ON employees
WHEN OLD.salary <> NEW.salary
BEGIN
  INSERT INTO salary_log VALUES (NEW.id, OLD.salary, NEW.salary, datetime('now'));
END;

UPDATE employees SET salary = salary * 1.10 WHERE department = 'Support';
UPDATE employees SET city = 'Noida' WHERE id = 6;          -- not a salary change: no log
SELECT e.name, l.old_salary, l.new_salary FROM salary_log l JOIN employees e ON e.id = l.employee_id;

-- 2. Keep stock in sync when an order arrives, and quietly skip impossible orders
CREATE TRIGGER check_stock BEFORE INSERT ON orders
WHEN NEW.quantity > (SELECT stock FROM products WHERE id = NEW.product_id)
BEGIN
  SELECT RAISE(IGNORE);                                     -- drop this row (ABORT would stop with an error)
END;
CREATE TRIGGER reduce_stock AFTER INSERT ON orders
BEGIN
  UPDATE products SET stock = stock - NEW.quantity WHERE id = NEW.product_id;
END;

INSERT INTO orders (customer_id, product_id, quantity, order_date) VALUES (1, 5, 3, '2026-06-01');    -- ok
INSERT INTO orders (customer_id, product_id, quantity, order_date) VALUES (1, 6, 1, '2026-06-01');    -- stock is 0: skipped
SELECT id, name, stock FROM products WHERE id IN (5, 6);
SELECT COUNT(*) AS orders_now FROM orders;` },
        { run: false, code: c`-- MySQL (the DELIMITER line lets the body contain semicolons in the mysql client)
DELIMITER //
CREATE TRIGGER set_updated BEFORE UPDATE ON products
FOR EACH ROW
BEGIN
  SET NEW.updated_at = NOW();
  IF NEW.price < 0 THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Price cannot be negative';
  END IF;
END //
DELIMITER ;

SHOW TRIGGERS;
DROP TRIGGER IF EXISTS set_updated;` },
        {
          exercise: {
            task: { en: 'Create `deleted_products (name TEXT)` and a trigger that copies the name of every deleted product into it. Delete product `6`, then select everything from `deleted_products`.', hi: '`deleted_products (name TEXT)` banao aur ek trigger jo har delete hue product ka naam usme copy kare. Product `6` delete karo, phir `deleted_products` se sab select karo.' },
            starter: 'CREATE TABLE deleted_products (name TEXT);\n',
            expect: 'CREATE TABLE deleted_products (name TEXT); CREATE TRIGGER keep_deleted AFTER DELETE ON products BEGIN INSERT INTO deleted_products VALUES (OLD.name); END; DELETE FROM products WHERE id = 6; SELECT * FROM deleted_products;',
            solution: 'CREATE TABLE deleted_products (name TEXT);\nCREATE TRIGGER keep_deleted AFTER DELETE ON products\nBEGIN\n  INSERT INTO deleted_products VALUES (OLD.name);\nEND;\nDELETE FROM products WHERE id = 6;\nSELECT * FROM deleted_products;',
          },
        },
      ],
    },
    {
      id: 'procedures-functions',
      title: { en: 'Stored procedures, functions, variables, prepared statements, events', hi: 'Stored procedures, functions, variables, prepared statements, events' },
      blocks: [
        { en: `Server databases can store **programs** next to the data:

- **Stored procedure**: a named block of SQL with parameters (\`IN\`, \`OUT\`, \`INOUT\`), called with \`CALL transfer(1, 2, 500)\`. It can run several statements, use variables, loops (\`WHILE\`, \`LOOP\`, \`REPEAT\`), \`IF\`/\`CASE\`, cursors (row by row) and error handlers.
- **Stored function**: returns one value and can be used inside queries: \`SELECT name, gst(price) FROM products\`.
- **Variables**: MySQL session variables start with \`@\` (\`SET @limit = 5;\`), and procedures declare local ones with \`DECLARE\`. SQL Server uses \`DECLARE @x INT\`, PostgreSQL uses \`DO $$ … $$\` blocks and PL/pgSQL, Oracle uses PL/SQL. These are **execution blocks**: procedural code inside the database.
- **Prepared statements**: \`PREPARE stmt FROM 'SELECT … WHERE id = ?'; EXECUTE stmt USING @id; DEALLOCATE PREPARE stmt;\`. The query is parsed once and values are sent separately, which is faster for repeats and **safe from SQL injection**.
- **Events** (MySQL's scheduler): \`CREATE EVENT … ON SCHEDULE EVERY 1 DAY DO …\` runs SQL on a timetable, like nightly clean-ups.

SQLite has none of these (your app's code plays that role), but a CTE can hold "variables" for one query, as shown below.`,
          hi: `Server databases data ke saath **programs** bhi rakh sakte hain:

- **Stored procedure**: parameters (\`IN\`, \`OUT\`, \`INOUT\`) wala SQL ka naam wala block, \`CALL transfer(1, 2, 500)\` se call hota hai. Ye kai statements, variables, loops (\`WHILE\`, \`LOOP\`, \`REPEAT\`), \`IF\`/\`CASE\`, cursors (row-by-row) aur error handlers chala sakta hai.
- **Stored function**: ek value lautata hai aur queries ke andar use ho sakta hai: \`SELECT name, gst(price) FROM products\`.
- **Variables**: MySQL session variables \`@\` se shuru (\`SET @limit = 5;\`), aur procedures local wale \`DECLARE\` se banate hain. SQL Server \`DECLARE @x INT\`, PostgreSQL \`DO $$ … $$\` blocks aur PL/pgSQL, Oracle PL/SQL use karta hai. Ye **execution blocks** hain: database ke andar procedural code.
- **Prepared statements**: \`PREPARE stmt FROM 'SELECT … WHERE id = ?'; EXECUTE stmt USING @id; DEALLOCATE PREPARE stmt;\`. Query ek baar parse hoti hai aur values alag bheji jaati hain, jo dohraane mein tez aur **SQL injection se surakshit** hai.
- **Events** (MySQL ka scheduler): \`CREATE EVENT … ON SCHEDULE EVERY 1 DAY DO …\` timetable par SQL chalata hai, jaise raat ki safai.

SQLite mein inme se kuch nahi (aapki app ka code ye kaam karta hai), lekin ek query ke liye CTE "variables" rakh sakta hai, jaisa neeche dikhaya hai.` },
        { run: false, code: c`-- MySQL stored procedure with error handling
DELIMITER //
CREATE PROCEDURE transfer(IN from_id INT, IN to_id INT, IN amount DECIMAL(10, 2), OUT result VARCHAR(50))
BEGIN
  DECLARE current_balance DECIMAL(10, 2);
  DECLARE EXIT HANDLER FOR SQLEXCEPTION
  BEGIN
    ROLLBACK;
    SET result = 'failed';
  END;

  START TRANSACTION;
  SELECT balance INTO current_balance FROM accounts WHERE id = from_id FOR UPDATE;
  IF current_balance < amount THEN
    SET result = 'insufficient funds';
    ROLLBACK;
  ELSE
    UPDATE accounts SET balance = balance - amount WHERE id = from_id;
    UPDATE accounts SET balance = balance + amount WHERE id = to_id;
    COMMIT;
    SET result = 'ok';
  END IF;
END //

CREATE FUNCTION gst(price DECIMAL(10, 2)) RETURNS DECIMAL(10, 2) DETERMINISTIC
RETURN ROUND(price * 1.18, 2) //

CREATE PROCEDURE countdown(IN n INT)
BEGIN
  DECLARE i INT DEFAULT n;
  WHILE i > 0 DO
    SELECT i;
    SET i = i - 1;
  END WHILE;
END //
DELIMITER ;

CALL transfer(1, 2, 500, @r);
SELECT @r;
SELECT name, price, gst(price) FROM products;
SHOW PROCEDURE STATUS WHERE Db = 'shop';
DROP PROCEDURE IF EXISTS countdown;

-- Session variables and prepared statements
SET @min_marks = 80;
SELECT name FROM students WHERE marks >= @min_marks;
PREPARE find_student FROM 'SELECT name, city FROM students WHERE id = ?';
SET @id = 4;
EXECUTE find_student USING @id;
DEALLOCATE PREPARE find_student;

-- A scheduled event (the event scheduler must be ON)
CREATE EVENT purge_old_logs ON SCHEDULE EVERY 1 DAY
DO DELETE FROM logs WHERE created_at < NOW() - INTERVAL 30 DAY;

-- SQL Server execution block / PostgreSQL anonymous block
DECLARE @total INT = (SELECT COUNT(*) FROM students); PRINT @total;
DO $$ DECLARE total int; BEGIN SELECT count(*) INTO total FROM students; RAISE NOTICE 'Students: %', total; END $$;` },
        { code: c`-- SQLite: "variables" for one query through a CTE
WITH params(min_marks, city_filter) AS (SELECT 80, 'Delhi')
SELECT s.name, s.city, s.marks
FROM students s, params p
WHERE s.marks >= p.min_marks OR s.city = p.city_filter
ORDER BY s.marks DESC;

-- Re-usable logic: a view instead of a function
CREATE VIEW products_with_gst AS SELECT name, price, ROUND(price * 1.18, 2) AS gst_price FROM products;
SELECT * FROM products_with_gst WHERE gst_price < 300;` },
        {
          exercise: {
            task: { en: 'Use a CTE called `params` holding one value `min_marks = 85`, and list the `name` and `marks` of students with marks at or above it, highest first.', hi: 'Ek value `min_marks = 85` rakhne wala `params` naam ka CTE use karo, aur usse barabar ya zyada marks wale students ka `name` aur `marks` dikhao, sabse zyada pehle.' },
            starter: 'SELECT name, marks FROM students ORDER BY marks DESC;',
            expect: 'WITH params(min_marks) AS (SELECT 85) SELECT name, marks FROM students, params WHERE marks >= min_marks ORDER BY marks DESC;',
            solution: 'WITH params(min_marks) AS (SELECT 85)\nSELECT name, marks\nFROM students, params\nWHERE marks >= min_marks\nORDER BY marks DESC;',
          },
        },
      ],
    },
    {
      id: 'json-xml',
      title: { en: 'JSON (and XML) inside the database', hi: 'Database ke andar JSON (aur XML)' },
      blocks: [
        { en: `Modern databases can store and query **JSON** documents inside a column, handy for flexible settings, API responses or product attributes that differ per item.

| Job | SQLite (here) | MySQL |
|---|---|---|
| Read a value | \`json_extract(data, '$.city')\`, \`data ->> '$.city'\` | \`JSON_EXTRACT(data, '$.city')\`, \`data ->> '$.city'\` |
| Inside arrays | \`'$.skills[0]'\`, \`json_array_length(data, '$.skills')\` | \`'$.skills[0]'\`, \`JSON_LENGTH(data, '$.skills')\` |
| Build JSON | \`json_object('a', 1)\`, \`json_array(1, 2)\` | \`JSON_OBJECT\`, \`JSON_ARRAY\` |
| Change | \`json_set\`, \`json_insert\`, \`json_replace\`, \`json_remove\` | \`JSON_SET\`, \`JSON_INSERT\`, \`JSON_REPLACE\`, \`JSON_REMOVE\` |
| Rows → JSON | \`json_group_array\`, \`json_group_object\` | \`JSON_ARRAYAGG\`, \`JSON_OBJECTAGG\` |
| JSON → rows | \`json_each(data, '$.skills')\` | \`JSON_TABLE(…)\` |
| Search | \`EXISTS (SELECT 1 FROM json_each(…) WHERE value = 'sql')\` | \`JSON_CONTAINS(data, '"sql"', '$.skills')\` |

\`->\` returns JSON (strings keep their quotes), \`->>\` returns a plain SQL value. Path syntax: \`$\` is the whole document, \`.key\` a field, \`[0]\` an array item. MySQL's \`JSON\` column type validates the document; to search a JSON field fast, add a generated column on it and index that column.

**XML** gets similar support in some systems: SQL Server's \`FOR XML PATH\` and \`.value()\`, PostgreSQL's \`xpath()\`, MySQL's \`ExtractValue()\`. JSON has largely replaced it for new work.`,
          hi: `Aaj ke databases ek column ke andar **JSON** documents rakh aur query kar sakte hain, flexible settings, API responses ya har item ke alag product attributes ke liye kaam ka.

| Kaam | SQLite (yahan) | MySQL |
|---|---|---|
| Value padhna | \`json_extract(data, '$.city')\`, \`data ->> '$.city'\` | \`JSON_EXTRACT(data, '$.city')\`, \`data ->> '$.city'\` |
| Arrays ke andar | \`'$.skills[0]'\`, \`json_array_length(data, '$.skills')\` | \`'$.skills[0]'\`, \`JSON_LENGTH(data, '$.skills')\` |
| JSON banana | \`json_object('a', 1)\`, \`json_array(1, 2)\` | \`JSON_OBJECT\`, \`JSON_ARRAY\` |
| Badalna | \`json_set\`, \`json_insert\`, \`json_replace\`, \`json_remove\` | \`JSON_SET\`, \`JSON_INSERT\`, \`JSON_REPLACE\`, \`JSON_REMOVE\` |
| Rows → JSON | \`json_group_array\`, \`json_group_object\` | \`JSON_ARRAYAGG\`, \`JSON_OBJECTAGG\` |
| JSON → rows | \`json_each(data, '$.skills')\` | \`JSON_TABLE(…)\` |
| Dhundhna | \`EXISTS (SELECT 1 FROM json_each(…) WHERE value = 'sql')\` | \`JSON_CONTAINS(data, '"sql"', '$.skills')\` |

\`->\` JSON lautata hai (strings quotes ke saath), \`->>\` saadi SQL value. Path syntax: \`$\` poora document, \`.key\` ek field, \`[0]\` array ka item. MySQL ka \`JSON\` column type document check karta hai; JSON field mein tez search ke liye uspar generated column banao aur use index karo.

**XML** ko kuch systems mein aisa hi support hai: SQL Server ka \`FOR XML PATH\` aur \`.value()\`, PostgreSQL ka \`xpath()\`, MySQL ka \`ExtractValue()\`. Naye kaam mein JSON ne zyaadatar uski jagah le li hai.` },
        { code: c`CREATE TABLE profiles (id INTEGER PRIMARY KEY, data TEXT);
INSERT INTO profiles (data) VALUES
  ('{"name": "Asha", "city": "Delhi", "skills": ["sql", "python"], "social": {"github": "asha-dev"}}'),
  ('{"name": "Ravi", "city": "Pune", "skills": ["js", "css", "html"]}'),
  ('{"name": "Zoya", "city": "Kochi", "skills": []}');

SELECT data ->> '$.name' AS name,
       json_extract(data, '$.city') AS city,
       data -> '$.skills' AS skills_json,
       data ->> '$.skills[0]' AS first_skill,
       json_array_length(data, '$.skills') AS skill_count,
       COALESCE(data ->> '$.social.github', '-') AS github
FROM profiles;

-- Rows from a JSON array, and searching inside it
SELECT p.data ->> '$.name' AS name, s.value AS skill
FROM profiles p, json_each(p.data, '$.skills') s;
SELECT data ->> '$.name' AS knows_sql FROM profiles p
WHERE EXISTS (SELECT 1 FROM json_each(p.data, '$.skills') WHERE value = 'sql');

-- Change JSON and build JSON from rows
UPDATE profiles SET data = json_set(data, '$.city', 'New Delhi', '$.verified', json('true')) WHERE id = 1;
SELECT data FROM profiles WHERE id = 1;
SELECT json_group_array(json_object('name', name, 'marks', marks)) AS top_students
FROM students WHERE marks >= 90;` },
        { run: false, code: c`-- MySQL
CREATE TABLE profiles (id INT PRIMARY KEY AUTO_INCREMENT, data JSON NOT NULL,
  city VARCHAR(50) GENERATED ALWAYS AS (data ->> '$.city') STORED, INDEX (city));   -- indexable JSON field
SELECT data ->> '$.name', JSON_LENGTH(data, '$.skills') FROM profiles WHERE JSON_CONTAINS(data, '"sql"', '$.skills');
SELECT jt.skill FROM profiles,
  JSON_TABLE(data, '$.skills[*]' COLUMNS (skill VARCHAR(20) PATH '$')) AS jt;
SELECT JSON_ARRAYAGG(name), JSON_OBJECTAGG(name, marks) FROM students;

-- SQL Server XML
SELECT name, marks FROM students FOR XML PATH('student'), ROOT('students');
-- MySQL XML
SELECT ExtractValue('<student><name>Asha</name></student>', '/student/name');` },
        {
          exercise: {
            task: { en: 'From the inline `users` data, show each user\'s `name` (from `$.name`) and their number of `tags` as `tag_count`.', hi: 'Inline `users` data se har user ka `name` (`$.name` se) aur unke `tags` ki ginti `tag_count` ki tarah dikhao.' },
            starter: 'WITH users(doc) AS (VALUES\n  (\'{"name":"Om","tags":["a","b"]}\'),\n  (\'{"name":"Ira","tags":["x"]}\'),\n  (\'{"name":"Sam","tags":[]}\')\n)\nSELECT doc FROM users;',
            expect: 'WITH users(doc) AS (VALUES (\'{"name":"Om","tags":["a","b"]}\'), (\'{"name":"Ira","tags":["x"]}\'), (\'{"name":"Sam","tags":[]}\')) SELECT doc ->> \'$.name\' AS name, json_array_length(doc, \'$.tags\') AS tag_count FROM users;',
            solution: 'WITH users(doc) AS (VALUES\n  (\'{"name":"Om","tags":["a","b"]}\'),\n  (\'{"name":"Ira","tags":["x"]}\'),\n  (\'{"name":"Sam","tags":[]}\')\n)\nSELECT doc ->> \'$.name\' AS name,\n       json_array_length(doc, \'$.tags\') AS tag_count\nFROM users;',
          },
        },
      ],
    },
    {
      id: 'regex-sql',
      title: { en: 'Pattern matching: REGEXP and GLOB', hi: 'Pattern matching: REGEXP aur GLOB' },
      blocks: [
        { en: `When \`LIKE\` isn't powerful enough, use **regular expressions** (the same pattern language you learnt in Python and JavaScript):

| Database | Syntax |
|---|---|
| MySQL 8 | \`col REGEXP '^[6-9][0-9]{9}$'\` (or \`RLIKE\`), \`REGEXP_LIKE(col, pat, 'i')\`, \`REGEXP_REPLACE\`, \`REGEXP_SUBSTR\`, \`REGEXP_INSTR\` |
| PostgreSQL | \`col ~ 'pat'\`, \`~*\` (ignore case), \`!~\`, \`regexp_replace\`, \`regexp_matches\` |
| SQL Server | no regex until 2025; uses \`LIKE\` with \`[a-z]\` ranges |
| SQLite | the \`REGEXP\` operator exists, but only works when the app registers a function (not available here). Use \`GLOB\` |

**SQLite GLOB** is a case-sensitive pattern with Unix-style wildcards: \`*\` (any characters), \`?\` (one character), \`[abc]\` (one of), \`[a-z]\` (range), \`[^0-9]\` (not). It covers many everyday checks: "starts with a capital vowel", "contains a digit", "ends in .pdf".`,
          hi: `Jab \`LIKE\` kaafi na ho, **regular expressions** use karo (wahi pattern language jo Python aur JavaScript mein seekhi):

| Database | Syntax |
|---|---|
| MySQL 8 | \`col REGEXP '^[6-9][0-9]{9}$'\` (ya \`RLIKE\`), \`REGEXP_LIKE(col, pat, 'i')\`, \`REGEXP_REPLACE\`, \`REGEXP_SUBSTR\`, \`REGEXP_INSTR\` |
| PostgreSQL | \`col ~ 'pat'\`, \`~*\` (case ignore), \`!~\`, \`regexp_replace\`, \`regexp_matches\` |
| SQL Server | 2025 tak regex nahi; \`[a-z]\` ranges wala \`LIKE\` |
| SQLite | \`REGEXP\` operator hai, lekin tabhi chalta hai jab app ek function register kare (yahan nahi). \`GLOB\` use karo |

**SQLite GLOB** case-sensitive pattern hai Unix jaise wildcards ke saath: \`*\` (kitne bhi characters), \`?\` (ek character), \`[abc]\` (inme se ek), \`[a-z]\` (range), \`[^0-9]\` (nahi). Roz ki kai jaanch isse ho jaati hai: "capital vowel se shuru", "andar digit hai", ".pdf par khatam".` },
        { code: c`SELECT name FROM employees WHERE name GLOB '[AEIOU]*';           -- starts with a capital vowel
SELECT name FROM products WHERE name GLOB '*[0-9]*';             -- contains a digit
SELECT name FROM products WHERE name GLOB '*[(]*[)]*';           -- has something in brackets
SELECT name FROM employees WHERE name GLOB '* [MK]*';            -- surname starts with M or K
SELECT 'IMG_2026.JPG' GLOB '*.[Jj][Pp][Gg]' AS is_jpeg, 'abc' GLOB 'ABC' AS case_sensitive;

-- Validating a 10-digit Indian mobile number with GLOB
WITH phones(p) AS (VALUES ('9876543210'), ('1234567890'), ('98765'), ('7012345678'))
SELECT p, p GLOB '[6-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9]' AS valid FROM phones;` },
        { run: false, code: c`-- MySQL 8
SELECT name FROM students WHERE name REGEXP '^[AEIOU]';
SELECT phone FROM customers WHERE phone NOT REGEXP '^[6-9][0-9]{9}$';            -- bad numbers
SELECT email FROM users WHERE REGEXP_LIKE(email, '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$', 'i');
SELECT REGEXP_REPLACE('Call 98765-43210 now', '[^0-9]', '') AS digits_only;       -- 9876543210
SELECT REGEXP_SUBSTR('Order #A-1029 shipped', '[A-Z]-[0-9]+') AS order_code;      -- A-1029
SELECT REGEXP_INSTR('hello world', 'o') AS first_o;                               -- 5

-- PostgreSQL
SELECT name FROM students WHERE name ~* '^(a|e|i|o|u)';
SELECT regexp_replace('2026-01-26', '(\d+)-(\d+)-(\d+)', '\3/\2/\1');             -- 26/01/2026` },
        {
          exercise: {
            task: { en: 'List the `name` of every **student** whose name starts with a **capital vowel** (A, E, I, O or U). Use `GLOB`.', hi: 'Har us **student** ka `name` dikhao jiska naam **capital vowel** (A, E, I, O ya U) se shuru hota hai. `GLOB` use karo.' },
            starter: "SELECT name FROM students WHERE name LIKE 'A%';",
            expect: "SELECT name FROM students WHERE name GLOB '[AEIOU]*';",
            solution: "SELECT name FROM students WHERE name GLOB '[AEIOU]*';",
          },
        },
      ],
    },
    {
      id: 'security-users',
      title: { en: 'SQL injection, users, GRANT/REVOKE and passwords', hi: 'SQL injection, users, GRANT/REVOKE aur passwords' },
      blocks: [
        { en: `**SQL injection** is one of the most common and damaging security bugs. It happens when an app builds SQL by **gluing user input into the query text**:

\`"SELECT * FROM users WHERE name = '" + input + "'"\`

If someone types \`' OR '1'='1\`, the query becomes \`… WHERE name = '' OR '1'='1'\`, which is true for **every** row. Worse inputs can delete tables or read passwords.

**The fix: parameterised queries (prepared statements).** Send the SQL with placeholders and the values separately; the database never treats the values as code. Every language has them (examples below). Also:
- Give the app's database user **only the permissions it needs** (least privilege): a reporting app needs \`SELECT\`, not \`DROP\`.
- Never show raw database errors to users; validate input; keep the database off the public internet.
- Hash passwords with a slow algorithm (bcrypt, Argon2) in the app; never store them as plain text.

Run the next block to see injection happen:`,
          hi: `**SQL injection** sabse aam aur nuksaan wale security bugs mein se ek hai. Ye tab hota hai jab app **user ka input query ke text mein chipka kar** SQL banati hai:

\`"SELECT * FROM users WHERE name = '" + input + "'"\`

Agar koi \`' OR '1'='1\` type kare, to query \`… WHERE name = '' OR '1'='1'\` ban jaati hai, jo **har** row ke liye true hai. Aur bure inputs tables mita sakte hain ya passwords padh sakte hain.

**Ilaaj: parameterised queries (prepared statements).** SQL placeholders ke saath aur values alag bhejo; database values ko kabhi code nahi samajhta. Har language mein ye hai (neeche examples). Aur:
- App ke database user ko **sirf zaroori permissions** do (least privilege): reporting app ko \`SELECT\` chahiye, \`DROP\` nahi.
- Users ko kachche database errors mat dikhao; input check karo; database ko public internet se door rakho.
- Passwords ko app mein dheeme algorithm (bcrypt, Argon2) se hash karo; kabhi plain text mein mat rakho.

Injection hote hue dekhne ke liye agla block chalao:` },
        { code: c`CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, password_hash TEXT, is_admin INTEGER);
INSERT INTO users (name, password_hash, is_admin) VALUES
  ('asha', '$2b$12$9f…', 0), ('ravi', '$2b$12$k1…', 0), ('admin', '$2b$12$zz…', 1);

-- What the app meant to run when someone typed: asha
SELECT id, name FROM users WHERE name = 'asha';

-- What actually runs when an attacker types:  ' OR '1'='1
SELECT id, name, is_admin FROM users WHERE name = '' OR '1'='1';     -- every user leaks

-- And with:  ' UNION SELECT 1, password_hash, 1 FROM users --
SELECT id, name, is_admin FROM users WHERE name = '' UNION SELECT 1, password_hash, 1 FROM users --';` },
        { run: false, code: c`# Python (sqlite3 / mysql-connector): placeholders, values passed separately
cur.execute("SELECT id, name FROM users WHERE name = ?", (user_input,))          # sqlite3
cur.execute("SELECT id, name FROM users WHERE name = %s", (user_input,))         # MySQL drivers

// Node.js (mysql2)
const [rows] = await db.execute("SELECT id, name FROM users WHERE name = ?", [userInput]);

// PHP (PDO)
$stmt = $pdo->prepare("SELECT id, name FROM users WHERE name = :name");
$stmt->execute(['name' => $input]);

// Java (JDBC)
PreparedStatement ps = conn.prepareStatement("SELECT id, name FROM users WHERE name = ?");
ps.setString(1, input);` },
        { en: `**Users and permissions in MySQL**

- An account is \`'user'@'host'\`: \`'app'@'localhost'\` can only connect from the same machine; \`'%'\` means any host.
- \`CREATE USER\`, \`ALTER USER … IDENTIFIED BY\` (change password), \`RENAME USER\`, \`DROP USER\`.
- \`GRANT SELECT, INSERT ON shop.* TO 'app'@'localhost';\` gives rights on a database, a table (\`shop.orders\`) or even columns. \`REVOKE\` takes them back. \`SHOW GRANTS FOR …\` lists them. **Roles** (MySQL 8) bundle permissions.
- \`REQUIRE SSL\` forces encrypted connections; the client connects with \`--ssl-mode=REQUIRED\`.
- **Lost root password**: stop the server, start it with \`--skip-grant-tables --skip-networking\`, connect without a password, run \`FLUSH PRIVILEGES;\` then \`ALTER USER 'root'@'localhost' IDENTIFIED BY 'new-strong-password';\`, and restart normally. (MySQL 5.7+ also prints a temporary root password in the error log on first install.)`,
          hi: `**MySQL mein users aur permissions**

- Account \`'user'@'host'\` hota hai: \`'app'@'localhost'\` sirf usi machine se connect ho sakta hai; \`'%'\` matlab koi bhi host.
- \`CREATE USER\`, \`ALTER USER … IDENTIFIED BY\` (password badalna), \`RENAME USER\`, \`DROP USER\`.
- \`GRANT SELECT, INSERT ON shop.* TO 'app'@'localhost';\` database, table (\`shop.orders\`) ya columns par bhi adhikaar deta hai. \`REVOKE\` wapas leta hai. \`SHOW GRANTS FOR …\` list karta hai. **Roles** (MySQL 8) permissions ko bandle karte hain.
- \`REQUIRE SSL\` encrypted connections zaroori karta hai; client \`--ssl-mode=REQUIRED\` se connect karta hai.
- **Root password bhool gaye**: server roko, \`--skip-grant-tables --skip-networking\` ke saath shuru karo, bina password connect karo, \`FLUSH PRIVILEGES;\` phir \`ALTER USER 'root'@'localhost' IDENTIFIED BY 'new-strong-password';\` chalao, aur normal restart karo. (MySQL 5.7+ pehli install par error log mein ek temporary root password bhi likhta hai.)` },
        { run: false, code: c`-- MySQL accounts
CREATE USER 'report'@'%' IDENTIFIED BY 'S0me-Long-Passw0rd!';
CREATE USER 'app'@'localhost' IDENTIFIED BY 'An0ther-Long-One!' REQUIRE SSL;
GRANT SELECT ON shop.* TO 'report'@'%';
GRANT SELECT, INSERT, UPDATE, DELETE ON shop.* TO 'app'@'localhost';
GRANT SELECT (name, city) ON shop.employees TO 'report'@'%';      -- column-level: no salaries
REVOKE DELETE ON shop.* FROM 'app'@'localhost';
SHOW GRANTS FOR 'app'@'localhost';

CREATE ROLE 'analyst';
GRANT SELECT ON shop.* TO 'analyst';
GRANT 'analyst' TO 'report'@'%';
SET DEFAULT ROLE 'analyst' TO 'report'@'%';

ALTER USER 'app'@'localhost' IDENTIFIED BY 'Rotated-Passw0rd-2026';   -- change a password
DROP USER 'report'@'%';
SELECT user, host FROM mysql.user;

-- Standard SQL / PostgreSQL / SQL Server are similar
GRANT SELECT, INSERT ON orders TO app_user;
REVOKE INSERT ON orders FROM app_user;

# Reset a lost root password (shell)
sudo systemctl stop mysql
sudo mysqld_safe --skip-grant-tables --skip-networking &
mysql -u root
#   FLUSH PRIVILEGES;
#   ALTER USER 'root'@'localhost' IDENTIFIED BY 'new-strong-password';
sudo systemctl restart mysql
mysql -u app -p --ssl-mode=REQUIRED shop` },
        {
          exercise: {
            task: { en: 'An app runs `SELECT * FROM users WHERE name = \'<input>\'`. Write the **exact query** that runs when an attacker types `\' OR \'1\'=\'1` as the input (it returns every user). The `users` table is created for you.', hi: 'Ek app `SELECT * FROM users WHERE name = \'<input>\'` chalati hai. Wo **bilkul query** likho jo tab chalti hai jab attacker input mein `\' OR \'1\'=\'1` type karta hai (ye har user lautati hai). `users` table aapke liye bani hui hai.' },
            starter: "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT);\nINSERT INTO users (name) VALUES ('asha'), ('ravi'), ('admin');\nSELECT * FROM users WHERE name = 'asha';",
            expect: "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT); INSERT INTO users (name) VALUES ('asha'), ('ravi'), ('admin'); SELECT * FROM users WHERE name = '' OR '1'='1';",
            solution: "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT);\nINSERT INTO users (name) VALUES ('asha'), ('ravi'), ('admin');\nSELECT * FROM users WHERE name = '' OR '1'='1';",
          },
        },
      ],
    },
    {
      id: 'mysql-admin',
      title: { en: 'MySQL administration: install, client, config, logs, engines, backup, replication', hi: 'MySQL administration: install, client, config, logs, engines, backup, replication' },
      blocks: [
        { en: `This lesson is about **running a MySQL server**: work done in a terminal, not in this browser. Read the commands, then try them on your own computer or a free cloud database.

**Installing**: \`sudo apt install mysql-server\` (Ubuntu), the MySQL installer (Windows), Homebrew (macOS), or a **Docker** container (the easiest to throw away and recreate). Run \`mysql_secure_installation\` afterwards.

**The \`mysql\` client**: \`mysql -u root -p shop\` connects. Useful commands: \`SHOW DATABASES;\`, \`USE shop;\`, \`SHOW TABLES;\`, \`DESCRIBE t;\`, \`SOURCE script.sql;\` (run a file), \`\\G\` at the end of a query (one column per line), \`STATUS;\`, \`SHOW PROCESSLIST;\` (who is running what), \`KILL id;\`. Customise the prompt (like a shell's PS1) with \`prompt \\u@\\h [\\d]> \` or in the config file.

**Server information**: \`SELECT VERSION();\`, \`SHOW VARIABLES LIKE 'max_connections';\`, \`SHOW STATUS LIKE 'Threads_connected';\`, \`SELECT @@datadir, @@port;\`.`,
          hi: `Ye lesson **MySQL server chalane** ke baare mein hai: terminal ka kaam, is browser ka nahi. Commands padho, phir apne computer ya kisi free cloud database par try karo.

**Install**: \`sudo apt install mysql-server\` (Ubuntu), MySQL installer (Windows), Homebrew (macOS), ya **Docker** container (hatana aur dobara banana sabse aasaan). Baad mein \`mysql_secure_installation\` chalao.

**\`mysql\` client**: \`mysql -u root -p shop\` connect karta hai. Kaam ke commands: \`SHOW DATABASES;\`, \`USE shop;\`, \`SHOW TABLES;\`, \`DESCRIBE t;\`, \`SOURCE script.sql;\` (file chalao), query ke end mein \`\\G\` (har column alag line), \`STATUS;\`, \`SHOW PROCESSLIST;\` (kaun kya chala raha hai), \`KILL id;\`. Prompt (shell ke PS1 jaisa) \`prompt \\u@\\h [\\d]> \` se ya config file mein badlo.

**Server ki jaankari**: \`SELECT VERSION();\`, \`SHOW VARIABLES LIKE 'max_connections';\`, \`SHOW STATUS LIKE 'Threads_connected';\`, \`SELECT @@datadir, @@port;\`.` },
        { run: false, code: c`# docker-compose.yml: MySQL 8 with a persistent volume
services:
  db:
    image: mysql:8.4
    environment:
      MYSQL_ROOT_PASSWORD: change-me-root
      MYSQL_DATABASE: shop
      MYSQL_USER: app
      MYSQL_PASSWORD: change-me-app
    ports: ["3306:3306"]
    volumes: ["dbdata:/var/lib/mysql", "./init.sql:/docker-entrypoint-initdb.d/init.sql"]
volumes:
  dbdata:

# Start it, then open a client inside the container
docker compose up -d
docker compose exec db mysql -u app -p shop

# The mysql client
mysql -u root -p                       # asks for the password
mysql -h db.example.com -P 3306 -u app -p shop < schema.sql
mysql> SELECT * FROM orders WHERE id = 1\G
mysql> SOURCE /path/to/seed.sql;
mysql> SHOW PROCESSLIST;
mysql> prompt \u@\h [\d]>\_
mysql> SELECT VERSION(), @@hostname, @@port, @@datadir;
mysql> SHOW VARIABLES LIKE 'character_set%';` },
        { en: `**Configuration** lives in \`my.cnf\` (Linux: \`/etc/mysql/my.cnf\`; Windows: \`my.ini\`) under \`[mysqld]\`. The settings that matter most:
- \`innodb_buffer_pool_size\`: memory for caching data and indexes; on a database-only server, about 50 to 70% of RAM.
- \`max_connections\`, \`innodb_log_file_size\` / \`innodb_redo_log_capacity\`, \`tmp_table_size\`.
- \`slow_query_log = 1\` and \`long_query_time = 1\`: log queries slower than 1 second.

**Log files**: the **error log** (startup problems, crashes), the **general log** (every statement; only for short debugging), the **slow query log** (performance), and the **binary log** (every change; used for replication and point-in-time recovery).

**Storage engines**: **InnoDB** (default): transactions, row locks, foreign keys, crash recovery. **MyISAM** (old): table locks, no transactions, no foreign keys; convert with \`ALTER TABLE t ENGINE = InnoDB;\`. Others: MEMORY, ARCHIVE, CSV.

**Character sets and collations**: use \`utf8mb4\` (real UTF-8: Hindi, emoji, everything; MySQL's old \`utf8\` can't store emoji). The collation decides comparing and sorting: \`utf8mb4_0900_ai_ci\` is accent- and case-insensitive; \`_bin\` compares exact bytes.`,
          hi: `**Configuration** \`my.cnf\` (Linux: \`/etc/mysql/my.cnf\`; Windows: \`my.ini\`) mein \`[mysqld]\` ke neeche rehti hai. Sabse zaroori settings:
- \`innodb_buffer_pool_size\`: data aur indexes cache karne ki memory; sirf database wale server par RAM ka lagbhag 50 se 70%.
- \`max_connections\`, \`innodb_log_file_size\` / \`innodb_redo_log_capacity\`, \`tmp_table_size\`.
- \`slow_query_log = 1\` aur \`long_query_time = 1\`: 1 second se dheemi queries log karo.

**Log files**: **error log** (start hone ki problems, crashes), **general log** (har statement; sirf thodi der debugging ke liye), **slow query log** (performance), aur **binary log** (har badlaav; replication aur point-in-time recovery ke liye).

**Storage engines**: **InnoDB** (default): transactions, row locks, foreign keys, crash recovery. **MyISAM** (purana): table locks, transactions nahi, foreign keys nahi; \`ALTER TABLE t ENGINE = InnoDB;\` se badlo. Aur: MEMORY, ARCHIVE, CSV.

**Character sets aur collations**: \`utf8mb4\` use karo (asli UTF-8: Hindi, emoji, sab; MySQL ka purana \`utf8\` emoji nahi rakh sakta). Collation compare aur sort karna tay karta hai: \`utf8mb4_0900_ai_ci\` accent aur case ignore karta hai; \`_bin\` bilkul bytes compare karta hai.` },
        { run: false, code: c`# /etc/mysql/my.cnf
[mysqld]
innodb_buffer_pool_size = 4G
max_connections         = 300
slow_query_log          = 1
slow_query_log_file     = /var/log/mysql/slow.log
long_query_time         = 1
log_bin                 = /var/log/mysql/mysql-bin
server_id               = 1
character_set_server    = utf8mb4
collation_server        = utf8mb4_0900_ai_ci

[mysql]
prompt = "\\u@\\h [\\d]> "

-- SQL
SHOW ENGINES;
SELECT table_name, engine FROM information_schema.tables WHERE table_schema = 'shop';
ALTER TABLE old_logs ENGINE = InnoDB;                         -- MyISAM → InnoDB
ALTER DATABASE shop CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
ALTER TABLE customers CONVERT TO CHARACTER SET utf8mb4;
SET NAMES utf8mb4;                                            -- this connection
SHOW VARIABLES LIKE 'innodb_buffer_pool_size';
SHOW GLOBAL STATUS LIKE 'Slow_queries';` },
        { en: `**Backups and moving data**
- \`mysqldump\` writes a database as SQL statements; restore by feeding the file back to \`mysql\`. Add \`--single-transaction\` for a consistent InnoDB backup without locking. Big servers use physical backups (Percona XtraBackup, MySQL Enterprise Backup).
- **Importing CSV**: \`LOAD DATA INFILE\` (server-side file) or \`LOAD DATA LOCAL INFILE\` (client file) is far faster than many INSERTs; \`mysqlimport\` is its command-line wrapper. \`SELECT … INTO OUTFILE\` exports.

**Scaling and high availability**
- **Replication**: a **source** (primary) writes changes to its binary log; **replicas** copy and replay them. Use replicas for read traffic, backups and failover.
- **Clustering**: InnoDB Cluster / Group Replication (MySQL), Galera (MariaDB, Percona) keep several writable nodes in sync and fail over automatically.
- **Partitioning** splits one huge table into pieces by range, list or hash (for example one partition per year) so queries and deletes touch less data.`,
          hi: `**Backups aur data le jaana**
- \`mysqldump\` database ko SQL statements ki tarah likhta hai; file ko wapas \`mysql\` ko dekar restore karo. Bina lock ke consistent InnoDB backup ke liye \`--single-transaction\` jodo. Bade servers physical backups use karte hain (Percona XtraBackup, MySQL Enterprise Backup).
- **CSV import**: \`LOAD DATA INFILE\` (server ki file) ya \`LOAD DATA LOCAL INFILE\` (client ki file) bahut saare INSERTs se kahin tez hai; \`mysqlimport\` iska command-line roop hai. \`SELECT … INTO OUTFILE\` export karta hai.

**Scaling aur high availability**
- **Replication**: **source** (primary) badlaav apne binary log mein likhta hai; **replicas** unhe copy karke dobara chalate hain. Read traffic, backups aur failover ke liye replicas.
- **Clustering**: InnoDB Cluster / Group Replication (MySQL), Galera (MariaDB, Percona) kai writable nodes ko sync rakhte hain aur apne aap failover karte hain.
- **Partitioning** ek bahut badi table ko range, list ya hash se tukdon mein baant-ta hai (jaise har saal ka ek partition) taaki queries aur deletes kam data chhuyein.` },
        { run: false, code: c`# Backup and restore
mysqldump -u root -p --single-transaction --routines --triggers shop > shop_2026-12-10.sql
mysqldump -u root -p --all-databases | gzip > all.sql.gz
mysql -u root -p shop < shop_2026-12-10.sql

# Import a CSV
mysqlimport --local --fields-terminated-by=',' --ignore-lines=1 -u app -p shop /data/products.csv

-- SQL: import and export
LOAD DATA LOCAL INFILE '/data/products.csv' INTO TABLE products
  FIELDS TERMINATED BY ',' ENCLOSED BY '"' LINES TERMINATED BY '\n' IGNORE 1 LINES
  (name, category, price, stock);
SELECT * FROM orders INTO OUTFILE '/var/lib/mysql-files/orders.csv' FIELDS TERMINATED BY ',';

-- Replication (MySQL 8.0.23+ wording), run on the replica
CHANGE REPLICATION SOURCE TO SOURCE_HOST = '10.0.0.5', SOURCE_USER = 'repl', SOURCE_PASSWORD = '…',
  SOURCE_AUTO_POSITION = 1;
START REPLICA;
SHOW REPLICA STATUS\G

-- Partitioning by year
CREATE TABLE logs (id BIGINT NOT NULL, created DATE NOT NULL, msg TEXT, PRIMARY KEY (id, created))
PARTITION BY RANGE (YEAR(created)) (
  PARTITION p2025 VALUES LESS THAN (2026),
  PARTITION p2026 VALUES LESS THAN (2027),
  PARTITION pmax  VALUES LESS THAN MAXVALUE
);
ALTER TABLE logs DROP PARTITION p2025;        -- delete a whole year instantly` },
        { en: `SQLite has its own small "admin" side, which you can try right here: version, settings (\`PRAGMA\`) and integrity checks.`, hi: `SQLite ka apna chhota "admin" hissa hai, jo yahin try kar sakte ho: version, settings (\`PRAGMA\`) aur integrity checks.` },
        { code: c`SELECT sqlite_version() AS version;
PRAGMA page_size;
PRAGMA journal_mode;
PRAGMA encoding;
PRAGMA integrity_check;` },
        {
          exercise: {
            task: { en: 'Show the SQLite version this site runs, in a column named `version`.', hi: 'Ye site kaunsa SQLite version chalati hai, `version` naam ke column mein dikhao.' },
            starter: 'SELECT 1;',
            expect: 'SELECT sqlite_version() AS version;',
            solution: 'SELECT sqlite_version() AS version;',
          },
        },
      ],
    },
    {
      id: 'metadata-order-clean',
      title: { en: 'Information schema, order of execution and clean SQL', hi: 'Information schema, order of execution aur saaf SQL' },
      blocks: [
        { en: `**Metadata** is data about your database: which tables and columns exist, their types, keys and indexes.
- Standard \`INFORMATION_SCHEMA\` views (MySQL, PostgreSQL, SQL Server): \`SELECT table_name FROM information_schema.tables WHERE table_schema = 'shop';\` and \`information_schema.columns\`.
- MySQL shortcuts: \`SHOW TABLES\`, \`SHOW COLUMNS FROM t\`, \`DESCRIBE t\`, \`SHOW CREATE TABLE t\`.
- SQLite: the \`sqlite_master\` (or \`sqlite_schema\`) table and \`PRAGMA table_info(t)\`, also usable as a table: \`pragma_table_info('t')\`.

**Synonyms** (Oracle, SQL Server) are alternative names for objects: \`CREATE SYNONYM emp FOR hr.employees;\`.

**Logical order of execution**. You write \`SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT\`, but the database evaluates:

1. \`FROM\` and \`JOIN\` (which rows exist)
2. \`WHERE\` (filter rows)
3. \`GROUP BY\` (make groups)
4. \`HAVING\` (filter groups)
5. \`SELECT\` (compute columns, window functions)
6. \`DISTINCT\`
7. \`ORDER BY\`
8. \`LIMIT\` / \`OFFSET\`

That explains classic errors: a column alias from \`SELECT\` can't be used in \`WHERE\` (it doesn't exist yet), but can be used in \`ORDER BY\`; aggregates can't go in \`WHERE\` (groups don't exist yet), so they go in \`HAVING\`.`,
          hi: `**Metadata** aapke database ke baare mein data hai: kaunsi tables aur columns hain, unke types, keys aur indexes.
- Standard \`INFORMATION_SCHEMA\` views (MySQL, PostgreSQL, SQL Server): \`SELECT table_name FROM information_schema.tables WHERE table_schema = 'shop';\` aur \`information_schema.columns\`.
- MySQL shortcuts: \`SHOW TABLES\`, \`SHOW COLUMNS FROM t\`, \`DESCRIBE t\`, \`SHOW CREATE TABLE t\`.
- SQLite: \`sqlite_master\` (ya \`sqlite_schema\`) table aur \`PRAGMA table_info(t)\`, table ki tarah bhi: \`pragma_table_info('t')\`.

**Synonyms** (Oracle, SQL Server) objects ke doosre naam hain: \`CREATE SYNONYM emp FOR hr.employees;\`.

**Chalne ka logical order**. Aap likhte ho \`SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT\`, lekin database is order mein chalata hai:

1. \`FROM\` aur \`JOIN\` (kaunsi rows hain)
2. \`WHERE\` (rows filter)
3. \`GROUP BY\` (groups banao)
4. \`HAVING\` (groups filter)
5. \`SELECT\` (columns, window functions)
6. \`DISTINCT\`
7. \`ORDER BY\`
8. \`LIMIT\` / \`OFFSET\`

Isi se classic errors samajh aate hain: \`SELECT\` ka alias \`WHERE\` mein use nahi ho sakta (wo abhi bana hi nahi), lekin \`ORDER BY\` mein ho sakta hai; aggregates \`WHERE\` mein nahi jaa sakte (groups abhi nahi bane), isliye \`HAVING\` mein jaate hain.` },
        { code: c`SELECT type, name FROM sqlite_master WHERE type IN ('table', 'view', 'index') ORDER BY type, name;
SELECT name, type, "notnull", pk FROM pragma_table_info('employees');
SELECT m.name AS table_name, COUNT(p.name) AS columns
FROM sqlite_master m JOIN pragma_table_info(m.name) p
WHERE m.type = 'table'
GROUP BY m.name;

-- Alias in ORDER BY works (SELECT has run by then)...
SELECT name, salary * 12 AS yearly FROM employees ORDER BY yearly DESC LIMIT 3;
-- ...in WHERE it is not standard (repeat the expression or use a subquery/CTE)
SELECT name, salary * 12 AS yearly FROM employees WHERE salary * 12 > 1500000;` },
        { en: `**Clean SQL habits**
- Keywords in CAPITALS, one clause per line, and indent joins and conditions.
- Always write explicit \`JOIN … ON\`, never old comma joins with the condition hidden in \`WHERE\`.
- Meaningful aliases (\`c\` for customers is fine; \`a, b, c\` for everything isn't).
- List the columns you need instead of \`SELECT *\` in real code.
- Name things consistently (\`snake_case\`, singular or plural, but one style), and comment the **why** of tricky logic.
- Break long queries into CTEs with names that explain each step.`,
          hi: `**Saaf SQL ki aadatein**
- Keywords CAPITALS mein, har clause ek line par, aur joins va conditions ko indent karo.
- Hamesha saaf \`JOIN … ON\` likho, kabhi purane comma joins nahi jinki shart \`WHERE\` mein chhupi ho.
- Matlab wale aliases (customers ke liye \`c\` theek hai; har cheez ke liye \`a, b, c\` nahi).
- Asli code mein \`SELECT *\` ki jagah zaroori columns likho.
- Naam ek jaise rakho (\`snake_case\`, singular ya plural, lekin ek style), aur mushkil logic ka **kyun** comment mein likho.
- Lambi queries ko CTEs mein todo jinke naam har step samjhayein.` },
        { code: c`-- Hard to read
select c.name,sum(o.quantity*p.price) t from customers c,orders o,products p where o.customer_id=c.id and p.id=o.product_id group by c.name having t>1000 order by t desc;

-- The same query, cleanly written
WITH spend AS (
  SELECT o.customer_id,
         SUM(o.quantity * p.price) AS total_spent      -- line value = quantity × unit price
  FROM orders o
  JOIN products p ON p.id = o.product_id
  GROUP BY o.customer_id
)
SELECT c.name,
       s.total_spent
FROM spend s
JOIN customers c ON c.id = s.customer_id
WHERE s.total_spent > 1000
ORDER BY s.total_spent DESC;` },
        { run: false, code: c`-- MySQL / PostgreSQL / SQL Server metadata
SELECT table_name, table_rows FROM information_schema.tables WHERE table_schema = 'shop';
SELECT column_name, data_type, is_nullable FROM information_schema.columns
WHERE table_schema = 'shop' AND table_name = 'orders' ORDER BY ordinal_position;
SHOW CREATE TABLE orders;
DESCRIBE orders;

-- Oracle / SQL Server synonyms
CREATE SYNONYM emp FOR hr.employees;
SELECT * FROM emp;` },
        {
          exercise: {
            task: { en: 'List the column names of the `orders` table using `pragma_table_info`.', hi: '`pragma_table_info` se `orders` table ke column names dikhao.' },
            starter: 'SELECT * FROM orders LIMIT 1;',
            expect: "SELECT name FROM pragma_table_info('orders');",
            solution: "SELECT name FROM pragma_table_info('orders');",
          },
        },
      ],
    },
    {
      id: 'sql-interview',
      title: { en: 'SQL interview questions and classic queries', hi: 'SQL interview questions aur classic queries' },
      blocks: [
        { en: `| Question | Short answer |
|---|---|
| \`WHERE\` vs \`HAVING\`? | WHERE filters rows before grouping; HAVING filters groups after and can use aggregates. |
| \`DELETE\` vs \`TRUNCATE\` vs \`DROP\`? | DELETE removes chosen rows (can roll back, fires triggers); TRUNCATE empties the table fast; DROP removes the table itself. |
| \`UNION\` vs \`UNION ALL\`? | UNION removes duplicates; UNION ALL keeps them and is faster. |
| Primary key vs unique key? | Both unique; a primary key can't be NULL and there is only one per table. |
| What is a foreign key? | A column that must match a key in another table, keeping relationships valid. |
| INNER vs LEFT JOIN? | INNER keeps only matches; LEFT keeps every left row with NULLs where there's no match. |
| What is normalisation? | Organising tables to remove duplicate data (1NF, 2NF, 3NF). |
| What is an index? Downsides? | A structure that speeds up lookups; costs space and slows writes. |
| \`RANK\` vs \`DENSE_RANK\` vs \`ROW_NUMBER\`? | Ties: RANK leaves gaps, DENSE_RANK doesn't, ROW_NUMBER never ties. |
| What are ACID properties? | Atomicity, Consistency, Isolation, Durability. |
| What is a view? | A saved query used like a table. |
| \`COUNT(*)\` vs \`COUNT(col)\`? | All rows vs non-NULL values of the column. |
| What is a correlated subquery? | A subquery that uses the outer row, running once per row. |
| What is SQL injection and the fix? | Injecting SQL through input; use parameterised queries. |
| Stored procedure vs function? | A procedure is called on its own and can return several results; a function returns one value and can be used in queries. |
| \`CHAR\` vs \`VARCHAR\`? | CHAR is fixed length (padded); VARCHAR stores only what's needed. |
| OLTP vs OLAP? | Many small transactions (shop checkout) vs big analytical queries (reports). |

**Classic interview queries** (run them and study each):`,
          hi: `| Sawaal | Chhota jawab |
|---|---|
| \`WHERE\` vs \`HAVING\`? | WHERE grouping se pehle rows filter karta hai; HAVING baad mein groups filter karta hai aur aggregates use kar sakta hai. |
| \`DELETE\` vs \`TRUNCATE\` vs \`DROP\`? | DELETE chuni rows hatata hai (rollback ho sakta hai, triggers chalte hain); TRUNCATE table jaldi khaali karta hai; DROP table hi hata deta hai. |
| \`UNION\` vs \`UNION ALL\`? | UNION duplicates hatata hai; UNION ALL rakhta hai aur tez hai. |
| Primary key vs unique key? | Dono unique; primary key NULL nahi ho sakti aur table mein ek hi hoti hai. |
| Foreign key kya hai? | Column jo doosri table ki key se match kare, rishte sahi rakhne ke liye. |
| INNER vs LEFT JOIN? | INNER sirf matches rakhta hai; LEFT har left row rakhta hai, match na ho to NULLs. |
| Normalisation kya hai? | Tables ko duplicate data hatane ke liye sajana (1NF, 2NF, 3NF). |
| Index kya hai? Nuksaan? | Dhundhna tez karne wala structure; jagah leta hai aur writes dheema karta hai. |
| \`RANK\` vs \`DENSE_RANK\` vs \`ROW_NUMBER\`? | Barabari mein: RANK gap chhodta hai, DENSE_RANK nahi, ROW_NUMBER kabhi barabar nahi. |
| ACID properties kya hain? | Atomicity, Consistency, Isolation, Durability. |
| View kya hai? | Table ki tarah use hone wali saved query. |
| \`COUNT(*)\` vs \`COUNT(col)\`? | Saari rows vs column ki non-NULL values. |
| Correlated subquery kya hai? | Subquery jo bahar ki row use kare, har row ke liye chale. |
| SQL injection kya hai aur ilaaj? | Input se SQL ghusana; parameterised queries use karo. |
| Stored procedure vs function? | Procedure akele call hota hai aur kai results de sakta hai; function ek value deta hai aur queries mein use hota hai. |
| \`CHAR\` vs \`VARCHAR\`? | CHAR fixed lambai (padding ke saath); VARCHAR sirf zaroori jagah. |
| OLTP vs OLAP? | Bahut saare chhote transactions (shop checkout) vs bade analytical queries (reports). |

**Classic interview queries** (chalao aur har ek samjho):` },
        { code: c`-- 1. Second highest salary
SELECT MAX(salary) AS second_highest FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);

-- 2. Nth highest (here 3rd) with DENSE_RANK
SELECT DISTINCT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS r FROM employees) WHERE r = 3;

-- 3. Department with the highest average salary
SELECT department, ROUND(AVG(salary)) AS avg_salary FROM employees GROUP BY department ORDER BY avg_salary DESC LIMIT 1;

-- 4. Employees who joined in the same city as their manager
SELECT e.name, e.city FROM employees e JOIN employees m ON m.id = e.manager_id WHERE e.city = m.city;

-- 5. Customers who ordered more than once, with their first and last order dates
SELECT c.name, COUNT(*) AS orders, MIN(o.order_date) AS first, MAX(o.order_date) AS last
FROM orders o JOIN customers c ON c.id = o.customer_id
GROUP BY c.id HAVING COUNT(*) > 1;

-- 6. Running total of revenue by date
SELECT o.order_date, SUM(o.quantity * p.price) AS day_revenue,
       SUM(SUM(o.quantity * p.price)) OVER (ORDER BY o.order_date) AS running_total
FROM orders o JOIN products p ON p.id = o.product_id
GROUP BY o.order_date;

-- 7. Percentage of students in each course
SELECT course, COUNT(*) AS n, ROUND(100.0 * COUNT(*) / (SELECT COUNT(*) FROM students), 1) AS pct
FROM students GROUP BY course ORDER BY n DESC;` },
        {
          exercise: {
            task: { en: 'Interview classic: after the raise in the starter code, list each employee who earns **more than their manager**, with columns `employee`, `salary`, `manager`, `manager_salary`.', hi: 'Interview classic: starter code ke raise ke baad, har us employee ko dikhao jo **apne manager se zyada** kamata hai, columns `employee`, `salary`, `manager`, `manager_salary` ke saath.' },
            starter: 'UPDATE employees SET salary = 95000 WHERE id = 5;   -- Pooja now earns more than her manager\nSELECT name AS employee, salary FROM employees;',
            expect: 'UPDATE employees SET salary = 95000 WHERE id = 5; SELECT e.name AS employee, e.salary, m.name AS manager, m.salary AS manager_salary FROM employees e JOIN employees m ON m.id = e.manager_id WHERE e.salary > m.salary;',
            solution: 'UPDATE employees SET salary = 95000 WHERE id = 5;   -- Pooja now earns more than her manager\nSELECT e.name AS employee, e.salary,\n       m.name AS manager, m.salary AS manager_salary\nFROM employees e\nJOIN employees m ON m.id = e.manager_id\nWHERE e.salary > m.salary;',
          },
        },
      ],
    },
  ],
};
