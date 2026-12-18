// SQL › Practice › LeetCode-style SQL problems, set 2 (medium). Problems are described in our own words with our own data.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

const link = (n, slug) => `[LeetCode ${n}](https://leetcode.com/problems/${slug}/)`;
const lc = (n, slug, en, hi, setup, sol, hint) => task(`${link(n, slug)}: ${en}`, `${link(n, slug)}: ${hi}`, setup + sol, setup, hint);

const S1484 = c`CREATE TABLE activities (sell_date TEXT, product TEXT);
INSERT INTO activities VALUES ('2026-05-30', 'Headphone'), ('2026-06-01', 'Pencil'), ('2026-06-02', 'Mask'), ('2026-05-30', 'Basketball'),
  ('2026-06-01', 'Bible'), ('2026-06-02', 'Mask'), ('2026-05-30', 'T-Shirt');
`;
const S1633 = c`CREATE TABLE contest_users (user_id INTEGER PRIMARY KEY, user_name TEXT);
CREATE TABLE register (contest_id INTEGER, user_id INTEGER);
INSERT INTO contest_users VALUES (6, 'Aleena'), (2, 'Ali'), (7, 'Arnav');
INSERT INTO register VALUES (215, 6), (209, 2), (208, 2), (210, 6), (208, 6), (209, 7), (209, 6), (215, 7), (208, 7), (210, 2), (207, 2), (210, 7);
`;
const S176 = c`CREATE TABLE emp_sal (id INTEGER PRIMARY KEY, salary INTEGER);
INSERT INTO emp_sal VALUES (1, 100), (2, 200), (3, 300), (4, 300), (5, 150);
`;
const S178 = c`CREATE TABLE scores (id INTEGER PRIMARY KEY, score REAL);
INSERT INTO scores VALUES (1, 3.50), (2, 3.65), (3, 4.00), (4, 3.85), (5, 4.00), (6, 3.65);
`;
const S180 = c`CREATE TABLE num_logs (id INTEGER PRIMARY KEY, num INTEGER);
INSERT INTO num_logs VALUES (1, 1), (2, 1), (3, 1), (4, 2), (5, 1), (6, 2), (7, 2), (8, 2);
`;
const S184 = c`CREATE TABLE department (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE employee (id INTEGER PRIMARY KEY, name TEXT, salary INTEGER, department_id INTEGER);
INSERT INTO department VALUES (1, 'IT'), (2, 'Sales');
INSERT INTO employee VALUES (1, 'Jaya', 70000, 1), (2, 'Hari', 90000, 1), (3, 'Sam', 80000, 2), (4, 'Maya', 60000, 2), (5, 'Juhi', 90000, 1), (6, 'Rina', 80000, 2);
`;
const S550 = c`CREATE TABLE activity (player_id INTEGER, device_id INTEGER, event_date TEXT, games_played INTEGER);
INSERT INTO activity VALUES (1, 2, '2026-03-01', 5), (1, 2, '2026-03-02', 6), (2, 3, '2026-06-25', 1), (3, 1, '2026-03-02', 0), (3, 4, '2026-07-03', 5);
`;
const S570 = c`CREATE TABLE emp_mgr (id INTEGER PRIMARY KEY, name TEXT, department TEXT, manager_id INTEGER);
INSERT INTO emp_mgr VALUES (101, 'Jagdish', 'A', NULL), (102, 'Dinesh', 'A', 101), (103, 'Jaya', 'A', 101), (104, 'Amrita', 'A', 101),
  (105, 'Anil', 'A', 101), (106, 'Rohan', 'B', 101), (107, 'Sunil', 'B', 106), (108, 'Tina', 'B', 106);
`;
const S585 = c`CREATE TABLE insurance (pid INTEGER PRIMARY KEY, tiv_2015 REAL, tiv_2016 REAL, lat REAL, lon REAL);
INSERT INTO insurance VALUES (1, 10, 5, 10, 10), (2, 20, 20, 20, 20), (3, 10, 30, 20, 20), (4, 10, 40, 40, 40);
`;
const S602 = c`CREATE TABLE request_accepted (requester_id INTEGER, accepter_id INTEGER, accept_date TEXT);
INSERT INTO request_accepted VALUES (1, 2, '2026-06-03'), (1, 3, '2026-06-08'), (2, 3, '2026-06-08'), (3, 4, '2026-06-09');
`;
const S608 = c`CREATE TABLE tree (id INTEGER PRIMARY KEY, p_id INTEGER);
INSERT INTO tree VALUES (1, NULL), (2, 1), (3, 1), (4, 2), (5, 2);
`;
const S626 = c`CREATE TABLE seat (id INTEGER PRIMARY KEY, student TEXT);
INSERT INTO seat VALUES (1, 'Abhay'), (2, 'Diya'), (3, 'Ekta'), (4, 'Gaurav'), (5, 'Jasmine');
`;
const S1045 = c`CREATE TABLE cust_prod (customer_id INTEGER, product_key INTEGER);
CREATE TABLE product_keys (product_key INTEGER PRIMARY KEY);
INSERT INTO cust_prod VALUES (1, 5), (2, 6), (3, 5), (3, 6), (1, 6);
INSERT INTO product_keys VALUES (5), (6);
`;
const S1070 = c`CREATE TABLE phone_sales (sale_id INTEGER, product_id INTEGER, year INTEGER, quantity INTEGER, price INTEGER);
INSERT INTO phone_sales VALUES (1, 100, 2024, 10, 15000), (2, 100, 2025, 12, 15000), (7, 200, 2025, 15, 22000), (8, 200, 2025, 5, 21000), (9, 200, 2026, 9, 20000);
`;
const S1084 = c`CREATE TABLE catalog (product_id INTEGER PRIMARY KEY, product_name TEXT, unit_price INTEGER);
CREATE TABLE catalog_sales (seller_id INTEGER, product_id INTEGER, buyer_id INTEGER, sale_date TEXT, quantity INTEGER, price INTEGER);
INSERT INTO catalog VALUES (1, 'S8', 1000), (2, 'G4', 800), (3, 'iPhone', 1400);
INSERT INTO catalog_sales VALUES (1, 1, 1, '2026-01-21', 2, 2000), (1, 2, 2, '2026-02-17', 1, 800), (2, 2, 3, '2026-06-02', 1, 800), (3, 3, 4, '2026-05-13', 2, 2800);
`;
const S1141 = c`CREATE TABLE user_activity (user_id INTEGER, session_id INTEGER, activity_date TEXT, activity_type TEXT);
INSERT INTO user_activity VALUES (1, 1, '2026-07-20', 'open_session'), (1, 1, '2026-07-20', 'scroll_down'), (1, 1, '2026-07-20', 'end_session'),
  (2, 4, '2026-07-20', 'open_session'), (2, 4, '2026-07-21', 'send_message'), (2, 4, '2026-07-21', 'end_session'),
  (3, 2, '2026-07-21', 'open_session'), (3, 2, '2026-07-21', 'send_message'), (3, 2, '2026-07-21', 'end_session'),
  (4, 3, '2026-06-25', 'open_session'), (4, 3, '2026-06-25', 'end_session');
`;
const S1158 = c`CREATE TABLE users_m (user_id INTEGER PRIMARY KEY, join_date TEXT, favorite_brand TEXT);
CREATE TABLE orders_m (order_id INTEGER PRIMARY KEY, order_date TEXT, item_id INTEGER, buyer_id INTEGER, seller_id INTEGER);
INSERT INTO users_m VALUES (1, '2025-01-01', 'Lenovo'), (2, '2025-02-09', 'Samsung'), (3, '2025-01-19', 'LG'), (4, '2025-05-21', 'HP');
INSERT INTO orders_m VALUES (1, '2026-08-01', 4, 1, 2), (2, '2025-08-02', 2, 1, 3), (3, '2026-08-03', 3, 2, 3), (4, '2025-08-04', 1, 4, 2),
  (5, '2025-08-04', 1, 3, 4), (6, '2026-08-05', 2, 2, 4);
`;
const S1164 = c`CREATE TABLE price_changes (product_id INTEGER, new_price INTEGER, change_date TEXT);
INSERT INTO price_changes VALUES (1, 20, '2026-08-14'), (2, 50, '2026-08-14'), (1, 30, '2026-08-15'), (1, 35, '2026-08-16'), (2, 65, '2026-08-17'), (3, 20, '2026-08-18');
`;
const S1174 = c`CREATE TABLE delivery (delivery_id INTEGER PRIMARY KEY, customer_id INTEGER, order_date TEXT, customer_pref_delivery_date TEXT);
INSERT INTO delivery VALUES (1, 1, '2026-08-01', '2026-08-02'), (2, 2, '2026-08-02', '2026-08-02'), (3, 1, '2026-08-11', '2026-08-12'),
  (4, 3, '2026-08-24', '2026-08-24'), (5, 3, '2026-08-21', '2026-08-22'), (6, 2, '2026-08-11', '2026-08-13'), (7, 4, '2026-08-09', '2026-08-09');
`;
const S1193 = c`CREATE TABLE txn_m (id INTEGER PRIMARY KEY, country TEXT, state TEXT, amount INTEGER, trans_date TEXT);
INSERT INTO txn_m VALUES (121, 'IN', 'approved', 1000, '2026-11-18'), (122, 'IN', 'declined', 2000, '2026-11-19'),
  (123, 'US', 'approved', 2000, '2026-12-01'), (124, 'US', 'approved', 2000, '2026-12-07');
`;
const S1204 = c`CREATE TABLE bus_queue (person_id INTEGER PRIMARY KEY, person_name TEXT, weight INTEGER, turn INTEGER);
INSERT INTO bus_queue VALUES (5, 'Aditi', 250, 1), (4, 'Bhuvan', 175, 5), (3, 'Ajay', 350, 2), (6, 'Jaspreet', 400, 3), (1, 'Vinod', 500, 6), (2, 'Meera', 200, 4);
`;
const S1211 = c`CREATE TABLE queries (query_name TEXT, result TEXT, position INTEGER, rating INTEGER);
INSERT INTO queries VALUES ('Dog', 'Golden Retriever', 1, 5), ('Dog', 'German Shepherd', 2, 5), ('Dog', 'Mule', 200, 1),
  ('Cat', 'Shirazi', 5, 2), ('Cat', 'Siamese', 3, 3), ('Cat', 'Sphynx', 7, 4);
`;
const S1251 = c`CREATE TABLE prices (product_id INTEGER, start_date TEXT, end_date TEXT, price INTEGER);
CREATE TABLE units_sold (product_id INTEGER, purchase_date TEXT, units INTEGER);
INSERT INTO prices VALUES (1, '2026-02-17', '2026-02-28', 5), (1, '2026-03-01', '2026-03-22', 20), (2, '2026-02-01', '2026-02-20', 15),
  (2, '2026-02-21', '2026-03-31', 30), (3, '2026-02-21', '2026-03-31', 30);
INSERT INTO units_sold VALUES (1, '2026-02-25', 100), (1, '2026-03-01', 15), (2, '2026-02-10', 200), (2, '2026-03-22', 30);
`;
const S1280 = c`CREATE TABLE pupils (student_id INTEGER PRIMARY KEY, student_name TEXT);
CREATE TABLE subjects (subject_name TEXT);
CREATE TABLE examinations (student_id INTEGER, subject_name TEXT);
INSERT INTO pupils VALUES (1, 'Aanya'), (2, 'Bhavesh'), (13, 'Jeet'), (6, 'Alisha');
INSERT INTO subjects VALUES ('Math'), ('Physics'), ('Programming');
INSERT INTO examinations VALUES (1, 'Math'), (1, 'Physics'), (1, 'Programming'), (2, 'Programming'), (1, 'Physics'), (1, 'Math'),
  (13, 'Math'), (13, 'Programming'), (13, 'Physics'), (2, 'Math'), (1, 'Math');
`;
const S1321 = c`CREATE TABLE customer_visits (customer_id INTEGER, name TEXT, visited_on TEXT, amount INTEGER);
INSERT INTO customer_visits VALUES (1, 'Jai', '2026-01-01', 100), (2, 'Diya', '2026-01-02', 110), (3, 'Jaya', '2026-01-03', 120),
  (4, 'Kabir', '2026-01-04', 130), (5, 'Vinay', '2026-01-05', 110), (6, 'Esha', '2026-01-06', 140), (7, 'Anu', '2026-01-07', 150),
  (8, 'Mira', '2026-01-08', 80), (9, 'Jas', '2026-01-09', 110), (1, 'Jai', '2026-01-10', 130), (3, 'Jaya', '2026-01-10', 150);
`;
const S1327 = c`CREATE TABLE product_names (product_id INTEGER PRIMARY KEY, product_name TEXT, product_category TEXT);
CREATE TABLE product_orders (product_id INTEGER, order_date TEXT, unit INTEGER);
INSERT INTO product_names VALUES (1, 'Interview Handbook', 'Book'), (2, 'Jewels of Stringology', 'Book'), (3, 'HP', 'Laptop'), (4, 'Lenovo', 'Laptop'), (5, 'CodeSeekho Kit', 'T-shirt');
INSERT INTO product_orders VALUES (1, '2026-02-05', 60), (1, '2026-02-10', 70), (2, '2026-01-18', 30), (2, '2026-02-11', 80), (3, '2026-02-17', 2),
  (3, '2026-02-24', 3), (4, '2026-03-01', 20), (4, '2026-03-04', 30), (4, '2026-03-04', 60), (5, '2026-02-25', 50), (5, '2026-02-27', 50), (5, '2026-03-01', 50);
`;

export default lesson('leetcode-sql-2', 'LeetCode-style SQL problems: set 2 (medium)', 'LeetCode-style SQL problems: set 2 (medium)',
  p(`Medium problems combine two or three ideas: a window function **plus** a filter, a "first event per user" **plus** a join, a calendar condition **plus** an aggregate. The patterns that appear again and again:

- **N-th highest / top per group** → \`DENSE_RANK()\` (ties share a rank) or \`DISTINCT … LIMIT 1 OFFSET n-1\`.
- **First / last event per entity** → \`MIN(date)\` per group, or \`ROW_NUMBER() OVER (PARTITION BY … ORDER BY …) = 1\`.
- **Consecutive rows** → \`LAG\`/\`LEAD\` or a self join on id/date ± 1.
- **Running totals and moving windows** → \`SUM() OVER (ORDER BY … ROWS BETWEEN …)\`.
- **Ratios and percentages** → \`AVG(condition)\` or \`100.0 * SUM(condition) / COUNT(*)\`, rounded.
- **"All of" questions** (bought every product) → \`COUNT(DISTINCT x) = (SELECT COUNT(*) FROM …)\`.
- **Value as of a date** → latest change on or before the date, with a default when there is none.`,
    `Medium problems do ya teen ideas jodte hain: window function **plus** filter, "har user ka pehla event" **plus** join, calendar shart **plus** aggregate. Baar-baar aane wale patterns:

- **N-th highest / har group ka top** → \`DENSE_RANK()\` (ties ek rank baantti hain) ya \`DISTINCT … LIMIT 1 OFFSET n-1\`.
- **Har entity ka pehla / aakhri event** → har group ka \`MIN(date)\`, ya \`ROW_NUMBER() OVER (PARTITION BY … ORDER BY …) = 1\`.
- **Lagataar rows** → \`LAG\`/\`LEAD\` ya id/date ± 1 par self join.
- **Running totals aur moving windows** → \`SUM() OVER (ORDER BY … ROWS BETWEEN …)\`.
- **Ratios aur percentages** → \`AVG(condition)\` ya \`100.0 * SUM(condition) / COUNT(*)\`, rounded.
- **"Sab" wale sawaal** (har product khareeda) → \`COUNT(DISTINCT x) = (SELECT COUNT(*) FROM …)\`.
- **Kisi date tak ki value** → date tak ya pehle ka aakhri badlaav, na ho to default.`),

  h('Solved example 1: aggregate a list per group', 'Hal kiya example 1: har group ki list'),
  p(`${link(1484, 'group-sold-products-by-the-date')}: for each date, how many **different** products were sold, and their names as one comma-separated, alphabetically sorted string? Ordered by date.`,
    `${link(1484, 'group-sold-products-by-the-date')}: har date par kitne **alag** products bike, aur unke naam ek comma se alag, alphabetically sorted string mein? Date se sorted.`),
  ex('COUNT(DISTINCT) and an ordered GROUP_CONCAT', 'COUNT(DISTINCT) aur ordered GROUP_CONCAT', S1484 + c`
SELECT sell_date,
       COUNT(DISTINCT product) AS num_sold,
       group_concat(DISTINCT product ORDER BY product) AS products
FROM activities
GROUP BY sell_date
ORDER BY sell_date;`, 3,
    `- 2 June sold "Mask" twice, so both the count and the list need **DISTINCT**: 1 product, "Mask".
- \`group_concat(DISTINCT x ORDER BY x)\` builds "Basketball,Headphone,T-Shirt" for 30 May (SQLite 3.44+; MySQL \`GROUP_CONCAT(DISTINCT x ORDER BY x SEPARATOR ',')\`; PostgreSQL \`string_agg(DISTINCT x, ',' ORDER BY x)\`).`,
    `- 2 June ko "Mask" do baar bika, isliye count aur list dono ko **DISTINCT** chahiye: 1 product, "Mask".
- \`group_concat(DISTINCT x ORDER BY x)\` 30 May ke liye "Basketball,Headphone,T-Shirt" banata hai (SQLite 3.44+; MySQL \`GROUP_CONCAT(DISTINCT x ORDER BY x SEPARATOR ',')\`; PostgreSQL \`string_agg(DISTINCT x, ',' ORDER BY x)\`).`),
  h('Solved example 2: a percentage of all users', 'Hal kiya example 2: saare users ka pratishat'),
  p(`${link(1633, 'percentage-of-users-attended-a-contest')}: for each contest, what percentage of **all registered users** took part (rounded to 2 decimals)? Order by percentage descending, then contest id ascending.`,
    `${link(1633, 'percentage-of-users-attended-a-contest')}: har contest mein **saare registered users** ka kitna pratishat shaamil hua (2 decimal tak round)? Pratishat ghatte kram mein, phir contest id badhte kram mein.`),
  ex('Divide by a scalar subquery', 'Scalar subquery se bhaag', S1633 + c`
SELECT contest_id,
       ROUND(100.0 * COUNT(DISTINCT user_id) / (SELECT COUNT(*) FROM contest_users), 2) AS percentage
FROM register
GROUP BY contest_id
ORDER BY percentage DESC, contest_id;`, 5,
    `- The denominator is the number of **all** users (3), not the users of that contest, so it comes from a scalar subquery.
- \`100.0\` forces decimal division (100 / 3 would be 33 in integer maths). Contests 208, 209 and 210 had all 3 users → 100.0; 215 had 2 → 66.67; 207 had 1 → 33.33.`,
    `- Bhaajak **saare** users ki ginti (3) hai, us contest ke users nahi, isliye scalar subquery se aata hai.
- \`100.0\` decimal bhaag karwata hai (integer ganit mein 100 / 3 = 33). Contests 208, 209 aur 210 mein teeno users the → 100.0; 215 mein 2 → 66.67; 207 mein 1 → 33.33.`),

  quiz(
    mcq('For "second highest salary" with duplicates 300, 300, 200, which is right?', 'Duplicates 300, 300, 200 ke saath "doosri sabse badi salary" ke liye sahi kya?', [['DISTINCT salary … LIMIT 1 OFFSET 1 → 200', 'DISTINCT salary … LIMIT 1 OFFSET 1 → 200'], ['ORDER BY salary DESC LIMIT 1 OFFSET 1 → 300', 'ORDER BY salary DESC LIMIT 1 OFFSET 1 → 300']], 0, 'Without DISTINCT the second row is the same 300.', 'DISTINCT ke bina doosri row wahi 300 hai.'),
    mcq('Ranking 4.00, 4.00, 3.85 as 1, 1, 2 needs…', '4.00, 4.00, 3.85 ko 1, 1, 2 rank karne ke liye…', ['DENSE_RANK', 'RANK', 'ROW_NUMBER'], 0, 'RANK would give 1, 1, 3.', 'RANK 1, 1, 3 deta.'),
    mcq('"Customers who bought every product" compares…', '"Har product khareedne wale customers" kya milata hai?', [['COUNT(DISTINCT product) per customer with the total number of products', 'Har customer ka COUNT(DISTINCT product) kul products ki ginti se'], ['SUM(price)', 'SUM(price)'], ['MAX(product)', 'MAX(product)']], 0, 'A relational-division pattern.', 'Relational-division pattern.'),
    mcq('Which finds a tree node\'s type safely when p_id has NULLs?', 'p_id mein NULLs hon to tree node ka type safely kya dhoondhta hai?', [["id IN (SELECT p_id FROM tree WHERE p_id IS NOT NULL)", "id IN (SELECT p_id FROM tree WHERE p_id IS NOT NULL)"], ['id NOT IN (SELECT p_id FROM tree)', 'id NOT IN (SELECT p_id FROM tree)']], 0, 'NOT IN with a NULL in the list returns no rows.', 'List mein NULL ho to NOT IN koi row nahi lautata.'),
    valq('What does this return?', 'Ye kya lautata hai?', S176 + 'SELECT DISTINCT salary FROM emp_sal ORDER BY salary DESC LIMIT 1 OFFSET 1;', 200, 'Distinct salaries: 300, 200, 150, 100.', 'Distinct salaries: 300, 200, 150, 100.'),
    valq('What does this return?', 'Ye kya lautata hai?', S1174 + 'SELECT COUNT(DISTINCT customer_id) FROM delivery;', 4, 'Four customers.', 'Chaar customers.'),
    mcq('A 7-day moving sum over daily totals uses…', 'Daily totals par 7-din ka moving sum kya use karta hai?', [['SUM(x) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)', 'SUM(x) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)'], ['GROUP BY week', 'GROUP BY week'], ['LAG(x, 7)', 'LAG(x, 7)']], 0, 'Current row plus 6 before it = 7 rows.', 'Current row plus pichhli 6 = 7 rows.'),
    mcq('Why compute daily totals before a moving window?', 'Moving window se pehle daily totals kyun nikaalein?', [['A day can have several rows; the window must count days, not rows', 'Ek din ki kai rows ho sakti hain; window ko din ginne hain, rows nahi'], ['It is faster only', 'Sirf tez hai'], ['Windows need GROUP BY', 'Windows ko GROUP BY chahiye']], 0, '10 Jan has two visits.', '10 Jan ki do visits hain.'),
  ),

  h('Practice: LeetCode-style problems', 'Practice: LeetCode-style problems'),
  lc(176, 'second-highest-salary', 'Report the **second highest distinct** salary as `second_highest_salary`. If there is none, the result must be a single NULL.', '**Doosri sabse badi distinct** salary `second_highest_salary` ki tarah. Na ho to result ek NULL hona chahiye.', S176, c`SELECT (SELECT DISTINCT salary FROM emp_sal ORDER BY salary DESC LIMIT 1 OFFSET 1) AS second_highest_salary;`, ['Wrapping the query in SELECT ( … ) turns "no row" into NULL.', 'Query ko SELECT ( … ) mein lapetne se "koi row nahi" NULL ban jaata hai.']),
  lc(177, 'nth-highest-salary', 'Report the **N-th highest distinct** salary for **N = 3** (put N in a `params` CTE) as `nth_highest`.', '**N = 3** ke liye **N-th sabse badi distinct** salary (N ko `params` CTE mein rakho) `nth_highest` ki tarah.', S176, c`WITH params AS (SELECT 3 AS n) SELECT (SELECT salary FROM (SELECT DISTINCT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS r FROM emp_sal) WHERE r = (SELECT n FROM params)) AS nth_highest;`),
  lc(178, 'rank-scores', 'Rank the scores from highest to lowest; equal scores share a rank and the next rank has **no gap**. Return `score`, `rank` ordered by score descending.', 'Scores ko sabse zyada se kam tak rank karo; barabar scores ek rank baantte hain aur agla rank **bina gap**. `score`, `rank` score ghatte kram mein.', S178, c`SELECT score, DENSE_RANK() OVER (ORDER BY score DESC) AS "rank" FROM scores ORDER BY score DESC;`),
  lc(180, 'consecutive-numbers', 'Find every number that appears **at least three times in a row** (consecutive ids). Return `consecutive_nums` without duplicates, ordered.', 'Har wo number jo **lagataar kam se kam teen baar** aata hai (lagataar ids). Bina duplicates `consecutive_nums` lautao, sorted.', S180, c`SELECT DISTINCT num AS consecutive_nums FROM (SELECT num, LAG(num) OVER (ORDER BY id) AS p1, LAG(num, 2) OVER (ORDER BY id) AS p2 FROM num_logs) WHERE num = p1 AND num = p2 ORDER BY consecutive_nums;`),
  lc(184, 'department-highest-salary', 'Find the employees with the **highest salary in each department** (ties: show all). Return `department`, `employee`, `salary`.', 'Har **department mein sabse zyada salary** wale employees (barabari: sab dikhao). `department`, `employee`, `salary` lautao.', S184, c`SELECT d.name AS department, e.name AS employee, e.salary FROM employee e JOIN department d ON d.id = e.department_id WHERE e.salary = (SELECT MAX(salary) FROM employee x WHERE x.department_id = e.department_id);`),
  lc(550, 'game-play-analysis-iv', 'What **fraction** of players logged in again on the **day right after their first login**? Round to 2 decimals as `fraction`.', 'Kitne **hisse** ke players ne **pehli login ke theek agle din** phir login kiya? 2 decimal tak round `fraction` ki tarah.', S550, c`WITH first AS (SELECT player_id, MIN(event_date) AS first_day FROM activity GROUP BY player_id) SELECT ROUND(1.0 * COUNT(a.player_id) / (SELECT COUNT(*) FROM first), 2) AS fraction FROM first f LEFT JOIN activity a ON a.player_id = f.player_id AND a.event_date = date(f.first_day, '+1 day');`),
  lc(570, 'managers-with-at-least-5-direct-reports', 'Find the `name`s of managers with **at least five direct reports**.', '**Kam se kam paanch seedhe reports** wale managers ke `name`.', S570, c`SELECT m.name FROM emp_mgr m JOIN emp_mgr e ON e.manager_id = m.id GROUP BY m.id, m.name HAVING COUNT(*) >= 5;`),
  lc(585, 'investments-in-2016', 'Sum `tiv_2016` (rounded to 2) for policyholders whose `tiv_2015` equals **at least one other** policyholder\'s, **and** whose (lat, lon) location is **not shared** with anyone. Column `tiv_2016`.', 'Un policyholders ka `tiv_2016` jodo (2 tak round) jinka `tiv_2015` **kam se kam ek aur** ke barabar hai, **aur** jinki (lat, lon) location **kisi se share nahi**. Column `tiv_2016`.', S585, c`SELECT ROUND(SUM(tiv_2016), 2) AS tiv_2016 FROM insurance i WHERE (SELECT COUNT(*) FROM insurance x WHERE x.tiv_2015 = i.tiv_2015) > 1 AND (SELECT COUNT(*) FROM insurance y WHERE y.lat = i.lat AND y.lon = i.lon) = 1;`),
  lc(602, 'friend-requests-ii-who-has-the-most-friends', 'Every accepted request makes two people friends. Find the person with the **most friends**: `id`, `num`.', 'Har accepted request do logon ko dost banati hai. **Sabse zyada dosto** wala insaan: `id`, `num`.', S602, c`SELECT id, COUNT(*) AS num FROM (SELECT requester_id AS id FROM request_accepted UNION ALL SELECT accepter_id FROM request_accepted) GROUP BY id ORDER BY num DESC LIMIT 1;`),
  lc(608, 'tree-node', 'Label each node \'Root\' (no parent), \'Inner\' (has a parent and children) or \'Leaf\' (no children): `id`, `type`.', 'Har node ko \'Root\' (parent nahi), \'Inner\' (parent aur bachche dono) ya \'Leaf\' (bachche nahi) kaho: `id`, `type`.', S608, c`SELECT id, CASE WHEN p_id IS NULL THEN 'Root' WHEN id IN (SELECT p_id FROM tree WHERE p_id IS NOT NULL) THEN 'Inner' ELSE 'Leaf' END AS type FROM tree;`),
  lc(626, 'exchange-seats', 'Swap the seats of every two neighbouring students (1↔2, 3↔4…); if the count is odd, the last stays. Return `id`, `student` ordered by id.', 'Har do padosi students ki seats badlo (1↔2, 3↔4…); ginti odd ho to aakhri wahi rahe. `id`, `student` id se sorted.', S626, c`SELECT CASE WHEN id % 2 = 1 AND id = (SELECT MAX(id) FROM seat) THEN id WHEN id % 2 = 1 THEN id + 1 ELSE id - 1 END AS id, student FROM seat ORDER BY id;`),
  lc(1045, 'customers-who-bought-all-products', 'Find the `customer_id`s of customers who bought **every** product in `product_keys`.', 'Jinhone `product_keys` ka **har** product khareeda un customers ki `customer_id`.', S1045, c`SELECT customer_id FROM cust_prod GROUP BY customer_id HAVING COUNT(DISTINCT product_key) = (SELECT COUNT(*) FROM product_keys);`),
  lc(1070, 'product-sales-analysis-iii', 'For each product find the **first year** it was sold and return every sale of that year: `product_id`, `first_year`, `quantity`, `price`.', 'Har product ka **pehla saal** jab wo bika, aur us saal ki har sale: `product_id`, `first_year`, `quantity`, `price`.', S1070, c`SELECT product_id, year AS first_year, quantity, price FROM phone_sales s WHERE year = (SELECT MIN(year) FROM phone_sales x WHERE x.product_id = s.product_id);`),
  lc(1084, 'sales-analysis-iii', 'Report products that were sold **only** in the first quarter of 2026 (1 Jan–31 Mar): `product_id`, `product_name`.', 'Jo products **sirf** 2026 ke pehle quarter (1 Jan–31 Mar) mein bike: `product_id`, `product_name`.', S1084, c`SELECT c.product_id, c.product_name FROM catalog c JOIN catalog_sales s ON s.product_id = c.product_id GROUP BY c.product_id, c.product_name HAVING MIN(s.sale_date) >= '2026-01-01' AND MAX(s.sale_date) <= '2026-03-31';`),
  lc(1141, 'user-activity-for-the-past-30-days-i', 'Daily active users for the **30 days ending 2026-07-27** (inclusive): `day`, `active_users`, only days with activity.', '**2026-07-27 par khatam 30 din** (shaamil) ke daily active users: `day`, `active_users`, sirf activity wale din.', S1141, c`SELECT activity_date AS day, COUNT(DISTINCT user_id) AS active_users FROM user_activity WHERE activity_date BETWEEN date('2026-07-27', '-29 days') AND '2026-07-27' GROUP BY activity_date;`),
  lc(1158, 'market-analysis-i', 'For every user, show `buyer_id`, `join_date` and the number of orders they **bought in 2026** as `orders_in_2026` (0 if none).', 'Har user ka `buyer_id`, `join_date` aur unke **2026 mein khareede** orders `orders_in_2026` (na hon to 0).', S1158, c`SELECT u.user_id AS buyer_id, u.join_date, COUNT(o.order_id) AS orders_in_2026 FROM users_m u LEFT JOIN orders_m o ON o.buyer_id = u.user_id AND o.order_date LIKE '2026%' GROUP BY u.user_id, u.join_date;`, ['Put the year condition in the ON clause, not WHERE, so users without 2026 orders stay.', 'Saal ki shart ON mein rakho, WHERE mein nahi, taaki bina 2026 orders wale users rahein.']),
  lc(1164, 'product-price-at-a-given-date', 'Every product starts at price **10**. Report each product\'s price **on 2026-08-16**: `product_id`, `price` ordered by product_id.', 'Har product ka shuruaati price **10** hai. Har product ka **2026-08-16 ko** price: `product_id`, `price` product_id se sorted.', S1164, c`SELECT p.product_id, COALESCE((SELECT new_price FROM price_changes c WHERE c.product_id = p.product_id AND c.change_date <= '2026-08-16' ORDER BY c.change_date DESC LIMIT 1), 10) AS price FROM (SELECT DISTINCT product_id FROM price_changes) p ORDER BY p.product_id;`),
  lc(1174, 'immediate-food-delivery-ii', 'An order is **immediate** if the preferred delivery date equals the order date. Considering only each customer\'s **first** order, what percentage is immediate (rounded to 2)? Column `immediate_percentage`.', 'Order **immediate** hai agar pasand ki delivery date order date ke barabar ho. Har customer ke sirf **pehle** order mein kitne pratishat immediate hain (2 tak round)? Column `immediate_percentage`.', S1174, c`SELECT ROUND(100.0 * SUM(order_date = customer_pref_delivery_date) / COUNT(*), 2) AS immediate_percentage FROM delivery d WHERE order_date = (SELECT MIN(order_date) FROM delivery x WHERE x.customer_id = d.customer_id);`),
  lc(1193, 'monthly-transactions-i', 'For each month and country: number of transactions, approved ones, total amount and approved amount: `month`, `country`, `trans_count`, `approved_count`, `trans_total_amount`, `approved_total_amount`.', 'Har mahine aur desh ke liye: transactions, approved wale, kul amount aur approved amount: `month`, `country`, `trans_count`, `approved_count`, `trans_total_amount`, `approved_total_amount`.', S1193, c`SELECT strftime('%Y-%m', trans_date) AS month, country, COUNT(*) AS trans_count, SUM(state = 'approved') AS approved_count, SUM(amount) AS trans_total_amount, SUM(CASE WHEN state = 'approved' THEN amount ELSE 0 END) AS approved_total_amount FROM txn_m GROUP BY month, country;`),
  lc(1204, 'last-person-to-fit-in-the-bus', 'People board in order of `turn`; the bus holds **1000 kg**. Report the `person_name` of the **last person who fits**.', 'Log `turn` ke kram mein chadhte hain; bus **1000 kg** le sakti hai. **Aakhri fit hone wale** ka `person_name`.', S1204, c`SELECT person_name FROM (SELECT person_name, turn, SUM(weight) OVER (ORDER BY turn) AS total FROM bus_queue) WHERE total <= 1000 ORDER BY turn DESC LIMIT 1;`),
  lc(1211, 'queries-quality-and-percentage', 'For each query name: `quality` = average of rating ÷ position, and `poor_query_percentage` = % of results with rating < 3, both rounded to 2. Return `query_name`, `quality`, `poor_query_percentage`.', 'Har query naam ke liye: `quality` = rating ÷ position ka average, aur `poor_query_percentage` = rating < 3 wale results ka %, dono 2 tak round. `query_name`, `quality`, `poor_query_percentage`.', S1211, c`SELECT query_name, ROUND(AVG(1.0 * rating / position), 2) AS quality, ROUND(100.0 * SUM(rating < 3) / COUNT(*), 2) AS poor_query_percentage FROM queries GROUP BY query_name;`),
  lc(1251, 'average-selling-price', 'Find each product\'s **average selling price** = total revenue ÷ total units, using the price valid on each purchase date; products with no sales get 0. Round to 2: `product_id`, `average_price`.', 'Har product ka **average selling price** = kul revenue ÷ kul units, har purchase date par valid price se; bina sales wale products ko 0. 2 tak round: `product_id`, `average_price`.', S1251, c`SELECT p.product_id, COALESCE(ROUND(1.0 * SUM(p.price * u.units) / SUM(u.units), 2), 0) AS average_price FROM prices p LEFT JOIN units_sold u ON u.product_id = p.product_id AND u.purchase_date BETWEEN p.start_date AND p.end_date GROUP BY p.product_id;`),
  lc(1280, 'students-and-examinations', 'For **every student and every subject**, how many times did the student attend that exam (0 if never)? Return `student_id`, `student_name`, `subject_name`, `attended_exams` ordered by student_id, subject_name.', '**Har student aur har subject** ke liye, student us exam mein kitni baar baitha (kabhi nahi to 0)? `student_id`, `student_name`, `subject_name`, `attended_exams` student_id, subject_name se sorted.', S1280, c`SELECT s.student_id, s.student_name, sub.subject_name, COUNT(e.student_id) AS attended_exams FROM pupils s CROSS JOIN subjects sub LEFT JOIN examinations e ON e.student_id = s.student_id AND e.subject_name = sub.subject_name GROUP BY s.student_id, s.student_name, sub.subject_name ORDER BY s.student_id, sub.subject_name;`),
  lc(1321, 'restaurant-growth', 'Using daily totals, report for each day **from the 7th day on** the total amount of the last 7 days (that day and 6 before) and its average rounded to 2: `visited_on`, `amount`, `average_amount`, ordered by visited_on.', 'Daily totals se, **7ve din se** har din ke liye pichhle 7 din (wo din aur 6 pehle) ka kul amount aur uska average 2 tak round: `visited_on`, `amount`, `average_amount`, visited_on se sorted.', S1321, c`WITH daily AS (SELECT visited_on, SUM(amount) AS amount FROM customer_visits GROUP BY visited_on), w AS (SELECT visited_on, SUM(amount) OVER (ORDER BY visited_on ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS amount, ROW_NUMBER() OVER (ORDER BY visited_on) AS rn FROM daily) SELECT visited_on, amount, ROUND(amount / 7.0, 2) AS average_amount FROM w WHERE rn >= 7 ORDER BY visited_on;`),
  lc(1327, 'list-the-products-ordered-in-a-period', 'Report the names of products with **at least 100 units** ordered in **February 2026**, with the amount: `product_name`, `unit`.', '**February 2026** mein **kam se kam 100 units** order hue products ke naam aur amount: `product_name`, `unit`.', S1327, c`SELECT n.product_name, SUM(o.unit) AS unit FROM product_orders o JOIN product_names n ON n.product_id = o.product_id WHERE o.order_date >= '2026-02-01' AND o.order_date < '2026-03-01' GROUP BY n.product_id, n.product_name HAVING SUM(o.unit) >= 100;`),
);
