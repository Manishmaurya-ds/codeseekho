// SQL › Joins › CROSS JOIN and non-equi (range) joins. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('cross-joins', 'CROSS JOIN and range (non-equi) joins', 'CROSS JOIN aur range (non-equi) joins',
  p(`Most joins match rows on **equality** (\`a.id = b.a_id\`). Two other kinds are just as useful:

- A **CROSS JOIN** pairs **every** row of one table with **every** row of another (a *Cartesian product*): 6 customers × 10 products = 60 rows. It builds all combinations: every size with every colour, every store with every day of a calendar, every customer with every product (to find what they haven't bought yet, the start of a recommender system).
- A **non-equi join** uses \`<\`, \`>\`, \`BETWEEN\` or any other condition in \`ON\`: put each mark into the right **grade band**, match a payment to an order if it came **within 2 days**, count how many students scored **higher** than each student.

This lesson also shows a small **lookup table** written inline with \`WITH name(columns) AS (VALUES …)\`; the CTE lessons explain \`WITH\` fully.`,
    `Zyaadatar joins rows ko **barabari** par milate hain (\`a.id = b.a_id\`). Do aur prakaar utne hi kaam ke hain:

- **CROSS JOIN** ek table ki **har** row ko doosri ki **har** row ke saath jodta hai (*Cartesian product*): 6 customers × 10 products = 60 rows. Ye saare combinations banata hai: har size har colour ke saath, har store calendar ke har din ke saath, har customer har product ke saath (yeh dhoondhne ke liye ki unhone kya nahi khareeda, recommender system ki shuruaat).
- **Non-equi join** \`ON\` mein \`<\`, \`>\`, \`BETWEEN\` ya koi bhi condition use karta hai: har mark ko sahi **grade band** mein daalo, payment ko order se tabhi milao jab **2 din ke andar** aaya ho, gino har student se **zyada** kitne students ne score kiya.

Ye lesson \`WITH name(columns) AS (VALUES …)\` se query ke andar likhi ek chhoti **lookup table** bhi dikhata hai; CTE lessons \`WITH\` ko poora samjhate hain.`),

  h('CROSS JOIN: every combination', 'CROSS JOIN: har combination'),
  ex('Every customer with every product', 'Har customer har product ke saath', c`SELECT COUNT(*) AS combinations
FROM customers
CROSS JOIN products;`, 1,
    `- 6 × 10 = **60** combinations. The size grows fast: 10,000 customers × 5,000 products = 50 million rows, so always think before you cross join big tables.`,
    `- 6 × 10 = **60** combinations. Size bahut tezi se badhta hai: 10,000 customers × 5,000 products = 5 crore rows, isliye badi tables ko cross join karne se pehle socho.`),
  ex('All size and colour options', 'Saare size aur colour options', c`WITH sizes(size)     AS (VALUES ('S'), ('M'), ('L')),
     colours(colour) AS (VALUES ('Red'), ('Blue'))
SELECT size, colour, size || '-' || colour AS sku
FROM sizes
CROSS JOIN colours;`, 6,
    `- \`WITH … AS (VALUES …)\` creates two tiny tables inside the query. 3 sizes × 2 colours = **6 rows**: S-Red, S-Blue, M-Red, M-Blue, L-Red, L-Blue. Shops generate product variants (SKUs) exactly like this.`,
    `- \`WITH … AS (VALUES …)\` query ke andar do chhoti tables banata hai. 3 sizes × 2 colours = **6 rows**: S-Red, S-Blue, M-Red, M-Blue, L-Red, L-Blue. Dukaanein product variants (SKUs) bilkul aise banati hain.`),
  ex('Products a customer has NOT bought yet', 'Jo products customer ne abhi tak NAHI khareede', c`SELECT c.name, p.name AS product
FROM customers c
CROSS JOIN products p
LEFT JOIN orders o ON o.customer_id = c.id AND o.product_id = p.id
WHERE o.id IS NULL
  AND c.name = 'Ravi Kumar'
ORDER BY p.name;`, 7,
    `- Cross join gives every (customer, product) pair; the anti-join removes pairs that were ordered. Ravi bought 3 of the 10 products, so **7** are candidates to recommend.`,
    `- Cross join har (customer, product) jodi deta hai; anti-join order hui jodiyan hata deta hai. Ravi ne 10 mein se 3 products khareede, isliye **7** recommend karne layak hain.`),
  ex('Months in which each customer did not order', 'Kin mahinon mein customer ne order nahi kiya', c`SELECT c.name, m.month
FROM customers c
CROSS JOIN (SELECT DISTINCT strftime('%Y-%m', order_date) AS month FROM orders) m
LEFT JOIN orders o
       ON o.customer_id = c.id
      AND strftime('%Y-%m', o.order_date) = m.month
WHERE o.id IS NULL
  AND c.name = 'Nikhil Bose'
ORDER BY m.month;`, 4,
    `- Build a "calendar" of the 5 months that have orders, cross join it with customers, then keep the (customer, month) pairs without an order. Nikhil only ordered in May → **4 missing months**. "Active vs inactive per month" dashboards use this pattern. (The small query inside FROM is a *derived table*; the subqueries section explains it.)`,
    `- Orders wale 5 mahinon ka "calendar" banao, use customers ke saath cross join karo, phir bina order wali (customer, month) jodiyan rakho. Nikhil ne sirf May mein order kiya → **4 missing mahine**. "Har mahine active vs inactive" dashboards yahi pattern use karte hain. (FROM ke andar ki chhoti query *derived table* hai; subqueries section ise samjhata hai.)`),
  other('Other ways to write a cross join', 'Cross join likhne ke doosre tareeke', c`SELECT * FROM a, b;             -- comma join with no condition
SELECT * FROM a JOIN b ON 1 = 1; -- a join whose condition is always true`,
    `- Both mean the same as \`CROSS JOIN\`. A forgotten join condition in comma style creates an accidental cross join, a common performance bug.`,
    `- Dono ka matlab \`CROSS JOIN\` jaisa hai. Comma style mein bhooli hui join condition anjaane mein cross join bana deti hai, ek aam performance bug.`),

  h('Range joins: matching into bands', 'Range joins: bands mein milana'),
  p(`A **band table** stores ranges (\`low\`, \`high\`) and a label. Join with \`ON value BETWEEN band.low AND band.high\` to label every row. This beats a long CASE when the bands are data that business people may change (tax slabs, discount tiers, delivery-fee bands), because you update a table instead of rewriting queries.`,
    `**Band table** ranges (\`low\`, \`high\`) aur label rakhti hai. Har row ko label dene ke liye \`ON value BETWEEN band.low AND band.high\` se join karo. Jab bands aisa data ho jise business wale badal sakte hain (tax slabs, discount tiers, delivery-fee bands), ye lambe CASE se behtar hai, kyunki queries dobara likhne ke bajaye table update karte ho.`),
  ex('Grades from a band table', 'Band table se grades', c`WITH bands(grade, low, high) AS (
  VALUES ('A+', 90, 100), ('A', 75, 89), ('B', 60, 74), ('C', 0, 59)
)
SELECT s.name, s.marks, b.grade
FROM students s
JOIN bands b ON s.marks BETWEEN b.low AND b.high
ORDER BY s.marks DESC;`, 11,
    `- Each student's marks fall into exactly one band. Ishita (NULL) matches no band, so the inner join drops her → **11 rows**. Use a LEFT JOIN to keep her.`,
    `- Har student ke marks bilkul ek band mein aate hain. Ishita (NULL) kisi band se match nahi, isliye inner join use hata deta hai → **11 rows**. Use rakhna ho to LEFT JOIN.`),
  ex('Delivery fee slabs', 'Delivery fee slabs', c`WITH slabs(min_value, max_value, fee) AS (
  VALUES (0, 499, 49), (500, 999, 29), (1000, 1000000, 0)
)
SELECT o.id, o.quantity * p.price AS order_value, s.fee
FROM orders o
JOIN products p ON p.id = o.product_id
JOIN slabs s    ON o.quantity * p.price BETWEEN s.min_value AND s.max_value
ORDER BY o.id;`, 12,
    `- Orders under ₹500 pay ₹49, ₹500–999 pay ₹29, ₹1000+ ship free. Order 3 (240) → 49, order 2 (950) → 29, order 5 (1299) → 0.`,
    `- ₹500 se kam wale orders ₹49, ₹500–999 ₹29, ₹1000+ free. Order 3 (240) → 49, order 2 (950) → 29, order 5 (1299) → 0.`),

  h('Other non-equi joins', 'Doosre non-equi joins'),
  ex('Payments received within 2 days of the order', 'Order ke 2 din ke andar aaye payments', c`SELECT o.id AS order_id, o.order_date, pay.paid_on, pay.amount
FROM orders o
JOIN payments pay
  ON pay.order_id = o.id
 AND pay.paid_on <= date(o.order_date, '+2 days')
ORDER BY o.id;`, 10,
    `- One equality (same order) plus one range condition (paid by order date + 2). Order 6's second instalment (5 days later) doesn't match → **10 rows**.`,
    `- Ek barabari (same order) plus ek range condition (order date + 2 tak paid). Order 6 ki doosri kisht (5 din baad) match nahi karti → **10 rows**.`),
  ex('How many students scored higher than each student?', 'Har student se zyada kitne students ne score kiya?', c`SELECT a.name, a.marks, COUNT(b.id) AS higher, COUNT(b.id) + 1 AS rank
FROM students a
LEFT JOIN students b ON b.marks > a.marks
WHERE a.marks IS NOT NULL
GROUP BY a.id, a.name, a.marks
ORDER BY rank;`, 11,
    `- For each student \`a\`, join every student \`b\` with **more** marks and count them. Ananya has 0 above her → rank 1; Diya 1 → rank 2; … Arjun 10 → rank 11.
- This is how ranks were computed before window functions; \`RANK()\` (later) does it faster.`,
    `- Har student \`a\` ke liye **zyada** marks wale har student \`b\` ko jodo aur gino. Ananya se upar 0 → rank 1; Diya 1 → rank 2; … Arjun 10 → rank 11.
- Window functions se pehle ranks aise hi nikalte the; \`RANK()\` (aage) ise tez karta hai.`),
  ex('Running total with a self non-equi join', 'Self non-equi join se running total', c`SELECT a.id, a.order_date, a.quantity, SUM(b.quantity) AS units_so_far
FROM orders a
JOIN orders b ON b.id <= a.id
GROUP BY a.id, a.order_date, a.quantity
ORDER BY a.id;`, 12,
    `- Every order \`a\` is joined with all orders up to it (\`b.id <= a.id\`), then summed: 10, 11, 13, 14, … 30. Again, a window function (\`SUM() OVER\`) is the modern way, and much faster on big tables.`,
    `- Har order \`a\` ko usse pehle tak ke saare orders (\`b.id <= a.id\`) se joda, phir jod: 10, 11, 13, 14, … 30. Phir se, window function (\`SUM() OVER\`) modern tareeka hai, aur badi tables par bahut tez.`),
  warn(`Non-equi joins can create many more rows than you expect (every pair that satisfies \`<\`), and databases can't use normal indexes as well for them. Check row counts and prefer window functions for ranks and running totals.`,
    `Non-equi joins ummeed se kahin zyada rows bana sakte hain (\`<\` maanne wali har jodi), aur databases unke liye normal indexes utne achhe se use nahi kar paate. Row counts check karo aur ranks aur running totals ke liye window functions pasand karo.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT COUNT(*) FROM students CROSS JOIN courses;', 60, '12 students × 5 courses.', '12 students × 5 courses.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT COUNT(*) FROM departments, courses;', 35, 'A comma join without a condition is a cross join: 7 × 5.', 'Bina condition comma join cross join hai: 7 × 5.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "WITH t(x) AS (VALUES (1), (2), (3)) SELECT * FROM t a JOIN t b ON a.x < b.x;", 3, 'Pairs (1,2), (1,3), (2,3).', 'Jodiyan (1,2), (1,3), (2,3).'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT * FROM products a JOIN products b ON b.price > a.price WHERE a.name = 'Desk lamp';", 3, 'Calculator 950, Laptop stand 1299, Backpack 1499.', 'Calculator 950, Laptop stand 1299, Backpack 1499.'),
    mcq('Which join builds every combination of two tables?', 'Kaunsa join do tables ka har combination banata hai?', ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'SELF JOIN'], 2, 'Also called a Cartesian product.', 'Ise Cartesian product bhi kehte hain.'),
    mcq('A join using `ON s.marks BETWEEN b.low AND b.high` is…', '`ON s.marks BETWEEN b.low AND b.high` wala join kya hai?', ['an equi join', 'a non-equi (range) join', 'a cross join'], 1, 'The condition is a range, not equality.', 'Condition range hai, barabari nahi.'),
    mcq('Why use a band table instead of CASE?', 'CASE ki jagah band table kyun?', [['Bands can be changed as data without rewriting queries', 'Bands ko queries dobara likhe bina data ki tarah badal sakte ho'], ['CASE cannot compare numbers', 'CASE numbers compare nahi kar sakta'], ['It is always faster', 'Hamesha tez hai']], 0, 'Tax slabs or fee tiers live in a table the business can edit.', 'Tax slabs ya fee tiers table mein jise business edit kar sake.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show the **number of combinations** of every employee with every department, named `n`.', 'Har employee ke har department ke saath **combinations ki ginti**, naam `n`.', c`SELECT COUNT(*) AS n FROM employees CROSS JOIN departments;`, c`SELECT COUNT(*) AS n
FROM employees
`),
  task('Show every combination of course `title` and payment `method` (distinct methods), sorted by title then method.', 'Course `title` aur payment `method` (alag methods) ka har combination, title phir method se sorted.', c`SELECT c.title, m.method FROM courses c CROSS JOIN (SELECT DISTINCT method FROM payments) m ORDER BY c.title, m.method;`),
  task('Using `WITH sizes(size) AS (VALUES (\'S\'), (\'M\'), (\'L\'), (\'XL\'))`, show every product `name` in Accessories with every `size`.', '`WITH sizes(size) AS (VALUES (\'S\'), (\'M\'), (\'L\'), (\'XL\'))` se Accessories ke har product `name` ko har `size` ke saath dikhao.', c`WITH sizes(size) AS (VALUES ('S'), ('M'), ('L'), ('XL')) SELECT p.name, s.size FROM products p CROSS JOIN sizes s WHERE p.category = 'Accessories';`),
  task('Show the product `name`s that **Imran Ali has not bought** (cross join + anti-join), sorted.', 'Jo products **Imran Ali ne nahi khareede** unke `name` (cross join + anti-join), sorted.', c`SELECT p.name FROM customers c CROSS JOIN products p LEFT JOIN orders o ON o.customer_id = c.id AND o.product_id = p.id WHERE o.id IS NULL AND c.name = 'Imran Ali' ORDER BY p.name;`),
  task('For **every** customer, count the products they have **not** bought yet, named `not_bought`.', '**Har** customer ke liye gino ki unhone kitne products **abhi nahi** khareede, naam `not_bought`.', c`SELECT c.name, COUNT(*) AS not_bought FROM customers c CROSS JOIN products p LEFT JOIN orders o ON o.customer_id = c.id AND o.product_id = p.id WHERE o.id IS NULL GROUP BY c.name;`),
  task('Show every (student `name`, course `title`) pair where the student is **not enrolled** in that course, for the student **Aarav Sharma**.', 'Student **Aarav Sharma** ke liye har (student `name`, course `title`) jodi jahan wo us course mein **enrolled nahi**.', c`SELECT s.name, c.title FROM students s CROSS JOIN courses c LEFT JOIN enrollments e ON e.student_id = s.id AND e.course_id = c.id WHERE e.student_id IS NULL AND s.name = 'Aarav Sharma';`),
  task('Using a band table `bands(label, low, high)` with (\'Budget\', 0, 199), (\'Mid\', 200, 999), (\'Premium\', 1000, 99999), show each product `name`, `price` and `label`.', 'Band table `bands(label, low, high)` (\'Budget\', 0, 199), (\'Mid\', 200, 999), (\'Premium\', 1000, 99999) se har product ka `name`, `price` aur `label`.', c`WITH bands(label, low, high) AS (VALUES ('Budget', 0, 199), ('Mid', 200, 999), ('Premium', 1000, 99999)) SELECT p.name, p.price, b.label FROM products p JOIN bands b ON p.price BETWEEN b.low AND b.high;`),
  task('With the same bands, show each `label` and the **number of products** in it `n`.', 'Usi bands se har `label` aur usme **products ki ginti** `n`.', c`WITH bands(label, low, high) AS (VALUES ('Budget', 0, 199), ('Mid', 200, 999), ('Premium', 1000, 99999)) SELECT b.label, COUNT(*) AS n FROM products p JOIN bands b ON p.price BETWEEN b.low AND b.high GROUP BY b.label;`),
  task('Using tax slabs `slabs(low, high, rate)` = (0, 60000, 0), (60001, 100000, 10), (100001, 10000000, 20), show each employee `name`, `salary` and their `rate`.', 'Tax slabs `slabs(low, high, rate)` = (0, 60000, 0), (60001, 100000, 10), (100001, 10000000, 20) se har employee ka `name`, `salary` aur `rate`.', c`WITH slabs(low, high, rate) AS (VALUES (0, 60000, 0), (60001, 100000, 10), (100001, 10000000, 20)) SELECT e.name, e.salary, s.rate FROM employees e JOIN slabs s ON e.salary BETWEEN s.low AND s.high;`),
  task('With the same slabs, show each employee `name` and the **tax amount** `tax` (`salary * rate / 100`).', 'Usi slabs se har employee ka `name` aur **tax amount** `tax` (`salary * rate / 100`).', c`WITH slabs(low, high, rate) AS (VALUES (0, 60000, 0), (60001, 100000, 10), (100001, 10000000, 20)) SELECT e.name, e.salary * s.rate / 100 AS tax FROM employees e JOIN slabs s ON e.salary BETWEEN s.low AND s.high;`),
  task('Show order `id` and payment `id` of payments that came **on the same day** as the order (equality on id plus a date condition).', 'Jo payments order wale **din hi** aaye unka order `id` aur payment `id` (id par barabari plus date condition).', c`SELECT o.id, pay.id FROM orders o JOIN payments pay ON pay.order_id = o.id AND pay.paid_on = o.order_date;`),
  task('Show the order `id`s (each once) that have a payment arriving **more than 1 day after** the order (`pay.paid_on > date(o.order_date, \'+1 day\')`).', 'Jin orders ka **koi payment order ke 1 din se zyada baad** aaya unke `id` (har ek ek baar).', c`SELECT DISTINCT o.id FROM orders o JOIN payments pay ON pay.order_id = o.id AND pay.paid_on > date(o.order_date, '+1 day');`),
  task('For each student with marks, show `name` and how many students have **lower** marks, named `below`.', 'Marks wale har student ka `name` aur kitne students ke marks **kam** hain, naam `below`.', c`SELECT a.name, COUNT(b.id) AS below FROM students a LEFT JOIN students b ON b.marks < a.marks WHERE a.marks IS NOT NULL GROUP BY a.id, a.name;`),
  task('Show each employee `name`, `salary` and their **salary rank** `rank` (1 = highest) using a self non-equi join.', 'Self non-equi join se har employee ka `name`, `salary` aur **salary rank** `rank` (1 = sabse zyada).', c`SELECT a.name, a.salary, COUNT(b.id) + 1 AS rank FROM employees a LEFT JOIN employees b ON b.salary > a.salary GROUP BY a.id, a.name, a.salary;`),
  task('Show each sale `id`, `sale_date`, `amount` and the **running total** of amount by id `running` (self join `b.id <= a.id`), in id order.', 'Har sale ka `id`, `sale_date`, `amount` aur id ke kram mein amount ka **running total** `running` (self join `b.id <= a.id`), id ke kram mein.', c`SELECT a.id, a.sale_date, a.amount, SUM(b.amount) AS running FROM sales a JOIN sales b ON b.id <= a.id GROUP BY a.id, a.sale_date, a.amount ORDER BY a.id;`),
  task('Show each product `name` and the **number of cheaper products** `cheaper`.', 'Har product ka `name` aur **saste products ki ginti** `cheaper`.', c`SELECT a.name, COUNT(b.id) AS cheaper FROM products a LEFT JOIN products b ON b.price < a.price GROUP BY a.id, a.name;`),
  task('For each **Delhi** day, show `record_date`, `temperature` and the **number of earlier Delhi days that were hotter** `hotter_before`.', '**Delhi** ke har din ka `record_date`, `temperature` aur **pehle ke kitne Delhi din zyada garam the** `hotter_before`.', c`SELECT a.record_date, a.temperature, COUNT(b.id) AS hotter_before FROM weather a LEFT JOIN weather b ON b.city = a.city AND b.record_date < a.record_date AND b.temperature > a.temperature WHERE a.city = 'Delhi' GROUP BY a.id, a.record_date, a.temperature;`),
  task('Show pairs of departments (`small`, `big`) where the big one\'s budget is **at least 3 times** the small one\'s.', 'Departments ki jodiyan (`small`, `big`) jahan bade ka budget chhote ke **kam se kam 3 guna** hai.', c`SELECT a.name AS small, b.name AS big FROM departments a JOIN departments b ON b.budget >= 3 * a.budget;`),
  task('Make a calendar: every customer `name` × every **distinct login_date**, and show only the pairs where that customer **did log in**, named `name`, `day` (use the cross join + a join to logins).', 'Calendar banao: har customer `name` × har **alag login_date**, aur sirf wo jodiyan jahan customer ne **login kiya**, naam `name`, `day`.', c`SELECT DISTINCT c.name, d.day FROM customers c CROSS JOIN (SELECT DISTINCT login_date AS day FROM logins) d JOIN logins l ON l.user_id = c.id AND l.login_date = d.day;`),
  task('Count the (customer, login day) pairs where the customer **did not** log in, named `missed`.', '(Customer, login din) jodiyon ki ginti jahan customer ne login **nahi** kiya, naam `missed`.', c`SELECT COUNT(*) AS missed FROM customers c CROSS JOIN (SELECT DISTINCT login_date AS day FROM logins) d LEFT JOIN logins l ON l.user_id = c.id AND l.login_date = d.day WHERE l.user_id IS NULL;`),
);
