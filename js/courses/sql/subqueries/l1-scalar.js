// SQL › Subqueries and CTEs › Subqueries that return one value. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('subqueries', 'Subqueries: a query inside a query', 'Subqueries: query ke andar query',
  p(`Some questions need an answer **before** they can be asked. "Which products cost more than the **average** price?" You first need the average (632.4), then the products above it. A **subquery** is a complete \`SELECT\` written in brackets inside another query; the database runs it and uses its result. You've already met a few; this section covers subqueries properly.

This lesson is about **scalar subqueries**: subqueries that return **exactly one value** (one row, one column). You can use one anywhere a single value fits: in \`WHERE\`, in \`SELECT\` (as a new column), in \`HAVING\`, in calculations. Later lessons cover subqueries that return lists (\`IN\`), correlated subqueries (\`EXISTS\`), subqueries used as tables (derived tables) and named subqueries (CTEs).`,
    `Kuch sawaal poochhne se **pehle** ek jawab chahiye. "Kaunse products **average** price se mehenge hain?" Pehle average chahiye (632.4), phir usse upar ke products. **Subquery** brackets mein likhi poori \`SELECT\` hai jo doosri query ke andar hoti hai; database use chalata hai aur uska result use karta hai. Kuch aap pehle dekh chuke ho; ye section subqueries ko achchhe se sikhata hai.

Ye lesson **scalar subqueries** ke baare mein hai: aisi subqueries jo **bilkul ek value** (ek row, ek column) lautati hain. Inhe kahin bhi use kar sakte ho jahan ek value aa sakti hai: \`WHERE\` mein, \`SELECT\` mein (naya column), \`HAVING\` mein, calculations mein. Aage ke lessons list lautane wali subqueries (\`IN\`), correlated subqueries (\`EXISTS\`), table ki tarah use hone wali subqueries (derived tables) aur naam wali subqueries (CTEs) sikhate hain.`),

  h('Scalar subqueries in WHERE', 'WHERE mein scalar subqueries'),
  p(`\`\`\`sql
SELECT name, price
FROM products
WHERE price > (SELECT AVG(price) FROM products);
\`\`\`

1. The **inner query** \`SELECT AVG(price) FROM products\` runs first and gives 632.4.
2. The **outer query** then runs as if you had typed \`WHERE price > 632.4\`.

The subquery must return **one value**: if it returned several rows, \`>\` wouldn't know which to compare with (SQLite quietly uses the first row; PostgreSQL and MySQL raise an error). If it returns **no rows**, the value is NULL.`,
    `\`\`\`sql
SELECT name, price
FROM products
WHERE price > (SELECT AVG(price) FROM products);
\`\`\`

1. **Andar ki query** \`SELECT AVG(price) FROM products\` pehle chalti hai aur 632.4 deti hai.
2. Phir **bahar ki query** aise chalti hai jaise aapne \`WHERE price > 632.4\` likha ho.

Subquery ko **ek value** lautani chahiye: kai rows lautaye to \`>\` ko pata nahi kis se compare kare (SQLite chup-chaap pehli row le leta hai; PostgreSQL aur MySQL error dete hain). **Koi row nahi** lautaye to value NULL hoti hai.`),
  ex('Products above the average price', 'Average price se mehenge products', c`SELECT name, price
FROM products
WHERE price > (SELECT AVG(price) FROM products)
ORDER BY price DESC;`, 5,
    `- Average = 632.4. Backpack, Laptop stand, Calculator, Desk lamp, Wireless mouse → **5 rows**. If prices change tomorrow, the query still works: the average is recomputed every run.`,
    `- Average = 632.4. Backpack, Laptop stand, Calculator, Desk lamp, Wireless mouse → **5 rows**. Kal prices badlein to bhi query chalegi: average har run mein dobara nikalta hai.`),
  ex('The highest-paid employee', 'Sabse zyada salary wala employee', c`SELECT name, department, salary
FROM employees
WHERE salary = (SELECT MAX(salary) FROM employees);`, 1,
    `- Neha Kapoor (185000). Unlike \`ORDER BY salary DESC LIMIT 1\`, this returns **all** people tied for the top salary, if there are several.`,
    `- Neha Kapoor (185000). \`ORDER BY salary DESC LIMIT 1\` ke ulat, ye top salary par barabar **saare** logon ko lautata hai, agar kai hon.`),
  ex('Second highest salary', 'Doosri sabse zyada salary', c`SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);`, 1,
    `- The inner query finds the top salary (185000); the outer finds the biggest salary **below** it: **132000**.
- This is the classic answer to the interview question "second highest salary": it ignores duplicates of the top salary and returns **NULL** (not "no rows") when there is no second salary, exactly as the problem asks.`,
    `- Andar ki query top salary (185000) dhoondhti hai; bahar ki usse **neeche** ki sabse badi salary: **132000**.
- Ye interview question "doosri sabse zyada salary" ka mashhoor jawab hai: top salary ke duplicates ignore karta hai aur doosri salary na ho to **NULL** lautata hai ("no rows" nahi), bilkul jaise problem maangti hai.`),
  ex('The earliest joiner', 'Sabse pehle juda', c`SELECT name, joined_on
FROM employees
WHERE joined_on = (SELECT MIN(joined_on) FROM employees);`, 1,
    `- MIN works on dates too: Neha Kapoor, 2018-06-01.`,
    `- MIN dates par bhi chalta hai: Neha Kapoor, 2018-06-01.`),
  ex('A subquery with its own WHERE', 'Apne WHERE wali subquery', c`SELECT id, rep, amount
FROM sales
WHERE product = 'Phone'
  AND amount > (SELECT AVG(amount) FROM sales WHERE product = 'Phone');`, 5,
    `- The inner query averages **phone** sales only (17150); the outer keeps phone sales above that → **5 rows**: 18000, 17500, 19000, 18500, 20000.`,
    `- Andar ki query sirf **phone** sales ka average (17150) nikalti hai; bahar ki usse upar ki phone sales rakhti hai → **5 rows**: 18000, 17500, 19000, 18500, 20000.`),

  h('Scalar subqueries in SELECT', 'SELECT mein scalar subqueries'),
  p(`A scalar subquery in the \`SELECT\` list adds the **same value to every row**, which is handy for comparing each row with an overall figure: difference from the average, share of the total, distance from the maximum.`,
    `\`SELECT\` list mein scalar subquery **har row mein same value** jodti hai, jo har row ko poore figure se compare karne mein kaam aata hai: average se antar, total mein hissa, maximum se doori.`),
  ex('Each student versus the class average', 'Har student class average ke mukable', c`SELECT name, marks,
       (SELECT ROUND(AVG(marks), 1) FROM students)          AS class_avg,
       marks - (SELECT ROUND(AVG(marks), 1) FROM students)  AS diff
FROM students
WHERE marks IS NOT NULL
ORDER BY diff DESC;`, 11,
    `- class_avg is 79.5 on every row. Ananya is +15.5 above it, Arjun −21.5 below.`,
    `- class_avg har row par 79.5 hai. Ananya usse +15.5 upar, Arjun −21.5 neeche.`),
  ex("Each region's share of all revenue", 'Har region ka poore revenue mein hissa', c`SELECT region,
       SUM(amount) AS revenue,
       ROUND(100.0 * SUM(amount) / (SELECT SUM(amount) FROM sales), 1) AS pct
FROM sales
GROUP BY region
ORDER BY pct DESC;`, 4,
    `- The subquery gives the grand total 921000 once; each region's revenue is divided by it: West 30.1%, North 27.4%, South 22.6%, East 19.9%.`,
    `- Subquery ek baar grand total 921000 deti hai; har region ka revenue usse bhaag diya jaata hai: West 30.1%, North 27.4%, South 22.6%, East 19.9%.`),

  h('Scalar subqueries in HAVING', 'HAVING mein scalar subqueries'),
  ex('Departments paying above the company average', 'Company average se zyada dene wale departments', c`SELECT department, ROUND(AVG(salary)) AS avg_salary
FROM employees
GROUP BY department
HAVING AVG(salary) > (SELECT AVG(salary) FROM employees);`, 1,
    `- Company average 88833. Only Engineering's average (133750) is higher → **1 row**. HAVING compares each group's aggregate with one overall value.`,
    `- Company average 88833. Sirf Engineering ka average (133750) zyada → **1 row**. HAVING har group ke aggregate ko ek overall value se compare karta hai.`),

  h('Subquery or join?', 'Subquery ya join?'),
  p(`Many questions can be answered either way. A **subquery** reads naturally when you need **one value** (an average, a max) or a **yes/no test** ("has an order?"). A **join** is better when you need **columns from both tables** in the result. Modern databases often run both forms equally fast. Pick the one that's easiest to read.`,
    `Kai sawaal dono tarah hal ho sakte hain. Jab **ek value** (average, max) ya **haan/na test** ("order hai?") chahiye to **subquery** sahaj padhi jaati hai. Jab result mein **dono tables ke columns** chahiye to **join** behtar hai. Modern databases aksar dono roop barabar tez chalate hain. Jo padhne mein sabse aasaan ho wo chuno.`),
  warn(`If a scalar subquery can return **more than one row**, the query is wrong. In SQLite it silently takes the first row, so results look fine but are arbitrary; PostgreSQL stops with "more than one row returned by a subquery used as an expression". Make sure the subquery uses an aggregate or filters on a unique key.`,
    `Agar scalar subquery **ek se zyada row** lauta sakti hai to query galat hai. SQLite chup-chaap pehli row le leta hai, isliye results theek dikhte hain lekin manmaane hain; PostgreSQL "more than one row returned by a subquery used as an expression" ke saath ruk jaata hai. Pakka karo ki subquery aggregate use kare ya unique key par filter kare.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT COUNT(*) FROM products WHERE price < (SELECT AVG(price) FROM products);', 5, 'Prices below 632.4: 60, 120, 150, 299, 349.', '632.4 se kam prices: 60, 120, 150, 299, 349.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT name FROM students WHERE marks = (SELECT MIN(marks) FROM students);', 'Arjun Reddy', 'The lowest mark is 58.', 'Sabse kam mark 58.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT MAX(price) FROM products WHERE price < (SELECT MAX(price) FROM products);", 1299, 'The second highest price.', 'Doosra sabse bada price.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT (SELECT COUNT(*) FROM orders) - (SELECT COUNT(DISTINCT order_id) FROM payments);", 2, '12 orders, 10 have payments: 2 unpaid.', '12 orders, 10 ke payments: 2 unpaid.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT name FROM employees WHERE salary < (SELECT AVG(salary) FROM employees);', 7, '12 employees, 5 above the average.', '12 employees, 5 average se upar.'),
    mcq('A scalar subquery returns…', 'Scalar subquery kya lautati hai?', [['exactly one value', 'bilkul ek value'], ['a list of values', 'values ki list'], ['a whole table', 'poori table']], 0, 'One row, one column.', 'Ek row, ek column.'),
    mcq('What does a scalar subquery give when it finds no rows?', 'Scalar subquery ko koi row na mile to kya milta hai?', ['0', 'NULL', ['An error', 'Error']], 1, 'No rows means an unknown value: NULL.', 'Koi row nahi matlab anjaan value: NULL.'),
    mcq('Why does `MAX(salary) … WHERE salary < (SELECT MAX(salary) …)` suit the "second highest salary" question?', '`MAX(salary) … WHERE salary < (SELECT MAX(salary) …)` "doosri sabse zyada salary" wale sawaal ke liye kyun sahi hai?', [['It skips duplicates of the top salary and returns NULL when there is no second one', 'Top salary ke duplicates chhodta hai aur doosri na ho to NULL deta hai'], ['It is shorter than LIMIT', 'LIMIT se chhota hai'], ['It sorts the salaries', 'Salaries sort karta hai']], 0, 'LIMIT 1 OFFSET 1 returns no rows (not NULL) and counts duplicates.', 'LIMIT 1 OFFSET 1 koi row nahi deta (NULL nahi) aur duplicates ginta hai.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show `name` and `marks` of students scoring **above the average marks**.', '**Average marks se zyada** wale students ka `name` aur `marks`.', c`SELECT name, marks FROM students WHERE marks > (SELECT AVG(marks) FROM students);`, c`SELECT name, marks
FROM students
WHERE marks > (`),
  task('Show `name` and `salary` of employees earning **below the average salary**.', '**Average salary se kam** kamane wale employees ka `name` aur `salary`.', c`SELECT name, salary FROM employees WHERE salary < (SELECT AVG(salary) FROM employees);`),
  task('Show the `name` and `price` of the **cheapest** product using a subquery with MIN.', 'MIN wali subquery se **sabse saste** product ka `name` aur `price`.', c`SELECT name, price FROM products WHERE price = (SELECT MIN(price) FROM products);`),
  task('Show the **second highest** product price named `second_price`.', '**Doosra sabse bada** product price, naam `second_price`.', c`SELECT MAX(price) AS second_price FROM products WHERE price < (SELECT MAX(price) FROM products);`),
  task('Show the `name` of the employee(s) who joined **most recently**.', '**Sabse haal mein** jude employee ka `name`.', c`SELECT name FROM employees WHERE joined_on = (SELECT MAX(joined_on) FROM employees);`),
  task('Show `id`, `amount` of sales **bigger than the average sale**.', '**Average sale se badi** sales ka `id`, `amount`.', c`SELECT id, amount FROM sales WHERE amount > (SELECT AVG(amount) FROM sales);`),
  task('Show `id` and `amount` of **Laptop** sales below the **average Laptop sale**.', '**Laptop** ki un sales ka `id` aur `amount` jo **average Laptop sale** se kam hain.', c`SELECT id, amount FROM sales WHERE product = 'Laptop' AND amount < (SELECT AVG(amount) FROM sales WHERE product = 'Laptop');`),
  task('Show `student_id` and `score` of Maths scores **above the Maths average**.', 'Maths ke **Maths average se upar** wale scores ka `student_id` aur `score`.', c`SELECT student_id, score FROM exam_scores WHERE subject = 'Maths' AND score > (SELECT AVG(score) FROM exam_scores WHERE subject = 'Maths');`),
  task('Show each product `name`, `price` and the **difference from the most expensive** product `below_max`.', 'Har product ka `name`, `price` aur **sabse mehenge product se antar** `below_max`.', c`SELECT name, price, (SELECT MAX(price) FROM products) - price AS below_max FROM products;`),
  task('Show each employee `name`, `salary` and their salary as a **percentage of the total payroll** `pct` (2 decimals).', 'Har employee ka `name`, `salary` aur unki salary **kul payroll ka percentage** `pct` (2 decimals).', c`SELECT name, salary, ROUND(100.0 * salary / (SELECT SUM(salary) FROM employees), 2) AS pct FROM employees;`),
  task('Show each `category`, its stock `units` and its **share of all stock** in percent `pct` (1 decimal).', 'Har `category`, uska stock `units` aur **poore stock mein hissa** percent `pct` (1 decimal).', c`SELECT category, SUM(stock) AS units, ROUND(100.0 * SUM(stock) / (SELECT SUM(stock) FROM products), 1) AS pct FROM products GROUP BY category;`),
  task('Show each `rep` whose total revenue is **above the average sale amount × 5**, with `revenue`. (Use HAVING with a subquery.)', 'Jinka kul revenue **average sale amount × 5 se zyada** hai un `rep` ka `revenue`. (Subquery ke saath HAVING.)', c`SELECT rep, SUM(amount) AS revenue FROM sales GROUP BY rep HAVING SUM(amount) > 5 * (SELECT AVG(amount) FROM sales);`),
  task('Show each `course` and its average marks `avg_marks` (1 decimal) for courses whose average is **above the overall average**.', 'Jin courses ka average **overall average se upar** hai unka `course` aur `avg_marks` (1 decimal).', c`SELECT course, ROUND(AVG(marks), 1) AS avg_marks FROM students GROUP BY course HAVING AVG(marks) > (SELECT AVG(marks) FROM students);`),
  task('Show the `title` and `fee` of courses **more expensive than the course \'Web Development\'**.', '**\'Web Development\' course se mehenge** courses ka `title` aur `fee`.', c`SELECT title, fee FROM courses WHERE fee > (SELECT fee FROM courses WHERE title = 'Web Development');`),
  task('Show `name` and `city` of customers who **joined after Imran Ali**.', '**Imran Ali ke baad jude** customers ka `name` aur `city`.', c`SELECT name, city FROM customers WHERE joined_on > (SELECT joined_on FROM customers WHERE name = 'Imran Ali');`),
  task('Show `name` and `salary` of employees in the **same department as Pooja Mishra** (excluding her).', '**Pooja Mishra ke department** ke employees (unhe chhodkar) ka `name` aur `salary`.', c`SELECT name, salary FROM employees WHERE department = (SELECT department FROM employees WHERE name = 'Pooja Mishra') AND name <> 'Pooja Mishra';`),
  task('Show `record_date` and `temperature` of the **hottest Delhi day(s)**.', '**Delhi ke sabse garam din** ka `record_date` aur `temperature`.', c`SELECT record_date, temperature FROM weather WHERE city = 'Delhi' AND temperature = (SELECT MAX(temperature) FROM weather WHERE city = 'Delhi');`),
  task('Without a table, show the number of **unpaid orders** as `unpaid` = total orders − orders with a payment (two subqueries).', 'Bina table ke **unpaid orders** ki ginti `unpaid` = kul orders − payment wale orders (do subqueries).', c`SELECT (SELECT COUNT(*) FROM orders) - (SELECT COUNT(DISTINCT order_id) FROM payments) AS unpaid;`),
  task('Show each payment `id`, `amount` and how much **above or below the average payment** it is `vs_avg` (2 decimals).', 'Har payment ka `id`, `amount` aur wo **average payment se kitna upar ya neeche** hai `vs_avg` (2 decimals).', c`SELECT id, amount, ROUND(amount - (SELECT AVG(amount) FROM payments), 2) AS vs_avg FROM payments;`),
  task('Show `name` and `stock` of products with **more stock than the Gel pen pack**.', '**Gel pen pack se zyada stock** wale products ka `name` aur `stock`.', c`SELECT name, stock FROM products WHERE stock > (SELECT stock FROM products WHERE name = 'Gel pen pack');`),
);
