// SQL › Getting started › SELECT in depth: calculated columns, aliases and literal values. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('select', 'SELECT in depth: calculated columns and aliases', 'SELECT gehraai se: calculated columns aur aliases',
  p(`\`SELECT\` does much more than copy columns. Each item in the \`SELECT\` list can be an **expression**: a calculation, a joined-up piece of text or a fixed value. The database works it out **for every row** and shows it as a new column in the result. The table itself is not changed.

This is how analysts answer questions like "what is each product's price with 18% GST?", "how much stock value do we hold?" or "show the full name as 'Name (City)'". In this lesson you'll learn arithmetic in \`SELECT\`, naming result columns with **\`AS\`**, joining text with **\`||\`**, fixed (literal) values, \`SELECT\` without a table, and table-qualified names like \`students.name\`.`,
    `\`SELECT\` sirf columns copy nahi karta. \`SELECT\` list ka har item ek **expression** ho sakta hai: koi calculation, joda hua text ya fixed value. Database ise **har row ke liye** nikaalta hai aur result mein naye column ki tarah dikhata hai. Asli table nahi badalti.

Isi tarah analysts aise sawaal hal karte hain: "har product ka 18% GST ke saath price kya hai?", "humare paas kitne ka stock hai?" ya "poora naam 'Name (City)' ki tarah dikhao". Is lesson mein seekhoge: \`SELECT\` mein arithmetic, **\`AS\`** se result columns ka naam, **\`||\`** se text jodna, fixed (literal) values, table ke bina \`SELECT\`, aur \`students.name\` jaise table-qualified naam.`),

  h('Arithmetic in SELECT', 'SELECT mein arithmetic'),
  p(`You can use the usual operators on number columns:

| Operator | Meaning | Example | Result |
|---|---|---|---|
| \`+\` | add | \`stock + 10\` | 10 more |
| \`-\` | subtract | \`price - 50\` | 50 less |
| \`*\` | multiply | \`price * stock\` | stock value |
| \`/\` | divide | \`salary / 12\` | per month |
| \`%\` | remainder | \`stock % 7\` | what's left after dividing by 7 |

Normal maths rules apply: \`*\`, \`/\` and \`%\` happen before \`+\` and \`-\`, and **parentheses** change the order: \`2 + 3 * 4\` is 14, \`(2 + 3) * 4\` is 20.`,
    `Number columns par aam operators chalte hain:

| Operator | Matlab | Example | Result |
|---|---|---|---|
| \`+\` | jodna | \`stock + 10\` | 10 zyada |
| \`-\` | ghatana | \`price - 50\` | 50 kam |
| \`*\` | guna | \`price * stock\` | stock ki value |
| \`/\` | bhaag | \`salary / 12\` | har mahine |
| \`%\` | sheshphal | \`stock % 7\` | 7 se bhaag ke baad kya bacha |

Maths ke niyam lagte hain: \`*\`, \`/\` aur \`%\` pehle, \`+\` aur \`-\` baad mein, aur **brackets** kram badal dete hain: \`2 + 3 * 4\` = 14, \`(2 + 3) * 4\` = 20.`),
  ex('Stock value of each product', 'Har product ki stock value', c`SELECT name, price, stock, price * stock
FROM products;`, 10,
    `- \`price * stock\` is calculated separately for every row: Notebook 60 × 500 = 30000, Backpack 1499 × 35 = 52465.
- The new column's title is the expression itself, \`price * stock\`. Next we give it a proper name.
- USB-C cable: 299 × 0 = 0.`,
    `- \`price * stock\` har row ke liye alag nikalta hai: Notebook 60 × 500 = 30000, Backpack 1499 × 35 = 52465.
- Naye column ka title khud expression hai, \`price * stock\`. Aage ise sahi naam denge.
- USB-C cable: 299 × 0 = 0.`),

  h('Naming result columns with AS', 'AS se result columns ka naam'),
  p(`**\`AS\`** gives a result column a name, called an **alias**: \`price * stock AS stock_value\`. Aliases make results readable and are required when another tool (Excel, pandas, a dashboard) reads your columns by name.

- \`AS\` is optional: \`price * stock stock_value\` works too, but writing \`AS\` is clearer.
- An alias with spaces or capitals needs **double quotes**: \`AS "Stock Value"\`.
- You can alias plain columns as well: \`name AS product\`.
- An alias only renames the **result**. The table's columns keep their names.`,
    `**\`AS\`** result column ko naam deta hai, jise **alias** kehte hain: \`price * stock AS stock_value\`. Aliases se result padhne layak banta hai, aur jab koi doosra tool (Excel, pandas, dashboard) columns naam se padhe tab zaroori hain.

- \`AS\` optional hai: \`price * stock stock_value\` bhi chalta hai, lekin \`AS\` likhna zyada saaf hai.
- Spaces ya capitals wale alias ko **double quotes** chahiye: \`AS "Stock Value"\`.
- Saade columns ko bhi alias de sakte ho: \`name AS product\`.
- Alias sirf **result** ka naam badalta hai. Table ke columns ke naam wahi rehte hain.`),
  ex('Price with 18% GST', '18% GST ke saath price', c`SELECT name,
       price,
       price * 1.18 AS price_with_gst
FROM products;`, 10,
    `- \`price * 1.18\` adds 18%: 60 → 70.8, 950 → 1121.
- \`AS price_with_gst\` names the column. Some values show many decimals (699 × 1.18 = 824.8199999…): computers store decimals in binary. The \`ROUND(x, 2)\` function, coming in the numbers lesson, fixes the display.`,
    `- \`price * 1.18\` 18% jodta hai: 60 → 70.8, 950 → 1121.
- \`AS price_with_gst\` column ka naam rakhta hai. Kuch values mein bahut decimals dikhte hain (699 × 1.18 = 824.8199999…): computer decimals binary mein rakhta hai. \`ROUND(x, 2)\` function, numbers lesson mein, ise theek dikhata hai.`),
  ex('Aliases with spaces, and renamed columns', 'Spaces wale aliases, aur badle naam', c`SELECT name AS "Employee",
       department AS team,
       salary AS "Yearly salary",
       salary / 12.0 AS "Monthly salary"
FROM employees;`, 12,
    `- \`"Employee"\` and \`"Yearly salary"\` are in double quotes because of the capital letter and the space.
- \`team\` needs no quotes: one lowercase word.
- \`salary / 12.0\` gives the monthly pay with decimals (185000 / 12.0 = 15416.67…). Why \`12.0\` and not \`12\`? See the next part.`,
    `- \`"Employee"\` aur \`"Yearly salary"\` double quotes mein hain kyunki capital letter aur space hai.
- \`team\` ko quotes nahi chahiye: ek lowercase shabd.
- \`salary / 12.0\` decimals ke saath monthly pay deta hai (185000 / 12.0 = 15416.67…). \`12\` kyun nahi, \`12.0\` kyun? Agle hisse mein dekho.`),

  h('Watch out: whole-number division', 'Dhyan do: poore numbers ka bhaag'),
  p(`In SQLite (and PostgreSQL and SQL Server), dividing **two whole numbers** gives a **whole number**: the decimal part is thrown away. \`7 / 2\` is **3**, not 3.5. To keep the decimals, make one side a decimal: \`7 / 2.0\` or \`price * 1.0 / stock\`. MySQL is different: its \`/\` always keeps decimals, and \`DIV\` does whole-number division.`,
    `SQLite (aur PostgreSQL, SQL Server) mein **do poore numbers** ka bhaag **poora number** deta hai: decimal hissa phenk diya jaata hai. \`7 / 2\` **3** hai, 3.5 nahi. Decimals rakhne ke liye ek taraf decimal banao: \`7 / 2.0\` ya \`price * 1.0 / stock\`. MySQL alag hai: uska \`/\` hamesha decimals rakhta hai, aur \`DIV\` poore number wala bhaag karta hai.`),
  ex('Fee per week: whole vs decimal division', 'Har hafte ki fee: poora vs decimal bhaag', c`SELECT title,
       fee / duration_weeks       AS per_week_whole,
       fee * 1.0 / duration_weeks AS per_week_exact
FROM courses;`, 5,
    `- SQL for Analysts: 1499 / 4 = **374** (whole), but 1499 × 1.0 / 4 = **374.75**.
- Multiplying by \`1.0\` first turns the value into a decimal, so the division keeps the fraction.
- Python Basics is free: 0 / 6 = 0 either way.`,
    `- SQL for Analysts: 1499 / 4 = **374** (poora), lekin 1499 × 1.0 / 4 = **374.75**.
- Pehle \`1.0\` se guna karne se value decimal ban jaati hai, to bhaag mein fraction bacha rehta hai.
- Python Basics free hai: 0 / 6 = 0 dono tarah.`),

  h('Joining text with ||', '|| se text jodna'),
  p(`**\`||\`** joins (concatenates) text: \`'Data' || ' ' || 'Science'\` gives \`'Data Science'\`. Numbers are turned into text automatically: \`'Stock: ' || stock\`. SQLite also has \`concat(a, b, ...)\`, which treats NULL as empty text.

In **MySQL**, \`||\` means OR by default, so you write \`CONCAT(a, ' ', b)\` there. PostgreSQL and Oracle use \`||\` like SQLite.`,
    `**\`||\`** text jodta hai (concatenate): \`'Data' || ' ' || 'Science'\` se \`'Data Science'\` banta hai. Numbers apne aap text ban jaate hain: \`'Stock: ' || stock\`. SQLite mein \`concat(a, b, ...)\` bhi hai, jo NULL ko khaali text maanta hai.

**MySQL** mein \`||\` default roop se OR hai, isliye wahan \`CONCAT(a, ' ', b)\` likhte hain. PostgreSQL aur Oracle SQLite ki tarah \`||\` use karte hain.`),
  ex('Name with city in brackets', 'Naam ke saath bracket mein city', c`SELECT name || ' (' || city || ')' AS student
FROM students;`, 12,
    `- Four pieces are glued together: the name, the text \`' ('\`, the city, and \`')'\`.
- Result: \`Aarav Sharma (Delhi)\`, \`Diya Patel (Ahmedabad)\`, … **12 rows**, one column called \`student\`.
- The spaces inside \`' ('\` matter: text in quotes is copied exactly.`,
    `- Chaar tukde jude: naam, text \`' ('\`, city, aur \`')'\`.
- Result: \`Aarav Sharma (Delhi)\`, \`Diya Patel (Ahmedabad)\`, … **12 rows**, ek column \`student\`.
- \`' ('\` ke andar ka space zaroori hai: quotes ka text bilkul waisa hi copy hota hai.`),
  ex('A sentence for every product', 'Har product ke liye ek vaakya', c`SELECT name || ' costs Rs ' || price || ' and ' || stock || ' are left' AS line
FROM products;`, 10,
    `- Numbers (\`price\`, \`stock\`) are converted to text while joining: "Notebook (200 pages) costs Rs 60 and 500 are left".`,
    `- Jodte waqt numbers (\`price\`, \`stock\`) text ban jaate hain: "Notebook (200 pages) costs Rs 60 and 500 are left".`),
  other('The same in MySQL', 'Yahi MySQL mein', c`SELECT CONCAT(name, ' (', city, ')') AS student
FROM students;`),

  h('Literal values and SELECT without FROM', 'Literal values aur FROM ke bina SELECT'),
  p(`A **literal** is a fixed value written in the query: \`5\`, \`2.5\`, \`'India'\`. Put one in the \`SELECT\` list and every row gets the same value, which is useful for labelling rows (for example before combining two results).

You can even \`SELECT\` without any table to use the database as a calculator: \`SELECT 2 + 3;\` (SQLite, MySQL, PostgreSQL, SQL Server). Oracle needs a dummy table: \`SELECT 2 + 3 FROM dual;\``,
    `**Literal** query mein likhi fixed value hai: \`5\`, \`2.5\`, \`'India'\`. Ise \`SELECT\` list mein daalo to har row ko wahi value milti hai, jo rows par label lagane mein kaam aata hai (jaise do results milane se pehle).

Aap bina table ke bhi \`SELECT\` kar sakte ho, database ko calculator ki tarah: \`SELECT 2 + 3;\` (SQLite, MySQL, PostgreSQL, SQL Server). Oracle ko dummy table chahiye: \`SELECT 2 + 3 FROM dual;\``),
  ex('A label on every row', 'Har row par label', c`SELECT name, 'India' AS country, 2026 AS year
FROM customers;`, 6,
    `- \`'India'\` and \`2026\` are literals: each of the **6 rows** gets the same two values.`,
    `- \`'India'\` aur \`2026\` literals hain: **6 rows** mein se har ek ko wahi do values milti hain.`),
  ex('SQL as a calculator', 'SQL calculator ki tarah', c`SELECT 2 + 3 * 4      AS a,
       (2 + 3) * 4    AS b,
       17 % 5         AS remainder,
       7 / 2          AS whole,
       7 / 2.0        AS exact,
       'Code' || 'Seekho' AS joined;`, 1,
    `- No \`FROM\`, so there is exactly **1 row**.
- a = 14, b = 20, remainder = 2, whole = 3, exact = 3.5, joined = CodeSeekho.`,
    `- \`FROM\` nahi, isliye bilkul **1 row**.
- a = 14, b = 20, remainder = 2, whole = 3, exact = 3.5, joined = CodeSeekho.`),

  h('Table names in front of columns', 'Columns ke aage table ka naam'),
  p(`You can write a column as \`table.column\`, such as \`students.name\`. You can also give the **table** a short alias, \`FROM students AS s\`, and then write \`s.name\`. With one table it is optional; with joins (two or more tables that both have a \`name\` column) it is necessary, so it is good to get used to it now.`,
    `Column ko \`table.column\` likh sakte ho, jaise \`students.name\`. **Table** ko chhota alias bhi de sakte ho, \`FROM students AS s\`, phir \`s.name\` likho. Ek table ke saath ye optional hai; joins mein (do ya zyada tables jinme dono mein \`name\` column ho) zaroori hai, isliye abhi se aadat daal lo.`),
  ex('Qualified names with a table alias', 'Table alias ke saath qualified naam', c`SELECT s.name, s.course, s.marks
FROM students AS s;`, 12,
    `- \`AS s\` gives the table a nickname; \`s.name\` means "the name column of s". Same 12 rows as \`SELECT name, course, marks FROM students\`.`,
    `- \`AS s\` table ko chhota naam deta hai; \`s.name\` matlab "s ka name column". Wahi 12 rows jo \`SELECT name, course, marks FROM students\` se.`),
  tip(`Calculated columns don't change the table. To store a calculated value permanently you would use \`UPDATE\` or add a column; both come later.`,
    `Calculated columns table ko nahi badalte. Calculated value hamesha ke liye rakhni ho to \`UPDATE\` ya naya column chahiye; dono aage aayenge.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT 10 / 4;', 2, 'Both are whole numbers, so the decimal part is dropped.', 'Dono poore numbers hain, isliye decimal hissa hat jaata hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT 10 / 4.0;', 2.5, 'One side is a decimal, so the result keeps the fraction.', 'Ek taraf decimal hai, isliye result mein fraction rehta hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT 3 + 2 * 5;', 13, 'Multiplication first: 2 × 5 = 10, then + 3.', 'Pehle guna: 2 × 5 = 10, phir + 3.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT 23 % 4;', 3, '23 = 4 × 5 + 3.', '23 = 4 × 5 + 3.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT 'Row ' || 5;", 'Row 5', 'The number 5 becomes text and is joined.', 'Number 5 text banke jud jaata hai.'),
    mcq('Which alias needs double quotes?', 'Kis alias ko double quotes chahiye?', ['total', 'stock_value', 'Total Price', 'gst'], 2,
      'It has a space and capitals.', 'Isme space aur capitals hain.'),
    mcq('Does `SELECT price * 2 AS double_price FROM products` change the prices in the table?', 'Kya `SELECT price * 2 AS double_price FROM products` table ke prices badalta hai?', [['Yes', 'Haan'], ['No, only the result shows the new value', 'Nahi, sirf result mein nayi value dikhti hai']], 1,
      'SELECT only reads. Changing data needs UPDATE.', 'SELECT sirf padhta hai. Data badalne ke liye UPDATE chahiye.'),
    mcq('How do you join text in MySQL?', 'MySQL mein text kaise jodte hain?', ["'a' || 'b'", "CONCAT('a', 'b')", "'a' + 'b'", "JOIN('a', 'b')"], 1,
      'In MySQL || means OR by default; use CONCAT.', 'MySQL mein || default roop se OR hai; CONCAT use karo.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT 'hello' AS greeting;", 1, 'No table: one row.', 'Table nahi: ek row.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT 'hello' AS greeting FROM products;", 10, 'One row per product, each with the same literal.', 'Har product ki ek row, har ek mein wahi literal.'),
    valq('What is the first value?', 'Pehli value kya hai?', 'SELECT price * stock AS v FROM products;', 30000, 'Notebook: 60 × 500.', 'Notebook: 60 × 500.'),
    mcq('Which database needs `FROM dual` for a query without a table?', 'Bina table wali query ke liye kis database ko `FROM dual` chahiye?', ['SQLite', 'MySQL', 'Oracle', 'PostgreSQL'], 2,
      'Oracle requires a FROM clause; dual is its one-row dummy table.', 'Oracle ko FROM chahiye; dual uski ek-row wali dummy table hai.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each product\'s `name` and its `price` plus 50, named `new_price`.', 'Har product ka `name` aur uska `price` + 50, naam `new_price`.', c`SELECT name, price + 50 AS new_price FROM products;`, c`SELECT name,
FROM products;`),
  task('Show each product\'s `name` and **stock value** (`price * stock`) named `stock_value`.', 'Har product ka `name` aur **stock value** (`price * stock`), naam `stock_value`.', c`SELECT name, price * stock AS stock_value FROM products;`),
  task('Show each product\'s `name` and price with 18% GST (`price * 1.18`) named `with_gst`.', 'Har product ka `name` aur 18% GST wala price (`price * 1.18`), naam `with_gst`.', c`SELECT name, price * 1.18 AS with_gst FROM products;`),
  task('Show each employee\'s `name` and a 10% raised salary (`salary * 1.1`) named `new_salary`.', 'Har employee ka `name` aur 10% badhi salary (`salary * 1.1`), naam `new_salary`.', c`SELECT name, salary * 1.1 AS new_salary FROM employees;`),
  task('Show each employee\'s `name` and **monthly** salary with decimals (`salary / 12.0`) named `monthly`.', 'Har employee ka `name` aur decimals ke saath **monthly** salary (`salary / 12.0`), naam `monthly`.', c`SELECT name, salary / 12.0 AS monthly FROM employees;`),
  task('Show each course\'s `title` and the exact fee per week (`fee * 1.0 / duration_weeks`) named `per_week`.', 'Har course ka `title` aur har hafte ki exact fee (`fee * 1.0 / duration_weeks`), naam `per_week`.', c`SELECT title, fee * 1.0 / duration_weeks AS per_week FROM courses;`),
  task('Show each course\'s `title` and its length in **days** (`duration_weeks * 7`) named `days`.', 'Har course ka `title` aur uski lambai **dinon** mein (`duration_weeks * 7`), naam `days`.', c`SELECT title, duration_weeks * 7 AS days FROM courses;`),
  task('Show each student\'s `name` and how many marks they are short of 100 (`100 - marks`) named `to_full`.', 'Har student ka `name` aur 100 se kitne marks kam hain (`100 - marks`), naam `to_full`.', c`SELECT name, 100 - marks AS to_full FROM students;`),
  task('Show each student\'s `name` and their age **next year** (`age + 1`) named `next_age`.', 'Har student ka `name` aur **agle saal** ki umar (`age + 1`), naam `next_age`.', c`SELECT name, age + 1 AS next_age FROM students;`),
  task('Show one column `label` like `Aarav Sharma - Data Science` (name, space, dash, space, course) for every student.', 'Har student ke liye ek column `label` jaise `Aarav Sharma - Data Science` (name, space, dash, space, course).', c`SELECT name || ' - ' || course AS label FROM students;`),
  task('Show one column `place` like `Ravi Kumar from Delhi` for every customer.', 'Har customer ke liye ek column `place` jaise `Ravi Kumar from Delhi`.', c`SELECT name || ' from ' || city AS place FROM customers;`),
  task('Show each product\'s `name` with a column `price_tag` like `Rs 60`.', 'Har product ka `name` aur column `price_tag` jaise `Rs 60`.', c`SELECT name, 'Rs ' || price AS price_tag FROM products;`),
  task('Show every customer\'s `name` next to a literal column `shop` with the value `CodeSeekho Store`.', 'Har customer ke `name` ke saath literal column `shop` jiski value `CodeSeekho Store` ho.', c`SELECT name, 'CodeSeekho Store' AS shop FROM customers;`),
  task('Without any table, calculate `(15 + 5) * 3` named `answer`.', 'Bina table ke `(15 + 5) * 3` nikaalo, naam `answer`.', c`SELECT (15 + 5) * 3 AS answer;`),
  task('Without any table, show `29 / 4` and `29 % 4` as columns `quotient` and `remainder` (whole-number division).', 'Bina table ke `29 / 4` aur `29 % 4` ko `quotient` aur `remainder` columns mein dikhao (poora bhaag).', c`SELECT 29 / 4 AS quotient, 29 % 4 AS remainder;`),
  task('For each order show `id`, `quantity` and `quantity * 2` named `doubled`.', 'Har order ka `id`, `quantity` aur `quantity * 2` (naam `doubled`) dikhao.', c`SELECT id, quantity, quantity * 2 AS doubled FROM orders;`),
  task('Show each department\'s `name` and budget in **lakhs** (`budget / 100000.0`) named `budget_lakh`.', 'Har department ka `name` aur budget **lakh** mein (`budget / 100000.0`), naam `budget_lakh`.', c`SELECT name, budget / 100000.0 AS budget_lakh FROM departments;`),
  task('Show each sale\'s `id`, `rep` and a 5% commission (`amount * 0.05`) named `commission`.', 'Har sale ka `id`, `rep` aur 5% commission (`amount * 0.05`), naam `commission`.', c`SELECT id, rep, amount * 0.05 AS commission FROM sales;`),
  task('Show each weather row\'s `city`, `record_date` and temperature in **Fahrenheit** (`temperature * 9.0 / 5 + 32`) named `fahrenheit`.', 'Har weather row ka `city`, `record_date` aur **Fahrenheit** mein temperature (`temperature * 9.0 / 5 + 32`), naam `fahrenheit`.', c`SELECT city, record_date, temperature * 9.0 / 5 + 32 AS fahrenheit FROM weather;`),
  task('Using the table alias `e`, show `e.name` and `e.city` for every employee (write `FROM employees AS e`).', 'Table alias `e` ke saath har employee ka `e.name` aur `e.city` dikhao (`FROM employees AS e` likho).', c`SELECT e.name, e.city FROM employees AS e;`),
  task('Show each student\'s `name` and `marks` out of 100 turned into a score out of 10 with decimals (`marks / 10.0`) named `out_of_10`.', 'Har student ka `name` aur 100 mein se marks ko 10 mein se score decimals ke saath (`marks / 10.0`), naam `out_of_10`.', c`SELECT name, marks / 10.0 AS out_of_10 FROM students;`),
);
