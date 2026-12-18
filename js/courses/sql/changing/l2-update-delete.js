// SQL › Changing data › UPDATE and DELETE in depth. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('update-delete', 'UPDATE and DELETE: changing and removing rows', 'UPDATE aur DELETE: rows badalna aur hatana',
  p(`Data changes all the time: prices go up, a customer moves city, an order is cancelled, a typo is fixed, last year's logs are cleaned out. **\`UPDATE\`** changes values in existing rows and **\`DELETE\`** removes rows. Both use a **WHERE** clause to choose the rows, exactly like SELECT, and both are dangerous without it: an UPDATE or DELETE **without WHERE affects every row**.

This lesson covers updating one or several columns, updates with calculations and CASE, updates that read other tables (subqueries and \`UPDATE … FROM\`), DELETE with conditions and subqueries, and the safety habits professionals use before changing production data.`,
    `Data hamesha badalta hai: daam badhte hain, customer city badalta hai, order cancel hota hai, typo theek hota hai, pichhle saal ke logs saaf hote hain. **\`UPDATE\`** maujood rows ki values badalta hai aur **\`DELETE\`** rows hatata hai. Dono rows chunne ke liye **WHERE** clause use karte hain, bilkul SELECT jaisa, aur dono uske bina khatarnaak hain: **WHERE ke bina UPDATE ya DELETE har row par asar karta hai**.

Ye lesson ek ya kai columns update karna, calculations aur CASE wale updates, doosri tables padhne wale updates (subqueries aur \`UPDATE … FROM\`), conditions aur subqueries ke saath DELETE, aur production data badalne se pehle professionals ki safety aadatein sikhata hai.`),

  h('UPDATE … SET … WHERE', 'UPDATE … SET … WHERE'),
  p(`\`\`\`sql
UPDATE table_name
SET column1 = new_value1,
    column2 = new_value2
WHERE condition;
\`\`\`

- \`SET\` can change several columns, separated by commas.
- The new value can be a **calculation using the old value**: \`SET price = price * 1.1\`. All expressions use the values **before** the update.
- The WHERE decides which rows change. Test it first with \`SELECT * FROM table WHERE condition\`.`,
    `\`\`\`sql
UPDATE table_name
SET column1 = new_value1,
    column2 = new_value2
WHERE condition;
\`\`\`

- \`SET\` commas se alag kai columns badal sakta hai.
- Nayi value **purani value se calculation** ho sakti hai: \`SET price = price * 1.1\`. Saare expressions update se **pehle** ki values use karte hain.
- WHERE tay karta hai ki kaunsi rows badlengi. Pehle \`SELECT * FROM table WHERE condition\` se test karo.`),
  ex('A 10% raise for Sales, rounded', 'Sales ke liye 10% raise, rounded', c`UPDATE employees
SET salary = ROUND(salary * 1.10)
WHERE department = 'Sales';

SELECT name, salary FROM employees WHERE department = 'Sales';`, 3,
    `- Vikram 90000 → 99000, Pooja 62000 → 68200, Amit 58000 → 63800. Only the 3 Sales rows change.
- Without ROUND, \`90000 * 1.10\` would be stored as 99000.00000000001 (floating point). Round money when you store it.`,
    `- Vikram 90000 → 99000, Pooja 62000 → 68200, Amit 58000 → 63800. Sirf 3 Sales rows badalti hain.
- ROUND ke bina \`90000 * 1.10\` 99000.00000000001 ki tarah save hota (floating point). Paisa save karte waqt round karo.`),
  ex('Change two columns of one row', 'Ek row ke do columns badlo', c`UPDATE products
SET stock = stock + 100,
    price = price - 10
WHERE id = 6;

SELECT * FROM products WHERE id = 6;`, 1,
    `- The USB-C cable gets 100 units of stock and a ₹10 price cut: stock 100, price 289. Updating by **primary key** is the safest way to touch exactly one row.`,
    `- USB-C cable ko 100 units stock aur ₹10 ki price katauti: stock 100, price 289. **Primary key** se update karna ek hi row chhoone ka sabse safe tareeka hai.`),
  ex('Fixing a typo and filling a missing value', 'Typo theek karna aur missing value bharna', c`UPDATE contacts SET full_name = 'Ravi Kumar' WHERE id = 1;
UPDATE contacts SET email = 'imran.ali@example.com' WHERE id = 3 AND email IS NULL;

SELECT id, full_name, email FROM contacts WHERE id IN (1, 3);`, 2,
    `- Two separate UPDATEs. The \`AND email IS NULL\` guard makes the second one safe to run twice: it never overwrites an email that already exists.`,
    `- Do alag UPDATEs. \`AND email IS NULL\` ki rok doosre ko do baar chalane par bhi safe banati hai: pehle se maujood email kabhi overwrite nahi karta.`),

  h('UPDATE with CASE', 'CASE ke saath UPDATE'),
  ex('Different raises for different levels', 'Alag levels ke liye alag raise', c`UPDATE employees
SET salary = CASE
               WHEN salary < 60000 THEN salary + 8000
               WHEN salary < 100000 THEN salary + 5000
               ELSE salary + 2000
             END;

SELECT name, salary FROM employees ORDER BY salary;`, 12,
    `- One statement, three rules, no WHERE (every employee gets a raise on purpose). Manoj 45000 → 53000, Kavya 75000 → 80000, Neha 185000 → 187000.
- Doing this with three separate UPDATEs would be buggy: someone raised to 61000 by the first one would then get the second raise too.`,
    `- Ek statement, teen niyam, WHERE nahi (har employee ko jaan-boojh kar raise). Manoj 45000 → 53000, Kavya 75000 → 80000, Neha 185000 → 187000.
- Teen alag UPDATEs se ye buggy hota: pehle se 61000 pahuncha vyakti doosra raise bhi pa jaata.`),

  h('Updates that read other tables', 'Doosri tables padhne wale updates'),
  p(`- A **subquery in SET** can compute the new value from another table, per row (a correlated subquery).
- A **subquery in WHERE** can choose rows using another table.
- **\`UPDATE … FROM\`** (SQLite 3.33+, PostgreSQL) joins another table directly; MySQL writes \`UPDATE t1 JOIN t2 ON … SET …\`.`,
    `- **SET mein subquery** har row ke liye doosri table se nayi value nikaal sakti hai (correlated subquery).
- **WHERE mein subquery** doosri table se rows chun sakti hai.
- **\`UPDATE … FROM\`** (SQLite 3.33+, PostgreSQL) doosri table ko seedha jodta hai; MySQL \`UPDATE t1 JOIN t2 ON … SET …\` likhta hai.`),
  ex('Subtract sold quantities from stock', 'Beche quantities stock se ghataao', c`UPDATE products
SET stock = stock - (SELECT COALESCE(SUM(o.quantity), 0)
                     FROM orders o
                     WHERE o.product_id = products.id);

SELECT name, stock FROM products ORDER BY id;`, 10,
    `- For each product row, the subquery adds up its ordered quantity (0 if never ordered). Notebook 500 → 485 (15 sold), Wireless mouse 75 → 72.`,
    `- Har product row ke liye subquery uski order hui quantity jodti hai (kabhi order nahi to 0). Notebook 500 → 485 (15 bike), Wireless mouse 75 → 72.`),
  ex('Raise salaries of departments located in Mumbai', 'Mumbai wale departments ki salaries badhao', c`UPDATE employees
SET salary = salary + 1000
FROM departments d
WHERE d.name = employees.department
  AND d.location = 'Mumbai';

SELECT name, department, salary FROM employees WHERE department IN ('Sales', 'Marketing') ORDER BY name;`, 5,
    `- \`UPDATE … FROM\` joins departments to know each employee's office location. Sales and Marketing are in Mumbai, so their 5 employees get ₹1000 more.`,
    `- \`UPDATE … FROM\` departments ko jodta hai taaki har employee ki office location pata chale. Sales aur Marketing Mumbai mein hain, isliye unke 5 employees ko ₹1000 zyada.`),
  other('The same in MySQL', 'Yahi MySQL mein', c`UPDATE employees e
JOIN departments d ON d.name = e.department
SET e.salary = e.salary + 1000
WHERE d.location = 'Mumbai';`),

  h('DELETE … WHERE', 'DELETE … WHERE'),
  p(`\`DELETE FROM table WHERE condition;\` removes the matching rows (whole rows; to blank one column use UPDATE … SET col = NULL). Conditions can use subqueries. **\`DELETE FROM table;\` with no WHERE empties the table** (the table itself stays; \`DROP TABLE\` removes it). Many databases also have \`TRUNCATE TABLE\` for a fast "delete everything" (SQLite has no TRUNCATE; \`DELETE FROM t\` is optimised the same way).`,
    `\`DELETE FROM table WHERE condition;\` milne wali rows hatata hai (poori rows; ek column khaali karna ho to UPDATE … SET col = NULL). Conditions subqueries use kar sakti hain. **Bina WHERE \`DELETE FROM table;\` table khaali kar deta hai** (table khud rehti hai; \`DROP TABLE\` use hatata hai). Kai databases mein tez "sab delete" ke liye \`TRUNCATE TABLE\` bhi hai (SQLite mein TRUNCATE nahi; \`DELETE FROM t\` waise hi optimise hota hai).`),
  ex('Delete one order line', 'Ek order line delete', c`DELETE FROM orders WHERE id = 12;

SELECT COUNT(*) AS orders_left FROM orders;`, 1,
    `- 12 → **11** orders. Deleting by primary key removes exactly one row.`,
    `- 12 → **11** orders. Primary key se delete bilkul ek row hatata hai.`),
  ex('Delete with a subquery: cancel unpaid orders', 'Subquery ke saath delete: unpaid orders cancel', c`DELETE FROM orders
WHERE id NOT IN (SELECT order_id FROM payments);

SELECT id FROM orders ORDER BY id;`, 10,
    `- Orders 8 and 12 have no payment and are removed → **10 rows** left. (\`payments.order_id\` has no NULLs, so NOT IN is safe here; NOT EXISTS is the bullet-proof form.)`,
    `- Orders 8 aur 12 ka payment nahi, hata diye → **10 rows** bachi. (\`payments.order_id\` mein NULLs nahi, isliye yahan NOT IN safe; NOT EXISTS pakka roop hai.)`),
  ex('Clean out old logs', 'Purane logs saaf karo', c`DELETE FROM logins WHERE login_date < '2026-03-03';

SELECT COUNT(*) AS logins_left, MIN(login_date) AS oldest FROM logins;`, 1,
    `- 7 logins from 1–2 March are removed: 16 → **9** left, the oldest now 2026-03-03. Data-retention rules ("keep 90 days of logs") run deletes like this every night.`,
    `- 1–2 March ke 7 logins hate: 16 → **9** bache, sabse purana ab 2026-03-03. Data-retention niyam ("90 din ke logs rakho") har raat aise deletes chalate hain.`),

  h('Safety habits', 'Safety aadatein'),
  p(`Professionals protect production data with a few habits:

1. **SELECT first**: run \`SELECT * FROM t WHERE …\` (or \`SELECT COUNT(*)\`) with the exact same WHERE and check the rows.
2. **Use a transaction**: \`BEGIN; UPDATE …; SELECT …;\` then \`COMMIT\` if correct or \`ROLLBACK\` to undo (transactions lesson).
3. **Update by key** where possible (\`WHERE id = 42\`).
4. **Back up** or copy the rows first (\`CREATE TABLE backup AS SELECT * FROM t WHERE …\`).
5. Many teams use **soft delete**: \`UPDATE … SET is_deleted = 1\` instead of DELETE, so nothing is really lost.
6. In MySQL Workbench, *safe update mode* refuses UPDATE/DELETE without a key in WHERE.`,
    `Professionals production data ko kuch aadaton se bachate hain:

1. **Pehle SELECT**: bilkul same WHERE ke saath \`SELECT * FROM t WHERE …\` (ya \`SELECT COUNT(*)\`) chalao aur rows check karo.
2. **Transaction use karo**: \`BEGIN; UPDATE …; SELECT …;\` phir sahi ho to \`COMMIT\`, warna undo ke liye \`ROLLBACK\` (transactions lesson).
3. Jahan ho sake **key se update** (\`WHERE id = 42\`).
4. Pehle **backup** ya rows copy karo (\`CREATE TABLE backup AS SELECT * FROM t WHERE …\`).
5. Kai teams **soft delete** use karti hain: DELETE ki jagah \`UPDATE … SET is_deleted = 1\`, taaki kuch sach mein na khoye.
6. MySQL Workbench ka *safe update mode* WHERE mein key ke bina UPDATE/DELETE mana karta hai.`),
  ex('Check, change, check', 'Check, badlo, check', c`SELECT COUNT(*) AS will_change FROM products WHERE category = 'Accessories';
UPDATE products SET price = price + 50 WHERE category = 'Accessories';
SELECT name, price FROM products WHERE category = 'Accessories' ORDER BY price;`, 3,
    `- The first SELECT says 3 rows will change; after the UPDATE, the last SELECT confirms the new prices: Water bottle 399, Laptop stand 1349, Backpack 1549.`,
    `- Pehla SELECT batata hai 3 rows badlengi; UPDATE ke baad aakhri SELECT naye prices pakke karta hai: Water bottle 399, Laptop stand 1349, Backpack 1549.`),
  warn(`\`UPDATE employees SET salary = 0;\` and \`DELETE FROM orders;\` are valid SQL and run instantly on every row. There is no "are you sure?". Always write the WHERE line first.`,
    `\`UPDATE employees SET salary = 0;\` aur \`DELETE FROM orders;\` sahi SQL hain aur har row par turant chalte hain. Koi "pakka?" nahi poochhta. Hamesha WHERE line pehle likho.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "UPDATE products SET price = price * 2 WHERE id = 1; SELECT price FROM products WHERE id = 1;", 120, 'The notebook was 60.', 'Notebook 60 ka tha.'),
    valq('What does this return?', 'Ye kya lautata hai?', "UPDATE students SET marks = marks + 5 WHERE marks < 60; SELECT marks FROM students WHERE name = 'Arjun Reddy';", 63, 'Only Arjun (58) was below 60.', 'Sirf Arjun (58) 60 se neeche tha.'),
    valq('What does this return?', 'Ye kya lautata hai?', "UPDATE students SET marks = 0 WHERE marks IS NULL; SELECT COUNT(*) FROM students WHERE marks = 0;", 1, 'Ishita\'s NULL became 0.', 'Ishita ka NULL 0 bana.'),
    valq('What does this return?', 'Ye kya lautata hai?', "DELETE FROM sales WHERE amount IS NULL; SELECT COUNT(*) FROM sales;", 28, 'One sale had no amount.', 'Ek sale ka amount nahi tha.'),
    valq('What does this return?', 'Ye kya lautata hai?', "DELETE FROM employees; SELECT COUNT(*) FROM employees;", 0, 'No WHERE: every row is deleted (the table still exists).', 'WHERE nahi: har row delete (table rehti hai).'),
    mcq('Which values does `SET a = b, b = a` use?', '`SET a = b, b = a` kaunsi values use karta hai?', [['The values from before the UPDATE, so a and b are swapped', 'UPDATE se pehle ki values, isliye a aur b badal jaate hain'], ['The new value of a for b', 'b ke liye a ki nayi value']], 0, 'In standard SQL (and SQLite, PostgreSQL) every expression sees the old row. MySQL is an exception: it applies SET left to right.', 'Standard SQL (aur SQLite, PostgreSQL) mein har expression purani row dekhta hai. MySQL apvaad: SET left se right lagata hai.'),
    mcq('What does `DELETE FROM t;` do?', '`DELETE FROM t;` kya karta hai?', [['Removes every row but keeps the table', 'Har row hatata hai lekin table rakhta hai'], ['Drops the table', 'Table drop karta hai'], ['Nothing without WHERE', 'WHERE ke bina kuch nahi']], 0, 'DROP TABLE removes the table itself.', 'DROP TABLE khud table hatata hai.'),
    mcq('Safest first step before a big UPDATE?', 'Bade UPDATE se pehle sabse safe pehla kadam?', [['Run a SELECT with the same WHERE', 'Same WHERE ke saath SELECT chalao'], ['Run it twice', 'Do baar chalao'], ['Remove the WHERE', 'WHERE hatao']], 0, 'See exactly which rows will change.', 'Dekho kaunsi rows badlengi.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Increase the price of **all Electronics** by **₹50**, then show `name`, `price` of Electronics ordered by price.', '**Saare Electronics** ka price **₹50** badhao, phir Electronics ka `name`, `price` price se sorted.', c`UPDATE products SET price = price + 50 WHERE category = 'Electronics'; SELECT name, price FROM products WHERE category = 'Electronics' ORDER BY price;`, c`UPDATE products
SET price = price + 50
WHERE `),
  task('Give **Manoj Yadav** a salary of **50000**, then show his `name` and `salary`.', '**Manoj Yadav** ki salary **50000** karo, phir uska `name` aur `salary`.', c`UPDATE employees SET salary = 50000 WHERE name = 'Manoj Yadav'; SELECT name, salary FROM employees WHERE name = 'Manoj Yadav';`),
  task('Move customer **Imran Ali** to **Bengaluru**, then show all customers\' `name`, `city` ordered by id.', 'Customer **Imran Ali** ko **Bengaluru** shift karo, phir saare customers ka `name`, `city` id se sorted.', c`UPDATE customers SET city = 'Bengaluru' WHERE name = 'Imran Ali'; SELECT name, city FROM customers ORDER BY id;`),
  task('Give every student with marks **below 70** a grace of **+5**, then show `name`, `marks` of all students with marks, ordered by marks.', '**70 se kam** marks wale har student ko **+5** grace do, phir marks wale saare students ka `name`, `marks`, marks se sorted.', c`UPDATE students SET marks = marks + 5 WHERE marks < 70; SELECT name, marks FROM students WHERE marks IS NOT NULL ORDER BY marks;`),
  task('Set the missing `amount` of sale **29** to **53000**, then show the **total revenue** `revenue`.', 'Sale **29** ka missing `amount` **53000** karo, phir **kul revenue** `revenue`.', c`UPDATE sales SET amount = 53000 WHERE id = 29 AND amount IS NULL; SELECT SUM(amount) AS revenue FROM sales;`),
  task('Clean the contacts: set `email = lower(trim(email))` for **all** rows, then show `id`, `email` ordered by id.', 'Contacts saaf karo: **saari** rows ke liye `email = lower(trim(email))`, phir `id`, `email` id se sorted.', c`UPDATE contacts SET email = lower(trim(email)); SELECT id, email FROM contacts ORDER BY id;`),
  task('Clean names: set `full_name = proper(lower(replace(trim(full_name), \'  \', \' \')))`, then show `id`, `full_name` ordered by id.', 'Naam saaf karo: `full_name = proper(lower(replace(trim(full_name), \'  \', \' \')))`, phir `id`, `full_name` id se sorted.', c`UPDATE contacts SET full_name = proper(lower(replace(trim(full_name), '  ', ' '))); SELECT id, full_name FROM contacts ORDER BY id;`),
  task('With one UPDATE and CASE, set product `stock`: **0 → 50**, **under 50 → stock + 25**, otherwise unchanged; then show `name`, `stock` ordered by id.', 'Ek UPDATE aur CASE se product `stock` set karo: **0 → 50**, **50 se kam → stock + 25**, warna waisa hi; phir `name`, `stock` id se sorted.', c`UPDATE products SET stock = CASE WHEN stock = 0 THEN 50 WHEN stock < 50 THEN stock + 25 ELSE stock END; SELECT name, stock FROM products ORDER BY id;`),
  task('Raise salaries of employees who **manage someone** by **5%** (rounded), then show `name`, `salary` of those managers ordered by name.', 'Jo **kisi ko manage** karte hain un employees ki salary **5%** (rounded) badhao, phir un managers ka `name`, `salary` naam se sorted.', c`UPDATE employees SET salary = ROUND(salary * 1.05) WHERE id IN (SELECT manager_id FROM employees WHERE manager_id IS NOT NULL); SELECT name, salary FROM employees WHERE id IN (SELECT manager_id FROM employees WHERE manager_id IS NOT NULL) ORDER BY name;`),
  task('Reduce each product\'s `stock` by its **total ordered quantity** (correlated subquery, 0 if none), then show `name`, `stock` of products with stock **below 50**, ordered by stock.', 'Har product ka `stock` uski **kul order quantity** se ghatao (correlated subquery, na ho to 0), phir **50 se kam** stock wale products ka `name`, `stock`, stock se sorted.', c`UPDATE products SET stock = stock - (SELECT COALESCE(SUM(o.quantity), 0) FROM orders o WHERE o.product_id = products.id); SELECT name, stock FROM products WHERE stock < 50 ORDER BY stock;`),
  task('Using `UPDATE … FROM departments`, give **+2000** to employees whose department budget is **under 10 lakh**, then show `name`, `salary` of HR and Support ordered by name.', '`UPDATE … FROM departments` se jinke department ka budget **10 lakh se kam** hai un employees ko **+2000**, phir HR aur Support ka `name`, `salary` naam se sorted.', c`UPDATE employees SET salary = salary + 2000 FROM departments d WHERE d.name = employees.department AND d.budget < 1000000; SELECT name, salary FROM employees WHERE department IN ('HR', 'Support') ORDER BY name;`),
  task('Set every course\'s `fee` to the **fee rounded down to the nearest 1000** (`CAST(fee / 1000 AS INTEGER) * 1000`), then show `title`, `fee` ordered by id.', 'Har course ki `fee` ko **nazdeeki 1000 tak neeche round** karo (`CAST(fee / 1000 AS INTEGER) * 1000`), phir `title`, `fee` id se sorted.', c`UPDATE courses SET fee = CAST(fee / 1000 AS INTEGER) * 1000; SELECT title, fee FROM courses ORDER BY id;`),
  task('**Delete** the product that was **never ordered**, then show the number of products `n`.', '**Kabhi order na hue** product ko **delete** karo, phir products ki ginti `n`.', c`DELETE FROM products WHERE id NOT IN (SELECT product_id FROM orders); SELECT COUNT(*) AS n FROM products;`),
  task('**Delete** all **withdrawals** of account **A102**, then show A102\'s remaining `txn_type`, `amount` ordered by date.', 'Account **A102** ki saari **withdrawals delete** karo, phir A102 ke bache `txn_type`, `amount` date se sorted.', c`DELETE FROM transactions WHERE account = 'A102' AND txn_type = 'withdrawal'; SELECT txn_type, amount FROM transactions WHERE account = 'A102' ORDER BY txn_date;`),
  task('**Delete** the contact with the **invalid email** (fails `LIKE \'%_@_%._%\'`), then show the remaining `id`s ordered.', '**Galat email** wala contact (`LIKE \'%_@_%._%\'` fail) **delete** karo, phir bache `id`s sorted.', c`DELETE FROM contacts WHERE email NOT LIKE '%_@_%._%'; SELECT id FROM contacts ORDER BY id;`),
  task('**Delete** exam scores of students who are **not enrolled in any course**, then show the number of scores left `n`. (Nobody qualifies here, so n stays 31.)', 'Jo students **kisi course mein enrolled nahi** unke exam scores **delete** karo, phir bache scores `n`. (Yahan koi nahi, isliye n 31 rehta hai.)', c`DELETE FROM exam_scores WHERE student_id NOT IN (SELECT student_id FROM enrollments); SELECT COUNT(*) AS n FROM exam_scores;`),
  task('**Delete** weather rows for **Mumbai** before **2026-03-04**, then show the number of Mumbai rows `n`.', '**Mumbai** ki **2026-03-04 se pehle** ki weather rows **delete** karo, phir Mumbai rows ki ginti `n`.', c`DELETE FROM weather WHERE city = 'Mumbai' AND record_date < '2026-03-04'; SELECT COUNT(*) AS n FROM weather WHERE city = 'Mumbai';`),
  task('**Delete the duplicate contact** (the Ravi Kumar with the higher id, matched by cleaned email), then show `id`, `full_name` ordered by id.', '**Duplicate contact delete** karo (saaf email se match, badi id wala Ravi Kumar), phir `id`, `full_name` id se sorted.', c`DELETE FROM contacts WHERE id NOT IN (SELECT MIN(id) FROM contacts GROUP BY COALESCE(lower(trim(email)), 'id' || id)); SELECT id, full_name FROM contacts ORDER BY id;`),
  task('**Swap** the `price` and `stock` of product **9** in one UPDATE (`SET price = stock, stock = price`), then show its `name`, `price`, `stock`.', 'Product **9** ke `price` aur `stock` ek UPDATE mein **badlo** (`SET price = stock, stock = price`), phir use dikhao.', c`UPDATE products SET price = stock, stock = price WHERE id = 9; SELECT name, price, stock FROM products WHERE id = 9;`),
  task('**Soft delete**: add a column `is_active INTEGER DEFAULT 1` to customers (`ALTER TABLE customers ADD COLUMN is_active INTEGER DEFAULT 1`), set it to **0** for customers with **no login**, then show `name`, `is_active` ordered by id.', '**Soft delete**: customers mein column `is_active INTEGER DEFAULT 1` jodo (`ALTER TABLE customers ADD COLUMN is_active INTEGER DEFAULT 1`), **bina login** wale customers ke liye **0** karo, phir `name`, `is_active` id se sorted.', c`ALTER TABLE customers ADD COLUMN is_active INTEGER DEFAULT 1; UPDATE customers SET is_active = 0 WHERE id NOT IN (SELECT user_id FROM logins); SELECT name, is_active FROM customers ORDER BY id;`),
);
