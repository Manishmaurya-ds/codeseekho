// SQL › Subqueries and CTEs › IN / NOT IN subqueries, ANY and ALL. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('in-subqueries', 'IN and NOT IN with subqueries, ANY and ALL', 'Subqueries ke saath IN aur NOT IN, ANY aur ALL',
  p(`A subquery can also return a **list** (one column, many rows). Put it after **\`IN\`** and the outer row is kept if its value is **in that list**: "customers whose id is in the list of customers who ordered Electronics", "courses whose id is in the list of popular course ids". **\`NOT IN\`** keeps values that are **not** in the list, with one dangerous trap (NULL) that this lesson explains carefully.

You'll also see subqueries nested inside subqueries, comparing **pairs** of values with \`(a, b) IN (…)\`, and the \`ANY\` / \`ALL\` operators of MySQL and PostgreSQL (and how to write the same in SQLite).`,
    `Subquery **list** bhi lauta sakti hai (ek column, kai rows). Use **\`IN\`** ke baad rakho to bahar ki row tab rehti hai jab uski value **us list mein** ho: "wo customers jinki id Electronics order karne walon ki list mein hai", "wo courses jinki id popular course ids ki list mein hai". **\`NOT IN\`** wo values rakhta hai jo list mein **nahi** hain, ek khatarnaak galti (NULL) ke saath jo ye lesson dhyan se samjhata hai.

Aap subqueries ke andar subqueries, \`(a, b) IN (…)\` se **jodi** values ki tulna, aur MySQL aur PostgreSQL ke \`ANY\` / \`ALL\` operators (aur SQLite mein wahi kaise likhein) bhi dekhoge.`),

  h('IN (subquery)', 'IN (subquery)'),
  ex('Customers who bought Electronics', 'Electronics khareedne wale customers', c`SELECT name, city
FROM customers
WHERE id IN (SELECT customer_id
             FROM orders
             WHERE product_id IN (SELECT id FROM products WHERE category = 'Electronics'));`, 3,
    `- Read from the **inside out**: (1) ids of Electronics products: 3, 4, 6, 8. (2) customer ids of orders for those products: 1, 3, 1, 6. (3) customers with those ids: Ravi, Imran, Nikhil → **3 rows**.
- \`IN\` doesn't care about repeats in the list: Ravi appears twice in step 2 but once in the result. (A JOIN would show him twice.)`,
    `- **Andar se bahar** padho: (1) Electronics products ki ids: 3, 4, 6, 8. (2) un products ke orders ki customer ids: 1, 3, 1, 6. (3) un ids wale customers: Ravi, Imran, Nikhil → **3 rows**.
- \`IN\` ko list ke repeats se farq nahi padta: step 2 mein Ravi do baar, result mein ek baar. (JOIN use do baar dikhata.)`),
  ex('Courses with 3 or more students', '3 ya zyada students wale courses', c`SELECT title, fee
FROM courses
WHERE id IN (SELECT course_id
             FROM enrollments
             GROUP BY course_id
             HAVING COUNT(*) >= 3);`, 3,
    `- The subquery can have GROUP BY and HAVING: it returns the popular course ids (1, 3, 4) → Python Basics, Web Development, Machine Learning.`,
    `- Subquery mein GROUP BY aur HAVING ho sakte hain: wo popular course ids (1, 3, 4) lautati hai → Python Basics, Web Development, Machine Learning.`),
  ex('Employees who manage someone', 'Jo kisi ko manage karte hain', c`SELECT name, department
FROM employees
WHERE id IN (SELECT manager_id FROM employees);`, 4,
    `- The list of manager ids is 1, 4, 7, 9 (and NULLs). Neha, Vikram, Kavya, Farah → **4 rows**. NULLs in an IN list are harmless.`,
    `- Manager ids ki list 1, 4, 7, 9 (aur NULLs) hai. Neha, Vikram, Kavya, Farah → **4 rows**. IN list mein NULLs nuksaan nahi karte.`),

  h('NOT IN (subquery) and the NULL trap', 'NOT IN (subquery) aur NULL ki galti'),
  p(`\`x NOT IN (list)\` means "x is different from **every** value in the list". If the list contains a **NULL**, SQL can't be sure that x differs from that unknown value, so the result is unknown for **every** row, and **nothing** is returned. This bug is easy to write and hard to spot, because the query runs without an error.

Three safe ways:

1. Remove NULLs in the subquery: \`NOT IN (SELECT col FROM t WHERE col IS NOT NULL)\`.
2. Use \`NOT EXISTS\` (next lesson), which is not affected by NULLs.
3. Use the anti-join: \`LEFT JOIN … WHERE b.key IS NULL\`.`,
    `\`x NOT IN (list)\` ka matlab "x list ki **har** value se alag hai". Agar list mein **NULL** ho, to SQL pakka nahi kar sakta ki x us anjaan value se alag hai, isliye **har** row ka result unknown hota hai, aur **kuch bhi** nahi lautta. Ye bug likhna aasaan aur pakadna mushkil hai, kyunki query bina error ke chalti hai.

Teen safe tareeke:

1. Subquery mein NULLs hatao: \`NOT IN (SELECT col FROM t WHERE col IS NOT NULL)\`.
2. \`NOT EXISTS\` use karo (agla lesson), jis par NULLs ka asar nahi.
3. Anti-join use karo: \`LEFT JOIN … WHERE b.key IS NULL\`.`),
  ex('Employees who are not managers: the trap', 'Jo managers nahi: galti', c`SELECT name
FROM employees
WHERE id NOT IN (SELECT manager_id FROM employees);`, 0,
    `- You'd expect 8 non-managers, but you get **0 rows**: the subquery's list contains NULL (the heads' manager_id), so every \`id NOT IN (…)\` is unknown.`,
    `- Aap 8 non-managers ki ummeed karoge, lekin **0 rows** milti hain: subquery ki list mein NULL hai (heads ka manager_id), isliye har \`id NOT IN (…)\` unknown hai.`),
  ex('Employees who are not managers: fixed', 'Jo managers nahi: theek kiya', c`SELECT name
FROM employees
WHERE id NOT IN (SELECT manager_id FROM employees WHERE manager_id IS NOT NULL);`, 8,
    `- With NULLs removed from the list (1, 4, 7, 9), the 8 people who manage nobody appear: Rahul, Sneha, Pooja, Amit, Siddharth, Harsh, Tanvi, Manoj.`,
    `- List (1, 4, 7, 9) se NULLs hatane par wo 8 log aate hain jo kisi ko manage nahi karte: Rahul, Sneha, Pooja, Amit, Siddharth, Harsh, Tanvi, Manoj.`),
  ex('Students who never enrolled', 'Jo students kabhi enroll nahi hue', c`SELECT name
FROM students
WHERE id NOT IN (SELECT student_id FROM enrollments);`, 1,
    `- \`enrollments.student_id\` has no NULLs, so NOT IN is safe here: Ishita Das → **1 row**. Still, adding \`WHERE student_id IS NOT NULL\` costs nothing and protects you if NULLs appear later.`,
    `- \`enrollments.student_id\` mein NULLs nahi, isliye yahan NOT IN safe hai: Ishita Das → **1 row**. Phir bhi \`WHERE student_id IS NOT NULL\` jodne ka koi kharcha nahi aur baad mein NULLs aayein to bachata hai.`),

  h('Comparing pairs: (a, b) IN (…)', 'Jodiyon ki tulna: (a, b) IN (…)'),
  p(`SQLite, MySQL and PostgreSQL let you compare **several columns at once** with a **row value**: \`(city, course) IN (SELECT city, course FROM …)\`. Both values must match the same row of the subquery.`,
    `SQLite, MySQL aur PostgreSQL **row value** se **ek saath kai columns** compare karne dete hain: \`(city, course) IN (SELECT city, course FROM …)\`. Dono values subquery ki ek hi row se match honi chahiye.`),
  ex('The top earner of each department', 'Har department ka top earner', c`SELECT department, name, salary
FROM employees
WHERE (department, salary) IN (SELECT department, MAX(salary)
                               FROM employees
                               GROUP BY department)
ORDER BY department;`, 5,
    `- The subquery returns one (department, max salary) pair per department; the outer query keeps employees whose pair matches: Neha, Kavya, Farah, Vikram, Manoj.
- This is a classic way to get "the top row per group" (LeetCode 184 "Department Highest Salary"), and it returns everyone tied for the top.`,
    `- Subquery har department ki ek (department, max salary) jodi lautati hai; bahar ki query wo employees rakhti hai jinki jodi match kare: Neha, Kavya, Farah, Vikram, Manoj.
- "Har group ki top row" nikaalne ka ye mashhoor tareeka hai (LeetCode 184 "Department Highest Salary"), aur top par barabar sabko lautata hai.`),

  h('ANY and ALL', 'ANY aur ALL'),
  p(`MySQL, PostgreSQL and SQL Server have two more list operators (SQLite does not):

- \`x > ANY (subquery)\`: x is bigger than **at least one** value (same as \`x > MIN(…)\`). \`= ANY\` is the same as \`IN\`.
- \`x > ALL (subquery)\`: x is bigger than **every** value (same as \`x > MAX(…)\`). \`<> ALL\` is the same as \`NOT IN\` (with the same NULL trap).

In SQLite, write them with MIN and MAX.`,
    `MySQL, PostgreSQL aur SQL Server mein do aur list operators hain (SQLite mein nahi):

- \`x > ANY (subquery)\`: x **kam se kam ek** value se bada hai (\`x > MIN(…)\` jaisa). \`= ANY\`, \`IN\` jaisa hai.
- \`x > ALL (subquery)\`: x **har** value se bada hai (\`x > MAX(…)\` jaisa). \`<> ALL\`, \`NOT IN\` jaisa hai (wahi NULL galti ke saath).

SQLite mein inhe MIN aur MAX se likho.`),
  other('ANY and ALL in MySQL / PostgreSQL', 'MySQL / PostgreSQL mein ANY aur ALL', c`-- paid more than EVERY Sales employee
SELECT name, salary FROM employees
WHERE salary > ALL (SELECT salary FROM employees WHERE department = 'Sales');
-- paid more than AT LEAST ONE Sales employee
SELECT name, salary FROM employees
WHERE salary > ANY (SELECT salary FROM employees WHERE department = 'Sales');`),
  ex('"> ALL" written with MAX', 'MAX se "> ALL"', c`SELECT name, salary
FROM employees
WHERE salary > (SELECT MAX(salary) FROM employees WHERE department = 'Sales');`, 4,
    `- The best-paid Sales person earns 90000; people above that: Neha, Rahul, Sneha, Tanvi → **4 rows** (all engineers).`,
    `- Sales mein sabse zyada 90000; usse upar: Neha, Rahul, Sneha, Tanvi → **4 rows** (sab engineers).`),
  ex('"> ANY" written with MIN', 'MIN se "> ANY"', c`SELECT name, salary
FROM employees
WHERE department <> 'Sales'
  AND salary > (SELECT MIN(salary) FROM employees WHERE department = 'Sales');`, 7,
    `- The lowest Sales salary is 58000. Non-Sales people above it: Neha, Rahul, Sneha, Kavya, Farah, Harsh, Tanvi → **7 rows**. Siddharth (52000) and Manoj (45000) earn less than every Sales person.`,
    `- Sales ki sabse kam salary 58000. Usse upar ke non-Sales log: Neha, Rahul, Sneha, Kavya, Farah, Harsh, Tanvi → **7 rows**. Siddharth (52000) aur Manoj (45000) har Sales vyakti se kam kamate hain.`),
  tip(`IN with a subquery vs a JOIN: use **IN** when you only need to **filter** by the other table (no columns from it in the result, no duplicates wanted); use a **JOIN** when you need its columns.`,
    `Subquery ke saath IN vs JOIN: jab doosri table se sirf **filter** karna ho (result mein uske columns nahi, duplicates nahi chahiye) to **IN**; jab uske columns chahiye to **JOIN**.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT name FROM products WHERE id IN (SELECT product_id FROM orders);", 9, '9 of the 10 products were ordered (not the USB-C cable).', '10 mein se 9 products order hue (USB-C cable nahi).'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT name FROM customers WHERE id NOT IN (SELECT user_id FROM logins);", 1, 'Nikhil never logged in; user_id has no NULLs.', 'Nikhil ne kabhi login nahi kiya; user_id mein NULLs nahi.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT * FROM students WHERE id NOT IN (SELECT student_id FROM exam_scores UNION SELECT NULL);", 0, 'A NULL in the NOT IN list empties the result.', 'NOT IN list mein NULL result khaali kar deta hai.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT name FROM students WHERE course IN (SELECT course FROM students WHERE city = 'Delhi');", 7, 'Delhi students take Data Science and Web Development: 4 + 3 students.', 'Delhi ke students Data Science aur Web Development mein: 4 + 3 students.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT COUNT(*) FROM orders WHERE customer_id IN (SELECT id FROM customers WHERE city = 'Hyderabad');", 2, 'Imran Ali placed orders 4 and 5.', 'Imran Ali ke orders 4 aur 5.'),
    mcq('Why can `NOT IN (subquery)` return no rows at all?', '`NOT IN (subquery)` kabhi bhi koi row kyun nahi lauta sakta?', [['The subquery\'s list contains a NULL', 'Subquery ki list mein NULL hai'], ['The subquery is too long', 'Subquery bahut lambi hai'], ['NOT IN only works with numbers', 'NOT IN sirf numbers ke saath chalta hai']], 0, 'x <> NULL is unknown, so the whole condition is never true.', 'x <> NULL unknown hai, isliye poori condition kabhi true nahi.'),
    mcq('`salary > ALL (SELECT salary …)` equals…', '`salary > ALL (SELECT salary …)` kiske barabar hai?', ['salary > (SELECT MIN(salary) …)', 'salary > (SELECT MAX(salary) …)', 'salary IN (…)'], 1, 'Bigger than every value = bigger than the maximum.', 'Har value se bada = maximum se bada.'),
    mcq('`= ANY (subquery)` is the same as…', '`= ANY (subquery)` kiske barabar hai?', ['IN', 'NOT IN', 'EXISTS', '= ALL'], 0, 'Equal to at least one value of the list.', 'List ki kam se kam ek value ke barabar.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show the `name` of customers who placed **at least one order** (use IN).', '**Kam se kam ek order** dene wale customers ka `name` (IN use karo).', c`SELECT name FROM customers WHERE id IN (SELECT customer_id FROM orders);`, c`SELECT name
FROM customers
WHERE id IN (`),
  task('Show the `name` of products that have been **ordered** (use IN).', 'Jo products **order hue** unke `name` (IN use karo).', c`SELECT name FROM products WHERE id IN (SELECT product_id FROM orders);`),
  task('Show the `name` of products **never ordered** (use NOT IN).', '**Kabhi order na hue** products ke `name` (NOT IN use karo).', c`SELECT name FROM products WHERE id NOT IN (SELECT product_id FROM orders);`),
  task('Show the `id` and `order_date` of orders **without any payment** (NOT IN on payments.order_id).', '**Bina kisi payment** wale orders ka `id` aur `order_date` (payments.order_id par NOT IN).', c`SELECT id, order_date FROM orders WHERE id NOT IN (SELECT order_id FROM payments);`),
  task('Show the `name` of employees who **are not anyone\'s manager**, avoiding the NULL trap.', 'Jo **kisi ke manager nahi** hain un employees ke `name`, NULL galti se bachte hue.', c`SELECT name FROM employees WHERE id NOT IN (SELECT manager_id FROM employees WHERE manager_id IS NOT NULL);`),
  task('Show the `name` of students enrolled in **Python Basics** (IN with a subquery that finds the course id).', '**Python Basics** mein enrolled students ke `name` (course id dhoondhne wali subquery ke saath IN).', c`SELECT name FROM students WHERE id IN (SELECT student_id FROM enrollments WHERE course_id = (SELECT id FROM courses WHERE title = 'Python Basics'));`),
  task('Show the `name` of students who have a **Maths score of 90+**.', 'Jinka **Maths score 90+** hai un students ke `name`.', c`SELECT name FROM students WHERE id IN (SELECT student_id FROM exam_scores WHERE subject = 'Maths' AND score >= 90);`),
  task('Show the `name` of students with **no English score**.', 'Jinka **English score nahi** un students ke `name`.', c`SELECT name FROM students WHERE id NOT IN (SELECT student_id FROM exam_scores WHERE subject = 'English');`),
  task('Show the `name` and `city` of customers who paid **by Card** at least once (two levels of IN).', 'Jinhone kam se kam ek baar **Card se** pay kiya un customers ka `name` aur `city` (IN ke do level).', c`SELECT name, city FROM customers WHERE id IN (SELECT customer_id FROM orders WHERE id IN (SELECT order_id FROM payments WHERE method = 'Card'));`),
  task('Show the `title` of courses with **fewer than 3** enrollments.', '**3 se kam** enrollments wale courses ka `title`.', c`SELECT title FROM courses WHERE id IN (SELECT course_id FROM enrollments GROUP BY course_id HAVING COUNT(*) < 3);`),
  task('Show the `name` of customers who **logged in on 4 or more days**.', '**4 ya zyada dinon** login karne wale customers ka `name`.', c`SELECT name FROM customers WHERE id IN (SELECT user_id FROM logins GROUP BY user_id HAVING COUNT(DISTINCT login_date) >= 4);`),
  task('Show `name`, `department`, `salary` of the **top earner in each department** using `(department, salary) IN (…)`, sorted by department.', '`(department, salary) IN (…)` se **har department ka top earner**: `name`, `department`, `salary`, department se sorted.', c`SELECT name, department, salary FROM employees WHERE (department, salary) IN (SELECT department, MAX(salary) FROM employees GROUP BY department) ORDER BY department;`),
  task('Show `name`, `department`, `salary` of the **lowest earner in each department**.', '**Har department ka sabse kam kamane wala**: `name`, `department`, `salary`.', c`SELECT name, department, salary FROM employees WHERE (department, salary) IN (SELECT department, MIN(salary) FROM employees GROUP BY department);`),
  task('Show `student_id`, `subject`, `score` of the **top score in each subject** (all ties).', '**Har subject ka top score** (saari barabariyan): `student_id`, `subject`, `score`.', c`SELECT student_id, subject, score FROM exam_scores WHERE (subject, score) IN (SELECT subject, MAX(score) FROM exam_scores GROUP BY subject);`),
  task('Show `id`, `region`, `amount` of the **biggest sale in each region**.', '**Har region ki sabse badi sale**: `id`, `region`, `amount`.', c`SELECT id, region, amount FROM sales WHERE (region, amount) IN (SELECT region, MAX(amount) FROM sales GROUP BY region);`),
  task('Show `name` and `salary` of employees paid **more than everyone in HR** ("> ALL" written with MAX).', '**HR ke har vyakti se zyada** kamane wale employees ka `name` aur `salary` (MAX se "> ALL").', c`SELECT name, salary FROM employees WHERE salary > (SELECT MAX(salary) FROM employees WHERE department = 'HR');`),
  task('Show `name` and `price` of products **cheaper than at least one Electronics product** but not Electronics themselves ("< ANY" with MAX).', 'Jo khud Electronics nahi lekin **kisi Electronics product se saste** hain un products ka `name` aur `price` ("< ANY" MAX se).', c`SELECT name, price FROM products WHERE category <> 'Electronics' AND price < (SELECT MAX(price) FROM products WHERE category = 'Electronics');`),
  task('Show the `name` of customers who bought **both Accessories and Electronics** (two IN conditions joined by AND).', '**Accessories aur Electronics dono** khareedne wale customers ka `name` (AND se jude do IN).', c`SELECT name FROM customers WHERE id IN (SELECT o.customer_id FROM orders o JOIN products p ON p.id = o.product_id WHERE p.category = 'Accessories') AND id IN (SELECT o.customer_id FROM orders o JOIN products p ON p.id = o.product_id WHERE p.category = 'Electronics');`),
  task('Show the `name` of students who share a **city with any customer**.', 'Jo students kisi **customer ki city** mein rehte hain unke `name`.', c`SELECT name FROM students WHERE city IN (SELECT city FROM customers);`),
  task('Show the `name` of departments that have **no employees**, using NOT IN on `employees.department`.', '`employees.department` par NOT IN se **bina employees** wale departments ka `name`.', c`SELECT name FROM departments WHERE name NOT IN (SELECT department FROM employees WHERE department IS NOT NULL);`),
);
