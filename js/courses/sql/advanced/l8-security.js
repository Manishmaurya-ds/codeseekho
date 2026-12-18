// SQL › Advanced › SQL injection, users, privileges and passwords. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

const USERS = c`CREATE TABLE app_users (id INTEGER PRIMARY KEY, username TEXT UNIQUE, password TEXT, role TEXT, email TEXT);
INSERT INTO app_users VALUES
  (1, 'admin', '$2b$12$k8Y1fQx0Lr3', 'admin',    'admin@shop.in'),
  (2, 'asha',  '$2b$12$Zp4Wq9Tn2Va', 'customer', 'asha.rao@mail.com'),
  (3, 'ravi',  'ravi123',            'customer', 'ravi.k@mail.com'),
  (4, 'neha',  '$2b$12$Hh7Rt5Ue8Qc', 'support',  'neha@shop.in'),
  (5, 'test',  'password',           'customer', 'test@test.com');
CREATE TABLE login_attempts (id INTEGER PRIMARY KEY, username TEXT, ok INTEGER, at TEXT, ip TEXT);
INSERT INTO login_attempts (username, ok, at, ip) VALUES
  ('asha',  1, '2026-05-01 09:00', '10.0.0.5'),
  ('admin', 0, '2026-05-01 02:10', '45.9.1.7'),
  ('admin', 0, '2026-05-01 02:11', '45.9.1.7'),
  ('admin', 0, '2026-05-01 02:12', '45.9.1.7'),
  ('admin', 0, '2026-05-01 02:13', '45.9.1.7'),
  ('ravi',  0, '2026-05-01 02:14', '45.9.1.7'),
  ('neha',  0, '2026-05-01 02:15', '45.9.1.7'),
  ('ravi',  1, '2026-05-01 10:30', '10.0.0.9'),
  ('neha',  0, '2026-05-02 08:00', '10.0.0.7'),
  ('neha',  1, '2026-05-02 08:01', '10.0.0.7'),
  ('test',  0, '2026-05-02 11:00', '10.0.0.8'),
  ('test',  0, '2026-05-03 11:00', '10.0.0.8'),
  ('admin', 1, '2026-05-03 09:00', '10.0.0.1');
`;

export default lesson('security-users', 'Security: SQL injection, users, privileges and passwords', 'Security: SQL injection, users, privileges aur passwords',
  p(`Databases hold the most valuable thing a company has: its customers' data. Most real breaches don't come from clever hacking of the database engine; they come from **SQL injection** in an app, **too many privileges**, **plain-text passwords**, and nobody noticing a brute-force attack in the logs.

This lesson shows how SQL injection works (you'll see the attacked queries run, so you recognise them), how to prevent it with **parameterised queries** and allow-lists, how database **users, roles, GRANT and REVOKE** implement least privilege, how passwords must be stored (hashes, never plain text), and how to use SQL itself for **security auditing**: finding weak passwords, masking personal data, and detecting brute-force and credential-stuffing attacks in login logs. The practice uses an \`app_users\` and \`login_attempts\` table created at the start of each query.`,
    `Databases company ki sabse keemti cheez rakhte hain: uske customers ka data. Zyadatar asli breaches database engine ki chaalaak hacking se nahi aate; wo app mein **SQL injection**, **zaroorat se zyada privileges**, **plain-text passwords**, aur logs mein brute-force attack kisi ke na dekhne se aate hain.

Ye lesson dikhata hai ki SQL injection kaise kaam karta hai (aap hamle wali queries chalti dekhoge, taaki pehchaan sako), **parameterised queries** aur allow-lists se ise kaise rokein, database **users, roles, GRANT aur REVOKE** least privilege kaise laagu karte hain, passwords kaise rakhne chahiye (hashes, kabhi plain text nahi), aur khud SQL se **security auditing** kaise karein: kamzor passwords dhoondhna, personal data chhupana, aur login logs mein brute-force aur credential-stuffing attacks pakadna. Practice \`app_users\` aur \`login_attempts\` tables use karti hai jo har query ke shuru mein banti hain.`),

  h('How SQL injection works', 'SQL injection kaise kaam karta hai'),
  p(`An app builds a query by **gluing user input into the SQL text**:

\`\`\`python
query = "SELECT * FROM app_users WHERE username = '" + username + "' AND password = '" + pw + "'"
\`\`\`

If the user types normal text, fine. But input is code-shaped text the attacker controls. Typing \`admin' --\` as the username produces:

\`\`\`sql
SELECT * FROM app_users WHERE username = 'admin' --' AND password = 'anything'
\`\`\`

The quote closes the string early and \`--\` turns the password check into a comment. The attacker is logged in as **admin** without a password. The database did nothing wrong: it ran exactly the SQL it was given.`,
    `Ek app **user input ko SQL text mein chipka kar** query banati hai:

\`\`\`python
query = "SELECT * FROM app_users WHERE username = '" + username + "' AND password = '" + pw + "'"
\`\`\`

User saada text likhe to theek. Lekin input aisa text hai jo attacker ke haath mein hai aur code jaisa ho sakta hai. Username mein \`admin' --\` likhne se banta hai:

\`\`\`sql
SELECT * FROM app_users WHERE username = 'admin' --' AND password = 'anything'
\`\`\`

Quote string ko jaldi band kar deta hai aur \`--\` password check ko comment bana deta hai. Attacker bina password ke **admin** ki tarah login ho gaya. Database ne kuch galat nahi kiya: jo SQL mila wahi chalaya.`),
  ex('The login bypass, as the database sees it', 'Login bypass, jaisa database dekhta hai', USERS + c`
SELECT id, username, role
FROM app_users
WHERE username = 'admin' --' AND password = 'wrong-password'
;`, 1,
    `- Everything after \`--\` is ignored, so the WHERE is only \`username = 'admin'\`. The admin row comes back and a naive app thinks "login OK".`,
    `- \`--\` ke baad sab ignore hota hai, isliye WHERE sirf \`username = 'admin'\` hai. Admin row wapas aati hai aur bhola app sochta hai "login OK".`),
  ex("' OR '1'='1: every row", "' OR '1'='1: har row", USERS + c`
SELECT username, email
FROM app_users
WHERE username = 'nobody' OR '1'='1';`, 5,
    `- The input \`nobody' OR '1'='1\` adds a condition that is always true, so the query returns **all 5 users** and their emails: a data leak with one line of input.`,
    `- Input \`nobody' OR '1'='1\` ek hamesha sach condition jodta hai, isliye query **saare 5 users** aur unke emails lautati hai: ek line input se data leak.`),
  ex('UNION injection: stealing another table', 'UNION injection: doosri table churana', USERS + c`
-- the app's search: SELECT name, price FROM products WHERE name LIKE '%<input>%'
-- input:  zzz' UNION SELECT username, password FROM app_users --
SELECT name, price FROM products WHERE name LIKE '%zzz' UNION SELECT username, password FROM app_users --%';`, 5,
    `- The search for "zzz" matches no product, and the attacker's UNION appends every username and password as if they were product names and prices. Because ravi and test store **plain-text** passwords, those are now exposed directly.
- Attackers first use \`ORDER BY 3--\` style probes to learn the column count, then read \`sqlite_master\` / \`information_schema\` to find table names.`,
    `- "zzz" ki search koi product nahi milati, aur attacker ka UNION har username aur password aise jod deta hai jaise wo product naam aur price hon. Kyunki ravi aur test **plain-text** passwords rakhte hain, wo ab seedhe khul gaye.
- Attackers pehle \`ORDER BY 3--\` jaise jaanch se column count jaante hain, phir table naam ke liye \`sqlite_master\` / \`information_schema\` padhte hain.`),

  h('Preventing SQL injection', 'SQL injection rokna'),
  p(`1. **Always use parameterised queries** (prepared statements). The SQL text has placeholders, and values are sent **separately**, so they can never change the query's structure:
\`\`\`python
cur.execute("SELECT * FROM app_users WHERE username = ? AND password_hash = ?", (username, pw_hash))   # sqlite3
cur.execute("SELECT * FROM app_users WHERE username = %s", (username,))                                # MySQL / psycopg
\`\`\`
2. Use an **ORM or query builder** (SQLAlchemy, Django ORM, Prisma) that parameterises for you, and never pass raw strings into \`.raw()\` / \`text()\` without parameters.
3. Placeholders work for **values only**, not for table names, column names or \`ASC/DESC\`. For dynamic sorting use an **allow-list**: map the user's choice to a fixed set of known column names.
4. **Least privilege**: the app's database user should only have the rights it needs (no DROP, no access to other schemas), so even a successful injection does limited damage.
5. Escaping quotes by hand (\`'\` → \`''\`) is error-prone: use it only for literals you type yourself, never as the security mechanism.
6. Validate input types (an id must be an integer), log and alert on SQL errors, and use a WAF as an extra layer.`,
    `1. **Hamesha parameterised queries** (prepared statements) use karo. SQL text mein placeholders hote hain, aur values **alag se** bheji jaati hain, isliye wo kabhi query ka dhaancha nahi badal sakti:
\`\`\`python
cur.execute("SELECT * FROM app_users WHERE username = ? AND password_hash = ?", (username, pw_hash))   # sqlite3
cur.execute("SELECT * FROM app_users WHERE username = %s", (username,))                                # MySQL / psycopg
\`\`\`
2. **ORM ya query builder** use karo (SQLAlchemy, Django ORM, Prisma) jo aapke liye parameterise karta hai, aur \`.raw()\` / \`text()\` mein bina parameters ke raw strings kabhi mat do.
3. Placeholders **sirf values** ke liye kaam karte hain, table naam, column naam ya \`ASC/DESC\` ke liye nahi. Dynamic sorting ke liye **allow-list** use karo: user ki pasand ko jaane-maane column naamon ke ek tay set se jodo.
4. **Least privilege**: app ke database user ke paas sirf zaroori adhikaar hon (DROP nahi, doosre schemas ka access nahi), taaki safal injection bhi kam nuksaan kare.
5. Haath se quotes escape karna (\`'\` → \`''\`) galti-bhara hai: sirf apne likhe literals ke liye use karo, kabhi security tareeke ki tarah nahi.
6. Input types validate karo (id integer hona chahiye), SQL errors log aur alert karo, aur extra parat ke liye WAF use karo.`),
  ex('Quotes inside a literal, the right way', 'Literal ke andar quotes, sahi tareeke se', c`INSERT INTO customers (name, city) VALUES ('Joseph D''Souza', 'Goa');

SELECT id, name FROM customers WHERE name = 'Joseph D''Souza';`, 1,
    `- Inside an SQL string, a single quote is written as **two** quotes (\`''\`). This is how you type such names yourself; apps should let the driver handle it through parameters instead.`,
    `- SQL string ke andar ek single quote **do** quotes (\`''\`) ki tarah likha jaata hai. Aise naam khud type karne ka yahi tareeka hai; apps ko iske bajaye parameters se driver ko sambhalne dena chahiye.`),
  ex('An allow-list for dynamic sorting', 'Dynamic sorting ke liye allow-list', c`WITH params AS (SELECT 'price' AS sort_by)       -- the user's choice from the URL
SELECT p.name, p.price, p.stock
FROM products p, params
ORDER BY CASE params.sort_by WHEN 'price' THEN p.price
                             WHEN 'stock' THEN p.stock
                             ELSE p.id END
LIMIT 3;`, 3,
    `- Whatever text arrives in \`sort_by\`, only the three listed branches can ever run; anything unknown falls back to \`id\`. The input is compared as a **value**, never pasted in as SQL.`,
    `- \`sort_by\` mein jo bhi text aaye, sirf teen likhe branches hi chal sakte hain; anjaana kuch bhi \`id\` par lautta hai. Input **value** ki tarah compare hota hai, kabhi SQL ki tarah chipkaaya nahi jaata.`),

  h('Users, roles, GRANT and REVOKE', 'Users, roles, GRANT aur REVOKE'),
  p(`Server databases (MySQL, PostgreSQL, SQL Server, Oracle) have **accounts** with **privileges**: SELECT, INSERT, UPDATE, DELETE, CREATE, DROP, ALTER, INDEX, EXECUTE… granted on a whole server, a database, a table, or even specific columns. **Roles** bundle privileges so you grant "analyst" once instead of 20 rights to each person. The principle of **least privilege**: every user and app gets only what it needs. SQLite has no users: access is controlled by who can read the database file.`,
    `Server databases (MySQL, PostgreSQL, SQL Server, Oracle) mein **privileges** wale **accounts** hote hain: SELECT, INSERT, UPDATE, DELETE, CREATE, DROP, ALTER, INDEX, EXECUTE… poore server, database, table, ya khaas columns par diye jaate hain. **Roles** privileges ko baandhte hain taaki har insaan ko 20 adhikaar dene ke bajaye ek baar "analyst" do. **Least privilege** ka siddhant: har user aur app ko sirf utna milta hai jitna chahiye. SQLite mein users nahi: access is par niyantrit hai ki database file kaun padh sakta hai.`),
  other('Accounts and privileges in MySQL', 'MySQL mein accounts aur privileges', c`CREATE USER 'shop_app'@'10.0.%' IDENTIFIED BY 'a-long-random-secret';
GRANT SELECT, INSERT, UPDATE ON shop.orders   TO 'shop_app'@'10.0.%';
GRANT SELECT                 ON shop.products TO 'shop_app'@'10.0.%';
GRANT SELECT (id, name, city) ON shop.customers TO 'report_user'@'%';   -- column-level

CREATE ROLE analyst;
GRANT SELECT ON shop.* TO analyst;
GRANT analyst TO 'meera'@'%';
SET DEFAULT ROLE analyst TO 'meera'@'%';

SHOW GRANTS FOR 'shop_app'@'10.0.%';
REVOKE UPDATE ON shop.orders FROM 'shop_app'@'10.0.%';
ALTER USER 'meera'@'%' PASSWORD EXPIRE INTERVAL 90 DAY;
DROP USER 'old_intern'@'%';`),
  other('PostgreSQL roles and row-level security', 'PostgreSQL roles aur row-level security', c`CREATE ROLE readonly NOLOGIN;
GRANT CONNECT ON DATABASE shop TO readonly;
GRANT USAGE ON SCHEMA public TO readonly;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO readonly;
CREATE ROLE meera LOGIN PASSWORD 'secret' IN ROLE readonly;

-- Row-level security: each sales rep sees only their own region
ALTER TABLE sales ENABLE ROW LEVEL SECURITY;
CREATE POLICY own_region ON sales FOR SELECT USING (region = current_setting('app.region'));

REVOKE ALL ON app_users FROM PUBLIC;`),

  h('Storing passwords', 'Passwords rakhna'),
  p(`**Never store passwords**: store a **slow, salted hash** made by the app with bcrypt, scrypt or Argon2 (\`$2b$12$…\` is what a bcrypt hash looks like). At login, the app hashes the typed password the same way and compares hashes. Fast hashes (MD5, SHA-1, even plain SHA-256) are **not** enough: attackers try billions of guesses per second on a GPU. Also:

- Encrypt connections (TLS) and backups; use disk/column encryption for very sensitive fields (Aadhaar, PAN, card data must follow PCI-DSS and India's DPDP Act).
- Keep database credentials out of code (environment variables, secret managers) and rotate them.
- Mask personal data in non-production copies and in analyst views.`,
    `**Passwords kabhi mat rakho**: app ke bcrypt, scrypt ya Argon2 se bana **dheema, salted hash** rakho (\`$2b$12$…\` bcrypt hash aisa dikhta hai). Login par app likha password usi tarah hash karke hashes milati hai. Tez hashes (MD5, SHA-1, saada SHA-256 bhi) kaafi **nahi**: attackers GPU par har second arabon anumaan aazmaate hain. Saath hi:

- Connections (TLS) aur backups encrypt karo; bahut sensitive fields (Aadhaar, PAN, card data PCI-DSS aur Bharat ke DPDP Act ke hisaab se) ke liye disk/column encryption.
- Database credentials code se bahar rakho (environment variables, secret managers) aur badalte raho.
- Non-production copies aur analyst views mein personal data chhupao.`),
  ex('Audit: which accounts store plain-text passwords?', 'Audit: kaun se accounts plain-text passwords rakhte hain?', USERS + c`
SELECT username, role
FROM app_users
WHERE password NOT LIKE '$2b$%'
ORDER BY username;`, 2,
    `- Real bcrypt hashes start with \`$2b$\` (or \`$2a$\`/\`$2y$\`; Argon2 with \`$argon2\`). ravi and test don't: they must be forced to reset, and the code that saved them fixed. Security teams run checks like this regularly.`,
    `- Asli bcrypt hashes \`$2b$\` (ya \`$2a$\`/\`$2y$\`; Argon2 \`$argon2\`) se shuru hote hain. ravi aur test nahi: unhe reset ke liye majboor karna aur unhe save karne wala code theek karna zaroori. Security teams aise checks niyamit chalati hain.`),
  ex('A masked view for support staff', 'Support staff ke liye masked view', USERS + c`
CREATE VIEW v_users_support AS
SELECT id,
       username,
       role,
       substr(email, 1, 1) || '***' || substr(email, instr(email, '@')) AS email_masked
FROM app_users;                           -- no password column at all

SELECT * FROM v_users_support ORDER BY id;`, 5,
    `- Support can identify a user ("a***@mail.com") without seeing the full address or any password data. Grant the support role access to this view only.`,
    `- Support poora address ya koi password data dekhe bina user pehchaan sakta hai ("a***@mail.com"). Support role ko sirf is view ka access do.`),

  h('Detecting attacks in the logs', 'Logs mein hamle pakadna'),
  ex('Brute force: many failures for one account', 'Brute force: ek account par bahut failures', USERS + c`
SELECT username, substr(at, 1, 10) AS day, COUNT(*) AS failures
FROM login_attempts
WHERE ok = 0
GROUP BY username, day
HAVING COUNT(*) >= 3
ORDER BY failures DESC;`, 1,
    `- 4 failed attempts on **admin** within minutes on 1 May, all from 45.9.1.7: a password-guessing attack. Apps answer with rate limits, CAPTCHAs, temporary locks and 2FA.`,
    `- 1 May ko minuton mein **admin** par 4 fail koshishein, sab 45.9.1.7 se: password andaaza lagane wala hamla. Apps rate limits, CAPTCHAs, temporary locks aur 2FA se jawab deti hain.`),
  ex('Credential stuffing: one IP, many accounts', 'Credential stuffing: ek IP, bahut accounts', USERS + c`
SELECT ip, COUNT(DISTINCT username) AS accounts_tried, SUM(ok = 0) AS failures
FROM login_attempts
GROUP BY ip
HAVING COUNT(DISTINCT username) > 2;`, 1,
    `- One address tried **3 different accounts** (admin, ravi, neha): typical of attackers replaying leaked username/password lists from other sites. Block the IP and alert the users.`,
    `- Ek address ne **3 alag accounts** (admin, ravi, neha) aazmaaye: doosri sites se leak hui username/password lists dohraane wale attackers ka nishaan. IP block karo aur users ko alert karo.`),

  quiz(
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', USERS + "SELECT * FROM app_users WHERE username = 'x' OR 1=1;", 5, 'OR 1=1 is always true.', 'OR 1=1 hamesha sach.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', USERS + "SELECT * FROM app_users WHERE username = 'asha' --' AND password = 'nope';", 1, 'The password check is commented out.', 'Password check comment ban gaya.'),
    mcq('The real fix for SQL injection is…', 'SQL injection ka asli ilaaj…', [['Parameterised queries (placeholders + separate values)', 'Parameterised queries (placeholders + alag values)'], ['Removing quotes from input', 'Input se quotes hatana'], ['Hiding error messages', 'Error messages chhupana']], 0, 'Values can then never become code.', 'Tab values kabhi code nahi ban sakti.'),
    mcq('Can a placeholder (?) supply a column name for ORDER BY?', 'Kya placeholder (?) ORDER BY ke liye column naam de sakta hai?', [['No: use an allow-list of known columns', 'Nahi: jaane-maane columns ki allow-list use karo'], ['Yes', 'Haan']], 0, 'Placeholders bind values only.', 'Placeholders sirf values baandhte hain.'),
    mcq('How should passwords be stored?', 'Passwords kaise rakhne chahiye?', [['A slow salted hash (bcrypt/Argon2)', 'Dheema salted hash (bcrypt/Argon2)'], ['Plain text', 'Plain text'], ['MD5', 'MD5'], ['Encrypted with a key in the code', 'Code mein rakhi key se encrypted']], 0, 'Hashes can\'t be reversed; slowness defeats guessing.', 'Hashes ulte nahi ho sakte; dheemapan anumaan ko haraata hai.'),
    mcq('Which command removes a privilege?', 'Kaunsa command privilege hatata hai?', ['REVOKE', 'GRANT', 'DENY USER', 'DROP PRIVILEGE'], 0, 'GRANT gives, REVOKE takes away.', 'GRANT deta hai, REVOKE leta hai.'),
    mcq('Least privilege means…', 'Least privilege ka matlab…', [['Each user/app gets only the rights it needs', 'Har user/app ko sirf zaroori adhikaar'], ['Only admins can log in', 'Sirf admins login kar sakte'], ['No passwords', 'Passwords nahi']], 0, 'Limits the damage of any breach.', 'Kisi bhi breach ka nuksaan seemit karta hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT length('D''Souza');", 7, "'' inside a string is one quote character.", "String ke andar '' ek quote character hai."),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('The starter creates `app_users` and `login_attempts`. Run the **always-true injection**: `WHERE username = \'nobody\' OR \'1\'=\'1\'` and count the leaked rows `leaked`.', 'Starter `app_users` aur `login_attempts` banata hai. **Hamesha-sach injection** chalao: `WHERE username = \'nobody\' OR \'1\'=\'1\'` aur leak hui rows gino `leaked`.', USERS + c`SELECT COUNT(*) AS leaked FROM app_users WHERE username = 'nobody' OR '1'='1';`, USERS),
  task('Show what a **login bypass** with username `asha\' --` returns: `username`, `role` (the password check after `--` is ignored).', 'Username `asha\' --` wala **login bypass** kya lautata hai: `username`, `role` (`--` ke baad ka password check ignore).', USERS + c`SELECT username, role FROM app_users WHERE username = 'asha' --' AND password = 'x'
;`, USERS),
  task('Rebuild the **UNION leak** against the product search with input `zzz\' UNION SELECT username, email FROM app_users --` and show its rows ordered by the first column.', 'Product search par input `zzz\' UNION SELECT username, email FROM app_users --` ka **UNION leak** dobara banao aur rows pehle column se sorted.', USERS + c`SELECT name, price FROM products WHERE name LIKE '%zzz' UNION SELECT username, email FROM app_users ORDER BY 1;`, USERS),
  task('Audit: usernames whose password is **not** a bcrypt hash (doesn\'t start with `$2b$`), ordered.', 'Audit: jinka password bcrypt hash **nahi** (`$2b$` se shuru nahi) wo usernames, sorted.', USERS + c`SELECT username FROM app_users WHERE password NOT LIKE '$2b$%' ORDER BY username;`, USERS),
  task('Weak passwords: users whose password is in (\'password\', \'123456\', \'qwerty\') **or** starts with their own username; show `username`s ordered.', 'Kamzor passwords: jinka password (\'password\', \'123456\', \'qwerty\') mein hai **ya** unke apne username se shuru hota hai; `username` sorted.', USERS + c`SELECT username FROM app_users WHERE password IN ('password', '123456', 'qwerty') OR password LIKE username || '%' ORDER BY username;`, USERS),
  task('Mask emails as first letter + \'***\' + the part from \'@\': `username`, `email_masked` ordered by id.', 'Emails ko pehla akshar + \'***\' + \'@\' se aage ka hissa bana kar chhupao: `username`, `email_masked` id se sorted.', USERS + c`SELECT username, substr(email, 1, 1) || '***' || substr(email, instr(email, '@')) AS email_masked FROM app_users ORDER BY id;`, USERS),
  task('Mask contact phone numbers showing only the **last 4 digits** (digits only, others as \'X\'): `id`, `masked` for contacts with a phone, using `REGEXP_REPLACE(digits, \'[0-9](?=[0-9]{4})\', \'X\')`.', 'Contact phone numbers sirf **aakhri 4 digits** dikhakar chhupao (sirf digits, baaki \'X\'): phone wale contacts ka `id`, `masked`, `REGEXP_REPLACE(digits, \'[0-9](?=[0-9]{4})\', \'X\')` se.', c`SELECT id, REGEXP_REPLACE(REGEXP_REPLACE(phone, '[^0-9]', ''), '[0-9](?=[0-9]{4})', 'X') AS masked FROM contacts WHERE phone IS NOT NULL ORDER BY id;`),
  task('Count **failed** login attempts per username: `username`, `failures` ordered by failures DESC, username.', 'Har username ki **fail** login koshishein gino: `username`, `failures` failures DESC, username se sorted.', USERS + c`SELECT username, COUNT(*) AS failures FROM login_attempts WHERE ok = 0 GROUP BY username ORDER BY failures DESC, username;`, USERS),
  task('Brute-force alert: usernames with **3 or more** failures on the **same day**: `username`, `day`, `failures`.', 'Brute-force alert: **ek hi din** **3 ya zyada** failures wale usernames: `username`, `day`, `failures`.', USERS + c`SELECT username, substr(at, 1, 10) AS day, COUNT(*) AS failures FROM login_attempts WHERE ok = 0 GROUP BY username, day HAVING COUNT(*) >= 3;`, USERS),
  task('Credential stuffing: IPs that tried **more than 2 different** usernames: `ip`, `accounts`.', 'Credential stuffing: jin IPs ne **2 se zyada alag** usernames aazmaaye: `ip`, `accounts`.', USERS + c`SELECT ip, COUNT(DISTINCT username) AS accounts FROM login_attempts GROUP BY ip HAVING COUNT(DISTINCT username) > 2;`, USERS),
  task('Suspicious success: a **successful** login whose **previous attempt for the same user failed** (LAG over username ordered by at): `username`, `at`, ordered by at.', 'Sandigdh safalta: aisa **safal** login jiski **usi user ki pichhli koshish fail** hui (username par at se ordered LAG): `username`, `at`, at se sorted.', USERS + c`SELECT username, at FROM (SELECT username, at, ok, LAG(ok) OVER (PARTITION BY username ORDER BY at) AS prev_ok FROM login_attempts) WHERE ok = 1 AND prev_ok = 0 ORDER BY at;`, USERS),
  task('**Last successful login** per user: `username`, `last_ok` (MAX of at where ok = 1), ordered by username.', 'Har user ka **aakhri safal login**: `username`, `last_ok` (ok = 1 wale at ka MAX), username se sorted.', USERS + c`SELECT username, MAX(at) AS last_ok FROM login_attempts WHERE ok = 1 GROUP BY username ORDER BY username;`, USERS),
  task('Lock accounts: add `locked INTEGER DEFAULT 0` to app_users and set it to 1 for users with **3+ total failures**; show locked `username`s.', 'Accounts lock karo: app_users mein `locked INTEGER DEFAULT 0` jodo aur **3+ kul failures** wale users ke liye 1 karo; locked `username`.', USERS + c`ALTER TABLE app_users ADD COLUMN locked INTEGER DEFAULT 0; UPDATE app_users SET locked = 1 WHERE username IN (SELECT username FROM login_attempts WHERE ok = 0 GROUP BY username HAVING COUNT(*) >= 3); SELECT username FROM app_users WHERE locked = 1;`, USERS),
  task('Create a view `v_users_public` with only `id`, `username`, `role` (no password, no email) and show the **support and admin** users from it ordered by id.', 'Sirf `id`, `username`, `role` wala view `v_users_public` banao (password nahi, email nahi) aur usse **support aur admin** users id se sorted.', USERS + c`CREATE VIEW v_users_public AS SELECT id, username, role FROM app_users; SELECT * FROM v_users_public WHERE role IN ('support', 'admin') ORDER BY id;`, USERS),
  task('Simulate a privilege table: create `grants(role TEXT, tbl TEXT, privilege TEXT)` with (\'app\',\'orders\',\'SELECT\'), (\'app\',\'orders\',\'INSERT\'), (\'analyst\',\'orders\',\'SELECT\'), (\'analyst\',\'app_users\',\'SELECT\'), (\'admin\',\'app_users\',\'DELETE\'); show the roles that can read **app_users**.', 'Privilege table ki nakal: (\'app\',\'orders\',\'SELECT\'), (\'app\',\'orders\',\'INSERT\'), (\'analyst\',\'orders\',\'SELECT\'), (\'analyst\',\'app_users\',\'SELECT\'), (\'admin\',\'app_users\',\'DELETE\') ke saath `grants(role TEXT, tbl TEXT, privilege TEXT)` banao; **app_users** padh sakne wale roles.', c`CREATE TABLE grants (role TEXT, tbl TEXT, privilege TEXT); INSERT INTO grants VALUES ('app', 'orders', 'SELECT'), ('app', 'orders', 'INSERT'), ('analyst', 'orders', 'SELECT'), ('analyst', 'app_users', 'SELECT'), ('admin', 'app_users', 'DELETE'); SELECT role FROM grants WHERE tbl = 'app_users' AND privilege = 'SELECT';`),
  task('With the same `grants`, show each role\'s privileges as one string `privs` (`group_concat(tbl || \':\' || privilege, \', \' ORDER BY tbl, privilege)`), ordered by role.', 'Wahi `grants` ke saath har role ke privileges ek string `privs` mein (`group_concat(tbl || \':\' || privilege, \', \' ORDER BY tbl, privilege)`), role se sorted.', c`CREATE TABLE grants (role TEXT, tbl TEXT, privilege TEXT); INSERT INTO grants VALUES ('app', 'orders', 'SELECT'), ('app', 'orders', 'INSERT'), ('analyst', 'orders', 'SELECT'), ('analyst', 'app_users', 'SELECT'), ('admin', 'app_users', 'DELETE'); SELECT role, group_concat(tbl || ':' || privilege, ', ' ORDER BY tbl, privilege) AS privs FROM grants GROUP BY role ORDER BY role;`),
  task('Safe dynamic sort: with `params` CTE `sort_by = \'stock\'`, list products `name`, `stock` sorted by the chosen column through a **CASE allow-list** (price / stock / else id), top 3.', 'Safe dynamic sort: `params` CTE `sort_by = \'stock\'` ke saath products `name`, `stock` chuni column se **CASE allow-list** (price / stock / warna id) dwara sorted, top 3.', c`WITH params AS (SELECT 'stock' AS sort_by) SELECT p.name, p.stock FROM products p, params ORDER BY CASE params.sort_by WHEN 'price' THEN p.price WHEN 'stock' THEN p.stock ELSE p.id END, p.id LIMIT 3;`),
  task('Insert a customer named **O\'Brien** from Shimla (escape the quote correctly) and show their `name`.', 'Shimla ke **O\'Brien** naam ke customer ko daalo (quote sahi escape karo) aur unka `name`.', c`INSERT INTO customers (name, city) VALUES ('O''Brien', 'Shimla'); SELECT name FROM customers WHERE city = 'Shimla';`),
  task('Find suspicious searches in a log: create `search_log(q TEXT)` with \'notebook\', "x\' OR \'1\'=\'1", \'pen --\', "a\' UNION SELECT 1 --", \'lamp\'; show the `q`s that contain a quote followed by OR or UNION, or end with `--` (REGEXP, case-insensitive).', 'Log mein sandigdh searches dhoondho: \'notebook\', "x\' OR \'1\'=\'1", \'pen --\', "a\' UNION SELECT 1 --", \'lamp\' ke saath `search_log(q TEXT)` banao; wo `q` jinme quote ke baad OR ya UNION ho, ya `--` par khatam hon (REGEXP, case-insensitive).', c`CREATE TABLE search_log (q TEXT); INSERT INTO search_log VALUES ('notebook'), ('x'' OR ''1''=''1'), ('pen --'), ('a'' UNION SELECT 1 --'), ('lamp'); SELECT q FROM search_log WHERE REGEXP_LIKE(q, '''\s*(or|union)\b|--\s*$', 'i') ORDER BY rowid;`),
  task('Data retention: delete login attempts **before 2026-05-02**, then show how many remain `n`.', 'Data retention: **2026-05-02 se pehle** ki login koshishein delete karo, phir kitni bachi `n`.', USERS + c`DELETE FROM login_attempts WHERE at < '2026-05-02'; SELECT COUNT(*) AS n FROM login_attempts;`, USERS),
);
