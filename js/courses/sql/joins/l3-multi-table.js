// SQL › Joins › Joining three or more tables, junction tables and relationships. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('multi-table-joins', 'Joining three or more tables', 'Teen ya zyada tables jodna',
  p(`Real questions cross several tables. "Which **customer** bought which **product**, and how did they **pay**?" needs orders, customers, products and payments. "Which **students** in which **course** scored what in **Maths**?" needs students, enrollments, courses and exam_scores. You simply add one \`JOIN … ON\` per extra table; each join connects the new table to one already in the query.

This lesson covers relationship types (one-to-many, many-to-many), **junction tables**, chaining joins step by step, joining on two conditions, mixing INNER and LEFT joins safely, and how to read a long join query.`,
    `Asli sawaal kai tables paar karte hain. "Kis **customer** ne kaunsa **product** khareeda, aur **payment** kaise kiya?" ke liye orders, customers, products aur payments chahiye. "Kis **course** ke kin **students** ne **Maths** mein kitna score kiya?" ke liye students, enrollments, courses aur exam_scores. Har extra table ke liye bas ek \`JOIN … ON\` jodo; har join nayi table ko query mein pehle se maujood kisi table se jodta hai.

Ye lesson rishton ke prakaar (one-to-many, many-to-many), **junction tables**, step-by-step joins ki chain, do conditions par join, INNER aur LEFT joins ko safe tareeke se milana, aur lambi join query kaise padhein, sikhata hai.`),

  h('Relationship types', 'Rishton ke prakaar'),
  p(`- **One-to-many**: one customer has many orders, one department has many employees. The **"many" side holds the foreign key** (\`orders.customer_id\`).
- **Many-to-many**: a student takes many courses **and** a course has many students. This needs a third table in the middle, a **junction table** (also called a bridge or link table): \`enrollments (student_id, course_id, enrolled_on)\`. Each row is one "student X joined course Y" fact. To go from students to courses you join **through** it.
- **One-to-one**: rare; for example a \`users\` table and a \`user_profiles\` table sharing the same id.`,
    `- **One-to-many**: ek customer ke kai orders, ek department ke kai employees. **"Many" wali taraf foreign key rakhti hai** (\`orders.customer_id\`).
- **Many-to-many**: ek student kai courses leta hai **aur** ek course mein kai students. Iske liye beech mein teesri table chahiye, **junction table** (bridge ya link table bhi kehte hain): \`enrollments (student_id, course_id, enrolled_on)\`. Har row ek "student X ne course Y join kiya" fact hai. Students se courses tak jaane ke liye iske **through** join karte ho.
- **One-to-one**: kam milta hai; jaise \`users\` table aur same id wali \`user_profiles\` table.`),
  ex('Through the junction table', 'Junction table ke through', c`SELECT s.name AS student, c.title AS course, e.enrolled_on
FROM students s
JOIN enrollments e ON e.student_id = s.id
JOIN courses c     ON c.id = e.course_id
ORDER BY c.title, s.name;`, 14,
    `- **Line 2** starts from students. **Line 3** adds enrollments (one row per student-course pair). **Line 4** adds the course details for each enrollment.
- **14 rows**, one per enrollment: Aarav appears twice (Python Basics and SQL for Analysts); Python Basics has 4 students.`,
    `- **Line 2** students se shuru. **Line 3** enrollments jodti hai (har student-course jodi ki ek row). **Line 4** har enrollment ke course details jodti hai.
- **14 rows**, har enrollment ki ek: Aarav do baar (Python Basics aur SQL for Analysts); Python Basics mein 4 students.`),

  h('Chaining joins step by step', 'Step-by-step joins ki chain'),
  p(`Build long joins **one table at a time** and run the query after each step to check the row count. Think of each join as "for each row so far, attach the matching row(s) of the new table". Keep the joins in a sensible order (start from the table your question is about, usually the "many" side such as orders) and indent each \`JOIN\` under \`FROM\`.`,
    `Lambe joins **ek-ek table** karke banao aur har step ke baad query chala kar row count check karo. Har join ko aise socho: "ab tak ki har row ke saath nayi table ki matching row(s) lagao". Joins ko samajhdaar kram mein rakho (jis table ke baare mein sawaal hai usse shuru karo, aksar "many" taraf jaise orders) aur har \`JOIN\` ko \`FROM\` ke neeche indent karo.`),
  ex('Order, customer and product in one row', 'Order, customer aur product ek row mein', c`SELECT o.id, o.order_date,
       c.name AS customer,
       p.name AS product,
       o.quantity * p.price AS amount
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN products  p ON p.id = o.product_id
ORDER BY o.id;`, 12,
    `- Each order has exactly one customer and one product, so the row count stays **12** after each join.`,
    `- Har order ka bilkul ek customer aur ek product hai, isliye har join ke baad row count **12** hi rehta hai.`),
  ex('Four tables: who paid what, how', 'Chaar tables: kisne kya, kaise pay kiya', c`SELECT o.id AS order_id, c.name AS customer, p.name AS product,
       pay.amount, pay.method
FROM orders o
JOIN customers c   ON c.id = o.customer_id
JOIN products  p   ON p.id = o.product_id
JOIN payments  pay ON pay.order_id = o.id
ORDER BY o.id, pay.id;`, 11,
    `- Adding payments changes the count: order 6 (Lakshmi's backpack) now appears twice, and unpaid orders 8 and 12 disappear → **11 rows**.
- Checking counts step by step is how you notice such changes.`,
    `- Payments jodne se count badalta hai: order 6 (Lakshmi ka backpack) ab do baar, aur unpaid orders 8 aur 12 gayab → **11 rows**.
- Step-by-step counts check karne se hi aise badlaav pakad mein aate hain.`),
  ex('Students, courses and Maths scores', 'Students, courses aur Maths scores', c`SELECT s.name, c.title, es.score AS maths
FROM students s
JOIN enrollments e  ON e.student_id = s.id
JOIN courses c      ON c.id = e.course_id
JOIN exam_scores es ON es.student_id = s.id AND es.subject = 'Maths'
WHERE c.title = 'Python Basics'
ORDER BY maths DESC;`, 4,
    `- The last join has **two conditions**: same student **and** subject Maths. Python Basics students: Ananya 99, Priya 95, Aarav 92, Rohan 75.`,
    `- Aakhri join mein **do conditions**: same student **aur** subject Maths. Python Basics students: Ananya 99, Priya 95, Aarav 92, Rohan 75.`),

  h('Grouping across several tables', 'Kai tables par grouping'),
  ex('Revenue per customer city', 'Customer city ke hisaab se revenue', c`SELECT c.city, COUNT(*) AS orders, SUM(o.quantity * p.price) AS revenue
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN products  p ON p.id = o.product_id
GROUP BY c.city
ORDER BY revenue DESC;`, 6,
    `- City comes from customers, price from products, quantity from orders: Delhi 2449, Hyderabad 1998, Kochi 1619, Kolkata 1398, Patna 1287, Chandigarh 600.`,
    `- City customers se, price products se, quantity orders se: Delhi 2449, Hyderabad 1998, Kochi 1619, Kolkata 1398, Patna 1287, Chandigarh 600.`),
  ex('Fee revenue per course', 'Har course ki fee revenue', c`SELECT c.title, COUNT(*) AS students, SUM(c.fee) AS fee_revenue
FROM enrollments e
JOIN courses c ON c.id = e.course_id
GROUP BY c.title
ORDER BY fee_revenue DESC;`, 5,
    `- Machine Learning 14997 (3 × 4999), Web Development 8997, Cyber Security 7998, SQL for Analysts 2998, Python Basics 0 (free).`,
    `- Machine Learning 14997 (3 × 4999), Web Development 8997, Cyber Security 7998, SQL for Analysts 2998, Python Basics 0 (free).`),
  ex('Employees per office location', 'Har office location ke employees', c`SELECT d.location, COUNT(*) AS staff, group_concat(DISTINCT d.name) AS departments
FROM employees e
JOIN departments d ON d.name = e.department
GROUP BY d.location
ORDER BY staff DESC;`, 4,
    `- The department's **location** (from departments) is different from the employee's own **city**: Mumbai offices (Sales, Marketing) hold 5 people, Bengaluru 4, Chennai 2, Patna 1.`,
    `- Department ki **location** (departments se) employee ki apni **city** se alag hai: Mumbai offices (Sales, Marketing) mein 5 log, Bengaluru 4, Chennai 2, Patna 1.`),

  h('Mixing INNER and LEFT joins', 'INNER aur LEFT joins milana'),
  p(`When some relationships are optional, use LEFT JOIN for those and keep the chain consistent: **after a LEFT JOIN, later joins that depend on the optional table must be LEFT too**, otherwise the NULL rows are dropped again. Example: every order (must have a customer and a product → inner), payment optional → left.`,
    `Jab kuch rishte optional hon, unke liye LEFT JOIN use karo aur chain ko ek-jaisa rakho: **LEFT JOIN ke baad jo joins us optional table par depend karein wo bhi LEFT hone chahiye**, warna NULL rows phir hat jaati hain. Example: har order (customer aur product zaroori → inner), payment optional → left.`),
  ex('Every order with its payment status', 'Har order uske payment status ke saath', c`SELECT o.id, c.name AS customer, p.name AS product,
       o.quantity * p.price AS amount,
       COALESCE(SUM(pay.amount), 0) AS paid
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN products  p ON p.id = o.product_id
LEFT JOIN payments pay ON pay.order_id = o.id
GROUP BY o.id, c.name, p.name, o.quantity, p.price
ORDER BY o.id;`, 12,
    `- All **12 orders**. GROUP BY lists the real columns (not the alias \`amount\`, which would clash with \`pay.amount\`). Orders 8 and 12 show paid 0; order 11 shows 700 paid of 1398; order 6 sums its two payments to 1499.`,
    `- Saare **12 orders**. GROUP BY mein asli columns hain (alias \`amount\` nahi, jo \`pay.amount\` se takraata). Orders 8 aur 12 paid 0 dikhate hain; order 11, 1398 mein se 700 paid; order 6 apne do payments jodkar 1499.`),
  warn(`Joining two "many" tables to the same parent multiplies rows. Students × enrollments × exam_scores gives (courses × scores) rows per student, so sums and counts double up. The joins-and-aggregation lesson shows how to avoid this "fan-out".`,
    `Ek parent par do "many" tables jodne se rows guna ho jaati hain. Students × enrollments × exam_scores har student ke liye (courses × scores) rows deta hai, isliye sums aur counts dugne ho jaate hain. Joins-aur-aggregation lesson is "fan-out" se bachna dikhata hai.`),
  tip(`Reading a long join: first look at FROM and the JOIN lines only, and say the path out loud ("orders → customers, orders → products, orders → payments"). Then read WHERE, then GROUP BY, then SELECT.`,
    `Lambi join padhna: pehle sirf FROM aur JOIN lines dekho, aur raasta bolkar dohrao ("orders → customers, orders → products, orders → payments"). Phir WHERE, phir GROUP BY, phir SELECT padho.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM orders o JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id;', 12, 'Each order matches exactly one customer and one product.', 'Har order bilkul ek customer aur ek product se match.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT * FROM students s JOIN enrollments e ON e.student_id = s.id JOIN courses c ON c.id = e.course_id WHERE c.fee = 0;", 4, 'Python Basics is the free course with 4 students.', 'Python Basics free course hai, 4 students.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT SUM(c.fee) FROM enrollments e JOIN courses c ON c.id = e.course_id;", 34990, 'Total fees of all 14 enrollments.', 'Saare 14 enrollments ki kul fees.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT c.name FROM payments pay JOIN orders o ON o.id = pay.order_id JOIN customers c ON c.id = o.customer_id WHERE pay.method = 'Cash';", 'Gurpreet Kaur', 'The cash payment is for order 7.', 'Cash payment order 7 ka hai.'),
    mcq('A many-to-many relationship needs…', 'Many-to-many rishte ko kya chahiye?', [['a junction table', 'junction table'], ['a self join', 'self join'], ['a CROSS JOIN', 'CROSS JOIN'], ['two primary keys in one table', 'ek table mein do primary keys']], 0, 'enrollments links students and courses.', 'enrollments students aur courses ko jodta hai.'),
    mcq('In one-to-many, the foreign key lives on…', 'One-to-many mein foreign key kahan hoti hai?', [['the "one" side', '"one" taraf'], ['the "many" side', '"many" taraf']], 1, 'orders.customer_id: each order points to its one customer.', 'orders.customer_id: har order apne ek customer ki taraf.'),
    mcq('After `LEFT JOIN payments`, joining a `refunds` table on `refunds.payment_id` should be…', '`LEFT JOIN payments` ke baad `refunds.payment_id` par refunds table jodna kaisa ho?', ['INNER JOIN', 'LEFT JOIN'], 1, 'An inner join would drop the orders that have no payment.', 'Inner join bina payment wale orders hata dega.'),
    mcq('Why build long joins one table at a time?', 'Lambe joins ek-ek table karke kyun banayein?', [['To check that row counts change as expected', 'Taaki dekh sako ki row count ummeed ke hisaab se badla'], ['SQL requires it', 'SQL ko zaroori hai'], ['It is faster to run', 'Chalne mein tez']], 0, 'Unexpected duplicates or missing rows show up immediately.', 'Achaanak duplicates ya missing rows turant dikh jaati hain.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each order `id`, the **customer** name `customer` and the **product** name `product`.', 'Har order ka `id`, **customer** naam `customer` aur **product** naam `product`.', c`SELECT o.id, c.name AS customer, p.name AS product FROM orders o JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id;`, c`SELECT o.id, c.name AS customer, p.name AS product
FROM orders o
JOIN customers c ON c.id = o.customer_id
`),
  task('Show student `name`, course `title` and course `fee` for every enrollment, most expensive first, ties by name.', 'Har enrollment ka student `name`, course `title` aur `fee`, sabse mehenga pehle, barabari naam se.', c`SELECT s.name, c.title, c.fee FROM enrollments e JOIN students s ON s.id = e.student_id JOIN courses c ON c.id = e.course_id ORDER BY c.fee DESC, s.name;`),
  task('Show the `name` and `city` of customers who bought something in the **Stationery** category (each customer once).', '**Stationery** category mein khareedne wale customers ka `name` aur `city` (har customer ek baar).', c`SELECT DISTINCT c.name, c.city FROM orders o JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id WHERE p.category = 'Stationery';`),
  task('Show each payment `id`, the **customer name** and the payment `method`.', 'Har payment ka `id`, **customer ka naam** aur `method`.', c`SELECT pay.id, c.name, pay.method FROM payments pay JOIN orders o ON o.id = pay.order_id JOIN customers c ON c.id = o.customer_id;`),
  task('Show each payment `id`, the **product name** that was paid for and the `amount`.', 'Har payment ka `id`, jis **product** ka payment hua uska naam, aur `amount`.', c`SELECT pay.id, p.name, pay.amount FROM payments pay JOIN orders o ON o.id = pay.order_id JOIN products p ON p.id = o.product_id;`),
  task('Show the student `name` and their **English** `score` for students enrolled in **Machine Learning**.', '**Machine Learning** wale students ka `name` aur **English** `score`.', c`SELECT s.name, es.score FROM enrollments e JOIN students s ON s.id = e.student_id JOIN courses c ON c.id = e.course_id JOIN exam_scores es ON es.student_id = s.id AND es.subject = 'English' WHERE c.title = 'Machine Learning';`),
  task('Show each customer `name` and the total amount they have **paid** `paid` (only customers with payments).', 'Har customer ka `name` aur unka kul **paid** amount `paid` (sirf payment wale customers).', c`SELECT c.name, SUM(pay.amount) AS paid FROM payments pay JOIN orders o ON o.id = pay.order_id JOIN customers c ON c.id = o.customer_id GROUP BY c.name;`),
  task('Show each payment `method` and the number of **different customers** who used it `customers`.', 'Har payment `method` aur use karne wale **alag customers** ki ginti `customers`.', c`SELECT pay.method, COUNT(DISTINCT o.customer_id) AS customers FROM payments pay JOIN orders o ON o.id = pay.order_id GROUP BY pay.method;`),
  task('Show each product `category` and each customer `name` with the **units** bought `units`, sorted by category then name.', 'Har product `category` aur har customer `name` ke kharide **units** `units`, category phir naam se sorted.', c`SELECT p.category, c.name, SUM(o.quantity) AS units FROM orders o JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id GROUP BY p.category, c.name ORDER BY p.category, c.name;`),
  task('Show each course `title` and the **average marks** (from students) of its students, 1 decimal, named `avg_marks`.', 'Har course ka `title` aur uske students ke **average marks** (students se), 1 decimal, naam `avg_marks`.', c`SELECT c.title, ROUND(AVG(s.marks), 1) AS avg_marks FROM enrollments e JOIN students s ON s.id = e.student_id JOIN courses c ON c.id = e.course_id GROUP BY c.title;`),
  task('Show each employee `name`, their department `budget` and department `location`, for departments located in **Mumbai**.', '**Mumbai** wale departments ke employees ka `name`, department ka `budget` aur `location`.', c`SELECT e.name, d.budget, d.location FROM employees e JOIN departments d ON d.name = e.department WHERE d.location = 'Mumbai';`),
  task('Show the `name` of employees whose **own city differs** from their department\'s `location`, with both cities as `city` and `office`.', 'Jin employees ki **apni city** department ki `location` se **alag** hai unka `name`, aur dono cities `city` aur `office`.', c`SELECT e.name, e.city, d.location AS office FROM employees e JOIN departments d ON d.name = e.department WHERE e.city <> d.location;`),
  task('Show the customer `name` and `login_date` (each pair once) for logins by customers who have **ordered a Wireless mouse**.', 'Jin customers ne **Wireless mouse order kiya** unke logins ka customer `name` aur `login_date` (har jodi ek baar).', c`SELECT DISTINCT c.name, l.login_date FROM logins l JOIN customers c ON c.id = l.user_id JOIN orders o ON o.customer_id = c.id JOIN products p ON p.id = o.product_id WHERE p.name = 'Wireless mouse';`),
  task('Show **every** order `id` with product `name` and the **number of payments** `n_payments` (0 if none), in order id order.', '**Har** order ka `id`, product `name` aur **payments ki ginti** `n_payments` (na ho to 0), order id ke kram mein.', c`SELECT o.id, p.name, COUNT(pay.id) AS n_payments FROM orders o JOIN products p ON p.id = o.product_id LEFT JOIN payments pay ON pay.order_id = o.id GROUP BY o.id, p.name ORDER BY o.id;`),
  task('Show each customer `name` and the **number of different products** they bought `products`.', 'Har customer ka `name` aur unke kharide **alag products** ki ginti `products`.', c`SELECT c.name, COUNT(DISTINCT o.product_id) AS products FROM orders o JOIN customers c ON c.id = o.customer_id GROUP BY c.name;`),
  task('Show the student `name`, course `title` and `enrolled_on` for enrollments of students from **Delhi or Varanasi**.', '**Delhi ya Varanasi** ke students ke enrollments ka student `name`, course `title` aur `enrolled_on`.', c`SELECT s.name, c.title, e.enrolled_on FROM enrollments e JOIN students s ON s.id = e.student_id JOIN courses c ON c.id = e.course_id WHERE s.city IN ('Delhi', 'Varanasi');`),
  task('Show each course `title` and the **best Maths score** among its students `best_maths`.', 'Har course ka `title` aur uske students mein **sabse achha Maths score** `best_maths`.', c`SELECT c.title, MAX(es.score) AS best_maths FROM enrollments e JOIN courses c ON c.id = e.course_id JOIN exam_scores es ON es.student_id = e.student_id AND es.subject = 'Maths' GROUP BY c.title;`),
  task('Show the `name` of customers who paid **by Card** at least once (each once).', 'Jinhone kam se kam ek baar **Card se** pay kiya un customers ke `name` (har ek ek baar).', c`SELECT DISTINCT c.name FROM payments pay JOIN orders o ON o.id = pay.order_id JOIN customers c ON c.id = o.customer_id WHERE pay.method = 'Card';`),
  task('Show each customer `city` and the **number of units of Electronics** bought there `units`, only cities that bought Electronics.', 'Har customer `city` aur wahan khareede gaye **Electronics units** `units`, sirf Electronics khareedne wali cities.', c`SELECT c.city, SUM(o.quantity) AS units FROM orders o JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id WHERE p.category = 'Electronics' GROUP BY c.city;`),
  task('Show order `id`, customer `name`, `amount` (`quantity * price`) and **amount still due** `due` (amount − paid, using a LEFT JOIN to payments), only orders with something due.', 'Order `id`, customer `name`, `amount` (`quantity * price`) aur **baaki due** `due` (amount − paid, payments se LEFT JOIN), sirf jin orders par kuch baaki hai.', c`SELECT o.id, c.name, o.quantity * p.price AS amount, o.quantity * p.price - COALESCE(SUM(pay.amount), 0) AS due FROM orders o JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id LEFT JOIN payments pay ON pay.order_id = o.id GROUP BY o.id, c.name, o.quantity, p.price HAVING due > 0;`),
);
