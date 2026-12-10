// SQL, part 2: dates, aggregates, windows, CTEs, views, changing data, changing structure, keys and design. Original lessons.
// Runnable blocks use SQLite (in the browser). MySQL-only syntax is shown with run: false.
const c = (s, ...v) => String.raw(s, ...v).replaceAll('‹', '`');

export const sqlAnalysis = {
  title: { en: 'Analysing data', hi: 'Data ka vishleshan' },
  lessons: [
    {
      id: 'date-time',
      title: { en: 'Dates, times and time zones', hi: 'Dates, time aur time zones' },
      blocks: [
        { en: `SQLite keeps dates as text in ISO form, \`'2026-01-26'\` or \`'2026-01-26 09:30:00'\`. Because that format sorts correctly, \`<\`, \`>\`, \`BETWEEN\` and \`ORDER BY\` just work.

**SQLite date functions**
- \`date(x)\`, \`time(x)\`, \`datetime(x)\`, \`julianday(x)\` (a day number, great for subtracting), \`unixepoch(x)\` (seconds since 1970), and \`strftime(format, x)\`.
- \`x\` can be \`'now'\`, a date string, or a number, followed by **modifiers**: \`'+7 days'\`, \`'-1 month'\`, \`'start of month'\`, \`'start of year'\`, \`'weekday 0'\` (next Sunday), \`'localtime'\`, \`'utc'\`.
- \`strftime\` codes: \`%Y\` year, \`%m\` month, \`%d\` day, \`%H:%M:%S\` time, \`%w\` weekday (0 = Sunday), \`%j\` day of year, \`%W\` week, \`%f\` seconds with milliseconds.
- Days between: \`julianday(b) - julianday(a)\`.`,
          hi: `SQLite dates ko ISO roop mein text ki tarah rakhta hai, \`'2026-01-26'\` ya \`'2026-01-26 09:30:00'\`. Ye format sahi sort hota hai, isliye \`<\`, \`>\`, \`BETWEEN\` aur \`ORDER BY\` seedhe chalte hain.

**SQLite date functions**
- \`date(x)\`, \`time(x)\`, \`datetime(x)\`, \`julianday(x)\` (din ka number, ghatane ke liye badhiya), \`unixepoch(x)\` (1970 se seconds), aur \`strftime(format, x)\`.
- \`x\` \`'now'\`, date string, ya number ho sakta hai, aur uske baad **modifiers**: \`'+7 days'\`, \`'-1 month'\`, \`'start of month'\`, \`'start of year'\`, \`'weekday 0'\` (agla Sunday), \`'localtime'\`, \`'utc'\`.
- \`strftime\` codes: \`%Y\` saal, \`%m\` mahina, \`%d\` din, \`%H:%M:%S\` samay, \`%w\` hafte ka din (0 = Sunday), \`%j\` saal ka din, \`%W\` hafta, \`%f\` milliseconds ke saath seconds.
- Beech ke din: \`julianday(b) - julianday(a)\`.` },
        { code: c`SELECT date('now') AS today, datetime('now') AS now_utc, datetime('now', 'localtime') AS now_local,
       date('now', '+7 days') AS next_week, date('now', 'start of month') AS month_start,
       date('now', 'start of month', '+1 month', '-1 day') AS month_end,
       strftime('%H:%M:%f', 'now') AS time_with_ms, unixepoch('now') AS unix_seconds;

SELECT name, joined_on,
       strftime('%Y', joined_on) AS year_joined,
       CAST(julianday('2026-12-31') - julianday(joined_on) AS INTEGER) AS days_by_year_end,
       CASE strftime('%w', joined_on) WHEN '0' THEN 'Sunday' WHEN '6' THEN 'Saturday' ELSE 'weekday' END AS joined_day,
       date(joined_on, '+1 year') AS first_anniversary
FROM employees
ORDER BY joined_on;

SELECT strftime('%Y-%m', order_date) AS month, COUNT(*) AS orders
FROM orders
GROUP BY month;` },
        { en: `**MySQL** has many more date functions, and real \`DATE\`, \`DATETIME\` and \`TIMESTAMP\` types:

| Need | MySQL |
|---|---|
| now | \`NOW()\`, \`CURDATE()\`, \`CURTIME()\`, \`UTC_TIMESTAMP()\` |
| add / subtract | \`DATE_ADD(d, INTERVAL 7 DAY)\`, \`DATE_SUB(d, INTERVAL 1 MONTH)\`, or \`d + INTERVAL 2 HOUR\` |
| difference | \`DATEDIFF(a, b)\` (days), \`TIMESTAMPDIFF(MONTH, a, b)\` |
| parts | \`YEAR(d)\`, \`MONTH(d)\`, \`DAY(d)\`, \`DAYNAME(d)\`, \`WEEKDAY(d)\`, \`LAST_DAY(d)\` |
| format / parse | \`DATE_FORMAT(d, '%d %b %Y')\` → 26 Jan 2026, \`STR_TO_DATE('26/01/2026', '%d/%m/%Y')\` |
| Unix time | \`UNIX_TIMESTAMP(d)\`, \`FROM_UNIXTIME(n)\` |
| fractions of a second | \`DATETIME(3)\` (milliseconds), \`DATETIME(6)\` (microseconds), \`NOW(6)\` |

**Time zones**: store moments in **UTC** and convert when showing. MySQL's \`TIMESTAMP\` converts automatically using the session \`time_zone\`; \`DATETIME\` stores exactly what you give it. Convert with \`CONVERT_TZ(d, '+00:00', '+05:30')\` (or named zones like \`'Asia/Kolkata'\` once the time-zone tables are loaded). In SQLite, use the \`'localtime'\` and \`'utc'\` modifiers.`,
          hi: `**MySQL** mein bahut zyada date functions hain, aur asli \`DATE\`, \`DATETIME\` aur \`TIMESTAMP\` types:

| Zaroorat | MySQL |
|---|---|
| abhi | \`NOW()\`, \`CURDATE()\`, \`CURTIME()\`, \`UTC_TIMESTAMP()\` |
| jodna / ghatana | \`DATE_ADD(d, INTERVAL 7 DAY)\`, \`DATE_SUB(d, INTERVAL 1 MONTH)\`, ya \`d + INTERVAL 2 HOUR\` |
| antar | \`DATEDIFF(a, b)\` (din), \`TIMESTAMPDIFF(MONTH, a, b)\` |
| hisse | \`YEAR(d)\`, \`MONTH(d)\`, \`DAY(d)\`, \`DAYNAME(d)\`, \`WEEKDAY(d)\`, \`LAST_DAY(d)\` |
| format / parse | \`DATE_FORMAT(d, '%d %b %Y')\` → 26 Jan 2026, \`STR_TO_DATE('26/01/2026', '%d/%m/%Y')\` |
| Unix time | \`UNIX_TIMESTAMP(d)\`, \`FROM_UNIXTIME(n)\` |
| second ke hisse | \`DATETIME(3)\` (milliseconds), \`DATETIME(6)\` (microseconds), \`NOW(6)\` |

**Time zones**: samay ko **UTC** mein rakho aur dikhate waqt badlo. MySQL ka \`TIMESTAMP\` session \`time_zone\` se apne aap badalta hai; \`DATETIME\` jaisa do waisa hi rakhta hai. \`CONVERT_TZ(d, '+00:00', '+05:30')\` se badlo (ya time-zone tables load hone ke baad \`'Asia/Kolkata'\` jaise naam). SQLite mein \`'localtime'\` aur \`'utc'\` modifiers use karo.` },
        { run: false, code: c`-- MySQL
SELECT NOW(), CURDATE(), CURTIME(), UTC_TIMESTAMP(), NOW(6);
SELECT DATE_ADD('2026-01-26', INTERVAL 30 DAY), '2026-01-31' + INTERVAL 1 MONTH;   -- 2026-02-28
SELECT DATEDIFF('2026-12-25', '2026-01-26') AS days, TIMESTAMPDIFF(MONTH, '2025-06-01', '2026-01-26') AS months;
SELECT DATE_FORMAT(order_date, '%d %b %Y, %W') FROM orders;            -- 03 Jan 2026, Saturday
SELECT STR_TO_DATE('26/01/2026', '%d/%m/%Y'), LAST_DAY('2026-02-10'), DAYNAME('2026-01-26');
SELECT UNIX_TIMESTAMP('2026-01-26 00:00:00'), FROM_UNIXTIME(1769385600);
SELECT CONVERT_TZ('2026-01-26 04:00:00', '+00:00', '+05:30');           -- 09:30 IST
SET time_zone = '+05:30';                                                -- this session only
CREATE TABLE events (id INT PRIMARY KEY, happened_at DATETIME(3));      -- millisecond precision` },
        {
          exercise: {
            task: { en: 'Count orders per month. Show the month as `YYYY-MM` in a column called `month`, the count as `orders`, sorted by month.', hi: 'Har mahine ke orders gino. Mahina `YYYY-MM` roop mein `month` column mein, ginti `orders` mein, mahine ke order mein dikhao.' },
            starter: 'SELECT order_date, COUNT(*) AS orders FROM orders GROUP BY order_date;',
            expect: "SELECT strftime('%Y-%m', order_date) AS month, COUNT(*) AS orders FROM orders GROUP BY month ORDER BY month;",
            solution: "SELECT strftime('%Y-%m', order_date) AS month, COUNT(*) AS orders\nFROM orders\nGROUP BY month\nORDER BY month;",
          },
        },
      ],
    },
    {
      id: 'aggregates-duplicates',
      title: { en: 'Aggregates, HAVING, DISTINCT and finding duplicates', hi: 'Aggregates, HAVING, DISTINCT aur duplicates dhundhna' },
      blocks: [
        { en: `**Aggregate functions** turn many rows into one value: \`COUNT(*)\`, \`COUNT(col)\` (non-NULL), \`COUNT(DISTINCT col)\`, \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\`, \`group_concat\` / MySQL \`GROUP_CONCAT\`. (PostgreSQL and others add statistics such as \`STDDEV\`, \`VARIANCE\`, \`PERCENTILE_CONT\`.)

**GROUP BY** makes one row per group; every selected column must be grouped or aggregated. **WHERE** filters rows **before** grouping; **HAVING** filters groups **after**, so it can use aggregates: \`HAVING COUNT(*) > 1\`.

**GROUP BY vs DISTINCT**: \`SELECT DISTINCT city\` and \`SELECT city … GROUP BY city\` give the same list. Use DISTINCT just to remove repeats; use GROUP BY when you also want counts or totals per group.

**Finding duplicates** is a daily task (the same email registered twice):
1. Group by the columns that should be unique and keep groups with \`COUNT(*) > 1\`.
2. To see the full rows, join that result back, or use a window count.
3. To delete extras, keep the smallest id per group.`,
          hi: `**Aggregate functions** bahut rows ko ek value bana dete hain: \`COUNT(*)\`, \`COUNT(col)\` (non-NULL), \`COUNT(DISTINCT col)\`, \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\`, \`group_concat\` / MySQL \`GROUP_CONCAT\`. (PostgreSQL aur doosre statistics jodte hain jaise \`STDDEV\`, \`VARIANCE\`, \`PERCENTILE_CONT\`.)

**GROUP BY** har group ki ek row banata hai; har select kiya column grouped ya aggregated hona chahiye. **WHERE** grouping se **pehle** rows filter karta hai; **HAVING** **baad mein** groups filter karta hai, isliye aggregates use kar sakta hai: \`HAVING COUNT(*) > 1\`.

**GROUP BY vs DISTINCT**: \`SELECT DISTINCT city\` aur \`SELECT city … GROUP BY city\` same list dete hain. Sirf repeat hatane ke liye DISTINCT; har group ke counts ya totals bhi chahiye to GROUP BY.

**Duplicates dhundhna** roz ka kaam hai (ek hi email do baar registered):
1. Jo columns unique hone chahiye unse group karo aur \`COUNT(*) > 1\` wale groups rakho.
2. Poori rows dekhni hon to us result ko wapas join karo, ya window count use karo.
3. Extra hatane ke liye har group mein sabse chhoti id rakho.` },
        { code: c`SELECT department,
       COUNT(*) AS people,
       COUNT(manager_id) AS with_manager,
       COUNT(DISTINCT city) AS cities,
       SUM(salary) AS payroll,
       ROUND(AVG(salary)) AS avg_salary,
       MIN(joined_on) AS first_joined,
       group_concat(name, ', ') AS team
FROM employees
WHERE salary > 50000                 -- rows first
GROUP BY department
HAVING COUNT(*) >= 2                 -- then groups
ORDER BY payroll DESC;

SELECT DISTINCT city FROM students ORDER BY city;
SELECT city, COUNT(*) AS students FROM students GROUP BY city ORDER BY city;` },
        { code: c`-- Build a small table with duplicate sign-ups
CREATE TEMP TABLE signups (id INTEGER PRIMARY KEY, email TEXT, name TEXT);
INSERT INTO signups (email, name) VALUES
  ('asha@mail.in', 'Asha'), ('ravi@mail.in', 'Ravi'), ('ASHA@mail.in', 'Asha K'),
  ('zoya@mail.in', 'Zoya'), ('ravi@mail.in', 'Ravi again'), ('ravi@mail.in', 'R.');

-- 1. Which emails repeat? (lower() treats ASHA and asha as the same)
SELECT lower(email) AS email, COUNT(*) AS times
FROM signups GROUP BY lower(email) HAVING COUNT(*) > 1;

-- 2. The full duplicate rows
SELECT s.* FROM signups s
JOIN (SELECT lower(email) AS e FROM signups GROUP BY lower(email) HAVING COUNT(*) > 1) d ON lower(s.email) = d.e
ORDER BY lower(s.email), s.id;

-- 3. Delete extras, keeping the first sign-up of each email
DELETE FROM signups WHERE id NOT IN (SELECT MIN(id) FROM signups GROUP BY lower(email));
SELECT * FROM signups;` },
        { run: false, code: c`-- Subtotals and a grand total: MySQL WITH ROLLUP (SQL Server, PostgreSQL: GROUP BY ROLLUP(...))
SELECT department, city, SUM(salary) AS payroll
FROM employees
GROUP BY department, city WITH ROLLUP;     -- adds a subtotal row per department and a final total` },
        {
          exercise: {
            task: { en: 'Show each `city` that has **more than one** student, with the number of students as `students`, most students first.', hi: 'Har wo `city` dikhao jisme **ek se zyada** students hain, students ki ginti `students` ke saath, sabse zyada pehle.' },
            starter: 'SELECT city, COUNT(*) AS students FROM students GROUP BY city;',
            expect: 'SELECT city, COUNT(*) AS students FROM students GROUP BY city HAVING COUNT(*) > 1 ORDER BY students DESC, city;',
            solution: 'SELECT city, COUNT(*) AS students\nFROM students\nGROUP BY city\nHAVING COUNT(*) > 1\nORDER BY students DESC, city;',
          },
        },
      ],
    },
    {
      id: 'window-deep',
      title: { en: 'Window functions in depth: ranking, LAG/LEAD, running totals', hi: 'Window functions gehraai se: ranking, LAG/LEAD, running totals' },
      blocks: [
        { en: `A **window function** computes a value for each row from a group of related rows **without collapsing them** (GROUP BY collapses; windows keep every row). Syntax: \`FUNCTION() OVER (PARTITION BY … ORDER BY … frame)\`.

| Function | Gives |
|---|---|
| \`ROW_NUMBER()\` | 1, 2, 3… even for ties |
| \`RANK()\` | ties share a rank, then a gap: 1, 2, 2, 4 |
| \`DENSE_RANK()\` | ties share, no gap: 1, 2, 2, 3 |
| \`NTILE(4)\` | splits rows into 4 buckets (quartiles) |
| \`PERCENT_RANK()\`, \`CUME_DIST()\` | relative position from 0 to 1 |
| \`LAG(col, 1)\`, \`LEAD(col, 1)\` | the value from the previous / next row |
| \`FIRST_VALUE\`, \`LAST_VALUE\`, \`NTH_VALUE(col, 2)\` | a value from the start, end or nth row of the window |
| \`SUM/AVG/COUNT(…) OVER (…)\` | running totals, moving averages, group totals on each row |

- \`PARTITION BY department\` restarts the calculation for each department.
- The **frame** chooses which rows count: \`ROWS BETWEEN 2 PRECEDING AND CURRENT ROW\` is a 3-row moving window; \`ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING\` is the whole partition (needed for a correct \`LAST_VALUE\`).
- You can't filter on a window result in \`WHERE\` (windows run after it). Wrap the query in a subquery or CTE, then filter: the standard way to get the **top N per group**.

MySQL supports window functions from version 8.0.`,
          hi: `**Window function** har row ke liye judi hui rows ke group se value nikalta hai, **unhe milaye bina** (GROUP BY mila deta hai; windows har row rakhte hain). Syntax: \`FUNCTION() OVER (PARTITION BY … ORDER BY … frame)\`.

| Function | Kya deta hai |
|---|---|
| \`ROW_NUMBER()\` | 1, 2, 3… barabari mein bhi |
| \`RANK()\` | barabar wale ek rank, phir gap: 1, 2, 2, 4 |
| \`DENSE_RANK()\` | barabar wale ek rank, gap nahi: 1, 2, 2, 3 |
| \`NTILE(4)\` | rows ko 4 baalti mein baant-ta hai (quartiles) |
| \`PERCENT_RANK()\`, \`CUME_DIST()\` | 0 se 1 tak relative jagah |
| \`LAG(col, 1)\`, \`LEAD(col, 1)\` | pichhli / agli row ki value |
| \`FIRST_VALUE\`, \`LAST_VALUE\`, \`NTH_VALUE(col, 2)\` | window ke shuru, ant ya nth row ki value |
| \`SUM/AVG/COUNT(…) OVER (…)\` | running totals, moving averages, har row par group total |

- \`PARTITION BY department\` har department ke liye hisaab dobara shuru karta hai.
- **Frame** chunta hai kaunsi rows ginein: \`ROWS BETWEEN 2 PRECEDING AND CURRENT ROW\` 3 rows ki chalti window; \`ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING\` poora partition (sahi \`LAST_VALUE\` ke liye zaroori).
- \`WHERE\` mein window result par filter nahi kar sakte (windows uske baad chalte hain). Query ko subquery ya CTE mein lapeto, phir filter: **har group ke top N** nikalne ka standard tareeka.

MySQL version 8.0 se window functions support karta hai.` },
        { code: c`SELECT name, department, salary,
       ROW_NUMBER() OVER w AS row_num,
       RANK()       OVER w AS rank,
       DENSE_RANK() OVER w AS dense,
       NTILE(3)     OVER (ORDER BY salary DESC) AS band,
       SUM(salary)  OVER (PARTITION BY department) AS dept_payroll,
       ROUND(100.0 * salary / SUM(salary) OVER (PARTITION BY department), 1) AS pct_of_dept
FROM employees
WINDOW w AS (PARTITION BY department ORDER BY salary DESC)
ORDER BY department, salary DESC;` },
        { code: c`-- Day-by-day sales with previous day, change, running total and 3-order moving average
WITH daily AS (
  SELECT o.order_date AS day, SUM(o.quantity * p.price) AS sales
  FROM orders o JOIN products p ON p.id = o.product_id
  GROUP BY o.order_date
)
SELECT day, sales,
       LAG(sales) OVER (ORDER BY day) AS prev_sales,
       sales - LAG(sales) OVER (ORDER BY day) AS change,
       SUM(sales) OVER (ORDER BY day ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total,
       ROUND(AVG(sales) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)) AS moving_avg_3,
       FIRST_VALUE(day) OVER (ORDER BY sales DESC ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS best_day
FROM daily;

-- Top 2 earners in every department
SELECT department, name, salary FROM (
  SELECT department, name, salary,
         ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn
  FROM employees
) WHERE rn <= 2
ORDER BY department, salary DESC;` },
        {
          exercise: {
            task: { en: 'Show the **single top earner** of each department: `department`, `name`, `salary`, sorted by department. Use `ROW_NUMBER()`.', hi: 'Har department ka **sabse zyada kamane wala ek** dikhao: `department`, `name`, `salary`, department ke order mein. `ROW_NUMBER()` use karo.' },
            starter: 'SELECT department, name, salary FROM employees ORDER BY department;',
            expect: 'SELECT department, name, salary FROM (SELECT department, name, salary, ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn FROM employees) WHERE rn = 1 ORDER BY department;',
            solution: 'SELECT department, name, salary\nFROM (\n  SELECT department, name, salary,\n         ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn\n  FROM employees\n)\nWHERE rn = 1\nORDER BY department;',
          },
        },
      ],
    },
    {
      id: 'cte-recursive',
      title: { en: 'Common Table Expressions (WITH), including recursive', hi: 'Common Table Expressions (WITH), recursive bhi' },
      blocks: [
        { en: `A **CTE** names a subquery at the top of a statement so the main query reads like a story:

\`\`\`sql
WITH dept_stats AS (
  SELECT department, AVG(salary) AS avg_pay FROM employees GROUP BY department
)
SELECT * FROM dept_stats WHERE avg_pay > 80000;
\`\`\`

- Several CTEs are separated by commas, and later ones can use earlier ones.
- A CTE can be referenced more than once in the main query.
- CTEs work with \`SELECT\`, and in most databases with \`INSERT\`, \`UPDATE\` and \`DELETE\` too. MySQL supports them from 8.0.

**Recursive CTEs** (\`WITH RECURSIVE\`) refer to themselves. They have two parts joined by \`UNION ALL\`: an **anchor** (the starting rows) and a **recursive step** that builds the next rows from the previous ones, until it returns nothing. Uses: number and date series, organisation charts, category trees, routes in a graph. Always include a stopping condition.`,
          hi: `**CTE** statement ke upar ek subquery ko naam deta hai, taaki mukhya query kahani ki tarah padhi jaaye:

\`\`\`sql
WITH dept_stats AS (
  SELECT department, AVG(salary) AS avg_pay FROM employees GROUP BY department
)
SELECT * FROM dept_stats WHERE avg_pay > 80000;
\`\`\`

- Kai CTEs comma se alag hote hain, aur baad wale pehle walon ko use kar sakte hain.
- Mukhya query mein ek CTE ko ek se zyada baar use kar sakte ho.
- CTEs \`SELECT\` ke saath, aur zyaadatar databases mein \`INSERT\`, \`UPDATE\` aur \`DELETE\` ke saath bhi chalte hain. MySQL 8.0 se support karta hai.

**Recursive CTEs** (\`WITH RECURSIVE\`) khud ko refer karte hain. Inke do hisse \`UNION ALL\` se jude hote hain: **anchor** (shuru ki rows) aur **recursive step** jo pichhli rows se agli banata hai, jab tak kuch na lautaye. Use: number aur date series, organisation charts, category trees, graph mein raaste. Rukne ki shart hamesha rakho.` },
        { code: c`WITH
  order_totals AS (
    SELECT o.customer_id, SUM(o.quantity * p.price) AS spent
    FROM orders o JOIN products p ON p.id = o.product_id
    GROUP BY o.customer_id
  ),
  ranked AS (
    SELECT c.name, c.city, t.spent, RANK() OVER (ORDER BY t.spent DESC) AS rnk
    FROM order_totals t JOIN customers c ON c.id = t.customer_id
  )
SELECT * FROM ranked WHERE rnk <= 3;

-- Numbers 1 to 10 and a running product (factorials)
WITH RECURSIVE f(n, fact) AS (
  SELECT 1, 1
  UNION ALL
  SELECT n + 1, fact * (n + 1) FROM f WHERE n < 10
)
SELECT n, fact FROM f;

-- Every day of February 2026
WITH RECURSIVE days(d) AS (
  SELECT '2026-02-01'
  UNION ALL
  SELECT date(d, '+1 day') FROM days WHERE d < '2026-02-28'
)
SELECT COUNT(*) AS days_in_feb, MIN(d), MAX(d) FROM days;` },
        { code: c`-- The organisation chart: each employee with their level and the chain of managers above them
WITH RECURSIVE chain(id, name, manager_id, level, path) AS (
  SELECT id, name, manager_id, 1, name
  FROM employees WHERE manager_id IS NULL               -- anchor: the bosses
  UNION ALL
  SELECT e.id, e.name, e.manager_id, c.level + 1, c.path || ' → ' || e.name
  FROM employees e JOIN chain c ON e.manager_id = c.id  -- step: their reports
)
SELECT level, substr('            ', 1, (level - 1) * 4) || name AS tree, path
FROM chain
ORDER BY path;` },
        {
          exercise: {
            task: { en: 'Use a recursive CTE to list the numbers **1 to 10** with their squares (two columns: the number and its square).', hi: 'Recursive CTE se **1 se 10** tak ke numbers unke squares ke saath dikhao (do columns: number aur uska square).' },
            starter: 'SELECT 1, 1;',
            expect: 'WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM n WHERE x < 10) SELECT x, x * x FROM n;',
            solution: 'WITH RECURSIVE n(x) AS (\n  SELECT 1\n  UNION ALL\n  SELECT x + 1 FROM n WHERE x < 10\n)\nSELECT x, x * x AS square FROM n;',
          },
        },
      ],
    },
    {
      id: 'views',
      title: { en: 'Views and materialized views', hi: 'Views aur materialized views' },
      blocks: [
        { en: `A **view** is a saved query that behaves like a table: \`CREATE VIEW name AS SELECT …\`. Query it with \`SELECT * FROM name\`. It stores **no data**; it runs its query each time, so it is always up to date.

Why use views:
- **Reuse**: write a tricky join once, use it everywhere.
- **Simplicity**: give analysts a clean "table" instead of five joins.
- **Security**: show only some columns (no salaries, no passwords) and grant access to the view instead of the table.

Changing views: \`DROP VIEW IF EXISTS name\`; MySQL also has \`CREATE OR REPLACE VIEW\` and \`ALTER VIEW\`. Simple views (one table, no grouping) are **updatable** in MySQL: \`UPDATE\` through them changes the base table. SQLite views are read-only unless you add \`INSTEAD OF\` triggers.

A **materialized view** stores the result physically, like a cached table, so reading it is fast, but it must be **refreshed** when the data changes. PostgreSQL (\`CREATE MATERIALIZED VIEW … ; REFRESH MATERIALIZED VIEW …\`), Oracle and SQL Server (indexed views) have them. MySQL and SQLite don't, so people build a summary table and refresh it on a schedule.`,
          hi: `**View** ek saved query hai jo table ki tarah bartav karti hai: \`CREATE VIEW name AS SELECT …\`. Use \`SELECT * FROM name\` se query karo. Ye **koi data nahi** rakhta; har baar apni query chalata hai, isliye hamesha taaza rehta hai.

Views kyun:
- **Dobara use**: mushkil join ek baar likho, har jagah use karo.
- **Saralta**: analysts ko paanch joins ki jagah ek saaf "table" do.
- **Security**: sirf kuch columns dikhao (salary nahi, password nahi) aur table ki jagah view ka access do.

Views badalna: \`DROP VIEW IF EXISTS name\`; MySQL mein \`CREATE OR REPLACE VIEW\` aur \`ALTER VIEW\` bhi. Saade views (ek table, grouping nahi) MySQL mein **updatable** hain: unke through \`UPDATE\` base table badalta hai. SQLite views read-only hain jab tak \`INSTEAD OF\` triggers na jodo.

**Materialized view** result ko sach mein store karta hai, cached table ki tarah, isliye padhna tez hai, lekin data badalne par **refresh** karna padta hai. PostgreSQL (\`CREATE MATERIALIZED VIEW … ; REFRESH MATERIALIZED VIEW …\`), Oracle aur SQL Server (indexed views) mein hote hain. MySQL aur SQLite mein nahi, isliye log summary table banate hain aur schedule par refresh karte hain.` },
        { code: c`CREATE VIEW enrolment_report AS
SELECT s.name AS student, s.city, c.title AS course, c.fee, e.enrolled_on
FROM enrollments e
JOIN students s ON s.id = e.student_id
JOIN courses c  ON c.id = e.course_id;

-- Use it like a table
SELECT course, COUNT(*) AS students, SUM(fee) AS revenue
FROM enrolment_report
GROUP BY course
ORDER BY revenue DESC;

-- A "public" view that hides salaries
CREATE VIEW staff_directory AS SELECT name, department, city FROM employees;
SELECT * FROM staff_directory WHERE department = 'Engineering';

-- Views always show current data
INSERT INTO enrollments VALUES (10, 2, '2026-06-01');
SELECT student, course FROM enrolment_report WHERE student LIKE 'Ishita%';` },
        { code: c`-- "Materialized" by hand: store a summary table, refresh when needed
CREATE TABLE dept_summary AS
SELECT department, COUNT(*) AS people, SUM(salary) AS payroll FROM employees GROUP BY department;

UPDATE employees SET salary = salary + 10000 WHERE department = 'HR';
SELECT department, payroll FROM dept_summary WHERE department = 'HR';       -- stale!

DELETE FROM dept_summary;                                                   -- refresh
INSERT INTO dept_summary SELECT department, COUNT(*), SUM(salary) FROM employees GROUP BY department;
SELECT department, payroll FROM dept_summary WHERE department = 'HR';       -- fresh` },
        { run: false, code: c`-- MySQL
CREATE OR REPLACE VIEW staff_directory AS SELECT id, name, department, city FROM employees;
UPDATE staff_directory SET city = 'Noida' WHERE id = 6;     -- updatable view: changes employees
DROP VIEW staff_directory;

-- PostgreSQL materialized view
CREATE MATERIALIZED VIEW monthly_sales AS
SELECT date_trunc('month', order_date) AS month, SUM(total) AS sales FROM orders GROUP BY 1;
REFRESH MATERIALIZED VIEW monthly_sales;` },
        {
          exercise: {
            task: { en: 'Create a view `top_students` with the `name` and `marks` of students who scored **90 or more**. Then select everything from the view, highest marks first.', hi: '`top_students` naam ka view banao jisme **90 ya zyada** laane wale students ka `name` aur `marks` ho. Phir view se sab select karo, sabse zyada marks pehle.' },
            starter: 'SELECT name, marks FROM students ORDER BY marks DESC;',
            expect: 'CREATE VIEW top_students AS SELECT name, marks FROM students WHERE marks >= 90; SELECT * FROM top_students ORDER BY marks DESC;',
            solution: 'CREATE VIEW top_students AS\nSELECT name, marks FROM students WHERE marks >= 90;\n\nSELECT * FROM top_students ORDER BY marks DESC;',
          },
        },
      ],
    },
  ],
};

export const sqlDesign = {
  title: { en: 'Changing data and designing tables', hi: 'Data badalna aur tables design karna' },
  lessons: [
    {
      id: 'dml-deep',
      title: { en: 'INSERT, UPDATE, DELETE in depth: upsert, merge, returning', hi: 'INSERT, UPDATE, DELETE gehraai se: upsert, merge, returning' },
      blocks: [
        { en: `**INSERT**
- Name the columns: \`INSERT INTO t (a, b) VALUES (1, 'x');\` (safer than relying on column order).
- Several rows at once: \`VALUES (1, 'x'), (2, 'y'), (3, 'z')\`: much faster than separate inserts.
- Copy from a query: \`INSERT INTO archive SELECT … FROM orders WHERE …;\`
- Skip rows that would break a unique key: SQLite \`INSERT OR IGNORE\`, MySQL \`INSERT IGNORE\`.

**UPSERT** (insert, or update if it already exists):
- SQLite and PostgreSQL: \`INSERT … ON CONFLICT (email) DO UPDATE SET visits = visits + 1\` (\`excluded.col\` is the value you tried to insert) or \`DO NOTHING\`.
- MySQL: \`INSERT … ON DUPLICATE KEY UPDATE visits = visits + 1\`.
- \`REPLACE INTO\` (SQLite, MySQL) deletes the old row and inserts a new one; careful, other columns are lost.

**UPDATE / DELETE**: always write the \`WHERE\` first. Without it every row changes. Values can come from expressions or subqueries; \`UPDATE … FROM\` (SQLite, PostgreSQL) or MySQL's \`UPDATE a JOIN b …\` update using another table.

**RETURNING** (SQLite, PostgreSQL) gives back the rows you just inserted, updated or deleted, such as the new ids.

**TRUNCATE TABLE t** (MySQL, PostgreSQL, SQL Server) empties a table instantly. SQLite uses \`DELETE FROM t\`. **MERGE** (SQL Server, Oracle, PostgreSQL 15+) inserts, updates and deletes in one statement by comparing a source with a target.`,
          hi: `**INSERT**
- Columns ka naam likho: \`INSERT INTO t (a, b) VALUES (1, 'x');\` (column order par bharose se surakshit).
- Ek saath kai rows: \`VALUES (1, 'x'), (2, 'y'), (3, 'z')\`: alag-alag inserts se bahut tez.
- Query se copy: \`INSERT INTO archive SELECT … FROM orders WHERE …;\`
- Unique key todne wali rows chhodo: SQLite \`INSERT OR IGNORE\`, MySQL \`INSERT IGNORE\`.

**UPSERT** (daalo, ya pehle se ho to update karo):
- SQLite aur PostgreSQL: \`INSERT … ON CONFLICT (email) DO UPDATE SET visits = visits + 1\` (\`excluded.col\` wo value hai jo daalne ki koshish ki) ya \`DO NOTHING\`.
- MySQL: \`INSERT … ON DUPLICATE KEY UPDATE visits = visits + 1\`.
- \`REPLACE INTO\` (SQLite, MySQL) purani row hata kar nayi daalta hai; dhyaan do, baaki columns kho jaate hain.

**UPDATE / DELETE**: \`WHERE\` hamesha pehle likho. Uske bina har row badal jaati hai. Values expressions ya subqueries se aa sakti hain; \`UPDATE … FROM\` (SQLite, PostgreSQL) ya MySQL ka \`UPDATE a JOIN b …\` doosri table se update karte hain.

**RETURNING** (SQLite, PostgreSQL) abhi daali, badli ya hatayi rows wapas deta hai, jaise nayi ids.

**TRUNCATE TABLE t** (MySQL, PostgreSQL, SQL Server) table ko turant khaali karta hai. SQLite \`DELETE FROM t\` use karta hai. **MERGE** (SQL Server, Oracle, PostgreSQL 15+) source ko target se compare karke ek statement mein insert, update aur delete karta hai.` },
        { code: c`-- Multi-row insert with named columns, and RETURNING the new ids
INSERT INTO products (name, category, price, stock) VALUES
  ('Sticky notes', 'Stationery', 45, 200),
  ('Webcam', 'Electronics', 1899, 12)
RETURNING id, name;

-- Copy rows from a query
CREATE TABLE big_orders (order_id INTEGER, customer TEXT, amount INTEGER);
INSERT INTO big_orders
SELECT o.id, c.name, o.quantity * p.price
FROM orders o JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id
WHERE o.quantity * p.price >= 1000;
SELECT * FROM big_orders;

-- UPSERT: count page visits per email
CREATE TABLE visits (email TEXT PRIMARY KEY, count INTEGER, last_seen TEXT);
INSERT INTO visits VALUES ('asha@mail.in', 1, '2026-01-01');
INSERT INTO visits VALUES ('asha@mail.in', 1, '2026-01-05')
  ON CONFLICT (email) DO UPDATE SET count = count + 1, last_seen = excluded.last_seen;
INSERT INTO visits VALUES ('ravi@mail.in', 1, '2026-01-06') ON CONFLICT DO NOTHING;
INSERT OR IGNORE INTO visits VALUES ('ravi@mail.in', 99, 'ignored');
SELECT * FROM visits;` },
        { code: c`-- UPDATE with an expression, a subquery, and UPDATE ... FROM
UPDATE products SET stock = stock - 2 WHERE id = 1 RETURNING name, stock;

UPDATE employees
SET salary = salary + 5000
WHERE salary < (SELECT AVG(salary) FROM employees) AND department = 'Sales';

CREATE TABLE price_changes (product_id INTEGER, new_price INTEGER);
INSERT INTO price_changes VALUES (3, 899), (4, 649);
UPDATE products SET price = pc.new_price
FROM price_changes pc WHERE pc.product_id = products.id;

-- DELETE with a subquery
DELETE FROM orders WHERE customer_id IN (SELECT id FROM customers WHERE city = 'Kochi');

SELECT id, name, price, stock FROM products WHERE id IN (1, 3, 4);
SELECT COUNT(*) AS orders_left FROM orders;` },
        { run: false, code: c`-- MySQL
INSERT IGNORE INTO visits (email, count) VALUES ('asha@mail.in', 1);
INSERT INTO visits (email, count) VALUES ('asha@mail.in', 1)
  ON DUPLICATE KEY UPDATE count = count + 1;
UPDATE products p JOIN price_changes pc ON pc.product_id = p.id SET p.price = pc.new_price;
DELETE o FROM orders o JOIN customers c ON c.id = o.customer_id WHERE c.city = 'Kochi';
TRUNCATE TABLE logs;                     -- fast, resets AUTO_INCREMENT

-- SQL Server / Oracle / PostgreSQL 15+: MERGE
MERGE INTO products AS t
USING price_changes AS s ON t.id = s.product_id
WHEN MATCHED THEN UPDATE SET price = s.new_price
WHEN NOT MATCHED THEN INSERT (id, price) VALUES (s.product_id, s.new_price);` },
        {
          exercise: {
            task: { en: 'Raise the price of every **Electronics** product by 10% (round to a whole number), then show the `name` and `price` of the Electronics products in `id` order.', hi: 'Har **Electronics** product ki keemat 10% badhao (poore number tak round), phir Electronics products ka `name` aur `price` `id` ke order mein dikhao.' },
            starter: "SELECT name, price FROM products WHERE category = 'Electronics' ORDER BY id;",
            expect: "UPDATE products SET price = ROUND(price * 1.1) WHERE category = 'Electronics'; SELECT name, price FROM products WHERE category = 'Electronics' ORDER BY id;",
            solution: "UPDATE products\nSET price = ROUND(price * 1.1)\nWHERE category = 'Electronics';\n\nSELECT name, price FROM products\nWHERE category = 'Electronics'\nORDER BY id;",
          },
        },
      ],
    },
    {
      id: 'ddl-alter-temp',
      title: { en: 'Databases, ALTER TABLE, DROP, TRUNCATE and temporary tables', hi: 'Databases, ALTER TABLE, DROP, TRUNCATE aur temporary tables' },
      blocks: [
        { en: `**Databases**: a server holds many databases (also called schemas). In MySQL: \`CREATE DATABASE shop;\`, \`USE shop;\`, \`SHOW DATABASES;\`, \`DROP DATABASE shop;\` (deletes everything in it!). SQLite keeps one database per file; \`ATTACH 'other.db' AS other\` opens a second one.

**Creating tables**
- \`CREATE TABLE IF NOT EXISTS …\` doesn't fail when it already exists.
- \`CREATE TABLE copy AS SELECT …\` creates and fills a table from a query (no keys or constraints are copied).
- Generated columns compute themselves: \`total INTEGER GENERATED ALWAYS AS (qty * price)\`.

**Changing tables** with \`ALTER TABLE\`:
- \`ADD COLUMN phone TEXT\`, \`RENAME COLUMN a TO b\`, \`RENAME TO new_name\`, \`DROP COLUMN phone\`.
- MySQL can also change a column's type: \`MODIFY COLUMN name VARCHAR(200) NOT NULL\` or \`CHANGE old new INT\`. SQLite can't; you rebuild the table.

**Removing**: \`DROP TABLE IF EXISTS t\` deletes the table and its data. \`TRUNCATE TABLE t\` (MySQL) or \`DELETE FROM t\` (SQLite) keeps the table but removes all rows.

**Temporary tables** (\`CREATE TEMP TABLE\` / MySQL \`CREATE TEMPORARY TABLE\`) exist only for your connection and disappear when it closes: perfect for intermediate results in a long report.`,
          hi: `**Databases**: ek server mein kai databases hote hain (schemas bhi kehte hain). MySQL mein: \`CREATE DATABASE shop;\`, \`USE shop;\`, \`SHOW DATABASES;\`, \`DROP DATABASE shop;\` (andar ka sab mita deta hai!). SQLite har file mein ek database rakhta hai; \`ATTACH 'other.db' AS other\` doosra kholta hai.

**Tables banana**
- \`CREATE TABLE IF NOT EXISTS …\` pehle se ho to fail nahi hota.
- \`CREATE TABLE copy AS SELECT …\` query se table banata aur bharta hai (keys ya constraints copy nahi hote).
- Generated columns khud hisaab lagate hain: \`total INTEGER GENERATED ALWAYS AS (qty * price)\`.

**Tables badalna** \`ALTER TABLE\` se:
- \`ADD COLUMN phone TEXT\`, \`RENAME COLUMN a TO b\`, \`RENAME TO new_name\`, \`DROP COLUMN phone\`.
- MySQL column ka type bhi badal sakta hai: \`MODIFY COLUMN name VARCHAR(200) NOT NULL\` ya \`CHANGE old new INT\`. SQLite nahi; table dobara banate ho.

**Hatana**: \`DROP TABLE IF EXISTS t\` table aur data dono mitata hai. \`TRUNCATE TABLE t\` (MySQL) ya \`DELETE FROM t\` (SQLite) table rakhta hai lekin saari rows hatata hai.

**Temporary tables** (\`CREATE TEMP TABLE\` / MySQL \`CREATE TEMPORARY TABLE\`) sirf aapke connection ke liye hoti hain aur band hote hi gayab: lambi report ke beech ke results ke liye perfect.` },
        { code: c`CREATE TABLE IF NOT EXISTS notes (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  body TEXT
);
CREATE TABLE IF NOT EXISTS notes (id INTEGER);          -- no error, nothing happens

ALTER TABLE notes ADD COLUMN created_on TEXT DEFAULT (date('now'));
ALTER TABLE notes RENAME COLUMN body TO content;
INSERT INTO notes (title, content) VALUES ('Shopping', 'milk, eggs'), ('Ideas', 'build a quiz app');
ALTER TABLE notes ADD COLUMN pinned INTEGER DEFAULT 0;
ALTER TABLE notes DROP COLUMN created_on;
ALTER TABLE notes RENAME TO my_notes;
SELECT * FROM my_notes;

-- A copy made from a query, and a generated column
CREATE TABLE engineering AS SELECT id, name, salary FROM employees WHERE department = 'Engineering';
CREATE TABLE cart (item TEXT, qty INTEGER, price INTEGER, total INTEGER GENERATED ALWAYS AS (qty * price));
INSERT INTO cart (item, qty, price) VALUES ('pen', 3, 20), ('bag', 1, 899);
SELECT * FROM cart;

-- Temporary table for a two-step report
CREATE TEMP TABLE spend AS
SELECT customer_id, SUM(quantity * price) AS total FROM orders JOIN products ON products.id = orders.product_id GROUP BY customer_id;
SELECT c.name, s.total FROM spend s JOIN customers c ON c.id = s.customer_id ORDER BY s.total DESC;

DROP TABLE IF EXISTS engineering;
DELETE FROM cart;                                          -- SQLite's TRUNCATE
SELECT COUNT(*) AS rows_in_cart FROM cart;` },
        { run: false, code: c`-- MySQL
CREATE DATABASE IF NOT EXISTS shop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE shop;
SHOW DATABASES;
SHOW TABLES;
DESCRIBE products;                                    -- columns and types
ALTER TABLE products MODIFY COLUMN name VARCHAR(200) NOT NULL;
ALTER TABLE products CHANGE COLUMN stock quantity_in_stock INT UNSIGNED DEFAULT 0;
ALTER TABLE products ADD COLUMN sku VARCHAR(20) AFTER name;
CREATE TEMPORARY TABLE tmp_report AS SELECT * FROM orders WHERE order_date >= '2026-01-01';
TRUNCATE TABLE tmp_report;
DROP TABLE IF EXISTS tmp_report;
DROP DATABASE IF EXISTS old_shop;                     -- careful: deletes every table in it` },
        {
          exercise: {
            task: { en: 'Create a table `tasks` with `id INTEGER PRIMARY KEY` and `title TEXT NOT NULL`. Then add a column `done INTEGER DEFAULT 0` with ALTER TABLE, insert the tasks `Read` and `Code`, and select everything.', hi: '`id INTEGER PRIMARY KEY` aur `title TEXT NOT NULL` wali table `tasks` banao. Phir ALTER TABLE se column `done INTEGER DEFAULT 0` jodo, tasks `Read` aur `Code` daalo, aur sab select karo.' },
            starter: 'CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT NOT NULL);\n',
            expect: "CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT NOT NULL); ALTER TABLE tasks ADD COLUMN done INTEGER DEFAULT 0; INSERT INTO tasks (title) VALUES ('Read'), ('Code'); SELECT * FROM tasks;",
            solution: "CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT NOT NULL);\nALTER TABLE tasks ADD COLUMN done INTEGER DEFAULT 0;\nINSERT INTO tasks (title) VALUES ('Read'), ('Code');\nSELECT * FROM tasks;",
          },
        },
      ],
    },
    {
      id: 'keys-constraints-design',
      title: { en: 'Keys, constraints, sequences and table design', hi: 'Keys, constraints, sequences aur table design' },
      blocks: [
        { en: `**Constraints** make the database reject bad data:

| Constraint | Guarantees |
|---|---|
| \`PRIMARY KEY\` | each row has a unique, non-NULL identifier (one per table; can span columns: \`PRIMARY KEY (student_id, course_id)\`) |
| \`NOT NULL\` | a value is required |
| \`UNIQUE\` | no two rows share the value (emails, usernames) |
| \`CHECK (price >= 0)\` | a rule every row must pass |
| \`DEFAULT 0\` | the value used when none is given |
| \`FOREIGN KEY (customer_id) REFERENCES customers(id)\` | the referenced row must exist |

**Foreign key actions** decide what happens to child rows when a parent is deleted or its key changes: \`ON DELETE CASCADE\` (delete the children too), \`SET NULL\`, \`RESTRICT\`/\`NO ACTION\` (refuse). In SQLite, foreign keys are enforced only after \`PRAGMA foreign_keys = ON;\`. MySQL enforces them with the InnoDB engine.

**Auto-numbering ids**: SQLite gives \`INTEGER PRIMARY KEY\` the next number automatically (add \`AUTOINCREMENT\` to never reuse numbers), MySQL uses \`AUTO_INCREMENT\`, SQL Server \`IDENTITY(1,1)\`, PostgreSQL \`GENERATED ALWAYS AS IDENTITY\` (or \`SERIAL\`). PostgreSQL, Oracle and SQL Server also have stand-alone **sequences**: \`CREATE SEQUENCE invoice_no START 1000; SELECT nextval('invoice_no');\`.`,
          hi: `**Constraints** database ko kharab data thukraane dete hain:

| Constraint | Kya pakka karta hai |
|---|---|
| \`PRIMARY KEY\` | har row ki unique, non-NULL pehchaan (table mein ek; kai columns ki bhi ho sakti hai: \`PRIMARY KEY (student_id, course_id)\`) |
| \`NOT NULL\` | value zaroori |
| \`UNIQUE\` | do rows ki same value nahi (emails, usernames) |
| \`CHECK (price >= 0)\` | ek niyam jo har row maane |
| \`DEFAULT 0\` | value na di jaaye to ye |
| \`FOREIGN KEY (customer_id) REFERENCES customers(id)\` | jis row ko refer kiya wo honi chahiye |

**Foreign key actions** tay karte hain ki parent hatne ya uski key badalne par child rows ka kya ho: \`ON DELETE CASCADE\` (bachche bhi hatao), \`SET NULL\`, \`RESTRICT\`/\`NO ACTION\` (mana karo). SQLite mein foreign keys sirf \`PRAGMA foreign_keys = ON;\` ke baad lagti hain. MySQL InnoDB engine ke saath inhe lagata hai.

**Apne aap number wali ids**: SQLite \`INTEGER PRIMARY KEY\` ko agla number khud deta hai (numbers kabhi dobara na lene ke liye \`AUTOINCREMENT\` jodo), MySQL \`AUTO_INCREMENT\`, SQL Server \`IDENTITY(1,1)\`, PostgreSQL \`GENERATED ALWAYS AS IDENTITY\` (ya \`SERIAL\`). PostgreSQL, Oracle aur SQL Server mein alag **sequences** bhi hain: \`CREATE SEQUENCE invoice_no START 1000; SELECT nextval('invoice_no');\`.` },
        { code: c`PRAGMA foreign_keys = ON;

CREATE TABLE authors (
  id    INTEGER PRIMARY KEY AUTOINCREMENT,
  name  TEXT NOT NULL,
  email TEXT UNIQUE
);
CREATE TABLE books (
  id        INTEGER PRIMARY KEY,
  author_id INTEGER NOT NULL REFERENCES authors(id) ON DELETE CASCADE,
  title     TEXT NOT NULL,
  price     INTEGER NOT NULL CHECK (price >= 0),
  language  TEXT DEFAULT 'English'
);
INSERT INTO authors (name, email) VALUES ('R. K. Narayan', 'rkn@books.in'), ('Ruskin Bond', 'rb@books.in');
INSERT INTO books (author_id, title, price) VALUES (1, 'Malgudi Days', 250), (1, 'Swami and Friends', 199), (2, 'The Blue Umbrella', 150);
INSERT OR IGNORE INTO authors (name, email) VALUES ('Copy', 'rb@books.in');    -- UNIQUE: silently skipped

SELECT a.name, b.title, b.price, b.language FROM books b JOIN authors a ON a.id = b.author_id;

DELETE FROM authors WHERE id = 1;                  -- CASCADE removes Narayan's books
SELECT COUNT(*) AS books_left FROM books;
PRAGMA foreign_key_list(books);` },
        { en: `**Designing tables**
- **One-to-many**: one customer has many orders, so \`orders.customer_id\` points to \`customers.id\`. The "many" side holds the foreign key.
- **Many-to-many**: a student takes many courses and a course has many students. Use a **junction table** (\`enrollments\`) holding both ids, often with a composite primary key.
- **One-to-one**: rare; split rarely used or sensitive columns into a second table sharing the same primary key.

**Normalisation** removes repetition so data can't contradict itself:
- **1NF**: one value per cell (no "maths, science" lists in one column), and a key for every row.
- **2NF**: every column depends on the **whole** key (in \`enrollments\`, the course fee belongs in \`courses\`, not with each enrolment).
- **3NF**: columns depend only on the key, not on other non-key columns (a customer's city name shouldn't be stored again with every order).

Reporting databases sometimes **denormalise** on purpose for speed. Name tables and columns clearly and consistently (\`snake_case\`, \`customer_id\`), and pick precise types.`,
          hi: `**Tables design karna**
- **One-to-many**: ek customer ke kai orders, isliye \`orders.customer_id\` \`customers.id\` ki taraf ishara karta hai. "Many" wali taraf foreign key rakhti hai.
- **Many-to-many**: ek student kai courses leta hai aur ek course mein kai students. Dono ids rakhne wali **junction table** (\`enrollments\`) use karo, aksar composite primary key ke saath.
- **One-to-one**: kam; kam use hone wale ya sensitive columns ko same primary key wali doosri table mein rakho.

**Normalisation** dohraav hatata hai taaki data khud se na takraye:
- **1NF**: har cell mein ek value (ek column mein "maths, science" jaisi list nahi), aur har row ki key.
- **2NF**: har column **poori** key par nirbhar ho (\`enrollments\` mein course fee \`courses\` mein jaaye, har enrolment ke saath nahi).
- **3NF**: columns sirf key par nirbhar hon, doosre non-key columns par nahi (customer ki city har order ke saath dobara na rakho).

Reporting databases kabhi-kabhi speed ke liye jaan-boojh kar **denormalise** karte hain. Tables aur columns ke naam saaf aur ek jaise rakho (\`snake_case\`, \`customer_id\`), aur sateek types chuno.` },
        { code: c`-- A many-to-many design: tags on blog posts
CREATE TABLE posts (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE tags  (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);
CREATE TABLE post_tags (
  post_id INTEGER REFERENCES posts(id),
  tag_id  INTEGER REFERENCES tags(id),
  PRIMARY KEY (post_id, tag_id)               -- a post can't get the same tag twice
);
INSERT INTO posts VALUES (1, 'Learn SQL joins'), (2, 'CSS Grid in 10 minutes');
INSERT INTO tags  VALUES (1, 'sql'), (2, 'beginner'), (3, 'css');
INSERT INTO post_tags VALUES (1, 1), (1, 2), (2, 3), (2, 2);

SELECT p.title, group_concat(t.name, ', ') AS tags
FROM posts p JOIN post_tags pt ON pt.post_id = p.id JOIN tags t ON t.id = pt.tag_id
GROUP BY p.id;` },
        { run: false, code: c`-- MySQL
CREATE TABLE customers (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE = InnoDB;
CREATE TABLE orders (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  customer_id INT UNSIGNED NOT NULL,
  amount DECIMAL(10, 2) NOT NULL CHECK (amount > 0),
  CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id) REFERENCES customers(id)
    ON DELETE RESTRICT ON UPDATE CASCADE
);
ALTER TABLE orders AUTO_INCREMENT = 1000;          -- next id will be 1000
SELECT LAST_INSERT_ID();                           -- id of the row you just inserted

-- PostgreSQL
CREATE SEQUENCE invoice_no START 1000;
SELECT nextval('invoice_no'), currval('invoice_no');
CREATE TABLE invoices (id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, total NUMERIC(10, 2));

-- SQL Server
CREATE TABLE invoices (id INT IDENTITY(1, 1) PRIMARY KEY, total DECIMAL(10, 2));` },
        {
          exercise: {
            task: { en: 'Turn on foreign keys. Create `teams` (`id INTEGER PRIMARY KEY`, `name TEXT`) and `players` (`id INTEGER PRIMARY KEY`, `team_id` referencing `teams(id)` **ON DELETE CASCADE**, `name TEXT`). Add 2 teams and 3 players (2 in team 1), delete team 1, then `SELECT COUNT(*) FROM players`.', hi: 'Foreign keys chalu karo. `teams` (`id INTEGER PRIMARY KEY`, `name TEXT`) aur `players` (`id INTEGER PRIMARY KEY`, `teams(id)` ko refer karta `team_id` **ON DELETE CASCADE** ke saath, `name TEXT`) banao. 2 teams aur 3 players daalo (2 team 1 mein), team 1 hatao, phir `SELECT COUNT(*) FROM players`.' },
            starter: 'CREATE TABLE teams (id INTEGER PRIMARY KEY, name TEXT);\n',
            expect: "PRAGMA foreign_keys = ON; CREATE TABLE teams (id INTEGER PRIMARY KEY, name TEXT); CREATE TABLE players (id INTEGER PRIMARY KEY, team_id INTEGER REFERENCES teams(id) ON DELETE CASCADE, name TEXT); INSERT INTO teams VALUES (1, 'Lions'), (2, 'Tigers'); INSERT INTO players (team_id, name) VALUES (1, 'A'), (1, 'B'), (2, 'C'); DELETE FROM teams WHERE id = 1; SELECT COUNT(*) FROM players;",
            solution: "PRAGMA foreign_keys = ON;\nCREATE TABLE teams (id INTEGER PRIMARY KEY, name TEXT);\nCREATE TABLE players (\n  id INTEGER PRIMARY KEY,\n  team_id INTEGER REFERENCES teams(id) ON DELETE CASCADE,\n  name TEXT\n);\nINSERT INTO teams VALUES (1, 'Lions'), (2, 'Tigers');\nINSERT INTO players (team_id, name) VALUES (1, 'Asha'), (1, 'Ravi'), (2, 'Zoya');\nDELETE FROM teams WHERE id = 1;\nSELECT COUNT(*) FROM players;",
          },
        },
      ],
    },
  ],
};
