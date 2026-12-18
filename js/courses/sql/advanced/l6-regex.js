// SQL › Advanced › Pattern matching: GLOB and regular expressions. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('regex-sql', 'Pattern matching: GLOB and regular expressions', 'Pattern matching: GLOB aur regular expressions',
  p(`\`LIKE\` (with \`%\` and \`_\`) handles simple patterns: "starts with", "ends with", "contains". Real data needs more: "is this a valid email?", "pull the 10-digit mobile number out of '+91-98100 12345'", "names that start with a vowel", "remove everything that isn't a digit". **Regular expressions** (regex) describe such patterns precisely, and every major database supports them.

This lesson covers SQLite's **GLOB** (case-sensitive wildcards with character classes), the regex language itself, and SQL's regex functions: **\`REGEXP\` / \`REGEXP_LIKE\`** (does it match?), **\`REGEXP_SUBSTR\`** (extract), **\`REGEXP_REPLACE\`** (clean and reshape), **\`REGEXP_INSTR\`** and **\`REGEXP_COUNT\`**. Data cleaning in analytics and feature extraction for ML (pulling pin codes, domains, IDs out of text) use exactly these.

**Note:** plain SQLite has no built-in regex engine (apps add one as an extension). CodeSeekho's practice database adds \`REGEXP\` and the MySQL 8 style functions above, so the same queries you write here run in MySQL 8. Here REGEXP is **case-sensitive**; pass \`'i'\` as the last argument of the functions to ignore case.`,
    `\`LIKE\` (\`%\` aur \`_\` ke saath) saade patterns sambhalta hai: "se shuru", "par khatam", "andar hai". Asli data ko zyada chahiye: "kya ye sahi email hai?", "'+91-98100 12345' se 10-digit mobile number nikaalo", "vowel se shuru hone wale naam", "jo digit nahi wo sab hatao". **Regular expressions** (regex) aise patterns sateek batate hain, aur har bada database inhe maanta hai.

Ye lesson SQLite ka **GLOB** (character classes wale case-sensitive wildcards), khud regex bhasha, aur SQL ke regex functions sikhata hai: **\`REGEXP\` / \`REGEXP_LIKE\`** (match hota hai?), **\`REGEXP_SUBSTR\`** (nikaalo), **\`REGEXP_REPLACE\`** (saaf aur dobara shakal do), **\`REGEXP_INSTR\`** aur **\`REGEXP_COUNT\`**. Analytics mein data cleaning aur ML ke liye feature extraction (text se pin codes, domains, IDs nikaalna) bilkul inhi se hota hai.

**Note:** saade SQLite mein built-in regex engine nahi (apps extension ki tarah jodte hain). CodeSeekho ka practice database \`REGEXP\` aur upar ke MySQL 8 style functions jodta hai, isliye yahan likhi queries MySQL 8 mein bhi chalti hain. Yahan REGEXP **case-sensitive** hai; case ignore karne ke liye functions ke aakhri argument mein \`'i'\` do.`),

  h('GLOB: case-sensitive wildcards', 'GLOB: case-sensitive wildcards'),
  p(`| GLOB | Means | LIKE equivalent |
|---|---|---|
| \`*\` | any number of characters | \`%\` |
| \`?\` | exactly one character | \`_\` |
| \`[abc]\`, \`[a-z]\`, \`[0-9]\` | one character from the set/range | (none) |
| \`[^0-9]\` | one character **not** in the set | (none) |

GLOB is **case-sensitive** (\`'a*'\` doesn't match "Aarav") and, unlike LIKE in SQLite, a prefix GLOB can use an index.`,
    `| GLOB | Matlab | LIKE barabar |
|---|---|---|
| \`*\` | kitne bhi characters | \`%\` |
| \`?\` | bilkul ek character | \`_\` |
| \`[abc]\`, \`[a-z]\`, \`[0-9]\` | set/range ka ek character | (nahi) |
| \`[^0-9]\` | set mein **na** hone wala ek character | (nahi) |

GLOB **case-sensitive** hai (\`'a*'\` "Aarav" se match nahi) aur SQLite mein LIKE ke ulat prefix GLOB index use kar sakta hai.`),
  ex('GLOB with character classes', 'Character classes ke saath GLOB', c`SELECT name FROM products WHERE name GLOB '*[0-9]*';      -- contains a digit
SELECT name FROM students WHERE name GLOB '[AEIOU]*'      -- starts with a capital vowel
ORDER BY name;`, 5,
    `- The first query finds "Notebook (200 pages)", the only product with a digit. The second (shown) gives the 5 students whose name starts with A, E, I, O or U: Aarav, Aditya, Ananya, Arjun, Ishita.
- \`'[aeiou]*'\` in lower case would return nothing: GLOB respects case.`,
    `- Pehli query "Notebook (200 pages)" deti hai, digit wala ikloota product. Doosri (dikhayi gayi) un 5 students ko deti hai jinka naam A, E, I, O ya U se shuru: Aarav, Aditya, Ananya, Arjun, Ishita.
- Chhote akshar \`'[aeiou]*'\` kuch nahi lautata: GLOB case ka dhyaan rakhta hai.`),

  h('The regex language in one table', 'Ek table mein regex bhasha'),
  p(`| Pattern | Matches | Example |
|---|---|---|
| \`abc\` | the text "abc" anywhere | \`'Gel pen pack' REGEXP 'pen'\` → 1 |
| \`.\` | any one character | \`'c.t'\` matches cat, cut, c9t |
| \`^\` / \`$\` | start / end of the text | \`'^A'\` starts with A; \`'com$'\` ends with com |
| \`[abc]\` \`[a-z]\` \`[^0-9]\` | one character from a set / not from it | \`'^[A-M]'\` |
| \`\\d\` \`\\w\` \`\\s\` | digit / letter-digit-underscore / whitespace | \`'\\d{6}'\` a 6-digit pin code |
| \`*\` \`+\` \`?\` | 0 or more / 1 or more / 0 or 1 of the previous item | \`'colou?r'\` |
| \`{n}\` \`{n,}\` \`{n,m}\` | exactly n / at least n / n to m times | \`'^[6-9]\\d{9}$'\` Indian mobile |
| \`( … )\` | group (for repeats, alternatives and back-references \`$1\`) | \`'(ab)+'\` |
| \`\\.\` | a real dot (escape special characters) | \`'\\.com$'\` |

**Alternatives**: a vertical bar means "or": \`'gmail|yahoo'\` matches either word, and \`'^(pune|delhi)$'\` means exactly one of them.

Regex flavours differ slightly between databases (MySQL uses ICU, PostgreSQL POSIX, the practice database here JavaScript), but everything in this table works the same everywhere.`,
    `| Pattern | Match karta hai | Example |
|---|---|---|
| \`abc\` | text "abc" kahin bhi | \`'Gel pen pack' REGEXP 'pen'\` → 1 |
| \`.\` | koi ek character | \`'c.t'\` cat, cut, c9t se match |
| \`^\` / \`$\` | text ki shuruaat / ant | \`'^A'\` A se shuru; \`'com$'\` com par khatam |
| \`[abc]\` \`[a-z]\` \`[^0-9]\` | set ka ek character / set ke bahar ka | \`'^[A-M]'\` |
| \`\\d\` \`\\w\` \`\\s\` | digit / akshar-digit-underscore / khaali jagah | \`'\\d{6}'\` 6-digit pin code |
| \`*\` \`+\` \`?\` | pichhli cheez 0 ya zyada / 1 ya zyada / 0 ya 1 | \`'colou?r'\` |
| \`{n}\` \`{n,}\` \`{n,m}\` | bilkul n / kam se kam n / n se m baar | \`'^[6-9]\\d{9}$'\` Indian mobile |
| \`( … )\` | group (repeats, vikalp aur back-references \`$1\` ke liye) | \`'(ab)+'\` |
| \`\\.\` | asli dot (khaas characters escape karo) | \`'\\.com$'\` |

**Vikalp**: khadi line ka matlab "ya": \`'gmail|yahoo'\` dono mein se kisi shabd se match karta hai, aur \`'^(pune|delhi)$'\` ka matlab bilkul inme se ek.

Regex flavours databases mein thode alag hain (MySQL ICU, PostgreSQL POSIX, yahan ka practice database JavaScript use karta hai), lekin is table ki har cheez har jagah same chalti hai.`),

  h('REGEXP and REGEXP_LIKE: does it match?', 'REGEXP aur REGEXP_LIKE: match hota hai?'),
  ex('Validating emails', 'Emails validate karna', c`SELECT id,
       lower(trim(email)) AS email,
       lower(trim(email)) REGEXP '^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$' AS looks_valid
FROM contacts
ORDER BY id;`, 7,
    `- Reading the pattern: \`^[a-z0-9._%+-]+\` one or more allowed characters at the start, then \`@\`, then a domain \`[a-z0-9-]+\`, optional extra parts \`(\\.[a-z0-9-]+)*\`, and finally a dot and a 2+ letter ending \`\\.[a-z]{2,}$\`.
- Contact 6 (\`nikhil@gmail\`, no ".com") gets 0; contact 3 has no email so the result is NULL. Everything else is 1 once cleaned with lower(trim()).`,
    `- Pattern padhna: \`^[a-z0-9._%+-]+\` shuru mein ek ya zyada allowed characters, phir \`@\`, phir domain \`[a-z0-9-]+\`, optional extra hisse \`(\\.[a-z0-9-]+)*\`, aur aakhir mein dot aur 2+ akshar ka ant \`\\.[a-z]{2,}$\`.
- Contact 6 (\`nikhil@gmail\`, ".com" nahi) ko 0; contact 3 ka email nahi isliye result NULL. Baaki sab lower(trim()) se saaf hone ke baad 1.`),
  ex('Case-insensitive matching and alternatives', 'Case-insensitive matching aur vikalp', c`SELECT name, city
FROM employees
WHERE REGEXP_LIKE(city, '^(pune|patna|delhi)$', 'i')
ORDER BY name;`, 4,
    `- \`'i'\` makes the match ignore case, and \`(a|b|c)\` with \`^…$\` means "exactly one of these". In MySQL with the default collation REGEXP is already case-insensitive; in PostgreSQL use \`~*\` for case-insensitive and \`~\` for case-sensitive.`,
    `- \`'i'\` match ko case se bekhabar banata hai, aur \`^…$\` ke saath \`(a|b|c)\` ka matlab "bilkul inme se ek". MySQL ke default collation mein REGEXP pehle se case-insensitive hai; PostgreSQL mein case-insensitive ke liye \`~*\` aur case-sensitive ke liye \`~\`.`),

  h('REGEXP_REPLACE: cleaning text', 'REGEXP_REPLACE: text saaf karna'),
  ex('Normalising phone numbers', 'Phone numbers normalise karna', c`SELECT id,
       phone,
       REGEXP_REPLACE(phone, '[^0-9]', '')                    AS digits,
       substr(REGEXP_REPLACE(phone, '[^0-9]', ''), -10)        AS last10,
       REGEXP_COUNT(phone, '[0-9]')                            AS n_digits
FROM contacts
ORDER BY id;`, 7,
    `- \`[^0-9]\` matches every character that is **not** a digit; replacing them with '' leaves only digits: '+91-9123456780' → '919123456780', '(080) 2345-6789' → '08023456789'.
- \`substr(…, -10)\` keeps the last 10 digits, dropping the country code: a standard way to match the same customer across systems. REGEXP_REPLACE replaces **every** match (MySQL's default too; PostgreSQL needs the \`'g'\` flag).`,
    `- \`[^0-9]\` har us character se match karta hai jo digit **nahi**; unhe '' se badalne par sirf digits bachte hain: '+91-9123456780' → '919123456780', '(080) 2345-6789' → '08023456789'.
- \`substr(…, -10)\` aakhri 10 digits rakhta hai, country code hata kar: alag systems mein same customer milane ka standard tareeka. REGEXP_REPLACE **har** match badalta hai (MySQL ka default bhi; PostgreSQL ko \`'g'\` flag chahiye).`),
  ex('Back-references: reshaping with groups', 'Back-references: groups se dobara shakal', c`SELECT name,
       REGEXP_REPLACE(name, '^(\w+) (\w+)$', '$2, $1')  AS last_first,
       REGEXP_REPLACE(name, '[aeiou]', '*')              AS masked_vowels
FROM employees
WHERE department = 'HR';`, 2,
    `- \`(\\w+) (\\w+)\` captures the first and last name as groups 1 and 2; the replacement \`$2, $1\` swaps them: "Kavya Menon" → "Menon, Kavya".
- The second column replaces every lower-case vowel. (MySQL also writes back-references as \`$1\`; PostgreSQL uses \`\\1\`.)`,
    `- \`(\\w+) (\\w+)\` pehla aur aakhri naam groups 1 aur 2 mein pakadta hai; replacement \`$2, $1\` unhe badal deta hai: "Kavya Menon" → "Menon, Kavya".
- Doosra column har chhota vowel badalta hai. (MySQL bhi back-references \`$1\` likhta hai; PostgreSQL \`\\1\` use karta hai.)`),

  h('REGEXP_SUBSTR and REGEXP_INSTR: extracting', 'REGEXP_SUBSTR aur REGEXP_INSTR: nikaalna'),
  ex('Pull pieces out of text', 'Text se tukde nikaalo', c`SELECT lower(trim(email))                                AS email,
       REGEXP_SUBSTR(lower(trim(email)), '@[a-z0-9.-]+')   AS at_domain,
       REGEXP_SUBSTR(lower(trim(email)), '[a-z]+$')         AS ending,
       REGEXP_INSTR(email, '@')                             AS at_position
FROM contacts
WHERE email IS NOT NULL
ORDER BY id;`, 6,
    `- \`REGEXP_SUBSTR\` returns the **first match** (or NULL): '@gmail.com', '@yahoo.in'… and the final run of letters ('com', 'in').
- \`REGEXP_INSTR\` returns the 1-based position of the first match, 0 if none, like INSTR but with a pattern. (PostgreSQL: \`substring(email from '@.*')\` and \`regexp_match\`.)`,
    `- \`REGEXP_SUBSTR\` **pehla match** (ya NULL) lautata hai: '@gmail.com', '@yahoo.in'… aur aakhri aksharon ka hissa ('com', 'in').
- \`REGEXP_INSTR\` pehle match ki 1 se ginti wali position lautata hai, na ho to 0, INSTR jaisa lekin pattern ke saath. (PostgreSQL: \`substring(email from '@.*')\` aur \`regexp_match\`.)`),
  other('Regex in other databases', 'Doosre databases mein regex', c`-- MySQL 8
SELECT * FROM users WHERE email REGEXP '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$';
SELECT REGEXP_REPLACE(phone, '[^0-9]', ''), REGEXP_SUBSTR(text, '[0-9]{6}') FROM t;

-- PostgreSQL
SELECT * FROM users WHERE email ~* '^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$';
SELECT regexp_replace(phone, '[^0-9]', '', 'g'), (regexp_match(addr, '\d{6}'))[1] FROM t;
SELECT regexp_split_to_table('python,sql,excel', ',');

-- SQL Server (before 2025: only LIKE with [ranges])
SELECT * FROM users WHERE phone LIKE '[6-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9]';`),
  warn(`Regex can't use normal indexes, so \`WHERE col REGEXP …\` scans every row; on big tables filter by something indexed first. And don't try to fully validate emails or URLs with one giant regex: check the basic shape in SQL and confirm the rest by sending a verification email.`,
    `Regex normal indexes use nahi kar sakta, isliye \`WHERE col REGEXP …\` har row scan karta hai; badi tables par pehle kisi indexed cheez se filter karo. Aur ek vishaal regex se emails ya URLs poori tarah validate karne ki koshish mat karo: SQL mein buniyadi shakal check karo aur baaki verification email bhej kar pakka karo.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT 'Patna' REGEXP '^P.t';", 1, '^P then any character then t.', '^P phir koi character phir t.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT 'patna' GLOB 'P*';", 0, 'GLOB is case-sensitive.', 'GLOB case-sensitive hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT REGEXP_REPLACE('A-12/B-7', '[^0-9]', '');", 127, 'Only the digits remain.', 'Sirf digits bachte hain.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT REGEXP_SUBSTR('Pin: 560001, Bengaluru', '[0-9]{6}');", 560001, 'The first 6-digit run.', 'Pehla 6-digit hissa.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT REGEXP_COUNT('banana', 'a');", 3, 'Three a\'s.', 'Teen a.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT REGEXP_LIKE('9876543210', '^[6-9][0-9]{9}$');", 1, 'Starts 6–9, then exactly 9 more digits.', '6–9 se shuru, phir bilkul 9 aur digits.'),
    mcq('Which pattern means "ends with .com"?', 'Kaunsa pattern "…com par khatam"?', ["'\\.com$'", "'^.com'", "'.com*'"], 0, 'Escape the dot and anchor with $.', 'Dot escape karo aur $ se baandho.'),
    mcq('`[^0-9]` matches…', '`[^0-9]` kisse match karta hai?', [['any character that is not a digit', 'koi bhi character jo digit nahi'], ['a digit at the start', 'shuru mein digit'], ['nothing', 'kuch nahi']], 0, '^ inside [] means NOT; outside it means start.', '[] ke andar ^ matlab NOT; bahar matlab shuruaat.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Students whose name **starts with A** using GLOB: `name` ordered.', 'GLOB se **A se shuru** naam wale students: `name` sorted.', c`SELECT name FROM students WHERE name GLOB 'A*' ORDER BY name;`, c`SELECT name FROM students WHERE name GLOB `),
  task('Products whose name has **exactly two words** (GLOB `\'* *\'` but not `\'* * *\'`): `name` ordered.', 'Jinke naam mein **bilkul do shabd** hain wo products (GLOB `\'* *\'` lekin `\'* * *\'` nahi): `name` sorted.', c`SELECT name FROM products WHERE name GLOB '* *' AND name NOT GLOB '* * *' ORDER BY name;`),
  task('Contacts whose phone has a character that is **not a digit** (GLOB `\'*[^0-9]*\'`): `id`s ordered.', 'Jinke phone mein **digit ke alawa** koi character hai wo contacts (GLOB `\'*[^0-9]*\'`): `id` sorted.', c`SELECT id FROM contacts WHERE phone GLOB '*[^0-9]*' ORDER BY id;`),
  task('Customers whose name starts with a letter **from N to Z** (REGEXP): `name` ordered.', 'Jinka naam **N se Z** tak ke akshar se shuru hai wo customers (REGEXP): `name` sorted.', c`SELECT name FROM customers WHERE name REGEXP '^[N-Z]' ORDER BY name;`),
  task('Course titles containing **"Learn" or "Develop"** (REGEXP alternation): `title` ordered.', '**"Learn" ya "Develop"** wale course titles (REGEXP alternation): `title` sorted.', c`SELECT title FROM courses WHERE title REGEXP 'Learn|Develop' ORDER BY title;`),
  task('Employees whose name contains a **doubled letter** (back-reference `(.)\\1`): `name` ordered.', 'Jinke naam mein **dohra akshar** hai wo employees (back-reference `(.)\\1`): `name` sorted.', c`SELECT name FROM employees WHERE name REGEXP '(.)\1' ORDER BY name;`),
  task('Cities of students that **end with a vowel**, case-insensitive, distinct and ordered: `city`.', '**Vowel par khatam** hone wali students ki cities, case-insensitive, distinct aur sorted: `city`.', c`SELECT DISTINCT city FROM students WHERE REGEXP_LIKE(city, '[aeiou]$', 'i') ORDER BY city;`),
  task('Show contact `id`s whose cleaned email (`lower(trim(email))`) is **valid** by the pattern `^[a-z0-9._%+-]+@[a-z0-9-]+(\\.[a-z0-9-]+)*\\.[a-z]{2,}$`.', 'Jinka saaf email (`lower(trim(email))`) pattern `^[a-z0-9._%+-]+@[a-z0-9-]+(\\.[a-z0-9-]+)*\\.[a-z]{2,}$` se **sahi** hai un contacts ke `id`.', c`SELECT id FROM contacts WHERE lower(trim(email)) REGEXP '^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$' ORDER BY id;`),
  task('Show `id` and `digits` (phone with every non-digit removed) for all contacts with a phone, ordered by id.', 'Phone wale saare contacts ka `id` aur `digits` (phone se har non-digit hataakar), id se sorted.', c`SELECT id, REGEXP_REPLACE(phone, '[^0-9]', '') AS digits FROM contacts WHERE phone IS NOT NULL ORDER BY id;`),
  task('Show `id` and `mobile` = the **last 10 digits** of each phone, only where those 10 digits form a valid Indian mobile (`^[6-9][0-9]{9}$`), ordered by id.', '`id` aur `mobile` = har phone ke **aakhri 10 digits**, sirf jahan wo 10 digits sahi Indian mobile banate hain (`^[6-9][0-9]{9}$`), id se sorted.', c`SELECT id, substr(REGEXP_REPLACE(phone, '[^0-9]', ''), -10) AS mobile FROM contacts WHERE substr(REGEXP_REPLACE(phone, '[^0-9]', ''), -10) REGEXP '^[6-9][0-9]{9}$' ORDER BY id;`),
  task('**Mask** phone digits except the last 4: `id`, `masked` = REGEXP_REPLACE of the digits-only phone, replacing `[0-9](?=[0-9]{4})` with \'X\', for ids 1–3.', 'Aakhri 4 ke siva phone digits **chhupao**: `id`, `masked` = sirf-digits phone par `[0-9](?=[0-9]{4})` ko \'X\' se badlo, ids 1–3 ke liye.', c`SELECT id, REGEXP_REPLACE(REGEXP_REPLACE(phone, '[^0-9]', ''), '[0-9](?=[0-9]{4})', 'X') AS masked FROM contacts WHERE id <= 3 ORDER BY id;`, '', ['(?=…) is a look-ahead: "a digit that has 4 more digits after it".', '(?=…) look-ahead hai: "aisa digit jiske baad 4 aur digits hain".']),
  task('Email **domain** of each contact without the @ (`REGEXP_SUBSTR` of `[^@]+$` on the cleaned email), count contacts per domain: `domain`, `n` ordered by n DESC, domain.', 'Har contact ka email **domain** @ ke bina (saaf email par `[^@]+$` ka `REGEXP_SUBSTR`), har domain ke contacts gino: `domain`, `n` n DESC, domain se sorted.', c`SELECT REGEXP_SUBSTR(lower(trim(email)), '[^@]+$') AS domain, COUNT(*) AS n FROM contacts WHERE email IS NOT NULL GROUP BY domain ORDER BY n DESC, domain;`),
  task('Show employee `name` as **"Last, First"** using REGEXP_REPLACE with groups, ordered by the result `last_first`.', 'Groups wale REGEXP_REPLACE se employee `name` ko **"Last, First"** dikhao, result `last_first` se sorted.', c`SELECT REGEXP_REPLACE(name, '^(\w+) (\w+)$', '$2, $1') AS last_first FROM employees ORDER BY last_first;`),
  task('Show employee **initials** like "N.K." using `REGEXP_REPLACE(name, \'(\\w)\\w* (\\w)\\w*\', \'$1.$2.\')` as `initials`, ordered by id.', '`REGEXP_REPLACE(name, \'(\\w)\\w* (\\w)\\w*\', \'$1.$2.\')` se "N.K." jaise employee **initials** `initials` ki tarah, id se sorted.', c`SELECT REGEXP_REPLACE(name, '(\w)\w* (\w)\w*', '$1.$2.') AS initials FROM employees ORDER BY id;`),
  task('Clean contact names: collapse **multiple spaces** into one and trim (`REGEXP_REPLACE(full_name, \' +\', \' \')`), show `id`, `clean` ordered by id.', 'Contact naam saaf karo: **kai spaces** ko ek karo aur trim (`REGEXP_REPLACE(full_name, \' +\', \' \')`), `id`, `clean` id se sorted.', c`SELECT id, trim(REGEXP_REPLACE(full_name, ' +', ' ')) AS clean FROM contacts ORDER BY id;`),
  task('Count the **vowels** in each customer name (case-insensitive): `name`, `vowels` ordered by vowels DESC, name.', 'Har customer naam mein **vowels** gino (case-insensitive): `name`, `vowels` vowels DESC, name se sorted.', c`SELECT name, REGEXP_COUNT(name, '[aeiou]', 'i') AS vowels FROM customers ORDER BY vowels DESC, name;`),
  task('Position of the **first digit** in each product name (`REGEXP_INSTR`), only for names that contain one: `name`, `pos`.', 'Har product naam mein **pehle digit** ki position (`REGEXP_INSTR`), sirf digit wale naamon ke liye: `name`, `pos`.', c`SELECT name, REGEXP_INSTR(name, '[0-9]') AS pos FROM products WHERE REGEXP_INSTR(name, '[0-9]') > 0;`),
  task('Extract the **number** from product names like "Notebook (200 pages)" as an integer `n` (`CAST(REGEXP_SUBSTR(name, \'[0-9]+\') AS INTEGER)`), only where one exists.', '"Notebook (200 pages)" jaise product naamon se **number** integer `n` ki tarah nikaalo (`CAST(REGEXP_SUBSTR(name, \'[0-9]+\') AS INTEGER)`), sirf jahan ho.', c`SELECT name, CAST(REGEXP_SUBSTR(name, '[0-9]+') AS INTEGER) AS n FROM products WHERE REGEXP_SUBSTR(name, '[0-9]+') IS NOT NULL;`),
  task('From a text column, find **pin codes**: create `addresses(txt TEXT)` with \'Flat 2, MG Road, Bengaluru 560001\', \'Sector 62, Noida-201309\', \'No pin here\'; show `txt` and `pin` (6-digit run) for rows that have one.', 'Text column se **pin codes** dhoondho: \'Flat 2, MG Road, Bengaluru 560001\', \'Sector 62, Noida-201309\', \'No pin here\' ke saath `addresses(txt TEXT)` banao; jinme ho un rows ka `txt` aur `pin` (6-digit hissa).', c`CREATE TABLE addresses (txt TEXT); INSERT INTO addresses VALUES ('Flat 2, MG Road, Bengaluru 560001'), ('Sector 62, Noida-201309'), ('No pin here'); SELECT txt, REGEXP_SUBSTR(txt, '[0-9]{6}') AS pin FROM addresses WHERE txt REGEXP '[0-9]{6}';`),
  task('Simple tokenizer: in `reviews(t TEXT)` with \'Great product!!\', \'bad, very BAD\', \'ok\', lower-case each text and replace every run of non-letters with a single space; show `clean` (trimmed) in insertion order.', 'Saada tokenizer: \'Great product!!\', \'bad, very BAD\', \'ok\' wali `reviews(t TEXT)` mein har text chhote aksharon mein karo aur non-letters ke har hisse ko ek space se badlo; `clean` (trimmed) daalne ke kram mein.', c`CREATE TABLE reviews (t TEXT); INSERT INTO reviews VALUES ('Great product!!'), ('bad, very BAD'), ('ok'); SELECT trim(REGEXP_REPLACE(lower(t), '[^a-z]+', ' ')) AS clean FROM reviews ORDER BY rowid;`),
);
