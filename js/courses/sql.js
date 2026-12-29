// SQL course. Every run starts from the practice database in js/runners/sql-seed.js.
// Exercises compare the learner's result with the result of a reference query (`expect`).
import { sqlCore } from './sql-pro-1.js';
import { sqlAnalysis, sqlDesign } from './sql-pro-2.js';
import { sqlAdvanced } from './sql-pro-3.js';
import { sqlFiltering } from './sql-filtering.js';
import { sqlSections, sqlReplaces } from './sql/index.js';

const course = {
  id: 'sql',
  name: 'SQL',
  icon: 'database',
  color: '#138A72',
  color2: '#0E6F5B',
  runner: 'sql',
  blurb: { en: 'Ask questions of data, from SELECT to a professional level: MySQL and a real PostgreSQL, 16 practice databases, Python with databases, DBMS theory, 24 exam papers, broken queries to repair, interview patterns. 4,236 coding problems.', hi: 'Data se sawaal poochho, SELECT se professional level tak: MySQL aur asli PostgreSQL, 16 practice databases, Python aur databases, DBMS theory, 24 exam papers, tooti queries theek karna, interview patterns. 4,236 coding problems.' },
  sections: [
    {
      title: { en: 'Reading data', hi: 'Data padhna' },
      lessons: [
        {
          id: 'select',
          title: { en: 'SELECT: your first query', hi: 'SELECT: pehli query' },
          blocks: [
            { en: `A **database** stores data in **tables**: rows (records) and columns (fields). **SQL** is the language for asking it questions.

Our practice database has tables called \`students\`, \`courses\`, \`enrollments\`, \`employees\`, \`products\`, \`customers\` and \`orders\`. Every run starts from a fresh copy, so you can't break anything.

\`SELECT\` picks columns, \`FROM\` says which table. \`*\` means all columns.`,
              hi: `**Database** data ko **tables** mein rakhta hai: rows (records) aur columns (fields). **SQL** us se sawaal poochhne ki language hai.

Humare practice database mein ye tables hain: \`students\`, \`courses\`, \`enrollments\`, \`employees\`, \`products\`, \`customers\` aur \`orders\`. Har run fresh copy se shuru hota hai, to kuch kharab nahi hoga.

\`SELECT\` columns chunta hai, \`FROM\` batata hai kaunsi table. \`*\` matlab saare columns.` },
            { code: 'SELECT * FROM students;' },
            { code: 'SELECT name, city, marks\nFROM students;' },
            { en: `You can rename a column in the result with \`AS\`, and calculate new columns:`, hi: `Result mein column ka naam \`AS\` se badal sakte ho, aur naye columns calculate kar sakte ho:` },
            { code: "SELECT name,\n       price,\n       price * 1.18 AS price_with_gst,\n       'in stock: ' || stock AS note\nFROM products;" },
            { tip: { en: 'SQL keywords are not case-sensitive (`select` works), but writing them in capitals makes queries easier to read. End each query with `;`.', hi: 'SQL keywords case-sensitive nahi hain (`select` bhi chalega), lekin capital mein likhne se query padhna aasaan hota hai. Har query ke end mein `;` lagao.' } },
            {
              exercise: {
                task: { en: 'Show the `name` and `salary` of every employee.', hi: 'Har employee ka `name` aur `salary` dikhao.' },
                starter: '',
                expect: 'SELECT name, salary FROM employees;',
                solution: 'SELECT name, salary FROM employees;',
              },
            },
          ],
        },
        {
          id: 'where',
          title: { en: 'Filtering rows with WHERE', hi: 'WHERE se rows filter karna' },
          blocks: [
            { en: `\`WHERE\` keeps only the rows that match a condition. Text goes in single quotes.

- Compare: \`=\`, \`<>\` (not equal), \`<\`, \`>\`, \`<=\`, \`>=\`
- Combine: \`AND\`, \`OR\`, \`NOT\`
- \`BETWEEN 50 AND 80\`, \`IN ('Delhi', 'Pune')\`
- \`LIKE 'A%'\` matches patterns: \`%\` is any text, \`_\` is one letter
- \`IS NULL\` finds missing values`,
              hi: `\`WHERE\` sirf wo rows rakhta hai jo condition se match karein. Text single quotes mein likhte hain.

- Compare: \`=\`, \`<>\` (barabar nahi), \`<\`, \`>\`, \`<=\`, \`>=\`
- Jodo: \`AND\`, \`OR\`, \`NOT\`
- \`BETWEEN 50 AND 80\`, \`IN ('Delhi', 'Pune')\`
- \`LIKE 'A%'\` pattern match: \`%\` koi bhi text, \`_\` ek letter
- \`IS NULL\` khaali values dhoondhta hai` },
            { code: "SELECT name, course, marks\nFROM students\nWHERE marks >= 80 AND course = 'Data Science';" },
            { code: "SELECT name, city FROM students\nWHERE city IN ('Delhi', 'Mumbai', 'Pune')\n   OR name LIKE 'A%';" },
            { code: 'SELECT name, marks FROM students\nWHERE marks IS NULL;' },
            {
              exercise: {
                task: { en: 'Find the `name` and `price` of products that cost **less than 500** and are **in stock** (stock greater than 0).', hi: 'Un products ka `name` aur `price` dikhao jo **500 se saste** hain aur **stock mein** hain (stock 0 se zyada).' },
                starter: 'SELECT name, price\nFROM products\n',
                expect: 'SELECT name, price FROM products WHERE price < 500 AND stock > 0;',
                solution: 'SELECT name, price\nFROM products\nWHERE price < 500 AND stock > 0;',
              },
            },
          ],
        },
        {
          id: 'order-limit',
          title: { en: 'Sorting with ORDER BY, LIMIT and DISTINCT', hi: 'ORDER BY, LIMIT aur DISTINCT' },
          blocks: [
            { en: `\`ORDER BY\` sorts the result: \`ASC\` (small to big, the default) or \`DESC\`. \`LIMIT\` keeps only the first few rows. \`DISTINCT\` removes duplicate rows.`, hi: `\`ORDER BY\` result ko sort karta hai: \`ASC\` (chhote se bade, default) ya \`DESC\`. \`LIMIT\` sirf pehli kuch rows rakhta hai. \`DISTINCT\` duplicate rows hatata hai.` },
            { code: '-- Top 3 students by marks\nSELECT name, marks\nFROM students\nWHERE marks IS NOT NULL\nORDER BY marks DESC\nLIMIT 3;' },
            { code: '-- Which departments exist?\nSELECT DISTINCT department\nFROM employees\nORDER BY department;' },
            {
              exercise: {
                task: { en: 'Show the `name` and `price` of the **2 most expensive** products.', hi: '**2 sabse mehenge** products ka `name` aur `price` dikhao.' },
                starter: '',
                expect: 'SELECT name, price FROM products ORDER BY price DESC LIMIT 2;',
                solution: 'SELECT name, price\nFROM products\nORDER BY price DESC\nLIMIT 2;',
              },
            },
          ],
        },
      ],
    },
    {
      title: { en: 'Summaries and joins', hi: 'Summary aur joins' },
      lessons: [
        {
          id: 'group-by',
          title: { en: 'COUNT, SUM, AVG and GROUP BY', hi: 'COUNT, SUM, AVG aur GROUP BY' },
          blocks: [
            { en: `**Aggregate functions** turn many rows into one number: \`COUNT\`, \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\`.

\`GROUP BY\` makes one summary row **per group**. \`HAVING\` filters groups (like \`WHERE\`, but after grouping).`,
              hi: `**Aggregate functions** kai rows ko ek number mein badalte hain: \`COUNT\`, \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\`.

\`GROUP BY\` **har group** ki ek summary row banata hai. \`HAVING\` groups ko filter karta hai (\`WHERE\` jaisa, lekin grouping ke baad).` },
            { code: 'SELECT COUNT(*) AS employees,\n       SUM(salary) AS total_salary,\n       ROUND(AVG(salary)) AS average_salary,\n       MAX(salary) AS highest\nFROM employees;' },
            { code: 'SELECT department,\n       COUNT(*) AS people,\n       ROUND(AVG(salary)) AS avg_salary\nFROM employees\nGROUP BY department\nHAVING COUNT(*) >= 2\nORDER BY avg_salary DESC;' },
            { tip: { en: '`COUNT(*)` counts rows. `COUNT(marks)` counts only rows where marks is not NULL.', hi: '`COUNT(*)` rows ginta hai. `COUNT(marks)` sirf un rows ko ginta hai jahan marks NULL nahi.' } },
            {
              exercise: {
                task: { en: 'For each `course` in the `students` table, show the course and how many students are in it, as a column named `total`.', hi: '`students` table ke har `course` ke liye course aur usme kitne students hain dikhao, column ka naam `total` ho.' },
                starter: '',
                expect: 'SELECT course, COUNT(*) AS total FROM students GROUP BY course;',
                solution: 'SELECT course, COUNT(*) AS total\nFROM students\nGROUP BY course;',
              },
            },
          ],
        },
        {
          id: 'joins',
          title: { en: 'JOIN: combining tables', hi: 'JOIN: tables jodna' },
          blocks: [
            { en: `Real data is split across tables. \`orders\` stores a \`customer_id\` and a \`product_id\`, not names. A **JOIN** matches rows from two tables using a shared column.

- \`INNER JOIN\` keeps only rows that match in both tables
- \`LEFT JOIN\` keeps every row from the left table, with NULLs where there is no match

Short **aliases** (\`o\`, \`c\`, \`p\`) keep the query readable.`,
              hi: `Asli data kai tables mein bata hota hai. \`orders\` mein \`customer_id\` aur \`product_id\` hai, naam nahi. **JOIN** ek common column se do tables ki rows milata hai.

- \`INNER JOIN\` sirf wo rows rakhta hai jo dono tables mein match karein
- \`LEFT JOIN\` left table ki har row rakhta hai, match na ho to NULL

Chhote **aliases** (\`o\`, \`c\`, \`p\`) se query padhne mein aasaan rehti hai.` },
            { code: 'SELECT o.id, c.name AS customer, p.name AS product, o.quantity, o.order_date\nFROM orders AS o\nJOIN customers AS c ON c.id = o.customer_id\nJOIN products AS p ON p.id = o.product_id\nORDER BY o.order_date;' },
            { code: '-- Every student, with their enrolled courses (NULL if none)\nSELECT s.name, c.title\nFROM students AS s\nLEFT JOIN enrollments AS e ON e.student_id = s.id\nLEFT JOIN courses AS c ON c.id = e.course_id\nORDER BY s.name;' },
            { code: '-- Total money spent by each customer\nSELECT c.name, SUM(o.quantity * p.price) AS spent\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nJOIN products p ON p.id = o.product_id\nGROUP BY c.name\nORDER BY spent DESC;' },
            {
              exercise: {
                task: { en: 'Show each employee’s `name` next to their manager’s name (a column called `manager`). Employees without a manager should not appear. Hint: join `employees` to itself.', hi: 'Har employee ka `name` aur uske manager ka naam (`manager` column) dikhao. Jinka manager nahi, wo na dikhein. Hint: `employees` ko khud se join karo.' },
                starter: 'SELECT e.name, m.name AS manager\nFROM employees e\n',
                expect: 'SELECT e.name, m.name AS manager FROM employees e JOIN employees m ON m.id = e.manager_id;',
                hint: { en: '`JOIN employees m ON m.id = e.manager_id`', hi: '`JOIN employees m ON m.id = e.manager_id`' },
                solution: 'SELECT e.name, m.name AS manager\nFROM employees e\nJOIN employees m ON m.id = e.manager_id;',
              },
            },
          ],
        },
        {
          id: 'subqueries',
          title: { en: 'Subqueries and CTEs', hi: 'Subqueries aur CTEs' },
          blocks: [
            { en: `A **subquery** is a query inside another query. A **CTE** (\`WITH name AS (...)\`) gives a subquery a name, so long queries read top to bottom like steps.`, hi: `**Subquery** ek query ke andar doosri query hai. **CTE** (\`WITH name AS (...)\`) subquery ko naam deta hai, taaki lambi query steps ki tarah upar se neeche padhi ja sake.` },
            { code: '-- Employees who earn more than the company average\nSELECT name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees)\nORDER BY salary DESC;' },
            { code: '-- The same idea, step by step with a CTE\nWITH dept_avg AS (\n  SELECT department, AVG(salary) AS avg_sal\n  FROM employees\n  GROUP BY department\n)\nSELECT e.name, e.department, e.salary, ROUND(d.avg_sal) AS dept_average\nFROM employees e\nJOIN dept_avg d ON d.department = e.department\nWHERE e.salary > d.avg_sal;' },
            {
              exercise: {
                task: { en: 'Find the `name` of products that have **never been ordered**.', hi: 'Un products ka `name` dhoondho jo **kabhi order nahi hue**.' },
                starter: '',
                expect: 'SELECT name FROM products WHERE id NOT IN (SELECT product_id FROM orders);',
                hint: { en: '`WHERE id NOT IN (SELECT product_id FROM orders)`', hi: '`WHERE id NOT IN (SELECT product_id FROM orders)`' },
                solution: 'SELECT name\nFROM products\nWHERE id NOT IN (SELECT product_id FROM orders);',
              },
            },
          ],
        },
        {
          id: 'window-functions',
          title: { en: 'Window functions: ranking and running totals', hi: 'Window functions: ranking aur running total' },
          blocks: [
            { en: `**Window functions** calculate across related rows **without** squashing them into one, like adding a rank next to every row. They are a favourite topic in data analyst interviews.

- \`ROW_NUMBER()\`, \`RANK()\`, \`DENSE_RANK()\` number the rows
- \`SUM(...) OVER (ORDER BY ...)\` gives a running total
- \`PARTITION BY\` restarts the calculation for each group
- \`LAG()\` / \`LEAD()\` look at the previous / next row`,
              hi: `**Window functions** milti-julti rows par calculation karte hain, unhe ek row mein **dabaaye bina**, jaise har row ke saath uska rank. Data analyst interviews ka favourite topic hai.

- \`ROW_NUMBER()\`, \`RANK()\`, \`DENSE_RANK()\` rows ko number dete hain
- \`SUM(...) OVER (ORDER BY ...)\` running total deta hai
- \`PARTITION BY\` har group ke liye calculation dobara shuru karta hai
- \`LAG()\` / \`LEAD()\` pichhli / agli row dekhte hain` },
            { code: '-- Rank employees by salary inside each department\nSELECT name, department, salary,\n       RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank\nFROM employees\nORDER BY department, dept_rank;' },
            { code: '-- Running total of items ordered over time, and the gap from the previous order\nSELECT order_date, quantity,\n       SUM(quantity) OVER (ORDER BY order_date, id) AS running_total,\n       quantity - LAG(quantity) OVER (ORDER BY order_date, id) AS change\nFROM orders;' },
            {
              exercise: {
                task: { en: 'Find the **highest-paid employee in each department**: show `department`, `name` and `salary`. Use `ROW_NUMBER()` with `PARTITION BY department`, and keep only rank 1.', hi: '**Har department ka sabse zyada salary wala employee** dhoondho: `department`, `name` aur `salary` dikhao. `PARTITION BY department` ke saath `ROW_NUMBER()` use karo aur sirf rank 1 rakho.' },
                starter: 'WITH ranked AS (\n  SELECT department, name, salary,\n         ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn\n  FROM employees\n)\n',
                expect: 'WITH r AS (SELECT department, name, salary, ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn FROM employees) SELECT department, name, salary FROM r WHERE rn = 1 ORDER BY department;',
                hint: { en: 'Finish with `SELECT department, name, salary FROM ranked WHERE rn = 1 ORDER BY department;`', hi: 'End mein likho `SELECT department, name, salary FROM ranked WHERE rn = 1 ORDER BY department;`' },
                solution: 'WITH ranked AS (\n  SELECT department, name, salary,\n         ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn\n  FROM employees\n)\nSELECT department, name, salary\nFROM ranked\nWHERE rn = 1\nORDER BY department;',
              },
            },
          ],
        },
      ],
    },
    {
      title: { en: 'Changing data', hi: 'Data badalna' },
      lessons: [
        {
          id: 'modify',
          title: { en: 'INSERT, UPDATE and DELETE', hi: 'INSERT, UPDATE aur DELETE' },
          blocks: [
            { en: `- \`INSERT INTO table (columns) VALUES (...)\` adds rows
- \`UPDATE table SET column = value WHERE ...\` changes rows
- \`DELETE FROM table WHERE ...\` removes rows

Each example below changes the data and then runs a \`SELECT\` so you can see the result.`,
              hi: `- \`INSERT INTO table (columns) VALUES (...)\` rows jodta hai
- \`UPDATE table SET column = value WHERE ...\` rows badalta hai
- \`DELETE FROM table WHERE ...\` rows hatata hai

Neeche ka har example data badal ke ek \`SELECT\` chalata hai, taaki aap result dekh sako.` },
            { code: "INSERT INTO students (name, city, age, course, marks)\nVALUES ('Manish Kumar', 'Prayagraj', 20, 'Data Science', 94);\n\nUPDATE students SET marks = marks + 5 WHERE marks < 60;\n\nDELETE FROM students WHERE marks IS NULL;\n\nSELECT name, marks FROM students ORDER BY id DESC LIMIT 5;" },
            { warn: { en: '`UPDATE` or `DELETE` without `WHERE` changes **every row** in the table. Run a `SELECT` with the same `WHERE` first to see which rows will be affected.', hi: '`WHERE` ke bina `UPDATE` ya `DELETE` table ki **har row** badal deta hai. Pehle usi `WHERE` ke saath `SELECT` chala ke dekho kaunsi rows badlengi.' } },
            {
              exercise: {
                task: { en: 'Prices are going up: increase the `price` of every product in the `Stationery` category by 10. Then show `name` and `price` of the Stationery products.', hi: 'Daam badh rahe hain: `Stationery` category ke har product ka `price` 10 badhao. Phir Stationery products ka `name` aur `price` dikhao.' },
                starter: '',
                expect: "UPDATE products SET price = price + 10 WHERE category = 'Stationery'; SELECT name, price FROM products WHERE category = 'Stationery';",
                solution: "UPDATE products SET price = price + 10 WHERE category = 'Stationery';\nSELECT name, price FROM products WHERE category = 'Stationery';",
              },
            },
          ],
        },
        {
          id: 'create-table',
          title: { en: 'Creating tables and keys', hi: 'Tables aur keys banana' },
          blocks: [
            { en: `\`CREATE TABLE\` defines a new table: each column has a name, a type and optional **constraints**:

- \`PRIMARY KEY\` uniquely identifies each row
- \`NOT NULL\` the value is required
- \`UNIQUE\` no two rows can share it
- \`DEFAULT\` a value to use when none is given
- \`CHECK\` a rule the value must follow
- \`REFERENCES other(id)\` a **foreign key** pointing to another table`,
              hi: `\`CREATE TABLE\` nayi table banata hai: har column ka naam, type aur zaroorat ho to **constraints**:

- \`PRIMARY KEY\` har row ki alag pehchaan
- \`NOT NULL\` value zaroori hai
- \`UNIQUE\` do rows mein same value nahi
- \`DEFAULT\` value na di ho to ye lagegi
- \`CHECK\` ek niyam jo value ko maanna hoga
- \`REFERENCES other(id)\` **foreign key**, doosri table ki taraf ishara` },
            { code: "CREATE TABLE books (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL,\n  author TEXT NOT NULL,\n  isbn TEXT UNIQUE,\n  price INTEGER CHECK (price >= 0),\n  available INTEGER DEFAULT 1\n);\n\nINSERT INTO books (title, author, isbn, price)\nVALUES ('Godan', 'Munshi Premchand', '978-1', 250),\n       ('Gitanjali', 'Rabindranath Tagore', '978-2', 199);\n\nSELECT * FROM books;" },
            { en: `Try breaking a rule on purpose, for example insert a book with a negative price. The database refuses it and shows an error, which is exactly what constraints are for.`, hi: `Jaan-boojh ke ek niyam todo, jaise minus price wali book insert karo. Database mana kar dega aur error dikhayega, constraints isi kaam ke liye hain.` },
            {
              exercise: {
                task: { en: 'Create a table `todos` with `id INTEGER PRIMARY KEY`, `task TEXT NOT NULL` and `done INTEGER DEFAULT 0`. Insert one task `Learn SQL` (don’t give `done`), then `SELECT * FROM todos;`', hi: '`todos` table banao: `id INTEGER PRIMARY KEY`, `task TEXT NOT NULL`, `done INTEGER DEFAULT 0`. Ek task `Learn SQL` insert karo (`done` mat do), phir `SELECT * FROM todos;`' },
                starter: '',
                expect: "CREATE TABLE todos (id INTEGER PRIMARY KEY, task TEXT NOT NULL, done INTEGER DEFAULT 0); INSERT INTO todos (task) VALUES ('Learn SQL'); SELECT * FROM todos;",
                solution: "CREATE TABLE todos (\n  id INTEGER PRIMARY KEY,\n  task TEXT NOT NULL,\n  done INTEGER DEFAULT 0\n);\nINSERT INTO todos (task) VALUES ('Learn SQL');\nSELECT * FROM todos;",
              },
            },
          ],
        },
      ],
    },
  ],
};

const [reading, summaries, changing] = course.sections;
const oldSections = [reading, sqlFiltering, summaries, sqlCore, sqlAnalysis, changing, sqlDesign, sqlAdvanced];
// New detailed sections come first; old short lessons stay until a detailed lesson replaces them.
const taken = new Set([...sqlReplaces, ...sqlSections.flatMap((s) => s.lessons.map((l) => l.id))]);
const rest = oldSections.map((s) => ({ ...s, lessons: s.lessons.filter((l) => !taken.has(l.id)) })).filter((s) => s.lessons.length);
course.sections = [...sqlSections, ...rest];

export default course;
