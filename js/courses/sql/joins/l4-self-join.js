// SQL › Joins › Self joins: comparing rows of the same table. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('self-join', 'Self joins: a table joined to itself', 'Self joins: table ko khud se jodna',
  p(`Sometimes the "other table" is **the same table**. An employee's manager is also an employee, so the manager's name is in \`employees\` too. Yesterday's temperature is in the same \`weather\` table as today's. Two students from the same city are two rows of \`students\`. A **self join** joins a table to itself, using **two different aliases** so SQL can tell the two copies apart (\`e\` for the employee, \`m\` for the manager).

Self joins answer classic interview questions: employees with their managers, employees who earn more than their manager (LeetCode 181), days warmer than the day before (LeetCode 197), pairs of rows that share something, and consecutive events.`,
    `Kabhi "doosri table" **wahi table** hoti hai. Employee ka manager bhi employee hai, isliye manager ka naam bhi \`employees\` mein hai. Kal ka temperature aaj wale ki tarah \`weather\` table mein hi hai. Ek city ke do students \`students\` ki do rows hain. **Self join** table ko khud se jodta hai, **do alag aliases** ke saath taaki SQL dono copies ko alag pehchaan sake (employee ke liye \`e\`, manager ke liye \`m\`).

Self joins mashhoor interview sawaal hal karte hain: employees unke managers ke saath, apne manager se zyada kamane wale employees (LeetCode 181), pichhle din se garam din (LeetCode 197), kuch common rakhne wali rows ki jodiyan, aur lagaatar events.`),

  h('Employees and their managers', 'Employees aur unke managers'),
  ex('Who reports to whom', 'Kaun kise report karta hai', c`SELECT e.name AS employee, m.name AS manager
FROM employees e
JOIN employees m ON m.id = e.manager_id
ORDER BY manager, employee;`, 7,
    `- \`employees\` appears twice: as \`e\` (the person) and \`m\` (their manager). The condition reads "m is the employee whose id is e's manager_id".
- The 5 heads have no manager_id, so the inner join drops them → **7 rows**: Farah → Harsh; Kavya → Siddharth; Neha → Rahul, Sneha, Tanvi; Vikram → Amit, Pooja.`,
    `- \`employees\` do baar aati hai: \`e\` (vyakti) aur \`m\` (uska manager). Condition padho "m wo employee hai jiski id e ka manager_id hai".
- 5 heads ka manager_id nahi, isliye inner join unhe hata deta hai → **7 rows**: Farah → Harsh; Kavya → Siddharth; Neha → Rahul, Sneha, Tanvi; Vikram → Amit, Pooja.`),
  ex('Everyone, with a manager if they have one', 'Sab, manager ho to uske saath', c`SELECT e.name AS employee,
       COALESCE(m.name, '(no manager)') AS manager
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id
ORDER BY e.id;`, 12,
    `- LEFT JOIN keeps the 5 heads; \`COALESCE\` replaces their NULL manager with a label → **12 rows**.`,
    `- LEFT JOIN 5 heads ko rakhta hai; \`COALESCE\` unke NULL manager ko label se badal deta hai → **12 rows**.`),
  ex('How many people report to each manager', 'Har manager ko kitne log report karte hain', c`SELECT m.name AS manager, COUNT(*) AS team_size,
       group_concat(e.name, ', ' ORDER BY e.name) AS team
FROM employees e
JOIN employees m ON m.id = e.manager_id
GROUP BY m.name
ORDER BY team_size DESC, manager;`, 4,
    `- Neha 3, Vikram 2, Farah 1, Kavya 1. Group by the **manager** copy.`,
    `- Neha 3, Vikram 2, Farah 1, Kavya 1. **Manager** wali copy se group karo.`),
  ex('Comparing with the manager', 'Manager se tulna', c`SELECT e.name, e.salary, m.name AS manager, m.salary AS manager_salary,
       ROUND(100.0 * e.salary / m.salary, 1) AS pct_of_manager
FROM employees e
JOIN employees m ON m.id = e.manager_id
ORDER BY pct_of_manager DESC;`, 7,
    `- Tanvi earns 71.4% of Neha's salary, Pooja 68.9% of Vikram's, Harsh 69.3% of Farah's, … Here **nobody** earns more than their manager, so LeetCode 181's query (\`WHERE e.salary > m.salary\`) would return no rows on this data.`,
    `- Tanvi, Neha ki salary ka 71.4%, Pooja, Vikram ki ka 68.9%, Harsh, Farah ki ka 69.3%, … Yahan **koi bhi** apne manager se zyada nahi kamata, isliye LeetCode 181 ki query (\`WHERE e.salary > m.salary\`) is data par koi row nahi degi.`),
  ex('Working in a different city from the manager', 'Manager se alag city mein kaam', c`SELECT e.name, e.city, m.name AS manager, m.city AS manager_city
FROM employees e
JOIN employees m ON m.id = e.manager_id
WHERE e.city <> m.city;`, 5,
    `- Sneha (Pune) and Tanvi (Hyderabad) report to Neha (Bengaluru), Amit (Delhi) to Vikram (Mumbai), Siddharth (Delhi) to Kavya (Chennai), Harsh (Lucknow) to Farah (Mumbai) → **5 rows** of remote reporting.`,
    `- Sneha (Pune) aur Tanvi (Hyderabad) Neha (Bengaluru) ko, Amit (Delhi) Vikram (Mumbai) ko, Siddharth (Delhi) Kavya (Chennai) ko, Harsh (Lucknow) Farah (Mumbai) ko report karte hain → remote reporting ki **5 rows**.`),

  h('Comparing a row with the previous day', 'Row ko pichhle din se milana'),
  p(`Join the table to itself on "same city **and** the date one day earlier": \`w2.record_date = date(w1.record_date, '+1 day')\`. Each \`w2\` row is "today", \`w1\` is "yesterday". (Window functions such as \`LAG()\` do this more simply; you'll learn them soon, but interviewers often ask for the self-join version.)`,
    `Table ko khud se "same city **aur** ek din pehle ki date" par jodo: \`w2.record_date = date(w1.record_date, '+1 day')\`. Har \`w2\` row "aaj" hai, \`w1\` "kal". (\`LAG()\` jaise window functions ise aasaan karte hain; jaldi seekhoge, lekin interviewers aksar self-join version poochhte hain.)`),
  ex('Days warmer than the day before (LeetCode 197 style)', 'Pichhle din se garam din (LeetCode 197 jaisa)', c`SELECT today.city, today.record_date, yesterday.temperature AS yesterday, today.temperature AS today
FROM weather today
JOIN weather yesterday
  ON yesterday.city = today.city
 AND today.record_date = date(yesterday.record_date, '+1 day')
WHERE today.temperature > yesterday.temperature
ORDER BY today.city, today.record_date;`, 7,
    `- Delhi rose on 2, 4, 5 and 7 March; Mumbai on 2, 5 and 6 March → **7 rows**. 1 March has no "yesterday" row, so it can't appear.
- LeetCode 197 "Rising Temperature" asks exactly this (for one city).`,
    `- Delhi 2, 4, 5 aur 7 March ko badha; Mumbai 2, 5 aur 6 March ko → **7 rows**. 1 March ka "kal" nahi, isliye wo nahi aa sakta.
- LeetCode 197 "Rising Temperature" bilkul yahi poochhta hai (ek city ke liye).`),
  ex('Logins on two days in a row', 'Lagaatar do din login', c`SELECT DISTINCT a.user_id, a.login_date AS day1, b.login_date AS day2
FROM logins a
JOIN logins b
  ON b.user_id = a.user_id
 AND b.login_date = date(a.login_date, '+1 day')
ORDER BY a.user_id, day1;`, 7,
    `- User 1: 1→2, 2→3 and 5→6 March; user 3: 2→3, 3→4, 4→5; user 5: 1→2 → **7 rows**. \`DISTINCT\` removes the double row caused by user 5's duplicate login.
- Streak and retention analysis (did the user come back the next day?) starts from this.`,
    `- User 1: 1→2, 2→3 aur 5→6 March; user 3: 2→3, 3→4, 4→5; user 5: 1→2 → **7 rows**. \`DISTINCT\` user 5 ke duplicate login se bani dohri row hata deta hai.
- Streak aur retention analysis (kya user agle din wapas aaya?) yahin se shuru hota hai.`),

  h('Pairs of rows', 'Rows ki jodiyan'),
  p(`To list **pairs** of different rows that share something, join on the shared value and add \`a.id < b.id\`. The \`<\` keeps each pair **once** (A–B but not B–A) and stops a row pairing with itself (A–A). Use \`<>\` instead if you want both orders.`,
    `Kuch common rakhne wali alag rows ki **jodiyan** list karne ke liye common value par join karo aur \`a.id < b.id\` jodo. \`<\` har jodi ko **ek baar** rakhta hai (A–B, B–A nahi) aur row ko khud se jodne (A–A) se rokta hai. Dono kram chahiye to \`<>\` use karo.`),
  ex('Students from the same city', 'Ek hi city ke students', c`SELECT a.name AS student1, b.name AS student2, a.city
FROM students a
JOIN students b ON b.city = a.city AND a.id < b.id;`, 1,
    `- Only Delhi has two students: Aarav (id 1) and Saanvi (id 8) → **1 row**. Without \`a.id < b.id\` you would get 14 rows: 12 self-pairs plus Aarav–Saanvi and Saanvi–Aarav.`,
    `- Sirf Delhi mein do students: Aarav (id 1) aur Saanvi (id 8) → **1 row**. \`a.id < b.id\` ke bina 14 rows milti: 12 khud-se jodiyan plus Aarav–Saanvi aur Saanvi–Aarav.`),
  ex('Products with almost the same price', 'Lagbhag same price wale products', c`SELECT a.name AS product1, b.name AS product2, abs(a.price - b.price) AS difference
FROM products a
JOIN products b ON a.id < b.id AND abs(a.price - b.price) <= 50;`, 2,
    `- The join condition doesn't have to be equality: Gel pen pack and Geometry box differ by 30, USB-C cable and Water bottle by 50 → **2 rows**. Useful for "similar items" suggestions.`,
    `- Join condition barabari hona zaroori nahi: Gel pen pack aur Geometry box mein 30 ka antar, USB-C cable aur Water bottle mein 50 → **2 rows**. "Milte-julte items" sujhaavon ke liye kaam ka.`),
  ex('Colleagues in the same department', 'Ek department ke saathi', c`SELECT a.department, a.name AS person1, b.name AS person2
FROM employees a
JOIN employees b ON b.department = a.department AND a.id < b.id
ORDER BY a.department, a.id, b.id;`, 11,
    `- Engineering has 4 people → 6 pairs; Sales 3 → 3 pairs; HR and Marketing 1 pair each; Support none → **11 rows**. n people make n × (n − 1) / 2 pairs.`,
    `- Engineering ke 4 log → 6 jodiyan; Sales 3 → 3; HR aur Marketing 1-1; Support koi nahi → **11 rows**. n log n × (n − 1) / 2 jodiyan banate hain.`),
  tip(`In a self join, **name the aliases by role** (\`e\` and \`m\`, \`today\` and \`yesterday\`, \`a\` and \`b\`), not \`t1\` and \`t2\`. It makes the ON condition read like a sentence.`,
    `Self join mein **aliases ko role se naam do** (\`e\` aur \`m\`, \`today\` aur \`yesterday\`, \`a\` aur \`b\`), \`t1\` aur \`t2\` nahi. Isse ON condition vaakya ki tarah padhi jaati hai.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM employees e JOIN employees m ON m.id = e.manager_id;', 7, 'Seven employees have a manager.', 'Saat employees ka manager hai.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM employees e LEFT JOIN employees m ON m.id = e.manager_id;', 12, 'LEFT JOIN keeps the heads too.', 'LEFT JOIN heads ko bhi rakhta hai.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM students a JOIN students b ON a.city = b.city AND a.id <> b.id;', 2, 'Aarav–Saanvi and Saanvi–Aarav.', 'Aarav–Saanvi aur Saanvi–Aarav.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT m.name FROM employees e JOIN employees m ON m.id = e.manager_id WHERE e.name = 'Harsh Pandey';", 'Farah Khan', "Harsh's manager_id is 9.", 'Harsh ka manager_id 9 hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT COUNT(*) FROM employees e JOIN employees m ON m.id = e.manager_id WHERE m.name = 'Neha Kapoor';", 3, 'Rahul, Sneha and Tanvi.', 'Rahul, Sneha aur Tanvi.'),
    mcq('Why do self joins need two aliases?', 'Self joins ko do aliases kyun chahiye?', [['To tell the two copies of the table apart', 'Table ki do copies ko alag pehchaanne ke liye'], ['Aliases make it faster', 'Aliases tez banate hain'], ['They are optional', 'Optional hain']], 0, 'Without aliases, "employees.name" would be ambiguous.', 'Aliases ke bina "employees.name" ambiguous hota.'),
    mcq('What does `a.id < b.id` do when listing pairs?', 'Jodiyan list karte waqt `a.id < b.id` kya karta hai?', [['Keeps each pair once and removes self-pairs', 'Har jodi ek baar aur khud-se jodiyan hata deta hai'], ['Sorts the result', 'Result sort karta hai'], ['Keeps only the smallest ids', 'Sirf sabse chhoti ids rakhta hai']], 0, 'A–B is kept, B–A and A–A are not.', 'A–B rehta hai, B–A aur A–A nahi.'),
    mcq('LeetCode 181 asks for employees who…', 'LeetCode 181 kin employees ko poochhta hai?', [['earn more than their manager', 'apne manager se zyada kamate hain'], ['have no manager', 'jinka manager nahi'], ['earn the second highest salary', 'doosri sabse zyada salary']], 0, 'A self join on manager_id plus WHERE e.salary > m.salary.', 'manager_id par self join plus WHERE e.salary > m.salary.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each employee `name` as `employee` and their manager\'s name as `manager` (only employees with a manager).', 'Har employee ka `name` `employee` ki tarah aur manager ka naam `manager` (sirf manager wale).', c`SELECT e.name AS employee, m.name AS manager FROM employees e JOIN employees m ON m.id = e.manager_id;`, c`SELECT e.name AS employee, m.name AS manager
FROM employees e
JOIN employees m ON `),
  task('Show **every** employee `name` and their manager\'s name `manager` (NULL for heads).', '**Har** employee ka `name` aur manager ka naam `manager` (heads ke liye NULL).', c`SELECT e.name, m.name AS manager FROM employees e LEFT JOIN employees m ON m.id = e.manager_id;`),
  task('Show the `name` of employees whose manager is **Vikram Rao**.', 'Jinka manager **Vikram Rao** hai un employees ke `name`.', c`SELECT e.name FROM employees e JOIN employees m ON m.id = e.manager_id WHERE m.name = 'Vikram Rao';`),
  task('Show each manager `name` and the **number of direct reports** `reports`.', 'Har manager ka `name` aur **direct reports ki ginti** `reports`.', c`SELECT m.name, COUNT(*) AS reports FROM employees e JOIN employees m ON m.id = e.manager_id GROUP BY m.name;`),
  task('Show each manager `name` and the **total salary of their team** `team_salary`.', 'Har manager ka `name` aur unki **team ki kul salary** `team_salary`.', c`SELECT m.name, SUM(e.salary) AS team_salary FROM employees e JOIN employees m ON m.id = e.manager_id GROUP BY m.name;`),
  task('Show employee `name`, `salary` and manager\'s salary `manager_salary` for people earning **more than 65% of their manager**.', 'Jo **apne manager ke 65% se zyada** kamate hain unka `name`, `salary` aur manager ki salary `manager_salary`.', c`SELECT e.name, e.salary, m.salary AS manager_salary FROM employees e JOIN employees m ON m.id = e.manager_id WHERE e.salary > 0.65 * m.salary;`),
  task('Pooja Mishra gets a raise to **95000** (write the UPDATE first). Then show the `name` of employees who **earn more than their manager** (LeetCode 181).', 'Pooja Mishra ki salary **95000** ho gayi (pehle UPDATE likho). Phir jo **apne manager se zyada kamate** hain un employees ke `name` (LeetCode 181).', c`UPDATE employees SET salary = 95000 WHERE name = 'Pooja Mishra'; SELECT e.name FROM employees e JOIN employees m ON m.id = e.manager_id WHERE e.salary > m.salary;`, '', ['Compare `e.salary` with `m.salary` in WHERE.', 'WHERE mein `e.salary` ko `m.salary` se compare karo.']),
  task('Amit Chauhan\'s joining date was wrong: set it to **2018-01-01** (UPDATE). Then show employee `name`, `joined_on` and manager `name` for people who **joined before their manager**.', 'Amit Chauhan ki joining date galat thi: use **2018-01-01** karo (UPDATE). Phir jo **apne manager se pehle jude** unka `name`, `joined_on` aur manager ka `name`.', c`UPDATE employees SET joined_on = '2018-01-01' WHERE name = 'Amit Chauhan'; SELECT e.name, e.joined_on, m.name FROM employees e JOIN employees m ON m.id = e.manager_id WHERE e.joined_on < m.joined_on;`),
  task('Siddharth Jain moves to **Support** but keeps his manager (UPDATE his department). Then show the employee `name` and the manager\'s `department` for employees whose manager is in a **different department**.', 'Siddharth Jain **Support** mein chala gaya lekin manager wahi (uska department UPDATE karo). Phir jinka manager **alag department** mein hai un employees ka `name` aur manager ka `department`.', c`UPDATE employees SET department = 'Support' WHERE name = 'Siddharth Jain'; SELECT e.name, m.department FROM employees e JOIN employees m ON m.id = e.manager_id WHERE e.department <> m.department;`),
  task('Show `record_date` and `temperature` of **Delhi** days that were **hotter than the previous day**.', '**Delhi** ke wo din jo **pichhle din se garam** the, unka `record_date` aur `temperature`.', c`SELECT t.record_date, t.temperature FROM weather t JOIN weather y ON y.city = t.city AND t.record_date = date(y.record_date, '+1 day') WHERE t.city = 'Delhi' AND t.temperature > y.temperature;`),
  task('Show `city`, `record_date` and the **change** from the previous day `change` for every day that has a previous day.', 'Har us din ka `city`, `record_date` aur pichhle din se **badlaav** `change` jiska pichhla din hai.', c`SELECT t.city, t.record_date, t.temperature - y.temperature AS change FROM weather t JOIN weather y ON y.city = t.city AND t.record_date = date(y.record_date, '+1 day');`),
  task('Show `city` and `record_date` of days that were **cooler** than the day before.', 'Jo din pichhle din se **thande** the unka `city` aur `record_date`.', c`SELECT t.city, t.record_date FROM weather t JOIN weather y ON y.city = t.city AND t.record_date = date(y.record_date, '+1 day') WHERE t.temperature < y.temperature;`),
  task('On each date, compare the two cities: show `record_date` and how much hotter **Mumbai** was than **Delhi** as `diff` (self join on date).', 'Har date par dono cities milao: `record_date` aur **Mumbai** **Delhi** se kitna garam tha `diff` (date par self join).', c`SELECT d.record_date, m.temperature - d.temperature AS diff FROM weather d JOIN weather m ON m.record_date = d.record_date WHERE d.city = 'Delhi' AND m.city = 'Mumbai';`),
  task('Show the distinct `user_id`s who logged in on **two consecutive days** at least once.', 'Jin users ne kam se kam ek baar **lagaatar do din** login kiya unke alag `user_id`.', c`SELECT DISTINCT a.user_id FROM logins a JOIN logins b ON b.user_id = a.user_id AND b.login_date = date(a.login_date, '+1 day');`),
  task('A new customer **Kiran Shah** from **Delhi** signs up (INSERT name and city). Then show pairs of **customers from the same city** as `customer1`, `customer2` (each pair once).', 'Naya customer **Kiran Shah** **Delhi** se juda (name aur city INSERT karo). Phir **ek hi city ke customers** ki jodiyan `customer1`, `customer2` (har jodi ek baar).', c`INSERT INTO customers (name, city) VALUES ('Kiran Shah', 'Delhi'); SELECT a.name AS customer1, b.name AS customer2 FROM customers a JOIN customers b ON b.city = a.city AND a.id < b.id;`),
  task('Show pairs of **employees in the same city** (`person1`, `person2`, `city`), each pair once, sorted by city then ids.', '**Ek hi city ke employees** ki jodiyan (`person1`, `person2`, `city`), har jodi ek baar, city phir ids se sorted.', c`SELECT a.name AS person1, b.name AS person2, a.city FROM employees a JOIN employees b ON b.city = a.city AND a.id < b.id ORDER BY a.city, a.id, b.id;`),
  task('Show pairs of students (`s1`, `s2`) in the **same course** whose marks differ by **5 or less** (both marks known), each pair once.', '**Same course** ke students ki jodiyan (`s1`, `s2`) jinke marks mein **5 ya kam** antar (dono marks pata), har jodi ek baar.', c`SELECT a.name AS s1, b.name AS s2 FROM students a JOIN students b ON b.course = a.course AND a.id < b.id WHERE abs(a.marks - b.marks) <= 5;`),
  task('Show pairs of exam scores (`student1`, `student2`, `subject`) where two students got the **same score in the same subject**, each pair once.', 'Jahan do students ko **same subject mein same score** mila un exam scores ki jodiyan (`student1`, `student2`, `subject`), har jodi ek baar.', c`SELECT a.student_id AS student1, b.student_id AS student2, a.subject FROM exam_scores a JOIN exam_scores b ON b.subject = a.subject AND b.score = a.score AND a.student_id < b.student_id;`),
  task('Show each employee `name` and the **number of colleagues** in their department (excluding themselves) `colleagues`, using a LEFT self join.', 'LEFT self join se har employee ka `name` aur unke department mein **saathiyon ki ginti** (khud ko chhodkar) `colleagues`.', c`SELECT a.name, COUNT(b.id) AS colleagues FROM employees a LEFT JOIN employees b ON b.department = a.department AND b.id <> a.id GROUP BY a.id, a.name;`),
  task('Show pairs (`earlier`, `later`) of sale ids by the **same rep** where the later sale (bigger id) has a **bigger amount**, with the earlier id first.', 'Same rep ki sale ids ki jodiyan (`earlier`, `later`) jahan baad wali sale ka **amount bada** hai, pehle wali id pehle.', c`SELECT a.id AS earlier, b.id AS later FROM sales a JOIN sales b ON b.rep = a.rep AND a.id < b.id WHERE b.amount > a.amount;`),
);
