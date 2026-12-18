// SQL › Designing tables › CREATE TABLE and data types. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('create-table', 'CREATE TABLE and data types', 'CREATE TABLE aur data types',
  p(`So far you have used tables that already existed. Now you build your own. **\`CREATE TABLE\`** is part of **DDL** (Data Definition Language: CREATE, ALTER, DROP), the SQL that defines the *shape* of data, while SELECT/INSERT/UPDATE/DELETE (**DML**) work with the data itself.

A table definition answers three questions for every column: **what is it called**, **what type of value does it hold**, and **what rules must the value follow** (constraints: next lesson). Getting this right at the start saves months of cleaning later: a price stored as text, a date stored as "3/4/26" or a missing NOT NULL causes bugs in every report built on top. This lesson covers the CREATE TABLE syntax, data types in SQLite and in MySQL/PostgreSQL, defaults, \`IF NOT EXISTS\`, creating tables from queries, generated columns, STRICT tables, naming rules and how to inspect a table's structure.`,
    `Ab tak aapne pehle se bani tables use ki. Ab apni banaoge. **\`CREATE TABLE\`** **DDL** (Data Definition Language: CREATE, ALTER, DROP) ka hissa hai, wo SQL jo data ka *dhaancha* tay karta hai, jabki SELECT/INSERT/UPDATE/DELETE (**DML**) khud data ke saath kaam karte hain.

Table definition har column ke liye teen sawaal ka jawab deti hai: **naam kya hai**, **kis type ki value rakhta hai**, aur **value ko kaunse niyam maanne hain** (constraints: agla lesson). Shuru mein ye sahi karna baad ki mahino ki safai bachata hai: text mein rakha price, "3/4/26" jaisi date ya chhoota NOT NULL upar bani har report mein bugs laata hai. Ye lesson CREATE TABLE syntax, SQLite aur MySQL/PostgreSQL ke data types, defaults, \`IF NOT EXISTS\`, queries se tables banana, generated columns, STRICT tables, naming niyam aur table ka dhaancha dekhna sikhata hai.`),

  h('The syntax', 'Syntax'),
  p(`\`\`\`sql
CREATE TABLE table_name (
  column_name  TYPE  [constraints],
  column_name  TYPE  [constraints],
  …
);
\`\`\`

- Columns are separated by commas; **no comma after the last one** (the most common syntax error).
- Names: use \`snake_case\`, no spaces, and avoid reserved words like \`order\`, \`group\`, \`select\`. Most teams use plural table names (\`orders\`) and \`id\` for the key.
- After creating, the table is empty; INSERT rows into it.`,
    `\`\`\`sql
CREATE TABLE table_name (
  column_name  TYPE  [constraints],
  column_name  TYPE  [constraints],
  …
);
\`\`\`

- Columns commas se alag hote hain; **aakhri ke baad comma nahi** (sabse aam syntax error).
- Naam: \`snake_case\` use karo, spaces nahi, aur \`order\`, \`group\`, \`select\` jaise reserved words se bacho. Zyadatar teams plural table naam (\`orders\`) aur key ke liye \`id\` rakhti hain.
- Banne ke baad table khaali hoti hai; usme rows INSERT karo.`),
  ex('Create, fill and read a table', 'Table banao, bharo aur padho', c`CREATE TABLE books (
  id     INTEGER PRIMARY KEY,
  title  TEXT NOT NULL,
  author TEXT,
  price  INTEGER,
  pages  INTEGER
);

INSERT INTO books (title, author, price, pages) VALUES
  ('Godan', 'Munshi Premchand', 250, 312),
  ('Gitanjali', 'Rabindranath Tagore', 199, 120),
  ('Malgudi Days', 'R. K. Narayan', 299, 256);

SELECT * FROM books;`, 3,
    `- \`id INTEGER PRIMARY KEY\`: each book gets a unique number automatically (1, 2, 3) because we didn't give one.
- \`title TEXT NOT NULL\`: every book must have a title. author, price and pages are optional.
- The three INSERTed rows come back with their ids.`,
    `- \`id INTEGER PRIMARY KEY\`: har book ko apne aap unique number milta hai (1, 2, 3) kyunki humne nahi diya.
- \`title TEXT NOT NULL\`: har book ka title zaroori. author, price aur pages optional.
- Teen INSERT ki gayi rows unki ids ke saath wapas aati hain.`),

  h('Data types', 'Data types'),
  p(`**SQLite** has five storage classes: \`INTEGER\` (whole numbers), \`REAL\` (decimals, floating point), \`TEXT\` (strings, also dates as 'YYYY-MM-DD'), \`BLOB\` (raw bytes: images, files) and \`NULL\`. A column's declared type gives it an **affinity**: SQLite *tries* to convert values to that type ('42' into an INTEGER column becomes the number 42) but will still store a value it can't convert ('abc' stays text). Booleans are stored as 1/0, dates as ISO text.

**MySQL / PostgreSQL / SQL Server** are strict: each column has an exact type and wrong values are rejected.

| Kind | MySQL | PostgreSQL | Notes |
|---|---|---|---|
| Whole numbers | \`TINYINT, INT, BIGINT\` | \`SMALLINT, INTEGER, BIGINT\` | BIGINT for ids that may pass 2 billion |
| Exact decimals | \`DECIMAL(10,2)\` | \`NUMERIC(10,2)\` | **money**: 10 digits, 2 after the point |
| Approximate | \`FLOAT, DOUBLE\` | \`REAL, DOUBLE PRECISION\` | science/ML values, never money |
| Text | \`CHAR(n), VARCHAR(n), TEXT\` | \`CHAR(n), VARCHAR(n), TEXT\` | VARCHAR(n) limits the length |
| Dates | \`DATE, DATETIME, TIMESTAMP\` | \`DATE, TIMESTAMP, TIMESTAMPTZ\` | store in UTC |
| Yes/No | \`BOOLEAN\` (= TINYINT(1)) | \`BOOLEAN\` | |
| Other | \`JSON, ENUM('a','b'), BLOB\` | \`JSONB, UUID, ARRAY, BYTEA\` | |`,
    `**SQLite** mein paanch storage classes hain: \`INTEGER\` (poore numbers), \`REAL\` (decimals, floating point), \`TEXT\` (strings, dates bhi 'YYYY-MM-DD' ki tarah), \`BLOB\` (raw bytes: images, files) aur \`NULL\`. Column ka likha type use **affinity** deta hai: SQLite values ko us type mein badalne ki *koshish* karta hai (INTEGER column mein '42' number 42 ban jaata hai) lekin jo badal na sake use bhi rakh leta hai ('abc' text hi rehta hai). Booleans 1/0 ki tarah, dates ISO text ki tarah rakhe jaate hain.

**MySQL / PostgreSQL / SQL Server** sakht hain: har column ka pakka type hota hai aur galat values thukra di jaati hain.

| Kism | MySQL | PostgreSQL | Notes |
|---|---|---|---|
| Poore numbers | \`TINYINT, INT, BIGINT\` | \`SMALLINT, INTEGER, BIGINT\` | 2 arab paar karne wali ids ke liye BIGINT |
| Sateek decimals | \`DECIMAL(10,2)\` | \`NUMERIC(10,2)\` | **paisa**: 10 digits, point ke baad 2 |
| Andaazan | \`FLOAT, DOUBLE\` | \`REAL, DOUBLE PRECISION\` | science/ML values, paisa kabhi nahi |
| Text | \`CHAR(n), VARCHAR(n), TEXT\` | \`CHAR(n), VARCHAR(n), TEXT\` | VARCHAR(n) lambai seemit karta hai |
| Dates | \`DATE, DATETIME, TIMESTAMP\` | \`DATE, TIMESTAMP, TIMESTAMPTZ\` | UTC mein rakho |
| Haan/Na | \`BOOLEAN\` (= TINYINT(1)) | \`BOOLEAN\` | |
| Anya | \`JSON, ENUM('a','b'), BLOB\` | \`JSONB, UUID, ARRAY, BYTEA\` | |`),
  ex('Type affinity in action', 'Type affinity kaam karte hue', c`CREATE TABLE demo (a INTEGER, b TEXT, c REAL, d NUMERIC, e);

INSERT INTO demo VALUES ('42', 42, '42', '12.50', '42');
INSERT INTO demo VALUES ('abc', 3.5, 7, 'xyz', 42);

SELECT a, typeof(a), b, typeof(b), c, typeof(c), d, typeof(d), e, typeof(e) FROM demo;`, 2,
    `- Row 1: '42' in INTEGER **a** becomes integer 42; 42 in TEXT **b** becomes text '42'; '42' in REAL **c** becomes 42.0; '12.50' in NUMERIC **d** becomes real 12.5; column **e** has no type, so '42' stays text.
- Row 2: 'abc' can't become a number, so SQLite **keeps it as text** in the INTEGER column. A strict database would reject it. \`typeof()\` shows what was really stored.`,
    `- Row 1: INTEGER **a** mein '42' integer 42 ban jaata hai; TEXT **b** mein 42 text '42'; REAL **c** mein '42' 42.0; NUMERIC **d** mein '12.50' real 12.5; column **e** ka koi type nahi, isliye '42' text rehta hai.
- Row 2: 'abc' number nahi ban sakta, isliye SQLite INTEGER column mein bhi use **text hi rakh leta hai**. Sakht database ise thukra deta. \`typeof()\` dikhata hai sach mein kya rakha gaya.`),
  ex('STRICT tables: real type checking in SQLite', 'STRICT tables: SQLite mein asli type checking', c`CREATE TABLE marks (
  student TEXT NOT NULL,
  score   INTEGER
) STRICT;

INSERT INTO marks VALUES ('Aarav', '91');   -- '91' converts cleanly to 91
SELECT student, score, typeof(score) FROM marks;`, 1,
    `- Adding \`STRICT\` after the closing bracket (SQLite 3.37+) makes types enforced like other databases. '91' converts losslessly, so it's stored as the integer 91.
- \`INSERT INTO marks VALUES ('Riya', 'ninety')\` would now fail with "cannot store TEXT value in INTEGER column". STRICT tables allow only INT/INTEGER, REAL, TEXT, BLOB and ANY.`,
    `- Closing bracket ke baad \`STRICT\` (SQLite 3.37+) types ko doosre databases ki tarah laagu karta hai. '91' bina nuksaan badalta hai, isliye integer 91 rakha jaata hai.
- \`INSERT INTO marks VALUES ('Riya', 'ninety')\` ab "cannot store TEXT value in INTEGER column" ke saath fail hoga. STRICT tables sirf INT/INTEGER, REAL, TEXT, BLOB aur ANY maanti hain.`),
  tip(`**Money**: never store rupees in FLOAT/REAL (0.1 + 0.2 ≠ 0.3). Use \`DECIMAL(10,2)\` in MySQL/PostgreSQL, or store **paise as INTEGER** (₹49.99 → 4999) as payment companies do. **Dates**: always \`'YYYY-MM-DD'\` (or a DATE type) so sorting and date functions work.`,
    `**Paisa**: rupaye kabhi FLOAT/REAL mein mat rakho (0.1 + 0.2 ≠ 0.3). MySQL/PostgreSQL mein \`DECIMAL(10,2)\` use karo, ya payment companies ki tarah **paise ko INTEGER** mein rakho (₹49.99 → 4999). **Dates**: hamesha \`'YYYY-MM-DD'\` (ya DATE type) taaki sorting aur date functions chalein.`),
  other('The same table in MySQL and PostgreSQL', 'Yahi table MySQL aur PostgreSQL mein', c`-- MySQL
CREATE TABLE books (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  title      VARCHAR(200) NOT NULL,
  author     VARCHAR(100),
  price      DECIMAL(8,2),
  in_stock   BOOLEAN DEFAULT TRUE,
  added_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
  format     ENUM('paperback', 'hardcover', 'ebook')
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

-- PostgreSQL
CREATE TABLE books (
  id        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title     VARCHAR(200) NOT NULL,
  price     NUMERIC(8,2),
  tags      TEXT[],
  details   JSONB,
  added_at  TIMESTAMPTZ DEFAULT now()
);`),

  h('DEFAULT values', 'DEFAULT values'),
  ex('Columns that fill themselves', 'Khud bharne wale columns', c`CREATE TABLE tickets (
  id       INTEGER PRIMARY KEY,
  title    TEXT NOT NULL,
  status   TEXT DEFAULT 'open',
  priority INTEGER DEFAULT 3,
  created  TEXT DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO tickets (title) VALUES ('Login page slow');
INSERT INTO tickets (title, status, priority) VALUES ('Fix typo', 'closed', 5);

SELECT id, title, status, priority, length(created) AS ts_length FROM tickets;`, 2,
    `- The first ticket gave only a title, so it gets status 'open', priority 3 and the current timestamp ('YYYY-MM-DD HH:MM:SS', 19 characters).
- The second gave its own status and priority, which override the defaults. Defaults can be constants or expressions in brackets like \`DEFAULT (date('now'))\`.`,
    `- Pehle ticket ne sirf title diya, isliye use status 'open', priority 3 aur current timestamp ('YYYY-MM-DD HH:MM:SS', 19 characters) mila.
- Doosre ne apna status aur priority diya, jo defaults ko override karte hain. Defaults constants ya brackets mein expressions ho sakte hain jaise \`DEFAULT (date('now'))\`.`),

  h('IF NOT EXISTS and CREATE TABLE AS SELECT', 'IF NOT EXISTS aur CREATE TABLE AS SELECT'),
  ex('Safe creation and tables from queries', 'Safe banana aur queries se tables', c`CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, body TEXT);
CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, body TEXT);   -- no error, nothing happens

CREATE TABLE dept_summary AS
SELECT department, COUNT(*) AS staff, AVG(salary) AS avg_salary
FROM employees
GROUP BY department;

SELECT * FROM dept_summary ORDER BY staff DESC, department;`, 5,
    `- \`IF NOT EXISTS\` makes setup scripts safe to run again; without it the second CREATE would fail with "table notes already exists".
- \`CREATE TABLE … AS SELECT\` (CTAS) creates the table **and** fills it with the query result: 5 departments. Column names come from the aliases.
- CTAS copies **data and column names only**, not PRIMARY KEY, NOT NULL, defaults or indexes. Analysts use it to save snapshots and intermediate results.`,
    `- \`IF NOT EXISTS\` setup scripts ko dobara chalane layak safe banata hai; iske bina doosra CREATE "table notes already exists" se fail hota.
- \`CREATE TABLE … AS SELECT\` (CTAS) table banata **aur** query result se bharta hai: 5 departments. Column naam aliases se aate hain.
- CTAS **sirf data aur column naam** copy karta hai, PRIMARY KEY, NOT NULL, defaults ya indexes nahi. Analysts snapshots aur beech ke results save karne ke liye use karte hain.`),
  ex('An empty copy of a table\'s columns', 'Table ke columns ki khaali copy', c`CREATE TABLE products_archive AS SELECT * FROM products WHERE 0;

SELECT COUNT(*) AS rows_copied FROM products_archive;`, 1,
    `- \`WHERE 0\` is always false, so no rows are copied, only the column list. Handy for archive or staging tables with the same columns.`,
    `- \`WHERE 0\` hamesha false hai, isliye koi row copy nahi hoti, sirf column list. Same columns wali archive ya staging tables ke liye kaam ka.`),

  h('Generated (computed) columns', 'Generated (computed) columns'),
  ex('A column that calculates itself', 'Khud hisaab lagane wala column', c`CREATE TABLE cart (
  item  TEXT,
  qty   INTEGER,
  price INTEGER,
  total INTEGER GENERATED ALWAYS AS (qty * price) STORED,
  label TEXT GENERATED ALWAYS AS (upper(item) || ' x' || qty) VIRTUAL
);

INSERT INTO cart (item, qty, price) VALUES ('pen', 3, 20), ('bag', 1, 899);
SELECT * FROM cart;`, 2,
    `- You never insert \`total\` or \`label\`; the database computes them from the other columns, so they can never be wrong or out of date.
- **STORED** computes once on insert/update and saves it on disk (fast to read, can be indexed). **VIRTUAL** (the default) computes each time it's read (no extra space). MySQL and PostgreSQL support the same syntax.`,
    `- \`total\` ya \`label\` aap kabhi insert nahi karte; database doosre columns se hisaab lagata hai, isliye wo kabhi galat ya purane nahi ho sakte.
- **STORED** insert/update par ek baar hisaab lagakar disk par rakhta hai (padhne mein tez, index ho sakta hai). **VIRTUAL** (default) har baar padhne par hisaab lagata hai (extra jagah nahi). MySQL aur PostgreSQL same syntax maante hain.`),

  h('Quoting names and inspecting tables', 'Naam quote karna aur tables dekhna'),
  ex('Names with spaces or reserved words', 'Spaces ya reserved words wale naam', c`CREATE TABLE "order" ("group" TEXT, "first name" TEXT);
INSERT INTO "order" VALUES ('A', 'Ravi');
SELECT "group", "first name" FROM "order";`, 1,
    `- Double quotes make any text a valid name (standard SQL; MySQL uses backticks: \`\` \`order\` \`\`). It works, but every query must then quote it forever, so choose plain names like \`orders\`, \`group_name\`, \`first_name\`.`,
    `- Double quotes kisi bhi text ko sahi naam bana dete hain (standard SQL; MySQL backticks use karta hai: \`\` \`order\` \`\`). Chalta hai, lekin har query ko hamesha quote karna padega, isliye \`orders\`, \`group_name\`, \`first_name\` jaise saade naam chuno.`),
  ex('List tables and columns', 'Tables aur columns ki list', c`SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name;

SELECT name, type, "notnull", dflt_value, pk
FROM pragma_table_info('employees');`, 7,
    `- \`sqlite_master\` (also called \`sqlite_schema\`) lists every table, index, view and trigger with its CREATE statement.
- \`pragma_table_info('table')\` gives one row per column: name, type, whether NOT NULL, default value and primary-key position. The result shown is the last query: 7 columns of employees.
- MySQL: \`SHOW TABLES;\` and \`DESCRIBE employees;\`; PostgreSQL psql: \`\\dt\` and \`\\d employees\`; everywhere: \`information_schema.columns\`.`,
    `- \`sqlite_master\` (\`sqlite_schema\` bhi) har table, index, view aur trigger ko uske CREATE statement ke saath dikhata hai.
- \`pragma_table_info('table')\` har column ki ek row deta hai: naam, type, NOT NULL hai ya nahi, default value aur primary-key position. Dikha result aakhri query ka hai: employees ke 7 columns.
- MySQL: \`SHOW TABLES;\` aur \`DESCRIBE employees;\`; PostgreSQL psql: \`\\dt\` aur \`\\d employees\`; har jagah: \`information_schema.columns\`.`),
  warn(`A trailing comma (\`price INTEGER,\` right before \`)\`), a missing comma between columns, or using a reserved word as a name are the three most common CREATE TABLE errors. Read the error: "near ')': syntax error" usually means the trailing comma.`,
    `Aakhri comma (\`)\` se theek pehle \`price INTEGER,\`), columns ke beech chhoota comma, ya reserved word ko naam banana CREATE TABLE ke teen sabse aam errors hain. Error padho: "near ')': syntax error" ka matlab aksar aakhri comma hota hai.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "CREATE TABLE t (a INTEGER); INSERT INTO t VALUES ('15'); SELECT typeof(a) FROM t;", 'integer', "INTEGER affinity converts '15'.", "INTEGER affinity '15' ko badal deta hai."),
    valq('What does this return?', 'Ye kya lautata hai?', "CREATE TABLE t (a INTEGER); INSERT INTO t VALUES ('hello'); SELECT typeof(a) FROM t;", 'text', 'It cannot be converted, so SQLite keeps it as text (non-STRICT table).', 'Badal nahi sakta, isliye SQLite text rakhta hai (non-STRICT table).'),
    valq('What does this return?', 'Ye kya lautata hai?', "CREATE TABLE t (id INTEGER PRIMARY KEY, s TEXT DEFAULT 'new'); INSERT INTO t (id) VALUES (1); SELECT s FROM t;", 'new', 'The default fills the missing column.', 'Default chhoota column bharta hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', "CREATE TABLE t (q INTEGER, p INTEGER, total INTEGER GENERATED ALWAYS AS (q * p)); INSERT INTO t (q, p) VALUES (4, 25); SELECT total FROM t;", 100, '4 × 25, computed by the database.', '4 × 25, database ne hisaab lagaya.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "CREATE TABLE x AS SELECT * FROM students WHERE city = 'Delhi'; SELECT * FROM x;", 2, 'CTAS copies the matching rows.', 'CTAS milne wali rows copy karta hai.'),
    mcq('Which type is right for money in MySQL?', 'MySQL mein paise ke liye kaunsa type sahi?', ['FLOAT', 'DOUBLE', 'DECIMAL(10,2)', 'VARCHAR(10)'], 2, 'DECIMAL is exact; FLOAT/DOUBLE have rounding errors.', 'DECIMAL sateek hai; FLOAT/DOUBLE mein rounding errors.'),
    mcq('What does CREATE TABLE … AS SELECT NOT copy?', 'CREATE TABLE … AS SELECT kya copy NAHI karta?', [['Constraints like PRIMARY KEY and NOT NULL', 'PRIMARY KEY aur NOT NULL jaise constraints'], ['The rows', 'Rows'], ['The column names', 'Column naam']], 0, 'Only data and names are copied.', 'Sirf data aur naam copy hote hain.'),
    mcq('Which statement belongs to DDL?', 'Kaunsa statement DDL ka hai?', ['SELECT', 'UPDATE', 'ALTER TABLE', 'INSERT'], 2, 'DDL = CREATE, ALTER, DROP (shape). DML = SELECT/INSERT/UPDATE/DELETE (data).', 'DDL = CREATE, ALTER, DROP (dhaancha). DML = SELECT/INSERT/UPDATE/DELETE (data).'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Create `books(id INTEGER PRIMARY KEY, title TEXT NOT NULL, author TEXT, price INTEGER)`, insert (\'Godan\', \'Premchand\', 250) and (\'Gaban\', \'Premchand\', 220), then `SELECT * FROM books`.', '`books(id INTEGER PRIMARY KEY, title TEXT NOT NULL, author TEXT, price INTEGER)` banao, (\'Godan\', \'Premchand\', 250) aur (\'Gaban\', \'Premchand\', 220) daalo, phir `SELECT * FROM books`.', c`CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL, author TEXT, price INTEGER); INSERT INTO books (title, author, price) VALUES ('Godan', 'Premchand', 250), ('Gaban', 'Premchand', 220); SELECT * FROM books;`, c`CREATE TABLE books (
  id INTEGER PRIMARY KEY,

);`),
  task('Create `todos(id INTEGER PRIMARY KEY, task TEXT NOT NULL, done INTEGER DEFAULT 0)`, insert the task \'Learn SQL\' (don\'t give done), then show all rows.', '`todos(id INTEGER PRIMARY KEY, task TEXT NOT NULL, done INTEGER DEFAULT 0)` banao, task \'Learn SQL\' daalo (done mat do), phir saari rows.', c`CREATE TABLE todos (id INTEGER PRIMARY KEY, task TEXT NOT NULL, done INTEGER DEFAULT 0); INSERT INTO todos (task) VALUES ('Learn SQL'); SELECT * FROM todos;`),
  task('Create `cities(name TEXT, state TEXT, population INTEGER)`, add Mumbai/Maharashtra/12400000, Patna/Bihar/2050000 and Pune/Maharashtra/3120000, then show them **biggest first**.', '`cities(name TEXT, state TEXT, population INTEGER)` banao, Mumbai/Maharashtra/12400000, Patna/Bihar/2050000 aur Pune/Maharashtra/3120000 daalo, phir **sabse badi pehle** dikhao.', c`CREATE TABLE cities (name TEXT, state TEXT, population INTEGER); INSERT INTO cities VALUES ('Mumbai', 'Maharashtra', 12400000), ('Patna', 'Bihar', 2050000), ('Pune', 'Maharashtra', 3120000); SELECT * FROM cities ORDER BY population DESC;`),
  task('Create `tickets(id INTEGER PRIMARY KEY, title TEXT NOT NULL, status TEXT DEFAULT \'open\', priority INTEGER DEFAULT 3)`, insert \'Bug A\' (defaults) and \'Bug B\' with priority 1, then show `title`, `status`, `priority` ordered by priority.', '`tickets(id INTEGER PRIMARY KEY, title TEXT NOT NULL, status TEXT DEFAULT \'open\', priority INTEGER DEFAULT 3)` banao, \'Bug A\' (defaults) aur priority 1 wala \'Bug B\' daalo, phir `title`, `status`, `priority` priority se sorted.', c`CREATE TABLE tickets (id INTEGER PRIMARY KEY, title TEXT NOT NULL, status TEXT DEFAULT 'open', priority INTEGER DEFAULT 3); INSERT INTO tickets (title) VALUES ('Bug A'); INSERT INTO tickets (title, priority) VALUES ('Bug B', 1); SELECT title, status, priority FROM tickets ORDER BY priority;`),
  task('Run `CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, body TEXT)` **twice**, insert one note \'hello\', and show the number of notes `n`.', '`CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, body TEXT)` **do baar** chalao, ek note \'hello\' daalo, aur notes ki ginti `n`.', c`CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, body TEXT); CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, body TEXT); INSERT INTO notes (body) VALUES ('hello'); SELECT COUNT(*) AS n FROM notes;`),
  task('Create `engineering` **from a query**: `id`, `name`, `salary` of Engineering employees. Then show it ordered by id.', '**Query se** `engineering` banao: Engineering employees ke `id`, `name`, `salary`. Phir id se sorted dikhao.', c`CREATE TABLE engineering AS SELECT id, name, salary FROM employees WHERE department = 'Engineering'; SELECT * FROM engineering ORDER BY id;`),
  task('Create `subject_avg` from exam_scores with `subject` and `avg_score` (AVG rounded to 1 decimal), then show it ordered by subject.', 'exam_scores se `subject` aur `avg_score` (AVG, 1 decimal tak round) ke saath `subject_avg` banao, phir subject se sorted dikhao.', c`CREATE TABLE subject_avg AS SELECT subject, ROUND(AVG(score), 1) AS avg_score FROM exam_scores GROUP BY subject; SELECT * FROM subject_avg ORDER BY subject;`),
  task('Create `region_sales` with `region` and `revenue` (SUM of amount) from sales, then show the region with the **highest** revenue.', 'Sales se `region` aur `revenue` (amount ka SUM) ke saath `region_sales` banao, phir **sabse zyada** revenue wala region.', c`CREATE TABLE region_sales AS SELECT region, SUM(amount) AS revenue FROM sales GROUP BY region; SELECT region, revenue FROM region_sales ORDER BY revenue DESC LIMIT 1;`),
  task('Make an **empty copy** of the orders columns called `orders_archive` (`WHERE 0`), then list its column names with `pragma_table_info`.', 'Orders ke columns ki **khaali copy** `orders_archive` banao (`WHERE 0`), phir `pragma_table_info` se uske column naam.', c`CREATE TABLE orders_archive AS SELECT * FROM orders WHERE 0; SELECT name FROM pragma_table_info('orders_archive');`),
  task('Create `cart(item TEXT, qty INTEGER, price INTEGER, total INTEGER GENERATED ALWAYS AS (qty * price))`, add (\'pen\', 3, 20) and (\'bag\', 1, 899), then show the cart total `grand_total`.', '`cart(item TEXT, qty INTEGER, price INTEGER, total INTEGER GENERATED ALWAYS AS (qty * price))` banao, (\'pen\', 3, 20) aur (\'bag\', 1, 899) daalo, phir cart ka total `grand_total`.', c`CREATE TABLE cart (item TEXT, qty INTEGER, price INTEGER, total INTEGER GENERATED ALWAYS AS (qty * price)); INSERT INTO cart (item, qty, price) VALUES ('pen', 3, 20), ('bag', 1, 899); SELECT SUM(total) AS grand_total FROM cart;`),
  task('Create `people(first TEXT, last TEXT, full_name TEXT GENERATED ALWAYS AS (first || \' \' || last) STORED)`, insert (\'Asha\', \'Rao\'), then show `full_name`.', '`people(first TEXT, last TEXT, full_name TEXT GENERATED ALWAYS AS (first || \' \' || last) STORED)` banao, (\'Asha\', \'Rao\') daalo, phir `full_name`.', c`CREATE TABLE people (first TEXT, last TEXT, full_name TEXT GENERATED ALWAYS AS (first || ' ' || last) STORED); INSERT INTO people (first, last) VALUES ('Asha', 'Rao'); SELECT full_name FROM people;`),
  task('Create `t(a INTEGER, b TEXT, c REAL)`, insert (\'7\', 7, 7), then show `typeof(a)`, `typeof(b)`, `typeof(c)`.', '`t(a INTEGER, b TEXT, c REAL)` banao, (\'7\', 7, 7) daalo, phir `typeof(a)`, `typeof(b)`, `typeof(c)`.', c`CREATE TABLE t (a INTEGER, b TEXT, c REAL); INSERT INTO t VALUES ('7', 7, 7); SELECT typeof(a), typeof(b), typeof(c) FROM t;`),
  task('Create a **STRICT** table `scores(name TEXT, marks INTEGER)`, insert (\'Kabir\', \'88\'), then show `marks` and `typeof(marks)`.', '**STRICT** table `scores(name TEXT, marks INTEGER)` banao, (\'Kabir\', \'88\') daalo, phir `marks` aur `typeof(marks)`.', c`CREATE TABLE scores (name TEXT, marks INTEGER) STRICT; INSERT INTO scores VALUES ('Kabir', '88'); SELECT marks, typeof(marks) FROM scores;`),
  task('Store money as paise: create `prices(item TEXT, paise INTEGER)`, insert (\'tea\', 1250) and (\'coffee\', 4999), then show `item` and rupees `paise / 100.0 AS rupees` ordered by item.', 'Paise mein paisa rakho: `prices(item TEXT, paise INTEGER)` banao, (\'tea\', 1250) aur (\'coffee\', 4999) daalo, phir `item` aur rupaye `paise / 100.0 AS rupees` item se sorted.', c`CREATE TABLE prices (item TEXT, paise INTEGER); INSERT INTO prices VALUES ('tea', 1250), ('coffee', 4999); SELECT item, paise / 100.0 AS rupees FROM prices ORDER BY item;`),
  task('Create `features(name TEXT, enabled BOOLEAN)`, insert (\'dark_mode\', TRUE), (\'beta\', FALSE), (\'search\', TRUE), then show the **enabled** feature names ordered by name.', '`features(name TEXT, enabled BOOLEAN)` banao, (\'dark_mode\', TRUE), (\'beta\', FALSE), (\'search\', TRUE) daalo, phir **enabled** features ke naam, naam se sorted.', c`CREATE TABLE features (name TEXT, enabled BOOLEAN); INSERT INTO features VALUES ('dark_mode', TRUE), ('beta', FALSE), ('search', TRUE); SELECT name FROM features WHERE enabled ORDER BY name;`),
  task('Create a table named `"order items"` with columns `"item name" TEXT` and `qty INTEGER`, insert (\'pen\', 2), then select the `"item name"`.', '`"order items"` naam ki table banao, columns `"item name" TEXT` aur `qty INTEGER`, (\'pen\', 2) daalo, phir `"item name"` select karo.', c`CREATE TABLE "order items" ("item name" TEXT, qty INTEGER); INSERT INTO "order items" VALUES ('pen', 2); SELECT "item name" FROM "order items";`),
  task('Show the **number of tables** `n` in the practice database (from `sqlite_master`).', 'Practice database mein **tables ki ginti** `n` (`sqlite_master` se).', c`SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'table';`),
  task('Show the `name` and `type` of every column of **products** (in table order) using `pragma_table_info`.', '`pragma_table_info` se **products** ke har column ka `name` aur `type` (table ke kram mein).', c`SELECT name, type FROM pragma_table_info('products');`),
  task('Show the names of the columns of **students** that are **NOT NULL**.', '**students** ke un columns ke naam jo **NOT NULL** hain.', c`SELECT name FROM pragma_table_info('students') WHERE "notnull" = 1;`),
  task('Show the CREATE statement (`sql`) of the **departments** table from `sqlite_master`.', '`sqlite_master` se **departments** table ka CREATE statement (`sql`).', c`SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'departments';`),
);
