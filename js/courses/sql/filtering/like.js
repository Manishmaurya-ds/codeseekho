// SQL › Filtering in depth › Pattern matching with LIKE, % and _. Original lesson written for CodeSeekho.
import { task } from '../kit.js';
const c = String.raw;

export default {
  id: 'like-wildcards',
  title: { en: 'Pattern matching with LIKE: % and _', hi: 'LIKE se pattern matching: % aur _' },
  blocks: [
    { en: `With \`=\` you can find rows where a column is **exactly** some text: \`WHERE city = 'Delhi'\`. But real questions are often fuzzier:

- Which students' names **start with** "A"?
- Which products have "pack" **somewhere** in their name?
- Which employees joined **in 2024** (dates stored as text like \`2024-03-18\`)?
- Which cities have **exactly five letters**?

For these, SQL has the **\`LIKE\`** operator with two **wildcards**: **\`%\`** and **\`_\`**. This lesson explains each one on its own, then combines them, then mixes them with \`NOT\`, \`AND\`, \`OR\`, numbers, dates, \`NULL\` and the \`ESCAPE\` clause. Above every query you'll see the tables it uses and their columns; tap the bar to see every row.`,
      hi: `\`=\` se aap wo rows dhoondh sakte ho jahan column **bilkul** kisi text ke barabar ho: \`WHERE city = 'Delhi'\`. Lekin asli sawaal aksar dhundhle hote hain:

- Kin students ke naam "A" se **shuru** hote hain?
- Kin products ke naam mein **kahin bhi** "pack" hai?
- Kaunse employees **2024 mein** jude (dates text mein, jaise \`2024-03-18\`)?
- Kin cities ke naam mein **bilkul paanch letters** hain?

Inke liye SQL mein **\`LIKE\`** operator hai, do **wildcards** ke saath: **\`%\`** aur **\`_\`**. Ye lesson pehle dono ko alag-alag samjhata hai, phir unhe jodta hai, phir \`NOT\`, \`AND\`, \`OR\`, numbers, dates, \`NULL\` aur \`ESCAPE\` clause ke saath milata hai. Har query ke upar uski tables aur columns dikhenge; saari rows dekhne ke liye bar par tap karo.` },

    { h: { en: 'LIKE and the % wildcard', hi: 'LIKE aur % wildcard' } },
    { en: `\`column LIKE 'pattern'\` is True when the column's text **matches the pattern**. In a pattern:

- **\`%\` means "any number of characters"**: zero, one or many.
- Every other character must match itself.

| Pattern | Meaning | Matches | Doesn't match |
|---|---|---|---|
| \`'A%'\` | **starts with** A | Aarav, Aditya, A | Diya |
| \`'%a'\` | **ends with** a | Priya Maurya, Rohan Verma | Diya Patel |
| \`'%an%'\` | **contains** an | Rohan, Ananya, Vihaan | Diya |
| \`'%'\` | anything at all | every non-NULL value | NULL |

The pattern is always a **text value in single quotes**.`,
      hi: `\`column LIKE 'pattern'\` tab True hai jab column ka text **pattern se match** kare. Pattern mein:

- **\`%\` ka matlab "kitne bhi characters"**: zero, ek ya bahut saare.
- Baaki har character ko khud se match hona padta hai.

| Pattern | Matlab | Match karta hai | Match nahi karta |
|---|---|---|---|
| \`'A%'\` | A se **shuru** | Aarav, Aditya, A | Diya |
| \`'%a'\` | a par **khatam** | Priya Maurya, Rohan Verma | Diya Patel |
| \`'%an%'\` | an **shaamil** | Rohan, Ananya, Vihaan | Diya |
| \`'%'\` | kuch bhi | har non-NULL value | NULL |

Pattern hamesha **single quotes mein text value** hota hai.` },
    { title: { en: 'Names that start with A', hi: 'A se shuru hone wale naam' },
      code: c`SELECT id, name, city
FROM students
WHERE name LIKE 'A%';` },
    { how: { en: `- **Line 1** chooses the columns to show: \`id\`, \`name\`, \`city\`.
- **Line 2** reads from the \`students\` table (12 rows; tap the bar above the code to see them).
- **Line 3** keeps a row only if \`name\` matches \`'A%'\`: the first character is A, and \`%\` accepts whatever comes after it.
- Result: **4 rows**: Aarav Sharma, Ananya Iyer, Arjun Reddy, Aditya Kumar.`,
      hi: `- **Line 1** dikhane wale columns chunti hai: \`id\`, \`name\`, \`city\`.
- **Line 2** \`students\` table se padhti hai (12 rows; code ke upar bar par tap karke dekho).
- **Line 3** row tabhi rakhti hai jab \`name\`, \`'A%'\` se match kare: pehla character A, aur \`%\` uske baad kuch bhi maan leta hai.
- Result: **4 rows**: Aarav Sharma, Ananya Iyer, Arjun Reddy, Aditya Kumar.` } },
    { title: { en: 'Names that end with a', hi: 'a par khatam hone wale naam' },
      code: c`SELECT name
FROM students
WHERE name LIKE '%a';` },
    { how: { en: `- \`'%a'\` = "any characters, then **a** as the very last character".
- Sharm**a**, Verm**a**, Gupt**a**, Maury**a** end with a → **4 rows**.
- "Diya Patel" contains a but ends with l, so it is not included. The \`%\` is only at the start of this pattern, so only the end is checked.`,
      hi: `- \`'%a'\` = "kuch bhi characters, phir bilkul aakhri character **a**".
- Sharm**a**, Verm**a**, Gupt**a**, Maury**a** a par khatam → **4 rows**.
- "Diya Patel" mein a hai lekin l par khatam hota hai, isliye shaamil nahi. Is pattern mein \`%\` sirf shuru mein hai, isliye sirf end check hota hai.` } },
    { title: { en: 'Products that contain "pack" anywhere', hi: 'Jin products mein kahin bhi "pack" hai' },
      code: c`SELECT name, price
FROM products
WHERE name LIKE '%pack%';` },
    { how: { en: `- \`%\` on **both sides** means "pack can be at the start, middle or end".
- "Gel pen **pack**" (at the end) and "Back**pack**" (inside a word) both match → **2 rows**.
- This "contains" pattern is the most common use of LIKE, for example in a search box.`,
      hi: `- **Dono taraf** \`%\` ka matlab "pack shuru, beech ya end kahin bhi ho sakta hai".
- "Gel pen **pack**" (end mein) aur "Back**pack**" (shabd ke andar) dono match → **2 rows**.
- Ye "contains" pattern LIKE ka sabse aam use hai, jaise search box mein.` } },
    { title: { en: 'Cities that end with "bad"', hi: '"bad" par khatam hone wali cities' },
      code: c`SELECT name, city
FROM students
WHERE city LIKE '%bad';` },
    { how: { en: `- Ahmeda**bad** and Hydera**bad** end with "bad" → **2 rows** (Diya Patel and Arjun Reddy).
- A pattern can end with several fixed characters, not just one.`,
      hi: `- Ahmeda**bad** aur Hydera**bad** "bad" par khatam → **2 rows** (Diya Patel aur Arjun Reddy).
- Pattern sirf ek nahi, kai fixed characters par bhi khatam ho sakta hai.` } },

    { h: { en: 'The _ wildcard: exactly one character', hi: '_ wildcard: bilkul ek character' } },
    { en: `**\`_\` (underscore) means "exactly one character, any character".** It's like a blank in a fill-in-the-blanks question: each \`_\` is one letter you don't know.

| Pattern | Meaning |
|---|---|
| \`'_____'\` | exactly 5 characters |
| \`'_a%'\` | second character is a |
| \`'P_t%'\` | P, then any one character, then t, then anything |
| \`'%_'\` | at least one character |

\`%\` can match nothing, but \`_\` always needs one character to be there.`,
      hi: `**\`_\` (underscore) ka matlab "bilkul ek character, koi bhi".** Ye fill-in-the-blanks ke blank jaisa hai: har \`_\` ek aisa letter hai jo pata nahi.

| Pattern | Matlab |
|---|---|
| \`'_____'\` | bilkul 5 characters |
| \`'_a%'\` | doosra character a |
| \`'P_t%'\` | P, phir koi ek character, phir t, phir kuch bhi |
| \`'%_'\` | kam se kam ek character |

\`%\` kuch bhi nahi se match kar sakta hai, lekin \`_\` ko hamesha ek character chahiye.` },
    { title: { en: 'Cities with exactly five letters', hi: 'Bilkul paanch letters wali cities' },
      code: c`SELECT name, city
FROM students
WHERE city LIKE '_____';` },
    { how: { en: `- Five underscores = exactly five characters.
- Delhi (twice), Kochi and Patna have 5 letters → **4 rows**. Pune (4) and Chennai (7) don't match.
- Another way to write this is \`WHERE LENGTH(city) = 5\`; LIKE is handy when you combine length with fixed letters.`,
      hi: `- Paanch underscores = bilkul paanch characters.
- Delhi (do baar), Kochi aur Patna mein 5 letters → **4 rows**. Pune (4) aur Chennai (7) match nahi.
- Ise \`WHERE LENGTH(city) = 5\` bhi likh sakte ho; jab length ke saath fixed letters bhi chahiye tab LIKE kaam aata hai.` } },
    { title: { en: 'Second letter is a', hi: 'Doosra letter a hai' },
      code: c`SELECT name
FROM students
WHERE name LIKE '_a%';` },
    { how: { en: `- \`_\` uses up the **first** character (whatever it is), then \`a\` must be the **second** character, then \`%\` allows anything.
- A**a**rav, K**a**bir, S**a**anvi → **3 rows**.`,
      hi: `- \`_\` **pehla** character le leta hai (jo bhi ho), phir \`a\` **doosra** character hona chahiye, phir \`%\` kuch bhi maan leta hai.
- A**a**rav, K**a**bir, S**a**anvi → **3 rows**.` } },

    { h: { en: 'Combining % and _', hi: '% aur _ ko jodna' } },
    { en: `You can mix both wildcards and fixed letters in one pattern. Read the pattern left to right, like a recipe: \`'A%d'\` = "A, then anything, then d at the end". \`'__l%'\` = "any two characters, then l, then anything" (the third letter is l).`,
      hi: `Ek pattern mein dono wildcards aur fixed letters mila sakte ho. Pattern ko left se right recipe ki tarah padho: \`'A%d'\` = "A, phir kuch bhi, phir end mein d". \`'__l%'\` = "koi do characters, phir l, phir kuch bhi" (teesra letter l).` },
    { title: { en: 'Starts with A and ends with d', hi: 'A se shuru aur d par khatam' },
      code: c`SELECT name, city
FROM students
WHERE city LIKE 'A%d';` },
    { how: { en: `- Ahmedabad starts with A and ends with d → match.
- Amritsar starts with A but ends with r → no match.
- Result: **1 row** (Diya Patel, Ahmedabad).`,
      hi: `- Ahmedabad A se shuru aur d par khatam → match.
- Amritsar A se shuru lekin r par khatam → match nahi.
- Result: **1 row** (Diya Patel, Ahmedabad).` } },
    { title: { en: 'Third letter is l', hi: 'Teesra letter l hai' },
      code: c`SELECT name, city
FROM students
WHERE city LIKE '__l%';` },
    { how: { en: `- Two underscores skip the first two characters, then the third must be \`l\`.
- De**l**hi (twice) and Ko**l**kata → **3 rows**.`,
      hi: `- Do underscores pehle do characters chhodte hain, phir teesra \`l\` hona chahiye.
- De**l**hi (do baar) aur Ko**l**kata → **3 rows**.` } },

    { h: { en: 'NOT LIKE', hi: 'NOT LIKE' } },
    { en: `\`NOT LIKE\` keeps the rows that **don't** match the pattern. \`WHERE course NOT LIKE '%Development%'\` = every student whose course does not contain "Development".`,
      hi: `\`NOT LIKE\` wo rows rakhta hai jo pattern se **match nahi** karti. \`WHERE course NOT LIKE '%Development%'\` = har wo student jiske course mein "Development" nahi hai.` },
    { title: { en: 'Students not in a Development course', hi: 'Jo students Development course mein nahi hain' },
      code: c`SELECT name, course
FROM students
WHERE course NOT LIKE '%Development%';` },
    { how: { en: `- Three students study Web Development (Diya, Kabir, Saanvi). \`NOT LIKE\` removes them.
- The other **9 rows** remain: Data Science, Machine Learning and Cyber Security students.`,
      hi: `- Teen students Web Development padhte hain (Diya, Kabir, Saanvi). \`NOT LIKE\` unhe hata deta hai.
- Baaki **9 rows** bachti hain: Data Science, Machine Learning aur Cyber Security wale students.` } },

    { h: { en: 'Upper and lower case', hi: 'Capital aur small letters' } },
    { en: `Is \`'a%'\` the same as \`'A%'\`? **It depends on the database:**

| Database | \`LIKE\` |
|---|---|
| SQLite (used on this site) | **case-insensitive** for English letters: \`'a%'\` matches Aarav |
| MySQL | usually **case-insensitive** (with the default \`_ci\` collations) |
| PostgreSQL | **case-sensitive**; use \`ILIKE\` for case-insensitive matching |
| SQL Server | depends on the collation, usually case-insensitive |

To be safe **everywhere**, convert the column first: \`WHERE LOWER(name) LIKE 'a%'\`. In SQLite, \`GLOB\` is a case-sensitive cousin of LIKE that uses \`*\` and \`?\` instead of \`%\` and \`_\`.`,
      hi: `Kya \`'a%'\` aur \`'A%'\` same hain? **Ye database par depend karta hai:**

| Database | \`LIKE\` |
|---|---|
| SQLite (is site par yahi) | English letters ke liye **case-insensitive**: \`'a%'\` Aarav se match karta hai |
| MySQL | aam taur par **case-insensitive** (default \`_ci\` collations ke saath) |
| PostgreSQL | **case-sensitive**; case-insensitive ke liye \`ILIKE\` |
| SQL Server | collation par depend, aam taur par case-insensitive |

**Har jagah** safe rehne ke liye pehle column badlo: \`WHERE LOWER(name) LIKE 'a%'\`. SQLite mein \`GLOB\`, LIKE ka case-sensitive bhai hai jo \`%\` aur \`_\` ki jagah \`*\` aur \`?\` use karta hai.` },
    { title: { en: 'Case in SQLite: LIKE versus GLOB', hi: 'SQLite mein case: LIKE bandaam GLOB' },
      code: c`SELECT name,
       name LIKE 'a%'        AS like_small_a,
       name GLOB 'a*'        AS glob_small_a,
       LOWER(name) LIKE 'a%' AS lower_like
FROM students
WHERE name LIKE 'A%' OR name LIKE 'R%';` },
    { how: { en: `- Each expression after \`SELECT\` becomes a column; in SQLite a True/False result shows as **1** or **0**. \`AS\` names the column.
- **like_small_a** is 1 for Aarav, Ananya, Arjun, Aditya: LIKE ignored the capital.
- **glob_small_a** is 0 for everyone: GLOB is case-sensitive and no name starts with a small "a".
- **lower_like** works the same in every database, because both sides are lower case.
- The \`WHERE\` on line 6 just limits the list to names starting with A or R (Rohan gets 0 everywhere).`,
      hi: `- \`SELECT\` ke baad har expression ek column banta hai; SQLite mein True/False result **1** ya **0** dikhta hai. \`AS\` column ka naam rakhta hai.
- **like_small_a** Aarav, Ananya, Arjun, Aditya ke liye 1 hai: LIKE ne capital ignore kiya.
- **glob_small_a** sabke liye 0 hai: GLOB case-sensitive hai aur koi naam small "a" se shuru nahi hota.
- **lower_like** har database mein same chalta hai, kyunki dono taraf small letters hain.
- Line 6 ka \`WHERE\` list ko A ya R se shuru hone wale naamon tak seemit karta hai (Rohan ko har jagah 0).` } },

    { h: { en: 'LIKE together with AND, OR and other conditions', hi: 'LIKE ke saath AND, OR aur doosri conditions' } },
    { en: `LIKE is just a condition, so it combines with every other condition: \`AND\`, \`OR\`, \`NOT\`, comparisons, \`IN\`, \`BETWEEN\`. Remember that **AND is applied before OR**, so use brackets when you mix them.`,
      hi: `LIKE bas ek condition hai, isliye har doosri condition ke saath judta hai: \`AND\`, \`OR\`, \`NOT\`, comparisons, \`IN\`, \`BETWEEN\`. Yaad rakho **AND, OR se pehle lagta hai**, isliye mix karte waqt brackets lagao.` },
    { title: { en: 'Names starting with A who scored more than 80', hi: 'A se shuru naam jinke 80 se zyada marks' },
      code: c`SELECT name, marks
FROM students
WHERE name LIKE 'A%'
  AND marks > 80;` },
    { how: { en: `- Both conditions must be True.
- Of the four A-names, Aarav (88) and Ananya (95) scored above 80; Arjun (58) and Aditya (67) did not → **2 rows**.`,
      hi: `- Dono conditions True honi chahiye.
- Chaar A-naamon mein Aarav (88) aur Ananya (95) ke 80 se zyada; Arjun (58) aur Aditya (67) ke nahi → **2 rows**.` } },
    { title: { en: 'Mixing OR and AND with brackets', hi: 'Brackets ke saath OR aur AND milana' },
      code: c`SELECT name, city, course
FROM students
WHERE (city LIKE '%bad' OR city LIKE 'K%')
  AND course LIKE '%Learning';` },
    { how: { en: `- The brackets make Python-style precedence clear: first "city ends with bad **or** starts with K", then that result **and** "course ends with Learning".
- Cities that pass the bracket: Ahmedabad, Hyderabad, Kochi, Kolkata. Of those students, only Arjun (Hyderabad) studies Machine Learning → **1 row**.
- Without brackets, SQL would read \`city LIKE '%bad' OR (city LIKE 'K%' AND course LIKE '%Learning')\` and Diya from Ahmedabad would wrongly appear.`,
      hi: `- Brackets precedence saaf karte hain: pehle "city bad par khatam **ya** K se shuru", phir us result **aur** "course Learning par khatam".
- Bracket pass karne wali cities: Ahmedabad, Hyderabad, Kochi, Kolkata. Unme sirf Arjun (Hyderabad) Machine Learning padhta hai → **1 row**.
- Brackets ke bina SQL ise \`city LIKE '%bad' OR (city LIKE 'K%' AND course LIKE '%Learning')\` padhta aur Ahmedabad wali Diya galti se aa jaati.` } },

    { h: { en: 'Dates and numbers stored as text', hi: 'Text mein rakhi dates aur numbers' } },
    { en: `In this database dates are stored as text in the form \`YYYY-MM-DD\` (for example \`2024-03-18\`). That makes LIKE handy for "which year" or "which month" questions: \`'2024%'\` = joined in 2024, \`'%-06-%'\` = joined in June.

LIKE on a **number** column also works in SQLite and MySQL (the number is converted to text first): \`marks LIKE '9%'\` finds marks starting with the digit 9. But for numbers you should usually use comparisons like \`marks >= 90\`, which are clearer and faster. Note the difference: \`'9%'\` would also match 9 and 900.`,
      hi: `Is database mein dates \`YYYY-MM-DD\` roop mein text ki tarah rakhi hain (jaise \`2024-03-18\`). Isse "kaunsa saal" ya "kaunsa mahina" wale sawaalon ke liye LIKE kaam ka hai: \`'2024%'\` = 2024 mein jude, \`'%-06-%'\` = June mein jude.

**Number** column par LIKE bhi SQLite aur MySQL mein chalta hai (number pehle text ban jaata hai): \`marks LIKE '9%'\` wo marks dhoondhta hai jo digit 9 se shuru hon. Lekin numbers ke liye aam taur par \`marks >= 90\` jaise comparisons use karo, jo saaf aur tez hain. Farak dhyaan do: \`'9%'\`, 9 aur 900 se bhi match karega.` },
    { title: { en: 'Employees who joined in 2024, and in June of any year', hi: '2024 mein, aur kisi bhi saal June mein jude employees' },
      code: c`SELECT name, joined_on
FROM employees
WHERE joined_on LIKE '2024%';

SELECT name, joined_on
FROM employees
WHERE joined_on LIKE '%-06-%';` },
    { how: { en: `- This editor runs both queries and shows both results.
- **Query 1** \`'2024%'\` → Amit Chauhan (2024-03-18) and Siddharth Jain (2024-08-01) → 2 rows.
- **Query 2** \`'%-06-%'\` → "-06-" appears only in the month position → Neha Kapoor (2018-06-01) and Harsh Pandey (2023-06-19) → 2 rows.
- Proper date functions (like \`strftime\` in SQLite or \`YEAR()\` in MySQL) are covered in the dates lesson.`,
      hi: `- Ye editor dono queries chalata hai aur dono results dikhata hai.
- **Query 1** \`'2024%'\` → Amit Chauhan (2024-03-18) aur Siddharth Jain (2024-08-01) → 2 rows.
- **Query 2** \`'%-06-%'\` → "-06-" sirf mahine wali jagah aata hai → Neha Kapoor (2018-06-01) aur Harsh Pandey (2023-06-19) → 2 rows.
- Sahi date functions (SQLite mein \`strftime\`, MySQL mein \`YEAR()\`) dates wale lesson mein hain.` } },
    { title: { en: 'LIKE on a number, and the better way', hi: 'Number par LIKE, aur behtar tareeka' },
      code: c`SELECT name, marks
FROM students
WHERE marks LIKE '9%';

SELECT name, marks
FROM students
WHERE marks >= 90;` },
    { how: { en: `- **Query 1** turns each mark into text and checks if it starts with "9": 92, 95, 91 → 3 rows.
- **Query 2** gives the same 3 rows here, but it says what you mean ("90 or more") and would also work for 100.
- Ishita's marks are NULL; she appears in neither result (more on NULL below).`,
      hi: `- **Query 1** har mark ko text banakar dekhti hai ki "9" se shuru hota hai ya nahi: 92, 95, 91 → 3 rows.
- **Query 2** yahan wahi 3 rows deti hai, lekin wahi kehti hai jo matlab hai ("90 ya zyada") aur 100 ke liye bhi chalegi.
- Ishita ke marks NULL hain; wo kisi result mein nahi aati (NULL ke baare mein neeche).` } },

    { h: { en: 'When the text contains % or _ : ESCAPE', hi: 'Jab text mein hi % ya _ ho: ESCAPE' } },
    { en: `What if you want to find the **actual** characters \`%\` or \`_\`, like an offer "50% off" or a username "raj_99"? Inside a pattern they are wildcards. The **\`ESCAPE\`** clause lets you choose an escape character (often \`\\\`). A wildcard that comes right after the escape character is treated as a normal character:

\`\`\`
WHERE text LIKE '%50\\%%' ESCAPE '\\'
\`\`\`

Read it as: \`%\` (anything) + \`50\` + \`\\%\` (a real percent sign) + \`%\` (anything). MySQL uses \`\\\` as the default escape character even without \`ESCAPE\`; SQLite and standard SQL need the \`ESCAPE\` clause.`,
      hi: `Agar aapko **asli** \`%\` ya \`_\` dhoondhna ho, jaise offer "50% off" ya username "raj_99"? Pattern ke andar ye wildcards hain. **\`ESCAPE\`** clause se aap ek escape character chun sakte ho (aksar \`\\\`). Escape character ke theek baad aane wala wildcard normal character maana jaata hai:

\`\`\`
WHERE text LIKE '%50\\%%' ESCAPE '\\'
\`\`\`

Aise padho: \`%\` (kuch bhi) + \`50\` + \`\\%\` (asli percent sign) + \`%\` (kuch bhi). MySQL bina \`ESCAPE\` ke bhi \`\\\` ko default escape maanta hai; SQLite aur standard SQL ko \`ESCAPE\` clause chahiye.` },
    { title: { en: 'Finding a real percent sign and underscore', hi: 'Asli percent sign aur underscore dhoondhna' },
      code: c`WITH offers(text) AS (
  SELECT '50% off on books' UNION ALL
  SELECT '500 rupees off'   UNION ALL
  SELECT 'Use code flat_100' UNION ALL
  SELECT 'flat 100 off'
)
SELECT text,
       text LIKE '%50%%'           AS without_escape,
       text LIKE '%50\%%' ESCAPE '\' AS real_percent,
       text LIKE '%t\_1%' ESCAPE '\' AS real_underscore
FROM offers;` },
    { how: { en: `- **Lines 1–6** build a tiny temporary table \`offers\` with four rows (a \`WITH\` query; you'll learn it properly later).
- **without_escape**: \`'%50%%'\` treats both \`%\` as wildcards, so it matches anything containing "50": both "50% off" and "500 rupees off" give 1.
- **real_percent**: \`\\%\` is a literal percent sign, so only "50% off on books" gives 1.
- **real_underscore**: \`\\_\` is a literal underscore, so only "flat_100" gives 1, not "flat 100".`,
      hi: `- **Line 1–6** chaar rows wali ek chhoti temporary table \`offers\` banati hain (\`WITH\` query; ise baad mein theek se seekhoge).
- **without_escape**: \`'%50%%'\` dono \`%\` ko wildcard maanta hai, isliye "50" wali har cheez se match: "50% off" aur "500 rupees off" dono 1.
- **real_percent**: \`\\%\` asli percent sign hai, isliye sirf "50% off on books" 1 deta hai.
- **real_underscore**: \`\\_\` asli underscore hai, isliye sirf "flat_100" 1 deta hai, "flat 100" nahi.` } },

    { h: { en: 'NULL never matches', hi: 'NULL kabhi match nahi hota' } },
    { en: `If a column is **NULL** (no value), \`NULL LIKE 'anything'\` is neither True nor False; it is **unknown**, and \`WHERE\` only keeps rows where the condition is True. So NULL rows appear in **neither** \`LIKE\` nor \`NOT LIKE\` results. Even \`LIKE '%'\`, which matches every text, does not match NULL. Use \`IS NULL\` to find them.`,
      hi: `Agar column **NULL** (koi value nahi) hai, to \`NULL LIKE 'kuch bhi'\` na True hai na False; ye **unknown** hai, aur \`WHERE\` sirf wo rows rakhta hai jahan condition True ho. Isliye NULL rows \`LIKE\` aur \`NOT LIKE\` **dono** ke results mein nahi aati. \`LIKE '%'\` bhi, jo har text se match karta hai, NULL se match nahi karta. Unhe dhoondhne ke liye \`IS NULL\` use karo.` },
    { title: { en: 'NULL in LIKE and NOT LIKE', hi: 'LIKE aur NOT LIKE mein NULL' },
      code: c`SELECT COUNT(*) AS starts_with_9     FROM students WHERE marks LIKE '9%';
SELECT COUNT(*) AS not_starts_with_9 FROM students WHERE marks NOT LIKE '9%';
SELECT COUNT(*) AS anything          FROM students WHERE marks LIKE '%';
SELECT COUNT(*) AS no_marks          FROM students WHERE marks IS NULL;` },
    { how: { en: `- \`COUNT(*)\` counts the rows that pass the \`WHERE\`.
- 3 start with 9, 8 don't: 3 + 8 = 11, not 12. One student is missing from both.
- \`LIKE '%'\` also counts 11.
- \`IS NULL\` finds the missing one: Ishita Das, whose marks are NULL.`,
      hi: `- \`COUNT(*)\` \`WHERE\` pass karne wali rows ginta hai.
- 3, 9 se shuru, 8 nahi: 3 + 8 = 11, 12 nahi. Ek student dono mein se gayab hai.
- \`LIKE '%'\` bhi 11 ginta hai.
- \`IS NULL\` gayab wala dhoondhta hai: Ishita Das, jiske marks NULL hain.` } },
    { tip: { en: `**Speed:** a pattern that starts with a fixed text (\`'Ra%'\`) can use an index on the column, so it stays fast on big tables. A pattern that **starts with \`%\`** (\`'%ra'\`, \`'%ra%'\`) has to check every row. For heavy text search, databases offer full-text search (\`MATCH ... AGAINST\` in MySQL, FTS in SQLite).`,
      hi: `**Speed:** fixed text se shuru hone wala pattern (\`'Ra%'\`) column ke index ka use kar sakta hai, isliye badi tables par bhi tez rehta hai. **\`%\` se shuru** hone wala pattern (\`'%ra'\`, \`'%ra%'\`) har row check karta hai. Bhaari text search ke liye databases full-text search dete hain (MySQL mein \`MATCH ... AGAINST\`, SQLite mein FTS).` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does `%` mean in a LIKE pattern?', hi: 'LIKE pattern mein `%` ka matlab?' }, options: [{ en: 'Exactly one character', hi: 'Bilkul ek character' }, { en: 'Any number of characters, including none', hi: 'Kitne bhi characters, zero bhi' }, { en: 'A percent sign', hi: 'Percent sign' }, { en: 'Any digit', hi: 'Koi bhi digit' }], answer: 1,
        why: { en: '% matches zero or more characters.', hi: '% zero ya zyada characters se match karta hai.' } },
      { q: { en: 'What does `_` mean in a LIKE pattern?', hi: 'LIKE pattern mein `_` ka matlab?' }, options: [{ en: 'A space', hi: 'Ek space' }, { en: 'Exactly one character', hi: 'Bilkul ek character' }, { en: 'Zero or more characters', hi: 'Zero ya zyada characters' }], answer: 1,
        why: { en: 'Each _ stands for exactly one character.', hi: 'Har _ bilkul ek character hai.' } },
      { q: { en: 'How many rows does this return?', hi: 'Ye kitni rows lautayega?' }, code: "SELECT name FROM students WHERE name LIKE 'A%';", answer: '4', out: 'rows',
        why: { en: 'Aarav, Ananya, Arjun, Aditya.', hi: 'Aarav, Ananya, Arjun, Aditya.' } },
      { q: { en: 'Which pattern finds names that **contain** "esh" anywhere?', hi: 'Kaunsa pattern wo naam dhoondhta hai jinme kahin bhi "esh" ho?' }, options: ["'esh%'", "'%esh'", "'%esh%'", "'_esh_'"], answer: 2,
        why: { en: '% on both sides allows any position.', hi: 'Dono taraf % kisi bhi jagah ko allow karta hai.' } },
      { q: { en: 'How many students live in a city whose name has exactly 4 letters?', hi: 'Kitne students aisi city mein rehte hain jiske naam mein bilkul 4 letters hain?' }, code: "SELECT name, city FROM students WHERE city LIKE '____';", answer: '1', out: 'rows',
        why: { en: 'Only Pune has 4 letters.', hi: 'Sirf Pune mein 4 letters hain.' } },
      { q: { en: 'Which name matches `\'_i%\'`?', hi: 'Kaunsa naam `\'_i%\'` se match karta hai?' }, options: ['Ishita Das', 'Diya Patel', 'Priya Maurya', 'Aarav Sharma'], answer: 1,
        why: { en: 'The second letter must be i: D-i-ya.', hi: 'Doosra letter i hona chahiye: D-i-ya.' } },
      { q: { en: 'How many rows does this return?', hi: 'Ye kitni rows lautayega?' }, code: "SELECT name FROM products WHERE name LIKE '%e';", answer: '3', out: 'rows',
        why: { en: 'Wireless mouse, USB-C cable, Water bottle.', hi: 'Wireless mouse, USB-C cable, Water bottle.' } },
      { q: { en: 'In which database is LIKE case-sensitive, so that you need ILIKE to ignore case?', hi: 'Kis database mein LIKE case-sensitive hai, aur case ignore karne ke liye ILIKE chahiye?' }, options: ['SQLite', 'MySQL', 'PostgreSQL'], answer: 2,
        why: { en: 'PostgreSQL LIKE is case-sensitive; ILIKE is the case-insensitive version.', hi: 'PostgreSQL ka LIKE case-sensitive hai; ILIKE case-insensitive version hai.' } },
      { q: { en: 'How many employees joined in 2023?', hi: '2023 mein kitne employees jude?' }, code: "SELECT COUNT(*) FROM employees WHERE joined_on LIKE '2023%';", answer: '2', out: 'value',
        why: { en: 'Pooja Mishra (2023-01-09) and Harsh Pandey (2023-06-19).', hi: 'Pooja Mishra (2023-01-09) aur Harsh Pandey (2023-06-19).' } },
      { q: { en: 'A student\'s city is NULL. Which query returns that student?', hi: 'Ek student ki city NULL hai. Kaunsi query us student ko lautayegi?' }, options: ["WHERE city LIKE '%'", "WHERE city NOT LIKE '%'", 'WHERE city IS NULL', "WHERE city = ''"], answer: 2,
        why: { en: 'NULL never matches LIKE or NOT LIKE; use IS NULL.', hi: 'NULL kabhi LIKE ya NOT LIKE se match nahi hota; IS NULL use karo.' } },
      { q: { en: 'Which pattern finds text containing a real `_` character, like "flat_100"?', hi: 'Kaunsa pattern asli `_` character wala text dhoondhta hai, jaise "flat_100"?' }, options: ["LIKE '%_%'", "LIKE '%\\_%' ESCAPE '\\'", "LIKE '%[_]%'", "LIKE '_%_'"], answer: 1,
        why: { en: 'Without escaping, _ is a wildcard and matches any character.', hi: 'Escape ke bina _ wildcard hai aur kisi bhi character se match karta hai.' } },
      { q: { en: 'How many rows does this return?', hi: 'Ye kitni rows lautayega?' }, code: "SELECT name FROM students\nWHERE name LIKE '%a' AND city LIKE 'D%';", answer: '2', out: 'rows',
        why: { en: 'Aarav Sharma and Saanvi Gupta end with a and live in Delhi.', hi: 'Aarav Sharma aur Saanvi Gupta a par khatam aur Delhi mein.' } },
      { q: { en: 'Select all patterns that match the text "Data Science".', hi: '"Data Science" text se match karne wale saare patterns chuno.' }, options: ["'D%'", "'%Science'", "'Data_Science'", "'%data%'", "'Data%e'"], answer: [0, 1, 2, 3, 4],
        why: { en: 'All five match in SQLite: _ matches the space, and LIKE ignores case there ("data").', hi: 'SQLite mein paanchon match: _ space se match karta hai, aur wahan LIKE case ignore karta hai ("data").' } },
    ] },

    { h: { en: 'Practice: write the query', hi: 'Practice: query likho' } },
    { exercise: {
      task: { en: 'Show the `name` of every student whose name starts with **S**.', hi: 'Har us student ka `name` dikhao jiska naam **S** se shuru hota hai.' },
      starter: 'SELECT name\nFROM students\n',
      expect: "SELECT name FROM students WHERE name LIKE 'S%';",
      solution: "SELECT name\nFROM students\nWHERE name LIKE 'S%';",
    } },
    { exercise: {
      task: { en: 'Show the `name` and `city` of students whose **city ends with "a"**.', hi: 'Un students ka `name` aur `city` dikhao jinki **city "a" par khatam** hoti hai.' },
      starter: 'SELECT name, city\nFROM students\n',
      expect: "SELECT name, city FROM students WHERE city LIKE '%a';",
      solution: "SELECT name, city\nFROM students\nWHERE city LIKE '%a';",
    } },
    { exercise: {
      task: { en: 'Show the `name` and `price` of products whose name **contains "lamp" or "stand"**.', hi: 'Un products ka `name` aur `price` dikhao jinke naam mein **"lamp" ya "stand"** hai.' },
      starter: 'SELECT name, price\nFROM products\n',
      expect: "SELECT name, price FROM products WHERE name LIKE '%lamp%' OR name LIKE '%stand%';",
      solution: "SELECT name, price\nFROM products\nWHERE name LIKE '%lamp%'\n   OR name LIKE '%stand%';",
    } },
    { exercise: {
      task: { en: 'Show the `name` of employees whose name has **"a" as the second letter**.', hi: 'Un employees ka `name` dikhao jinke naam ka **doosra letter "a"** hai.' },
      starter: 'SELECT name\nFROM employees\n',
      expect: "SELECT name FROM employees WHERE name LIKE '_a%';",
      solution: "SELECT name\nFROM employees\nWHERE name LIKE '_a%';",
    } },
    { exercise: {
      task: { en: 'Show the `name` and `course` of students whose course does **not** contain "Science".', hi: 'Un students ka `name` aur `course` dikhao jinke course mein "Science" **nahi** hai.' },
      starter: 'SELECT name, course\nFROM students\n',
      expect: "SELECT name, course FROM students WHERE course NOT LIKE '%Science%';",
      solution: "SELECT name, course\nFROM students\nWHERE course NOT LIKE '%Science%';",
    } },
    { exercise: {
      task: { en: 'Show the `name` and `joined_on` of employees who joined in the **year 2020**.', hi: '**2020** mein jude employees ka `name` aur `joined_on` dikhao.' },
      starter: 'SELECT name, joined_on\nFROM employees\n',
      expect: "SELECT name, joined_on FROM employees WHERE joined_on LIKE '2020%';",
      solution: "SELECT name, joined_on\nFROM employees\nWHERE joined_on LIKE '2020%';",
    } },
    { exercise: {
      task: { en: 'Show the `name` and `city` of customers whose city has **exactly 5 letters**.', hi: 'Un customers ka `name` aur `city` dikhao jinki city mein **bilkul 5 letters** hain.' },
      starter: 'SELECT name, city\nFROM customers\n',
      expect: "SELECT name, city FROM customers WHERE city LIKE '_____';",
      solution: "SELECT name, city\nFROM customers\nWHERE city LIKE '_____';",
    } },
    { exercise: {
      task: { en: 'Show the `name` and `marks` of students whose name **starts with A** and whose marks are **more than 80**.', hi: 'Un students ka `name` aur `marks` dikhao jinka naam **A se shuru** hota hai aur marks **80 se zyada** hain.' },
      starter: 'SELECT name, marks\nFROM students\n',
      expect: "SELECT name, marks FROM students WHERE name LIKE 'A%' AND marks > 80;",
      solution: "SELECT name, marks\nFROM students\nWHERE name LIKE 'A%'\n  AND marks > 80;",
    } },
    { exercise: {
      task: { en: 'Show `name`, `department` and `salary` of employees in a department starting with **"S"** (Sales or Support) who earn **at least 55000**, highest salary first.', hi: 'Un employees ka `name`, `department` aur `salary` dikhao jinka department **"S"** se shuru hota hai (Sales ya Support) aur jo **kam se kam 55000** kamate hain, sabse zyada salary pehle.' },
      starter: 'SELECT name, department, salary\nFROM employees\n',
      expect: "SELECT name, department, salary FROM employees WHERE department LIKE 'S%' AND salary >= 55000 ORDER BY salary DESC;",
      solution: "SELECT name, department, salary\nFROM employees\nWHERE department LIKE 'S%'\n  AND salary >= 55000\nORDER BY salary DESC;",
    } },
    { exercise: {
      task: { en: 'Mixed: show `name`, `city` and `course` of students who live in a city starting with **"K" or ending with "bad"**, **and** whose course contains **"Learning" or "Science"**. Use brackets.', hi: 'Mixed: un students ka `name`, `city` aur `course` dikhao jo aisi city mein rehte hain jo **"K" se shuru ya "bad" par khatam** ho, **aur** jinke course mein **"Learning" ya "Science"** ho. Brackets use karo.' },
      starter: 'SELECT name, city, course\nFROM students\n',
      expect: "SELECT name, city, course FROM students WHERE (city LIKE 'K%' OR city LIKE '%bad') AND (course LIKE '%Learning%' OR course LIKE '%Science%');",
      solution: "SELECT name, city, course\nFROM students\nWHERE (city LIKE 'K%' OR city LIKE '%bad')\n  AND (course LIKE '%Learning%' OR course LIKE '%Science%');",
    } },
      task('Show `full_name` and `email` of contacts whose email ends with **gmail.com** (any case: LIKE ignores case here).', 'Jinka email **gmail.com** par khatam ho (case koi bhi: yahan LIKE case ignore karta hai) un contacts ka `full_name` aur `email`.', c`SELECT full_name, email FROM contacts WHERE email LIKE '%gmail.com';`),
    task('Show `full_name` and `phone` of contacts whose phone **starts with +91**.', 'Jinka phone **+91 se shuru** hota hai un contacts ka `full_name` aur `phone`.', c`SELECT full_name, phone FROM contacts WHERE phone LIKE '+91%';`),
    task('Show `id`, `rep` and `product` of sales by reps whose name **ends with "a"**.', 'Jin reps ka naam **"a" par khatam** hota hai unki sales ka `id`, `rep`, `product`.', c`SELECT id, rep, product FROM sales WHERE rep LIKE '%a';`),
    task('Show `id`, `sale_date` and `amount` of sales made in **March 2026** using LIKE on the date.', 'Date par LIKE lagakar **March 2026** ki sales ka `id`, `sale_date`, `amount`.', c`SELECT id, sale_date, amount FROM sales WHERE sale_date LIKE '2026-03-%';`),
    task('Show the `title` of courses whose title has **"a" as the second letter** or **contains "Learn"**.', 'Jin courses ke title ka **doosra letter "a"** ho ya title mein **"Learn"** ho unke `title`.', c`SELECT title FROM courses WHERE title LIKE '_a%' OR title LIKE '%Learn%';`),
    task('Show `name` and `location` of departments whose name **does not contain the letter "e"**.', 'Jin departments ke naam mein **"e" letter nahi** hai unka `name` aur `location`.', c`SELECT name, location FROM departments WHERE name NOT LIKE '%e%';`),
    task('Show `name` of products whose name has **at least two words** (contains a space).', 'Jin products ke naam mein **kam se kam do shabd** hain (space hai) unke `name`.', c`SELECT name FROM products WHERE name LIKE '% %';`),
    task('Show `name` and `price` of products whose price has **exactly three digits and ends in 9** (`price LIKE \'__9\'`).', 'Jinka price **bilkul teen digit ka aur 9 par khatam** ho (`price LIKE \'__9\'`) un products ka `name`, `price`.', c`SELECT name, price FROM products WHERE price LIKE '__9';`),
    task('Show `name` and `city` of employees whose city **starts with B, H or P** (three LIKEs joined by OR).', 'Jin employees ki city **B, H ya P se shuru** ho (OR se jude teen LIKE) unka `name` aur `city`.', c`SELECT name, city FROM employees WHERE city LIKE 'B%' OR city LIKE 'H%' OR city LIKE 'P%';`),
    task('Show `id`, `account` and `txn_date` of transactions dated in **January** whose account **ends with 1 or 3**.', '**January** ki un transactions ka `id`, `account`, `txn_date` jinka account **1 ya 3 par khatam** ho.', c`SELECT id, account, txn_date FROM transactions WHERE txn_date LIKE '2026-01-%' AND (account LIKE '%1' OR account LIKE '%3');`),
  ],
};
