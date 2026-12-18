// SQL › Filtering › WHERE and comparison operators. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('where', 'WHERE: choosing rows with comparisons', 'WHERE: comparison se rows chunna',
  p(`So far every query returned **all** rows. Real questions almost always want **some** rows: students who scored above 80, products that are out of stock, employees in Sales, orders placed after March. The **\`WHERE\`** clause does this: it checks a condition on each row and keeps only the rows where the condition is **true**.

This lesson covers the comparison operators (\`=\`, \`<>\`, \`<\`, \`>\`, \`<=\`, \`>=\`) on numbers, text and dates, comparing two columns, conditions with calculations, quotes inside text, and the order in which SQL reads a query. The next lessons add \`AND\` / \`OR\` / \`NOT\`, \`IN\`, \`BETWEEN\`, \`LIKE\` and \`NULL\`.`,
    `Ab tak har query ne **saari** rows lautayi. Asli sawaal lagbhag hamesha **kuch** rows chahte hain: 80 se zyada wale students, out of stock products, Sales ke employees, March ke baad ke orders. **\`WHERE\`** clause yahi karta hai: har row par ek condition check karta hai aur sirf wo rows rakhta hai jahan condition **true** ho.

Ye lesson comparison operators (\`=\`, \`<>\`, \`<\`, \`>\`, \`<=\`, \`>=\`) ko numbers, text aur dates par, do columns ki tulna, calculation wali conditions, text ke andar quotes, aur SQL query kis kram mein padhta hai, ye sab sikhata hai. Agle lessons \`AND\` / \`OR\` / \`NOT\`, \`IN\`, \`BETWEEN\`, \`LIKE\` aur \`NULL\` jodte hain.`),

  h('The comparison operators', 'Comparison operators'),
  p(`\`WHERE\` comes right after \`FROM\`:

\`\`\`sql
SELECT columns
FROM table
WHERE condition;
\`\`\`

| Operator | Meaning | Example |
|---|---|---|
| \`=\` | equal to | \`city = 'Delhi'\` |
| \`<>\` or \`!=\` | not equal to | \`department <> 'HR'\` |
| \`<\` | less than | \`stock < 50\` |
| \`>\` | greater than | \`salary > 100000\` |
| \`<=\` | less than or equal | \`age <= 19\` |
| \`>=\` | greater than or equal | \`marks >= 80\` |

\`<>\` is the standard "not equal"; \`!=\` also works in almost every database. Note that SQL uses a **single** \`=\` for comparing (Python and JavaScript use \`==\`).`,
    `\`WHERE\` \`FROM\` ke theek baad aata hai:

\`\`\`sql
SELECT columns
FROM table
WHERE condition;
\`\`\`

| Operator | Matlab | Example |
|---|---|---|
| \`=\` | barabar | \`city = 'Delhi'\` |
| \`<>\` ya \`!=\` | barabar nahi | \`department <> 'HR'\` |
| \`<\` | se kam | \`stock < 50\` |
| \`>\` | se zyada | \`salary > 100000\` |
| \`<=\` | kam ya barabar | \`age <= 19\` |
| \`>=\` | zyada ya barabar | \`marks >= 80\` |

\`<>\` standard "barabar nahi" hai; \`!=\` bhi lagbhag har database mein chalta hai. Dhyan do, SQL comparison ke liye **ek** \`=\` use karta hai (Python aur JavaScript \`==\`).`),
  ex('Employees earning more than 1 lakh', '1 lakh se zyada kamane wale employees', c`SELECT name, department, salary
FROM employees
WHERE salary > 100000;`, 3,
    `- For each of the 12 employees, SQL checks \`salary > 100000\`.
- Neha Kapoor (185000), Rahul Mehta (120000) and Tanvi Shah (132000) pass → **3 rows**.
- Numbers are written without quotes and without commas: \`100000\`, not \`'1,00,000'\`.`,
    `- 12 employees mein se har ek ke liye SQL \`salary > 100000\` check karta hai.
- Neha Kapoor (185000), Rahul Mehta (120000) aur Tanvi Shah (132000) paas → **3 rows**.
- Numbers bina quotes aur bina commas ke likhte hain: \`100000\`, \`'1,00,000'\` nahi.`),
  ex('Products running low', 'Kam stock wale products', c`SELECT name, stock
FROM products
WHERE stock < 50;`, 5,
    `- Calculator (40), Laptop stand (20), USB-C cable (0), Backpack (35), Desk lamp (15) → **5 rows**.
- 50 itself would not count: \`<\` is strict. Use \`<=\` to include it.`,
    `- Calculator (40), Laptop stand (20), USB-C cable (0), Backpack (35), Desk lamp (15) → **5 rows**.
- 50 khud nahi ginega: \`<\` sakht hai. Shaamil karna ho to \`<=\` use karo.`),
  ex('Students aged exactly 19', 'Bilkul 19 saal ke students', c`SELECT name, age
FROM students
WHERE age = 19;`, 3,
    `- Aarav, Ananya and Ishita are 19 → **3 rows**.`,
    `- Aarav, Ananya aur Ishita 19 ke hain → **3 rows**.`),

  h('Comparing text', 'Text ki tulna'),
  p(`Text values go in **single quotes**. Two important details:

- **\`=\` on text is case-sensitive in SQLite and PostgreSQL**: \`city = 'delhi'\` finds nothing because the data says \`Delhi\`. MySQL's default settings ignore case, so the same query would match there. When unsure, compare \`lower(city) = 'delhi'\` (string functions come later).
- \`<\` and \`>\` on text compare **alphabetically** (dictionary order): \`name > 'M'\` means names that come after "M" in the dictionary.
- To put a single quote inside text, **double it**: \`'O''Brien'\` is the text O'Brien.`,
    `Text values **single quotes** mein jaati hain. Do zaroori baatein:

- **SQLite aur PostgreSQL mein text par \`=\` case-sensitive hai**: \`city = 'delhi'\` kuch nahi dhoondhta kyunki data mein \`Delhi\` hai. MySQL ki default settings case ignore karti hain, to wahan ye match ho jaata. Pakka na ho to \`lower(city) = 'delhi'\` compare karo (string functions aage aayenge).
- Text par \`<\` aur \`>\` **alphabetically** (dictionary kram) compare karte hain: \`name > 'M'\` matlab wo naam jo dictionary mein "M" ke baad aate hain.
- Text ke andar single quote daalna ho to **use do baar likho**: \`'O''Brien'\` text O'Brien hai.`),
  ex('Everyone outside Engineering', 'Engineering ke bahar sab', c`SELECT name, department
FROM employees
WHERE department <> 'Engineering';`, 8,
    `- 4 of the 12 employees are in Engineering, so **8 rows** remain: Sales, HR, Marketing and Support staff.`,
    `- 12 mein se 4 employees Engineering mein hain, isliye **8 rows** bachti hain: Sales, HR, Marketing aur Support staff.`),
  ex('Case matters for =', '= mein case ka fark padta hai', c`SELECT name, city
FROM students
WHERE city = 'delhi';`, 0,
    `- **0 rows**: the stored value is \`Delhi\` with a capital D. With \`WHERE city = 'Delhi'\` you'd get Aarav and Saanvi.`,
    `- **0 rows**: rakhi gayi value capital D wala \`Delhi\` hai. \`WHERE city = 'Delhi'\` se Aarav aur Saanvi milte.`),
  ex('Names after M in the dictionary', 'Dictionary mein M ke baad wale naam', c`SELECT name
FROM students
WHERE name > 'M';`, 5,
    `- Text comparison goes letter by letter: Meera, Priya, Rohan, Saanvi, Vihaan come after "M" → **5 rows**.
- "Kabir" (K) and "Aarav" (A) come before M, so they are not included.`,
    `- Text comparison letter-by-letter hoti hai: Meera, Priya, Rohan, Saanvi, Vihaan "M" ke baad aate hain → **5 rows**.
- "Kabir" (K) aur "Aarav" (A) M se pehle aate hain, isliye nahi aaye.`),

  h('Comparing dates', 'Dates ki tulna'),
  p(`Dates here are text in the form \`'YYYY-MM-DD'\` (year, month, day). Because the biggest unit comes first, **alphabetical order is the same as time order**, so \`<\`, \`>\` and \`=\` work on dates directly: \`joined_on >= '2023-01-01'\` means "on or after 1 January 2023". Always write the full form with leading zeros (\`'2023-01-09'\`, not \`'2023-1-9'\`).`,
    `Yahan dates \`'YYYY-MM-DD'\` (saal, mahina, din) roop mein text hain. Sabse badi ikaai pehle hai, isliye **alphabetical kram aur samay ka kram ek hi hai**, aur \`<\`, \`>\` aur \`=\` dates par seedhe chalte hain: \`joined_on >= '2023-01-01'\` matlab "1 January 2023 ko ya uske baad". Hamesha poora roop zero ke saath likho (\`'2023-01-09'\`, \`'2023-1-9'\` nahi).`),
  ex('Employees who joined in 2023 or later', '2023 ya baad mein jude employees', c`SELECT name, joined_on
FROM employees
WHERE joined_on >= '2023-01-01';`, 5,
    `- Pooja (2023-01-09), Harsh (2023-06-19), Amit (2024-03-18), Siddharth (2024-08-01), Manoj (2025-02-10) → **5 rows**.`,
    `- Pooja (2023-01-09), Harsh (2023-06-19), Amit (2024-03-18), Siddharth (2024-08-01), Manoj (2025-02-10) → **5 rows**.`),
  ex('Orders on one exact day', 'Ek hi din ke orders', c`SELECT id, customer_id, quantity
FROM orders
WHERE order_date = '2026-02-01';`, 2,
    `- Orders 4 and 5 were both placed by customer 3 on 1 February → **2 rows**.`,
    `- Orders 4 aur 5 dono customer 3 ne 1 February ko diye → **2 rows**.`),

  h('Comparing columns and calculations', 'Columns aur calculations ki tulna'),
  p(`The right side of a comparison doesn't have to be a fixed value. You can compare **two columns** of the same row, or a **calculation**: \`price * stock > 30000\` keeps products whose stock is worth more than ₹30,000.`,
    `Comparison ka right side fixed value hona zaroori nahi. Ek hi row ke **do columns**, ya ek **calculation** compare kar sakte ho: \`price * stock > 30000\` wo products rakhta hai jinka stock ₹30,000 se zyada ka hai.`),
  ex('Stock worth more than ₹30,000', '₹30,000 se zyada ka stock', c`SELECT name, price, stock, price * stock AS stock_value
FROM products
WHERE price * stock > 30000;`, 4,
    `- The calculation runs for each row before the comparison: Gel pen pack 36000, Calculator 38000, Mouse 52425, Backpack 52465 → **4 rows**.`,
    `- Comparison se pehle har row ke liye calculation hoti hai: Gel pen pack 36000, Calculator 38000, Mouse 52425, Backpack 52465 → **4 rows**.`),
  ex('Courses where the fee is more than 300 × weeks', 'Jahan fee 300 × hafton se zyada hai', c`SELECT title, fee, duration_weeks
FROM courses
WHERE fee > 300 * duration_weeks;`, 3,
    `- Two columns of the same row are compared: SQL for Analysts (1499 > 1200), Machine Learning (4999 > 4800), Cyber Security (3999 > 3000) → **3 rows**. Web Development: 2999 is not more than 3600.`,
    `- Ek hi row ke do columns compare hote hain: SQL for Analysts (1499 > 1200), Machine Learning (4999 > 4800), Cyber Security (3999 > 3000) → **3 rows**. Web Development: 2999, 3600 se zyada nahi.`),

  h('The order SQL reads a query', 'SQL query kis kram mein padhta hai'),
  p(`You **write** \`SELECT … FROM … WHERE\`, but the database **runs** it as:

1. **FROM**: pick the table.
2. **WHERE**: throw away rows that fail the condition.
3. **SELECT**: work out the columns and aliases for the rows that are left.

Because \`WHERE\` runs before \`SELECT\`, standard SQL (MySQL, PostgreSQL, SQL Server) does **not** let \`WHERE\` use an alias made in \`SELECT\`: repeat the expression instead (\`WHERE price * stock > 30000\`). SQLite is relaxed and accepts \`WHERE stock_value > 30000\`, but don't rely on it if your code may run elsewhere.`,
    `Aap \`SELECT … FROM … WHERE\` **likhte** ho, lekin database ise aise **chalata** hai:

1. **FROM**: table chuno.
2. **WHERE**: jo rows condition mein fail hon unhe hata do.
3. **SELECT**: bachi rows ke liye columns aur aliases nikaalo.

\`WHERE\`, \`SELECT\` se pehle chalta hai, isliye standard SQL (MySQL, PostgreSQL, SQL Server) \`WHERE\` mein \`SELECT\` ka banaya alias use **nahi** karne deta: expression dobara likho (\`WHERE price * stock > 30000\`). SQLite dheela hai aur \`WHERE stock_value > 30000\` maan leta hai, lekin agar code kahin aur chal sakta hai to is par bharosa mat karo.`),
  other('Fails in MySQL and PostgreSQL', 'MySQL aur PostgreSQL mein fail', c`SELECT name, price * stock AS stock_value
FROM products
WHERE stock_value > 30000;   -- MySQL: Unknown column 'stock_value' in 'where clause'`),
  tip(`Filter in SQL, not later in Python or Excel. \`WHERE\` lets the database send only the rows you need, which matters when a table has millions of rows.`,
    `SQL mein hi filter karo, baad mein Python ya Excel mein nahi. \`WHERE\` se database sirf zaroori rows bhejta hai, jo tab bahut maayne rakhta hai jab table mein laakhon rows hon.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT name FROM students WHERE marks >= 90;", 3, 'Diya 92, Ananya 95, Priya 91.', 'Diya 92, Ananya 95, Priya 91.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT name FROM employees WHERE city = 'Mumbai';", 3, 'Vikram, Pooja, Farah.', 'Vikram, Pooja, Farah.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT name FROM products WHERE category = 'electronics';", 0, '= is case-sensitive here; the data says Electronics.', 'Yahan = case-sensitive hai; data mein Electronics likha hai.'),
    valq('What value does this return?', 'Ye kya value lautata hai?', "SELECT name FROM employees WHERE salary = 45000;", 'Manoj Yadav', 'Only Manoj earns exactly 45000.', 'Sirf Manoj bilkul 45000 kamata hai.'),
    mcq('Which operator means "not equal" in standard SQL?', 'Standard SQL mein "barabar nahi" ka operator?', ['=!', '<>', '=/=', '!=='], 1, '<> is standard; != also works almost everywhere.', '<> standard hai; != bhi lagbhag har jagah chalta hai.'),
    mcq('How do you write the text O\'Brien in SQL?', 'SQL mein text O\'Brien kaise likhein?', ["'O'Brien'", "'O''Brien'", '"O\'Brien"', "'O\\'Brien'"], 1, 'Double the single quote inside text.', 'Text ke andar single quote do baar likho.'),
    mcq('In which order does the database process these clauses?', 'Database in clauses ko kis kram mein chalata hai?', ['SELECT, FROM, WHERE', 'FROM, WHERE, SELECT', 'WHERE, FROM, SELECT', 'FROM, SELECT, WHERE'], 1, 'FROM picks rows, WHERE filters them, SELECT builds the columns.', 'FROM rows chunta hai, WHERE filter karta hai, SELECT columns banata hai.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT * FROM orders WHERE order_date < '2026-02-01';", 3, 'Orders 1, 2 (3 Jan) and 3 (15 Jan).', 'Orders 1, 2 (3 Jan) aur 3 (15 Jan).'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT * FROM weather WHERE temperature >= 31;", 7, 'Delhi has 2 such days (31, 33) and Mumbai 5.', 'Delhi mein aise 2 din (31, 33) aur Mumbai mein 5.'),
    mcq('`WHERE price = \'60\'` (number in quotes) in SQLite:', 'SQLite mein `WHERE price = \'60\'` (quotes mein number):', [['Error', 'Error'], ['Matches the Notebook, because the column converts the text to a number', 'Notebook se match karta hai, kyunki column text ko number bana deta hai'], ['Never matches', 'Kabhi match nahi karta']], 1,
      'A column with numeric affinity converts \'60\' to 60 for the comparison. Still, write numbers without quotes.', 'Numeric affinity wala column comparison ke liye \'60\' ko 60 bana deta hai. Phir bhi numbers bina quotes likho.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show the `name` and `marks` of students with **more than 85** marks.', '**85 se zyada** marks wale students ka `name` aur `marks` dikhao.', c`SELECT name, marks FROM students WHERE marks > 85;`, c`SELECT name, marks
FROM students
WHERE `),
  task('Show the `name` and `price` of products that cost **exactly 120**.', '**Bilkul 120** ke products ka `name` aur `price`.', c`SELECT name, price FROM products WHERE price = 120;`),
  task('Show the `name` of every employee who works in **HR**.', '**HR** mein kaam karne wale har employee ka `name`.', c`SELECT name FROM employees WHERE department = 'HR';`),
  task('Show the `name` and `city` of customers who are **not** from Delhi.', 'Jo customers Delhi ke **nahi** hain unka `name` aur `city`.', c`SELECT name, city FROM customers WHERE city <> 'Delhi';`),
  task('Show the `name` and `age` of students who are **20 or younger**.', '**20 ya kam** umar ke students ka `name` aur `age`.', c`SELECT name, age FROM students WHERE age <= 20;`),
  task('Show the `name` and `stock` of products that are **out of stock** (stock is 0).', '**Out of stock** (stock 0) products ka `name` aur `stock`.', c`SELECT name, stock FROM products WHERE stock = 0;`),
  task('Show every column of orders with a `quantity` of **more than 1**.', '`quantity` **1 se zyada** wale orders ke saare columns.', c`SELECT * FROM orders WHERE quantity > 1;`),
  task('Show the `title` and `fee` of courses that cost **at least 3000**.', '**Kam se kam 3000** wale courses ka `title` aur `fee`.', c`SELECT title, fee FROM courses WHERE fee >= 3000;`),
  task('Show the `title` of the **free** course (fee 0).', '**Free** course (fee 0) ka `title`.', c`SELECT title FROM courses WHERE fee = 0;`),
  task('Show the `name` and `joined_on` of employees who joined **before 2020**.', '**2020 se pehle** jude employees ka `name` aur `joined_on`.', c`SELECT name, joined_on FROM employees WHERE joined_on < '2020-01-01';`),
  task('Show the `name` and `joined_on` of customers who joined **after 30 June 2025** (not on it).', '**30 June 2025 ke baad** (us din nahi) jude customers ka `name` aur `joined_on`.', c`SELECT name, joined_on FROM customers WHERE joined_on > '2025-06-30';`),
  task('Show all sales (`*`) with an `amount` of **50000 or more**.', '`amount` **50000 ya zyada** wali saari sales (`*`).', c`SELECT * FROM sales WHERE amount >= 50000;`),
  task('Show the `id`, `rep` and `amount` of sales made by **Arjun**.', '**Arjun** ki sales ka `id`, `rep` aur `amount`.', c`SELECT id, rep, amount FROM sales WHERE rep = 'Arjun';`),
  task('Show the `record_date` and `temperature` of **Mumbai** weather rows.', '**Mumbai** weather rows ka `record_date` aur `temperature`.', c`SELECT record_date, temperature FROM weather WHERE city = 'Mumbai';`),
  task('Show the `id`, `account` and `amount` of **withdrawals** (`txn_type` is `withdrawal`).', '**Withdrawals** (`txn_type` = `withdrawal`) ka `id`, `account` aur `amount`.', c`SELECT id, account, amount FROM transactions WHERE txn_type = 'withdrawal';`),
  task('Show `student_id`, `subject` and `score` of every exam score of **90 or above**.', 'Har us exam score ka `student_id`, `subject` aur `score` jo **90 ya zyada** ho.', c`SELECT student_id, subject, score FROM exam_scores WHERE score >= 90;`),
  task('Show `name`, `price` and `stock` of products whose **stock is more than 5 times the price divided by 10** — that is, `stock * 10 > price * 5`.', 'Un products ka `name`, `price` aur `stock` jahan `stock * 10 > price * 5`.', c`SELECT name, price, stock FROM products WHERE stock * 10 > price * 5;`),
  task('Show `name` and `budget` of departments with a budget **under 10 lakh** (1000000).', '**10 lakh (1000000) se kam** budget wale departments ka `name` aur `budget`.', c`SELECT name, budget FROM departments WHERE budget < 1000000;`),
  task('Show the `id`, `method` and `amount` of payments **made by Card**.', '**Card** se hue payments ka `id`, `method` aur `amount`.', c`SELECT id, method, amount FROM payments WHERE method = 'Card';`),
  task('Show the `name` of students whose name comes **before "D"** in the dictionary (`name < \'D\'`).', 'Dictionary mein **"D" se pehle** aane wale students ke `name` (`name < \'D\'`).', c`SELECT name FROM students WHERE name < 'D';`),
  task('Show `name` and monthly salary `salary / 12.0` named `monthly` for employees whose monthly salary is **above 10000**. (Repeat the expression in WHERE.)', 'Jinki monthly salary **10000 se zyada** hai un employees ka `name` aur `salary / 12.0` (naam `monthly`). (WHERE mein expression dobara likho.)', c`SELECT name, salary / 12.0 AS monthly FROM employees WHERE salary / 12.0 > 10000;`),
);
