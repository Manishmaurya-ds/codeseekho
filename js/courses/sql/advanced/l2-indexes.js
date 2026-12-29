// SQL › Advanced › Indexes, EXPLAIN and full-text search. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

const DOCS = c`CREATE VIRTUAL TABLE docs USING fts4(title, body);
INSERT INTO docs VALUES
  ('SQL joins',        'inner join and left join explained with examples'),
  ('Python lists',     'list comprehension, slicing and sorting in python'),
  ('SQL windows',      'rank, row_number and running totals over a partition'),
  ('Pandas basics',    'dataframes, groupby and merge, the python way to join data'),
  ('Indexes in SQL',   'how a b-tree index makes search fast');
`;

export default lesson('indexes-explain', 'Indexes, EXPLAIN and full-text search', 'Indexes, EXPLAIN aur full-text search',
  p(`On 12 rows every query is instant. On 50 crore rows, \`WHERE email = 'x'\` without help means reading **every row** (a *full table scan*), which can take minutes. An **index** is a separate, sorted structure (usually a **B-tree**) that maps column values to the rows that have them, like the index at the back of a textbook: instead of reading every page you jump straight to "Joins … page 214".

This lesson covers creating and dropping indexes, reading a query plan with **\`EXPLAIN QUERY PLAN\`**, which conditions can and can't use an index, composite indexes and the left-most-prefix rule, covering, unique, expression and partial indexes, the cost of indexes, statistics (\`ANALYZE\`), and **full-text search** for searching words inside long text.`,
    `12 rows par har query turant chalti hai. 50 crore rows par bina madad \`WHERE email = 'x'\` ka matlab **har row** padhna (*full table scan*), jisme minute lag sakte hain. **Index** ek alag, sorted dhaancha hai (aam taur par **B-tree**) jo column values ko unki rows se jodta hai, kitaab ke peeche ke index jaisa: har page padhne ke bajaye seedha "Joins … page 214" par jaate ho.

Ye lesson indexes banana aur hatana, **\`EXPLAIN QUERY PLAN\`** se query plan padhna, kaunsi conditions index use kar sakti hain aur kaunsi nahi, composite indexes aur left-most-prefix niyam, covering, unique, expression aur partial indexes, indexes ki keemat, statistics (\`ANALYZE\`), aur lambe text ke andar shabd dhoondhne ke liye **full-text search** sikhata hai.`),

  h('Reading a query plan', 'Query plan padhna'),
  p(`Put \`EXPLAIN QUERY PLAN\` before a SELECT and SQLite tells you **how** it will run it instead of running it. The \`detail\` column is what matters:

- **\`SCAN table\`**: reads every row (fine for small tables, a red flag for big ones).
- **\`SEARCH table USING INDEX name (col=?)\`**: jumps straight to matching rows through an index.
- **\`USING COVERING INDEX\`**: the index alone answers the query; the table isn't touched at all.
- **\`USING INTEGER PRIMARY KEY (rowid=?)\`**: lookup by primary key, the fastest possible.
- **\`USE TEMP B-TREE FOR ORDER BY / GROUP BY\`**: an extra sort step.

MySQL: \`EXPLAIN SELECT …\` (look at \`type\`: ALL = full scan, ref/range/const = index; and \`key\`). PostgreSQL: \`EXPLAIN ANALYZE SELECT …\` (Seq Scan vs Index Scan, with real timings).`,
    `SELECT se pehle \`EXPLAIN QUERY PLAN\` lagao aur SQLite chalane ke bajaye batata hai ki **kaise** chalayega. \`detail\` column zaroori hai:

- **\`SCAN table\`**: har row padhta hai (chhoti tables ke liye theek, badi ke liye laal jhanda).
- **\`SEARCH table USING INDEX name (col=?)\`**: index se seedha milti rows par pahunchta hai.
- **\`USING COVERING INDEX\`**: sirf index query ka jawab de deta hai; table chhui hi nahi jaati.
- **\`USING INTEGER PRIMARY KEY (rowid=?)\`**: primary key se lookup, sabse tez.
- **\`USE TEMP B-TREE FOR ORDER BY / GROUP BY\`**: ek extra sort kadam.

MySQL: \`EXPLAIN SELECT …\` (\`type\` dekho: ALL = full scan, ref/range/const = index; aur \`key\`). PostgreSQL: \`EXPLAIN ANALYZE SELECT …\` (Seq Scan vs Index Scan, asli timings ke saath).`),
  ex('Before an index: a full scan', 'Index se pehle: full scan', c`EXPLAIN QUERY PLAN
SELECT * FROM products WHERE category = 'Stationery';`, 1,
    `- \`SCAN products\`: SQLite must check all 10 rows because nothing tells it where the Stationery rows are.`,
    `- \`SCAN products\`: SQLite ko saari 10 rows check karni padti hain kyunki kuch nahi batata ki Stationery rows kahan hain.`),
  ex('After CREATE INDEX: a search', 'CREATE INDEX ke baad: search', c`CREATE INDEX idx_products_category ON products (category);

EXPLAIN QUERY PLAN
SELECT * FROM products WHERE category = 'Stationery';`, 1,
    `- Now the plan says \`SEARCH products USING INDEX idx_products_category (category=?)\`. The query text didn't change at all: the database picked the index by itself. That's the point of SQL: you say *what*, the **query optimizer** decides *how*.
- Naming convention: \`idx_<table>_<columns>\`.`,
    `- Ab plan kehta hai \`SEARCH products USING INDEX idx_products_category (category=?)\`. Query ka text bilkul nahi badla: database ne index khud chuna. SQL ka yahi kamaal hai: aap *kya* kehte ho, **query optimizer** *kaise* tay karta hai.
- Naming convention: \`idx_<table>_<columns>\`.`),
  ex('Primary key lookups never need an extra index', 'Primary key lookups ko extra index nahi chahiye', c`EXPLAIN QUERY PLAN SELECT * FROM products WHERE id = 3;`, 1,
    `- \`SEARCH products USING INTEGER PRIMARY KEY (rowid=?)\`. Primary keys and UNIQUE columns are indexed automatically (\`sqlite_autoindex_…\` for UNIQUE).`,
    `- \`SEARCH products USING INTEGER PRIMARY KEY (rowid=?)\`. Primary keys aur UNIQUE columns apne aap indexed hote hain (UNIQUE ke liye \`sqlite_autoindex_…\`).`),

  h('What can use an index (and what can\'t)', 'Kya index use kar sakta hai (aur kya nahi)'),
  p(`An index on \`col\` helps with: \`col = x\`, \`col IN (…)\`, ranges \`col > x\`, \`BETWEEN\`, \`ORDER BY col\` (no sort step), \`MIN/MAX(col)\`, prefix matches like \`col GLOB 'Desk*'\` (and \`LIKE 'Desk%'\` in MySQL/PostgreSQL), and joins on \`col\`.

It **can't** help when the column is **wrapped in a function or calculation**: \`upper(city) = 'PUNE'\`, \`salary + 0 > 100000\`, \`strftime('%Y', d) = '2026'\`, or with a leading wildcard \`LIKE '%desk'\`. Rewrite the condition so the bare column is compared (\`d >= '2026-01-01' AND d < '2027-01-01'\`), or create an **expression index**. Such "un-indexable" conditions are called **non-sargable**.`,
    `\`col\` par index madad karta hai: \`col = x\`, \`col IN (…)\`, ranges \`col > x\`, \`BETWEEN\`, \`ORDER BY col\` (sort kadam nahi), \`MIN/MAX(col)\`, prefix match jaise \`col GLOB 'Desk*'\` (aur MySQL/PostgreSQL mein \`LIKE 'Desk%'\`), aur \`col\` par joins.

Wo madad **nahi** kar sakta jab column **function ya calculation mein lipta** ho: \`upper(city) = 'PUNE'\`, \`salary + 0 > 100000\`, \`strftime('%Y', d) = '2026'\`, ya shuru mein wildcard \`LIKE '%desk'\`. Condition aise likho ki saada column compare ho (\`d >= '2026-01-01' AND d < '2027-01-01'\`), ya **expression index** banao. Aisi "index na use kar sakne wali" conditions ko **non-sargable** kehte hain.`),
  ex('Same index, two ways of writing the condition', 'Same index, condition likhne ke do tareeke', c`CREATE INDEX idx_emp_salary ON employees (salary);

EXPLAIN QUERY PLAN SELECT name FROM employees WHERE salary + 0 > 100000;  -- wrapped
EXPLAIN QUERY PLAN SELECT name FROM employees WHERE salary > 100000;      -- bare column`, 1,
    `- The first plan is \`SCAN employees\`: the calculation hides the column from the index. The second (shown) is \`SEARCH employees USING INDEX idx_emp_salary (salary>?)\`. Both queries return the same rows, but on a big table one takes seconds and the other milliseconds.`,
    `- Pehla plan \`SCAN employees\` hai: calculation column ko index se chhupa deti hai. Doosra (dikhaya gaya) \`SEARCH employees USING INDEX idx_emp_salary (salary>?)\` hai. Dono queries same rows lautati hain, lekin badi table par ek seconds leti hai aur doosri milliseconds.`),
  ex('An index also removes sorting', 'Index sorting bhi hata deta hai', c`CREATE INDEX idx_products_price ON products (price);

EXPLAIN QUERY PLAN SELECT name, price FROM products ORDER BY price;`, 1,
    `- Without the index the plan had an extra \`USE TEMP B-TREE FOR ORDER BY\`. Now it is \`SCAN products USING INDEX idx_products_price\`: walking the index already gives rows in price order. "Latest 20 orders" queries on big tables rely on this.`,
    `- Index ke bina plan mein extra \`USE TEMP B-TREE FOR ORDER BY\` tha. Ab \`SCAN products USING INDEX idx_products_price\` hai: index par chalna pehle se price ke kram mein rows deta hai. Badi tables par "aakhri 20 orders" queries isi par tiki hain.`),

  h('Composite indexes and the left-most prefix rule', 'Composite indexes aur left-most prefix niyam'),
  p(`An index on **(region, rep)** is sorted by region first, then by rep inside each region, like a phone book sorted by surname, then first name. So it helps queries on \`region\`, on \`region AND rep\`, and \`ORDER BY region, rep\`, but **not** a query on \`rep\` alone (you can't find all "Rahul"s quickly in a surname-sorted book).

Put the column used with \`=\` most often first; put range columns (\`>\`, BETWEEN) last.`,
    `**(region, rep)** par index pehle region se sorted hai, phir har region ke andar rep se, surname aur phir pehle naam se sorted phone book ki tarah. Isliye wo \`region\`, \`region AND rep\` aur \`ORDER BY region, rep\` wali queries mein madad karta hai, lekin akele \`rep\` wali query mein **nahi** (surname-sorted kitaab mein saare "Rahul" jaldi nahi milte).

Sabse zyada \`=\` ke saath use hone wala column pehle rakho; range columns (\`>\`, BETWEEN) aakhir mein.`),
  ex('Composite index in action', 'Composite index kaam karte hue', c`CREATE INDEX idx_sales_region_rep ON sales (region, rep);

EXPLAIN QUERY PLAN SELECT * FROM sales WHERE region = 'North' AND rep = 'Ravi';`, 1,
    `- The plan shown is \`SEARCH sales USING INDEX idx_sales_region_rep (region=? AND rep=?)\`: both columns are used.
- Try it yourself: \`WHERE region = 'North'\` gives \`(region=?)\` (prefix used), but \`WHERE rep = 'Ravi'\` alone gives \`SCAN sales\`.`,
    `- Dikha plan \`SEARCH sales USING INDEX idx_sales_region_rep (region=? AND rep=?)\` hai: dono columns use hue.
- Khud try karo: \`WHERE region = 'North'\` \`(region=?)\` deta hai (prefix use hua), lekin akela \`WHERE rep = 'Ravi'\` \`SCAN sales\` deta hai.`),
  ex('A covering index answers from the index alone', 'Covering index akele index se jawab deta hai', c`CREATE INDEX idx_products_cat_price ON products (category, price);

EXPLAIN QUERY PLAN
SELECT category, price FROM products WHERE category = 'Stationery' AND price > 100;`, 1,
    `- \`SEARCH products USING COVERING INDEX …\`: every column the query needs is inside the index, so the table rows are never read. Adding a frequently selected column to an index to make it covering is a common tuning trick (PostgreSQL/SQL Server: \`INCLUDE (col)\`).`,
    `- \`SEARCH products USING COVERING INDEX …\`: query ko chahiye har column index mein hai, isliye table rows kabhi nahi padhi jaati. Aksar select hone wale column ko index mein jodkar covering banana aam tuning trick hai (PostgreSQL/SQL Server: \`INCLUDE (col)\`).`),

  h('Unique, expression and partial indexes', 'Unique, expression aur partial indexes'),
  ex('Three special kinds of index', 'Teen khaas tarah ke index', c`CREATE UNIQUE INDEX uq_customers_name ON customers (name);           -- also a constraint
CREATE INDEX idx_contacts_email_lower ON contacts (lower(email));    -- expression index
CREATE INDEX idx_sales_big ON sales (rep) WHERE amount > 50000;      -- partial index

EXPLAIN QUERY PLAN SELECT * FROM contacts WHERE lower(email) = 'ravi.kumar@gmail.com';`, 1,
    `- **UNIQUE index**: fast lookups *and* no duplicate names allowed (same as a UNIQUE constraint).
- **Expression index** on \`lower(email)\`: now case-insensitive email lookups use it (the plan shows \`(<expr>=?)\`). The query must use exactly the same expression.
- **Partial index**: indexes only the rows where amount > 50000, so it's small and fast for queries about big deals (PostgreSQL and SQLite; not MySQL).`,
    `- **UNIQUE index**: tez lookups *aur* duplicate naam allowed nahi (UNIQUE constraint jaisa).
- \`lower(email)\` par **expression index**: ab case-insensitive email lookups ise use karte hain (plan \`(<expr>=?)\` dikhata hai). Query ko bilkul same expression use karna hoga.
- **Partial index**: sirf amount > 50000 wali rows index karta hai, isliye chhota aur bade deals ki queries ke liye tez (PostgreSQL aur SQLite; MySQL nahi).`),
  ex('Listing and inspecting indexes', 'Indexes ki list aur jaanch', c`CREATE INDEX idx_sales_region_rep ON sales (region, rep);

SELECT name, tbl_name FROM sqlite_master WHERE type = 'index' ORDER BY name;`, 2,
    `- Two indexes exist: yours and \`sqlite_autoindex_departments_1\`, created automatically for the UNIQUE name column of departments.
- \`pragma_index_list('sales')\` lists a table's indexes; \`pragma_index_info('idx_sales_region_rep')\` lists an index's columns in order. \`DROP INDEX [IF EXISTS] name\` removes one. MySQL: \`SHOW INDEX FROM sales;\`.`,
    `- Do indexes hain: aapka aur \`sqlite_autoindex_departments_1\`, jo departments ke UNIQUE name column ke liye apne aap bana.
- \`pragma_index_list('sales')\` table ke indexes dikhata hai; \`pragma_index_info('idx_sales_region_rep')\` index ke columns kram se. \`DROP INDEX [IF EXISTS] name\` ek hatata hai. MySQL: \`SHOW INDEX FROM sales;\`.`),

  h('The cost of indexes', 'Indexes ki keemat'),
  p(`Indexes aren't free:
- Every INSERT, UPDATE and DELETE must also update **every index** on the table, so write-heavy tables slow down with too many indexes.
- They take disk space and memory.
- On small tables, or when a query returns a large part of the table (e.g. \`WHERE is_active = 1\` where 95% are active), a full scan is faster and the optimizer ignores the index (low **selectivity**).

Good targets: primary keys (automatic), **foreign-key columns** used in joins, columns in frequent WHERE / ORDER BY, and UNIQUE business keys. Run \`ANALYZE\` so the optimizer has row-count statistics (stored in \`sqlite_stat1\`), and measure with EXPLAIN before and after.`,
    `Indexes muft nahi:
- Har INSERT, UPDATE aur DELETE ko table ke **har index** ko bhi update karna padta hai, isliye bahut indexes se likhne-bhari tables dheemi ho jaati hain.
- Wo disk jagah aur memory lete hain.
- Chhoti tables par, ya jab query table ka bada hissa lautaye (jaise \`WHERE is_active = 1\` jahan 95% active hain), full scan tez hai aur optimizer index ko andekha karta hai (kam **selectivity**).

Achhe targets: primary keys (apne aap), joins mein use hone wale **foreign-key columns**, baar-baar WHERE / ORDER BY ke columns, aur UNIQUE business keys. \`ANALYZE\` chalao taaki optimizer ke paas row-count statistics hon (\`sqlite_stat1\` mein), aur EXPLAIN se pehle aur baad mein naapo.`),
  other('Indexes in MySQL and PostgreSQL', 'MySQL aur PostgreSQL mein indexes', c`-- MySQL
CREATE INDEX idx_orders_customer ON orders (customer_id);
EXPLAIN SELECT * FROM orders WHERE customer_id = 3;        -- type=ref, key=idx_orders_customer
EXPLAIN ANALYZE SELECT …;                                   -- MySQL 8.0.18+: real timings
SHOW INDEX FROM orders;
ALTER TABLE orders DROP INDEX idx_orders_customer;

-- PostgreSQL
CREATE INDEX CONCURRENTLY idx_orders_customer ON orders (customer_id);   -- no write lock
CREATE INDEX idx_users_email_lower ON users (lower(email));
CREATE INDEX idx_orders_open ON orders (created_at) WHERE status = 'open';
CREATE INDEX idx_docs_body ON docs USING gin (to_tsvector('english', body));  -- full-text
EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 3;`),

  h('Full-text search', 'Full-text search'),
  p(`\`LIKE '%join%'\` can't use an index and doesn't understand words (it also matches "joint"). **Full-text search (FTS)** builds an *inverted index*: for each word, the list of documents containing it, like a search engine. SQLite provides it through **virtual tables** (\`fts4\` here, \`fts5\` in newer builds) queried with **\`MATCH\`**:

- \`MATCH 'join'\`: documents containing the word (case-insensitive).
- \`MATCH 'sql OR python'\`, \`'python NOT pandas'\`, \`'sql AND join'\` (AND is the default between words).
- \`MATCH '"left join"'\`: an exact phrase. \`MATCH 'pyth*'\`: prefix.
- \`MATCH 'title:sql'\` or \`WHERE title MATCH …\`: one column only.
- \`snippet(docs)\` returns the matching text with the hit highlighted.

MySQL: \`FULLTEXT\` indexes with \`MATCH(col) AGAINST ('word')\`; PostgreSQL: \`to_tsvector\` / \`to_tsquery\` with GIN indexes. Big search products use Elasticsearch/OpenSearch, and AI apps add **vector search** (pgvector) for "meaning" instead of exact words.`,
    `\`LIKE '%join%'\` index use nahi kar sakta aur shabd nahi samajhta ("joint" se bhi match). **Full-text search (FTS)** *inverted index* banata hai: har shabd ke liye un documents ki list jisme wo hai, search engine ki tarah. SQLite ise **virtual tables** se deta hai (yahan \`fts4\`, naye builds mein \`fts5\`) jinhe **\`MATCH\`** se query karte hain:

- \`MATCH 'join'\`: wo documents jisme shabd hai (case-insensitive).
- \`MATCH 'sql OR python'\`, \`'python NOT pandas'\`, \`'sql AND join'\` (shabdon ke beech default AND).
- \`MATCH '"left join"'\`: bilkul wahi phrase. \`MATCH 'pyth*'\`: prefix.
- \`MATCH 'title:sql'\` ya \`WHERE title MATCH …\`: sirf ek column.
- \`snippet(docs)\` milta text hit ko highlight karke lautata hai.

MySQL: \`MATCH(col) AGAINST ('word')\` ke saath \`FULLTEXT\` indexes; PostgreSQL: GIN indexes ke saath \`to_tsvector\` / \`to_tsquery\`. Bade search products Elasticsearch/OpenSearch use karte hain, aur AI apps exact shabdon ke bajaye "matlab" ke liye **vector search** (pgvector) jodte hain.`),
  ex('Searching articles by words', 'Shabdon se articles dhoondhna', DOCS + c`
SELECT title FROM docs WHERE docs MATCH 'join' ORDER BY title;`, 2,
    `- "SQL joins" (body has "join") and "Pandas basics" ("the python way to join data") match. "SQL windows" doesn't, even though it's about SQL.`,
    `- "SQL joins" (body mein "join") aur "Pandas basics" ("the python way to join data") match hote hain. "SQL windows" nahi, bhale SQL ke baare mein ho.`),
  ex('Operators, phrases, prefixes and snippets', 'Operators, phrases, prefixes aur snippets', DOCS + c`
SELECT title, snippet(docs) AS hit
FROM docs
WHERE docs MATCH 'python NOT pandas'
ORDER BY title;`, 1,
    `- Only "Python lists" contains python without pandas; \`snippet\` shows the text around the hit with \`<b>…</b>\` around the word, ready to show in search results.`,
    `- Sirf "Python lists" mein pandas ke bina python hai; \`snippet\` hit ke aas-paas ka text \`<b>…</b>\` ke saath dikhata hai, search results mein dikhane layak.`),

  quiz(
    mcq('Which plan detail means "reads every row"?', 'Kaunsa plan detail matlab "har row padhta hai"?', ['SCAN table', 'SEARCH table USING INDEX', 'USING COVERING INDEX', 'USING INTEGER PRIMARY KEY'], 0, 'SEARCH uses an index; SCAN reads all.', 'SEARCH index use karta hai; SCAN sab padhta hai.'),
    mcq('Index on (region, rep). Which WHERE can NOT use it?', '(region, rep) par index. Kaunsa WHERE ise use NAHI kar sakta?', ["rep = 'Ravi'", "region = 'North'", "region = 'North' AND rep = 'Ravi'"], 0, 'Left-most prefix rule: region must be used.', 'Left-most prefix niyam: region use hona chahiye.'),
    mcq('Which condition can use an index on `order_date`?', '`order_date` par index kaunsi condition use kar sakti hai?', [["order_date >= '2026-03-01' AND order_date < '2026-04-01'", "order_date >= '2026-03-01' AND order_date < '2026-04-01'"], ["strftime('%m', order_date) = '03'", "strftime('%m', order_date) = '03'"], ["order_date LIKE '%-03-%'", "order_date LIKE '%-03-%'"]], 0, 'A bare column with a range is sargable.', 'Range ke saath saada column sargable hai.'),
    mcq('What is the main cost of many indexes?', 'Bahut indexes ki mukhya keemat?', [['Slower INSERT/UPDATE/DELETE and more storage', 'Dheeme INSERT/UPDATE/DELETE aur zyada storage'], ['Slower SELECTs', 'Dheeme SELECTs'], ['Wrong results', 'Galat results']], 0, 'Every write updates every index.', 'Har write har index update karta hai.'),
    mcq('A covering index means…', 'Covering index ka matlab…', [['The index holds every column the query needs', 'Query ko chahiye har column index mein hai'], ['It covers the whole table', 'Poori table cover karta hai'], ['It is unique', 'Unique hai']], 0, 'The table itself isn\'t read.', 'Table khud nahi padhi jaati.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', DOCS + "SELECT title FROM docs WHERE docs MATCH 'sql';", 3, 'Titles count too: SQL joins, SQL windows, Indexes in SQL.', 'Titles bhi gine jaate hain: SQL joins, SQL windows, Indexes in SQL.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', DOCS + "SELECT title FROM docs WHERE docs MATCH 'python OR rank';", 3, 'Python lists, Pandas basics, SQL windows.', 'Python lists, Pandas basics, SQL windows.'),
    mcq('Which is created automatically?', 'Kaunsa apne aap banta hai?', [['An index for a PRIMARY KEY or UNIQUE column', 'PRIMARY KEY ya UNIQUE column ka index'], ['An index on every foreign key', 'Har foreign key par index'], ['An index on every column', 'Har column par index']], 0, 'Foreign-key columns usually need an index you create.', 'Foreign-key columns ko aam taur par aapka banaya index chahiye.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Run `EXPLAIN QUERY PLAN` for `SELECT * FROM students WHERE city = \'Delhi\'` **without** any index (read the detail: a full scan).', 'Bina kisi index ke `SELECT * FROM students WHERE city = \'Delhi\'` ka `EXPLAIN QUERY PLAN` chalao (detail padho: full scan).', c`EXPLAIN QUERY PLAN SELECT * FROM students WHERE city = 'Delhi';`, c`-- put EXPLAIN QUERY PLAN in front of the query
SELECT * FROM students WHERE city = 'Delhi';`),
  task('Create `idx_students_city` on students(city) and run `EXPLAIN QUERY PLAN SELECT * FROM students WHERE city = \'Delhi\'`.', 'students(city) par `idx_students_city` banao aur `EXPLAIN QUERY PLAN SELECT * FROM students WHERE city = \'Delhi\'` chalao.', c`CREATE INDEX idx_students_city ON students (city); EXPLAIN QUERY PLAN SELECT * FROM students WHERE city = 'Delhi';`),
  task('Show the plan for `SELECT * FROM employees WHERE id = 7` (a primary-key lookup).', '`SELECT * FROM employees WHERE id = 7` ka plan (primary-key lookup).', c`EXPLAIN QUERY PLAN SELECT * FROM employees WHERE id = 7;`),
  task('Create `idx_sales_region_rep` on sales(region, rep) and show the plan for `SELECT * FROM sales WHERE region = \'South\' AND rep = \'Meena\'`.', 'sales(region, rep) par `idx_sales_region_rep` banao aur `WHERE region = \'South\' AND rep = \'Meena\'` ka plan.', c`CREATE INDEX idx_sales_region_rep ON sales (region, rep); EXPLAIN QUERY PLAN SELECT * FROM sales WHERE region = 'South' AND rep = 'Meena';`),
  task('With the same composite index, show the plan for `SELECT * FROM sales WHERE rep = \'Meena\'` (the index can\'t be used).', 'Same composite index ke saath **akele** `WHERE rep = \'Meena\'` ka plan (index use nahi ho sakta).', c`CREATE INDEX idx_sales_region_rep ON sales (region, rep); EXPLAIN QUERY PLAN SELECT * FROM sales WHERE rep = 'Meena';`),
  task('Create `idx_emp_salary` on employees(salary) and show the plan for `SELECT MAX(salary) FROM employees`.', 'employees(salary) par `idx_emp_salary` banao aur `SELECT MAX(salary) FROM employees` ka plan.', c`CREATE INDEX idx_emp_salary ON employees (salary); EXPLAIN QUERY PLAN SELECT MAX(salary) FROM employees;`),
  task('Create `idx_emp_salary` and show the plan of `SELECT * FROM employees WHERE …` using the **sargable** rewrite of `salary * 12 > 1200000` (compare the bare column).', '`idx_emp_salary` banao aur `SELECT * FROM employees WHERE …` ka plan, `salary * 12 > 1200000` ke **sargable** roop ke saath (saada column compare).', c`CREATE INDEX idx_emp_salary ON employees (salary); EXPLAIN QUERY PLAN SELECT * FROM employees WHERE salary > 100000;`),
  task('Create `idx_products_price` and show the plan for `SELECT name FROM products ORDER BY price` (no sort step).', '`idx_products_price` banao aur `SELECT name FROM products ORDER BY price` ka plan (sort kadam nahi).', c`CREATE INDEX idx_products_price ON products (price); EXPLAIN QUERY PLAN SELECT name FROM products ORDER BY price;`),
  task('Show the plan for `SELECT department, COUNT(*) FROM employees GROUP BY department` without an index (note the temp B-tree).', 'Bina index `SELECT department, COUNT(*) FROM employees GROUP BY department` ka plan (temp B-tree dekho).', c`EXPLAIN QUERY PLAN SELECT department, COUNT(*) FROM employees GROUP BY department;`),
  task('Create `idx_emp_dept` on employees(department) and show the same GROUP BY plan again.', 'employees(department) par `idx_emp_dept` banao aur wahi GROUP BY plan phir dikhao.', c`CREATE INDEX idx_emp_dept ON employees (department); EXPLAIN QUERY PLAN SELECT department, COUNT(*) FROM employees GROUP BY department;`),
  task('Create `idx_orders_customer` on orders(customer_id) and show the plan for `SELECT c.name, o.id FROM customers c JOIN orders o ON o.customer_id = c.id WHERE c.city = \'Delhi\'`.', 'orders(customer_id) par `idx_orders_customer` banao aur `SELECT c.name, o.id FROM customers c JOIN orders o ON o.customer_id = c.id WHERE c.city = \'Delhi\'` ka plan.', c`CREATE INDEX idx_orders_customer ON orders (customer_id); EXPLAIN QUERY PLAN SELECT c.name, o.id FROM customers c JOIN orders o ON o.customer_id = c.id WHERE c.city = 'Delhi';`),
  task('Create a **covering** index `idx_products_cat_price` on (category, price) and show the plan for `SELECT category, price FROM products WHERE category = \'Electronics\'`.', '(category, price) par **covering** index `idx_products_cat_price` banao aur `SELECT category, price FROM products WHERE category = \'Electronics\'` ka plan.', c`CREATE INDEX idx_products_cat_price ON products (category, price); EXPLAIN QUERY PLAN SELECT category, price FROM products WHERE category = 'Electronics';`),
  task('Create an **expression index** `idx_emp_city_upper` on `upper(city)` and show the plan for `SELECT * FROM employees WHERE upper(city) = \'PUNE\'`.', '`upper(city)` par **expression index** `idx_emp_city_upper` banao aur `WHERE upper(city) = \'PUNE\'` ka plan.', c`CREATE INDEX idx_emp_city_upper ON employees (upper(city)); EXPLAIN QUERY PLAN SELECT * FROM employees WHERE upper(city) = 'PUNE';`),
  task('Create a **unique index** `uq_courses_title` on courses(title), then `INSERT OR IGNORE` a course titled \'Python Basics\' and show the number of courses `n`.', 'courses(title) par **unique index** `uq_courses_title` banao, phir \'Python Basics\' title wala course `INSERT OR IGNORE` karo aur courses ki ginti `n`.', c`CREATE UNIQUE INDEX uq_courses_title ON courses (title); INSERT OR IGNORE INTO courses (title, fee, duration_weeks) VALUES ('Python Basics', 99, 1); SELECT COUNT(*) AS n FROM courses;`),
  task('Create indexes `idx_a` on sales(region) and `idx_b` on sales(rep), then list sales\' index `name`s with `pragma_index_list(\'sales\')` ordered by name.', 'sales(region) par `idx_a` aur sales(rep) par `idx_b` banao, phir `pragma_index_list(\'sales\')` se sales ke index `name` sorted.', c`CREATE INDEX idx_a ON sales (region); CREATE INDEX idx_b ON sales (rep); SELECT name FROM pragma_index_list('sales') ORDER BY name;`),
  task('Create `idx_pay` on payments(method, paid_on) and list its columns (`name`) in order with `pragma_index_info`.', 'payments(method, paid_on) par `idx_pay` banao aur `pragma_index_info` se uske columns (`name`) kram se.', c`CREATE INDEX idx_pay ON payments (method, paid_on); SELECT name FROM pragma_index_info('idx_pay');`),
  task('Create `idx_tmp` on weather(city), **drop it**, then show the number of indexes in the database `n`.', 'weather(city) par `idx_tmp` banao, **drop karo**, phir database mein indexes ki ginti `n`.', c`CREATE INDEX idx_tmp ON weather (city); DROP INDEX idx_tmp; SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'index';`),
  task('The starter creates an FTS table `docs`. Find the `title`s of documents containing the exact phrase **"left join"**.', 'Starter FTS table `docs` banata hai. Bilkul phrase **"left join"** wale documents ke `title`.', DOCS + c`SELECT title FROM docs WHERE docs MATCH '"left join"';`, DOCS),
  task('Find documents with a word starting with **sort** (prefix search), returning `title`.', '**sort** se shuru hone wale shabd wale documents (prefix search), `title` lautao.', DOCS + c`SELECT title FROM docs WHERE docs MATCH 'sort*';`, DOCS),
  task('Find documents whose **title** column contains **sql**, ordered by title.', 'Jinke **title** column mein **sql** hai wo documents, title se sorted.', DOCS + c`SELECT title FROM docs WHERE title MATCH 'sql' ORDER BY title;`, DOCS),
  task('Find documents containing **python** but **not** **join**, returning `title`.', '**python** wale lekin **join** ke **bina** documents, `title` lautao.', DOCS + c`SELECT title FROM docs WHERE docs MATCH 'python NOT join';`, DOCS),
);
