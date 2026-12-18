// SQL › Advanced › Database administration (MySQL server and SQLite). Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

export default lesson('mysql-admin', 'Database administration: servers, config, logs, backups, replication', 'Database administration: servers, config, logs, backups, replication',
  p(`Writing queries is half the job; the other half is keeping the database **running, fast, safe and recoverable**. In small teams the developer or data engineer does this; big companies have DBAs, SREs and managed cloud services (Amazon RDS/Aurora, Google Cloud SQL, Azure Database) that automate much of it.

This lesson covers running a **MySQL server** (install, Docker, the \`mysql\` client), **configuration** and **log files**, **storage engines**, **character sets and collations**, **backups and restores**, importing data, and **scaling**: replication, partitioning and sharding. Server commands are shown read-only; the practice uses SQLite's own admin tools (pragmas, integrity checks, schema versions, collations, attached backups), which teach the same ideas.`,
    `Queries likhna aadha kaam hai; baaki aadha database ko **chalta, tez, surakshit aur wapas laane layak** rakhna hai. Chhoti teams mein developer ya data engineer ye karta hai; badi companies mein DBAs, SREs aur managed cloud services (Amazon RDS/Aurora, Google Cloud SQL, Azure Database) hote hain jo iska bada hissa automate karte hain.

Ye lesson **MySQL server** chalana (install, Docker, \`mysql\` client), **configuration** aur **log files**, **storage engines**, **character sets aur collations**, **backups aur restores**, data import, aur **scaling**: replication, partitioning aur sharding sikhata hai. Server commands sirf padhne ke liye dikhaye gaye hain; practice SQLite ke apne admin tools (pragmas, integrity checks, schema versions, collations, attached backups) se hai, jo wahi ideas sikhate hain.`),

  h('Running a MySQL server', 'MySQL server chalana'),
  other('Install, Docker and the mysql client', 'Install, Docker aur mysql client', c`# Ubuntu
sudo apt install mysql-server
sudo systemctl status mysql
sudo mysql_secure_installation          # set root password, remove test db and anonymous users

# Docker (the quickest way for development)
docker run --name shopdb -e MYSQL_ROOT_PASSWORD=secret -p 3306:3306 -v mysqldata:/var/lib/mysql -d mysql:8.4

# Connect with the command-line client
mysql -h 127.0.0.1 -P 3306 -u root -p
mysql -u app -p shop < schema.sql      # run a script
mysql -u app -p -e "SELECT COUNT(*) FROM shop.orders"`),
  other('Server information', 'Server ki jaankari', c`SELECT VERSION(), @@hostname, @@port, @@datadir;
SHOW DATABASES;
SHOW VARIABLES LIKE 'max_connections';
SHOW GLOBAL STATUS LIKE 'Threads_connected';
SHOW PROCESSLIST;                        -- running queries; KILL <id> stops one
SHOW ENGINE INNODB STATUS\G              -- locks, deadlocks, buffer pool`),

  h('Configuration and logs', 'Configuration aur logs'),
  p(`MySQL reads settings from **\`my.cnf\`** (Linux, \`/etc/mysql/\`) or **\`my.ini\`** (Windows); many can also be changed live with \`SET GLOBAL\` (\`SET PERSIST\` survives restarts). Important ones: \`innodb_buffer_pool_size\` (RAM for caching data, often 50–70% of the server's memory), \`max_connections\`, \`character-set-server = utf8mb4\`, \`slow_query_log\` and \`long_query_time\`.

| Log | Records | Used for |
|---|---|---|
| **error log** | startup, shutdown, crashes, errors | "why won't the server start?" |
| **general log** | every statement received | short debugging sessions only (huge) |
| **slow query log** | queries slower than \`long_query_time\` | finding queries to optimise (with \`mysqldumpslow\` / pt-query-digest) |
| **binary log** | every change (row events) | replication and point-in-time recovery |

PostgreSQL has the same ideas in \`postgresql.conf\` (\`shared_buffers\`, \`log_min_duration_statement\`) and the WAL.`,
    `MySQL settings **\`my.cnf\`** (Linux, \`/etc/mysql/\`) ya **\`my.ini\`** (Windows) se padhta hai; kai \`SET GLOBAL\` se live bhi badal sakte hain (\`SET PERSIST\` restart ke baad bhi rehta hai). Zaroori wale: \`innodb_buffer_pool_size\` (data cache ke liye RAM, aksar server memory ka 50–70%), \`max_connections\`, \`character-set-server = utf8mb4\`, \`slow_query_log\` aur \`long_query_time\`.

| Log | Darj karta hai | Kisliye |
|---|---|---|
| **error log** | startup, shutdown, crashes, errors | "server start kyun nahi ho raha?" |
| **general log** | har mila statement | sirf chhote debugging sessions (bahut bada) |
| **slow query log** | \`long_query_time\` se dheemi queries | optimise karne layak queries dhoondhna (\`mysqldumpslow\` / pt-query-digest ke saath) |
| **binary log** | har badlaav (row events) | replication aur point-in-time recovery |

PostgreSQL mein yahi ideas \`postgresql.conf\` (\`shared_buffers\`, \`log_min_duration_statement\`) aur WAL mein hain.`),
  other('Turning on the slow query log', 'Slow query log chalu karna', c`SET GLOBAL slow_query_log = 'ON';
SET GLOBAL long_query_time = 1;          -- seconds
SET GLOBAL log_queries_not_using_indexes = 'ON';
SHOW VARIABLES LIKE 'slow_query_log_file';
-- then:  mysqldumpslow -s t /var/lib/mysql/host-slow.log | head`),

  h('Storage engines, character sets and collations', 'Storage engines, character sets aur collations'),
  p(`MySQL can store each table with a different **storage engine**. **InnoDB** (the default) has transactions, row-level locks, foreign keys and crash recovery: use it for everything. **MyISAM** (old) has none of these and locks whole tables; MEMORY keeps data in RAM only; ARCHIVE compresses rarely-read data.

A **character set** decides which characters can be stored: always use **\`utf8mb4\`** (full Unicode, including Hindi, Tamil and emoji; MySQL's old \`utf8\` can't store emoji). A **collation** decides how text is compared and sorted: case-insensitive (\`utf8mb4_0900_ai_ci\`: "ai" accent-insensitive, "ci" case-insensitive) or binary/case-sensitive (\`utf8mb4_bin\`). Collation is why \`'ravi' = 'RAVI'\` is true in MySQL but false in PostgreSQL and SQLite by default.

SQLite has three built-in collations: **BINARY** (default, case-sensitive), **NOCASE** (ASCII case-insensitive) and **RTRIM** (ignores trailing spaces), set on a column (\`name TEXT COLLATE NOCASE\`) or in an expression.`,
    `MySQL har table ko alag **storage engine** se rakh sakta hai. **InnoDB** (default) mein transactions, row-level locks, foreign keys aur crash recovery hain: sab ke liye ise use karo. **MyISAM** (purana) mein inme se kuch nahi aur poori table lock karta hai; MEMORY data sirf RAM mein rakhta hai; ARCHIVE kam padhe data ko compress karta hai.

**Character set** tay karta hai kaunse characters rakhe ja sakte hain: hamesha **\`utf8mb4\`** use karo (poora Unicode, Hindi, Tamil aur emoji samet; MySQL ka purana \`utf8\` emoji nahi rakh sakta). **Collation** tay karta hai text kaise compare aur sort ho: case-insensitive (\`utf8mb4_0900_ai_ci\`: "ai" accent-insensitive, "ci" case-insensitive) ya binary/case-sensitive (\`utf8mb4_bin\`). Collation hi wajah hai ki \`'ravi' = 'RAVI'\` MySQL mein sach hai lekin default PostgreSQL aur SQLite mein jhooth.

SQLite mein teen built-in collations hain: **BINARY** (default, case-sensitive), **NOCASE** (ASCII case-insensitive) aur **RTRIM** (peeche ke spaces ignore), column par (\`name TEXT COLLATE NOCASE\`) ya expression mein set.`),
  ex('Collations change comparisons and sorting', 'Collations comparison aur sorting badalte hain', c`SELECT 'ravi' = 'RAVI'                AS binary_equal,
       'ravi' = 'RAVI' COLLATE NOCASE AS nocase_equal,
       'ravi  ' = 'ravi' COLLATE RTRIM AS rtrim_equal,
       'b' < 'B'                      AS lower_b_sorts_first;`, 1,
    `- 0, 1, 1, 0: by default text is compared byte by byte (upper-case letters sort **before** lower-case). NOCASE folds A–Z to a–z; RTRIM ignores trailing spaces. A column declared \`COLLATE NOCASE\` makes \`WHERE email = ?\`, UNIQUE and ORDER BY all case-insensitive automatically.`,
    `- 0, 1, 1, 0: default mein text byte dar byte compare hota hai (bade akshar chhote se **pehle** sort hote hain). NOCASE A–Z ko a–z bana deta hai; RTRIM peeche ke spaces ignore karta hai. \`COLLATE NOCASE\` wala column \`WHERE email = ?\`, UNIQUE aur ORDER BY sabko apne aap case-insensitive bana deta hai.`),
  other('Engines and character sets in MySQL', 'MySQL mein engines aur character sets', c`SHOW ENGINES;
SELECT table_name, engine FROM information_schema.tables WHERE table_schema = 'shop';
ALTER TABLE old_logs ENGINE = InnoDB;

CREATE DATABASE shop CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
ALTER TABLE customers CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
SELECT * FROM users WHERE email = 'Ravi@Mail.com' COLLATE utf8mb4_bin;   -- force case-sensitive`),

  h('Backups, restores and imports', 'Backups, restores aur imports'),
  p(`A backup you have never restored is only a hope. Strategies:

- **Logical backups** (SQL text): \`mysqldump\` / \`pg_dump\`. Portable and readable, slow for very large databases.
- **Physical backups** (copy of data files): Percona XtraBackup, MySQL Enterprise Backup, \`pg_basebackup\`. Fast for big data.
- **Point-in-time recovery**: a full backup + the binary log/WAL lets you restore to "10:41:59, just before someone ran DELETE without WHERE".
- Follow **3-2-1**: 3 copies, on 2 kinds of storage, 1 off-site; encrypt them; test restores regularly.

SQLite: copy the file while nothing writes, or use \`VACUUM INTO 'backup.db'\`, the \`.backup\` command of the sqlite3 shell, or the backup API.`,
    `Jo backup kabhi restore nahi kiya wo sirf ek ummeed hai. Tareeke:

- **Logical backups** (SQL text): \`mysqldump\` / \`pg_dump\`. Kahin bhi le jao aur padh sako, bahut bade databases ke liye dheeme.
- **Physical backups** (data files ki copy): Percona XtraBackup, MySQL Enterprise Backup, \`pg_basebackup\`. Bade data ke liye tez.
- **Point-in-time recovery**: poora backup + binary log/WAL aapko "10:41:59, kisi ke bina WHERE DELETE chalane se theek pehle" tak restore karne deta hai.
- **3-2-1** maano: 3 copies, 2 tarah ke storage par, 1 bahar; unhe encrypt karo; niyamit restore test karo.

SQLite: jab kuch na likh raha ho tab file copy karo, ya \`VACUUM INTO 'backup.db'\`, sqlite3 shell ka \`.backup\` command, ya backup API use karo.`),
  other('mysqldump, restore and CSV import', 'mysqldump, restore aur CSV import', c`mysqldump -u root -p --single-transaction --routines --triggers shop > shop_2026-06-30.sql
mysqldump -u root -p shop orders customers > two_tables.sql
mysql -u root -p shop_restore < shop_2026-06-30.sql
mysqlbinlog --start-datetime="2026-06-30 09:00:00" --stop-datetime="2026-06-30 10:41:59" binlog.000042 | mysql -u root -p shop

-- CSV import (server-side file must be allowed by secure_file_priv)
LOAD DATA INFILE '/var/lib/mysql-files/customers.csv'
INTO TABLE customers
FIELDS TERMINATED BY ',' ENCLOSED BY '"'
LINES TERMINATED BY '\n'
IGNORE 1 LINES
(name, city, joined_on);

-- PostgreSQL:  pg_dump -Fc shop > shop.dump   pg_restore -d shop_restore shop.dump
--              \copy customers(name, city) FROM 'customers.csv' WITH (FORMAT csv, HEADER)
-- SQLite shell: .mode csv   .import customers.csv customers   .backup backup.db`),
  ex('A backup copy inside an attached database', 'Attached database ke andar backup copy', c`ATTACH DATABASE ':memory:' AS backup;
CREATE TABLE backup.orders AS SELECT * FROM main.orders;

DELETE FROM main.orders;                                   -- disaster!

INSERT INTO main.orders SELECT * FROM backup.orders;       -- restore
SELECT COUNT(*) AS restored FROM main.orders;`, 1,
    `- The copy is taken first, the "accident" deletes every order, and the restore puts all **12** back. In real life the backup lives in a different file/server; here it's an in-memory database so you can try it safely.`,
    `- Pehle copy li jaati hai, "hadsa" har order delete karta hai, aur restore saare **12** wapas laata hai. Asli zindagi mein backup alag file/server par rehta hai; yahan in-memory database hai taaki aap safely aazma sako.`),

  h('Health checks and migrations in SQLite', 'SQLite mein health checks aur migrations'),
  ex('Integrity, size and version pragmas', 'Integrity, size aur version pragmas', c`SELECT (SELECT integrity_check FROM pragma_integrity_check) AS integrity,
       (SELECT page_size FROM pragma_page_size)             AS page_size,
       (SELECT page_count FROM pragma_page_count)           AS pages,
       (SELECT page_size FROM pragma_page_size) * (SELECT page_count FROM pragma_page_count) AS bytes,
       sqlite_version()                                     AS version;`, 1,
    `- \`integrity_check\` returns 'ok' when the file has no corruption (run it after crashes or disk problems). Database size = page size × page count. These are the first commands to run on a misbehaving SQLite file.`,
    `- \`integrity_check\` file mein corruption na ho to 'ok' lautata hai (crash ya disk problem ke baad chalao). Database size = page size × page count. Gadbad SQLite file par sabse pehle yahi commands chalao.`),
  ex('Schema versions for migrations', 'Migrations ke liye schema versions', c`PRAGMA user_version;                 -- 0: a brand-new schema

-- migration 1
ALTER TABLE customers ADD COLUMN phone TEXT;
PRAGMA user_version = 1;

-- migration 2
CREATE INDEX idx_customers_city ON customers (city);
PRAGMA user_version = 2;

SELECT user_version FROM pragma_user_version;`, 1,
    `- \`user_version\` is a free integer stored in the database file header. Apps (Android's Room, many Python tools) read it at startup and apply only the migrations above that number. Server databases keep the same information in a table like \`schema_migrations\` (Rails, Flyway).`,
    `- \`user_version\` database file header mein rakha ek khaali integer hai. Apps (Android ka Room, kai Python tools) startup par ise padhti hain aur sirf us number ke upar ke migrations lagati hain. Server databases yahi jaankari \`schema_migrations\` jaisi table mein rakhte hain (Rails, Flyway).`),

  h('Scaling and high availability', 'Scaling aur high availability'),
  p(`- **Vertical scaling**: a bigger server (more RAM for the buffer pool, faster NVMe disks). Simple, has a ceiling.
- **Replication**: the **source** (primary) writes every change to its binary log; **replicas** copy and replay it. Reads (reports, dashboards) go to replicas, writes to the source. Asynchronous replicas can lag a few seconds behind ("replication lag"); semi-synchronous waits for at least one replica. If the source dies, a replica is **promoted** (failover).
- **Clustering**: MySQL InnoDB Cluster / Group Replication, Galera, PostgreSQL with Patroni: several nodes agree on every commit for automatic failover.
- **Partitioning**: one big table split into parts by a key (e.g. one partition per month); queries for one month read one partition and old months are dropped instantly (\`ALTER TABLE … DROP PARTITION\`).
- **Sharding**: different customers' data on different servers (by customer_id hash or region). Needed at very large scale (Vitess, Citus); makes cross-shard joins hard.
- **Caching** (Redis) and **connection pooling** (ProxySQL, PgBouncer) reduce load before any of this.`,
    `- **Vertical scaling**: bada server (buffer pool ke liye zyada RAM, tez NVMe disks). Saral, lekin chhat hai.
- **Replication**: **source** (primary) har badlaav apne binary log mein likhta hai; **replicas** use copy karke dobara chalate hain. Reads (reports, dashboards) replicas par, writes source par. Asynchronous replicas kuch second peeche reh sakte hain ("replication lag"); semi-synchronous kam se kam ek replica ka intezaar karta hai. Source mar jaaye to ek replica **promote** hota hai (failover).
- **Clustering**: MySQL InnoDB Cluster / Group Replication, Galera, Patroni ke saath PostgreSQL: kai nodes har commit par sahmat hote hain, apne aap failover ke liye.
- **Partitioning**: ek badi table ek key se hisson mein bati (jaise har mahine ka ek partition); ek mahine ki queries ek partition padhti hain aur purane mahine turant drop hote hain (\`ALTER TABLE … DROP PARTITION\`).
- **Sharding**: alag customers ka data alag servers par (customer_id hash ya region se). Bahut bade scale par zaroori (Vitess, Citus); cross-shard joins mushkil banata hai.
- **Caching** (Redis) aur **connection pooling** (ProxySQL, PgBouncer) inme se kuch bhi karne se pehle load kam karte hain.`),
  other('Replication and partitioning in MySQL', 'MySQL mein replication aur partitioning', c`-- on a replica (MySQL 8.0.23+ syntax)
CHANGE REPLICATION SOURCE TO SOURCE_HOST = '10.0.0.10', SOURCE_USER = 'repl', SOURCE_PASSWORD = '…', SOURCE_AUTO_POSITION = 1;
START REPLICA;
SHOW REPLICA STATUS\G          -- Seconds_Behind_Source = lag

-- range partitioning by year
CREATE TABLE sales_hist (
  id BIGINT, sale_date DATE, amount DECIMAL(10,2),
  PRIMARY KEY (id, sale_date)
) PARTITION BY RANGE (YEAR(sale_date)) (
  PARTITION p2024 VALUES LESS THAN (2025),
  PARTITION p2025 VALUES LESS THAN (2026),
  PARTITION p2026 VALUES LESS THAN (2027),
  PARTITION pmax  VALUES LESS THAN MAXVALUE
);
ALTER TABLE sales_hist DROP PARTITION p2024;   -- delete a whole year instantly`),
  ex('Partitioning by hand: tables per quarter behind a view', 'Haath se partitioning: view ke peeche har quarter ki table', c`CREATE TABLE sales_q1 AS SELECT * FROM sales WHERE sale_date <  '2026-04-01';
CREATE TABLE sales_q2 AS SELECT * FROM sales WHERE sale_date >= '2026-04-01';

CREATE VIEW sales_all AS
SELECT 'Q1' AS part, * FROM sales_q1
UNION ALL
SELECT 'Q2', * FROM sales_q2;

SELECT part, COUNT(*) AS sales, SUM(amount) AS revenue FROM sales_all GROUP BY part ORDER BY part;`, 2,
    `- Each quarter lives in its own table; the view glues them together for queries. Dropping a whole old quarter is a \`DROP TABLE\`, not a slow DELETE of millions of rows. Built-in partitioning (MySQL, PostgreSQL) does the same automatically and routes queries to the right part.`,
    `- Har quarter apni table mein; view queries ke liye unhe jodta hai. Poora purana quarter hatana ek \`DROP TABLE\` hai, lakhon rows ka dheema DELETE nahi. Built-in partitioning (MySQL, PostgreSQL) yahi apne aap karta hai aur queries ko sahi hisse tak bhejta hai.`),

  quiz(
    mcq('Which MySQL log is used for replication and point-in-time recovery?', 'Replication aur point-in-time recovery ke liye MySQL ka kaunsa log?', ['binary log', 'error log', 'general log', 'slow query log'], 0, 'It records every change.', 'Har badlaav darj karta hai.'),
    mcq('Which storage engine should new MySQL tables use?', 'Nayi MySQL tables kaunsa storage engine use karein?', ['InnoDB', 'MyISAM', 'MEMORY', 'CSV'], 0, 'Transactions, row locks, foreign keys, crash recovery.', 'Transactions, row locks, foreign keys, crash recovery.'),
    mcq('Which character set stores Hindi text and emoji in MySQL?', 'MySQL mein Hindi text aur emoji kaunsa character set rakhta hai?', ['utf8mb4', 'utf8 (utf8mb3)', 'latin1', 'ascii'], 0, 'Old utf8 stores at most 3 bytes per character.', 'Purana utf8 har character ke max 3 bytes rakhta hai.'),
    mcq('Replicas are mainly used to…', 'Replicas mukhya roop se kisliye?', [['Serve reads and take over if the source fails', 'Reads sambhalna aur source fail ho to jagah lena'], ['Speed up writes', 'Writes tez karna'], ['Replace backups', 'Backups ki jagah lena']], 0, 'A replica copies mistakes too: it is not a backup.', 'Replica galtiyan bhi copy karta hai: backup nahi hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT 'Delhi' = 'DELHI' COLLATE NOCASE;", 1, 'NOCASE ignores ASCII case.', 'NOCASE ASCII case ignore karta hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', "PRAGMA user_version = 5; SELECT user_version FROM pragma_user_version;", 5, 'Stored in the file header.', 'File header mein rakha.'),
    valq('What does this return?', 'Ye kya lautata hai?', "SELECT integrity_check FROM pragma_integrity_check;", 'ok', 'No corruption.', 'Koi corruption nahi.'),
    mcq('The 3-2-1 backup rule means…', '3-2-1 backup niyam ka matlab…', [['3 copies, 2 kinds of storage, 1 off-site', '3 copies, 2 tarah ke storage, 1 bahar'], ['Back up 3 times a day', 'Din mein 3 baar backup'], ['3 databases, 2 servers, 1 cloud', '3 databases, 2 servers, 1 cloud']], 0, 'And test restores.', 'Aur restore test karo.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('Show the result of SQLite\'s **integrity check** as `integrity`.', 'SQLite ke **integrity check** ka result `integrity` ki tarah.', c`SELECT integrity_check AS integrity FROM pragma_integrity_check;`, c`SELECT `),
  task('Show the database size in bytes `bytes` (page_size × page_count).', 'Database ka size bytes mein `bytes` (page_size × page_count).', c`SELECT (SELECT page_size FROM pragma_page_size) * (SELECT page_count FROM pragma_page_count) AS bytes;`),
  task('Show the SQLite version `version` and the database **encoding** `encoding` in one row.', 'Ek row mein SQLite version `version` aur database **encoding** `encoding`.', c`SELECT sqlite_version() AS version, (SELECT encoding FROM pragma_encoding) AS encoding;`),
  task('List the available **collations** (`name`) ordered by name.', 'Uplabdh **collations** (`name`) name se sorted.', c`SELECT name FROM pragma_collation_list ORDER BY name;`),
  task('Find customers in the city **\'delhi\'** typed in lower case, using **COLLATE NOCASE**: `name`.', 'Chhote aksharon mein likhi city **\'delhi\'** ke customers **COLLATE NOCASE** se: `name`.', c`SELECT name FROM customers WHERE city = 'delhi' COLLATE NOCASE;`),
  task('Create `users2(email TEXT UNIQUE COLLATE NOCASE)`, `INSERT OR IGNORE` \'A@x.com\', \'a@X.com\', \'b@x.com\', and show the row count `n` (case-insensitive uniqueness).', '`users2(email TEXT UNIQUE COLLATE NOCASE)` banao, \'A@x.com\', \'a@X.com\', \'b@x.com\' `INSERT OR IGNORE` karo, aur rows ki ginti `n` (case-insensitive uniqueness).', c`CREATE TABLE users2 (email TEXT UNIQUE COLLATE NOCASE); INSERT OR IGNORE INTO users2 VALUES ('A@x.com'), ('a@X.com'), ('b@x.com'); SELECT COUNT(*) AS n FROM users2;`),
  task('Sort contact names **case-insensitively** after trimming: `trim(full_name) AS name` ordered by `name COLLATE NOCASE`, ties by id.', 'Trim ke baad contact naam **case-insensitive** sort karo: `trim(full_name) AS name`, `name COLLATE NOCASE` se, barabari mein id.', c`SELECT trim(full_name) AS name FROM contacts ORDER BY name COLLATE NOCASE, id;`),
  task('Migrations: read `user_version` (0), add column `notes TEXT` to products, set `user_version = 1`, then show it as `version`.', 'Migrations: `user_version` padho (0), products mein `notes TEXT` column jodo, `user_version = 1` karo, phir use `version` ki tarah dikhao.', c`PRAGMA user_version; ALTER TABLE products ADD COLUMN notes TEXT; PRAGMA user_version = 1; SELECT user_version AS version FROM pragma_user_version;`),
  task('A migrations table like Rails/Flyway: create `schema_migrations(version INTEGER PRIMARY KEY, applied_on TEXT)`, record versions 1 (\'2026-06-01\') and 2 (\'2026-06-15\'), and show the **latest** applied version `current`.', 'Rails/Flyway jaisi migrations table: `schema_migrations(version INTEGER PRIMARY KEY, applied_on TEXT)` banao, versions 1 (\'2026-06-01\') aur 2 (\'2026-06-15\') darj karo, aur **sabse naya** laga version `current`.', c`CREATE TABLE schema_migrations (version INTEGER PRIMARY KEY, applied_on TEXT); INSERT INTO schema_migrations VALUES (1, '2026-06-01'), (2, '2026-06-15'); SELECT MAX(version) AS current FROM schema_migrations;`),
  task('Backup and restore: attach `:memory:` as `bk`, copy **customers** there, delete all customers in main, restore from the backup, and show the count `n`.', 'Backup aur restore: `:memory:` ko `bk` ki tarah attach karo, **customers** wahan copy karo, main ke saare customers delete karo, backup se restore karo, aur ginti `n`.', c`ATTACH DATABASE ':memory:' AS bk; CREATE TABLE bk.customers AS SELECT * FROM main.customers; DELETE FROM main.customers; INSERT INTO main.customers SELECT * FROM bk.customers; SELECT COUNT(*) AS n FROM main.customers;`),
  task('Point-in-time style restore: back up **payments**, then an "accident" sets every amount to 0; restore only the `amount` column from the backup with `UPDATE … FROM`, and show the total `total`.', 'Point-in-time jaisa restore: **payments** ka backup lo, phir "hadsa" har amount 0 kar deta hai; `UPDATE … FROM` se backup se sirf `amount` column wapas lao, aur total `total`.', c`CREATE TABLE payments_bk AS SELECT * FROM payments; UPDATE payments SET amount = 0; UPDATE payments SET amount = b.amount FROM payments_bk b WHERE b.id = payments.id; SELECT SUM(amount) AS total FROM payments;`),
  task('"Import a CSV": create `staging(name TEXT, city TEXT)` with rows (\' Tara \', \'goa\') and (\'Yash\', \'PUNE \'), then insert them **cleaned** (trimmed, city in proper case) into customers and show the new customers\' `name`, `city` (id > 6).', '"CSV import": (\' Tara \', \'goa\') aur (\'Yash\', \'PUNE \') rows ke saath `staging(name TEXT, city TEXT)` banao, phir unhe **saaf karke** (trim, city proper case) customers mein daalo aur naye customers ka `name`, `city` (id > 6).', c`CREATE TABLE staging (name TEXT, city TEXT); INSERT INTO staging VALUES (' Tara ', 'goa'), ('Yash', 'PUNE '); INSERT INTO customers (name, city) SELECT trim(name), proper(lower(trim(city))) FROM staging; SELECT name, city FROM customers WHERE id > 6 ORDER BY id;`),
  task('Partition by hand: create `logins_early` (before 2026-03-04) and `logins_late` (from 2026-03-04) from logins, a view `logins_all` with a `part` column, and show logins per part `part`, `n` ordered by part.', 'Haath se partition: logins se `logins_early` (2026-03-04 se pehle) aur `logins_late` (2026-03-04 se) banao, `part` column wala view `logins_all`, aur har part ke logins `part`, `n` part se sorted.', c`CREATE TABLE logins_early AS SELECT * FROM logins WHERE login_date < '2026-03-04'; CREATE TABLE logins_late AS SELECT * FROM logins WHERE login_date >= '2026-03-04'; CREATE VIEW logins_all AS SELECT 'early' AS part, * FROM logins_early UNION ALL SELECT 'late', * FROM logins_late; SELECT part, COUNT(*) AS n FROM logins_all GROUP BY part ORDER BY part;`),
  task('Drop an old partition: from the same setup, `DROP TABLE logins_early`, recreate the view with only the late part, and show the total rows `n` in `logins_all`.', 'Purana partition hatao: wahi setup, `DROP TABLE logins_early`, view sirf late part ke saath dobara banao, aur `logins_all` ki kul rows `n`.', c`CREATE TABLE logins_early AS SELECT * FROM logins WHERE login_date < '2026-03-04'; CREATE TABLE logins_late AS SELECT * FROM logins WHERE login_date >= '2026-03-04'; DROP TABLE logins_early; CREATE VIEW logins_all AS SELECT 'late' AS part, * FROM logins_late; SELECT COUNT(*) AS n FROM logins_all;`),
  task('"Shard" customers by `id % 2` into `customers_s0` and `customers_s1`, then show the row count of each shard as `s0`, `s1`.', 'Customers ko `id % 2` se `customers_s0` aur `customers_s1` mein "shard" karo, phir har shard ki rows `s0`, `s1` ki tarah.', c`CREATE TABLE customers_s0 AS SELECT * FROM customers WHERE id % 2 = 0; CREATE TABLE customers_s1 AS SELECT * FROM customers WHERE id % 2 = 1; SELECT (SELECT COUNT(*) FROM customers_s0) AS s0, (SELECT COUNT(*) FROM customers_s1) AS s1;`),
  task('Simulate a slow-query log: create `query_log(sql_text TEXT, ms INTEGER)` with (\'SELECT * FROM orders\', 1200), (\'SELECT 1\', 2), (\'SELECT * FROM sales WHERE rep = ?\', 850), (\'UPDATE products SET stock = 1\', 3100); show queries slower than **1000 ms**, slowest first: `sql_text`, `ms`.', 'Slow-query log ki nakal: (\'SELECT * FROM orders\', 1200), (\'SELECT 1\', 2), (\'SELECT * FROM sales WHERE rep = ?\', 850), (\'UPDATE products SET stock = 1\', 3100) ke saath `query_log(sql_text TEXT, ms INTEGER)` banao; **1000 ms** se dheemi queries, sabse dheemi pehle: `sql_text`, `ms`.', c`CREATE TABLE query_log (sql_text TEXT, ms INTEGER); INSERT INTO query_log VALUES ('SELECT * FROM orders', 1200), ('SELECT 1', 2), ('SELECT * FROM sales WHERE rep = ?', 850), ('UPDATE products SET stock = 1', 3100); SELECT sql_text, ms FROM query_log WHERE ms > 1000 ORDER BY ms DESC;`),
  task('From the same log, the **p50 (median)** query time `p50` and the **total** time `total_ms` (use `median()`).', 'Usi log se query time ka **p50 (median)** `p50` aur **kul** time `total_ms` (`median()` use karo).', c`CREATE TABLE query_log (sql_text TEXT, ms INTEGER); INSERT INTO query_log VALUES ('SELECT * FROM orders', 1200), ('SELECT 1', 2), ('SELECT * FROM sales WHERE rep = ?', 850), ('UPDATE products SET stock = 1', 3100); SELECT median(ms) AS p50, SUM(ms) AS total_ms FROM query_log;`),
  task('Run `ANALYZE` and show the statistics row for the **departments** unique index from `sqlite_stat1`: `idx`, `stat`.', '`ANALYZE` chalao aur `sqlite_stat1` se **departments** ke unique index ki statistics row: `idx`, `stat`.', c`ANALYZE; SELECT idx, stat FROM sqlite_stat1 WHERE tbl = 'departments';`),
  task('Show the current **journal mode** `journal_mode` and whether **foreign keys** are enforced `foreign_keys` in one row.', 'Ek row mein abhi ka **journal mode** `journal_mode` aur **foreign keys** laagu hain ya nahi `foreign_keys`.', c`SELECT (SELECT journal_mode FROM pragma_journal_mode) AS journal_mode, (SELECT foreign_keys FROM pragma_foreign_keys) AS foreign_keys;`),
  task('Capacity report: each table\'s **row count** for customers, orders, payments and sales as `tbl`, `n` (UNION ALL of counts), ordered by n DESC.', 'Capacity report: customers, orders, payments aur sales ki **rows ki ginti** `tbl`, `n` (counts ka UNION ALL), n DESC se sorted.', c`SELECT 'customers' AS tbl, COUNT(*) AS n FROM customers UNION ALL SELECT 'orders', COUNT(*) FROM orders UNION ALL SELECT 'payments', COUNT(*) FROM payments UNION ALL SELECT 'sales', COUNT(*) FROM sales ORDER BY n DESC;`),
);
