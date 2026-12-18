// SQL › Summarising data › HAVING: filtering groups. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('having', 'HAVING: keeping only some groups', 'HAVING: sirf kuch groups rakhna',
  p(`After \`GROUP BY\` you often want only **some** of the groups: departments with at least 3 people, reps who sold more than ₹1.5 lakh, products ordered more than once, months above target, customers who logged in on 4 or more days. You can't use \`WHERE\` for this, because \`WHERE\` runs **before** the groups exist and can't see \`COUNT(*)\` or \`SUM(amount)\`. **\`HAVING\`** is the filter that runs **after** grouping, so it can test aggregates.

This lesson explains WHERE vs HAVING with examples, using both together, HAVING on aggregates you don't display, and the classic "find duplicates" pattern \`HAVING COUNT(*) > 1\`.`,
    `\`GROUP BY\` ke baad aksar sirf **kuch** groups chahiye: kam se kam 3 logon wale departments, ₹1.5 lakh se zyada bechne wale reps, ek se zyada baar order hue products, target se upar wale mahine, 4 ya zyada dinon login karne wale customers. Iske liye \`WHERE\` use nahi kar sakte, kyunki \`WHERE\` groups bannne se **pehle** chalta hai aur \`COUNT(*)\` ya \`SUM(amount)\` nahi dekh sakta. **\`HAVING\`** wo filter hai jo grouping ke **baad** chalta hai, isliye aggregates test kar sakta hai.

Ye lesson WHERE vs HAVING examples ke saath, dono saath mein, na dikhaye gaye aggregates par HAVING, aur mashhoor "duplicates dhoondho" pattern \`HAVING COUNT(*) > 1\` samjhata hai.`),

  h('HAVING filters groups', 'HAVING groups filter karta hai'),
  p(`\`\`\`sql
SELECT department, COUNT(*) AS people
FROM employees
GROUP BY department
HAVING COUNT(*) >= 2;
\`\`\`

HAVING is written **after GROUP BY** (and before ORDER BY). It keeps a group only when its condition is true for that group.`,
    `\`\`\`sql
SELECT department, COUNT(*) AS people
FROM employees
GROUP BY department
HAVING COUNT(*) >= 2;
\`\`\`

HAVING **GROUP BY ke baad** (aur ORDER BY se pehle) likha jaata hai. Ye group tabhi rakhta hai jab us group ke liye condition true ho.`),
  ex('Departments with at least 2 people', 'Kam se kam 2 logon wale departments', c`SELECT department, COUNT(*) AS people
FROM employees
GROUP BY department
HAVING COUNT(*) >= 2;`, 4,
    `- GROUP BY makes 5 groups; HAVING drops Support (1 person) → **4 rows**: Engineering 4, HR 2, Marketing 2, Sales 3.`,
    `- GROUP BY 5 groups banata hai; HAVING Support (1 vyakti) ko hata deta hai → **4 rows**: Engineering 4, HR 2, Marketing 2, Sales 3.`),
  ex('Reps who sold more than ₹1.5 lakh', '₹1.5 lakh se zyada bechne wale reps', c`SELECT rep, SUM(amount) AS revenue
FROM sales
GROUP BY rep
HAVING SUM(amount) > 150000
ORDER BY revenue DESC;`, 3,
    `- Sara 194000, Arjun 183500, Ravi 162000 → **3 rows**. Meena (116500) and the others are filtered out after their totals are computed.`,
    `- Sara 194000, Arjun 183500, Ravi 162000 → **3 rows**. Meena (116500) aur baaki apne jod nikalne ke baad filter ho jaate hain.`),
  ex('Regions with an average sale above 30000', '30000 se upar average sale wale regions', c`SELECT region, ROUND(AVG(amount)) AS avg_sale
FROM sales
GROUP BY region
HAVING AVG(amount) > 30000;`, 3,
    `- West 39571, North 31500, East 30583 pass; South (29786) doesn't → **3 rows**.`,
    `- West 39571, North 31500, East 30583 paas; South (29786) nahi → **3 rows**.`),

  h('WHERE vs HAVING', 'WHERE vs HAVING'),
  p(`| | WHERE | HAVING |
|---|---|---|
| Filters | **rows** | **groups** |
| Runs | before GROUP BY | after GROUP BY |
| Can use aggregates? | no | yes |
| Example | \`WHERE region = 'North'\` | \`HAVING SUM(amount) > 100000\` |

Use **both** in one query: WHERE chooses which rows are counted, HAVING chooses which totals are shown. A condition on a plain column (like \`region = 'North'\`) *can* be written in HAVING when that column is grouped, but put it in WHERE: it is clearer and faster, because the rows are removed before the work of grouping.`,
    `| | WHERE | HAVING |
|---|---|---|
| Filter karta hai | **rows** | **groups** |
| Chalta hai | GROUP BY se pehle | GROUP BY ke baad |
| Aggregates use kar sakta hai? | nahi | haan |
| Example | \`WHERE region = 'North'\` | \`HAVING SUM(amount) > 100000\` |

Ek query mein **dono** use karo: WHERE chunta hai ki kaunsi rows gini jaayengi, HAVING chunta hai ki kaunse totals dikhenge. Saade column par condition (jaise \`region = 'North'\`) us column ke grouped hone par HAVING mein *likh* sakte ho, lekin WHERE mein rakho: zyada saaf aur tez, kyunki grouping ke kaam se pehle rows hat jaati hain.`),
  ex('Both together', 'Dono saath', c`SELECT department, COUNT(*) AS well_paid, SUM(salary) AS payroll
FROM employees
WHERE salary > 60000
GROUP BY department
HAVING COUNT(*) >= 2;`, 3,
    `- **WHERE** first removes everyone earning 60000 or less (Amit, Siddharth, Manoj).
- **GROUP BY** then counts the rest per department: Engineering 4, HR 1, Marketing 2, Sales 2.
- **HAVING** keeps groups with 2+ → **3 rows**: Engineering, Marketing, Sales. HR is gone because only Kavya earns above 60000.`,
    `- **WHERE** pehle 60000 ya kam kamane walon ko hata deta hai (Amit, Siddharth, Manoj).
- **GROUP BY** phir har department mein baaki gin ta hai: Engineering 4, HR 1, Marketing 2, Sales 2.
- **HAVING** 2+ wale groups rakhta hai → **3 rows**: Engineering, Marketing, Sales. HR gaya kyunki sirf Kavya 60000 se upar kamati hai.`),
  ex('Months above ₹60,000 without laptops', 'Laptops ke bina ₹60,000 se upar ke mahine', c`SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue
FROM sales
WHERE product <> 'Laptop'
GROUP BY month
HAVING SUM(amount) > 60000
ORDER BY month;`, 3,
    `- Without laptops each month is much smaller. Months whose phone + tablet sales exceed 60000: February (82500), April (63000), June (61000).`,
    `- Laptops ke bina har mahina bahut chhota hai. Jin mahinon mein phone + tablet sales 60000 se zyada: February (82500), April (63000), June (61000).`),
  other('This is an error', 'Ye error hai', c`SELECT department, COUNT(*)
FROM employees
WHERE COUNT(*) >= 2          -- aggregates are not allowed in WHERE
GROUP BY department;`),

  h('HAVING on aggregates you don\'t show', 'Na dikhaye gaye aggregates par HAVING'),
  p(`The aggregate in HAVING doesn't have to appear in SELECT. "Products ordered more than once" only needs the product id in the output. You may also combine conditions with AND / OR: \`HAVING COUNT(*) >= 3 AND AVG(score) > 80\`. SQLite and MySQL let HAVING use a SELECT alias (\`HAVING revenue > 150000\`); PostgreSQL and SQL Server don't, so repeating the aggregate is the portable form.`,
    `HAVING ka aggregate SELECT mein hona zaroori nahi. "Ek se zyada baar order hue products" ko output mein sirf product id chahiye. Conditions AND / OR se jod bhi sakte ho: \`HAVING COUNT(*) >= 3 AND AVG(score) > 80\`. SQLite aur MySQL HAVING mein SELECT alias (\`HAVING revenue > 150000\`) maan lete hain; PostgreSQL aur SQL Server nahi, isliye aggregate dohrana portable roop hai.`),
  ex('Products ordered more than once', 'Ek se zyada baar order hue products', c`SELECT product_id
FROM orders
GROUP BY product_id
HAVING COUNT(*) > 1;`, 3,
    `- Products 1 (Notebook), 2 (Gel pen pack) and 4 (Wireless mouse) appear in two orders each → **3 rows**.`,
    `- Products 1 (Notebook), 2 (Gel pen pack) aur 4 (Wireless mouse) do-do orders mein → **3 rows**.`),
  ex('Strong all-rounders', 'Mazboot all-rounders', c`SELECT student_id, ROUND(AVG(score), 1) AS avg_score
FROM exam_scores
GROUP BY student_id
HAVING COUNT(*) = 3 AND MIN(score) >= 80
ORDER BY avg_score DESC;`, 3,
    `- Students who took all three subjects **and** never scored below 80: 4 (93.7), 12 (91.7), 2 (91.3) → **3 rows**. Student 6 has a 79 in Physics.`,
    `- Jo teeno subjects mein baithe **aur** kabhi 80 se neeche nahi: 4 (93.7), 12 (91.7), 2 (91.3) → **3 rows**. Student 6 ka Physics mein 79 hai.`),
  ex('Orders paid in more than one instalment', 'Ek se zyada kisht mein paid orders', c`SELECT order_id, COUNT(*) AS payments, SUM(amount) AS paid
FROM payments
GROUP BY order_id
HAVING COUNT(*) > 1;`, 1,
    `- Only order 6 (Backpack, 1499) was paid in two parts: 1000 + 499 → **1 row**.`,
    `- Sirf order 6 (Backpack, 1499) do hisson mein: 1000 + 499 → **1 row**.`),

  h('Finding duplicates', 'Duplicates dhoondhna'),
  p(`\`GROUP BY the columns that should be unique HAVING COUNT(*) > 1\` lists every value that appears more than once. It's the first query to run when you suspect duplicate records: the same email registered twice, a login recorded twice, an order imported twice.`,
    `\`GROUP BY jo columns unique hone chahiye HAVING COUNT(*) > 1\` har us value ki list deta hai jo ek se zyada baar aati hai. Duplicate records ka shak ho to sabse pehle yahi query chalao: ek hi email do baar registered, ek login do baar record, ek order do baar import.`),
  ex('Repeated logins on the same day', 'Ek hi din ke repeat logins', c`SELECT user_id, login_date, COUNT(*) AS times
FROM logins
GROUP BY user_id, login_date
HAVING COUNT(*) > 1;`, 1,
    `- User 5 on 2026-03-02 appears twice → **1 row**.`,
    `- User 5, 2026-03-02 ko do baar → **1 row**.`),
  ex('The same person entered twice', 'Ek hi insaan do baar', c`SELECT lower(trim(email)) AS email, COUNT(*) AS copies
FROM contacts
WHERE email IS NOT NULL
GROUP BY lower(trim(email))
HAVING COUNT(*) > 1;`, 1,
    `- After cleaning, 'ravi.kumar@gmail.com' belongs to 2 contacts → **1 row**. Grouping by a cleaned expression catches duplicates that differ only in case or spaces.`,
    `- Safai ke baad 'ravi.kumar@gmail.com' 2 contacts ka hai → **1 row**. Saaf expression se grouping un duplicates ko pakadti hai jo sirf case ya spaces mein alag hain.`),
  tip(`Order of a full query, to remember: **S**ELECT … **F**ROM … **W**HERE … **G**ROUP BY … **H**AVING … **O**RDER BY … **L**IMIT. It runs as F → W → G → H → S → O → L.`,
    `Poori query ka kram yaad rakhne ke liye: **S**ELECT … **F**ROM … **W**HERE … **G**ROUP BY … **H**AVING … **O**RDER BY … **L**IMIT. Chalti hai F → W → G → H → S → O → L.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT course FROM students GROUP BY course HAVING COUNT(*) >= 3;', 3, 'Data Science 4, Machine Learning 3, Web Development 3.', 'Data Science 4, Machine Learning 3, Web Development 3.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT customer_id FROM orders GROUP BY customer_id HAVING COUNT(*) = 2;', 4, 'Customers 2, 3, 4, 5.', 'Customers 2, 3, 4, 5.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT user_id FROM logins GROUP BY user_id HAVING COUNT(*) >= 4;', 3, 'Users 1 (5 logins), 3 (4) and 5 (4).', 'Users 1 (5 logins), 3 (4) aur 5 (4).'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT rep FROM sales GROUP BY rep HAVING COUNT(DISTINCT product) = 3;", 6, 'Everyone except Vikas sold all three products.', 'Vikas ke alawa sabne teeno products beche.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT city FROM weather GROUP BY city HAVING MAX(temperature) - MIN(temperature) > 5;", 1, 'Delhi ranges 24–33 (9); Mumbai 29–33 (4).', 'Delhi 24–33 (9); Mumbai 29–33 (4).'),
    mcq('Which clause can use `SUM(amount) > 100000`?', '`SUM(amount) > 100000` kaunsa clause use kar sakta hai?', ['WHERE', 'HAVING', 'FROM'], 1, 'Only HAVING (and SELECT / ORDER BY) can use aggregates.', 'Sirf HAVING (aur SELECT / ORDER BY) aggregates use kar sakte hain.'),
    mcq('Where is HAVING written?', 'HAVING kahan likha jaata hai?', [['After GROUP BY, before ORDER BY', 'GROUP BY ke baad, ORDER BY se pehle'], ['Before WHERE', 'WHERE se pehle'], ['After LIMIT', 'LIMIT ke baad']], 0, 'SELECT FROM WHERE GROUP BY HAVING ORDER BY LIMIT.', 'SELECT FROM WHERE GROUP BY HAVING ORDER BY LIMIT.'),
    mcq('`WHERE` or `HAVING` for `region = \'North\'` in a grouped query?', 'Grouped query mein `region = \'North\'` ke liye `WHERE` ya `HAVING`?', ['WHERE', 'HAVING'], 0, 'Filter rows as early as possible; HAVING is for aggregates.', 'Rows ko jitna jaldi ho filter karo; HAVING aggregates ke liye hai.'),
    mcq('Which query finds duplicate emails?', 'Kaunsi query duplicate emails dhoondhti hai?', ['SELECT DISTINCT email FROM t', 'SELECT email FROM t GROUP BY email HAVING COUNT(*) > 1', 'SELECT email FROM t WHERE COUNT(*) > 1'], 1, 'Group by the value, keep groups with more than one row.', 'Value se group karo, ek se zyada row wale groups rakho.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each `category` with **more than 3** products and the count `n`.', '**3 se zyada** products wali har `category` aur ginti `n`.', c`SELECT category, COUNT(*) AS n FROM products GROUP BY category HAVING COUNT(*) > 3;`, c`SELECT category, COUNT(*) AS n
FROM products
GROUP BY category
`),
  task('Show each `department` whose **total salary is above 1,50,000**, with `payroll`.', 'Jinki **kul salary 1,50,000 se zyada** hai un `department` ka `payroll`.', c`SELECT department, SUM(salary) AS payroll FROM employees GROUP BY department HAVING SUM(salary) > 150000;`),
  task('Show each `department` whose **average salary is below 75000**, with the rounded average `avg_salary`.', 'Jinki **average salary 75000 se kam** hai un `department` ka round average `avg_salary`.', c`SELECT department, ROUND(AVG(salary)) AS avg_salary FROM employees GROUP BY department HAVING AVG(salary) < 75000;`),
  task('Show each `course` whose **average marks are above 80**, with `avg_marks` rounded to 1 decimal.', 'Jinke **average marks 80 se zyada** hain un `course` ka `avg_marks` (1 decimal).', c`SELECT course, ROUND(AVG(marks), 1) AS avg_marks FROM students GROUP BY course HAVING AVG(marks) > 80;`),
  task('Show the `customer_id` of customers with **at least 2 orders**.', '**Kam se kam 2 orders** wale customers ka `customer_id`.', c`SELECT customer_id FROM orders GROUP BY customer_id HAVING COUNT(*) >= 2;`),
  task('Show each `rep` with **exactly 5** sales, and their `revenue`.', '**Bilkul 5** sales wale har `rep` aur unka `revenue`.', c`SELECT rep, SUM(amount) AS revenue FROM sales GROUP BY rep HAVING COUNT(*) = 5;`),
  task('Show each `product` whose **total revenue is above 1,90,000**, with `revenue`.', 'Jiska **kul revenue 1,90,000 se zyada** hai us har `product` ka `revenue`.', c`SELECT product, SUM(amount) AS revenue FROM sales GROUP BY product HAVING SUM(amount) > 190000;`),
  task('Show each `region` whose **biggest single sale** is at least 60000, with `biggest`.', 'Jiski **sabse badi ek sale** kam se kam 60000 hai us har `region` ka `biggest`.', c`SELECT region, MAX(amount) AS biggest FROM sales GROUP BY region HAVING MAX(amount) >= 60000;`),
  task('Show each `student_id` whose **average score is 85 or more**, with `avg_score` (1 decimal), best first.', 'Jinka **average score 85 ya zyada** hai un `student_id` ka `avg_score` (1 decimal), best pehle.', c`SELECT student_id, ROUND(AVG(score), 1) AS avg_score FROM exam_scores GROUP BY student_id HAVING AVG(score) >= 85 ORDER BY avg_score DESC;`),
  task('Show the `student_id` of students who have scores in **fewer than 3** subjects.', 'Jinke **3 se kam** subjects mein scores hain un students ka `student_id`.', c`SELECT student_id FROM exam_scores GROUP BY student_id HAVING COUNT(*) < 3;`),
  task('Show each `subject` whose **lowest score is below 60**, with `lowest`.', 'Jiska **sabse kam score 60 se neeche** hai us har `subject` ka `lowest`.', c`SELECT subject, MIN(score) AS lowest FROM exam_scores GROUP BY subject HAVING MIN(score) < 60;`),
  task('Show each `user_id` that logged in on **3 or more different days**, with `days`.', '**3 ya zyada alag dinon** login karne wale har `user_id` ka `days`.', c`SELECT user_id, COUNT(DISTINCT login_date) AS days FROM logins GROUP BY user_id HAVING COUNT(DISTINCT login_date) >= 3;`),
  task('Show each `account` whose **total withdrawals are above 5000**, with `withdrawn`. (Use WHERE for the type.)', 'Jiski **kul withdrawals 5000 se zyada** hai us har `account` ka `withdrawn`. (Type ke liye WHERE.)', c`SELECT account, SUM(amount) AS withdrawn FROM transactions WHERE txn_type = 'withdrawal' GROUP BY account HAVING SUM(amount) > 5000;`),
  task('Show each `city` with **2 or more employees earning above 50000**, and the count `n`.', '**50000 se zyada kamane wale 2 ya zyada employees** wali har `city` aur ginti `n`.', c`SELECT city, COUNT(*) AS n FROM employees WHERE salary > 50000 GROUP BY city HAVING COUNT(*) >= 2;`),
  task('Show each month (`strftime(\'%Y-%m\', sale_date)` as `month`) whose revenue is **below 1,50,000**, with `revenue`.', 'Jis mahine (`strftime(\'%Y-%m\', sale_date)` as `month`) ka revenue **1,50,000 se kam** hai uska `revenue`.', c`SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue FROM sales GROUP BY month HAVING SUM(amount) < 150000;`),
  task('Find **duplicate (user_id, login_date)** pairs in logins: show `user_id`, `login_date` and `times`.', 'Logins mein **duplicate (user_id, login_date)** jodiyan: `user_id`, `login_date` aur `times`.', c`SELECT user_id, login_date, COUNT(*) AS times FROM logins GROUP BY user_id, login_date HAVING COUNT(*) > 1;`),
  task('Find cleaned phone numbers (last 10 characters after removing spaces) used by **more than one** contact: `phone10`, `n`.', 'Saaf phone numbers (spaces hatakar aakhri 10 characters) jo **ek se zyada** contacts ke hain: `phone10`, `n`.', c`SELECT substr(replace(phone, ' ', ''), -10) AS phone10, COUNT(*) AS n FROM contacts WHERE phone IS NOT NULL GROUP BY phone10 HAVING COUNT(*) > 1;`),
  task('Show each `course_id` in enrollments with **at least 3** students, and the count `students`.', 'Enrollments mein **kam se kam 3** students wale har `course_id` aur ginti `students`.', c`SELECT course_id, COUNT(*) AS students FROM enrollments GROUP BY course_id HAVING COUNT(*) >= 3;`),
  task('Show each `region` with **3 or more Laptop sales**, and the count `laptops`.', '**3 ya zyada Laptop sales** wale har `region` aur ginti `laptops`.', c`SELECT region, COUNT(*) AS laptops FROM sales WHERE product = 'Laptop' GROUP BY region HAVING COUNT(*) >= 3;`),
  task('Show each `department` where the **gap between highest and lowest salary** is more than 30000, with `gap`.', 'Jahan **sabse zyada aur sabse kam salary ka antar** 30000 se zyada hai us `department` ka `gap`.', c`SELECT department, MAX(salary) - MIN(salary) AS gap FROM employees GROUP BY department HAVING MAX(salary) - MIN(salary) > 30000;`),
);
