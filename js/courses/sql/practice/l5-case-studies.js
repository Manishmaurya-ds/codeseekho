// SQL › Practice › Analytics and ML case studies. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

const FUNNEL = c`CREATE TABLE app_events (user_id INTEGER, event TEXT, event_time TEXT);
INSERT INTO app_events VALUES
  (1, 'visit', '2026-05-01 10:00'), (1, 'signup', '2026-05-01 10:05'), (1, 'add_to_cart', '2026-05-01 10:20'), (1, 'purchase', '2026-05-01 10:30'),
  (2, 'visit', '2026-05-01 11:00'), (2, 'signup', '2026-05-01 11:10'),
  (3, 'visit', '2026-05-02 09:00'),
  (4, 'visit', '2026-05-02 12:00'), (4, 'signup', '2026-05-02 12:01'), (4, 'add_to_cart', '2026-05-02 12:30'),
  (5, 'visit', '2026-05-03 08:00'), (5, 'signup', '2026-05-03 08:02'), (5, 'add_to_cart', '2026-05-03 08:10'), (5, 'purchase', '2026-05-03 08:15'),
  (6, 'visit', '2026-05-03 18:00'), (6, 'visit', '2026-05-03 18:40'),
  (7, 'visit', '2026-05-04 07:30'), (7, 'signup', '2026-05-04 07:35'), (7, 'add_to_cart', '2026-05-04 07:50');
`;

export default lesson('sql-case-studies', 'Case studies: business analytics and ML features with SQL', 'Case studies: SQL se business analytics aur ML features',
  p(`This final lesson puts everything together the way it's used at work. Each problem is a real question a manager, product team or ML engineer asks, and the answer is one well-built query:

- **E-commerce KPIs**: revenue, orders, average order value (AOV), repeat-purchase rate, revenue share (Pareto / ABC analysis).
- **Customer analytics**: RFM segmentation (recency, frequency, monetary), cohorts and retention, churn.
- **Product analytics**: funnels and conversion rates, daily active users, time between steps.
- **Finance and operations**: running balances, month-over-month growth, moving averages, anomalies.
- **Machine learning**: one-row-per-entity **feature tables**, labels, a deterministic train/test split, and data-quality checks, all done in SQL before the data goes to pandas or scikit-learn.

Read each task, decide what one output row means, then build it step by step with CTEs.`,
    `Ye aakhri lesson sab kuch waise jodta hai jaise kaam par use hota hai. Har problem ek asli sawaal hai jo manager, product team ya ML engineer poochhta hai, aur jawab ek achhi bani query hai:

- **E-commerce KPIs**: revenue, orders, average order value (AOV), repeat-purchase rate, revenue share (Pareto / ABC analysis).
- **Customer analytics**: RFM segmentation (recency, frequency, monetary), cohorts aur retention, churn.
- **Product analytics**: funnels aur conversion rates, daily active users, steps ke beech ka samay.
- **Finance aur operations**: running balances, month-over-month growth, moving averages, anomalies.
- **Machine learning**: har entity ki ek row wali **feature tables**, labels, pakka train/test split, aur data-quality checks, sab SQL mein, data pandas ya scikit-learn mein jaane se pehle.

Har task padho, tay karo ki ek output row ka matlab kya hai, phir CTEs se kadam-dar-kadam banao.`),

  h('Case 1: a conversion funnel', 'Case 1: conversion funnel'),
  ex('How many users reach each step?', 'Har kadam tak kitne users pahunchte hain?', FUNNEL + c`
WITH steps AS (
  SELECT 1 AS step_no, 'visit' AS step UNION ALL
  SELECT 2, 'signup' UNION ALL
  SELECT 3, 'add_to_cart' UNION ALL
  SELECT 4, 'purchase'
),
counts AS (
  SELECT s.step_no, s.step, COUNT(DISTINCT e.user_id) AS users
  FROM steps s
  LEFT JOIN app_events e ON e.event = s.step
  GROUP BY s.step_no, s.step
)
SELECT step, users,
       ROUND(100.0 * users / FIRST_VALUE(users) OVER (ORDER BY step_no), 1) AS pct_of_visitors,
       ROUND(100.0 * users / LAG(users) OVER (ORDER BY step_no), 1)          AS pct_of_previous
FROM counts
ORDER BY step_no;`, 4,
    `- A small \`steps\` CTE fixes the funnel order (text sorting would put add_to_cart first). \`COUNT(DISTINCT user_id)\` counts users, not events (user 6 visited twice).
- 7 visitors → 5 signups (71.4%) → 4 carts (80% of signups) → 2 purchases: **28.6%** of visitors buy, and only half of the carts convert. The biggest drop tells the product team where to look.`,
    `- Chhota \`steps\` CTE funnel ka kram tay karta hai (text sorting add_to_cart ko pehle rakh deti). \`COUNT(DISTINCT user_id)\` users ginta hai, events nahi (user 6 ne do baar visit kiya).
- 7 visitors → 5 signups (71.4%) → 4 carts (signups ka 80%) → 2 purchases: **28.6%** visitors khareedte hain, aur sirf aadhe carts convert hote hain. Sabse badi girawat product team ko batati hai kahan dekhna hai.`),
  h('Case 2: an ML feature table', 'Case 2: ML feature table'),
  ex('One row per customer, ready for a model', 'Har customer ki ek row, model ke liye taiyaar', c`WITH o AS (
  SELECT o.customer_id, o.order_date, o.quantity * p.price AS value
  FROM orders o JOIN products p ON p.id = o.product_id
)
SELECT c.id                                                  AS customer_id,
       COUNT(o.value)                                        AS n_orders,
       COALESCE(SUM(o.value), 0)                             AS total_spend,
       ROUND(COALESCE(AVG(o.value), 0), 1)                   AS avg_order_value,
       CAST(julianday('2026-06-30') - julianday(MAX(o.order_date)) AS INTEGER) AS days_since_last,
       (SELECT COUNT(*) FROM logins l WHERE l.user_id = c.id) AS n_logins,
       CASE WHEN MAX(o.order_date) >= '2026-04-01' THEN 1 ELSE 0 END AS label_active_q2
FROM customers c
LEFT JOIN o ON o.customer_id = c.id
GROUP BY c.id
ORDER BY c.id;`, 6,
    `- **Features** describe each customer up to a cut-off date (2026-06-30): order count, spend, average order value, recency in days, logins. The **label** (did they buy in Q2?) is what a model would learn to predict.
- Exactly one row per customer, numeric columns, no NULLs (COALESCE): this is the shape pandas \`read_sql\` → scikit-learn expects. In real projects the label must come from a period **after** the features to avoid leakage.`,
    `- **Features** har customer ko cut-off date (2026-06-30) tak batate hain: order count, spend, average order value, din mein recency, logins. **Label** (kya Q2 mein khareeda?) wo hai jo model predict karna seekhega.
- Har customer ki bilkul ek row, numeric columns, NULLs nahi (COALESCE): pandas \`read_sql\` → scikit-learn yahi shakal maangta hai. Asli projects mein leakage se bachne ke liye label features ke **baad** ke samay se aana chahiye.`),

  quiz(
    mcq('Average order value (AOV) is…', 'Average order value (AOV) hai…', [['Total revenue ÷ number of orders', 'Kul revenue ÷ orders ki ginti'], ['Total revenue ÷ customers', 'Kul revenue ÷ customers'], ['Max order value', 'Sabse bada order']], 0, 'Revenue per customer is ARPU-like, not AOV.', 'Har customer ka revenue ARPU jaisa hai, AOV nahi.'),
    mcq('RFM stands for…', 'RFM ka matlab…', ['Recency, Frequency, Monetary', 'Revenue, Funnel, Margin', 'Rank, Filter, Merge'], 0, 'How recently, how often, how much.', 'Kitna haal mein, kitni baar, kitna.'),
    mcq('In a funnel, why COUNT(DISTINCT user_id)?', 'Funnel mein COUNT(DISTINCT user_id) kyun?', [['A user can fire the same event several times', 'Ek user same event kai baar bhej sakta hai'], ['It is faster', 'Tez hai'], ['NULLs', 'NULLs']], 0, 'We count people, not clicks.', 'Hum log ginte hain, clicks nahi.'),
    mcq('A deterministic train/test split in SQL can use…', 'SQL mein pakka train/test split kya use kar sakta hai?', [['id % 5 = 0 for test (or a hash of the id)', 'test ke liye id % 5 = 0 (ya id ka hash)'], ['RANDOM() every time', 'Har baar RANDOM()'], ['ORDER BY name', 'ORDER BY name']], 0, 'The same rows land in test on every run.', 'Har run mein same rows test mein jaati hain.'),
    mcq('Label leakage happens when…', 'Label leakage kab hota hai?', [['Features use information from after the prediction time', 'Features prediction ke samay ke baad ki jaankari use karte hain'], ['There are NULLs', 'NULLs hon'], ['The table is big', 'Table badi ho']], 0, 'The model looks great in testing and fails in production.', 'Model testing mein badhiya, production mein fail.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', FUNNEL + "SELECT DISTINCT user_id FROM app_events WHERE event = 'purchase';", 2, 'Users 1 and 5.', 'Users 1 aur 5.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT COUNT(*) FROM (SELECT customer_id FROM orders GROUP BY customer_id HAVING COUNT(*) >= 2);", 5, 'Every customer except Nikhil ordered at least twice.', 'Nikhil ke siva har customer ne kam se kam do baar order kiya.'),
    mcq('Pareto (80/20) analysis checks…', 'Pareto (80/20) analysis kya check karta hai?', [['What share of revenue comes from the top share of products/customers', 'Top products/customers ke hisse se revenue ka kitna hissa aata hai'], ['Average prices', 'Average prices'], ['Null counts', 'Null counts']], 0, 'Cumulative share sorted from biggest down.', 'Sabse bade se neeche sorted cumulative hissa.'),
  ),

  h('Practice: business and ML questions', 'Practice: business aur ML sawaal'),
  task('**KPI card**: total revenue `revenue`, number of orders `orders`, number of buying customers `customers` and average order value `aov` (rounded to 1) from orders × products.', '**KPI card**: orders × products se kul revenue `revenue`, orders ki ginti `orders`, khareedne wale customers `customers` aur average order value `aov` (1 tak round).', c`SELECT SUM(o.quantity * p.price) AS revenue, COUNT(*) AS orders, COUNT(DISTINCT o.customer_id) AS customers, ROUND(1.0 * SUM(o.quantity * p.price) / COUNT(*), 1) AS aov FROM orders o JOIN products p ON p.id = o.product_id;`),
  task('**Repeat-purchase rate**: percentage of buying customers with **2 or more** orders, rounded to 1, as `repeat_rate`.', '**Repeat-purchase rate**: **2 ya zyada** orders wale khareedne wale customers ka pratishat, 1 tak round, `repeat_rate` ki tarah.', c`SELECT ROUND(100.0 * SUM(n >= 2) / COUNT(*), 1) AS repeat_rate FROM (SELECT customer_id, COUNT(*) AS n FROM orders GROUP BY customer_id);`),
  task('**Pareto / ABC**: products by revenue with their **cumulative share** of total revenue (rounded to 1) as `name`, `revenue`, `cum_share`, highest revenue first (ties by name); products never ordered excluded.', '**Pareto / ABC**: revenue ke hisaab se products aur kul revenue mein unka **cumulative hissa** (1 tak round) `name`, `revenue`, `cum_share`, sabse zyada revenue pehle (barabari mein name); kabhi order na hue products nahi.', c`WITH r AS (SELECT p.name, SUM(o.quantity * p.price) AS revenue FROM orders o JOIN products p ON p.id = o.product_id GROUP BY p.id, p.name) SELECT name, revenue, ROUND(100.0 * SUM(revenue) OVER (ORDER BY revenue DESC, name) / SUM(revenue) OVER (), 1) AS cum_share FROM r ORDER BY revenue DESC, name;`),
  task('Label each product from the previous query with an **ABC class**: \'A\' if its cum_share ≤ 70, \'B\' if ≤ 90, else \'C\'. Show `name`, `class` in the same order.', 'Pichhli query ke har product ko **ABC class** do: cum_share ≤ 70 ho to \'A\', ≤ 90 to \'B\', warna \'C\'. Same kram mein `name`, `class`.', c`WITH r AS (SELECT p.name, SUM(o.quantity * p.price) AS revenue FROM orders o JOIN products p ON p.id = o.product_id GROUP BY p.id, p.name), s AS (SELECT name, revenue, 100.0 * SUM(revenue) OVER (ORDER BY revenue DESC, name) / SUM(revenue) OVER () AS cum_share FROM r) SELECT name, CASE WHEN cum_share <= 70 THEN 'A' WHEN cum_share <= 90 THEN 'B' ELSE 'C' END AS class FROM s ORDER BY revenue DESC, name;`),
  task('**RFM table** as of 2026-06-30: per customer `customer_id`, `recency_days` (days since last order), `frequency` (orders), `monetary` (spend), ordered by customer_id.', '2026-06-30 tak ki **RFM table**: har customer ka `customer_id`, `recency_days` (aakhri order se din), `frequency` (orders), `monetary` (kharch), customer_id se sorted.', c`SELECT o.customer_id, CAST(julianday('2026-06-30') - julianday(MAX(o.order_date)) AS INTEGER) AS recency_days, COUNT(*) AS frequency, SUM(o.quantity * p.price) AS monetary FROM orders o JOIN products p ON p.id = o.product_id GROUP BY o.customer_id ORDER BY o.customer_id;`),
  task('**RFM segments**: from the RFM table, label customers \'Champion\' (recency ≤ 90 and monetary ≥ 1500), \'At risk\' (recency > 120), else \'Regular\'. Show `customer_id`, `segment` ordered by customer_id.', '**RFM segments**: RFM table se customers ko \'Champion\' (recency ≤ 90 aur monetary ≥ 1500), \'At risk\' (recency > 120), warna \'Regular\' kaho. `customer_id`, `segment` customer_id se sorted.', c`WITH rfm AS (SELECT o.customer_id, julianday('2026-06-30') - julianday(MAX(o.order_date)) AS recency, SUM(o.quantity * p.price) AS monetary FROM orders o JOIN products p ON p.id = o.product_id GROUP BY o.customer_id) SELECT customer_id, CASE WHEN recency <= 90 AND monetary >= 1500 THEN 'Champion' WHEN recency > 120 THEN 'At risk' ELSE 'Regular' END AS segment FROM rfm ORDER BY customer_id;`),
  task('**Cohorts**: group customers by the month of their first order (`cohort`) and count how many of them ordered again in a **later month** (`returned`) and the cohort size (`size`), ordered by cohort.', '**Cohorts**: customers ko pehle order ke mahine (`cohort`) se group karo aur gino kitnon ne **baad ke mahine** mein phir order kiya (`returned`) aur cohort ka size (`size`), cohort se sorted.', c`WITH f AS (SELECT customer_id, MIN(strftime('%Y-%m', order_date)) AS cohort FROM orders GROUP BY customer_id) SELECT f.cohort, COUNT(*) AS size, SUM(EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = f.customer_id AND strftime('%Y-%m', o.order_date) > f.cohort)) AS returned FROM f GROUP BY f.cohort ORDER BY f.cohort;`),
  task('**Funnel conversion**: the starter creates `app_events`. Show the share of **visitors** who **purchased**, rounded to 1, as `conversion_pct`.', '**Funnel conversion**: starter `app_events` banata hai. **Visitors** mein se **purchase** karne walon ka hissa, 1 tak round, `conversion_pct` ki tarah.', FUNNEL + c`SELECT ROUND(100.0 * COUNT(DISTINCT CASE WHEN event = 'purchase' THEN user_id END) / COUNT(DISTINCT CASE WHEN event = 'visit' THEN user_id END), 1) AS conversion_pct FROM app_events;`, FUNNEL),
  task('**Cart abandonment**: users who added to cart but **never purchased** (`user_id`, ordered).', '**Cart abandonment**: jinhone cart mein daala lekin **kabhi purchase nahi** kiya wo users (`user_id`, sorted).', FUNNEL + c`SELECT user_id FROM app_events WHERE event = 'add_to_cart' EXCEPT SELECT user_id FROM app_events WHERE event = 'purchase' ORDER BY user_id;`, FUNNEL),
  task('**Time to purchase**: for buyers, minutes from first visit to purchase: `user_id`, `minutes` ordered by user_id.', '**Purchase tak ka samay**: khareedne walon ke liye pehli visit se purchase tak minute: `user_id`, `minutes` user_id se sorted.', FUNNEL + c`SELECT user_id, CAST(ROUND((julianday(MAX(CASE WHEN event = 'purchase' THEN event_time END)) - julianday(MIN(CASE WHEN event = 'visit' THEN event_time END))) * 24 * 60) AS INTEGER) AS minutes FROM app_events GROUP BY user_id HAVING MAX(event = 'purchase') = 1 ORDER BY user_id;`, FUNNEL),
  task('**Daily active users** in March from `logins` (distinct users per day): `login_date`, `dau` ordered by date.', '`logins` se March ke **daily active users** (har din distinct users): `login_date`, `dau` date se sorted.', c`SELECT login_date, COUNT(DISTINCT user_id) AS dau FROM logins GROUP BY login_date ORDER BY login_date;`),
  task('**Churn list**: customers whose last order was **more than 90 days** before 2026-06-30: `name`, `last_order` ordered by last_order.', '**Churn list**: jinka aakhri order 2026-06-30 se **90 din se zyada** pehle tha wo customers: `name`, `last_order` last_order se sorted.', c`SELECT c.name, MAX(o.order_date) AS last_order FROM customers c JOIN orders o ON o.customer_id = c.id GROUP BY c.id, c.name HAVING julianday('2026-06-30') - julianday(MAX(o.order_date)) > 90 ORDER BY last_order;`),
  task('**3-day moving average** temperature for **Delhi**: `record_date`, `temperature`, `ma3` (average of that day and 2 before, rounded to 1), ordered by date.', '**Delhi** ka **3-din moving average** temperature: `record_date`, `temperature`, `ma3` (us din aur 2 pehle ka average, 1 tak round), date se sorted.', c`SELECT record_date, temperature, ROUND(AVG(temperature) OVER (ORDER BY record_date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1) AS ma3 FROM weather WHERE city = 'Delhi' ORDER BY record_date;`),
  task('**Anomaly detection**: sales whose amount is more than **1.5 standard deviations** from the mean (use `stdev()` and AVG): `id`, `amount` ordered by amount DESC.', '**Anomaly detection**: wo sales jinka amount mean se **1.5 standard deviations** se zyada door hai (`stdev()` aur AVG use karo): `id`, `amount` amount DESC se sorted.', c`WITH s AS (SELECT AVG(amount) AS mu, stdev(amount) AS sd FROM sales) SELECT id, amount FROM sales, s WHERE abs(amount - mu) > 1.5 * sd ORDER BY amount DESC;`),
  task('**Market basket**: pairs of products bought by the **same customer** (each pair once, product a < b) with how many customers bought both: `a`, `b`, `customers` ordered by customers DESC, a, b; top 3.', '**Market basket**: **same customer** ke khareede products ki jodiyan (har jodi ek baar, product a < b) aur kitne customers ne dono khareede: `a`, `b`, `customers` customers DESC, a, b se sorted; top 3.', c`WITH cp AS (SELECT DISTINCT customer_id, product_id FROM orders) SELECT x.product_id AS a, y.product_id AS b, COUNT(*) AS customers FROM cp x JOIN cp y ON y.customer_id = x.customer_id AND x.product_id < y.product_id GROUP BY a, b ORDER BY customers DESC, a, b LIMIT 3;`),
  task('**Payment mix**: share of payment **amount** by method in percent (rounded to 1): `method`, `share_pct` ordered by share_pct DESC.', '**Payment mix**: method ke hisaab se payment **amount** ka pratishat hissa (1 tak round): `method`, `share_pct` share_pct DESC se sorted.', c`SELECT method, ROUND(100.0 * SUM(amount) / (SELECT SUM(amount) FROM payments), 1) AS share_pct FROM payments GROUP BY method ORDER BY share_pct DESC;`),
  task('**ML feature table** for students: `student_id`, `avg_score` (rounded to 1), `subjects_taken`, `n_courses` (enrollments, 0 if none), and label `top_student` = 1 if marks ≥ 90 else 0; all 12 students, ordered by student_id.', 'Students ke liye **ML feature table**: `student_id`, `avg_score` (1 tak round), `subjects_taken`, `n_courses` (enrollments, na hon to 0), aur label `top_student` = 1 agar marks ≥ 90 warna 0; saare 12 students, student_id se sorted.', c`SELECT s.id AS student_id, ROUND((SELECT AVG(score) FROM exam_scores x WHERE x.student_id = s.id), 1) AS avg_score, (SELECT COUNT(*) FROM exam_scores x WHERE x.student_id = s.id) AS subjects_taken, (SELECT COUNT(*) FROM enrollments e WHERE e.student_id = s.id) AS n_courses, CASE WHEN s.marks >= 90 THEN 1 ELSE 0 END AS top_student FROM students s ORDER BY s.id;`),
  task('**Train/test split**: label each student \'test\' when `id % 4 = 0`, else \'train\', and count rows per split: `split`, `n` ordered by split.', '**Train/test split**: har student ko `id % 4 = 0` par \'test\', warna \'train\' kaho, aur har split ki rows gino: `split`, `n` split se sorted.', c`SELECT CASE WHEN id % 4 = 0 THEN 'test' ELSE 'train' END AS split, COUNT(*) AS n FROM students GROUP BY split ORDER BY split;`),
  task('**Data-quality report** for students: percentage of NULLs in `marks`, `city` and `age` (rounded to 1) as `marks_null_pct`, `city_null_pct`, `age_null_pct`.', 'Students ki **data-quality report**: `marks`, `city` aur `age` mein NULLs ka pratishat (1 tak round) `marks_null_pct`, `city_null_pct`, `age_null_pct` ki tarah.', c`SELECT ROUND(100.0 * SUM(marks IS NULL) / COUNT(*), 1) AS marks_null_pct, ROUND(100.0 * SUM(city IS NULL) / COUNT(*), 1) AS city_null_pct, ROUND(100.0 * SUM(age IS NULL) / COUNT(*), 1) AS age_null_pct FROM students;`),
  task('**Salary benchmarking** for HR: each employee\'s salary as a **percent of their department\'s max** (rounded to 0) and their **percentile rank** in the company (`PERCENT_RANK`, rounded to 2): `name`, `pct_of_dept_max`, `company_pct_rank` ordered by company_pct_rank DESC, name.', 'HR ke liye **salary benchmarking**: har employee ki salary **department ke max ka pratishat** (0 tak round) aur company mein unka **percentile rank** (`PERCENT_RANK`, 2 tak round): `name`, `pct_of_dept_max`, `company_pct_rank` company_pct_rank DESC, name se sorted.', c`SELECT name, ROUND(100.0 * salary / MAX(salary) OVER (PARTITION BY department)) AS pct_of_dept_max, ROUND(PERCENT_RANK() OVER (ORDER BY salary), 2) AS company_pct_rank FROM employees ORDER BY company_pct_rank DESC, name;`),
);
