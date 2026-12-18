// SQL › Window functions › Classic patterns: dedupe, gaps and islands, streaks, median, cohorts. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('window-patterns', 'Window function patterns: dedupe, streaks, median, cohorts', 'Window function patterns: dedupe, streaks, median, cohorts',
  p(`With ranking, aggregate and offset windows you can solve the problems that appear again and again in analytics jobs and SQL interviews. This lesson collects the classic **patterns**, each built from the pieces you know:

1. **Keep one row per key** (de-duplicate) with \`ROW_NUMBER() … = 1\`.
2. **Gaps and islands**: find streaks of consecutive days ("login streaks", "hot-weather runs").
3. **Consecutive conditions** with LAG / LEAD ("three rising sales in a row", LeetCode 180 / 601 style).
4. **Median** and other percentiles with ROW_NUMBER and COUNT.
5. **First event and cohorts**: each customer's first purchase month, and cohort sizes.`,
    `Ranking, aggregate aur offset windows se aap wo problems hal kar sakte ho jo analytics jobs aur SQL interviews mein baar-baar aati hain. Ye lesson mashhoor **patterns** ikattha karta hai, har ek aapke jaane hue tukdon se bana:

1. \`ROW_NUMBER() … = 1\` se **har key ki ek row rakho** (de-duplicate).
2. **Gaps and islands**: lagaatar dinon ki streaks dhoondho ("login streaks", "garam mausam ke runs").
3. LAG / LEAD se **lagaatar conditions** ("lagaatar teen badhti sales", LeetCode 180 / 601 jaisa).
4. ROW_NUMBER aur COUNT se **median** aur doosre percentiles.
5. **Pehla event aur cohorts**: har customer ka pehli kharidaari ka mahina, aur cohort sizes.`),

  h('1. De-duplicate: keep one row per key', '1. De-duplicate: har key ki ek row'),
  p(`Number the rows inside each key with \`ROW_NUMBER() OVER (PARTITION BY key ORDER BY what_to_keep_first)\` and keep \`rn = 1\`. The ORDER BY decides **which copy survives**: the newest record, the one with an email, the cheapest offer. To actually delete the others, delete the rows whose \`rn > 1\`.`,
    `Har key ke andar rows ko \`ROW_NUMBER() OVER (PARTITION BY key ORDER BY jo_pehle_rakhna_hai)\` se number do aur \`rn = 1\` rakho. ORDER BY tay karta hai ki **kaunsi copy bachegi**: sabse naya record, email wala, sabse sasta offer. Baaki ko sach mein delete karne ke liye \`rn > 1\` wali rows delete karo.`),
  ex('One contact per person (cleaned email), keeping the lowest id', 'Har insaan ka ek contact (saaf email), sabse chhoti id rakhte hue', c`WITH ranked AS (
  SELECT id, full_name, lower(trim(email)) AS email,
         ROW_NUMBER() OVER (PARTITION BY lower(trim(email)) ORDER BY id) AS rn
  FROM contacts
  WHERE email IS NOT NULL
)
SELECT id, full_name, email
FROM ranked
WHERE rn = 1
ORDER BY id;`, 5,
    `- The two Ravi Kumar rows share 'ravi.kumar@gmail.com'; ROW_NUMBER gives id 1 rn = 1 and id 7 rn = 2, so only id 1 is kept → **5 rows** for 6 emails.`,
    `- Dono Ravi Kumar rows ka 'ravi.kumar@gmail.com' same hai; ROW_NUMBER id 1 ko rn = 1 aur id 7 ko rn = 2 deta hai, isliye sirf id 1 rehti hai → 6 emails ke liye **5 rows**.`),
  ex('Delete duplicate logins with ROW_NUMBER', 'ROW_NUMBER se duplicate logins delete', c`DELETE FROM logins
WHERE rowid IN (
  SELECT rowid FROM (
    SELECT rowid,
           ROW_NUMBER() OVER (PARTITION BY user_id, login_date ORDER BY rowid) AS rn
    FROM logins)
  WHERE rn > 1);

SELECT user_id, login_date FROM logins WHERE user_id = 5 ORDER BY login_date;`, 3,
    `- The second copy of (5, 2026-03-02) has rn = 2 and is deleted. User 5 now has **3** login rows: 1, 2 and 8 March.`,
    `- (5, 2026-03-02) ki doosri copy ka rn = 2 hai aur delete hoti hai. User 5 ki ab **3** login rows: 1, 2 aur 8 March.`),

  h('2. Gaps and islands: streaks of consecutive days', '2. Gaps and islands: lagaatar dinon ki streaks'),
  p(`An **island** is a run of consecutive values (days in a row); a **gap** is the break between runs. The famous trick: for distinct dates sorted per user, **date − row_number** is the **same for every day of a streak** and changes after a gap.

| login_date | row_number | date − row_number days |
|---|---|---|
| 03-01 | 1 | 02-28 |
| 03-02 | 2 | 02-28 |
| 03-03 | 3 | 02-28 |
| 03-05 | 4 | 03-01 |
| 03-06 | 5 | 03-01 |

Group by that value: each group is one streak, with \`MIN(date)\`, \`MAX(date)\` and \`COUNT(*)\` as its start, end and length.`,
    `**Island** lagaatar values ka run hai (lagaatar din); **gap** runs ke beech ka break. Mashhoor trick: har user ki sorted alag dates ke liye **date − row_number** **streak ke har din same** rehta hai aur gap ke baad badal jaata hai.

| login_date | row_number | date − row_number din |
|---|---|---|
| 03-01 | 1 | 02-28 |
| 03-02 | 2 | 02-28 |
| 03-03 | 3 | 02-28 |
| 03-05 | 4 | 03-01 |
| 03-06 | 5 | 03-01 |

Us value se group karo: har group ek streak hai, \`MIN(date)\`, \`MAX(date)\` aur \`COUNT(*)\` uski shuruaat, ant aur lambai.`),
  ex('Login streaks per user', 'Har user ki login streaks', c`WITH days AS (
  SELECT DISTINCT user_id, login_date FROM logins
),
grouped AS (
  SELECT user_id, login_date,
         date(login_date, '-' || ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) || ' days') AS grp
  FROM days
)
SELECT user_id, MIN(login_date) AS streak_start, MAX(login_date) AS streak_end, COUNT(*) AS days
FROM grouped
GROUP BY user_id, grp
ORDER BY user_id, streak_start;`, 8,
    `- DISTINCT first, so a double login on one day doesn't break the trick. User 1 has two streaks (1–3 March, 5–6 March); user 3 has one 4-day streak (2–5 March) → **8 rows** in total.
- "Longest streak", "users active 3+ days in a row" and retention badges (like Duolingo streaks) are built on this.`,
    `- Pehle DISTINCT, taaki ek din ka double login trick na tode. User 1 ki do streaks (1–3 March, 5–6 March); user 3 ki ek 4-din ki streak (2–5 March) → kul **8 rows**.
- "Sabse lambi streak", "lagaatar 3+ din active users" aur retention badges (jaise Duolingo streaks) isi par bante hain.`),
  ex('Runs of hot days (difference of two row numbers)', 'Garam dinon ke runs (do row numbers ka antar)', c`WITH t AS (
  SELECT city, record_date, CASE WHEN temperature >= 30 THEN 1 ELSE 0 END AS hot
  FROM weather
),
g AS (
  SELECT city, record_date, hot,
         ROW_NUMBER() OVER (PARTITION BY city ORDER BY record_date)
       - ROW_NUMBER() OVER (PARTITION BY city, hot ORDER BY record_date) AS grp
  FROM t
)
SELECT city, MIN(record_date) AS run_start, MAX(record_date) AS run_end, COUNT(*) AS days
FROM g
WHERE hot = 1
GROUP BY city, grp
ORDER BY city, run_start;`, 3,
    `- When the days are already consecutive rows, the islands are runs of the same **flag**. The difference "row number in the city − row number in the city and flag" stays constant inside a run.
- Delhi: one hot run (5–7 March). Mumbai: two (1–3 and 5–7 March; 4 March was 29).`,
    `- Jab din pehle se lagaatar rows hon, islands same **flag** ke runs hote hain. "City mein row number − city aur flag mein row number" ka antar run ke andar same rehta hai.
- Delhi: ek garam run (5–7 March). Mumbai: do (1–3 aur 5–7 March; 4 March 29 tha).`),

  h('3. Consecutive conditions with LAG', '3. LAG se lagaatar conditions'),
  ex('Three rising sales in a row', 'Lagaatar teen badhti sales', c`WITH t AS (
  SELECT id, amount,
         LAG(amount, 1) OVER (ORDER BY id) AS prev1,
         LAG(amount, 2) OVER (ORDER BY id) AS prev2
  FROM sales
)
SELECT id, prev2, prev1, amount
FROM t
WHERE amount > prev1 AND prev1 > prev2
ORDER BY id;`, 4,
    `- A row qualifies when it beats the previous sale, which beat the one before. Sales 4, 10, 11 and 17 end such a run → **4 rows**.
- LeetCode 180 "Consecutive Numbers" (a value appearing 3 times in a row) uses the same LAG idea with \`=\` instead of \`>\`.`,
    `- Row tab chuni jaati hai jab wo pichhli sale se badi ho, aur pichhli usse pehle wali se. Sales 4, 10, 11 aur 17 aisa run khatam karti hain → **4 rows**.
- LeetCode 180 "Consecutive Numbers" (ek value lagaatar 3 baar) yahi LAG idea \`>\` ki jagah \`=\` se use karta hai.`),

  h('4. Median with window functions', '4. Window functions se median'),
  p(`Portable median (works in any database with windows): number the sorted values with \`ROW_NUMBER()\`, count them with \`COUNT(*) OVER ()\`, and average the middle one (odd count) or the middle two (even count): rows \`(n + 1) / 2\` and \`(n + 2) / 2\` in whole-number division.`,
    `Portable median (windows wale kisi bhi database mein): sorted values ko \`ROW_NUMBER()\` se number do, \`COUNT(*) OVER ()\` se gino, aur beech wali (odd count) ya beech ki do (even count) ka average lo: poore bhaag mein rows \`(n + 1) / 2\` aur \`(n + 2) / 2\`.`),
  ex('Median Maths score without median()', 'median() ke bina Maths ka median score', c`WITH r AS (
  SELECT score,
         ROW_NUMBER() OVER (ORDER BY score) AS rn,
         COUNT(*)     OVER ()               AS n
  FROM exam_scores
  WHERE subject = 'Maths'
)
SELECT AVG(score) AS median_score
FROM r
WHERE rn IN ((n + 1) / 2, (n + 2) / 2);`, 1,
    `- 11 Maths scores: (11 + 1) / 2 = 6 and (11 + 2) / 2 = 6, so the 6th value, **88**, is the median. With 10 values it would average the 5th and 6th.`,
    `- 11 Maths scores: (11 + 1) / 2 = 6 aur (11 + 2) / 2 = 6, isliye 6th value, **88**, median hai. 10 values hoti to 5th aur 6th ka average.`),

  h('5. First events and cohorts', '5. Pehle events aur cohorts'),
  p(`A **cohort** is a group of users who started in the same period ("customers acquired in January"). Find each user's first event (\`MIN(date)\` or \`ROW_NUMBER() = 1\`), label it with its month, and count. Then compare later activity per cohort to measure **retention**.`,
    `**Cohort** ek hi period mein shuru hue users ka group hai ("January mein aaye customers"). Har user ka pehla event dhoondho (\`MIN(date)\` ya \`ROW_NUMBER() = 1\`), use mahine ka label do, aur gino. Phir har cohort ki baad ki activity milakar **retention** naapo.`),
  ex('Customers by month of first order', 'Pehle order ke mahine se customers', c`WITH firsts AS (
  SELECT customer_id, order_date,
         ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date, id) AS rn
  FROM orders
)
SELECT strftime('%Y-%m', order_date) AS cohort, COUNT(*) AS new_customers
FROM firsts
WHERE rn = 1
GROUP BY cohort
ORDER BY cohort;`, 4,
    `- January brought 2 new customers (Ravi, Sunita), February 2 (Imran, Lakshmi), March 1 (Gurpreet), May 1 (Nikhil).`,
    `- January mein 2 naye customers (Ravi, Sunita), February 2 (Imran, Lakshmi), March 1 (Gurpreet), May 1 (Nikhil).`),
  ex('Did the customer come back? (repeat buyers per cohort)', 'Kya customer wapas aaya? (har cohort ke repeat buyers)', c`WITH o AS (
  SELECT customer_id, order_date,
         MIN(order_date) OVER (PARTITION BY customer_id) AS first_date
  FROM orders
)
SELECT strftime('%Y-%m', first_date) AS cohort,
       COUNT(DISTINCT customer_id) AS customers,
       COUNT(DISTINCT CASE WHEN order_date > first_date THEN customer_id END) AS came_back_later
FROM o
GROUP BY cohort
ORDER BY cohort;`, 4,
    `- \`MIN(…) OVER (PARTITION BY customer_id)\` puts each customer's first date on all their orders. January: 2 customers, both ordered again on a later day; February: 2, only Lakshmi came back later (Imran's two orders were the same day).`,
    `- \`MIN(…) OVER (PARTITION BY customer_id)\` har customer ki pehli date unke saare orders par rakhta hai. January: 2 customers, dono ne baad ke din phir order kiya; February: 2, sirf Lakshmi baad mein lauti (Imran ke dono orders ek hi din).`),
  tip(`Most "hard" SQL interview questions are one of these patterns plus a twist. When you see "per group", think PARTITION BY; "previous / next", think LAG / LEAD; "consecutive", think gaps and islands; "top N", think ROW_NUMBER / DENSE_RANK in a CTE.`,
    `Zyaadatar "mushkil" SQL interview sawaal inme se koi pattern plus ek twist hote hain. "Har group" dikhe to PARTITION BY socho; "pichhla / agla" to LAG / LEAD; "lagaatar" to gaps and islands; "top N" to CTE mein ROW_NUMBER / DENSE_RANK.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT * FROM (SELECT user_id, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) AS rn FROM logins) WHERE rn = 1;", 5, 'One first login per user who logged in.', 'Login karne wale har user ka ek pehla login.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT COUNT(*) FROM (SELECT ROW_NUMBER() OVER (PARTITION BY user_id, login_date ORDER BY rowid) AS rn FROM logins) WHERE rn > 1;", 1, 'One duplicate login.', 'Ek duplicate login.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT date('2026-03-05', '-4 days');", '2026-03-01', '03-05 minus 4 days is 03-01.', '03-05 minus 4 din = 03-01.'),
    mcq('In gaps and islands, what stays constant inside a streak of consecutive dates?', 'Gaps and islands mein lagaatar dates ki streak ke andar kya same rehta hai?', [['date minus row_number', 'date minus row_number'], ['row_number', 'row_number'], ['the date', 'date']], 0, 'Both grow by 1 each day, so their difference is constant.', 'Dono har din 1 badhte hain, isliye antar same.'),
    mcq('To keep the newest record per customer, use…', 'Har customer ka sabse naya record rakhne ke liye…', ['ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC) = 1', 'RANK() OVER (ORDER BY customer_id) = 1', 'MIN(updated_at)'], 0, 'Partition by the key, order by what should win.', 'Key se partition, jo jeete us se order.'),
    mcq('Which rows give the median when n is even?', 'n even ho to median kaunsi rows deti hain?', ['row n/2 only', 'rows n/2 and n/2 + 1', 'row n'], 1, 'Average the two middle values.', 'Beech ki do values ka average.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Keep **one payment per order** (the earliest by paid_on, then id): show `order_id`, `id`, `amount`, sorted by order_id.', '**Har order ka ek payment** rakho (paid_on phir id se sabse pehla): `order_id`, `id`, `amount`, order_id se sorted.', c`WITH r AS (SELECT order_id, id, amount, ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY paid_on, id) AS rn FROM payments) SELECT order_id, id, amount FROM r WHERE rn = 1 ORDER BY order_id;`, c`WITH r AS (
  SELECT order_id, id, amount,
         ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY paid_on, id) AS rn
  FROM payments
)
`),
  task('Keep **one row per (user_id, login_date)** using ROW_NUMBER: show `user_id`, `login_date`, sorted by user then date.', 'ROW_NUMBER se **har (user_id, login_date) ki ek row** rakho: `user_id`, `login_date`, user phir date se sorted.', c`WITH r AS (SELECT user_id, login_date, ROW_NUMBER() OVER (PARTITION BY user_id, login_date ORDER BY rowid) AS rn FROM logins) SELECT user_id, login_date FROM r WHERE rn = 1 ORDER BY user_id, login_date;`),
  task('For each cleaned phone (last 10 characters after removing spaces), keep the contact with the **highest id**: show `id`, `full_name`, sorted by id.', 'Har saaf phone (spaces hatakar aakhri 10 characters) ke liye **sabse badi id** wala contact rakho: `id`, `full_name`, id se sorted.', c`WITH r AS (SELECT id, full_name, ROW_NUMBER() OVER (PARTITION BY substr(replace(phone, ' ', ''), -10) ORDER BY id DESC) AS rn FROM contacts WHERE phone IS NOT NULL) SELECT id, full_name FROM r WHERE rn = 1 ORDER BY id;`),
  task('**Delete** the duplicate logins (rn > 1 by rowid within user and date), then show the **number of logins left** `n`.', 'Duplicate logins **delete** karo (user aur date ke andar rowid se rn > 1), phir **bache logins ki ginti** `n`.', c`DELETE FROM logins WHERE rowid IN (SELECT rowid FROM (SELECT rowid, ROW_NUMBER() OVER (PARTITION BY user_id, login_date ORDER BY rowid) AS rn FROM logins) WHERE rn > 1); SELECT COUNT(*) AS n FROM logins;`),
  task('Show each user\'s **login streaks**: `user_id`, `streak_start`, `streak_end`, `days` (distinct dates; date − row_number trick), sorted by user then start.', 'Har user ki **login streaks**: `user_id`, `streak_start`, `streak_end`, `days` (alag dates; date − row_number trick), user phir start se sorted.', c`WITH d AS (SELECT DISTINCT user_id, login_date FROM logins), g AS (SELECT user_id, login_date, date(login_date, '-' || ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) || ' days') AS grp FROM d) SELECT user_id, MIN(login_date) AS streak_start, MAX(login_date) AS streak_end, COUNT(*) AS days FROM g GROUP BY user_id, grp ORDER BY user_id, streak_start;`),
  task('Show each user\'s **longest streak** length `best_streak`, sorted by user.', 'Har user ki **sabse lambi streak** ki lambai `best_streak`, user se sorted.', c`WITH d AS (SELECT DISTINCT user_id, login_date FROM logins), g AS (SELECT user_id, date(login_date, '-' || ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) || ' days') AS grp FROM d), s AS (SELECT user_id, COUNT(*) AS days FROM g GROUP BY user_id, grp) SELECT user_id, MAX(days) AS best_streak FROM s GROUP BY user_id ORDER BY user_id;`),
  task('Show the `user_id`s that had a streak of **3 or more** consecutive days, sorted.', 'Jin users ki **3 ya zyada** lagaatar dinon ki streak thi unke `user_id`, sorted.', c`WITH d AS (SELECT DISTINCT user_id, login_date FROM logins), g AS (SELECT user_id, date(login_date, '-' || ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) || ' days') AS grp FROM d) SELECT DISTINCT user_id FROM g GROUP BY user_id, grp HAVING COUNT(*) >= 3 ORDER BY user_id;`),
  task('Show runs of days **below 30°** per city: `city`, `run_start`, `run_end`, `days` (difference of row numbers), sorted by city then start.', 'Har city mein **30° se kam** wale dinon ke runs: `city`, `run_start`, `run_end`, `days` (row numbers ka antar), city phir start se sorted.', c`WITH t AS (SELECT city, record_date, CASE WHEN temperature < 30 THEN 1 ELSE 0 END AS cool FROM weather), g AS (SELECT city, record_date, cool, ROW_NUMBER() OVER (PARTITION BY city ORDER BY record_date) - ROW_NUMBER() OVER (PARTITION BY city, cool ORDER BY record_date) AS grp FROM t) SELECT city, MIN(record_date) AS run_start, MAX(record_date) AS run_end, COUNT(*) AS days FROM g WHERE cool = 1 GROUP BY city, grp ORDER BY city, run_start;`),
  task('Show the `id`s of sales whose amount is **lower than both the previous and the one before** (two drops in a row, by id), sorted.', 'Jin sales ka amount **pichhli aur usse pehle wali dono se kam** hai (id ke kram mein lagaatar do giraavat) unke `id`, sorted.', c`WITH t AS (SELECT id, amount, LAG(amount, 1) OVER (ORDER BY id) AS p1, LAG(amount, 2) OVER (ORDER BY id) AS p2 FROM sales) SELECT id FROM t WHERE amount < p1 AND p1 < p2 ORDER BY id;`),
  task('Show `city` and `record_date` of days that were hotter than **both** of the previous two days (per city), sorted by city then date.', 'Jo din **pichhle do dino dono** se garam the (har city) unka `city` aur `record_date`, city phir date se sorted.', c`WITH t AS (SELECT city, record_date, temperature, LAG(temperature, 1) OVER (PARTITION BY city ORDER BY record_date) AS p1, LAG(temperature, 2) OVER (PARTITION BY city ORDER BY record_date) AS p2 FROM weather) SELECT city, record_date FROM t WHERE temperature > p1 AND temperature > p2 ORDER BY city, record_date;`),
  task('Show the **median salary** `median_salary` using ROW_NUMBER and COUNT (no median() function).', 'ROW_NUMBER aur COUNT se **median salary** `median_salary` (median() function nahi).', c`WITH r AS (SELECT salary, ROW_NUMBER() OVER (ORDER BY salary) AS rn, COUNT(*) OVER () AS n FROM employees) SELECT AVG(salary) AS median_salary FROM r WHERE rn IN ((n + 1) / 2, (n + 2) / 2);`),
  task('Show the **median score per subject** `subject`, `median_score` with windows partitioned by subject, sorted by subject.', 'Subject se partitioned windows se **har subject ka median score** `subject`, `median_score`, subject se sorted.', c`WITH r AS (SELECT subject, score, ROW_NUMBER() OVER (PARTITION BY subject ORDER BY score) AS rn, COUNT(*) OVER (PARTITION BY subject) AS n FROM exam_scores) SELECT subject, AVG(score) AS median_score FROM r WHERE rn IN ((n + 1) / 2, (n + 2) / 2) GROUP BY subject ORDER BY subject;`),
  task('Show each customer\'s **first order**: `customer_id`, `order_date`, `product_id`, using ROW_NUMBER (ties by id), sorted by customer_id.', 'ROW_NUMBER se har customer ka **pehla order**: `customer_id`, `order_date`, `product_id` (barabari id se), customer_id se sorted.', c`WITH f AS (SELECT customer_id, order_date, product_id, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date, id) AS rn FROM orders) SELECT customer_id, order_date, product_id FROM f WHERE rn = 1 ORDER BY customer_id;`),
  task('Show the **number of new customers per first-order month** `cohort`, `new_customers`, sorted by cohort.', '**Pehle-order ke mahine** ke hisaab se naye customers: `cohort`, `new_customers`, cohort se sorted.', c`WITH f AS (SELECT customer_id, MIN(order_date) AS first_date FROM orders GROUP BY customer_id) SELECT strftime('%Y-%m', first_date) AS cohort, COUNT(*) AS new_customers FROM f GROUP BY cohort ORDER BY cohort;`),
  task('Show each customer `customer_id`, their `first_login` (MIN login_date OVER the user) and `last_login`, one row per user, sorted by user.', 'Har customer ka `customer_id`, `first_login` (user par MIN login_date OVER) aur `last_login`, har user ki ek row, user se sorted.', c`SELECT DISTINCT user_id AS customer_id, MIN(login_date) OVER (PARTITION BY user_id) AS first_login, MAX(login_date) OVER (PARTITION BY user_id) AS last_login FROM logins ORDER BY customer_id;`),
  task('Show the `user_id`s who logged in again **on the day after their first login** (day-1 retention), sorted.', 'Jin users ne **pehle login ke agle din** phir login kiya (day-1 retention) unke `user_id`, sorted.', c`WITH f AS (SELECT user_id, MIN(login_date) AS first_day FROM logins GROUP BY user_id) SELECT f.user_id FROM f WHERE EXISTS (SELECT 1 FROM logins l WHERE l.user_id = f.user_id AND l.login_date = date(f.first_day, '+1 day')) ORDER BY f.user_id;`),
  task('Show the **day-1 retention rate**: percent of users who logged in the day after their first login, `d1_pct` (1 decimal).', '**Day-1 retention rate**: pehle login ke agle din login karne wale users ka percent, `d1_pct` (1 decimal).', c`WITH f AS (SELECT user_id, MIN(login_date) AS first_day FROM logins GROUP BY user_id) SELECT ROUND(100.0 * SUM(CASE WHEN EXISTS (SELECT 1 FROM logins l WHERE l.user_id = f.user_id AND l.login_date = date(f.first_day, '+1 day')) THEN 1 ELSE 0 END) / COUNT(*), 1) AS d1_pct FROM f;`),
  task('For each rep, show their **second sale** by date then id: `rep`, `id`, `sale_date`, sorted by rep.', 'Har rep ki date phir id se **doosri sale**: `rep`, `id`, `sale_date`, rep se sorted.', c`WITH r AS (SELECT rep, id, sale_date, ROW_NUMBER() OVER (PARTITION BY rep ORDER BY sale_date, id) AS rn FROM sales) SELECT rep, id, sale_date FROM r WHERE rn = 2 ORDER BY rep;`),
  task('Show each month `month`, revenue `revenue`, and a flag `record` = 1 when that month\'s revenue is the **highest so far** (compare with MAX over earlier months), sorted by month.', 'Har mahina `month`, revenue `revenue`, aur flag `record` = 1 jab us mahine ka revenue **ab tak ka sabse zyada** ho (pehle ke mahinon ke MAX se milao), mahine se sorted.', c`WITH m AS (SELECT strftime('%Y-%m', sale_date) AS month, SUM(amount) AS revenue FROM sales GROUP BY month) SELECT month, revenue, CASE WHEN revenue >= MAX(revenue) OVER (ORDER BY month) THEN 1 ELSE 0 END AS record FROM m ORDER BY month;`),
  task('Show each account\'s transactions with `account`, `txn_date`, `balance` (running), and keep only the rows where the balance went **below zero**, sorted by account then date.', 'Har account ki transactions `account`, `txn_date`, `balance` (running) ke saath, aur sirf wo rows jahan balance **zero se neeche** gaya, account phir date se sorted.', c`WITH b AS (SELECT account, txn_date, SUM(CASE WHEN txn_type = 'deposit' THEN amount ELSE -amount END) OVER (PARTITION BY account ORDER BY txn_date) AS balance FROM transactions) SELECT account, txn_date, balance FROM b WHERE balance < 0 ORDER BY account, txn_date;`),
);
