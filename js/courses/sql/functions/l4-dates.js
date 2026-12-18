// SQL › Functions › Dates and times. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('date-time', 'Dates and times', 'Dates aur time',
  p(`Almost every business table has a date: when an order was placed, when an employee joined, when a user logged in. Questions about time are everywhere: sales **per month**, orders on **weekends**, customers who joined in the **last 30 days**, how many **days** between order and payment, an employee's **years of service**, the **last day** of a month.

SQLite stores dates as **text** in ISO format (\`'2026-03-15'\`, \`'2026-03-15 09:30:00'\`) and gives you a few powerful functions to work with them: \`date()\`, \`time()\`, \`datetime()\`, \`julianday()\`, \`unixepoch()\` and \`strftime()\`, plus **modifiers** such as \`'+7 days'\` and \`'start of month'\`. This lesson covers all of them, the traps (month overflow, time zones, comparing dates that have times), and the MySQL and PostgreSQL versions you'll use at work.`,
    `Lagbhag har business table mein date hoti hai: order kab hua, employee kab juda, user kab login hua. Samay ke sawaal har jagah hain: **har mahine** ki sales, **weekend** ke orders, **pichhle 30 din** mein jude customers, order aur payment ke beech kitne **din**, employee ke **saal ki seva**, mahine ka **aakhri din**.

SQLite dates ko ISO format mein **text** ki tarah rakhta hai (\`'2026-03-15'\`, \`'2026-03-15 09:30:00'\`) aur kuch damdaar functions deta hai: \`date()\`, \`time()\`, \`datetime()\`, \`julianday()\`, \`unixepoch()\` aur \`strftime()\`, saath mein \`'+7 days'\` aur \`'start of month'\` jaise **modifiers**. Ye lesson ye sab, galtiyan (month overflow, time zones, time wali dates ki tulna), aur kaam par use hone wale MySQL aur PostgreSQL versions sikhata hai.`),

  h('The date functions', 'Date functions'),
  p(`Each function takes a **time value** and zero or more **modifiers**, and returns a value:

| Function | Returns | Example result |
|---|---|---|
| \`date(t, …)\` | date text | \`'2026-03-15'\` |
| \`time(t, …)\` | time text | \`'09:30:00'\` |
| \`datetime(t, …)\` | date and time text | \`'2026-03-15 09:30:00'\` |
| \`julianday(t, …)\` | a day number (with fraction) | \`2461114.5\` |
| \`unixepoch(t, …)\` | seconds since 1970-01-01 UTC | \`1773532800\` |
| \`strftime(format, t, …)\` | text in your own format | \`'2026-03'\` |

The time value can be a date text, \`'now'\` (the current moment, in **UTC**), or a number together with the \`'unixepoch'\` modifier.`,
    `Har function ek **time value** aur zero ya zyada **modifiers** leta hai, aur value lautata hai:

| Function | Lautata hai | Example result |
|---|---|---|
| \`date(t, …)\` | date text | \`'2026-03-15'\` |
| \`time(t, …)\` | time text | \`'09:30:00'\` |
| \`datetime(t, …)\` | date aur time text | \`'2026-03-15 09:30:00'\` |
| \`julianday(t, …)\` | din ka number (fraction ke saath) | \`2461114.5\` |
| \`unixepoch(t, …)\` | 1970-01-01 UTC se seconds | \`1773532800\` |
| \`strftime(format, t, …)\` | aapke format mein text | \`'2026-03'\` |

Time value date text ho sakti hai, \`'now'\` (abhi ka pal, **UTC** mein), ya \`'unixepoch'\` modifier ke saath ek number.`),
  ex('Today and now', 'Aaj aur abhi', c`SELECT date('now')     AS today_utc,
       datetime('now') AS now_utc,
       datetime('now', 'localtime') AS now_local;`, 1,
    `- Your result depends on when you run it. \`'now'\` is in UTC; \`'localtime'\` converts to the time zone of the device (India is UTC+5:30).
- Because the answer changes every run, practice queries in this course never use \`'now'\`.`,
    `- Result is baat par depend karta hai ki aap kab chalate ho. \`'now'\` UTC mein hai; \`'localtime'\` device ke time zone mein badalta hai (India UTC+5:30 hai).
- Jawab har run mein badalta hai, isliye is course ki practice queries kabhi \`'now'\` use nahi karti.`),
  ex('Parts of a datetime', 'Datetime ke hisse', c`SELECT date('2026-03-15 09:30:00')     AS d,
       time('2026-03-15 09:30:00')     AS t,
       datetime('2026-03-15')          AS dt,
       unixepoch('2026-01-01')         AS epoch,
       datetime(1767225600, 'unixepoch') AS back;`, 1,
    `- d = '2026-03-15', t = '09:30:00', dt = '2026-03-15 00:00:00' (midnight added), epoch = 1767225600, and back turns that number into '2026-01-01 00:00:00' again.
- Many apps and APIs store time as Unix seconds; \`'unixepoch'\` reads them.`,
    `- d = '2026-03-15', t = '09:30:00', dt = '2026-03-15 00:00:00' (aadhi raat jodi), epoch = 1767225600, aur back us number ko phir '2026-01-01 00:00:00' bana deta hai.
- Bahut apps aur APIs samay Unix seconds mein rakhti hain; \`'unixepoch'\` unhe padhta hai.`),

  h('Date arithmetic with modifiers', 'Modifiers se date ka hisaab'),
  p(`Modifiers are written after the time value, and applied **left to right**:

| Modifier | Effect |
|---|---|
| \`'+7 days'\`, \`'-1 day'\` | add / subtract days |
| \`'+2 months'\`, \`'+1 year'\` | add months / years |
| \`'+90 minutes'\`, \`'-3 hours'\`, \`'+30 seconds'\` | time units |
| \`'start of month'\`, \`'start of year'\`, \`'start of day'\` | jump back to the start |
| \`'weekday 1'\` | move forward to the next Monday (0 = Sunday … 6 = Saturday), or stay if already Monday |
| \`'localtime'\`, \`'utc'\` | convert between UTC and the device's time zone |

**Last day of the month** is a famous combination: \`date(d, 'start of month', '+1 month', '-1 day')\`.`,
    `Modifiers time value ke baad likhe jaate hain, aur **left se right** lagte hain:

| Modifier | Asar |
|---|---|
| \`'+7 days'\`, \`'-1 day'\` | din jodo / ghatao |
| \`'+2 months'\`, \`'+1 year'\` | mahine / saal jodo |
| \`'+90 minutes'\`, \`'-3 hours'\`, \`'+30 seconds'\` | time units |
| \`'start of month'\`, \`'start of year'\`, \`'start of day'\` | shuruaat par wapas |
| \`'weekday 1'\` | agle Monday par jao (0 = Sunday … 6 = Saturday), ya Monday ho to wahin raho |
| \`'localtime'\`, \`'utc'\` | UTC aur device time zone ke beech badlo |

**Mahine ka aakhri din** ek mashhoor combination hai: \`date(d, 'start of month', '+1 month', '-1 day')\`.`),
  ex('Due dates and month boundaries', 'Due dates aur mahine ki seemayein', c`SELECT order_date,
       date(order_date, '+7 days')                          AS due,
       date(order_date, 'start of month')                   AS month_start,
       date(order_date, 'start of month', '+1 month', '-1 day') AS month_end,
       date(order_date, 'weekday 1')                         AS next_monday
FROM orders
WHERE id IN (1, 6, 9);`, 3,
    `- Order 1 (2026-01-03): due 2026-01-10, month 2026-01-01 to 2026-01-31, next Monday 2026-01-05.
- Order 6 (2026-02-20): due 2026-02-27, month end **2026-02-28** (not a leap year), next Monday 2026-02-23.`,
    `- Order 1 (2026-01-03): due 2026-01-10, mahina 2026-01-01 se 2026-01-31, agla Monday 2026-01-05.
- Order 6 (2026-02-20): due 2026-02-27, month end **2026-02-28** (leap year nahi), agla Monday 2026-02-23.`),
  ex('Adding time', 'Time jodna', c`SELECT datetime('2026-03-15 09:30:00', '+90 minutes') AS meeting_ends,
       datetime('2026-03-15 23:30:00', '+1 hour')     AS past_midnight,
       date('2024-02-28', '+1 day')                   AS leap,
       date('2026-02-28', '+1 day')                   AS not_leap;`, 1,
    `- 11:00:00 the same day; 2026-03-16 00:30:00 (the date rolls over); 2024-02-29 (leap year); 2026-03-01.`,
    `- Usi din 11:00:00; 2026-03-16 00:30:00 (date aage badh gayi); 2024-02-29 (leap year); 2026-03-01.`),
  warn(`**Month overflow:** \`date('2026-01-31', '+1 month')\` gives **2026-03-03**, because "31 February" doesn't exist and the extra days spill over. For "the same day next month, or the last day if it doesn't exist", go to the start of the month first, or check with \`'start of month'\` arithmetic. MySQL's \`DATE_ADD('2026-01-31', INTERVAL 1 MONTH)\` returns 2026-02-28 instead.`,
    `**Month overflow:** \`date('2026-01-31', '+1 month')\` **2026-03-03** deta hai, kyunki "31 February" hota hi nahi aur extra din aage beh jaate hain. "Agle mahine wahi din, na ho to aakhri din" ke liye pehle mahine ki shuruaat par jao, ya \`'start of month'\` hisaab se check karo. MySQL ka \`DATE_ADD('2026-01-31', INTERVAL 1 MONTH)\` iski jagah 2026-02-28 deta hai.`),

  h('Pieces of a date: strftime()', 'Date ke hisse: strftime()'),
  p(`\`strftime(format, t)\` formats a date using **% codes** (the same idea as Python's \`datetime.strftime\`):

| Code | Meaning | For 2026-03-15 21:05:09 |
|---|---|---|
| \`%Y\` | year | 2026 |
| \`%m\` | month 01–12 | 03 |
| \`%d\` | day 01–31 | 15 |
| \`%H\`, \`%M\`, \`%S\` | hour 00–23, minute, second | 21, 05, 09 |
| \`%w\` | weekday, **0 = Sunday** … 6 = Saturday | 0 |
| \`%j\` | day of the year 001–366 | 074 |
| \`%W\` | week of the year 00–53 (weeks start Monday) | 10 |
| \`%s\` | Unix seconds | |

The result is **text**: \`strftime('%m', d)\` is \`'03'\`, not 3. Use \`CAST(strftime('%m', d) AS INTEGER)\` when you need a number. \`strftime('%Y-%m', d)\` gives \`'2026-03'\`, the standard key for **monthly reports**.`,
    `\`strftime(format, t)\` date ko **% codes** se format karta hai (Python ke \`datetime.strftime\` jaisa idea):

| Code | Matlab | 2026-03-15 21:05:09 ke liye |
|---|---|---|
| \`%Y\` | saal | 2026 |
| \`%m\` | mahina 01–12 | 03 |
| \`%d\` | din 01–31 | 15 |
| \`%H\`, \`%M\`, \`%S\` | ghanta 00–23, minute, second | 21, 05, 09 |
| \`%w\` | weekday, **0 = Sunday** … 6 = Saturday | 0 |
| \`%j\` | saal ka din 001–366 | 074 |
| \`%W\` | saal ka hafta 00–53 (hafta Monday se) | 10 |
| \`%s\` | Unix seconds | |

Result **text** hai: \`strftime('%m', d)\`, \`'03'\` hai, 3 nahi. Number chahiye to \`CAST(strftime('%m', d) AS INTEGER)\` use karo. \`strftime('%Y-%m', d)\`, \`'2026-03'\` deta hai, **monthly reports** ki standard key.`),
  ex('Year, month and weekday of each sale', 'Har sale ka saal, mahina aur weekday', c`SELECT id, sale_date,
       strftime('%Y', sale_date)    AS year,
       strftime('%m', sale_date)    AS month,
       strftime('%Y-%m', sale_date) AS year_month,
       strftime('%w', sale_date)    AS weekday
FROM sales
WHERE id <= 4;`, 4,
    `- Sale 1 on 2026-01-05 → '2026', '01', '2026-01', '1' (a Monday).`,
    `- Sale 1, 2026-01-05 ko → '2026', '01', '2026-01', '1' (Monday).`),
  ex('Weekend orders', 'Weekend ke orders', c`SELECT id, order_date, strftime('%w', order_date) AS wd
FROM orders
WHERE strftime('%w', order_date) IN ('0', '6');`, 7,
    `- %w is text, so compare with '0' and '6' in quotes. Orders 1, 2, 10, 11, 12 were on Saturdays and 4, 5 on a Sunday → **7 rows**.`,
    `- %w text hai, isliye quotes mein '0' aur '6' se compare karo. Orders 1, 2, 10, 11, 12 Saturday ko aur 4, 5 Sunday ko → **7 rows**.`),
  ex('Weekday names with CASE', 'CASE se weekday ke naam', c`SELECT order_date,
       CASE strftime('%w', order_date)
         WHEN '0' THEN 'Sun' WHEN '1' THEN 'Mon' WHEN '2' THEN 'Tue'
         WHEN '3' THEN 'Wed' WHEN '4' THEN 'Thu' WHEN '5' THEN 'Fri'
         ELSE 'Sat'
       END AS day_name
FROM orders
ORDER BY id
LIMIT 4;`, 4,
    `- SQLite has no day-name function, so a simple CASE maps the number to a name: Sat, Sat, Thu, Sun. (MySQL has \`DAYNAME()\`, PostgreSQL \`to_char(d, 'Dy')\`.)`,
    `- SQLite mein day-name function nahi, isliye simple CASE number ko naam deta hai: Sat, Sat, Thu, Sun. (MySQL mein \`DAYNAME()\`, PostgreSQL mein \`to_char(d, 'Dy')\`.)`),

  h('Differences between dates', 'Dates ke beech antar'),
  p(`Subtract two \`julianday()\` values to get the number of **days** between them (with a fraction if times are involved). For hours multiply by 24, for minutes by 1440. **Years of service / age** is roughly days ÷ 365.25, cut with \`CAST(… AS INTEGER)\`. An exact age compares the year, then whether this year's birthday has passed: \`strftime('%Y', today) - strftime('%Y', born) - (strftime('%m-%d', today) < strftime('%m-%d', born))\`.`,
    `Do \`julianday()\` values ghataao to unke beech **din** milte hain (time ho to fraction ke saath). Ghante ke liye 24 se, minutes ke liye 1440 se guna karo. **Seva ke saal / umar** lagbhag din ÷ 365.25 hai, \`CAST(… AS INTEGER)\` se kaat ke. Exact umar pehle saal compare karti hai, phir ki is saal ka birthday nikla ya nahi: \`strftime('%Y', today) - strftime('%Y', born) - (strftime('%m-%d', today) < strftime('%m-%d', born))\`.`),
  ex('Days from order to payment', 'Order se payment tak din', c`SELECT o.id, o.order_date, p.paid_on,
       julianday(p.paid_on) - julianday(o.order_date) AS days_to_pay
FROM orders o
JOIN payments p ON p.order_id = o.id
WHERE o.id IN (3, 5, 6);`, 4,
    `- (This uses a JOIN, coming soon: it just puts each payment next to its order.)
- Order 3: paid a day later (1.0). Order 5: 1.0. Order 6 was paid in two parts: 0.0 and 5.0 days after the order.`,
    `- (Isme JOIN hai, jaldi aayega: ye bas har payment ko uske order ke saath rakhta hai.)
- Order 3: ek din baad bhugtan (1.0). Order 5: 1.0. Order 6 do hisson mein: order ke 0.0 aur 5.0 din baad.`),
  ex('Years of service on 1 January 2026', '1 January 2026 tak seva ke saal', c`SELECT name, joined_on,
       CAST((julianday('2026-01-01') - julianday(joined_on)) / 365.25 AS INTEGER) AS years
FROM employees
ORDER BY years DESC, name
LIMIT 4;`, 4,
    `- Neha (2018-06-01) has 7 full years; Tanvi (2019-12-02) and Vikram (2019-09-23) have 6; Farah (2020-11-12) has 5 and comes before Rahul by name.
- A fixed date such as '2026-01-01' makes the result repeatable (with 'now' it would change daily).`,
    `- Neha (2018-06-01) ke 7 poore saal; Tanvi (2019-12-02) aur Vikram (2019-09-23) ke 6; Farah (2020-11-12) ke 5 aur naam se Rahul se pehle.
- '2026-01-01' jaisi fixed date result ko har baar same rakhti hai ('now' ke saath roz badalta).`),
  ex('Hours between two timestamps', 'Do timestamps ke beech ghante', c`SELECT ROUND((julianday('2026-03-15 18:45:00') - julianday('2026-03-15 09:30:00')) * 24, 2) AS hours,
       (unixepoch('2026-03-15 18:45:00') - unixepoch('2026-03-15 09:30:00')) / 60 AS minutes;`, 1,
    `- 9.25 hours = 555 minutes. Unix seconds give exact whole-number differences.`,
    `- 9.25 ghante = 555 minutes. Unix seconds exact poore-number antar dete hain.`),

  h('Filtering by date ranges', 'Date ranges se filter'),
  p(`- A whole month: \`d >= '2026-03-01' AND d < '2026-04-01'\` (safe even when the column holds times). \`strftime('%Y-%m', d) = '2026-03'\` reads nicely but can't use an index.
- "In the 30 days before 2026-04-01": \`d >= date('2026-04-01', '-30 days') AND d < '2026-04-01'\`.
- In real apps, use \`date('now', '-30 days')\` for "the last 30 days".`,
    `- Poora mahina: \`d >= '2026-03-01' AND d < '2026-04-01'\` (column mein time ho tab bhi safe). \`strftime('%Y-%m', d) = '2026-03'\` padhne mein achha hai lekin index use nahi kar sakta.
- "2026-04-01 se pehle ke 30 din": \`d >= date('2026-04-01', '-30 days') AND d < '2026-04-01'\`.
- Asli apps mein "pichhle 30 din" ke liye \`date('now', '-30 days')\` use karo.`),
  ex('Sales in the 30 days before 1 April', '1 April se pehle ke 30 dinon ki sales', c`SELECT id, sale_date, amount
FROM sales
WHERE sale_date >= date('2026-04-01', '-30 days')
  AND sale_date <  '2026-04-01';`, 5,
    `- \`date('2026-04-01', '-30 days')\` is 2026-03-02. Sales 11 to 15 (4 to 29 March) → **5 rows**.`,
    `- \`date('2026-04-01', '-30 days')\` 2026-03-02 hai. Sales 11 se 15 (4 se 29 March) → **5 rows**.`),

  h('Dates in MySQL and PostgreSQL', 'MySQL aur PostgreSQL mein dates'),
  p(`MySQL and PostgreSQL have real \`DATE\`, \`TIME\`, \`DATETIME\` / \`TIMESTAMP\` types and many more functions:

| Need | MySQL | PostgreSQL |
|---|---|---|
| now / today | \`NOW()\`, \`CURDATE()\`, \`UTC_TIMESTAMP()\` | \`now()\`, \`CURRENT_DATE\` |
| add | \`DATE_ADD(d, INTERVAL 7 DAY)\`, \`d + INTERVAL 1 MONTH\` | \`d + INTERVAL '7 days'\` |
| difference in days | \`DATEDIFF(a, b)\` | \`a - b\` (dates) or \`AGE(a, b)\` |
| difference in units | \`TIMESTAMPDIFF(MONTH, a, b)\` | \`EXTRACT(EPOCH FROM a - b)\` |
| parts | \`YEAR(d)\`, \`MONTH(d)\`, \`DAY(d)\`, \`DAYNAME(d)\`, \`WEEKDAY(d)\` | \`EXTRACT(YEAR FROM d)\`, \`date_part('dow', d)\` |
| format | \`DATE_FORMAT(d, '%d %b %Y')\` | \`to_char(d, 'DD Mon YYYY')\` |
| start of month | \`DATE_FORMAT(d, '%Y-%m-01')\` | \`date_trunc('month', d)\` |
| last day of month | \`LAST_DAY(d)\` | \`date_trunc('month', d) + INTERVAL '1 month - 1 day'\` |
| text → date | \`STR_TO_DATE('15/03/2026', '%d/%m/%Y')\` | \`to_date('15/03/2026', 'DD/MM/YYYY')\` |

**Time zones**: store times in **UTC** (PostgreSQL \`TIMESTAMPTZ\`, MySQL \`TIMESTAMP\`) and convert to the user's zone only when showing them (\`CONVERT_TZ\` in MySQL, \`AT TIME ZONE 'Asia/Kolkata'\` in PostgreSQL).`,
    `MySQL aur PostgreSQL mein asli \`DATE\`, \`TIME\`, \`DATETIME\` / \`TIMESTAMP\` types aur bahut zyada functions hain:

| Zaroorat | MySQL | PostgreSQL |
|---|---|---|
| abhi / aaj | \`NOW()\`, \`CURDATE()\`, \`UTC_TIMESTAMP()\` | \`now()\`, \`CURRENT_DATE\` |
| jodna | \`DATE_ADD(d, INTERVAL 7 DAY)\`, \`d + INTERVAL 1 MONTH\` | \`d + INTERVAL '7 days'\` |
| dinon mein antar | \`DATEDIFF(a, b)\` | \`a - b\` (dates) ya \`AGE(a, b)\` |
| units mein antar | \`TIMESTAMPDIFF(MONTH, a, b)\` | \`EXTRACT(EPOCH FROM a - b)\` |
| hisse | \`YEAR(d)\`, \`MONTH(d)\`, \`DAY(d)\`, \`DAYNAME(d)\`, \`WEEKDAY(d)\` | \`EXTRACT(YEAR FROM d)\`, \`date_part('dow', d)\` |
| format | \`DATE_FORMAT(d, '%d %b %Y')\` | \`to_char(d, 'DD Mon YYYY')\` |
| mahine ki shuruaat | \`DATE_FORMAT(d, '%Y-%m-01')\` | \`date_trunc('month', d)\` |
| mahine ka aakhri din | \`LAST_DAY(d)\` | \`date_trunc('month', d) + INTERVAL '1 month - 1 day'\` |
| text → date | \`STR_TO_DATE('15/03/2026', '%d/%m/%Y')\` | \`to_date('15/03/2026', 'DD/MM/YYYY')\` |

**Time zones**: samay **UTC** mein rakho (PostgreSQL \`TIMESTAMPTZ\`, MySQL \`TIMESTAMP\`) aur user ke zone mein sirf dikhate waqt badlo (MySQL mein \`CONVERT_TZ\`, PostgreSQL mein \`AT TIME ZONE 'Asia/Kolkata'\`).`),
  other('Monthly revenue in MySQL and PostgreSQL', 'MySQL aur PostgreSQL mein monthly revenue', c`-- MySQL
SELECT DATE_FORMAT(sale_date, '%Y-%m') AS month, SUM(amount) FROM sales GROUP BY month;
-- PostgreSQL
SELECT date_trunc('month', sale_date) AS month, SUM(amount) FROM sales GROUP BY month;`),
  tip(`Indian dates are often written \`15/03/2026\` or \`15-03-2026\`. Convert them to ISO \`2026-03-15\` once, when you load the data (\`substr\` pieces joined with \`||\`, or \`STR_TO_DATE\` in MySQL); every comparison and sort is then correct.`,
    `Indian dates aksar \`15/03/2026\` ya \`15-03-2026\` likhi jaati hain. Data load karte waqt ek baar unhe ISO \`2026-03-15\` mein badlo (\`substr\` ke tukde \`||\` se jodkar, ya MySQL mein \`STR_TO_DATE\`); phir har tulna aur sort sahi rehta hai.`),
  ex('Turning 15/03/2026 into ISO', '15/03/2026 ko ISO banana', c`SELECT substr('15/03/2026', 7, 4) || '-' || substr('15/03/2026', 4, 2) || '-' || substr('15/03/2026', 1, 2) AS iso;`, 1,
    `- Year (characters 7–10), month (4–5), day (1–2) → '2026-03-15'.`,
    `- Saal (characters 7–10), mahina (4–5), din (1–2) → '2026-03-15'.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT date('2026-03-15', '+10 days');", '2026-03-25', 'Ten days later.', 'Das din baad.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT date('2026-12-25', 'start of month');", '2026-12-01', 'The first of the month.', 'Mahine ki pehli tareekh.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT date('2026-04-10', 'start of month', '+1 month', '-1 day');", '2026-04-30', 'The last day of April.', 'April ka aakhri din.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT strftime('%m', '2026-11-05');", 11, 'The month as two-digit text.', 'Mahina do-digit text mein.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT julianday('2026-03-10') - julianday('2026-03-01');", 9, 'Nine days apart.', 'Nau din ka antar.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT strftime('%w', '2026-03-16');", 1, '16 March 2026 is a Monday (0 is Sunday).', '16 March 2026 Monday hai (0 Sunday).'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT date('2026-01-31', '+1 month');", '2026-03-03', 'There is no 31 February; the days overflow into March.', '31 February nahi hota; din March mein beh jaate hain.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT * FROM sales WHERE strftime('%m', sale_date) = '05';", 4, 'Sales 21, 22, 23, 24 are in May.', 'Sales 21, 22, 23, 24 May mein hain.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT * FROM employees WHERE strftime('%Y', joined_on) = '2024';", 2, 'Amit and Siddharth.', 'Amit aur Siddharth.'),
    mcq('Which MySQL function gives the number of days between two dates?', 'Do dates ke beech din kaunsa MySQL function deta hai?', ['DAYS()', 'DATEDIFF()', 'DATE_SUB()', 'julianday()'], 1, 'DATEDIFF(a, b) = a − b in days.', 'DATEDIFF(a, b) = a − b dinon mein.'),
    mcq('What does `%w` return for a Sunday?', 'Sunday ke liye `%w` kya lautata hai?', ['0', '1', '7', 'Sun'], 0, 'Sunday is 0, Saturday is 6.', 'Sunday 0, Saturday 6.'),
    mcq("In which time zone is SQLite's 'now'?", "SQLite ka 'now' kis time zone mein hai?", ['UTC', ['India time', 'India time'], ['The server\'s local time', 'Server ka local time']], 0, "Add 'localtime' to convert.", "Badalne ke liye 'localtime' jodo."),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each order\'s `id`, `order_date` and the date **10 days later** named `follow_up`.', 'Har order ka `id`, `order_date` aur **10 din baad** ki date, naam `follow_up`.', c`SELECT id, order_date, date(order_date, '+10 days') AS follow_up FROM orders;`, c`SELECT id, order_date,
FROM orders;`),
  task('Show each employee\'s `name` and their **one-year work anniversary** after joining, named `anniversary`.', 'Har employee ka `name` aur join ke baad **pehli work anniversary**, naam `anniversary`.', c`SELECT name, date(joined_on, '+1 year') AS anniversary FROM employees;`),
  task('Show each sale\'s `id` and the **first day of its month**, named `month_start`.', 'Har sale ka `id` aur uske **mahine ka pehla din**, naam `month_start`.', c`SELECT id, date(sale_date, 'start of month') AS month_start FROM sales;`),
  task('Show each sale\'s `id` and the **last day of its month**, named `month_end`.', 'Har sale ka `id` aur uske **mahine ka aakhri din**, naam `month_end`.', c`SELECT id, date(sale_date, 'start of month', '+1 month', '-1 day') AS month_end FROM sales;`),
  task('Show each customer\'s `name` and the **year** they joined (text), named `year`.', 'Har customer ka `name` aur join ka **saal** (text), naam `year`.', c`SELECT name, strftime('%Y', joined_on) AS year FROM customers;`),
  task('Show each sale\'s `id` and its month as `YYYY-MM`, named `ym`.', 'Har sale ka `id` aur uska mahina `YYYY-MM` roop mein, naam `ym`.', c`SELECT id, strftime('%Y-%m', sale_date) AS ym FROM sales;`),
  task('Show each enrollment\'s `student_id` and the month **as a number** (`CAST(strftime(\'%m\', enrolled_on) AS INTEGER)`), named `month`.', 'Har enrollment ka `student_id` aur mahina **number** ki tarah, naam `month`.', c`SELECT student_id, CAST(strftime('%m', enrolled_on) AS INTEGER) AS month FROM enrollments;`),
  task('Show `id` and `sale_date` of sales made in **February 2026** using `strftime(\'%Y-%m\', …)`.', '`strftime(\'%Y-%m\', …)` se **February 2026** ki sales ka `id` aur `sale_date`.', c`SELECT id, sale_date FROM sales WHERE strftime('%Y-%m', sale_date) = '2026-02';`),
  task('Show `id` and `sale_date` of sales made in **June 2026** using the safe range `>= … AND < …`.', 'Safe range `>= … AND < …` se **June 2026** ki sales ka `id` aur `sale_date`.', c`SELECT id, sale_date FROM sales WHERE sale_date >= '2026-06-01' AND sale_date < '2026-07-01';`),
  task('Show `id` and `order_date` of orders placed on a **Saturday**.', '**Saturday** ko diye gaye orders ka `id` aur `order_date`.', c`SELECT id, order_date FROM orders WHERE strftime('%w', order_date) = '6';`),
  task('Show `user_id` and `login_date` of logins that happened on a **weekday** (Monday–Friday).', '**Weekday** (Monday–Friday) ke logins ka `user_id` aur `login_date`.', c`SELECT user_id, login_date FROM logins WHERE strftime('%w', login_date) NOT IN ('0', '6');`),
  task('Show each employee\'s `name` and the **number of days** from joining to 2026-01-01, named `days`.', 'Har employee ka `name` aur join se 2026-01-01 tak **din**, naam `days`.', c`SELECT name, julianday('2026-01-01') - julianday(joined_on) AS days FROM employees;`),
  task('Show each employee\'s `name` and **full years of service** on 2026-01-01 (days / 365.25, cut), named `years`.', 'Har employee ka `name` aur 2026-01-01 tak **poore saal ki seva** (din / 365.25, kata), naam `years`.', c`SELECT name, CAST((julianday('2026-01-01') - julianday(joined_on)) / 365.25 AS INTEGER) AS years FROM employees;`),
  task('Show `name` and `joined_on` of employees who had **more than 5 full years** of service on 2026-01-01.', 'Jinki 2026-01-01 tak **5 se zyada poore saal** ki seva thi un employees ka `name` aur `joined_on`.', c`SELECT name, joined_on FROM employees WHERE (julianday('2026-01-01') - julianday(joined_on)) / 365.25 > 5;`),
  task('Show each enrollment\'s `student_id`, `course_id` and the **day of the year** of `enrolled_on` (`%j`), named `day_no`.', 'Har enrollment ka `student_id`, `course_id` aur `enrolled_on` ka **saal ka din** (`%j`), naam `day_no`.', c`SELECT student_id, course_id, strftime('%j', enrolled_on) AS day_no FROM enrollments;`),
  task('Show each order\'s `id` and its date written as **DD/MM/YYYY**, named `indian_date`.', 'Har order ka `id` aur date **DD/MM/YYYY** roop mein, naam `indian_date`.', c`SELECT id, strftime('%d/%m/%Y', order_date) AS indian_date FROM orders;`),
  task('Show `id`, `sale_date` of sales in the **14 days before 2026-03-01** (from 2026-02-15 up to but not including 2026-03-01), using `date(\'2026-03-01\', \'-14 days\')`.', '**2026-03-01 se pehle ke 14 dinon** (2026-02-15 se, 2026-03-01 ko chhodkar) ki sales ka `id`, `sale_date`, `date(\'2026-03-01\', \'-14 days\')` se.', c`SELECT id, sale_date FROM sales WHERE sale_date >= date('2026-03-01', '-14 days') AND sale_date < '2026-03-01';`),
  task('Without a table, show the time **2 hours 15 minutes** after `\'2026-03-15 22:00:00\'`, named `ends`.', 'Bina table ke `\'2026-03-15 22:00:00\'` ke **2 ghante 15 minute** baad ka samay, naam `ends`.', c`SELECT datetime('2026-03-15 22:00:00', '+2 hours', '+15 minutes') AS ends;`),
  task('Show each weather row\'s `record_date` and the **weekday name** (Sun…Sat via CASE on `%w`), named `day`, for Delhi.', 'Delhi ki har weather row ka `record_date` aur **weekday naam** (`%w` par CASE se Sun…Sat), naam `day`.', c`SELECT record_date, CASE strftime('%w', record_date) WHEN '0' THEN 'Sun' WHEN '1' THEN 'Mon' WHEN '2' THEN 'Tue' WHEN '3' THEN 'Wed' WHEN '4' THEN 'Thu' WHEN '5' THEN 'Fri' ELSE 'Sat' END AS day FROM weather WHERE city = 'Delhi';`),
  task('Show each transaction\'s `id`, `txn_date` and the **week number** of the year (`%W`), named `week`.', 'Har transaction ka `id`, `txn_date` aur saal ka **week number** (`%W`), naam `week`.', c`SELECT id, txn_date, strftime('%W', txn_date) AS week FROM transactions;`),
);
