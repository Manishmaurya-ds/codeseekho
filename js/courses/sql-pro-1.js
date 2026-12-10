// SQL, part 1: dialects and types, NULL, operators, paging, set operations, subqueries, joins, functions. Original lessons.
// Runnable blocks use SQLite (in the browser). MySQL-only syntax is shown with run: false.
// Code is written with String.raw. Inside it, ‹ stands for a backtick.
const c = (s, ...v) => String.raw(s, ...v).replaceAll('‹', '`');

export const sqlCore = {
  title: { en: 'SQL in depth', hi: 'SQL gehraai se' },
  lessons: [
    {
      id: 'intro-types',
      title: { en: 'SQL dialects, MySQL, data types and comments', hi: 'SQL dialects, MySQL, data types aur comments' },
      blocks: [
        { en: `**SQL** is a standard language, but every database speaks its own **dialect**: **MySQL** and MariaDB (very common for websites), **PostgreSQL**, **SQL Server** (T-SQL), **Oracle**, and **SQLite** (a small database inside apps and phones; it runs these lessons). About 90% is the same everywhere; this course points out the differences.

SQL commands come in families:

| Family | Commands | Does |
|---|---|---|
| DQL (query) | \`SELECT\` | read data |
| DML (manipulate) | \`INSERT\`, \`UPDATE\`, \`DELETE\`, \`MERGE\` | change rows |
| DDL (define) | \`CREATE\`, \`ALTER\`, \`DROP\`, \`TRUNCATE\` | change structure |
| DCL (control) | \`GRANT\`, \`REVOKE\` | permissions |
| TCL (transactions) | \`BEGIN\`, \`COMMIT\`, \`ROLLBACK\` | group changes |

**Names (identifiers)**: letters, digits and \`_\`, not starting with a digit. If a name has spaces or clashes with a keyword, quote it: \`"order date"\` (standard, SQLite, PostgreSQL), backticks in MySQL, \`[order date]\` in SQL Server. Easier: use simple \`snake_case\` names.

**Comments**: \`-- to the end of the line\`, \`/* across lines */\`, and in MySQL also \`# like this\`.`,
          hi: `**SQL** ek standard language hai, lekin har database apni **dialect** bolta hai: **MySQL** aur MariaDB (websites ke liye bahut aam), **PostgreSQL**, **SQL Server** (T-SQL), **Oracle**, aur **SQLite** (apps aur phones ke andar chhota database; yahi in lessons ko chalata hai). Lagbhag 90% har jagah same hai; ye course farak batata hai.

SQL commands ke parivaar:

| Parivaar | Commands | Kaam |
|---|---|---|
| DQL (query) | \`SELECT\` | data padhna |
| DML (manipulate) | \`INSERT\`, \`UPDATE\`, \`DELETE\`, \`MERGE\` | rows badalna |
| DDL (define) | \`CREATE\`, \`ALTER\`, \`DROP\`, \`TRUNCATE\` | structure badalna |
| DCL (control) | \`GRANT\`, \`REVOKE\` | permissions |
| TCL (transactions) | \`BEGIN\`, \`COMMIT\`, \`ROLLBACK\` | badlaavon ko group karna |

**Naam (identifiers)**: letters, digits aur \`_\`, digit se shuru nahi. Naam mein space ho ya keyword se takraye to quote karo: \`"order date"\` (standard, SQLite, PostgreSQL), MySQL mein backticks, SQL Server mein \`[order date]\`. Aasaan: seedhe \`snake_case\` naam rakho.

**Comments**: \`-- line ke end tak\`, \`/* kai lines */\`, aur MySQL mein \`# aise bhi\`.` },
        { en: `**Data types**. MySQL and most databases are strict about types; SQLite stores any value in any column but each value has one of five **storage classes**: \`NULL\`, \`INTEGER\`, \`REAL\`, \`TEXT\`, \`BLOB\`. \`typeof(x)\` shows which.

| Kind | MySQL types | Notes |
|---|---|---|
| Whole numbers | \`TINYINT\`, \`SMALLINT\`, \`INT\`, \`BIGINT\` (add \`UNSIGNED\` for no negatives) | \`BOOLEAN\` is \`TINYINT(1)\` |
| Exact decimals | \`DECIMAL(10, 2)\` | use for **money** |
| Approximate | \`FLOAT\`, \`DOUBLE\` | science, measurements; never money |
| Text | \`CHAR(10)\` (fixed), \`VARCHAR(255)\` (variable), \`TEXT\`, \`MEDIUMTEXT\` | |
| Dates and times | \`DATE\`, \`TIME\`, \`DATETIME\`, \`TIMESTAMP\` (stored in UTC), \`YEAR\` | SQLite stores dates as text \`'2026-01-26'\` |
| Choices | \`ENUM('S','M','L')\`, \`SET(…)\` | |
| Other | \`JSON\`, \`BLOB\` (binary), \`BINARY\`, spatial types | |`,
          hi: `**Data types**. MySQL aur zyaadatar databases types ko lekar sakht hain; SQLite kisi bhi column mein koi bhi value rakh leta hai, lekin har value paanch **storage classes** mein se ek hoti hai: \`NULL\`, \`INTEGER\`, \`REAL\`, \`TEXT\`, \`BLOB\`. \`typeof(x)\` batata hai kaunsi.

| Kism | MySQL types | Notes |
|---|---|---|
| Poore numbers | \`TINYINT\`, \`SMALLINT\`, \`INT\`, \`BIGINT\` (negative na chahiye to \`UNSIGNED\`) | \`BOOLEAN\` = \`TINYINT(1)\` |
| Sahi decimals | \`DECIMAL(10, 2)\` | **paison** ke liye |
| Lagbhag | \`FLOAT\`, \`DOUBLE\` | science, naap; paisa kabhi nahi |
| Text | \`CHAR(10)\` (fixed), \`VARCHAR(255)\` (badalta), \`TEXT\`, \`MEDIUMTEXT\` | |
| Date aur time | \`DATE\`, \`TIME\`, \`DATETIME\`, \`TIMESTAMP\` (UTC mein), \`YEAR\` | SQLite dates ko text \`'2026-01-26'\` ki tarah rakhta hai |
| Choices | \`ENUM('S','M','L')\`, \`SET(…)\` | |
| Aur | \`JSON\`, \`BLOB\` (binary), \`BINARY\`, spatial types | |` },
        { code: c`-- A one-line comment
/* A comment
   across lines */
SELECT 42 AS whole, 3.14 AS decimal_number, 'text' AS words, NULL AS no_value,
       typeof(42), typeof(3.14), typeof('text'), typeof(NULL), typeof(x'CAFE');

SELECT name AS "student name", marks AS "Marks (out of 100)"   -- quoted names may contain spaces
FROM students
LIMIT 3;` },
        { run: false, code: c`-- MySQL: a table using many types, with backtick-quoted names
CREATE TABLE ‹shop_orders› (
  ‹id›          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ‹customer›    VARCHAR(100) NOT NULL,
  ‹size›        ENUM('S', 'M', 'L', 'XL') DEFAULT 'M',
  ‹amount›      DECIMAL(10, 2) NOT NULL,         -- exact money
  ‹weight_kg›   FLOAT,
  ‹is_paid›     BOOLEAN DEFAULT FALSE,
  ‹ordered_at›  DATETIME DEFAULT CURRENT_TIMESTAMP,
  ‹delivery›    DATE,
  ‹extras›      JSON,
  ‹order›       INT                               -- "order" is a keyword, so backticks are required
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;      # MySQL also allows hash comments` },
        {
          exercise: {
            task: { en: 'Show each product\'s `name` and the SQLite storage type of its `price` using `typeof()`.', hi: 'Har product ka `name` aur `typeof()` se uske `price` ka SQLite storage type dikhao.' },
            starter: 'SELECT name FROM products;',
            expect: 'SELECT name, typeof(price) FROM products;',
            solution: 'SELECT name, typeof(price) AS price_type\nFROM products;',
          },
        },
      ],
    },
    {
      id: 'null-handling',
      title: { en: 'NULL: missing values done right', hi: 'NULL: missing values sahi tareeke se' },
      blocks: [
        { en: `\`NULL\` means **unknown or missing**. It is not zero and not an empty string, and it behaves differently from every other value:

- Any comparison with NULL gives NULL (treated as "not true"): \`marks = NULL\` never matches anything. Use **\`IS NULL\`** and **\`IS NOT NULL\`**.
- Arithmetic with NULL gives NULL: \`salary + NULL\` is NULL.
- Aggregates **skip** NULLs: \`AVG(marks)\` averages only known marks; \`COUNT(marks)\` counts non-NULL values, while \`COUNT(*)\` counts rows.
- \`NOT IN (…)\` with a NULL in the list matches nothing. A classic bug.

**Replacing NULLs**
- \`COALESCE(a, b, c)\` returns the first non-NULL value (standard, works everywhere).
- \`IFNULL(a, b)\` (MySQL, SQLite), \`ISNULL(a, b)\` (SQL Server), \`NVL\` (Oracle) do the same for two values.
- \`NULLIF(a, b)\` returns NULL when \`a = b\`; handy to avoid dividing by zero: \`total / NULLIF(count, 0)\`.

**Sorting**: NULLs come first in ascending order in SQLite and MySQL. Choose with \`ORDER BY marks DESC NULLS LAST\` (SQLite, PostgreSQL) or \`ORDER BY marks IS NULL, marks DESC\` (works in MySQL too).`,
          hi: `\`NULL\` ka matlab **anjaan ya missing** hai. Ye zero nahi, khaali string nahi, aur baaki har value se alag bartav karta hai:

- NULL se koi bhi comparison NULL deta hai ("true nahi" maana jaata hai): \`marks = NULL\` kabhi kuch match nahi karta. **\`IS NULL\`** aur **\`IS NOT NULL\`** use karo.
- NULL ke saath ganit NULL deta hai: \`salary + NULL\` NULL hai.
- Aggregates NULL ko **chhod** dete hain: \`AVG(marks)\` sirf jaane hue marks ka average; \`COUNT(marks)\` non-NULL values ginta hai, jabki \`COUNT(*)\` rows.
- List mein NULL ho to \`NOT IN (…)\` kuch match nahi karta. Classic bug.

**NULL badalna**
- \`COALESCE(a, b, c)\` pehli non-NULL value lautata hai (standard, har jagah chalta hai).
- \`IFNULL(a, b)\` (MySQL, SQLite), \`ISNULL(a, b)\` (SQL Server), \`NVL\` (Oracle) do values ke liye yahi karte hain.
- \`NULLIF(a, b)\` \`a = b\` hone par NULL lautata hai; zero se bhaag bachane ke liye: \`total / NULLIF(count, 0)\`.

**Sorting**: SQLite aur MySQL mein ascending order mein NULLs pehle aate hain. \`ORDER BY marks DESC NULLS LAST\` (SQLite, PostgreSQL) ya \`ORDER BY marks IS NULL, marks DESC\` (MySQL mein bhi) se chuno.` },
        { code: c`-- Ishita's marks are NULL. Which query finds her?
SELECT name, marks FROM students WHERE marks = NULL;      -- nothing!
SELECT name, marks FROM students WHERE marks IS NULL;     -- found

SELECT COUNT(*) AS rows_total, COUNT(marks) AS graded, AVG(marks) AS avg_of_graded,
       SUM(marks) / COUNT(*) AS wrong_average
FROM students;

SELECT name,
       marks,
       marks + 5 AS plus_five,                       -- NULL stays NULL
       COALESCE(marks, 0) AS marks_or_zero,
       IFNULL(marks, 'not graded') AS label,
       NULLIF(marks, 95) AS null_if_95
FROM students
ORDER BY marks DESC NULLS LAST;` },
        { code: c`-- Employees without a manager (the bosses)
SELECT name, department FROM employees WHERE manager_id IS NULL;

-- The NOT IN trap: manager_id contains NULLs, so this returns no rows at all
SELECT name FROM employees WHERE id NOT IN (SELECT manager_id FROM employees);

-- Fixed: drop the NULLs inside the subquery
SELECT name FROM employees WHERE id NOT IN (SELECT manager_id FROM employees WHERE manager_id IS NOT NULL);` },
        {
          exercise: {
            task: { en: 'Show every student\'s `name` and their `marks`, but show the text `Not graded` when marks are missing. Call the second column `result`.', hi: 'Har student ka `name` aur `marks` dikhao, lekin marks na hon to text `Not graded` dikhao. Doosre column ka naam `result` rakho.' },
            starter: 'SELECT name, marks AS result FROM students;',
            expect: "SELECT name, COALESCE(marks, 'Not graded') AS result FROM students;",
            solution: "SELECT name, COALESCE(marks, 'Not graded') AS result\nFROM students;",
          },
        },
      ],
    },
    {
      id: 'operators-case-like',
      title: { en: 'AND/OR, IN, BETWEEN, LIKE and CASE', hi: 'AND/OR, IN, BETWEEN, LIKE aur CASE' },
      blocks: [
        { en: `**Combining conditions**: \`AND\` is evaluated before \`OR\`, just like × before +. So \`city = 'Delhi' OR city = 'Pune' AND marks > 80\` means Delhi (any marks) **or** (Pune with marks > 80). Use parentheses to say what you mean. \`NOT\` flips a condition.

**Shortcuts**
- \`IN ('Delhi', 'Pune', 'Kochi')\` instead of many ORs; \`NOT IN\` for the opposite.
- \`BETWEEN 60 AND 80\` includes both ends (60 and 80). Works on dates and text too.
- \`LIKE\` matches text patterns: \`%\` = any number of characters, \`_\` = exactly one. \`'A%'\` starts with A, \`'%a'\` ends with a, \`'%an%'\` contains "an", \`'_a%'\` has "a" as the second letter. Use \`ESCAPE\` to search for a real \`%\` or \`_\`.
- In SQLite and MySQL \`LIKE\` ignores the case of English letters. SQLite's \`GLOB\` is case-sensitive and uses \`*\` and \`?\`.`,
          hi: `**Conditions jodna**: \`AND\` \`OR\` se pehle chalta hai, jaise + se pehle ×. Isliye \`city = 'Delhi' OR city = 'Pune' AND marks > 80\` ka matlab hai Delhi (koi bhi marks) **ya** (Pune aur marks > 80). Jo kehna hai brackets se kaho. \`NOT\` condition ulat deta hai.

**Shortcuts**
- Bahut saare OR ki jagah \`IN ('Delhi', 'Pune', 'Kochi')\`; ulta \`NOT IN\`.
- \`BETWEEN 60 AND 80\` dono kinaare shaamil karta hai (60 aur 80). Dates aur text par bhi chalta hai.
- \`LIKE\` text patterns match karta hai: \`%\` = kitne bhi characters, \`_\` = bilkul ek. \`'A%'\` A se shuru, \`'%a'\` a par khatam, \`'%an%'\` mein "an" hai, \`'_a%'\` ka doosra letter "a". Asli \`%\` ya \`_\` dhundhne ke liye \`ESCAPE\` use karo.
- SQLite aur MySQL mein \`LIKE\` English letters ka case ignore karta hai. SQLite ka \`GLOB\` case-sensitive hai aur \`*\` va \`?\` use karta hai.` },
        { code: c`SELECT name, city, marks FROM students
WHERE (city = 'Delhi' OR city = 'Pune') AND marks > 80;

SELECT name, city FROM students WHERE city IN ('Chennai', 'Kochi', 'Hyderabad');
SELECT name, marks FROM students WHERE marks BETWEEN 70 AND 90 ORDER BY marks;
SELECT name, joined_on FROM employees WHERE joined_on BETWEEN '2020-01-01' AND '2022-12-31';

SELECT name FROM students WHERE name LIKE 'A%';          -- starts with A
SELECT name FROM students WHERE name LIKE '%an%';        -- contains "an" (any case)
SELECT name FROM students WHERE name LIKE '_r%';         -- second letter is r
SELECT name FROM products WHERE name GLOB '*[Cc]able*';  -- SQLite GLOB, case-sensitive
SELECT '100%' LIKE '%!%' ESCAPE '!' AS has_percent_sign;` },
        { en: `**CASE** is SQL's if/else. It returns a value, so you can use it in \`SELECT\`, \`ORDER BY\`, \`GROUP BY\` and inside aggregates.

- **Searched**: \`CASE WHEN marks >= 90 THEN 'A+' WHEN marks >= 75 THEN 'A' ELSE 'B' END\` (the first true \`WHEN\` wins)
- **Simple**: \`CASE department WHEN 'HR' THEN 'People' WHEN 'Sales' THEN 'Revenue' ELSE department END\`
- Without \`ELSE\`, unmatched rows get NULL.
- **Conditional counting**: \`SUM(CASE WHEN marks >= 80 THEN 1 ELSE 0 END)\` counts rows meeting a condition. (MySQL and SQLite also have the short \`IF(cond, a, b)\` / \`IIF(cond, a, b)\`.)`,
          hi: `**CASE** SQL ka if/else hai. Ye value lautata hai, isliye \`SELECT\`, \`ORDER BY\`, \`GROUP BY\` aur aggregates ke andar use ho sakta hai.

- **Searched**: \`CASE WHEN marks >= 90 THEN 'A+' WHEN marks >= 75 THEN 'A' ELSE 'B' END\` (pehla true \`WHEN\` jeetta hai)
- **Simple**: \`CASE department WHEN 'HR' THEN 'People' WHEN 'Sales' THEN 'Revenue' ELSE department END\`
- \`ELSE\` na ho to bina match wali rows ko NULL milta hai.
- **Shart ke saath ginti**: \`SUM(CASE WHEN marks >= 80 THEN 1 ELSE 0 END)\` shart poori karne wali rows ginta hai. (MySQL aur SQLite mein chhota \`IF(cond, a, b)\` / \`IIF(cond, a, b)\` bhi hai.)` },
        { code: c`SELECT name, marks,
       CASE
         WHEN marks IS NULL THEN 'Absent'
         WHEN marks >= 90 THEN 'A+'
         WHEN marks >= 75 THEN 'A'
         WHEN marks >= 40 THEN 'Pass'
         ELSE 'Fail'
       END AS grade
FROM students
ORDER BY CASE WHEN marks IS NULL THEN 1 ELSE 0 END, marks DESC;

SELECT course,
       COUNT(*) AS students,
       SUM(CASE WHEN marks >= 80 THEN 1 ELSE 0 END) AS scored_80_plus,
       IIF(AVG(marks) >= 80, 'strong', 'needs work') AS verdict
FROM students
GROUP BY course;` },
        {
          exercise: {
            task: { en: 'Show each product\'s `name`, `price` and a column `band`: `budget` if price is under 200, `mid` if under 1000, otherwise `premium`.', hi: 'Har product ka `name`, `price` aur ek column `band` dikhao: price 200 se kam ho to `budget`, 1000 se kam ho to `mid`, warna `premium`.' },
            starter: 'SELECT name, price FROM products;',
            expect: "SELECT name, price, CASE WHEN price < 200 THEN 'budget' WHEN price < 1000 THEN 'mid' ELSE 'premium' END AS band FROM products;",
            solution: "SELECT name, price,\n       CASE\n         WHEN price < 200 THEN 'budget'\n         WHEN price < 1000 THEN 'mid'\n         ELSE 'premium'\n       END AS band\nFROM products;",
          },
        },
      ],
    },
    {
      id: 'pagination',
      title: { en: 'Pagination: LIMIT, OFFSET, FETCH and TOP', hi: 'Pagination: LIMIT, OFFSET, FETCH aur TOP' },
      blocks: [
        { en: `Showing results page by page ("skip and take"):

| Database | Page 3, 10 rows per page |
|---|---|
| SQLite, MySQL, PostgreSQL | \`LIMIT 10 OFFSET 20\` |
| MySQL short form | \`LIMIT 20, 10\` (offset first!) |
| Standard SQL, SQL Server 2012+, Oracle 12c+ | \`OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY\` |
| SQL Server (first rows only) | \`SELECT TOP 10 …\` |

The offset for page *p* with size *n* is \`(p − 1) × n\`.

Two rules:
1. Always add an \`ORDER BY\` that gives a **fixed** order (add the id as a tie-breaker), or rows can jump between pages.
2. Big offsets are slow: the database still walks through all skipped rows. For "load more" on large tables use **keyset pagination**: remember the last value shown and ask for rows after it: \`WHERE id > 120 ORDER BY id LIMIT 10\`.`,
          hi: `Results ko page-by-page dikhana ("skip and take"):

| Database | Page 3, har page 10 rows |
|---|---|
| SQLite, MySQL, PostgreSQL | \`LIMIT 10 OFFSET 20\` |
| MySQL chhota roop | \`LIMIT 20, 10\` (offset pehle!) |
| Standard SQL, SQL Server 2012+, Oracle 12c+ | \`OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY\` |
| SQL Server (sirf pehli rows) | \`SELECT TOP 10 …\` |

Page *p* aur size *n* ke liye offset \`(p − 1) × n\` hai.

Do niyam:
1. Hamesha aisa \`ORDER BY\` lagao jo **pakka** order de (barabari todne ke liye id jodo), warna rows pages ke beech uchhal sakti hain.
2. Bade offsets dheeme hote hain: database chhodi hui saari rows se guzarta hai. Badi tables par "load more" ke liye **keyset pagination**: aakhri dikhayi value yaad rakho aur uske baad ki rows maango: \`WHERE id > 120 ORDER BY id LIMIT 10\`.` },
        { code: c`-- Page 1 and page 2 of products, 4 per page, cheapest first
SELECT id, name, price FROM products ORDER BY price, id LIMIT 4 OFFSET 0;
SELECT id, name, price FROM products ORDER BY price, id LIMIT 4 OFFSET 4;

-- Keyset: the next 3 employees after id 5
SELECT id, name FROM employees WHERE id > 5 ORDER BY id LIMIT 3;

-- The 3rd highest salary (a classic interview question)
SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 2;` },
        { run: false, code: c`-- MySQL: LIMIT offset, count
SELECT id, name FROM products ORDER BY price, id LIMIT 4, 4;

-- SQL Server / standard SQL
SELECT id, name FROM products ORDER BY price, id OFFSET 4 ROWS FETCH NEXT 4 ROWS ONLY;

-- SQL Server: just the top rows
SELECT TOP 5 name, salary FROM employees ORDER BY salary DESC;` },
        {
          exercise: {
            task: { en: 'Show **page 2** of all product columns, sorted by `price` (then `id`), with **3** products per page.', hi: 'Saare product columns ka **page 2** dikhao, `price` (phir `id`) se sorted, har page par **3** products.' },
            starter: 'SELECT * FROM products ORDER BY price, id LIMIT 3;',
            expect: 'SELECT * FROM products ORDER BY price, id LIMIT 3 OFFSET 3;',
            solution: 'SELECT *\nFROM products\nORDER BY price, id\nLIMIT 3 OFFSET 3;',
          },
        },
      ],
    },
    {
      id: 'set-operations',
      title: { en: 'UNION, UNION ALL, INTERSECT and EXCEPT', hi: 'UNION, UNION ALL, INTERSECT aur EXCEPT' },
      blocks: [
        { en: `Set operations stack the results of two queries **vertically**:

| Operator | Keeps |
|---|---|
| \`UNION\` | rows from either query, **duplicates removed** |
| \`UNION ALL\` | every row from both, duplicates kept (faster: no de-duplication) |
| \`INTERSECT\` | rows that appear in **both** |
| \`EXCEPT\` | rows in the first but **not** the second (Oracle calls it \`MINUS\`) |

Rules: both queries need the **same number of columns** with compatible types; column names come from the first query; put one \`ORDER BY\` at the very end. MySQL supports \`INTERSECT\` and \`EXCEPT\` from version 8.0.31; before that, use \`IN\`/\`NOT IN\` or joins.

(Joins combine tables **side by side**; set operations put results **on top of each other**.)`,
          hi: `Set operations do queries ke results ko **upar-neeche** jodte hain:

| Operator | Kya rakhta hai |
|---|---|
| \`UNION\` | dono mein se kisi ki rows, **duplicates hata kar** |
| \`UNION ALL\` | dono ki har row, duplicates ke saath (tez: de-duplication nahi) |
| \`INTERSECT\` | jo rows **dono** mein hain |
| \`EXCEPT\` | pehli mein hain lekin doosri mein **nahi** (Oracle ise \`MINUS\` kehta hai) |

Niyam: dono queries mein **barabar columns** compatible types ke saath; column names pehli query se aate hain; ek \`ORDER BY\` bilkul aakhir mein. MySQL \`INTERSECT\` aur \`EXCEPT\` version 8.0.31 se support karta hai; usse pehle \`IN\`/\`NOT IN\` ya joins use karo.

(Joins tables ko **agal-bagal** jodte hain; set operations results ko **ek ke upar ek** rakhte hain.)` },
        { code: c`-- Every city where we have a customer or an employee
SELECT city FROM customers
UNION
SELECT city FROM employees
ORDER BY city;

-- The same with duplicates kept, labelled by source
SELECT city, 'customer' AS who FROM customers
UNION ALL
SELECT city, 'employee' FROM employees
ORDER BY city, who;

-- Cities with both
SELECT city FROM customers INTERSECT SELECT city FROM employees;

-- Customer cities with no employee
SELECT city FROM customers EXCEPT SELECT city FROM employees;` },
        {
          exercise: {
            task: { en: 'List the student `city` values that **also** appear as employee cities. Use `INTERSECT`.', hi: 'Students ki wo `city` values dikhao jo employee cities mein **bhi** hain. `INTERSECT` use karo.' },
            starter: 'SELECT city FROM students;',
            expect: 'SELECT city FROM students INTERSECT SELECT city FROM employees;',
            solution: 'SELECT city FROM students\nINTERSECT\nSELECT city FROM employees;',
          },
        },
      ],
    },
    {
      id: 'exists-correlated',
      title: { en: 'EXISTS, correlated subqueries and anti-joins', hi: 'EXISTS, correlated subqueries aur anti-joins' },
      blocks: [
        { en: `A **correlated subquery** refers to the outer query's current row, so it runs once per row: "for **this** customer, is there an order?"

- \`EXISTS (subquery)\` is true if the subquery returns **at least one row**; what it selects doesn't matter (people write \`SELECT 1\`). It stops at the first match, so it's fast.
- \`NOT EXISTS\` finds rows with **no** match: customers who never ordered, products never sold. This is an **anti-join**.
- The same anti-join with a join: \`LEFT JOIN … WHERE right_table.id IS NULL\`.
- \`IN (subquery)\` works for "has a match" too. Prefer \`NOT EXISTS\` over \`NOT IN\` when the subquery could return NULLs.
- A **scalar subquery** returns one value and can sit in the \`SELECT\` list: each student's marks next to the class average.`,
          hi: `**Correlated subquery** bahar wali query ki abhi ki row ko refer karti hai, isliye har row ke liye chalti hai: "**is** customer ka koi order hai?"

- \`EXISTS (subquery)\` true hai agar subquery **kam se kam ek row** de; kya select kiya farak nahi padta (log \`SELECT 1\` likhte hain). Pehle match par ruk jaata hai, isliye tez hai.
- \`NOT EXISTS\` bina match wali rows dhundhta hai: jinhone kabhi order nahi kiya, jo products kabhi nahi bike. Ye **anti-join** hai.
- Join se wahi anti-join: \`LEFT JOIN … WHERE right_table.id IS NULL\`.
- "Match hai" ke liye \`IN (subquery)\` bhi chalta hai. Subquery NULL de sakti ho to \`NOT IN\` ki jagah \`NOT EXISTS\` chuno.
- **Scalar subquery** ek value deti hai aur \`SELECT\` list mein baith sakti hai: har student ke marks ke saath class average.` },
        { code: c`-- Customers who have placed at least one order
SELECT c.name FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);

-- Students not enrolled in any course (anti-join, two ways)
SELECT s.name FROM students s
WHERE NOT EXISTS (SELECT 1 FROM enrollments e WHERE e.student_id = s.id);

SELECT s.name FROM students s
LEFT JOIN enrollments e ON e.student_id = s.id
WHERE e.student_id IS NULL;

-- Scalar and correlated subqueries in the SELECT list
SELECT name, department, salary,
       (SELECT ROUND(AVG(salary)) FROM employees) AS company_avg,
       (SELECT ROUND(AVG(salary)) FROM employees x WHERE x.department = e.department) AS dept_avg
FROM employees e
WHERE salary > (SELECT AVG(salary) FROM employees x WHERE x.department = e.department);` },
        {
          exercise: {
            task: { en: 'List the `name` of every product that has **never** been ordered. Use `NOT EXISTS`.', hi: 'Har us product ka `name` dikhao jo **kabhi** order nahi hua. `NOT EXISTS` use karo.' },
            starter: 'SELECT name FROM products;',
            expect: 'SELECT name FROM products p WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.product_id = p.id);',
            solution: 'SELECT p.name\nFROM products p\nWHERE NOT EXISTS (\n  SELECT 1 FROM orders o WHERE o.product_id = p.id\n);',
          },
        },
      ],
    },
    {
      id: 'joins-deep',
      title: { en: 'Joins in depth: right, full, cross, self, three tables', hi: 'Joins gehraai se: right, full, cross, self, teen tables' },
      blocks: [
        { en: `| Join | Returns |
|---|---|
| \`INNER JOIN\` | only rows that match in both tables |
| \`LEFT JOIN\` | every row of the left table, with NULLs where the right has no match |
| \`RIGHT JOIN\` | every row of the right table (a LEFT JOIN written the other way round) |
| \`FULL OUTER JOIN\` | every row of both, matched where possible (MySQL lacks it: combine a LEFT and a RIGHT join with \`UNION\`) |
| \`CROSS JOIN\` | every combination: 5 rows × 4 rows = 20 rows |
| self join | a table joined to itself with two aliases: employees and their managers |

- \`ON a.x = b.y\` gives the join condition. When both columns have the **same name**, \`USING (id)\` is a shorter form. \`NATURAL JOIN\` guesses by matching names: avoid it, it breaks silently when someone adds a column.
- With LEFT JOIN, a condition on the right table belongs in \`ON\`, not \`WHERE\`, otherwise the unmatched (NULL) rows disappear and it quietly becomes an inner join.
- **Three or more tables**: chain joins. When tables share column names like \`id\` and \`name\`, give every table an alias and qualify every column.`,
          hi: `| Join | Kya lautata hai |
|---|---|
| \`INNER JOIN\` | sirf wo rows jo dono tables mein match karein |
| \`LEFT JOIN\` | left table ki har row, jahan right mein match nahi wahan NULLs |
| \`RIGHT JOIN\` | right table ki har row (ulta likha LEFT JOIN) |
| \`FULL OUTER JOIN\` | dono ki har row, jahan ho sake match (MySQL mein nahi: LEFT aur RIGHT join ko \`UNION\` se jodo) |
| \`CROSS JOIN\` | har combination: 5 rows × 4 rows = 20 rows |
| self join | table khud se do aliases ke saath judi: employees aur unke managers |

- \`ON a.x = b.y\` join ki shart deta hai. Jab dono columns ka **naam same** ho, \`USING (id)\` chhota roop hai. \`NATURAL JOIN\` milte naamon se andaaza lagata hai: isse bacho, koi column jodne par chupchaap toot jaata hai.
- LEFT JOIN mein right table ki shart \`ON\` mein jaati hai, \`WHERE\` mein nahi, warna bina match wali (NULL) rows gayab ho jaati hain aur chupchaap inner join ban jaata hai.
- **Teen ya zyada tables**: joins ko chain karo. Jab tables ke column names same hon jaise \`id\` aur \`name\`, har table ko alias do aur har column ke saath likho.` },
        { code: c`-- Three tables: who is enrolled in what (students, enrollments, courses all have an "id")
SELECT s.name AS student, c.title AS course, e.enrolled_on
FROM students s
JOIN enrollments e ON e.student_id = s.id
JOIN courses c     ON c.id = e.course_id
ORDER BY c.title, s.name;

-- RIGHT JOIN: every course, even with no enrolments (written from the enrollments side)
SELECT c.title, COUNT(e.student_id) AS enrolled
FROM enrollments e
RIGHT JOIN courses c ON c.id = e.course_id
GROUP BY c.id;

-- FULL OUTER JOIN: students and enrolments, unmatched on either side
SELECT s.name, e.course_id
FROM students s
FULL OUTER JOIN enrollments e ON e.student_id = s.id
WHERE s.id IS NULL OR e.student_id IS NULL;

-- Self join: each employee with their manager
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id;

-- CROSS JOIN: every size with every colour
SELECT s.size, c.colour
FROM (SELECT 'S' AS size UNION ALL SELECT 'M' UNION ALL SELECT 'L') s
CROSS JOIN (SELECT 'red' AS colour UNION ALL SELECT 'blue') c;` },
        { code: c`-- ON vs WHERE with a LEFT JOIN: orders placed in 2026-04 only
SELECT c.name, o.order_date                -- every customer kept; NULL if no April order
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id AND o.order_date LIKE '2026-04%';

SELECT c.name, o.order_date                -- customers without April orders vanish!
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.order_date LIKE '2026-04%';

-- USING when the column names match (orders.customer_id vs a derived table)
SELECT name, total_qty
FROM customers
JOIN (SELECT customer_id AS id, SUM(quantity) AS total_qty FROM orders GROUP BY customer_id) USING (id);` },
        { run: false, code: c`-- MySQL has no FULL OUTER JOIN: emulate it
SELECT s.name, e.course_id FROM students s LEFT JOIN enrollments e ON e.student_id = s.id
UNION
SELECT s.name, e.course_id FROM students s RIGHT JOIN enrollments e ON e.student_id = s.id;

-- SQL Server: CROSS APPLY / OUTER APPLY run a subquery per row (like a correlated join).
-- Top 2 orders per customer:
SELECT c.name, top2.order_date
FROM customers c
CROSS APPLY (SELECT TOP 2 o.order_date FROM orders o WHERE o.customer_id = c.id ORDER BY o.order_date DESC) AS top2;
-- PostgreSQL and MySQL 8.0.14+ write the same with LATERAL:
-- ... FROM customers c CROSS JOIN LATERAL (SELECT ... LIMIT 2) AS top2;` },
        {
          exercise: {
            task: { en: 'Show every employee\'s name as `employee` and their manager\'s name as `manager`. Employees with no manager must still appear (with NULL).', hi: 'Har employee ka naam `employee` aur unke manager ka naam `manager` ki tarah dikhao. Jinka manager nahi unhe bhi (NULL ke saath) dikhana hai.' },
            starter: 'SELECT name AS employee FROM employees;',
            expect: 'SELECT e.name AS employee, m.name AS manager FROM employees e LEFT JOIN employees m ON m.id = e.manager_id;',
            solution: 'SELECT e.name AS employee, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON m.id = e.manager_id;',
          },
        },
      ],
    },
    {
      id: 'string-functions',
      title: { en: 'String functions', hi: 'String functions' },
      blocks: [
        { en: `| Job | SQLite (here) | MySQL |
|---|---|---|
| Join text | \`a || b\`, \`concat(a, b)\` | \`CONCAT(a, b)\`, \`CONCAT_WS(', ', a, b)\` |
| Length | \`length(s)\` | \`CHAR_LENGTH(s)\` (characters), \`LENGTH(s)\` (bytes!) |
| Case | \`upper\`, \`lower\` | \`UPPER\`, \`LOWER\` |
| Part of text | \`substr(s, start, len)\` (starts at 1) | \`SUBSTRING(s, start, len)\`, \`LEFT(s, n)\`, \`RIGHT(s, n)\` |
| Find | \`instr(s, 'x')\` (0 if missing) | \`LOCATE('x', s)\`, \`INSTR(s, 'x')\` |
| Replace | \`replace(s, 'a', 'b')\` | \`REPLACE\` |
| Trim | \`trim\`, \`ltrim\`, \`rtrim\` | \`TRIM\`, \`LTRIM\`, \`RTRIM\` |
| Format | \`printf('%05d', n)\`, \`format(…)\` | \`FORMAT(n, 2)\`, \`LPAD(s, 5, '0')\`, \`RPAD\` |
| Reverse / repeat | (no built-in) | \`REVERSE\`, \`REPEAT(s, n)\` |
| Split helpers | \`substr\` + \`instr\` | \`SUBSTRING_INDEX(email, '@', -1)\` |
| Combine rows | \`group_concat(name, ', ')\`, \`string_agg\` | \`GROUP_CONCAT(name SEPARATOR ', ')\` |

Note the MySQL trap: \`LENGTH('नमस्ते')\` counts **bytes** (18), \`CHAR_LENGTH\` counts characters (6).`,
          hi: `| Kaam | SQLite (yahan) | MySQL |
|---|---|---|
| Text jodna | \`a || b\`, \`concat(a, b)\` | \`CONCAT(a, b)\`, \`CONCAT_WS(', ', a, b)\` |
| Lambai | \`length(s)\` | \`CHAR_LENGTH(s)\` (characters), \`LENGTH(s)\` (bytes!) |
| Case | \`upper\`, \`lower\` | \`UPPER\`, \`LOWER\` |
| Text ka hissa | \`substr(s, start, len)\` (1 se shuru) | \`SUBSTRING(s, start, len)\`, \`LEFT(s, n)\`, \`RIGHT(s, n)\` |
| Dhundhna | \`instr(s, 'x')\` (na mile to 0) | \`LOCATE('x', s)\`, \`INSTR(s, 'x')\` |
| Replace | \`replace(s, 'a', 'b')\` | \`REPLACE\` |
| Trim | \`trim\`, \`ltrim\`, \`rtrim\` | \`TRIM\`, \`LTRIM\`, \`RTRIM\` |
| Format | \`printf('%05d', n)\`, \`format(…)\` | \`FORMAT(n, 2)\`, \`LPAD(s, 5, '0')\`, \`RPAD\` |
| Ulta / dohrana | (built-in nahi) | \`REVERSE\`, \`REPEAT(s, n)\` |
| Todne ke helpers | \`substr\` + \`instr\` | \`SUBSTRING_INDEX(email, '@', -1)\` |
| Rows jodna | \`group_concat(name, ', ')\`, \`string_agg\` | \`GROUP_CONCAT(name SEPARATOR ', ')\` |

MySQL ka jaal: \`LENGTH('नमस्ते')\` **bytes** ginta hai (18), \`CHAR_LENGTH\` characters (6).` },
        { code: c`SELECT name,
       length(name) AS letters,
       upper(name) AS shout,
       substr(name, 1, instr(name, ' ') - 1) AS first_name,
       substr(name, instr(name, ' ') + 1) AS surname,
       replace(city, 'Delhi', 'New Delhi') AS city_fixed,
       name || ' (' || city || ')' AS label,
       concat(course, ' · ', marks) AS course_and_marks,
       printf('STU-%03d', id) AS roll_no
FROM students
LIMIT 6;

SELECT trim('   spaced   ') AS trimmed, ltrim('000123', '0') AS no_zeros, length('नमस्ते') AS chars,
       lower('CodeSeekho') AS lower_case, instr('codeseekho', 'seek') AS position;

SELECT course, group_concat(name, ', ') AS students
FROM students
GROUP BY course;` },
        { run: false, code: c`-- MySQL versions
SELECT CONCAT_WS(' ', first_name, last_name) AS full_name,
       CHAR_LENGTH(city) AS chars, LENGTH(city) AS bytes,
       LEFT(phone, 5), RIGHT(phone, 5), LPAD(id, 6, '0') AS padded_id,
       SUBSTRING_INDEX(email, '@', -1) AS domain,
       REVERSE('abc'), REPEAT('-', 10), FORMAT(1234567.891, 2) AS pretty   -- 1,234,567.89
FROM users;
SELECT department, GROUP_CONCAT(name ORDER BY name SEPARATOR ', ') FROM employees GROUP BY department;` },
        {
          exercise: {
            task: { en: 'Show each student\'s first name (the text before the first space) as `first_name`, and their city in capitals as `city`.', hi: 'Har student ka pehla naam (pehle space se pehle ka text) `first_name` ki tarah, aur unka city capital letters mein `city` ki tarah dikhao.' },
            starter: 'SELECT name, city FROM students;',
            expect: "SELECT substr(name, 1, instr(name, ' ') - 1) AS first_name, upper(city) AS city FROM students;",
            solution: "SELECT substr(name, 1, instr(name, ' ') - 1) AS first_name,\n       upper(city) AS city\nFROM students;",
          },
        },
      ],
    },
    {
      id: 'numeric-functions',
      title: { en: 'Arithmetic and number functions', hi: 'Ganit aur number functions' },
      blocks: [
        { en: `Arithmetic: \`+\`, \`-\`, \`*\`, \`/\`, \`%\` (remainder).

**Integer division trap**: in SQLite, SQL Server and PostgreSQL, dividing two whole numbers gives a whole number: \`7 / 2\` is \`3\`. Multiply by \`1.0\` or \`CAST(x AS REAL)\` to get \`3.5\`. MySQL's \`/\` always gives a decimal, and \`DIV\` does integer division.

| Function | Does |
|---|---|
| \`ROUND(x, 2)\` | round to 2 decimals (\`ROUND(x)\` to a whole number) |
| \`ABS(x)\` | drop the minus sign |
| \`CAST(x AS INTEGER / REAL / TEXT)\` | convert a type (MySQL: \`AS SIGNED\`, \`AS DECIMAL(10,2)\`, \`AS CHAR\`) |
| \`MAX(a, b)\`, \`MIN(a, b)\` in SQLite | the larger / smaller of several values (MySQL: \`GREATEST\`, \`LEAST\`) |
| \`random()\` / MySQL \`RAND()\` | random number (\`ORDER BY RANDOM()\` shuffles rows) |
| MySQL \`CEIL\`, \`FLOOR\`, \`POW\`, \`SQRT\`, \`MOD\`, \`TRUNCATE(x, 1)\`, \`PI()\` | |

Money: store paise as integers or use \`DECIMAL\`, and round only for display.`,
          hi: `Ganit: \`+\`, \`-\`, \`*\`, \`/\`, \`%\` (remainder).

**Integer division ka jaal**: SQLite, SQL Server aur PostgreSQL mein do poore numbers ka bhaag poora number deta hai: \`7 / 2\` = \`3\`. \`3.5\` paane ke liye \`1.0\` se guna karo ya \`CAST(x AS REAL)\`. MySQL ka \`/\` hamesha decimal deta hai, aur \`DIV\` integer division karta hai.

| Function | Kaam |
|---|---|
| \`ROUND(x, 2)\` | 2 decimals tak round (\`ROUND(x)\` poore number tak) |
| \`ABS(x)\` | minus hatao |
| \`CAST(x AS INTEGER / REAL / TEXT)\` | type badlo (MySQL: \`AS SIGNED\`, \`AS DECIMAL(10,2)\`, \`AS CHAR\`) |
| SQLite mein \`MAX(a, b)\`, \`MIN(a, b)\` | kai values mein bada / chhota (MySQL: \`GREATEST\`, \`LEAST\`) |
| \`random()\` / MySQL \`RAND()\` | random number (\`ORDER BY RANDOM()\` rows ko feinta hai) |
| MySQL \`CEIL\`, \`FLOOR\`, \`POW\`, \`SQRT\`, \`MOD\`, \`TRUNCATE(x, 1)\`, \`PI()\` | |

Paisa: paise integers mein rakho ya \`DECIMAL\` use karo, aur sirf dikhate waqt round karo.` },
        { code: c`SELECT 7 / 2 AS int_division, 7 / 2.0 AS real_division, 7 * 1.0 / 2 AS also_real,
       CAST(7 AS REAL) / 2 AS with_cast, 7 % 2 AS remainder, -7 % 2 AS negative_remainder;

SELECT name, price,
       ROUND(price * 1.18, 2) AS with_gst,
       price * 100 AS price_in_paise,
       ABS(price - 500) AS distance_from_500,
       MAX(price, 300) AS at_least_300,
       CAST(price / 100 AS INTEGER) * 100 AS rounded_down_to_100
FROM products;

SELECT name, quantity, price, quantity * price AS line_total
FROM orders o JOIN products p ON p.id = o.product_id
ORDER BY line_total DESC
LIMIT 3;

SELECT name FROM students ORDER BY RANDOM() LIMIT 2;   -- different every run` },
        { run: false, code: c`-- MySQL
SELECT 7 / 2;          -- 3.5000
SELECT 7 DIV 2;        -- 3
SELECT CEIL(4.1), FLOOR(4.9), POW(2, 10), SQRT(144), MOD(10, 3), TRUNCATE(3.789, 1), PI();
SELECT GREATEST(3, 9, 2), LEAST(3, 9, 2), RAND();
SELECT CAST('42' AS SIGNED) + 1, CAST(9.5 AS DECIMAL(10, 2));` },
        {
          exercise: {
            task: { en: 'Show each product\'s `name` and its price including 18% GST, rounded to 2 decimals, as `with_gst`.', hi: 'Har product ka `name` aur 18% GST ke saath uski keemat, 2 decimals tak round karke, `with_gst` ki tarah dikhao.' },
            starter: 'SELECT name, price FROM products;',
            expect: 'SELECT name, ROUND(price * 1.18, 2) AS with_gst FROM products;',
            solution: 'SELECT name, ROUND(price * 1.18, 2) AS with_gst\nFROM products;',
          },
        },
      ],
    },
  ],
};
