// SQL › Sorting and limiting › DISTINCT: removing duplicate rows. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('distinct', 'DISTINCT: unique values and duplicate rows', 'DISTINCT: unique values aur duplicate rows',
  p(`"Which cities do our employees work in?" If you \`SELECT city FROM employees\` you get 12 rows with Mumbai three times and Bengaluru twice. **\`SELECT DISTINCT\`** removes duplicate rows from the **result**, so each different value (or combination of values) appears once.

Data teams use DISTINCT to list categories, check what values a column really contains before cleaning it (typos like "Delhi" vs "delhi"), count unique customers or unique visitors, and remove repeated rows from messy data. This lesson covers DISTINCT on one and several columns, with ORDER BY and LIMIT, how it treats NULL, \`COUNT(DISTINCT …)\`, and its relationship with \`GROUP BY\`.`,
    `"Humare employees kin cities mein kaam karte hain?" \`SELECT city FROM employees\` karo to 12 rows milti hain jisme Mumbai teen baar aur Bengaluru do baar hai. **\`SELECT DISTINCT\`** **result** se duplicate rows hata deta hai, taaki har alag value (ya values ka combination) ek baar aaye.

Data teams DISTINCT se categories ki list banati hain, safai se pehle dekhti hain ki column mein asal mein kaunsi values hain ("Delhi" vs "delhi" jaise typos), unique customers ya unique visitors ginti hain, aur bikhre data se repeat rows hatati hain. Ye lesson ek aur kai columns par DISTINCT, ORDER BY aur LIMIT ke saath, NULL ke saath bartaav, \`COUNT(DISTINCT …)\`, aur \`GROUP BY\` se iska rishta sikhata hai.`),

  h('DISTINCT on one column', 'Ek column par DISTINCT'),
  ex('Every city, once', 'Har city, ek baar', c`SELECT DISTINCT city
FROM employees;`, 8,
    `- 12 employees, but only **8 different cities**: Bengaluru, Pune, Mumbai, Delhi, Chennai, Lucknow, Hyderabad, Patna.
- \`DISTINCT\` goes **right after SELECT** and applies to the whole row of the result.`,
    `- 12 employees, lekin sirf **8 alag cities**: Bengaluru, Pune, Mumbai, Delhi, Chennai, Lucknow, Hyderabad, Patna.
- \`DISTINCT\` **SELECT ke theek baad** aata hai aur result ki poori row par lagta hai.`),
  ex('Which courses do students take?', 'Students kaunse courses lete hain?', c`SELECT DISTINCT course
FROM students
ORDER BY course;`, 4,
    `- 4 courses, sorted: Cyber Security, Data Science, Machine Learning, Web Development. DISTINCT and ORDER BY work together.`,
    `- 4 courses, sorted: Cyber Security, Data Science, Machine Learning, Web Development. DISTINCT aur ORDER BY saath chalte hain.`),
  ex('Without DISTINCT, for comparison', 'Tulna ke liye DISTINCT ke bina', c`SELECT course
FROM students
ORDER BY course;`, 12,
    `- All **12 rows**, with Data Science appearing 4 times.`,
    `- Saari **12 rows**, Data Science 4 baar.`),

  h('DISTINCT on several columns', 'Kai columns par DISTINCT'),
  p(`With several columns, DISTINCT keeps each **combination** once. \`SELECT DISTINCT department, city\` gives every (department, city) pair that exists: Sales–Mumbai and Sales–Delhi are different pairs, so both stay. DISTINCT **cannot** apply to just one of several columns; for "one row per department, any city" you need \`GROUP BY\`.`,
    `Kai columns ke saath DISTINCT har **combination** ek baar rakhta hai. \`SELECT DISTINCT department, city\` har maujood (department, city) jodi deta hai: Sales–Mumbai aur Sales–Delhi alag jodiyan hain, isliye dono rehti hain. DISTINCT kai columns mein se sirf ek par **nahi** lag sakta; "har department ki ek row, koi bhi city" ke liye \`GROUP BY\` chahiye.`),
  ex('Department and city pairs', 'Department aur city jodiyan', c`SELECT DISTINCT department, city
FROM employees
ORDER BY department, city;`, 10,
    `- 12 rows become **10**: Engineering–Bengaluru (Neha and Rahul) and Sales–Mumbai (Vikram and Pooja) were the only repeats.`,
    `- 12 rows **10** ban gayi: Engineering–Bengaluru (Neha aur Rahul) aur Sales–Mumbai (Vikram aur Pooja) hi repeat the.`),
  ex('Which product sold in which region', 'Kaunsa product kis region mein bika', c`SELECT DISTINCT region, product
FROM sales
ORDER BY region, product;`, 12,
    `- 4 regions × 3 products = 12 possible pairs, and every one occurs at least once → **12 rows** (from 29 sales).`,
    `- 4 regions × 3 products = 12 sambhav jodiyan, aur har ek kam se kam ek baar hai → **12 rows** (29 sales se).`),
  ex('Removing an exact duplicate row', 'Bilkul duplicate row hatana', c`SELECT DISTINCT user_id, login_date
FROM logins
ORDER BY user_id, login_date;`, 15,
    `- User 5 logged in twice on 2026-03-02, so there were 16 rows but only **15 different (user, day)** pairs. This is how you count "active days" instead of "logins".`,
    `- User 5 ne 2026-03-02 ko do baar login kiya, isliye 16 rows thi lekin sirf **15 alag (user, din)** jodiyan. "Logins" ki jagah "active days" aise ginte hain.`),

  h('DISTINCT and NULL', 'DISTINCT aur NULL'),
  p(`For DISTINCT, all NULLs count as **the same value**, so you get at most one NULL row. (This is different from \`=\`, where NULL is never equal to NULL.)`,
    `DISTINCT ke liye saare NULL **ek hi value** maane jaate hain, isliye zyada se zyada ek NULL row milti hai. (Ye \`=\` se alag hai, jahan NULL kabhi NULL ke barabar nahi.)`),
  ex('Distinct managers, including "none"', 'Alag managers, "koi nahi" samet', c`SELECT DISTINCT manager_id
FROM employees
ORDER BY manager_id;`, 5,
    `- Managers 1, 4, 7, 9 plus **one** NULL for the five heads → **5 rows**.`,
    `- Managers 1, 4, 7, 9 plus paanch heads ke liye **ek** NULL → **5 rows**.`),

  h('Counting unique values: COUNT(DISTINCT …)', 'Unique values ginna: COUNT(DISTINCT …)'),
  p(`\`COUNT(DISTINCT column)\` counts how many **different non-NULL** values a column has. It's one of the most-used metrics in analytics: unique customers, unique products sold, daily active users (DAU). The aggregation lessons use it a lot; here is the basic form.`,
    `\`COUNT(DISTINCT column)\` ginta hai ki column mein kitni **alag non-NULL** values hain. Analytics ke sabse zyada use hone wale metrics mein se ek: unique customers, unique beche gaye products, daily active users (DAU). Aggregation lessons ise bahut use karte hain; yahan basic roop hai.`),
  ex('How many different cities and courses?', 'Kitni alag cities aur courses?', c`SELECT COUNT(DISTINCT city)   AS cities,
       COUNT(DISTINCT course) AS courses,
       COUNT(*)               AS students
FROM students;`, 1,
    `- 12 students live in **11** different cities (two in Delhi) and study **4** courses.`,
    `- 12 students **11** alag cities mein rehte hain (do Delhi mein) aur **4** courses padhte hain.`),
  ex('How many customers have ever ordered?', 'Kitne customers ne kabhi order kiya?', c`SELECT COUNT(DISTINCT customer_id) AS buyers
FROM orders;`, 1,
    `- 12 orders but all 6 customers appear at least once → **6**. \`COUNT(customer_id)\` without DISTINCT would say 12.`,
    `- 12 orders lekin saare 6 customers kam se kam ek baar aate hain → **6**. DISTINCT ke bina \`COUNT(customer_id)\` 12 kehta.`),

  h('DISTINCT vs GROUP BY', 'DISTINCT vs GROUP BY'),
  p(`\`SELECT DISTINCT department FROM employees\` and \`SELECT department FROM employees GROUP BY department\` return the same rows. Use **DISTINCT** when you only want the unique values; use **GROUP BY** when you also want a summary per value (count, total, average), which is the next big section. DISTINCT has a cost: the database must sort or hash every row to find repeats, so don't add it "just in case". If a query unexpectedly returns duplicates, the real cause is often a join, not a missing DISTINCT.`,
    `\`SELECT DISTINCT department FROM employees\` aur \`SELECT department FROM employees GROUP BY department\` same rows dete hain. Jab sirf unique values chahiye to **DISTINCT**; jab har value ki summary bhi chahiye (count, total, average) to **GROUP BY**, jo agla bada section hai. DISTINCT ka kharcha hai: repeats dhoondhne ke liye database ko har row sort ya hash karni padti hai, isliye "bas yun hi" mat lagao. Agar query achaanak duplicates de, to asli wajah aksar join hoti hai, DISTINCT ki kami nahi.`),
  ex('Same rows with GROUP BY', 'GROUP BY se wahi rows', c`SELECT department
FROM employees
GROUP BY department;`, 5,
    `- Engineering, HR, Marketing, Sales, Support → **5 rows**, the same as \`SELECT DISTINCT department\`.`,
    `- Engineering, HR, Marketing, Sales, Support → **5 rows**, \`SELECT DISTINCT department\` jaisa.`),
  other('Other databases', 'Doosre databases', c`-- PostgreSQL: one row per department, choosing which row with ORDER BY
SELECT DISTINCT ON (department) department, name, salary
FROM employees
ORDER BY department, salary DESC;      -- the top earner in each department`,
    `- \`DISTINCT ON\` is PostgreSQL only. Elsewhere use window functions (\`ROW_NUMBER()\`), coming later.`,
    `- \`DISTINCT ON\` sirf PostgreSQL mein. Baaki jagah window functions (\`ROW_NUMBER()\`), jo aage aayenge.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT DISTINCT category FROM products;', 3, 'Stationery, Electronics, Accessories.', 'Stationery, Electronics, Accessories.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT DISTINCT rep FROM sales;', 7, 'Ravi, Meena, Arjun, Sara, Kiran, Deepa, Vikas.', 'Ravi, Meena, Arjun, Sara, Kiran, Deepa, Vikas.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT DISTINCT city FROM weather;', 2, 'Delhi and Mumbai.', 'Delhi aur Mumbai.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', 'SELECT DISTINCT region, rep FROM sales;', 7, 'Each rep works in exactly one region.', 'Har rep bilkul ek region mein.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT COUNT(DISTINCT user_id) FROM logins;', 5, 'Customers 1 to 5 logged in; customer 6 never did.', 'Customers 1 se 5 ne login kiya; 6 ne kabhi nahi.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT COUNT(DISTINCT method) FROM payments;', 3, 'UPI, Card, Cash.', 'UPI, Card, Cash.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT COUNT(DISTINCT manager_id) FROM employees;', 4, 'COUNT(DISTINCT) ignores NULL: managers 1, 4, 7, 9.', 'COUNT(DISTINCT) NULL ignore karta hai: managers 1, 4, 7, 9.'),
    mcq('`SELECT DISTINCT a, b` removes rows where…', '`SELECT DISTINCT a, b` kin rows ko hatata hai?', [['a repeats', 'a repeat ho'], ['the pair (a, b) repeats', '(a, b) jodi repeat ho'], ['b repeats', 'b repeat ho']], 1, 'DISTINCT works on the whole result row.', 'DISTINCT poori result row par kaam karta hai.'),
    mcq('How many NULL rows can `SELECT DISTINCT col` return?', '`SELECT DISTINCT col` kitni NULL rows de sakta hai?', ['0', ['At most 1', 'Zyada se zyada 1'], ['One per NULL in the table', 'Table ke har NULL ki ek']], 1, 'DISTINCT treats NULLs as equal.', 'DISTINCT NULLs ko barabar maanta hai.'),
    mcq('Where does DISTINCT go?', 'DISTINCT kahan aata hai?', [['Right after SELECT', 'SELECT ke theek baad'], ['After FROM', 'FROM ke baad'], ['At the end', 'Aakhir mein']], 0, 'SELECT DISTINCT col1, col2 …', 'SELECT DISTINCT col1, col2 …'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each **different** `category` of products once.', 'Products ki har **alag** `category` ek baar.', c`SELECT DISTINCT category FROM products;`, c`SELECT category
FROM products;`),
  task('Show each different `department` of employees, **sorted A–Z**.', 'Employees ka har alag `department`, **A–Z sorted**.', c`SELECT DISTINCT department FROM employees ORDER BY department;`),
  task('Show each different `city` where customers live.', 'Jahan customers rehte hain wo har alag `city`.', c`SELECT DISTINCT city FROM customers;`),
  task('Show each different `subject` in exam_scores.', 'exam_scores ka har alag `subject`.', c`SELECT DISTINCT subject FROM exam_scores;`),
  task('Show each different `region` in sales, sorted.', 'Sales ka har alag `region`, sorted.', c`SELECT DISTINCT region FROM sales ORDER BY region;`),
  task('Show each different `product` sold by **Arjun**.', '**Arjun** ka becha har alag `product`.', c`SELECT DISTINCT product FROM sales WHERE rep = 'Arjun';`),
  task('Show each different (`region`, `rep`) pair in sales, sorted by region then rep.', 'Sales ki har alag (`region`, `rep`) jodi, region phir rep se sorted.', c`SELECT DISTINCT region, rep FROM sales ORDER BY region, rep;`),
  task('Show each different `customer_id` that appears in orders, sorted.', 'Orders mein aane wala har alag `customer_id`, sorted.', c`SELECT DISTINCT customer_id FROM orders ORDER BY customer_id;`),
  task('Show each different `product_id` that has been ordered.', 'Har alag `product_id` jo order hua.', c`SELECT DISTINCT product_id FROM orders;`),
  task('Show each different `method` used in payments.', 'Payments mein use hua har alag `method`.', c`SELECT DISTINCT method FROM payments;`),
  task('Show each different `login_date` on which anyone logged in, sorted.', 'Har alag `login_date` jab kisi ne login kiya, sorted.', c`SELECT DISTINCT login_date FROM logins ORDER BY login_date;`),
  task('Show the different (`user_id`, `login_date`) pairs, so the repeated login of user 5 shows once.', 'Alag (`user_id`, `login_date`) jodiyan, taaki user 5 ka repeat login ek baar aaye.', c`SELECT DISTINCT user_id, login_date FROM logins;`),
  task('Show the **number** of different cities employees work in, named `cities`.', 'Employees jitni alag cities mein kaam karte hain unki **ginti**, naam `cities`.', c`SELECT COUNT(DISTINCT city) AS cities FROM employees;`),
  task('Show how many **different products** have been ordered, named `products_sold`.', 'Kitne **alag products** order hue, naam `products_sold`.', c`SELECT COUNT(DISTINCT product_id) AS products_sold FROM orders;`),
  task('Show how many **different students** have at least one exam score, named `students_tested`.', 'Kitne **alag students** ka kam se kam ek exam score hai, naam `students_tested`.', c`SELECT COUNT(DISTINCT student_id) AS students_tested FROM exam_scores;`),
  task('Show how many different `account`s appear in transactions, named `accounts`.', 'Transactions mein kitne alag `account` hain, naam `accounts`.', c`SELECT COUNT(DISTINCT account) AS accounts FROM transactions;`),
  task('Show the different `txn_type` and `account` pairs, sorted by account then type.', 'Alag `txn_type` aur `account` jodiyan, account phir type se sorted.', c`SELECT DISTINCT account, txn_type FROM transactions ORDER BY account, txn_type;`),
  task('Show the different `age`s of students, **oldest first**.', 'Students ki alag `age`, **sabse badi pehle**.', c`SELECT DISTINCT age FROM students ORDER BY age DESC;`),
  task('Show the different `location`s of departments, sorted.', 'Departments ki alag `location`, sorted.', c`SELECT DISTINCT location FROM departments ORDER BY location;`),
  task('Show the different `lower(trim(full_name))` values from contacts, named `clean_name`. You will see that the two Ravi Kumar rows are really one person.', 'Contacts se alag `lower(trim(full_name))` values (naam `clean_name`) dikhao, taaki dikhe ki "ravi kumar" asal mein ek hi insaan hai.', c`SELECT DISTINCT lower(trim(full_name)) AS clean_name FROM contacts;`),
);
