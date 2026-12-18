// SQL › Joins › INNER JOIN: combining tables. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('joins', 'INNER JOIN: combining two tables', 'INNER JOIN: do tables jodna',
  p(`Look at the \`orders\` table: it stores \`customer_id = 1\` and \`product_id = 3\`, not "Ravi Kumar bought a Scientific calculator". Good databases keep each fact **in one place** (customers in \`customers\`, products in \`products\`) and connect tables with **ids**. This avoids copying the same name into hundreds of rows, and when Ravi changes his city it changes in one place only.

To answer real questions ("who bought what, for how much?") you **join** the tables back together. A **JOIN** puts a row of one table next to the matching row of another table, using a condition such as \`orders.customer_id = customers.id\`. Joins are the heart of SQL: almost every report, dashboard and ML feature query joins several tables.

This lesson covers \`INNER JOIN … ON\`, table aliases, qualified column names, joining and filtering, sorting and calculating on joined data, \`USING\`, and the older comma-style join.`,
    `\`orders\` table dekho: usme \`customer_id = 1\` aur \`product_id = 3\` hai, "Ravi Kumar ne Scientific calculator khareeda" nahi. Achhe databases har fact **ek jagah** rakhte hain (customers \`customers\` mein, products \`products\` mein) aur tables ko **ids** se jodte hain. Isse saikdon rows mein ek hi naam copy nahi karna padta, aur Ravi apni city badle to sirf ek jagah badalti hai.

Asli sawaal ("kisne kya khareeda, kitne mein?") hal karne ke liye tables ko wapas **join** karte ho. **JOIN** ek table ki row ko doosri table ki matching row ke saath rakhta hai, \`orders.customer_id = customers.id\` jaisi condition se. Joins SQL ka dil hain: lagbhag har report, dashboard aur ML feature query kai tables jodti hai.

Ye lesson \`INNER JOIN … ON\`, table aliases, qualified column names, join karke filter karna, joined data par sort aur calculation, \`USING\`, aur purana comma-style join sikhata hai.`),

  h('Keys: how tables point to each other', 'Keys: tables ek doosre ki taraf kaise ishara karti hain'),
  p(`- A **primary key** (PK) identifies each row of a table: \`customers.id\`, \`products.id\`.
- A **foreign key** (FK) is a column that holds another table's primary key: \`orders.customer_id\` points to \`customers.id\`, \`orders.product_id\` to \`products.id\`.

Relationships in our practice database:

| From | To | Meaning |
|---|---|---|
| \`orders.customer_id\` | \`customers.id\` | who placed the order |
| \`orders.product_id\` | \`products.id\` | what was bought |
| \`payments.order_id\` | \`orders.id\` | which order was paid |
| \`enrollments.student_id\` / \`course_id\` | \`students.id\` / \`courses.id\` | who joined which course |
| \`exam_scores.student_id\` | \`students.id\` | whose score it is |
| \`logins.user_id\` | \`customers.id\` | who logged in |
| \`employees.department\` | \`departments.name\` | which department (matched by name) |
| \`employees.manager_id\` | \`employees.id\` | who the manager is (same table!) |`,
    `- **Primary key** (PK) table ki har row ko pehchaanta hai: \`customers.id\`, \`products.id\`.
- **Foreign key** (FK) aisa column hai jisme doosri table ki primary key hoti hai: \`orders.customer_id\`, \`customers.id\` ki taraf; \`orders.product_id\`, \`products.id\` ki taraf.

Humare practice database ke rishte:

| Kahan se | Kahan | Matlab |
|---|---|---|
| \`orders.customer_id\` | \`customers.id\` | order kisne diya |
| \`orders.product_id\` | \`products.id\` | kya khareeda |
| \`payments.order_id\` | \`orders.id\` | kaunsa order paid hua |
| \`enrollments.student_id\` / \`course_id\` | \`students.id\` / \`courses.id\` | kisne kaunsa course join kiya |
| \`exam_scores.student_id\` | \`students.id\` | score kiska hai |
| \`logins.user_id\` | \`customers.id\` | kisne login kiya |
| \`employees.department\` | \`departments.name\` | kaunsa department (naam se match) |
| \`employees.manager_id\` | \`employees.id\` | manager kaun hai (wahi table!) |`),

  h('INNER JOIN … ON', 'INNER JOIN … ON'),
  p(`\`\`\`sql
SELECT …
FROM orders
INNER JOIN customers ON customers.id = orders.customer_id;
\`\`\`

For every row of \`orders\`, the database finds the rows of \`customers\` where the **ON condition** is true and outputs the combined row. **INNER** means: rows without a match on the other side are **left out**. \`JOIN\` on its own means \`INNER JOIN\`.

Because both tables can have columns with the same name (\`id\`, \`name\`, \`city\`), write **table.column** to say which one you mean. Short **table aliases** (\`FROM orders AS o JOIN customers AS c\`) keep this readable: \`o.id\`, \`c.name\`.`,
    `\`\`\`sql
SELECT …
FROM orders
INNER JOIN customers ON customers.id = orders.customer_id;
\`\`\`

\`orders\` ki har row ke liye database \`customers\` ki wo rows dhoondhta hai jahan **ON condition** true ho aur judi hui row deta hai. **INNER** ka matlab: jinka doosri taraf match nahi wo rows **chhoot jaati hain**. Akela \`JOIN\` matlab \`INNER JOIN\`.

Dono tables mein same naam ke columns ho sakte hain (\`id\`, \`name\`, \`city\`), isliye kaunsa chahiye ye batane ke liye **table.column** likho. Chhote **table aliases** (\`FROM orders AS o JOIN customers AS c\`) ise padhne layak rakhte hain: \`o.id\`, \`c.name\`.`),
  ex('Orders with customer names', 'Customer naam ke saath orders', c`SELECT o.id, o.order_date, c.name AS customer, c.city
FROM orders AS o
JOIN customers AS c ON c.id = o.customer_id;`, 12,
    `- **Line 2** reads \`orders\` and calls it \`o\`. **Line 3** joins \`customers\` (alias \`c\`) where the customer's \`id\` equals the order's \`customer_id\`.
- Order 1 has customer_id 1 → matched with Ravi Kumar (Delhi). Every order has a customer, so all **12 rows** appear.
- \`c.name AS customer\` renames the column so the result is clear.`,
    `- **Line 2** \`orders\` padhti hai aur use \`o\` kehti hai. **Line 3** \`customers\` (alias \`c\`) ko jodti hai jahan customer ka \`id\` order ke \`customer_id\` ke barabar ho.
- Order 1 ka customer_id 1 → Ravi Kumar (Delhi) se match. Har order ka customer hai, isliye saari **12 rows** aati hain.
- \`c.name AS customer\` column ka naam badalta hai taaki result saaf rahe.`),
  ex('Orders with product names and line values', 'Product naam aur line value ke saath orders', c`SELECT o.id, p.name AS product, o.quantity, p.price,
       o.quantity * p.price AS line_value
FROM orders o
JOIN products p ON p.id = o.product_id
ORDER BY line_value DESC;`, 12,
    `- \`AS\` is optional for table aliases too: \`FROM orders o\`.
- Columns from **both** tables can be used in calculations: quantity (orders) × price (products). Backpack order 6 is the biggest (1499), the second Gel pen pack order the smallest (120).`,
    `- Table aliases ke liye bhi \`AS\` optional hai: \`FROM orders o\`.
- **Dono** tables ke columns calculation mein use ho sakte hain: quantity (orders) × price (products). Backpack wala order 6 sabse bada (1499), doosra Gel pen pack order sabse chhota (120).`),
  ex('Students and their exam scores', 'Students aur unke exam scores', c`SELECT s.name, e.subject, e.score
FROM exam_scores e
JOIN students s ON s.id = e.student_id
WHERE e.subject = 'Maths'
ORDER BY e.score DESC, s.name;`, 11,
    `- Ananya Iyer 99, Priya Maurya 95, then Aarav Sharma and Vihaan Joshi with 92 (sorted by name), …
- \`WHERE\` can filter on columns from either table, after the join.`,
    `- Ananya Iyer 99, Priya Maurya 95, phir Aarav Sharma aur Vihaan Joshi 92 ke saath (naam se sorted), …
- \`WHERE\` join ke baad kisi bhi table ke columns par filter kar sakta hai.`),

  h('INNER JOIN drops rows without a match', 'INNER JOIN bina match wali rows chhod deta hai'),
  p(`With an inner join, a row appears only if it **has a partner** on the other side. Ishita Das (student 10) has no exam scores, so a join of students with exam_scores simply doesn't show her. Departments Finance and Legal have no employees, so they vanish from a departments-to-employees inner join. When you need the rows without partners (students who never took an exam, products never ordered), use a **LEFT JOIN**: the next lesson.`,
    `Inner join mein row tabhi aati hai jab doosri taraf uska **saathi** ho. Ishita Das (student 10) ke koi exam scores nahi, isliye students ko exam_scores se jodo to wo dikhti hi nahi. Finance aur Legal departments mein koi employee nahi, isliye departments-se-employees inner join mein gayab. Jab bina saathi wali rows chahiye (jo students kabhi exam mein nahi baithe, jo products kabhi order nahi hue), to **LEFT JOIN** use karo: agla lesson.`),
  ex('Departments with their employees', 'Departments aur unke employees', c`SELECT d.name AS department, d.location, e.name AS employee
FROM departments d
JOIN employees e ON e.department = d.name
ORDER BY d.name, e.name;`, 12,
    `- The join condition can use **any** matching columns, here text names. 7 departments, but only 5 have employees: Finance and Legal don't appear. **12 rows**, one per employee.`,
    `- Join condition **koi bhi** match hone wale columns use kar sakti hai, yahan text naam. 7 departments, lekin sirf 5 mein employees: Finance aur Legal nahi aate. **12 rows**, har employee ki ek.`),
  ex('Payments with their orders', 'Orders ke saath payments', c`SELECT pay.id AS payment, o.id AS order_id, o.order_date, pay.paid_on, pay.amount
FROM payments pay
JOIN orders o ON o.id = pay.order_id
ORDER BY pay.id;`, 11,
    `- 11 payments, each matched with its order. Order 6 appears **twice** (two payments). Orders 8 and 12 have no payment, so they don't appear at all: an inner join can both **repeat** and **drop** rows.`,
    `- 11 payments, har ek apne order se match. Order 6 **do baar** aata hai (do payments). Orders 8 aur 12 ka payment nahi, isliye aate hi nahi: inner join rows **dohra** bhi sakta hai aur **chhod** bhi sakta hai.`),

  h('Joining, then filtering, sorting and grouping', 'Join karke filter, sort aur group'),
  p(`After the join, the combined rows behave like one big table, so everything you learnt works on them: \`WHERE\`, \`ORDER BY\`, \`LIMIT\`, \`GROUP BY\`, \`HAVING\`. The logical order is FROM + JOIN first, then WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.`,
    `Join ke baad judi rows ek badi table jaisi bartaav karti hain, isliye jo seekha sab un par chalta hai: \`WHERE\`, \`ORDER BY\`, \`LIMIT\`, \`GROUP BY\`, \`HAVING\`. Logical kram: pehle FROM + JOIN, phir WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.`),
  ex('What did customers from Delhi or Patna buy?', 'Delhi ya Patna ke customers ne kya khareeda?', c`SELECT c.name, c.city, p.name AS product, o.quantity
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN products  p ON p.id = o.product_id
WHERE c.city IN ('Delhi', 'Patna')
ORDER BY c.name, o.id;`, 5,
    `- Two joins in one query (the multi-table lesson goes deeper). Ravi (Delhi): Notebook, Calculator, Desk lamp; Sunita (Patna): Gel pen pack, Water bottle → **5 rows**.`,
    `- Ek query mein do joins (multi-table lesson aur gehraai mein). Ravi (Delhi): Notebook, Calculator, Desk lamp; Sunita (Patna): Gel pen pack, Water bottle → **5 rows**.`),
  ex('Spend per customer', 'Har customer ka kharch', c`SELECT c.name, COUNT(*) AS orders, SUM(o.quantity * p.price) AS spent
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN products  p ON p.id = o.product_id
GROUP BY c.name
ORDER BY spent DESC;`, 6,
    `- Ravi Kumar 2449 (3 orders), Imran Ali 1998, Lakshmi Pillai 1619, Nikhil Bose 1398, Sunita Devi 1287, Gurpreet Kaur 600. "Customer lifetime value" starts exactly like this.`,
    `- Ravi Kumar 2449 (3 orders), Imran Ali 1998, Lakshmi Pillai 1619, Nikhil Bose 1398, Sunita Devi 1287, Gurpreet Kaur 600. "Customer lifetime value" bilkul aise hi shuru hota hai.`),

  h('USING, and the old comma join', 'USING, aur purana comma join'),
  p(`- When the join columns have the **same name** in both tables, \`JOIN t USING (col)\` is a short form of \`ON a.col = t.col\` (and shows the column once). Our tables mostly name keys differently (\`id\` vs \`customer_id\`), so \`ON\` is more common.
- **NATURAL JOIN** joins on *every* column with the same name. Avoid it: adding a column like \`name\` to both tables silently changes the join.
- The **old style** lists tables with commas and puts the condition in WHERE: \`FROM orders o, customers c WHERE c.id = o.customer_id\`. It gives the same result, but forgetting the WHERE line creates a huge cross product, so modern code uses explicit \`JOIN … ON\`.`,
    `- Jab join columns ka naam dono tables mein **same** ho, \`JOIN t USING (col)\`, \`ON a.col = t.col\` ka chhota roop hai (aur column ek baar dikhata hai). Humari tables mein keys ke naam aksar alag hain (\`id\` vs \`customer_id\`), isliye \`ON\` zyada aam hai.
- **NATURAL JOIN** same naam ke *har* column par jodta hai. Isse bacho: dono tables mein \`name\` jaisa column judte hi join chup-chaap badal jaata hai.
- **Purana style** tables ko commas se likhta hai aur condition WHERE mein: \`FROM orders o, customers c WHERE c.id = o.customer_id\`. Result same hai, lekin WHERE line bhoolne par bahut bada cross product ban jaata hai, isliye modern code saaf \`JOIN … ON\` use karta hai.`),
  ex('JOIN … USING', 'JOIN … USING', c`SELECT student_id, subject, score, course_id
FROM exam_scores
JOIN enrollments USING (student_id)
WHERE subject = 'English' AND course_id = 1;`, 4,
    `- Both tables have a column called \`student_id\`, so \`USING (student_id)\` works. English scores of students enrolled in course 1 (Python Basics): students 1, 3, 4, 12 → **4 rows**.`,
    `- Dono tables mein \`student_id\` column hai, isliye \`USING (student_id)\` chalta hai. Course 1 (Python Basics) wale students ke English scores: students 1, 3, 4, 12 → **4 rows**.`),
  ex('The same join, old comma style', 'Wahi join, purana comma style', c`SELECT o.id, c.name
FROM orders o, customers c
WHERE c.id = o.customer_id
  AND o.id <= 3;`, 3,
    `- Works, but the join condition is mixed in with the filters. Prefer \`JOIN … ON\`.`,
    `- Chalta hai, lekin join condition filters ke saath ghul jaati hai. \`JOIN … ON\` pasand karo.`),
  warn(`Always qualify ambiguous columns. \`SELECT name FROM orders o JOIN customers c ON …\` works only because \`orders\` has no \`name\`; join \`products\` too and \`name\` becomes ambiguous → error "ambiguous column name: name".`,
    `Ambiguous columns hamesha qualify karo. \`SELECT name FROM orders o JOIN customers c ON …\` sirf isliye chalta hai kyunki \`orders\` mein \`name\` nahi; \`products\` bhi jodo to \`name\` ambiguous ho jaata hai → error "ambiguous column name: name".`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM enrollments e JOIN students s ON s.id = e.student_id;', 14, 'Every enrollment has a student.', 'Har enrollment ka student hai.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM students s JOIN exam_scores e ON e.student_id = s.id;', 31, 'One row per score; Ishita has none and disappears.', 'Har score ki ek row; Ishita ka koi nahi, gayab.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM orders o JOIN payments p ON p.order_id = o.id;', 11, 'Order 6 twice, orders 8 and 12 not at all.', 'Order 6 do baar, orders 8 aur 12 bilkul nahi.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM departments d JOIN employees e ON e.department = d.name;', 12, 'Finance and Legal have no employees.', 'Finance aur Legal mein employees nahi.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT c.name FROM orders o JOIN customers c ON c.id = o.customer_id WHERE o.id = 11;', 'Nikhil Bose', 'Order 11 is customer 6.', 'Order 11 customer 6 ka hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT p.name FROM orders o JOIN products p ON p.id = o.product_id WHERE o.id = 6;', 'Backpack', 'Order 6 is product 7.', 'Order 6 product 7 hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT c.title FROM enrollments e JOIN courses c ON c.id = e.course_id WHERE e.student_id = 9;", 'Cyber Security', 'Student 9 (Vihaan) took course 5.', 'Student 9 (Vihaan) ne course 5 liya.'),
    mcq('What does INNER JOIN do with rows that have no match?', 'INNER JOIN bina match wali rows ka kya karta hai?', [['Leaves them out', 'Chhod deta hai'], ['Shows them with NULLs', 'NULLs ke saath dikhata hai'], ['Gives an error', 'Error deta hai']], 0, 'Showing them with NULLs is what LEFT JOIN does.', 'NULLs ke saath dikhana LEFT JOIN karta hai.'),
    mcq('`orders.customer_id` is a…', '`orders.customer_id` kya hai?', ['primary key', 'foreign key', 'index', 'alias'], 1, 'It holds the primary key of customers.', 'Isme customers ki primary key hoti hai.'),
    mcq('Why use table aliases like `o` and `c`?', '`o` aur `c` jaise table aliases kyun?', [['Shorter, clearer qualified names', 'Chhote, saaf qualified naam'], ['They make queries faster', 'Queries tez hoti hain'], ['They are required', 'Zaroori hain']], 0, 'Aliases are optional but make o.id / c.name easy to read.', 'Aliases optional hain lekin o.id / c.name padhna aasaan banate hain.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each order\'s `id` and the **customer name** (`c.name`).', 'Har order ka `id` aur **customer ka naam** (`c.name`).', c`SELECT o.id, c.name FROM orders o JOIN customers c ON c.id = o.customer_id;`, c`SELECT o.id, c.name
FROM orders o
JOIN customers c ON `),
  task('Show each order\'s `id`, the **product name** and its `price`.', 'Har order ka `id`, **product ka naam** aur uska `price`.', c`SELECT o.id, p.name, p.price FROM orders o JOIN products p ON p.id = o.product_id;`),
  task('Show each enrollment as student `name` and course `title`.', 'Har enrollment ko student `name` aur course `title` ki tarah dikhao.', c`SELECT s.name, c.title FROM enrollments e JOIN students s ON s.id = e.student_id JOIN courses c ON c.id = e.course_id;`),
  task('Show student `name`, `subject` and `score` for all **Physics** scores.', 'Saare **Physics** scores ke liye student `name`, `subject`, `score`.', c`SELECT s.name, e.subject, e.score FROM exam_scores e JOIN students s ON s.id = e.student_id WHERE e.subject = 'Physics';`),
  task('Show each employee\'s `name` with their department\'s `location` (from `departments`).', 'Har employee ka `name` aur uske department ki `location` (`departments` se).', c`SELECT e.name, d.location FROM employees e JOIN departments d ON d.name = e.department;`),
  task('Show each payment\'s `id`, `amount` and the **order_date** of its order.', 'Har payment ka `id`, `amount` aur uske order ki **order_date**.', c`SELECT p.id, p.amount, o.order_date FROM payments p JOIN orders o ON o.id = p.order_id;`),
  task('Show each login\'s `login_date` and the customer\'s `name`, sorted by date then name.', 'Har login ki `login_date` aur customer ka `name`, date phir naam se sorted.', c`SELECT l.login_date, c.name FROM logins l JOIN customers c ON c.id = l.user_id ORDER BY l.login_date, c.name;`),
  task('Show `name` of customers who ordered the **Wireless mouse**.', '**Wireless mouse** order karne wale customers ka `name`.', c`SELECT c.name FROM orders o JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id WHERE p.name = 'Wireless mouse';`),
  task('Show order `id`, product `name` and **line value** (`quantity * price`) named `value` for orders worth **more than 1000**.', '**1000 se zyada** ke orders ka `id`, product `name` aur **line value** (`quantity * price`), naam `value`.', c`SELECT o.id, p.name, o.quantity * p.price AS value FROM orders o JOIN products p ON p.id = o.product_id WHERE o.quantity * p.price > 1000;`),
  task('Show the `name` and `marks` of students enrolled in **SQL for Analysts**.', '**SQL for Analysts** mein enrolled students ka `name` aur `marks`.', c`SELECT s.name, s.marks FROM enrollments e JOIN students s ON s.id = e.student_id JOIN courses c ON c.id = e.course_id WHERE c.title = 'SQL for Analysts';`),
  task('Show each course `title` and the **number of students** enrolled, named `students`.', 'Har course ka `title` aur enrolled **students ki ginti**, naam `students`.', c`SELECT c.title, COUNT(*) AS students FROM enrollments e JOIN courses c ON c.id = e.course_id GROUP BY c.title;`),
  task('Show each customer `name` and **total units** ordered named `units`, most first, ties by name.', 'Har customer ka `name` aur order kiye **kul units**, naam `units`, zyada pehle, barabari naam se.', c`SELECT c.name, SUM(o.quantity) AS units FROM orders o JOIN customers c ON c.id = o.customer_id GROUP BY c.name ORDER BY units DESC, c.name;`),
  task('Show each product `name` and **how many times** it was ordered named `times`.', 'Har product ka `name` aur wo **kitni baar** order hua, naam `times`.', c`SELECT p.name, COUNT(*) AS times FROM orders o JOIN products p ON p.id = o.product_id GROUP BY p.name;`),
  task('Show each product `category` and **revenue from orders** (`SUM(quantity * price)`) named `revenue`.', 'Har product `category` aur **orders se revenue** (`SUM(quantity * price)`), naam `revenue`.', c`SELECT p.category, SUM(o.quantity * p.price) AS revenue FROM orders o JOIN products p ON p.id = o.product_id GROUP BY p.category;`),
  task('Show each department `name`, its `budget` and its **total salary** named `payroll`.', 'Har department ka `name`, `budget` aur **kul salary**, naam `payroll`.', c`SELECT d.name, d.budget, SUM(e.salary) AS payroll FROM departments d JOIN employees e ON e.department = d.name GROUP BY d.name, d.budget;`),
  task('Show each student `name` and their **average exam score** (1 decimal) named `avg_score`, best first.', 'Har student ka `name` aur **average exam score** (1 decimal), naam `avg_score`, best pehle.', c`SELECT s.name, ROUND(AVG(e.score), 1) AS avg_score FROM exam_scores e JOIN students s ON s.id = e.student_id GROUP BY s.name ORDER BY avg_score DESC;`),
  task('Show the `name` of the customer with the **single most expensive order line** and that value `value` (use ORDER BY … LIMIT 1).', '**Sabse mehngi ek order line** wale customer ka `name` aur value `value` (ORDER BY … LIMIT 1).', c`SELECT c.name, o.quantity * p.price AS value FROM orders o JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id ORDER BY value DESC LIMIT 1;`),
  task('Show student `name` and course `title` of enrollments made in **January 2026**, by enroll date.', '**January 2026** ke enrollments ka student `name` aur course `title`, enroll date se.', c`SELECT s.name, c.title FROM enrollments e JOIN students s ON s.id = e.student_id JOIN courses c ON c.id = e.course_id WHERE e.enrolled_on BETWEEN '2026-01-01' AND '2026-01-31' ORDER BY e.enrolled_on;`),
  task('Show each customer `name` and the **number of days they logged in** (distinct dates) named `days`.', 'Har customer ka `name` aur kitne **dinon login kiya** (alag dates), naam `days`.', c`SELECT c.name, COUNT(DISTINCT l.login_date) AS days FROM logins l JOIN customers c ON c.id = l.user_id GROUP BY c.name;`),
  task('Using `JOIN … USING (student_id)`, show `student_id`, `subject`, `score` and `enrolled_on` for **Maths** scores of students enrolled in **course 4**.', '`JOIN … USING (student_id)` se **course 4** wale students ke **Maths** scores ka `student_id`, `subject`, `score`, `enrolled_on`.', c`SELECT student_id, subject, score, enrolled_on FROM exam_scores JOIN enrollments USING (student_id) WHERE subject = 'Maths' AND course_id = 4;`),
);
