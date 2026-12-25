export default {
  id: 'sql-html',
  title: { en: 'A database behind the page: SQL', hi: 'Page ke peeche database: SQL' },
  blocks: [
    { en: `A database is a cupboard with labelled drawers (tables). Many people can put things in and take things out at the same time, and nothing gets lost. Python brings one along: **SQLite**, a database in a single file.

The way of the data in every shop, blog and school portal:

\`form → Python checks → INSERT into the table → SELECT from the table → HTML\`

**The most important rule:** never glue the words of a visitor into the SQL text. Write \`?\` and give the values separately. Otherwise a visitor can write SQL himself and read or destroy everything. That attack is called SQL injection.`, hi: `Database label wali daraazon (tables) ki almari hai. Kai log ek saath daal aur nikaal sakte hain, kuch khota nahi. Python ke saath ek aati hai: **SQLite**, ek hi file mein database.

Har shop, blog aur school portal mein data ka raasta:

\`form → Python check → table mein INSERT → table se SELECT → HTML\`

**Sabse zaroori niyam:** visitor ke shabd kabhi SQL text mein mat chipkao. \`?\` likho aur values alag do. Warna visitor khud SQL likh ke sab padh ya mita sakta hai. Is hamle ka naam SQL injection hai.` },
    { title: { en: 'A small shop: table, query, page', hi: 'Chhoti shop: table, query, page' }, code: `import sqlite3
from html import escape

db = sqlite3.connect(':memory:')
db.executescript('''
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER, stock INTEGER);
INSERT INTO products (name, price, stock) VALUES
  ('Clay cup', 250, 12), ('Brass lamp', 1450, 0), ('Cotton bag', 320, 40), ('Wooden comb', 180, 5);
''')

def shop(most):
    rows = db.execute('SELECT name, price, stock FROM products WHERE price <= ? ORDER BY price', (most,))
    cards = ''
    for name, price, stock in rows:
        state = 'Buy' if stock else 'Sold out'
        cards += f'<div class="card"><h2>{escape(name)}</h2><p>₹{price}</p><button{"" if stock else " disabled"}>{state}</button></div>'
    return cards

print('''<style>
  main { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; font-family: system-ui, sans-serif; }
  .card { padding: 18px; border-radius: 18px; background: #f3eee6; }
  h2 { font-size: 19px; margin: 0; }
  button { width: 100%; padding: 10px; border: 0; border-radius: 10px; background: #1f5e5b; color: white; }
  button:disabled { background: #bbb; }
</style>''')
print(f'<main>{shop(1500)}</main>')`, lang: 'python' },
    { how: { en: `1. \`:memory:\` is a database for one run. With \`sqlite3.connect('shop.db')\` it lies in a file and stays.
2. The \`?\` takes the value from \`(most,)\`. The comma makes it a tuple with one entry.
3. Every row comes back as a tuple. The loop makes a card of each.
4. A stock of 0 counts as false, so the button is switched off.`, hi: `1. \`:memory:\` ek run ka database hai. \`sqlite3.connect('shop.db')\` se file mein rehta hai.
2. \`?\` value \`(most,)\` se leta hai. Comma use ek entry wala tuple banata hai.
3. Har row tuple mein aati hai. Loop har ek ka card banata hai.
4. Stock 0 false hai, isliye button band.` } },
    { title: { en: 'Practise the query first', hi: 'Pehle query ka abhyaas' }, code: `SELECT name, price, stock
FROM products
WHERE price <= 1500 AND stock > 0
ORDER BY price;`, lang: 'sql' },
    { how: { en: 'This is the practice database of the SQL course. The page above needs exactly such a question: what does the card show, which rows, in which order?', hi: 'Ye SQL course ka practice database hai. Upar ke page ko bilkul aisa sawaal chahiye: card mein kya dikhega, kaunsi rows, kis kram mein?' } },
    { quiz: [{ q: { en: `? What is wrong with \`f"SELECT * FROM users WHERE name = '{name}'"\`?`, hi: `\`f"SELECT * FROM users WHERE name = '{name}'"\` mein kya galat hai?` }, options: [{ en: 'It is too slow', hi: 'Bahut dheema hai' }, { en: '`*` is not allowed', hi: '`*` mana hai' }, { en: 'A visitor can put SQL into `name`', hi: 'Visitor `name` mein SQL daal sakta hai' }, { en: 'f-strings do not work with SQL', hi: 'f-string SQL ke saath nahi chalti' }], answer: 2, why: { en: 'Write `WHERE name = ?` and give `(name,)`.', hi: '`WHERE name = ?` likho aur `(name,)` do.' } }] },
    { exercise: { task: { en: '**SQL.** The board of a class page: `name` and `marks` of all `students` with at least 80 marks, the best first.', hi: '**SQL.** Class page ka board: `students` ke `name` aur `marks`, kam se kam 80 marks, sabse achhe pehle.' }, lang: 'sql', expect: 'SELECT name, marks FROM students WHERE marks >= 80 ORDER BY marks DESC;', starter: '', solution: 'SELECT name, marks FROM students WHERE marks >= 80 ORDER BY marks DESC;' } },
    { exercise: { task: { en: '**SQL.** The numbers for a dashboard: for every `city` in `customers` the number of customers as `people`, biggest first, then by city.', hi: '**SQL.** Dashboard ke number: `customers` ki har `city` ke customers ki ginti `people` naam se, sabse zyada pehle, phir city se.' }, lang: 'sql', expect: 'SELECT city, COUNT(*) AS people FROM customers GROUP BY city ORDER BY people DESC, city;', starter: '', solution: 'SELECT city, COUNT(*) AS people FROM customers GROUP BY city ORDER BY people DESC, city;' } },
    { exercise: { task: { en: '**SQL.** The order page: `customers.name`, `products.name` as `product` and `quantity` for every order, sorted by the `id` of the order.', hi: '**SQL.** Order page: har order ka `customers.name`, `products.name` `product` naam se, aur `quantity`, order ki `id` se sorted.' }, lang: 'sql', expect: `SELECT customers.name, products.name AS product, quantity
FROM orders
JOIN customers ON customers.id = orders.customer_id
JOIN products ON products.id = orders.product_id
ORDER BY orders.id;`, starter: '', solution: `SELECT customers.name, products.name AS product, quantity
FROM orders
JOIN customers ON customers.id = orders.customer_id
JOIN products ON products.id = orders.product_id
ORDER BY orders.id;` } },
    { exercise: { task: { en: '**Python and SQL.** `add(db, name, text)` puts a wish into the table `wishes` (columns `name`, `text`). Use `?` for both values.', hi: '**Python aur SQL.** `add(db, name, text)` table `wishes` (columns `name`, `text`) mein wish daale. Dono values ke liye `?`.' }, lang: 'python', starter: `import sqlite3

def add(db, name, text):
    pass`, test: `db = sqlite3.connect(':memory:')
db.execute('CREATE TABLE wishes (name TEXT, text TEXT)')
add(db, 'Asha', "It's great')")
add(db, 'Omar', 'Hi')
assert db.execute('SELECT * FROM wishes').fetchall() == [('Asha', "It's great')"), ('Omar', 'Hi')], 'Both wishes should be stored exactly. Use ? for the values.'`, solution: `import sqlite3

def add(db, name, text):
    db.execute('INSERT INTO wishes (name, text) VALUES (?, ?)', (name, text))` } },
    { exercise: { task: { en: '**Python and SQL.** `page(db)` reads all wishes, the newest (biggest `id`) first, and gives `<ul><li><b>Omar</b> Hi</li>…</ul>`. Names and texts must be escaped.', hi: '**Python aur SQL.** `page(db)` saari wishes padhe, nayi (sabse badi `id`) pehle, aur de `<ul><li><b>Omar</b> Hi</li>…</ul>`. Naam aur text escape ho.' }, lang: 'python', starter: `import sqlite3
from html import escape

def page(db):
    pass`, test: `db = sqlite3.connect(':memory:')
db.execute('CREATE TABLE wishes (id INTEGER PRIMARY KEY, name TEXT, text TEXT)')
db.executemany('INSERT INTO wishes (name, text) VALUES (?, ?)', [('Asha', '<i>x</i>'), ('Omar', 'Hi')])
assert page(db) == '<ul><li><b>Omar</b> Hi</li><li><b>Asha</b> &lt;i&gt;x&lt;/i&gt;</li></ul>', 'Newest first, and <i> must be shown as text'`, solution: `import sqlite3
from html import escape

def page(db):
    rows = db.execute('SELECT name, text FROM wishes ORDER BY id DESC')
    return '<ul>' + ''.join(f'<li><b>{escape(n)}</b> {escape(t)}</li>' for n, t in rows) + '</ul>'` } },
  ],
};
