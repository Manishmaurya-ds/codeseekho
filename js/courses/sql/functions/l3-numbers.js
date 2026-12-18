// SQL › Functions › Number functions: rounding, remainders, ratios and percentages. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('numeric-functions', 'Number functions: rounding, ratios and percentages', 'Number functions: rounding, ratios aur percentages',
  p(`Business questions are full of numbers: GST and discounts, average order value, percentage growth, share of total, rupees rounded to the nearest 100, every 3rd row for a sample. This lesson covers the number tools SQL gives you: arithmetic and the remainder \`%\`, integer vs decimal division, \`ROUND\`, cutting with \`CAST\`, \`floor\` and \`ceil\`, \`abs\` and \`sign\`, powers and square roots, the many-argument \`max()\` / \`min()\`, \`random()\`, and the standard formulas for **percentages**, **percent change** and **ratios**. Every ML pipeline uses these for feature engineering (ratios, log transforms, rounding into bins), so they're worth knowing well.`,
    `Business ke sawaal numbers se bhare hain: GST aur discounts, average order value, percentage growth, total mein hissa, nazdeeki 100 tak round kiye rupaye, sample ke liye har 3rd row. Ye lesson SQL ke number tools sikhata hai: arithmetic aur sheshphal \`%\`, poora vs decimal bhaag, \`ROUND\`, \`CAST\` se kaatna, \`floor\` aur \`ceil\`, \`abs\` aur \`sign\`, power aur square root, kai-argument wale \`max()\` / \`min()\`, \`random()\`, aur **percentages**, **percent change** aur **ratios** ke standard formulas. Har ML pipeline feature engineering mein inhe use karti hai (ratios, log transforms, bins mein rounding), isliye inhe achchhe se jaanna faydemand hai.`),

  h('Arithmetic and the remainder %', 'Arithmetic aur sheshphal %'),
  p(`\`+ - * /\` work as in maths, with \`*\` and \`/\` before \`+\` and \`-\`. **\`a % b\`** is the remainder after dividing a by b: \`17 % 5\` is 2. Typical uses:

- **Even / odd**: \`id % 2 = 0\` is even.
- **Every nth row** (a quick sample, or splitting data into groups): \`id % 3 = 0\`.
- **The last digit(s)**: \`n % 10\` is the last digit, \`n % 100\` the last two.

In SQLite, \`%\` works on whole numbers (decimals are cut first: \`10 % 3.5\` is \`10 % 3\` = 1), and the result has the sign of the left number (\`-17 % 5\` is −2).`,
    `\`+ - * /\` maths jaise chalte hain, \`*\` aur \`/\` pehle, \`+\` aur \`-\` baad mein. **\`a % b\`** a ko b se bhaag dene ke baad ka sheshphal hai: \`17 % 5\` = 2. Aam use:

- **Even / odd**: \`id % 2 = 0\` even hai.
- **Har nth row** (jaldi ka sample, ya data ko groups mein baantna): \`id % 3 = 0\`.
- **Aakhri digit(s)**: \`n % 10\` aakhri digit, \`n % 100\` aakhri do.

SQLite mein \`%\` poore numbers par chalta hai (decimals pehle kat jaate hain: \`10 % 3.5\`, \`10 % 3\` = 1 hai), aur result left number ke sign ka hota hai (\`-17 % 5\` = −2).`),
  ex('Even-numbered orders', 'Even number wale orders', c`SELECT id, quantity
FROM orders
WHERE id % 2 = 0;`, 6,
    `- Orders 2, 4, 6, 8, 10, 12 → **6 rows**. Splitting rows by \`id % 2\` (or \`% 10\`) is a quick way to make an A/B test split or a train/test split.`,
    `- Orders 2, 4, 6, 8, 10, 12 → **6 rows**. Rows ko \`id % 2\` (ya \`% 10\`) se baantna A/B test ya train/test split banane ka jaldi tareeka hai.`),
  ex('Remainders and the last digit', 'Sheshphal aur aakhri digit', c`SELECT 17 % 5   AS rem,
       -17 % 5  AS negative_rem,
       2026 % 10  AS last_digit,
       2026 % 100 AS last_two,
       10 % 3.5 AS whole_only;`, 1,
    `- 2, −2, 6, 26 and 1 (because 3.5 is cut to 3 first).`,
    `- 2, −2, 6, 26 aur 1 (kyunki 3.5 pehle 3 ban jaata hai).`),

  h('Whole vs decimal division (again, because it matters)', 'Poora vs decimal bhaag (phir se, kyunki zaroori hai)'),
  p(`In SQLite, PostgreSQL and SQL Server, **integer ÷ integer = integer**: \`7 / 2\` is 3. Percentages are the most common victim: \`count_a / count_total * 100\` gives 0 for anything below 100%. Fix it by making one side a decimal **before** dividing: \`count_a * 100.0 / count_total\` or \`CAST(count_a AS REAL) / count_total\`. MySQL's \`/\` always returns a decimal (and \`DIV\` is the whole-number version).`,
    `SQLite, PostgreSQL aur SQL Server mein **integer ÷ integer = integer**: \`7 / 2\` = 3. Percentages sabse zyada shikaar hote hain: \`count_a / count_total * 100\` 100% se kam kuch bhi ho to 0 deta hai. Bhaag se **pehle** ek taraf decimal banao: \`count_a * 100.0 / count_total\` ya \`CAST(count_a AS REAL) / count_total\`. MySQL ka \`/\` hamesha decimal deta hai (aur \`DIV\` poore number wala version hai).`),
  ex('The percentage trap', 'Percentage ki galti', c`SELECT 3 / 4 * 100       AS wrong,
       3 * 100 / 4       AS whole_percent,
       3 * 100.0 / 4     AS right_percent;`, 1,
    `- wrong = 0 (3 / 4 is 0, then × 100), whole_percent = 75 (works only because the order changed), right_percent = 75.0.
- Multiply by \`100.0\` first and you never have to think about it.`,
    `- wrong = 0 (3 / 4 = 0, phir × 100), whole_percent = 75 (sirf isliye chala kyunki kram badla), right_percent = 75.0.
- Pehle \`100.0\` se guna karo, phir sochna hi nahi padega.`),

  h('Rounding: ROUND, CAST, floor and ceil', 'Rounding: ROUND, CAST, floor aur ceil'),
  p(`| Function | Does | 2.7 | 2.5 | −2.5 |
|---|---|---|---|---|
| \`ROUND(x)\` | nearest whole number (halves away from zero) | 3 | 3 | −3 |
| \`ROUND(x, 2)\` | to 2 decimal places | | | |
| \`CAST(x AS INTEGER)\` | cut off the decimals (towards zero) | 2 | 2 | −2 |
| \`floor(x)\` | round **down** | 2 | 2 | −3 |
| \`ceil(x)\` | round **up** | 3 | 3 | −2 |

- \`ROUND(x, n)\` is for **display and reports** (₹824.82 instead of 824.8199999). Round at the **end** of a calculation, not in the middle, or small errors add up.
- \`ceil\` answers "how many boxes / pages / buses do I need?": 23 students in buses of 10 → \`ceil(23 / 10.0)\` = 3 buses.
- SQLite's \`ROUND\` doesn't accept negative places. To round to the nearest 100, divide, round, multiply: \`ROUND(x / 100.0) * 100\`. (MySQL and PostgreSQL do accept \`ROUND(x, -2)\`.)
- \`floor\` and \`ceil\` come from the math functions in this build; MySQL calls ceil \`CEILING\` too, and has \`TRUNCATE(x, 2)\` to cut at 2 decimals.`,
    `| Function | Kya karta hai | 2.7 | 2.5 | −2.5 |
|---|---|---|---|---|
| \`ROUND(x)\` | nazdeeki poora number (aadha zero se door) | 3 | 3 | −3 |
| \`ROUND(x, 2)\` | 2 decimal tak | | | |
| \`CAST(x AS INTEGER)\` | decimals kaat do (zero ki taraf) | 2 | 2 | −2 |
| \`floor(x)\` | **neeche** round | 2 | 2 | −3 |
| \`ceil(x)\` | **upar** round | 3 | 3 | −2 |

- \`ROUND(x, n)\` **dikhane aur reports** ke liye hai (824.8199999 ki jagah ₹824.82). Calculation ke **aakhir** mein round karo, beech mein nahi, warna chhoti galtiyan jud jaati hain.
- \`ceil\` "kitne dabbe / pages / buses chahiye?" ka jawab hai: 10 ki bus mein 23 students → \`ceil(23 / 10.0)\` = 3 buses.
- SQLite ka \`ROUND\` negative places nahi leta. Nazdeeki 100 tak round karne ke liye bhaag, round, guna: \`ROUND(x / 100.0) * 100\`. (MySQL aur PostgreSQL \`ROUND(x, -2)\` maan lete hain.)
- \`floor\` aur \`ceil\` is build ke math functions se aate hain; MySQL ceil ko \`CEILING\` bhi kehta hai, aur 2 decimal par kaatne ke liye \`TRUNCATE(x, 2)\` hai.`),
  ex('Prices with GST, rounded to paise', 'GST wale prices, paise tak round', c`SELECT name, price,
       ROUND(price * 1.18, 2) AS with_gst,
       ROUND(price * 1.18)    AS rupees
FROM products;`, 10,
    `- Mouse: 699 × 1.18 = 824.8199… → 824.82 and 825. Calculator: 1121.0 and 1121.`,
    `- Mouse: 699 × 1.18 = 824.8199… → 824.82 aur 825. Calculator: 1121.0 aur 1121.`),
  ex('Four ways to get rid of decimals', 'Decimals hatane ke chaar tareeke', c`SELECT x,
       ROUND(x)               AS rounded,
       CAST(x AS INTEGER)     AS cut,
       floor(x)               AS down,
       ceil(x)                AS up
FROM (SELECT 2.7 AS x UNION ALL SELECT 2.5 UNION ALL SELECT -2.5);`, 3,
    `- Compare the table above with the result. (The \`FROM (SELECT … UNION ALL …)\` part just makes three test numbers; set operations and subqueries come later.)`,
    `- Upar ki table ko result se milao. (\`FROM (SELECT … UNION ALL …)\` hissa bas teen test numbers banata hai; set operations aur subqueries aage aayenge.)`),
  ex('How many pages of 4 products, and nearest-100 prices', '4 products ke kitne pages, aur nazdeeki 100 tak prices', c`SELECT ceil(10 / 4.0)                     AS pages,
       ROUND(1499 / 100.0) * 100           AS backpack_nearest_100,
       CAST(ROUND(824.82 / 10.0) * 10 AS INTEGER) AS mouse_nearest_10;`, 1,
    `- 10 products at 4 per page need 3 pages. 1499 → 1500.0; 824.82 → 820.`,
    `- 4 per page par 10 products ko 3 pages chahiye. 1499 → 1500.0; 824.82 → 820.`),

  h('abs, sign, power, sqrt, max and min', 'abs, sign, power, sqrt, max aur min'),
  p(`- \`abs(x)\` drops the minus sign: the size of a difference, whichever way it goes.
- \`sign(x)\` is −1, 0 or 1: is the change negative, zero or positive?
- \`power(x, y)\` (MySQL \`POW\`/\`POWER\`, PostgreSQL \`power\`) and \`sqrt(x)\`: compound interest, distances, standard deviations.
- \`max(a, b, …)\` and \`min(a, b, …)\` with **two or more arguments** are scalar functions that pick the biggest / smallest value **in the same row** (MySQL and PostgreSQL call them \`GREATEST\` and \`LEAST\`). With **one** argument they are aggregates over many rows (next section).
- \`random()\` returns a random integer; \`ORDER BY random() LIMIT 3\` picks 3 random rows (MySQL \`RAND()\`, PostgreSQL \`random()\`).`,
    `- \`abs(x)\` minus sign hata deta hai: antar kitna hai, chahe kisi bhi disha mein.
- \`sign(x)\` −1, 0 ya 1 hai: badlaav negative, zero ya positive?
- \`power(x, y)\` (MySQL \`POW\`/\`POWER\`, PostgreSQL \`power\`) aur \`sqrt(x)\`: compound interest, doori, standard deviation.
- **Do ya zyada arguments** ke saath \`max(a, b, …)\` aur \`min(a, b, …)\` scalar functions hain jo **usi row** mein sabse badi / chhoti value chunte hain (MySQL aur PostgreSQL inhe \`GREATEST\` aur \`LEAST\` kehte hain). **Ek** argument ke saath ye kai rows par aggregates hain (agla section).
- \`random()\` random integer deta hai; \`ORDER BY random() LIMIT 3\` 3 random rows chunta hai (MySQL \`RAND()\`, PostgreSQL \`random()\`).`),
  ex('Distance from a target', 'Target se doori', c`SELECT name, marks,
       marks - 80       AS diff,
       abs(marks - 80)  AS distance,
       sign(marks - 80) AS direction
FROM students
WHERE marks IS NOT NULL
ORDER BY distance, name
LIMIT 4;`, 4,
    `- Closest to 80: Meera 81 (distance 1, direction 1), Rohan 76 (4, −1), Saanvi 73 (7, −1), Aarav 88 (8, 1).`,
    `- 80 ke sabse kareeb: Meera 81 (doori 1, disha 1), Rohan 76 (4, −1), Saanvi 73 (7, −1), Aarav 88 (8, 1).`),
  ex('Compound interest', 'Compound interest', c`SELECT ROUND(10000 * power(1 + 0.08, 5), 2) AS after_5_years,
       sqrt(144)                               AS root,
       power(2, 10)                            AS kb;`, 1,
    `- ₹10,000 at 8% a year for 5 years grows to 14693.28. \`sqrt(144)\` = 12, \`power(2, 10)\` = 1024.`,
    `- ₹10,000, 8% saalana par 5 saal mein 14693.28 ho jaata hai. \`sqrt(144)\` = 12, \`power(2, 10)\` = 1024.`),
  ex('The bigger of two columns, per row', 'Har row mein do columns mein bada', c`SELECT title, fee, duration_weeks * 300 AS minimum_fee,
       max(fee, duration_weeks * 300) AS charged
FROM courses;`, 5,
    `- \`max(a, b)\` with two values works row by row: Python Basics is free but charged at least 1800 (6 weeks × 300); Machine Learning keeps 4999.`,
    `- Do values ke saath \`max(a, b)\` row-by-row chalta hai: Python Basics free hai lekin kam se kam 1800 (6 hafte × 300) lagta hai; Machine Learning 4999 hi rehta hai.`),

  h('Percentages, percent change and ratios', 'Percentages, percent change aur ratios'),
  p(`Three formulas you will write hundreds of times:

- **Percentage / share**: \`part * 100.0 / whole\`. Example: stock of a product as a percent of 1000 units.
- **Percent change** from old to new: \`(new - old) * 100.0 / old\`. +25 means 25% up, −10 means 10% down. Guard the division with \`NULLIF(old, 0)\`.
- **Ratio**: \`a * 1.0 / b\`, such as revenue per customer or price per unit.

Round the final number for display: \`ROUND(…, 1)\`.`,
    `Teen formulas jo aap saikdon baar likhoge:

- **Percentage / hissa**: \`part * 100.0 / whole\`. Example: 1000 units mein se kisi product ka stock percent mein.
- Purane se naye tak **percent change**: \`(new - old) * 100.0 / old\`. +25 matlab 25% upar, −10 matlab 10% neeche. Bhaag ko \`NULLIF(old, 0)\` se bachao.
- **Ratio**: \`a * 1.0 / b\`, jaise har customer ka revenue ya har unit ka price.

Dikhane ke liye final number round karo: \`ROUND(…, 1)\`.`),
  ex('Discount and percent change', 'Discount aur percent change', c`SELECT name,
       price AS old_price,
       ROUND(price * 0.85) AS sale_price,
       ROUND((ROUND(price * 0.85) - price) * 100.0 / price, 1) AS pct_change
FROM products
WHERE category = 'Accessories';`, 3,
    `- 15% off: Laptop stand 1299 → 1104 (−15.0%), Backpack 1499 → 1274 (−15.0%), Bottle 349 → 297 (−14.9%, because of rounding the price).`,
    `- 15% off: Laptop stand 1299 → 1104 (−15.0%), Backpack 1499 → 1274 (−15.0%), Bottle 349 → 297 (−14.9%, price round karne ki wajah se).`),
  ex('Share of a fixed budget', 'Fixed budget mein hissa', c`SELECT name, budget,
       ROUND(budget * 100.0 / 10400000, 1) AS pct_of_total
FROM departments
ORDER BY pct_of_total DESC;`, 7,
    `- The 7 budgets add up to ₹1,04,00,000. Engineering takes 48.1%, Sales 14.4%, … Legal 3.8%. (With \`SUM() OVER ()\` from the window-functions section you won't need to type the total.)`,
    `- 7 budgets ka jod ₹1,04,00,000 hai. Engineering 48.1%, Sales 14.4%, … Legal 3.8%. (Window-functions section ke \`SUM() OVER ()\` se total type nahi karna padega.)`),
  other('Number functions elsewhere', 'Doosri jagah number functions', c`-- MySQL
SELECT ROUND(1234.567, -2), TRUNCATE(3.789, 2), CEILING(2.1), POW(2, 10), GREATEST(3, 9, 4), 7 DIV 2, RAND();
-- PostgreSQL
SELECT ROUND(1234.567, -2), TRUNC(3.789, 2), CEIL(2.1), POWER(2, 10), GREATEST(3, 9, 4), 7 / 2, random();`),
  warn(`Float columns store approximate values: \`0.1 + 0.2 = 0.3\` is false. Never compare money or measurements with \`=\` after a calculation; compare \`ROUND(a, 2) = ROUND(b, 2)\` or \`abs(a - b) < 0.001\`, and store money as DECIMAL or whole paise.`,
    `Float columns andaazan values rakhte hain: \`0.1 + 0.2 = 0.3\` false hai. Calculation ke baad paisa ya naap \`=\` se kabhi compare mat karo; \`ROUND(a, 2) = ROUND(b, 2)\` ya \`abs(a - b) < 0.001\` compare karo, aur paisa DECIMAL ya poore paise mein rakho.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT 29 % 6;', 5, '29 = 6 × 4 + 5.', '29 = 6 × 4 + 5.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT ROUND(3.14159, 2);', 3.14, 'Two decimal places.', 'Do decimal tak.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT ROUND(4.5);', 5, 'Halves round away from zero.', 'Aadha zero se door round hota hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT CAST(4.99 AS INTEGER);', 4, 'CAST cuts, it does not round.', 'CAST kaatta hai, round nahi karta.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT ceil(41 / 20.0);', 3, '41 people in groups of 20 need 3 groups.', '20 ke groups mein 41 logon ko 3 groups chahiye.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT floor(-1.5);', -2, 'floor always goes down: −2 is below −1.5.', 'floor hamesha neeche: −2, −1.5 se neeche hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT abs(5 - 12);', 7, 'The size of the difference.', 'Antar ka size.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT 1 / 4 * 100;', 0, '1 / 4 is 0 in whole-number division.', 'Poore bhaag mein 1 / 4 = 0.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT (150 - 120) * 100.0 / 120;', 25, 'From 120 to 150 is +25%.', '120 se 150 matlab +25%.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT max(4, 11, 7);', 11, 'With several arguments max() picks the biggest in the row.', 'Kai arguments ke saath max() row mein sabse bada chunta hai.'),
    mcq('Which MySQL function is the same as SQLite\'s two-argument max()?', 'SQLite ke do-argument max() jaisa MySQL function?', ['MAX', 'GREATEST', 'TOP', 'HIGHEST'], 1, 'GREATEST / LEAST in MySQL and PostgreSQL.', 'MySQL aur PostgreSQL mein GREATEST / LEAST.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT * FROM sales WHERE id % 5 = 0;', 5, 'ids 5, 10, 15, 20, 25.', 'ids 5, 10, 15, 20, 25.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show `id` and `amount` of sales with an **odd** `id`.', '**Odd** `id` wali sales ka `id` aur `amount`.', c`SELECT id, amount FROM sales WHERE id % 2 = 1;`, c`SELECT id, amount
FROM sales
WHERE `),
  task('Show every **3rd** employee by id (ids 3, 6, 9, 12): `id` and `name`.', 'Id ke hisaab se har **3rd** employee (ids 3, 6, 9, 12): `id` aur `name`.', c`SELECT id, name FROM employees WHERE id % 3 = 0;`),
  task('Show each product\'s `name` and price with GST **rounded to 2 decimals**, named `gst_price`.', 'Har product ka `name` aur GST wala price **2 decimal tak round**, naam `gst_price`.', c`SELECT name, ROUND(price * 1.18, 2) AS gst_price FROM products;`),
  task('Show each employee\'s `name` and **monthly** salary rounded to a whole number, named `monthly`.', 'Har employee ka `name` aur **monthly** salary poore number tak round, naam `monthly`.', c`SELECT name, ROUND(salary / 12.0) AS monthly FROM employees;`),
  task('Show each course\'s `title` and fee per week **rounded to 1 decimal**, named `per_week`.', 'Har course ka `title` aur har hafte ki fee **1 decimal tak round**, naam `per_week`.', c`SELECT title, ROUND(fee * 1.0 / duration_weeks, 1) AS per_week FROM courses;`),
  task('Show each product\'s `name` and how many **boxes of 12** are needed for its stock (`ceil(stock / 12.0)`), named `boxes`.', 'Har product ka `name` aur uske stock ke liye **12 wale kitne dabbe** chahiye (`ceil(stock / 12.0)`), naam `boxes`.', c`SELECT name, ceil(stock / 12.0) AS boxes FROM products;`),
  task('Show each product\'s `name` and how many **full boxes of 12** can be filled (`floor`), named `full_boxes`.', 'Har product ka `name` aur 12 ke kitne **poore dabbe** bharenge (`floor`), naam `full_boxes`.', c`SELECT name, floor(stock / 12.0) AS full_boxes FROM products;`),
  task('Show each product\'s `name` and how many units are **left over** after filling boxes of 12, named `loose`.', 'Har product ka `name` aur 12 ke dabbe bharne ke baad kitne units **bachte** hain, naam `loose`.', c`SELECT name, stock % 12 AS loose FROM products;`),
  task('Show each employee\'s `name` and salary **rounded to the nearest 10,000**, named `approx` (divide, round, multiply).', 'Har employee ka `name` aur salary **nazdeeki 10,000 tak round**, naam `approx` (bhaag, round, guna).', c`SELECT name, ROUND(salary / 10000.0) * 10000 AS approx FROM employees;`),
  task('Show each student\'s `name` and the **distance of their marks from 75** (always positive), named `gap`, for students with marks.', 'Marks wale students ka `name` aur unke marks ki **75 se doori** (hamesha positive), naam `gap`.', c`SELECT name, abs(marks - 75) AS gap FROM students WHERE marks IS NOT NULL;`),
  task('Show each product\'s `name` and its price after a **20% discount**, rounded to a whole rupee, named `sale`.', 'Har product ka `name` aur **20% discount** ke baad price, poore rupaye tak round, naam `sale`.', c`SELECT name, ROUND(price * 0.8) AS sale FROM products;`),
  task('Show each product\'s `name` and its stock as a **percentage of 500**, rounded to 1 decimal, named `pct`.', 'Har product ka `name` aur uska stock **500 ka percentage**, 1 decimal tak round, naam `pct`.', c`SELECT name, ROUND(stock * 100.0 / 500, 1) AS pct FROM products;`),
  task('Show each department\'s `name` and budget as a **percent of the Engineering budget (5000000)**, rounded to 1 decimal, named `vs_eng`.', 'Har department ka `name` aur budget **Engineering budget (5000000) ke percent** mein, 1 decimal round, naam `vs_eng`.', c`SELECT name, ROUND(budget * 100.0 / 5000000, 1) AS vs_eng FROM departments;`),
  task('Show each sale\'s `id`, `amount` and the **percent change versus 20000**, rounded to 1 decimal, named `vs_target`.', 'Har sale ka `id`, `amount` aur **20000 ke mukable percent change**, 1 decimal round, naam `vs_target`.', c`SELECT id, amount, ROUND((amount - 20000) * 100.0 / 20000, 1) AS vs_target FROM sales;`),
  task('Show each weather row\'s `city`, `record_date` and temperature in Fahrenheit **rounded to a whole number**, named `f`.', 'Har weather row ka `city`, `record_date` aur Fahrenheit temperature **poore number tak round**, naam `f`.', c`SELECT city, record_date, ROUND(temperature * 9.0 / 5 + 32) AS f FROM weather;`),
  task('Show each student\'s `name` and `marks` with a "grace" rule: the **bigger** of their marks and 60 (`max(marks, 60)`), named `final`, for students with marks.', 'Marks wale students ka `name` aur "grace" niyam: marks aur 60 mein **bada** (`max(marks, 60)`), naam `final`.', c`SELECT name, max(marks, 60) AS final FROM students WHERE marks IS NOT NULL;`),
  task('Show each order\'s `id` and `quantity` capped at **3** (`min(quantity, 3)`), named `capped`.', 'Har order ka `id` aur `quantity`, **3** par roki (`min(quantity, 3)`), naam `capped`.', c`SELECT id, min(quantity, 3) AS capped FROM orders;`),
  task('Without a table, show ₹50,000 growing at **7% a year for 10 years**, rounded to 2 decimals, named `amount`.', 'Bina table ke ₹50,000 ko **7% saalana, 10 saal** badhte hue, 2 decimal round, naam `amount`.', c`SELECT ROUND(50000 * power(1.07, 10), 2) AS amount;`),
  task('Show each payment\'s `id`, `amount` and the GST part included in it at 18%: `amount * 18.0 / 118`, rounded to 2 decimals, named `gst_part`.', 'Har payment ka `id`, `amount` aur usme shaamil 18% GST hissa: `amount * 18.0 / 118`, 2 decimal round, naam `gst_part`.', c`SELECT id, amount, ROUND(amount * 18.0 / 118, 2) AS gst_part FROM payments;`),
  task('Show each transaction\'s `id`, `amount` and the **last two digits** of the amount (`amount % 100`), named `last_two`.', 'Har transaction ka `id`, `amount` aur amount ke **aakhri do digits** (`amount % 100`), naam `last_two`.', c`SELECT id, amount, amount % 100 AS last_two FROM transactions;`),
);
