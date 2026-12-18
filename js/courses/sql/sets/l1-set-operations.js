// SQL › Combining results › UNION, UNION ALL, INTERSECT and EXCEPT. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('set-operations', 'UNION, INTERSECT and EXCEPT: combining results', 'UNION, INTERSECT aur EXCEPT: results jodna',
  p(`Joins put tables **side by side** (more columns). **Set operations** stack query results **on top of each other** (more rows), treating them like sets:

| Operator | Result |
|---|---|
| \`A UNION B\` | rows in A **or** B, duplicates removed |
| \`A UNION ALL B\` | every row of A and B, duplicates kept (faster) |
| \`A INTERSECT B\` | rows in **both** A and B |
| \`A EXCEPT B\` | rows in A but **not** in B (Oracle calls it \`MINUS\`) |

Uses in the real world: combining similar tables (sales from two years, contacts from two systems), building a single list of "people" from students, customers and employees, finding what two lists share, and finding what is missing from one list compared to another (data reconciliation).`,
    `Joins tables ko **saath-saath** rakhte hain (zyada columns). **Set operations** query results ko **ek ke upar ek** rakhte hain (zyada rows), unhe sets ki tarah maankar:

| Operator | Result |
|---|---|
| \`A UNION B\` | A **ya** B ki rows, duplicates hata kar |
| \`A UNION ALL B\` | A aur B ki har row, duplicates rakh kar (tez) |
| \`A INTERSECT B\` | **dono** A aur B ki rows |
| \`A EXCEPT B\` | A mein hain lekin B mein **nahi** (Oracle ise \`MINUS\` kehta hai) |

Asli duniya mein use: milti-julti tables jodna (do saal ki sales, do systems ke contacts), students, customers aur employees se "logon" ki ek list banana, do lists mein common kya hai dhoondhna, aur ek list mein doosri ke mukable kya missing hai dhoondhna (data reconciliation).`),

  h('The rules', 'Niyam'),
  p(`1. Both queries must return the **same number of columns**, in the same order, with compatible types.
2. Column **names** come from the **first** query.
3. \`ORDER BY\` and \`LIMIT\` go **once, at the very end**, and sort the combined result. (To sort or limit one part, put it in a subquery.)
4. \`UNION\`, \`INTERSECT\` and \`EXCEPT\` remove duplicate rows (like DISTINCT). Use \`UNION ALL\` when you want every row, or when you know there are no duplicates: it skips the expensive de-duplication.`,
    `1. Dono queries ko **utne hi columns** lautane chahiye, same kram mein, milte-julte types ke saath.
2. Column ke **naam** **pehli** query se aate hain.
3. \`ORDER BY\` aur \`LIMIT\` **ek baar, bilkul aakhir mein** aate hain aur jude result ko sort karte hain. (Ek hisse ko sort ya limit karna ho to subquery mein rakho.)
4. \`UNION\`, \`INTERSECT\` aur \`EXCEPT\` duplicate rows hatate hain (DISTINCT jaisa). Har row chahiye, ya pata hai ki duplicates nahi, to \`UNION ALL\` use karo: ye mehenga de-duplication chhod deta hai.`),

  h('UNION and UNION ALL', 'UNION aur UNION ALL'),
  ex('Every city we have students or customers in', 'Har city jahan students ya customers hain', c`SELECT city FROM students
UNION
SELECT city FROM customers
ORDER BY city;`, 12,
    `- 12 student cities + 6 customer cities, but UNION removes repeats (Delhi appears 3 times in total) → **12 different cities**.`,
    `- 12 student cities + 6 customer cities, lekin UNION repeats hata deta hai (Delhi kul 3 baar) → **12 alag cities**.`),
  ex('UNION ALL keeps every row', 'UNION ALL har row rakhta hai', c`SELECT city FROM students
UNION ALL
SELECT city FROM customers;`, 18,
    `- 12 + 6 = **18 rows**, Delhi three times. UNION ALL is what you want when **counting**: \`SELECT city, COUNT(*) FROM (… UNION ALL …) GROUP BY city\`.`,
    `- 12 + 6 = **18 rows**, Delhi teen baar. **Ginti** ke liye UNION ALL hi chahiye: \`SELECT city, COUNT(*) FROM (… UNION ALL …) GROUP BY city\`.`),
  ex('One list of people from three tables', 'Teen tables se logon ki ek list', c`SELECT name, 'student'  AS role FROM students  WHERE city = 'Delhi'
UNION ALL
SELECT name, 'customer'          FROM customers WHERE city = 'Delhi'
UNION ALL
SELECT name, 'employee'          FROM employees WHERE city = 'Delhi'
ORDER BY role, name;`, 5,
    `- A **literal column** labels where each row came from. Only the first query needs the alias \`role\`. Customers: Ravi; employees: Amit, Siddharth; students: Aarav, Saanvi → **5 rows**.`,
    `- **Literal column** batata hai ki har row kahan se aayi. Alias \`role\` sirf pehli query ko chahiye. Customers: Ravi; employees: Amit, Siddharth; students: Aarav, Saanvi → **5 rows**.`),
  ex('Counting across tables', 'Tables ke paar ginti', c`SELECT city, COUNT(*) AS people
FROM (SELECT city FROM students
      UNION ALL SELECT city FROM customers
      UNION ALL SELECT city FROM employees)
GROUP BY city
ORDER BY people DESC, city
LIMIT 3;`, 3,
    `- Delhi has 5 people across the three tables; Hyderabad, Mumbai and Patna have 3 each, and LIMIT 3 keeps the first two of those alphabetically. The stacked list is a derived table that GROUP BY then summarises.`,
    `- Teeno tables mein Delhi ke 5 log; Hyderabad, Mumbai aur Patna ke 3-3, aur LIMIT 3 inme se alphabetically pehle do rakhta hai. Jodi gayi list ek derived table hai jise GROUP BY summarise karta hai.`),

  h('INTERSECT and EXCEPT', 'INTERSECT aur EXCEPT'),
  ex('Cities with both students and customers', 'Jin cities mein students aur customers dono', c`SELECT city FROM students
INTERSECT
SELECT city FROM customers;`, 5,
    `- Delhi, Hyderabad, Kochi, Kolkata, Patna → **5 rows**: good places for an offline event.`,
    `- Delhi, Hyderabad, Kochi, Kolkata, Patna → **5 rows**: offline event ke liye achhi jagahein.`),
  ex('Student cities with no customers yet', 'Student cities jahan abhi customers nahi', c`SELECT city FROM students
EXCEPT
SELECT city FROM customers;`, 6,
    `- Ahmedabad, Amritsar, Chennai, Lucknow, Pune, Varanasi → **6 rows**: markets to expand into. The order of the two queries matters: reversing them gives only Chandigarh.`,
    `- Ahmedabad, Amritsar, Chennai, Lucknow, Pune, Varanasi → **6 rows**: badhne ke liye markets. Do queries ka kram maayne rakhta hai: ulta karo to sirf Chandigarh.`),
  ex('Reconciliation: orders without a payment', 'Reconciliation: bina payment wale orders', c`SELECT id FROM orders
EXCEPT
SELECT order_id FROM payments;`, 2,
    `- Orders 8 and 12 → **2 rows**. Comparing the ids in two systems with EXCEPT (both directions) is a quick reconciliation check in finance and data engineering.`,
    `- Orders 8 aur 12 → **2 rows**. Do systems ki ids ko EXCEPT (dono disha mein) se milana finance aur data engineering mein jaldi ka reconciliation check hai.`),
  ex('Several columns at once', 'Ek saath kai columns', c`SELECT department, city FROM employees
INTERSECT
SELECT name, location FROM departments;`, 5,
    `- Whole rows are compared: a (department, city) pair from employees must equal a (name, location) pair from departments. These are the 5 departments where at least one employee works in the office's own city.
- Swap INTERSECT for EXCEPT to list the (department, city) pairs of remote staff.`,
    `- Poori rows compare hoti hain: employees ki (department, city) jodi departments ki (name, location) jodi ke barabar honi chahiye. Ye wo 5 departments hain jahan kam se kam ek employee office wali city mein hi kaam karta hai.
- Remote staff ki (department, city) jodiyan dekhne ke liye INTERSECT ki jagah EXCEPT lagao.`),

  h('Sorting, limiting and precedence', 'Sorting, limit aur precedence'),
  p(`ORDER BY at the end sorts the whole combined result and may use the column names of the **first** query. To take "top 2 from each table", limit inside subqueries. When you mix operators, \`INTERSECT\` binds tighter than \`UNION\` and \`EXCEPT\` in standard SQL and PostgreSQL; SQLite evaluates them **left to right**. Use brackets (subqueries) to be clear.`,
    `Aakhir ka ORDER BY poore jude result ko sort karta hai aur **pehli** query ke column naam use kar sakta hai. "Har table se top 2" ke liye subqueries ke andar limit lagao. Operators milao to standard SQL aur PostgreSQL mein \`INTERSECT\`, \`UNION\` aur \`EXCEPT\` se pehle judta hai; SQLite unhe **left se right** chalata hai. Saaf rakhne ke liye brackets (subqueries) use karo.`),
  ex('Top 2 earners and top 2 students in one list', 'Top 2 earners aur top 2 students ek list mein', c`SELECT * FROM (SELECT name, salary AS value, 'salary' AS kind FROM employees ORDER BY salary DESC LIMIT 2)
UNION ALL
SELECT * FROM (SELECT name, marks, 'marks' FROM students ORDER BY marks DESC LIMIT 2)
ORDER BY kind, value DESC;`, 4,
    `- Each part is limited inside its own subquery; the final ORDER BY sorts the 4 combined rows: marks (Ananya 95, Diya 92), then salary (Neha, Tanvi).`,
    `- Har hissa apni subquery ke andar limit hota hai; final ORDER BY jude 4 rows sort karta hai: marks (Ananya 95, Diya 92), phir salary (Neha, Tanvi).`),
  other('Other databases', 'Doosre databases', c`-- Oracle: MINUS instead of EXCEPT
SELECT city FROM students MINUS SELECT city FROM customers;
-- MySQL 8.0.31+ supports INTERSECT and EXCEPT; older MySQL needs IN / NOT IN or joins instead
-- PostgreSQL also has INTERSECT ALL and EXCEPT ALL (keep duplicates)`),
  tip(`UNION vs UNION ALL is a classic interview question: UNION removes duplicates (extra sort/hash work), UNION ALL keeps all rows and is faster. Default to UNION ALL unless you really need de-duplication.`,
    `UNION vs UNION ALL mashhoor interview sawaal hai: UNION duplicates hatata hai (extra sort/hash kaam), UNION ALL saari rows rakhta hai aur tez hai. Jab tak de-duplication sach mein na chahiye, UNION ALL hi chuno.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT department FROM employees UNION SELECT name FROM departments;', 7, 'Employee departments are a subset of the 7 department names.', 'Employees ke departments 7 department naamon ka hissa hain.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT department FROM employees UNION ALL SELECT name FROM departments;', 19, '12 + 7.', '12 + 7.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT name FROM departments EXCEPT SELECT department FROM employees;', 2, 'Finance and Legal have no employees.', 'Finance aur Legal mein employees nahi.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT city FROM employees INTERSECT SELECT city FROM students;', 6, 'Chennai, Delhi, Hyderabad, Lucknow, Patna, Pune.', 'Chennai, Delhi, Hyderabad, Lucknow, Patna, Pune.'),
    mcq('Which keeps duplicate rows?', 'Kaunsa duplicate rows rakhta hai?', ['UNION', 'UNION ALL', 'INTERSECT', 'EXCEPT'], 1, 'The others remove duplicates.', 'Baaki duplicates hatate hain.'),
    mcq('Where do the result column names come from?', 'Result ke column naam kahan se aate hain?', [['The first query', 'Pehli query'], ['The last query', 'Aakhri query'], ['They must match exactly', 'Bilkul match hone chahiye']], 0, 'Aliases in later queries are ignored.', 'Baad ki queries ke aliases ignore hote hain.'),
    mcq('Oracle\'s name for EXCEPT is…', 'Oracle mein EXCEPT ka naam…', ['MINUS', 'DIFF', 'SUBTRACT', 'NOT IN'], 0, 'MINUS.', 'MINUS.'),
    mcq('Where does ORDER BY go in a UNION?', 'UNION mein ORDER BY kahan aata hai?', [['Once, at the end', 'Ek baar, aakhir mein'], ['After each SELECT', 'Har SELECT ke baad'], ['Before the first SELECT', 'Pehle SELECT se pehle']], 0, 'Wrap a part in a subquery to sort/limit it alone.', 'Ek hisse ko akele sort/limit karne ke liye subquery mein rakho.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show every **different city** that appears in `employees` or `customers`, sorted.', '`employees` ya `customers` mein aane wali har **alag city**, sorted.', c`SELECT city FROM employees UNION SELECT city FROM customers ORDER BY city;`, c`SELECT city FROM employees
`),
  task('Show **all** cities of employees and customers **with repeats** (UNION ALL).', 'Employees aur customers ki **saari** cities **repeats ke saath** (UNION ALL).', c`SELECT city FROM employees UNION ALL SELECT city FROM customers;`),
  task('Show cities where we have **both employees and customers**.', 'Jin cities mein **employees aur customers dono** hain.', c`SELECT city FROM employees INTERSECT SELECT city FROM customers;`),
  task('Show employee cities with **no customers**.', 'Employee cities jahan **customers nahi**.', c`SELECT city FROM employees EXCEPT SELECT city FROM customers;`),
  task('Show customer cities with **no employees**.', 'Customer cities jahan **employees nahi**.', c`SELECT city FROM customers EXCEPT SELECT city FROM employees;`),
  task('Show the `id`s of products that have **never been ordered** using EXCEPT.', 'EXCEPT se **kabhi order na hue** products ke `id`.', c`SELECT id FROM products EXCEPT SELECT product_id FROM orders;`),
  task('Show the `id`s of students who are **enrolled and have exam scores** (INTERSECT).', 'Jo students **enrolled bhi hain aur exam scores bhi** unke `id` (INTERSECT).', c`SELECT student_id FROM enrollments INTERSECT SELECT student_id FROM exam_scores;`),
  task('Show the `id`s of customers who **ordered but never logged in** (EXCEPT on ids).', 'Jinhone **order kiya lekin kabhi login nahi** kiya un customers ke `id` (ids par EXCEPT).', c`SELECT customer_id FROM orders EXCEPT SELECT user_id FROM logins;`),
  task('Make one list of `name` and `role` (`\'employee\'` or `\'customer\'`) for everyone in **Mumbai or Hyderabad**, sorted by role then name.', '**Mumbai ya Hyderabad** ke sabki `name` aur `role` (`\'employee\'` ya `\'customer\'`) ki ek list, role phir naam se sorted.', c`SELECT name, 'employee' AS role FROM employees WHERE city IN ('Mumbai', 'Hyderabad') UNION ALL SELECT name, 'customer' FROM customers WHERE city IN ('Mumbai', 'Hyderabad') ORDER BY role, name;`),
  task('Make one list of all **names** of students, customers and employees (no repeats), sorted, and show only the **first 5**.', 'Students, customers aur employees ke saare **naamon** ki ek list (bina repeat), sorted, sirf **pehle 5**.', c`SELECT name FROM students UNION SELECT name FROM customers UNION SELECT name FROM employees ORDER BY name LIMIT 5;`),
  task('Count people per city across **students, customers and employees** (UNION ALL in a derived table): `city`, `people`, sorted by people desc then city.', '**Students, customers aur employees** mein har city ke log gino (derived table mein UNION ALL): `city`, `people`, people desc phir city se sorted.', c`SELECT city, COUNT(*) AS people FROM (SELECT city FROM students UNION ALL SELECT city FROM customers UNION ALL SELECT city FROM employees) GROUP BY city ORDER BY people DESC, city;`),
  task('Show one combined list of **events**: each order (`order_date` as `day`, `\'order\'` as `event`) and each payment (`paid_on`, `\'payment\'`), sorted by day then event.', '**Events** ki ek list: har order (`order_date` as `day`, `\'order\'` as `event`) aur har payment (`paid_on`, `\'payment\'`), day phir event se sorted.', c`SELECT order_date AS day, 'order' AS event FROM orders UNION ALL SELECT paid_on, 'payment' FROM payments ORDER BY day, event;`),
  task('Count the combined events per month: `month` (YYYY-MM) and `events` from orders and payments together, sorted by month.', 'Orders aur payments ko milakar har mahine ke events gino: `month` (YYYY-MM) aur `events`, mahine se sorted.', c`SELECT strftime('%Y-%m', day) AS month, COUNT(*) AS events FROM (SELECT order_date AS day FROM orders UNION ALL SELECT paid_on FROM payments) GROUP BY month ORDER BY month;`),
  task('Show the **dates** on which there was **either a sale or an order** (no repeats), sorted, limited to the first 6.', 'Wo **dates** jin par **sale ya order** hua (bina repeat), sorted, pehli 6.', c`SELECT sale_date AS d FROM sales UNION SELECT order_date FROM orders ORDER BY d LIMIT 6;`),
  task('Show dates that had **both** a weather record **and** a login (INTERSECT), sorted.', 'Jin dates par weather record **aur** login **dono** the (INTERSECT), sorted.', c`SELECT record_date FROM weather INTERSECT SELECT login_date FROM logins ORDER BY 1;`),
  task('Show weather dates with **no login at all** (EXCEPT), sorted.', 'Weather dates jin par **koi login nahi** (EXCEPT), sorted.', c`SELECT record_date FROM weather EXCEPT SELECT login_date FROM logins ORDER BY 1;`),
  task('Show the **top 2 most expensive products** and the **2 cheapest** in one list (`name`, `price`), sorted by price.', '**2 sabse mehenge** aur **2 sabse saste** products ek list mein (`name`, `price`), price se sorted.', c`SELECT * FROM (SELECT name, price FROM products ORDER BY price DESC LIMIT 2) UNION ALL SELECT * FROM (SELECT name, price FROM products ORDER BY price LIMIT 2) ORDER BY price;`),
  task('Build a small **summary table** with two rows: `\'orders\'` with their count and `\'payments\'` with their count, columns `item`, `n`.', 'Do rows ki chhoti **summary table**: `\'orders\'` unki ginti ke saath aur `\'payments\'` unki ginti ke saath, columns `item`, `n`.', c`SELECT 'orders' AS item, COUNT(*) AS n FROM orders UNION ALL SELECT 'payments', COUNT(*) FROM payments;`),
  task('Student **Priya Maurya** also buys from the shop: add her as a customer (INSERT name, city \'Kanpur\'). Then find names that are **both** a student and a customer (INTERSECT).', 'Student **Priya Maurya** dukaan se bhi khareedti hai: use customer ki tarah jodo (INSERT name, city \'Kanpur\'). Phir wo naam jo student **aur** customer **dono** hain (INTERSECT).', c`INSERT INTO customers (name, city) VALUES ('Priya Maurya', 'Kanpur'); SELECT name FROM students INTERSECT SELECT name FROM customers;`),
  task('Show (`customer_id`, `product_id`) pairs from orders **except** those where the product is Stationery, using EXCEPT with a join query.', 'Orders ki (`customer_id`, `product_id`) jodiyan, Stationery product wali **chhodkar**, join query ke saath EXCEPT se.', c`SELECT customer_id, product_id FROM orders EXCEPT SELECT o.customer_id, o.product_id FROM orders o JOIN products p ON p.id = o.product_id WHERE p.category = 'Stationery';`),
);
