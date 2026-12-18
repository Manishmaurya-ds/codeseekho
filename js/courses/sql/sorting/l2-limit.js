// SQL › Sorting and limiting › LIMIT, OFFSET, top-N, Nth highest and pagination. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('pagination', 'LIMIT and OFFSET: top-N and pages', 'LIMIT aur OFFSET: top-N aur pages',
  p(`Most screens show only a few rows: the **top 5** sellers, the **latest 10** orders, **page 3** of search results. **\`LIMIT n\`** keeps only the first \`n\` rows of the result, and **\`OFFSET k\`** skips the first \`k\` rows before that. Together with \`ORDER BY\` they answer "top-N" questions, the classic "second highest salary" interview question, and paging through long lists.

This lesson covers \`LIMIT\`, \`OFFSET\`, top-N and bottom-N, the Nth value, the page formula, what happens with ties, and how SQL Server, Oracle and standard SQL write the same thing (\`TOP\`, \`FETCH FIRST\`).`,
    `Zyaadatar screens sirf kuch rows dikhati hain: **top 5** sellers, **latest 10** orders, search results ka **page 3**. **\`LIMIT n\`** result ki sirf pehli \`n\` rows rakhta hai, aur **\`OFFSET k\`** usse pehle pehli \`k\` rows chhod deta hai. \`ORDER BY\` ke saath ye "top-N" sawaal, mashhoor "second highest salary" interview question, aur lambi lists ke pages hal karte hain.

Ye lesson \`LIMIT\`, \`OFFSET\`, top-N aur bottom-N, Nth value, page formula, barabari (ties) mein kya hota hai, aur SQL Server, Oracle aur standard SQL wahi cheez kaise likhte hain (\`TOP\`, \`FETCH FIRST\`), ye sab sikhata hai.`),

  h('LIMIT: keep the first n rows', 'LIMIT: pehli n rows rakho'),
  p(`\`LIMIT\` is the **last** clause of a query:

\`\`\`sql
SELECT … FROM … WHERE … ORDER BY … LIMIT n;
\`\`\`

The database first filters and sorts, then cuts the result after \`n\` rows. **Without \`ORDER BY\`, "the first n rows" means "any n rows"**, so a top-N query always needs ORDER BY.`,
    `\`LIMIT\` query ka **aakhri** clause hai:

\`\`\`sql
SELECT … FROM … WHERE … ORDER BY … LIMIT n;
\`\`\`

Database pehle filter aur sort karta hai, phir \`n\` rows ke baad result kaat deta hai. **\`ORDER BY\` ke bina "pehli n rows" ka matlab "koi bhi n rows"** hai, isliye top-N query ko hamesha ORDER BY chahiye.`),
  ex('Top 3 most expensive products', 'Top 3 sabse mehenge products', c`SELECT name, price
FROM products
ORDER BY price DESC
LIMIT 3;`, 3,
    `- Sort all 10 products by price (high to low), then keep the first 3: Backpack 1499, Laptop stand 1299, Scientific calculator 950.`,
    `- Saare 10 products price se sort (zyada se kam), phir pehle 3 rakho: Backpack 1499, Laptop stand 1299, Scientific calculator 950.`),
  ex('The 2 lowest-paid employees', '2 sabse kam salary wale employees', c`SELECT name, salary
FROM employees
ORDER BY salary
LIMIT 2;`, 2,
    `- Bottom-N is just top-N with the opposite sort: Manoj 45000, Siddharth 52000.`,
    `- Bottom-N bas ulte sort wala top-N hai: Manoj 45000, Siddharth 52000.`),
  ex('Top 2 Data Science students', 'Top 2 Data Science students', c`SELECT name, marks
FROM students
WHERE course = 'Data Science'
ORDER BY marks DESC
LIMIT 2;`, 2,
    `- WHERE first (4 students), ORDER BY next, LIMIT last: Aarav 88, Meera 81.`,
    `- Pehle WHERE (4 students), phir ORDER BY, aakhir mein LIMIT: Aarav 88, Meera 81.`),
  ex('The single latest order', 'Sabse latest ek order', c`SELECT id, customer_id, order_date
FROM orders
ORDER BY order_date DESC, id DESC
LIMIT 1;`, 1,
    `- \`LIMIT 1\` with a sort finds "the most recent / biggest / smallest one": order 12 on 2026-05-23.`,
    `- Sort ke saath \`LIMIT 1\` "sabse naya / bada / chhota ek" dhoondhta hai: order 12, 2026-05-23 ko.`),

  h('OFFSET: skip rows first', 'OFFSET: pehle rows chhodo'),
  p(`\`LIMIT n OFFSET k\` skips the first \`k\` rows, then returns the next \`n\`. Two classic uses:

- **The Nth value**: the 2nd highest salary is \`ORDER BY salary DESC LIMIT 1 OFFSET 1\` (skip the top one, take one). The 3rd is \`OFFSET 2\`; the Nth is \`OFFSET N-1\`.
- **Pages**: with \`size\` rows per page, page \`p\` is \`LIMIT size OFFSET (p - 1) * size\`. Page 1 has offset 0, page 2 offset \`size\`, and so on.`,
    `\`LIMIT n OFFSET k\` pehli \`k\` rows chhodta hai, phir agli \`n\` deta hai. Do mashhoor use:

- **Nth value**: 2nd highest salary \`ORDER BY salary DESC LIMIT 1 OFFSET 1\` hai (top wali chhodo, ek lo). 3rd \`OFFSET 2\`; Nth \`OFFSET N-1\`.
- **Pages**: har page par \`size\` rows ho to page \`p\` = \`LIMIT size OFFSET (p - 1) * size\`. Page 1 ka offset 0, page 2 ka \`size\`, aise hi aage.`),
  ex('Second highest salary', 'Doosri sabse zyada salary', c`SELECT name, salary
FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 1;`, 1,
    `- Sorted: Neha 185000, **Tanvi 132000**, Rahul 120000, … OFFSET 1 skips Neha, LIMIT 1 takes Tanvi.
- This is LeetCode problem 176 ("Second Highest Salary"). The full LeetCode version also returns NULL when there is no second salary and handles duplicate salaries; you'll solve that with subqueries and \`DISTINCT\`.`,
    `- Sorted: Neha 185000, **Tanvi 132000**, Rahul 120000, … OFFSET 1 Neha ko chhodta hai, LIMIT 1 Tanvi ko leta hai.
- Ye LeetCode problem 176 ("Second Highest Salary") hai. Poora LeetCode version doosri salary na ho to NULL bhi lautata hai aur duplicate salaries sambhalta hai; wo aap subqueries aur \`DISTINCT\` se hal karoge.`),
  ex('Page 2 of products, 4 per page', 'Products ka page 2, har page par 4', c`SELECT id, name, price
FROM products
ORDER BY price
LIMIT 4 OFFSET 4;`, 4,
    `- Offset = (2 − 1) × 4 = 4. Sorted by price, rows 5–8 are: Water bottle 349, Wireless mouse 699, Desk lamp 899, Scientific calculator 950.
- Page 3 would be \`OFFSET 8\` and has only 2 rows (Laptop stand, Backpack).`,
    `- Offset = (2 − 1) × 4 = 4. Price se sort karke rows 5–8: Water bottle 349, Wireless mouse 699, Desk lamp 899, Scientific calculator 950.
- Page 3 \`OFFSET 8\` hoga aur usme sirf 2 rows (Laptop stand, Backpack).`),
  ex('Everything after the top 3', 'Top 3 ke baad sab', c`SELECT name, marks
FROM students
ORDER BY marks DESC
LIMIT -1 OFFSET 3;`, 9,
    `- In SQLite, \`LIMIT -1\` means "no limit", so this skips the top 3 (Ananya, Diya, Priya) and returns the other **9 rows**. PostgreSQL writes it as just \`OFFSET 3\`.`,
    `- SQLite mein \`LIMIT -1\` ka matlab "koi limit nahi", to ye top 3 (Ananya, Diya, Priya) chhod ke baaki **9 rows** deta hai. PostgreSQL ise sirf \`OFFSET 3\` likhta hai.`),
  ex('Asking past the end is fine', 'End ke paar maangna theek hai', c`SELECT title
FROM courses
ORDER BY id
LIMIT 10 OFFSET 20;`, 0,
    `- There are only 5 courses, so this returns **0 rows**, not an error. Apps use this to know "no more pages".`,
    `- Sirf 5 courses hain, isliye ye **0 rows** deta hai, error nahi. Apps isse jaanti hain ki "aur pages nahi".`),

  h('Ties at the cut', 'Kaat par barabari'),
  p(`\`LIMIT 2\` returns exactly 2 rows, even if the 3rd row has the same value as the 2nd. In exam_scores, Maths has 99, 95, then **92 twice** (students 1 and 9). \`LIMIT 3\` would show only one of the two 92s, and which one is not guaranteed unless you add a tie-breaker. To keep **all** tied rows ("top 3 scores, ties included"), use the window functions \`RANK()\` / \`DENSE_RANK()\` in a later lesson, or \`WHERE score >= (third highest score)\` with a subquery.`,
    `\`LIMIT 2\` bilkul 2 rows deta hai, chahe 3rd row ki value 2nd jitni ho. exam_scores mein Maths ke 99, 95, phir **92 do baar** (students 1 aur 9). \`LIMIT 3\` dono 92 mein se sirf ek dikhayega, aur kaunsa ye pakka nahi jab tak tie-breaker na ho. **Saari** barabar rows rakhni hon ("top 3 scores, ties samet") to aage ke lesson ke window functions \`RANK()\` / \`DENSE_RANK()\`, ya subquery ke saath \`WHERE score >= (teesra sabse bada score)\` use karo.`),
  ex('A deterministic top 3 with a tie-breaker', 'Tie-breaker ke saath pakka top 3', c`SELECT student_id, score
FROM exam_scores
WHERE subject = 'Maths'
ORDER BY score DESC, student_id
LIMIT 3;`, 3,
    `- 99 (student 4), 95 (student 12), 92 (student 1). Student 9 also has 92 but is cut; \`student_id\` makes the choice repeatable.`,
    `- 99 (student 4), 95 (student 12), 92 (student 1). Student 9 ke bhi 92 hain par kat gaya; \`student_id\` chunaav ko har baar same banata hai.`),

  h('The same in other databases', 'Doosre databases mein yahi'),
  p(`| Database | Top 10 | Page 3 of 10 |
|---|---|---|
| SQLite, PostgreSQL, MySQL | \`LIMIT 10\` | \`LIMIT 10 OFFSET 20\` |
| MySQL short form | \`LIMIT 10\` | \`LIMIT 20, 10\` (**offset first!**) |
| Standard SQL, PostgreSQL, Oracle 12c+, SQL Server 2012+ | \`FETCH FIRST 10 ROWS ONLY\` | \`OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY\` |
| SQL Server | \`SELECT TOP 10 …\` | (use OFFSET … FETCH) |
| Old Oracle | \`WHERE ROWNUM <= 10\` | (subquery with ROWNUM) |`,
    `| Database | Top 10 | 10 ka page 3 |
|---|---|---|
| SQLite, PostgreSQL, MySQL | \`LIMIT 10\` | \`LIMIT 10 OFFSET 20\` |
| MySQL chhota roop | \`LIMIT 10\` | \`LIMIT 20, 10\` (**offset pehle!**) |
| Standard SQL, PostgreSQL, Oracle 12c+, SQL Server 2012+ | \`FETCH FIRST 10 ROWS ONLY\` | \`OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY\` |
| SQL Server | \`SELECT TOP 10 …\` | (OFFSET … FETCH use karo) |
| Purana Oracle | \`WHERE ROWNUM <= 10\` | (ROWNUM ke saath subquery) |`),
  other('Top 3 salaries, four ways', 'Top 3 salaries, chaar tarah', c`SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 3;                     -- SQLite / MySQL / PostgreSQL
SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 0, 3;                  -- MySQL (offset, count)
SELECT TOP 3 name, salary FROM employees ORDER BY salary DESC;                       -- SQL Server
SELECT name, salary FROM employees ORDER BY salary DESC FETCH FIRST 3 ROWS ONLY;     -- Standard / Oracle / PostgreSQL`),
  tip(`OFFSET paging gets slow for page 10,000: the database still reads and throws away all earlier rows. Big apps use **keyset (cursor) pagination** instead: remember the last value shown and ask \`WHERE price > :last_price ORDER BY price LIMIT 10\`.`,
    `Page 10,000 par OFFSET paging dheemi ho jaati hai: database ab bhi saari pehli rows padh ke phenkta hai. Badi apps iski jagah **keyset (cursor) pagination** use karti hain: aakhri dikhayi value yaad rakho aur poochho \`WHERE price > :last_price ORDER BY price LIMIT 10\`.`),
  ex('Keyset pagination: the page after price 349', 'Keyset pagination: price 349 ke baad ka page', c`SELECT id, name, price
FROM products
WHERE price > 349
ORDER BY price
LIMIT 4;`, 4,
    `- Same rows as "page 3 onwards" but found by value, not by counting: Mouse 699, Lamp 899, Calculator 950, Laptop stand 1299.`,
    `- Ginti ki jagah value se mili rows: Mouse 699, Lamp 899, Calculator 950, Laptop stand 1299.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM sales ORDER BY amount DESC LIMIT 5;', 5, 'LIMIT 5 with 29 rows available.', '29 rows mein se LIMIT 5.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM courses LIMIT 3 OFFSET 4;', 1, 'Only 5 courses: skipping 4 leaves 1.', 'Sirf 5 courses: 4 chhodne par 1 bachta hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 2;', 120000, 'The 3rd highest: 185000, 132000, 120000.', 'Teesri sabse zyada: 185000, 132000, 120000.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT name FROM products ORDER BY price LIMIT 1;', 'Notebook (200 pages)', 'The cheapest product.', 'Sabse sasta product.'),
    mcq('For page 5 with 20 rows per page, the OFFSET is…', '20 rows per page ke saath page 5 ka OFFSET…', ['100', '80', '5', '20'], 1, '(5 − 1) × 20 = 80.', '(5 − 1) × 20 = 80.'),
    mcq('In MySQL, `LIMIT 10, 5` means…', 'MySQL mein `LIMIT 10, 5` ka matlab…', [['skip 10, take 5', '10 chhodo, 5 lo'], ['skip 5, take 10', '5 chhodo, 10 lo'], ['rows 10 to 5', 'rows 10 se 5']], 0, 'MySQL short form: offset first, then count.', 'MySQL chhota roop: pehle offset, phir ginti.'),
    mcq('Which database uses `SELECT TOP 5`?', 'Kaunsa database `SELECT TOP 5` use karta hai?', ['SQL Server', 'PostgreSQL', 'SQLite', 'MySQL'], 0, 'TOP is T-SQL.', 'TOP T-SQL ka hai.'),
    mcq('Why add ORDER BY to a LIMIT query?', 'LIMIT query mein ORDER BY kyun jodein?', [['Without it, which rows you get is not defined', 'Iske bina kaunsi rows milengi ye tay nahi'], ['LIMIT does not work without it', 'Iske bina LIMIT nahi chalta'], ['It makes the query faster', 'Query tez hoti hai']], 0, 'LIMIT keeps the first n rows of whatever order the result has.', 'LIMIT result ke jo bhi kram ho uski pehli n rows rakhta hai.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT * FROM weather WHERE city = 'Delhi' ORDER BY temperature DESC LIMIT 3;", 3, 'Delhi has 7 rows; the top 3 are kept.', 'Delhi ki 7 rows; top 3 rakhi gayi.'),
    valq('What is the value?', 'Value kya hai?', "SELECT record_date FROM weather WHERE city = 'Mumbai' ORDER BY temperature DESC, record_date LIMIT 1;", '2026-03-06', 'Mumbai\'s hottest day was 33 on 6 March.', 'Mumbai ka sabse garam din 6 March, 33.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show `name` and `marks` of the **top 3** students by marks.', 'Marks ke hisaab se **top 3** students ka `name` aur `marks`.', c`SELECT name, marks FROM students ORDER BY marks DESC LIMIT 3;`, c`SELECT name, marks
FROM students
ORDER BY marks DESC
`),
  task('Show `name` and `price` of the **2 cheapest** products.', '**2 sabse saste** products ka `name` aur `price`.', c`SELECT name, price FROM products ORDER BY price LIMIT 2;`),
  task('Show `name` and `salary` of the **highest-paid** employee only.', 'Sirf **sabse zyada salary** wale employee ka `name` aur `salary`.', c`SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 1;`),
  task('Show `name` and `joined_on` of the **3 most recent** joiners.', '**3 sabse naye** jude employees ka `name` aur `joined_on`.', c`SELECT name, joined_on FROM employees ORDER BY joined_on DESC LIMIT 3;`),
  task('Show the **second highest** `salary` (just the number) using LIMIT and OFFSET.', 'LIMIT aur OFFSET se **doosri sabse zyada** `salary` (sirf number).', c`SELECT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1;`),
  task('Show `name` and `price` of the **third most expensive** product.', '**Teesre sabse mehenge** product ka `name` aur `price`.', c`SELECT name, price FROM products ORDER BY price DESC LIMIT 1 OFFSET 2;`),
  task('Show `name` and `marks` of the student with the **lowest known** marks (ignore the missing one).', '**Sabse kam pata** marks wale student ka `name` aur `marks` (missing ignore karo).', c`SELECT name, marks FROM students WHERE marks IS NOT NULL ORDER BY marks LIMIT 1;`),
  task('Students sorted by `name` A–Z, **3 per page**: show page **2** (`name` only).', 'Students `name` A–Z se, **har page 3**: page **2** dikhao (sirf `name`).', c`SELECT name FROM students ORDER BY name LIMIT 3 OFFSET 3;`),
  task('Employees sorted by `id`, **5 per page**: show page **3** (`id`, `name`).', 'Employees `id` se sorted, **har page 5**: page **3** (`id`, `name`).', c`SELECT id, name FROM employees ORDER BY id LIMIT 5 OFFSET 10;`),
  task('Show `id`, `rep` and `amount` of the **5 biggest** sales.', '**5 sabse badi** sales ka `id`, `rep`, `amount`.', c`SELECT id, rep, amount FROM sales ORDER BY amount DESC LIMIT 5;`),
  task('Show `id`, `region`, `amount` of the **2 smallest South** sales with a known amount.', 'Pata amount wali **2 sabse chhoti South** sales ka `id`, `region`, `amount`.', c`SELECT id, region, amount FROM sales WHERE region = 'South' AND amount IS NOT NULL ORDER BY amount LIMIT 2;`),
  task('Show `record_date` and `temperature` of **Delhi\'s 2 coldest** days.', '**Delhi ke 2 sabse thande** dinon ka `record_date` aur `temperature`.', c`SELECT record_date, temperature FROM weather WHERE city = 'Delhi' ORDER BY temperature LIMIT 2;`),
  task('Show `title` and `fee` of the **most expensive** course.', '**Sabse mehenge** course ka `title` aur `fee`.', c`SELECT title, fee FROM courses ORDER BY fee DESC LIMIT 1;`),
  task('Show `id`, `amount` of the **3 largest payments**, ties broken by `id`.', '**3 sabse bade payments** ka `id`, `amount`, barabari `id` se.', c`SELECT id, amount FROM payments ORDER BY amount DESC, id LIMIT 3;`),
  task('Show `student_id` and `score` of the **top 2 English** scores.', '**Top 2 English** scores ka `student_id` aur `score`.', c`SELECT student_id, score FROM exam_scores WHERE subject = 'English' ORDER BY score DESC LIMIT 2;`),
  task('Show `name` and `marks` of **all students except the top 5** (SQLite: `LIMIT -1 OFFSET 5`), highest first.', '**Top 5 ke alawa saare students** ka `name` aur `marks` (SQLite: `LIMIT -1 OFFSET 5`), sabse zyada pehle.', c`SELECT name, marks FROM students ORDER BY marks DESC LIMIT -1 OFFSET 5;`),
  task('Show `name` and `budget` of the department with the **smallest budget**.', '**Sabse chhote budget** wale department ka `name` aur `budget`.', c`SELECT name, budget FROM departments ORDER BY budget LIMIT 1;`),
  task('Show `id`, `account`, `amount` of the **2 biggest withdrawals**.', '**2 sabse badi withdrawals** ka `id`, `account`, `amount`.', c`SELECT id, account, amount FROM transactions WHERE txn_type = 'withdrawal' ORDER BY amount DESC LIMIT 2;`),
  task('Keyset paging: show `id`, `name`, `salary` of the next **3** employees after salary **90000** in ascending salary order.', 'Keyset paging: salary **90000** ke baad ke agle **3** employees (ascending salary) ka `id`, `name`, `salary`.', c`SELECT id, name, salary FROM employees WHERE salary > 90000 ORDER BY salary LIMIT 3;`),
  task('Show `id`, `customer_id` and `quantity` of the **4 orders with the largest quantity**, ties broken by `id`.', '**Sabse zyada quantity** wale **4 orders** ka `id`, `customer_id`, `quantity`, barabari `id` se.', c`SELECT id, customer_id, quantity FROM orders ORDER BY quantity DESC, id LIMIT 4;`),
);
