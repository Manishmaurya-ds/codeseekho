// SQL › Filtering › AND, OR, NOT and parentheses. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('and-or-not', 'AND, OR, NOT: combining conditions', 'AND, OR, NOT: conditions jodna',
  p(`Real filters usually have more than one rule: "Data Science students **and** marks above 80", "from Delhi **or** Pune", "**not** in Engineering". SQL joins conditions with three **logical operators**: \`AND\`, \`OR\` and \`NOT\`. They work exactly like the words in plain English, with one catch: the **order** in which they are applied. This lesson explains each operator, how they combine, why parentheses matter, and a useful rule called De Morgan's law.`,
    `Asli filters mein aksar ek se zyada niyam hote hain: "Data Science students **aur** marks 80 se zyada", "Delhi **ya** Pune se", "Engineering mein **nahi**". SQL conditions ko teen **logical operators** se jodta hai: \`AND\`, \`OR\` aur \`NOT\`. Ye bilkul aam bolchaal ke shabdon jaise kaam karte hain, ek baat chhod ke: ye kis **kram** mein lagte hain. Ye lesson har operator, unka milna, brackets kyun zaroori hain, aur De Morgan's law naam ka ek kaam ka niyam samjhata hai.`),

  h('AND: every condition must be true', 'AND: har condition true honi chahiye'),
  p(`\`A AND B\` is true only when **both** A and B are true. Each extra \`AND\` makes the filter **stricter**, so the result can only shrink.

| A | B | A AND B |
|---|---|---|
| true | true | **true** |
| true | false | false |
| false | true | false |
| false | false | false |`,
    `\`A AND B\` tabhi true hai jab A aur B **dono** true hon. Har naya \`AND\` filter ko **zyada sakht** banata hai, isliye result sirf chhota ho sakta hai.

| A | B | A AND B |
|---|---|---|
| true | true | **true** |
| true | false | false |
| false | true | false |
| false | false | false |`),
  ex('Data Science students above 80', '80 se upar wale Data Science students', c`SELECT name, course, marks
FROM students
WHERE course = 'Data Science'
  AND marks > 80;`, 2,
    `- A row must pass **both** tests. Data Science has Aarav 88, Rohan 76, Meera 81 and Ishita (no marks).
- Rohan fails the second test (76) and Ishita's unknown mark is not "> 80" → **2 rows**: Aarav and Meera.
- Writing each condition on its own line, indented under \`WHERE\`, keeps long filters readable.`,
    `- Row ko **dono** test paas karne honge. Data Science mein Aarav 88, Rohan 76, Meera 81 aur Ishita (marks nahi) hain.
- Rohan doosra test fail karta hai (76) aur Ishita ka anjaan mark "> 80" nahi hai → **2 rows**: Aarav aur Meera.
- Har condition ko apni line par, \`WHERE\` ke neeche indent karke likhne se lambe filters padhne layak rehte hain.`),
  ex('Sales staff in Mumbai', 'Mumbai ka Sales staff', c`SELECT name, department, city
FROM employees
WHERE department = 'Sales'
  AND city = 'Mumbai';`, 2,
    `- Sales has Vikram (Mumbai), Pooja (Mumbai) and Amit (Delhi). Amit fails the city test → **2 rows**.`,
    `- Sales mein Vikram (Mumbai), Pooja (Mumbai) aur Amit (Delhi). Amit city test fail karta hai → **2 rows**.`),
  ex('Three conditions at once', 'Ek saath teen conditions', c`SELECT name, age, course, marks
FROM students
WHERE age >= 20
  AND marks >= 70
  AND course <> 'Data Science';`, 3,
    `- Students aged 20+ with 70+ marks: Diya, Rohan, Meera, Vihaan, Priya. Removing Data Science (Rohan, Meera) leaves **3 rows**: Diya, Vihaan, Priya.`,
    `- 20+ umar aur 70+ marks wale: Diya, Rohan, Meera, Vihaan, Priya. Data Science (Rohan, Meera) hatane par **3 rows**: Diya, Vihaan, Priya.`),

  h('OR: at least one condition must be true', 'OR: kam se kam ek condition true ho'),
  p(`\`A OR B\` is true when **either** A or B (or both) is true. Each extra \`OR\` makes the filter **looser**, so the result can only grow.

| A | B | A OR B |
|---|---|---|
| true | true | **true** |
| true | false | **true** |
| false | true | **true** |
| false | false | false |`,
    `\`A OR B\` tab true hai jab A ya B (ya dono) true ho. Har naya \`OR\` filter ko **dheela** banata hai, isliye result sirf bada ho sakta hai.

| A | B | A OR B |
|---|---|---|
| true | true | **true** |
| true | false | **true** |
| false | true | **true** |
| false | false | false |`),
  ex('Students from Delhi or Pune', 'Delhi ya Pune ke students', c`SELECT name, city
FROM students
WHERE city = 'Delhi'
   OR city = 'Pune';`, 3,
    `- Aarav and Saanvi (Delhi) pass the first test, Vihaan (Pune) the second → **3 rows**.
- You must repeat the column: \`city = 'Delhi' OR 'Pune'\` is wrong (it compares nothing to 'Pune'). The next lesson shows the shortcut \`city IN ('Delhi', 'Pune')\`.`,
    `- Aarav aur Saanvi (Delhi) pehla test paas karte hain, Vihaan (Pune) doosra → **3 rows**.
- Column dobara likhna padta hai: \`city = 'Delhi' OR 'Pune'\` galat hai (ye 'Pune' ko kisi se compare nahi karta). Agla lesson shortcut \`city IN ('Delhi', 'Pune')\` dikhata hai.`),
  ex('Toppers or very young students', 'Toppers ya bahut chhote students', c`SELECT name, age, marks
FROM students
WHERE marks >= 90
   OR age < 19;`, 4,
    `- marks ≥ 90: Diya, Ananya, Priya. age < 19: Saanvi (18). A row that passed both would still appear only once → **4 rows**.`,
    `- marks ≥ 90: Diya, Ananya, Priya. age < 19: Saanvi (18). Dono paas karne wali row bhi ek hi baar aati → **4 rows**.`),

  h('NOT: flip a condition', 'NOT: condition ulti karo'),
  p(`\`NOT A\` is true when A is false. \`NOT department = 'HR'\` is the same as \`department <> 'HR'\`. \`NOT\` becomes really useful in front of a group in parentheses, and with \`IN\`, \`BETWEEN\`, \`LIKE\` and \`EXISTS\` (\`NOT IN\`, \`NOT BETWEEN\`, …), which come next.`,
    `\`NOT A\` tab true hai jab A false ho. \`NOT department = 'HR'\`, \`department <> 'HR'\` jaisa hi hai. \`NOT\` sabse kaam ka tab hai jab brackets wale group ke aage ho, aur \`IN\`, \`BETWEEN\`, \`LIKE\`, \`EXISTS\` ke saath (\`NOT IN\`, \`NOT BETWEEN\`, …), jo aage aayenge.`),
  ex('Not in Engineering, and paid above 60000', 'Engineering mein nahi, aur 60000 se zyada', c`SELECT name, department, salary
FROM employees
WHERE NOT department = 'Engineering'
  AND salary > 60000;`, 5,
    `- \`NOT\` applies only to \`department = 'Engineering'\` (it binds tighter than AND).
- Vikram 90000, Pooja 62000, Kavya 75000, Farah 88000, Harsh 61000 → **5 rows**.`,
    `- \`NOT\` sirf \`department = 'Engineering'\` par lagta hai (ye AND se pehle judta hai).
- Vikram 90000, Pooja 62000, Kavya 75000, Farah 88000, Harsh 61000 → **5 rows**.`),

  h('AND before OR: use parentheses', 'OR se pehle AND: brackets lagao'),
  p(`When a condition mixes \`AND\` and \`OR\`, SQL does **\`NOT\` first, then \`AND\`, then \`OR\`**, just like maths does × before +. So

\`city = 'Delhi' OR city = 'Pune' AND marks > 85\`

is read as \`city = 'Delhi' OR (city = 'Pune' AND marks > 85)\`: everyone from Delhi, plus Pune students above 85. If you meant "Delhi or Pune students, above 85", you must write the parentheses yourself. **Rule of thumb: whenever AND and OR appear together, add parentheses**, even when they aren't needed, so the next reader doesn't have to guess.`,
    `Jab condition mein \`AND\` aur \`OR\` dono hon, SQL **pehle \`NOT\`, phir \`AND\`, phir \`OR\`** karta hai, jaise maths mein × pehle aur + baad mein. To

\`city = 'Delhi' OR city = 'Pune' AND marks > 85\`

aise padha jaata hai: \`city = 'Delhi' OR (city = 'Pune' AND marks > 85)\`: Delhi ke sab, plus Pune ke 85 se upar wale. Agar aapka matlab "Delhi ya Pune ke students, 85 se upar" tha, to brackets khud lagane honge. **Seedha niyam: jab bhi AND aur OR saath hon, brackets lagao**, chahe zaroorat na ho, taaki agle padhne wale ko andaaza na lagana pade.`),
  ex('Without parentheses', 'Bina brackets ke', c`SELECT name, city, marks
FROM students
WHERE city = 'Delhi' OR city = 'Pune' AND marks > 85;`, 3,
    `- Read as Delhi (any marks) OR (Pune AND > 85). Saanvi from Delhi has only 73 but still appears → **3 rows**: Aarav, Saanvi, Vihaan.`,
    `- Aise padha gaya: Delhi (koi bhi marks) OR (Pune AND > 85). Delhi ki Saanvi ke sirf 73 hain phir bhi aati hai → **3 rows**: Aarav, Saanvi, Vihaan.`),
  ex('With parentheses', 'Brackets ke saath', c`SELECT name, city, marks
FROM students
WHERE (city = 'Delhi' OR city = 'Pune')
  AND marks > 85;`, 2,
    `- The brackets are worked out first: Aarav, Saanvi, Vihaan. Then \`marks > 85\` removes Saanvi → **2 rows**.`,
    `- Pehle brackets hal hote hain: Aarav, Saanvi, Vihaan. Phir \`marks > 85\` Saanvi ko hata deta hai → **2 rows**.`),
  ex('Electronics that are cheap or well stocked', 'Saste ya bharpoor stock wale Electronics', c`SELECT name, category, price, stock
FROM products
WHERE category = 'Electronics'
  AND (price < 700 OR stock > 50);`, 2,
    `- Electronics: Calculator (950, 40), Mouse (699, 75), Cable (299, 0), Lamp (899, 15).
- Mouse is under 700 (and has 75 in stock), Cable is under 700 → **2 rows**. Without brackets, every product with stock over 50 from any category would sneak in.`,
    `- Electronics: Calculator (950, 40), Mouse (699, 75), Cable (299, 0), Lamp (899, 15).
- Mouse 700 se kam (aur 75 stock), Cable 700 se kam → **2 rows**. Brackets ke bina kisi bhi category ka 50 se zyada stock wala product ghus aata.`),

  h("De Morgan's law: NOT over a group", "De Morgan's law: group par NOT"),
  p(`Putting \`NOT\` in front of a bracket flips everything inside, **and swaps AND with OR**:

- \`NOT (A OR B)\` = \`NOT A AND NOT B\` ("neither A nor B")
- \`NOT (A AND B)\` = \`NOT A OR NOT B\` ("not both")

Example: "students who are **not** (younger than 20 **or** below 70 marks)" is the same as "students aged 20+ **and** with 70+ marks". Both queries below give the same rows.`,
    `Bracket ke aage \`NOT\` lagane se andar sab ulta ho jaata hai, **aur AND ki jagah OR (aur OR ki jagah AND) aa jaata hai**:

- \`NOT (A OR B)\` = \`NOT A AND NOT B\` ("na A na B")
- \`NOT (A AND B)\` = \`NOT A OR NOT B\` ("dono nahi")

Example: "wo students jo **nahi** (20 se chhote **ya** 70 se kam marks)" wahi hai jo "20+ umar **aur** 70+ marks wale students". Neeche ki dono queries same rows deti hain.`),
  ex('NOT over a bracket', 'Bracket par NOT', c`SELECT name, age, marks
FROM students
WHERE NOT (age < 20 OR marks < 70);`, 5,
    `- Diya, Rohan, Meera, Vihaan, Priya → **5 rows**.
- Ishita (19, no marks) is excluded because \`age < 20\` is true for her, so the bracket is true and \`NOT\` makes it false.`,
    `- Diya, Rohan, Meera, Vihaan, Priya → **5 rows**.
- Ishita (19, marks nahi) bahar hai kyunki uske liye \`age < 20\` true hai, to bracket true hua aur \`NOT\` ne use false kar diya.`),
  ex('The same rows, rewritten', 'Wahi rows, dobara likha', c`SELECT name, age, marks
FROM students
WHERE age >= 20 AND marks >= 70;`, 5,
    `- \`NOT (age < 20)\` became \`age >= 20\`, \`NOT (marks < 70)\` became \`marks >= 70\`, and OR became AND → same **5 rows**.`,
    `- \`NOT (age < 20)\` bana \`age >= 20\`, \`NOT (marks < 70)\` bana \`marks >= 70\`, aur OR bana AND → wahi **5 rows**.`),
  warn(`Conditions on a NULL value are neither true nor false, they are "unknown", and \`NOT unknown\` is still unknown. So rows with missing values can disappear from **both** \`WHERE x > 80\` and \`WHERE NOT x > 80\`. The NULL lesson explains this fully.`,
    `NULL value par condition na true hai na false, wo "unknown" hai, aur \`NOT unknown\` bhi unknown hi rehta hai. Isliye missing values wali rows \`WHERE x > 80\` aur \`WHERE NOT x > 80\` **dono** se gayab ho sakti hain. NULL lesson ise poora samjhata hai.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT name FROM employees WHERE department = 'Engineering' AND salary > 125000;", 2, 'Neha 185000 and Tanvi 132000.', 'Neha 185000 aur Tanvi 132000.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT name FROM employees WHERE department = 'HR' OR department = 'Support';", 3, 'Kavya, Siddharth (HR) and Manoj (Support).', 'Kavya, Siddharth (HR) aur Manoj (Support).'),
    mcq('Which is applied first?', 'Pehle kaunsa lagta hai?', ['OR', 'AND', [ 'Whichever is written first', 'Jo pehle likha ho' ]], 1, 'AND binds tighter than OR (like × before +).', 'AND, OR se pehle judta hai (jaise + se pehle ×).'),
    mcq('`NOT (A AND B)` is the same as:', '`NOT (A AND B)` kiske barabar hai?', ['NOT A AND NOT B', 'NOT A OR NOT B', 'A OR B', 'NOT A AND B'], 1, "De Morgan: NOT flips each part and swaps AND/OR.", 'De Morgan: NOT har hissa ulta karta hai aur AND/OR badal deta hai.'),
    mcq('Adding another condition with AND makes the result…', 'AND se ek aur condition jodne par result…', [['larger or the same', 'bada ya utna hi'], ['smaller or the same', 'chhota ya utna hi'], ['always empty', 'hamesha khaali']], 1, 'Every row must pass one more test.', 'Har row ko ek aur test paas karna hai.'),
    mcq("What's wrong with `WHERE city = 'Delhi' OR 'Pune'`?", "`WHERE city = 'Delhi' OR 'Pune'` mein kya galat hai?", [['Nothing', 'Kuch nahi'], ["'Pune' alone is not a comparison; write city = 'Pune'", "Akela 'Pune' comparison nahi; city = 'Pune' likho"], ['OR must be lowercase', 'OR lowercase hona chahiye']], 1, 'Each side of OR must be a full condition.', 'OR ke dono taraf poori condition honi chahiye.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT * FROM products WHERE category = 'Stationery' OR price > 1000 AND stock > 30;", 4, "AND first: (price > 1000 AND stock > 30) is only Backpack; plus the 3 Stationery products.", 'Pehle AND: (price > 1000 AND stock > 30) sirf Backpack; plus 3 Stationery products.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT * FROM products WHERE (category = 'Stationery' OR price > 1000) AND stock > 30;", 4, 'Stationery (500, 300, 120) and Backpack (35) have stock over 30; Laptop stand has 20.', 'Stationery (500, 300, 120) aur Backpack (35) ka stock 30 se zyada; Laptop stand ka 20.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT * FROM weather WHERE city = 'Delhi' AND NOT temperature < 30;", 3, 'Delhi days of 30 or more: 31, 30, 33.', 'Delhi ke 30 ya zyada wale din: 31, 30, 33.'),
    valq('What does this return (1 = true)?', 'Ye kya lautata hai (1 = true)?', 'SELECT (1 = 1) OR (1 = 2);', 1, 'One side is true, so OR is true.', 'Ek taraf true hai, to OR true.'),
    valq('What does this return (1 = true)?', 'Ye kya lautata hai (1 = true)?', 'SELECT (1 = 1) AND (1 = 2);', 0, 'AND needs both sides true.', 'AND ko dono taraf true chahiye.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show `name` and `marks` of **Web Development** students with marks **above 70**.', '**Web Development** ke **70 se upar** marks wale students ka `name` aur `marks`.', c`SELECT name, marks FROM students WHERE course = 'Web Development' AND marks > 70;`, c`SELECT name, marks
FROM students
WHERE `),
  task('Show `name` and `city` of students from **Delhi or Kolkata**.', '**Delhi ya Kolkata** ke students ka `name` aur `city`.', c`SELECT name, city FROM students WHERE city = 'Delhi' OR city = 'Kolkata';`),
  task('Show `name`, `department` and `salary` of **Engineering** employees earning **less than 1,25,000**.', '**1,25,000 se kam** kamane wale **Engineering** employees ka `name`, `department`, `salary`.', c`SELECT name, department, salary FROM employees WHERE department = 'Engineering' AND salary < 125000;`),
  task('Show `name` and `department` of employees in **HR or Marketing**.', '**HR ya Marketing** ke employees ka `name` aur `department`.', c`SELECT name, department FROM employees WHERE department = 'HR' OR department = 'Marketing';`),
  task('Show `name`, `price` and `stock` of products that cost **under 500 and have stock over 100**.', '**500 se saste aur 100 se zyada stock** wale products ka `name`, `price`, `stock`.', c`SELECT name, price, stock FROM products WHERE price < 500 AND stock > 100;`),
  task('Show `name` and `category` of products that are **not** Accessories (use `NOT`).', 'Jo products Accessories **nahi** hain unka `name` aur `category` (`NOT` use karo).', c`SELECT name, category FROM products WHERE NOT category = 'Accessories';`),
  task('Show `name`, `age` and `marks` of students who are **19 or younger, or** scored **90+**.', '**19 ya kam** umar **ya 90+** marks wale students ka `name`, `age`, `marks`.', c`SELECT name, age, marks FROM students WHERE age <= 19 OR marks >= 90;`),
  task('Show `name`, `city` and `salary` of employees in **Mumbai or Delhi** who earn **more than 60000** (use parentheses).', '**Mumbai ya Delhi** ke **60000 se zyada** kamane wale employees ka `name`, `city`, `salary` (brackets lagao).', c`SELECT name, city, salary FROM employees WHERE (city = 'Mumbai' OR city = 'Delhi') AND salary > 60000;`),
  task('Show `id`, `region` and `amount` of **North** sales of **Laptop**.', '**North** region ki **Laptop** sales ka `id`, `region`, `amount`.', c`SELECT id, region, amount FROM sales WHERE region = 'North' AND product = 'Laptop';`),
  task('Show `id`, `rep`, `product` and `amount` of sales by **Sara or Vikas** of amount **at least 25000**.', '**Sara ya Vikas** ki **kam se kam 25000** wali sales ka `id`, `rep`, `product`, `amount`.', c`SELECT id, rep, product, amount FROM sales WHERE (rep = 'Sara' OR rep = 'Vikas') AND amount >= 25000;`),
  task('Show `record_date` and `temperature` of **Delhi** days that were **30 or hotter**.', '**Delhi** ke **30 ya zyada** garam dinon ka `record_date` aur `temperature`.', c`SELECT record_date, temperature FROM weather WHERE city = 'Delhi' AND temperature >= 30;`),
  task('Show all columns of transactions of account **A101** that are **deposits**.', 'Account **A101** ki **deposits** wali transactions ke saare columns.', c`SELECT * FROM transactions WHERE account = 'A101' AND txn_type = 'deposit';`),
  task('Show `student_id` and `score` of **Physics** scores **below 70**.', '**Physics** ke **70 se kam** scores ka `student_id` aur `score`.', c`SELECT student_id, score FROM exam_scores WHERE subject = 'Physics' AND score < 70;`),
  task('Show `name` and `joined_on` of employees who joined in **2019 or 2020** (between 2019-01-01 and 2020-12-31, using `>=` and `<=`).', '**2019 ya 2020** mein jude employees ka `name` aur `joined_on` (`>=` aur `<=` se 2019-01-01 se 2020-12-31).', c`SELECT name, joined_on FROM employees WHERE joined_on >= '2019-01-01' AND joined_on <= '2020-12-31';`),
  task('Show `name` and `price` of products that are **Stationery or cost more than 1200**.', '**Stationery ya 1200 se mehenge** products ka `name` aur `price`.', c`SELECT name, price FROM products WHERE category = 'Stationery' OR price > 1200;`),
  task('Show `name` and `marks` of students who are **neither** in Data Science **nor** in Machine Learning. Write it as `NOT (course = ... OR course = ...)`.', 'Jo students na Data Science na Machine Learning mein hain unka `name` aur `marks`. `NOT (course = ... OR course = ...)` likho.', c`SELECT name, marks FROM students WHERE NOT (course = 'Data Science' OR course = 'Machine Learning');`),
  task('Rewrite the previous filter **without NOT** using De Morgan (`<>` and `AND`).', 'Pichhla filter **NOT ke bina** De Morgan se likho (`<>` aur `AND`).', c`SELECT name, marks FROM students WHERE course <> 'Data Science' AND course <> 'Machine Learning';`),
  task('Show `id`, `method`, `amount` of payments that were **UPI and above 500, or any Cash** payment.', '**UPI aur 500 se upar, ya koi bhi Cash** payments ka `id`, `method`, `amount`.', c`SELECT id, method, amount FROM payments WHERE (method = 'UPI' AND amount > 500) OR method = 'Cash';`),
  task('Show `name`, `budget` and `location` of departments in **Mumbai or Delhi** with budget **at least 9 lakh** (900000).', '**Mumbai ya Delhi** ke **kam se kam 9 lakh** budget wale departments ka `name`, `budget`, `location`.', c`SELECT name, budget, location FROM departments WHERE (location = 'Mumbai' OR location = 'Delhi') AND budget >= 900000;`),
  task('Show every column of orders by **customer 1 or 5** with **quantity above 1**.', '**Customer 1 ya 5** ke **quantity 1 se zyada** wale orders ke saare columns.', c`SELECT * FROM orders WHERE (customer_id = 1 OR customer_id = 5) AND quantity > 1;`),
);
