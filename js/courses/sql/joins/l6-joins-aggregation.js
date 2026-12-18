// SQL › Joins › Joins with GROUP BY: the fan-out trap and pre-aggregation. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('joins-aggregation', 'Joins with GROUP BY: totals that add up', 'GROUP BY ke saath joins: sahi totals',
  p(`Most business reports are **join + group by**: revenue per customer, payroll per department location, sales per city per month. They are easy to write, and also easy to get **silently wrong**. When one row on the left matches **several** rows on the right, it is repeated once per match, and any SUM or COUNT of the left table's values is multiplied. This is called **fan-out** (or row explosion) and it is the most common cause of "the dashboard total doesn't match finance's number".

This lesson shows fan-out happening on our data, three ways to avoid it (aggregate first, \`COUNT(DISTINCT …)\`, joining at the right grain), comparing totals from two tables (ordered vs paid), and typical report queries.`,
    `Zyaadatar business reports **join + group by** hain: har customer ka revenue, har department location ka payroll, har city har mahine ki sales. Inhe likhna aasaan hai, aur **chup-chaap galat** karna bhi aasaan. Jab left ki ek row right ki **kai** rows se match kare, to wo har match ke liye dohraayi jaati hai, aur left table ki values ka koi bhi SUM ya COUNT guna ho jaata hai. Ise **fan-out** (ya row explosion) kehte hain aur ye "dashboard ka total finance ke number se match nahi karta" ki sabse aam wajah hai.

Ye lesson humare data par fan-out hote dikhata hai, isse bachne ke teen tareeke (pehle aggregate, \`COUNT(DISTINCT …)\`, sahi grain par join), do tables ke totals ki tulna (ordered vs paid), aur aam report queries.`),

  h('Grain: what one row means', 'Grain: ek row ka matlab kya hai'),
  p(`The **grain** of a table is what one row represents: \`orders\` = one order line, \`payments\` = one payment, \`customers\` = one customer. After a join, the grain becomes the **finer** of the two: orders joined with payments has one row **per payment** (and one per unpaid order with a LEFT JOIN). Before you SUM a column, ask: "is this column repeated at the new grain?" If an order has two payments, its order value now appears twice.`,
    `Table ka **grain** batata hai ki ek row kya dikhati hai: \`orders\` = ek order line, \`payments\` = ek payment, \`customers\` = ek customer. Join ke baad grain dono mein se **baareek** wala ban jaata hai: orders ko payments se jodo to **har payment ki** ek row (aur LEFT JOIN ke saath har unpaid order ki ek). Kisi column ka SUM karne se pehle poochho: "kya ye column naye grain par dohra raha hai?" Agar order ke do payments hain, to uski order value ab do baar aati hai.`),
  ex('Fan-out: order value counted twice', 'Fan-out: order value do baar gini', c`SELECT c.name,
       SUM(o.quantity * p.price) AS ordered,
       SUM(pay.amount)           AS paid
FROM customers c
JOIN orders o     ON o.customer_id = c.id
JOIN products p   ON p.id = o.product_id
LEFT JOIN payments pay ON pay.order_id = o.id
GROUP BY c.name
ORDER BY c.name;`, 6,
    `- Look at Lakshmi Pillai: **ordered = 3118**, but her real orders are 1499 (backpack) + 120 (gel pens) = **1619**. Her backpack order has two payments, so its 1499 is added twice.
- \`paid\` is right (each payment appears once), but \`ordered\` is wrong. The query runs without any error, which is what makes fan-out dangerous.`,
    `- Lakshmi Pillai dekho: **ordered = 3118**, lekin uske asli orders 1499 (backpack) + 120 (gel pens) = **1619** hain. Uske backpack order ke do payments hain, isliye uska 1499 do baar juda.
- \`paid\` sahi hai (har payment ek baar), lekin \`ordered\` galat. Query bina error ke chalti hai, isi wajah se fan-out khatarnaak hai.`),

  h('Fix 1: aggregate first, then join', 'Fix 1: pehle aggregate, phir join'),
  p(`Summarise each "many" table **separately** at the grain you need (per customer), then join the summaries. Each summary has one row per customer, so nothing is repeated. The inner queries in \`FROM ( … )\` are **derived tables** (subqueries used like tables), covered in detail in the next section.`,
    `Har "many" table ko **alag-alag** zaroori grain par (har customer) summarise karo, phir summaries ko jodo. Har summary mein har customer ki ek row hoti hai, isliye kuch dohraata nahi. \`FROM ( … )\` ke andar ki queries **derived tables** hain (tables ki tarah use hone wali subqueries), agle section mein vistaar se.`),
  ex('Correct ordered vs paid per customer', 'Har customer ka sahi ordered vs paid', c`SELECT c.name,
       ov.ordered,
       COALESCE(pv.paid, 0)               AS paid,
       ov.ordered - COALESCE(pv.paid, 0)  AS due
FROM customers c
JOIN (SELECT o.customer_id, SUM(o.quantity * p.price) AS ordered
      FROM orders o JOIN products p ON p.id = o.product_id
      GROUP BY o.customer_id) ov ON ov.customer_id = c.id
LEFT JOIN (SELECT o.customer_id, SUM(pay.amount) AS paid
           FROM payments pay JOIN orders o ON o.id = pay.order_id
           GROUP BY o.customer_id) pv ON pv.customer_id = c.id
ORDER BY due DESC, c.name;`, 6,
    `- \`ov\` = ordered value per customer, \`pv\` = paid per customer, both one row per customer.
- Lakshmi now shows 1619 ordered, 1499 paid, **120 due**. Nikhil owes 698 and Gurpreet 300; the others owe nothing. Total due = 1118.`,
    `- \`ov\` = har customer ki ordered value, \`pv\` = har customer ka paid, dono mein har customer ki ek row.
- Lakshmi ab 1619 ordered, 1499 paid, **120 due** dikhati hai. Nikhil par 698 aur Gurpreet par 300 baaki; baaki sab par kuch nahi. Kul due = 1118.`),

  h('Fix 2: COUNT(DISTINCT …) for counts', 'Fix 2: ginti ke liye COUNT(DISTINCT …)'),
  p(`For **counts**, \`COUNT(DISTINCT id)\` ignores the repeats a join creates. It does **not** fix sums (two different orders can have the same value), so use it for counting things, not adding amounts.`,
    `**Ginti** ke liye \`COUNT(DISTINCT id)\` join se bane repeats ignore kar deta hai. Ye sums ko **theek nahi** karta (do alag orders ki value same ho sakti hai), isliye ise cheezein ginne ke liye use karo, amounts jodne ke liye nahi.`),
  ex('Two "many" tables on one student', 'Ek student par do "many" tables', c`SELECT s.name,
       COUNT(*)                     AS joined_rows,
       COUNT(DISTINCT e.course_id)  AS courses,
       COUNT(DISTINCT es.subject)   AS subjects
FROM students s
JOIN enrollments e  ON e.student_id = s.id
JOIN exam_scores es ON es.student_id = s.id
GROUP BY s.name
ORDER BY joined_rows DESC, s.name;`, 11,
    `- Aarav has 2 courses and 3 subjects, so he gets 2 × 3 = **6** joined rows. \`COUNT(*)\` says 6, which is meaningless; \`COUNT(DISTINCT …)\` gives the true 2 courses and 3 subjects.
- Joining two unrelated "many" tables to the same parent always multiplies like this.`,
    `- Aarav ke 2 courses aur 3 subjects hain, isliye use 2 × 3 = **6** joined rows milti hain. \`COUNT(*)\` 6 kehta hai, jo bematlab hai; \`COUNT(DISTINCT …)\` sahi 2 courses aur 3 subjects deta hai.
- Ek parent se do be-rishte "many" tables jodne par hamesha aise guna hota hai.`),

  h('Fix 3: join at the right grain', 'Fix 3: sahi grain par join'),
  p(`Often the simplest fix is to not join the extra table at all, or to join it in a way that keeps one row per thing you're summing. "Revenue per city" needs orders, products and customers, all one-per-order, so the sum is safe. Adding payments would break it. Ask: does my question need this table?`,
    `Aksar sabse aasaan fix extra table ko jodna hi nahi, ya aise jodna ki jo cheez jod rahe ho uski ek row rahe. "Har city ka revenue" ko orders, products aur customers chahiye, sab ek-per-order, isliye sum safe hai. Payments jodne se toot jaata. Poochho: kya mere sawaal ko ye table chahiye?`),
  ex('Revenue per month and city (safe grain)', 'Har mahine aur city ka revenue (safe grain)', c`SELECT strftime('%Y-%m', o.order_date) AS month,
       c.city,
       COUNT(*)                   AS orders,
       SUM(o.quantity * p.price)  AS revenue
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN products  p ON p.id = o.product_id
GROUP BY month, c.city
ORDER BY month, revenue DESC;`, 9,
    `- Each order matches exactly one customer and one product, so every order is counted once: January Delhi 1550 (2 orders), January Patna 240, February Hyderabad 1998, …`,
    `- Har order bilkul ek customer aur ek product se match karta hai, isliye har order ek baar gina jaata hai: January Delhi 1550 (2 orders), January Patna 240, February Hyderabad 1998, …`),
  ex('Payroll as a share of each department budget', 'Har department budget mein payroll ka hissa', c`SELECT d.name, d.budget,
       SUM(e.salary) AS payroll,
       ROUND(100.0 * SUM(e.salary) / d.budget, 1) AS pct_of_budget
FROM departments d
JOIN employees e ON e.department = d.name
GROUP BY d.name, d.budget
ORDER BY pct_of_budget DESC;`, 5,
    `- \`d.budget\` is the same for all rows of a department, so it is put in GROUP BY (not summed!). HR spends 15.9% of its budget on salaries, Sales 14.0%, Marketing 12.4%, Engineering 10.7%, Support 7.5%.
- Summing \`d.budget\` here would be a fan-out bug: Engineering would show 4 × 50 lakh.`,
    `- \`d.budget\` department ki saari rows mein same hai, isliye use GROUP BY mein rakha (sum nahi!). HR apne budget ka 15.9% salaries par kharch karta hai, Sales 14.0%, Marketing 12.4%, Engineering 10.7%, Support 7.5%.
- Yahan \`d.budget\` ka sum fan-out bug hota: Engineering 4 × 50 lakh dikhata.`),
  warn(`Sanity-check every joined total against a simple total from one table: \`SELECT SUM(amount) FROM payments\` must equal the sum of your per-customer \`paid\` column. If they differ, rows were duplicated or dropped.`,
    `Har joined total ko ek table ke saade total se milao: \`SELECT SUM(amount) FROM payments\` aapke har-customer \`paid\` column ke jod ke barabar hona chahiye. Alag ho to rows dohrayi ya chhooti hain.`),
  ex('The sanity check', 'Sanity check', c`SELECT (SELECT SUM(amount) FROM payments) AS payments_table,
       (SELECT SUM(o.quantity * p.price) FROM orders o JOIN products p ON p.id = o.product_id) AS orders_value,
       (SELECT SUM(o.quantity * p.price) FROM orders o JOIN products p ON p.id = o.product_id
                                      JOIN payments pay ON pay.order_id = o.id) AS fanned_out;`, 1,
    `- Payments 8233, real order value 9351, but the fanned-out sum is 10430 (the backpack's 1499 counted twice, and unpaid orders 8 and 12, worth 420, dropped). Two of these three numbers are right.`,
    `- Payments 8233, asli order value 9351, lekin fanned-out sum 10430 (backpack ka 1499 do baar, aur 420 ke unpaid orders 8 aur 12 chhoote). In teen mein se do number sahi hain.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT COUNT(*) FROM orders o JOIN payments p ON p.order_id = o.id;', 11, 'One row per payment.', 'Har payment ki ek row.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT COUNT(DISTINCT o.id) FROM orders o JOIN payments p ON p.order_id = o.id;', 10, 'Ten different orders have at least one payment.', 'Das alag orders ka kam se kam ek payment.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT COUNT(*) FROM students s JOIN enrollments e ON e.student_id = s.id JOIN exam_scores es ON es.student_id = s.id WHERE s.name = 'Priya Maurya';", 6, '2 courses × 3 subjects.', '2 courses × 3 subjects.'),
    mcq('What is fan-out?', 'Fan-out kya hai?', [['Rows repeated by a join, inflating sums and counts', 'Join se dohraayi rows, jo sums aur counts badha deti hain'], ['A join that drops rows', 'Rows chhodne wala join'], ['A slow index', 'Dheema index']], 0, 'One left row matching several right rows is repeated once per match.', 'Left ki ek row right ki kai rows se match kare to har match par dohraati hai.'),
    mcq('Which fixes a SUM inflated by fan-out?', 'Fan-out se badha SUM kaun theek karta hai?', [['Aggregate each table first, then join the summaries', 'Har table pehle aggregate karo, phir summaries jodo'], ['COUNT(DISTINCT …)', 'COUNT(DISTINCT …)'], ['ORDER BY', 'ORDER BY']], 0, 'COUNT(DISTINCT) only fixes counts.', 'COUNT(DISTINCT) sirf counts theek karta hai.'),
    mcq('After `departments JOIN employees`, how should `d.budget` be used per department?', '`departments JOIN employees` ke baad har department ke liye `d.budget` kaise use ho?', [['GROUP BY it (or MAX it)', 'GROUP BY mein (ya MAX)'], ['SUM it', 'SUM karo'], ['COUNT it', 'COUNT karo']], 0, 'It repeats on every employee row; summing multiplies it.', 'Har employee row par dohraata hai; sum use guna kar deta hai.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each customer `name` and their **number of orders** `orders` and **number of payments** `payments` correctly (use COUNT DISTINCT after joining orders and payments with LEFT JOIN).', 'Har customer ka `name`, **orders ki ginti** `orders` aur **payments ki ginti** `payments` sahi (orders aur payments LEFT JOIN ke baad COUNT DISTINCT).', c`SELECT c.name, COUNT(DISTINCT o.id) AS orders, COUNT(DISTINCT pay.id) AS payments FROM customers c JOIN orders o ON o.customer_id = c.id LEFT JOIN payments pay ON pay.order_id = o.id GROUP BY c.name;`, c`SELECT c.name, COUNT(DISTINCT o.id) AS orders, COUNT(DISTINCT pay.id) AS payments
FROM customers c
`),
  task('Show each customer `name` and **total ordered value** `ordered` (orders × products only, no payments join).', 'Har customer ka `name` aur **kul ordered value** `ordered` (sirf orders × products, payments join nahi).', c`SELECT c.name, SUM(o.quantity * p.price) AS ordered FROM customers c JOIN orders o ON o.customer_id = c.id JOIN products p ON p.id = o.product_id GROUP BY c.name;`),
  task('Show each customer `name` and **total paid** `paid` (payments joined through orders), only customers who paid.', 'Har customer ka `name` aur **kul paid** `paid` (orders ke through payments), sirf pay karne wale.', c`SELECT c.name, SUM(pay.amount) AS paid FROM customers c JOIN orders o ON o.customer_id = c.id JOIN payments pay ON pay.order_id = o.id GROUP BY c.name;`),
  task('Using derived tables, show each customer `name`, `ordered`, `paid` (0 if none) and `due`, for customers with **something due**, most due first.', 'Derived tables se har customer ka `name`, `ordered`, `paid` (na ho to 0) aur `due`, sirf jin par **kuch baaki** hai, sabse zyada due pehle.', c`SELECT c.name, ov.ordered, COALESCE(pv.paid, 0) AS paid, ov.ordered - COALESCE(pv.paid, 0) AS due FROM customers c JOIN (SELECT o.customer_id, SUM(o.quantity * p.price) AS ordered FROM orders o JOIN products p ON p.id = o.product_id GROUP BY o.customer_id) ov ON ov.customer_id = c.id LEFT JOIN (SELECT o.customer_id, SUM(pay.amount) AS paid FROM payments pay JOIN orders o ON o.id = pay.order_id GROUP BY o.customer_id) pv ON pv.customer_id = c.id WHERE ov.ordered - COALESCE(pv.paid, 0) > 0 ORDER BY due DESC;`),
  task('Show each order `id`, its value `value` and total paid `paid` (0 if none), and keep only **partly or fully unpaid** orders.', 'Har order ka `id`, uski value `value` aur kul paid `paid` (na ho to 0), sirf **thode ya poore unpaid** orders.', c`SELECT o.id, o.quantity * p.price AS value, COALESCE(SUM(pay.amount), 0) AS paid FROM orders o JOIN products p ON p.id = o.product_id LEFT JOIN payments pay ON pay.order_id = o.id GROUP BY o.id, value HAVING COALESCE(SUM(pay.amount), 0) < o.quantity * p.price;`),
  task('Show each student `name` with their number of **courses** `courses` and number of **exam subjects** `subjects` (both correct despite fan-out).', 'Har student ka `name`, **courses** ki ginti `courses` aur **exam subjects** ki ginti `subjects` (fan-out ke bawajood sahi).', c`SELECT s.name, COUNT(DISTINCT e.course_id) AS courses, COUNT(DISTINCT es.subject) AS subjects FROM students s JOIN enrollments e ON e.student_id = s.id JOIN exam_scores es ON es.student_id = s.id GROUP BY s.name;`),
  task('Show each student `name` and their **average exam score** `avg_score` (1 decimal) computed in a derived table, joined to students; include only students with scores.', 'Har student ka `name` aur derived table mein nikala **average exam score** `avg_score` (1 decimal), students se joda; sirf scores wale.', c`SELECT s.name, a.avg_score FROM students s JOIN (SELECT student_id, ROUND(AVG(score), 1) AS avg_score FROM exam_scores GROUP BY student_id) a ON a.student_id = s.id;`),
  task('Show each course `title`, number of students `students` and the **average of their average exam scores** `avg_score` (1 decimal), using a per-student derived table.', 'Har course ka `title`, students ki ginti `students` aur unke **average exam scores ka average** `avg_score` (1 decimal), per-student derived table se.', c`SELECT c.title, COUNT(*) AS students, ROUND(AVG(a.avg_score), 1) AS avg_score FROM enrollments e JOIN courses c ON c.id = e.course_id JOIN (SELECT student_id, AVG(score) AS avg_score FROM exam_scores GROUP BY student_id) a ON a.student_id = e.student_id GROUP BY c.title;`),
  task('Show each month (`YYYY-MM`) as `month`, the number of orders `orders` and revenue `revenue` from orders × products.', 'Har mahina (`YYYY-MM`) `month`, orders ki ginti `orders` aur orders × products se revenue `revenue`.', c`SELECT strftime('%Y-%m', o.order_date) AS month, COUNT(*) AS orders, SUM(o.quantity * p.price) AS revenue FROM orders o JOIN products p ON p.id = o.product_id GROUP BY month;`),
  task('Show each month (`YYYY-MM`) as `month` and the **amount paid** that month `paid` (by `paid_on`).', 'Har mahina (`YYYY-MM`) `month` aur us mahine **paid amount** `paid` (`paid_on` se).', c`SELECT strftime('%Y-%m', paid_on) AS month, SUM(amount) AS paid FROM payments GROUP BY month;`),
  task('Show each product `category`, revenue `revenue` and **number of distinct buyers** `buyers`.', 'Har product `category`, revenue `revenue` aur **alag buyers ki ginti** `buyers`.', c`SELECT p.category, SUM(o.quantity * p.price) AS revenue, COUNT(DISTINCT o.customer_id) AS buyers FROM orders o JOIN products p ON p.id = o.product_id GROUP BY p.category;`),
  task('Show each department `name`, `budget` and `payroll`, and the **budget left** `left_over` (budget − payroll), only departments with employees.', 'Har department ka `name`, `budget` aur `payroll`, aur **bacha budget** `left_over` (budget − payroll), sirf employees wale departments.', c`SELECT d.name, d.budget, SUM(e.salary) AS payroll, d.budget - SUM(e.salary) AS left_over FROM departments d JOIN employees e ON e.department = d.name GROUP BY d.name, d.budget;`),
  task('Show each department `location` and the **total payroll** of all employees in departments there `payroll`.', 'Har department `location` aur wahan ke departments ke saare employees ka **kul payroll** `payroll`.', c`SELECT d.location, SUM(e.salary) AS payroll FROM departments d JOIN employees e ON e.department = d.name GROUP BY d.location;`),
  task('Show each department `location` and the **total budget** of departments there `budget` (sum budgets from departments only, **no** employee join).', 'Har department `location` aur wahan ke departments ka **kul budget** `budget` (sirf departments se, employee join **nahi**).', c`SELECT location, SUM(budget) AS budget FROM departments GROUP BY location;`),
  task('Show each customer `name` and the **number of different days** they logged in `days` and **number of orders** `orders` (both correct; use COUNT DISTINCT).', 'Har customer ka `name`, **alag login dinon** ki ginti `days` aur **orders** ki ginti `orders` (dono sahi; COUNT DISTINCT).', c`SELECT c.name, COUNT(DISTINCT l.login_date) AS days, COUNT(DISTINCT o.id) AS orders FROM customers c LEFT JOIN logins l ON l.user_id = c.id LEFT JOIN orders o ON o.customer_id = c.id GROUP BY c.name;`),
  task('Show each payment `method` and the **value of the orders** paid with it, counting each order **once** (`ordered_value`), via `SELECT DISTINCT order_id, method` in a derived table.', 'Har payment `method` aur usse paid **orders ki value**, har order **ek baar** (`ordered_value`), derived table mein `SELECT DISTINCT order_id, method` se.', c`SELECT m.method, SUM(o.quantity * p.price) AS ordered_value FROM (SELECT DISTINCT order_id, method FROM payments) m JOIN orders o ON o.id = m.order_id JOIN products p ON p.id = o.product_id GROUP BY m.method;`),
  task('Show the **total order value** (`total_value`) of orders that have **at least one payment**, counting each order once.', 'Jin orders ka **kam se kam ek payment** hai unki **kul order value** (`total_value`), har order ek baar.', c`SELECT SUM(o.quantity * p.price) AS total_value FROM orders o JOIN products p ON p.id = o.product_id WHERE o.id IN (SELECT order_id FROM payments);`),
  task('Show each region and product from sales with revenue `revenue` and that product\'s **share of the region** in percent `pct` (1 decimal), using a per-region derived table.', 'Sales se har region aur product ka revenue `revenue` aur region mein us product ka **hissa** percent `pct` (1 decimal), per-region derived table se.', c`SELECT s.region, s.product, SUM(s.amount) AS revenue, ROUND(100.0 * SUM(s.amount) / r.total, 1) AS pct FROM sales s JOIN (SELECT region, SUM(amount) AS total FROM sales GROUP BY region) r ON r.region = s.region GROUP BY s.region, s.product, r.total;`),
  task('Show each rep and the **difference** between their revenue and the **average revenue of all reps** `vs_avg`, using a derived table of revenue per rep.', 'Har rep aur unke revenue ka **saare reps ke average revenue** se **antar** `vs_avg`, per-rep revenue derived table se.', c`SELECT r.rep, r.revenue - (SELECT AVG(revenue) FROM (SELECT SUM(amount) AS revenue FROM sales GROUP BY rep)) AS vs_avg FROM (SELECT rep, SUM(amount) AS revenue FROM sales GROUP BY rep) r;`),
  task('Sanity check: show `from_payments` = SUM of payments.amount and `from_customers` = the sum of each customer\'s paid total (from a per-customer derived table). They must be equal.', 'Sanity check: `from_payments` = payments.amount ka SUM aur `from_customers` = har customer ke paid total ka jod (per-customer derived table se). Dono barabar hone chahiye.', c`SELECT (SELECT SUM(amount) FROM payments) AS from_payments, (SELECT SUM(paid) FROM (SELECT o.customer_id, SUM(pay.amount) AS paid FROM payments pay JOIN orders o ON o.id = pay.order_id GROUP BY o.customer_id)) AS from_customers;`),
);
