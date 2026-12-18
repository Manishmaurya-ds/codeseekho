// SQL › Getting started › Data types, typeof, CAST and SQL dialects. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('intro-types', 'Data types, CAST and SQL dialects', 'Data types, CAST aur SQL dialects',
  p(`Every value in a database has a **type**: a whole number, a decimal, text, a date, true/false, or "unknown" (NULL). Types decide what you can do with a value (you can add numbers, not names), how it sorts (\`'10'\` as text sorts before \`'9'\`), and how much space it takes.

SQL is a standard, but each database product speaks a slightly different **dialect** and has its own list of types. This lesson covers the types of SQLite (which runs the lessons here), checking a value's type with \`typeof()\`, converting with \`CAST\`, the common traps, and the types you'll meet in **MySQL** and **PostgreSQL** at work.`,
    `Database ki har value ka ek **type** hota hai: poora number, decimal, text, date, true/false, ya "anjaan" (NULL). Type tay karta hai ki value ke saath kya kar sakte ho (numbers jod sakte ho, naam nahi), wo kaise sort hoti hai (text \`'10'\`, \`'9'\` se pehle aata hai), aur kitni jagah leti hai.

SQL ek standard hai, lekin har database product thoda alag **dialect** bolta hai aur uski apni types ki list hoti hai. Ye lesson SQLite (jo yahan lessons chalata hai) ki types, \`typeof()\` se type check karna, \`CAST\` se badalna, aam galtiyan, aur kaam par milne wali **MySQL** aur **PostgreSQL** ki types sikhata hai.`),

  h('SQL dialects', 'SQL dialects'),
  p(`About 90% of SQL is the same everywhere. The differences are mostly in functions, types and a few keywords:

| Database | Where you meet it | Notes |
|---|---|---|
| **MySQL** / MariaDB | websites, PHP and Node apps, startups | \`LIMIT\`, \`CONCAT()\`, names quoted with backticks |
| **PostgreSQL** | modern apps, analytics, Supabase | very standard; \`::\` casts, \`ILIKE\` |
| **SQL Server** | banks, big companies (T-SQL) | \`TOP 10\`, \`GETDATE()\`, \`[names]\` |
| **Oracle** | large enterprises, government | \`FROM dual\`, \`FETCH FIRST\`, \`NVL()\` |
| **SQLite** | inside phones, browsers, apps; these lessons | one file, no server, flexible types |
| BigQuery, Snowflake, Redshift | data warehouses for analytics | Standard SQL plus extras |

This course teaches standard SQL, runs it on SQLite, and shows the MySQL / PostgreSQL version wherever they differ.`,
    `SQL ka lagbhag 90% har jagah ek jaisa hai. Fark zyaadatar functions, types aur kuch keywords mein hai:

| Database | Kahan milta hai | Notes |
|---|---|---|
| **MySQL** / MariaDB | websites, PHP aur Node apps, startups | \`LIMIT\`, \`CONCAT()\`, names backticks mein |
| **PostgreSQL** | modern apps, analytics, Supabase | bahut standard; \`::\` casts, \`ILIKE\` |
| **SQL Server** | banks, badi companies (T-SQL) | \`TOP 10\`, \`GETDATE()\`, \`[names]\` |
| **Oracle** | bade enterprises, sarkar | \`FROM dual\`, \`FETCH FIRST\`, \`NVL()\` |
| **SQLite** | phones, browsers, apps ke andar; ye lessons | ek file, server nahi, lachila types |
| BigQuery, Snowflake, Redshift | analytics ke data warehouses | Standard SQL plus extras |

Ye course standard SQL sikhata hai, use SQLite par chalata hai, aur jahan fark hai wahan MySQL / PostgreSQL version dikhata hai.`),

  h('SQLite storage classes and typeof()', 'SQLite storage classes aur typeof()'),
  p(`Every value in SQLite belongs to one of five **storage classes**:

| Class | Holds | Examples |
|---|---|---|
| \`INTEGER\` | whole numbers | \`42\`, \`-7\`, \`0\` |
| \`REAL\` | decimal numbers (floating point) | \`3.14\`, \`70.8\` |
| \`TEXT\` | text | \`'Delhi'\`, \`'2026-01-05'\` |
| \`BLOB\` | raw bytes (images, files) | \`x'89504E47'\` |
| \`NULL\` | missing / unknown | \`NULL\` |

\`typeof(value)\` tells you which class a value has. There is **no separate boolean or date type**: true/false are the integers \`1\` and \`0\`, and dates are stored as text like \`'2026-01-05'\` (which sorts correctly, because the year comes first).`,
    `SQLite ki har value paanch **storage classes** mein se ek mein hoti hai:

| Class | Kya rakhti hai | Examples |
|---|---|---|
| \`INTEGER\` | poore numbers | \`42\`, \`-7\`, \`0\` |
| \`REAL\` | decimal numbers (floating point) | \`3.14\`, \`70.8\` |
| \`TEXT\` | text | \`'Delhi'\`, \`'2026-01-05'\` |
| \`BLOB\` | raw bytes (images, files) | \`x'89504E47'\` |
| \`NULL\` | khaali / anjaan | \`NULL\` |

\`typeof(value)\` batata hai value kis class ki hai. **Alag boolean ya date type nahi hai**: true/false integers \`1\` aur \`0\` hain, aur dates \`'2026-01-05'\` jaise text mein rakhi jaati hain (jo sahi sort hoti hain, kyunki saal pehle aata hai).`),
  ex('The type of each value', 'Har value ka type', c`SELECT typeof(42)         AS a,
       typeof(3.14)       AS b,
       typeof('Delhi')    AS c,
       typeof(NULL)       AS d,
       typeof(x'41')      AS e,
       typeof(5 > 3)      AS f,
       5 > 3              AS g;`, 1,
    `- a = integer, b = real, c = text, d = null, e = blob.
- \`5 > 3\` is a comparison: its result is the integer \`1\` (true), so f = integer and g = 1. A false comparison gives \`0\`.`,
    `- a = integer, b = real, c = text, d = null, e = blob.
- \`5 > 3\` ek comparison hai: uska result integer \`1\` (true) hai, isliye f = integer aur g = 1. Galat comparison \`0\` deta hai.`),
  ex('Types of real columns', 'Asli columns ki types', c`SELECT name, typeof(name), marks, typeof(marks)
FROM students;`, 12,
    `- Names are \`text\`, marks are \`integer\`, except Ishita Das, whose missing mark has type \`null\`.
- \`typeof()\` is handy when imported data looks wrong, for example numbers that were saved as text.`,
    `- Naam \`text\` hain, marks \`integer\`, siwaay Ishita Das ke, jiske missing mark ka type \`null\` hai.
- Import kiya data galat lage tab \`typeof()\` kaam aata hai, jaise text ki tarah save hue numbers.`),

  h('Converting with CAST', 'CAST se badalna'),
  p(`\`CAST(value AS type)\` converts a value. In SQLite the target types are \`INTEGER\`, \`REAL\`, \`TEXT\`, \`NUMERIC\` and \`BLOB\`.

- Text to number: \`CAST('42' AS INTEGER)\` → 42. SQLite reads the **leading digits** and ignores the rest: \`CAST('12abc' AS INTEGER)\` → 12, and text with no digits becomes 0.
- Decimal to integer **cuts off** the fraction (it does not round): \`CAST(3.99 AS INTEGER)\` → 3, and \`-3.99\` → -3.
- Integer to real: \`CAST(7 AS REAL)\` → 7.0, useful to avoid whole-number division.
- Anything to text: \`CAST(123 AS TEXT)\`.`,
    `\`CAST(value AS type)\` value badalta hai. SQLite mein target types \`INTEGER\`, \`REAL\`, \`TEXT\`, \`NUMERIC\` aur \`BLOB\` hain.

- Text se number: \`CAST('42' AS INTEGER)\` → 42. SQLite **shuru ke digits** padhta hai aur baaki chhod deta hai: \`CAST('12abc' AS INTEGER)\` → 12, aur bina digits wala text 0 ban jaata hai.
- Decimal se integer fraction **kaat deta hai** (round nahi karta): \`CAST(3.99 AS INTEGER)\` → 3, aur \`-3.99\` → -3.
- Integer se real: \`CAST(7 AS REAL)\` → 7.0, poore bhaag se bachne ke liye kaam ka.
- Kuch bhi text mein: \`CAST(123 AS TEXT)\`.`),
  ex('CAST in action', 'CAST kaam karte hue', c`SELECT CAST('42' AS INTEGER) + 1   AS from_text,
       CAST(3.99 AS INTEGER)        AS cut_off,
       CAST('12abc' AS INTEGER)     AS leading_digits,
       CAST(7 AS REAL) / 2          AS exact_half,
       CAST(2026 AS TEXT) || '-27'  AS as_text;`, 1,
    `- from_text = 43: the text '42' became a number, then 1 was added.
- cut_off = 3: CAST never rounds.
- leading_digits = 12. exact_half = 3.5 because 7.0 / 2 keeps decimals. as_text = '2026-27'.`,
    `- from_text = 43: text '42' number bana, phir 1 juda.
- cut_off = 3: CAST kabhi round nahi karta.
- leading_digits = 12. exact_half = 3.5 kyunki 7.0 / 2 decimals rakhta hai. as_text = '2026-27'.`),
  ex('Average-style division without the trap', 'Bina galti ke bhaag', c`SELECT title,
       CAST(fee AS REAL) / duration_weeks AS per_week
FROM courses;`, 5,
    `- Turning \`fee\` into REAL first means 1499 / 4 gives 374.75 instead of 374.`,
    `- Pehle \`fee\` ko REAL banane se 1499 / 4, 374 ki jagah 374.75 deta hai.`),

  h('Traps: text that looks like a number', 'Galtiyan: number jaisa dikhne wala text'),
  p(`- **Sorting and comparing text compares letter by letter.** As text, \`'10' < '9'\` is **true**, because the character "1" comes before "9". Numbers stored as text sort wrongly: 1, 10, 100, 2, 20…
- In SQLite, a number is always "smaller" than any text when you compare mixed types, so \`10 < '9'\` is also true, for a different reason. Keep numbers in number columns.
- Arithmetic converts text automatically: \`'10' + 5\` is 15. Joining converts numbers to text: \`'10' || 5\` is \`'105'\`.
- **Decimals are approximate**: \`0.1 + 0.2\` is \`0.30000000000000004\`, so \`0.1 + 0.2 = 0.3\` is false. Money in real databases uses \`DECIMAL\` (exact), or whole paise in an INTEGER.`,
    `- **Text ki sorting aur comparison letter-by-letter hoti hai.** Text ki tarah \`'10' < '9'\` **true** hai, kyunki character "1", "9" se pehle aata hai. Text mein rakhe numbers galat sort hote hain: 1, 10, 100, 2, 20…
- SQLite mein mixed types compare karo to number hamesha kisi bhi text se "chhota" hota hai, isliye \`10 < '9'\` bhi true hai, alag wajah se. Numbers ko number columns mein rakho.
- Arithmetic text ko apne aap badalta hai: \`'10' + 5\` = 15. Jodna numbers ko text banata hai: \`'10' || 5\` = \`'105'\`.
- **Decimals andaazan hote hain**: \`0.1 + 0.2\` = \`0.30000000000000004\`, isliye \`0.1 + 0.2 = 0.3\` false hai. Asli databases mein paisa \`DECIMAL\` (exact) mein, ya poore paise INTEGER mein rakha jaata hai.`),
  ex('Text vs number comparisons', 'Text vs number comparison', c`SELECT '10' < '9'      AS text_compare,
       10 < 9          AS number_compare,
       CAST('10' AS INTEGER) < CAST('9' AS INTEGER) AS fixed,
       '10' + 5        AS added,
       '10' || 5       AS joined,
       0.1 + 0.2 = 0.3 AS exact_equal;`, 1,
    `- text_compare = 1 (true!), number_compare = 0, fixed = 0 after casting both to numbers.
- added = 15, joined = '105', exact_equal = 0 (false) because of floating-point rounding.`,
    `- text_compare = 1 (true!), number_compare = 0, dono ko number banane ke baad fixed = 0.
- added = 15, joined = '105', exact_equal = 0 (false) floating-point rounding ki wajah se.`),

  h('Type affinity: SQLite is flexible', 'Type affinity: SQLite lachila hai'),
  p(`In MySQL or PostgreSQL, a column declared \`INT\` only accepts numbers. SQLite is relaxed: the declared type is a **preference** (called *affinity*). A column declared \`INTEGER\` converts \`'42'\` to the number 42 when it can, but would still store \`'hello'\` as text. Newer SQLite has \`STRICT\` tables that refuse wrong types. Because of this flexibility, always check types when data comes from CSV files or forms.`,
    `MySQL ya PostgreSQL mein \`INT\` declare kiya column sirf numbers leta hai. SQLite dheela hai: declared type ek **pasand** hai (ise *affinity* kehte hain). \`INTEGER\` column \`'42'\` ko jab ho sake number 42 bana deta hai, lekin \`'hello'\` ko phir bhi text ki tarah rakh lega. Naye SQLite mein \`STRICT\` tables hain jo galat types mana kar deti hain. Is lachilepan ki wajah se CSV files ya forms se aaye data ki types hamesha check karo.`),
  ex('Affinity converts when it can', 'Affinity jab ho sake badal deti hai', c`CREATE TABLE t (n INTEGER, s TEXT);
INSERT INTO t VALUES ('42', 42), ('hello', 7);
SELECT n, typeof(n), s, typeof(s) FROM t;`, 2,
    `- Row 1: '42' went into the INTEGER column and became the number 42; 42 went into the TEXT column and became the text '42'.
- Row 2: 'hello' can't be a number, so it stays text even in the INTEGER column. MySQL in strict mode would reject it.`,
    `- Row 1: '42' INTEGER column mein gaya aur number 42 ban gaya; 42 TEXT column mein gaya aur text '42' ban gaya.
- Row 2: 'hello' number nahi ban sakta, isliye INTEGER column mein bhi text raha. Strict mode wala MySQL ise mana kar deta.`),

  h('Types in MySQL and PostgreSQL', 'MySQL aur PostgreSQL mein types'),
  p(`When you create tables at work you choose from a longer list:

| Kind | MySQL | PostgreSQL | Use for |
|---|---|---|---|
| Whole numbers | \`TINYINT\`, \`SMALLINT\`, \`INT\`, \`BIGINT\` (\`UNSIGNED\` = no negatives) | \`SMALLINT\`, \`INTEGER\`, \`BIGINT\` | ids, counts, ages |
| Auto ids | \`INT AUTO_INCREMENT\` | \`SERIAL\` / \`GENERATED ... AS IDENTITY\` | primary keys |
| Exact decimals | \`DECIMAL(10, 2)\` | \`NUMERIC(10, 2)\` | **money**, prices |
| Approximate decimals | \`FLOAT\`, \`DOUBLE\` | \`REAL\`, \`DOUBLE PRECISION\` | measurements, scores, ML features |
| Short text | \`VARCHAR(100)\`, \`CHAR(10)\` | \`VARCHAR(100)\`, \`TEXT\` | names, emails, codes |
| Long text | \`TEXT\`, \`MEDIUMTEXT\` | \`TEXT\` | descriptions, comments |
| True / false | \`BOOLEAN\` (= \`TINYINT(1)\`) | \`BOOLEAN\` | flags like is_active |
| Dates and times | \`DATE\`, \`TIME\`, \`DATETIME\`, \`TIMESTAMP\` | \`DATE\`, \`TIME\`, \`TIMESTAMP\`, \`TIMESTAMPTZ\` | birthdays, order times |
| Fixed choices | \`ENUM('S','M','L')\` | an enum type or a CHECK | sizes, status |
| Documents | \`JSON\` | \`JSON\`, \`JSONB\` | flexible attributes |
| Bytes | \`BLOB\` | \`BYTEA\` | files (usually better stored outside the database) |

\`VARCHAR(100)\` means "up to 100 characters". \`DECIMAL(10, 2)\` means 10 digits in total, 2 after the decimal point (up to 99,999,999.99).`,
    `Kaam par tables banate waqt lambi list se chunte ho:

| Kind | MySQL | PostgreSQL | Kis liye |
|---|---|---|---|
| Poore numbers | \`TINYINT\`, \`SMALLINT\`, \`INT\`, \`BIGINT\` (\`UNSIGNED\` = minus nahi) | \`SMALLINT\`, \`INTEGER\`, \`BIGINT\` | ids, ginti, umar |
| Auto ids | \`INT AUTO_INCREMENT\` | \`SERIAL\` / \`GENERATED ... AS IDENTITY\` | primary keys |
| Exact decimals | \`DECIMAL(10, 2)\` | \`NUMERIC(10, 2)\` | **paisa**, prices |
| Andaazan decimals | \`FLOAT\`, \`DOUBLE\` | \`REAL\`, \`DOUBLE PRECISION\` | naap, scores, ML features |
| Chhota text | \`VARCHAR(100)\`, \`CHAR(10)\` | \`VARCHAR(100)\`, \`TEXT\` | naam, emails, codes |
| Lamba text | \`TEXT\`, \`MEDIUMTEXT\` | \`TEXT\` | description, comments |
| True / false | \`BOOLEAN\` (= \`TINYINT(1)\`) | \`BOOLEAN\` | is_active jaise flags |
| Dates aur time | \`DATE\`, \`TIME\`, \`DATETIME\`, \`TIMESTAMP\` | \`DATE\`, \`TIME\`, \`TIMESTAMP\`, \`TIMESTAMPTZ\` | janamdin, order ka samay |
| Fixed choices | \`ENUM('S','M','L')\` | enum type ya CHECK | sizes, status |
| Documents | \`JSON\` | \`JSON\`, \`JSONB\` | lachile attributes |
| Bytes | \`BLOB\` | \`BYTEA\` | files (aksar database ke bahar rakhna behtar) |

\`VARCHAR(100)\` matlab "zyada se zyada 100 characters". \`DECIMAL(10, 2)\` matlab kul 10 digits, decimal ke baad 2 (99,999,999.99 tak).`),
  other('Casting in MySQL and PostgreSQL', 'MySQL aur PostgreSQL mein casting', c`-- MySQL
SELECT CAST('42' AS SIGNED), CAST(3.5 AS CHAR), CAST('19.99' AS DECIMAL(10, 2));
-- PostgreSQL: CAST, or the short :: form
SELECT CAST('42' AS INTEGER), '42'::int, 3.5::text, '2026-01-05'::date;`,
    `- MySQL casts to \`SIGNED\`/\`UNSIGNED\` (integers), \`CHAR\`, \`DECIMAL\`, \`DATE\`, \`DATETIME\`.
- PostgreSQL's \`value::type\` is the same as \`CAST(value AS type)\`, and PostgreSQL raises an error for '12abc' instead of quietly returning 12.`,
    `- MySQL \`SIGNED\`/\`UNSIGNED\` (integers), \`CHAR\`, \`DECIMAL\`, \`DATE\`, \`DATETIME\` mein cast karta hai.
- PostgreSQL ka \`value::type\`, \`CAST(value AS type)\` jaisa hi hai, aur '12abc' par chup-chaap 12 dene ke bajaye error deta hai.`),
  tip(`Choose types on purpose: **INTEGER for counts and ids, DECIMAL for money, TEXT/VARCHAR for names, DATE/TIMESTAMP for time, BOOLEAN for yes/no.** Wrong types cause wrong sorting, slow queries and rounding errors in money.`,
    `Types soch-samajh ke chuno: **ginti aur ids ke liye INTEGER, paise ke liye DECIMAL, naam ke liye TEXT/VARCHAR, samay ke liye DATE/TIMESTAMP, haan/na ke liye BOOLEAN.** Galat types se galat sorting, dheemi queries aur paise mein rounding ki galtiyan hoti hain.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT typeof('2026-01-05');", 'text', 'SQLite has no date type; dates are text.', 'SQLite mein date type nahi; dates text hain.'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT typeof(10 / 4);', 'integer', 'Whole number divided by whole number stays an integer (2).', 'Poore number ka poore number se bhaag integer hi rehta hai (2).'),
    valq('What does this return?', 'Ye kya lautata hai?', 'SELECT CAST(9.99 AS INTEGER);', 9, 'CAST cuts off the fraction; it does not round.', 'CAST fraction kaat deta hai; round nahi karta.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT CAST('250 rupees' AS INTEGER);", 250, 'SQLite reads the leading digits.', 'SQLite shuru ke digits padhta hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT '5' || 5;", 55, 'Joining makes text: "5" then "5".', 'Jodna text banata hai: "5" phir "5".'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT '5' + 5;", 10, 'Arithmetic turns the text into a number.', 'Arithmetic text ko number bana deta hai.'),
    valq('What does this return (1 = true, 0 = false)?', 'Ye kya lautata hai (1 = true, 0 = false)?', "SELECT '100' < '25';", 1, 'As text, "1" comes before "2".', 'Text ki tarah "1", "2" se pehle aata hai.'),
    mcq('Which type should store prices in MySQL?', 'MySQL mein prices kis type mein rakhein?', ['FLOAT', 'DECIMAL(10, 2)', 'VARCHAR(10)', 'TEXT'], 1,
      'DECIMAL is exact; FLOAT can give 0.30000000000000004.', 'DECIMAL exact hai; FLOAT 0.30000000000000004 de sakta hai.'),
    mcq('How are true and false stored in SQLite?', 'SQLite mein true aur false kaise rakhe jaate hain?', [['As the words TRUE and FALSE', 'TRUE aur FALSE shabdon ki tarah'], ['As 1 and 0', '1 aur 0 ki tarah'], ['As BOOLEAN values', 'BOOLEAN values ki tarah']], 1,
      'Comparisons return the integers 1 and 0.', 'Comparisons integers 1 aur 0 lautate hain.'),
    mcq('Which database writes casts as `value::type`?', 'Kaunsa database cast ko `value::type` likhta hai?', ['MySQL', 'PostgreSQL', 'SQLite', 'SQL Server'], 1, 'The :: shortcut is PostgreSQL.', ':: shortcut PostgreSQL ka hai.'),
    mcq('Which database uses `SELECT TOP 10`?', 'Kaunsa database `SELECT TOP 10` use karta hai?', ['MySQL', 'PostgreSQL', 'SQL Server', 'SQLite'], 2, 'TOP is T-SQL (SQL Server); others use LIMIT or FETCH FIRST.', 'TOP T-SQL (SQL Server) ka hai; baaki LIMIT ya FETCH FIRST.'),
    mcq('What does `VARCHAR(50)` mean?', '`VARCHAR(50)` ka matlab?', [['Exactly 50 characters', 'Bilkul 50 characters'], ['Up to 50 characters', '50 characters tak'], ['50 words', '50 shabd'], ['A number up to 50', '50 tak ka number']], 1,
      'VARCHAR is variable-length text with a maximum.', 'VARCHAR maximum ke saath badalti lambai ka text hai.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each product\'s `name` and `typeof(price)` named `price_type`.', 'Har product ka `name` aur `typeof(price)`, naam `price_type`.', c`SELECT name, typeof(price) AS price_type FROM products;`, c`SELECT name,
FROM products;`),
  task('Show each student\'s `name` and the type of their `marks` named `marks_type` (one of them is different!).', 'Har student ka `name` aur unke `marks` ka type, naam `marks_type` (ek alag hai!).', c`SELECT name, typeof(marks) AS marks_type FROM students;`),
  task('Show each customer\'s `name`, `joined_on` and `typeof(joined_on)` named `t`.', 'Har customer ka `name`, `joined_on` aur `typeof(joined_on)`, naam `t`.', c`SELECT name, joined_on, typeof(joined_on) AS t FROM customers;`),
  task('Without a table, show `typeof(7)`, `typeof(7.0)` and `typeof(\'7\')` as columns `a`, `b`, `c`.', 'Bina table ke `typeof(7)`, `typeof(7.0)` aur `typeof(\'7\')` ko `a`, `b`, `c` columns mein dikhao.', c`SELECT typeof(7) AS a, typeof(7.0) AS b, typeof('7') AS c;`),
  task('Convert the text `\'2026\'` to an integer and add 1, named `next_year`.', 'Text `\'2026\'` ko integer banake 1 jodo, naam `next_year`.', c`SELECT CAST('2026' AS INTEGER) + 1 AS next_year;`),
  task('Show each product\'s `name` and `price` converted to text with `CAST`, named `price_text`.', 'Har product ka `name` aur `CAST` se text bana `price`, naam `price_text`.', c`SELECT name, CAST(price AS TEXT) AS price_text FROM products;`),
  task('Show each course\'s `title` and `CAST(fee AS REAL) / duration_weeks` named `per_week`.', 'Har course ka `title` aur `CAST(fee AS REAL) / duration_weeks`, naam `per_week`.', c`SELECT title, CAST(fee AS REAL) / duration_weeks AS per_week FROM courses;`),
  task('Show each employee\'s `name` and salary per month **without decimals** using `CAST(salary / 12.0 AS INTEGER)` named `monthly`.', 'Har employee ka `name` aur **bina decimals** ke monthly salary `CAST(salary / 12.0 AS INTEGER)` se, naam `monthly`.', c`SELECT name, CAST(salary / 12.0 AS INTEGER) AS monthly FROM employees;`),
  task('Show each product\'s `name` and price with GST **cut to a whole number**: `CAST(price * 1.18 AS INTEGER)` named `gst_whole`.', 'Har product ka `name` aur GST wala price **poore number tak kata**: `CAST(price * 1.18 AS INTEGER)`, naam `gst_whole`.', c`SELECT name, CAST(price * 1.18 AS INTEGER) AS gst_whole FROM products;`),
  task('Without a table, show `CAST(\'45 kg\' AS INTEGER)` named `weight`.', 'Bina table ke `CAST(\'45 kg\' AS INTEGER)` dikhao, naam `weight`.', c`SELECT CAST('45 kg' AS INTEGER) AS weight;`),
  task('Without a table, compare the texts `\'25\' < \'100\'` (named `as_text`) and the numbers `25 < 100` (named `as_number`).', 'Bina table ke texts `\'25\' < \'100\'` (naam `as_text`) aur numbers `25 < 100` (naam `as_number`) compare karo.', c`SELECT '25' < '100' AS as_text, 25 < 100 AS as_number;`),
  task('Show each weather row\'s `city` and `temperature > 30` named `hot` (1 means true).', 'Har weather row ka `city` aur `temperature > 30`, naam `hot` (1 matlab true).', c`SELECT city, temperature > 30 AS hot FROM weather;`),
  task('Show each product\'s `name` and `stock = 0` named `sold_out`.', 'Har product ka `name` aur `stock = 0`, naam `sold_out`.', c`SELECT name, stock = 0 AS sold_out FROM products;`),
  task('Show each student\'s `name` and `marks >= 80` named `distinction`.', 'Har student ka `name` aur `marks >= 80`, naam `distinction`.', c`SELECT name, marks >= 80 AS distinction FROM students;`),
  task('Show each order\'s `id` and its `order_date` joined to the text `\' (order)\'`, named `label`.', 'Har order ka `id` aur `order_date` ko text `\' (order)\'` se joda hua, naam `label`.', c`SELECT id, order_date || ' (order)' AS label FROM orders;`),
  task('Without a table, show `0.1 + 0.2` named `sum` and `0.1 + 0.2 = 0.3` named `is_equal`.', 'Bina table ke `0.1 + 0.2` (naam `sum`) aur `0.1 + 0.2 = 0.3` (naam `is_equal`) dikhao.', c`SELECT 0.1 + 0.2 AS sum, 0.1 + 0.2 = 0.3 AS is_equal;`),
  task('Show each department\'s `name` and `typeof(budget)` named `budget_type`.', 'Har department ka `name` aur `typeof(budget)`, naam `budget_type`.', c`SELECT name, typeof(budget) AS budget_type FROM departments;`),
  task('Show each sale\'s `id` and `typeof(amount)` named `amount_type` (one sale has no amount).', 'Har sale ka `id` aur `typeof(amount)`, naam `amount_type` (ek sale mein amount nahi).', c`SELECT id, typeof(amount) AS amount_type FROM sales;`),
  task('Show each contact\'s `full_name` and `typeof(phone)` named `phone_type`.', 'Har contact ka `full_name` aur `typeof(phone)`, naam `phone_type`.', c`SELECT full_name, typeof(phone) AS phone_type FROM contacts;`),
  task('Show each employee\'s `name` and the year they joined as a **number**: `CAST(joined_on AS INTEGER)` named `join_year` (the leading digits are the year).', 'Har employee ka `name` aur join ka saal **number** ki tarah: `CAST(joined_on AS INTEGER)`, naam `join_year` (shuru ke digits saal hain).', c`SELECT name, CAST(joined_on AS INTEGER) AS join_year FROM employees;`),
);
