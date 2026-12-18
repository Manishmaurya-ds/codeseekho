// SQL › Functions › String functions. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('string-functions', 'String functions: working with text', 'String functions: text ke saath kaam',
  p(`A **function** takes values and returns a new value: \`upper('delhi')\` returns \`'DELHI'\`. SQL has dozens of functions for text (also called *strings*). They let you change case, measure length, cut out parts, find and replace characters, remove spaces and format numbers as text, all inside the query.

In industry, string functions do much of the dirty work of data cleaning: making emails lowercase before matching users, extracting the domain from an email, getting the first name from a full name, building codes such as \`PYT-01\`, and preparing text features for NLP models. Function names differ a little between databases; this lesson uses SQLite's names and shows the MySQL / PostgreSQL versions in a table at the end.`,
    `**Function** values leta hai aur nayi value lautata hai: \`upper('delhi')\`, \`'DELHI'\` lautata hai. SQL mein text (jise *strings* bhi kehte hain) ke liye darjanon functions hain. Inse aap case badal sakte ho, lambai naap sakte ho, hisse kaat sakte ho, characters dhoondh aur badal sakte ho, spaces hata sakte ho aur numbers ko text ki tarah format kar sakte ho, sab query ke andar.

Industry mein data cleaning ka bahut sara gandaa kaam string functions karte hain: users match karne se pehle emails lowercase karna, email se domain nikaalna, poore naam se pehla naam nikaalna, \`PYT-01\` jaise codes banana, aur NLP models ke liye text features taiyaar karna. Function ke naam databases mein thode alag hain; ye lesson SQLite ke naam use karta hai aur aakhir mein ek table mein MySQL / PostgreSQL versions dikhata hai.`),

  h('Changing case: upper() and lower()', 'Case badalna: upper() aur lower()'),
  p(`\`upper(text)\` turns every letter into a capital, \`lower(text)\` into a small letter. Non-letters stay the same. The most common use is **case-insensitive matching**: \`WHERE lower(email) = 'ravi.kumar@gmail.com'\` finds the user however they typed their email.`,
    `\`upper(text)\` har letter ko capital banata hai, \`lower(text)\` small. Letters ke alawa kuch nahi badalta. Sabse aam use **case-insensitive matching** hai: \`WHERE lower(email) = 'ravi.kumar@gmail.com'\` user ko dhoondh leta hai chahe usne email kaise bhi type kiya ho.`),
  ex('Names in capitals and small letters', 'Naam capitals aur small letters mein', c`SELECT name, upper(name) AS shout, lower(name) AS quiet
FROM customers;`, 6,
    `- 'Ravi Kumar' → 'RAVI KUMAR' and 'ravi kumar'. The original column is unchanged.`,
    `- 'Ravi Kumar' → 'RAVI KUMAR' aur 'ravi kumar'. Asli column nahi badalta.`),
  ex('Matching an email in any case', 'Kisi bhi case mein email match karna', c`SELECT id, full_name, email
FROM contacts
WHERE lower(email) = 'gurpreet@gmail.com';`, 1,
    `- The stored value is 'GURPREET@GMAIL.COM'. \`lower()\` makes both sides comparable → **1 row**.`,
    `- Rakhi value 'GURPREET@GMAIL.COM' hai. \`lower()\` dono taraf ko barabar laata hai → **1 row**.`),

  h('Length: length()', 'Lambai: length()'),
  p(`\`length(text)\` returns the number of **characters**. Spaces count. For a number, it counts the digits of its text form. In SQLite it counts characters correctly for Hindi and other scripts too (\`length('मनीष')\` is 4). MySQL is different: \`LENGTH()\` counts **bytes** and \`CHAR_LENGTH()\` counts characters.`,
    `\`length(text)\` **characters** ki ginti lautata hai. Spaces bhi ginte hain. Number ke liye uske text roop ke digits ginta hai. SQLite mein ye Hindi aur doosri scripts ke characters bhi sahi ginta hai (\`length('मनीष')\` 4 hai). MySQL alag hai: \`LENGTH()\` **bytes** ginta hai aur \`CHAR_LENGTH()\` characters.`),
  ex('Name lengths', 'Naam ki lambai', c`SELECT name, length(name) AS letters
FROM students
ORDER BY letters DESC, name;`, 12,
    `- Aarav Sharma, Aditya Kumar, Priya Maurya, Saanvi Gupta, Vihaan Joshi have 12 characters (including the space); Diya Patel, Ishita Das, Meera Nair have 10.`,
    `- Aarav Sharma, Aditya Kumar, Priya Maurya, Saanvi Gupta, Vihaan Joshi mein 12 characters (space samet); Diya Patel, Ishita Das, Meera Nair mein 10.`),
  ex('Find too-short or too-long values', 'Bahut chhoti ya lambi values dhoondhna', c`SELECT full_name, phone, length(phone) AS len
FROM contacts
WHERE length(phone) <> 10;`, 3,
    `- A clean Indian mobile number has 10 digits. Rows with spaces, \`+91-\` or brackets have other lengths → **3 rows** that need cleaning (the NULL phone is not included: \`length(NULL)\` is NULL).`,
    `- Saaf Indian mobile number mein 10 digits hote hain. Spaces, \`+91-\` ya brackets wali rows ki lambai alag hai → **3 rows** jinhe safai chahiye (NULL phone shaamil nahi: \`length(NULL)\` NULL hai).`),

  h('Cutting out a part: substr()', 'Hissa kaatna: substr()'),
  p(`\`substr(text, start, count)\` returns \`count\` characters starting at position \`start\`. **Positions start at 1**, not 0 (unlike Python). Leave out \`count\` to take everything to the end. A **negative start** counts from the end: \`substr(text, -3)\` is the last 3 characters. \`substring()\` is the same function.

| Call | Result |
|---|---|
| \`substr('Data Science', 1, 4)\` | \`'Data'\` |
| \`substr('Data Science', 6)\` | \`'Science'\` |
| \`substr('Data Science', -7)\` | \`'Science'\` |
| \`substr('2026-03-15', 6, 2)\` | \`'03'\` (the month) |`,
    `\`substr(text, start, count)\` position \`start\` se shuru karke \`count\` characters lautata hai. **Positions 1 se shuru** hoti hain, 0 se nahi (Python ke ulat). \`count\` chhod do to end tak sab. **Negative start** end se ginta hai: \`substr(text, -3)\` aakhri 3 characters. \`substring()\` wahi function hai.

| Call | Result |
|---|---|
| \`substr('Data Science', 1, 4)\` | \`'Data'\` |
| \`substr('Data Science', 6)\` | \`'Science'\` |
| \`substr('Data Science', -7)\` | \`'Science'\` |
| \`substr('2026-03-15', 6, 2)\` | \`'03'\` (mahina) |`),
  ex('Short codes from course titles', 'Course titles se chhote codes', c`SELECT title, upper(substr(title, 1, 3)) AS code
FROM courses;`, 5,
    `- The first 3 characters, in capitals: PYT, SQL, WEB, MAC, CYB. Functions can be **nested**: \`substr\` runs first, then \`upper\`.`,
    `- Pehle 3 characters, capitals mein: PYT, SQL, WEB, MAC, CYB. Functions **ek ke andar ek** chal sakte hain: pehle \`substr\`, phir \`upper\`.`),
  ex('Year, month and day from a date', 'Date se saal, mahina aur din', c`SELECT order_date,
       substr(order_date, 1, 4) AS year,
       substr(order_date, 6, 2) AS month,
       substr(order_date, -2)   AS day
FROM orders
WHERE id <= 3;`, 3,
    `- '2026-01-03' → year '2026', month '01', day '03'. (The date lesson shows \`strftime()\`, made for this job.)`,
    `- '2026-01-03' → year '2026', month '01', day '03'. (Date lesson \`strftime()\` dikhata hai, jo isi kaam ke liye bana hai.)`),

  h('Finding text: instr()', 'Text dhoondhna: instr()'),
  p(`\`instr(text, part)\` returns the **position** where \`part\` first appears, or **0** if it doesn't appear. Combined with \`substr()\` it splits text at a character: everything **before** the first space is \`substr(name, 1, instr(name, ' ') - 1)\`, everything **after** it is \`substr(name, instr(name, ' ') + 1)\`.`,
    `\`instr(text, part)\` wo **position** lautata hai jahan \`part\` pehli baar aata hai, ya na aaye to **0**. \`substr()\` ke saath ye text ko kisi character par todta hai: pehle space se **pehle** sab \`substr(name, 1, instr(name, ' ') - 1)\` hai, uske **baad** sab \`substr(name, instr(name, ' ') + 1)\`.`),
  ex('First and last names', 'Pehla aur aakhri naam', c`SELECT name,
       instr(name, ' ')                        AS space_at,
       substr(name, 1, instr(name, ' ') - 1)   AS first_name,
       substr(name, instr(name, ' ') + 1)      AS last_name
FROM students;`, 12,
    `- 'Aarav Sharma': the space is at position 6, so first_name = characters 1–5 = 'Aarav', last_name = from 7 = 'Sharma'.
- This is exactly how CRM exports are split into first/last name columns.`,
    `- 'Aarav Sharma': space position 6 par, isliye first_name = characters 1–5 = 'Aarav', last_name = 7 se = 'Sharma'.
- CRM exports isi tarah first/last name columns mein toote jaate hain.`),
  ex('Does the text contain something?', 'Kya text mein kuch hai?', c`SELECT name, instr(name, 'pack') AS pos
FROM products
WHERE instr(name, 'pack') > 0;`, 2,
    `- \`instr(…) > 0\` works like \`LIKE '%pack%'\` but is **case-sensitive**: Gel pen pack (position 9) and Backpack (position 5) → **2 rows**.`,
    `- \`instr(…) > 0\`, \`LIKE '%pack%'\` jaisa kaam karta hai lekin **case-sensitive** hai: Gel pen pack (position 9) aur Backpack (position 5) → **2 rows**.`),

  h('Replacing and removing: replace(), trim()', 'Badalna aur hatana: replace(), trim()'),
  p(`- \`replace(text, find, with)\` replaces **every** occurrence: \`replace('2026-01-05', '-', '/')\` → \`'2026/01/05'\`. Replacing with \`''\` deletes: \`replace(phone, ' ', '')\` removes all spaces.
- \`trim(text)\` removes spaces at **both ends** (not in the middle); \`ltrim\` only the left end, \`rtrim\` only the right. Give a second argument to remove other characters: \`trim('--a--', '-')\` → \`'a'\`.
- A neat trick: \`length(t) - length(replace(t, 'a', ''))\` counts how many times 'a' appears.`,
    `- \`replace(text, find, with)\` **har** jagah badalta hai: \`replace('2026-01-05', '-', '/')\` → \`'2026/01/05'\`. \`''\` se badalna matlab hatana: \`replace(phone, ' ', '')\` saare spaces hata deta hai.
- \`trim(text)\` **dono siron** ke spaces hatata hai (beech ke nahi); \`ltrim\` sirf left, \`rtrim\` sirf right. Doosre characters hatane ke liye doosra argument do: \`trim('--a--', '-')\` → \`'a'\`.
- Ek badhiya trick: \`length(t) - length(replace(t, 'a', ''))\` ginta hai ki 'a' kitni baar aaya.`),
  ex('Cleaning phone numbers', 'Phone numbers saaf karna', c`SELECT phone,
       replace(replace(replace(phone, ' ', ''), '-', ''), '+91', '') AS digits
FROM contacts
WHERE phone IS NOT NULL;`, 6,
    `- Three nested \`replace()\` calls remove spaces, dashes and the +91 prefix: '98765 43210' → '9876543210', '+91-9123456780' → '9123456780'.
- '(080) 2345-6789' still has brackets; the cleaning lesson finishes the job.`,
    `- Teen nested \`replace()\` spaces, dashes aur +91 hata dete hain: '98765 43210' → '9876543210', '+91-9123456780' → '9123456780'.
- '(080) 2345-6789' mein abhi brackets hain; cleaning lesson kaam poora karta hai.`),
  ex('Trimming spaces', 'Spaces trim karna', c`SELECT '[' || full_name || ']'        AS raw,
       '[' || trim(full_name) || ']'  AS trimmed,
       length(full_name) - length(trim(full_name)) AS spaces_removed
FROM contacts
WHERE id = 1;`, 1,
    `- '[  ravi KUMAR ]' becomes '[ravi KUMAR]': 3 spaces removed (2 on the left, 1 on the right). The brackets just make spaces visible.`,
    `- '[  ravi KUMAR ]', '[ravi KUMAR]' ban jaata hai: 3 spaces hate (2 left, 1 right). Brackets bas spaces dikhane ke liye hain.`),
  ex("Counting a letter's appearances", 'Ek letter kitni baar aaya', c`SELECT name,
       length(name) - length(replace(lower(name), 'a', '')) AS a_count
FROM students
ORDER BY a_count DESC, name
LIMIT 3;`, 3,
    `- \`lower()\` first so capital A counts too. Aarav Sharma has 5 a's. Several names have 3 (Aditya Kumar, Ananya Iyer, Priya Maurya, Saanvi Gupta); \`name\` breaks the tie, so Aditya and Ananya are shown.`,
    `- Pehle \`lower()\` taaki capital A bhi gine. Aarav Sharma mein 5 a. Kai naamon mein 3 (Aditya Kumar, Ananya Iyer, Priya Maurya, Saanvi Gupta); \`name\` barabari todta hai, isliye Aditya aur Ananya dikhte hain.`),

  h('Joining and formatting: ||, concat_ws(), printf()', 'Jodna aur format: ||, concat_ws(), printf()'),
  p(`- \`a || b\` and \`concat(a, b, …)\` join text (you met them in SELECT in depth).
- \`concat_ws(separator, a, b, …)\` joins with a separator between each value and **skips NULLs**: \`concat_ws(', ', name, city)\` → \`'Ravi Kumar, Delhi'\`.
- \`printf(format, …)\` (also called \`format()\`) builds text from a pattern, like Python's \`%\` formatting: \`%d\` whole number, \`%05d\` padded with zeros to 5 digits, \`%.2f\` two decimals, \`%s\` text, \`%,d\` thousands separators, \`%-6s\` left-aligned in 6 spaces.`,
    `- \`a || b\` aur \`concat(a, b, …)\` text jodte hain (SELECT in depth mein mile the).
- \`concat_ws(separator, a, b, …)\` har value ke beech separator ke saath jodta hai aur **NULLs chhod deta hai**: \`concat_ws(', ', name, city)\` → \`'Ravi Kumar, Delhi'\`.
- \`printf(format, …)\` (ise \`format()\` bhi kehte hain) pattern se text banata hai, Python ki \`%\` formatting jaisa: \`%d\` poora number, \`%05d\` 5 digits tak zero se bhara, \`%.2f\` do decimal, \`%s\` text, \`%,d\` hazaar ke separator, \`%-6s\` 6 jagah mein left-aligned.`),
  ex('Invoice-style codes and prices', 'Invoice jaise codes aur prices', c`SELECT printf('INV-%05d', id)           AS invoice,
       printf('Rs %,d', quantity * 1000)  AS value,
       printf('%.2f', quantity / 3.0)     AS per_third
FROM orders
WHERE id IN (1, 7);`, 2,
    `- Order 1 → 'INV-00001', 'Rs 10,000', '3.33'. Order 7 → 'INV-00007', 'Rs 5,000', '1.67'.
- \`printf\` returns **text**: good for display, but keep numbers as numbers if you'll calculate with them later.`,
    `- Order 1 → 'INV-00001', 'Rs 10,000', '3.33'. Order 7 → 'INV-00007', 'Rs 5,000', '1.67'.
- \`printf\` **text** lautata hai: dikhane ke liye badhiya, lekin baad mein calculation karni ho to numbers ko numbers hi rakho.`),
  ex('Joining with a separator that skips NULL', 'NULL chhodne wale separator ke saath jodna', c`SELECT full_name,
       concat_ws(' | ', email, phone) AS contact_line
FROM contacts
WHERE id IN (3, 5, 6);`, 3,
    `- Imran: only the phone (no ' | ' dangling, because the NULL email is skipped). Gurpreet: only the email. Nikhil: both.`,
    `- Imran: sirf phone (koi latka ' | ' nahi, kyunki NULL email chhoot gaya). Gurpreet: sirf email. Nikhil: dono.`),

  h('Characters and codes: char(), unicode(), and more', 'Characters aur codes: char(), unicode(), aur'),
  p(`\`unicode('A')\` returns the character code 65; \`char(72, 105)\` builds text from codes → \`'Hi'\`. \`quote(x)\` shows a value as an SQL literal (\`'it''s'\`), useful when generating SQL. The sql.js build used here also has some extras that core SQLite lacks, such as \`reverse()\`, \`proper()\` (Title Case) and \`padl()\` / \`padr()\`; don't rely on them in other databases.`,
    `\`unicode('A')\` character code 65 lautata hai; \`char(72, 105)\` codes se text banata hai → \`'Hi'\`. \`quote(x)\` value ko SQL literal ki tarah dikhata hai (\`'it''s'\`), SQL banate waqt kaam ka. Yahan use hone wale sql.js build mein kuch extras bhi hain jo core SQLite mein nahi, jaise \`reverse()\`, \`proper()\` (Title Case) aur \`padl()\` / \`padr()\`; doosre databases mein inpar bharosa mat karo.`),
  ex('Character codes', 'Character codes', c`SELECT unicode('A') AS code_A,
       unicode('a') AS code_a,
       char(72, 105) AS built,
       upper(substr('ravi', 1, 1)) || substr('ravi', 2) AS capitalised;`, 1,
    `- 65 and 97: capitals have smaller codes, which is why they sort first. \`'ravi'\` → \`'Ravi'\` using only standard functions.`,
    `- 65 aur 97: capitals ke codes chhote hain, isliye wo pehle sort hote hain. Sirf standard functions se \`'ravi'\` → \`'Ravi'\`.`),

  h('The same functions in MySQL and PostgreSQL', 'MySQL aur PostgreSQL mein yahi functions'),
  p(`| Job | SQLite | MySQL | PostgreSQL |
|---|---|---|---|
| join | \`a \\|\\| b\`, \`concat\` | \`CONCAT(a, b)\`, \`CONCAT_WS\` | \`a \\|\\| b\`, \`concat\`, \`concat_ws\` |
| length | \`length\` | \`CHAR_LENGTH\` (\`LENGTH\` = bytes) | \`length\`, \`char_length\` |
| part | \`substr(s, i, n)\` | \`SUBSTRING(s, i, n)\`, \`LEFT(s, n)\`, \`RIGHT(s, n)\` | \`substring\`, \`left\`, \`right\` |
| find | \`instr(s, x)\` | \`LOCATE(x, s)\`, \`INSTR(s, x)\` | \`position(x IN s)\`, \`strpos(s, x)\` |
| pad | \`printf('%05d', n)\` | \`LPAD(s, 5, '0')\`, \`RPAD\` | \`lpad\`, \`rpad\` |
| split part | substr + instr | \`SUBSTRING_INDEX(s, ' ', 1)\` | \`split_part(s, ' ', 1)\` |
| repeat | (ext) \`replicate\` | \`REPEAT(s, n)\` | \`repeat(s, n)\` |
| reverse | (ext) \`reverse\` | \`REVERSE\` | \`reverse\` |
| Title Case | (ext) \`proper\` | (none) | \`initcap\` |
| sounds alike | (none) | \`SOUNDEX(s)\`, \`s1 SOUNDS LIKE s2\` | \`soundex\`, \`levenshtein\` (fuzzystrmatch) |`,
    `| Kaam | SQLite | MySQL | PostgreSQL |
|---|---|---|---|
| jodna | \`a \\|\\| b\`, \`concat\` | \`CONCAT(a, b)\`, \`CONCAT_WS\` | \`a \\|\\| b\`, \`concat\`, \`concat_ws\` |
| lambai | \`length\` | \`CHAR_LENGTH\` (\`LENGTH\` = bytes) | \`length\`, \`char_length\` |
| hissa | \`substr(s, i, n)\` | \`SUBSTRING(s, i, n)\`, \`LEFT(s, n)\`, \`RIGHT(s, n)\` | \`substring\`, \`left\`, \`right\` |
| dhoondhna | \`instr(s, x)\` | \`LOCATE(x, s)\`, \`INSTR(s, x)\` | \`position(x IN s)\`, \`strpos(s, x)\` |
| pad | \`printf('%05d', n)\` | \`LPAD(s, 5, '0')\`, \`RPAD\` | \`lpad\`, \`rpad\` |
| split part | substr + instr | \`SUBSTRING_INDEX(s, ' ', 1)\` | \`split_part(s, ' ', 1)\` |
| repeat | (ext) \`replicate\` | \`REPEAT(s, n)\` | \`repeat(s, n)\` |
| reverse | (ext) \`reverse\` | \`REVERSE\` | \`reverse\` |
| Title Case | (ext) \`proper\` | (nahi) | \`initcap\` |
| aawaaz jaisa | (nahi) | \`SOUNDEX(s)\`, \`s1 SOUNDS LIKE s2\` | \`soundex\`, \`levenshtein\` (fuzzystrmatch) |`),
  other('First name in MySQL and PostgreSQL', 'MySQL aur PostgreSQL mein pehla naam', c`SELECT SUBSTRING_INDEX(name, ' ', 1) AS first_name FROM students;   -- MySQL
SELECT split_part(name, ' ', 1)       AS first_name FROM students;   -- PostgreSQL
SELECT LPAD(id, 5, '0') FROM orders;                                 -- MySQL / PostgreSQL: '00001'`),
  warn(`Functions on a column inside \`WHERE\` (\`WHERE lower(email) = …\`) stop the database from using a normal index on that column, so they can be slow on big tables. Store data cleanly (for example, emails already lowercase) or create an **expression index**.`,
    `\`WHERE\` ke andar column par function (\`WHERE lower(email) = …\`) database ko us column ka normal index use karne se rokta hai, isliye badi tables par dheema ho sakta hai. Data saaf rakho (jaise emails pehle se lowercase) ya **expression index** banao.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT substr('CodeSeekho', 5);", 'Seekho', 'From position 5 to the end.', 'Position 5 se end tak.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT substr('CodeSeekho', 1, 4);", 'Code', '4 characters from position 1.', 'Position 1 se 4 characters.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT substr('2026-03-15', -2);", 15, 'The last 2 characters.', 'Aakhri 2 characters.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT instr('banana', 'n');", 3, 'The first n is the 3rd character.', 'Pehla n teesra character hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT instr('banana', 'x');", 0, '0 means "not found".', '0 matlab "nahi mila".'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT length('  hi  ');", 6, 'Spaces count.', 'Spaces bhi ginte hain.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT length(trim('  hi  '));", 2, 'trim removes the outer spaces.', 'trim bahar ke spaces hatata hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT replace('a-b-c', '-', '');", 'abc', 'Every dash is removed.', 'Har dash hat gaya.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT printf('%03d', 7);", '007', 'Padded with zeros to 3 digits.', '3 digits tak zero se bhara.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT upper('Data') || lower('SCIENCE');", 'DATAscience', 'Each part is changed, then joined.', 'Har hissa badla, phir joda.'),
    mcq('Where does SQL string position counting start?', 'SQL string position ki ginti kahan se shuru hoti hai?', ['0', '1'], 1, 'SQL positions start at 1.', 'SQL positions 1 se shuru.'),
    mcq('In MySQL, which counts characters (not bytes)?', 'MySQL mein characters (bytes nahi) kaun ginta hai?', ['LENGTH', 'CHAR_LENGTH', 'SIZE', 'COUNT'], 1, 'MySQL LENGTH counts bytes; a Hindi letter is 3 bytes.', 'MySQL LENGTH bytes ginta hai; ek Hindi letter 3 bytes.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each product\'s `name` in **capital letters**, named `big_name`.', 'Har product ka `name` **capital letters** mein, naam `big_name`.', c`SELECT upper(name) AS big_name FROM products;`, c`SELECT
FROM products;`),
  task('Show each employee\'s `name` and its **length** named `len`.', 'Har employee ka `name` aur uski **lambai**, naam `len`.', c`SELECT name, length(name) AS len FROM employees;`),
  task('Show `name` of students whose name has **more than 11 characters**.', 'Jin students ke naam mein **11 se zyada characters** hain unke `name`.', c`SELECT name FROM students WHERE length(name) > 11;`),
  task('Show each course `title` and its **first 4 characters** named `short`.', 'Har course `title` aur uske **pehle 4 characters**, naam `short`.', c`SELECT title, substr(title, 1, 4) AS short FROM courses;`),
  task('Show each student\'s `name` and **first name** (text before the first space) named `first_name`.', 'Har student ka `name` aur **pehla naam** (pehle space se pehle ka text), naam `first_name`.', c`SELECT name, substr(name, 1, instr(name, ' ') - 1) AS first_name FROM students;`),
  task('Show each employee\'s **last name** (text after the first space) named `surname`.', 'Har employee ka **surname** (pehle space ke baad ka text), naam `surname`.', c`SELECT substr(name, instr(name, ' ') + 1) AS surname FROM employees;`),
  task('Show each employee\'s `name` and their **initials** like `NK` (first letter of first and last name) named `initials`.', 'Har employee ka `name` aur **initials** jaise `NK` (first aur last name ka pehla letter), naam `initials`.', c`SELECT name, substr(name, 1, 1) || substr(name, instr(name, ' ') + 1, 1) AS initials FROM employees;`),
  task('Show each order `id` and the **month** part of `order_date` (characters 6–7) named `month`.', 'Har order `id` aur `order_date` ka **mahina** (characters 6–7), naam `month`.', c`SELECT id, substr(order_date, 6, 2) AS month FROM orders;`),
  task('Show each customer\'s `name` and the **last 3 letters** of their city named `tail`.', 'Har customer ka `name` aur unki city ke **aakhri 3 letters**, naam `tail`.', c`SELECT name, substr(city, -3) AS tail FROM customers;`),
  task('Show each product `name` with **spaces replaced by underscores**, named `slug`, in lowercase.', 'Har product `name` jisme **spaces underscores se badle**, lowercase mein, naam `slug`.', c`SELECT lower(replace(name, ' ', '_')) AS slug FROM products;`),
  task('Show each sale\'s `sale_date` written with slashes (`2026/01/05`) named `d`.', 'Har sale ki `sale_date` slashes ke saath (`2026/01/05`), naam `d`.', c`SELECT replace(sale_date, '-', '/') AS d FROM sales;`),
  task('Show `full_name` of contacts after `trim()`, named `name`.', 'Contacts ka `trim()` kiya `full_name`, naam `name`.', c`SELECT trim(full_name) AS name FROM contacts;`),
  task('Show `id` and `email` of contacts whose email, lowercased and trimmed, **ends with \'@gmail.com\'**.', 'Contacts ka `id` aur `email` jinka email, lowercase aur trim karke, **\'@gmail.com\' par khatam** hota hai.', c`SELECT id, email FROM contacts WHERE lower(trim(email)) LIKE '%@gmail.com';`),
  task('Show each contact\'s `email` and the **domain** (text after @) named `domain`, for contacts with an email.', 'Email wale contacts ka `email` aur **domain** (@ ke baad ka text), naam `domain`.', c`SELECT email, substr(email, instr(email, '@') + 1) AS domain FROM contacts WHERE email IS NOT NULL;`),
  task('Show each product\'s `name` and the position of the first space named `space_at` (0 if none).', 'Har product ka `name` aur pehle space ki position, naam `space_at` (na ho to 0).', c`SELECT name, instr(name, ' ') AS space_at FROM products;`),
  task('Show `name` of products whose name has **no space** at all (use `instr`).', 'Jin products ke naam mein **koi space nahi** unke `name` (`instr` use karo).', c`SELECT name FROM products WHERE instr(name, ' ') = 0;`),
  task('Show each order\'s `id` formatted as `ORD-001` style (3 digits with zeros) named `code`.', 'Har order ka `id`, `ORD-001` jaise (zero ke saath 3 digits), naam `code`.', c`SELECT printf('ORD-%03d', id) AS code FROM orders;`),
  task('Show each employee\'s salary with thousands separators using `printf(\'Rs %,d\', salary)`, named `pay` (SQLite groups digits in threes: Rs 185,000).', 'Har employee ki salary hazaar separator ke saath: `printf(\'Rs %,d\', salary)`, naam `pay`.', c`SELECT printf('Rs %,d', salary) AS pay FROM employees;`),
  task('Show each customer as one column `line` like `Ravi Kumar, Delhi` using `concat_ws`.', '`concat_ws` se har customer ek column `line` mein jaise `Ravi Kumar, Delhi`.', c`SELECT concat_ws(', ', name, city) AS line FROM customers;`),
  task('Show each student\'s `name` and **how many times the letter "i"** (any case) appears in it, named `i_count`.', 'Har student ka `name` aur usme **"i" letter** (koi bhi case) kitni baar hai, naam `i_count`.', c`SELECT name, length(name) - length(replace(lower(name), 'i', '')) AS i_count FROM students;`),
);
