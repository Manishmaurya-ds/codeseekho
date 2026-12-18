// SQL › Sorting and limiting › ORDER BY in depth. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('order-limit', 'ORDER BY: sorting results', 'ORDER BY: results ko sort karna',
  p(`A table has **no guaranteed order**. If you don't ask for one, the database returns rows in whatever order is fastest for it, and that order can change when data or indexes change. Whenever order matters (a leaderboard, the latest orders, the cheapest products), you must say so with **\`ORDER BY\`**.

This lesson covers ascending and descending order, sorting by several columns, by calculations, by aliases and by column position, how text, dates and NULLs sort, case-insensitive sorting, and custom orders with \`CASE\`.`,
    `Table ka **koi pakka kram nahi** hota. Agar aap kram nahi maangte, to database rows usi kram mein deta hai jo uske liye sabse tez ho, aur data ya indexes badalne par wo kram badal sakta hai. Jab bhi kram maayne rakhe (leaderboard, latest orders, sabse saste products), **\`ORDER BY\`** se batana zaroori hai.

Ye lesson ascending aur descending kram, kai columns se sort, calculations, aliases aur column position se sort, text, dates aur NULLs kaise sort hote hain, case-insensitive sorting, aur \`CASE\` se apna kram sikhata hai.`),

  h('ASC and DESC', 'ASC aur DESC'),
  p(`\`ORDER BY column\` sorts **ascending** (\`ASC\`): small to big, A to Z, old to new. That is the default, so \`ASC\` is usually left out. Add **\`DESC\`** for descending: big to small, Z to A, new to old. \`ORDER BY\` comes **after** \`WHERE\`:

\`\`\`sql
SELECT … FROM … WHERE … ORDER BY … ;
\`\`\``,
    `\`ORDER BY column\` **ascending** (\`ASC\`) sort karta hai: chhote se bade, A se Z, purane se naye. Ye default hai, isliye \`ASC\` aksar nahi likhte. Descending ke liye **\`DESC\`** jodo: bade se chhote, Z se A, naye se purane. \`ORDER BY\`, \`WHERE\` ke **baad** aata hai:

\`\`\`sql
SELECT … FROM … WHERE … ORDER BY … ;
\`\`\``),
  ex('Cheapest products first', 'Sabse saste products pehle', c`SELECT name, price
FROM products
ORDER BY price;`, 10,
    `- Ascending by default: Notebook 60, Gel pen pack 120, Geometry box 150, … Backpack 1499 last.`,
    `- Default ascending: Notebook 60, Gel pen pack 120, Geometry box 150, … Backpack 1499 aakhir mein.`),
  ex('Highest salary first', 'Sabse zyada salary pehle', c`SELECT name, salary
FROM employees
ORDER BY salary DESC;`, 12,
    `- \`DESC\` reverses the order: Neha 185000, Tanvi 132000, Rahul 120000, … Manoj 45000.`,
    `- \`DESC\` kram ulta karta hai: Neha 185000, Tanvi 132000, Rahul 120000, … Manoj 45000.`),
  ex('Filter, then sort', 'Pehle filter, phir sort', c`SELECT name, marks
FROM students
WHERE course = 'Data Science'
ORDER BY marks DESC;`, 4,
    `- WHERE keeps the 4 Data Science students, then ORDER BY sorts only them: Aarav 88, Meera 81, Rohan 76, Ishita NULL.
- In a descending sort SQLite puts NULL last (NULL counts as the smallest value).`,
    `- WHERE 4 Data Science students rakhta hai, phir ORDER BY sirf unhe sort karta hai: Aarav 88, Meera 81, Rohan 76, Ishita NULL.
- Descending sort mein SQLite NULL ko aakhir mein rakhta hai (NULL sabse chhoti value maani jaati hai).`),
  ex('Newest employees first', 'Sabse naye employees pehle', c`SELECT name, joined_on
FROM employees
ORDER BY joined_on DESC;`, 12,
    `- ISO dates sort in time order, so DESC shows the most recent joiner first: Manoj (2025-02-10), Siddharth (2024-08-01), …`,
    `- ISO dates samay ke kram mein sort hoti hain, isliye DESC sabse naya pehle dikhata hai: Manoj (2025-02-10), Siddharth (2024-08-01), …`),

  h('Sorting by several columns', 'Kai columns se sort'),
  p(`\`ORDER BY a, b\` sorts by \`a\`; rows with the **same** \`a\` are then sorted by \`b\`; and so on. Each column has its own direction: \`ORDER BY department ASC, salary DESC\` means "departments A to Z, and inside each department the highest salary first". Think of a phone's contact list: by surname, then by first name.`,
    `\`ORDER BY a, b\`, \`a\` se sort karta hai; jin rows ka \`a\` **same** ho unhe phir \`b\` se; aur aage aise hi. Har column ki apni disha hoti hai: \`ORDER BY department ASC, salary DESC\` matlab "departments A se Z, aur har department ke andar sabse zyada salary pehle". Phone ki contact list socho: surname se, phir pehle naam se.`),
  ex('Department A–Z, salary high to low', 'Department A–Z, salary zyada se kam', c`SELECT name, department, salary
FROM employees
ORDER BY department, salary DESC;`, 12,
    `- Engineering first (Neha 185000, Tanvi 132000, Rahul 120000, Sneha 98000), then HR (Kavya, Siddharth), Marketing, Sales, Support.
- \`DESC\` belongs **only** to \`salary\`; \`department\` stays ascending.`,
    `- Pehle Engineering (Neha 185000, Tanvi 132000, Rahul 120000, Sneha 98000), phir HR (Kavya, Siddharth), Marketing, Sales, Support.
- \`DESC\` **sirf** \`salary\` ka hai; \`department\` ascending rehta hai.`),
  ex('Course, then marks, then name', 'Course, phir marks, phir naam', c`SELECT course, marks, name
FROM students
ORDER BY course, marks DESC, name;`, 12,
    `- Cyber Security (Vihaan 89, Aditya 67), Data Science (Aarav 88, Meera 81, Rohan 76, Ishita NULL), Machine Learning, Web Development.
- \`name\` is a final **tie-breaker**: if two students in one course had equal marks, they'd be listed alphabetically.`,
    `- Cyber Security (Vihaan 89, Aditya 67), Data Science (Aarav 88, Meera 81, Rohan 76, Ishita NULL), Machine Learning, Web Development.
- \`name\` aakhri **tie-breaker** hai: ek course mein do students ke barabar marks hon to wo alphabetically aate.`),
  tip(`Add a tie-breaker (often the \`id\`) whenever two rows could have the same sort value. Otherwise their relative order is not guaranteed, and pages, reports and tests can show them differently each time.`,
    `Jab bhi do rows ki sort value same ho sakti hai, ek tie-breaker (aksar \`id\`) jodo. Warna unka aapas ka kram pakka nahi, aur pages, reports aur tests har baar alag dikha sakte hain.`),

  h('Sorting by expressions, aliases and positions', 'Expressions, aliases aur positions se sort'),
  p(`- **By an expression**: \`ORDER BY price * stock DESC\` sorts by a calculation, even one that isn't shown.
- **By an alias**: \`ORDER BY stock_value DESC\` works because \`ORDER BY\` runs **after** \`SELECT\` (unlike \`WHERE\`), in every database.
- **By position**: \`ORDER BY 2 DESC\` means "the 2nd column in the SELECT list". Quick to type, but it breaks silently when someone changes the SELECT list, so avoid it in saved code.`,
    `- **Expression se**: \`ORDER BY price * stock DESC\` calculation se sort karta hai, chahe wo dikhaya na gaya ho.
- **Alias se**: \`ORDER BY stock_value DESC\` chalta hai kyunki \`ORDER BY\`, \`SELECT\` ke **baad** chalta hai (\`WHERE\` ke ulat), har database mein.
- **Position se**: \`ORDER BY 2 DESC\` matlab "SELECT list ka 2nd column". Likhne mein tez, lekin koi SELECT list badle to chup-chaap toot jaata hai, isliye saved code mein mat use karo.`),
  ex('Sort by a calculated alias', 'Calculated alias se sort', c`SELECT name, price * stock AS stock_value
FROM products
ORDER BY stock_value DESC;`, 10,
    `- Backpack 52465 and Mouse 52425 lead; USB-C cable (0) is last.`,
    `- Backpack 52465 aur Mouse 52425 aage; USB-C cable (0) aakhir mein.`),
  ex('Sort by something not shown', 'Jo dikha nahi uss se sort', c`SELECT name
FROM students
ORDER BY length(name) DESC, name;`, 12,
    `- \`length(name)\` counts characters; the longest names come first, ties broken alphabetically. The length itself is not displayed.`,
    `- \`length(name)\` characters ginta hai; sabse lambe naam pehle, barabari alphabetically todi gayi. Length khud nahi dikhti.`),
  ex('Sort by column position', 'Column position se sort', c`SELECT title, fee, duration_weeks
FROM courses
ORDER BY 3 DESC;`, 5,
    `- \`3\` refers to \`duration_weeks\`: Machine Learning (16) first, SQL for Analysts (4) last.`,
    `- \`3\` ka matlab \`duration_weeks\`: Machine Learning (16) pehle, SQL for Analysts (4) aakhir mein.`),

  h('How text, case and NULL sort', 'Text, case aur NULL kaise sort hote hain'),
  p(`- **Text** sorts character by character. By default SQLite compares character codes, so all **capital letters come before small letters** ("Zebra" before "apple"). Add \`COLLATE NOCASE\` to ignore case: \`ORDER BY name COLLATE NOCASE\`. (MySQL ignores case by default; PostgreSQL follows the database's locale.)
- **Numbers stored as text** sort wrongly ("10" before "9"); \`ORDER BY CAST(col AS INTEGER)\` fixes it.
- **NULL**: SQLite and MySQL treat NULL as smallest (first in ASC, last in DESC); PostgreSQL and Oracle the opposite. \`NULLS FIRST\` / \`NULLS LAST\` decides explicitly.`,
    `- **Text** character-by-character sort hota hai. Default roop se SQLite character codes compare karta hai, isliye saare **capital letters small letters se pehle** aate hain ("Zebra", "apple" se pehle). Case ignore karne ke liye \`COLLATE NOCASE\` jodo: \`ORDER BY name COLLATE NOCASE\`. (MySQL default roop se case ignore karta hai; PostgreSQL database ke locale ko maanta hai.)
- **Text mein rakhe numbers** galat sort hote hain ("10", "9" se pehle); \`ORDER BY CAST(col AS INTEGER)\` ise theek karta hai.
- **NULL**: SQLite aur MySQL NULL ko sabse chhota maante hain (ASC mein pehle, DESC mein aakhir); PostgreSQL aur Oracle ulta. \`NULLS FIRST\` / \`NULLS LAST\` saaf tay karta hai.`),
  ex('Capitals before small letters', 'Capitals small letters se pehle', c`SELECT full_name
FROM contacts
ORDER BY full_name;`, 7,
    `- "  ravi KUMAR " comes first because it starts with spaces (a space sorts before letters), then capitals ("IMRAN ALI", "Lakshmi…", "Nikhil Bose"), then lowercase names ("gurpreet kaur", "ravi kumar", "sunita devi").`,
    `- "  ravi KUMAR " pehle aata hai kyunki wo spaces se shuru hota hai (space letters se pehle sort hota hai), phir capitals ("IMRAN ALI", "Lakshmi…", "Nikhil Bose"), phir lowercase naam ("gurpreet kaur", "ravi kumar", "sunita devi").`),
  ex('Ignoring case', 'Case ignore karna', c`SELECT full_name
FROM contacts
ORDER BY trim(full_name) COLLATE NOCASE;`, 7,
    `- \`trim()\` removes the outer spaces and \`COLLATE NOCASE\` ignores case, so the order is now truly alphabetical: gurpreet, IMRAN, Lakshmi, Nikhil, ravi KUMAR, ravi kumar, sunita.`,
    `- \`trim()\` bahar ke spaces hatata hai aur \`COLLATE NOCASE\` case ignore karta hai, isliye ab kram sach mein alphabetical: gurpreet, IMRAN, Lakshmi, Nikhil, ravi KUMAR, ravi kumar, sunita.`),

  h('Custom orders with CASE', 'CASE se apna kram'),
  p(`When the order you need is not alphabetical or numeric (priority High → Medium → Low, or "my city first"), map each value to a number with \`CASE\` and sort by that.`,
    `Jab chahiye kram alphabetical ya numeric na ho (priority High → Medium → Low, ya "meri city pehle"), \`CASE\` se har value ko number do aur us se sort karo.`),
  ex('Delhi customers first, then the rest by name', 'Pehle Delhi ke customers, phir baaki naam se', c`SELECT name, city
FROM customers
ORDER BY CASE WHEN city = 'Delhi' THEN 0 ELSE 1 END, name;`, 6,
    `- Ravi (Delhi) gets 0 and comes first; everyone else gets 1 and is sorted by name: Gurpreet, Imran, Lakshmi, Nikhil, Sunita.`,
    `- Ravi (Delhi) ko 0 milta hai aur wo pehle; baaki sabko 1 aur naam se sort: Gurpreet, Imran, Lakshmi, Nikhil, Sunita.`),
  other('Sorting in other databases', 'Doosre databases mein sorting', c`-- MySQL: custom order with FIELD()
SELECT name, department FROM employees
ORDER BY FIELD(department, 'HR', 'Engineering', 'Sales'), name;
-- PostgreSQL: NULLs last in an ascending sort is already the default
SELECT name, marks FROM students ORDER BY marks NULLS FIRST;`),
  warn(`Without \`ORDER BY\` the order is **not guaranteed**, even if it looks sorted today. Never rely on "insertion order" in reports or code.`,
    `\`ORDER BY\` ke bina kram **pakka nahi** hai, chahe aaj sorted dikhe. Reports ya code mein "insert hone ke kram" par kabhi bharosa mat karo.`),

  quiz(
    valq('What is the first value?', 'Pehli value kya hai?', 'SELECT name FROM products ORDER BY price DESC;', 'Backpack', 'Backpack is the most expensive (1499).', 'Backpack sabse mehenga (1499).'),
    valq('What is the first value?', 'Pehli value kya hai?', 'SELECT name FROM students ORDER BY age, name;', 'Saanvi Gupta', 'Saanvi is the youngest (18).', 'Saanvi sabse chhoti (18).'),
    valq('What is the first value?', 'Pehli value kya hai?', 'SELECT name FROM employees ORDER BY department DESC, salary;', 'Manoj Yadav', 'Support is last alphabetically, so first in DESC.', 'Support alphabetically aakhri, isliye DESC mein pehla.'),
    valq('What is the first value?', 'Pehli value kya hai?', 'SELECT title FROM courses ORDER BY fee DESC;', 'Machine Learning', 'Fee 4999 is the highest.', 'Fee 4999 sabse zyada.'),
    mcq('What is the default sort direction?', 'Default sort disha kya hai?', ['ASC', 'DESC', ['Random', 'Random'], ['Insertion order', 'Insert ka kram']], 0, 'ASC is the default.', 'ASC default hai.'),
    mcq('In `ORDER BY a DESC, b`, how is b sorted?', '`ORDER BY a DESC, b` mein b kaise sort hota hai?', ['ASC', 'DESC'], 0, 'Each column has its own direction; b has none, so ASC.', 'Har column ki apni disha; b ki koi nahi, isliye ASC.'),
    mcq('Which can ORDER BY use that WHERE (in MySQL/PostgreSQL) cannot?', 'ORDER BY kya use kar sakta hai jo WHERE (MySQL/PostgreSQL mein) nahi?', [['A column alias from SELECT', 'SELECT ka column alias'], ['A column of the table', 'Table ka column'], ['A number', 'Ek number']], 0, 'ORDER BY runs after SELECT, so aliases exist by then.', 'ORDER BY, SELECT ke baad chalta hai, tab tak aliases ban chuke hote hain.'),
    mcq('In SQLite, where do NULLs go in `ORDER BY marks DESC`?', 'SQLite mein `ORDER BY marks DESC` mein NULLs kahan jaate hain?', [['First', 'Pehle'], ['Last', 'Aakhir']], 1, 'NULL is the smallest value in SQLite, so last when descending.', 'SQLite mein NULL sabse chhoti value, isliye descending mein aakhir.'),
    valq('What is the first value?', 'Pehli value kya hai?', "SELECT x FROM (SELECT 'apple' AS x UNION ALL SELECT 'Zebra') ORDER BY x;", 'Zebra', 'Capital Z (code 90) sorts before small a (code 97).', 'Capital Z (code 90), small a (code 97) se pehle.'),
    valq('What is the first value?', 'Pehli value kya hai?', "SELECT x FROM (SELECT 'apple' AS x UNION ALL SELECT 'Zebra') ORDER BY x COLLATE NOCASE;", 'apple', 'Ignoring case, a comes before z.', 'Case ignore karke a, z se pehle.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show `name` and `marks` of all students, **highest marks first**.', 'Saare students ka `name` aur `marks`, **sabse zyada marks pehle**.', c`SELECT name, marks FROM students ORDER BY marks DESC;`, c`SELECT name, marks
FROM students
`),
  task('Show `name` and `price` of products from **cheapest to most expensive**.', 'Products ka `name` aur `price`, **saste se mehenge**.', c`SELECT name, price FROM products ORDER BY price;`),
  task('Show `name` of all students in **alphabetical order**.', 'Saare students ka `name` **alphabetical kram** mein.', c`SELECT name FROM students ORDER BY name;`),
  task('Show `name` and `joined_on` of employees, **earliest joiner first**.', 'Employees ka `name` aur `joined_on`, **sabse pehle jude pehle**.', c`SELECT name, joined_on FROM employees ORDER BY joined_on;`),
  task('Show `title` and `duration_weeks` of courses, **longest first**.', 'Courses ka `title` aur `duration_weeks`, **sabse lamba pehle**.', c`SELECT title, duration_weeks FROM courses ORDER BY duration_weeks DESC;`),
  task('Show `name`, `city` and `salary` of employees sorted by **city A–Z**, and by **salary high to low** inside a city.', 'Employees ka `name`, `city`, `salary`, **city A–Z** se aur city ke andar **salary zyada se kam**.', c`SELECT name, city, salary FROM employees ORDER BY city, salary DESC;`),
  task('Show `name`, `category` and `price` of products sorted by `category`, then **price high to low**.', 'Products ka `name`, `category`, `price`, `category` se phir **price zyada se kam**.', c`SELECT name, category, price FROM products ORDER BY category, price DESC;`),
  task('Show `name` and `marks` of **Machine Learning** students, highest first.', '**Machine Learning** students ka `name` aur `marks`, sabse zyada pehle.', c`SELECT name, marks FROM students WHERE course = 'Machine Learning' ORDER BY marks DESC;`),
  task('Show `name` and `stock` of products that are **in stock**, smallest stock first.', '**Stock mein** products ka `name` aur `stock`, sabse kam stock pehle.', c`SELECT name, stock FROM products WHERE stock > 0 ORDER BY stock;`),
  task('Show `name` and `price * stock` named `value`, sorted by `value` (the alias) **descending**.', '`name` aur `price * stock` (naam `value`), alias `value` se **descending** sort.', c`SELECT name, price * stock AS value FROM products ORDER BY value DESC;`),
  task('Show `id`, `order_date` and `quantity` of orders, **newest first**, and by `id` ascending when dates are equal.', 'Orders ka `id`, `order_date`, `quantity`, **sabse naya pehle**, aur date barabar ho to `id` ascending.', c`SELECT id, order_date, quantity FROM orders ORDER BY order_date DESC, id;`),
  task('Show `rep`, `amount` and `sale_date` of sales sorted by `rep` A–Z, then **amount high to low**.', 'Sales ka `rep`, `amount`, `sale_date`, `rep` A–Z phir **amount zyada se kam**.', c`SELECT rep, amount, sale_date FROM sales ORDER BY rep, amount DESC;`),
  task('Show `city`, `record_date` and `temperature` of weather sorted by **temperature high to low**, then `record_date`, then `city`.', 'Weather ka `city`, `record_date`, `temperature`, **temperature zyada se kam**, phir `record_date`, phir `city`.', c`SELECT city, record_date, temperature FROM weather ORDER BY temperature DESC, record_date, city;`),
  task('Show `name` and `marks` of all students, sorted by marks with the **missing mark last** (`NULLS LAST`).', 'Saare students ka `name` aur `marks`, marks se sort, **missing mark aakhir** (`NULLS LAST`).', c`SELECT name, marks FROM students ORDER BY marks NULLS LAST;`),
  task('Show `name` of students sorted by the **length of their name**, shortest first, ties alphabetical.', 'Students ke `name`, **naam ki lambai** se, sabse chhota pehle, barabari alphabetical.', c`SELECT name FROM students ORDER BY length(name), name;`),
  task('Show `full_name` of contacts sorted **alphabetically ignoring case and outer spaces** (`trim(full_name) COLLATE NOCASE`), then by `id`.', 'Contacts ke `full_name`, **case aur bahar ke spaces ignore karke alphabetical** (`trim(full_name) COLLATE NOCASE`), phir `id`.', c`SELECT full_name FROM contacts ORDER BY trim(full_name) COLLATE NOCASE, id;`),
  task('Show `name` and `department` of employees with **Sales first**, then everyone else, each part sorted by name.', 'Employees ka `name` aur `department`, **pehle Sales**, phir baaki, har hissa naam se sort.', c`SELECT name, department FROM employees ORDER BY CASE WHEN department = 'Sales' THEN 0 ELSE 1 END, name;`),
  task('Show `title` and `fee` of courses sorted by **fee per week** (`fee * 1.0 / duration_weeks`) high to low, without showing that number.', 'Courses ka `title` aur `fee`, **har hafte ki fee** (`fee * 1.0 / duration_weeks`) zyada se kam se sort, wo number dikhaye bina.', c`SELECT title, fee FROM courses ORDER BY fee * 1.0 / duration_weeks DESC;`),
  task('Show `student_id`, `subject` and `score` sorted by `subject`, then **score high to low**, then `student_id`.', '`student_id`, `subject`, `score`, `subject` se, phir **score zyada se kam**, phir `student_id`.', c`SELECT student_id, subject, score FROM exam_scores ORDER BY subject, score DESC, student_id;`),
  task('Show `account`, `txn_date`, `txn_type` and `amount` of transactions sorted by `account`, then by `txn_date`.', 'Transactions ka `account`, `txn_date`, `txn_type`, `amount`, `account` se phir `txn_date` se.', c`SELECT account, txn_date, txn_type, amount FROM transactions ORDER BY account, txn_date;`),
);
