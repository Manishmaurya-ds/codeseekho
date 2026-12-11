// Python › Files › 4. Databases from Python with sqlite3. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'sqlite-python',
  title: { en: 'Databases from Python: sqlite3, safe queries, transactions and pandas', hi: 'Python se databases: sqlite3, surakshit queries, transactions aur pandas' },
  blocks: [
    { en: `When data grows beyond a few files, or several parts of a program (or several users) need to read and change it safely, you want a **database**. **SQLite** is a complete SQL database stored in **one file**, and Python includes the \`sqlite3\` module, so there is nothing to install.

SQLite runs inside every Android and iPhone, every web browser, many desktop apps and countless small websites. Learning it also teaches the pattern used for **every** database from Python (MySQL, PostgreSQL, SQL Server): they all follow the same DB-API.

| Step | Code |
|---|---|
| Connect (creates the file if needed) | \`conn = sqlite3.connect("school.db")\` or \`":memory:"\` for a temporary database |
| Run SQL | \`conn.execute(sql, params)\` (or via a cursor: \`cur = conn.cursor()\`) |
| Many rows at once | \`conn.executemany(sql, list_of_tuples)\`, \`conn.executescript(many_statements)\` |
| Read results | iterate, or \`fetchone()\`, \`fetchall()\`, \`fetchmany(n)\` |
| Save changes | \`conn.commit()\` (or \`with conn:\` which commits, or rolls back on error) |
| Close | \`conn.close()\` |

**The most important rule:** never build SQL by pasting values into the string (f-strings, \`+\`). Use **placeholders** (\`?\` or \`:name\`) and pass the values separately. Otherwise you get **SQL injection**, one of the most common security holes on the web.

(The SQL language itself, SELECT, JOIN, GROUP BY and so on, is taught in the SQL course; here we focus on using it from Python.)`,
      hi: `Jab data kuch files se bada ho jaaye, ya program ke kai hisson (ya kai users) ko use surakshit roop se padhna aur badalna ho, tab **database** chahiye. **SQLite** **ek file** mein rakha poora SQL database hai, aur Python mein \`sqlite3\` module shaamil hai, isliye kuch install nahi karna.

SQLite har Android aur iPhone, har web browser, kai desktop apps aur anginat chhoti websites ke andar chalta hai. Ise seekhne se Python se **har** database (MySQL, PostgreSQL, SQL Server) ka pattern bhi aata hai: sab ek hi DB-API follow karte hain.

| Kadam | Code |
|---|---|
| Connect (zaroorat ho to file banata hai) | \`conn = sqlite3.connect("school.db")\` ya temporary database ke liye \`":memory:"\` |
| SQL chalao | \`conn.execute(sql, params)\` (ya cursor se: \`cur = conn.cursor()\`) |
| Ek saath kai rows | \`conn.executemany(sql, list_of_tuples)\`, \`conn.executescript(many_statements)\` |
| Results padho | loop, ya \`fetchone()\`, \`fetchall()\`, \`fetchmany(n)\` |
| Badlaav save | \`conn.commit()\` (ya \`with conn:\` jo commit karta hai, ya error par rollback) |
| Band karo | \`conn.close()\` |

**Sabse zaroori niyam:** values ko string mein chipka kar (f-strings, \`+\`) SQL kabhi mat banao. **Placeholders** (\`?\` ya \`:name\`) use karo aur values alag do. Warna **SQL injection** hota hai, web ki sabse aam security kamiyon mein se ek.

(SQL bhasha khud, SELECT, JOIN, GROUP BY wagairah, SQL course mein padhayi gayi hai; yahan Python se use karne par dhyaan hai.)` },

    { h: { en: 'Create, insert, query, update, delete', hi: 'Create, insert, query, update, delete' } },
    { title: { en: 'A students table from start to finish', hi: 'Shuru se ant tak students table' },
      code: c`import sqlite3

conn = sqlite3.connect("school.db")
cur = conn.cursor()
cur.execute("""CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    city TEXT,
    marks INTEGER CHECK (marks BETWEEN 0 AND 100)
)""")
cur.execute("DELETE FROM students")      # start empty each time you run this example

cur.execute("INSERT INTO students (name, city, marks) VALUES (?, ?, ?)", ("Asha", "Patna", 91))
print(cur.rowcount)
rows = [("Ravi", "Varanasi", 78), ("Meena", "Patna", 85), ("Arjun", "Lucknow", 62)]
cur.executemany("INSERT INTO students (name, city, marks) VALUES (?, ?, ?)", rows)
conn.commit()
print(cur.rowcount)

for row in cur.execute("SELECT name, marks FROM students WHERE marks >= ? ORDER BY marks DESC", (80,)):
    print(row)
print(cur.execute("SELECT COUNT(*), AVG(marks) FROM students").fetchone())
print(cur.execute("SELECT city, COUNT(*) FROM students GROUP BY city ORDER BY city").fetchall())

cur.execute("UPDATE students SET marks = marks + 5 WHERE city = ?", ("Lucknow",))
print(cur.rowcount, cur.execute("SELECT marks FROM students WHERE name = ?", ("Arjun",)).fetchone()[0])
cur.execute("DELETE FROM students WHERE marks < ?", (70,))
print(cur.rowcount)
conn.commit()
conn.close()` },
    { how: { en: `- **Line 3** opens (or creates) the file school.db.
- **Lines 5–10** a table with a primary key that numbers itself, a required name and a **CHECK** rule the database enforces for you. \`IF NOT EXISTS\` makes the script safe to run twice.
- **Line 13** \`?\` placeholders, values in a tuple. \`rowcount\` → 1 row inserted.
- **Lines 15–18** \`executemany\` inserts all three; nothing is permanent until \`commit()\` → 3.
- **Lines 20–21** iterating over the cursor gives each row as a **tuple** → ('Asha', 91) / ('Meena', 85). Note \`(80,)\`: a one-item tuple needs the comma.
- **Line 22** \`fetchone()\` returns one row → (4, 79.0).
- **Line 23** \`fetchall()\` returns a list of rows → [('Lucknow', 1), ('Patna', 2), ('Varanasi', 1)].
- **Lines 25–28** UPDATE and DELETE report how many rows they changed → 1 67, then 1 (Arjun now has 67 < 70).`,
      hi: `- **Line 3** file school.db kholta (ya banata) hai.
- **Line 5–10** khud number dene wali primary key, zaroori name aur database dwara laagu **CHECK** niyam wali table. \`IF NOT EXISTS\` script ko do baar chalaana surakshit banata hai.
- **Line 13** \`?\` placeholders, values tuple mein. \`rowcount\` → 1 row insert.
- **Line 15–18** \`executemany\` teeno daalta hai; \`commit()\` tak kuch pakka nahi → 3.
- **Line 20–21** cursor par loop har row **tuple** mein deta hai → ('Asha', 91) / ('Meena', 85). \`(80,)\` dekho: ek item wale tuple ko comma chahiye.
- **Line 22** \`fetchone()\` ek row → (4, 79.0).
- **Line 23** \`fetchall()\` rows ki list → [('Lucknow', 1), ('Patna', 2), ('Varanasi', 1)].
- **Line 25–28** UPDATE aur DELETE batate hain kitni rows badli → 1 67, phir 1 (Arjun ke ab 67 < 70).` } },

    { h: { en: 'Transactions, rows as dicts, and SQL injection', hi: 'Transactions, dict jaisi rows, aur SQL injection' } },
    { title: { en: 'A money transfer that is all-or-nothing', hi: 'Sab-ya-kuch-nahi wala paisa transfer' },
      code: c`import sqlite3

conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row
conn.executescript("""
CREATE TABLE accounts (name TEXT PRIMARY KEY, balance INTEGER NOT NULL CHECK (balance >= 0));
INSERT INTO accounts VALUES ('Asha', 500), ('Ravi', 100);
""")

def transfer(conn, src, dst, amount):
    try:
        with conn:
            conn.execute("UPDATE accounts SET balance = balance + ? WHERE name = ?", (amount, dst))
            conn.execute("UPDATE accounts SET balance = balance - ? WHERE name = ?", (amount, src))
        return "ok"
    except sqlite3.IntegrityError as e:
        return f"failed: {type(e).__name__}"

print(transfer(conn, "Asha", "Ravi", 200))
print(transfer(conn, "Ravi", "Asha", 1000))
for r in conn.execute("SELECT * FROM accounts ORDER BY name"):
    print(r["name"], r["balance"], dict(r))

name = "x' OR '1'='1"
print(conn.execute(f"SELECT COUNT(*) FROM accounts WHERE name = '{name}'").fetchone()[0],
      conn.execute("SELECT COUNT(*) FROM accounts WHERE name = ?", (name,)).fetchone()[0])
print(conn.execute("SELECT balance FROM accounts WHERE name = :n", {"n": "Asha"}).fetchone()["balance"])` },
    { how: { en: `- **Line 3** \`":memory:"\` is a database that lives only in RAM: perfect for tests and examples.
- **Line 4** \`row_factory = sqlite3.Row\` makes rows readable by **column name** (\`r["name"]\`) and convertible to dicts.
- **Lines 12–14** \`with conn:\` is a **transaction**: if everything succeeds it commits; if anything raises, it **rolls back** every change inside it.
- **Line 19** Asha → Ravi 200 works → ok.
- **Line 20** Ravi → Asha 1000: the first UPDATE adds 1000 to Asha, then taking 1000 from Ravi breaks the CHECK rule → IntegrityError → the whole transfer is undone → failed: IntegrityError. Without the transaction, Asha would have kept money that never left Ravi!
- **Lines 21–22** → Asha 300 {'name': 'Asha', 'balance': 300} / Ravi 300 {...}.
- **Lines 24–26** **SQL injection**: pasting the attacker's text into the SQL turns the condition into "name = 'x' OR '1'='1'", which is true for **every** row → 2. With a placeholder, the text is just a value that matches nothing → 0. On a login page, the first version lets anyone in.
- **Line 27** named placeholders \`:n\` take a dict → 300.`,
      hi: `- **Line 3** \`":memory:"\` sirf RAM mein rehne wala database: tests aur examples ke liye badhiya.
- **Line 4** \`row_factory = sqlite3.Row\` rows ko **column naam** se padhne laayak (\`r["name"]\`) aur dict mein badalne laayak banata hai.
- **Line 12–14** \`with conn:\` ek **transaction** hai: sab safal ho to commit; kuch bhi error de to andar ke har badlaav ka **rollback**.
- **Line 19** Asha → Ravi 200 chalta hai → ok.
- **Line 20** Ravi → Asha 1000: pehla UPDATE Asha mein 1000 jodta hai, phir Ravi se 1000 lena CHECK niyam todta hai → IntegrityError → poora transfer undo → failed: IntegrityError. Transaction ke bina Asha ke paas wo paisa reh jaata jo Ravi se kabhi nikla hi nahi!
- **Line 21–22** → Asha 300 {'name': 'Asha', 'balance': 300} / Ravi 300 {...}.
- **Line 24–26** **SQL injection**: hamlavar ka text SQL mein chipkaane se condition "name = 'x' OR '1'='1'" ban jaati hai, jo **har** row ke liye sach → 2. Placeholder ke saath text sirf ek value hai jo kuch match nahi karti → 0. Login page par pehla version kisi ko bhi andar aane deta hai.
- **Line 27** named placeholders \`:n\` dict lete hain → 300.` } },

    { h: { en: 'JOINs and pandas with SQLite', hi: 'SQLite ke saath JOINs aur pandas' } },
    { title: { en: 'Reports straight into DataFrames', hi: 'Reports seedhe DataFrames mein' },
      code: c`import sqlite3
import pandas as pd

conn = sqlite3.connect(":memory:")
conn.executescript("""
CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT);
CREATE TABLE enrolments (student TEXT, course_id INTEGER REFERENCES courses(id), score INTEGER);
INSERT INTO courses VALUES (1, 'Python'), (2, 'SQL'), (3, 'DSA');
INSERT INTO enrolments VALUES ('Asha', 1, 90), ('Asha', 2, 85), ('Ravi', 1, 70), ('Meena', 3, 88), ('Ravi', 3, 60);
""")

q = """SELECT c.title, COUNT(e.student) AS students, ROUND(AVG(e.score), 1) AS avg_score
FROM courses c LEFT JOIN enrolments e ON e.course_id = c.id
GROUP BY c.id ORDER BY avg_score DESC"""
for row in conn.execute(q):
    print(row)

df = pd.read_sql_query("SELECT student, SUM(score) AS total FROM enrolments GROUP BY student ORDER BY total DESC", conn)
print(df.to_dict("records"))

new = pd.DataFrame({"student": ["Kiran"], "course_id": [2], "score": [95]})
new.to_sql("enrolments", conn, if_exists="append", index=False)
print(conn.execute("SELECT COUNT(*) FROM enrolments").fetchone()[0])
print([r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type = 'table'")])` },
    { how: { en: `- **Lines 5–10** \`executescript\` runs several statements at once (only for trusted, fixed SQL: it takes no placeholders).
- **Lines 12–16** a JOIN with aggregates → ('SQL', 1, 85.0) / ('Python', 2, 80.0) / ('DSA', 2, 74.0).
- **Line 18** \`pd.read_sql_query(sql, conn)\` returns a DataFrame directly (also accepts \`params=\`) → [{'student': 'Asha', 'total': 175}, {'student': 'Ravi', 'total': 130}, {'student': 'Meena', 'total': 88}].
- **Lines 21–23** \`DataFrame.to_sql\` writes a DataFrame into a table (\`if_exists="append"\`, \`"replace"\` or \`"fail"\`) → 6 rows.
- **Line 24** SQLite's own catalogue \`sqlite_master\` lists the tables → ['courses', 'enrolments'].
- **Other databases:** for MySQL use \`mysql-connector-python\` or \`PyMySQL\`, for PostgreSQL \`psycopg\`; the code looks the same (connect, cursor, execute with placeholders, commit), though some use \`%s\` instead of \`?\`. Bigger apps often use an **ORM** like SQLAlchemy or Django's, which writes the SQL for you.`,
      hi: `- **Line 5–10** \`executescript\` ek saath kai statements chalata hai (sirf bharose wale, fixed SQL ke liye: ye placeholders nahi leta).
- **Line 12–16** aggregates ke saath JOIN → ('SQL', 1, 85.0) / ('Python', 2, 80.0) / ('DSA', 2, 74.0).
- **Line 18** \`pd.read_sql_query(sql, conn)\` seedha DataFrame lautata hai (\`params=\` bhi leta hai) → [{'student': 'Asha', 'total': 175}, {'student': 'Ravi', 'total': 130}, {'student': 'Meena', 'total': 88}].
- **Line 21–23** \`DataFrame.to_sql\` DataFrame ko table mein likhta hai (\`if_exists="append"\`, \`"replace"\` ya \`"fail"\`) → 6 rows.
- **Line 24** SQLite ka apna catalogue \`sqlite_master\` tables batata hai → ['courses', 'enrolments'].
- **Doosre databases:** MySQL ke liye \`mysql-connector-python\` ya \`PyMySQL\`, PostgreSQL ke liye \`psycopg\`; code ek jaisa dikhta hai (connect, cursor, placeholders ke saath execute, commit), bas kuch \`?\` ki jagah \`%s\` use karte hain. Badi apps aksar SQLAlchemy ya Django jaisa **ORM** use karti hain, jo SQL aapke liye likhta hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import sqlite3\nc = sqlite3.connect(":memory:")\nc.execute("CREATE TABLE t (x)")\nc.executemany("INSERT INTO t VALUES (?)", [(1,), (2,), (3,)])\nprint(c.execute("SELECT SUM(x) FROM t").fetchone())', answer: '(6,)', out: true, why: { en: 'fetchone returns a tuple.', hi: 'fetchone tuple lautata hai.' } },
      { q: { en: 'Which line is safe from SQL injection?', hi: 'Kaunsi line SQL injection se surakshit hai?' }, options: ['conn.execute("SELECT * FROM users WHERE name = ?", (name,))', 'conn.execute(f"SELECT * FROM users WHERE name = \'{name}\'")', 'conn.execute("SELECT * FROM users WHERE name = \'" + name + "\'")'], answer: 0, why: { en: 'Placeholders keep values out of the SQL text.', hi: 'Placeholders values ko SQL text se bahar rakhte hain.' } },
      { q: { en: 'You inserted rows but forgot `commit()` and closed the connection. What happens?', hi: 'Rows daali par `commit()` bhool kar connection band kiya. Kya hoga?' }, options: [{ en: 'The inserts are lost', hi: 'Inserts kho jaate hain' }, { en: 'They are saved automatically', hi: 'Apne aap save hote hain' }], answer: 0, why: { en: 'Uncommitted changes are rolled back.', hi: 'Bina commit ke badlaav rollback hote hain.' } },
      { q: { en: 'What does `with conn:` do?', hi: '`with conn:` kya karta hai?' }, options: [{ en: 'Commits if the block succeeds, rolls back if it raises', hi: 'Block safal ho to commit, error par rollback' }, { en: 'Closes the connection', hi: 'Connection band karta hai' }, { en: 'Creates a new database', hi: 'Naya database banata hai' }], answer: 0, why: { en: 'It does not close the connection.', hi: 'Ye connection band nahi karta.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { en: `In each exercise, \`make_db()\` (given in the starter where needed) returns a fresh in-memory database with this table:
\`books(id INTEGER PRIMARY KEY, title TEXT, author TEXT, year INTEGER, price REAL, stock INTEGER)\`.`,
      hi: `Har exercise mein \`make_db()\` (zaroorat par starter mein diya) is table ke saath naya in-memory database lautata hai:
\`books(id INTEGER PRIMARY KEY, title TEXT, author TEXT, year INTEGER, price REAL, stock INTEGER)\`.` },
    { exercise: { task: { en: 'Write `make_db()` that connects to `":memory:"`, creates the `books` table described above and returns the connection.', hi: '`make_db()` likho jo `":memory:"` se connect kare, upar bataayi `books` table banaye aur connection lautaye.' }, starter: 'import sqlite3\n\ndef make_db():\n    pass\n',
      test: c`conn = make_db()
cols = [r[1] for r in conn.execute("PRAGMA table_info(books)")]
assert cols == ["id", "title", "author", "year", "price", "stock"] and conn.execute("SELECT COUNT(*) FROM books").fetchone() == (0,)`, solution: 'import sqlite3\n\ndef make_db():\n    conn = sqlite3.connect(":memory:")\n    conn.execute("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT, year INTEGER, price REAL, stock INTEGER)")\n    return conn' } },
    { exercise: { task: { en: 'Write `add_book(conn, title, author, year, price, stock)` that inserts one book with `?` placeholders, commits, and returns the new row\'s id (`cursor.lastrowid`).', hi: '`add_book(conn, title, author, year, price, stock)` likho jo `?` placeholders se ek book daale, commit kare, aur nayi row ki id (`cursor.lastrowid`) lautaye.' }, starter: 'import sqlite3\n\ndef make_db():\n    conn = sqlite3.connect(":memory:")\n    conn.execute("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT, year INTEGER, price REAL, stock INTEGER)")\n    return conn\n\ndef add_book(conn, title, author, year, price, stock):\n    pass\n',
      test: c`import linecache
assert "?" in "".join(linecache.getlines("main.py")) and "f\"INSERT" not in "".join(linecache.getlines("main.py"))
conn = make_db()
assert add_book(conn, "Python Basics", "A. Rao", 2021, 299.0, 5) == 1 and add_book(conn, "Data's Story", "B. Sen", 2019, 450.0, 0) == 2
assert conn.execute("SELECT title FROM books WHERE id = 2").fetchone()[0] == "Data's Story"`, solution: 'import sqlite3\n\ndef make_db():\n    conn = sqlite3.connect(":memory:")\n    conn.execute("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT, year INTEGER, price REAL, stock INTEGER)")\n    return conn\n\ndef add_book(conn, title, author, year, price, stock):\n    cur = conn.execute("INSERT INTO books (title, author, year, price, stock) VALUES (?, ?, ?, ?, ?)", (title, author, year, price, stock))\n    conn.commit()\n    return cur.lastrowid' } },
    { exercise: { task: { en: 'Write `load_books(conn, rows)` that inserts a list of `(title, author, year, price, stock)` tuples with one `executemany` call, commits, and returns the number of books now in the table.', hi: '`load_books(conn, rows)` likho jo `(title, author, year, price, stock)` tuples ki list ek `executemany` call se daale, commit kare, aur table mein ab kitni books hain wo lautaye.' }, starter: 'import sqlite3\n\ndef make_db():\n    conn = sqlite3.connect(":memory:")\n    conn.execute("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT, year INTEGER, price REAL, stock INTEGER)")\n    return conn\n\ndef load_books(conn, rows):\n    pass\n',
      test: c`import linecache
assert "executemany" in "".join(linecache.getlines("main.py"))
conn = make_db()
assert load_books(conn, [("A", "X", 2020, 100.0, 1), ("B", "Y", 2021, 200.0, 2)]) == 2 and load_books(conn, [("C", "X", 2022, 50.0, 0)]) == 3`, solution: 'import sqlite3\n\ndef make_db():\n    conn = sqlite3.connect(":memory:")\n    conn.execute("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT, year INTEGER, price REAL, stock INTEGER)")\n    return conn\n\ndef load_books(conn, rows):\n    conn.executemany("INSERT INTO books (title, author, year, price, stock) VALUES (?, ?, ?, ?, ?)", rows)\n    conn.commit()\n    return conn.execute("SELECT COUNT(*) FROM books").fetchone()[0]' } },
    { exercise: { task: { en: 'Write `books_by(conn, author)` returning the titles by that author, sorted by year (oldest first), as a list of strings. Use a placeholder.', hi: '`books_by(conn, author)` likho jo us author ki titles year ke kram (purani pehle) mein strings ki list lautaye. Placeholder use karo.' }, starter: 'def books_by(conn, author):\n    pass\n',
      test: c`import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT, year INTEGER, price REAL, stock INTEGER)")
conn.executemany("INSERT INTO books (title, author, year, price, stock) VALUES (?, ?, ?, ?, ?)", [("Late", "Rao", 2023, 1, 1), ("Early", "Rao", 2010, 1, 1), ("Other", "Sen", 2015, 1, 1), ("Mid", "Rao", 2018, 1, 1)])
assert books_by(conn, "Rao") == ["Early", "Mid", "Late"] and books_by(conn, "Nobody") == [] and books_by(conn, "x' OR '1'='1") == []`, solution: 'def books_by(conn, author):\n    rows = conn.execute("SELECT title FROM books WHERE author = ? ORDER BY year", (author,))\n    return [title for (title,) in rows]' } },
    { exercise: { task: { en: 'Write `price_stats(conn)` returning `(count, min_price, max_price, avg_price)` of books **in stock** (stock > 0), with the average rounded to 2, using one SQL query.', hi: 'Ek SQL query se `price_stats(conn)` likho jo **stock mein** (stock > 0) books ka `(count, min_price, max_price, avg_price)` lautaye, average 2 round.' }, starter: 'def price_stats(conn):\n    pass\n',
      test: c`import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT, year INTEGER, price REAL, stock INTEGER)")
conn.executemany("INSERT INTO books (title, author, year, price, stock) VALUES (?, ?, ?, ?, ?)", [("A", "X", 1, 100.0, 2), ("B", "X", 1, 250.0, 1), ("C", "Y", 1, 999.0, 0), ("D", "Y", 1, 175.5, 4)])
assert price_stats(conn) == (3, 100.0, 250.0, 175.17)`, solution: 'def price_stats(conn):\n    return conn.execute("SELECT COUNT(*), MIN(price), MAX(price), ROUND(AVG(price), 2) FROM books WHERE stock > 0").fetchone()' } },
    { exercise: { task: { en: 'Write `sell(conn, book_id, qty)`: inside `with conn:`, reduce stock by qty only if enough stock exists (use `WHERE id = ? AND stock >= ?`). Return True if a row was updated (`rowcount == 1`), else False.', hi: '`sell(conn, book_id, qty)` likho: `with conn:` ke andar stock qty se tabhi ghatao jab kaafi stock ho (`WHERE id = ? AND stock >= ?` use karo). Row update hui (`rowcount == 1`) to True, warna False.' }, starter: 'def sell(conn, book_id, qty):\n    pass\n',
      test: c`import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT, year INTEGER, price REAL, stock INTEGER)")
conn.execute("INSERT INTO books VALUES (1, 'A', 'X', 2020, 100, 5)"); conn.commit()
assert sell(conn, 1, 3) is True and sell(conn, 1, 3) is False and sell(conn, 1, 2) is True and sell(conn, 99, 1) is False
assert conn.execute("SELECT stock FROM books WHERE id = 1").fetchone()[0] == 0`, solution: 'def sell(conn, book_id, qty):\n    with conn:\n        cur = conn.execute("UPDATE books SET stock = stock - ? WHERE id = ? AND stock >= ?", (qty, book_id, qty))\n    return cur.rowcount == 1' } },
    { exercise: { task: { en: 'Write `apply_discount(conn, author, percent)` that lowers the price of that author\'s books by `percent` (rounded to 2 in SQL with ROUND), commits, and returns how many books changed.', hi: '`apply_discount(conn, author, percent)` likho jo us author ki books ka daam `percent` se ghataye (SQL mein ROUND se 2 round), commit kare, aur kitni books badli wo lautaye.' }, starter: 'def apply_discount(conn, author, percent):\n    pass\n',
      test: c`import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT, year INTEGER, price REAL, stock INTEGER)")
conn.executemany("INSERT INTO books (title, author, year, price, stock) VALUES (?, ?, ?, ?, ?)", [("A", "Rao", 1, 199.0, 1), ("B", "Rao", 1, 50.0, 1), ("C", "Sen", 1, 80.0, 1)])
assert apply_discount(conn, "Rao", 10) == 2
assert [r[0] for r in conn.execute("SELECT price FROM books ORDER BY id")] == [179.1, 45.0, 80.0]`, solution: 'def apply_discount(conn, author, percent):\n    cur = conn.execute("UPDATE books SET price = ROUND(price * (100 - ?) / 100.0, 2) WHERE author = ?", (percent, author))\n    conn.commit()\n    return cur.rowcount' } },
    { exercise: { task: { en: 'Write `remove_out_of_stock(conn)` deleting books with stock 0, committing, and returning the titles that were removed (sorted). Select them first, then delete.', hi: '`remove_out_of_stock(conn)` likho jo stock 0 wali books delete kare, commit kare, aur hataayi gayi titles (sorted) lautaye. Pehle select karo, phir delete.' }, starter: 'def remove_out_of_stock(conn):\n    pass\n',
      test: c`import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT, year INTEGER, price REAL, stock INTEGER)")
conn.executemany("INSERT INTO books (title, author, year, price, stock) VALUES (?, ?, ?, ?, ?)", [("Z", "X", 1, 1, 0), ("A", "X", 1, 1, 3), ("M", "Y", 1, 1, 0)])
assert remove_out_of_stock(conn) == ["M", "Z"] and conn.execute("SELECT COUNT(*) FROM books").fetchone()[0] == 1 and remove_out_of_stock(conn) == []`, solution: 'def remove_out_of_stock(conn):\n    titles = sorted(t for (t,) in conn.execute("SELECT title FROM books WHERE stock = 0"))\n    conn.execute("DELETE FROM books WHERE stock = 0")\n    conn.commit()\n    return titles' } },
    { exercise: { task: { en: 'Write `as_dicts(conn, sql, params=())` that runs a query and returns a list of dicts (column name → value) using `conn.row_factory = sqlite3.Row` (or `cursor.description`).', hi: '`as_dicts(conn, sql, params=())` likho jo query chala kar dicts ki list (column naam → value) lautaye, `conn.row_factory = sqlite3.Row` (ya `cursor.description`) se.' }, starter: 'import sqlite3\n\ndef as_dicts(conn, sql, params=()):\n    pass\n',
      test: c`import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE t (name TEXT, marks INTEGER)")
conn.executemany("INSERT INTO t VALUES (?, ?)", [("Asha", 91), ("Ravi", 78)])
assert as_dicts(conn, "SELECT * FROM t ORDER BY marks DESC") == [{"name": "Asha", "marks": 91}, {"name": "Ravi", "marks": 78}]
assert as_dicts(conn, "SELECT name FROM t WHERE marks < ?", (80,)) == [{"name": "Ravi"}]`, solution: 'import sqlite3\n\ndef as_dicts(conn, sql, params=()):\n    conn.row_factory = sqlite3.Row\n    return [dict(row) for row in conn.execute(sql, params)]' } },
    { exercise: { task: { en: 'Write `search_title(conn, word)` returning titles containing `word` anywhere, case-insensitively, using `LIKE ?` with the pattern built in Python (`f"%{word}%"`) and passed as a parameter. Sorted by title.', hi: '`search_title(conn, word)` likho jo kahin bhi `word` wali titles lautaye, case-insensitive, `LIKE ?` se, pattern Python mein banaakar (`f"%{word}%"`) parameter ki tarah bhejo. Title ke kram mein.' }, starter: 'def search_title(conn, word):\n    pass\n',
      test: c`import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT, year INTEGER, price REAL, stock INTEGER)")
conn.executemany("INSERT INTO books (title) VALUES (?)", [("Learning Python",), ("python for Data",), ("SQL Basics",), ("Pythonic Code",)])
assert search_title(conn, "python") == ["Learning Python", "Pythonic Code", "python for Data"] and search_title(conn, "java") == []`, solution: 'def search_title(conn, word):\n    rows = conn.execute("SELECT title FROM books WHERE title LIKE ? ORDER BY title", (f"%{word}%",))\n    return [t for (t,) in rows]' } },
    { exercise: { task: { en: 'Prove the injection problem: write `count_unsafe(conn, name)` that builds the SQL with an f-string (unsafe!) and `count_safe(conn, name)` that uses a placeholder; both return how many `users` rows match the name.', hi: 'Injection problem saabit karo: `count_unsafe(conn, name)` likho jo f-string se SQL banaye (asurakshit!) aur `count_safe(conn, name)` jo placeholder use kare; dono naam se match hone wali `users` rows ki ginti lautayein.' }, starter: 'def count_unsafe(conn, name):\n    pass\n\ndef count_safe(conn, name):\n    pass\n',
      test: c`import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE users (name TEXT, password TEXT)")
conn.executemany("INSERT INTO users VALUES (?, ?)", [("asha", "x"), ("ravi", "y"), ("meena", "z")])
attack = "nobody' OR '1'='1"
assert count_unsafe(conn, "asha") == 1 and count_safe(conn, "asha") == 1
assert count_unsafe(conn, attack) == 3 and count_safe(conn, attack) == 0`, solution: 'def count_unsafe(conn, name):\n    return conn.execute(f"SELECT COUNT(*) FROM users WHERE name = \'{name}\'").fetchone()[0]\n\ndef count_safe(conn, name):\n    return conn.execute("SELECT COUNT(*) FROM users WHERE name = ?", (name,)).fetchone()[0]' } },
    { exercise: { task: { en: 'Atomic batch: write `import_orders(conn, orders)` that inserts every `(item, qty)` into `orders(item TEXT, qty INTEGER CHECK (qty > 0))` inside **one** transaction. If any order is invalid, nothing is inserted and the function returns False; otherwise True.', hi: 'Atomic batch: `import_orders(conn, orders)` likho jo har `(item, qty)` ko `orders(item TEXT, qty INTEGER CHECK (qty > 0))` mein **ek** transaction ke andar daale. Koi order galat ho to kuch nahi daala jaaye aur function False lautaye; warna True.' }, starter: 'import sqlite3\n\ndef import_orders(conn, orders):\n    pass\n',
      test: c`import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE orders (item TEXT, qty INTEGER CHECK (qty > 0))")
assert import_orders(conn, [("pen", 2), ("book", 1)]) is True
assert import_orders(conn, [("bag", 1), ("bad", 0), ("cap", 3)]) is False
assert conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0] == 2`, solution: 'import sqlite3\n\ndef import_orders(conn, orders):\n    try:\n        with conn:\n            conn.executemany("INSERT INTO orders VALUES (?, ?)", orders)\n        return True\n    except sqlite3.IntegrityError:\n        return False' } },
    { exercise: { task: { en: 'Write `top_authors(conn, n)` returning a list of `(author, books, total_stock)` for the `n` authors with the most books (ties by author name), using GROUP BY, ORDER BY and LIMIT with a placeholder.', hi: 'GROUP BY, ORDER BY aur placeholder wale LIMIT se `top_authors(conn, n)` likho jo sabse zyada books wale `n` authors ka `(author, books, total_stock)` list lautaye (barabari par author naam se).' }, starter: 'def top_authors(conn, n):\n    pass\n',
      test: c`import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT, year INTEGER, price REAL, stock INTEGER)")
conn.executemany("INSERT INTO books (title, author, stock) VALUES (?, ?, ?)", [("a", "Sen", 1), ("b", "Rao", 2), ("c", "Rao", 3), ("d", "Das", 5), ("e", "Sen", 0), ("f", "Rao", 1)])
assert top_authors(conn, 2) == [("Rao", 3, 6), ("Sen", 2, 1)] and len(top_authors(conn, 10)) == 3`, solution: 'def top_authors(conn, n):\n    return conn.execute(\n        "SELECT author, COUNT(*) AS books, SUM(stock) FROM books GROUP BY author ORDER BY books DESC, author LIMIT ?",\n        (n,),\n    ).fetchall()' } },
    { exercise: { task: { en: 'JOIN from Python: given tables `students(id, name)` and `marks(student_id, subject, score)`, write `report_card(conn, name)` returning a dict subject → score for that student (empty dict if none).', hi: 'Python se JOIN: tables `students(id, name)` aur `marks(student_id, subject, score)` diye hain; `report_card(conn, name)` likho jo us student ke liye dict subject → score lautaye (kuch na ho to khaali dict).' }, starter: 'def report_card(conn, name):\n    pass\n',
      test: c`import sqlite3
conn = sqlite3.connect(":memory:")
conn.executescript("""CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE marks (student_id INTEGER, subject TEXT, score INTEGER);
INSERT INTO students VALUES (1, 'Asha'), (2, 'Ravi');
INSERT INTO marks VALUES (1, 'Maths', 95), (1, 'Science', 88), (2, 'Maths', 70);""")
assert report_card(conn, "Asha") == {"Maths": 95, "Science": 88} and report_card(conn, "Ravi") == {"Maths": 70} and report_card(conn, "Kiran") == {}`, solution: 'def report_card(conn, name):\n    rows = conn.execute(\n        "SELECT m.subject, m.score FROM marks m JOIN students s ON s.id = m.student_id WHERE s.name = ?",\n        (name,),\n    )\n    return dict(rows)' } },
    { exercise: { task: { en: 'pandas + SQLite: write `csv_to_table(df, conn, table)` that writes the DataFrame into the table (replacing it if it exists, no index) and returns `pd.read_sql_query` of `SELECT city, AVG(marks) AS avg FROM <table> GROUP BY city ORDER BY avg DESC` as a list of `(city, avg)` tuples with avg rounded to 1.', hi: 'pandas + SQLite: `csv_to_table(df, conn, table)` likho jo DataFrame ko table mein likhe (ho to replace, bina index) aur `SELECT city, AVG(marks) AS avg FROM <table> GROUP BY city ORDER BY avg DESC` ka `pd.read_sql_query` `(city, avg)` tuples ki list mein lautaye, avg 1 round.' }, starter: 'import pandas as pd\n\ndef csv_to_table(df, conn, table):\n    pass\n',
      test: c`import sqlite3
import pandas as pd
conn = sqlite3.connect(":memory:")
df = pd.DataFrame({"name": ["A", "B", "C", "D"], "city": ["Patna", "Delhi", "Patna", "Delhi"], "marks": [90, 60, 81, 70]})
assert csv_to_table(df, conn, "students") == [("Patna", 85.5), ("Delhi", 65.0)]
assert csv_to_table(df.head(1), conn, "students") == [("Patna", 90.0)]`, solution: 'import pandas as pd\n\ndef csv_to_table(df, conn, table):\n    df.to_sql(table, conn, if_exists="replace", index=False)\n    out = pd.read_sql_query(f"SELECT city, AVG(marks) AS avg FROM {table} GROUP BY city ORDER BY avg DESC", conn)\n    return [(row.city, round(float(row.avg), 1)) for row in out.itertuples()]' } },
  ],
};
