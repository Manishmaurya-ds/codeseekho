// SQL › Summarising data › GROUP BY: one summary row per group. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('group-by', 'GROUP BY: a summary for every group', 'GROUP BY: har group ki summary',
  p(`An aggregate on its own gives one number for the whole table. Most real questions are "**per something**": revenue **per region**, employees **per department**, average marks **per course**, orders **per customer**, sales **per month**. **\`GROUP BY\`** splits the rows into groups that share the same value, and the aggregates are then calculated **separately for each group**: one output row per group.

This is the single most important analytics pattern in SQL. It is the same idea as a **pivot table** in Excel and \`df.groupby('region')['amount'].sum()\` in pandas. This lesson covers grouping by one and several columns, by expressions (month, price band), the golden rule of what may appear in \`SELECT\`, sorting and limiting groups, and how NULL forms its own group.`,
    `Akela aggregate poori table ka ek number deta hai. Zyaadatar asli sawaal "**har kisi ke liye**" hote hain: **har region** ka revenue, **har department** ke employees, **har course** ke average marks, **har customer** ke orders, **har mahine** ki sales. **\`GROUP BY\`** same value wali rows ko groups mein baant deta hai, phir aggregates **har group ke liye alag** nikalte hain: har group ki ek output row.

Ye SQL ka sabse zaroori analytics pattern hai. Excel ki **pivot table** aur pandas ke \`df.groupby('region')['amount'].sum()\` wala hi idea hai. Ye lesson ek aur kai columns se grouping, expressions se (mahina, price band), \`SELECT\` mein kya aa sakta hai ka sunehra niyam, groups ko sort aur limit karna, aur NULL ka apna group banna sikhata hai.`),

  h('How GROUP BY works', 'GROUP BY kaise kaam karta hai'),
  p(`\`\`\`sql
SELECT department, COUNT(*) AS people
FROM employees
GROUP BY department;
\`\`\`

1. **FROM**: take the 12 employees.
2. **GROUP BY department**: put rows with the same department into one pile: Engineering (4 rows), HR (2), Marketing (2), Sales (3), Support (1).
3. **SELECT**: for each pile, output the department and \`COUNT(*)\` of that pile.

The **golden rule**: every column in \`SELECT\` must either be **in the GROUP BY** or be **inside an aggregate**. \`SELECT department, name, COUNT(*) … GROUP BY department\` is wrong: a department has several names, so which one should be shown? PostgreSQL and strict MySQL give an error; SQLite picks an arbitrary row's name, which is a silent bug.`,
    `\`\`\`sql
SELECT department, COUNT(*) AS people
FROM employees
GROUP BY department;
\`\`\`

1. **FROM**: 12 employees lo.
2. **GROUP BY department**: same department wali rows ko ek dher mein rakho: Engineering (4 rows), HR (2), Marketing (2), Sales (3), Support (1).
3. **SELECT**: har dher ke liye department aur us dher ka \`COUNT(*)\` do.

**Sunehra niyam**: \`SELECT\` ka har column ya to **GROUP BY mein** ho ya **aggregate ke andar**. \`SELECT department, name, COUNT(*) … GROUP BY department\` galat hai: ek department mein kai naam hain, to kaunsa dikhaye? PostgreSQL aur strict MySQL error dete hain; SQLite kisi bhi row ka naam utha leta hai, jo chupa bug hai.`),
  ex('Employees per department', 'Har department ke employees', c`SELECT department, COUNT(*) AS people
FROM employees
GROUP BY department;`, 5,
    `- 12 rows go in, **5 rows** come out: Engineering 4, HR 2, Marketing 2, Sales 3, Support 1.`,
    `- 12 rows andar, **5 rows** bahar: Engineering 4, HR 2, Marketing 2, Sales 3, Support 1.`),
  ex('Several aggregates per group', 'Har group mein kai aggregates', c`SELECT department,
       COUNT(*)            AS people,
       SUM(salary)         AS payroll,
       ROUND(AVG(salary))  AS avg_salary,
       MIN(salary)         AS lowest,
       MAX(salary)         AS highest
FROM employees
GROUP BY department
ORDER BY payroll DESC;`, 5,
    `- Engineering: 4 people, payroll 535000, average 133750, from 98000 to 185000. Sales 210000, Marketing 149000, HR 127000, Support 45000.
- \`ORDER BY payroll DESC\` sorts the **groups** using the alias of an aggregate.`,
    `- Engineering: 4 log, payroll 535000, average 133750, 98000 se 185000. Sales 210000, Marketing 149000, HR 127000, Support 45000.
- \`ORDER BY payroll DESC\` aggregate ke alias se **groups** ko sort karta hai.`),
  ex('Revenue per region', 'Har region ka revenue', c`SELECT region,
       COUNT(*)           AS sales,
       SUM(amount)        AS revenue,
       ROUND(AVG(amount)) AS avg_sale
FROM sales
GROUP BY region
ORDER BY revenue DESC;`, 4,
    `- West 277000 (7 sales), North 252000 (8), South 208500 (8, one with no amount), East 183500 (6).`,
    `- West 277000 (7 sales), North 252000 (8), South 208500 (8, ek bina amount), East 183500 (6).`),
  ex('Average marks per course', 'Har course ke average marks', c`SELECT course,
       COUNT(*)              AS students,
       COUNT(marks)          AS with_marks,
       ROUND(AVG(marks), 1)  AS avg_marks
FROM students
GROUP BY course
ORDER BY avg_marks DESC;`, 4,
    `- Data Science 81.7 (4 students, but only 3 marks are averaged), Machine Learning 81.3, Cyber Security 78.0, Web Development 76.3.`,
    `- Data Science 81.7 (4 students, lekin sirf 3 marks ka average), Machine Learning 81.3, Cyber Security 78.0, Web Development 76.3.`),
  other('The golden rule broken', 'Sunehra niyam toota', c`SELECT department, name, COUNT(*)      -- name is neither grouped nor aggregated
FROM employees
GROUP BY department;
-- PostgreSQL: column "employees.name" must appear in the GROUP BY clause or be used in an aggregate function`),

  h('Grouping by several columns', 'Kai columns se grouping'),
  p(`\`GROUP BY a, b\` makes one group for each **combination** of a and b that exists. Region **and** product gives "Laptop sales in the North", "Phone sales in the North", and so on. The order of columns in GROUP BY doesn't change the groups, only the default look; use \`ORDER BY\` to control the order of rows.`,
    `\`GROUP BY a, b\` a aur b ke har maujood **combination** ka ek group banata hai. Region **aur** product se "North mein Laptop sales", "North mein Phone sales", aise groups bante hain. GROUP BY mein columns ka kram groups nahi badalta; rows ka kram \`ORDER BY\` se tay karo.`),
  ex('Revenue per region and product', 'Har region aur product ka revenue', c`SELECT region, product,
       COUNT(*)    AS n,
       SUM(amount) AS revenue
FROM sales
GROUP BY region, product
ORDER BY region, revenue DESC;`, 12,
    `- 4 regions × 3 products = **12 groups**. East: Laptop 99000, Tablet 48500, Phone 36000, sorted by revenue inside the region.`,
    `- 4 regions × 3 products = **12 groups**. East: Laptop 99000, Tablet 48500, Phone 36000, region ke andar revenue se sorted.`),
  ex('Employees per department and city', 'Har department aur city ke employees', c`SELECT department, city, COUNT(*) AS people
FROM employees
GROUP BY department, city
ORDER BY department, city;`, 10,
    `- 10 combinations. Engineering appears 3 times (Bengaluru 2, Hyderabad 1, Pune 1).`,
    `- 10 combinations. Engineering 3 baar aata hai (Bengaluru 2, Hyderabad 1, Pune 1).`),

  h('Grouping by an expression', 'Expression se grouping'),
  p(`You can group by a **calculation**, not just a column: the month of a date, a price band from \`CASE\`, the first letter of a name. Repeat the expression in GROUP BY, or (in SQLite, MySQL and PostgreSQL) group by its **alias** from SELECT.`,
    `Sirf column nahi, **calculation** se bhi group kar sakte ho: date ka mahina, \`CASE\` se price band, naam ka pehla letter. Expression GROUP BY mein dohrao, ya (SQLite, MySQL aur PostgreSQL mein) SELECT ke uske **alias** se group karo.`),
  ex('Revenue per month', 'Har mahine ka revenue', c`SELECT strftime('%Y-%m', sale_date) AS month,
       COUNT(*)    AS sales,
       SUM(amount) AS revenue
FROM sales
GROUP BY month
ORDER BY month;`, 6,
    `- One row per month, January to June: 2026-01 171000, 2026-02 137500, 2026-03 163500, 2026-04 177000, 2026-05 161000, 2026-06 111000 (June includes the sale with no amount).
- Monthly revenue is the most common chart in any business dashboard.`,
    `- Har mahine ki ek row, January se June: 2026-01 171000, 2026-02 137500, 2026-03 163500, 2026-04 177000, 2026-05 161000, 2026-06 111000 (June mein bina amount wali sale bhi hai).
- Monthly revenue kisi bhi business dashboard ka sabse aam chart hai.`),
  ex('Products per price band', 'Har price band ke products', c`SELECT CASE
         WHEN price < 200  THEN 'Budget'
         WHEN price < 1000 THEN 'Mid-range'
         ELSE 'Premium'
       END AS band,
       COUNT(*)   AS products,
       SUM(stock) AS units
FROM products
GROUP BY band
ORDER BY products DESC;`, 3,
    `- Mid-range 5 products (190 units), Budget 3 (920), Premium 2 (55). Grouping by a CASE is how you build histograms and segments.`,
    `- Mid-range 5 products (190 units), Budget 3 (920), Premium 2 (55). CASE se grouping se histograms aur segments bante hain.`),
  ex('Students by first letter of name', 'Naam ke pehle letter se students', c`SELECT substr(name, 1, 1) AS letter, COUNT(*) AS students
FROM students
GROUP BY letter
ORDER BY students DESC, letter;`, 9,
    `- A has 4 (Aarav, Ananya, Arjun, Aditya); every other first letter has 1 → **9 groups**.`,
    `- A ke 4 (Aarav, Ananya, Arjun, Aditya); baaki har pehle letter ka 1 → **9 groups**.`),

  h('Groups with WHERE, ORDER BY and LIMIT', 'WHERE, ORDER BY aur LIMIT ke saath groups'),
  p(`The full order of a grouped query is:

\`\`\`sql
SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT …;
\`\`\`

and it **runs** in this order: FROM → WHERE (filter rows) → GROUP BY (make groups) → HAVING (filter groups, next lesson) → SELECT → ORDER BY → LIMIT. So \`WHERE\` decides **which rows go into the groups**, and \`ORDER BY … LIMIT\` gives "top N groups".`,
    `Grouped query ka poora kram:

\`\`\`sql
SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT …;
\`\`\`

aur ye is kram mein **chalti** hai: FROM → WHERE (rows filter) → GROUP BY (groups banao) → HAVING (groups filter, agla lesson) → SELECT → ORDER BY → LIMIT. To \`WHERE\` tay karta hai ki **kaunsi rows groups mein jaati hain**, aur \`ORDER BY … LIMIT\` "top N groups" deta hai.`),
  ex('Top 3 reps by revenue in the first quarter', 'Pehli timahi mein revenue se top 3 reps', c`SELECT rep, COUNT(*) AS sales, SUM(amount) AS revenue
FROM sales
WHERE sale_date < '2026-04-01'
GROUP BY rep
ORDER BY revenue DESC
LIMIT 3;`, 3,
    `- WHERE keeps January–March sales, GROUP BY totals them per rep, ORDER BY + LIMIT keep the best 3: Ravi 125000, Sara 106000, Arjun 91500.`,
    `- WHERE January–March ki sales rakhta hai, GROUP BY har rep ka jod nikalta hai, ORDER BY + LIMIT best 3 rakhte hain: Ravi 125000, Sara 106000, Arjun 91500.`),
  ex('Customers by number of orders', 'Orders ki ginti se customers', c`SELECT customer_id, COUNT(*) AS orders, SUM(quantity) AS units
FROM orders
GROUP BY customer_id
ORDER BY orders DESC, customer_id;`, 6,
    `- Customer 1 has 3 orders (12 units); customers 2–5 have 2; customer 6 has 1. The join lessons will show names instead of ids.`,
    `- Customer 1 ke 3 orders (12 units); customers 2–5 ke 2; customer 6 ka 1. Join lessons ids ki jagah naam dikhayenge.`),

  h('NULL forms its own group', 'NULL apna group banata hai'),
  ex('Employees grouped by manager', 'Manager se grouped employees', c`SELECT manager_id, COUNT(*) AS reports
FROM employees
GROUP BY manager_id
ORDER BY manager_id;`, 5,
    `- All NULLs are put together into **one** group (the 5 heads), just as \`DISTINCT\` does. Manager 1 (Neha) has 3 reports, managers 4 and 9 have 2 and 1, manager 7 has 1.`,
    `- Saare NULL **ek** group mein jaate hain (5 heads), bilkul \`DISTINCT\` jaisa. Manager 1 (Neha) ke 3 reports, manager 4 ke 2, manager 7 aur 9 ka 1-1.`),
  tip(`Think of GROUP BY as "split → apply → combine": split rows into groups, apply an aggregate to each, combine the answers into a table. pandas uses exactly these words for \`groupby\`.`,
    `GROUP BY ko "split → apply → combine" socho: rows ko groups mein baanto, har ek par aggregate lagao, jawab ek table mein jodo. pandas \`groupby\` ke liye yahi shabd use karta hai.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT category, COUNT(*) FROM products GROUP BY category;', 3, 'One row per category.', 'Har category ki ek row.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT rep, SUM(amount) FROM sales GROUP BY rep;', 7, 'Seven reps.', 'Saat reps.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT city, COUNT(*) FROM weather GROUP BY city;', 2, 'Delhi and Mumbai.', 'Delhi aur Mumbai.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT subject, student_id FROM exam_scores GROUP BY subject, student_id;', 31, 'Every (subject, student) pair is already unique.', 'Har (subject, student) jodi pehle se unique hai.'),
    valq('What is the first value?', 'Pehli value kya hai?', 'SELECT product FROM sales GROUP BY product ORDER BY SUM(amount) DESC;', 'Laptop', 'Laptops bring 553000.', 'Laptops se 553000.'),
    valq('What is the first value?', 'Pehli value kya hai?', 'SELECT COUNT(*) FROM students GROUP BY course ORDER BY COUNT(*) DESC;', 4, 'Data Science has 4 students.', 'Data Science mein 4 students.'),
    valq('What is the first value?', 'Pehli value kya hai?', "SELECT SUM(quantity) FROM orders GROUP BY customer_id ORDER BY customer_id;", 12, 'Customer 1 ordered 12 units.', 'Customer 1 ne 12 units order kiye.'),
    mcq('Which column can appear in SELECT with `GROUP BY department`?', '`GROUP BY department` ke saath SELECT mein kaunsa column aa sakta hai?', ['name', 'salary', 'department', 'city'], 2, 'Only grouped columns or aggregates (like SUM(salary)).', 'Sirf grouped columns ya aggregates (jaise SUM(salary)).'),
    mcq('Which clause decides which rows go into the groups?', 'Kaunsa clause tay karta hai ki kaunsi rows groups mein jaayengi?', ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], 0, 'WHERE runs before GROUP BY; HAVING filters whole groups afterwards.', 'WHERE, GROUP BY se pehle; HAVING baad mein poore groups filter karta hai.'),
    mcq('How many groups do NULL values form?', 'NULL values kitne groups banati hain?', [['One', 'Ek'], ['One per NULL', 'Har NULL ka ek'], ['None, they are dropped', 'Koi nahi, hat jaati hain']], 0, 'All NULLs share one group.', 'Saare NULL ek group mein.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each `category` and its number of products named `n`.', 'Har `category` aur uske products ki ginti, naam `n`.', c`SELECT category, COUNT(*) AS n FROM products GROUP BY category;`, c`SELECT category, COUNT(*) AS n
FROM products
`),
  task('Show each `course` and its number of students named `students`.', 'Har `course` aur uske students ki ginti, naam `students`.', c`SELECT course, COUNT(*) AS students FROM students GROUP BY course;`),
  task('Show each `city` and its number of employees named `staff`, most staff first, ties by city.', 'Har `city` aur uske employees ki ginti, naam `staff`, zyada pehle, barabari city se.', c`SELECT city, COUNT(*) AS staff FROM employees GROUP BY city ORDER BY staff DESC, city;`),
  task('Show each `department` and its **total salary** named `payroll`.', 'Har `department` aur uski **kul salary**, naam `payroll`.', c`SELECT department, SUM(salary) AS payroll FROM employees GROUP BY department;`),
  task('Show each `department` and its **average salary rounded** named `avg_salary`, highest first.', 'Har `department` aur **round kiya average salary**, naam `avg_salary`, sabse zyada pehle.', c`SELECT department, ROUND(AVG(salary)) AS avg_salary FROM employees GROUP BY department ORDER BY avg_salary DESC;`),
  task('Show each `product` and its **total sales amount** named `revenue`.', 'Har `product` aur uski **kul sales amount**, naam `revenue`.', c`SELECT product, SUM(amount) AS revenue FROM sales GROUP BY product;`),
  task('Show each `rep`, number of sales `n` and total `revenue`, best rep first.', 'Har `rep`, sales ki ginti `n` aur kul `revenue`, best rep pehle.', c`SELECT rep, COUNT(*) AS n, SUM(amount) AS revenue FROM sales GROUP BY rep ORDER BY revenue DESC;`),
  task('Show each `subject` and its **average score** rounded to 1 decimal named `avg_score`.', 'Har `subject` aur uska **average score** 1 decimal round, naam `avg_score`.', c`SELECT subject, ROUND(AVG(score), 1) AS avg_score FROM exam_scores GROUP BY subject;`),
  task('Show each `subject` with its **highest** and **lowest** score as `top` and `bottom`.', 'Har `subject` ka **sabse zyada** aur **sabse kam** score, `top` aur `bottom`.', c`SELECT subject, MAX(score) AS top, MIN(score) AS bottom FROM exam_scores GROUP BY subject;`),
  task('Show each `student_id` and their **total score** across subjects named `total`, highest first, ties by student_id.', 'Har `student_id` aur subjects mein **kul score**, naam `total`, sabse zyada pehle, barabari student_id se.', c`SELECT student_id, SUM(score) AS total FROM exam_scores GROUP BY student_id ORDER BY total DESC, student_id;`),
  task('Show each `city` in weather with its **average** temperature (1 decimal) `avg_t` and **hottest** `max_t`.', 'Weather ki har `city` ka **average** temperature (1 decimal) `avg_t` aur **sabse garam** `max_t`.', c`SELECT city, ROUND(AVG(temperature), 1) AS avg_t, MAX(temperature) AS max_t FROM weather GROUP BY city;`),
  task('Show each `account` and its **balance** (deposits minus withdrawals) named `balance`.', 'Har `account` aur uska **balance** (deposits minus withdrawals), naam `balance`.', c`SELECT account, SUM(CASE WHEN txn_type = 'deposit' THEN amount ELSE -amount END) AS balance FROM transactions GROUP BY account;`),
  task('Show each payment `method`, number of payments `n` and total `amount`.', 'Har payment `method`, payments ki ginti `n` aur kul `amount`.', c`SELECT method, COUNT(*) AS n, SUM(amount) AS amount FROM payments GROUP BY method;`),
  task('Show each `user_id` and the number of **different days** they logged in, named `active_days`.', 'Har `user_id` aur kitne **alag dinon** login kiya, naam `active_days`.', c`SELECT user_id, COUNT(DISTINCT login_date) AS active_days FROM logins GROUP BY user_id;`),
  task('Show each `region` and `product` pair with its total `revenue`, sorted by region then product.', 'Har `region` aur `product` jodi ka kul `revenue`, region phir product se sorted.', c`SELECT region, product, SUM(amount) AS revenue FROM sales GROUP BY region, product ORDER BY region, product;`),
  task('Show revenue **per month** (`strftime(\'%Y-%m\', sale_date)` named `month`) for **Laptop** sales only, in month order.', 'Sirf **Laptop** sales ka **har mahine** ka revenue (`strftime(\'%Y-%m\', sale_date)` naam `month`), mahine ke kram mein.', c`SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue FROM sales WHERE product = 'Laptop' GROUP BY month ORDER BY month;`),
  task('Show the number of employees who joined **each year** (`strftime(\'%Y\', joined_on)` named `year`) as `hires`, in year order.', '**Har saal** jude employees ki ginti (`strftime(\'%Y\', joined_on)` naam `year`) `hires`, saal ke kram mein.', c`SELECT strftime('%Y', joined_on) AS year, COUNT(*) AS hires FROM employees GROUP BY year ORDER BY year;`),
  task('Group students into `Teen` (age < 20) and `Adult` and show each group `age_group` with its count `n`.', 'Students ko `Teen` (age < 20) aur `Adult` mein baanto aur har group `age_group` ki ginti `n` dikhao.', c`SELECT CASE WHEN age < 20 THEN 'Teen' ELSE 'Adult' END AS age_group, COUNT(*) AS n FROM students GROUP BY age_group;`),
  task('Show the **top 2 customers** by total units ordered: `customer_id` and `units`.', 'Order kiye kul units se **top 2 customers**: `customer_id` aur `units`.', c`SELECT customer_id, SUM(quantity) AS units FROM orders GROUP BY customer_id ORDER BY units DESC LIMIT 2;`),
  task('Show each `course_id` from enrollments with the number of students `enrolled`, most popular first, ties by course_id.', 'Enrollments ka har `course_id` aur students ki ginti `enrolled`, sabse popular pehle, barabari course_id se.', c`SELECT course_id, COUNT(*) AS enrolled FROM enrollments GROUP BY course_id ORDER BY enrolled DESC, course_id;`),
);
