// SQL › Advanced › System catalog, logical order of execution and clean SQL. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('metadata-order-clean', 'Metadata, order of execution and clean SQL', 'Metadata, order of execution aur saaf SQL',
  p(`Three skills separate someone who "knows SQL syntax" from someone who works confidently with any database:

1. **Exploring an unknown database with SQL itself.** On your first day at a company you'll get access to hundreds of tables. The **system catalog** (SQLite's \`sqlite_schema\` and pragma functions, \`information_schema\` in MySQL/PostgreSQL/SQL Server) lists every table, column, type, key and index, and you query it like any other table.
2. **Knowing the logical order in which a query is evaluated.** It explains almost every confusing error: why an alias works in ORDER BY but not in WHERE, why \`WHERE COUNT(*) > 2\` fails, why you can't filter on a window function directly.
3. **Writing SQL other people can read**, and debugging the classic errors quickly.`,
    `Teen skills "SQL syntax jaanne wale" ko kisi bhi database ke saath bharose se kaam karne wale se alag karti hain:

1. **Anjaane database ko khud SQL se khojna.** Company mein pehle din aapko saikdon tables ka access milega. **System catalog** (SQLite ka \`sqlite_schema\` aur pragma functions, MySQL/PostgreSQL/SQL Server mein \`information_schema\`) har table, column, type, key aur index dikhata hai, aur aap use kisi bhi table ki tarah query karte ho.
2. **Query kis logical kram mein chalti hai ye jaanna.** Ye lagbhag har uljhane wala error samjhaata hai: alias ORDER BY mein kyun chalta hai lekin WHERE mein nahi, \`WHERE COUNT(*) > 2\` kyun fail hota hai, window function par seedha filter kyun nahi kar sakte.
3. **Aisa SQL likhna jo doosre padh sakein**, aur classic errors jaldi debug karna.`),

  h('The system catalog', 'System catalog'),
  p(`| Need | SQLite | MySQL / PostgreSQL / SQL Server |
|---|---|---|
| list tables | \`SELECT name FROM sqlite_schema WHERE type = 'table'\` or \`pragma_table_list\` | \`information_schema.tables\`; MySQL \`SHOW TABLES\`; psql \`\\dt\` |
| columns of a table | \`pragma_table_info('t')\` | \`information_schema.columns\`; \`DESCRIBE t\`; \`\\d t\` |
| indexes | \`pragma_index_list('t')\`, \`pragma_index_info('idx')\` | \`information_schema.statistics\`; \`SHOW INDEX FROM t\`; \`pg_indexes\` |
| foreign keys | \`pragma_foreign_key_list('t')\` | \`information_schema.key_column_usage\` / \`referential_constraints\` |
| the CREATE statement | \`sql\` column of \`sqlite_schema\` | \`SHOW CREATE TABLE t\`; \`pg_dump -s\` |
| database version | \`sqlite_version()\` | \`SELECT VERSION()\`; \`SELECT @@VERSION\` |

Pragma functions are **table-valued**, so they can be joined: \`FROM sqlite_schema m JOIN pragma_table_info(m.name) c\` gives every column of every table in one query.`,
    `| Zaroorat | SQLite | MySQL / PostgreSQL / SQL Server |
|---|---|---|
| tables ki list | \`SELECT name FROM sqlite_schema WHERE type = 'table'\` ya \`pragma_table_list\` | \`information_schema.tables\`; MySQL \`SHOW TABLES\`; psql \`\\dt\` |
| table ke columns | \`pragma_table_info('t')\` | \`information_schema.columns\`; \`DESCRIBE t\`; \`\\d t\` |
| indexes | \`pragma_index_list('t')\`, \`pragma_index_info('idx')\` | \`information_schema.statistics\`; \`SHOW INDEX FROM t\`; \`pg_indexes\` |
| foreign keys | \`pragma_foreign_key_list('t')\` | \`information_schema.key_column_usage\` / \`referential_constraints\` |
| CREATE statement | \`sqlite_schema\` ka \`sql\` column | \`SHOW CREATE TABLE t\`; \`pg_dump -s\` |
| database version | \`sqlite_version()\` | \`SELECT VERSION()\`; \`SELECT @@VERSION\` |

Pragma functions **table-valued** hain, isliye jode ja sakte hain: \`FROM sqlite_schema m JOIN pragma_table_info(m.name) c\` ek query mein har table ka har column deta hai.`),
  ex('Every column of every table', 'Har table ka har column', c`SELECT m.name AS table_name, c.cid, c.name AS column_name, c.type, c.pk
FROM sqlite_schema m
JOIN pragma_table_info(m.name) c
WHERE m.type = 'table'
ORDER BY m.name, c.cid;`, 67,
    `- 15 tables, **67 columns** in total, each with its position (\`cid\`), declared type and primary-key flag. This is the data dictionary of the whole practice database in one result.`,
    `- 15 tables, kul **67 columns**, har ek apni position (\`cid\`), likhe type aur primary-key flag ke saath. Ek result mein poore practice database ki data dictionary.`),
  ex('Where is the "city" column? Which tables link to customers?', '"city" column kahan hai? Kaunsi tables customers se judi hain?', c`SELECT m.name AS table_name
FROM sqlite_schema m
JOIN pragma_table_info(m.name) c
WHERE m.type = 'table' AND c.name = 'city'
ORDER BY 1;`, 4,
    `- customers, employees, students and weather have a \`city\` column. On a 500-table warehouse, "which tables have customer_id?" is the first question you ask, and this query answers it.
- Swap \`pragma_table_info\` for \`pragma_foreign_key_list(m.name)\` and filter \`"table" = 'customers'\` to see which tables reference customers (orders and logins).`,
    `- customers, employees, students aur weather mein \`city\` column hai. 500-table warehouse par "kin tables mein customer_id hai?" pehla sawaal hota hai, aur ye query uska jawab deti hai.
- \`pragma_table_info\` ki jagah \`pragma_foreign_key_list(m.name)\` lagao aur \`"table" = 'customers'\` filter karo to dikhega kaunsi tables customers ka hawala deti hain (orders aur logins).`),
  other('information_schema (MySQL / PostgreSQL / SQL Server)', 'information_schema (MySQL / PostgreSQL / SQL Server)', c`SELECT table_name, table_rows               -- MySQL: approximate row counts
FROM information_schema.tables
WHERE table_schema = 'shop' ORDER BY table_rows DESC;

SELECT table_name, column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_schema = 'public' AND column_name LIKE '%email%';

SELECT kcu.table_name, kcu.column_name, kcu.referenced_table_name   -- MySQL foreign keys
FROM information_schema.key_column_usage kcu
WHERE kcu.table_schema = 'shop' AND kcu.referenced_table_name IS NOT NULL;`),

  h('The logical order of execution', 'Execution ka logical kram'),
  p(`You **write** a query in this order: SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT. The database **evaluates** it (logically) in this order:

1. **FROM / JOIN**: build the rows from the tables.
2. **WHERE**: keep rows that pass (row by row, no aggregates yet).
3. **GROUP BY**: form groups.
4. **HAVING**: keep groups that pass (aggregates allowed).
5. **Window functions** are computed.
6. **SELECT**: compute the output expressions and **aliases**.
7. **DISTINCT**: remove duplicate output rows.
8. **ORDER BY**: sort (aliases now exist).
9. **LIMIT / OFFSET**: cut.

Consequences: an alias from SELECT can't be used in WHERE, GROUP BY or HAVING in standard SQL (it doesn't exist yet; SQLite and MySQL relax this, PostgreSQL and SQL Server don't); aggregates can't go in WHERE (groups don't exist yet); a window function can't be filtered in WHERE or HAVING, so wrap the query in a CTE/subquery (or use \`QUALIFY\` in Snowflake/BigQuery/DuckDB). The optimizer may physically run things in another order, but the **result** is always as if this order was followed.`,
    `Aap query is kram mein **likhte** ho: SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT. Database use (logically) is kram mein **chalata** hai:

1. **FROM / JOIN**: tables se rows banao.
2. **WHERE**: paas hone wali rows rakho (row dar row, abhi aggregates nahi).
3. **GROUP BY**: groups banao.
4. **HAVING**: paas hone wale groups rakho (aggregates allowed).
5. **Window functions** nikaale jaate hain.
6. **SELECT**: output expressions aur **aliases** nikaalo.
7. **DISTINCT**: duplicate output rows hatao.
8. **ORDER BY**: sort (aliases ab maujood hain).
9. **LIMIT / OFFSET**: kaato.

Nateeje: standard SQL mein SELECT ka alias WHERE, GROUP BY ya HAVING mein use nahi ho sakta (wo abhi bana hi nahi; SQLite aur MySQL dheel dete hain, PostgreSQL aur SQL Server nahi); aggregates WHERE mein nahi ja sakte (groups abhi bane nahi); window function ko WHERE ya HAVING mein filter nahi kar sakte, isliye query ko CTE/subquery mein lapeto (ya Snowflake/BigQuery/DuckDB mein \`QUALIFY\`). Optimizer bhautik roop se doosre kram mein chala sakta hai, lekin **result** hamesha aisa hota hai jaise ye kram maana gaya ho.`),
  other('Errors explained by the order', 'Kram se samajh aane wale errors', c`SELECT department, COUNT(*) FROM employees WHERE COUNT(*) > 2 GROUP BY department;
-- misuse of aggregate: COUNT()        → WHERE runs before groups exist; use HAVING

SELECT name, RANK() OVER (ORDER BY salary DESC) AS rnk FROM employees WHERE rnk <= 3;
-- PostgreSQL: column "rnk" does not exist; SQLite: misuse of window function → filter in an outer query

SELECT salary * 12 AS annual FROM employees WHERE annual > 1000000;
-- PostgreSQL / SQL Server: column "annual" does not exist (SQLite/MySQL allow it)`),
  ex('Aggregates filter in HAVING', 'Aggregates HAVING mein filter hote hain', c`SELECT department, COUNT(*) AS staff
FROM employees
WHERE salary > 50000            -- 2. row filter (before grouping)
GROUP BY department             -- 3. groups
HAVING COUNT(*) >= 2            -- 4. group filter
ORDER BY staff DESC, department; -- 8. alias OK here`, 4,
    `- WHERE first removes Manoj (45000); then groups are formed; HAVING keeps departments with at least 2 remaining people: Engineering 4, Sales 3, HR 2, Marketing 2 (Support had only Manoj, so it's gone).`,
    `- WHERE pehle Manoj (45000) ko hatata hai; phir groups bante hain; HAVING kam se kam 2 bache logon wale departments rakhta hai: Engineering 4, Sales 3, HR 2, Marketing 2 (Support mein sirf Manoj tha, isliye gaya).`),
  ex('Filtering on a window function: wrap it', 'Window function par filter: lapeto', c`WITH ranked AS (
  SELECT name, department, salary,
         RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rnk
  FROM employees
)
SELECT department, name, salary
FROM ranked
WHERE rnk = 1                  -- now rnk is a normal column
ORDER BY salary DESC;`, 5,
    `- Window functions are computed after WHERE, so the ranking is done in a CTE and filtered outside it: the top earner of each of the 5 departments. (Snowflake/BigQuery: \`QUALIFY rnk = 1\` in the same query.)`,
    `- Window functions WHERE ke baad nikaale jaate hain, isliye ranking CTE mein hoti hai aur bahar filter: 5 departments mein har ek ka sabse zyada kamane wala. (Snowflake/BigQuery: same query mein \`QUALIFY rnk = 1\`.)`),
  ex('DISTINCT and ORDER BY', 'DISTINCT aur ORDER BY', c`SELECT DISTINCT city
FROM employees
ORDER BY city
LIMIT 3;`, 3,
    `- DISTINCT runs before ORDER BY and LIMIT: duplicates are removed, the distinct cities sorted, then the first 3 taken. In strict databases you can only ORDER BY columns that appear in a SELECT DISTINCT list.`,
    `- DISTINCT ORDER BY aur LIMIT se pehle chalta hai: duplicates hatte hain, distinct cities sort hoti hain, phir pehli 3 li jaati hain. Sakht databases mein SELECT DISTINCT list ke columns se hi ORDER BY kar sakte ho.`),

  h('Writing clean SQL', 'Saaf SQL likhna'),
  p(`- **Keywords in UPPER CASE**, names in snake_case; **one clause per line**; indent the columns.
- **Explicit JOIN … ON**, never comma joins with the condition hidden in WHERE.
- **Meaningful aliases** (\`o\` for orders, \`c\` for customers), and **qualify every column** in multi-table queries (\`c.name\`) so nobody guesses, and "ambiguous column name" errors never happen.
- **CTEs instead of deep nesting**: name each step (\`WITH paid_orders AS (…), monthly AS (…)\`) so the query reads top to bottom.
- **No \`SELECT *\`** in saved queries and views: list the columns you need.
- **Comment the why**, not the what: \`-- exclude test accounts created by QA\`.
- Format automatically with tools like SQLFluff or sqlfmt, and keep queries in Git.`,
    `- **Keywords UPPER CASE mein**, naam snake_case mein; **har line par ek clause**; columns indent karo.
- **Saaf JOIN … ON**, kabhi WHERE mein chhupi condition wale comma joins nahi.
- **Matlab wale aliases** (orders ke liye \`o\`, customers ke liye \`c\`), aur multi-table queries mein **har column qualify karo** (\`c.name\`) taaki koi andaaza na lagaye, aur "ambiguous column name" errors kabhi na hon.
- **Gehri nesting ke bajaye CTEs**: har kadam ko naam do (\`WITH paid_orders AS (…), monthly AS (…)\`) taaki query upar se neeche padhi jaaye.
- Saved queries aur views mein **\`SELECT *\` nahi**: chahiye columns likho.
- **Kyun ka comment** do, kya ka nahi: \`-- QA ke banaye test accounts hatao\`.
- SQLFluff ya sqlfmt jaise tools se apne aap format karo, aur queries Git mein rakho.`),
  ex('Messy vs clean: the same query', 'Ganda vs saaf: wahi query', c`-- messy:  select c.name,sum(o.quantity*p.price) t from orders o,customers c,products p where o.customer_id=c.id and o.product_id=p.id group by c.name having t>1500 order by 2 desc

WITH order_values AS (
    SELECT
        o.customer_id,
        o.quantity * p.price AS order_value
    FROM orders AS o
    JOIN products AS p
        ON p.id = o.product_id
)
SELECT
    c.name,
    SUM(ov.order_value) AS total_spend
FROM order_values AS ov
JOIN customers AS c
    ON c.id = ov.customer_id
GROUP BY c.id, c.name
HAVING SUM(ov.order_value) > 1500
ORDER BY total_spend DESC;`, 3,
    `- Same result (Ravi 2449, Imran 1998, Lakshmi 1619), but every step is named, every column is qualified, and the join conditions sit next to their joins. Six months later, you (or a teammate) can still read it.`,
    `- Same result (Ravi 2449, Imran 1998, Lakshmi 1619), lekin har kadam ka naam hai, har column qualified hai, aur join conditions apne joins ke paas hain. Chhe mahine baad bhi aap (ya saathi) ise padh sakte ho.`),
  other('Classic errors and their usual causes', 'Classic errors aur unke aam kaaran', c`-- "ambiguous column name: id"           → two joined tables both have id; write o.id or c.id
-- "no such column: nmae"                → typo, or the column belongs to a table not in FROM
-- "misuse of aggregate function SUM()"  → aggregate in WHERE: move it to HAVING
-- "must appear in the GROUP BY clause"  → (PostgreSQL / MySQL ONLY_FULL_GROUP_BY) a selected column is
--                                         neither grouped nor aggregated
-- "near ')': syntax error"              → trailing comma before ) or FROM
-- WHERE x = NULL returns nothing        → use IS NULL
-- 7 / 2 = 3                             → integer division: use 7 / 2.0 or CAST
-- SUM doubled after a join              → one-to-many fan-out: aggregate before joining`),

  quiz(
    mcq('Which clause is evaluated first?', 'Kaunsa clause pehle chalta hai?', ['FROM', 'SELECT', 'WHERE', 'ORDER BY'], 0, 'FROM/JOIN builds the rows everything else works on.', 'FROM/JOIN wo rows banata hai jin par baaki sab kaam karta hai.'),
    mcq('Why can\'t WHERE use COUNT(*)?', 'WHERE COUNT(*) kyun use nahi kar sakta?', [['WHERE runs before GROUP BY, so groups don\'t exist yet', 'WHERE GROUP BY se pehle chalta hai, groups abhi nahi bane'], ['COUNT is slow', 'COUNT dheema hai'], ['It can in standard SQL', 'Standard SQL mein kar sakta hai']], 0, 'Use HAVING for group conditions.', 'Group conditions ke liye HAVING.'),
    mcq('Where can a SELECT alias always be used in standard SQL?', 'Standard SQL mein SELECT alias hamesha kahan use ho sakta hai?', ['ORDER BY', 'WHERE', 'GROUP BY', 'HAVING'], 0, 'ORDER BY runs after SELECT.', 'ORDER BY SELECT ke baad chalta hai.'),
    mcq('How do you filter rows by a window function\'s result?', 'Window function ke result se rows kaise filter karte ho?', [['Compute it in a CTE/subquery and filter outside', 'CTE/subquery mein nikaalo aur bahar filter karo'], ['Put it in WHERE', 'WHERE mein daalo'], ['Put it in HAVING', 'HAVING mein daalo']], 0, 'Or QUALIFY where supported.', 'Ya jahan ho wahan QUALIFY.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT m.name FROM sqlite_schema m JOIN pragma_table_info(m.name) c WHERE m.type = 'table' AND c.name = 'amount';", 3, 'sales, payments and transactions.', 'sales, payments aur transactions.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT COUNT(*) FROM pragma_table_info('employees');", 7, 'Seven columns.', 'Saat columns.'),
    mcq('"ambiguous column name: id" means…', '"ambiguous column name: id" ka matlab…', [['More than one joined table has an id column; qualify it', 'Ek se zyada judi tables mein id column hai; qualify karo'], ['id is missing', 'id gayab hai'], ['id is NULL', 'id NULL hai']], 0, 'Write o.id or c.id.', 'o.id ya c.id likho.'),
    mcq('Best way to make a long nested query readable?', 'Lambi nested query padhne layak kaise banayein?', [['Split it into named CTEs', 'Naam wale CTEs mein todo'], ['Put it on one line', 'Ek line mein daalo'], ['Use SELECT *', 'SELECT * use karo']], 0, 'Each step gets a name and reads top-down.', 'Har kadam ka naam, upar se neeche padho.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('List all table `name`s in the practice database from `sqlite_schema`, ordered.', '`sqlite_schema` se practice database ke saare table `name`, sorted.', c`SELECT name FROM sqlite_schema WHERE type = 'table' ORDER BY name;`, c`SELECT name FROM sqlite_schema WHERE `),
  task('Show each table and its **number of columns**: `table_name`, `n_columns`, ordered by n_columns DESC, table_name.', 'Har table aur uske **columns ki ginti**: `table_name`, `n_columns`, n_columns DESC, table_name se sorted.', c`SELECT m.name AS table_name, COUNT(*) AS n_columns FROM sqlite_schema m JOIN pragma_table_info(m.name) c WHERE m.type = 'table' GROUP BY m.name ORDER BY n_columns DESC, table_name;`),
  task('Which tables have a column named **`amount`**? `table_name` ordered.', 'Kin tables mein **`amount`** naam ka column hai? `table_name` sorted.', c`SELECT m.name AS table_name FROM sqlite_schema m JOIN pragma_table_info(m.name) c WHERE m.type = 'table' AND c.name = 'amount' ORDER BY 1;`),
  task('Which tables have a column whose name **ends with `_id`**? Show `table_name`, `column_name` ordered by both.', 'Kin tables mein **`_id` par khatam** hone wala column hai? `table_name`, `column_name` dono se sorted.', c`SELECT m.name AS table_name, c.name AS column_name FROM sqlite_schema m JOIN pragma_table_info(m.name) c WHERE m.type = 'table' AND c.name LIKE '%\_id' ESCAPE '\' ORDER BY 1, 2;`),
  task('List **every foreign key** in the database: `child_table`, `child_column` (`from`), `parent_table` (`table`), ordered by child_table, child_column.', 'Database ki **har foreign key**: `child_table`, `child_column` (`from`), `parent_table` (`table`), child_table, child_column se sorted.', c`SELECT m.name AS child_table, f."from" AS child_column, f."table" AS parent_table FROM sqlite_schema m JOIN pragma_foreign_key_list(m.name) f WHERE m.type = 'table' ORDER BY child_table, child_column;`),
  task('Which tables **reference customers**? `table_name` ordered.', 'Kaunsi tables **customers ka hawala** deti hain? `table_name` sorted.', c`SELECT m.name AS table_name FROM sqlite_schema m JOIN pragma_foreign_key_list(m.name) f WHERE m.type = 'table' AND f."table" = 'customers' ORDER BY 1;`),
  task('Count columns by declared **type** across all tables: `type`, `n` ordered by n DESC, type.', 'Saari tables mein likhe **type** ke hisaab se columns gino: `type`, `n` n DESC, type se sorted.', c`SELECT c.type, COUNT(*) AS n FROM sqlite_schema m JOIN pragma_table_info(m.name) c WHERE m.type = 'table' GROUP BY c.type ORDER BY n DESC, c.type;`),
  task('Use `pragma_table_list` to show the tables in **main** with **more than 5 columns**: `name`, `ncol` ordered by name.', '`pragma_table_list` se **main** ki **5 se zyada columns** wali tables: `name`, `ncol` name se sorted.', c`SELECT name, ncol FROM pragma_table_list WHERE schema = 'main' AND type = 'table' AND name NOT LIKE 'sqlite_%' AND ncol > 5 ORDER BY name;`),
  task('Find the columns declared **NOT NULL** anywhere: `table_name`, `column_name` ordered.', 'Kahin bhi **NOT NULL** likhe columns: `table_name`, `column_name` sorted.', c`SELECT m.name AS table_name, c.name AS column_name FROM sqlite_schema m JOIN pragma_table_info(m.name) c WHERE m.type = 'table' AND c."notnull" = 1 ORDER BY 1, 2;`),
  task('Show the SQLite **version** as `version`.', 'SQLite ka **version** `version` ki tarah.', c`SELECT sqlite_version() AS version;`),
  task('Fix the query: "departments with more than 2 employees" must use **HAVING**, not WHERE. Show `department`, `staff`.', 'Query theek karo: "2 se zyada employees wale departments" mein WHERE nahi, **HAVING** chahiye. `department`, `staff`.', c`SELECT department, COUNT(*) AS staff FROM employees GROUP BY department HAVING COUNT(*) > 2;`, c`SELECT department, COUNT(*) AS staff
FROM employees
WHERE COUNT(*) > 2
GROUP BY department;`),
  task('Filter on a window function correctly: the **2 highest-paid** employees of each department (`department`, `name`, `salary`), using ROW_NUMBER in a CTE, ordered by department, salary DESC.', 'Window function par sahi filter: har department ke **2 sabse zyada paane wale** (`department`, `name`, `salary`), CTE mein ROW_NUMBER se, department, salary DESC se sorted.', c`WITH r AS (SELECT department, name, salary, ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn FROM employees) SELECT department, name, salary FROM r WHERE rn <= 2 ORDER BY department, salary DESC;`),
  task('Standard-SQL version (no alias in WHERE): employees whose **annual salary** (salary × 12) is above 12,00,000, showing `name`, `annual` ordered by annual DESC. Repeat the expression in WHERE.', 'Standard-SQL roop (WHERE mein alias nahi): jinki **saalana salary** (salary × 12) 12,00,000 se zyada hai, `name`, `annual` annual DESC se sorted. WHERE mein expression dohraao.', c`SELECT name, salary * 12 AS annual FROM employees WHERE salary * 12 > 1200000 ORDER BY annual DESC;`),
  task('Fix the ambiguous query: show order `id`, customer `name` and product `name AS product` for orders of quantity ≥ 3, **qualifying every column**, ordered by order id.', 'Ambiguous query theek karo: quantity ≥ 3 wale orders ka order `id`, customer `name` aur product `name AS product`, **har column qualify** karke, order id se sorted.', c`SELECT o.id, c.name, p.name AS product FROM orders o JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id WHERE o.quantity >= 3 ORDER BY o.id;`),
  task('Rewrite with **explicit JOINs**: `SELECT s.name, c.title FROM students s, enrollments e, courses c WHERE e.student_id = s.id AND c.id = e.course_id AND c.fee = 0` (ordered by name).', '**Saaf JOINs** se dobara likho: `SELECT s.name, c.title FROM students s, enrollments e, courses c WHERE e.student_id = s.id AND c.id = e.course_id AND c.fee = 0` (name se sorted).', c`SELECT s.name, c.title FROM students s JOIN enrollments e ON e.student_id = s.id JOIN courses c ON c.id = e.course_id WHERE c.fee = 0 ORDER BY s.name;`),
  task('Avoid the join **fan-out**: show each customer\'s `name`, total units ordered `units` and total paid `paid`, aggregating orders and payments **separately** before joining, ordered by name.', 'Join **fan-out** se bacho: har customer ka `name`, kul order units `units` aur kul bhugtaan `paid`, orders aur payments ko join se pehle **alag-alag** aggregate karke, name se sorted.', c`WITH u AS (SELECT customer_id, SUM(quantity) AS units FROM orders GROUP BY customer_id), pd AS (SELECT o.customer_id, SUM(p.amount) AS paid FROM payments p JOIN orders o ON o.id = p.order_id GROUP BY o.customer_id) SELECT c.name, u.units, pd.paid FROM customers c LEFT JOIN u ON u.customer_id = c.id LEFT JOIN pd ON pd.customer_id = c.id ORDER BY c.name;`),
  task('Fix the NULL bug: count students with **no marks** as `missing` (the broken version used `= NULL`).', 'NULL bug theek karo: **bina marks** wale students `missing` ki tarah gino (toota roop `= NULL` use karta tha).', c`SELECT COUNT(*) AS missing FROM students WHERE marks IS NULL;`, c`SELECT COUNT(*) AS missing FROM students WHERE marks = NULL;`),
  task('Fix the integer-division bug: percentage of **students from Delhi** as `pct`, rounded to 1 decimal.', 'Integer-division bug theek karo: **Delhi ke students** ka pratishat `pct`, 1 decimal tak round.', c`SELECT ROUND(100.0 * SUM(city = 'Delhi') / COUNT(*), 1) AS pct FROM students;`, c`SELECT ROUND(100 * SUM(city = 'Delhi') / COUNT(*), 1) AS pct FROM students;`),
  task('Rewrite this nested query as **named CTEs** (same result): average monthly revenue per region, where monthly revenue = SUM(amount) per region and month. Show `region`, `avg_monthly` (rounded) ordered by region.', 'Is nested query ko **naam wale CTEs** se dobara likho (same result): har region ka average monthly revenue, jahan monthly revenue = har region aur mahine ka SUM(amount). `region`, `avg_monthly` (rounded) region se sorted.', c`WITH monthly AS (SELECT region, strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue FROM sales GROUP BY region, month) SELECT region, ROUND(AVG(revenue)) AS avg_monthly FROM monthly GROUP BY region ORDER BY region;`, c`-- nested version to rewrite:
-- SELECT region, ROUND(AVG(revenue)) AS avg_monthly
-- FROM (SELECT region, strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue
--       FROM sales GROUP BY region, month) t
-- GROUP BY region;
WITH monthly AS (
  
)
SELECT `),
  task('Order of execution puzzle: show the **distinct** product categories sorted by their **cheapest** price (cheapest category first) as `category`, `min_price`.', 'Order of execution paheli: **distinct** product categories unke **sabse saste** price se sorted (sabse sasti category pehle) `category`, `min_price` ki tarah.', c`SELECT category, MIN(price) AS min_price FROM products GROUP BY category ORDER BY min_price;`),
);
