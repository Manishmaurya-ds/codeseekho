// SQL › Advanced › Stored procedures, functions, variables, loops and prepared statements. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('procedures-functions', 'Stored procedures, functions, variables and loops', 'Stored procedures, functions, variables aur loops',
  p(`Plain SQL is **declarative**: one statement describes a result. Real systems also need **procedural** logic stored in the database: "close the month: copy this month's orders to the archive, recompute every customer's tier, log what happened, and roll everything back if any step fails". Databases offer:

- **Stored procedures**: named programs with parameters, variables, IF/ELSE, loops and error handling, run with \`CALL\` (MySQL, PostgreSQL) or \`EXEC\` (SQL Server).
- **Stored (user-defined) functions**: return a value (or a table) and can be used inside SELECT.
- **Prepared statements**: a query compiled once with \`?\` placeholders and executed many times with different values (faster, and the main defence against SQL injection).
- **Scheduled events/jobs**: run SQL automatically every night.

SQLite has **no** stored procedures (it lives inside your app, so the app's language plays that role), so the procedure code in this lesson is MySQL/PostgreSQL (read-only), while the practice uses the SQLite techniques that replace them: **parameter CTEs**, **temp tables as variables**, **multi-statement scripts in a transaction**, and **recursive CTEs as loops**. Loops in SQL are also a favourite interview topic (FizzBuzz, Fibonacci, loan schedules).`,
    `Saada SQL **declarative** hai: ek statement ek result batata hai. Asli systems ko database mein rakha **procedural** logic bhi chahiye: "mahina band karo: is mahine ke orders archive mein copy karo, har customer ka tier dobara nikaalo, jo hua wo darj karo, aur koi kadam fail ho to sab rollback karo". Databases dete hain:

- **Stored procedures**: parameters, variables, IF/ELSE, loops aur error handling wale naam wale programs, \`CALL\` (MySQL, PostgreSQL) ya \`EXEC\` (SQL Server) se chalte hain.
- **Stored (user-defined) functions**: ek value (ya table) lautate hain aur SELECT ke andar use ho sakte hain.
- **Prepared statements**: \`?\` placeholders wali query ek baar compile hoti hai aur alag values ke saath kai baar chalti hai (tez, aur SQL injection ke khilaaf mukhya bachaav).
- **Scheduled events/jobs**: har raat apne aap SQL chalao.

SQLite mein stored procedures **nahi** (wo aapki app ke andar rehta hai, isliye app ki bhasha ye kaam karti hai), isliye is lesson ka procedure code MySQL/PostgreSQL hai (sirf padhne ke liye), jabki practice un SQLite techniques se hai jo inki jagah lete hain: **parameter CTEs**, **variables ki tarah temp tables**, **transaction mein multi-statement scripts**, aur **loops ki tarah recursive CTEs**. SQL mein loops interview ka bhi pasandeeda topic hai (FizzBuzz, Fibonacci, loan schedules).`),

  h('Stored procedures (MySQL and PostgreSQL)', 'Stored procedures (MySQL aur PostgreSQL)'),
  other('A MySQL procedure with IN and OUT parameters', 'IN aur OUT parameters wala MySQL procedure', c`DELIMITER //
CREATE PROCEDURE give_raise(IN p_dept VARCHAR(50), IN p_pct DECIMAL(5,2), OUT p_rows INT)
BEGIN
  DECLARE EXIT HANDLER FOR SQLEXCEPTION
  BEGIN
    ROLLBACK;                    -- any error: undo everything
    RESIGNAL;                    -- and pass the error to the caller
  END;

  START TRANSACTION;
  UPDATE employees
  SET salary = ROUND(salary * (1 + p_pct / 100))
  WHERE department = p_dept;
  SET p_rows = ROW_COUNT();      -- how many rows changed
  INSERT INTO audit_log (action, details) VALUES ('raise', CONCAT(p_dept, ' +', p_pct, '%'));
  COMMIT;
END //
DELIMITER ;

CALL give_raise('Sales', 10, @changed);
SELECT @changed;                 -- 3
DROP PROCEDURE IF EXISTS give_raise;`,
    `- \`DELIMITER //\` is only for the mysql command-line client, so the semicolons inside the body don't end the CREATE.
- **IN** parameters bring values in, **OUT** parameters send values back (read through a session variable \`@changed\`); INOUT does both.
- \`DECLARE … HANDLER\` is the try/catch of SQL procedures.`,
    `- \`DELIMITER //\` sirf mysql command-line client ke liye hai, taaki body ke andar ke semicolons CREATE ko khatam na karein.
- **IN** parameters values andar laate hain, **OUT** parameters values wapas bhejte hain (session variable \`@changed\` se padhe jaate hain); INOUT dono karta hai.
- \`DECLARE … HANDLER\` SQL procedures ka try/catch hai.`),
  other('Variables, IF, CASE and loops inside a procedure', 'Procedure ke andar variables, IF, CASE aur loops', c`DELIMITER //
CREATE PROCEDURE classify_customers()
BEGIN
  DECLARE done INT DEFAULT 0;
  DECLARE v_id INT;
  DECLARE v_spend DECIMAL(12,2);
  DECLARE cur CURSOR FOR SELECT customer_id, SUM(amount) FROM payments GROUP BY customer_id;
  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;

  OPEN cur;
  read_loop: LOOP
    FETCH cur INTO v_id, v_spend;
    IF done THEN LEAVE read_loop; END IF;
    UPDATE customers
    SET tier = CASE WHEN v_spend >= 2000 THEN 'gold' WHEN v_spend >= 1000 THEN 'silver' ELSE 'bronze' END
    WHERE id = v_id;
  END LOOP;
  CLOSE cur;
END //
DELIMITER ;
-- A cursor walks rows one by one. It works, but one set-based UPDATE … FROM (…) is usually 10-100x faster.`),
  other('PostgreSQL: procedures, functions and DO blocks', 'PostgreSQL: procedures, functions aur DO blocks', c`-- A function returning one value (usable in SELECT)
CREATE OR REPLACE FUNCTION gst(amount NUMERIC, rate NUMERIC DEFAULT 18)
RETURNS NUMERIC LANGUAGE sql IMMUTABLE AS $$
  SELECT ROUND(amount * rate / 100, 2)
$$;
SELECT name, price, gst(price) FROM products;

-- A function returning a table
CREATE FUNCTION top_customers(n INT) RETURNS TABLE (customer TEXT, spend NUMERIC)
LANGUAGE sql AS $$
  SELECT c.name, SUM(o.quantity * p.price) FROM orders o
  JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id
  GROUP BY c.name ORDER BY 2 DESC LIMIT n
$$;
SELECT * FROM top_customers(3);

-- A procedure (can COMMIT inside) and an anonymous block
CREATE PROCEDURE archive_old_orders(cutoff DATE) LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO orders_archive SELECT * FROM orders WHERE order_date < cutoff;
  DELETE FROM orders WHERE order_date < cutoff;
  RAISE NOTICE 'archived before %', cutoff;
END $$;
CALL archive_old_orders('2026-02-01');

DO $$ BEGIN FOR i IN 1..3 LOOP RAISE NOTICE 'step %', i; END LOOP; END $$;`),
  other('MySQL functions, prepared statements and events', 'MySQL functions, prepared statements aur events', c`CREATE FUNCTION gst(amount DECIMAL(10,2)) RETURNS DECIMAL(10,2) DETERMINISTIC
RETURN ROUND(amount * 0.18, 2);
SELECT name, gst(price) FROM products;

-- Prepared statement inside SQL (apps do the same through their driver)
PREPARE find_by_city FROM 'SELECT name FROM customers WHERE city = ?';
SET @c = 'Delhi';
EXECUTE find_by_city USING @c;
DEALLOCATE PREPARE find_by_city;

-- Session variables
SET @min_salary = 60000;
SELECT name FROM employees WHERE salary >= @min_salary;

-- Scheduled event (needs event_scheduler=ON)
CREATE EVENT nightly_cleanup ON SCHEDULE EVERY 1 DAY STARTS '2026-07-01 02:00:00'
DO DELETE FROM sessions WHERE expires_at < NOW();`),
  p(`**Should business logic live in procedures?** Pros: fewer network round-trips, logic shared by every app, permissions can allow \`CALL\` without direct table access. Cons: harder to version, test and debug than app code, locks you to one database vendor, and scales only as far as the database server. Many modern teams keep logic in the app (with an ORM), and use procedures for heavy data jobs close to the data (ETL, month-end closes, banking batch jobs).`,
    `**Kya business logic procedures mein rehna chahiye?** Fayde: kam network chakkar, har app mein shared logic, permissions seedhe table access ke bina \`CALL\` allow kar sakti hain. Nuksaan: app code se version, test aur debug karna mushkil, ek database vendor se baandh deta hai, aur sirf database server jitna scale hota hai. Kai aadhunik teams logic app mein rakhti hain (ORM ke saath), aur procedures data ke paas bhaari data jobs ke liye use karti hain (ETL, month-end close, banking batch jobs).`),

  h('SQLite replacements you can run', 'SQLite ke vikalp jo chala sakte ho'),
  ex('Parameters with a CTE', 'CTE se parameters', c`WITH params AS (
  SELECT 'Engineering' AS dept, 100000 AS min_salary
)
SELECT e.name, e.salary
FROM employees e, params
WHERE e.department = params.dept
  AND e.salary >= params.min_salary
ORDER BY e.salary DESC;`, 3,
    `- The \`params\` CTE is a one-row "parameter list" at the top of the query. To run the same report for another department or threshold, change only that line: a stored query with arguments, minus the CREATE PROCEDURE.
- In an app you would instead write \`WHERE department = ? AND salary >= ?\` and pass the values (prepared statement).`,
    `- \`params\` CTE query ke upar ek-row ki "parameter list" hai. Doosre department ya seema ke liye wahi report chalane ko sirf wo line badlo: arguments wali saved query, bas CREATE PROCEDURE ke bina.
- App mein aap iske bajaye \`WHERE department = ? AND salary >= ?\` likh kar values bhejte (prepared statement).`),
  ex('A temp table as variables', 'Variables ki tarah temp table', c`CREATE TEMP TABLE vars (name TEXT PRIMARY KEY, value);
INSERT INTO vars VALUES ('avg_salary', (SELECT AVG(salary) FROM employees));
INSERT INTO vars VALUES ('raise_pct', 5);

UPDATE employees
SET salary = ROUND(salary * (1 + (SELECT value FROM vars WHERE name = 'raise_pct') / 100.0))
WHERE salary < (SELECT value FROM vars WHERE name = 'avg_salary');

SELECT name, salary FROM employees ORDER BY salary LIMIT 4;`, 4,
    `- \`vars\` stores named values computed once (the average **before** any change) and reused by later statements, like DECLARE/SET variables. Everyone below the old average (≈88833) gets 5%: Manoj 45000 → 47250.`,
    `- \`vars\` ek baar nikaali naam wali values rakhta hai (kisi badlaav se **pehle** ka average) jo baad ke statements dobara use karte hain, DECLARE/SET variables jaisa. Purane average (≈88833) se neeche sabko 5%: Manoj 45000 → 47250.`),
  ex('A loop with a recursive CTE: a loan EMI schedule', 'Recursive CTE se loop: loan EMI schedule', c`WITH RECURSIVE schedule (month, opening, interest, principal, closing) AS (
  SELECT 1, 100000.0, ROUND(100000 * 0.01, 2), ROUND(8885 - 100000 * 0.01, 2), ROUND(100000 - (8885 - 100000 * 0.01), 2)
  UNION ALL
  SELECT month + 1, closing, ROUND(closing * 0.01, 2), ROUND(8885 - closing * 0.01, 2), ROUND(closing - (8885 - closing * 0.01), 2)
  FROM schedule
  WHERE month < 12
)
SELECT * FROM schedule;`, 12,
    `- A ₹1,00,000 loan at 1% per month with an EMI of ₹8885. Each loop step takes the previous month's closing balance as the new opening, charges 1% interest, and the rest of the EMI repays principal.
- The anchor row is "month 1", and \`WHERE month < 12\` is the loop condition. Month 12 ends at about −1.55 because the EMI was rounded to the rupee: real bank schedules adjust the last instalment. Fintech apps build these tables exactly like this.`,
    `- 1% mahina byaaj par ₹1,00,000 ka loan, ₹8885 ki EMI. Har loop kadam pichhle mahine ka closing balance naya opening leta hai, 1% byaaj lagata hai, aur EMI ka baaki hissa principal chukaata hai.
- Anchor row "month 1" hai, aur \`WHERE month < 12\` loop ki shart. Mahina 12 lagbhag −1.55 par khatam hota hai kyunki EMI rupaye tak round ki gayi: asli bank schedules aakhri kisht adjust karte hain. Fintech apps ye tables bilkul aise banati hain.`),
  ex('FizzBuzz in SQL', 'SQL mein FizzBuzz', c`WITH RECURSIVE n(i) AS (
  SELECT 1
  UNION ALL
  SELECT i + 1 FROM n WHERE i < 15
)
SELECT i,
       CASE WHEN i % 15 = 0 THEN 'FizzBuzz'
            WHEN i % 3 = 0  THEN 'Fizz'
            WHEN i % 5 = 0  THEN 'Buzz'
            ELSE CAST(i AS TEXT) END AS say
FROM n;`, 15,
    `- The recursive CTE is a \`for i in 1..15\` loop; CASE is the if/elif chain (the 15 check must come first). Interviewers ask this to see if you can think of a loop as "generate rows, then transform them".`,
    `- Recursive CTE \`for i in 1..15\` loop hai; CASE if/elif chain hai (15 wala check pehle aana chahiye). Interviewers ye dekhne ke liye poochhte hain ki kya aap loop ko "rows banao, phir unhe badlo" ki tarah soch sakte ho.`),
  ex('A "procedure" as a script in one transaction', 'Ek transaction mein script ki tarah "procedure"', c`BEGIN;
CREATE TABLE IF NOT EXISTS month_close (month TEXT, orders INTEGER, revenue INTEGER);

INSERT INTO month_close
SELECT strftime('%Y-%m', o.order_date), COUNT(*), SUM(o.quantity * p.price)
FROM orders o JOIN products p ON p.id = o.product_id
WHERE strftime('%Y-%m', o.order_date) = '2026-03'
GROUP BY 1;

DELETE FROM orders WHERE strftime('%Y-%m', order_date) = '2026-03';
COMMIT;

SELECT * FROM month_close;`, 1,
    `- Summarise March, then remove its detail rows, all-or-nothing. Saved as a .sql file and run by a scheduler (cron, Airflow), this is the SQLite-world equivalent of \`CALL close_month('2026-03')\`. March had 2 orders worth 600.`,
    `- March ka saar nikaalo, phir uski detail rows hatao, sab-ya-kuch-nahi. .sql file ki tarah save karke scheduler (cron, Airflow) se chalaya jaaye to ye SQLite duniya mein \`CALL close_month('2026-03')\` ke barabar hai. March mein 600 ke 2 orders the.`),
  tip(`In SQLite the host app adds functions: Python's \`conn.create_function("gst", 1, lambda x: round(x * 0.18, 2))\` makes \`SELECT gst(price) FROM products\` work. (This practice database adds REGEXP and REGEXP_REPLACE the same way.) Prepared statements: \`conn.execute("SELECT * FROM customers WHERE city = ?", (city,))\`.`,
    `SQLite mein host app functions jodti hai: Python ka \`conn.create_function("gst", 1, lambda x: round(x * 0.18, 2))\` \`SELECT gst(price) FROM products\` ko chala deta hai. (Ye practice database REGEXP aur REGEXP_REPLACE isi tarah jodta hai.) Prepared statements: \`conn.execute("SELECT * FROM customers WHERE city = ?", (city,))\`.`),

  quiz(
    mcq('How do you run a MySQL stored procedure?', 'MySQL stored procedure kaise chalate ho?', ['CALL name(…)', 'EXEC name', 'RUN name', 'SELECT name'], 0, 'SQL Server uses EXEC.', 'SQL Server EXEC use karta hai.'),
    mcq('Which can be used inside a SELECT?', 'SELECT ke andar kya use ho sakta hai?', [['A stored function', 'Stored function'], ['A stored procedure', 'Stored procedure'], ['An event', 'Event']], 0, 'Procedures are CALLed as statements.', 'Procedures statement ki tarah CALL hote hain.'),
    mcq('Why does MySQL\'s client need DELIMITER // ?', 'MySQL client ko DELIMITER // kyun chahiye?', [['So ; inside the body doesn\'t end the CREATE statement', 'Taaki body ke andar ka ; CREATE statement khatam na kare'], ['To speed it up', 'Tez karne ke liye'], ['For comments', 'Comments ke liye']], 0, 'Switch back with DELIMITER ; afterwards.', 'Baad mein DELIMITER ; se wapas.'),
    mcq('Main security benefit of prepared statements?', 'Prepared statements ka mukhya security fayda?', [['Values can\'t change the query\'s structure (no SQL injection)', 'Values query ka dhaancha nahi badal sakti (SQL injection nahi)'], ['They encrypt data', 'Data encrypt karte hain'], ['They hide tables', 'Tables chhupate hain']], 0, 'The query is compiled before the values arrive.', 'Values aane se pehle query compile hoti hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 10) SELECT SUM(i) FROM n;', 55, '1 + 2 + … + 10.', '1 + 2 + … + 10.'),
    valq('What does this return?', 'Ye kya lautata hai?', "WITH params AS (SELECT 'Stationery' AS cat) SELECT COUNT(*) FROM products, params WHERE category = params.cat;", 3, 'The CTE acts as a parameter.', 'CTE parameter ki tarah kaam karta hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'WITH RECURSIVE f(n, v) AS (SELECT 1, 1 UNION ALL SELECT n + 1, v * (n + 1) FROM f WHERE n < 5) SELECT MAX(v) FROM f;', 120, '5! = 120.', '5! = 120.'),
    mcq('Why prefer one set-based UPDATE over a cursor loop?', 'Cursor loop ke bajaye ek set-based UPDATE kyun?', [['The database processes all rows in one optimised pass', 'Database saari rows ek optimised pass mein karta hai'], ['Cursors are not allowed', 'Cursors allowed nahi'], ['No difference', 'Koi fark nahi']], 0, 'Row-by-row ("RBAR") is slow.', 'Row-by-row ("RBAR") dheema hai.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Use a `params` CTE with `city = \'Delhi\'` to list the `name`s of **students** in that city, ordered.', '`city = \'Delhi\'` wale `params` CTE se us city ke **students** ke `name`, sorted.', c`WITH params AS (SELECT 'Delhi' AS city) SELECT s.name FROM students s, params WHERE s.city = params.city ORDER BY s.name;`, c`WITH params AS (SELECT 'Delhi' AS city)
SELECT `),
  task('`params` CTE with `min_price = 500` and `max_price = 1000`: products in that range, `name`, `price` ordered by price.', '`min_price = 500` aur `max_price = 1000` wala `params` CTE: us range ke products, `name`, `price` price se sorted.', c`WITH params AS (SELECT 500 AS min_price, 1000 AS max_price) SELECT p.name, p.price FROM products p, params WHERE p.price BETWEEN params.min_price AND params.max_price ORDER BY p.price;`),
  task('`params` CTE with `start = \'2026-02-01\'` and `end = \'2026-04-30\'`: total sales `revenue` per `region` in that window, ordered by region.', '`start = \'2026-02-01\'` aur `end = \'2026-04-30\'` wala `params` CTE: us samay mein har `region` ka kul sales `revenue`, region se sorted.', c`WITH params AS (SELECT '2026-02-01' AS start_d, '2026-04-30' AS end_d) SELECT s.region, SUM(s.amount) AS revenue FROM sales s, params WHERE s.sale_date BETWEEN params.start_d AND params.end_d GROUP BY s.region ORDER BY s.region;`),
  task('A "function" via CTE: compute 18% GST for every product as `gst` = ROUND(price × rate / 100, 2) with `rate` from a params CTE; show `name`, `gst` ordered by gst DESC.', 'CTE se "function": params CTE ke `rate` ke saath har product ka 18% GST `gst` = ROUND(price × rate / 100, 2); `name`, `gst` gst DESC se sorted.', c`WITH params AS (SELECT 18 AS rate) SELECT p.name, ROUND(p.price * params.rate / 100.0, 2) AS gst FROM products p, params ORDER BY gst DESC;`),
  task('Temp-table variables: store the **average marks** in `vars`, then list students (`name`, `marks`) **above** it, ordered by marks DESC.', 'Temp-table variables: `vars` mein **average marks** rakho, phir usse **upar** wale students (`name`, `marks`), marks DESC se sorted.', c`CREATE TEMP TABLE vars (name TEXT PRIMARY KEY, value); INSERT INTO vars VALUES ('avg_marks', (SELECT AVG(marks) FROM students)); SELECT name, marks FROM students WHERE marks > (SELECT value FROM vars WHERE name = 'avg_marks') ORDER BY marks DESC;`),
  task('Store the **max order value** in a temp `vars` table, then show the order id(s) `order_id` with that value.', 'Temp `vars` table mein **sabse bade order ki value** rakho, phir us value wale order id(s) `order_id`.', c`CREATE TEMP TABLE vars (name TEXT PRIMARY KEY, value); INSERT INTO vars VALUES ('max_value', (SELECT MAX(o.quantity * p.price) FROM orders o JOIN products p ON p.id = o.product_id)); SELECT o.id AS order_id FROM orders o JOIN products p ON p.id = o.product_id WHERE o.quantity * p.price = (SELECT value FROM vars WHERE name = 'max_value');`),
  task('Loop: generate the numbers **1 to 20** with a recursive CTE and show their `total`.', 'Loop: recursive CTE se **1 se 20** tak numbers banao aur unka `total`.', c`WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 20) SELECT SUM(i) AS total FROM n;`),
  task('FizzBuzz for **1 to 30**: show only the rows that say \'FizzBuzz\' (`i`).', '**1 se 30** ke liye FizzBuzz: sirf \'FizzBuzz\' wali rows (`i`).', c`WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 30) SELECT i FROM n WHERE i % 15 = 0;`),
  task('The first **10 Fibonacci numbers** (0, 1, 1, 2, …) as `n`, `fib`.', 'Pehle **10 Fibonacci numbers** (0, 1, 1, 2, …) `n`, `fib` ki tarah.', c`WITH RECURSIVE f(n, fib, nxt) AS (SELECT 1, 0, 1 UNION ALL SELECT n + 1, nxt, fib + nxt FROM f WHERE n < 10) SELECT n, fib FROM f;`),
  task('**Factorials** 1! to 8!: `n`, `fact`.', '1! se 8! tak **factorials**: `n`, `fact`.', c`WITH RECURSIVE f(n, fact) AS (SELECT 1, 1 UNION ALL SELECT n + 1, fact * (n + 1) FROM f WHERE n < 8) SELECT n, fact FROM f;`),
  task('Compound interest: ₹50,000 at **7% per year** for 5 years, balance rounded to 2 decimals each year: `year` (0–5), `balance`.', 'Chakravriddhi byaaj: ₹50,000, **7% saalana**, 5 saal, har saal balance 2 decimal tak round: `year` (0–5), `balance`.', c`WITH RECURSIVE y(year, balance) AS (SELECT 0, 50000.0 UNION ALL SELECT year + 1, ROUND(balance * 1.07, 2) FROM y WHERE year < 5) SELECT year, balance FROM y;`),
  task('How many **years** until ₹1,00,000 at 10% per year first reaches **₹2,00,000** or more? Show `years` (loop until the balance crosses).', '₹1,00,000, 10% saalana par pehli baar **₹2,00,000** ya zyada hone mein kitne **saal**? `years` dikhao (balance paar hone tak loop).', c`WITH RECURSIVE y(year, bal) AS (SELECT 0, 100000.0 UNION ALL SELECT year + 1, bal * 1.10 FROM y WHERE bal < 200000) SELECT MAX(year) AS years FROM y;`),
  task('EMI schedule: ₹60,000 at **1% per month**, EMI ₹10,355, 6 months: `month`, `interest`, `closing` (both rounded to 2 decimals).', 'EMI schedule: ₹60,000, **1% mahina**, EMI ₹10,355, 6 mahine: `month`, `interest`, `closing` (dono 2 decimal tak round).', c`WITH RECURSIVE s(month, opening, interest, closing) AS (SELECT 1, 60000.0, ROUND(60000 * 0.01, 2), ROUND(60000 - (10355 - 60000 * 0.01), 2) UNION ALL SELECT month + 1, closing, ROUND(closing * 0.01, 2), ROUND(closing - (10355 - closing * 0.01), 2) FROM s WHERE month < 6) SELECT month, interest, closing FROM s;`),
  task('Generate a **calendar** of the 7 days starting 2026-03-01 with `day` and the weekday number `dow` (`strftime(\'%w\', day)`).', '2026-03-01 se shuru 7 dinon ka **calendar** `day` aur weekday number `dow` (`strftime(\'%w\', day)`) ke saath.', c`WITH RECURSIVE d(day) AS (SELECT '2026-03-01' UNION ALL SELECT date(day, '+1 day') FROM d WHERE day < '2026-03-07') SELECT day, strftime('%w', day) AS dow FROM d;`),
  task('Use that calendar to show **logins per day** for 2026-03-01…07 including days with **zero** logins: `day`, `logins`.', 'Us calendar se 2026-03-01…07 ke **har din ke logins**, **zero** login wale din bhi: `day`, `logins`.', c`WITH RECURSIVE d(day) AS (SELECT '2026-03-01' UNION ALL SELECT date(day, '+1 day') FROM d WHERE day < '2026-03-07') SELECT d.day, COUNT(l.user_id) AS logins FROM d LEFT JOIN logins l ON l.login_date = d.day GROUP BY d.day ORDER BY d.day;`),
  task('A multi-statement "procedure" in a transaction: create `tier(customer_id, spend, tier)` from orders × products with tier \'gold\' (spend ≥ 2000), \'silver\' (≥ 1000), else \'bronze\'; commit; show tier counts `tier`, `n` ordered by tier.', 'Transaction mein multi-statement "procedure": orders × products se `tier(customer_id, spend, tier)` banao, \'gold\' (spend ≥ 2000), \'silver\' (≥ 1000), warna \'bronze\'; commit; tier counts `tier`, `n` tier se sorted.', c`BEGIN; CREATE TABLE tier AS SELECT o.customer_id, SUM(o.quantity * p.price) AS spend, CASE WHEN SUM(o.quantity * p.price) >= 2000 THEN 'gold' WHEN SUM(o.quantity * p.price) >= 1000 THEN 'silver' ELSE 'bronze' END AS tier FROM orders o JOIN products p ON p.id = o.product_id GROUP BY o.customer_id; COMMIT; SELECT tier, COUNT(*) AS n FROM tier GROUP BY tier ORDER BY tier;`),
  task('"Close" January in a transaction: insert January\'s order count and revenue into `month_close(month, orders, revenue)`, delete January orders, commit; show `month_close` and the remaining order count as a second query `left_orders`. (The last result is checked.)', 'Transaction mein January "band" karo: January ke orders aur revenue `month_close(month, orders, revenue)` mein daalo, January orders delete karo, commit; doosri query mein bache orders `left_orders`. (Aakhri result check hota hai.)', c`BEGIN; CREATE TABLE month_close (month TEXT, orders INTEGER, revenue INTEGER); INSERT INTO month_close SELECT '2026-01', COUNT(*), SUM(o.quantity * p.price) FROM orders o JOIN products p ON p.id = o.product_id WHERE o.order_date LIKE '2026-01%'; DELETE FROM orders WHERE order_date LIKE '2026-01%'; COMMIT; SELECT COUNT(*) AS left_orders FROM orders;`),
  task('Set-based instead of a cursor: give every employee a raise by department in **one UPDATE with CASE** (Engineering +8%, Sales +6%, others +4%, rounded); show the total payroll `payroll`.', 'Cursor ke bajaye set-based: **CASE wale ek UPDATE** se har employee ko department ke hisaab se raise (Engineering +8%, Sales +6%, baaki +4%, rounded); kul payroll `payroll`.', c`UPDATE employees SET salary = ROUND(salary * CASE department WHEN 'Engineering' THEN 1.08 WHEN 'Sales' THEN 1.06 ELSE 1.04 END); SELECT SUM(salary) AS payroll FROM employees;`),
  task('Split a comma string into rows with a **recursive loop** (no JSON): split \'red,green,blue,yellow\' into `part`s in order.', 'Comma string ko **recursive loop** se rows mein todo (JSON nahi): \'red,green,blue,yellow\' ko kram se `part`s mein.', c`WITH RECURSIVE s(part, rest) AS (SELECT '', 'red,green,blue,yellow' || ',' UNION ALL SELECT substr(rest, 1, instr(rest, ',') - 1), substr(rest, instr(rest, ',') + 1) FROM s WHERE rest <> '') SELECT part FROM s WHERE part <> '';`, '', ['Keep the "rest" of the string in a column; each step cuts off text up to the next comma.', 'String ka "baaki" hissa ek column mein rakho; har kadam agle comma tak ka text kaat leta hai.']),
  task('Multiplication table of **7** (1–10) as `expr` like \'7 x 3\' and `result`.', '**7** ka pahada (1–10) \'7 x 3\' jaise `expr` aur `result` ke saath.', c`WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 10) SELECT '7 x ' || i AS expr, 7 * i AS result FROM n;`),
);
