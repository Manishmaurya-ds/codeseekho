// SQL › Filtering › NULL: missing values, IS NULL, COALESCE, NULLIF and three-valued logic. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('null-handling', 'NULL: missing values done right', 'NULL: missing values sahi tareeke se',
  p(`Real data is full of gaps: a student who missed the exam, a customer who didn't give an email, a sale whose amount wasn't recorded, an employee with no manager. SQL marks such a gap with **\`NULL\`**, which means **"unknown" or "not applicable"**.

NULL is **not zero** and **not empty text**. Zero is a known amount; \`''\` is known to be empty; NULL means we simply don't know. This one idea causes more wrong query results than anything else in SQL, because NULL behaves differently from every other value in comparisons, arithmetic, sorting and counting. In data science the same problem is called **missing values** (pandas \`NaN\`, \`isna()\`, \`fillna()\`), and cleaning them is one of the first steps before training any model.`,
    `Asli data mein bahut khaali jagah hoti hai: exam chhodne wala student, email na dene wala customer, sale jiska amount record nahi hua, employee jiska koi manager nahi. SQL aisi khaali jagah ko **\`NULL\`** se dikhata hai, jiska matlab **"anjaan" ya "laagu nahi"**.

NULL **zero nahi** hai aur **khaali text nahi** hai. Zero ek pata amount hai; \`''\` pata hai ki khaali hai; NULL matlab hume bas pata nahi. Ye ek baat SQL mein sabse zyada galat results ki wajah banti hai, kyunki NULL comparison, arithmetic, sorting aur ginti mein har doosri value se alag bartaav karta hai. Data science mein isi problem ko **missing values** kehte hain (pandas \`NaN\`, \`isna()\`, \`fillna()\`), aur kisi bhi model ko train karne se pehle inhe saaf karna pehle kadmon mein se ek hai.`),

  h('Finding NULLs: IS NULL and IS NOT NULL', 'NULL dhoondhna: IS NULL aur IS NOT NULL'),
  p(`You **cannot** find NULLs with \`=\`. \`marks = NULL\` asks "is this mark equal to an unknown value?", and the honest answer is "unknown", so no row ever matches. Use the special operators **\`IS NULL\`** and **\`IS NOT NULL\`**.`,
    `NULL ko \`=\` se **nahi** dhoondh sakte. \`marks = NULL\` poochhta hai "kya ye mark ek anjaan value ke barabar hai?", aur sachcha jawab "pata nahi" hai, isliye koi row kabhi match nahi hoti. Khaas operators **\`IS NULL\`** aur **\`IS NOT NULL\`** use karo.`),
  ex('= NULL finds nothing', '= NULL kuch nahi dhoondhta', c`SELECT name, marks
FROM students
WHERE marks = NULL;`, 0,
    `- **0 rows**, even though Ishita's mark is missing. Every comparison with NULL gives NULL, which WHERE treats as "not true".`,
    `- **0 rows**, jabki Ishita ka mark missing hai. NULL ke saath har comparison NULL deta hai, jise WHERE "true nahi" maanta hai.`),
  ex('IS NULL finds the missing mark', 'IS NULL missing mark dhoondhta hai', c`SELECT name, marks
FROM students
WHERE marks IS NULL;`, 1,
    `- **1 row**: Ishita Das. \`IS NULL\` is the only correct test for a missing value.`,
    `- **1 row**: Ishita Das. Missing value ka sahi test sirf \`IS NULL\` hai.`),
  ex('Employees with no manager', 'Bina manager wale employees', c`SELECT name, department
FROM employees
WHERE manager_id IS NULL;`, 5,
    `- The heads: Neha (Engineering), Vikram (Sales), Kavya (HR), Farah (Marketing), Manoj (Support) → **5 rows**. Here NULL means "not applicable": a head has no manager.`,
    `- Heads: Neha (Engineering), Vikram (Sales), Kavya (HR), Farah (Marketing), Manoj (Support) → **5 rows**. Yahan NULL ka matlab "laagu nahi": head ka koi manager nahi.`),
  ex('Contacts missing an email or a phone', 'Email ya phone ke bina contacts', c`SELECT full_name, email, phone
FROM contacts
WHERE email IS NULL OR phone IS NULL;`, 2,
    `- IMRAN ALI has no email, gurpreet kaur has no phone → **2 rows**. This is a typical data-quality check before sending a campaign.`,
    `- IMRAN ALI ka email nahi, gurpreet kaur ka phone nahi → **2 rows**. Campaign bhejne se pehle ye aam data-quality check hai.`),

  h('Three-valued logic: true, false and unknown', 'Teen-value logic: true, false aur unknown'),
  p(`With NULL around, a condition can have **three** results: **true**, **false** or **unknown** (NULL). \`WHERE\` keeps a row **only when the condition is true**; false and unknown are both thrown away.

| Expression | Result |
|---|---|
| \`NULL = 5\`, \`NULL <> 5\`, \`NULL = NULL\` | unknown |
| \`unknown AND true\` | unknown |
| \`unknown AND false\` | **false** (false wins) |
| \`unknown OR true\` | **true** (true wins) |
| \`unknown OR false\` | unknown |
| \`NOT unknown\` | unknown |

This is why a row with a NULL can vanish from **both** a query and its opposite: 6 students have \`marks > 80\`, 5 have \`NOT marks > 80\`, but there are 12 students. Ishita is in neither.`,
    `NULL ke hote condition ke **teen** result ho sakte hain: **true**, **false** ya **unknown** (NULL). \`WHERE\` row **sirf tab rakhta hai jab condition true ho**; false aur unknown dono hata diye jaate hain.

| Expression | Result |
|---|---|
| \`NULL = 5\`, \`NULL <> 5\`, \`NULL = NULL\` | unknown |
| \`unknown AND true\` | unknown |
| \`unknown AND false\` | **false** (false jeetta hai) |
| \`unknown OR true\` | **true** (true jeetta hai) |
| \`unknown OR false\` | unknown |
| \`NOT unknown\` | unknown |

Isi wajah se NULL wali row query aur uske ulte **dono** se gayab ho sakti hai: 6 students ke \`marks > 80\`, 5 ke \`NOT marks > 80\`, lekin students 12 hain. Ishita kisi mein nahi.`),
  ex('Unknown in action', 'Unknown kaam karte hue', c`SELECT NULL = NULL     AS equal_nulls,
       NULL AND 0      AS unknown_and_false,
       NULL OR 1       AS unknown_or_true,
       NULL AND 1      AS unknown_and_true,
       NOT NULL        AS not_unknown;`, 1,
    `- equal_nulls = NULL: even two NULLs are not "equal", because two unknowns might be different.
- unknown_and_false = 0, unknown_or_true = 1; the other two stay NULL.`,
    `- equal_nulls = NULL: do NULL bhi "barabar" nahi, kyunki do anjaan values alag ho sakti hain.
- unknown_and_false = 0, unknown_or_true = 1; baaki do NULL rehti hain.`),
  ex('Keep the NULL rows on purpose', 'NULL rows jaan-boojh kar rakhna', c`SELECT name, marks
FROM students
WHERE NOT marks > 80
   OR marks IS NULL;`, 6,
    `- 5 students with 80 or below, plus Ishita via \`OR marks IS NULL\` → **6 rows**. When missing values matter, say so explicitly.`,
    `- 80 ya kam wale 5 students, plus \`OR marks IS NULL\` se Ishita → **6 rows**. Jab missing values maayne rakhein, saaf likho.`),

  h('NULL in calculations and text', 'Calculations aur text mein NULL'),
  p(`Almost any operation with NULL gives NULL: \`NULL + 5\` is NULL ("unknown plus five is still unknown"), and \`'Name: ' || NULL\` is NULL too. SQLite's \`concat()\` is an exception: it treats NULL as empty text. Aggregate functions are the other big exception: \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\` and \`COUNT(column)\` **skip** NULLs (the next section and the aggregates lesson go deeper).`,
    `NULL ke saath lagbhag har operation NULL deta hai: \`NULL + 5\` NULL hai ("anjaan plus paanch abhi bhi anjaan"), aur \`'Name: ' || NULL\` bhi NULL. SQLite ka \`concat()\` apvaad hai: wo NULL ko khaali text maanta hai. Aggregate functions doosra bada apvaad hain: \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\` aur \`COUNT(column)\` NULLs ko **chhod dete** hain (agla hissa aur aggregates lesson aur gehraai mein).`),
  ex('NULL spreads through || but not through concat()', 'NULL || se phailta hai, concat() se nahi', c`SELECT full_name,
       'Email: ' || email        AS with_pipes,
       concat('Email: ', email)  AS with_concat
FROM contacts
WHERE id IN (2, 3);`, 2,
    `- Sunita has an email, so both columns show it.
- Imran has none: \`'Email: ' || NULL\` is NULL, but \`concat()\` gives \`'Email: '\`.`,
    `- Sunita ka email hai, isliye dono columns dikhate hain.
- Imran ka nahi: \`'Email: ' || NULL\` NULL hai, lekin \`concat()\` \`'Email: '\` deta hai.`),
  ex('Aggregates skip NULLs', 'Aggregates NULLs chhod dete hain', c`SELECT COUNT(*)       AS all_rows,
       COUNT(amount)  AS with_amount,
       SUM(amount)    AS total,
       AVG(amount)    AS average
FROM sales;`, 1,
    `- 29 sales, but sale 29 has no amount: all_rows = 29, with_amount = 28.
- total = 921000 and average = 921000 / **28** = 32892.86; the NULL row is ignored, not counted as 0.`,
    `- 29 sales, lekin sale 29 ka amount nahi: all_rows = 29, with_amount = 28.
- total = 921000 aur average = 921000 / **28** = 32892.86; NULL row ignore hoti hai, 0 nahi maani jaati.`),

  h('Replacing NULL: COALESCE and IFNULL', 'NULL badalna: COALESCE aur IFNULL'),
  p(`**\`COALESCE(a, b, c, …)\`** returns the **first value that is not NULL**. It is standard SQL and works everywhere. Use it to show a default (\`COALESCE(email, 'no email')\`), to treat missing numbers as zero in a calculation (\`COALESCE(amount, 0)\`), or to pick the first available of several columns (\`COALESCE(mobile, landline, 'none')\`).

Two-argument versions by database: SQLite and MySQL \`IFNULL(a, b)\`, Oracle \`NVL(a, b)\`, SQL Server \`ISNULL(a, b)\`. In pandas the same idea is \`df['col'].fillna(value)\`.`,
    `**\`COALESCE(a, b, c, …)\`** **pehli non-NULL value** lautata hai. Ye standard SQL hai aur har jagah chalta hai. Default dikhane ke liye (\`COALESCE(email, 'no email')\`), calculation mein missing numbers ko zero maanne ke liye (\`COALESCE(amount, 0)\`), ya kai columns mein se pehla milne wala chunne ke liye (\`COALESCE(mobile, landline, 'none')\`) use karo.

Database ke hisaab se do-argument versions: SQLite aur MySQL \`IFNULL(a, b)\`, Oracle \`NVL(a, b)\`, SQL Server \`ISNULL(a, b)\`. pandas mein yahi \`df['col'].fillna(value)\` hai.`),
  ex('A default text for missing emails', 'Missing emails ke liye default text', c`SELECT full_name,
       COALESCE(email, 'no email') AS email
FROM contacts;`, 7,
    `- Every contact appears; Imran's NULL email is shown as \`no email\`. The table itself is unchanged.`,
    `- Har contact aata hai; Imran ka NULL email \`no email\` dikhta hai. Table khud nahi badalti.`),
  ex('Treat a missing mark as 0 (and see why that is risky)', 'Missing mark ko 0 maanna (aur ye risky kyun hai)', c`SELECT name,
       marks,
       IFNULL(marks, 0)        AS marks_or_zero,
       COALESCE(marks, 0) + 5  AS with_grace
FROM students
WHERE course = 'Data Science';`, 4,
    `- Ishita shows 0 and 5 instead of NULL. That is convenient for display, but **averaging** with 0 would wrongly lower the class average; only fill NULLs with a value that is true for your question.`,
    `- Ishita NULL ki jagah 0 aur 5 dikhati hai. Dikhane ke liye aasaan hai, lekin 0 ke saath **average** class average ko galat tareeke se ghata dega; NULL ko sirf wahi value do jo aapke sawaal ke liye sach ho.`),
  ex('First available value from several columns', 'Kai columns mein se pehli milne wali value', c`SELECT full_name,
       COALESCE(phone, email, 'no contact') AS reach_by
FROM contacts;`, 7,
    `- Uses the phone if there is one, else the email, else 'no contact'. Gurpreet has no phone, so her email is used.`,
    `- Phone ho to phone, nahi to email, nahi to 'no contact'. Gurpreet ka phone nahi, isliye uska email use hota hai.`),

  h('Making NULL on purpose: NULLIF', 'Jaan-boojh kar NULL banana: NULLIF'),
  p(`**\`NULLIF(a, b)\`** returns NULL when \`a = b\`, otherwise \`a\`. Its classic job is avoiding **division by zero**: \`total / NULLIF(count, 0)\` gives NULL instead of an error when count is 0. (PostgreSQL and SQL Server raise an error for \`x / 0\`; SQLite and MySQL return NULL, but the NULLIF habit makes your SQL safe everywhere.) It is also used to turn placeholder values into real NULLs: \`NULLIF(phone, '')\`.`,
    `**\`NULLIF(a, b)\`** NULL lautata hai jab \`a = b\` ho, warna \`a\`. Iska mashhoor kaam **zero se bhaag** rokna hai: \`total / NULLIF(count, 0)\`, count 0 hone par error ki jagah NULL deta hai. (PostgreSQL aur SQL Server \`x / 0\` par error dete hain; SQLite aur MySQL NULL lautate hain, lekin NULLIF ki aadat aapke SQL ko har jagah safe rakhti hai.) Isse placeholder values ko asli NULL bhi banate hain: \`NULLIF(phone, '')\`.`),
  ex('Safe division with NULLIF', 'NULLIF se safe bhaag', c`SELECT name,
       stock,
       price * 1.0 / NULLIF(stock, 0) AS price_per_unit_in_stock
FROM products
WHERE category = 'Electronics';`, 4,
    `- The USB-C cable has stock 0, so \`NULLIF(stock, 0)\` is NULL and the result is NULL rather than an error.`,
    `- USB-C cable ka stock 0 hai, isliye \`NULLIF(stock, 0)\` NULL hai aur result error ki jagah NULL.`),

  h('Comparing values that may be NULL', 'NULL ho sakne wali values ki tulna'),
  p(`Sometimes you want "equal, counting two NULLs as equal". SQLite has \`a IS b\` / \`a IS NOT b\` (works with NULL); standard SQL (PostgreSQL, SQLite) writes \`a IS NOT DISTINCT FROM b\`; MySQL uses \`a <=> b\`.

**Sorting:** SQLite and MySQL put NULLs **first** in ascending order; PostgreSQL and Oracle put them **last**. Add \`NULLS FIRST\` or \`NULLS LAST\` to \`ORDER BY\` to decide yourself (SQLite and PostgreSQL support it).`,
    `Kabhi "barabar, aur do NULL bhi barabar" chahiye. SQLite mein \`a IS b\` / \`a IS NOT b\` hai (NULL ke saath chalta hai); standard SQL (PostgreSQL, SQLite) \`a IS NOT DISTINCT FROM b\` likhta hai; MySQL \`a <=> b\` use karta hai.

**Sorting:** SQLite aur MySQL ascending kram mein NULLs **pehle** rakhte hain; PostgreSQL aur Oracle **aakhir** mein. Khud tay karne ke liye \`ORDER BY\` mein \`NULLS FIRST\` ya \`NULLS LAST\` jodo (SQLite aur PostgreSQL support karte hain).`),
  ex('Null-safe comparison', 'Null-safe tulna', c`SELECT name, manager_id
FROM employees
WHERE manager_id IS NOT 1;`, 9,
    `- \`IS NOT 1\` keeps everyone whose manager is not Neha, **including** the 5 with no manager → **9 rows**. \`manager_id <> 1\` would give only 4 (the NULLs drop out).`,
    `- \`IS NOT 1\` un sab ko rakhta hai jinki manager Neha nahi, bina manager wale 5 **samet** → **9 rows**. \`manager_id <> 1\` sirf 4 deta (NULLs gir jaate).`),
  ex('Missing marks last', 'Missing marks aakhir mein', c`SELECT name, marks
FROM students
ORDER BY marks NULLS LAST;`, 12,
    `- Lowest marks first (Arjun 58, Kabir 64, …) and Ishita's NULL at the very end instead of the top.`,
    `- Sabse kam marks pehle (Arjun 58, Kabir 64, …) aur Ishita ka NULL upar ki jagah bilkul aakhir mein.`),
  other('Equivalents in other databases', 'Doosre databases mein barabar', c`-- MySQL: null-safe equal, and IFNULL
SELECT * FROM employees WHERE manager_id <=> NULL;
SELECT IFNULL(marks, 0) FROM students;
-- Oracle / SQL Server
SELECT NVL(marks, 0) FROM students;      -- Oracle
SELECT ISNULL(marks, 0) FROM students;   -- SQL Server`),
  warn(`Decide what NULL means in each column before filling it. "No manager" (not applicable), "not recorded yet" (unknown) and "zero" are different things, and treating them the same leads to wrong averages and wrong business decisions.`,
    `Bharne se pehle tay karo ki har column mein NULL ka matlab kya hai. "Koi manager nahi" (laagu nahi), "abhi record nahi hua" (anjaan) aur "zero" alag cheezein hain, aur inhe ek jaisa maanne se galat averages aur galat business faisle hote hain.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM sales WHERE amount IS NULL;', 1, 'Only sale 29 has no amount.', 'Sirf sale 29 ka amount nahi.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM sales WHERE amount = NULL;', 0, '= NULL is never true.', '= NULL kabhi true nahi hota.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM employees WHERE manager_id IS NOT NULL;', 7, '12 employees minus the 5 heads.', '12 employees minus 5 heads.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT COALESCE(NULL, NULL, 'third', 'fourth');", 'third', 'The first non-NULL argument.', 'Pehla non-NULL argument.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT COUNT(marks) FROM students;', 11, 'COUNT(column) skips the NULL mark.', 'COUNT(column) NULL mark chhod deta hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT COUNT(*) FROM students;', 12, 'COUNT(*) counts rows, NULLs or not.', 'COUNT(*) rows ginta hai, NULL ho ya na ho.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT NULLIF(7, 7);', 'null', 'Equal arguments give NULL (shown here as the word null).', 'Barabar arguments NULL dete hain (yahan shabd null dikhta hai).'),
    mcq('`NULL + 10` is…', '`NULL + 10` kya hai?', ['10', '0', 'NULL', ['An error', 'Error']], 2, 'Unknown plus ten is still unknown.', 'Anjaan plus das abhi bhi anjaan.'),
    mcq('`unknown OR true` is…', '`unknown OR true` kya hai?', ['true', 'false', 'unknown'], 0, 'OR needs only one true side.', 'OR ko sirf ek true taraf chahiye.'),
    mcq('`unknown AND true` is…', '`unknown AND true` kya hai?', ['true', 'false', 'unknown'], 2, 'AND needs both sides true; one is unknown.', 'AND ko dono taraf true chahiye; ek unknown hai.'),
    mcq('Which function is standard SQL and works in every database?', 'Kaunsa function standard SQL hai aur har database mein chalta hai?', ['IFNULL', 'NVL', 'ISNULL', 'COALESCE'], 3, 'COALESCE is standard; the others are product-specific.', 'COALESCE standard hai; baaki product-specific.'),
    mcq('Where does SQLite put NULLs when sorting ascending?', 'Ascending sorting mein SQLite NULLs kahan rakhta hai?', [['First', 'Pehle'], ['Last', 'Aakhir'], ['It removes them', 'Hata deta hai']], 0, 'SQLite and MySQL sort NULLs first; use NULLS LAST to change it.', 'SQLite aur MySQL NULLs pehle; NULLS LAST se badlo.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show the `name` of the student whose `marks` are **missing**.', 'Jis student ke `marks` **missing** hain uska `name`.', c`SELECT name FROM students WHERE marks IS NULL;`, c`SELECT name
FROM students
WHERE `),
  task('Show `name` and `marks` of students whose marks are **known** (not NULL).', 'Jin students ke marks **pata** hain (NULL nahi) unka `name` aur `marks`.', c`SELECT name, marks FROM students WHERE marks IS NOT NULL;`),
  task('Show `name` and `manager_id` of employees who **have** a manager.', 'Jin employees ka manager **hai** unka `name` aur `manager_id`.', c`SELECT name, manager_id FROM employees WHERE manager_id IS NOT NULL;`),
  task('Show every column of the sale whose `amount` is **missing**.', 'Jis sale ka `amount` **missing** hai uske saare columns.', c`SELECT * FROM sales WHERE amount IS NULL;`),
  task('Show `full_name` of contacts with **no email**.', '**Bina email** wale contacts ka `full_name`.', c`SELECT full_name FROM contacts WHERE email IS NULL;`),
  task('Show `full_name` and `phone` of contacts who **have both** an email and a phone.', 'Jinke paas email aur phone **dono** hain un contacts ka `full_name` aur `phone`.', c`SELECT full_name, phone FROM contacts WHERE email IS NOT NULL AND phone IS NOT NULL;`),
  task('Show each contact\'s `full_name` and `COALESCE(phone, \'not given\')` named `phone`.', 'Har contact ka `full_name` aur `COALESCE(phone, \'not given\')`, naam `phone`.', c`SELECT full_name, COALESCE(phone, 'not given') AS phone FROM contacts;`),
  task('Show each student\'s `name` and marks with missing marks shown as **0**, named `marks_filled` (use `IFNULL`).', 'Har student ka `name` aur marks, missing ko **0** dikhakar, naam `marks_filled` (`IFNULL` use karo).', c`SELECT name, IFNULL(marks, 0) AS marks_filled FROM students;`),
  task('Show each employee\'s `name` and `COALESCE(manager_id, 0)` named `manager`.', 'Har employee ka `name` aur `COALESCE(manager_id, 0)`, naam `manager`.', c`SELECT name, COALESCE(manager_id, 0) AS manager FROM employees;`),
  task('Show each sale\'s `id` and `amount` with missing amounts treated as 0, named `amount0`.', 'Har sale ka `id` aur `amount`, missing ko 0 maankar, naam `amount0`.', c`SELECT id, COALESCE(amount, 0) AS amount0 FROM sales;`),
  task('Show each contact\'s `full_name` and the first available of `email`, `phone` or the text `\'none\'`, named `contact`.', 'Har contact ka `full_name` aur `email`, `phone` ya text `\'none\'` mein se pehla milne wala, naam `contact`.', c`SELECT full_name, COALESCE(email, phone, 'none') AS contact FROM contacts;`),
  task('Show each product\'s `name` and `price * 1.0 / NULLIF(stock, 0)` named `ratio` (safe when stock is 0).', 'Har product ka `name` aur `price * 1.0 / NULLIF(stock, 0)`, naam `ratio` (stock 0 par safe).', c`SELECT name, price * 1.0 / NULLIF(stock, 0) AS ratio FROM products;`),
  task('Show `name` and `marks` of students with **80 or less, including the one whose mark is missing** (`<= 80 OR IS NULL`).', '**80 ya kam, missing wale samet** (`<= 80 OR IS NULL`) students ka `name` aur `marks`.', c`SELECT name, marks FROM students WHERE marks <= 80 OR marks IS NULL;`),
  task('Show `name` and `manager_id` of employees whose manager is **not 4**, keeping employees without a manager (use `IS NOT 4`).', 'Jin employees ka manager **4 nahi** hai, bina manager walon ko rakhte hue (`IS NOT 4`), unka `name` aur `manager_id`.', c`SELECT name, manager_id FROM employees WHERE manager_id IS NOT 4;`),
  task('Show `name` and `marks` of all students sorted by marks with **missing marks last**.', 'Saare students ka `name` aur `marks`, marks se sort, **missing aakhir mein**.', c`SELECT name, marks FROM students ORDER BY marks NULLS LAST;`),
  task('Show `name` and `marks` of all students sorted by marks **highest first**, missing marks **first** (`DESC NULLS FIRST`).', 'Saare students ka `name` aur `marks`, **sabse zyada pehle**, missing **sabse pehle** (`DESC NULLS FIRST`).', c`SELECT name, marks FROM students ORDER BY marks DESC NULLS FIRST;`),
  task('Without a table, show `NULL IS NULL` as `a`, `NULL = NULL` as `b`, `COALESCE(NULL, 5)` as `c`.', 'Bina table ke: `NULL IS NULL` as `a`, `NULL = NULL` as `b`, `COALESCE(NULL, 5)` as `c`.', c`SELECT NULL IS NULL AS a, NULL = NULL AS b, COALESCE(NULL, 5) AS c;`),
  task('Show `COUNT(*)` named `rows_total` and `COUNT(email)` named `with_email` from `contacts`.', '`contacts` se `COUNT(*)` (naam `rows_total`) aur `COUNT(email)` (naam `with_email`).', c`SELECT COUNT(*) AS rows_total, COUNT(email) AS with_email FROM contacts;`),
  task('Show each contact\'s `full_name` and the label `\'Phone: \' || phone`, but use `COALESCE(phone, \'-\')` so no row shows NULL, named `label`.', 'Har contact ka `full_name` aur label `\'Phone: \' || phone`, lekin `COALESCE(phone, \'-\')` se taaki koi row NULL na dikhe, naam `label`.', c`SELECT full_name, 'Phone: ' || COALESCE(phone, '-') AS label FROM contacts;`),
  task('Show each sale\'s `id`, `rep` and `amount` for **South** sales whose amount is **missing or under 20000**.', '**South** ki un sales ka `id`, `rep`, `amount` jinka amount **missing ya 20000 se kam** hai.', c`SELECT id, rep, amount FROM sales WHERE region = 'South' AND (amount IS NULL OR amount < 20000);`),
);
