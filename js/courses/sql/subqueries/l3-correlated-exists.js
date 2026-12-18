// SQL › Subqueries and CTEs › Correlated subqueries, EXISTS and NOT EXISTS. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('exists-correlated', 'Correlated subqueries, EXISTS and NOT EXISTS', 'Correlated subqueries, EXISTS aur NOT EXISTS',
  p(`So far every subquery could run **on its own**: \`SELECT AVG(salary) FROM employees\` has one answer. A **correlated subquery** refers to a column of the **outer** query, so its answer is different **for each outer row**: "the average salary **of this employee's department**", "the number of orders **of this customer**", "does **this** customer have a cash payment?". Conceptually it runs once per outer row.

**\`EXISTS (subquery)\`** is true when the subquery returns **at least one row**, and **\`NOT EXISTS\`** when it returns none. They are the cleanest way to write "has any …" and "has no …" questions (semi-joins and anti-joins), and unlike \`NOT IN\` they're safe with NULLs. This lesson also shows correlated subqueries in SELECT, ranking with a correlated count, and the "for all" question (relational division) with a double \`NOT EXISTS\`.`,
    `Ab tak har subquery **akeli** chal sakti thi: \`SELECT AVG(salary) FROM employees\` ka ek jawab hai. **Correlated subquery** **bahar** ki query ke column ka zikr karti hai, isliye uska jawab **har bahar ki row ke liye alag** hota hai: "**is employee ke department** ki average salary", "**is customer** ke orders ki ginti", "kya **is** customer ka cash payment hai?". Soch mein ye har bahar ki row ke liye ek baar chalti hai.

**\`EXISTS (subquery)\`** tab true hai jab subquery **kam se kam ek row** lautaye, aur **\`NOT EXISTS\`** jab koi na lautaye. "Koi … hai" aur "koi … nahi" sawaal (semi-joins aur anti-joins) likhne ka ye sabse saaf tareeka hai, aur \`NOT IN\` ke ulat NULLs ke saath safe hai. Ye lesson SELECT mein correlated subqueries, correlated count se ranking, aur double \`NOT EXISTS\` se "sab ke liye" wala sawaal (relational division) bhi dikhata hai.`),

  h('Correlated subqueries', 'Correlated subqueries'),
  ex('Earning more than their department\'s average', 'Apne department ke average se zyada kamane wale', c`SELECT e.name, e.department, e.salary
FROM employees e
WHERE e.salary > (SELECT AVG(x.salary)
                  FROM employees x
                  WHERE x.department = e.department);`, 4,
    `- The inner query uses \`e.department\` from the **outer** row, so for Neha it averages Engineering (133750), for Vikram it averages Sales (70000), and so on.
- Two aliases of the same table (\`e\` outside, \`x\` inside) keep the meaning clear. Result: Neha, Vikram, Kavya, Farah → **4 rows** (each department's top earner happens to be above its average; Support has only Manoj, who equals his average).`,
    `- Andar ki query **bahar** ki row ka \`e.department\` use karti hai, isliye Neha ke liye Engineering (133750) ka average, Vikram ke liye Sales (70000) ka, aise hi.
- Ek hi table ke do aliases (bahar \`e\`, andar \`x\`) matlab saaf rakhte hain. Result: Neha, Vikram, Kavya, Farah → **4 rows** (Support mein sirf Manoj, jo apne average ke barabar hai).`),
  ex('Above their course average', 'Apne course average se upar', c`SELECT s.name, s.course, s.marks
FROM students s
WHERE s.marks > (SELECT AVG(x.marks) FROM students x WHERE x.course = s.course)
ORDER BY s.course, s.marks DESC;`, 5,
    `- Vihaan (Cyber Security), Aarav (Data Science), Ananya and Priya (Machine Learning), Diya (Web Development) → **5 rows**.`,
    `- Vihaan (Cyber Security), Aarav (Data Science), Ananya aur Priya (Machine Learning), Diya (Web Development) → **5 rows**.`),
  ex('Correlated subqueries as columns', 'Columns ki tarah correlated subqueries', c`SELECT c.name,
       (SELECT COUNT(*)        FROM orders o WHERE o.customer_id = c.id) AS orders,
       (SELECT MAX(order_date) FROM orders o WHERE o.customer_id = c.id) AS last_order
FROM customers c
ORDER BY last_order DESC;`, 6,
    `- Each column is computed per customer: Lakshmi's last order was 2026-05-23, Nikhil's 2026-05-09, … Imran's 2026-02-01.
- "Recency" and "frequency" like this are classic features in customer-churn models (the R and F of RFM analysis).`,
    `- Har column har customer ke liye nikalta hai: Lakshmi ka aakhri order 2026-05-23, Nikhil ka 2026-05-09, … Imran ka 2026-02-01.
- Aise "recency" aur "frequency" customer-churn models ke mashhoor features hain (RFM analysis ke R aur F).`),
  ex('Rank inside each department', 'Har department ke andar rank', c`SELECT e.department, e.name, e.salary,
       1 + (SELECT COUNT(*) FROM employees x
            WHERE x.department = e.department AND x.salary > e.salary) AS dept_rank
FROM employees e
ORDER BY e.department, dept_rank;`, 12,
    `- For each employee, count colleagues in the same department who earn more, then add 1. Engineering: Neha 1, Tanvi 2, Rahul 3, Sneha 4. (\`RANK() OVER (PARTITION BY …)\`, coming soon, does this directly.)`,
    `- Har employee ke liye same department ke zyada kamane wale saathi gino, phir 1 jodo. Engineering: Neha 1, Tanvi 2, Rahul 3, Sneha 4. (\`RANK() OVER (PARTITION BY …)\`, jaldi aayega, ise seedha karta hai.)`),

  h('EXISTS: is there at least one?', 'EXISTS: kya kam se kam ek hai?'),
  p(`\`WHERE EXISTS (SELECT 1 FROM … WHERE … = outer.key)\` keeps the outer row if the subquery finds **any** row. What the subquery selects doesn't matter (people write \`SELECT 1\`), only **whether** it returns something. The database can stop at the first match, so EXISTS is usually fast. A query that keeps outer rows having a match is called a **semi-join**: unlike a JOIN, it never duplicates the outer rows.`,
    `\`WHERE EXISTS (SELECT 1 FROM … WHERE … = outer.key)\` bahar ki row tab rakhta hai jab subquery **koi bhi** row dhoondh le. Subquery kya select karti hai farq nahi padta (log \`SELECT 1\` likhte hain), sirf ye ki kuch lautati **hai ya nahi**. Database pehle match par ruk sakta hai, isliye EXISTS aksar tez hai. Match wali bahar ki rows rakhne wali query ko **semi-join** kehte hain: JOIN ke ulat, ye bahar ki rows kabhi dohraati nahi.`),
  ex('Customers who paid in cash', 'Cash mein pay karne wale customers', c`SELECT c.name
FROM customers c
WHERE EXISTS (SELECT 1
              FROM orders o
              JOIN payments p ON p.order_id = o.id
              WHERE o.customer_id = c.id
                AND p.method = 'Cash');`, 1,
    `- For each customer, the subquery looks for a cash payment on one of **their** orders. Only Gurpreet Kaur has one → **1 row**.`,
    `- Har customer ke liye subquery **unke** kisi order par cash payment dhoondhti hai. Sirf Gurpreet Kaur ka hai → **1 row**.`),
  ex('Departments with someone earning over 1 lakh', '1 lakh se zyada kamane wale wale departments', c`SELECT d.name, d.location
FROM departments d
WHERE EXISTS (SELECT 1 FROM employees e
              WHERE e.department = d.name AND e.salary > 100000);`, 1,
    `- Only Engineering (Neha, Rahul, Tanvi) → **1 row**, shown once even though three employees match. A JOIN would have shown it three times.`,
    `- Sirf Engineering (Neha, Rahul, Tanvi) → **1 row**, teen employees match hone par bhi ek baar. JOIN ise teen baar dikhata.`),
  ex('Students with any score below 60', '60 se kam kisi score wale students', c`SELECT s.name
FROM students s
WHERE EXISTS (SELECT 1 FROM exam_scores e
              WHERE e.student_id = s.id AND e.score < 60);`, 2,
    `- Kabir (Maths 55) and Arjun (Maths 47, Physics 52) → **2 rows**: the students who need extra classes.`,
    `- Kabir (Maths 55) aur Arjun (Maths 47, Physics 52) → **2 rows**: jin students ko extra classes chahiye.`),

  h('NOT EXISTS: is there none?', 'NOT EXISTS: kya koi nahi?'),
  p(`\`NOT EXISTS\` keeps rows for which the subquery finds **nothing**: the **anti-join**. It's the safest way to write "never" questions: it gives the right answer even if the inner column contains NULLs (where \`NOT IN\` returns nothing).`,
    `\`NOT EXISTS\` wo rows rakhta hai jinke liye subquery **kuch nahi** dhoondhti: **anti-join**. "Kabhi nahi" sawaal likhne ka ye sabse safe tareeka hai: andar ke column mein NULLs hon tab bhi sahi jawab deta hai (jahan \`NOT IN\` kuch nahi lautata).`),
  ex('Customers with no order since April', 'April se koi order na karne wale customers', c`SELECT c.name
FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o
                  WHERE o.customer_id = c.id
                    AND o.order_date >= '2026-04-01');`, 2,
    `- Imran (last order 1 Feb) and Gurpreet (last order 11 Mar) → **2 rows**: customers at risk of churning, candidates for a "we miss you" offer.`,
    `- Imran (aakhri order 1 Feb) aur Gurpreet (aakhri order 11 Mar) → **2 rows**: chhod sakne wale customers, "we miss you" offer ke liye.`),
  ex('Non-managers with NOT EXISTS (no NULL trap)', 'NOT EXISTS se non-managers (NULL galti nahi)', c`SELECT e.name
FROM employees e
WHERE NOT EXISTS (SELECT 1 FROM employees r WHERE r.manager_id = e.id);`, 8,
    `- Compare with the \`NOT IN\` version that returned 0 rows: NOT EXISTS correctly finds the **8** employees who manage nobody, with no NULL filter needed.`,
    `- 0 rows lautane wale \`NOT IN\` version se milao: NOT EXISTS sahi tareeke se un **8** employees ko dhoondhta hai jo kisi ko manage nahi karte, NULL filter ki zaroorat nahi.`),

  h('"For all" questions: double NOT EXISTS', '"Sab ke liye" sawaal: double NOT EXISTS'),
  p(`"Which students took **every** subject?" is called **relational division**. SQL has no "for all" operator, so rephrase it with two negatives: "students for whom there is **no** subject that they **did not** take":

\`\`\`sql
WHERE NOT EXISTS (a subject … WHERE NOT EXISTS (a score of this student in that subject))
\`\`\`

(The counting alternative is often simpler: \`GROUP BY student_id HAVING COUNT(DISTINCT subject) = (SELECT COUNT(DISTINCT subject) FROM exam_scores)\`.)`,
    `"Kin students ne **har** subject liya?" ko **relational division** kehte hain. SQL mein "sab ke liye" operator nahi, isliye do nakaraatmak se dobara kaho: "wo students jinke liye **koi aisa** subject **nahi** jo unhone **nahi** liya":

\`\`\`sql
WHERE NOT EXISTS (ek subject … WHERE NOT EXISTS (us subject mein is student ka score))
\`\`\`

(Ginti wala tareeka aksar aasaan hai: \`GROUP BY student_id HAVING COUNT(DISTINCT subject) = (SELECT COUNT(DISTINCT subject) FROM exam_scores)\`.)`),
  ex('Students who took every subject', 'Har subject lene wale students', c`SELECT s.name
FROM students s
WHERE NOT EXISTS (
  SELECT 1 FROM (SELECT DISTINCT subject FROM exam_scores) sub
  WHERE NOT EXISTS (
    SELECT 1 FROM exam_scores e
    WHERE e.student_id = s.id AND e.subject = sub.subject));`, 9,
    `- Arjun (no English), Aditya (no Physics) and Ishita (no scores) fail; the other **9** students have all three subjects.`,
    `- Arjun (English nahi), Aditya (Physics nahi) aur Ishita (koi score nahi) fail; baaki **9** students ke teeno subjects hain.`),
  warn(`Correlated subqueries can be slow on big tables if the database really runs them once per row. Modern optimisers usually turn EXISTS into a fast semi-join, but a correlated subquery in SELECT over a million rows may hurt. If it's slow, rewrite as a JOIN to a pre-aggregated derived table or use window functions.`,
    `Badi tables par correlated subqueries dheemi ho sakti hain agar database sach mein har row ke liye ek baar chalaye. Modern optimisers aksar EXISTS ko tez semi-join bana dete hain, lekin laakh rows par SELECT mein correlated subquery dard de sakti hai. Dheemi ho to pre-aggregated derived table se JOIN ya window functions mein dobara likho.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT name FROM products p WHERE EXISTS (SELECT 1 FROM orders o WHERE o.product_id = p.id);', 9, 'All products except the USB-C cable were ordered.', 'USB-C cable ke alawa saare products order hue.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM logins l WHERE l.user_id = c.id);', 1, 'Nikhil never logged in.', 'Nikhil ne kabhi login nahi kiya.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM orders o WHERE EXISTS (SELECT 1 FROM payments p WHERE p.order_id = o.id);', 10, 'Ten orders have a payment; order 6 is still shown once.', 'Das orders ka payment; order 6 phir bhi ek baar.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT (SELECT COUNT(*) FROM orders o WHERE o.customer_id = c.id) FROM customers c WHERE c.name = 'Ravi Kumar';", 3, 'Ravi placed 3 orders.', 'Ravi ke 3 orders.'),
    mcq('What makes a subquery "correlated"?', 'Subquery ko "correlated" kya banata hai?', [['It uses a column of the outer query', 'Ye bahar ki query ka column use karti hai'], ['It has GROUP BY', 'Isme GROUP BY hai'], ['It returns one value', 'Ye ek value lautati hai']], 0, 'Its answer changes for each outer row.', 'Iska jawab har bahar ki row ke liye badalta hai.'),
    mcq('What does EXISTS check?', 'EXISTS kya check karta hai?', [['Whether the subquery returns at least one row', 'Kya subquery kam se kam ek row lautati hai'], ['Whether a column is not NULL', 'Kya column NULL nahi'], ['Whether a table exists', 'Kya table maujood hai']], 0, 'The selected values are irrelevant; SELECT 1 is common.', 'Select ki values se farq nahi; SELECT 1 aam hai.'),
    mcq('Why prefer NOT EXISTS over NOT IN?', 'NOT IN ki jagah NOT EXISTS kyun?', [['NULLs in the inner column don\'t break it', 'Andar ke column ke NULLs ise nahi todte'], ['It is shorter', 'Ye chhota hai'], ['NOT IN is not standard', 'NOT IN standard nahi']], 0, 'NOT IN returns nothing when the list has a NULL.', 'List mein NULL ho to NOT IN kuch nahi lautata.'),
    mcq('"Students who took every subject" is an example of…', '"Har subject lene wale students" kiska example hai?', ['a cross join', 'relational division', 'a self join', 'pagination'], 1, 'Solved with double NOT EXISTS or a count comparison.', 'Double NOT EXISTS ya count tulna se hal.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show `name`, `department`, `salary` of employees earning **less than their department\'s average**.', 'Jo **apne department ke average se kam** kamate hain un employees ka `name`, `department`, `salary`.', c`SELECT e.name, e.department, e.salary FROM employees e WHERE e.salary < (SELECT AVG(x.salary) FROM employees x WHERE x.department = e.department);`, c`SELECT e.name, e.department, e.salary
FROM employees e
WHERE e.salary < (SELECT AVG(x.salary)
                  FROM employees x
                  WHERE `),
  task('Show `name`, `category`, `price` of products **more expensive than their category\'s average**.', 'Jo **apni category ke average se mehenge** hain un products ka `name`, `category`, `price`.', c`SELECT p.name, p.category, p.price FROM products p WHERE p.price > (SELECT AVG(x.price) FROM products x WHERE x.category = p.category);`),
  task('Show `student_id`, `subject`, `score` of scores **more than 10 above** the average of their subject.', 'Jo scores apne subject ke average se **10 se zyada upar** hain unka `student_id`, `subject`, `score`.', c`SELECT e.student_id, e.subject, e.score FROM exam_scores e WHERE e.score > (SELECT AVG(x.score) FROM exam_scores x WHERE x.subject = e.subject) + 10;`),
  task('Show `id`, `region`, `amount` of sales **above their region\'s average**.', 'Jo sales **apne region ke average se upar** hain unka `id`, `region`, `amount`.', c`SELECT s.id, s.region, s.amount FROM sales s WHERE s.amount > (SELECT AVG(x.amount) FROM sales x WHERE x.region = s.region);`),
  task('Show each customer `name` and the **number of products** they ordered (sum of quantity) `units` with a correlated subquery (NULL if none).', 'Correlated subquery se har customer ka `name` aur order kiye **units** (quantity ka jod) `units` (na ho to NULL).', c`SELECT c.name, (SELECT SUM(o.quantity) FROM orders o WHERE o.customer_id = c.id) AS units FROM customers c;`),
  task('Show each product `name` and its **last order date** `last_ordered` with a correlated subquery.', 'Correlated subquery se har product ka `name` aur **aakhri order date** `last_ordered`.', c`SELECT p.name, (SELECT MAX(o.order_date) FROM orders o WHERE o.product_id = p.id) AS last_ordered FROM products p;`),
  task('Show each student `name` and their **best score** `best` with a correlated subquery.', 'Correlated subquery se har student ka `name` aur **sabse achha score** `best`.', c`SELECT s.name, (SELECT MAX(e.score) FROM exam_scores e WHERE e.student_id = s.id) AS best FROM students s;`),
  task('Show the `name` of customers who **have at least one order** (EXISTS).', '**Kam se kam ek order** wale customers ka `name` (EXISTS).', c`SELECT c.name FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);`),
  task('Show the `title` of courses that have **at least one student from Delhi** (EXISTS with a join inside).', 'Jin courses mein **kam se kam ek Delhi ka student** hai unke `title` (andar join ke saath EXISTS).', c`SELECT c.title FROM courses c WHERE EXISTS (SELECT 1 FROM enrollments e JOIN students s ON s.id = e.student_id WHERE e.course_id = c.id AND s.city = 'Delhi');`),
  task('Show the `name` of students who scored **90+ in any subject** (EXISTS).', 'Jinhone **kisi bhi subject mein 90+** score kiya un students ke `name` (EXISTS).', c`SELECT s.name FROM students s WHERE EXISTS (SELECT 1 FROM exam_scores e WHERE e.student_id = s.id AND e.score >= 90);`),
  task('Show the `name` of products **never ordered** (NOT EXISTS).', '**Kabhi order na hue** products ke `name` (NOT EXISTS).', c`SELECT p.name FROM products p WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.product_id = p.id);`),
  task('Show the `id` of orders with **no payment** (NOT EXISTS).', '**Bina payment** wale orders ke `id` (NOT EXISTS).', c`SELECT o.id FROM orders o WHERE NOT EXISTS (SELECT 1 FROM payments p WHERE p.order_id = o.id);`),
  task('Show the `name` of departments with **no employees** (NOT EXISTS).', '**Bina employees** wale departments ke `name` (NOT EXISTS).', c`SELECT d.name FROM departments d WHERE NOT EXISTS (SELECT 1 FROM employees e WHERE e.department = d.name);`),
  task('Show the `name` of employees who **manage nobody** (NOT EXISTS).', 'Jo **kisi ko manage nahi** karte un employees ke `name` (NOT EXISTS).', c`SELECT e.name FROM employees e WHERE NOT EXISTS (SELECT 1 FROM employees r WHERE r.manager_id = e.id);`),
  task('Show the `name` of customers who **never paid by UPI** (but may have other payments or none).', 'Jinhone **kabhi UPI se pay nahi kiya** un customers ke `name` (doosre payments ho sakte hain ya koi nahi).', c`SELECT c.name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o JOIN payments p ON p.order_id = o.id WHERE o.customer_id = c.id AND p.method = 'UPI');`),
  task('Show the `name` of customers who **logged in on 2026-03-01** but have **no order in March 2026**.', 'Jo **2026-03-01 ko login** hue lekin **March mein koi order nahi** kiya un customers ke `name`.', c`SELECT c.name FROM customers c WHERE EXISTS (SELECT 1 FROM logins l WHERE l.user_id = c.id AND l.login_date = '2026-03-01') AND NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id AND o.order_date BETWEEN '2026-03-01' AND '2026-03-31');`),
  task('Show the `id`s of orders placed on the **same day by the same customer** as another order (EXISTS on the same table).', 'Jo orders **usi din usi customer** ne kisi aur order ke saath diye unke `id` (same table par EXISTS).', c`SELECT o.id FROM orders o WHERE EXISTS (SELECT 1 FROM orders x WHERE x.customer_id = o.customer_id AND x.order_date = o.order_date AND x.id <> o.id);`),
  task('Show each employee `name`, `department` and their **rank by salary inside the department** `dept_rank` (correlated count + 1).', 'Har employee ka `name`, `department` aur **department ke andar salary rank** `dept_rank` (correlated count + 1).', c`SELECT e.name, e.department, 1 + (SELECT COUNT(*) FROM employees x WHERE x.department = e.department AND x.salary > e.salary) AS dept_rank FROM employees e;`),
  task('Show the `name` of students who took **every** subject, using the **counting** method (`HAVING COUNT(DISTINCT subject) = (SELECT COUNT(DISTINCT subject) …)`).', '**Counting** tareeke se **har** subject lene wale students ke `name` (`HAVING COUNT(DISTINCT subject) = (SELECT COUNT(DISTINCT subject) …)`).', c`SELECT s.name FROM students s WHERE s.id IN (SELECT student_id FROM exam_scores GROUP BY student_id HAVING COUNT(DISTINCT subject) = (SELECT COUNT(DISTINCT subject) FROM exam_scores));`),
  task('Show the `name` of reps who sold **every product** (Laptop, Phone and Tablet), using double NOT EXISTS over the distinct products.', 'Jin reps ne **har product** (Laptop, Phone aur Tablet) becha unke `name`, alag products par double NOT EXISTS se.', c`SELECT DISTINCT r.rep AS name FROM sales r WHERE NOT EXISTS (SELECT 1 FROM (SELECT DISTINCT product FROM sales) pr WHERE NOT EXISTS (SELECT 1 FROM sales s WHERE s.rep = r.rep AND s.product = pr.product));`),
);
