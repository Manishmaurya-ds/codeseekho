// SQL › Summarising data › GROUP_CONCAT, statistics, data profiling and duplicates. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('aggregates-duplicates', 'Lists, statistics, profiling and duplicates', 'Lists, statistics, profiling aur duplicates',
  p(`This lesson completes the aggregation toolkit with four practical jobs:

1. **Joining a group's values into one text**: "Engineering: Neha, Rahul, Sneha, Tanvi" with \`group_concat\` / \`string_agg\`.
2. **Statistics** beyond the average: median, spread (standard deviation, variance), quartiles and the most common value.
3. **Data profiling**: the quick health check analysts run on any new table (rows, missing values, distinct values, ranges).
4. **Duplicates**: counting them, listing them, and choosing which copy to keep.`,
    `Ye lesson aggregation toolkit ko chaar kaam ke tareekon se poora karta hai:

1. **Group ki values ko ek text mein jodna**: \`group_concat\` / \`string_agg\` se "Engineering: Neha, Rahul, Sneha, Tanvi".
2. Average se aage **statistics**: median, failaav (standard deviation, variance), quartiles aur sabse aam value.
3. **Data profiling**: wo jaldi ka health check jo analysts kisi bhi nayi table par chalate hain (rows, missing values, alag values, ranges).
4. **Duplicates**: unhe ginna, list karna, aur kaunsi copy rakhni hai ye chunna.`),

  h('group_concat and string_agg', 'group_concat aur string_agg'),
  p(`\`group_concat(col, separator)\` joins all values of a group into one text (default separator is a comma). SQLite also accepts the standard name \`string_agg(col, separator)\`. Add **\`ORDER BY\` inside the brackets** to control the order of the list (SQLite 3.44+, PostgreSQL, MySQL): \`group_concat(name, ', ' ORDER BY salary DESC)\`. \`DISTINCT\` removes repeats: \`group_concat(DISTINCT product)\` (with DISTINCT, SQLite allows only the default comma separator).

| Database | Function |
|---|---|
| SQLite | \`group_concat(x, sep)\`, \`string_agg(x, sep)\` |
| MySQL | \`GROUP_CONCAT(x ORDER BY y SEPARATOR ', ')\` |
| PostgreSQL, SQL Server | \`STRING_AGG(x, ', ' ORDER BY y)\` (SQL Server: \`WITHIN GROUP (ORDER BY y)\`) |`,
    `\`group_concat(col, separator)\` group ki saari values ko ek text mein jodta hai (default separator comma). SQLite standard naam \`string_agg(col, separator)\` bhi maanta hai. List ka kram tay karne ke liye **brackets ke andar \`ORDER BY\`** jodo (SQLite 3.44+, PostgreSQL, MySQL): \`group_concat(name, ', ' ORDER BY salary DESC)\`. \`DISTINCT\` repeats hata deta hai: \`group_concat(DISTINCT product)\` (DISTINCT ke saath SQLite sirf default comma separator deta hai).

| Database | Function |
|---|---|
| SQLite | \`group_concat(x, sep)\`, \`string_agg(x, sep)\` |
| MySQL | \`GROUP_CONCAT(x ORDER BY y SEPARATOR ', ')\` |
| PostgreSQL, SQL Server | \`STRING_AGG(x, ', ' ORDER BY y)\` (SQL Server: \`WITHIN GROUP (ORDER BY y)\`) |`),
  ex('Team members per department', 'Har department ke team members', c`SELECT department,
       COUNT(*) AS people,
       group_concat(name, ', ' ORDER BY name) AS members
FROM employees
GROUP BY department;`, 5,
    `- Engineering: 'Neha Kapoor, Rahul Mehta, Sneha Kulkarni, Tanvi Shah'. One readable row per team, perfect for emails and Slack summaries.`,
    `- Engineering: 'Neha Kapoor, Rahul Mehta, Sneha Kulkarni, Tanvi Shah'. Har team ki ek padhne layak row, emails aur Slack summaries ke liye badhiya.`),
  ex('Ordered by salary, and a distinct list', 'Salary se ordered, aur distinct list', c`SELECT department,
       string_agg(name, ' > ' ORDER BY salary DESC) AS by_pay
FROM employees
GROUP BY department;`, 5,
    `- Engineering: 'Neha Kapoor > Tanvi Shah > Rahul Mehta > Sneha Kulkarni' (highest paid first).`,
    `- Engineering: 'Neha Kapoor > Tanvi Shah > Rahul Mehta > Sneha Kulkarni' (sabse zyada salary pehle).`),
  ex('Products each region sells', 'Har region kaunse products bechta hai', c`SELECT region, group_concat(DISTINCT product ORDER BY product) AS products
FROM sales
GROUP BY region;`, 4,
    `- Every region sells 'Laptop,Phone,Tablet'. DISTINCT keeps each product once even though it was sold many times.`,
    `- Har region 'Laptop,Phone,Tablet' bechta hai. DISTINCT har product ek baar rakhta hai chahe kai baar bika ho.`),

  h('Statistics: median, spread and quartiles', 'Statistics: median, failaav aur quartiles'),
  p(`The **average** can be pulled by a few extreme values: one ₹1.85 lakh salary raises the mean of the whole company. The **median** (the middle value when sorted) is more robust, which is why reports quote "median salary" and "median house price". The **standard deviation** says how spread out values are, and **quartiles** split the sorted values into four equal parts (Q1 = 25%, median = 50%, Q3 = 75%).

Support differs by database:

| Need | PostgreSQL | MySQL 8 | SQLite (sql.js here) |
|---|---|---|---|
| median | \`PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY x)\` | (window functions) | \`median(x)\` |
| std. deviation | \`STDDEV(x)\` / \`STDDEV_SAMP\` | \`STDDEV(x)\` | \`stdev(x)\` |
| variance | \`VARIANCE(x)\` | \`VARIANCE(x)\` | \`variance(x)\` |
| quartiles | \`PERCENTILE_CONT(0.25) …\` | | \`lower_quartile(x)\`, \`upper_quartile(x)\` |
| most common value | \`MODE() WITHIN GROUP (ORDER BY x)\` | | \`mode(x)\` (numbers) |

The SQLite versions here come from an extension bundled with sql.js; core SQLite doesn't have them. The window-functions lessons show a portable median.`,
    `**Average** kuch extreme values se kheench jaata hai: ek ₹1.85 lakh salary poori company ka mean badha deti hai. **Median** (sort karne par beech ki value) zyada mazboot hai, isliye reports "median salary" aur "median house price" batati hain. **Standard deviation** batata hai ki values kitni faili hain, aur **quartiles** sorted values ko chaar barabar hisson mein baantte hain (Q1 = 25%, median = 50%, Q3 = 75%).

Support database ke hisaab se:

| Zaroorat | PostgreSQL | MySQL 8 | SQLite (yahan sql.js) |
|---|---|---|---|
| median | \`PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY x)\` | (window functions) | \`median(x)\` |
| std. deviation | \`STDDEV(x)\` / \`STDDEV_SAMP\` | \`STDDEV(x)\` | \`stdev(x)\` |
| variance | \`VARIANCE(x)\` | \`VARIANCE(x)\` | \`variance(x)\` |
| quartiles | \`PERCENTILE_CONT(0.25) …\` | | \`lower_quartile(x)\`, \`upper_quartile(x)\` |
| sabse aam value | \`MODE() WITHIN GROUP (ORDER BY x)\` | | \`mode(x)\` (numbers) |

Yahan ke SQLite versions sql.js ke saath aaye extension se hain; core SQLite mein nahi. Window-functions lessons portable median dikhate hain.`),
  ex('Mean vs median salary', 'Mean vs median salary', c`SELECT ROUND(AVG(salary))    AS mean_salary,
       median(salary)         AS median_salary,
       ROUND(stdev(salary))   AS std_dev,
       lower_quartile(salary) AS q1,
       upper_quartile(salary) AS q3
FROM employees;`, 1,
    `- Mean 88833 but median 81500: the high Engineering salaries pull the mean up. Half the staff earn between Q1 59500 and Q3 109000. Standard deviation ≈ 40546.`,
    `- Mean 88833 lekin median 81500: Engineering ki oonchi salaries mean ko upar kheenchti hain. Aadha staff Q1 59500 aur Q3 109000 ke beech kamata hai. Standard deviation ≈ 40546.`),
  ex('Statistics per subject', 'Har subject ki statistics', c`SELECT subject,
       COUNT(*)              AS n,
       ROUND(AVG(score), 1)  AS mean,
       median(score)         AS median,
       ROUND(stdev(score), 1) AS spread
FROM exam_scores
GROUP BY subject;`, 3,
    `- Maths has the widest spread (17.1): scores range from 47 to 99. English is the most consistent (8.4).`,
    `- Maths ka failaav sabse zyada (17.1): scores 47 se 99 tak. English sabse ek-jaisa (8.4).`),
  ex('The most common score', 'Sabse aam score', c`SELECT mode(score) AS most_common
FROM exam_scores;`, 1,
    `- 88 appears 4 times (more than any other score).`,
    `- 88 chaar baar aata hai (kisi bhi aur score se zyada).`),

  h('Data profiling: a health check for a table', 'Data profiling: table ka health check'),
  p(`Before analysing a new table, profile it: how many rows, how many values are **missing** in each column, how many **distinct** values, and the **range** of numbers and dates. One query with several aggregates does it, and it catches surprises early (a column that is 40% empty, a date in 1900, two spellings of one city).`,
    `Nayi table ka analysis karne se pehle uski profiling karo: kitni rows, har column mein kitni values **missing**, kitni **alag** values, aur numbers aur dates ki **range**. Kai aggregates wali ek query ye kar deti hai, aur surprises jaldi pakadti hai (40% khaali column, 1900 ki date, ek city ki do spellings).`),
  ex('Profile of the contacts table', 'Contacts table ki profile', c`SELECT COUNT(*)                          AS rows_total,
       COUNT(*) - COUNT(email)           AS missing_email,
       COUNT(*) - COUNT(phone)           AS missing_phone,
       COUNT(DISTINCT lower(trim(email))) AS distinct_emails,
       MIN(length(trim(full_name)))      AS shortest_name,
       MAX(length(trim(full_name)))      AS longest_name
FROM contacts;`, 1,
    `- 7 rows, 1 missing email, 1 missing phone, 5 distinct cleaned emails (so there is at least one duplicate), names 9 to 15 characters.`,
    `- 7 rows, 1 missing email, 1 missing phone, 5 alag saaf emails (yaani kam se kam ek duplicate), naam 9 se 15 characters.`),
  ex('Profile of the sales table', 'Sales table ki profile', c`SELECT COUNT(*)                AS rows_total,
       COUNT(*) - COUNT(amount) AS missing_amount,
       COUNT(DISTINCT rep)     AS reps,
       COUNT(DISTINCT region)  AS regions,
       MIN(amount)             AS min_amount,
       MAX(amount)             AS max_amount,
       MIN(sale_date)          AS first_day,
       MAX(sale_date)          AS last_day
FROM sales;`, 1,
    `- 29 sales, 1 missing amount, 7 reps in 4 regions, amounts 14000 to 63000, from 2026-01-05 to 2026-06-28.`,
    `- 29 sales, 1 missing amount, 4 regions mein 7 reps, amounts 14000 se 63000, 2026-01-05 se 2026-06-28 tak.`),

  h('Duplicates: count, list, keep one', 'Duplicates: gino, list karo, ek rakho'),
  p(`- **How many extra copies?** \`COUNT(*) - COUNT(DISTINCT key)\` (for several columns, compare the number of rows with the number of distinct combinations).
- **Which values repeat?** \`GROUP BY key HAVING COUNT(*) > 1\`.
- **Which copy to keep?** Usually the first one: \`MIN(id)\` per key (or \`MIN(rowid)\` when the table has no id; every SQLite row has a hidden \`rowid\`). Everything else is a copy you could delete: \`DELETE FROM t WHERE id NOT IN (SELECT MIN(id) FROM t GROUP BY key)\`. The window-functions lesson shows the modern \`ROW_NUMBER()\` way.`,
    `- **Kitni extra copies?** \`COUNT(*) - COUNT(DISTINCT key)\` (kai columns ke liye rows ki ginti ko alag combinations ki ginti se milao).
- **Kaunsi values repeat hoti hain?** \`GROUP BY key HAVING COUNT(*) > 1\`.
- **Kaunsi copy rakhein?** Aam taur par pehli: har key ka \`MIN(id)\` (ya table mein id na ho to \`MIN(rowid)\`; SQLite ki har row mein chhupa \`rowid\` hota hai). Baaki sab copies hain jinhe delete kar sakte ho: \`DELETE FROM t WHERE id NOT IN (SELECT MIN(id) FROM t GROUP BY key)\`. Window-functions lesson modern \`ROW_NUMBER()\` tareeka dikhata hai.`),
  ex('How many duplicate login rows?', 'Kitni duplicate login rows?', c`SELECT COUNT(*) AS rows_total,
       (SELECT COUNT(*) FROM (SELECT DISTINCT user_id, login_date FROM logins)) AS unique_rows
FROM logins;`, 1,
    `- 16 rows but 15 unique (user, day) pairs → exactly 1 extra copy.`,
    `- 16 rows lekin 15 unique (user, din) jodiyan → bilkul 1 extra copy.`),
  ex('Which contact to keep for each person', 'Har insaan ke liye kaunsa contact rakhein', c`SELECT lower(trim(email)) AS email,
       COUNT(*)  AS copies,
       MIN(id)   AS keep_id,
       group_concat(id) AS all_ids
FROM contacts
WHERE email IS NOT NULL
GROUP BY lower(trim(email))
HAVING COUNT(*) > 1;`, 1,
    `- 'ravi.kumar@gmail.com' has copies 1 and 7; keep id 1 (the first), delete 7. group_concat shows all the ids so a person can check.`,
    `- 'ravi.kumar@gmail.com' ki copies 1 aur 7; id 1 (pehli) rakho, 7 delete karo. group_concat saari ids dikhata hai taaki koi check kar sake.`),
  ex('Rows that are extra copies', 'Jo rows extra copies hain', c`SELECT rowid, user_id, login_date
FROM logins
WHERE rowid NOT IN (SELECT MIN(rowid) FROM logins GROUP BY user_id, login_date);`, 1,
    `- The hidden \`rowid\` tells identical rows apart. Row 15 is the second copy of (5, 2026-03-02) → **1 row** that a cleanup would delete.`,
    `- Chhupa \`rowid\` ek jaisi rows ko alag pehchaanta hai. Row 15, (5, 2026-03-02) ki doosri copy hai → **1 row** jo cleanup delete karega.`),
  tip(`Prevent duplicates instead of cleaning them: a \`UNIQUE\` constraint (for example on \`email\`, or on \`(user_id, login_date)\`) makes the database reject a second copy. The table-design lessons cover it.`,
    `Duplicates saaf karne ke bajaye roko: \`UNIQUE\` constraint (jaise \`email\` par, ya \`(user_id, login_date)\` par) database ko doosri copy mana karne deta hai. Table-design lessons ise sikhate hain.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT group_concat(name, '/' ORDER BY name) FROM employees WHERE department = 'HR';", 'Kavya Menon/Siddharth Jain', 'HR names joined with /.', 'HR ke naam / se jude.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT group_concat(DISTINCT method ORDER BY method) FROM payments;", 'Card,Cash,UPI', 'Each method once, sorted.', 'Har method ek baar, sorted.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT median(price) FROM products;', 524, 'Middle of 10 sorted prices: (349 + 699) / 2.', '10 sorted prices ka beech: (349 + 699) / 2.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT COUNT(*) - COUNT(DISTINCT city) FROM employees;', 4, '12 employees, 8 different cities: 4 repeats.', '12 employees, 8 alag cities: 4 repeats.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT COUNT(*) - COUNT(manager_id) FROM employees;', 5, 'Five missing manager ids.', 'Paanch missing manager ids.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT city FROM employees GROUP BY city HAVING COUNT(*) > 1;', 3, 'Mumbai (3), Bengaluru (2), Delhi (2).', 'Mumbai (3), Bengaluru (2), Delhi (2).'),
    mcq('Why is the median often reported instead of the mean?', 'Mean ki jagah aksar median kyun batate hain?', [['Extreme values pull the mean but not the median', 'Extreme values mean ko kheenchte hain, median ko nahi'], ['The median is always bigger', 'Median hamesha bada hota hai'], ['The median is faster to compute', 'Median nikaalna tez hai']], 0, 'One huge salary moves the mean, the middle value hardly moves.', 'Ek badi salary mean ko hila deti hai, beech ki value mushkil se hilti hai.'),
    mcq('Which MySQL function joins a group\'s values into text?', 'Group ki values ko text mein jodne wala MySQL function?', ['CONCAT', 'GROUP_CONCAT', 'STRING_JOIN', 'LISTAGG'], 1, 'MySQL GROUP_CONCAT; PostgreSQL STRING_AGG; Oracle LISTAGG.', 'MySQL GROUP_CONCAT; PostgreSQL STRING_AGG; Oracle LISTAGG.'),
    mcq('To keep the first copy of each duplicate, keep the row with…', 'Har duplicate ki pehli copy rakhne ke liye kaunsi row rakhein?', ['MAX(id) per key', 'MIN(id) per key', ['any id', 'koi bhi id']], 1, 'MIN(id) is the earliest inserted row (when ids grow).', 'MIN(id) sabse pehle daali gayi row hai (jab ids badhti hain).'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('For each `category`, list its product names in **alphabetical order**, separated by `, `, named `items`.', 'Har `category` ke product naam **alphabetical kram** mein `, ` se alag, naam `items`.', c`SELECT category, group_concat(name, ', ' ORDER BY name) AS items FROM products GROUP BY category;`, c`SELECT category, group_concat(name, ', ' ORDER BY name) AS items
FROM products
`),
  task('For each `course`, list student names sorted by **marks high to low**, separated by ` | `, named `ranking`.', 'Har `course` ke student naam **marks zyada se kam** sorted, ` | ` se alag, naam `ranking`.', c`SELECT course, group_concat(name, ' | ' ORDER BY marks DESC) AS ranking FROM students GROUP BY course;`),
  task('For each `rep`, list the **different products** they sold, sorted, named `products`.', 'Har `rep` ke beche **alag products**, sorted, naam `products`.', c`SELECT rep, group_concat(DISTINCT product ORDER BY product) AS products FROM sales GROUP BY rep;`),
  task('For each `customer_id`, list their order ids in order, separated by `-`, named `order_ids`.', 'Har `customer_id` ke order ids kram mein, `-` se alag, naam `order_ids`.', c`SELECT customer_id, group_concat(id, '-' ORDER BY id) AS order_ids FROM orders GROUP BY customer_id;`),
  task('For each `user_id`, list their **distinct** login dates in order, named `days`.', 'Har `user_id` ki **alag** login dates kram mein, naam `days`.', c`SELECT user_id, group_concat(DISTINCT login_date ORDER BY login_date) AS days FROM logins GROUP BY user_id;`),
  task('For each `course_id` in enrollments, show the student ids **sorted** and separated by commas, named `students`.', 'Enrollments ke har `course_id` ke student ids **sorted**, commas se alag, naam `students`.', c`SELECT course_id, group_concat(student_id, ',' ORDER BY student_id) AS students FROM enrollments GROUP BY course_id;`),
  task('Show the **median** and **average** (rounded) `amount` of sales as `median_sale` and `mean_sale`.', 'Sales ke `amount` ka **median** aur **average** (rounded), `median_sale` aur `mean_sale`.', c`SELECT median(amount) AS median_sale, ROUND(AVG(amount)) AS mean_sale FROM sales;`),
  task('For each `region`, show the **median** sale amount named `median_amount`.', 'Har `region` ka **median** sale amount, naam `median_amount`.', c`SELECT region, median(amount) AS median_amount FROM sales GROUP BY region;`),
  task('For each `city` in weather, show the **standard deviation** of temperature rounded to 2 decimals named `spread`.', 'Weather ki har `city` ke temperature ka **standard deviation** 2 decimal round, naam `spread`.', c`SELECT city, ROUND(stdev(temperature), 2) AS spread FROM weather GROUP BY city;`),
  task('Show the **lower quartile**, **median** and **upper quartile** of product prices as `q1`, `q2`, `q3`.', 'Product prices ka **lower quartile**, **median** aur **upper quartile**, `q1`, `q2`, `q3`.', c`SELECT lower_quartile(price) AS q1, median(price) AS q2, upper_quartile(price) AS q3 FROM products;`),
  task('Profile `students`: total rows `n`, missing marks `missing_marks`, distinct cities `cities`, youngest age `min_age`, oldest age `max_age`.', '`students` ki profile: kul rows `n`, missing marks `missing_marks`, alag cities `cities`, sabse kam umar `min_age`, sabse zyada `max_age`.', c`SELECT COUNT(*) AS n, COUNT(*) - COUNT(marks) AS missing_marks, COUNT(DISTINCT city) AS cities, MIN(age) AS min_age, MAX(age) AS max_age FROM students;`),
  task('Profile `payments`: rows `n`, distinct orders `orders_paid`, total `amount_total`, smallest `min_amount`, largest `max_amount`.', '`payments` ki profile: rows `n`, alag orders `orders_paid`, kul `amount_total`, sabse chhota `min_amount`, sabse bada `max_amount`.', c`SELECT COUNT(*) AS n, COUNT(DISTINCT order_id) AS orders_paid, SUM(amount) AS amount_total, MIN(amount) AS min_amount, MAX(amount) AS max_amount FROM payments;`),
  task('Show how many **extra copies** of cities exist in `students` (`COUNT(*) - COUNT(DISTINCT city)`), named `repeats`.', '`students` mein cities ki kitni **extra copies** hain (`COUNT(*) - COUNT(DISTINCT city)`), naam `repeats`.', c`SELECT COUNT(*) - COUNT(DISTINCT city) AS repeats FROM students;`),
  task('List cities that appear **more than once** in `students`, with the count `n`.', '`students` mein **ek se zyada baar** aane wali cities, ginti `n` ke saath.', c`SELECT city, COUNT(*) AS n FROM students GROUP BY city HAVING COUNT(*) > 1;`),
  task('List `order_id`s that appear more than once in `payments`, with the number of payments `n` and the payment ids joined as `ids`.', '`payments` mein ek se zyada baar aane wale `order_id`, payments ki ginti `n` aur payment ids jude `ids`.', c`SELECT order_id, COUNT(*) AS n, group_concat(id) AS ids FROM payments GROUP BY order_id HAVING COUNT(*) > 1;`),
  task('For each **cleaned phone** (`substr(replace(phone, \' \', \'\'), -10)`) used more than once, show `phone10` and the id to **keep** (`MIN(id)`) as `keep_id`.', 'Ek se zyada baar use hue har **saaf phone** (`substr(replace(phone, \' \', \'\'), -10)`) ka `phone10` aur **rakhne wali** id (`MIN(id)`) `keep_id`.', c`SELECT substr(replace(phone, ' ', ''), -10) AS phone10, MIN(id) AS keep_id FROM contacts WHERE phone IS NOT NULL GROUP BY phone10 HAVING COUNT(*) > 1;`),
  task('Show the `rowid`, `user_id` and `login_date` of the **first copy** of every (user, day) pair (rows whose rowid is the MIN for their pair).', 'Har (user, din) jodi ki **pehli copy** ka `rowid`, `user_id` aur `login_date` (jinka rowid apni jodi ka MIN hai).', c`SELECT rowid, user_id, login_date FROM logins WHERE rowid IN (SELECT MIN(rowid) FROM logins GROUP BY user_id, login_date);`),
  task('For each `department`, show the **highest-paid name first** list (` > ` separator) named `chain`, and the total `payroll`.', 'Har `department` ke liye **sabse zyada salary wala pehle** naamon ki list (` > ` separator), naam `chain`, aur kul `payroll`.', c`SELECT department, group_concat(name, ' > ' ORDER BY salary DESC) AS chain, SUM(salary) AS payroll FROM employees GROUP BY department;`),
  task('For each `subject`, show the **median** score `med` and how far the **mean** is from it (mean − median, 1 decimal) as `skew`.', 'Har `subject` ka **median** score `med` aur **mean** usse kitna door hai (mean − median, 1 decimal) `skew`.', c`SELECT subject, median(score) AS med, ROUND(AVG(score) - median(score), 1) AS skew FROM exam_scores GROUP BY subject;`),
  task('For each `account`, list its transaction **types in date order** like `deposit,withdrawal,deposit`, named `history`.', 'Har `account` ke transaction **types date ke kram** mein jaise `deposit,withdrawal,deposit`, naam `history`.', c`SELECT account, group_concat(txn_type, ',' ORDER BY txn_date) AS history FROM transactions GROUP BY account;`),
);
