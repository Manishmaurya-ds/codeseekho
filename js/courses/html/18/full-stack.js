export default {
  id: 'full-stack',
  title: { en: 'Full-stack project: the library of a school', hi: 'Full-stack project: school ki library' },
  blocks: [
    { en: `Now all layers work together: HTML for the page, CSS for the look, Python for the thinking, SQL for the memory. The project is a school library: list the books, search, lend, give back.

Build it in this order, always from the inside to the outside:

1. **Tables**: which things are there, how do they belong together?
2. **Functions** in Python: one for each thing a person can do. Test them without any page.
3. **Pages**: show what the functions give.
4. **Rules**: what must never happen? (A book lent twice.)
5. **Look**: only now the CSS.`, hi: `Ab saari paratein saath: page ke liye HTML, look ke liye CSS, sochne ke liye Python, yaad ke liye SQL. Project school library hai: kitaabein dikhao, dhoondho, do, wapas lo.

Isi kram mein banao, hamesha andar se bahar:

1. **Tables**: kaunsi cheezein hain, kaise judi hain?
2. Python ke **functions**: har kaam ke liye ek. Bina page ke test karo.
3. **Pages**: functions jo dein woh dikhao.
4. **Niyam**: kya kabhi nahi hona chahiye? (Ek kitaab do baar di.)
5. **Look**: CSS ab.` },
    { title: { en: 'The finished library', hi: 'Taiyaar library' }, code: `import sqlite3
from html import escape

db = sqlite3.connect(':memory:')
db.executescript('''
CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT);
CREATE TABLE loans (id INTEGER PRIMARY KEY, book_id INTEGER REFERENCES books(id), reader TEXT, given_back INTEGER DEFAULT 0);
INSERT INTO books (title, author) VALUES ('The Jungle Book', 'Rudyard Kipling'), ('Gitanjali', 'Rabindranath Tagore'),
  ('Emma', 'Jane Austen'), ('Around the World in Eighty Days', 'Jules Verne');
''')

def reader_of(book):
    row = db.execute('SELECT reader FROM loans WHERE book_id = ? AND given_back = 0', (book,)).fetchone()
    return row and row[0]

def lend(book, reader):
    if reader_of(book):
        return 'This book is already out'
    db.execute('INSERT INTO loans (book_id, reader) VALUES (?, ?)', (book, reader))
    return 'Enjoy reading'

def give_back(book):
    db.execute('UPDATE loans SET given_back = 1 WHERE book_id = ?', (book,))

def page(search=''):
    rows = db.execute('SELECT id, title, author FROM books WHERE title LIKE ? OR author LIKE ? ORDER BY title', (f'%{search}%',) * 2)
    cards = ''
    for book, title, author in rows:
        who = reader_of(book)
        state = f'<span class="out">with {escape(who)}</span>' if who else '<span class="in">on the shelf</span>'
        cards += f'<article><h2>{escape(title)}</h2><p>{escape(author)}</p>{state}</article>'
    return STYLE + f'<h1>School library</h1><main>{cards or "Nothing found"}</main>'

STYLE = '''<style>
  body { font-family: Georgia, serif; background: #f4efe6; color: #2b2118; padding: 20px; }
  main { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; }
  article { padding: 18px; background: white; border-left: 8px solid #8a3b2a; border-radius: 4px 14px 14px 4px; box-shadow: 0 6px 16px rgb(80 50 20 / 15%); }
  h2 { margin: 0; font-size: 20px; }
  .in { color: #1f7a5c; } .out { color: #b3372f; }
</style>'''

lend(2, 'Asha')
lend(4, 'Omar')
give_back(4)
print(page())`, lang: 'python' },
    { how: { en: `1. Two tables: books, and loans. A loan points to its book with \`book_id\`. So a book can be lent many times, and the history stays.
2. \`lend\` asks first who has the book. The rule stands in one place, not in the page.
3. \`LIKE '%text%'\` finds the text anywhere. The two \`?\` get the same value.
4. \`page\` only shows. It changes nothing.`, hi: `1. Do tables: books, aur loans. Loan \`book_id\` se apni kitaab batata hai. Isliye ek kitaab kai baar di ja sakti hai, aur itihaas rehta hai.
2. \`lend\` pehle poochhta hai kitaab kiske paas hai. Niyam ek jagah hai, page mein nahi.
3. \`LIKE '%text%'\` text ko kahin bhi dhoondhta hai. Dono \`?\` ko wahi value.
4. \`page\` sirf dikhata hai. Kuch badalta nahi.` } },
    { tip: { en: `On your computer: put the functions into \`library.py\`, the pages into Flask routes (\`/\`, \`/lend\`, \`/back\`), and use \`sqlite3.connect('library.db')\`. Then it is a real web app.`, hi: `Apne computer par: functions \`library.py\` mein, pages Flask routes mein (\`/\`, \`/lend\`, \`/back\`), aur \`sqlite3.connect('library.db')\`. Tab ye asli web app hai.` } },
    { exercise: { task: { en: '**Step 1, the tables.** `make(db)` creates `books` (`id INTEGER PRIMARY KEY`, `title TEXT`) and `loans` (`id INTEGER PRIMARY KEY`, `book_id INTEGER`, `reader TEXT`, `given_back INTEGER DEFAULT 0`).', hi: '**Step 1, tables.** `make(db)` `books` (`id INTEGER PRIMARY KEY`, `title TEXT`) aur `loans` (`id INTEGER PRIMARY KEY`, `book_id INTEGER`, `reader TEXT`, `given_back INTEGER DEFAULT 0`) banaye.' }, lang: 'python', starter: `import sqlite3

def make(db):
    pass`, test: `db = sqlite3.connect(':memory:')
make(db)
db.execute("INSERT INTO books (title) VALUES ('Emma')")
db.execute("INSERT INTO loans (book_id, reader) VALUES (1, 'Asha')")
assert db.execute('SELECT * FROM books').fetchall() == [(1, 'Emma')], 'books needs id and title'
assert db.execute('SELECT * FROM loans').fetchall() == [(1, 1, 'Asha', 0)], 'loans needs id, book_id, reader and given_back with the default 0'`, solution: `import sqlite3

def make(db):
    db.execute('CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT)')
    db.execute('CREATE TABLE loans (id INTEGER PRIMARY KEY, book_id INTEGER, reader TEXT, given_back INTEGER DEFAULT 0)')` } },
    { exercise: { task: { en: '**Step 2, who has it?** `reader_of(db, book)` gives the name of the reader who has this book now (`given_back = 0`), or `None`.', hi: '**Step 2, kiske paas?** `reader_of(db, book)` us reader ka naam de jiske paas kitaab abhi hai (`given_back = 0`), warna `None`.' }, lang: 'python', starter: `import sqlite3

def reader_of(db, book):
    pass`, test: `db = sqlite3.connect(':memory:')
db.execute('CREATE TABLE loans (id INTEGER PRIMARY KEY, book_id INTEGER, reader TEXT, given_back INTEGER DEFAULT 0)')
db.executemany('INSERT INTO loans (book_id, reader, given_back) VALUES (?, ?, ?)', [(1, 'Old', 1), (1, 'Asha', 0), (2, 'Omar', 1)])
assert reader_of(db, 1) == 'Asha', 'Book 1 is with Asha now'
assert reader_of(db, 2) is None and reader_of(db, 9) is None, 'A book that came back, or was never lent, gives None'`, solution: `import sqlite3

def reader_of(db, book):
    row = db.execute('SELECT reader FROM loans WHERE book_id = ? AND given_back = 0', (book,)).fetchone()
    return row[0] if row else None` } },
    { exercise: { task: { en: '**Step 3, the rule.** `lend(db, book, reader)` stores the loan and gives `True`, but only when nobody has the book. Otherwise it changes nothing and gives `False`.', hi: '**Step 3, niyam.** `lend(db, book, reader)` loan likhe aur `True` de, par sirf jab kitaab kisi ke paas na ho. Warna kuch na badle, `False` de.' }, lang: 'python', starter: `import sqlite3

def lend(db, book, reader):
    pass`, test: `db = sqlite3.connect(':memory:')
db.execute('CREATE TABLE loans (id INTEGER PRIMARY KEY, book_id INTEGER, reader TEXT, given_back INTEGER DEFAULT 0)')
assert lend(db, 1, 'Asha') is True, 'The first loan should work'
assert lend(db, 1, 'Omar') is False, 'The book is out: give False'
assert db.execute('SELECT COUNT(*) FROM loans').fetchone()[0] == 1, 'The second try must not be stored'
db.execute('UPDATE loans SET given_back = 1')
assert lend(db, 1, 'Omar') is True, 'After it came back it can be lent again'`, solution: `import sqlite3

def lend(db, book, reader):
    if db.execute('SELECT 1 FROM loans WHERE book_id = ? AND given_back = 0', (book,)).fetchone():
        return False
    db.execute('INSERT INTO loans (book_id, reader) VALUES (?, ?)', (book, reader))
    return True` } },
    { exercise: { task: { en: '**Step 4, the card.** `card(title, reader)`: with a reader `<article><h2>Emma</h2><span class="out">with Asha</span></article>`, with `None` the span is `<span class="in">on the shelf</span>`. Escape title and reader.', hi: '**Step 4, card.** `card(title, reader)`: reader ho to `<article><h2>Emma</h2><span class="out">with Asha</span></article>`, `None` ho to span `<span class="in">on the shelf</span>`. Title aur reader escape karo.' }, lang: 'python', starter: `from html import escape

def card(title, reader):
    pass`, test: `assert card('Emma', 'Asha') == '<article><h2>Emma</h2><span class="out">with Asha</span></article>', 'Look at the first example'
assert card('Tom & Jerry', None) == '<article><h2>Tom &amp; Jerry</h2><span class="in">on the shelf</span></article>', 'Without a reader: on the shelf. And escape the title.'`, solution: `from html import escape

def card(title, reader):
    state = f'<span class="out">with {escape(reader)}</span>' if reader else '<span class="in">on the shelf</span>'
    return f'<article><h2>{escape(title)}</h2>{state}</article>'` } },
    { exercise: { task: { en: '**Step 5, the numbers.** **SQL** for the start page of any shop: the three `products` (`name`, `price`) with the highest price, the most expensive first.', hi: '**Step 5, number.** Kisi bhi shop ke start page ki **SQL**: sabse mehenge teen `products` (`name`, `price`), sabse mehenga pehle.' }, lang: 'sql', expect: 'SELECT name, price FROM products ORDER BY price DESC LIMIT 3;', starter: '', solution: 'SELECT name, price FROM products ORDER BY price DESC LIMIT 3;' } },
  ],
};
