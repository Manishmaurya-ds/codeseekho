// SQL › Summarising data › Subtotals and grand totals: ROLLUP, CUBE and GROUPING SETS. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('rollup-subtotals', 'Subtotals and grand totals: ROLLUP, CUBE and GROUPING SETS', 'Subtotals aur grand totals: ROLLUP, CUBE aur GROUPING SETS',
  p(`Reports rarely stop at one level of grouping. A sales report shows revenue **per rep**, a **subtotal per region**, and a **grand total** at the bottom, just like a pivot table in Excel. SQL has special GROUP BY extensions for this:

| Extension | Produces groups for | Example with (region, rep) |
|---|---|---|
| \`ROLLUP(a, b)\` | (a, b), (a), () — a hierarchy of subtotals | rep rows, region subtotals, grand total |
| \`CUBE(a, b)\` | every combination: (a, b), (a), (b), () | adds per-rep totals across regions too |
| \`GROUPING SETS ((a), (b), ())\` | exactly the sets you list | region totals and product totals in one query |

In the subtotal rows the "rolled-up" columns are **NULL**, and the function **\`GROUPING(col)\`** returns 1 when a NULL means "all" rather than a real NULL. MySQL writes \`GROUP BY a, b WITH ROLLUP\`; PostgreSQL, SQL Server, Oracle, BigQuery and Snowflake support all three forms.

SQLite has none of them, so here you build the same result with **UNION ALL** of one GROUP BY per level, which is also exactly what these extensions do internally and a classic interview exercise.`,
    `Reports aksar grouping ke ek level par nahi rukti. Sales report **har rep** ka revenue, **har region ka subtotal**, aur neeche **grand total** dikhati hai, bilkul Excel ki pivot table ki tarah. SQL mein iske liye khaas GROUP BY extensions hain:

| Extension | Kin groups ke liye | (region, rep) ke saath example |
|---|---|---|
| \`ROLLUP(a, b)\` | (a, b), (a), () — subtotals ka kram | rep rows, region subtotals, grand total |
| \`CUBE(a, b)\` | har combination: (a, b), (a), (b), () | regions ke paar har rep ka total bhi jodta hai |
| \`GROUPING SETS ((a), (b), ())\` | bilkul wahi sets jo likho | ek query mein region totals aur product totals |

Subtotal rows mein "roll-up" hue columns **NULL** hote hain, aur function **\`GROUPING(col)\`** 1 lautata hai jab NULL ka matlab "sab" ho, asli NULL nahi. MySQL \`GROUP BY a, b WITH ROLLUP\` likhta hai; PostgreSQL, SQL Server, Oracle, BigQuery aur Snowflake teeno roop maante hain.

SQLite mein inme se koi nahi, isliye yahan aap har level ke ek GROUP BY ka **UNION ALL** bana kar wahi result banate ho, jo ye extensions andar se bhi karte hain aur interview ki classic exercise hai.`),
  other('ROLLUP, CUBE and GROUPING SETS in other databases', 'Doosre databases mein ROLLUP, CUBE aur GROUPING SETS', c`-- PostgreSQL / SQL Server / Oracle / Snowflake
SELECT region, rep, SUM(amount) AS revenue, GROUPING(region) AS g_region, GROUPING(rep) AS g_rep
FROM sales
GROUP BY ROLLUP (region, rep)
ORDER BY region, rep;

SELECT region, product, SUM(amount) FROM sales GROUP BY CUBE (region, product);
SELECT region, product, SUM(amount) FROM sales GROUP BY GROUPING SETS ((region), (product), ());

-- MySQL
SELECT region, rep, SUM(amount) FROM sales GROUP BY region, rep WITH ROLLUP;
SELECT IF(GROUPING(region), 'All regions', region) AS region, SUM(amount) FROM sales GROUP BY region WITH ROLLUP;`),

  h('A grand total row', 'Grand total row'),
  ex('Group rows plus one total row', 'Group rows plus ek total row', c`SELECT region, SUM(amount) AS revenue
FROM sales
GROUP BY region
UNION ALL
SELECT 'TOTAL', SUM(amount)
FROM sales;`, 5,
    `- The first SELECT gives one row per region; the second, without GROUP BY, gives one row over **all** sales. UNION ALL stacks them: East 183500, North 252000, South 208500, West 277000, TOTAL 921000.
- Using a label like 'TOTAL' instead of NULL makes the row readable in a report.`,
    `- Pehla SELECT har region ki ek row deta hai; doosra, bina GROUP BY, **saari** sales par ek row. UNION ALL unhe jama karta hai: East 183500, North 252000, South 208500, West 277000, TOTAL 921000.
- NULL ke bajaye 'TOTAL' jaisa label row ko report mein padhne layak banata hai.`),

  h('ROLLUP by hand', 'Haath se ROLLUP'),
  ex('Rep rows, region subtotals and a grand total', 'Rep rows, region subtotals aur grand total', c`SELECT *
FROM (
  SELECT region, rep, SUM(amount) AS revenue FROM sales GROUP BY region, rep   -- level (region, rep)
  UNION ALL
  SELECT region, NULL, SUM(amount) FROM sales GROUP BY region                   -- level (region)
  UNION ALL
  SELECT NULL, NULL, SUM(amount) FROM sales                                     -- level ()
)
ORDER BY region IS NULL, region, rep IS NULL, rep;`, 12,
    `- Three GROUP BYs, one per level of \`ROLLUP(region, rep)\`, stacked with UNION ALL. Subtotal rows have \`rep\` NULL, the grand total has both NULL.
- The outer ORDER BY puts each region's reps first, then its subtotal (\`rep IS NULL\` sorts 0 before 1), and the grand total last. The UNION is wrapped in a subquery because ORDER BY on a compound SELECT may only name output columns, not expressions.`,
    `- Teen GROUP BYs, \`ROLLUP(region, rep)\` ke har level ka ek, UNION ALL se jama. Subtotal rows mein \`rep\` NULL, grand total mein dono NULL.
- Bahar ka ORDER BY har region ke reps pehle, phir uska subtotal (\`rep IS NULL\` 0 ko 1 se pehle sort karta hai), aur grand total aakhir mein rakhta hai. UNION ko subquery mein lapeta gaya kyunki compound SELECT par ORDER BY sirf output columns ka naam le sakta hai, expressions nahi.`),
  ex('A level column instead of GROUPING()', 'GROUPING() ki jagah level column', c`SELECT region, product, revenue, lvl
FROM (
  SELECT region, product, SUM(amount) AS revenue, 0 AS lvl FROM sales GROUP BY region, product
  UNION ALL
  SELECT region, 'All products', SUM(amount), 1 FROM sales GROUP BY region
  UNION ALL
  SELECT 'All regions', 'All products', SUM(amount), 2 FROM sales
)
WHERE region IN ('North', 'All regions')
ORDER BY lvl, region, product;`, 5,
    `- \`lvl\` records which level each row belongs to (0 detail, 1 subtotal, 2 grand total), the job \`GROUPING()\` does in other databases, and labels replace NULLs. BI tools use such a column to bold subtotal rows.`,
    `- \`lvl\` darj karta hai ki har row kis level ki hai (0 detail, 1 subtotal, 2 grand total), wahi kaam jo doosre databases mein \`GROUPING()\` karta hai, aur labels NULLs ki jagah lete hain. BI tools subtotal rows ko bold karne ke liye aisa column use karte hain.`),

  h('CUBE and GROUPING SETS by hand', 'Haath se CUBE aur GROUPING SETS'),
  ex('Totals by region and by product in one result', 'Ek result mein region aur product ke hisaab se totals', c`SELECT 'region' AS dimension, region AS value, SUM(amount) AS revenue FROM sales GROUP BY region
UNION ALL
SELECT 'product', product, SUM(amount) FROM sales GROUP BY product
ORDER BY dimension, revenue DESC;`, 7,
    `- This is \`GROUPING SETS ((region), (product))\`: two independent summaries in one table, tagged by a \`dimension\` column. Add a \`(region, product)\` level and a \`()\` level and you have the full \`CUBE(region, product)\`.`,
    `- Ye \`GROUPING SETS ((region), (product))\` hai: ek table mein do alag saar, \`dimension\` column se tag kiye. \`(region, product)\` level aur \`()\` level jodo to poora \`CUBE(region, product)\` ho jaata hai.`),
  tip(`Two other ways to show totals next to details: a **window** \`SUM(amount) OVER ()\` puts the grand total on every row (good for "% of total"), and \`SUM(amount) OVER (PARTITION BY region)\` puts the region subtotal on every row. Use ROLLUP-style rows when the report needs separate total **lines**.`,
    `Details ke saath totals dikhane ke do aur tareeke: **window** \`SUM(amount) OVER ()\` har row par grand total rakhta hai ("% of total" ke liye achha), aur \`SUM(amount) OVER (PARTITION BY region)\` har row par region subtotal. Jab report ko alag total **lines** chahiye tab ROLLUP jaisi rows use karo.`),
  warn(`For averages, the total line must be computed from the **rows**, not by averaging the group averages: the average of (90, 70) is 80 only if both groups have the same number of rows. Each UNION ALL level recomputes AVG from the raw data, which is correct.`,
    `Averages ke liye total line **rows** se nikalni chahiye, group averages ka average karke nahi: (90, 70) ka average 80 tabhi hai jab dono groups mein barabar rows hon. Har UNION ALL level raw data se AVG dobara nikaalta hai, jo sahi hai.`),

  quiz(
    mcq('ROLLUP(a, b) produces groups for…', 'ROLLUP(a, b) kin groups ke liye banata hai?', ['(a, b), (a), ()', '(a, b), (a), (b), ()', '(a), (b)'], 0, 'CUBE adds (b).', 'CUBE (b) jodta hai.'),
    mcq('CUBE(a, b) produces how many grouping levels?', 'CUBE(a, b) kitne grouping levels banata hai?', ['4', '3', '2'], 0, '(a, b), (a), (b), ().', '(a, b), (a), (b), ().'),
    mcq('What does GROUPING(col) = 1 mean?', 'GROUPING(col) = 1 ka matlab?', [['This row is a subtotal over all values of col', 'Ye row col ki saari values ka subtotal hai'], ['col is a real NULL', 'col asli NULL hai'], ['An error', 'Error']], 0, 'It distinguishes "all" from a real NULL.', 'Ye "sab" ko asli NULL se alag karta hai.'),
    mcq('MySQL\'s syntax for subtotals is…', 'Subtotals ke liye MySQL ka syntax?', ['GROUP BY a, b WITH ROLLUP', 'GROUP BY ROLLUP(a, b) only', 'ROLLUP BY a, b'], 0, 'MySQL 8 also supports GROUPING().', 'MySQL 8 GROUPING() bhi maanta hai.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT region, SUM(amount) FROM sales GROUP BY region UNION ALL SELECT NULL, SUM(amount) FROM sales;", 5, '4 regions + 1 total.', '4 regions + 1 total.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT SUM(amount) FROM sales WHERE region = 'North';", 252000, 'North\'s subtotal.', 'North ka subtotal.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT region, product, SUM(amount) FROM sales GROUP BY region, product UNION ALL SELECT region, NULL, SUM(amount) FROM sales GROUP BY region UNION ALL SELECT NULL, product, SUM(amount) FROM sales GROUP BY product UNION ALL SELECT NULL, NULL, SUM(amount) FROM sales;", 20, 'CUBE: 12 + 4 + 3 + 1.', 'CUBE: 12 + 4 + 3 + 1.'),
    mcq('Why wrap a UNION in a subquery before ORDER BY region IS NULL?', 'ORDER BY region IS NULL se pehle UNION ko subquery mein kyun lapetein?', [['ORDER BY on a compound SELECT can only use output column names', 'Compound SELECT par ORDER BY sirf output column naam use kar sakta hai'], ['For speed', 'Speed ke liye'], ['It is not needed', 'Zaroorat nahi']], 0, 'SQLite: "1st ORDER BY term does not match any column".', 'SQLite: "1st ORDER BY term does not match any column".'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Revenue per **region** plus a final row labelled \'TOTAL\': `region`, `revenue`.', 'Har **region** ka revenue plus aakhir mein \'TOTAL\' label wali row: `region`, `revenue`.', c`SELECT region, SUM(amount) AS revenue FROM sales GROUP BY region UNION ALL SELECT 'TOTAL', SUM(amount) FROM sales;`, c`SELECT region, SUM(amount) AS revenue FROM sales GROUP BY region
UNION ALL
SELECT `),
  task('Payments per **method** (`method`, `payments`, `amount`) plus a \'TOTAL\' row.', 'Har **method** ke payments (`method`, `payments`, `amount`) plus \'TOTAL\' row.', c`SELECT method, COUNT(*) AS payments, SUM(amount) AS amount FROM payments GROUP BY method UNION ALL SELECT 'TOTAL', COUNT(*), SUM(amount) FROM payments;`),
  task('Employees per **department** (`department`, `staff`) plus an \'ALL\' row, with the ALL row **last** and departments alphabetical.', 'Har **department** ke employees (`department`, `staff`) plus \'ALL\' row, ALL row **aakhir mein** aur departments alphabetical.', c`SELECT department, staff FROM (SELECT department, COUNT(*) AS staff, 0 AS lvl FROM employees GROUP BY department UNION ALL SELECT 'ALL', COUNT(*), 1 FROM employees) ORDER BY lvl, department;`),
  task('**ROLLUP(region, rep)** by hand: detail rows, region subtotals (rep NULL) and a grand total (both NULL), ordered so each region\'s subtotal follows its reps and the grand total is last: `region`, `rep`, `revenue`.', 'Haath se **ROLLUP(region, rep)**: detail rows, region subtotals (rep NULL) aur grand total (dono NULL), aise sorted ki har region ka subtotal uske reps ke baad aaye aur grand total aakhir mein: `region`, `rep`, `revenue`.', c`SELECT * FROM (SELECT region, rep, SUM(amount) AS revenue FROM sales GROUP BY region, rep UNION ALL SELECT region, NULL, SUM(amount) FROM sales GROUP BY region UNION ALL SELECT NULL, NULL, SUM(amount) FROM sales) ORDER BY region IS NULL, region, rep IS NULL, rep;`),
  task('Same ROLLUP but with labels instead of NULLs: \'All reps\' for region subtotals and \'All regions\' / \'All reps\' for the grand total. Same ordering.', 'Wahi ROLLUP lekin NULLs ki jagah labels: region subtotals ke liye \'All reps\' aur grand total ke liye \'All regions\' / \'All reps\'. Same ordering.', c`SELECT region, rep, revenue FROM (SELECT region, rep, SUM(amount) AS revenue, 0 AS l1, 0 AS l2 FROM sales GROUP BY region, rep UNION ALL SELECT region, 'All reps', SUM(amount), 0, 1 FROM sales GROUP BY region UNION ALL SELECT 'All regions', 'All reps', SUM(amount), 1, 1 FROM sales) ORDER BY l1, region, l2, rep;`),
  task('**ROLLUP(department, city)** on employees with salary totals: `department`, `city`, `payroll`, ordered like a report (details, then each department\'s subtotal, grand total last).', 'Employees par salary totals ke saath **ROLLUP(department, city)**: `department`, `city`, `payroll`, report ki tarah sorted (details, phir har department ka subtotal, grand total aakhir mein).', c`SELECT * FROM (SELECT department, city, SUM(salary) AS payroll FROM employees GROUP BY department, city UNION ALL SELECT department, NULL, SUM(salary) FROM employees GROUP BY department UNION ALL SELECT NULL, NULL, SUM(salary) FROM employees) ORDER BY department IS NULL, department, city IS NULL, city;`),
  task('Only the **subtotal and total lines** of ROLLUP(region, product): `region`, `revenue` with region NULL for the grand total, ordered with the total last.', 'ROLLUP(region, product) ki sirf **subtotal aur total lines**: `region`, `revenue`, grand total ke liye region NULL, total aakhir mein.', c`SELECT * FROM (SELECT region, SUM(amount) AS revenue FROM sales GROUP BY region UNION ALL SELECT NULL, SUM(amount) FROM sales) ORDER BY region IS NULL, region;`),
  task('**GROUPING SETS ((region), (product))**: `dimension` (\'region\' or \'product\'), `value`, `revenue`, ordered by dimension, value.', '**GROUPING SETS ((region), (product))**: `dimension` (\'region\' ya \'product\'), `value`, `revenue`, dimension, value se sorted.', c`SELECT 'region' AS dimension, region AS value, SUM(amount) AS revenue FROM sales GROUP BY region UNION ALL SELECT 'product', product, SUM(amount) FROM sales GROUP BY product ORDER BY dimension, value;`),
  task('**CUBE(region, product)** row count check: build all 4 levels with UNION ALL and return just the number of rows `n`.', '**CUBE(region, product)** row count check: UNION ALL se saare 4 levels banao aur sirf rows ki ginti `n` lautao.', c`SELECT COUNT(*) AS n FROM (SELECT region, product, SUM(amount) FROM sales GROUP BY region, product UNION ALL SELECT region, NULL, SUM(amount) FROM sales GROUP BY region UNION ALL SELECT NULL, product, SUM(amount) FROM sales GROUP BY product UNION ALL SELECT NULL, NULL, SUM(amount) FROM sales);`),
  task('From CUBE(region, product), return only the **per-product totals across all regions**: `product`, `revenue` ordered by product.', 'CUBE(region, product) se sirf **saare regions ke paar har product ka total**: `product`, `revenue` product se sorted.', c`SELECT product, SUM(amount) AS revenue FROM sales GROUP BY product ORDER BY product;`),
  task('Add a level column: per **month** sales count and revenue (`month`, `sales`, `revenue`, `lvl` = 0) plus a total row (`month` = \'TOTAL\', `lvl` = 1), ordered by lvl, month.', 'Level column jodo: har **month** ki sales ginti aur revenue (`month`, `sales`, `revenue`, `lvl` = 0) plus total row (`month` = \'TOTAL\', `lvl` = 1), lvl, month se sorted.', c`SELECT * FROM (SELECT strftime('%Y-%m', sale_date) AS month, COUNT(*) AS sales, SUM(amount) AS revenue, 0 AS lvl FROM sales GROUP BY month UNION ALL SELECT 'TOTAL', COUNT(*), SUM(amount), 1 FROM sales) ORDER BY lvl, month;`),
  task('Average exam score per **subject** (rounded to 1) plus an \'OVERALL\' row computed from **all scores** (not the average of averages): `subject`, `avg_score`.', 'Har **subject** ka average exam score (1 tak round) plus \'OVERALL\' row jo **saare scores** se nikle (averages ka average nahi): `subject`, `avg_score`.', c`SELECT subject, ROUND(AVG(score), 1) AS avg_score FROM exam_scores GROUP BY subject UNION ALL SELECT 'OVERALL', ROUND(AVG(score), 1) FROM exam_scores;`),
  task('Students per **city and course** with a subtotal per city: `city`, `course` (NULL for subtotal), `students`, ordered by city, course IS NULL, course.', 'Har **city aur course** ke students, har city ke subtotal ke saath: `city`, `course` (subtotal ke liye NULL), `students`, city, course IS NULL, course se sorted.', c`SELECT * FROM (SELECT city, course, COUNT(*) AS students FROM students GROUP BY city, course UNION ALL SELECT city, NULL, COUNT(*) FROM students GROUP BY city) ORDER BY city, course IS NULL, course;`),
  task('Transactions **CUBE(account, txn_type)** amounts: all 4 levels, `account`, `txn_type`, `total`, ordered by account IS NULL, account, txn_type IS NULL, txn_type.', 'Transactions amounts ka **CUBE(account, txn_type)**: saare 4 levels, `account`, `txn_type`, `total`, account IS NULL, account, txn_type IS NULL, txn_type se sorted.', c`SELECT * FROM (SELECT account, txn_type, SUM(amount) AS total FROM transactions GROUP BY account, txn_type UNION ALL SELECT account, NULL, SUM(amount) FROM transactions GROUP BY account UNION ALL SELECT NULL, txn_type, SUM(amount) FROM transactions GROUP BY txn_type UNION ALL SELECT NULL, NULL, SUM(amount) FROM transactions) ORDER BY account IS NULL, account, txn_type IS NULL, txn_type;`),
  task('Weather summary per **city** (`city`, `min_t`, `max_t`) plus an \'ALL\' row with the overall min and max.', 'Har **city** ka weather saar (`city`, `min_t`, `max_t`) plus overall min aur max wali \'ALL\' row.', c`SELECT city, MIN(temperature) AS min_t, MAX(temperature) AS max_t FROM weather GROUP BY city UNION ALL SELECT 'ALL', MIN(temperature), MAX(temperature) FROM weather;`),
  task('Each region\'s revenue and its **share of the grand total** using a window instead of a total row: `region`, `revenue`, `share_pct` (rounded to 1), ordered by region.', 'Total row ke bajaye window se har region ka revenue aur **grand total mein hissa**: `region`, `revenue`, `share_pct` (1 tak round), region se sorted.', c`SELECT region, SUM(amount) AS revenue, ROUND(100.0 * SUM(amount) / SUM(SUM(amount)) OVER (), 1) AS share_pct FROM sales GROUP BY region ORDER BY region;`),
  task('Each rep\'s revenue with their **region subtotal on the same row** (window over the grouped result): `region`, `rep`, `revenue`, `region_total`, ordered by region, rep.', 'Har rep ka revenue aur **usi row par unka region subtotal** (grouped result par window): `region`, `rep`, `revenue`, `region_total`, region, rep se sorted.', c`SELECT region, rep, SUM(amount) AS revenue, SUM(SUM(amount)) OVER (PARTITION BY region) AS region_total FROM sales GROUP BY region, rep ORDER BY region, rep;`),
  task('Each rep\'s **share of their region** in percent (rounded to 1): `region`, `rep`, `pct_of_region`, ordered by region, pct_of_region DESC.', 'Har rep ka **apne region mein hissa** pratishat mein (1 tak round): `region`, `rep`, `pct_of_region`, region, pct_of_region DESC se sorted.', c`SELECT region, rep, ROUND(100.0 * SUM(amount) / SUM(SUM(amount)) OVER (PARTITION BY region), 1) AS pct_of_region FROM sales GROUP BY region, rep ORDER BY region, pct_of_region DESC;`),
  task('Order value per **customer and month** with a subtotal per customer and a grand total, using quantity × price from orders and products: `customer_id`, `month`, `value`, ordered by customer_id IS NULL, customer_id, month IS NULL, month.', 'Orders aur products ke quantity × price se har **customer aur month** ki order value, har customer ka subtotal aur grand total: `customer_id`, `month`, `value`, customer_id IS NULL, customer_id, month IS NULL, month se sorted.', c`WITH v AS (SELECT o.customer_id, strftime('%Y-%m', o.order_date) AS month, o.quantity * p.price AS value FROM orders o JOIN products p ON p.id = o.product_id) SELECT * FROM (SELECT customer_id, month, SUM(value) AS value FROM v GROUP BY customer_id, month UNION ALL SELECT customer_id, NULL, SUM(value) FROM v GROUP BY customer_id UNION ALL SELECT NULL, NULL, SUM(value) FROM v) ORDER BY customer_id IS NULL, customer_id, month IS NULL, month;`),
  task('Check a ROLLUP: the sum of the **region subtotals** must equal the **grand total**. Return `subtotals_sum`, `grand_total` and `ok` (1 if equal).', 'ROLLUP check karo: **region subtotals** ka jod **grand total** ke barabar hona chahiye. `subtotals_sum`, `grand_total` aur `ok` (barabar ho to 1) lautao.', c`SELECT (SELECT SUM(revenue) FROM (SELECT SUM(amount) AS revenue FROM sales GROUP BY region)) AS subtotals_sum, (SELECT SUM(amount) FROM sales) AS grand_total, (SELECT SUM(revenue) FROM (SELECT SUM(amount) AS revenue FROM sales GROUP BY region)) = (SELECT SUM(amount) FROM sales) AS ok;`),
);
