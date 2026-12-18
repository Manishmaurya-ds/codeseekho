// SQL › Advanced › JSON (and XML) inside the database. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, other, quiz, mcq, rowsq, valq, task, lesson } from '../kit.js';

const EVENTS = c`CREATE TABLE events (id INTEGER PRIMARY KEY, user_id INTEGER, payload TEXT);
INSERT INTO events (user_id, payload) VALUES
  (1, '{"type":"click","page":"/home","device":{"os":"android","version":14},"tags":["promo","new"]}'),
  (2, '{"type":"purchase","page":"/cart","amount":1499,"device":{"os":"ios","version":17},"tags":["sale"]}'),
  (1, '{"type":"purchase","page":"/cart","amount":299,"device":{"os":"android","version":13},"tags":[]}'),
  (3, '{"type":"click","page":"/sql","device":{"os":"windows"},"tags":["course","sql"]}'),
  (2, '{"type":"signup","page":"/join","device":{"os":"ios","version":16}}');
`;

export default lesson('json-xml', 'JSON (and XML) inside the database', 'Database ke andar JSON (aur XML)',
  p(`APIs, mobile apps, web analytics and AI tools all speak **JSON**. Often the data arrives with a shape that changes (one event has \`amount\`, another has \`device.version\`, a third has a list of \`tags\`), and making a column for every possible key is impractical. Modern databases let you **store JSON in a column and query inside it with SQL**: SQLite's JSON functions, MySQL's \`JSON\` type, PostgreSQL's \`JSONB\`, and the same ideas in BigQuery and Snowflake.

This lesson covers extracting values (\`json_extract\`, \`->\`, \`->>\`), paths into nested objects and arrays, checking types and validity, turning arrays into rows (\`json_each\`, \`json_tree\`), building JSON from rows (\`json_object\`, \`json_array\`, \`json_group_array\`), modifying JSON (\`json_set\` and friends), indexing JSON, and a short look at XML. The practice uses an \`events\` table of app analytics events created at the start of each query.`,
    `APIs, mobile apps, web analytics aur AI tools sab **JSON** bolte hain. Aksar data aisi shakal mein aata hai jo badalti rehti hai (ek event mein \`amount\` hai, doosre mein \`device.version\`, teesre mein \`tags\` ki list), aur har sambhav key ke liye column banana vyavahaarik nahi. Aadhunik databases **JSON ko column mein rakh kar SQL se uske andar query** karne dete hain: SQLite ke JSON functions, MySQL ka \`JSON\` type, PostgreSQL ka \`JSONB\`, aur BigQuery aur Snowflake mein yahi ideas.

Ye lesson values nikaalna (\`json_extract\`, \`->\`, \`->>\`), nested objects aur arrays mein paths, types aur validity check karna, arrays ko rows banana (\`json_each\`, \`json_tree\`), rows se JSON banana (\`json_object\`, \`json_array\`, \`json_group_array\`), JSON badalna (\`json_set\` aur saathi), JSON par index, aur XML par ek nazar sikhata hai. Practice ek \`events\` table use karti hai (app analytics events) jo har query ke shuru mein banti hai.`),

  h('Paths and extracting values', 'Paths aur values nikaalna'),
  p(`A **JSON path** starts at \`$\` (the whole document): \`$.type\`, \`$.device.os\` (nested), \`$.tags[0]\` (first array element), \`$.tags[#-1]\` (last element in SQLite).

| Expression | Returns | Example result |
|---|---|---|
| \`json_extract(doc, '$.device.os')\` | an SQL value (text/number) | \`android\` |
| \`doc ->> '$.device.os'\` or \`doc ->> 'type'\` | an SQL value (same as json_extract for scalars) | \`android\` |
| \`doc -> '$.device'\` | JSON text | \`{"os":"android","version":14}\` |

A missing key gives **NULL**, never an error, which is perfect for data where keys are optional. The \`->\` and \`->>\` operators work the same way in MySQL and PostgreSQL (PostgreSQL uses key names: \`payload->'device'->>'os'\`).`,
    `**JSON path** \`$\` (poora document) se shuru hota hai: \`$.type\`, \`$.device.os\` (nested), \`$.tags[0]\` (array ka pehla element), \`$.tags[#-1]\` (SQLite mein aakhri element).

| Expression | Lautata hai | Example result |
|---|---|---|
| \`json_extract(doc, '$.device.os')\` | SQL value (text/number) | \`android\` |
| \`doc ->> '$.device.os'\` ya \`doc ->> 'type'\` | SQL value (scalars ke liye json_extract jaisa) | \`android\` |
| \`doc -> '$.device'\` | JSON text | \`{"os":"android","version":14}\` |

Gayab key **NULL** deti hai, kabhi error nahi, jo optional keys wale data ke liye perfect hai. \`->\` aur \`->>\` operators MySQL aur PostgreSQL mein bhi aise hi chalte hain (PostgreSQL key naam use karta hai: \`payload->'device'->>'os'\`).`),
  ex('Reading fields from JSON', 'JSON se fields padhna', EVENTS + c`
SELECT id,
       payload ->> 'type'              AS event_type,
       payload ->> '$.device.os'        AS os,
       json_extract(payload, '$.amount') AS amount,
       payload -> '$.device'            AS device_json
FROM events
ORDER BY id;`, 5,
    `- \`->> 'type'\` is shorthand for the path \`$.type\`. \`$.device.os\` goes one level deeper.
- \`amount\` exists only on the two purchases (1499 and 299); the others get NULL.
- \`->\` keeps the nested object as JSON text, ready to pass to another JSON function.`,
    `- \`->> 'type'\` path \`$.type\` ka chhota roop hai. \`$.device.os\` ek level andar jaata hai.
- \`amount\` sirf do purchases par hai (1499 aur 299); baaki ko NULL.
- \`->\` nested object ko JSON text rakhta hai, doosre JSON function ko dene layak.`),
  ex('Filtering, grouping and summing on JSON fields', 'JSON fields par filter, group aur sum', EVENTS + c`
SELECT payload ->> '$.device.os' AS os,
       COUNT(*) AS events,
       SUM(payload ->> 'amount') AS revenue
FROM events
GROUP BY os
ORDER BY events DESC, os;`, 3,
    `- Once extracted, JSON values behave like normal columns: android 2 events (299 revenue), ios 2 events (1499), windows 1 (no purchases, so NULL). This is exactly how product analysts slice raw event logs.`,
    `- Nikalne ke baad JSON values normal columns jaisi chalti hain: android 2 events (299 revenue), ios 2 events (1499), windows 1 (koi purchase nahi, isliye NULL). Product analysts raw event logs aise hi kaatte hain.`),
  ex('Arrays: length, element, type and validity', 'Arrays: length, element, type aur validity', EVENTS + c`
SELECT id,
       json_array_length(payload, '$.tags') AS n_tags,
       payload -> '$.tags' ->> 0            AS first_tag,
       json_type(payload, '$.amount')       AS amount_type,
       json_valid(payload)                  AS is_valid
FROM events
ORDER BY id;`, 5,
    `- \`json_array_length\`: 2, 1, 0, 2, and NULL for event 5 which has no \`tags\` key at all (different from an empty array!).
- \`-> '$.tags' ->> 0\` chains: get the array, then its element 0.
- \`json_type\` tells integer / real / text / object / array / null (or NULL when the key is missing). \`json_valid\` returns 1 for well-formed JSON: use it to find broken rows before loading.`,
    `- \`json_array_length\`: 2, 1, 0, 2, aur event 5 ke liye NULL jisme \`tags\` key hi nahi (khaali array se alag!).
- \`-> '$.tags' ->> 0\` jodta hai: array lo, phir uska element 0.
- \`json_type\` batata hai integer / real / text / object / array / null (key na ho to NULL). \`json_valid\` sahi JSON ke liye 1 lautata hai: load karne se pehle tooti rows dhoondhne ke liye use karo.`),

  h('Turning JSON into rows: json_each and json_tree', 'JSON ko rows banana: json_each aur json_tree'),
  ex('One row per tag', 'Har tag ki ek row', EVENTS + c`
SELECT e.id, e.user_id, t.value AS tag
FROM events e, json_each(e.payload, '$.tags') AS t
ORDER BY e.id, t.key;`, 5,
    `- \`json_each(doc, path)\` is a **table-valued function**: it returns one row per array element (or object key) with columns \`key\`, \`value\`, \`type\`… Joining it to events "explodes" the tags: 5 rows. Events with no or empty tags simply produce no rows.
- This is the same as \`UNNEST\` in PostgreSQL/BigQuery and \`JSON_TABLE\` in MySQL.`,
    `- \`json_each(doc, path)\` **table-valued function** hai: har array element (ya object key) ki ek row \`key\`, \`value\`, \`type\`… columns ke saath. Events se jodne par tags "phat" jaate hain: 5 rows. Bina ya khaali tags wale events koi row nahi dete.
- Ye PostgreSQL/BigQuery ke \`UNNEST\` aur MySQL ke \`JSON_TABLE\` jaisa hai.`),
  ex('Every leaf of a document', 'Document ki har patti', EVENTS + c`
SELECT fullkey, value
FROM json_tree((SELECT payload FROM events WHERE id = 1))
WHERE type NOT IN ('object', 'array');`, 6,
    `- \`json_tree\` walks the whole document recursively. Keeping only the leaves gives every path and value: $.type, $.page, $.device.os, $.device.version, $.tags[0], $.tags[1]. Handy to discover what keys a messy JSON source really contains.`,
    `- \`json_tree\` poore document par recursively chalta hai. Sirf pattiyan rakhne se har path aur value milti hai: $.type, $.page, $.device.os, $.device.version, $.tags[0], $.tags[1]. Ganda JSON source asal mein kaunsi keys rakhta hai, ye jaanne ke liye kaam ka.`),

  h('Building JSON from rows', 'Rows se JSON banana'),
  ex('json_object, json_array and the aggregates', 'json_object, json_array aur aggregates', c`SELECT c.name,
       json_object('city', c.city, 'orders', COUNT(o.id)) AS info,
       json_group_array(o.product_id ORDER BY o.id)          AS products
FROM customers c
JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name, c.city
ORDER BY c.id;`, 6,
    `- \`json_object(key, value, …)\` builds an object per row; \`json_group_array(x ORDER BY …)\` collects a group into a JSON array (like GROUP_CONCAT, but a real array). Ravi gets \`{"city":"Delhi","orders":3}\` and \`[1,3,8]\`.
- APIs often return query results as JSON built exactly like this, straight from the database. (\`json_group_object(k, v)\` builds one object from many rows.)`,
    `- \`json_object(key, value, …)\` har row ka object banata hai; \`json_group_array(x ORDER BY …)\` ek group ko JSON array mein jamaa karta hai (GROUP_CONCAT jaisa, lekin asli array). Ravi ko \`{"city":"Delhi","orders":3}\` aur \`[1,3,8]\` milta hai.
- APIs aksar query results aise hi bane JSON ki tarah lautati hain, seedha database se. (\`json_group_object(k, v)\` bahut rows se ek object banata hai.)`),

  h('Changing JSON', 'JSON badalna'),
  p(`| Function | Does | Example → result |
|---|---|---|
| \`json_set(doc, path, v)\` | insert or replace | \`json_set('{"a":1}', '$.b', 2)\` → \`{"a":1,"b":2}\` |
| \`json_insert(doc, path, v)\` | only if missing | \`json_insert('{"a":1}', '$.a', 5)\` → \`{"a":1}\` |
| \`json_replace(doc, path, v)\` | only if present | \`json_replace('{"a":1}', '$.a', 5)\` → \`{"a":5}\` |
| \`json_remove(doc, path)\` | delete a key | \`json_remove('{"a":1,"b":2}', '$.a')\` → \`{"b":2}\` |
| \`json_patch(doc, patch)\` | merge (null deletes) | \`json_patch('{"a":1,"b":2}', '{"b":null,"c":3}')\` → \`{"a":1,"c":3}\` |

Use them inside UPDATE: \`UPDATE events SET payload = json_set(payload, '$.reviewed', 1) WHERE …\`. To store a JSON array or object as a value (not as a string), wrap it: \`json_set(doc, '$.tags', json('["a"]'))\`.`,
    `| Function | Karta hai | Example → result |
|---|---|---|
| \`json_set(doc, path, v)\` | daalo ya badlo | \`json_set('{"a":1}', '$.b', 2)\` → \`{"a":1,"b":2}\` |
| \`json_insert(doc, path, v)\` | sirf na ho to | \`json_insert('{"a":1}', '$.a', 5)\` → \`{"a":1}\` |
| \`json_replace(doc, path, v)\` | sirf ho to | \`json_replace('{"a":1}', '$.a', 5)\` → \`{"a":5}\` |
| \`json_remove(doc, path)\` | key hatao | \`json_remove('{"a":1,"b":2}', '$.a')\` → \`{"b":2}\` |
| \`json_patch(doc, patch)\` | milao (null hatata hai) | \`json_patch('{"a":1,"b":2}', '{"b":null,"c":3}')\` → \`{"a":1,"c":3}\` |

Inhe UPDATE ke andar use karo: \`UPDATE events SET payload = json_set(payload, '$.reviewed', 1) WHERE …\`. JSON array ya object ko value ki tarah rakhne ke liye (string ki tarah nahi) lapeto: \`json_set(doc, '$.tags', json('["a"]'))\`.`),
  ex('Updating inside JSON documents', 'JSON documents ke andar update', EVENTS + c`
UPDATE events
SET payload = json_set(payload, '$.currency', 'INR', '$.amount', payload ->> 'amount' * 100)
WHERE payload ->> 'type' = 'purchase';

SELECT id, payload ->> 'amount' AS amount_paise, payload ->> 'currency' AS currency
FROM events WHERE payload ->> 'type' = 'purchase' ORDER BY id;`, 2,
    `- One \`json_set\` can set several paths: it adds \`currency\` and converts \`amount\` to paise (1499 → 149900, 299 → 29900) only on purchase events. The rest of each document is untouched.`,
    `- Ek \`json_set\` kai paths set kar sakta hai: wo sirf purchase events par \`currency\` jodta hai aur \`amount\` ko paise mein badalta hai (1499 → 149900, 299 → 29900). Har document ka baaki hissa waisa hi rehta hai.`),

  h('Indexing JSON and good practice', 'JSON par index aur achhi practice'),
  ex('An index on a JSON field', 'JSON field par index', EVENTS + c`
CREATE INDEX idx_events_type ON events (payload ->> 'type');

EXPLAIN QUERY PLAN
SELECT id FROM events WHERE payload ->> 'type' = 'purchase';`, 1,
    `- An **expression index** on the extracted field makes JSON lookups use an index (\`SEARCH events USING INDEX idx_events_type\`). MySQL does it with a generated column + index; PostgreSQL with a GIN index on JSONB (\`payload @> '{"type":"purchase"}'\`).`,
    `- Nikaale field par **expression index** JSON lookups ko index use karne deta hai (\`SEARCH events USING INDEX idx_events_type\`). MySQL ye generated column + index se karta hai; PostgreSQL JSONB par GIN index se (\`payload @> '{"type":"purchase"}'\`).`),
  tip(`JSON columns are great for truly flexible or rarely queried data (raw API responses, settings, event properties, ML model outputs). But keys you filter, join or sum all the time (user_id, amount, created_at) deserve **real columns** with types and constraints: they're faster, validated and easier to read.`,
    `JSON columns sach mein lachile ya kam query hone wale data ke liye badhiya hain (raw API responses, settings, event properties, ML model outputs). Lekin jin keys par baar-baar filter, join ya sum hota hai (user_id, amount, created_at) unhe types aur constraints ke saath **asli columns** chahiye: tez, validated aur padhne mein aasaan.`),
  other('JSON in MySQL and PostgreSQL', 'MySQL aur PostgreSQL mein JSON', c`-- MySQL
CREATE TABLE events (id INT PRIMARY KEY, payload JSON);
SELECT payload->>'$.device.os' FROM events WHERE JSON_CONTAINS(payload->'$.tags', '"sale"');
SELECT jt.tag FROM events, JSON_TABLE(payload, '$.tags[*]' COLUMNS (tag VARCHAR(20) PATH '$')) jt;
ALTER TABLE events ADD COLUMN ev_type VARCHAR(20) AS (payload->>'$.type'), ADD INDEX (ev_type);

-- PostgreSQL (JSONB is binary, indexed, and the usual choice)
CREATE TABLE events (id BIGINT PRIMARY KEY, payload JSONB);
SELECT payload->'device'->>'os' FROM events WHERE payload @> '{"type": "purchase"}';
SELECT jsonb_array_elements_text(payload->'tags') FROM events;
CREATE INDEX ON events USING gin (payload);`),
  other('XML (MySQL, PostgreSQL, SQL Server)', 'XML (MySQL, PostgreSQL, SQL Server)', c`-- XML is older but still common in banking, government and enterprise integrations.
-- MySQL
SELECT ExtractValue('<order><id>7</id><total>1499</total></order>', '/order/total');   -- 1499
-- PostgreSQL
SELECT (xpath('/order/total/text()', '<order><id>7</id><total>1499</total></order>'::xml))[1];
-- SQL Server
SELECT CAST('<order><total>1499</total></order>' AS XML).value('(/order/total)[1]', 'int');
-- SQLite has no XML functions: parse XML in Python (xml.etree) and store the fields in columns.`),

  quiz(
    valq('What does this return?', 'Ye kya lautata hai?', `SELECT json_extract('{"a":{"b":[10,20,30]}}', '$.a.b[1]');`, 20, 'Arrays start at index 0.', 'Arrays index 0 se shuru.'),
    valq('What does this return?', 'Ye kya lautata hai?', `SELECT '{"name":"Asha","age":21}' ->> 'age';`, 21, "->> returns an SQL value.", "->> SQL value lautata hai."),
    valq('What does this return?', 'Ye kya lautata hai?', `SELECT json_array_length('[1, [2, 3], 4]');`, 3, 'The nested array counts as one element.', 'Nested array ek element gina jaata hai.'),
    valq('What does this return?', 'Ye kya lautata hai?', `SELECT json_extract('{"a":1}', '$.b') IS NULL;`, 1, 'Missing keys give NULL, not an error.', 'Gayab keys NULL deti hain, error nahi.'),
    rowsq('How many rows does this return?', 'Ye kitni rows lautayega?', `SELECT value FROM json_each('["sql","python","excel"]');`, 3, 'One row per element.', 'Har element ki ek row.'),
    valq('What does this return?', 'Ye kya lautata hai?', `SELECT json_insert('{"a":1}', '$.a', 9) ->> 'a';`, 1, 'json_insert never overwrites; json_set would give 9.', 'json_insert kabhi overwrite nahi karta; json_set 9 deta.'),
    mcq('Difference between `->` and `->>`?', '`->` aur `->>` mein fark?', [['-> returns JSON text, ->> returns an SQL value', '-> JSON text lautata hai, ->> SQL value'], ['They are the same', 'Dono same'], ['->> only works on arrays', '->> sirf arrays par']], 0, "'\"android\"' vs 'android' for strings.", "Strings ke liye '\"android\"' vs 'android'."),
    mcq('Which keys should become real columns instead of JSON?', 'Kaunsi keys JSON ke bajaye asli columns banni chahiye?', [['Ones you filter, join or aggregate often', 'Jin par aksar filter, join ya aggregate hota hai'], ['Rarely used optional keys', 'Kam use hone wali optional keys'], ['None', 'Koi nahi']], 0, 'Typed columns are faster and validated.', 'Typed columns tez aur validated hain.'),
  ),

  h('Practice: write the query', 'Practice: query likho'),
  task('The starter creates `events`. Show `id` and the event `type` (`->>`) ordered by id.', 'Starter `events` banata hai. `id` aur event `type` (`->>`) id se sorted.', EVENTS + c`SELECT id, payload ->> 'type' AS type FROM events ORDER BY id;`, EVENTS),
  task('Show `id` and the device OS `os` (path `$.device.os`) of events from **user 2**, ordered by id.', '**User 2** ke events ka `id` aur device OS `os` (path `$.device.os`), id se sorted.', EVENTS + c`SELECT id, payload ->> '$.device.os' AS os FROM events WHERE user_id = 2 ORDER BY id;`, EVENTS),
  task('Count events per type: `type`, `n` ordered by n DESC, type.', 'Har type ke events gino: `type`, `n` n DESC, type se sorted.', EVENTS + c`SELECT payload ->> 'type' AS type, COUNT(*) AS n FROM events GROUP BY type ORDER BY n DESC, type;`, EVENTS),
  task('Show total purchase revenue `revenue` (sum of `$.amount` for purchase events).', 'Kul purchase revenue `revenue` (purchase events ke `$.amount` ka jod).', EVENTS + c`SELECT SUM(payload ->> 'amount') AS revenue FROM events WHERE payload ->> 'type' = 'purchase';`, EVENTS),
  task('Show `id`, `os` and `version` for events whose device **version** is **15 or higher**, ordered by id.', 'Jinka device **version** **15 ya zyada** hai un events ka `id`, `os` aur `version`, id se sorted.', EVENTS + c`SELECT id, payload ->> '$.device.os' AS os, payload ->> '$.device.version' AS version FROM events WHERE payload ->> '$.device.version' >= 15 ORDER BY id;`, EVENTS),
  task('Find events **without** a `device.version` key: show their `id`s.', '`device.version` key ke **bina** events: unke `id`.', EVENTS + c`SELECT id FROM events WHERE json_type(payload, '$.device.version') IS NULL ORDER BY id;`, EVENTS),
  task('Show `id` and the number of tags `n_tags` (0 when the key is missing, use COALESCE), ordered by id.', '`id` aur tags ki ginti `n_tags` (key na ho to 0, COALESCE use karo), id se sorted.', EVENTS + c`SELECT id, COALESCE(json_array_length(payload, '$.tags'), 0) AS n_tags FROM events ORDER BY id;`, EVENTS),
  task('Explode the tags: one row per event and tag, `id`, `tag`, ordered by id, tag.', 'Tags phodo: har event aur tag ki ek row, `id`, `tag`, id, tag se sorted.', EVENTS + c`SELECT e.id, t.value AS tag FROM events e, json_each(e.payload, '$.tags') t ORDER BY e.id, tag;`, EVENTS),
  task('Count how many events carry each tag: `tag`, `n` ordered by tag.', 'Har tag kitne events par hai: `tag`, `n` tag se sorted.', EVENTS + c`SELECT t.value AS tag, COUNT(*) AS n FROM events e, json_each(e.payload, '$.tags') t GROUP BY t.value ORDER BY tag;`, EVENTS),
  task('Show the `id`s of events tagged **\'sql\'** (use json_each in an EXISTS).', '**\'sql\'** tag wale events ke `id` (EXISTS mein json_each).', EVENTS + c`SELECT id FROM events e WHERE EXISTS (SELECT 1 FROM json_each(e.payload, '$.tags') t WHERE t.value = 'sql');`, EVENTS),
  task('List all top-level **keys** of event 2\'s payload (`key`) using json_each without a path.', 'Event 2 ke payload ki saari top-level **keys** (`key`), bina path ke json_each se.', EVENTS + c`SELECT key FROM json_each((SELECT payload FROM events WHERE id = 2));`, EVENTS),
  task('Find which users made a purchase and on which OS: `user_id`, `os`, `amount` ordered by amount DESC.', 'Kis user ne kis OS par purchase kiya: `user_id`, `os`, `amount` amount DESC se sorted.', EVENTS + c`SELECT user_id, payload ->> '$.device.os' AS os, payload ->> 'amount' AS amount FROM events WHERE payload ->> 'type' = 'purchase' ORDER BY amount DESC;`, EVENTS),
  task('Build one JSON object per customer: `json_object(\'name\', name, \'city\', city) AS doc`, ordered by id.', 'Har customer ka ek JSON object: `json_object(\'name\', name, \'city\', city) AS doc`, id se sorted.', c`SELECT json_object('name', name, 'city', city) AS doc FROM customers ORDER BY id;`),
  task('Return all **course titles** as a single JSON array `titles`, ordered by fee.', 'Saare **course titles** ek JSON array `titles` mein, fee se ordered.', c`SELECT json_group_array(title ORDER BY fee) AS titles FROM courses;`),
  task('For each department, a JSON array of employee names ordered by name: `department`, `people` ordered by department.', 'Har department ke liye employee naamon ka JSON array (naam se ordered): `department`, `people` department se sorted.', c`SELECT department, json_group_array(name ORDER BY name) AS people FROM employees GROUP BY department ORDER BY department;`),
  task('Build a JSON object mapping each **region** to its total revenue, as `by_region` (use `json_group_object` over a grouped subquery ordered by region).', 'Har **region** ko uske kul revenue se jodne wala JSON object `by_region` (region se ordered grouped subquery par `json_group_object`).', c`SELECT json_group_object(region, revenue) AS by_region FROM (SELECT region, SUM(amount) AS revenue FROM sales GROUP BY region ORDER BY region);`),
  task('Add `"reviewed": 1` to every **click** event with `json_set`, then show `id` and `payload ->> \'reviewed\'` as `reviewed` for all events ordered by id.', 'Har **click** event mein `json_set` se `"reviewed": 1` jodo, phir saare events ka `id` aur `payload ->> \'reviewed\'` `reviewed` ki tarah, id se sorted.', EVENTS + c`UPDATE events SET payload = json_set(payload, '$.reviewed', 1) WHERE payload ->> 'type' = 'click'; SELECT id, payload ->> 'reviewed' AS reviewed FROM events ORDER BY id;`, EVENTS),
  task('Remove the `page` key from all events with `json_remove`, then show how many events still have a page `n`.', '`json_remove` se saare events se `page` key hatao, phir kitne events mein ab bhi page hai `n`.', EVENTS + c`UPDATE events SET payload = json_remove(payload, '$.page'); SELECT COUNT(*) AS n FROM events WHERE payload ->> 'page' IS NOT NULL;`, EVENTS),
  task('Store new events built with `json_object`: insert for user 4 a purchase with amount 999 and device os \'ios\' (nested `json_object`), then show its `payload ->> \'$.device.os\'` as `os`.', '`json_object` se bane naye events rakho: user 4 ke liye amount 999 aur device os \'ios\' (nested `json_object`) wala purchase daalo, phir uska `payload ->> \'$.device.os\'` `os` ki tarah.', EVENTS + c`INSERT INTO events (user_id, payload) VALUES (4, json_object('type', 'purchase', 'amount', 999, 'device', json_object('os', 'ios'))); SELECT payload ->> '$.device.os' AS os FROM events WHERE user_id = 4;`, EVENTS),
  task('Data quality: the starter also inserts a **broken** row. Show the `id`s of rows whose payload is **not valid JSON**.', 'Data quality: starter ek **tooti** row bhi daalta hai. Jinka payload **valid JSON nahi** un rows ke `id`.', EVENTS + c`INSERT INTO events (user_id, payload) VALUES (5, '{"type":"click", page:/x}'); SELECT id FROM events WHERE json_valid(payload) = 0;`, EVENTS + c`INSERT INTO events (user_id, payload) VALUES (5, '{"type":"click", page:/x}');
`),
);
