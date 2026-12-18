// SQL › Practice › LeetCode-style SQL problems, set 1 (easy). Problems are described in our own words with our own data.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

const link = (n, slug) => `[LeetCode ${n}](https://leetcode.com/problems/${slug}/)`;
/** A LeetCode-style task: the starter creates the problem's tables; the learner writes the query below it. */
const lc = (n, slug, en, hi, setup, sol, hint) => task(`${link(n, slug)}: ${en}`, `${link(n, slug)}: ${hi}`, setup + sol, setup, hint);

const TRAVEL = c`CREATE TABLE riders (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE rides (id INTEGER PRIMARY KEY, user_id INTEGER, distance INTEGER);
INSERT INTO riders VALUES (1, 'Anil'), (2, 'Bela'), (3, 'Chirag'), (4, 'Dia'), (5, 'Esha');
INSERT INTO rides VALUES (1, 1, 120), (2, 2, 317), (3, 3, 222), (4, 1, 100), (5, 4, 7), (6, 3, 222), (7, 2, 13);
`;
const TEACH = c`CREATE TABLE teacher (teacher_id INTEGER, subject_id INTEGER, dept_id INTEGER);
INSERT INTO teacher VALUES (1, 2, 3), (1, 2, 4), (1, 3, 3), (2, 1, 1), (2, 2, 1), (2, 3, 1), (2, 4, 1);
`;

const S175 = c`CREATE TABLE person (person_id INTEGER PRIMARY KEY, last_name TEXT, first_name TEXT);
CREATE TABLE address (address_id INTEGER PRIMARY KEY, person_id INTEGER, city TEXT, state TEXT);
INSERT INTO person VALUES (1, 'Sharma', 'Aarav'), (2, 'Iyer', 'Ananya'), (3, 'Khan', 'Imran');
INSERT INTO address VALUES (1, 2, 'Chennai', 'Tamil Nadu'), (2, 3, 'Hyderabad', 'Telangana'), (3, 9, 'Pune', 'Maharashtra');
`;
const S181 = c`CREATE TABLE staff (id INTEGER PRIMARY KEY, name TEXT, salary INTEGER, manager_id INTEGER);
INSERT INTO staff VALUES (1, 'Rohit', 70000, 3), (2, 'Sana', 80000, 4), (3, 'Kiran', 60000, NULL), (4, 'Dev', 90000, NULL), (5, 'Isha', 95000, 4);
`;
const S182 = c`CREATE TABLE person_email (id INTEGER PRIMARY KEY, email TEXT);
INSERT INTO person_email VALUES (1, 'a@x.com'), (2, 'c@x.com'), (3, 'a@x.com'), (4, 'b@x.com'), (5, 'c@x.com'), (6, 'd@x.com');
`;
const S183 = c`CREATE TABLE shoppers (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE purchases (id INTEGER PRIMARY KEY, shopper_id INTEGER);
INSERT INTO shoppers VALUES (1, 'Ravi'), (2, 'Meena'), (3, 'Arjun'), (4, 'Sara');
INSERT INTO purchases VALUES (1, 3), (2, 1), (3, 3);
`;
const S197 = c`CREATE TABLE daily_temp (id INTEGER PRIMARY KEY, record_date TEXT, temperature INTEGER);
INSERT INTO daily_temp VALUES (1, '2026-01-01', 10), (2, '2026-01-02', 25), (3, '2026-01-03', 20),
  (4, '2026-01-04', 30), (5, '2026-01-06', 35), (6, '2026-01-07', 33);
`;
const S511 = c`CREATE TABLE activity (player_id INTEGER, device_id INTEGER, event_date TEXT, games_played INTEGER);
INSERT INTO activity VALUES (1, 2, '2026-03-01', 5), (1, 2, '2026-03-02', 6), (2, 3, '2026-06-25', 1),
  (3, 1, '2026-03-02', 0), (3, 4, '2025-07-03', 5);
`;
const S577 = c`CREATE TABLE emp (emp_id INTEGER PRIMARY KEY, name TEXT, supervisor INTEGER, salary INTEGER);
CREATE TABLE bonus (emp_id INTEGER PRIMARY KEY, bonus INTEGER);
INSERT INTO emp VALUES (3, 'Bhavna', NULL, 4000), (1, 'Jatin', 3, 1000), (2, 'Divya', 3, 2000), (4, 'Tarun', 3, 4000);
INSERT INTO bonus VALUES (2, 500), (4, 2000);
`;
const S584 = c`CREATE TABLE referee_customer (id INTEGER PRIMARY KEY, name TEXT, referee_id INTEGER);
INSERT INTO referee_customer VALUES (1, 'Vivek', NULL), (2, 'Janvi', NULL), (3, 'Alok', 2), (4, 'Bina', NULL), (5, 'Zoya', 1), (6, 'Mohit', 2);
`;
const S586 = c`CREATE TABLE order_book (order_number INTEGER PRIMARY KEY, customer_number INTEGER);
INSERT INTO order_book VALUES (1, 1), (2, 2), (3, 3), (4, 3);
`;
const S595 = c`CREATE TABLE country (name TEXT, continent TEXT, area INTEGER, population INTEGER);
INSERT INTO country VALUES ('India', 'Asia', 3287263, 1428000000), ('Nepal', 'Asia', 147516, 30500000),
  ('Bhutan', 'Asia', 38394, 780000), ('Australia', 'Oceania', 7692024, 26600000), ('Sri Lanka', 'Asia', 65610, 22000000);
`;
const S596 = c`CREATE TABLE class_list (student TEXT, class TEXT);
INSERT INTO class_list VALUES ('A', 'Maths'), ('B', 'English'), ('C', 'Maths'), ('D', 'Biology'), ('E', 'Maths'),
  ('F', 'Computer'), ('G', 'Maths'), ('H', 'Maths'), ('I', 'Maths');
`;
const S607 = c`CREATE TABLE salesperson (sales_id INTEGER PRIMARY KEY, name TEXT, salary INTEGER);
CREATE TABLE company (com_id INTEGER PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE sale_order (order_id INTEGER PRIMARY KEY, order_date TEXT, com_id INTEGER, sales_id INTEGER, amount INTEGER);
INSERT INTO salesperson VALUES (1, 'Jyoti', 100000), (2, 'Arun', 12000), (3, 'Mehul', 65000), (4, 'Pallavi', 25000), (5, 'Akash', 5000);
INSERT INTO company VALUES (1, 'RED', 'Mumbai'), (2, 'ORANGE', 'Delhi'), (3, 'YELLOW', 'Mumbai'), (4, 'GREEN', 'Pune');
INSERT INTO sale_order VALUES (1, '2026-01-01', 3, 4, 10000), (2, '2026-02-01', 4, 5, 5000), (3, '2026-03-01', 1, 1, 50000), (4, '2026-04-01', 1, 4, 25000);
`;
const S610 = c`CREATE TABLE tri (x INTEGER, y INTEGER, z INTEGER);
INSERT INTO tri VALUES (13, 15, 30), (10, 20, 15), (3, 4, 5), (1, 1, 2);
`;
const S619 = c`CREATE TABLE my_numbers (num INTEGER);
INSERT INTO my_numbers VALUES (8), (8), (3), (3), (1), (4), (5), (6);
`;
const S620 = c`CREATE TABLE cinema (id INTEGER PRIMARY KEY, movie TEXT, description TEXT, rating REAL);
INSERT INTO cinema VALUES (1, 'Lagaan', 'great story', 8.1), (2, 'Swades', 'drama', 8.2), (3, 'Film X', 'boring', 6.2),
  (4, 'Taare Zameen Par', 'inspiring', 8.3), (5, 'Dangal', 'sports', 8.4);
`;
const S627 = c`CREATE TABLE salary_table (id INTEGER PRIMARY KEY, name TEXT, sex TEXT, salary INTEGER);
INSERT INTO salary_table VALUES (1, 'A', 'm', 2500), (2, 'B', 'f', 1500), (3, 'C', 'm', 5500), (4, 'D', 'f', 500);
`;
const S1050 = c`CREATE TABLE actor_director (actor_id INTEGER, director_id INTEGER, ts INTEGER PRIMARY KEY);
INSERT INTO actor_director VALUES (1, 1, 0), (1, 1, 1), (1, 1, 2), (1, 2, 3), (1, 2, 4), (2, 1, 5), (2, 1, 6);
`;
const S1068 = c`CREATE TABLE phone_sales (sale_id INTEGER, product_id INTEGER, year INTEGER, quantity INTEGER, price INTEGER);
CREATE TABLE phone_models (product_id INTEGER PRIMARY KEY, product_name TEXT);
INSERT INTO phone_sales VALUES (1, 100, 2024, 10, 15000), (2, 100, 2025, 12, 15000), (7, 200, 2025, 15, 22000);
INSERT INTO phone_models VALUES (100, 'Redmi'), (200, 'OnePlus'), (300, 'Realme');
`;
const S1075 = c`CREATE TABLE project (project_id INTEGER, employee_id INTEGER);
CREATE TABLE proj_employee (employee_id INTEGER PRIMARY KEY, name TEXT, experience_years INTEGER);
INSERT INTO project VALUES (1, 1), (1, 2), (1, 3), (2, 1), (2, 4);
INSERT INTO proj_employee VALUES (1, 'Karan', 3), (2, 'Aliya', 2), (3, 'Joel', 1), (4, 'Diksha', 2);
`;
const S1148 = c`CREATE TABLE article_views (article_id INTEGER, author_id INTEGER, viewer_id INTEGER, view_date TEXT);
INSERT INTO article_views VALUES (1, 3, 5, '2026-08-01'), (1, 3, 6, '2026-08-02'), (2, 7, 7, '2026-08-01'), (2, 7, 6, '2026-08-02'),
  (4, 7, 1, '2026-07-22'), (3, 4, 4, '2026-07-21'), (3, 4, 4, '2026-07-21');
`;
const S1378 = c`CREATE TABLE employee_list (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE employee_uni (id INTEGER, unique_id INTEGER);
INSERT INTO employee_list VALUES (1, 'Asha'), (7, 'Bilal'), (11, 'Mehr'), (90, 'Vinay'), (3, 'Jahnvi');
INSERT INTO employee_uni VALUES (3, 1), (11, 2), (90, 3);
`;
const S1517 = c`CREATE TABLE user_mail (user_id INTEGER PRIMARY KEY, name TEXT, mail TEXT);
INSERT INTO user_mail VALUES (1, 'Vinay', 'vinay@codeseekho.com'), (2, 'Jatin', 'jatinisgreat'), (3, 'Anu', 'anu-@codeseekho.com'),
  (4, 'Sally', 'sally.come@codeseekho.com'), (5, 'Manav', 'quarz#2020@codeseekho.com'), (6, 'Deep', 'deep69@gmail.com'),
  (7, 'Shilpa', '.shilpa@codeseekho.com');
`;
const S1527 = c`CREATE TABLE patients (patient_id INTEGER PRIMARY KEY, patient_name TEXT, conditions TEXT);
INSERT INTO patients VALUES (1, 'Dinesh', 'YFEV COUGH'), (2, 'Alka', ''), (3, 'Bobby', 'DIAB100 MYOP'),
  (4, 'Gita', 'ACNE DIAB100'), (5, 'Alan', 'DIAB201'), (6, 'Sam', 'SADIAB100');
`;
const S1581 = c`CREATE TABLE visits (visit_id INTEGER PRIMARY KEY, customer_id INTEGER);
CREATE TABLE shop_txn (transaction_id INTEGER PRIMARY KEY, visit_id INTEGER, amount INTEGER);
INSERT INTO visits VALUES (1, 23), (2, 9), (4, 30), (5, 54), (6, 96), (7, 54), (8, 54);
INSERT INTO shop_txn VALUES (2, 5, 310), (3, 5, 300), (9, 5, 200), (12, 1, 910), (13, 2, 970);
`;
const S1667 = c`CREATE TABLE user_names (user_id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO user_names VALUES (1, 'aMiT'), (2, 'pRIYA'), (3, 'Zara');
`;
const S1683 = c`CREATE TABLE tweets (tweet_id INTEGER PRIMARY KEY, content TEXT);
INSERT INTO tweets VALUES (1, 'Let us Code'), (2, 'More than fifteen chars are here!'), (3, 'SQL ftw'), (4, 'Weekend coding sprint!');
`;
const S1729 = c`CREATE TABLE followers (user_id INTEGER, follower_id INTEGER);
INSERT INTO followers VALUES (0, 1), (1, 0), (2, 0), (2, 1);
`;
const S1757 = c`CREATE TABLE product_flags (product_id INTEGER PRIMARY KEY, low_fats TEXT, recyclable TEXT);
INSERT INTO product_flags VALUES (0, 'Y', 'N'), (1, 'Y', 'Y'), (2, 'N', 'Y'), (3, 'Y', 'Y'), (4, 'N', 'N');
`;
const S1873 = c`CREATE TABLE emp_bonus (employee_id INTEGER PRIMARY KEY, name TEXT, salary INTEGER);
INSERT INTO emp_bonus VALUES (2, 'Mehul', 3000), (3, 'Mira', 3800), (7, 'Aditi', 7400), (8, 'Jai', 6100), (9, 'Kunal', 7700);
`;

export default lesson('leetcode-sql-1', 'LeetCode-style SQL problems: set 1 (easy)', 'LeetCode-style SQL problems: set 1 (easy)',
  p(`Coding interviews for data analyst, data scientist, data engineer and backend roles almost always include SQL problems like the ones on LeetCode's database section (its "SQL 50" study plan is the most common preparation list). This lesson and the next two retell those problems **in our own words with our own small tables**, each with a link to the original so you can also submit there.

How to use these:
1. Click **Run** on the starter first: it creates the problem's tables. Look at the data.
2. Restate the question in one line: what is **one row of the answer**? (one per customer? per day? per pair?)
3. Pick the tool: filter, join (which kind?), GROUP BY + HAVING, subquery, window function, CTE.
4. Watch the traps: **NULLs**, **duplicates**, **ties**, **missing days**, and customers with **no rows** at all.

Column names must match the task; row order only matters when the task asks for an order.`,
    `Data analyst, data scientist, data engineer aur backend roles ke coding interviews mein lagbhag hamesha LeetCode ke database section jaise SQL problems aate hain (uska "SQL 50" study plan sabse aam taiyari list hai). Ye lesson aur agle do un problems ko **apne shabdon mein, apni chhoti tables ke saath** sunaate hain, har ek original ke link ke saath taaki aap wahan bhi submit kar sako.

Kaise use karein:
1. Pehle starter par **Run** dabao: ye problem ki tables banata hai. Data dekho.
2. Sawaal ek line mein dobara kaho: jawab ki **ek row** kya hai? (har customer ki ek? har din? har jodi?)
3. Tool chuno: filter, join (kaunsa?), GROUP BY + HAVING, subquery, window function, CTE.
4. Jaal dekho: **NULLs**, **duplicates**, **ties**, **chhoote din**, aur aise customers jinki **koi row hi nahi**.

Column naam task se match hone chahiye; rows ka kram tabhi maayne rakhta hai jab task kram maange.`),

  h('Solved example 1: count distinct per group', 'Hal kiya example 1: har group mein distinct ginti'),
  p(`${link(2356, 'number-of-unique-subjects-taught-by-each-teacher')}: a teacher can teach the same subject in several departments. For each teacher, how many **different subjects** do they teach?`,
    `${link(2356, 'number-of-unique-subjects-taught-by-each-teacher')}: ek teacher same subject kai departments mein padha sakta hai. Har teacher kitne **alag subjects** padhata hai?`),
  ex('One row per teacher, distinct subjects', 'Har teacher ki ek row, distinct subjects', TEACH + c`
SELECT teacher_id, COUNT(DISTINCT subject_id) AS cnt
FROM teacher
GROUP BY teacher_id;`, 2,
    `- One answer row per teacher → \`GROUP BY teacher_id\`.
- Teacher 1 has rows for subject 2 twice (departments 3 and 4) and subject 3: \`COUNT(*)\` would say 3, but \`COUNT(DISTINCT subject_id)\` says **2**. Teacher 2 teaches **4** subjects.
- The trap is the duplicate subject; DISTINCT inside the aggregate removes it.`,
    `- Har teacher ki ek jawab row → \`GROUP BY teacher_id\`.
- Teacher 1 ki subject 2 ki do rows hain (departments 3 aur 4) aur subject 3 ki: \`COUNT(*)\` 3 kehta, lekin \`COUNT(DISTINCT subject_id)\` **2** kehta hai. Teacher 2 **4** subjects padhata hai.
- Jaal dohraaya subject hai; aggregate ke andar DISTINCT use hata deta hai.`),
  h('Solved example 2: keep users with no rows', 'Hal kiya example 2: bina rows wale users rakho'),
  p(`${link(1407, 'top-travellers')}: show every user's total distance travelled (**0** if they never rode), sorted by distance descending, and by name ascending when two users travelled the same distance.`,
    `${link(1407, 'top-travellers')}: har user ki kul tay ki doori dikhao (kabhi ride nahi ki to **0**), doori ghatte kram mein, aur do users ki doori barabar ho to naam badhte kram mein.`),
  ex('LEFT JOIN, COALESCE and a two-key sort', 'LEFT JOIN, COALESCE aur do-key sort', TRAVEL + c`
SELECT u.name, COALESCE(SUM(r.distance), 0) AS travelled_distance
FROM riders u
LEFT JOIN rides r ON r.user_id = u.id
GROUP BY u.id, u.name
ORDER BY travelled_distance DESC, u.name;`, 5,
    `- **LEFT JOIN** keeps Esha, who has no rides; for her SUM is NULL, and **COALESCE** turns it into 0.
- Group by \`u.id\` (not just name): two different users may share a name.
- Bela 330, Chirag 444, Anil 220, Dia 7, Esha 0 → sorted: Chirag 444, Bela 330, Anil 220, Dia 7, Esha 0. The second sort key (name) decides ties.`,
    `- **LEFT JOIN** Esha ko rakhta hai jiski koi ride nahi; uske liye SUM NULL hai, aur **COALESCE** use 0 banata hai.
- \`u.id\` se group karo (sirf naam se nahi): do alag users ka naam same ho sakta hai.
- Bela 330, Chirag 444, Anil 220, Dia 7, Esha 0 → sorted: Chirag 444, Bela 330, Anil 220, Dia 7, Esha 0. Doosri sort key (naam) barabari tay karti hai.`),
  tip(`Interview habit: before writing, say out loud "one row per ___", "I need rows that have no match, so LEFT JOIN", "there can be ties, so…". Interviewers grade your reasoning as much as the final query.`,
    `Interview aadat: likhne se pehle bolo "har ___ ki ek row", "mujhe bina match wali rows chahiye, isliye LEFT JOIN", "ties ho sakti hain, isliye…". Interviewers aapki soch ko aakhri query jitna hi number dete hain.`),

  quiz(
    mcq('"Show every customer, even those with no orders" needs…', '"Har customer dikhao, bina orders wale bhi" ko chahiye…', ['LEFT JOIN', 'INNER JOIN', 'CROSS JOIN', 'UNION'], 0, 'INNER JOIN drops customers without a match.', 'INNER JOIN bina match wale customers gira deta hai.'),
    mcq('"Emails that appear more than once" uses…', '"Ek se zyada baar aane wale emails" kya use karta hai?', [['GROUP BY email HAVING COUNT(*) > 1', 'GROUP BY email HAVING COUNT(*) > 1'], ['WHERE COUNT(*) > 1', 'WHERE COUNT(*) > 1'], ['DISTINCT email', 'DISTINCT email']], 0, 'Group conditions go in HAVING.', 'Group conditions HAVING mein.'),
    mcq('`referee_id <> 2` alone misses which rows?', 'Akela `referee_id <> 2` kaunsi rows chhod deta hai?', [['Rows where referee_id is NULL', 'Jahan referee_id NULL hai'], ['Rows where referee_id = 1', 'Jahan referee_id = 1'], ['None', 'Koi nahi']], 0, 'NULL <> 2 is NULL, not true: add OR referee_id IS NULL.', 'NULL <> 2 NULL hai, true nahi: OR referee_id IS NULL jodo.'),
    mcq('"Temperature higher than yesterday" should compare with…', '"Kal se zyada temperature" kisse compare kare?', [['The row whose date is exactly one day earlier', 'Wo row jiski date bilkul ek din pehle hai'], ['The previous row by id', 'id se pichhli row'], ['The average', 'Average']], 0, 'Dates can have gaps; ids can be out of order.', 'Dates mein gap ho sakte hain; ids kram se bahar ho sakti hain.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', S182 + 'SELECT email FROM person_email GROUP BY email HAVING COUNT(*) > 1;', 2, 'a@x.com and c@x.com.', 'a@x.com aur c@x.com.'),
    valq('What does this return?', 'Ye kya lautata hai?', S619 + 'SELECT MAX(num) FROM (SELECT num FROM my_numbers GROUP BY num HAVING COUNT(*) = 1);', 6, 'Single numbers: 1, 4, 5, 6.', 'Ek baar aane wale: 1, 4, 5, 6.'),
    mcq('A query "MAX of an empty set" returns…', '"Khaali set ka MAX" kya lautata hai?', [['One row containing NULL', 'NULL wali ek row'], ['No rows', 'Koi row nahi'], ['0', '0']], 0, 'Aggregates without GROUP BY always return one row.', 'GROUP BY ke bina aggregates hamesha ek row lautate hain.'),
    mcq('How do you swap two values in one UPDATE?', 'Ek UPDATE mein do values kaise badlein?', [["SET sex = CASE sex WHEN 'm' THEN 'f' ELSE 'm' END", "SET sex = CASE sex WHEN 'm' THEN 'f' ELSE 'm' END"], ['Two UPDATEs', 'Do UPDATEs'], ['Impossible', 'Namumkin']], 0, 'Two UPDATEs would turn everything into one value.', 'Do UPDATEs sab kuch ek value bana dete.'),
  ),

  h('Practice: LeetCode-style problems', 'Practice: LeetCode-style problems'),
  lc(175, 'combine-two-tables', 'Report every person\'s `first_name`, `last_name`, `city` and `state`. A person without an address still appears, with NULL city and state.', 'Har insaan ka `first_name`, `last_name`, `city` aur `state`. Bina address wala insaan bhi aaye, NULL city aur state ke saath.', S175, c`SELECT p.first_name, p.last_name, a.city, a.state FROM person p LEFT JOIN address a ON a.person_id = p.person_id;`),
  lc(181, 'employees-earning-more-than-their-managers', 'Find the employees who earn **more than their own manager**. Return the column `employee`.', 'Jo employees **apne manager se zyada** kamate hain. Column `employee` lautao.', S181, c`SELECT e.name AS employee FROM staff e JOIN staff m ON m.id = e.manager_id WHERE e.salary > m.salary;`),
  lc(182, 'duplicate-emails', 'Report every email that appears **more than once** in `person_email` (column `email`).', '`person_email` mein **ek se zyada baar** aane wala har email (column `email`).', S182, c`SELECT email FROM person_email GROUP BY email HAVING COUNT(*) > 1;`),
  lc(183, 'customers-who-never-order', 'Find shoppers who have **never** made a purchase. Return their names as `customers`.', 'Jinhone **kabhi** purchase nahi kiya wo shoppers. Unke naam `customers` ki tarah lautao.', S183, c`SELECT s.name AS customers FROM shoppers s WHERE NOT EXISTS (SELECT 1 FROM purchases p WHERE p.shopper_id = s.id);`),
  lc(196, 'delete-duplicate-emails', 'With one **DELETE**, remove duplicate emails keeping only the row with the **smallest id** for each email. Then show the table ordered by id.', 'Ek **DELETE** se duplicate emails hatao, har email ki sirf **sabse chhoti id** wali row rakho. Phir table id se sorted dikhao.', S182, c`DELETE FROM person_email WHERE id NOT IN (SELECT MIN(id) FROM person_email GROUP BY email); SELECT * FROM person_email ORDER BY id;`),
  lc(197, 'rising-temperature', 'Find the `id` of every day whose temperature is **higher than the day before** (the calendar day before: if that day is missing, the row doesn\'t count).', 'Har us din ki `id` jiska temperature **pichhle din se zyada** hai (calendar ka pichhla din: wo din gayab ho to row nahi ginegi).', S197, c`SELECT t.id FROM daily_temp t JOIN daily_temp y ON y.record_date = date(t.record_date, '-1 day') WHERE t.temperature > y.temperature;`, ['Self join on y.record_date = date(t.record_date, \'-1 day\').', 'y.record_date = date(t.record_date, \'-1 day\') par self join.']),
  lc(511, 'game-play-analysis-i', 'For each player, report the date of their **first login**: `player_id`, `first_login`.', 'Har player ki **pehli login** ki date: `player_id`, `first_login`.', S511, c`SELECT player_id, MIN(event_date) AS first_login FROM activity GROUP BY player_id;`),
  lc(577, 'employee-bonus', 'Report the `name` and `bonus` of every employee whose bonus is **less than 1000**, including employees with **no bonus** at all.', 'Jinka bonus **1000 se kam** hai un employees ka `name` aur `bonus`, jinka **bonus hi nahi** wo bhi.', S577, c`SELECT e.name, b.bonus FROM emp e LEFT JOIN bonus b ON b.emp_id = e.emp_id WHERE b.bonus < 1000 OR b.bonus IS NULL;`),
  lc(584, 'find-customer-referee', 'Find the `name`s of customers who were **not referred by customer 2** (including customers referred by nobody).', 'Jo customers **customer 2 ke refer kiye nahi** hain unke `name` (kisi ke refer na kiye bhi).', S584, c`SELECT name FROM referee_customer WHERE referee_id <> 2 OR referee_id IS NULL;`),
  lc(586, 'customer-placing-the-largest-number-of-orders', 'Find the `customer_number` of the customer who placed the **most orders** (exactly one customer has the most).', 'Sabse **zyada orders** dene wale customer ka `customer_number` (bilkul ek customer ke sabse zyada hain).', S586, c`SELECT customer_number FROM order_book GROUP BY customer_number ORDER BY COUNT(*) DESC LIMIT 1;`),
  lc(595, 'big-countries', 'A country is **big** if its area is at least 3,000,000 km² **or** its population at least 25,000,000. Report `name`, `population`, `area` of big countries.', 'Desh **bada** hai agar area kam se kam 3,000,000 km² **ya** aabaadi kam se kam 25,000,000 ho. Bade deshon ka `name`, `population`, `area`.', S595, c`SELECT name, population, area FROM country WHERE area >= 3000000 OR population >= 25000000;`),
  lc(596, 'classes-more-than-5-students', 'Find every `class` that has **at least 5** students.', 'Har wo `class` jisme **kam se kam 5** students hain.', S596, c`SELECT class FROM class_list GROUP BY class HAVING COUNT(*) >= 5;`),
  lc(607, 'sales-person', 'Find the `name`s of salespeople who have **no orders** with the company named **RED**.', 'Jin salespeople ka **RED** naam ki company ke saath **koi order nahi** unke `name`.', S607, c`SELECT s.name FROM salesperson s WHERE s.sales_id NOT IN (SELECT o.sales_id FROM sale_order o JOIN company c ON c.com_id = o.com_id WHERE c.name = 'RED');`),
  lc(610, 'triangle-judgement', 'For each row of three lengths, report `x`, `y`, `z` and `triangle` = \'Yes\' if they can form a triangle (each side shorter than the sum of the other two), otherwise \'No\'.', 'Teen lambaiyon wali har row ke liye `x`, `y`, `z` aur `triangle` = \'Yes\' agar triangle ban sakta hai (har side baaki do ke jod se chhoti), warna \'No\'.', S610, c`SELECT x, y, z, CASE WHEN x + y > z AND x + z > y AND y + z > x THEN 'Yes' ELSE 'No' END AS triangle FROM tri;`),
  lc(619, 'biggest-single-number', 'A **single number** appears exactly once. Report the biggest single number as `num` (or NULL if there is none).', '**Single number** bilkul ek baar aata hai. Sabse bada single number `num` ki tarah (na ho to NULL).', S619, c`SELECT MAX(num) AS num FROM (SELECT num FROM my_numbers GROUP BY num HAVING COUNT(*) = 1);`),
  lc(620, 'not-boring-movies', 'Report the movies with an **odd id** whose description is **not \'boring\'**, all columns, ordered by **rating descending**.', '**Odd id** wali aur description **\'boring\' nahi** wali movies, saare columns, **rating ghatte kram** mein.', S620, c`SELECT * FROM cinema WHERE id % 2 = 1 AND description <> 'boring' ORDER BY rating DESC;`),
  lc(627, 'swap-salary', 'With a **single UPDATE** (no temp table, no SELECT in between), swap every \'m\' and \'f\' in `sex`. Then show the table ordered by id.', '**Ek UPDATE** se (temp table nahi, beech mein SELECT nahi) `sex` mein har \'m\' aur \'f\' badlo. Phir table id se sorted dikhao.', S627, c`UPDATE salary_table SET sex = CASE sex WHEN 'm' THEN 'f' ELSE 'm' END; SELECT * FROM salary_table ORDER BY id;`),
  lc(1050, 'actors-and-directors-who-cooperated-at-least-three-times', 'Report the (`actor_id`, `director_id`) pairs that worked together **at least 3 times**.', 'Jo (`actor_id`, `director_id`) jodiyan **kam se kam 3 baar** saath kaam kar chuki hain.', S1050, c`SELECT actor_id, director_id FROM actor_director GROUP BY actor_id, director_id HAVING COUNT(*) >= 3;`),
  lc(1068, 'product-sales-analysis-i', 'For every sale, report the `product_name`, `year` and `price`.', 'Har sale ke liye `product_name`, `year` aur `price`.', S1068, c`SELECT m.product_name, s.year, s.price FROM phone_sales s JOIN phone_models m ON m.product_id = s.product_id;`),
  lc(1075, 'project-employees-i', 'For each project, report the **average experience** of its employees rounded to 2 digits: `project_id`, `average_years`.', 'Har project ke employees ka **average experience** 2 digits tak round: `project_id`, `average_years`.', S1075, c`SELECT p.project_id, ROUND(AVG(e.experience_years), 2) AS average_years FROM project p JOIN proj_employee e ON e.employee_id = p.employee_id GROUP BY p.project_id;`),
  lc(1148, 'article-views-i', 'Find the authors who viewed **at least one of their own** articles, as `id`, without duplicates, ordered by id.', 'Jin authors ne **apna kam se kam ek** article dekha, `id` ki tarah, bina duplicates, id se sorted.', S1148, c`SELECT DISTINCT author_id AS id FROM article_views WHERE author_id = viewer_id ORDER BY id;`),
  lc(1378, 'replace-employee-id-with-the-unique-identifier', 'Show each employee\'s `unique_id` (NULL if they have none) and `name`.', 'Har employee ka `unique_id` (na ho to NULL) aur `name`.', S1378, c`SELECT u.unique_id, e.name FROM employee_list e LEFT JOIN employee_uni u ON u.id = e.id;`),
  lc(1517, 'find-users-with-valid-e-mails', 'A valid mail has a prefix that **starts with a letter** and contains only letters, digits, `_`, `.` or `-`, followed by the domain **@codeseekho.com**. Return the users (all columns) with valid mails.', 'Sahi mail ka prefix **akshar se shuru** hota hai aur usme sirf akshar, digits, `_`, `.` ya `-` hote hain, phir domain **@codeseekho.com**. Sahi mail wale users (saare columns) lautao.', S1517, c`SELECT * FROM user_mail WHERE mail REGEXP '^[A-Za-z][A-Za-z0-9_.-]*@codeseekho\.com$';`),
  lc(1527, 'patients-with-a-condition', 'Find patients who have a condition **code starting with DIAB1** (a code is a space-separated word; "SADIAB100" doesn\'t count). Return `patient_id`, `patient_name`, `conditions`.', 'Jinki koi condition **code DIAB1 se shuru** hoti hai (code space se alag shabd hai; "SADIAB100" nahi ginega) wo patients. `patient_id`, `patient_name`, `conditions` lautao.', S1527, c`SELECT patient_id, patient_name, conditions FROM patients WHERE conditions LIKE 'DIAB1%' OR conditions LIKE '% DIAB1%';`),
  lc(1581, 'customer-who-visited-but-did-not-make-any-transactions', 'Find the customers who visited **without buying anything**, and how many such visits each made: `customer_id`, `count_no_trans`.', 'Jo customers **bina kuch khareede** aaye, aur har ek ki aisi kitni visits: `customer_id`, `count_no_trans`.', S1581, c`SELECT v.customer_id, COUNT(*) AS count_no_trans FROM visits v LEFT JOIN shop_txn t ON t.visit_id = v.visit_id WHERE t.transaction_id IS NULL GROUP BY v.customer_id;`),
  lc(1667, 'fix-names-in-a-table', 'Fix the names so only the **first letter is upper case** and the rest lower case. Return `user_id`, `name` ordered by user_id.', 'Naam theek karo taaki sirf **pehla akshar bada** ho aur baaki chhote. `user_id`, `name` user_id se sorted.', S1667, c`SELECT user_id, upper(substr(name, 1, 1)) || lower(substr(name, 2)) AS name FROM user_names ORDER BY user_id;`),
  lc(1683, 'invalid-tweets', 'A tweet is invalid if its content has **more than 15 characters**. Return the `tweet_id` of invalid tweets.', 'Tweet galat hai agar content mein **15 se zyada characters** hain. Galat tweets ki `tweet_id` lautao.', S1683, c`SELECT tweet_id FROM tweets WHERE length(content) > 15;`),
  lc(1729, 'find-followers-count', 'For each user, return the number of followers: `user_id`, `followers_count`, ordered by user_id.', 'Har user ke followers ki ginti: `user_id`, `followers_count`, user_id se sorted.', S1729, c`SELECT user_id, COUNT(follower_id) AS followers_count FROM followers GROUP BY user_id ORDER BY user_id;`),
  lc(1757, 'recyclable-and-low-fat-products', 'Find the `product_id` of products that are **both** low fat and recyclable (\'Y\' in both columns).', 'Jo products low fat **aur** recyclable **dono** hain (dono columns mein \'Y\') unki `product_id`.', S1757, c`SELECT product_id FROM product_flags WHERE low_fats = 'Y' AND recyclable = 'Y';`),
  lc(1873, 'calculate-special-bonus', 'An employee\'s bonus equals their salary if their id is **odd** and their name does **not** start with \'M\'; otherwise 0. Return `employee_id`, `bonus` ordered by employee_id.', 'Employee ka bonus unki salary ke barabar hai agar id **odd** ho aur naam \'M\' se shuru **na** ho; warna 0. `employee_id`, `bonus` employee_id se sorted.', S1873, c`SELECT employee_id, CASE WHEN employee_id % 2 = 1 AND name NOT LIKE 'M%' THEN salary ELSE 0 END AS bonus FROM emp_bonus ORDER BY employee_id;`),
);
