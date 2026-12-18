// SQL › Joins › LEFT, RIGHT and FULL OUTER JOIN, anti-joins and ON vs WHERE. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('joins-deep', 'LEFT, RIGHT and FULL joins: keeping rows without a match', 'LEFT, RIGHT aur FULL joins: bina match wali rows rakhna',
  p(`An INNER JOIN shows only rows that have a partner. But many important questions are about the rows **without** a partner:

- Which students have **not enrolled** in any course?
- Which products have **never been ordered**?
- Which orders are **still unpaid**?
- Which customers have **never logged in**?
- Show **every** department with its head-count, **including** departments with nobody (count 0).

**Outer joins** keep the unmatched rows and fill the missing side with NULL. This lesson covers \`LEFT JOIN\` (the one you'll use 95% of the time), the **anti-join** pattern for "never / not yet" questions, the very important difference between a condition in \`ON\` and in \`WHERE\`, \`RIGHT JOIN\`, and \`FULL OUTER JOIN\`.`,
    `INNER JOIN sirf saathi wali rows dikhata hai. Lekin bahut zaroori sawaal **bina saathi** wali rows ke baare mein hote hain:

- Kin students ne kisi course mein **enroll nahi** kiya?
- Kaunse products **kabhi order nahi** hue?
- Kaunse orders **abhi tak unpaid** hain?
- Kin customers ne **kabhi login nahi** kiya?
- **Har** department ki head-count dikhao, **khaali departments samet** (count 0).

**Outer joins** bina match wali rows rakhte hain aur khaali taraf NULL bhar dete hain. Ye lesson \`LEFT JOIN\` (jo 95% baar use karoge), "kabhi nahi / abhi nahi" sawaalon ka **anti-join** pattern, \`ON\` aur \`WHERE\` mein condition ka bahut zaroori fark, \`RIGHT JOIN\`, aur \`FULL OUTER JOIN\` sikhata hai.`),

  h('LEFT JOIN', 'LEFT JOIN'),
  p(`\`A LEFT JOIN B ON …\` returns **every row of A** (the left table, written first). Where B has a matching row, its columns are filled in; where it has none, B's columns are **NULL**. If a row of A matches several rows of B, it appears several times, just like an inner join.

| Join | Rows of A without a match | Rows of B without a match |
|---|---|---|
| INNER | dropped | dropped |
| LEFT | **kept** (B columns NULL) | dropped |
| RIGHT | dropped | **kept** (A columns NULL) |
| FULL | **kept** | **kept** |`,
    `\`A LEFT JOIN B ON …\` **A ki har row** (left table, jo pehle likhi) deta hai. Jahan B mein matching row hai, uske columns bhar jaate hain; jahan nahi, B ke columns **NULL** hote hain. Agar A ki row B ki kai rows se match kare, to wo kai baar aati hai, bilkul inner join jaisa.

| Join | A ki bina match rows | B ki bina match rows |
|---|---|---|
| INNER | hat jaati hain | hat jaati hain |
| LEFT | **rehti hain** (B columns NULL) | hat jaati hain |
| RIGHT | hat jaati hain | **rehti hain** (A columns NULL) |
| FULL | **rehti hain** | **rehti hain** |`),
  ex('Every student, with their courses', 'Har student, unke courses ke saath', c`SELECT s.name, c.title
FROM students s
LEFT JOIN enrollments e ON e.student_id = s.id
LEFT JOIN courses c     ON c.id = e.course_id
ORDER BY s.name, c.title;`, 15,
    `- 14 enrollment rows + Ishita Das, who has none and gets \`title = NULL\` → **15 rows**. An inner join would have hidden her.
- Once you start a chain with LEFT JOIN, keep the following joins LEFT too, or an inner join later in the chain drops the NULL rows again.`,
    `- 14 enrollment rows + Ishita Das, jiska koi nahi aur use \`title = NULL\` milta hai → **15 rows**. Inner join use chhupa deta.
- LEFT JOIN se chain shuru karo to aage ke joins bhi LEFT rakho, warna chain mein baad ka inner join NULL rows phir hata deta hai.`),
  ex('Every order and what was paid', 'Har order aur kitna paid hua', c`SELECT o.id, pay.id AS payment_id, pay.amount
FROM orders o
LEFT JOIN payments pay ON pay.order_id = o.id
ORDER BY o.id, pay.id;`, 13,
    `- 9 orders have exactly one payment (9 rows), order 6 has two (2 rows), and orders 8 and 12 have none, so they appear once with NULL payment columns (2 rows) → **13 rows**.`,
    `- Ek-ek payment wale 9 orders (9 rows), do payments wala order 6 (2 rows), aur bina payment wale orders 8 aur 12 NULL ke saath ek-ek baar (2 rows) → **13 rows**.`),

  h('The anti-join: rows with no match', 'Anti-join: bina match wali rows'),
  p(`To find rows of A that have **no** partner in B, LEFT JOIN and keep only the rows where B's key **IS NULL**:

\`\`\`sql
SELECT a.* FROM A a
LEFT JOIN B b ON b.a_id = a.id
WHERE b.a_id IS NULL;
\`\`\`

Test a column of B that can't be NULL in a real match (its key or id). This "LEFT JOIN … IS NULL" pattern is called an **anti-join**; \`NOT EXISTS\` (subqueries section) does the same job.`,
    `A ki wo rows dhoondhne ke liye jinka B mein **koi** saathi nahi, LEFT JOIN karo aur sirf wo rows rakho jahan B ki key **IS NULL** ho:

\`\`\`sql
SELECT a.* FROM A a
LEFT JOIN B b ON b.a_id = a.id
WHERE b.a_id IS NULL;
\`\`\`

B ka aisa column test karo jo asli match mein NULL na ho sake (uski key ya id). Is "LEFT JOIN … IS NULL" pattern ko **anti-join** kehte hain; \`NOT EXISTS\` (subqueries section) yahi kaam karta hai.`),
  ex('Students who never enrolled', 'Jo students kabhi enroll nahi hue', c`SELECT s.id, s.name
FROM students s
LEFT JOIN enrollments e ON e.student_id = s.id
WHERE e.student_id IS NULL;`, 1,
    `- Only Ishita Das (id 10) has no enrollment → **1 row**. Reach out to her with a course offer!`,
    `- Sirf Ishita Das (id 10) ka enrollment nahi → **1 row**. Use course offer bhejo!`),
  ex('Products never ordered', 'Kabhi order na hue products', c`SELECT p.name, p.stock
FROM products p
LEFT JOIN orders o ON o.product_id = p.id
WHERE o.id IS NULL;`, 1,
    `- The USB-C cable (stock 0) → **1 row**. "Dead stock" reports are built this way.`,
    `- USB-C cable (stock 0) → **1 row**. "Dead stock" reports aise hi bante hain.`),
  ex('Unpaid orders', 'Unpaid orders', c`SELECT o.id, o.order_date, c.name
FROM orders o
JOIN customers c ON c.id = o.customer_id
LEFT JOIN payments pay ON pay.order_id = o.id
WHERE pay.id IS NULL;`, 2,
    `- Order 8 (Gurpreet) and order 12 (Lakshmi) have no payment at all → **2 rows**. The inner join to customers is fine here because every order has a customer.
- (Order 11 is only **partly** paid; finding that needs a SUM, in the joins-and-aggregation lesson.)`,
    `- Order 8 (Gurpreet) aur order 12 (Lakshmi) ka koi payment nahi → **2 rows**. Customers se inner join yahan theek hai kyunki har order ka customer hai.
- (Order 11 sirf **thoda** paid hai; use dhoondhne ke liye SUM chahiye, joins-aur-aggregation lesson mein.)`),

  h('Counting with LEFT JOIN: zero instead of missing', 'LEFT JOIN se ginti: missing ki jagah zero'),
  p(`To show **every** group with a count, including groups with nothing, LEFT JOIN and count a column of the **right** table: \`COUNT(b.id)\` counts only real matches, so unmatched rows give **0**. \`COUNT(*)\` would count the NULL row as 1, which is a classic bug.`,
    `**Har** group ko ginti ke saath dikhane ke liye, khaali groups samet, LEFT JOIN karo aur **right** table ka column gino: \`COUNT(b.id)\` sirf asli matches ginta hai, isliye bina match rows **0** deti hain. \`COUNT(*)\` NULL row ko 1 ginega, jo mashhoor bug hai.`),
  ex('Head-count of every department', 'Har department ki head-count', c`SELECT d.name,
       COUNT(e.id) AS employees,
       COUNT(*)    AS wrong_count
FROM departments d
LEFT JOIN employees e ON e.department = d.name
GROUP BY d.name
ORDER BY employees DESC, d.name;`, 7,
    `- Engineering 4, Sales 3, HR 2, Marketing 2, Support 1, and **Finance 0, Legal 0**.
- \`wrong_count\` shows 1 for Finance and Legal: the single NULL-filled row is counted. Use \`COUNT(e.id)\`.`,
    `- Engineering 4, Sales 3, HR 2, Marketing 2, Support 1, aur **Finance 0, Legal 0**.
- \`wrong_count\` Finance aur Legal ke liye 1 dikhata hai: akeli NULL wali row gin li gayi. \`COUNT(e.id)\` use karo.`),
  ex('Logins per customer, including zero', 'Har customer ke logins, zero samet', c`SELECT c.name, COUNT(l.user_id) AS logins
FROM customers c
LEFT JOIN logins l ON l.user_id = c.id
GROUP BY c.name
ORDER BY logins DESC, c.name;`, 6,
    `- Ravi 5, Gurpreet 4, Imran 4, Sunita 2, Lakshmi 1, **Nikhil 0**: an inactive user you'd want to win back.`,
    `- Ravi 5, Gurpreet 4, Imran 4, Sunita 2, Lakshmi 1, **Nikhil 0**: ek inactive user jise wapas laana chahoge.`),

  h('ON vs WHERE in a LEFT JOIN', 'LEFT JOIN mein ON vs WHERE'),
  p(`With an inner join it doesn't matter whether a filter is in \`ON\` or \`WHERE\`. With a **LEFT JOIN it matters a lot**:

- A condition in **ON** decides **which rows of B count as a match**. Rows of A are still all kept; they just get NULLs when nothing matches.
- A condition in **WHERE** runs **after** the join and removes rows. A WHERE condition on B's columns (like \`e.subject = 'English'\`) throws away the NULL rows, so your LEFT JOIN silently becomes an INNER JOIN.

Rule: **filters on the right table go in ON** (unless you are testing \`IS NULL\` for an anti-join). Filters on the left table go in WHERE.`,
    `Inner join mein farq nahi padta ki filter \`ON\` mein hai ya \`WHERE\` mein. **LEFT JOIN mein bahut farq padta hai**:

- **ON** ki condition tay karti hai ki **B ki kaunsi rows match maani jaayengi**. A ki saari rows phir bhi rehti hain; match na ho to unhe NULL milte hain.
- **WHERE** ki condition join ke **baad** chalti hai aur rows hatati hai. B ke columns par WHERE condition (jaise \`e.subject = 'English'\`) NULL rows phenk deti hai, aur aapka LEFT JOIN chup-chaap INNER JOIN ban jaata hai.

Niyam: **right table ke filters ON mein** (jab tak anti-join ke liye \`IS NULL\` test na kar rahe ho). Left table ke filters WHERE mein.`),
  ex('Filter in ON: every student, English score if any', 'ON mein filter: har student, English score ho to', c`SELECT s.name, e.score AS english
FROM students s
LEFT JOIN exam_scores e
       ON e.student_id = s.id
      AND e.subject = 'English';`, 12,
    `- All **12 students**. Arjun and Ishita have no English score, so \`english\` is NULL for them.`,
    `- Saare **12 students**. Arjun aur Ishita ka English score nahi, isliye unka \`english\` NULL.`),
  ex('Filter in WHERE: the LEFT JOIN is lost', 'WHERE mein filter: LEFT JOIN kho gaya', c`SELECT s.name, e.score AS english
FROM students s
LEFT JOIN exam_scores e ON e.student_id = s.id
WHERE e.subject = 'English';`, 10,
    `- Only **10 rows**: for Arjun and Ishita the joined \`subject\` is NULL, \`NULL = 'English'\` is not true, and WHERE removes them. Same result as an inner join.`,
    `- Sirf **10 rows**: Arjun aur Ishita ke liye joined \`subject\` NULL hai, \`NULL = 'English'\` true nahi, aur WHERE unhe hata deta hai. Inner join jaisa hi result.`),

  h('RIGHT JOIN and FULL OUTER JOIN', 'RIGHT JOIN aur FULL OUTER JOIN'),
  p(`- **RIGHT JOIN** keeps every row of the **right** table. \`A RIGHT JOIN B\` is the same as \`B LEFT JOIN A\`, so most people just swap the tables and use LEFT JOIN. (SQLite supports RIGHT and FULL joins from version 3.39.)
- **FULL OUTER JOIN** keeps unmatched rows from **both** sides. Use it to compare two lists: "which cities have students, which have customers, which have both?". **MySQL has no FULL JOIN**: combine a LEFT JOIN and a RIGHT JOIN with \`UNION\`.`,
    `- **RIGHT JOIN** **right** table ki har row rakhta hai. \`A RIGHT JOIN B\`, \`B LEFT JOIN A\` jaisa hai, isliye zyaadatar log tables badal kar LEFT JOIN hi use karte hain. (SQLite 3.39 se RIGHT aur FULL joins support karta hai.)
- **FULL OUTER JOIN** **dono** taraf ki bina match rows rakhta hai. Do lists compare karne ke liye: "kin cities mein students, kin mein customers, kin mein dono?". **MySQL mein FULL JOIN nahi**: LEFT JOIN aur RIGHT JOIN ko \`UNION\` se jodo.`),
  ex('RIGHT JOIN is a LEFT JOIN written backwards', 'RIGHT JOIN ulta likha LEFT JOIN hai', c`SELECT p.name, o.id AS order_id
FROM orders o
RIGHT JOIN products p ON p.id = o.product_id
ORDER BY p.name, o.id;`, 13,
    `- Every product is kept (right table): 12 ordered lines + the USB-C cable with \`order_id\` NULL → **13 rows**. \`FROM products p LEFT JOIN orders o …\` gives the same rows.`,
    `- Har product rehta hai (right table): 12 ordered lines + USB-C cable \`order_id\` NULL ke saath → **13 rows**. \`FROM products p LEFT JOIN orders o …\` same rows deta hai.`),
  ex('FULL JOIN: student cities vs customer cities', 'FULL JOIN: student cities vs customer cities', c`SELECT s.city AS student_city, c.city AS customer_city
FROM (SELECT DISTINCT city FROM students) s
FULL OUTER JOIN (SELECT DISTINCT city FROM customers) c ON c.city = s.city
ORDER BY COALESCE(s.city, c.city);`, 12,
    `- Both lists of distinct cities are compared. Delhi, Hyderabad, Kochi, Kolkata, Patna appear on both sides; Ahmedabad, Amritsar, Chennai, Lucknow, Pune, Varanasi only have students; **Chandigarh** only has a customer → **12 rows**.
- \`COALESCE(s.city, c.city)\` sorts by whichever side is filled.`,
    `- Alag cities ki dono lists compare hoti hain. Delhi, Hyderabad, Kochi, Kolkata, Patna dono taraf; Ahmedabad, Amritsar, Chennai, Lucknow, Pune, Varanasi mein sirf students; **Chandigarh** mein sirf customer → **12 rows**.
- \`COALESCE(s.city, c.city)\` jo bhi taraf bhari ho us se sort karta hai.`),
  other('FULL JOIN in MySQL', 'MySQL mein FULL JOIN', c`SELECT s.city, c.city FROM st s LEFT JOIN cu c ON c.city = s.city
UNION
SELECT s.city, c.city FROM st s RIGHT JOIN cu c ON c.city = s.city;`),
  tip(`Draw it: put the table whose rows must **all** appear on the **left**, then LEFT JOIN the others. "Every customer with their orders" → \`customers LEFT JOIN orders\`. "Every order with its customer" → \`orders JOIN customers\` (every order has one).`,
    `Chitra banao: jis table ki **saari** rows dikhni chahiye use **left** mein rakho, phir baaki ko LEFT JOIN karo. "Har customer unke orders ke saath" → \`customers LEFT JOIN orders\`. "Har order uske customer ke saath" → \`orders JOIN customers\` (har order ka ek hai).`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM departments d LEFT JOIN employees e ON e.department = d.name;', 14, '12 employee rows plus Finance and Legal with NULLs.', '12 employee rows plus NULLs ke saath Finance aur Legal.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM customers c LEFT JOIN logins l ON l.user_id = c.id;', 17, '16 logins plus Nikhil with NULLs.', '16 logins plus NULLs ke saath Nikhil.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT s.name FROM students s LEFT JOIN exam_scores e ON e.student_id = s.id WHERE e.student_id IS NULL;', 1, 'Only Ishita has no scores.', 'Sirf Ishita ke scores nahi.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT d.name FROM departments d LEFT JOIN employees e ON e.department = d.name WHERE e.id IS NULL;", 2, 'Finance and Legal.', 'Finance aur Legal.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT COUNT(e.id) FROM departments d LEFT JOIN employees e ON e.department = d.name WHERE d.name = 'Legal';", 0, 'No employees match Legal.', 'Legal se koi employee match nahi.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT COUNT(*) FROM departments d LEFT JOIN employees e ON e.department = d.name WHERE d.name = 'Legal';", 1, 'COUNT(*) counts the NULL-filled row.', 'COUNT(*) NULL wali row gin leta hai.'),
    mcq('`A RIGHT JOIN B` is the same as…', '`A RIGHT JOIN B` kiske barabar hai?', ['A LEFT JOIN B', 'B LEFT JOIN A', 'A INNER JOIN B', 'A FULL JOIN B'], 1, 'Swap the tables and use LEFT JOIN.', 'Tables badlo aur LEFT JOIN use karo.'),
    mcq('Which database has no FULL OUTER JOIN?', 'Kis database mein FULL OUTER JOIN nahi?', ['PostgreSQL', 'MySQL', 'SQL Server', 'SQLite 3.45'], 1, 'Emulate it with LEFT JOIN UNION RIGHT JOIN.', 'LEFT JOIN UNION RIGHT JOIN se banao.'),
    mcq('In a LEFT JOIN, a filter on the right table\'s column belongs in…', 'LEFT JOIN mein right table ke column ka filter kahan?', ['WHERE', 'ON', 'HAVING'], 1, 'In WHERE it removes the NULL rows and turns the join into an inner join.', 'WHERE mein wo NULL rows hata deta hai aur join inner ban jaata hai.'),
    mcq('Which finds products never ordered?', 'Kabhi order na hue products kaunsi dhoondhti hai?', ['products JOIN orders', 'products LEFT JOIN orders … WHERE o.id IS NULL', 'products LEFT JOIN orders … WHERE o.id IS NOT NULL'], 1, 'The anti-join pattern.', 'Anti-join pattern.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show **every** student `name` and the `course_id` of their enrollments (NULL if none).', '**Har** student ka `name` aur unke enrollments ka `course_id` (na ho to NULL).', c`SELECT s.name, e.course_id FROM students s LEFT JOIN enrollments e ON e.student_id = s.id;`, c`SELECT s.name, e.course_id
FROM students s
`),
  task('Show the `name` of the **student with no enrollment**.', '**Bina enrollment wale student** ka `name`.', c`SELECT s.name FROM students s LEFT JOIN enrollments e ON e.student_id = s.id WHERE e.student_id IS NULL;`),
  task('Show the `name` of every **product never ordered**.', 'Har **kabhi order na hue product** ka `name`.', c`SELECT p.name FROM products p LEFT JOIN orders o ON o.product_id = p.id WHERE o.id IS NULL;`),
  task('Show the `id` of every **order with no payment**.', 'Har **bina payment wale order** ka `id`.', c`SELECT o.id FROM orders o LEFT JOIN payments p ON p.order_id = o.id WHERE p.id IS NULL;`),
  task('Show the `name` of every **customer who never logged in**.', 'Har **kabhi login na karne wale customer** ka `name`.', c`SELECT c.name FROM customers c LEFT JOIN logins l ON l.user_id = c.id WHERE l.user_id IS NULL;`),
  task('Show the `name` of every **department with no employees**.', 'Har **bina employees wale department** ka `name`.', c`SELECT d.name FROM departments d LEFT JOIN employees e ON e.department = d.name WHERE e.id IS NULL;`),
  task('Show the `name` of every **student with no exam score**.', 'Har **bina exam score wale student** ka `name`.', c`SELECT s.name FROM students s LEFT JOIN exam_scores e ON e.student_id = s.id WHERE e.student_id IS NULL;`),
  task('Show **every** department `name` and its number of employees `n` (0 for empty ones).', '**Har** department ka `name` aur employees ki ginti `n` (khaali ke liye 0).', c`SELECT d.name, COUNT(e.id) AS n FROM departments d LEFT JOIN employees e ON e.department = d.name GROUP BY d.name;`),
  task('Show **every** customer `name` and their number of orders `orders` (0 if none).', '**Har** customer ka `name` aur orders ki ginti `orders` (na ho to 0).', c`SELECT c.name, COUNT(o.id) AS orders FROM customers c LEFT JOIN orders o ON o.customer_id = c.id GROUP BY c.name;`),
  task('Show **every** product `name` and how many units were ordered `units` (**0**, not NULL, if never ordered).', '**Har** product ka `name` aur kitne units order hue `units` (kabhi nahi to **0**, NULL nahi).', c`SELECT p.name, COALESCE(SUM(o.quantity), 0) AS units FROM products p LEFT JOIN orders o ON o.product_id = p.id GROUP BY p.name;`),
  task('Show **every** student `name` and their number of exam scores `tests` (0 if none).', '**Har** student ka `name` aur exam scores ki ginti `tests` (na ho to 0).', c`SELECT s.name, COUNT(e.score) AS tests FROM students s LEFT JOIN exam_scores e ON e.student_id = s.id GROUP BY s.name;`),
  task('Show **every** student `name` and their **Physics** score `physics` (NULL if none). Put the subject filter in **ON**.', '**Har** student ka `name` aur **Physics** score `physics` (na ho to NULL). Subject filter **ON** mein rakho.', c`SELECT s.name, e.score AS physics FROM students s LEFT JOIN exam_scores e ON e.student_id = s.id AND e.subject = 'Physics';`),
  task('Show the `name` of students who have **no Physics score** (anti-join with the filter in ON).', 'Jinka **Physics score nahi** un students ka `name` (ON mein filter wala anti-join).', c`SELECT s.name FROM students s LEFT JOIN exam_scores e ON e.student_id = s.id AND e.subject = 'Physics' WHERE e.student_id IS NULL;`),
  task('Show **every** order `id` and its **total paid** `paid` (0 if unpaid).', '**Har** order ka `id` aur **kul paid** `paid` (unpaid ho to 0).', c`SELECT o.id, COALESCE(SUM(p.amount), 0) AS paid FROM orders o LEFT JOIN payments p ON p.order_id = o.id GROUP BY o.id;`),
  task('Show **every** course `title` and the number of enrolled students `students` (courses with none would show 0).', '**Har** course ka `title` aur enrolled students ki ginti `students` (koi na ho to 0).', c`SELECT c.title, COUNT(e.student_id) AS students FROM courses c LEFT JOIN enrollments e ON e.course_id = c.id GROUP BY c.title;`),
  task('Using **RIGHT JOIN**, show every customer `name` and their order `id`s (`FROM orders o RIGHT JOIN customers c …`).', '**RIGHT JOIN** se har customer ka `name` aur unke order `id` (`FROM orders o RIGHT JOIN customers c …`).', c`SELECT c.name, o.id FROM orders o RIGHT JOIN customers c ON c.id = o.customer_id;`),
  task('Show **every** customer `name` and the **number of different days** they logged in `days` (0 if never).', '**Har** customer ka `name` aur **alag dinon ki ginti** jab login kiya `days` (kabhi nahi to 0).', c`SELECT c.name, COUNT(DISTINCT l.login_date) AS days FROM customers c LEFT JOIN logins l ON l.user_id = c.id GROUP BY c.name;`),
  task('Show the `name` and `stock` of products that were **never ordered and are out of stock**.', 'Jo products **kabhi order nahi hue aur out of stock** hain unka `name` aur `stock`.', c`SELECT p.name, p.stock FROM products p LEFT JOIN orders o ON o.product_id = p.id WHERE o.id IS NULL AND p.stock = 0;`),
  task('Show **every** department `name`, its `budget` and its total salary `payroll` (0 for empty departments), biggest payroll first, ties by name.', '**Har** department ka `name`, `budget` aur kul salary `payroll` (khaali ke liye 0), sabse bada payroll pehle, barabari naam se.', c`SELECT d.name, d.budget, COALESCE(SUM(e.salary), 0) AS payroll FROM departments d LEFT JOIN employees e ON e.department = d.name GROUP BY d.name, d.budget ORDER BY payroll DESC, d.name;`),
  task('With a **FULL OUTER JOIN** of distinct student cities and distinct customer cities, show the cities that appear **only on one side**, as `city`.', 'Alag student cities aur alag customer cities ke **FULL OUTER JOIN** se wo cities jo **sirf ek taraf** hain, `city` ki tarah.', c`SELECT COALESCE(s.city, c.city) AS city FROM (SELECT DISTINCT city FROM students) s FULL OUTER JOIN (SELECT DISTINCT city FROM customers) c ON c.city = s.city WHERE s.city IS NULL OR c.city IS NULL;`),
);
