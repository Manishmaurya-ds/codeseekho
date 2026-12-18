// SQL › Subqueries and CTEs › Recursive CTEs: series, calendars and hierarchies. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('cte-recursive', 'Recursive CTEs: series, calendars and hierarchies', 'Recursive CTEs: series, calendars aur hierarchies',
  p(`A **recursive CTE** is a CTE that **refers to itself**. It starts from one or more rows and keeps adding new rows built from the previous ones, until no new rows appear. That lets plain SQL do things that otherwise need a loop in Python:

- **Generate a series**: numbers 1 to 100, every date in March, every month of the year. Very useful to fill **gaps** in reports (days with 0 logins still show up).
- **Walk a hierarchy**: an org chart (employee → manager → manager's manager), category trees, folder structures, comment threads, bill of materials.
- **Iterative calculations**: running interest, factorials, Fibonacci, splitting a comma-separated text into rows.`,
    `**Recursive CTE** aisa CTE hai jo **khud ko refer** karta hai. Ye ek ya zyada rows se shuru hota hai aur pichhli rows se nayi rows banata jaata hai, jab tak nayi rows aana band na ho. Isse saada SQL wo kaam kar sakta hai jiske liye warna Python mein loop chahiye:

- **Series banao**: 1 se 100 tak numbers, March ki har date, saal ka har mahina. Reports mein **khaali jagah** bharne mein bahut kaam ka (0 logins wale din bhi dikhte hain).
- **Hierarchy par chalo**: org chart (employee → manager → manager ka manager), category trees, folder structures, comment threads, bill of materials.
- **Iterative calculations**: chalta byaaj, factorials, Fibonacci, comma-separated text ko rows mein todna.`),

  h('How a recursive CTE works', 'Recursive CTE kaise kaam karta hai'),
  p(`\`\`\`sql
WITH RECURSIVE n(x) AS (
  SELECT 1                 -- 1. anchor: the starting row(s)
  UNION ALL
  SELECT x + 1 FROM n      -- 2. recursive part: new rows from the previous ones
  WHERE x < 5              -- 3. stop condition
)
SELECT x FROM n;
\`\`\`

1. The **anchor** query runs once and gives the first rows (x = 1).
2. The **recursive part** runs on the rows produced in the previous round (x = 1 → 2, then 2 → 3, …).
3. It stops when the recursive part returns **no rows** (when x reaches 5, \`WHERE x < 5\` is false).

Always include a **stop condition**; without it the query runs until it hits a database limit. \`UNION ALL\` keeps every row; \`UNION\` would remove duplicates, which also stops cycles. MySQL 8+, PostgreSQL and SQLite write \`WITH RECURSIVE\`; SQL Server and Oracle write just \`WITH\`.`,
    `\`\`\`sql
WITH RECURSIVE n(x) AS (
  SELECT 1                 -- 1. anchor: shuru ki row(s)
  UNION ALL
  SELECT x + 1 FROM n      -- 2. recursive hissa: pichhli rows se nayi rows
  WHERE x < 5              -- 3. rukne ki condition
)
SELECT x FROM n;
\`\`\`

1. **Anchor** query ek baar chalti hai aur pehli rows deti hai (x = 1).
2. **Recursive hissa** pichhle round mein bani rows par chalta hai (x = 1 → 2, phir 2 → 3, …).
3. Ye tab rukta hai jab recursive hissa **koi row** nahi lautata (x 5 par pahunche to \`WHERE x < 5\` false).

Hamesha **rukne ki condition** rakho; uske bina query database ki seema tak chalti rehti hai. \`UNION ALL\` har row rakhta hai; \`UNION\` duplicates hatata hai, jo cycles ko bhi rokta hai. MySQL 8+, PostgreSQL aur SQLite \`WITH RECURSIVE\` likhte hain; SQL Server aur Oracle sirf \`WITH\`.`),
  ex('Numbers 1 to 5', '1 se 5 tak numbers', c`WITH RECURSIVE n(x) AS (
  SELECT 1
  UNION ALL
  SELECT x + 1 FROM n WHERE x < 5
)
SELECT x FROM n;`, 5,
    `- Round 0: anchor gives 1. Round 1: from 1 make 2. … Round 4: from 4 make 5. Round 5: \`5 < 5\` is false → no new rows → stop. **5 rows**.`,
    `- Round 0: anchor 1 deta hai. Round 1: 1 se 2. … Round 4: 4 se 5. Round 5: \`5 < 5\` false → nayi rows nahi → stop. **5 rows**.`),
  ex('Multiplication table of 7', '7 ka pahada', c`WITH RECURSIVE n(i) AS (
  SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 10
)
SELECT '7 x ' || i || ' = ' || (7 * i) AS line
FROM n;`, 10,
    `- The series 1–10 is generated, then the final SELECT formats each line: '7 x 1 = 7' … '7 x 10 = 70'.`,
    `- 1–10 ki series banti hai, phir final SELECT har line format karta hai: '7 x 1 = 7' … '7 x 10 = 70'.`),

  h('Calendars: filling the gaps', 'Calendars: khaali jagah bharna'),
  p(`Grouping by date shows only days that **have** rows. A day with no logins simply disappears from \`SELECT login_date, COUNT(*) … GROUP BY login_date\`, so a chart would skip it and look wrong. Generate **every** date with a recursive CTE, then **LEFT JOIN** the data to it: missing days get a count of 0.`,
    `Date se grouping sirf wo din dikhati hai jinki rows **hain**. Bina logins wala din \`SELECT login_date, COUNT(*) … GROUP BY login_date\` se bas gayab ho jaata hai, isliye chart use chhod deta aur galat dikhta. Recursive CTE se **har** date banao, phir data ko us par **LEFT JOIN** karo: missing dinon ki ginti 0 aati hai.`),
  ex('Active users per day, including empty days', 'Har din active users, khaali din samet', c`WITH RECURSIVE days(day) AS (
  SELECT '2026-03-01'
  UNION ALL
  SELECT date(day, '+1 day') FROM days WHERE day < '2026-03-08'
)
SELECT d.day, COUNT(DISTINCT l.user_id) AS active_users
FROM days d
LEFT JOIN logins l ON l.login_date = d.day
GROUP BY d.day
ORDER BY d.day;`, 8,
    `- 1 to 8 March, **8 rows**. 7 March had **no** logins and shows 0; a plain GROUP BY on logins would have skipped it.
- Daily active users (DAU) dashboards are built exactly like this.`,
    `- 1 se 8 March, **8 rows**. 7 March ko **koi** login nahi tha aur 0 dikhta hai; logins par saada GROUP BY use chhod deta.
- Daily active users (DAU) dashboards bilkul aise hi bante hain.`),
  ex('Units ordered per month, January to June', 'Har mahine order hue units, January se June', c`WITH RECURSIVE months(m) AS (
  SELECT '2026-01-01'
  UNION ALL
  SELECT date(m, '+1 month') FROM months WHERE m < '2026-06-01'
)
SELECT strftime('%Y-%m', mo.m) AS month,
       COALESCE(SUM(o.quantity), 0) AS units
FROM months mo
LEFT JOIN orders o ON strftime('%Y-%m', o.order_date) = strftime('%Y-%m', mo.m)
GROUP BY month
ORDER BY month;`, 6,
    `- June had no orders, but it still appears with 0 units. January 13, February 3, March 7, April 4, May 3, June 0.`,
    `- June mein orders nahi the, phir bhi 0 units ke saath aata hai. January 13, February 3, March 7, April 4, May 3, June 0.`),

  h('Walking a hierarchy', 'Hierarchy par chalna'),
  p(`For a tree stored as "each row points to its parent" (\`employees.manager_id\`):

- **Anchor**: the top of the tree (employees with no manager), level 1.
- **Recursive part**: join the table to the rows found so far: "employees whose manager is in the previous level", level + 1.

Carry extra columns as you go: the **level** (depth), and a **path** text like \`'Neha Kapoor > Rahul Mehta'\` that also sorts the tree in a readable order.`,
    `"Har row apne parent ki taraf ishara kare" (\`employees.manager_id\`) ki tarah rakhe tree ke liye:

- **Anchor**: tree ka top (bina manager wale employees), level 1.
- **Recursive hissa**: table ko ab tak mili rows se jodo: "jinka manager pichhle level mein hai wo employees", level + 1.

Chalte-chalte extra columns saath le chalo: **level** (gehraai), aur \`'Neha Kapoor > Rahul Mehta'\` jaisa **path** text jo tree ko padhne layak kram mein sort bhi karta hai.`),
  ex('The org chart with levels and paths', 'Levels aur paths ke saath org chart', c`WITH RECURSIVE chart(id, name, level, path) AS (
  SELECT id, name, 1, name
  FROM employees
  WHERE manager_id IS NULL
  UNION ALL
  SELECT e.id, e.name, c.level + 1, c.path || ' > ' || e.name
  FROM employees e
  JOIN chart c ON e.manager_id = c.id
)
SELECT level, path
FROM chart
ORDER BY path;`, 12,
    `- Anchor: the 5 heads (level 1). Round 1 finds their 7 direct reports (level 2). Round 2 finds nobody reporting to level-2 people → stop. **12 rows**.
- Sorting by \`path\` lists each head followed by their team: "Neha Kapoor", "Neha Kapoor > Rahul Mehta", …`,
    `- Anchor: 5 heads (level 1). Round 1 unke 7 direct reports dhoondhta hai (level 2). Round 2 ko level-2 walon ko report karne wala koi nahi milta → stop. **12 rows**.
- \`path\` se sort karne par har head ke baad uski team aati hai: "Neha Kapoor", "Neha Kapoor > Rahul Mehta", …`),
  ex("Everyone under Neha (her whole subtree)", 'Neha ke neeche sab (poora subtree)', c`WITH RECURSIVE team(id, name) AS (
  SELECT id, name FROM employees WHERE name = 'Neha Kapoor'
  UNION ALL
  SELECT e.id, e.name FROM employees e JOIN team t ON e.manager_id = t.id
)
SELECT name FROM team WHERE name <> 'Neha Kapoor' ORDER BY name;`, 3,
    `- Start from one person and walk **down**. Rahul, Sneha, Tanvi → **3 rows**. In a deeper company the same query would also return the reports of reports.`,
    `- Ek vyakti se shuru karke **neeche** chalo. Rahul, Sneha, Tanvi → **3 rows**. Gehri company mein yahi query reports ke reports bhi lautati.`),
  ex("The chain of managers above someone", 'Kisi ke upar managers ki chain', c`WITH RECURSIVE up(id, name, manager_id, step) AS (
  SELECT id, name, manager_id, 0 FROM employees WHERE name = 'Pooja Mishra'
  UNION ALL
  SELECT m.id, m.name, m.manager_id, u.step + 1
  FROM employees m JOIN up u ON m.id = u.manager_id
)
SELECT step, name FROM up ORDER BY step;`, 2,
    `- Walk **up**: Pooja (step 0) → Vikram (step 1) → Vikram has no manager → stop. **2 rows**. Approval workflows ("who must approve this expense?") use upward walks.`,
    `- **Upar** chalo: Pooja (step 0) → Vikram (step 1) → Vikram ka manager nahi → stop. **2 rows**. Approval workflows ("ye kharcha kaun approve karega?") upar ki chaal use karte hain.`),

  h('Iterative calculations', 'Iterative calculations'),
  ex('Factorials and Fibonacci', 'Factorials aur Fibonacci', c`WITH RECURSIVE fib(i, a, b) AS (
  SELECT 1, 0, 1
  UNION ALL
  SELECT i + 1, b, a + b FROM fib WHERE i < 10
)
SELECT i, a AS fibonacci FROM fib;`, 10,
    `- Each row carries two numbers; the next row is (b, a + b): 0, 1, 1, 2, 3, 5, 8, 13, 21, 34.`,
    `- Har row do numbers le chalti hai; agli row (b, a + b) hai: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34.`),
  ex('A savings plan, month by month', 'Mahine-dar-mahine bachat plan', c`WITH RECURSIVE plan(month, balance) AS (
  SELECT 1, 1000.0
  UNION ALL
  SELECT month + 1, ROUND(balance * 1.01 + 1000, 2) FROM plan WHERE month < 6
)
SELECT month, balance FROM plan;`, 6,
    `- Save ₹1000 a month at 1% monthly interest: 1000, 2010, 3030.1, 4060.4, 5101.0, 6152.01. Each row depends on the one before, which is exactly what recursion is for.`,
    `- 1% mahine ke byaaj par har mahine ₹1000 bachao: 1000, 2010, 3030.1, 4060.4, 5101.0, 6152.01. Har row pichhli par depend karti hai, recursion isi ke liye hai.`),
  ex('Splitting a comma-separated text into rows', 'Comma-separated text ko rows mein todna', c`WITH RECURSIVE parts(word, rest) AS (
  SELECT '', 'Python,SQL,Pandas,Excel' || ','
  UNION ALL
  SELECT substr(rest, 1, instr(rest, ',') - 1),
         substr(rest, instr(rest, ',') + 1)
  FROM parts
  WHERE rest <> ''
)
SELECT word AS skill FROM parts WHERE word <> '';`, 4,
    `- Each round cuts the first word off \`rest\`. 'Python', 'SQL', 'Pandas', 'Excel' → **4 rows**. Handy when a column stores tags or skills as one text (PostgreSQL has \`string_to_array\` / \`unnest\`, and SQLite has \`json_each\` for JSON arrays).`,
    `- Har round \`rest\` se pehla shabd kaat leta hai. 'Python', 'SQL', 'Pandas', 'Excel' → **4 rows**. Jab column tags ya skills ek text mein rakhe tab kaam ka (PostgreSQL mein \`string_to_array\` / \`unnest\`, aur SQLite mein JSON arrays ke liye \`json_each\`).`),
  warn(`A missing or wrong stop condition makes the CTE run forever (or until a limit: SQL Server stops at 100 levels by default, \`OPTION (MAXRECURSION n)\` changes it; MySQL uses \`cte_max_recursion_depth\`). Data with **cycles** (A manages B, B manages A) also loops; track visited ids in the path and stop when one repeats.`,
    `Rukne ki condition na ho ya galat ho to CTE hamesha chalta rehta hai (ya kisi seema tak: SQL Server default 100 levels par rukta hai, \`OPTION (MAXRECURSION n)\` badalta hai; MySQL \`cte_max_recursion_depth\` use karta hai). **Cycles** wala data (A, B ko manage kare, B, A ko) bhi loop karta hai; path mein dekhe gaye ids rakho aur repeat ho to ruko.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', 'WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM n WHERE x < 100) SELECT SUM(x) FROM n;', 5050, '1 + 2 + … + 100.', '1 + 2 + … + 100.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'WITH RECURSIVE n(x) AS (SELECT 2 UNION ALL SELECT x * 2 FROM n WHERE x < 64) SELECT MAX(x) FROM n;', 64, '2, 4, 8, 16, 32, 64.', '2, 4, 8, 16, 32, 64.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "WITH RECURSIVE d(day) AS (SELECT '2026-02-01' UNION ALL SELECT date(day, '+1 day') FROM d WHERE day < '2026-02-28') SELECT * FROM d;", 28, 'February 2026 has 28 days.', 'February 2026 mein 28 din.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "WITH RECURSIVE n(x) AS (SELECT 10 UNION ALL SELECT x - 3 FROM n WHERE x > 0) SELECT * FROM n;", 5, '10, 7, 4, 1, −2: the row −2 is made from 1, then the condition stops it.', '10, 7, 4, 1, −2: −2 wali row 1 se bani, phir condition ne roka.'),
    mcq('What are the two parts of a recursive CTE?', 'Recursive CTE ke do hisse kya hain?', [['An anchor query and a recursive query joined by UNION ALL', 'Anchor query aur recursive query, UNION ALL se jude'], ['Two SELECTs joined by JOIN', 'JOIN se jude do SELECT'], ['A WHERE and a HAVING', 'WHERE aur HAVING']], 0, 'The anchor runs once; the recursive part repeats.', 'Anchor ek baar; recursive hissa dohraata hai.'),
    mcq('When does a recursive CTE stop?', 'Recursive CTE kab rukta hai?', [['When the recursive part returns no new rows', 'Jab recursive hissa nayi rows na lautaye'], ['After exactly 10 rounds', 'Bilkul 10 rounds ke baad'], ['When the anchor is empty', 'Jab anchor khaali ho']], 0, 'So the recursive part needs a condition that eventually fails.', 'Isliye recursive hisse ko aisi condition chahiye jo kabhi fail ho.'),
    mcq('Why generate a calendar before a LEFT JOIN?', 'LEFT JOIN se pehle calendar kyun banayein?', [['So days with no data appear with 0', 'Taaki bina data wale din 0 ke saath dikhein'], ['To speed up GROUP BY', 'GROUP BY tez karne'], ['To remove duplicates', 'Duplicates hatane']], 0, 'GROUP BY alone only shows dates that exist in the data.', 'Akela GROUP BY sirf data wali dates dikhata hai.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Generate the numbers **1 to 10** as a column `n`.', '**1 se 10** tak numbers column `n` mein banao.', c`WITH RECURSIVE s(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM s WHERE n < 10) SELECT n FROM s;`, c`WITH RECURSIVE s(n) AS (
  SELECT 1
  UNION ALL
  SELECT n + 1 FROM s WHERE
)
SELECT n FROM s;`),
  task('Generate the **even numbers from 2 to 20** as `n`.', '**2 se 20 tak even numbers** `n` banao.', c`WITH RECURSIVE s(n) AS (SELECT 2 UNION ALL SELECT n + 2 FROM s WHERE n < 20) SELECT n FROM s;`),
  task('Show the **sum of the numbers 1 to 50** as `total` with a recursive CTE.', 'Recursive CTE se **1 se 50 tak numbers ka jod** `total`.', c`WITH RECURSIVE s(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM s WHERE n < 50) SELECT SUM(n) AS total FROM s;`),
  task('Show **5!** (5 factorial) as `fact` using a recursive CTE `f(n, fact)`.', 'Recursive CTE `f(n, fact)` se **5!** (5 factorial) `fact`.', c`WITH RECURSIVE f(n, fact) AS (SELECT 1, 1 UNION ALL SELECT n + 1, fact * (n + 1) FROM f WHERE n < 5) SELECT fact FROM f WHERE n = 5;`),
  task('Generate the **powers of 2** from 1 up to 1024 as `p`.', '1 se 1024 tak **2 ki powers** `p` banao.', c`WITH RECURSIVE s(p) AS (SELECT 1 UNION ALL SELECT p * 2 FROM s WHERE p < 1024) SELECT p FROM s;`),
  task('Generate **every date** from 2026-01-01 to 2026-01-07 as `day`.', '2026-01-01 se 2026-01-07 tak **har date** `day` banao.', c`WITH RECURSIVE d(day) AS (SELECT '2026-01-01' UNION ALL SELECT date(day, '+1 day') FROM d WHERE day < '2026-01-07') SELECT day FROM d;`),
  task('Generate the **first day of every month** of 2026 as `month_start`.', '2026 ke **har mahine ka pehla din** `month_start` banao.', c`WITH RECURSIVE m(month_start) AS (SELECT '2026-01-01' UNION ALL SELECT date(month_start, '+1 month') FROM m WHERE month_start < '2026-12-01') SELECT month_start FROM m;`),
  task('For every day from **2026-03-01 to 2026-03-08**, show `day` and the **number of logins** `logins` (0 when none).', '**2026-03-01 se 2026-03-08** tak har din ka `day` aur **logins ki ginti** `logins` (na ho to 0).', c`WITH RECURSIVE d(day) AS (SELECT '2026-03-01' UNION ALL SELECT date(day, '+1 day') FROM d WHERE day < '2026-03-08') SELECT d.day, COUNT(l.user_id) AS logins FROM d LEFT JOIN logins l ON l.login_date = d.day GROUP BY d.day;`),
  task('For every month from January to June 2026, show `month` (YYYY-MM) and **sales revenue** `revenue` (0 when none).', 'January se June 2026 tak har mahine ka `month` (YYYY-MM) aur **sales revenue** `revenue` (na ho to 0).', c`WITH RECURSIVE m(d) AS (SELECT '2026-01-01' UNION ALL SELECT date(d, '+1 month') FROM m WHERE d < '2026-06-01') SELECT strftime('%Y-%m', m.d) AS month, COALESCE(SUM(s.amount), 0) AS revenue FROM m LEFT JOIN sales s ON strftime('%Y-%m', s.sale_date) = strftime('%Y-%m', m.d) GROUP BY month;`),
  task('For every month from January to July 2026, show `month` (YYYY-MM) and the number of **payments** `payments` (0 when none).', 'January se July 2026 tak har mahine ka `month` (YYYY-MM) aur **payments** ki ginti `payments` (na ho to 0).', c`WITH RECURSIVE m(d) AS (SELECT '2026-01-01' UNION ALL SELECT date(d, '+1 month') FROM m WHERE d < '2026-07-01') SELECT strftime('%Y-%m', m.d) AS month, COUNT(p.id) AS payments FROM m LEFT JOIN payments p ON strftime('%Y-%m', p.paid_on) = strftime('%Y-%m', m.d) GROUP BY month;`),
  task('Show the org chart: each employee `name` and their `level` (heads = 1).', 'Org chart: har employee ka `name` aur unka `level` (heads = 1).', c`WITH RECURSIVE chart(id, name, level) AS (SELECT id, name, 1 FROM employees WHERE manager_id IS NULL UNION ALL SELECT e.id, e.name, c.level + 1 FROM employees e JOIN chart c ON e.manager_id = c.id) SELECT name, level FROM chart;`),
  task('Show each employee `name` and their **path** from the top like `Neha Kapoor > Rahul Mehta`, sorted by path.', 'Har employee ka `name` aur top se **path** jaise `Neha Kapoor > Rahul Mehta`, path se sorted.', c`WITH RECURSIVE chart(id, name, path) AS (SELECT id, name, name FROM employees WHERE manager_id IS NULL UNION ALL SELECT e.id, e.name, c.path || ' > ' || e.name FROM employees e JOIN chart c ON e.manager_id = c.id) SELECT name, path FROM chart ORDER BY path;`),
  task('Show the `name`s of everyone in **Vikram Rao\'s** team (not Vikram himself), using a downward recursive walk.', 'Neeche ki recursive chaal se **Vikram Rao** ki team ke sabke `name` (Vikram khud nahi).', c`WITH RECURSIVE team(id, name) AS (SELECT id, name FROM employees WHERE name = 'Vikram Rao' UNION ALL SELECT e.id, e.name FROM employees e JOIN team t ON e.manager_id = t.id) SELECT name FROM team WHERE name <> 'Vikram Rao';`),
  task('Show the **number of people at each level** of the org chart: `level`, `people`.', 'Org chart ke **har level par logon ki ginti**: `level`, `people`.', c`WITH RECURSIVE chart(id, level) AS (SELECT id, 1 FROM employees WHERE manager_id IS NULL UNION ALL SELECT e.id, c.level + 1 FROM employees e JOIN chart c ON e.manager_id = c.id) SELECT level, COUNT(*) AS people FROM chart GROUP BY level;`),
  task('Show the chain **upwards** from **Harsh Pandey**: `step` (0 for Harsh) and `name`.', '**Harsh Pandey** se **upar** ki chain: `step` (Harsh ke liye 0) aur `name`.', c`WITH RECURSIVE up(id, name, manager_id, step) AS (SELECT id, name, manager_id, 0 FROM employees WHERE name = 'Harsh Pandey' UNION ALL SELECT m.id, m.name, m.manager_id, u.step + 1 FROM employees m JOIN up u ON m.id = u.manager_id) SELECT step, name FROM up;`),
  task('Generate the first **12 Fibonacci numbers** as `fib` (starting 0, 1).', 'Pehle **12 Fibonacci numbers** `fib` banao (0, 1 se shuru).', c`WITH RECURSIVE f(i, a, b) AS (SELECT 1, 0, 1 UNION ALL SELECT i + 1, b, a + b FROM f WHERE i < 12) SELECT a AS fib FROM f;`),
  task('A loan of ₹10,000 shrinks by **₹2,000 a month**: show `month` (0 to 5) and `remaining`.', '₹10,000 ka loan **₹2,000 har mahine** ghatta hai: `month` (0 se 5) aur `remaining`.', c`WITH RECURSIVE l(month, remaining) AS (SELECT 0, 10000 UNION ALL SELECT month + 1, remaining - 2000 FROM l WHERE remaining > 0) SELECT month, remaining FROM l;`),
  task('₹5,000 grows **10% a year**: show `year` (0 to 5) and `amount` rounded to 2 decimals.', '₹5,000 **10% saalana** badhta hai: `year` (0 se 5) aur `amount` 2 decimal round.', c`WITH RECURSIVE g(year, amount) AS (SELECT 0, 5000.0 UNION ALL SELECT year + 1, ROUND(amount * 1.1, 2) FROM g WHERE year < 5) SELECT year, amount FROM g;`),
  task('Split `\'red,green,blue,yellow\'` into rows named `colour`.', '`\'red,green,blue,yellow\'` ko rows mein todo, naam `colour`.', c`WITH RECURSIVE p(word, rest) AS (SELECT '', 'red,green,blue,yellow' || ',' UNION ALL SELECT substr(rest, 1, instr(rest, ',') - 1), substr(rest, instr(rest, ',') + 1) FROM p WHERE rest <> '') SELECT word AS colour FROM p WHERE word <> '';`),
  task('Generate a **7-day calendar** from 2026-03-01 and show `day` and Delhi\'s `temperature` (NULL for days with no reading, none here) by LEFT JOIN.', '2026-03-01 se **7-din ka calendar** banao aur LEFT JOIN se `day` aur Delhi ka `temperature` dikhao.', c`WITH RECURSIVE d(day) AS (SELECT '2026-03-01' UNION ALL SELECT date(day, '+1 day') FROM d WHERE day < '2026-03-07') SELECT d.day, w.temperature FROM d LEFT JOIN weather w ON w.record_date = d.day AND w.city = 'Delhi';`),
);
