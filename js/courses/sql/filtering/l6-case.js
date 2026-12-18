// SQL › Filtering › CASE expressions and IIF: if/else inside a query. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('case-when', 'CASE: if / else inside a query', 'CASE: query ke andar if / else',
  p(`Often you need a value that **depends on a condition**: grade A+ if marks are 90 or more, "Premium" if a product costs over ₹1000, "Tech" for Engineering staff. SQL's if / else is the **\`CASE\` expression**. Because it produces a value, you can use it anywhere a value fits: in \`SELECT\` (to make a new column), in \`ORDER BY\` (custom sort orders), in \`WHERE\`, and inside aggregates such as \`SUM(CASE …)\` for counting with conditions.

Analysts use CASE constantly to put rows into **buckets** (age groups, price bands, customer segments). In ML work the same idea turns raw numbers into **categorical features** ("high spender" / "low spender") and creates labels (churned = 1 / 0).`,
    `Aksar aisi value chahiye jo **condition par depend** kare: marks 90 ya zyada to grade A+, product ₹1000 se mehenga to "Premium", Engineering staff ke liye "Tech". SQL ka if / else **\`CASE\` expression** hai. Ye value banata hai, isliye jahan bhi value aa sakti hai wahan use kar sakte ho: \`SELECT\` mein (naya column), \`ORDER BY\` mein (apna sort kram), \`WHERE\` mein, aur aggregates ke andar jaise condition ke saath ginti ke liye \`SUM(CASE …)\`.

Analysts CASE ko rows ko **buckets** mein daalne ke liye lagatar use karte hain (age groups, price bands, customer segments). ML mein yahi idea raw numbers ko **categorical features** ("high spender" / "low spender") banata hai aur labels (churned = 1 / 0) banata hai.`),

  h('Searched CASE: CASE WHEN … THEN … END', 'Searched CASE: CASE WHEN … THEN … END'),
  p(`\`\`\`sql
CASE
  WHEN condition1 THEN value1
  WHEN condition2 THEN value2
  ELSE other_value
END
\`\`\`

- SQL checks the \`WHEN\`s **from top to bottom** and returns the value of the **first** one that is true. Later \`WHEN\`s are not checked.
- \`ELSE\` is used when no \`WHEN\` is true. **Without \`ELSE\`, the result is NULL.**
- Every \`CASE\` must finish with \`END\`. Give the new column a name with \`AS\`.`,
    `\`\`\`sql
CASE
  WHEN condition1 THEN value1
  WHEN condition2 THEN value2
  ELSE other_value
END
\`\`\`

- SQL \`WHEN\`s ko **upar se neeche** check karta hai aur **pehle** true wale ki value lautata hai. Baad ke \`WHEN\` check nahi hote.
- Koi \`WHEN\` true na ho to \`ELSE\` lagta hai. **\`ELSE\` ke bina result NULL hota hai.**
- Har \`CASE\` \`END\` par khatam hona chahiye. Naye column ko \`AS\` se naam do.`),
  ex('Grades from marks', 'Marks se grades', c`SELECT name, marks,
       CASE
         WHEN marks >= 90 THEN 'A+'
         WHEN marks >= 75 THEN 'A'
         WHEN marks >= 60 THEN 'B'
         ELSE 'C'
       END AS grade
FROM students;`, 12,
    `- Diya (92) passes the first WHEN, so she gets 'A+' and the others are skipped.
- Aarav (88) fails the first, passes \`>= 75\` → 'A'. Kabir (64) → 'B'. Arjun (58) fails all three → ELSE 'C'.
- The **order matters**: if \`>= 60\` were written first, everyone above 60 would get 'B'.
- Ishita has NULL marks: every \`marks >= …\` is unknown, so she falls to ELSE and gets 'C', which is wrong. The next example fixes it.`,
    `- Diya (92) pehla WHEN paas karti hai, use 'A+' milta hai aur baaki chhoot jaate hain.
- Aarav (88) pehla fail, \`>= 75\` paas → 'A'. Kabir (64) → 'B'. Arjun (58) teeno fail → ELSE 'C'.
- **Kram maayne rakhta hai**: agar \`>= 60\` pehle likha hota, to 60 se upar sabko 'B' milta.
- Ishita ke marks NULL hain: har \`marks >= …\` unknown hai, isliye wo ELSE mein girti hai aur 'C' paati hai, jo galat hai. Agla example ise theek karta hai.`),
  ex('Handle NULL first', 'Pehle NULL sambhalo', c`SELECT name, marks,
       CASE
         WHEN marks IS NULL THEN 'Absent'
         WHEN marks >= 90 THEN 'A+'
         WHEN marks >= 75 THEN 'A'
         WHEN marks >= 60 THEN 'B'
         ELSE 'C'
       END AS grade
FROM students;`, 12,
    `- Checking \`IS NULL\` first gives Ishita 'Absent'. Always think about NULLs when writing CASE.`,
    `- Pehle \`IS NULL\` check karne se Ishita ko 'Absent' milta hai. CASE likhte waqt NULLs ke baare mein hamesha socho.`),
  ex('Price bands', 'Price bands', c`SELECT name, price,
       CASE
         WHEN price < 200  THEN 'Budget'
         WHEN price < 1000 THEN 'Mid-range'
         ELSE 'Premium'
       END AS band
FROM products;`, 10,
    `- Notebook, Gel pens, Geometry box → Budget; Calculator, Mouse, Cable, Lamp, Bottle → Mid-range; Laptop stand and Backpack → Premium.
- Because the first WHEN already caught everything under 200, the second only needs \`< 1000\`, not \`>= 200 AND < 1000\`.`,
    `- Notebook, Gel pens, Geometry box → Budget; Calculator, Mouse, Cable, Lamp, Bottle → Mid-range; Laptop stand aur Backpack → Premium.
- Pehle WHEN ne 200 se kam sab pakad liya, isliye doosre ko sirf \`< 1000\` chahiye, \`>= 200 AND < 1000\` nahi.`),
  ex('No ELSE gives NULL', 'ELSE nahi to NULL', c`SELECT name, stock,
       CASE WHEN stock = 0 THEN 'Reorder now' END AS alert
FROM products;`, 10,
    `- Only the USB-C cable gets 'Reorder now'; every other row's \`alert\` is NULL because there is no ELSE.`,
    `- Sirf USB-C cable ko 'Reorder now' milta hai; baaki har row ka \`alert\` NULL hai kyunki ELSE nahi.`),

  h('Simple CASE: compare one value to a list', 'Simple CASE: ek value ko list se milana'),
  p(`When every \`WHEN\` compares the **same column with =**, the short form is neater:

\`\`\`sql
CASE department
  WHEN 'Engineering' THEN 'Tech'
  WHEN 'Sales'       THEN 'Revenue'
  ELSE 'Operations'
END
\`\`\`

It means \`CASE WHEN department = 'Engineering' THEN … WHEN department = 'Sales' THEN …\`. The simple form can only test equality (no \`>\`, no \`IS NULL\`).`,
    `Jab har \`WHEN\` **ek hi column ko = se** compare kare, chhota roop zyada saaf hai:

\`\`\`sql
CASE department
  WHEN 'Engineering' THEN 'Tech'
  WHEN 'Sales'       THEN 'Revenue'
  ELSE 'Operations'
END
\`\`\`

Iska matlab \`CASE WHEN department = 'Engineering' THEN … WHEN department = 'Sales' THEN …\` hai. Simple roop sirf barabari test kar sakta hai (\`>\` nahi, \`IS NULL\` nahi).`),
  ex('Department groups', 'Department groups', c`SELECT name, department,
       CASE department
         WHEN 'Engineering' THEN 'Tech'
         WHEN 'Sales'       THEN 'Revenue'
         WHEN 'Marketing'   THEN 'Revenue'
         ELSE 'Operations'
       END AS division
FROM employees;`, 12,
    `- Engineering → Tech (4), Sales and Marketing → Revenue (5), HR and Support → Operations (3).`,
    `- Engineering → Tech (4), Sales aur Marketing → Revenue (5), HR aur Support → Operations (3).`),

  h('IIF: a two-way shortcut', 'IIF: do-raste ka shortcut'),
  p(`For a single condition, SQLite and SQL Server have \`IIF(condition, if_true, if_false)\`. MySQL writes it \`IF(condition, a, b)\`. These are shortcuts for \`CASE WHEN condition THEN a ELSE b END\`, which works everywhere.`,
    `Ek condition ke liye SQLite aur SQL Server mein \`IIF(condition, true_ho_to, false_ho_to)\` hai. MySQL ise \`IF(condition, a, b)\` likhta hai. Ye \`CASE WHEN condition THEN a ELSE b END\` ke shortcuts hain, jo har jagah chalta hai.`),
  ex('Pass or fail with IIF', 'IIF se pass ya fail', c`SELECT name, marks,
       IIF(marks >= 60, 'Pass', 'Fail') AS result
FROM students;`, 12,
    `- Arjun (58) → Fail; Ishita's NULL condition is unknown → treated as not true → 'Fail' too. Add a NULL check if that matters.`,
    `- Arjun (58) → Fail; Ishita ki NULL condition unknown → true nahi maani → wo bhi 'Fail'. Zaroori ho to NULL check jodo.`),
  other('The same in MySQL', 'Yahi MySQL mein', c`SELECT name, IF(marks >= 60, 'Pass', 'Fail') AS result FROM students;`),

  h('CASE in ORDER BY and WHERE', 'ORDER BY aur WHERE mein CASE'),
  p(`A CASE can return a **sort key**. To show HR first, then Engineering, then everyone else, give each group a number and sort by it. In \`WHERE\`, a CASE can apply **different rules to different rows** (though plain AND/OR is often clearer).`,
    `CASE ek **sort key** lauta sakta hai. Pehle HR, phir Engineering, phir baaki dikhane ke liye har group ko ek number do aur us se sort karo. \`WHERE\` mein CASE **alag rows par alag niyam** laga sakta hai (haalaanki aksar saada AND/OR zyada saaf hai).`),
  ex('A custom sort order', 'Apna sort kram', c`SELECT name, department
FROM employees
ORDER BY CASE department
           WHEN 'HR' THEN 1
           WHEN 'Engineering' THEN 2
           ELSE 3
         END,
         name;`, 12,
    `- HR rows get 1, Engineering 2, all others 3, and rows are sorted by that number, then by name.
- Kavya and Siddharth (HR) come first, then the 4 engineers, then the rest alphabetically.`,
    `- HR rows ko 1, Engineering ko 2, baaki sab ko 3 milta hai, aur rows us number se, phir naam se sort hoti hain.
- Kavya aur Siddharth (HR) pehle, phir 4 engineers, phir baaki alphabetically.`),
  ex('Different thresholds per city', 'Har city ki alag seema', c`SELECT city, record_date, temperature
FROM weather
WHERE temperature >= CASE city WHEN 'Delhi' THEN 30 ELSE 33 END;`, 4,
    `- A "hot day" is 30+ in Delhi but 33+ in Mumbai. Delhi: 31, 30, 33; Mumbai: 33 → **4 rows**.`,
    `- "Garam din" Delhi mein 30+ lekin Mumbai mein 33+. Delhi: 31, 30, 33; Mumbai: 33 → **4 rows**.`),

  h('CASE inside SUM and COUNT', 'SUM aur COUNT ke andar CASE'),
  p(`\`SUM(CASE WHEN condition THEN 1 ELSE 0 END)\` counts the rows where the condition is true. This "conditional aggregation" builds summary reports in one pass, and gets its own lesson in the aggregation section.`,
    `\`SUM(CASE WHEN condition THEN 1 ELSE 0 END)\` un rows ko ginta hai jahan condition true hai. Ye "conditional aggregation" ek hi baar mein summary reports banata hai, aur aggregation section mein iska alag lesson hai.`),
  ex('Counting with conditions', 'Conditions ke saath ginti', c`SELECT SUM(CASE WHEN marks >= 80 THEN 1 ELSE 0 END) AS distinction,
       SUM(CASE WHEN marks < 60 THEN 1 ELSE 0 END)  AS below_60,
       SUM(CASE WHEN marks IS NULL THEN 1 ELSE 0 END) AS absent
FROM students;`, 1,
    `- distinction = 6, below_60 = 1 (Arjun), absent = 1 (Ishita): three counts in one query.`,
    `- distinction = 6, below_60 = 1 (Arjun), absent = 1 (Ishita): ek query mein teen ginti.`),
  tip(`Keep every THEN value the same type (all text or all numbers). Mixing \`'A+'\` and \`0\` in one CASE is allowed in SQLite but causes errors in stricter databases and confuses tools like pandas.`,
    `Har THEN value ka type ek jaisa rakho (sab text ya sab numbers). Ek CASE mein \`'A+'\` aur \`0\` milana SQLite mein chalta hai lekin sakht databases mein error deta hai aur pandas jaise tools ko uljha deta hai.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT CASE WHEN 5 > 3 THEN 'yes' ELSE 'no' END;", 'yes', '5 > 3 is true.', '5 > 3 true hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT CASE WHEN 75 >= 60 THEN 'B' WHEN 75 >= 70 THEN 'A' END;", 'B', 'The first true WHEN wins, even though the second is also true.', 'Pehla true WHEN jeetta hai, chahe doosra bhi true ho.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT CASE 'HR' WHEN 'Sales' THEN 1 WHEN 'HR' THEN 2 ELSE 3 END;", 2, 'Simple CASE: HR = HR.', 'Simple CASE: HR = HR.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT CASE WHEN 1 = 2 THEN 'x' END;", 'null', 'No WHEN is true and there is no ELSE, so NULL.', 'Koi WHEN true nahi aur ELSE nahi, isliye NULL.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT IIF(10 % 2 = 0, 'even', 'odd');", 'even', '10 % 2 is 0.', '10 % 2 = 0.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT name FROM products WHERE CASE WHEN price < 200 THEN 'Budget' ELSE 'Other' END = 'Budget';", 3, 'Notebook, Gel pen pack, Geometry box.', 'Notebook, Gel pen pack, Geometry box.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT SUM(CASE WHEN department = 'Engineering' THEN 1 ELSE 0 END) FROM employees;", 4, 'Four engineers.', 'Chaar engineers.'),
    mcq('What does every CASE need at the end?', 'Har CASE ke end mein kya chahiye?', ['ELSE', 'END', 'THEN', 'STOP'], 1, 'ELSE is optional; END is required.', 'ELSE optional hai; END zaroori.'),
    mcq('Which form can test `marks IS NULL`?', 'Kaunsa roop `marks IS NULL` test kar sakta hai?', [['Simple CASE (CASE marks WHEN …)', 'Simple CASE (CASE marks WHEN …)'], ['Searched CASE (CASE WHEN … )', 'Searched CASE (CASE WHEN …)']], 1, 'Simple CASE only uses =, and = NULL is never true.', 'Simple CASE sirf = use karta hai, aur = NULL kabhi true nahi.'),
    mcq('MySQL\'s version of IIF is…', 'MySQL mein IIF ka roop…', ['IIF', 'IF', 'IFF', 'WHEN'], 1, 'MySQL: IF(condition, a, b).', 'MySQL: IF(condition, a, b).'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each student\'s `name` and a column `result`: `\'Pass\'` if marks are 60 or more, otherwise `\'Fail\'` (use CASE).', 'Har student ka `name` aur column `result`: marks 60 ya zyada to `\'Pass\'`, warna `\'Fail\'` (CASE use karo).', c`SELECT name, CASE WHEN marks >= 60 THEN 'Pass' ELSE 'Fail' END AS result FROM students;`, c`SELECT name,
       CASE
       END AS result
FROM students;`),
  task('Show each product\'s `name` and `stock_status`: `\'Out\'` when stock is 0, `\'Low\'` when under 50, else `\'OK\'`.', 'Har product ka `name` aur `stock_status`: stock 0 to `\'Out\'`, 50 se kam to `\'Low\'`, warna `\'OK\'`.', c`SELECT name, CASE WHEN stock = 0 THEN 'Out' WHEN stock < 50 THEN 'Low' ELSE 'OK' END AS stock_status FROM products;`),
  task('Show each employee\'s `name` and `level`: `\'Senior\'` for salary ≥ 120000, `\'Mid\'` for ≥ 70000, else `\'Junior\'`.', 'Har employee ka `name` aur `level`: salary ≥ 120000 to `\'Senior\'`, ≥ 70000 to `\'Mid\'`, warna `\'Junior\'`.', c`SELECT name, CASE WHEN salary >= 120000 THEN 'Senior' WHEN salary >= 70000 THEN 'Mid' ELSE 'Junior' END AS level FROM employees;`),
  task('Show each student\'s `name` and `age_group`: `\'Teen\'` for age under 20, else `\'Adult\'`.', 'Har student ka `name` aur `age_group`: umar 20 se kam to `\'Teen\'`, warna `\'Adult\'`.', c`SELECT name, CASE WHEN age < 20 THEN 'Teen' ELSE 'Adult' END AS age_group FROM students;`),
  task('Show each course\'s `title` and `price_type`: `\'Free\'` when fee is 0, else `\'Paid\'`.', 'Har course ka `title` aur `price_type`: fee 0 to `\'Free\'`, warna `\'Paid\'`.', c`SELECT title, CASE WHEN fee = 0 THEN 'Free' ELSE 'Paid' END AS price_type FROM courses;`),
  task('Using a **simple CASE** on `category`, show each product\'s `name` and `short`: Stationery → `\'ST\'`, Electronics → `\'EL\'`, Accessories → `\'AC\'`.', '`category` par **simple CASE** se har product ka `name` aur `short`: Stationery → `\'ST\'`, Electronics → `\'EL\'`, Accessories → `\'AC\'`.', c`SELECT name, CASE category WHEN 'Stationery' THEN 'ST' WHEN 'Electronics' THEN 'EL' WHEN 'Accessories' THEN 'AC' END AS short FROM products;`),
  task('Show each weather row\'s `city`, `temperature` and `feel`: `\'Hot\'` for 32+, `\'Warm\'` for 28+, else `\'Pleasant\'`.', 'Har weather row ka `city`, `temperature` aur `feel`: 32+ to `\'Hot\'`, 28+ to `\'Warm\'`, warna `\'Pleasant\'`.', c`SELECT city, temperature, CASE WHEN temperature >= 32 THEN 'Hot' WHEN temperature >= 28 THEN 'Warm' ELSE 'Pleasant' END AS feel FROM weather;`),
  task('Show each transaction\'s `id`, `amount` and `signed`: the amount as positive for deposits and **negative** for withdrawals.', 'Har transaction ka `id`, `amount` aur `signed`: deposit ke liye amount positive, withdrawal ke liye **negative**.', c`SELECT id, amount, CASE WHEN txn_type = 'deposit' THEN amount ELSE -amount END AS signed FROM transactions;`),
  task('Show each student\'s `name` and `grade` with **Absent** for missing marks, A+ for 90+, A for 75+, B for 60+, else C.', 'Har student ka `name` aur `grade`: missing ke liye **Absent**, 90+ A+, 75+ A, 60+ B, warna C.', c`SELECT name, CASE WHEN marks IS NULL THEN 'Absent' WHEN marks >= 90 THEN 'A+' WHEN marks >= 75 THEN 'A' WHEN marks >= 60 THEN 'B' ELSE 'C' END AS grade FROM students;`),
  task('Use `IIF` to show each product\'s `name` and `big_stock`: `\'yes\'` if stock is over 100, else `\'no\'`.', '`IIF` se har product ka `name` aur `big_stock`: stock 100 se zyada to `\'yes\'`, warna `\'no\'`.', c`SELECT name, IIF(stock > 100, 'yes', 'no') AS big_stock FROM products;`),
  task('Show each sale\'s `id`, `amount` and `size`: `\'Unknown\'` when amount is NULL, `\'Large\'` for 50000+, else `\'Small\'`.', 'Har sale ka `id`, `amount` aur `size`: amount NULL to `\'Unknown\'`, 50000+ to `\'Large\'`, warna `\'Small\'`.', c`SELECT id, amount, CASE WHEN amount IS NULL THEN 'Unknown' WHEN amount >= 50000 THEN 'Large' ELSE 'Small' END AS size FROM sales;`),
  task('Show each employee\'s `name` and `role`: `\'Head\'` if they have no manager, else `\'Member\'`.', 'Har employee ka `name` aur `role`: manager nahi to `\'Head\'`, warna `\'Member\'`.', c`SELECT name, CASE WHEN manager_id IS NULL THEN 'Head' ELSE 'Member' END AS role FROM employees;`),
  task('Show products\' `name` and `category`, sorted so **Electronics come first, then Accessories, then Stationery**, and by name inside each.', 'Products ka `name` aur `category`, aise sort ki **pehle Electronics, phir Accessories, phir Stationery**, aur har ek mein naam se.', c`SELECT name, category FROM products ORDER BY CASE category WHEN 'Electronics' THEN 1 WHEN 'Accessories' THEN 2 ELSE 3 END, name;`),
  task('Count students with **marks of 75 or more** (`top`) and **below 75** (`rest`) in one row, using `SUM(CASE …)`. (The missing mark is in neither.)', '`SUM(CASE …)` se ek row mein **75 ya zyada** (`top`) aur **75 se kam** (`rest`) wale students gino. (Missing mark kisi mein nahi.)', c`SELECT SUM(CASE WHEN marks >= 75 THEN 1 ELSE 0 END) AS top, SUM(CASE WHEN marks < 75 THEN 1 ELSE 0 END) AS rest FROM students;`),
  task('Count how many products are in each band in one row: `budget` (price < 200), `mid` (200 to 999), `premium` (1000+).', 'Ek row mein gino ki har band mein kitne products hain: `budget` (price < 200), `mid` (200 se 999), `premium` (1000+).', c`SELECT SUM(CASE WHEN price < 200 THEN 1 ELSE 0 END) AS budget, SUM(CASE WHEN price >= 200 AND price < 1000 THEN 1 ELSE 0 END) AS mid, SUM(CASE WHEN price >= 1000 THEN 1 ELSE 0 END) AS premium FROM products;`),
  task('Show each exam score\'s `student_id`, `subject`, `score` and `band`: `\'Excellent\'` 90+, `\'Good\'` 75+, `\'Needs work\'` otherwise.', 'Har exam score ka `student_id`, `subject`, `score` aur `band`: 90+ `\'Excellent\'`, 75+ `\'Good\'`, warna `\'Needs work\'`.', c`SELECT student_id, subject, score, CASE WHEN score >= 90 THEN 'Excellent' WHEN score >= 75 THEN 'Good' ELSE 'Needs work' END AS band FROM exam_scores;`),
  task('Show each payment\'s `id`, `method` and `digital`: 1 for UPI or Card, 0 for Cash.', 'Har payment ka `id`, `method` aur `digital`: UPI ya Card ke liye 1, Cash ke liye 0.', c`SELECT id, method, CASE WHEN method IN ('UPI', 'Card') THEN 1 ELSE 0 END AS digital FROM payments;`),
  task('Show each customer\'s `name` and `region`: `\'North\'` for Delhi or Chandigarh, `\'East\'` for Patna or Kolkata, else `\'South\'`.', 'Har customer ka `name` aur `region`: Delhi ya Chandigarh `\'North\'`, Patna ya Kolkata `\'East\'`, warna `\'South\'`.', c`SELECT name, CASE WHEN city IN ('Delhi', 'Chandigarh') THEN 'North' WHEN city IN ('Patna', 'Kolkata') THEN 'East' ELSE 'South' END AS region FROM customers;`),
  task('Show `name` and `salary` of employees whose salary is above **100000 in Engineering** or above **70000 in any other department** (CASE inside WHERE).', 'Jin employees ki salary **Engineering mein 100000** se ya **baaki departments mein 70000** se zyada hai unka `name` aur `salary` (WHERE ke andar CASE).', c`SELECT name, salary FROM employees WHERE salary > CASE WHEN department = 'Engineering' THEN 100000 ELSE 70000 END;`),
  task('Show each student\'s `name`, `marks` and `bonus`: 5 extra marks for Machine Learning students, 2 for others, and NULL for missing marks (`marks + CASE …`).', 'Har student ka `name`, `marks` aur `bonus`: Machine Learning students ko 5 extra, baaki ko 2, missing marks par NULL (`marks + CASE …`).', c`SELECT name, marks, marks + CASE WHEN course = 'Machine Learning' THEN 5 ELSE 2 END AS bonus FROM students;`),
);
