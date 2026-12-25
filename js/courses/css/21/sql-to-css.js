export default {
  id: 'sql-to-css',
  title: { en: 'Looks from a database', hi: 'Database se look' },
  blocks: [
    { en: 'In a shop with many sellers every seller has their own colours. They stand in a table, a program turns them into CSS variables, and one stylesheet serves everybody.', hi: 'Bahut sellers wali shop mein har seller ke apne rang. Wo table mein hain, program unhe CSS variables banata hai, aur ek stylesheet sabke liye.' },
    { title: { en: 'The table and the page', hi: 'Table aur page' }, code: `import sqlite3

db = sqlite3.connect("shop.db")
db.execute("CREATE TABLE IF NOT EXISTS themes (seller TEXT, name TEXT, value TEXT)")

def theme_css(seller):
    rows = db.execute("SELECT name, value FROM themes WHERE seller = ? ORDER BY name", (seller,))
    return ":root {" + "".join(f" --{name}: {value};" for name, value in rows) + " }"

# In the page:  <style>{theme_css("kiln")}</style><link rel="stylesheet" href="/css/site.css">`, run: false, lang: 'python' },
    { how: { en: 'Colours come from people, so check them before you save them: only `#` and six hex digits are allowed. Otherwise somebody writes CSS of their own into your page.', hi: 'Rang log bhejte hain, isliye save se pehle jaancho: sirf `#` aur chhe hex digit. Warna koi apni CSS tumhare page mein daal dega.' } },
    { exercise: { task: { en: '**Python.** `safe(colour)` returns `True` only for `#` and exactly six hex digits.', hi: '**Python.** `safe(colour)` sirf `#` aur bilkul chhe hex digit par `True` de.' }, lang: 'python', starter: `import re

def safe(colour):
    pass`, test: `assert safe("#12aBef") is True
assert safe("red; } body { display: none") is False, "Text with CSS inside must not pass."
assert safe("#12345") is False, "Five digits are not enough."
assert safe("#123456\\n") is False, "Not even a new line at the end: use fullmatch."`, solution: `import re

def safe(colour):
    return re.fullmatch(r"#[0-9a-fA-F]{6}", colour) is not None` } },
    { exercise: { task: { en: '**SQL.** The numbers for a bar chart: for every `category` in `products` the number of products as `pieces`, most first, then by category.', hi: '**SQL.** Bar chart ke number: `products` ki har `category` ke products ki ginti `pieces`, zyada pehle, phir category se.' }, lang: 'sql', expect: 'SELECT category, COUNT(*) AS pieces FROM products GROUP BY category ORDER BY pieces DESC, category;', starter: '', solution: 'SELECT category, COUNT(*) AS pieces FROM products GROUP BY category ORDER BY pieces DESC, category;' } },
    { exercise: { task: { en: '**Python.** Turn such rows into HTML for CSS bars: `bars([("Tea", 8), ("Rice", 2)])` gives `<li style="--v: 8">Tea</li><li style="--v: 2">Rice</li>`.', hi: '**Python.** Aisi rows ko CSS bars ka HTML banao: `bars([("Tea", 8), ("Rice", 2)])` se `<li style="--v: 8">Tea</li><li style="--v: 2">Rice</li>`.' }, lang: 'python', starter: `def bars(rows):
    pass`, test: `assert bars([("Tea", 8), ("Rice", 2)]) == '<li style="--v: 8">Tea</li><li style="--v: 2">Rice</li>'
assert bars([]) == ""`, solution: `def bars(rows):
    return "".join(f'<li style="--v: {value}">{name}</li>' for name, value in rows)` } },
    { exercise: { task: { en: '**CSS.** The page now draws the chart: `.chart` without points and padding, a grid with `8px`. Each `li`: width `calc(var(--v) * 30px)`, padding `8px 12px`, ground `linear-gradient(90deg, #2952cc, #7f9cff)`, letters `white`, corners `8px`.', hi: '**CSS.** Ab page chart banaye: `.chart` bina point aur padding, grid `8px`. Har `li`: chaudai `calc(var(--v) * 30px)`, padding `8px 12px`, zameen `linear-gradient(90deg, #2952cc, #7f9cff)`, akshar `white`, kone `8px`.' }, html: '<ul class="chart"><li style="--v: 8">Tea</li><li style="--v: 5">Cups</li><li style="--v: 2">Rice</li></ul>', starter: '', test: 'return sheet(".chart {\\n  list-style: none;\\n  padding: 0;\\n  display: grid;\\n  gap: 8px;\\n}\\n.chart li {\\n  width: calc(var(--v) * 30px);\\n  padding: 8px 12px;\\n  background: linear-gradient(90deg, #2952cc, #7f9cff);\\n  color: white;\\n  border-radius: 8px;\\n}");', solution: `.chart {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 8px;
}
.chart li {
  width: calc(var(--v) * 30px);
  padding: 8px 12px;
  background: linear-gradient(90deg, #2952cc, #7f9cff);
  color: white;
  border-radius: 8px;
}` } },
  ],
};
