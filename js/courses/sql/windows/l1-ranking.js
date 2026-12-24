// SQL › Window functions › Ranking: ROW_NUMBER, RANK, DENSE_RANK, NTILE and PARTITION BY. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('window-functions', 'Window functions: ranking rows', 'Window functions: rows ko rank dena',
  p(`\`GROUP BY\` squashes many rows into one summary row. Often you want the summary **next to every row** instead: each student's marks **and** their rank in the class, each sale **and** the running total, each employee **and** their department's average. **Window functions** do exactly that: they compute a value from a "window" of related rows **without collapsing them**.

\`\`\`sql
function() OVER (PARTITION BY … ORDER BY …)
\`\`\`

- **\`OVER (…)\`** turns a function into a window function and describes the window.
- **\`PARTITION BY\`** splits rows into groups (like GROUP BY, but rows are kept); the calculation restarts in each group.
- **\`ORDER BY\`** (inside OVER) sets the order used for ranking and running calculations.

Window functions are one of the most asked topics in data analyst and data scientist interviews ("top 3 per department", "second highest", "running total", "month-over-month change"). This first lesson covers the **ranking** functions: \`ROW_NUMBER\`, \`RANK\`, \`DENSE_RANK\` and \`NTILE\`. MySQL 8+, PostgreSQL, SQL Server, Oracle and SQLite 3.25+ all support them.`,
    `\`GROUP BY\` kai rows ko ek summary row mein daba deta hai. Aksar summary **har row ke saath** chahiye hoti hai: har student ke marks **aur** class mein rank, har sale **aur** running total, har employee **aur** uske department ka average. **Window functions** yahi karte hain: wo judi hui rows ki ek "window" se value nikaalte hain, **rows ko dabaaye bina**.

\`\`\`sql
function() OVER (PARTITION BY … ORDER BY …)
\`\`\`

- **\`OVER (…)\`** function ko window function banata hai aur window batata hai.
- **\`PARTITION BY\`** rows ko groups mein baantta hai (GROUP BY jaisa, lekin rows rehti hain); har group mein calculation phir se shuru hoti hai.
- **\`ORDER BY\`** (OVER ke andar) ranking aur running calculations ka kram tay karta hai.

Data analyst aur data scientist interviews mein window functions sabse zyada poochhe jaane wale topics mein se hain ("har department ke top 3", "second highest", "running total", "month-over-month change"). Ye pehla lesson **ranking** functions sikhata hai: \`ROW_NUMBER\`, \`RANK\`, \`DENSE_RANK\` aur \`NTILE\`. MySQL 8+, PostgreSQL, SQL Server, Oracle aur SQLite 3.25+ sab inhe support karte hain.`),

  h('ROW_NUMBER, RANK and DENSE_RANK', 'ROW_NUMBER, RANK aur DENSE_RANK'),
  p(`All three number the rows in the order given by \`ORDER BY\` inside OVER. They differ only for **ties**:

| score | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|
| 99 | 1 | 1 | 1 |
| 95 | 2 | 2 | 2 |
| 92 | 3 | 3 | 3 |
| 92 | 4 | **3** | **3** |
| 88 | 5 | **5** | **4** |

- **ROW_NUMBER** gives every row a different number (1, 2, 3, 4…), even for ties; which tied row comes first is arbitrary unless you add a tie-breaker.
- **RANK** gives ties the same number and then **skips** (1, 2, 3, 3, 5), like sports rankings.
- **DENSE_RANK** gives ties the same number and **doesn't skip** (1, 2, 3, 3, 4).`,
    `Teeno rows ko OVER ke andar ke \`ORDER BY\` ke kram mein number dete hain. Fark sirf **barabari (ties)** mein hai:

| score | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|
| 99 | 1 | 1 | 1 |
| 95 | 2 | 2 | 2 |
| 92 | 3 | 3 | 3 |
| 92 | 4 | **3** | **3** |
| 88 | 5 | **5** | **4** |

- **ROW_NUMBER** har row ko alag number deta hai (1, 2, 3, 4…), barabari mein bhi; barabar rows mein kaun pehle, tie-breaker ke bina manmaana hai.
- **RANK** barabar walon ko same number deta hai phir **chhodta** hai (1, 2, 3, 3, 5), sports rankings jaisa.
- **DENSE_RANK** barabar walon ko same number deta hai aur **chhodta nahi** (1, 2, 3, 3, 4).`),
  ex('Three ways to rank Maths scores', 'Maths scores ko rank dene ke teen tareeke', c`SELECT student_id, score,
       ROW_NUMBER() OVER (ORDER BY score DESC, student_id) AS row_num,
       RANK()       OVER (ORDER BY score DESC)             AS rnk,
       DENSE_RANK() OVER (ORDER BY score DESC)             AS dense_rnk
FROM exam_scores
WHERE subject = 'Maths'
ORDER BY score DESC, student_id;`, 11,
    `- Students 1 and 9 both have 92: ROW_NUMBER gives 3 and 4 (student_id breaks the tie), RANK gives both 3 and the next score (88) gets 5, DENSE_RANK gives both 3 and 88 gets 4.
- All 11 Maths rows are kept: nothing is collapsed.`,
    `- Students 1 aur 9 dono ke 92: ROW_NUMBER 3 aur 4 deta hai (student_id barabari todta hai), RANK dono ko 3 aur agle score (88) ko 5, DENSE_RANK dono ko 3 aur 88 ko 4.
- Saari 11 Maths rows rehti hain: kuch dabta nahi.`),
  ex('Salary rank across the company', 'Poori company mein salary rank', c`SELECT name, department, salary,
       RANK() OVER (ORDER BY salary DESC) AS company_rank
FROM employees
ORDER BY company_rank;`, 12,
    `- Neha 1, Tanvi 2, Rahul 3, … Manoj 12. No salaries tie, so RANK, DENSE_RANK and ROW_NUMBER would agree here.`,
    `- Neha 1, Tanvi 2, Rahul 3, … Manoj 12. Koi salary barabar nahi, isliye yahan RANK, DENSE_RANK aur ROW_NUMBER ek jaise hote.`),

  h('PARTITION BY: rank inside each group', 'PARTITION BY: har group ke andar rank'),
  p(`\`PARTITION BY department\` restarts the numbering for each department: every department has its own number 1. Partitions are like GROUP BY groups, but each row stays in the result.`,
    `\`PARTITION BY department\` har department ke liye numbering phir se shuru karta hai: har department ka apna number 1 hota hai. Partitions GROUP BY ke groups jaise hain, lekin har row result mein rehti hai.`),
  ex('Rank within department', 'Department ke andar rank', c`SELECT department, name, salary,
       RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank
FROM employees
ORDER BY department, dept_rank;`, 12,
    `- Engineering: Neha 1, Tanvi 2, Rahul 3, Sneha 4. HR: Kavya 1, Siddharth 2. Marketing: Farah 1, Harsh 2. Sales: Vikram 1, Pooja 2, Amit 3. Support: Manoj 1.
- The correlated-count version from the subqueries section gave the same numbers with much more code.`,
    `- Engineering: Neha 1, Tanvi 2, Rahul 3, Sneha 4. HR: Kavya 1, Siddharth 2. Marketing: Farah 1, Harsh 2. Sales: Vikram 1, Pooja 2, Amit 3. Support: Manoj 1.
- Subqueries section ka correlated-count version yahi numbers bahut zyada code se deta tha.`),
  ex('Rank within each subject', 'Har subject ke andar rank', c`SELECT subject, student_id, score,
       DENSE_RANK() OVER (PARTITION BY subject ORDER BY score DESC) AS place
FROM exam_scores
ORDER BY subject, place, student_id;`, 31,
    `- Each subject is ranked separately. In Physics, students 2 and 12 share place 2 (91), and the next score (88) is place 3 because DENSE_RANK doesn't skip.`,
    `- Har subject alag rank hota hai. Physics mein students 2 aur 12 place 2 (91) baantte hain, aur agla score (88) place 3 hai kyunki DENSE_RANK chhodta nahi.`),

  h('Filtering on a rank: top-N per group', 'Rank par filter: har group ke top-N'),
  p(`You **can't** use a window function in WHERE (\`WHERE RANK() OVER (…) = 1\` is an error), because windows are calculated after WHERE, in the SELECT step. Compute the rank in a **CTE or derived table**, then filter in the outer query. This "rank then filter" pattern answers every "top N per group" question.`,
    `WHERE mein window function **nahi** laga sakte (\`WHERE RANK() OVER (…) = 1\` error hai), kyunki windows WHERE ke baad, SELECT step mein nikalte hain. Rank ko **CTE ya derived table** mein nikaalo, phir bahar ki query mein filter karo. Ye "rank karo phir filter" pattern har "har group ke top N" sawaal ka jawab hai.`),
  ex('Top 2 earners in each department', 'Har department ke top 2 earners', c`WITH ranked AS (
  SELECT department, name, salary,
         DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rnk
  FROM employees
)
SELECT department, name, salary
FROM ranked
WHERE rnk <= 2
ORDER BY department, rnk;`, 9,
    `- Engineering: Neha, Tanvi; HR: Kavya, Siddharth; Marketing: Farah, Harsh; Sales: Vikram, Pooja; Support: Manoj → **9 rows**.
- This is the interview question "top three salaries per department" (with \`<= 3\`), where DENSE_RANK is required so that equal salaries count as one level.`,
    `- Engineering: Neha, Tanvi; HR: Kavya, Siddharth; Marketing: Farah, Harsh; Sales: Vikram, Pooja; Support: Manoj → **9 rows**.
- Ye interview question "har department ki top teen salaries" hai (\`<= 3\` ke saath), jahan DENSE_RANK zaroori hai taaki barabar salaries ek level gini jaayein.`),
  ex('Best sale of each rep', 'Har rep ki sabse achhi sale', c`WITH r AS (
  SELECT rep, id, product, amount,
         ROW_NUMBER() OVER (PARTITION BY rep ORDER BY amount DESC, id) AS rn
  FROM sales
  WHERE amount IS NOT NULL
)
SELECT rep, id, product, amount
FROM r
WHERE rn = 1
ORDER BY amount DESC;`, 7,
    `- ROW_NUMBER guarantees exactly **one** row per rep (ties broken by id). Vikas 63000, Sara 61000, Ravi 58000, Meena 55000, Kiran 54000, Deepa 51000, Arjun 50000.`,
    `- ROW_NUMBER har rep ki bilkul **ek** row pakki karta hai (barabari id se). Vikas 63000, Sara 61000, Ravi 58000, Meena 55000, Kiran 54000, Deepa 51000, Arjun 50000.`),

  h('NTILE: buckets of equal size', 'NTILE: barabar size ki baaltiyan'),
  p(`\`NTILE(n)\` splits the ordered rows into **n groups of (almost) equal size** and returns the group number: \`NTILE(4)\` gives quartiles 1–4, \`NTILE(10)\` deciles, \`NTILE(100)\` percentiles. Analysts use it for "top 25% of customers by spend", A/B/C classes, and binning a numeric feature for ML.`,
    `\`NTILE(n)\` sorted rows ko **n lagbhag barabar groups** mein baantta hai aur group number lautata hai: \`NTILE(4)\` quartiles 1–4, \`NTILE(10)\` deciles, \`NTILE(100)\` percentiles. Analysts ise "spend ke hisaab se top 25% customers", A/B/C classes, aur ML ke liye numeric feature ko bins mein baantne ke liye use karte hain.`),
  ex('Salary quartiles', 'Salary quartiles', c`SELECT name, salary,
       NTILE(4) OVER (ORDER BY salary DESC) AS quartile
FROM employees
ORDER BY salary DESC;`, 12,
    `- 12 people / 4 = 3 per group. Quartile 1 (top 25%): Neha, Tanvi, Rahul. Quartile 4: Amit, Siddharth, Manoj. If rows don't divide evenly, the first groups get one extra.`,
    `- 12 log / 4 = har group mein 3. Quartile 1 (top 25%): Neha, Tanvi, Rahul. Quartile 4: Amit, Siddharth, Manoj. Rows barabar na batein to pehle groups ko ek extra milta hai.`),

  h('The WINDOW clause', 'WINDOW clause'),
  p(`When several functions use the same window, name it once with \`WINDOW w AS (…)\` after WHERE/GROUP BY/HAVING and write \`OVER w\`. Supported by PostgreSQL, MySQL 8 and SQLite.`,
    `Jab kai functions same window use karein, use WHERE/GROUP BY/HAVING ke baad \`WINDOW w AS (…)\` se ek baar naam do aur \`OVER w\` likho. PostgreSQL, MySQL 8 aur SQLite support karte hain.`),
  ex('One named window, three functions', 'Ek naam wali window, teen functions', c`SELECT name, marks,
       ROW_NUMBER() OVER w AS row_num,
       RANK()       OVER w AS rnk,
       NTILE(3)     OVER w AS third
FROM students
WHERE marks IS NOT NULL
WINDOW w AS (ORDER BY marks DESC)
ORDER BY marks DESC;`, 11,
    `- All three use "marks high to low". 11 students in 3 groups: 4, 4, 3 rows.`,
    `- Teeno "marks zyada se kam" use karte hain. 11 students 3 groups mein: 4, 4, 3 rows.`),
  other('Not allowed in WHERE', 'WHERE mein allowed nahi', c`SELECT name FROM employees
WHERE RANK() OVER (ORDER BY salary DESC) = 1;
-- ERROR: misuse of window function RANK() / window functions are not allowed in WHERE`),
  tip(`Choosing a ranking function: need exactly N rows per group → **ROW_NUMBER** (with a tie-breaker). "Top 3 salaries" where equal salaries share a place → **DENSE_RANK**. Competition-style places (1, 2, 2, 4) → **RANK**.`,
    `Ranking function chunna: har group mein bilkul N rows chahiye → **ROW_NUMBER** (tie-breaker ke saath). "Top 3 salaries" jahan barabar salaries ek jagah baantein → **DENSE_RANK**. Competition jaise places (1, 2, 2, 4) → **RANK**.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT r FROM (SELECT student_id, RANK() OVER (ORDER BY score DESC) AS r FROM exam_scores WHERE subject = 'Maths') WHERE student_id = 2;", 5, 'Two students tie at 92 (rank 3), so 88 is rank 5.', 'Do students 92 par barabar (rank 3), isliye 88 rank 5.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT r FROM (SELECT student_id, DENSE_RANK() OVER (ORDER BY score DESC) AS r FROM exam_scores WHERE subject = 'Maths') WHERE student_id = 2;", 4, 'DENSE_RANK does not skip after the tie.', 'DENSE_RANK barabari ke baad chhodta nahi.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT MAX(r) FROM (SELECT ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary) AS r FROM employees);", 4, 'Engineering has 4 people.', 'Engineering mein 4 log.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT name FROM (SELECT name, ROW_NUMBER() OVER (ORDER BY price DESC) AS r FROM products) WHERE r = 2;", 'Laptop stand', 'Second most expensive.', 'Doosra sabse mehenga.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT * FROM (SELECT subject, RANK() OVER (PARTITION BY subject ORDER BY score DESC) AS r FROM exam_scores) WHERE r = 1;", 3, 'One top score per subject, no ties at the top.', 'Har subject ka ek top score, top par barabari nahi.'),
    mcq('Scores 90, 85, 85, 80 with RANK() give…', 'Scores 90, 85, 85, 80 par RANK() kya deta hai?', ['1, 2, 3, 4', '1, 2, 2, 3', '1, 2, 2, 4'], 2, 'RANK skips after a tie.', 'RANK barabari ke baad chhodta hai.'),
    mcq('Scores 90, 85, 85, 80 with DENSE_RANK() give…', 'Scores 90, 85, 85, 80 par DENSE_RANK() kya deta hai?', ['1, 2, 3, 4', '1, 2, 2, 3', '1, 2, 2, 4'], 1, 'DENSE_RANK never skips.', 'DENSE_RANK kabhi nahi chhodta.'),
    mcq('Why can\'t you write `WHERE ROW_NUMBER() OVER (…) = 1`?', '`WHERE ROW_NUMBER() OVER (…) = 1` kyun nahi likh sakte?', [['Window functions are computed after WHERE; use a CTE', 'Window functions WHERE ke baad nikalte hain; CTE use karo'], ['ROW_NUMBER needs GROUP BY', 'ROW_NUMBER ko GROUP BY chahiye'], ['It is allowed', 'Allowed hai']], 0, 'Rank in a CTE or derived table, then filter outside.', 'CTE ya derived table mein rank, phir bahar filter.'),
    mcq('What does PARTITION BY do?', 'PARTITION BY kya karta hai?', [['Restarts the window calculation for each group, keeping all rows', 'Har group ke liye window calculation phir shuru karta hai, saari rows rakhte hue'], ['Collapses each group to one row', 'Har group ko ek row bana deta hai'], ['Sorts the final result', 'Final result sort karta hai']], 0, 'That is the key difference from GROUP BY.', 'GROUP BY se yahi mukhya fark hai.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each product `name`, `price` and its **price rank** `rnk` (1 = most expensive) with RANK, sorted by rnk.', 'Har product ka `name`, `price` aur **price rank** `rnk` (1 = sabse mehenga) RANK se, rnk se sorted.', c`SELECT name, price, RANK() OVER (ORDER BY price DESC) AS rnk FROM products ORDER BY rnk;`, c`SELECT name, price,
       … OVER (ORDER BY price DESC) AS rnk
FROM products
`),
  task('Show each student `name`, `marks` and a **row number** `rn` by marks high to low (students with marks only), sorted by rn.', 'Har student ka `name`, `marks` aur marks zyada se kam ke hisaab se **row number** `rn` (sirf marks wale), rn se sorted.', c`SELECT name, marks, ROW_NUMBER() OVER (ORDER BY marks DESC) AS rn FROM students WHERE marks IS NOT NULL ORDER BY rn;`),
  task('Show each employee `name`, `department`, `salary` and `dept_rank` (RANK by salary high to low **within department**), sorted by department then dept_rank.', 'Har employee ka `name`, `department`, `salary` aur `dept_rank` (**department ke andar** salary zyada se kam par RANK), department phir dept_rank se sorted.', c`SELECT name, department, salary, RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank FROM employees ORDER BY department, dept_rank;`),
  task('Show each product `name`, `category`, `price` and its rank **within its category** `cat_rank` (cheapest = 1), sorted by category then cat_rank.', 'Har product ka `name`, `category`, `price` aur **apni category mein** rank `cat_rank` (sabse sasta = 1), category phir cat_rank se sorted.', c`SELECT name, category, price, RANK() OVER (PARTITION BY category ORDER BY price) AS cat_rank FROM products ORDER BY category, cat_rank;`),
  task('Show `student_id`, `score` and **both** `rnk` (RANK) and `dense` (DENSE_RANK) for **English** scores, high to low, sorted by score desc then student_id.', '**English** scores ke `student_id`, `score` aur **dono** `rnk` (RANK) aur `dense` (DENSE_RANK), zyada se kam, score desc phir student_id se sorted.', c`SELECT student_id, score, RANK() OVER (ORDER BY score DESC) AS rnk, DENSE_RANK() OVER (ORDER BY score DESC) AS dense FROM exam_scores WHERE subject = 'English' ORDER BY score DESC, student_id;`),
  task('Show the **top earner** in each department (`department`, `name`, `salary`) using ROW_NUMBER in a CTE, sorted by department.', 'CTE mein ROW_NUMBER se har department ka **top earner** (`department`, `name`, `salary`), department se sorted.', c`WITH r AS (SELECT department, name, salary, ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn FROM employees) SELECT department, name, salary FROM r WHERE rn = 1 ORDER BY department;`),
  task('Show the **2 cheapest products in each category** (`category`, `name`, `price`), sorted by category then price.', '**Har category ke 2 sabse saste products** (`category`, `name`, `price`), category phir price se sorted.', c`WITH r AS (SELECT category, name, price, ROW_NUMBER() OVER (PARTITION BY category ORDER BY price) AS rn FROM products) SELECT category, name, price FROM r WHERE rn <= 2 ORDER BY category, price;`),
  task('Show the **top scorer(s) in each subject** (ties included): `subject`, `student_id`, `score`, sorted by subject then student_id.', '**Har subject ke top scorer(s)** (barabari samet): `subject`, `student_id`, `score`, subject phir student_id se sorted.', c`WITH r AS (SELECT subject, student_id, score, RANK() OVER (PARTITION BY subject ORDER BY score DESC) AS rk FROM exam_scores) SELECT subject, student_id, score FROM r WHERE rk = 1 ORDER BY subject, student_id;`),
  task('Show the **top 3 distinct Maths scores** with every student who has them (DENSE_RANK ≤ 3): `student_id`, `score`, sorted by score desc then student_id.', '**Top 3 alag Maths scores** aur unke har student (DENSE_RANK ≤ 3): `student_id`, `score`, score desc phir student_id se sorted.', c`WITH r AS (SELECT student_id, score, DENSE_RANK() OVER (ORDER BY score DESC) AS d FROM exam_scores WHERE subject = 'Maths') SELECT student_id, score FROM r WHERE d <= 3 ORDER BY score DESC, student_id;`),
  task('Show the **biggest sale of each region** (`region`, `id`, `amount`) using ROW_NUMBER (ignore NULL amounts), sorted by region.', 'ROW_NUMBER se **har region ki sabse badi sale** (`region`, `id`, `amount`) (NULL amounts chhodo), region se sorted.', c`WITH r AS (SELECT region, id, amount, ROW_NUMBER() OVER (PARTITION BY region ORDER BY amount DESC) AS rn FROM sales WHERE amount IS NOT NULL) SELECT region, id, amount FROM r WHERE rn = 1 ORDER BY region;`),
  task('Show the **latest order of each customer**: `customer_id`, `id`, `order_date` (latest date, then highest id), sorted by customer_id.', '**Har customer ka latest order**: `customer_id`, `id`, `order_date` (latest date, phir sabse badi id), customer_id se sorted.', c`WITH r AS (SELECT customer_id, id, order_date, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, id DESC) AS rn FROM orders) SELECT customer_id, id, order_date FROM r WHERE rn = 1 ORDER BY customer_id;`),
  task('Show the **first order of each customer**: `customer_id`, `id`, `order_date`, sorted by customer_id.', '**Har customer ka pehla order**: `customer_id`, `id`, `order_date`, customer_id se sorted.', c`WITH r AS (SELECT customer_id, id, order_date, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date, id) AS rn FROM orders) SELECT customer_id, id, order_date FROM r WHERE rn = 1 ORDER BY customer_id;`),
  task('Show each student `name`, `marks` and their **quartile** by marks `q` (`NTILE(4)`, high to low), students with marks only, sorted by marks desc.', 'Har student ka `name`, `marks` aur marks par **quartile** `q` (`NTILE(4)`, zyada se kam), sirf marks wale, marks desc se sorted.', c`SELECT name, marks, NTILE(4) OVER (ORDER BY marks DESC) AS q FROM students WHERE marks IS NOT NULL ORDER BY marks DESC;`),
  task('Split sales (with an amount) into **3 bands** by amount high to low with `NTILE(3)`, and show each `band` with the number of sales `n` and the smallest amount `min_amount`.', 'Amount wali sales ko amount zyada se kam par `NTILE(3)` se **3 bands** mein baanto, aur har `band` ki ginti `n` aur sabse chhota amount `min_amount` dikhao.', c`WITH b AS (SELECT amount, NTILE(3) OVER (ORDER BY amount DESC) AS band FROM sales WHERE amount IS NOT NULL) SELECT band, COUNT(*) AS n, MIN(amount) AS min_amount FROM b GROUP BY band ORDER BY band;`),
  task('Show each rep\'s **total revenue** and its rank `rnk` among reps (DENSE_RANK, highest = 1), sorted by rnk then rep.', 'Har rep ka **kul revenue** aur reps mein rank `rnk` (DENSE_RANK, sabse zyada = 1), rnk phir rep se sorted.', c`SELECT rep, SUM(amount) AS revenue, DENSE_RANK() OVER (ORDER BY SUM(amount) DESC) AS rnk FROM sales GROUP BY rep ORDER BY rnk, rep;`),
  task('Show each region and product with revenue `revenue` and the product\'s rank **inside the region** `rnk` (by revenue, high to low), sorted by region then rnk.', 'Har region aur product ka revenue `revenue` aur **region ke andar** product ka rank `rnk` (revenue zyada se kam), region phir rnk se sorted.', c`SELECT region, product, SUM(amount) AS revenue, RANK() OVER (PARTITION BY region ORDER BY SUM(amount) DESC) AS rnk FROM sales GROUP BY region, product ORDER BY region, rnk;`),
  task('Show the **best-selling product in each region** (by revenue): `region`, `product`, `revenue`, sorted by region.', '**Har region ka sabse zyada bikne wala product** (revenue se): `region`, `product`, `revenue`, region se sorted.', c`WITH r AS (SELECT region, product, SUM(amount) AS revenue, RANK() OVER (PARTITION BY region ORDER BY SUM(amount) DESC) AS rk FROM sales GROUP BY region, product) SELECT region, product, revenue FROM r WHERE rk = 1 ORDER BY region;`),
  task('Show the **second highest salary** using DENSE_RANK (one value, `second_highest`).', 'DENSE_RANK se **doosri sabse zyada salary** (ek value, `second_highest`).', c`SELECT salary AS second_highest FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS d FROM employees) WHERE d = 2;`),
  task('Show each city in weather, `record_date` and `temperature` of the **2 hottest days per city** (ROW_NUMBER, ties by earlier date), sorted by city then temperature desc.', 'Weather mein har city ke **2 sabse garam din** ka `city`, `record_date`, `temperature` (ROW_NUMBER, barabari pehli date se), city phir temperature desc se sorted.', c`WITH r AS (SELECT city, record_date, temperature, ROW_NUMBER() OVER (PARTITION BY city ORDER BY temperature DESC, record_date) AS rn FROM weather) SELECT city, record_date, temperature FROM r WHERE rn <= 2 ORDER BY city, temperature DESC;`),
  task('Using a named window `w` (ORDER BY salary DESC), show each employee `name`, `salary`, `ROW_NUMBER() OVER w` as `rn` and `NTILE(3) OVER w` as `band`, sorted by salary desc.', 'Naam wali window `w` (ORDER BY salary DESC) se har employee ka `name`, `salary`, `ROW_NUMBER() OVER w` as `rn` aur `NTILE(3) OVER w` as `band`, salary desc se sorted.', c`SELECT name, salary, ROW_NUMBER() OVER w AS rn, NTILE(3) OVER w AS band FROM employees WINDOW w AS (ORDER BY salary DESC) ORDER BY salary DESC;`),
);
