// SQL › Advanced › Transactions, ACID, isolation and locks. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('transactions-locks', 'Transactions, ACID, isolation and locks', 'Transactions, ACID, isolation aur locks',
  p(`Moving ₹5000 from account A to account B is **two** statements: subtract from A, add to B. If the server crashes between them, ₹5000 vanishes. If two people withdraw from the same account at the same moment, both might see enough balance and the account goes negative.

A **transaction** groups statements into one unit of work: either **all** of them happen (\`COMMIT\`) or **none** do (\`ROLLBACK\`). Databases also control what concurrent transactions see of each other (**isolation**) using **locks** or **versions**. This lesson covers BEGIN / COMMIT / ROLLBACK, savepoints, the **ACID** guarantees, isolation levels and the anomalies they prevent, locks and deadlocks, and the habits that keep banking, booking and inventory systems correct.`,
    `Account A se account B mein ₹5000 bhejna **do** statements hain: A se ghatao, B mein jodo. Agar beech mein server crash ho jaaye, to ₹5000 gayab. Agar do log ek hi waqt ek hi account se paise nikalein, to dono ko kaafi balance dikh sakta hai aur account minus mein chala jaata hai.

**Transaction** statements ko kaam ki ek ikai mein baandhta hai: ya to **sab** hote hain (\`COMMIT\`) ya **koi nahi** (\`ROLLBACK\`). Databases ye bhi niyantrit karte hain ki saath chal rahe transactions ek doosre ka kya dekhein (**isolation**), **locks** ya **versions** se. Ye lesson BEGIN / COMMIT / ROLLBACK, savepoints, **ACID** guarantees, isolation levels aur unse rukne wali anomalies, locks aur deadlocks, aur banking, booking aur inventory systems ko sahi rakhne wali aadatein sikhata hai.`),

  h('BEGIN, COMMIT and ROLLBACK', 'BEGIN, COMMIT aur ROLLBACK'),
  p(`\`\`\`sql
BEGIN;              -- or BEGIN TRANSACTION / START TRANSACTION (MySQL)
  …statements…
COMMIT;             -- make every change permanent
-- or
ROLLBACK;           -- undo every change since BEGIN
\`\`\`

Without BEGIN, each statement is its own tiny transaction (**autocommit**). Inside a transaction, your own later queries already see your uncommitted changes; other connections don't (until COMMIT). In SQLite even CREATE/DROP TABLE can be rolled back; in MySQL, DDL statements commit automatically.`,
    `\`\`\`sql
BEGIN;              -- ya BEGIN TRANSACTION / START TRANSACTION (MySQL)
  …statements…
COMMIT;             -- har badlaav pakka karo
-- ya
ROLLBACK;           -- BEGIN ke baad ka har badlaav undo
\`\`\`

BEGIN ke bina har statement apna chhota transaction hai (**autocommit**). Transaction ke andar aapki baad ki queries aapke uncommitted badlaav dekh leti hain; doosre connections nahi (COMMIT tak). SQLite mein CREATE/DROP TABLE bhi rollback ho sakte hain; MySQL mein DDL statements apne aap commit ho jaate hain.`),
  ex('A money transfer that commits', 'Commit hone wala money transfer', c`CREATE TABLE accounts (id TEXT PRIMARY KEY, holder TEXT, balance INTEGER CHECK (balance >= 0));
INSERT INTO accounts VALUES ('A', 'Asha', 10000), ('B', 'Bilal', 2000);

BEGIN;
UPDATE accounts SET balance = balance - 5000 WHERE id = 'A';
UPDATE accounts SET balance = balance + 5000 WHERE id = 'B';
COMMIT;

SELECT * FROM accounts;`, 2,
    `- Both UPDATEs are one unit: Asha 10000 → 5000, Bilal 2000 → 7000. The total money (12000) is the same before and after, which is exactly the "consistency" a bank needs.`,
    `- Dono UPDATEs ek ikai hain: Asha 10000 → 5000, Bilal 2000 → 7000. Kul paisa (12000) pehle aur baad mein same, bilkul wahi "consistency" jo bank ko chahiye.`),
  ex('ROLLBACK undoes everything', 'ROLLBACK sab undo karta hai', c`BEGIN;
DELETE FROM orders;                         -- oops, forgot the WHERE!
SELECT COUNT(*) AS inside_transaction FROM orders;
ROLLBACK;

SELECT COUNT(*) AS after_rollback FROM orders;`, 1,
    `- Inside the transaction the table looks empty (0), but ROLLBACK brings back all **12** orders. This is why careful engineers run risky UPDATE/DELETE inside BEGIN, check with a SELECT, and only then COMMIT.`,
    `- Transaction ke andar table khaali dikhti hai (0), lekin ROLLBACK saare **12** orders wapas laata hai. Isiliye savdhaan engineers risky UPDATE/DELETE BEGIN ke andar chalate hain, SELECT se check karte hain, aur tabhi COMMIT karte hain.`),
  ex('Even a new table is rolled back (SQLite)', 'Nayi table bhi rollback hoti hai (SQLite)', c`BEGIN;
CREATE TABLE scratch (x INTEGER);
INSERT INTO scratch VALUES (1), (2);
ROLLBACK;

SELECT COUNT(*) AS tables_named_scratch FROM sqlite_master WHERE name = 'scratch';`, 1,
    `- 0: the CREATE TABLE never happened. Transactional DDL (SQLite, PostgreSQL) makes schema migrations safe: a half-applied migration rolls back completely.`,
    `- 0: CREATE TABLE kabhi hua hi nahi. Transactional DDL (SQLite, PostgreSQL) schema migrations ko safe banata hai: aadha laga migration poora rollback hota hai.`),

  h('Errors inside a transaction', 'Transaction ke andar errors'),
  p(`If a statement fails (a CHECK, UNIQUE or FOREIGN KEY violation), that statement's changes are undone, but the transaction stays open: **your application decides** whether to ROLLBACK or continue. App code follows this pattern:

\`\`\`python
try:
    conn.execute("BEGIN")
    conn.execute("UPDATE accounts SET balance = balance - ? WHERE id = ?", (5000, "A"))
    conn.execute("UPDATE accounts SET balance = balance + ? WHERE id = ?", (5000, "B"))
    conn.commit()
except Exception:
    conn.rollback()      # nothing half-done remains
    raise
\`\`\`

In the transfer above, the \`CHECK (balance >= 0)\` makes an overdraft fail, and the app then rolls back the whole transfer.`,
    `Agar koi statement fail ho (CHECK, UNIQUE ya FOREIGN KEY ulanghan), to us statement ke badlaav undo hote hain, lekin transaction khula rehta hai: **aapki application tay karti hai** ki ROLLBACK kare ya aage badhe. App code ye pattern maanta hai:

\`\`\`python
try:
    conn.execute("BEGIN")
    conn.execute("UPDATE accounts SET balance = balance - ? WHERE id = ?", (5000, "A"))
    conn.execute("UPDATE accounts SET balance = balance + ? WHERE id = ?", (5000, "B"))
    conn.commit()
except Exception:
    conn.rollback()      # kuch aadha-adhoora nahi bachta
    raise
\`\`\`

Upar ke transfer mein \`CHECK (balance >= 0)\` overdraft ko fail karta hai, aur app phir poora transfer rollback karti hai.`),

  h('Savepoints: partial rollback', 'Savepoints: aadha rollback'),
  ex('Undo only part of a transaction', 'Transaction ka sirf hissa undo', c`BEGIN;
UPDATE products SET stock = stock - 5 WHERE id = 1;     -- sell 5 notebooks: keep

SAVEPOINT before_pens;
UPDATE products SET stock = 0 WHERE id = 2;             -- mistake
ROLLBACK TO before_pens;                                -- undo only the mistake
RELEASE before_pens;

COMMIT;

SELECT id, name, stock FROM products WHERE id IN (1, 2);`, 2,
    `- \`SAVEPOINT name\` marks a point; \`ROLLBACK TO name\` undoes only what came after it; \`RELEASE name\` forgets the mark. Notebook stock is 495 (kept), gel pens back to 300.
- Large imports use savepoints to skip a bad batch without losing the good ones. ORMs (Django's \`atomic()\` nested blocks) use them for nested transactions.`,
    `- \`SAVEPOINT name\` ek point mark karta hai; \`ROLLBACK TO name\` sirf uske baad ka undo karta hai; \`RELEASE name\` mark bhool jaata hai. Notebook stock 495 (rakha), gel pens wapas 300.
- Bade imports kharab batch chhodne ke liye savepoints use karte hain bina achhe batches khoye. ORMs (Django ke nested \`atomic()\` blocks) nested transactions ke liye inhe use karte hain.`),

  h('ACID', 'ACID'),
  p(`Transactions give four guarantees, remembered as **ACID**:

| Letter | Guarantee | In the transfer example |
|---|---|---|
| **A**tomicity | all or nothing | never "debited A but not credited B" |
| **C**onsistency | every rule (constraints) holds after commit | balances never negative, total unchanged |
| **I**solation | concurrent transactions don't see each other's half-done work | another report never sees the money "in flight" |
| **D**urability | once committed, it survives crashes and power cuts | written to disk/log before COMMIT returns |

Databases achieve this with a **write-ahead log** (WAL/redo log): changes are recorded in a log file before the data files, so after a crash the log is replayed or undone.`,
    `Transactions chaar guarantees dete hain, **ACID** ki tarah yaad rakho:

| Akshar | Guarantee | Transfer example mein |
|---|---|---|
| **A**tomicity | sab ya kuch nahi | kabhi "A se kata lekin B mein nahi aaya" nahi |
| **C**onsistency | commit ke baad har niyam (constraints) sahi | balance kabhi minus nahi, total same |
| **I**solation | saath chal rahe transactions ek doosre ka aadha kaam nahi dekhte | doosri report paisa "raaste mein" kabhi nahi dekhti |
| **D**urability | commit ke baad crash aur bijli jaane par bhi bacha rahe | COMMIT lautne se pehle disk/log par likha |

Databases ye **write-ahead log** (WAL/redo log) se karte hain: badlaav data files se pehle log file mein likhe jaate hain, isliye crash ke baad log dobara chalaya ya undo kiya jaata hai.`),

  h('Isolation levels and concurrency anomalies', 'Isolation levels aur concurrency anomalies'),
  p(`When many users work at once, weaker isolation is faster but allows these **anomalies**:

- **Dirty read**: reading another transaction's *uncommitted* change (which may be rolled back).
- **Non-repeatable read**: reading the same row twice in one transaction and getting different values because someone committed in between.
- **Phantom read**: running the same \`WHERE\` twice and getting **new rows** the second time.
- **Lost update**: two transactions read stock = 10, both write 10 − 1 = 9; one sale is lost.

| Level (SQL standard) | Dirty read | Non-repeatable | Phantom |
|---|---|---|---|
| READ UNCOMMITTED | possible | possible | possible |
| READ COMMITTED (PostgreSQL, Oracle, SQL Server default) | ✗ | possible | possible |
| REPEATABLE READ (MySQL InnoDB default) | ✗ | ✗ | possible* |
| SERIALIZABLE (SQLite's behaviour) | ✗ | ✗ | ✗ |

\\* InnoDB also blocks most phantoms with gap locks. Modern databases implement isolation with **MVCC** (multi-version concurrency control): readers see a snapshot of committed versions, so readers don't block writers.`,
    `Jab bahut users ek saath kaam karein, kamzor isolation tez hai lekin ye **anomalies** hone deta hai:

- **Dirty read**: doosre transaction ka *uncommitted* badlaav padhna (jo rollback ho sakta hai).
- **Non-repeatable read**: ek transaction mein same row do baar padhna aur alag values milna kyunki beech mein kisi ne commit kiya.
- **Phantom read**: same \`WHERE\` do baar chalana aur doosri baar **nayi rows** milna.
- **Lost update**: do transactions stock = 10 padhte hain, dono 10 − 1 = 9 likhte hain; ek sale kho gayi.

| Level (SQL standard) | Dirty read | Non-repeatable | Phantom |
|---|---|---|---|
| READ UNCOMMITTED | sambhav | sambhav | sambhav |
| READ COMMITTED (PostgreSQL, Oracle, SQL Server default) | ✗ | sambhav | sambhav |
| REPEATABLE READ (MySQL InnoDB default) | ✗ | ✗ | sambhav* |
| SERIALIZABLE (SQLite ka bartaav) | ✗ | ✗ | ✗ |

\\* InnoDB gap locks se zyadatar phantoms bhi rokta hai. Aadhunik databases isolation **MVCC** (multi-version concurrency control) se laagu karte hain: readers committed versions ka snapshot dekhte hain, isliye readers writers ko block nahi karte.`),
  other('Setting isolation and locking rows (MySQL / PostgreSQL)', 'Isolation set karna aur rows lock karna (MySQL / PostgreSQL)', c`SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
START TRANSACTION;

-- lock the row so nobody else can change it until we commit (prevents lost updates)
SELECT stock FROM products WHERE id = 7 FOR UPDATE;
UPDATE products SET stock = stock - 1 WHERE id = 7;
COMMIT;

-- job queues: take rows nobody else is working on
SELECT id FROM jobs WHERE status = 'pending' ORDER BY id LIMIT 10 FOR UPDATE SKIP LOCKED;

LOCK TABLES products WRITE;    -- MySQL: whole-table lock (rarely needed)
UNLOCK TABLES;`),
  ex('Avoiding lost updates with one atomic statement', 'Ek atomic statement se lost updates se bachna', c`-- Risky pattern (two steps): read stock in the app, compute stock - 1, write it back.
-- Safe pattern: let the database do read + write in ONE statement, with a guard.
UPDATE products
SET stock = stock - 1
WHERE id = 8 AND stock >= 1;

SELECT changes() AS rows_updated, (SELECT stock FROM products WHERE id = 8) AS stock_now;`, 1,
    `- \`stock = stock - 1\` is computed inside the database under a lock, so two simultaneous buyers each subtract correctly. The \`AND stock >= 1\` guard refuses to sell when nothing is left: \`changes()\` = 1 means the sale happened (desk lamp 15 → 14); 0 would mean "out of stock".`,
    `- \`stock = stock - 1\` database ke andar lock ke saath nikaala jaata hai, isliye do ek saath kharidne wale sahi ghatate hain. \`AND stock >= 1\` ki rok kuch na bachne par bechna mana karti hai: \`changes()\` = 1 matlab sale hui (desk lamp 15 → 14); 0 matlab "out of stock".`),

  h('Locks and deadlocks', 'Locks aur deadlocks'),
  p(`- **Shared (read) locks** let many readers in; an **exclusive (write) lock** lets one writer in. Row-level locking (InnoDB, PostgreSQL) locks only the rows touched; SQLite locks the **whole database file** for writing (one writer at a time, many readers in WAL mode).
- A **deadlock**: transaction 1 locks row A and waits for B; transaction 2 locked B and waits for A. Neither can continue. The database detects it and kills one (MySQL error 1213 "Deadlock found", PostgreSQL 40P01); the app must **retry**.
- Prevent deadlocks by touching rows in the **same order** everywhere (e.g. always lock the lower account id first), keeping transactions **short**, and never waiting for user input inside one.
- SQLite returns \`SQLITE_BUSY\` ("database is locked") when another connection is writing; set a busy timeout and retry.`,
    `- **Shared (read) locks** bahut readers ko aane dete hain; **exclusive (write) lock** ek writer ko. Row-level locking (InnoDB, PostgreSQL) sirf chhui rows lock karti hai; SQLite likhne ke liye **poori database file** lock karta hai (ek waqt ek writer, WAL mode mein bahut readers).
- **Deadlock**: transaction 1 row A lock karke B ka intezaar karta hai; transaction 2 ne B lock kiya aur A ka intezaar karta hai. Koi aage nahi badh sakta. Database pakad kar ek ko khatam karta hai (MySQL error 1213 "Deadlock found", PostgreSQL 40P01); app ko **retry** karna chahiye.
- Deadlocks rokne ke liye har jagah rows **same kram** mein chhuo (jaise hamesha chhoti account id pehle lock), transactions **chhote** rakho, aur kabhi ek ke andar user input ka intezaar mat karo.
- Jab doosra connection likh raha ho to SQLite \`SQLITE_BUSY\` ("database is locked") lautata hai; busy timeout set karo aur retry karo.`),
  other('SQLite transaction modes', 'SQLite transaction modes', c`BEGIN DEFERRED;   -- default: locks are taken when first needed
BEGIN IMMEDIATE;  -- take the write lock now (avoids "busy" errors halfway through)
BEGIN EXCLUSIVE;  -- also block other readers (rare)
PRAGMA journal_mode = WAL;     -- readers don't block the writer
PRAGMA busy_timeout = 5000;    -- wait up to 5 s for a lock instead of failing`),
  tip(`Batch inserts inside one transaction: inserting 10,000 rows with autocommit does 10,000 disk syncs; wrapping them in BEGIN … COMMIT does one, often 100× faster. Data-loading scripts and ETL jobs always do this.`,
    `Batch inserts ek transaction ke andar karo: autocommit ke saath 10,000 rows insert karna 10,000 disk syncs karta hai; BEGIN … COMMIT mein lapetne se ek, aksar 100× tez. Data-loading scripts aur ETL jobs hamesha aisa karti hain.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "BEGIN; DELETE FROM customers WHERE city = 'Delhi'; ROLLBACK; SELECT COUNT(*) FROM customers;", 6, 'ROLLBACK undid the delete.', 'ROLLBACK ne delete undo kiya.'),
    valq('What does this return?', 'Ye kya lautata hai?', "BEGIN; UPDATE products SET price = 0 WHERE id = 1; COMMIT; SELECT price FROM products WHERE id = 1;", 0, 'COMMIT made it permanent.', 'COMMIT ne pakka kiya.'),
    valq('What does this return?', 'Ye kya lautata hai?', "BEGIN; INSERT INTO courses (title, fee) VALUES ('A', 1); SAVEPOINT s; INSERT INTO courses (title, fee) VALUES ('B', 2); ROLLBACK TO s; COMMIT; SELECT COUNT(*) FROM courses;", 6, "Only 'A' was kept (5 + 1).", "Sirf 'A' rakha gaya (5 + 1)."),
    mcq('Which ACID property means "all or nothing"?', 'Kaunsi ACID property ka matlab "sab ya kuch nahi"?', ['Atomicity', 'Consistency', 'Isolation', 'Durability'], 0, 'Durability = survives crashes after commit.', 'Durability = commit ke baad crash mein bhi bacha.'),
    mcq('Reading another transaction\'s uncommitted change is a…', 'Doosre transaction ka uncommitted badlaav padhna kya hai?', ['Dirty read', 'Phantom read', 'Deadlock', 'Lost update'], 0, 'Prevented from READ COMMITTED upward.', 'READ COMMITTED aur upar rokta hai.'),
    mcq('Two transactions each wait for a lock the other holds. This is…', 'Do transactions ek doosre ke lock ka intezaar karte hain. Ye hai…', ['A deadlock', 'A dirty read', 'A rollback'], 0, 'The database kills one; the app retries.', 'Database ek ko khatam karta hai; app retry karti hai.'),
    mcq('Default isolation level of MySQL InnoDB?', 'MySQL InnoDB ka default isolation level?', ['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'], 2, 'PostgreSQL defaults to READ COMMITTED.', 'PostgreSQL ka default READ COMMITTED.'),
    mcq('Best way to decrease stock safely when many users buy at once?', 'Bahut users ek saath khareedein to stock safely kaise ghatayein?', [["UPDATE … SET stock = stock - 1 WHERE id = ? AND stock >= 1", "UPDATE … SET stock = stock - 1 WHERE id = ? AND stock >= 1"], ['Read stock in the app, then write the new number', 'App mein stock padho, phir naya number likho'], ['Use READ UNCOMMITTED', 'READ UNCOMMITTED use karo']], 0, 'One atomic statement with a guard.', 'Rok ke saath ek atomic statement.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Start a transaction, delete **all payments**, roll it back, and show the number of payments `n`.', 'Transaction shuru karo, **saare payments** delete karo, rollback karo, aur payments ki ginti `n`.', c`BEGIN; DELETE FROM payments; ROLLBACK; SELECT COUNT(*) AS n FROM payments;`, c`BEGIN;
DELETE FROM payments;
`),
  task('In a transaction, raise every **HR** salary by 5000 and **commit**; show HR `name`, `salary` ordered by name.', 'Transaction mein har **HR** salary 5000 badhao aur **commit** karo; HR ka `name`, `salary` name se sorted.', c`BEGIN; UPDATE employees SET salary = salary + 5000 WHERE department = 'HR'; COMMIT; SELECT name, salary FROM employees WHERE department = 'HR' ORDER BY name;`),
  task('Create `accounts(id TEXT PRIMARY KEY, balance INTEGER)` with A = 10000, B = 2000, then transfer **3000** from A to B in one transaction; show the table ordered by id.', 'A = 10000, B = 2000 ke saath `accounts(id TEXT PRIMARY KEY, balance INTEGER)` banao, phir ek transaction mein A se B **3000** bhejo; table id se sorted.', c`CREATE TABLE accounts (id TEXT PRIMARY KEY, balance INTEGER); INSERT INTO accounts VALUES ('A', 10000), ('B', 2000); BEGIN; UPDATE accounts SET balance = balance - 3000 WHERE id = 'A'; UPDATE accounts SET balance = balance + 3000 WHERE id = 'B'; COMMIT; SELECT * FROM accounts ORDER BY id;`),
  task('Same accounts; start a transfer of 3000, then **change your mind** and roll back. Show the table ordered by id.', 'Wahi accounts; 3000 ka transfer shuru karo, phir **iraada badlo** aur rollback karo. Table id se sorted.', c`CREATE TABLE accounts (id TEXT PRIMARY KEY, balance INTEGER); INSERT INTO accounts VALUES ('A', 10000), ('B', 2000); BEGIN; UPDATE accounts SET balance = balance - 3000 WHERE id = 'A'; UPDATE accounts SET balance = balance + 3000 WHERE id = 'B'; ROLLBACK; SELECT * FROM accounts ORDER BY id;`),
  task('Inside a transaction, delete all orders of customer 1, show the count **inside** the transaction as `inside`, then roll back.', 'Transaction ke andar customer 1 ke saare orders delete karo, transaction ke **andar** ginti `inside` ki tarah dikhao, phir rollback.', c`BEGIN; DELETE FROM orders WHERE customer_id = 1; SELECT COUNT(*) AS inside FROM orders; ROLLBACK;`),
  task('Use a **savepoint**: in one transaction add 50 to every product\'s stock, set a savepoint, set all prices to 0, roll back to the savepoint, commit; show `SUM(stock)`, `SUM(price)` as `stock`, `prices`.', '**Savepoint** use karo: ek transaction mein har product ke stock mein 50 jodo, savepoint lagao, saare prices 0 karo, savepoint tak rollback karo, commit; `SUM(stock)`, `SUM(price)` `stock`, `prices` ki tarah.', c`BEGIN; UPDATE products SET stock = stock + 50; SAVEPOINT sp; UPDATE products SET price = 0; ROLLBACK TO sp; COMMIT; SELECT SUM(stock) AS stock, SUM(price) AS prices FROM products;`),
  task('Use **two** savepoints: insert courses \'A\' (savepoint s1), \'B\' (savepoint s2), \'C\'; roll back to **s2**, commit, and show the titles of courses with id > 5 ordered by id.', '**Do** savepoints: courses \'A\' daalo (savepoint s1), \'B\' (savepoint s2), \'C\'; **s2** tak rollback, commit, aur id > 5 wale courses ke titles id se sorted.', c`BEGIN; INSERT INTO courses (title, fee) VALUES ('A', 100); SAVEPOINT s1; INSERT INTO courses (title, fee) VALUES ('B', 200); SAVEPOINT s2; INSERT INTO courses (title, fee) VALUES ('C', 300); ROLLBACK TO s2; COMMIT; SELECT title FROM courses WHERE id > 5 ORDER BY id;`),
  task('Same, but roll back to **s1** instead. Show the titles of courses with id > 5.', 'Wahi, lekin **s1** tak rollback. id > 5 wale courses ke titles.', c`BEGIN; INSERT INTO courses (title, fee) VALUES ('A', 100); SAVEPOINT s1; INSERT INTO courses (title, fee) VALUES ('B', 200); SAVEPOINT s2; INSERT INTO courses (title, fee) VALUES ('C', 300); ROLLBACK TO s1; COMMIT; SELECT title FROM courses WHERE id > 5 ORDER BY id;`),
  task('Show that DDL rolls back in SQLite: inside BEGIN create table `temp_report` and roll back; show the count of tables named temp_report `n`.', 'Dikhao ki SQLite mein DDL rollback hota hai: BEGIN ke andar table `temp_report` banao aur rollback karo; temp_report naam ki tables ki ginti `n`.', c`BEGIN; CREATE TABLE temp_report (x INTEGER); ROLLBACK; SELECT COUNT(*) AS n FROM sqlite_master WHERE name = 'temp_report';`),
  task('Safe stock decrease: sell 1 **USB-C cable** (id 6, stock 0) with `UPDATE … WHERE id = 6 AND stock >= 1`, then show `changes()` as `sold`.', 'Safe stock ghatana: 1 **USB-C cable** (id 6, stock 0) `UPDATE … WHERE id = 6 AND stock >= 1` se becho, phir `changes()` `sold` ki tarah.', c`UPDATE products SET stock = stock - 1 WHERE id = 6 AND stock >= 1; SELECT changes() AS sold;`),
  task('Sell 3 **laptop stands** (id 5) safely with a guard, then show `changes()` as `sold` and the new stock `stock`.', '3 **laptop stands** (id 5) rok ke saath safely becho, phir `changes()` `sold` ki tarah aur naya stock `stock`.', c`UPDATE products SET stock = stock - 3 WHERE id = 5 AND stock >= 3; SELECT changes() AS sold, (SELECT stock FROM products WHERE id = 5) AS stock;`),
  task('Create `accounts(id TEXT PRIMARY KEY, balance INTEGER CHECK (balance >= 0))` with A = 1000, B = 0. In a transaction, try to take **5000** from A with `UPDATE OR IGNORE` (the CHECK blocks it), then add 5000 to B **only if** that update changed a row (`AND changes() = 1`); commit and show the table ordered by id.', '`accounts(id TEXT PRIMARY KEY, balance INTEGER CHECK (balance >= 0))` A = 1000, B = 0 ke saath banao. Transaction mein A ko −5000 `UPDATE OR IGNORE` karo (CHECK rokta hai) aur B mein 5000 **sirf tab** jodo jab us update ne row badli ho (`AND changes() = 1`); commit, table id se sorted.', c`CREATE TABLE accounts (id TEXT PRIMARY KEY, balance INTEGER CHECK (balance >= 0)); INSERT INTO accounts VALUES ('A', 1000), ('B', 0); BEGIN; UPDATE OR IGNORE accounts SET balance = balance - 5000 WHERE id = 'A'; UPDATE accounts SET balance = balance + 5000 WHERE id = 'B' AND changes() = 1; COMMIT; SELECT * FROM accounts ORDER BY id;`),
  task('Batch insert inside one transaction: create `readings(v INTEGER)`, insert 1..100 with a recursive CTE inside BEGIN/COMMIT, and show `COUNT(*)` and `SUM(v)` as `n`, `total`.', 'Ek transaction mein batch insert: `readings(v INTEGER)` banao, BEGIN/COMMIT ke andar recursive CTE se 1..100 daalo, aur `COUNT(*)` aur `SUM(v)` `n`, `total` ki tarah.', c`CREATE TABLE readings (v INTEGER); BEGIN; INSERT INTO readings WITH RECURSIVE r(v) AS (SELECT 1 UNION ALL SELECT v + 1 FROM r WHERE v < 100) SELECT v FROM r; COMMIT; SELECT COUNT(*) AS n, SUM(v) AS total FROM readings;`),
  task('Check consistency after transfers: on `transactions`, compute the **total money in the bank** (deposits − withdrawals over all accounts) as `total`.', 'Transfers ke baad consistency check: `transactions` par **bank mein kul paisa** (saare accounts ke deposits − withdrawals) `total` ki tarah.', c`SELECT SUM(CASE WHEN txn_type = 'deposit' THEN amount ELSE -amount END) AS total FROM transactions;`),
  task('Record a transfer of **500** from A101 to A103 on 2026-02-05 as **two rows** in `transactions` (a withdrawal and a deposit) in one transaction; show each account\'s balance `account`, `balance` ordered by account.', '2026-02-05 ko A101 se A103 **500** ka transfer `transactions` mein **do rows** ki tarah (withdrawal aur deposit) ek transaction mein darj karo; har account ka balance `account`, `balance` account se sorted.', c`BEGIN; INSERT INTO transactions (account, txn_type, amount, txn_date) VALUES ('A101', 'withdrawal', 500, '2026-02-05'), ('A103', 'deposit', 500, '2026-02-05'); COMMIT; SELECT account, SUM(CASE WHEN txn_type = 'deposit' THEN amount ELSE -amount END) AS balance FROM transactions GROUP BY account ORDER BY account;`),
  task('Find the moments an account **went negative**: running balance per account (window SUM ordered by date, id) and show rows where it is below 0: `account`, `txn_date`, `balance`.', 'Account kab **minus mein gaya**: har account ka running balance (date, id se ordered window SUM) aur jahan 0 se kam ho wo rows: `account`, `txn_date`, `balance`.', c`SELECT account, txn_date, balance FROM (SELECT account, txn_date, SUM(CASE WHEN txn_type = 'deposit' THEN amount ELSE -amount END) OVER (PARTITION BY account ORDER BY txn_date, id) AS balance FROM transactions) WHERE balance < 0 ORDER BY account, txn_date;`),
  task('Inside a transaction, insert a customer \'Temp User\', read `last_insert_rowid()` as `new_id`, then roll back and show the customer count `n` in a **second** query. (Run both; the last result is checked.)', 'Transaction ke andar customer \'Temp User\' daalo, `last_insert_rowid()` `new_id` ki tarah padho, phir rollback karo aur **doosri** query mein customer ginti `n`. (Dono chalao; aakhri result check hota hai.)', c`BEGIN; INSERT INTO customers (name, city) VALUES ('Temp User', 'X'); SELECT last_insert_rowid() AS new_id; ROLLBACK; SELECT COUNT(*) AS n FROM customers;`),
  task('Use `BEGIN IMMEDIATE` to take the write lock first, mark all **Cash** payments as method \'Cash (verified)\', commit, and show the distinct methods ordered.', '`BEGIN IMMEDIATE` se pehle write lock lo, saare **Cash** payments ka method \'Cash (verified)\' karo, commit, aur distinct methods sorted.', c`BEGIN IMMEDIATE; UPDATE payments SET method = 'Cash (verified)' WHERE method = 'Cash'; COMMIT; SELECT DISTINCT method FROM payments ORDER BY method;`),
  task('A whole "place order" flow in one transaction: insert order **13** (customer 6, product 7, qty 2, \'2026-06-01\'), reduce the Backpack stock by 2 with a guard, and insert a UPI payment of 2998 for order 13 on the same date. Commit and show product 7\'s stock and the new payment amount as `stock`, `paid`.', 'Ek transaction mein poora "order dena" flow: order daalo (id **13**, customer 6, product 7, qty 2, \'2026-06-01\'), rok ke saath Backpack stock 2 ghatao, order 13 ke liye UPI se 2998 ka payment daalo. Commit aur product 7 ka stock aur naya payment amount `stock`, `paid` ki tarah.', c`BEGIN; INSERT INTO orders (id, customer_id, product_id, quantity, order_date) VALUES (13, 6, 7, 2, '2026-06-01'); UPDATE products SET stock = stock - 2 WHERE id = 7 AND stock >= 2; INSERT INTO payments (order_id, amount, method, paid_on) VALUES (13, 2998, 'UPI', '2026-06-01'); COMMIT; SELECT (SELECT stock FROM products WHERE id = 7) AS stock, (SELECT amount FROM payments WHERE order_id = 13) AS paid;`),
  task('Lost-update demo, done right: two "buyers" each sell 1 desk lamp (id 8) with **two separate** atomic `UPDATE … SET stock = stock - 1` statements; show the final stock (should be 13).', 'Lost-update demo, sahi tareeke se: do "buyers" **do alag** atomic `UPDATE … SET stock = stock - 1` statements se 1-1 desk lamp (id 8) bechte hain; aakhri stock dikhao (13 hona chahiye).', c`UPDATE products SET stock = stock - 1 WHERE id = 8 AND stock >= 1; UPDATE products SET stock = stock - 1 WHERE id = 8 AND stock >= 1; SELECT stock FROM products WHERE id = 8;`),
);
