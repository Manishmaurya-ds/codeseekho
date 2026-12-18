// SQL › Getting started › Databases, tables and your first query. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('sql-intro', 'Databases, tables and your first query', 'Databases, tables aur pehli query',
  p(`Every app you use keeps data somewhere: your bank balance, your Instagram followers, the marks on your result, the train seats on IRCTC. That data lives in a **database**, and the language used to ask a database questions is **SQL** (Structured Query Language, said "S-Q-L" or "sequel").

SQL is one of the most useful skills in tech. **Data analysts** use it every day to answer business questions ("how much did we sell in March?"). **Backend developers** use it to save and load app data. **Data scientists and ML engineers** use it to pull training data out of company databases before they ever open pandas. Almost every job posting for these roles lists SQL.

This lesson explains what a database is, what tables, rows and columns are, how the practice database here is organised, and how to write your very first query with \`SELECT\` and \`FROM\`.`,
    `Har app jo aap use karte ho, data kahin na kahin rakhta hai: bank balance, Instagram followers, result ke marks, IRCTC ki train seats. Ye data **database** mein rehta hai, aur database se sawaal poochhne ki language **SQL** (Structured Query Language, bolte hain "S-Q-L" ya "sequel") hai.

SQL tech ki sabse kaam ki skills mein se ek hai. **Data analysts** roz isse business ke sawaal hal karte hain ("March mein kitna becha?"). **Backend developers** isse app ka data save aur load karte hain. **Data scientists aur ML engineers** pandas kholne se pehle company database se training data SQL se hi nikaalte hain. In roles ki lagbhag har job posting mein SQL likha hota hai.

Ye lesson samjhata hai ki database kya hai, tables, rows aur columns kya hain, yahan ka practice database kaise bana hai, aur \`SELECT\` aur \`FROM\` se pehli query kaise likhte hain.`),

  h('Tables, rows and columns', 'Tables, rows aur columns'),
  p(`A database stores data in **tables**. A table looks like a spreadsheet:

- A **column** (also called a *field*) is one kind of information, with a name: \`name\`, \`city\`, \`marks\`.
- A **row** (also called a *record*) is one thing being described: one student, one order, one product.
- A **cell** is the value where a row meets a column: Aarav's city is \`Delhi\`.

| id | name | city | age | course | marks |
|---|---|---|---|---|---|
| 1 | Aarav Sharma | Delhi | 19 | Data Science | 88 |
| 2 | Diya Patel | Ahmedabad | 20 | Web Development | 92 |
| 3 | Rohan Verma | Lucknow | 21 | Data Science | 76 |

Most tables have an **\`id\`** column whose value is different for every row. It is called the **primary key**: it lets other tables point to a row without copying all its data. The \`orders\` table, for example, stores \`customer_id = 1\` instead of writing "Ravi Kumar, Delhi" again in every order.

A database whose tables are linked through such ids is called a **relational database**, and the software that runs it is an **RDBMS** (Relational Database Management System): **MySQL**, **PostgreSQL**, **SQL Server**, **Oracle**, **SQLite**, MariaDB and others. They all understand SQL.`,
    `Database data ko **tables** mein rakhta hai. Table spreadsheet jaisi dikhti hai:

- **Column** (ise *field* bhi kehte hain) ek tarah ki jaankari hai, naam ke saath: \`name\`, \`city\`, \`marks\`.
- **Row** (ise *record* bhi kehte hain) ek cheez ka varnan hai: ek student, ek order, ek product.
- **Cell** wo value hai jahan row aur column milte hain: Aarav ki city \`Delhi\` hai.

| id | name | city | age | course | marks |
|---|---|---|---|---|---|
| 1 | Aarav Sharma | Delhi | 19 | Data Science | 88 |
| 2 | Diya Patel | Ahmedabad | 20 | Web Development | 92 |
| 3 | Rohan Verma | Lucknow | 21 | Data Science | 76 |

Zyaadatar tables mein **\`id\`** column hota hai jiski value har row mein alag hoti hai. Ise **primary key** kehte hain: isse doosri tables kisi row ki taraf ishara kar sakti hain, poora data copy kiye bina. Jaise \`orders\` table har order mein "Ravi Kumar, Delhi" dobara likhne ke bajaye \`customer_id = 1\` rakhti hai.

Jis database ki tables aise ids se judi hon use **relational database** kehte hain, aur use chalane wale software ko **RDBMS** (Relational Database Management System): **MySQL**, **PostgreSQL**, **SQL Server**, **Oracle**, **SQLite**, MariaDB wagairah. Sab SQL samajhte hain.`),

  h('The kinds of SQL commands', 'SQL commands ke prakaar'),
  p(`SQL commands are grouped by what they do. You will learn every group in this course:

| Group | Commands | What it does |
|---|---|---|
| **DQL** (query) | \`SELECT\` | reads data and asks questions |
| **DML** (manipulation) | \`INSERT\`, \`UPDATE\`, \`DELETE\` | adds, changes and removes rows |
| **DDL** (definition) | \`CREATE\`, \`ALTER\`, \`DROP\` | creates and changes tables themselves |
| **DCL** (control) | \`GRANT\`, \`REVOKE\` | decides who may do what |
| **TCL** (transactions) | \`BEGIN\`, \`COMMIT\`, \`ROLLBACK\` | groups changes so they succeed or fail together |

Most of an analyst's day is DQL: \`SELECT\` queries. That is where we start.`,
    `SQL commands unke kaam ke hisaab se groups mein bante hain. Is course mein aap har group seekhoge:

| Group | Commands | Kya karta hai |
|---|---|---|
| **DQL** (query) | \`SELECT\` | data padhta hai aur sawaal poochhta hai |
| **DML** (manipulation) | \`INSERT\`, \`UPDATE\`, \`DELETE\` | rows jodta, badalta aur hatata hai |
| **DDL** (definition) | \`CREATE\`, \`ALTER\`, \`DROP\` | khud tables banata aur badalta hai |
| **DCL** (control) | \`GRANT\`, \`REVOKE\` | kaun kya kar sakta hai, ye tay karta hai |
| **TCL** (transactions) | \`BEGIN\`, \`COMMIT\`, \`ROLLBACK\` | badlaav ko group karta hai taaki saath mein safal ya fail hon |

Analyst ka zyaadatar din DQL hai: \`SELECT\` queries. Wahin se shuru karte hain.`),

  h('Our practice database', 'Humara practice database'),
  p(`Every query in this course runs on a small practice database **inside your browser** (it uses SQLite). Each run starts from a **fresh copy**, so you can change or delete anything without breaking it. These are its tables:

| Table | Rows | What it holds |
|---|---|---|
| \`students\` | 12 | students with city, age, course and marks |
| \`courses\` | 5 | courses with fee and length in weeks |
| \`enrollments\` | 14 | which student joined which course, and when |
| \`exam_scores\` | 31 | each student's score in Maths, Physics, English |
| \`employees\` | 12 | staff with department, salary, city, join date, manager |
| \`departments\` | 7 | departments with budget and location |
| \`products\` | 10 | shop products with category, price, stock |
| \`customers\` | 6 | shop customers |
| \`orders\` | 12 | who bought which product, how many, when |
| \`payments\` | 11 | money paid against orders |
| \`sales\` | 29 | sales by region, rep and product over six months |
| \`logins\` | 16 | which customer logged in on which day |
| \`weather\` | 14 | daily temperature in Delhi and Mumbai |
| \`transactions\` | 11 | bank deposits and withdrawals |
| \`contacts\` | 7 | a messy contact list, for cleaning practice |

Above each query you'll see the tables it uses; tap the bar to see their rows.`,
    `Is course ki har query ek chhote practice database par chalti hai jo **aapke browser ke andar** hai (ye SQLite use karta hai). Har run **fresh copy** se shuru hota hai, isliye aap kuch bhi badal ya delete kar sakte ho, kuch nahi tootega. Iski tables ye hain:

| Table | Rows | Kya rakhti hai |
|---|---|---|
| \`students\` | 12 | students: city, age, course aur marks |
| \`courses\` | 5 | courses: fee aur kitne hafte ka |
| \`enrollments\` | 14 | kis student ne kaunsa course kab join kiya |
| \`exam_scores\` | 31 | har student ka Maths, Physics, English mein score |
| \`employees\` | 12 | staff: department, salary, city, join date, manager |
| \`departments\` | 7 | departments: budget aur location |
| \`products\` | 10 | dukaan ke products: category, price, stock |
| \`customers\` | 6 | dukaan ke customers |
| \`orders\` | 12 | kisne kaunsa product kitna aur kab khareeda |
| \`payments\` | 11 | orders ke against diya gaya paisa |
| \`sales\` | 29 | chhe mahine ki sales: region, rep aur product |
| \`logins\` | 16 | kaunsa customer kis din login hua |
| \`weather\` | 14 | Delhi aur Mumbai ka roz ka temperature |
| \`transactions\` | 11 | bank mein jama aur nikaasi |
| \`contacts\` | 7 | ek bikhri hui contact list, safai ki practice ke liye |

Har query ke upar uski tables dikhengi; unki rows dekhne ke liye bar par tap karo.`),

  h('Your first query: SELECT * FROM', 'Pehli query: SELECT * FROM'),
  p(`A query that reads data has two essential parts:

- **\`SELECT\`** says **which columns** you want to see.
- **\`FROM\`** says **which table** to read them from.

\`*\` (star) is a shortcut that means "all columns". So \`SELECT * FROM students;\` means "show me every column of every row in the students table".`,
    `Data padhne wali query ke do zaroori hisse hain:

- **\`SELECT\`** batata hai **kaunse columns** dekhne hain.
- **\`FROM\`** batata hai **kis table** se padhna hai.

\`*\` (star) shortcut hai jiska matlab "saare columns". To \`SELECT * FROM students;\` ka matlab "students table ki har row ka har column dikhao".`),
  ex('Every column of every student', 'Har student ka har column', c`SELECT * FROM students;`, 12,
    `- \`SELECT *\` asks for all columns: \`id\`, \`name\`, \`city\`, \`age\`, \`course\`, \`marks\`, in the order they were created.
- \`FROM students\` reads the \`students\` table.
- \`;\` ends the statement.
- Result: **12 rows**, one per student. Ishita Das has an empty \`marks\` cell: that is **NULL** (an unknown value), which you'll study in its own lesson.`,
    `- \`SELECT *\` saare columns maangta hai: \`id\`, \`name\`, \`city\`, \`age\`, \`course\`, \`marks\`, usi kram mein jisme bane the.
- \`FROM students\` \`students\` table padhta hai.
- \`;\` statement khatam karta hai.
- Result: **12 rows**, har student ki ek. Ishita Das ka \`marks\` khaali hai: ye **NULL** (anjaan value) hai, jiska alag lesson hai.`),
  ex('Every product', 'Har product', c`SELECT * FROM products;`, 10,
    `- Same pattern, different table: **10 rows** with \`id\`, \`name\`, \`category\`, \`price\`, \`stock\`.
- Prices are whole rupees. The USB-C cable has \`stock = 0\`: zero is a real, known value, unlike NULL.`,
    `- Wahi pattern, alag table: **10 rows**, columns \`id\`, \`name\`, \`category\`, \`price\`, \`stock\`.
- Prices poore rupaye mein hain. USB-C cable ka \`stock = 0\` hai: zero ek asli, pata value hai, NULL jaisi nahi.`),

  h('Choosing columns', 'Columns chunna'),
  p(`Instead of \`*\`, list the columns you want, separated by **commas**. The result shows them **in the order you list them**, which does not have to match the table's order. Real queries almost always name their columns: it is faster (less data moves), clearer to read, and doesn't break when someone adds a column to the table later.`,
    `\`*\` ki jagah, jo columns chahiye unke naam **commas** se alag karke likho. Result unhe **usi kram mein** dikhata hai jisme aap likhte ho, table ka kram hona zaroori nahi. Asli queries lagbhag hamesha columns ke naam likhti hain: ye tez hai (kam data chalta hai), padhne mein saaf hai, aur baad mein koi table mein column jode to tootti nahi.`),
  ex('Just names and cities', 'Sirf naam aur cities', c`SELECT name, city
FROM students;`, 12,
    `- **Line 1** lists two columns, \`name\` and \`city\`, with a comma between them.
- **Line 2** reads \`students\`. A query can span several lines: SQL ignores extra spaces and line breaks.
- Result: **12 rows** but only 2 columns.`,
    `- **Line 1** do columns likhti hai, \`name\` aur \`city\`, beech mein comma.
- **Line 2** \`students\` padhti hai. Query kai lines mein ho sakti hai: SQL extra spaces aur line breaks ignore karta hai.
- Result: **12 rows** lekin sirf 2 columns.`),
  ex('Columns in any order', 'Columns kisi bhi kram mein', c`SELECT price, name, category
FROM products;`, 10,
    `- \`price\` comes first in the result because it is written first, even though it is the 4th column in the table.
- You can show a column **twice** too (\`SELECT name, name FROM products\`), though that is rarely useful.`,
    `- Result mein \`price\` pehle aata hai kyunki pehle likha hai, chahe table mein wo 4th column ho.
- Ek column **do baar** bhi dikha sakte ho (\`SELECT name, name FROM products\`), haalaanki ye kam hi kaam aata hai.`),
  ex('A different table: departments', 'Doosri table: departments', c`SELECT name, location, budget
FROM departments;`, 7,
    `- **7 rows**: one per department. Finance and Legal have no employees yet; later lessons find such rows with joins.`,
    `- **7 rows**: har department ki ek. Finance aur Legal mein abhi koi employee nahi; aage ke lessons joins se aisi rows dhoondhenge.`),

  h('How SQL is written', 'SQL kaise likha jaata hai'),
  p(`A few rules and habits:

- **Keywords are not case-sensitive**: \`select\`, \`SELECT\` and \`SeLeCt\` all work. Writing keywords in CAPITALS and names in lowercase is the common style because it is easy to read.
- **Spaces and new lines don't matter**. Put each clause (\`SELECT\`, \`FROM\`, later \`WHERE\`, \`ORDER BY\`) on its own line.
- **\`;\` ends a statement.** With one query it is optional here, but with several queries it is required, so always write it.
- **Comments** are notes for humans that the database skips: \`-- to the end of the line\`, or \`/* across several lines */\`.
- **Text values** go in **single quotes**: \`'Delhi'\`. Double quotes are for names of columns or tables (rarely needed).`,
    `Kuch niyam aur aadatein:

- **Keywords case-sensitive nahi hain**: \`select\`, \`SELECT\` aur \`SeLeCt\` sab chalte hain. Keywords CAPITAL mein aur naam lowercase mein likhna aam style hai kyunki padhna aasaan hai.
- **Spaces aur nayi lines se fark nahi padta**. Har clause (\`SELECT\`, \`FROM\`, baad mein \`WHERE\`, \`ORDER BY\`) apni line par rakho.
- **\`;\` statement khatam karta hai.** Ek query ho to yahan zaroori nahi, lekin kai queries hon to zaroori hai, isliye hamesha likho.
- **Comments** insaanon ke liye notes hain jinhe database chhod deta hai: \`-- line ke end tak\`, ya \`/* kai lines tak */\`.
- **Text values** **single quotes** mein: \`'Delhi'\`. Double quotes columns ya tables ke naam ke liye hain (kam hi chahiye).`),
  ex('Lowercase works too, with comments', 'Lowercase bhi chalta hai, comments ke saath', c`-- Which courses do we offer?
select title, fee   /* fee is in rupees */
from courses;`, 5,
    `- **Line 1** is a comment: the database ignores everything after \`--\`.
- **Line 2** uses lowercase \`select\`: same meaning. The \`/* ... */\` comment sits in the middle of the line and is skipped too.
- Result: **5 rows**. Python Basics has \`fee = 0\` (free).`,
    `- **Line 1** comment hai: \`--\` ke baad sab database ignore karta hai.
- **Line 2** lowercase \`select\` use karti hai: matlab wahi. \`/* ... */\` comment line ke beech mein hai aur wo bhi chhoot jaata hai.
- Result: **5 rows**. Python Basics ki \`fee = 0\` (free).`),
  ex('Two queries in one run', 'Ek run mein do queries', c`SELECT name FROM customers;
SELECT name, category FROM products;`, 10,
    `- Two statements, each ending with \`;\`. Both run, one after the other.
- This page shows the result of **every** statement; exercises compare the **last** one. The second query gives **10 rows**.`,
    `- Do statements, dono \`;\` par khatam. Dono ek ke baad ek chalte hain.
- Ye page **har** statement ka result dikhata hai; exercises **aakhri** wale ko compare karti hain. Doosri query **10 rows** deti hai.`),
  warn(`Common first mistakes: a **missing comma** between columns (\`SELECT name city\` silently treats \`city\` as a new name for the \`name\` column), a **comma before FROM** (\`SELECT name, FROM\` is an error), and **misspelt names** (\`FROM student\` → "no such table: student").`,
    `Shuru ki aam galtiyan: columns ke beech **comma bhool jaana** (\`SELECT name city\` chup-chaap \`city\` ko \`name\` column ka naya naam maan leta hai), **FROM se pehle comma** (\`SELECT name, FROM\` error hai), aur **galat spelling** (\`FROM student\` → "no such table: student").`),
  other('These two fail', 'Ye dono fail hote hain', c`SELECT name, FROM students;      -- error: comma right before FROM
SELECT name FROM student;        -- error: no such table: student`,
    `- Read error messages carefully: they usually name the exact word that's wrong.`,
    `- Error messages dhyan se padho: wo aksar galat shabd ka naam batate hain.`),

  h('Where SQL is used in the real world', 'Asli duniya mein SQL kahan use hota hai'),
  p(`- **Business analytics**: dashboards in Power BI, Tableau or Looker are SQL queries underneath.
- **Web and mobile apps**: when you log in, the server runs something like \`SELECT * FROM users WHERE email = ...\`.
- **Data science and ML**: training data is pulled with SQL (for example \`pandas.read_sql(query, connection)\`), and features such as "orders in the last 30 days" are computed with SQL.
- **Data engineering**: pipelines that move and clean data (ETL) are mostly SQL, often on warehouses like BigQuery, Snowflake or Redshift.

The core you learn here (\`SELECT\`, filtering, grouping, joins, window functions) works the same way on all of them.`,
    `- **Business analytics**: Power BI, Tableau ya Looker ke dashboards andar se SQL queries hain.
- **Web aur mobile apps**: login karte waqt server kuch aisa chalata hai \`SELECT * FROM users WHERE email = ...\`.
- **Data science aur ML**: training data SQL se nikalta hai (jaise \`pandas.read_sql(query, connection)\`), aur "pichhle 30 din ke orders" jaise features SQL se bante hain.
- **Data engineering**: data ko move aur saaf karne wali pipelines (ETL) zyaadatar SQL hain, aksar BigQuery, Snowflake ya Redshift jaise warehouses par.

Jo core yahan seekhoge (\`SELECT\`, filtering, grouping, joins, window functions) sab par ek jaisa chalta hai.`),

  quiz(
    mcq('In a table, what is a row?', 'Table mein row kya hai?', [['One kind of information, like city', 'Ek tarah ki jaankari, jaise city'], ['One record, like one student', 'Ek record, jaise ek student'], ['The name of the table', 'Table ka naam'], ['A query', 'Ek query']], 1,
      'A row is one record; a column is one kind of information.', 'Row ek record hai; column ek tarah ki jaankari.'),
    mcq('What does `*` mean in `SELECT *`?', '`SELECT *` mein `*` ka matlab?', [['Multiply', 'Guna'], ['All columns', 'Saare columns'], ['All tables', 'Saari tables'], ['Only the first column', 'Sirf pehla column']], 1,
      '* is shorthand for every column of the table.', '* table ke har column ka shortcut hai.'),
    mcq('Which SQL group does `CREATE TABLE` belong to?', '`CREATE TABLE` kis SQL group mein aata hai?', ['DQL', 'DML', 'DDL', 'TCL'], 2,
      'DDL (data definition) creates and changes the tables themselves.', 'DDL (data definition) khud tables banata aur badalta hai.'),
    mcq('Which group do INSERT, UPDATE and DELETE belong to?', 'INSERT, UPDATE aur DELETE kis group mein hain?', ['DQL', 'DML', 'DDL', 'DCL'], 1,
      'DML manipulates rows.', 'DML rows ko badalta hai.'),
    mcq('Is `select name from students;` valid?', 'Kya `select name from students;` sahi hai?', [['Yes, keywords are not case-sensitive', 'Haan, keywords case-sensitive nahi hain'], ['No, keywords must be in capitals', 'Nahi, keywords capital mein hone chahiye']], 0,
      'Capitals are a style habit, not a rule.', 'Capital ek style ki aadat hai, niyam nahi.'),
    mcq('What is a primary key?', 'Primary key kya hai?', [['The first column of any table', 'Kisi bhi table ka pehla column'], ['A column whose value is different for every row, used to identify it', 'Aisa column jiski value har row mein alag ho, pehchaan ke liye'], ['A password for the database', 'Database ka password'], ['The biggest number in a table', 'Table ka sabse bada number']], 1,
      'Other tables point to a row through its primary key, like orders.customer_id.', 'Doosri tables primary key se row ki taraf ishara karti hain, jaise orders.customer_id.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM courses;', 5, 'There are 5 courses.', '5 courses hain.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT name FROM employees;', 12, 'Choosing fewer columns does not change the number of rows.', 'Kam columns chunne se rows ki ginti nahi badalti.'),
    valq('What is the first value in the result?', 'Result ki pehli value kya hai?', 'SELECT city, name FROM students;', 'Delhi', 'city is listed first, and the first student, Aarav, lives in Delhi.', 'city pehle likha hai, aur pehla student Aarav Delhi mein rehta hai.'),
    mcq('Which comment style is valid SQL?', 'Kaunsa comment style SQL mein sahi hai?', ['# note', '// note', '-- note', '<!-- note -->'], 2,
      '-- starts a one-line comment; /* */ spans lines. (MySQL also accepts #.)', '-- ek line ka comment shuru karta hai; /* */ kai lines ka. (MySQL # bhi maanta hai.)'),
    mcq('What happens with `SELECT name city FROM students;` (no comma)?', '`SELECT name city FROM students;` (comma nahi) se kya hota hai?', [['Error', 'Error'], ['Shows name and city', 'name aur city dikhata hai'], ['Shows only the name column, titled "city"', 'Sirf name column dikhata hai, "city" naam se']], 2,
      'Without a comma, the second word becomes an alias (a new title) for the first column.', 'Comma ke bina doosra shabd pehle column ka alias (naya naam) ban jaata hai.'),
    mcq('Which of these is an RDBMS?', 'Inme se RDBMS kaunsa hai?', ['Python', 'MySQL', 'Excel', 'HTML'], 1,
      'MySQL is a relational database management system; the others are not databases.', 'MySQL relational database management system hai; baaki database nahi hain.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show **every column** of the `courses` table.', '`courses` table ke **saare columns** dikhao.', c`SELECT * FROM courses;`, c`SELECT `),
  task('Show every column of the `customers` table.', '`customers` table ke saare columns dikhao.', c`SELECT * FROM customers;`),
  task('Show only the `name` of every employee.', 'Har employee ka sirf `name` dikhao.', c`SELECT name FROM employees;`, c`SELECT
FROM employees;`),
  task('Show the `name` and `price` of every product.', 'Har product ka `name` aur `price` dikhao.', c`SELECT name, price FROM products;`),
  task('Show the `title` and `duration_weeks` of every course.', 'Har course ka `title` aur `duration_weeks` dikhao.', c`SELECT title, duration_weeks FROM courses;`),
  task('Show `city` first and then `name` for every customer.', 'Har customer ke liye pehle `city` phir `name` dikhao.', c`SELECT city, name FROM customers;`),
  task('Show the `name`, `department` and `salary` of every employee, in that order.', 'Har employee ka `name`, `department` aur `salary` isi kram mein dikhao.', c`SELECT name, department, salary FROM employees;`),
  task('Show every column of the `orders` table.', '`orders` table ke saare columns dikhao.', c`SELECT * FROM orders;`),
  task('Show the `name` and `marks` of every student.', 'Har student ka `name` aur `marks` dikhao.', c`SELECT name, marks FROM students;`),
  task('Show the `name`, `category` and `stock` of every product.', 'Har product ka `name`, `category` aur `stock` dikhao.', c`SELECT name, category, stock FROM products;`),
  task('Show `region`, `rep` and `amount` from the `sales` table.', '`sales` table se `region`, `rep` aur `amount` dikhao.', c`SELECT region, rep, amount FROM sales;`),
  task('Show the `city`, `record_date` and `temperature` from `weather`.', '`weather` se `city`, `record_date` aur `temperature` dikhao.', c`SELECT city, record_date, temperature FROM weather;`),
  task('Show every column of the `payments` table.', '`payments` table ke saare columns dikhao.', c`SELECT * FROM payments;`),
  task('Show `account`, `txn_type` and `amount` from `transactions`.', '`transactions` se `account`, `txn_type` aur `amount` dikhao.', c`SELECT account, txn_type, amount FROM transactions;`),
  task('Show the `name` and `budget` of every department.', 'Har department ka `name` aur `budget` dikhao.', c`SELECT name, budget FROM departments;`),
  task('Show `subject` and `score` from `exam_scores`.', '`exam_scores` se `subject` aur `score` dikhao.', c`SELECT subject, score FROM exam_scores;`),
  task('Show the `full_name` and `email` from `contacts` (yes, they look messy; we clean them later).', '`contacts` se `full_name` aur `email` dikhao (haan, bikhre hue hain; baad mein saaf karenge).', c`SELECT full_name, email FROM contacts;`),
  task('Show the `user_id` and `login_date` of every login.', 'Har login ka `user_id` aur `login_date` dikhao.', c`SELECT user_id, login_date FROM logins;`),
  task('Two queries in one run: first show every student\'s `name`, then show every course\'s `title`. (The last result is checked.)', 'Ek run mein do queries: pehle har student ka `name`, phir har course ka `title` dikhao. (Aakhri result check hota hai.)', c`SELECT name FROM students;
SELECT title FROM courses;`),
  task('Show `name`, `joined_on` and `manager_id` of every employee.', 'Har employee ka `name`, `joined_on` aur `manager_id` dikhao.', c`SELECT name, joined_on, manager_id FROM employees;`),
);
