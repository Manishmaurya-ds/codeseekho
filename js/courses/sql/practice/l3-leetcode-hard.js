// SQL › Practice › LeetCode-style SQL problems, set 3 (hard and more). Problems are described in our own words with our own data.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

const link = (n, slug) => `[LeetCode ${n}](https://leetcode.com/problems/${slug}/)`;
const lc = (n, slug, en, hi, setup, sol, hint) => task(`${link(n, slug)}: ${en}`, `${link(n, slug)}: ${hi}`, setup + sol, setup, hint);

const S1795 = c`CREATE TABLE products_wide (product_id INTEGER PRIMARY KEY, store1 INTEGER, store2 INTEGER, store3 INTEGER);
INSERT INTO products_wide VALUES (0, 95, 100, 105), (1, 70, NULL, 80);
`;
const S1179 = c`CREATE TABLE dept_rev (id INTEGER, revenue INTEGER, month TEXT);
INSERT INTO dept_rev VALUES (1, 8000, 'Jan'), (2, 9000, 'Jan'), (3, 10000, 'Feb'), (1, 7000, 'Feb'), (1, 6000, 'Mar');
`;
const S185 = c`CREATE TABLE department (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE employee (id INTEGER PRIMARY KEY, name TEXT, salary INTEGER, department_id INTEGER);
INSERT INTO department VALUES (1, 'IT'), (2, 'Sales');
INSERT INTO employee VALUES (1, 'Jaya', 85000, 1), (2, 'Hari', 80000, 2), (3, 'Sam', 60000, 2), (4, 'Maya', 90000, 1),
  (5, 'Juhi', 69000, 1), (6, 'Raj', 85000, 1), (7, 'Vik', 70000, 1);
`;
const S262 = c`CREATE TABLE trips (id INTEGER PRIMARY KEY, client_id INTEGER, driver_id INTEGER, city_id INTEGER, status TEXT, request_at TEXT);
CREATE TABLE users_t (users_id INTEGER PRIMARY KEY, banned TEXT, role TEXT);
INSERT INTO trips VALUES (1, 1, 10, 1, 'completed', '2026-10-01'), (2, 2, 11, 1, 'cancelled_by_driver', '2026-10-01'),
  (3, 3, 12, 6, 'completed', '2026-10-01'), (4, 4, 13, 6, 'cancelled_by_client', '2026-10-01'), (5, 1, 10, 1, 'completed', '2026-10-02'),
  (6, 2, 11, 6, 'completed', '2026-10-02'), (7, 3, 12, 6, 'completed', '2026-10-02'), (8, 2, 12, 12, 'completed', '2026-10-03'),
  (9, 3, 10, 12, 'completed', '2026-10-03'), (10, 4, 13, 12, 'cancelled_by_driver', '2026-10-03');
INSERT INTO users_t VALUES (1, 'No', 'client'), (2, 'Yes', 'client'), (3, 'No', 'client'), (4, 'No', 'client'),
  (10, 'No', 'driver'), (11, 'No', 'driver'), (12, 'No', 'driver'), (13, 'No', 'driver');
`;
const S601 = c`CREATE TABLE stadium (id INTEGER PRIMARY KEY, visit_date TEXT, people INTEGER);
INSERT INTO stadium VALUES (1, '2026-01-01', 10), (2, '2026-01-02', 109), (3, '2026-01-03', 150), (4, '2026-01-04', 99),
  (5, '2026-01-05', 145), (6, '2026-01-06', 1455), (7, '2026-01-07', 199), (8, '2026-01-09', 188);
`;
const S1341 = c`CREATE TABLE movies (movie_id INTEGER PRIMARY KEY, title TEXT);
CREATE TABLE users_r (user_id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE movie_rating (movie_id INTEGER, user_id INTEGER, rating INTEGER, created_at TEXT);
INSERT INTO movies VALUES (1, 'Sholay'), (2, 'Dil Chahta Hai'), (3, 'Andhadhun');
INSERT INTO users_r VALUES (1, 'Danish'), (2, 'Monika'), (3, 'Mariam'), (4, 'Jaideep');
INSERT INTO movie_rating VALUES (1, 1, 3, '2026-01-12'), (1, 2, 4, '2026-02-11'), (1, 3, 2, '2026-02-12'), (1, 4, 1, '2026-01-01'),
  (2, 1, 5, '2026-02-17'), (2, 2, 2, '2026-02-01'), (2, 3, 2, '2026-03-01'), (3, 1, 3, '2026-02-22'), (3, 2, 4, '2026-02-25');
`;
const S1393 = c`CREATE TABLE stocks (stock_name TEXT, operation TEXT, operation_day INTEGER, price INTEGER);
INSERT INTO stocks VALUES ('TCS', 'Buy', 1, 1000), ('Masks', 'Buy', 2, 10), ('TCS', 'Sell', 5, 9000), ('Handbags', 'Buy', 17, 30000),
  ('Masks', 'Sell', 3, 1010), ('Masks', 'Buy', 4, 1000), ('Masks', 'Sell', 5, 500), ('Masks', 'Buy', 6, 1000),
  ('Handbags', 'Sell', 29, 7000), ('Masks', 'Sell', 10, 10000);
`;
const S1661 = c`CREATE TABLE machine_log (machine_id INTEGER, process_id INTEGER, activity_type TEXT, ts REAL);
INSERT INTO machine_log VALUES (0, 0, 'start', 0.712), (0, 0, 'end', 1.520), (0, 1, 'start', 3.140), (0, 1, 'end', 4.120),
  (1, 0, 'start', 0.550), (1, 0, 'end', 1.550), (1, 1, 'start', 0.430), (1, 1, 'end', 1.420),
  (2, 0, 'start', 4.100), (2, 0, 'end', 4.512), (2, 1, 'start', 2.500), (2, 1, 'end', 5.000);
`;
const S1731 = c`CREATE TABLE emp_r (employee_id INTEGER PRIMARY KEY, name TEXT, reports_to INTEGER, age INTEGER);
INSERT INTO emp_r VALUES (9, 'Hemant', NULL, 43), (6, 'Alisha', 9, 41), (4, 'Bobby', 9, 36), (2, 'Vinod', NULL, 37);
`;
const S1789 = c`CREATE TABLE emp_dept (employee_id INTEGER, department_id INTEGER, primary_flag TEXT);
INSERT INTO emp_dept VALUES (1, 1, 'N'), (2, 1, 'Y'), (2, 2, 'N'), (3, 3, 'N'), (4, 2, 'N'), (4, 3, 'Y'), (4, 4, 'N');
`;
const S1907 = c`CREATE TABLE accounts_s (account_id INTEGER PRIMARY KEY, income INTEGER);
INSERT INTO accounts_s VALUES (3, 108939), (2, 12747), (8, 87709), (6, 91796);
`;
const S1934 = c`CREATE TABLE signups (user_id INTEGER PRIMARY KEY, time_stamp TEXT);
CREATE TABLE confirmations (user_id INTEGER, time_stamp TEXT, action TEXT);
INSERT INTO signups VALUES (3, '2026-03-21 10:16:13'), (7, '2026-01-04 13:57:59'), (2, '2026-07-29 23:09:44'), (6, '2026-12-09 10:39:37');
INSERT INTO confirmations VALUES (3, '2026-01-06 03:30:46', 'timeout'), (3, '2026-07-14 14:00:00', 'timeout'), (7, '2026-06-12 11:57:29', 'confirmed'),
  (7, '2026-06-13 12:58:28', 'confirmed'), (7, '2026-06-14 13:59:27', 'confirmed'), (2, '2026-01-22 00:00:00', 'confirmed'), (2, '2026-02-28 23:59:59', 'timeout');
`;
const S1978 = c`CREATE TABLE emp_left (employee_id INTEGER PRIMARY KEY, name TEXT, manager_id INTEGER, salary INTEGER);
INSERT INTO emp_left VALUES (3, 'Mila', 9, 60301), (12, 'Antara', NULL, 31000), (13, 'Ekansh', NULL, 67084), (1, 'Kalpesh', 11, 21241),
  (9, 'Mihika', NULL, 50937), (11, 'Jojo', 6, 28485);
`;
const S1587 = c`CREATE TABLE bank_users (account INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bank_txn (trans_id INTEGER PRIMARY KEY, account INTEGER, amount INTEGER, transacted_on TEXT);
INSERT INTO bank_users VALUES (900001, 'Aarti'), (900002, 'Bharat'), (900003, 'Charu');
INSERT INTO bank_txn VALUES (1, 900001, 7000, '2026-08-01'), (2, 900001, 7000, '2026-09-01'), (3, 900001, -3000, '2026-09-02'),
  (4, 900002, 1000, '2026-09-12'), (5, 900003, 6000, '2026-08-07'), (6, 900003, 6000, '2026-09-07'), (7, 900003, -4000, '2026-09-11');
`;
const S1693 = c`CREATE TABLE daily_sales (date_id TEXT, make_name TEXT, lead_id INTEGER, partner_id INTEGER);
INSERT INTO daily_sales VALUES ('2026-12-08', 'tata', 0, 1), ('2026-12-08', 'tata', 1, 0), ('2026-12-08', 'tata', 1, 2),
  ('2026-12-07', 'tata', 0, 2), ('2026-12-07', 'tata', 0, 1), ('2026-12-08', 'mahindra', 1, 2), ('2026-12-08', 'mahindra', 2, 1),
  ('2026-12-07', 'mahindra', 0, 1), ('2026-12-07', 'mahindra', 1, 2), ('2026-12-07', 'mahindra', 2, 1);
`;
const S1741 = c`CREATE TABLE emp_time (emp_id INTEGER, event_day TEXT, in_time INTEGER, out_time INTEGER);
INSERT INTO emp_time VALUES (1, '2026-11-28', 4, 32), (1, '2026-11-28', 55, 200), (1, '2026-12-03', 1, 42), (2, '2026-11-28', 3, 33), (2, '2026-12-09', 47, 74);
`;
const S1890 = c`CREATE TABLE logins_ts (user_id INTEGER, time_stamp TEXT);
INSERT INTO logins_ts VALUES (6, '2025-06-30 15:06:07'), (6, '2026-04-21 14:06:06'), (6, '2024-03-07 00:18:15'), (8, '2025-02-01 05:10:53'),
  (8, '2025-12-30 00:46:50'), (2, '2025-01-16 02:49:50'), (2, '2024-08-25 07:59:08'), (14, '2024-07-14 09:00:00'), (14, '2024-01-06 11:59:59');
`;
const S1965 = c`CREATE TABLE emp_names (employee_id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE emp_salaries (employee_id INTEGER PRIMARY KEY, salary INTEGER);
INSERT INTO emp_names VALUES (2, 'Charan'), (4, 'Hema'), (5, 'Kriti');
INSERT INTO emp_salaries VALUES (5, 76071), (1, 22517), (4, 63539);
`;

export default lesson('leetcode-sql-3', 'LeetCode-style SQL problems: set 3 (hard and more)', 'LeetCode-style SQL problems: set 3 (hard aur aur bhi)',
  p(`The "hard" SQL problems are rarely about exotic syntax. They're about **combining** the patterns you already know with careful handling of edge cases:

- **Top-N per group with ties** → \`DENSE_RANK() OVER (PARTITION BY …)\` in a CTE, then filter.
- **Rates with exclusions** → filter out banned users, deleted rows or test data *before* dividing.
- **Gaps and islands** (runs of consecutive rows) → \`id - ROW_NUMBER()\` stays constant inside a run.
- **Two answers in one result** → \`UNION ALL\` of two ordered single-row subqueries.
- **Reshaping**: **pivot** rows into columns with \`SUM(CASE …)\`, **unpivot** columns into rows with \`UNION ALL\`.
- **Categories that may be empty** → build the list of categories first, then LEFT JOIN the counts.

This set also covers the remaining problems of the popular "SQL 50" list.`,
    `"Hard" SQL problems aksar ajeeb syntax ke baare mein nahi hote. Wo jaane-pehchaane patterns ko edge cases ki savdhaan sambhaal ke saath **jodne** ke baare mein hote hain:

- **Ties ke saath har group ka top-N** → CTE mein \`DENSE_RANK() OVER (PARTITION BY …)\`, phir filter.
- **Exclusions ke saath rates** → bhaag dene se *pehle* banned users, deleted rows ya test data hatao.
- **Gaps and islands** (lagataar rows ke daur) → ek daur ke andar \`id - ROW_NUMBER()\` sthir rehta hai.
- **Ek result mein do jawab** → do ordered single-row subqueries ka \`UNION ALL\`.
- **Shakal badalna**: \`SUM(CASE …)\` se rows ko columns mein **pivot**, \`UNION ALL\` se columns ko rows mein **unpivot**.
- **Khaali ho sakne wali categories** → pehle categories ki list banao, phir counts ko LEFT JOIN karo.

Ye set mashhoor "SQL 50" list ke baaki problems bhi cover karta hai.`),

  h('Solved example 1: unpivot columns into rows', 'Hal kiya example 1: columns ko rows mein unpivot'),
  p(`${link(1795, 'rearrange-products-table')}: each product has one price column per store (NULL if the store doesn't sell it). Return one row per (product, store, price), skipping NULLs.`,
    `${link(1795, 'rearrange-products-table')}: har product ka har store ka ek price column hai (store na beche to NULL). Har (product, store, price) ki ek row lautao, NULLs chhod kar.`),
  ex('UNION ALL of one SELECT per column', 'Har column ka ek SELECT, UNION ALL se', S1795 + c`
SELECT product_id, 'store1' AS store, store1 AS price FROM products_wide WHERE store1 IS NOT NULL
UNION ALL
SELECT product_id, 'store2', store2 FROM products_wide WHERE store2 IS NOT NULL
UNION ALL
SELECT product_id, 'store3', store3 FROM products_wide WHERE store3 IS NOT NULL
ORDER BY product_id, store;`, 5,
    `- Each SELECT turns one column into rows, labelling it with a constant ('store1'…). UNION ALL stacks them. Product 1 isn't in store2 (NULL), so 5 rows, not 6.
- "Wide" spreadsheets exported from Excel often need exactly this before analysis (pandas calls it \`melt\`; SQL Server and Snowflake have \`UNPIVOT\`).`,
    `- Har SELECT ek column ko rows banata hai, use ek constant ('store1'…) ka label deta hai. UNION ALL unhe jama karta hai. Product 1 store2 mein nahi (NULL), isliye 6 nahi, 5 rows.
- Excel se export hui "chaudi" spreadsheets ko analysis se pehle aksar bilkul yahi chahiye (pandas ise \`melt\` kehta hai; SQL Server aur Snowflake mein \`UNPIVOT\` hai).`),
  h('Solved example 2: pivot rows into columns', 'Hal kiya example 2: rows ko columns mein pivot'),
  p(`${link(1179, 'reformat-department-table')}: rows of (department id, revenue, month) become one row per department with a revenue column per month (NULL when there's no revenue).`,
    `${link(1179, 'reformat-department-table')}: (department id, revenue, month) ki rows ko har department ki ek row banao, har mahine ka revenue column (revenue na ho to NULL).`),
  ex('Conditional aggregation as a pivot', 'Pivot ki tarah conditional aggregation', S1179 + c`
SELECT id,
       SUM(CASE WHEN month = 'Jan' THEN revenue END) AS Jan_Revenue,
       SUM(CASE WHEN month = 'Feb' THEN revenue END) AS Feb_Revenue,
       SUM(CASE WHEN month = 'Mar' THEN revenue END) AS Mar_Revenue
FROM dept_rev
GROUP BY id
ORDER BY id;`, 3,
    `- GROUP BY makes one row per department; each \`SUM(CASE WHEN month = … THEN revenue END)\` picks only that month's revenue. With no ELSE, months without data stay **NULL** (use ELSE 0 if you want zeros).
- Department 1: 8000, 7000, 6000; department 2: 9000, NULL, NULL; department 3: NULL, 10000, NULL. (The full problem has 12 month columns.)`,
    `- GROUP BY har department ki ek row banata hai; har \`SUM(CASE WHEN month = … THEN revenue END)\` sirf us mahine ka revenue chunta hai. ELSE na hone se bina data wale mahine **NULL** rehte hain (zero chahiye to ELSE 0).
- Department 1: 8000, 7000, 6000; department 2: 9000, NULL, NULL; department 3: NULL, 10000, NULL. (Poore problem mein 12 mahine ke columns hain.)`),

  quiz(
    mcq('"Top 3 distinct salaries per department, ties included" uses…', '"Har department ki top 3 distinct salaries, ties samet" kya use karta hai?', ['DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) <= 3', 'ROW_NUMBER() <= 3', 'LIMIT 3', 'RANK() <= 3'], 0, 'ROW_NUMBER drops ties; RANK leaves gaps after ties.', 'ROW_NUMBER ties gira deta hai; RANK ties ke baad gap chhodta hai.'),
    mcq('In gaps-and-islands, what is constant inside one run of consecutive ids?', 'Gaps-and-islands mein lagataar ids ke ek daur mein kya sthir rehta hai?', [['id − ROW_NUMBER() OVER (ORDER BY id)', 'id − ROW_NUMBER() OVER (ORDER BY id)'], ['id + ROW_NUMBER()', 'id + ROW_NUMBER()'], ['LAG(id)', 'LAG(id)']], 0, 'Both grow by 1 per row inside a run.', 'Daur ke andar dono har row par 1 badhte hain.'),
    mcq('How do you return a category with 0 accounts?', '0 accounts wali category kaise lautayein?', [['List all categories first, then LEFT JOIN or sum per category', 'Pehle saari categories ki list, phir LEFT JOIN ya har category ka sum'], ['GROUP BY category', 'GROUP BY category'], ['HAVING COUNT(*) >= 0', 'HAVING COUNT(*) >= 0']], 0, 'GROUP BY can\'t invent groups that have no rows.', 'GROUP BY bina rows wale groups nahi bana sakta.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', S1795 + "SELECT product_id FROM products_wide WHERE store2 IS NOT NULL UNION ALL SELECT product_id FROM products_wide WHERE store3 IS NOT NULL;", 3, 'store2: 1 row, store3: 2 rows.', 'store2: 1 row, store3: 2 rows.'),
    valq('What does this return?', 'Ye kya lautata hai?', S1393 + "SELECT SUM(CASE WHEN operation = 'Sell' THEN price ELSE -price END) FROM stocks WHERE stock_name = 'TCS';", 8000, 'Sell 9000 − buy 1000.', 'Becha 9000 − khareeda 1000.'),
    mcq('Cancellation rate for trips by **unbanned** users only: where do you exclude banned users?', 'Sirf **unbanned** users ki trips ka cancellation rate: banned users kahan hataoge?', [['In WHERE/JOIN before computing the rate', 'Rate nikaalne se pehle WHERE/JOIN mein'], ['After dividing', 'Bhaag ke baad'], ['In ORDER BY', 'ORDER BY mein']], 0, 'Excluded rows must not be in numerator or denominator.', 'Hataayi rows na ansh mein hon na har mein.'),
    mcq('`AVG(action = \'confirmed\')` gives…', '`AVG(action = \'confirmed\')` kya deta hai?', [['The share of rows where action is confirmed', 'Jahan action confirmed hai un rows ka hissa'], ['An error', 'Error'], ['The count of confirmed rows', 'Confirmed rows ki ginti']], 0, 'true = 1, false = 0, so the average is a rate.', 'true = 1, false = 0, isliye average ek rate hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', S1907 + "SELECT COUNT(*) FROM accounts_s WHERE income > 50000;", 3, 'Three High-salary accounts.', 'Teen High-salary accounts.'),
  ),

  h('Practice: LeetCode-style problems', 'Practice: LeetCode-style problems'),
  lc(185, 'department-top-three-salaries', 'A **high earner** has one of the **top three distinct** salaries in their department. Report `department`, `employee`, `salary` of all high earners, ordered by department, salary descending, then employee.', '**High earner** wo hai jiski salary department ki **top teen distinct** salaries mein ho. Saare high earners ka `department`, `employee`, `salary`, department, salary ghatte kram, phir employee se sorted.', S185, c`WITH r AS (SELECT e.name, e.salary, e.department_id, DENSE_RANK() OVER (PARTITION BY e.department_id ORDER BY e.salary DESC) AS rk FROM employee e) SELECT d.name AS department, r.name AS employee, r.salary FROM r JOIN department d ON d.id = r.department_id WHERE r.rk <= 3 ORDER BY department, r.salary DESC, employee;`),
  lc(262, 'trips-and-users', 'Cancellation rate per day from **2026-10-01 to 2026-10-03**, counting only trips where **both** client and driver are **not banned**. Rate = cancelled (by driver or client) ÷ total, rounded to 2: `day`, `cancellation_rate`.', '**2026-10-01 se 2026-10-03** tak har din ka cancellation rate, sirf wo trips jinme client aur driver **dono banned nahi**. Rate = cancelled (driver ya client ne) ÷ kul, 2 tak round: `day`, `cancellation_rate`.', S262, c`SELECT t.request_at AS day, ROUND(1.0 * SUM(t.status <> 'completed') / COUNT(*), 2) AS cancellation_rate FROM trips t JOIN users_t c ON c.users_id = t.client_id AND c.banned = 'No' JOIN users_t d ON d.users_id = t.driver_id AND d.banned = 'No' WHERE t.request_at BETWEEN '2026-10-01' AND '2026-10-03' GROUP BY t.request_at;`),
  lc(601, 'human-traffic-of-stadium', 'Report the rows that belong to a run of **three or more consecutive ids** where every row has **people ≥ 100**: `id`, `visit_date`, `people` ordered by visit_date.', 'Wo rows jo **teen ya zyada lagataar ids** ke aise daur ka hissa hain jisme har row mein **people ≥ 100** ho: `id`, `visit_date`, `people` visit_date se sorted.', S601, c`WITH busy AS (SELECT *, id - ROW_NUMBER() OVER (ORDER BY id) AS grp FROM stadium WHERE people >= 100) SELECT id, visit_date, people FROM busy WHERE grp IN (SELECT grp FROM busy GROUP BY grp HAVING COUNT(*) >= 3) ORDER BY visit_date;`, ['Among the busy rows, id − ROW_NUMBER() is the same for one run.', 'Busy rows mein ek daur ke liye id − ROW_NUMBER() same hota hai.']),
  lc(1341, 'movie-rating', 'Return two rows in one column `results`: first the **user who rated the most movies** (ties → alphabetically smaller name), then the **movie with the highest average rating in February 2026** (ties → alphabetically smaller title).', 'Ek column `results` mein do rows: pehle **sabse zyada movies rate karne wala user** (barabari → alphabetically chhota naam), phir **February 2026 mein sabse zyada average rating wali movie** (barabari → alphabetically chhota title).', S1341, c`SELECT * FROM (SELECT u.name AS results FROM movie_rating r JOIN users_r u ON u.user_id = r.user_id GROUP BY u.user_id, u.name ORDER BY COUNT(*) DESC, u.name LIMIT 1) UNION ALL SELECT * FROM (SELECT m.title FROM movie_rating r JOIN movies m ON m.movie_id = r.movie_id WHERE r.created_at >= '2026-02-01' AND r.created_at < '2026-03-01' GROUP BY m.movie_id, m.title ORDER BY AVG(r.rating) DESC, m.title LIMIT 1);`),
  lc(1393, 'capital-gainloss', 'Each Buy is followed by a Sell. Report each stock\'s total **capital gain or loss** (sum of sells − sum of buys): `stock_name`, `capital_gain_loss`.', 'Har Buy ke baad Sell aata hai. Har stock ka kul **capital gain ya loss** (sells ka jod − buys ka jod): `stock_name`, `capital_gain_loss`.', S1393, c`SELECT stock_name, SUM(CASE WHEN operation = 'Sell' THEN price ELSE -price END) AS capital_gain_loss FROM stocks GROUP BY stock_name;`),
  lc(1661, 'average-time-of-process-per-machine', 'Each process has a start and an end timestamp. Report each machine\'s **average processing time** (end − start) rounded to 3 decimals: `machine_id`, `processing_time`.', 'Har process ka start aur end timestamp hai. Har machine ka **average processing time** (end − start) 3 decimal tak round: `machine_id`, `processing_time`.', S1661, c`SELECT s.machine_id, ROUND(AVG(e.ts - s.ts), 3) AS processing_time FROM machine_log s JOIN machine_log e ON e.machine_id = s.machine_id AND e.process_id = s.process_id AND e.activity_type = 'end' WHERE s.activity_type = 'start' GROUP BY s.machine_id;`),
  lc(1731, 'the-number-of-employees-which-report-to-each-employee', 'For each manager (someone with at least one direct report), show how many report to them and their reports\' **average age rounded to the nearest integer**: `employee_id`, `name`, `reports_count`, `average_age` ordered by employee_id.', 'Har manager (kam se kam ek seedha report wala) ke liye kitne log unhe report karte hain aur un reports ki **average age nazdeeki integer tak round**: `employee_id`, `name`, `reports_count`, `average_age` employee_id se sorted.', S1731, c`SELECT m.employee_id, m.name, COUNT(*) AS reports_count, CAST(ROUND(AVG(e.age)) AS INTEGER) AS average_age FROM emp_r e JOIN emp_r m ON m.employee_id = e.reports_to GROUP BY m.employee_id, m.name ORDER BY m.employee_id;`),
  lc(1789, 'primary-department-for-each-employee', 'Report each employee\'s **primary department**: the one flagged \'Y\', or their only department if they belong to just one: `employee_id`, `department_id`.', 'Har employee ka **primary department**: \'Y\' flag wala, ya agar wo sirf ek mein hain to wahi: `employee_id`, `department_id`.', S1789, c`SELECT employee_id, department_id FROM emp_dept WHERE primary_flag = 'Y' OR employee_id IN (SELECT employee_id FROM emp_dept GROUP BY employee_id HAVING COUNT(*) = 1);`),
  lc(1907, 'count-salary-categories', 'Count accounts per income category: \'Low Salary\' (< 20000), \'Average Salary\' (20000–50000) and \'High Salary\' (> 50000). **Every category must appear**, even with 0: `category`, `accounts_count`.', 'Har income category mein accounts gino: \'Low Salary\' (< 20000), \'Average Salary\' (20000–50000) aur \'High Salary\' (> 50000). **Har category dikhni chahiye**, 0 ke saath bhi: `category`, `accounts_count`.', S1907, c`SELECT 'Low Salary' AS category, SUM(income < 20000) AS accounts_count FROM accounts_s UNION ALL SELECT 'Average Salary', SUM(income BETWEEN 20000 AND 50000) FROM accounts_s UNION ALL SELECT 'High Salary', SUM(income > 50000) FROM accounts_s;`),
  lc(1934, 'confirmation-rate', 'A user\'s **confirmation rate** = confirmed messages ÷ all confirmation messages (0 if they requested none), rounded to 2. Report it for **every signed-up user**: `user_id`, `confirmation_rate`.', 'User ka **confirmation rate** = confirmed messages ÷ saare confirmation messages (koi na maanga ho to 0), 2 tak round. **Har signed-up user** ke liye: `user_id`, `confirmation_rate`.', S1934, c`SELECT s.user_id, ROUND(COALESCE(AVG(c.action = 'confirmed'), 0), 2) AS confirmation_rate FROM signups s LEFT JOIN confirmations c ON c.user_id = s.user_id GROUP BY s.user_id;`),
  lc(1978, 'employees-whose-manager-left-the-company', 'Find employees earning **less than 30000** whose **manager has left** (their manager_id no longer exists in the table). Return `employee_id` ordered.', '**30000 se kam** kamane wale wo employees jinka **manager company chhod chuka** (unka manager_id table mein ab nahi). `employee_id` sorted lautao.', S1978, c`SELECT employee_id FROM emp_left WHERE salary < 30000 AND manager_id IS NOT NULL AND manager_id NOT IN (SELECT employee_id FROM emp_left) ORDER BY employee_id;`),
  lc(1587, 'bank-account-summary-ii', 'Report the `name` and `balance` of users whose balance (sum of all their transactions) is **more than 10000**.', 'Jinka balance (unki saari transactions ka jod) **10000 se zyada** hai un users ka `name` aur `balance`.', S1587, c`SELECT u.name, SUM(t.amount) AS balance FROM bank_users u JOIN bank_txn t ON t.account = u.account GROUP BY u.account, u.name HAVING SUM(t.amount) > 10000;`),
  lc(1693, 'daily-leads-and-partners', 'For each `date_id` and `make_name`, count the **distinct** leads and partners: `date_id`, `make_name`, `unique_leads`, `unique_partners`.', 'Har `date_id` aur `make_name` ke liye **distinct** leads aur partners gino: `date_id`, `make_name`, `unique_leads`, `unique_partners`.', S1693, c`SELECT date_id, make_name, COUNT(DISTINCT lead_id) AS unique_leads, COUNT(DISTINCT partner_id) AS unique_partners FROM daily_sales GROUP BY date_id, make_name;`),
  lc(1741, 'find-total-time-spent-by-each-employee', 'An employee can enter and leave several times a day. Report the **total minutes** each employee spent in the office each day: `day`, `emp_id`, `total_time`.', 'Employee din mein kai baar aa-ja sakta hai. Har employee ne har din office mein kul kitne **minute** bitaaye: `day`, `emp_id`, `total_time`.', S1741, c`SELECT event_day AS day, emp_id, SUM(out_time - in_time) AS total_time FROM emp_time GROUP BY event_day, emp_id;`),
  lc(1890, 'the-latest-login-in-2020', 'Report each user\'s **latest login in 2025** (skip users who didn\'t log in during 2025): `user_id`, `last_stamp`.', 'Har user ki **2025 ki aakhri login** (2025 mein login na karne wale users chhodo): `user_id`, `last_stamp`.', S1890, c`SELECT user_id, MAX(time_stamp) AS last_stamp FROM logins_ts WHERE time_stamp >= '2025-01-01' AND time_stamp < '2026-01-01' GROUP BY user_id;`),
  lc(1965, 'employees-with-missing-information', 'Report the ids of employees whose **name or salary is missing** (they appear in only one of the two tables), ordered by id: `employee_id`.', 'Jinka **naam ya salary gayab** hai (sirf ek table mein hain) un employees ki ids, id se sorted: `employee_id`.', S1965, c`SELECT employee_id FROM emp_names WHERE employee_id NOT IN (SELECT employee_id FROM emp_salaries) UNION SELECT employee_id FROM emp_salaries WHERE employee_id NOT IN (SELECT employee_id FROM emp_names) ORDER BY employee_id;`),
);
