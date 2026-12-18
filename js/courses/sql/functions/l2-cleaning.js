// SQL › Functions › Cleaning messy text: a practical data-cleaning lesson. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('string-cleaning', 'Cleaning messy text data', 'Bikhra text data saaf karna',
  p(`Data typed by people is messy. Look at our \`contacts\` table: names with extra spaces and random capitals ("  ravi KUMAR "), emails in capitals or with a trailing space, phone numbers written five different ways, an invalid email without ".com", and the same person entered twice. Data analysts say that **cleaning takes most of the time** in any project, and ML models trained on dirty data give bad predictions ("garbage in, garbage out").

This lesson is a hands-on workshop. You'll combine the string functions you just learnt to **standardise** names and emails, **extract** digits from phone numbers, **validate** values, **flag** bad rows and spot **duplicates**. Everything happens in \`SELECT\`, so the original data stays safe; later lessons show how to save the cleaned values with \`UPDATE\`.`,
    `Logon ka type kiya data bikhra hota hai. Humari \`contacts\` table dekho: extra spaces aur random capitals wale naam ("  ravi KUMAR "), capitals ya peeche space wale emails, paanch alag tarah likhe phone numbers, ".com" ke bina galat email, aur ek hi insaan do baar. Data analysts kehte hain ki kisi bhi project mein **sabse zyada samay safai mein jaata hai**, aur gande data par train hue ML models galat predictions dete hain ("garbage in, garbage out").

Ye lesson ek hands-on workshop hai. Abhi seekhe string functions milakar aap naam aur emails **standard** karoge, phone numbers se digits **nikaaloge**, values **validate** karoge, kharaab rows par **flag** lagaoge aur **duplicates** dhoondhoge. Sab \`SELECT\` mein hota hai, isliye asli data safe rehta hai; aage ke lessons dikhate hain ki saaf values \`UPDATE\` se kaise save karte hain.`),

  ex('The raw contacts', 'Kachche contacts', c`SELECT id, '[' || full_name || ']' AS name_shown, email, phone
FROM contacts;`, 7,
    `- The brackets make hidden spaces visible: '[  ravi KUMAR ]', '[Lakshmi  Pillai]' (two spaces inside).
- Email 4 ends with a space, email 6 has no dot after @, contact 3 has no email, contact 5 no phone.`,
    `- Brackets chhupe spaces dikhate hain: '[  ravi KUMAR ]', '[Lakshmi  Pillai]' (andar do spaces).
- Email 4 ke end mein space, email 6 mein @ ke baad dot nahi, contact 3 ka email nahi, contact 5 ka phone nahi.`),

  h('Step 1: standardise spaces and case', 'Step 1: spaces aur case standard karo'),
  p(`- \`trim()\` removes spaces at the ends.
- \`replace(x, '  ', ' ')\` turns a **double** space into a single one (repeat it if there could be three or more).
- For emails, **lowercase** is the standard: \`lower(trim(email))\`.
- For names, **Title Case** ("Ravi Kumar") is usual. PostgreSQL has \`initcap()\`; the sql.js build here has \`proper()\`. With only standard functions you capitalise the first letter of each word yourself with \`upper(substr(…, 1, 1)) || lower(substr(…, 2))\`.`,
    `- \`trim()\` siron ke spaces hatata hai.
- \`replace(x, '  ', ' ')\` **double** space ko single banata hai (teen ya zyada ho sakte hon to dohrao).
- Emails ke liye **lowercase** standard hai: \`lower(trim(email))\`.
- Naam ke liye **Title Case** ("Ravi Kumar") aam hai. PostgreSQL mein \`initcap()\` hai; yahan ke sql.js build mein \`proper()\` hai. Sirf standard functions ho to har shabd ka pehla letter khud capital karo \`upper(substr(…, 1, 1)) || lower(substr(…, 2))\` se.`),
  ex('Clean names and emails', 'Saaf naam aur emails', c`SELECT id,
       proper(lower(replace(trim(full_name), '  ', ' '))) AS clean_name,
       lower(trim(email))                                 AS clean_email
FROM contacts;`, 7,
    `- Read the name expression **from the inside out**: trim the ends → fix the double space → lowercase → Title Case.
- Result: 'Ravi Kumar', 'Sunita Devi', 'Imran Ali', 'Lakshmi Pillai', 'Gurpreet Kaur', 'Nikhil Bose', 'Ravi Kumar'. Emails are lowercase and trimmed; Imran's stays NULL.`,
    `- Naam wala expression **andar se bahar** padho: sire trim → double space theek → lowercase → Title Case.
- Result: 'Ravi Kumar', 'Sunita Devi', 'Imran Ali', 'Lakshmi Pillai', 'Gurpreet Kaur', 'Nikhil Bose', 'Ravi Kumar'. Emails lowercase aur trimmed; Imran ka NULL hi rehta hai.`),
  ex('Title Case for one word with standard functions only', 'Sirf standard functions se ek shabd ka Title Case', c`SELECT city,
       upper(substr(lower(city), 1, 1)) || substr(lower(city), 2) AS fixed
FROM customers;`, 6,
    `- Works in any database: first letter upper, the rest lower. Here the cities are already correct, so input and output match. For several words you repeat this per word (or use initcap/proper).`,
    `- Har database mein chalta hai: pehla letter capital, baaki small. Yahan cities pehle se sahi hain, isliye input aur output same. Kai shabdon ke liye har shabd par dohrao (ya initcap/proper use karo).`),

  h('Step 2: extract the useful part', 'Step 2: kaam ka hissa nikaalo'),
  p(`Phone numbers mix digits with spaces, \`+\`, \`-\` and brackets. Remove the junk characters with nested \`replace()\`, then keep the **last 10 digits** with \`substr(x, -10)\`, which drops a leading 91 or 0. From emails, the **domain** is everything after \`@\`: \`substr(email, instr(email, '@') + 1)\`. The part **before** \`@\` is the user name.`,
    `Phone numbers mein digits ke saath spaces, \`+\`, \`-\` aur brackets mile hain. Nested \`replace()\` se faltu characters hatao, phir \`substr(x, -10)\` se **aakhri 10 digits** rakho, jo aage ka 91 ya 0 hata deta hai. Emails se **domain** \`@\` ke baad sab kuch hai: \`substr(email, instr(email, '@') + 1)\`. \`@\` se **pehle** ka hissa user name hai.`),
  ex('Phone digits only', 'Sirf phone digits', c`SELECT id, phone,
       substr(replace(replace(replace(replace(replace(
         phone, ' ', ''), '-', ''), '+', ''), '(', ''), ')', ''), -10) AS mobile10
FROM contacts;`, 7,
    `- Five replaces remove space, -, +, ( and ). '+91-9123456780' → '919123456780' → last 10 → '9123456780'.
- '(080) 2345-6789' becomes '8023456789': a landline, which the validation step will flag. Contact 5 stays NULL.`,
    `- Paanch replace space, -, +, ( aur ) hata dete hain. '+91-9123456780' → '919123456780' → aakhri 10 → '9123456780'.
- '(080) 2345-6789', '8023456789' banta hai: landline, jise validation step flag karega. Contact 5 NULL hi rehta hai.`),
  ex('User name and domain from an email', 'Email se user name aur domain', c`SELECT lower(trim(email)) AS email,
       substr(lower(trim(email)), 1, instr(email, '@') - 1) AS user_name,
       substr(lower(trim(email)), instr(email, '@') + 1)    AS domain
FROM contacts
WHERE email IS NOT NULL;`, 6,
    `- 'ravi.kumar@gmail.com' → user 'ravi.kumar', domain 'gmail.com'. Counting customers per domain is a common marketing question.
- \`instr(email, '@')\` on the raw email gives the same position as on the trimmed one here, because no email starts with a space.`,
    `- 'ravi.kumar@gmail.com' → user 'ravi.kumar', domain 'gmail.com'. Har domain ke customers ginna marketing ka aam sawaal hai.
- Yahan raw email par \`instr(email, '@')\` wahi position deta hai jo trimmed par, kyunki koi email space se shuru nahi hota.`),

  h('Step 3: validate and flag', 'Step 3: validate aur flag karo'),
  p(`Rules that a value must follow can be checked with \`LIKE\`, \`length()\` and \`CASE\`:

- A basic email check: \`LIKE '%_@_%._%'\` means "at least one character, @, at least one character, a dot, at least one character". Real systems also send a confirmation mail; SQL checks only catch obvious mistakes.
- A mobile number check: exactly 10 characters and starting with 6, 7, 8 or 9.
- A **flag column** (1 = problem, 0 = fine, or a text reason) lets the team filter and fix bad rows later.`,
    `Jo niyam value ko maanne hon unhe \`LIKE\`, \`length()\` aur \`CASE\` se check kar sakte ho:

- Basic email check: \`LIKE '%_@_%._%'\` matlab "kam se kam ek character, @, kam se kam ek character, dot, kam se kam ek character". Asli systems confirmation mail bhi bhejte hain; SQL checks sirf saaf galtiyan pakadte hain.
- Mobile number check: bilkul 10 characters aur 6, 7, 8 ya 9 se shuru.
- Ek **flag column** (1 = problem, 0 = theek, ya text mein wajah) team ko baad mein kharaab rows filter aur theek karne deta hai.`),
  ex('Which emails look valid?', 'Kaunse emails sahi lagte hain?', c`SELECT id, lower(trim(email)) AS email,
       CASE
         WHEN email IS NULL THEN 'missing'
         WHEN lower(trim(email)) LIKE '%_@_%._%' THEN 'ok'
         ELSE 'invalid'
       END AS email_status
FROM contacts;`, 7,
    `- 5 'ok', contact 3 'missing', and contact 6 'invalid' because 'nikhil@gmail' has no dot after the @.
- Checking NULL first keeps "missing" separate from "invalid", which need different fixes.`,
    `- 5 'ok', contact 3 'missing', aur contact 6 'invalid' kyunki 'nikhil@gmail' mein @ ke baad dot nahi.
- Pehle NULL check karne se "missing" aur "invalid" alag rehte hain, jinke fix alag hain.`),
  ex('Rows that need attention', 'Jin rows ko dhyan chahiye', c`SELECT id, full_name
FROM contacts
WHERE email IS NULL
   OR phone IS NULL
   OR lower(trim(email)) NOT LIKE '%_@_%._%'
   OR full_name <> trim(full_name);`, 4,
    `- Contact 1 (spaces around the name), 3 (no email), 5 (no phone) and 6 (bad email) → **4 rows** on the to-fix list.`,
    `- Contact 1 (naam ke aas-paas spaces), 3 (email nahi), 5 (phone nahi) aur 6 (galat email) → **4 rows** fix-list par.`),

  h('Step 4: find duplicates after cleaning', 'Step 4: safai ke baad duplicates dhoondho'),
  p(`Two rows that look different can be the same person: '  ravi KUMAR ' with 'Ravi.Kumar@Gmail.com' and 'ravi kumar' with 'ravi.kumar@gmail.com'. **Normalise first, then compare.** Here \`DISTINCT\` on the cleaned email shows 5 different people with an email although there are 6 emails. The aggregation lessons will count such duplicates with \`GROUP BY … HAVING COUNT(*) > 1\`.`,
    `Alag dikhne wali do rows ek hi insaan ho sakti hain: '  ravi KUMAR ' 'Ravi.Kumar@Gmail.com' ke saath aur 'ravi kumar' 'ravi.kumar@gmail.com' ke saath. **Pehle normalise karo, phir compare.** Yahan saaf email par \`DISTINCT\` dikhata hai ki email wale 5 alag log hain jabki emails 6 hain. Aggregation lessons aise duplicates \`GROUP BY … HAVING COUNT(*) > 1\` se ginenge.`),
  ex('Different people by cleaned email', 'Saaf email se alag log', c`SELECT DISTINCT lower(trim(email)) AS person
FROM contacts
WHERE email IS NOT NULL;`, 5,
    `- 6 raw emails collapse to **5** people: the two Ravi Kumar emails are identical after \`lower(trim())\`.`,
    `- 6 raw emails **5** logon mein simat jaate hain: \`lower(trim())\` ke baad dono Ravi Kumar emails ek jaise hain.`),
  ex('Matching phone numbers after cleaning', 'Safai ke baad phone numbers milana', c`SELECT DISTINCT substr(replace(replace(phone, ' ', ''), '-', ''), -10) AS phone10
FROM contacts
WHERE phone IS NOT NULL;`, 5,
    `- '98765 43210' (contact 1) and '9876543210' (contact 7) become the same number → 6 phones, **5** distinct values.`,
    `- '98765 43210' (contact 1) aur '9876543210' (contact 7) ek hi number ban jaate hain → 6 phones, **5** alag values.`),
  tip(`In pandas the same steps are \`df['email'].str.strip().str.lower()\`, \`str.replace()\`, \`str.extract()\` and \`df.duplicated()\`. Doing them in SQL means every report and model reads the same clean values.`,
    `pandas mein yahi steps \`df['email'].str.strip().str.lower()\`, \`str.replace()\`, \`str.extract()\` aur \`df.duplicated()\` hain. SQL mein karne se har report aur model same saaf values padhta hai.`),
  other('Regular expressions make cleaning shorter (MySQL 8 / PostgreSQL)', 'Regular expressions safai chhoti karte hain (MySQL 8 / PostgreSQL)', c`-- keep only digits
SELECT REGEXP_REPLACE(phone, '[^0-9]', '') FROM contacts;          -- MySQL 8 / PostgreSQL ('g' flag in PostgreSQL)
-- validate a mobile number
SELECT phone FROM contacts WHERE phone REGEXP '^[6-9][0-9]{9}$';  -- MySQL`,
    `- SQLite has no built-in REGEXP; the regex lesson shows GLOB and what is possible here.`,
    `- SQLite mein built-in REGEXP nahi; regex lesson GLOB aur yahan kya sambhav hai, dikhata hai.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT lower(trim('  Hello@Mail.COM '));", 'hello@mail.com', 'Trim the ends, then lowercase.', 'Pehle sire trim, phir lowercase.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT substr('919876543210', -10);", '9876543210', 'The last 10 characters drop the 91.', 'Aakhri 10 characters 91 hata dete hain.'),
    valq('What does this return (1 = true)?', 'Ye kya lautata hai (1 = true)?', "SELECT 'a@b' LIKE '%_@_%._%';", 0, 'There is no dot after the @.', '@ ke baad dot nahi.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT replace('A  B', '  ', ' ');", 'A B', 'The double space becomes single.', 'Double space single ban gaya.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT substr('ravi@gmail.com', instr('ravi@gmail.com', '@') + 1);", 'gmail.com', 'Everything after @.', '@ ke baad sab.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT id FROM contacts WHERE full_name <> trim(full_name);", 1, 'Only contact 1 has spaces at the ends.', 'Sirf contact 1 ke siron par spaces.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', "SELECT id FROM contacts WHERE email <> lower(email);", 2, 'Emails 1 and 5 have capitals.', 'Emails 1 aur 5 mein capitals.'),
    mcq('Why compare cleaned values when finding duplicates?', 'Duplicates dhoondhte waqt saaf values kyun compare karein?', [['Because the same person can be typed differently', 'Kyunki ek hi insaan alag tarah type ho sakta hai'], ['Because SQL cannot compare raw text', 'Kyunki SQL raw text compare nahi kar sakta'], ['It is faster', 'Ye tez hai']], 0, "'  ravi KUMAR ' and 'ravi kumar' only match after trimming and lowercasing.", "'  ravi KUMAR ' aur 'ravi kumar' sirf trim aur lowercase ke baad match karte hain."),
    mcq('Which PostgreSQL function makes "Title Case"?', 'Kaunsa PostgreSQL function "Title Case" banata hai?', ['upper', 'initcap', 'proper', 'title'], 1, 'initcap capitalises the first letter of each word.', 'initcap har shabd ka pehla letter capital karta hai.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show each contact\'s `id` and `email` **lowercased and trimmed**, named `clean_email`.', 'Har contact ka `id` aur `email` **lowercase aur trim** karke, naam `clean_email`.', c`SELECT id, lower(trim(email)) AS clean_email FROM contacts;`, c`SELECT id,
FROM contacts;`),
  task('Show each contact\'s `id` and `full_name` with outer spaces removed and **all capitals**, named `upper_name`.', 'Har contact ka `id` aur `full_name` bahar ke spaces hatakar **saare capitals**, naam `upper_name`.', c`SELECT id, upper(trim(full_name)) AS upper_name FROM contacts;`),
  task('Show each contact\'s `id` and name with the **double space replaced** by one space (after trim), named `name1`.', 'Har contact ka `id` aur naam, trim ke baad **double space ek space se badla**, naam `name1`.', c`SELECT id, replace(trim(full_name), '  ', ' ') AS name1 FROM contacts;`),
  task('Show each contact\'s `id` and the name in **Title Case** using `proper(lower(trim(full_name)))`, named `nice`.', 'Har contact ka `id` aur **Title Case** naam `proper(lower(trim(full_name)))` se, naam `nice`.', c`SELECT id, proper(lower(trim(full_name))) AS nice FROM contacts;`),
  task('Show each contact\'s `id` and `phone` with **all spaces removed**, named `p`.', 'Har contact ka `id` aur `phone`, **saare spaces hatakar**, naam `p`.', c`SELECT id, replace(phone, ' ', '') AS p FROM contacts;`),
  task('Show each contact\'s `id` and phone with spaces and dashes removed, keeping the **last 10 characters**, named `phone10`.', 'Har contact ka `id` aur phone, spaces aur dashes hatakar **aakhri 10 characters**, naam `phone10`.', c`SELECT id, substr(replace(replace(phone, ' ', ''), '-', ''), -10) AS phone10 FROM contacts;`),
  task('Show `id` and `full_name` of contacts whose phone (raw) has **exactly 10 characters**.', 'Jinka phone (raw) **bilkul 10 characters** ka hai un contacts ka `id` aur `full_name`.', c`SELECT id, full_name FROM contacts WHERE length(phone) = 10;`),
  task('Show `id` and the email **domain** (after @, lowercase, trimmed) named `domain` for contacts with an email.', 'Email wale contacts ka `id` aur email **domain** (@ ke baad, lowercase, trimmed), naam `domain`.', c`SELECT id, substr(lower(trim(email)), instr(email, '@') + 1) AS domain FROM contacts WHERE email IS NOT NULL;`),
  task('Show each **different** domain once (from the previous task), named `domain`.', 'Har **alag** domain ek baar (pichhle task se), naam `domain`.', c`SELECT DISTINCT substr(lower(trim(email)), instr(email, '@') + 1) AS domain FROM contacts WHERE email IS NOT NULL;`),
  task('Show the part of each email **before the @** (lowercase) named `user_name`, for contacts with an email.', 'Email wale contacts ke liye har email ka **@ se pehle** ka hissa (lowercase), naam `user_name`.', c`SELECT lower(substr(email, 1, instr(email, '@') - 1)) AS user_name FROM contacts WHERE email IS NOT NULL;`),
  task('Show `id` and `email` of contacts whose email **fails** the basic check `LIKE \'%_@_%._%\'` (ignore NULL emails).', 'Jinka email basic check `LIKE \'%_@_%._%\'` **fail** karta hai un contacts ka `id` aur `email` (NULL emails chhodo).', c`SELECT id, email FROM contacts WHERE email NOT LIKE '%_@_%._%';`),
  task('Show each contact\'s `id` and `email_status`: `\'missing\'` for NULL, `\'ok\'` if it passes the check, else `\'invalid\'`.', 'Har contact ka `id` aur `email_status`: NULL to `\'missing\'`, check paas to `\'ok\'`, warna `\'invalid\'`.', c`SELECT id, CASE WHEN email IS NULL THEN 'missing' WHEN lower(trim(email)) LIKE '%_@_%._%' THEN 'ok' ELSE 'invalid' END AS email_status FROM contacts;`),
  task('Show `id` of contacts whose `email` has **any capital letter** (`email <> lower(email)`).', 'Jin contacts ke `email` mein **koi capital letter** hai unke `id` (`email <> lower(email)`).', c`SELECT id FROM contacts WHERE email <> lower(email);`),
  task('Show `id` and `email` of contacts whose email has **spaces at the ends**.', 'Jinke email ke **siron par spaces** hain un contacts ka `id` aur `email`.', c`SELECT id, email FROM contacts WHERE email <> trim(email);`),
  task('Show `id` and a flag `needs_fix` (1 or 0) that is 1 when the name has outer spaces **or** the email is missing.', 'Har contact ka `id` aur flag `needs_fix` (1 ya 0): 1 jab naam ke bahar spaces hon **ya** email missing ho.', c`SELECT id, CASE WHEN full_name <> trim(full_name) OR email IS NULL THEN 1 ELSE 0 END AS needs_fix FROM contacts;`),
  task('Show the **different people** by cleaned email (`lower(trim(email))`), excluding NULL, named `person`, sorted.', 'Saaf email (`lower(trim(email))`) se **alag log**, NULL chhodkar, naam `person`, sorted.', c`SELECT DISTINCT lower(trim(email)) AS person FROM contacts WHERE email IS NOT NULL ORDER BY person;`),
  task('Show each contact\'s `id` and the **best way to reach them**: cleaned email, else phone, else `\'none\'`, named `reach`.', 'Har contact ka `id` aur **pahunchne ka best tareeka**: saaf email, warna phone, warna `\'none\'`, naam `reach`.', c`SELECT id, COALESCE(lower(trim(email)), phone, 'none') AS reach FROM contacts;`),
  task('Show each employee\'s `name` as **SURNAME, Firstname** (surname in capitals), named `formal`.', 'Har employee ka `name` **SURNAME, Firstname** roop mein (surname capitals mein), naam `formal`.', c`SELECT upper(substr(name, instr(name, ' ') + 1)) || ', ' || substr(name, 1, instr(name, ' ') - 1) AS formal FROM employees;`),
  task('Show each product\'s `name` with the **text in brackets removed** (keep what is before " ("), named `short_name`; names without brackets stay as they are.', 'Har product ka `name`, **brackets wala text hatakar** (" (" se pehle ka rakho), naam `short_name`; bina brackets wale naam waise hi rahein.', c`SELECT CASE WHEN instr(name, ' (') > 0 THEN substr(name, 1, instr(name, ' (') - 1) ELSE name END AS short_name FROM products;`),
  task('Show each contact\'s `id` and a **masked phone** that shows only the last 4 digits like `******3210`, using the 10-digit cleaned phone; NULL phones stay NULL. Name it `masked`.', 'Har contact ka `id` aur **masked phone** jo sirf aakhri 4 digits dikhaye jaise `******3210`, 10-digit saaf phone se; NULL phones NULL rahein. Naam `masked`.', c`SELECT id, '******' || substr(replace(replace(phone, ' ', ''), '-', ''), -4) AS masked FROM contacts;`),
);
