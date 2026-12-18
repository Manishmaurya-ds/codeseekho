// SQL › Filtering › IN, NOT IN, BETWEEN and NOT BETWEEN. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('in-between', 'IN and BETWEEN: lists and ranges', 'IN aur BETWEEN: lists aur ranges',
  p(`Two shortcuts make filters shorter and easier to read:

- **\`IN (list)\`** checks whether a value is **one of** several values. \`city IN ('Delhi', 'Pune', 'Kochi')\` replaces \`city = 'Delhi' OR city = 'Pune' OR city = 'Kochi'\`.
- **\`BETWEEN low AND high\`** checks whether a value lies in a **range, including both ends**. \`marks BETWEEN 70 AND 90\` replaces \`marks >= 70 AND marks <= 90\`.

Both have opposites, \`NOT IN\` and \`NOT BETWEEN\`, and both work with numbers, text and dates. This lesson also covers the traps: the order of the range ends, dates with times, and NULL inside \`NOT IN\`.`,
    `Do shortcuts filters ko chhota aur padhne mein aasaan banate hain:

- **\`IN (list)\`** check karta hai ki value kai values mein se **koi ek** hai ya nahi. \`city IN ('Delhi', 'Pune', 'Kochi')\`, \`city = 'Delhi' OR city = 'Pune' OR city = 'Kochi'\` ki jagah.
- **\`BETWEEN low AND high\`** check karta hai ki value **range mein hai, dono sire shaamil**. \`marks BETWEEN 70 AND 90\`, \`marks >= 70 AND marks <= 90\` ki jagah.

Dono ke ulte bhi hain, \`NOT IN\` aur \`NOT BETWEEN\`, aur dono numbers, text aur dates ke saath chalte hain. Ye lesson galtiyan bhi batata hai: range ke siron ka kram, time wali dates, aur \`NOT IN\` ke andar NULL.`),

  h('IN: one of a list', 'IN: list mein se ek'),
  ex('Students from four cities', 'Chaar cities ke students', c`SELECT name, city
FROM students
WHERE city IN ('Delhi', 'Mumbai', 'Pune', 'Kochi');`, 4,
    `- A row passes if its city equals **any** value in the brackets.
- Aarav and Saanvi (Delhi), Vihaan (Pune), Meera (Kochi) → **4 rows**. No student lives in Mumbai: values in the list that match nothing are simply ignored.`,
    `- Row tab paas hoti hai jab uski city brackets ki **kisi bhi** value ke barabar ho.
- Aarav aur Saanvi (Delhi), Vihaan (Pune), Meera (Kochi) → **4 rows**. Koi student Mumbai mein nahi: list ki jo values kisi se match na karein wo bas ignore ho jaati hain.`),
  ex('IN with numbers', 'Numbers ke saath IN', c`SELECT id, name
FROM students
WHERE id IN (2, 4, 6, 8);`, 4,
    `- Numbers in the list have no quotes. Diya, Ananya, Meera, Saanvi → **4 rows**.
- This form is very common in apps: "load these selected ids".`,
    `- List ke numbers bina quotes ke. Diya, Ananya, Meera, Saanvi → **4 rows**.
- Apps mein ye roop bahut aam hai: "ye chune hue ids load karo".`),
  ex('NOT IN: everyone except', 'NOT IN: in sab ke alawa', c`SELECT name, department
FROM employees
WHERE department NOT IN ('Engineering', 'Sales');`, 5,
    `- Keeps rows whose department is **none** of the listed ones: Kavya, Siddharth (HR), Farah, Harsh (Marketing), Manoj (Support) → **5 rows**.`,
    `- Wo rows rakhta hai jinka department list mein se **koi nahi**: Kavya, Siddharth (HR), Farah, Harsh (Marketing), Manoj (Support) → **5 rows**.`),
  ex('IN combined with other conditions', 'Doosri conditions ke saath IN', c`SELECT name, category, price
FROM products
WHERE category IN ('Electronics', 'Accessories')
  AND price < 1000;`, 5,
    `- First the category must be one of the two, then the price must be under 1000.
- Mouse 699, Cable 299, Lamp 899, Calculator 950, Bottle 349 → **5 rows**.`,
    `- Pehle category dono mein se ek ho, phir price 1000 se kam.
- Mouse 699, Cable 299, Lamp 899, Calculator 950, Bottle 349 → **5 rows**.`),

  h('BETWEEN: a range with both ends included', 'BETWEEN: dono sire shaamil range'),
  ex('Marks from 70 to 90', '70 se 90 tak marks', c`SELECT name, marks
FROM students
WHERE marks BETWEEN 70 AND 90;`, 5,
    `- Same as \`marks >= 70 AND marks <= 90\`: a mark of exactly 70 or 90 would be included.
- Aarav 88, Rohan 76, Meera 81, Saanvi 73, Vihaan 89 → **5 rows**.`,
    `- \`marks >= 70 AND marks <= 90\` jaisa: bilkul 70 ya 90 bhi shaamil hota.
- Aarav 88, Rohan 76, Meera 81, Saanvi 73, Vihaan 89 → **5 rows**.`),
  ex('Prices from 299 to 899', '299 se 899 tak prices', c`SELECT name, price
FROM products
WHERE price BETWEEN 299 AND 899;`, 4,
    `- Both end values match: the USB-C cable (299) and the Desk lamp (899) are included, plus Mouse 699 and Bottle 349 → **4 rows**.`,
    `- Dono sire match karte hain: USB-C cable (299) aur Desk lamp (899) shaamil, plus Mouse 699 aur Bottle 349 → **4 rows**.`),
  ex('The low value must come first', 'Chhoti value pehle aani chahiye', c`SELECT name, marks
FROM students
WHERE marks BETWEEN 90 AND 70;`, 0,
    `- \`BETWEEN 90 AND 70\` means "≥ 90 and ≤ 70", which no number can be → **0 rows**. Always write the smaller value first.`,
    `- \`BETWEEN 90 AND 70\` matlab "≥ 90 aur ≤ 70", jo koi number nahi ho sakta → **0 rows**. Hamesha chhoti value pehle likho.`),
  ex('NOT BETWEEN: outside the range', 'NOT BETWEEN: range ke bahar', c`SELECT name, salary
FROM employees
WHERE salary NOT BETWEEN 60000 AND 130000;`, 5,
    `- Keeps salaries **below 60000 or above 130000**: Neha 185000, Tanvi 132000, Amit 58000, Siddharth 52000, Manoj 45000 → **5 rows**.`,
    `- **60000 se kam ya 130000 se zyada** salaries rakhta hai: Neha 185000, Tanvi 132000, Amit 58000, Siddharth 52000, Manoj 45000 → **5 rows**.`),

  h('BETWEEN with dates and text', 'Dates aur text ke saath BETWEEN'),
  p(`Because ISO dates sort in time order, \`BETWEEN '2026-02-01' AND '2026-03-31'\` gives everything from 1 February to 31 March, both days included.

**Trap with times:** if a column holds date **and time** (\`'2026-03-31 18:45:00'\`), then \`BETWEEN '2026-02-01' AND '2026-03-31'\` **misses** most of 31 March, because \`'2026-03-31 18:45:00'\` is bigger than \`'2026-03-31'\`. The safe pattern for a period is **\`>= start AND < day_after_end\`**: \`created_at >= '2026-02-01' AND created_at < '2026-04-01'\`.

With text, \`BETWEEN 'A' AND 'D'\` uses dictionary order, and **'D' itself is the upper limit**: "Diya Patel" is bigger than "D", so it is **not** included.`,
    `ISO dates samay ke kram mein sort hoti hain, isliye \`BETWEEN '2026-02-01' AND '2026-03-31'\` 1 February se 31 March tak sab deta hai, dono din shaamil.

**Time wali galti:** agar column mein date **aur time** ho (\`'2026-03-31 18:45:00'\`), to \`BETWEEN '2026-02-01' AND '2026-03-31'\` 31 March ka zyaadatar hissa **chhod deta hai**, kyunki \`'2026-03-31 18:45:00'\`, \`'2026-03-31'\` se bada hai. Kisi period ke liye safe tareeka **\`>= start AND < end_ke_agle_din\`** hai: \`created_at >= '2026-02-01' AND created_at < '2026-04-01'\`.

Text ke saath \`BETWEEN 'A' AND 'D'\` dictionary kram use karta hai, aur **'D' khud upar ki seema hai**: "Diya Patel", "D" se bada hai, isliye shaamil **nahi** hota.`),
  ex('Orders in February and March', 'February aur March ke orders', c`SELECT id, order_date
FROM orders
WHERE order_date BETWEEN '2026-02-01' AND '2026-03-31';`, 5,
    `- Orders 4 and 5 (1 Feb), 6 (20 Feb), 7 and 8 (11 Mar) → **5 rows**.`,
    `- Orders 4 aur 5 (1 Feb), 6 (20 Feb), 7 aur 8 (11 Mar) → **5 rows**.`),
  ex('The safe range pattern', 'Safe range tareeka', c`SELECT id, order_date
FROM orders
WHERE order_date >= '2026-02-01'
  AND order_date <  '2026-04-01';`, 5,
    `- Same 5 rows here, but this version would also be correct if the column stored times.`,
    `- Yahan wahi 5 rows, lekin ye version tab bhi sahi rehta jab column mein time hota.`),
  ex('Names from A up to D', 'A se D tak ke naam', c`SELECT name
FROM students
WHERE name BETWEEN 'A' AND 'D';`, 4,
    `- Aarav, Ananya, Arjun, Aditya → **4 rows**. "Diya Patel" > "D", so she is left out. To include all D names, use \`name >= 'A' AND name < 'E'\`.`,
    `- Aarav, Ananya, Arjun, Aditya → **4 rows**. "Diya Patel" > "D", isliye bahar. Saare D naam chahiye to \`name >= 'A' AND name < 'E'\` use karo.`),

  h('Trap: NULL inside NOT IN', 'Galti: NOT IN ke andar NULL'),
  p(`\`x NOT IN (1, 2, NULL)\` means \`x <> 1 AND x <> 2 AND x <> NULL\`. Any comparison with NULL is "unknown", so the whole condition is never true and **no rows** come back. This bites hardest when the list comes from a subquery that contains a NULL (covered in the subqueries lessons). For \`IN\`, a NULL in the list is harmless.`,
    `\`x NOT IN (1, 2, NULL)\` ka matlab \`x <> 1 AND x <> 2 AND x <> NULL\` hai. NULL ke saath har comparison "unknown" hai, isliye poori condition kabhi true nahi hoti aur **koi row** nahi aati. Ye tab sabse zyada chubhta hai jab list kisi subquery se aaye jisme NULL ho (subqueries lessons mein). \`IN\` ke liye list mein NULL nuksaan nahi karta.`),
  ex('A NULL in NOT IN empties the result', 'NOT IN mein NULL result khaali kar deta hai', c`SELECT name
FROM students
WHERE id NOT IN (1, 2, NULL);`, 0,
    `- You might expect 10 students (all except ids 1 and 2), but you get **0 rows** because of the NULL.`,
    `- Aap 10 students (ids 1 aur 2 ke alawa sab) ki ummeed karoge, lekin NULL ki wajah se **0 rows** milti hain.`),
  ex('NULL in IN is harmless', 'IN mein NULL nuksaan nahi karta', c`SELECT name
FROM students
WHERE id IN (1, 2, NULL);`, 2,
    `- Aarav and Diya match 1 and 2; the NULL simply never matches → **2 rows**.`,
    `- Aarav aur Diya 1 aur 2 se match; NULL bas kabhi match nahi hota → **2 rows**.`),
  tip(`IN lists are great for short, fixed lists. For long lists that live in another table, use a subquery (\`WHERE id IN (SELECT …)\`) or a join; both come later.`,
    `Chhoti, fixed lists ke liye IN badhiya hai. Lambi lists jo doosri table mein hon, unke liye subquery (\`WHERE id IN (SELECT …)\`) ya join use karo; dono aage aayenge.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT name FROM students WHERE course IN ('Cyber Security', 'Machine Learning');", 5, 'Cyber Security: Vihaan, Aditya. Machine Learning: Ananya, Arjun, Priya.', 'Cyber Security: Vihaan, Aditya. Machine Learning: Ananya, Arjun, Priya.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT name FROM students WHERE age BETWEEN 20 AND 21;', 5, 'Diya 20, Rohan 21, Meera 20, Vihaan 21, Priya 20.', 'Diya 20, Rohan 21, Meera 20, Vihaan 21, Priya 20.'),
    mcq('Does `BETWEEN 10 AND 20` include 10 and 20?', 'Kya `BETWEEN 10 AND 20` mein 10 aur 20 shaamil hain?', [['Yes, both', 'Haan, dono'], ['Only 10', 'Sirf 10'], ['Neither', 'Koi nahi']], 0, 'BETWEEN is inclusive at both ends.', 'BETWEEN dono siron par inclusive hai.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM products WHERE price BETWEEN 1500 AND 1000;', 0, 'The low end must come first; this range is empty.', 'Chhota sira pehle aana chahiye; ye range khaali hai.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM orders WHERE customer_id NOT IN (1, 2, 3);', 5, 'Customers 4, 5, 6 placed orders 6, 7, 8, 11, 12.', 'Customers 4, 5, 6 ke orders 6, 7, 8, 11, 12.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM orders WHERE customer_id NOT IN (1, NULL);', 0, 'NULL in a NOT IN list makes the condition never true.', 'NOT IN list mein NULL condition ko kabhi true nahi hone deta.'),
    mcq("Which matches a timestamp '2026-03-31 18:45:00'?", "Timestamp '2026-03-31 18:45:00' kis se match hota hai?", ["BETWEEN '2026-03-01' AND '2026-03-31'", ">= '2026-03-01' AND < '2026-04-01'"], 1, "The text '2026-03-31 18:45:00' is greater than '2026-03-31'.", "Text '2026-03-31 18:45:00', '2026-03-31' se bada hai."),
    mcq('`x IN (1, 2, 3)` is the same as:', '`x IN (1, 2, 3)` kiske barabar hai?', ['x = 1 AND x = 2 AND x = 3', 'x = 1 OR x = 2 OR x = 3', 'x BETWEEN 1 AND 3 only for whole numbers', 'x > 1 AND x < 3'], 1, 'IN is a chain of = joined by OR.', 'IN, OR se jude = ki ek chain hai.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT * FROM sales WHERE sale_date BETWEEN '2026-03-01' AND '2026-03-31';", 5, 'Sales 11 to 15 are in March.', 'Sales 11 se 15 March mein hain.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT * FROM exam_scores WHERE student_id IN (7, 11);", 4, 'Students 7 and 11 have two scores each.', 'Students 7 aur 11 ke do-do scores hain.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show `name` and `city` of customers from **Delhi, Patna or Kochi** using `IN`.', '`IN` se **Delhi, Patna ya Kochi** ke customers ka `name` aur `city`.', c`SELECT name, city FROM customers WHERE city IN ('Delhi', 'Patna', 'Kochi');`, c`SELECT name, city
FROM customers
WHERE city IN `),
  task('Show `name` and `course` of students in **Data Science or Web Development** using `IN`.', '`IN` se **Data Science ya Web Development** ke students ka `name` aur `course`.', c`SELECT name, course FROM students WHERE course IN ('Data Science', 'Web Development');`),
  task('Show `name` and `price` of products with an `id` of **1, 3, 5 or 7**.', '`id` **1, 3, 5 ya 7** wale products ka `name` aur `price`.', c`SELECT name, price FROM products WHERE id IN (1, 3, 5, 7);`),
  task('Show `name` and `department` of employees **not** in HR, Support or Marketing.', 'HR, Support ya Marketing mein **nahi** wale employees ka `name` aur `department`.', c`SELECT name, department FROM employees WHERE department NOT IN ('HR', 'Support', 'Marketing');`),
  task('Show `name` and `age` of students aged **19 to 21** (inclusive) using `BETWEEN`.', '`BETWEEN` se **19 se 21** (shaamil) umar ke students ka `name` aur `age`.', c`SELECT name, age FROM students WHERE age BETWEEN 19 AND 21;`),
  task('Show `name` and `price` of products priced **100 to 400** inclusive.', '**100 se 400** (shaamil) price wale products ka `name` aur `price`.', c`SELECT name, price FROM products WHERE price BETWEEN 100 AND 400;`),
  task('Show `name` and `salary` of employees earning **60000 to 100000** inclusive.', '**60000 se 100000** (shaamil) kamane wale employees ka `name` aur `salary`.', c`SELECT name, salary FROM employees WHERE salary BETWEEN 60000 AND 100000;`),
  task('Show `name` and `marks` of students whose marks are **outside 60 to 90** (`NOT BETWEEN`).', 'Jinke marks **60 se 90 ke bahar** hain (`NOT BETWEEN`) un students ka `name` aur `marks`.', c`SELECT name, marks FROM students WHERE marks NOT BETWEEN 60 AND 90;`),
  task('Show `id` and `order_date` of orders placed in **January 2026** using `BETWEEN`.', '`BETWEEN` se **January 2026** ke orders ka `id` aur `order_date`.', c`SELECT id, order_date FROM orders WHERE order_date BETWEEN '2026-01-01' AND '2026-01-31';`),
  task('Show `name` and `joined_on` of employees who joined in **2024**, using the safe pattern `>= \'2024-01-01\' AND < \'2025-01-01\'`.', '**2024** mein jude employees ka `name` aur `joined_on`, safe tareeke `>= \'2024-01-01\' AND < \'2025-01-01\'` se.', c`SELECT name, joined_on FROM employees WHERE joined_on >= '2024-01-01' AND joined_on < '2025-01-01';`),
  task('Show `id`, `rep` and `amount` of sales in **April and May 2026**.', '**April aur May 2026** ki sales ka `id`, `rep` aur `amount`.', c`SELECT id, rep, amount FROM sales WHERE sale_date BETWEEN '2026-04-01' AND '2026-05-31';`),
  task('Show `id`, `rep`, `amount` of sales with amount **between 20000 and 30000** made by **Meena, Deepa or Sara**.', '**Meena, Deepa ya Sara** ki **20000 se 30000** wali sales ka `id`, `rep`, `amount`.', c`SELECT id, rep, amount FROM sales WHERE amount BETWEEN 20000 AND 30000 AND rep IN ('Meena', 'Deepa', 'Sara');`),
  task('Show `record_date`, `city`, `temperature` of weather rows from **3 to 5 March 2026**.', '**3 se 5 March 2026** ki weather rows ka `record_date`, `city`, `temperature`.', c`SELECT record_date, city, temperature FROM weather WHERE record_date BETWEEN '2026-03-03' AND '2026-03-05';`),
  task('Show `student_id`, `subject`, `score` for scores **between 85 and 95** in **Maths or English**.', '**Maths ya English** ke **85 se 95** wale scores ka `student_id`, `subject`, `score`.', c`SELECT student_id, subject, score FROM exam_scores WHERE score BETWEEN 85 AND 95 AND subject IN ('Maths', 'English');`),
  task('Show `name` of students whose `name` starts with a letter from **A to K**: use `name >= \'A\' AND name < \'L\'`.', 'Jinka naam **A se K** tak ke letter se shuru ho un students ke `name`: `name >= \'A\' AND name < \'L\'`.', c`SELECT name FROM students WHERE name >= 'A' AND name < 'L';`),
  task('Show every column of payments for **orders 6, 9 and 11**.', '**Orders 6, 9 aur 11** ke payments ke saare columns.', c`SELECT * FROM payments WHERE order_id IN (6, 9, 11);`),
  task('Show `user_id` and `login_date` of logins by users **1 and 3** between **2 and 4 March** inclusive.', 'Users **1 aur 3** ke **2 se 4 March** (shaamil) ke logins ka `user_id` aur `login_date`.', c`SELECT user_id, login_date FROM logins WHERE user_id IN (1, 3) AND login_date BETWEEN '2026-03-02' AND '2026-03-04';`),
  task('Show `name` and `budget` of departments whose budget is **not between 5 and 15 lakh** (500000 to 1500000).', 'Jinka budget **5 se 15 lakh ke beech nahi** (500000 se 1500000) un departments ka `name` aur `budget`.', c`SELECT name, budget FROM departments WHERE budget NOT BETWEEN 500000 AND 1500000;`),
  task('Show `name`, `category`, `stock` of products that are **not** Stationery and whose stock is **between 20 and 60**.', 'Jo Stationery **nahi** aur jinka stock **20 se 60** hai un products ka `name`, `category`, `stock`.', c`SELECT name, category, stock FROM products WHERE category NOT IN ('Stationery') AND stock BETWEEN 20 AND 60;`),
  task('Show every column of transactions **not** of account A102, with amount **1500 to 5000**.', 'Account A102 ke **alawa**, **1500 se 5000** amount wali transactions ke saare columns.', c`SELECT * FROM transactions WHERE account NOT IN ('A102') AND amount BETWEEN 1500 AND 5000;`),
);
