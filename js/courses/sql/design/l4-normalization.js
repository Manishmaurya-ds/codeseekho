// SQL › Designing tables › Relationships and normalisation. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

// A "spreadsheet-style" table used by several examples and tasks (it is created inside each one).
const SHEET = c`CREATE TABLE order_sheet (order_id INTEGER, order_date TEXT, customer TEXT, customer_city TEXT,
                          product TEXT, category TEXT, price INTEGER, qty INTEGER);
INSERT INTO order_sheet VALUES
  (101, '2026-04-01', 'Asha Rao',   'Pune',    'Notebook', 'Stationery',  60,  4),
  (101, '2026-04-01', 'Asha Rao',   'Pune',    'Gel pen',  'Stationery',  120, 1),
  (102, '2026-04-02', 'Bilal Khan', 'Lucknow', 'Mouse',    'Electronics', 699, 1),
  (103, '2026-04-03', 'Asha Rao',   'Mumbai',  'Notebook', 'Stationery',  60,  2),
  (104, '2026-04-03', 'Chitra Sen', 'Kolkata', 'Mouse',    'Electronics', 650, 2),
  (104, '2026-04-03', 'Chitra Sen', 'Kolkata', 'Lamp',     'Electronics', 899, 1),
  (105, '2026-04-05', 'Bilal Khan', 'Lucknow', 'Gel pen',  'Stationery',  120, 3);
`;
const SKILLS = c`CREATE TABLE people_skills (name TEXT, skills TEXT);
INSERT INTO people_skills VALUES
  ('Asha', 'python,sql,excel'), ('Bilal', 'sql'), ('Chitra', 'python,ml'), ('Dev', 'excel,sql,powerbi');
`;
const split = `json_each('["' || replace(ps.skills, ',', '","') || '"]')`;

export default lesson('normalization', 'Relationships and normalisation (1NF, 2NF, 3NF)', 'Relationships aur normalisation (1NF, 2NF, 3NF)',
  p(`Most beginners design a database like a spreadsheet: one wide table with everything in it. It works for a week, then the problems start: the same customer's city is typed differently in two rows, a product's price must be changed in 500 places, deleting the last order of a product also deletes the only record that the product existed.

**Normalisation** is the step-by-step method of splitting data into tables so that **each fact is stored once**, in the one place where it belongs, and tables are linked by keys. This lesson covers the three kinds of **relationships** (one-to-one, one-to-many, many-to-many), the problems a bad design causes (**anomalies**), the normal forms **1NF, 2NF, 3NF** (and a word on BCNF), and when experienced engineers deliberately **denormalise** for speed (star schemas in data warehouses).`,
    `Zyadatar beginners database ko spreadsheet ki tarah design karte hain: sab kuch ek chaudi table mein. Ek hafta chalta hai, phir dikkatein shuru: same customer ki city do rows mein alag likhi hai, product ka price 500 jagah badalna padta hai, kisi product ka aakhri order delete karne se wo ikloti jaankari bhi mit jaati hai ki product tha.

**Normalisation** data ko tables mein baantne ka kadam-dar-kadam tareeka hai taaki **har fact ek hi baar** rakha jaaye, us ek jagah jahan uska haq hai, aur tables keys se jude hon. Ye lesson teen tarah ke **relationships** (one-to-one, one-to-many, many-to-many), kharab design ki dikkatein (**anomalies**), normal forms **1NF, 2NF, 3NF** (aur BCNF par ek baat), aur kab anubhavi engineers speed ke liye jaan-boojh kar **denormalise** karte hain (data warehouses mein star schemas) sikhata hai.`),

  h('The problem: one big table', 'Dikkat: ek badi table'),
  ex('A spreadsheet-style orders table', 'Spreadsheet jaisi orders table', SHEET + c`
SELECT * FROM order_sheet;`, 7,
    `- Every row repeats the customer's name and city and the product's category and price. Asha's details appear 3 times, "Stationery" 4 times.
- Look closer: Asha is in **Pune** in two rows and **Mumbai** in another, and the Mouse costs **699** in one row and **650** in another. Which is true? The table can't tell you. That's what redundancy leads to.`,
    `- Har row customer ka naam aur city aur product ki category aur price dohrati hai. Asha ki details 3 baar, "Stationery" 4 baar.
- Dhyaan se dekho: Asha do rows mein **Pune** mein aur ek mein **Mumbai** mein hai, aur Mouse ek row mein **699** ka aur doosri mein **650** ka. Sach kya hai? Table nahi bata sakti. Redundancy yahi karti hai.`),
  p(`The three **anomalies** of an un-normalised table:

- **Update anomaly**: a fact stored many times must be changed everywhere; miss one row and the data contradicts itself (Asha's city).
- **Insert anomaly**: you can't store a fact without an unrelated one: a new product can't be added until someone orders it, because every row needs an order.
- **Delete anomaly**: deleting one fact destroys another: delete order 102 and 104 and the only record that a Mouse product exists (and its price) is gone.`,
    `Bina normalise table ki teen **anomalies**:

- **Update anomaly**: kai baar rakha fact har jagah badalna padta hai; ek row chhooti aur data khud se ulat jaata hai (Asha ki city).
- **Insert anomaly**: ek fact bina kisi asambandhit fact ke nahi rakh sakte: naya product tab tak nahi jud sakta jab tak koi use order na kare, kyunki har row ko order chahiye.
- **Delete anomaly**: ek fact delete karne se doosra mit jaata hai: order 102 aur 104 delete karo aur Mouse product ke hone (aur uske price) ki ikloti jaankari gayab.`),

  h('Relationships between tables', 'Tables ke beech relationships'),
  p(`| Relationship | Meaning | How it's stored | Example |
|---|---|---|---|
| **One-to-one** (1:1) | each A has at most one B | B has a UNIQUE foreign key to A (or shares A's key) | user ↔ user_profile, employee ↔ laptop |
| **One-to-many** (1:N) | one A, many Bs | foreign key on the **many** side | customer → orders, department → employees |
| **Many-to-many** (M:N) | many As, many Bs | a **junction table** with two foreign keys | students ↔ courses through \`enrollments\` |

Our practice database follows this: \`orders.customer_id → customers.id\` (1:N), and \`enrollments(student_id, course_id)\` joins students and courses (M:N). An **ER diagram** (Entity-Relationship) draws tables as boxes and relationships as lines with "crow's feet" for the many side; tools like dbdiagram.io, MySQL Workbench and draw.io make them.`,
    `| Relationship | Matlab | Kaise rakha jaata hai | Example |
|---|---|---|---|
| **One-to-one** (1:1) | har A ka zyada se zyada ek B | B mein A ki taraf UNIQUE foreign key (ya A ki key share) | user ↔ user_profile, employee ↔ laptop |
| **One-to-many** (1:N) | ek A, kai B | **many** wali side par foreign key | customer → orders, department → employees |
| **Many-to-many** (M:N) | kai A, kai B | do foreign keys wali **junction table** | students ↔ courses \`enrollments\` ke zariye |

Hamara practice database yahi maanta hai: \`orders.customer_id → customers.id\` (1:N), aur \`enrollments(student_id, course_id)\` students aur courses ko jodta hai (M:N). **ER diagram** (Entity-Relationship) tables ko boxes aur relationships ko lines ki tarah banata hai, many side par "crow's feet" ke saath; dbdiagram.io, MySQL Workbench aur draw.io jaise tools banate hain.`),
  ex('Reading a many-to-many relationship', 'Many-to-many relationship padhna', c`SELECT s.name AS student, c.title AS course
FROM students s
JOIN enrollments e ON e.student_id = s.id
JOIN courses c     ON c.id = e.course_id
WHERE s.id IN (1, 4, 12)
ORDER BY s.name, c.title;`, 6,
    `- Each row of \`enrollments\` is one student–course pair. Aarav (1), Ananya (4) and Priya (12) each take **two** courses, and Python Basics appears for all three: many students per course, many courses per student.`,
    `- \`enrollments\` ki har row ek student–course jodi hai. Aarav (1), Ananya (4) aur Priya (12) har ek **do** courses leti/leta hai, aur Python Basics teeno ke liye aata hai: har course mein kai students, har student ke kai courses.`),

  h('First normal form (1NF): one value per cell', 'First normal form (1NF): har cell mein ek value'),
  p(`A table is in **1NF** when every cell holds a **single, atomic value** and there are no repeating groups. Breaking it looks like \`skills = 'python,sql,excel'\` or columns \`phone1, phone2, phone3\`. Such data can't be indexed, counted, joined or validated: "how many people know SQL?" needs messy LIKE tricks that also match 'nosql' and 'mysql'.

The fix: one row per value, in its own table (\`person_skills(person, skill)\`).`,
    `Table **1NF** mein hai jab har cell mein **ek, atomic value** ho aur repeating groups na hon. Todna aisa dikhta hai: \`skills = 'python,sql,excel'\` ya columns \`phone1, phone2, phone3\`. Aisa data index, count, join ya validate nahi ho sakta: "kitne log SQL jaante hain?" ke liye ganda LIKE jugaad chahiye jo 'nosql' aur 'mysql' se bhi match karta hai.

Ilaaj: har value ki ek row, apni table mein (\`person_skills(person, skill)\`).`),
  ex('Splitting a comma list into rows', 'Comma list ko rows mein todna', SKILLS + c`
SELECT ps.name, j.value AS skill
FROM people_skills ps, json_each('["' || replace(ps.skills, ',', '","') || '"]') j
ORDER BY ps.name, skill;`, 9,
    `- The \`replace\` turns 'python,sql' into the JSON array text '["python","sql"]', and **\`json_each\`** turns that array into one row per element. Joining it to each person gives one row per person–skill: **9** rows.
- With the data in this shape (saved as a table), "who knows SQL?" is a simple \`WHERE skill = 'sql'\`. PostgreSQL does the same split with \`unnest(string_to_array(skills, ','))\`, SQL Server with \`STRING_SPLIT\`.`,
    `- \`replace\` 'python,sql' ko JSON array text '["python","sql"]' banata hai, aur **\`json_each\`** us array ko har element ki ek row mein badalta hai. Har insaan se jodne par har person–skill ki ek row: **9** rows.
- Data is shakal mein ho (table ki tarah save) to "SQL kaun jaanta hai?" saada \`WHERE skill = 'sql'\` hai. PostgreSQL yahi \`unnest(string_to_array(skills, ','))\` se, SQL Server \`STRING_SPLIT\` se karta hai.`),

  h('Second normal form (2NF): depend on the whole key', 'Second normal form (2NF): poori key par nirbhar'),
  p(`**2NF** matters when the key has **several columns**. Every non-key column must depend on the **whole** key, not just part of it.

In \`order_sheet\` a row is identified by **(order_id, product)**. \`qty\` depends on both (how many of *this* product in *this* order) ✔. But \`order_date\` and \`customer\` depend only on order_id, and \`category\` and \`price\` only on product: **partial dependencies** ✘.

Fix: move each group to a table keyed by what it depends on: \`orders(order_id, order_date, customer)\`, \`products(product, category, price)\`, and \`order_items(order_id, product, qty)\` with the composite key.`,
    `**2NF** tab maayne rakhta hai jab key **kai columns** ki ho. Har non-key column **poori** key par nirbhar ho, sirf uske hisse par nahi.

\`order_sheet\` mein row **(order_id, product)** se pehchaani jaati hai. \`qty\` dono par nirbhar ( *is* order mein *is* product ke kitne) ✔. Lekin \`order_date\` aur \`customer\` sirf order_id par, aur \`category\` aur \`price\` sirf product par nirbhar: **partial dependencies** ✘.

Ilaaj: har group ko us cheez ki key wali table mein le jao jis par wo nirbhar hai: \`orders(order_id, order_date, customer)\`, \`products(product, category, price)\`, aur composite key ke saath \`order_items(order_id, product, qty)\`.`),
  ex('Normalising the sheet into three tables', 'Sheet ko teen tables mein normalise karna', SHEET + c`
CREATE TABLE sheet_products AS
  SELECT product, category, MAX(price) AS price FROM order_sheet GROUP BY product, category;
CREATE TABLE sheet_orders AS
  SELECT DISTINCT order_id, order_date, customer FROM order_sheet;
CREATE TABLE order_items AS
  SELECT order_id, product, qty FROM order_sheet;

SELECT 'products' AS tbl, COUNT(*) AS n FROM sheet_products
UNION ALL SELECT 'orders', COUNT(*) FROM sheet_orders
UNION ALL SELECT 'order_items', COUNT(*) FROM order_items;`, 3,
    `- **sheet_products**: 4 rows, each product's category and price stored **once** (we had to pick one price for the Mouse: MAX gives 699; in real life you'd ask the business which is right).
- **sheet_orders**: 5 rows, one per order. **order_items**: 7 rows, just keys and qty.
- Changing a price is now one UPDATE on one row, and a new product can be added with no orders: the update and insert anomalies are gone. (The \`sheet_\` prefix keeps them apart from the practice \`orders\` and \`products\` tables.)`,
    `- **sheet_products**: 4 rows, har product ki category aur price **ek baar** (Mouse ke liye ek price chunna pada: MAX 699 deta hai; asli zindagi mein business se poochhte ki sahi kaunsa).
- **sheet_orders**: 5 rows, har order ki ek. **order_items**: 7 rows, sirf keys aur qty.
- Price badalna ab ek row par ek UPDATE hai, aur bina orders ke naya product jud sakta hai: update aur insert anomalies khatam. (\`sheet_\` prefix unhe practice wali \`orders\` aur \`products\` tables se alag rakhta hai.)`),

  h('Third normal form (3NF): no facts about other facts', 'Third normal form (3NF): doosre facts ke baare mein facts nahi'),
  p(`**3NF**: a non-key column must depend on the key **directly**, not through another non-key column (**no transitive dependency**). A classic memory line: every column must describe "the key, the whole key, and nothing but the key".

In \`sheet_orders\`, if we also stored \`customer_city\`, the chain would be order_id → customer → customer_city: the city is a fact about the **customer**, not about the order. So customers get their own table: \`customers(customer, city)\`, and orders keep only the customer key. Our practice database already does this for employees: an employee row stores \`department\`, and the department's \`location\` and \`budget\` live in \`departments\`, not repeated on every employee.

**BCNF** (Boyce–Codd) is a slightly stricter 3NF for tables with overlapping candidate keys; **4NF/5NF** handle multi-valued facts. In practice, reaching 3NF is the standard target for app databases.`,
    `**3NF**: non-key column key par **seedha** nirbhar ho, kisi doosre non-key column ke zariye nahi (**transitive dependency nahi**). Yaad rakhne ki line: har column "key, poori key, aur key ke siva kuch nahi" ka varnan kare.

\`sheet_orders\` mein agar \`customer_city\` bhi rakhte, to chain hoti order_id → customer → customer_city: city **customer** ke baare mein fact hai, order ke baare mein nahi. Isliye customers ki apni table: \`customers(customer, city)\`, aur orders sirf customer key rakhte hain. Hamara practice database employees ke liye ye pehle se karta hai: employee row \`department\` rakhti hai, aur department ki \`location\` aur \`budget\` \`departments\` mein rehti hain, har employee par dohraayi nahi jaati.

**BCNF** (Boyce–Codd) overlapping candidate keys wali tables ke liye thoda sakht 3NF hai; **4NF/5NF** multi-valued facts sambhalte hain. Practice mein app databases ke liye 3NF tak pahunchna standard lakshya hai.`),
  ex('A 3NF lookup: location comes from departments', '3NF lookup: location departments se aati hai', c`SELECT e.name, e.department, d.location
FROM employees e
JOIN departments d ON d.name = e.department
WHERE d.location = 'Mumbai'
ORDER BY e.name;`, 5,
    `- Mumbai is stored **once** per department in \`departments\`. If Sales moves to Pune, one UPDATE on one row moves all its employees' "office location" at once. Had we stored location on each employee, we'd update many rows and risk missing some.`,
    `- Mumbai \`departments\` mein har department ke liye **ek baar** rakha hai. Sales Pune shift ho to ek row par ek UPDATE uske saare employees ki "office location" ek saath badal deta hai. Location har employee par rakhte to kai rows update karni padti aur kuch chhootne ka khatra rehta.`),

  h('Denormalisation and star schemas', 'Denormalisation aur star schemas'),
  p(`Normalised designs are ideal for **OLTP** systems (apps that insert and update rows all day: banking, e-commerce). Analytics (**OLAP**) is different: huge read-only queries that join many tables are slow, so data warehouses (Snowflake, BigQuery, Redshift) use a **star schema**:

- a central **fact table** with one row per event and numeric measures (\`fact_sales(date_key, product_key, store_key, qty, revenue)\`),
- surrounding **dimension tables** with descriptive attributes (\`dim_date\`, \`dim_product\`, \`dim_store\`), often deliberately denormalised (category name stored right on the product).

**Denormalising** means accepting some redundancy for speed: summary tables, a copied \`customer_name\` on invoices (which must keep the name *as it was* when billed), or pre-computed counters. Do it on purpose, document it, and keep the copies in sync (triggers, batch jobs). For machine learning, the final training dataset is usually one wide, denormalised table built from the normalised sources by SQL.`,
    `Normalised designs **OLTP** systems ke liye aadarsh hain (din bhar rows insert aur update karne wale apps: banking, e-commerce). Analytics (**OLAP**) alag hai: bahut si tables jodne wali vishaal read-only queries dheemi hoti hain, isliye data warehouses (Snowflake, BigQuery, Redshift) **star schema** use karte hain:

- beech mein **fact table** jisme har event ki ek row aur numeric measures (\`fact_sales(date_key, product_key, store_key, qty, revenue)\`),
- charon taraf **dimension tables** varnan wale attributes ke saath (\`dim_date\`, \`dim_product\`, \`dim_store\`), aksar jaan-boojh kar denormalised (category ka naam seedha product par).

**Denormalise** karne ka matlab speed ke liye thodi redundancy maanna: summary tables, invoices par copy kiya \`customer_name\` (jo bill ke *waqt* ka naam rakhe), ya pehle se gine counters. Jaan-boojh kar karo, likh kar rakho, aur copies ko sync rakho (triggers, batch jobs). Machine learning ke liye aakhri training dataset aam taur par normalised sources se SQL dwara bani ek chaudi, denormalised table hota hai.`),
  ex('A tiny star schema from the sales table', 'Sales table se chhota star schema', c`CREATE TABLE dim_month AS
  SELECT DISTINCT strftime('%Y-%m', sale_date) AS month_key,
         CAST(strftime('%m', sale_date) AS INTEGER) AS month_no,
         CASE WHEN strftime('%m', sale_date) <= '03' THEN 'Q1' ELSE 'Q2' END AS quarter
  FROM sales;

CREATE TABLE fact_sales AS
  SELECT strftime('%Y-%m', sale_date) AS month_key, region, product, amount FROM sales;

SELECT d.quarter, f.region, SUM(f.amount) AS revenue
FROM fact_sales f
JOIN dim_month d ON d.month_key = f.month_key
GROUP BY d.quarter, f.region
ORDER BY d.quarter, revenue DESC;`, null,
    `- \`dim_month\` describes each month once (its number and quarter); \`fact_sales\` holds one row per sale with the month key and the measure. A BI tool (Power BI, Tableau) builds every "revenue by quarter by region" chart with exactly this kind of join.`,
    `- \`dim_month\` har mahine ka varnan ek baar karta hai (uska number aur quarter); \`fact_sales\` har sale ki ek row month key aur measure ke saath rakhta hai. BI tool (Power BI, Tableau) har "quarter aur region ke hisaab se revenue" chart bilkul aise join se banata hai.`),
  tip(`A quick design checklist: every table has a primary key · each fact lives in one place · foreign keys link tables (and are indexed) · no comma lists or numbered columns · money in DECIMAL/integer paise · dates in ISO/DATE types · names are clear snake_case · constraints guard every rule the business states.`,
    `Jaldi design checklist: har table ki primary key · har fact ek jagah · foreign keys tables jodti hain (aur indexed hain) · comma lists ya numbered columns nahi · paisa DECIMAL/integer paise mein · dates ISO/DATE types mein · naam saaf snake_case · business ka har niyam constraints se surakshit.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', SHEET + "SELECT customer FROM order_sheet GROUP BY customer HAVING COUNT(DISTINCT customer_city) > 1;", 1, 'Asha has two cities: an update anomaly.', 'Asha ki do cities: update anomaly.'),
    mcq('Where does the foreign key go in a one-to-many relationship?', 'One-to-many relationship mein foreign key kahan jaati hai?', [['On the "many" side (orders.customer_id)', '"Many" side par (orders.customer_id)'], ['On the "one" side', '"One" side par'], ['In both tables', 'Dono tables mein']], 0, 'Each order points to its one customer.', 'Har order apne ek customer ki taraf ishara karta hai.'),
    mcq('How is a many-to-many relationship stored?', 'Many-to-many relationship kaise rakha jaata hai?', [['A junction table with two foreign keys', 'Do foreign keys wali junction table'], ['A comma list in one column', 'Ek column mein comma list'], ['Two foreign keys in each table', 'Har table mein do foreign keys']], 0, 'Like enrollments(student_id, course_id).', 'Jaise enrollments(student_id, course_id).'),
    mcq('A column `skills = \'python,sql\'` breaks…', 'Column `skills = \'python,sql\'` kya todta hai?', ['1NF', '2NF', '3NF', 'Nothing'], 0, '1NF needs one atomic value per cell.', '1NF har cell mein ek atomic value maangta hai.'),
    mcq('`product_name` in a table keyed by (order_id, product_id) breaks…', '(order_id, product_id) key wali table mein `product_name` kya todta hai?', ['1NF', '2NF', '3NF'], 1, 'It depends on only part of the key: a partial dependency.', 'Wo key ke sirf hisse par nirbhar: partial dependency.'),
    mcq('`dept_location` stored on each employee row breaks…', 'Har employee row par rakha `dept_location` kya todta hai?', ['1NF', '2NF', '3NF'], 2, 'employee → department → location is a transitive dependency.', 'employee → department → location transitive dependency hai.'),
    mcq('Which anomaly: you can\'t add a new product until someone orders it?', 'Kaunsi anomaly: koi order kare tab tak naya product nahi jod sakte?', ['Insert', 'Update', 'Delete'], 0, 'A fact can\'t be stored without an unrelated fact.', 'Ek fact bina asambandhit fact ke nahi rakh sakte.'),
    mcq('Why do data warehouses denormalise into star schemas?', 'Data warehouses star schemas mein denormalise kyun karte hain?', [['Faster, simpler analytic queries over huge data', 'Vishaal data par tez, saral analytic queries'], ['To save disk space', 'Disk jagah bachane'], ['Because joins are not allowed', 'Kyunki joins allowed nahi']], 0, 'Fewer joins and pre-shaped data for reports.', 'Kam joins aur reports ke liye pehle se dhala data.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('The starter creates `order_sheet`. Find customers stored with **more than one city** (`customer`).', 'Starter `order_sheet` banata hai. **Ek se zyada city** ke saath rakhe customers (`customer`).', SHEET + c`SELECT customer FROM order_sheet GROUP BY customer HAVING COUNT(DISTINCT customer_city) > 1;`, SHEET),
  task('Find products stored with **more than one price**: `product`, `prices` (number of distinct prices).', '**Ek se zyada price** ke saath rakhe products: `product`, `prices` (distinct prices ki ginti).', SHEET + c`SELECT product, COUNT(DISTINCT price) AS prices FROM order_sheet GROUP BY product HAVING COUNT(DISTINCT price) > 1;`, SHEET),
  task('How many times is each **category** name repeated in the sheet? Show `category`, `copies` ordered by category.', 'Sheet mein har **category** naam kitni baar dohraaya gaya? `category`, `copies` category se sorted.', SHEET + c`SELECT category, COUNT(*) AS copies FROM order_sheet GROUP BY category ORDER BY category;`, SHEET),
  task('Create a `customers` table from the sheet with one row per customer and their **latest** city (city of their most recent order), then show it ordered by customer.', 'Sheet se `customers` table banao, har customer ki ek row aur unki **sabse nayi** city (sabse naye order ki city) ke saath, phir customer se sorted dikhao.', SHEET + c`CREATE TABLE customers_n AS SELECT customer, customer_city AS city FROM (SELECT customer, customer_city, ROW_NUMBER() OVER (PARTITION BY customer ORDER BY order_date DESC, order_id DESC) AS rn FROM order_sheet) WHERE rn = 1; SELECT * FROM customers_n ORDER BY customer;`, SHEET, ['Use ROW_NUMBER() OVER (PARTITION BY customer ORDER BY order_date DESC) and keep rn = 1. Name the table customers_n to avoid the practice customers table.', 'ROW_NUMBER() OVER (PARTITION BY customer ORDER BY order_date DESC) use karo aur rn = 1 rakho. Practice customers table se bachne ke liye naam customers_n rakho.']),
  task('Create `products_n(product, category, price)` from the sheet using each product\'s **latest** price, then show it ordered by product.', 'Sheet se har product ki **sabse nayi** price ke saath `products_n(product, category, price)` banao, phir product se sorted.', SHEET + c`CREATE TABLE products_n AS SELECT product, category, price FROM (SELECT product, category, price, ROW_NUMBER() OVER (PARTITION BY product ORDER BY order_date DESC, order_id DESC) AS rn FROM order_sheet) WHERE rn = 1; SELECT * FROM products_n ORDER BY product;`, SHEET),
  task('Create `orders_n` with **one row per order** (`order_id`, `order_date`, `customer`) and show the number of rows `n`.', '**Har order ki ek row** (`order_id`, `order_date`, `customer`) wali `orders_n` banao aur rows ki ginti `n`.', SHEET + c`CREATE TABLE orders_n AS SELECT DISTINCT order_id, order_date, customer FROM order_sheet; SELECT COUNT(*) AS n FROM orders_n;`, SHEET),
  task('Create `items_n(order_id, product, qty)` from the sheet (keys and quantity only), then show the units per order: `order_id`, `units` ordered by order_id.', 'Sheet se `items_n(order_id, product, qty)` banao (sirf keys aur quantity), phir har order ki units: `order_id`, `units` order_id se sorted.', SHEET + c`CREATE TABLE items_n AS SELECT order_id, product, qty FROM order_sheet; SELECT order_id, SUM(qty) AS units FROM items_n GROUP BY order_id ORDER BY order_id;`, SHEET),
  task('The starter creates `people_skills` with comma lists. Split it into rows: `name`, `skill` ordered by name, skill.', 'Starter comma lists wali `people_skills` banata hai. Rows mein todo: `name`, `skill` name, skill se sorted.', SKILLS + c`SELECT ps.name, j.value AS skill FROM people_skills ps, ${split} j ORDER BY ps.name, skill;`, SKILLS, ['FROM people_skills ps, json_each(\'["\' || replace(ps.skills, \',\', \'","\') || \'"]\') j', 'FROM people_skills ps, json_each(\'["\' || replace(ps.skills, \',\', \'","\') || \'"]\') j']),
  task('Save the split as a 1NF table `person_skills(name, skill)` and show **how many people** know each skill: `skill`, `people` ordered by people DESC, skill.', 'Split ko 1NF table `person_skills(name, skill)` mein save karo aur har skill **kitne log** jaante hain: `skill`, `people` people DESC, skill se sorted.', SKILLS + c`CREATE TABLE person_skills AS SELECT ps.name, j.value AS skill FROM people_skills ps, ${split} j; SELECT skill, COUNT(*) AS people FROM person_skills GROUP BY skill ORDER BY people DESC, skill;`, SKILLS),
  task('Using the split, list the people who know **both** python and sql.', 'Split use karke wo log jo python **aur** sql **dono** jaante hain.', SKILLS + c`SELECT ps.name FROM people_skills ps, ${split} j WHERE j.value IN ('python', 'sql') GROUP BY ps.name HAVING COUNT(DISTINCT j.value) = 2;`, SKILLS),
  task('Show each person and their **number of skills** `n_skills`, ordered by n_skills DESC, name (count the split rows).', 'Har insaan aur unki **skills ki ginti** `n_skills`, n_skills DESC, name se sorted (split rows gino).', SKILLS + c`SELECT ps.name, COUNT(*) AS n_skills FROM people_skills ps, ${split} j GROUP BY ps.name ORDER BY n_skills DESC, ps.name;`, SKILLS),
  task('**Many-to-many**: show every student\'s `name` with the course `title`s they take, ordered by name, title.', '**Many-to-many**: har student ka `name` aur unke courses ke `title`, name, title se sorted.', c`SELECT s.name, c.title FROM students s JOIN enrollments e ON e.student_id = s.id JOIN courses c ON c.id = e.course_id ORDER BY s.name, c.title;`),
  task('For each course show `title` and number of students `students`, including courses with none, ordered by students DESC, title.', 'Har course ka `title` aur students ki ginti `students`, bina students wale courses bhi, students DESC, title se sorted.', c`SELECT c.title, COUNT(e.student_id) AS students FROM courses c LEFT JOIN enrollments e ON e.course_id = c.id GROUP BY c.id, c.title ORDER BY students DESC, c.title;`),
  task('Students enrolled in **more than one** course: `name`, `courses`, ordered by name.', '**Ek se zyada** course mein enrolled students: `name`, `courses`, name se sorted.', c`SELECT s.name, COUNT(*) AS courses FROM students s JOIN enrollments e ON e.student_id = s.id GROUP BY s.id, s.name HAVING COUNT(*) > 1 ORDER BY s.name;`),
  task('Students **not enrolled** in any course (`name`).', 'Kisi course mein **enrolled nahi** students (`name`).', c`SELECT name FROM students s WHERE NOT EXISTS (SELECT 1 FROM enrollments e WHERE e.student_id = s.id);`),
  task('**1:N**: show each department `name` with its number of employees `staff` and its `location` (from departments), ordered by staff DESC, name.', '**1:N**: har department ka `name`, employees ki ginti `staff` aur uski `location` (departments se), staff DESC, name se sorted.', c`SELECT d.name, COUNT(e.id) AS staff, d.location FROM departments d LEFT JOIN employees e ON e.department = d.name GROUP BY d.id, d.name, d.location ORDER BY staff DESC, d.name;`),
  task('A **3NF** fix in action: move Sales to **Pune** with one UPDATE on departments, then show the `name`s of employees whose department location is Pune, ordered.', '**3NF** fix kaam karte hue: departments par ek UPDATE se Sales ko **Pune** le jao, phir un employees ke `name` jinke department ki location Pune hai, sorted.', c`UPDATE departments SET location = 'Pune' WHERE name = 'Sales'; SELECT e.name FROM employees e JOIN departments d ON d.name = e.department WHERE d.location = 'Pune' ORDER BY e.name;`),
  task('Build a **denormalised** reporting table `order_report` with `order_id`, customer `name`, customer `city`, product `name AS product`, `category`, `quantity * price AS value` from orders, customers and products; show its total value `total`.', 'Orders, customers aur products se **denormalised** reporting table `order_report` banao: `order_id`, customer `name`, customer `city`, product `name AS product`, `category`, `quantity * price AS value`; uski kul value `total`.', c`CREATE TABLE order_report AS SELECT o.id AS order_id, c.name, c.city, p.name AS product, p.category, o.quantity * p.price AS value FROM orders o JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id; SELECT SUM(value) AS total FROM order_report;`),
  task('From that `order_report`, show revenue per customer city `city`, `revenue` ordered by revenue DESC (no joins needed now).', 'Us `order_report` se har customer city ka revenue `city`, `revenue`, revenue DESC (ab joins nahi chahiye).', c`CREATE TABLE order_report AS SELECT o.id AS order_id, c.name, c.city, p.name AS product, p.category, o.quantity * p.price AS value FROM orders o JOIN customers c ON c.id = o.customer_id JOIN products p ON p.id = o.product_id; SELECT city, SUM(value) AS revenue FROM order_report GROUP BY city ORDER BY revenue DESC;`),
  task('Star schema: create `dim_product` (`id`, `name`, `category`) from products and `fact_orders` (`product_id`, `order_date`, `quantity`) from orders, then show units sold per category `category`, `units` ordered by category.', 'Star schema: products se `dim_product` (`id`, `name`, `category`) aur orders se `fact_orders` (`product_id`, `order_date`, `quantity`) banao, phir har category ki biki units `category`, `units` category se sorted.', c`CREATE TABLE dim_product AS SELECT id, name, category FROM products; CREATE TABLE fact_orders AS SELECT product_id, order_date, quantity FROM orders; SELECT d.category, SUM(f.quantity) AS units FROM fact_orders f JOIN dim_product d ON d.id = f.product_id GROUP BY d.category ORDER BY d.category;`),
);
