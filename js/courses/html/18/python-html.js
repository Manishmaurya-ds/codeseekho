export default {
  id: 'python-html',
  title: { en: 'Python writes HTML', hi: 'Python HTML likhta hai' },
  blocks: [
    { en: `HTML is text, and Python is good at text. So Python can write pages: one, or ten thousand. Three steps, always the same:

1. Get the data (a list, a file, a table, the internet).
2. Put it into a template (f-string, or the library Jinja2 for big sites).
3. Write the file, or send it to the browser.

Press Run in the examples below: when a program prints HTML, you see the text **and** the finished page.

Protect the page from strange input with \`html.escape\`: a name like \`<script>\` must stay text.`, hi: `HTML text hai, aur Python text mein achha hai. Isliye Python page likh sakta hai: ek, ya das hazaar. Teen kadam, hamesha wahi:

1. Data lo (list, file, table, internet).
2. Template mein daalo (f-string, badi sites ke liye Jinja2 library).
3. File likho, ya browser ko bhejo.

Neeche examples mein Run dabao: program HTML print kare to text **aur** taiyaar page dono dikhte hain.

Ajeeb input se page ko \`html.escape\` se bachao: \`<script>\` jaisa naam text hi rahe.` },
    { title: { en: 'A price list from a list', hi: 'List se price list' }, code: `from html import escape

menu = [('Masala dosa', 90), ('Idli', 50), ('Filter coffee & biscuit', 40)]

rows = ''.join(f'<tr><td>{escape(name)}</td><td>₹{price}</td></tr>' for name, price in menu)
page = f'''<style>
  body {{ font-family: Georgia, serif; background: #3b1f1b; color: #faf6ee; padding: 24px; }}
  h1 {{ text-align: center; font-size: 40px; margin: 0 0 16px; }}
  table {{ width: 100%; border-collapse: collapse; font-size: 20px; }}
  td {{ padding: 14px 0; border-bottom: 1px dotted #c98; }}
  td:last-child {{ text-align: right; color: #ffcf5c; }}
</style>
<h1>Udupi Corner</h1>
<table>{rows}</table>'''
print(page)`, lang: 'python' },
    { how: { en: `1. \`menu\` is the data: pairs of name and price.
2. The line with \`join\` makes one table row per pair and glues them together.
3. \`escape\` turns \`&\` into \`&amp;\`, so the page stays correct.
4. In an f-string a real \`{\` must be written twice: \`{{\`.`, hi: `1. \`menu\` data hai: naam aur daam ki jodiyan.
2. \`join\` wali line har jodi ki ek table row banati aur jodti hai.
3. \`escape\` \`&\` ko \`&amp;\` banata hai, page sahi rehta hai.
4. f-string mein asli \`{\` do baar likhna hota hai: \`{{\`.` } },
    { title: { en: 'A report with a chart, no library', hi: 'Bina library chart wali report' }, code: `visits = {'Mon': 120, 'Tue': 180, 'Wed': 150, 'Thu': 240, 'Fri': 310, 'Sat': 420, 'Sun': 380}

top = max(visits.values())
bars = ''
for i, (day, n) in enumerate(visits.items()):
    h = n / top * 160
    bars += f'<rect x="{i * 60 + 10}" y="{180 - h:.0f}" width="40" height="{h:.0f}" rx="6" fill="#1b98c9"/>'
    bars += f'<text x="{i * 60 + 30}" y="198" text-anchor="middle" font-size="13">{day}</text>'
    bars += f'<text x="{i * 60 + 30}" y="{172 - h:.0f}" text-anchor="middle" font-size="12">{n}</text>'

best = max(visits, key=visits.get)
print(f'''<div style="font-family: system-ui, sans-serif">
<h1>Visitors this week</h1>
<p>{sum(visits.values())} in all, most on <b>{best}</b>.</p>
<svg viewBox="0 0 440 205" width="100%">{bars}</svg>
</div>''')`, lang: 'python' },
    { how: { en: `1. Each bar is an SVG \`rect\`. The biggest value gets 160 units of height, all others their share.
2. In SVG \`y\` counts from the top, so a bar starts at \`180 - h\`.
3. \`max(visits, key=visits.get)\` finds the day with the most visitors.`, hi: `1. Har bar ek SVG \`rect\`. Sabse badi value 160 unit lambi, baaki apna hissa.
2. SVG mein \`y\` upar se ginta hai, isliye bar \`180 - h\` se shuru.
3. \`max(visits, key=visits.get)\` sabse zyada visitors wala din dhoondhta hai.` } },
    { title: { en: 'A whole site from text notes', hi: 'Text notes se poori site' }, code: `notes = {
    'tea': '# Good tea\\nBoil the water first.\\n- ginger\\n- milk\\n- patience',
    'rain': '# First rain\\nThe street smells of dust and leaves.',
}

def to_html(text):
    out = []
    for line in text.split('\\n'):
        if line.startswith('# '):
            out.append(f'<h1>{line[2:]}</h1>')
        elif line.startswith('- '):
            out.append(f'<li>{line[2:]}</li>')
        else:
            out.append(f'<p>{line}</p>')
    return '\\n'.join(out)

menu = ' '.join(f'<a href="{name}.html">{name}</a>' for name in notes)
for name, text in notes.items():
    page = f'<nav>{menu}</nav>\\n{to_html(text)}'
    print(f'<section style="border: 1px solid #ccc; padding: 12px; margin: 12px">\\n<!-- {name}.html -->\\n{page}\\n</section>')`, lang: 'python' },
    { how: { en: `1. \`to_html\` looks at the beginning of each line: \`# \` is a heading, \`- \` a point of a list, all others are paragraphs. That is a small Markdown.
2. The menu is made from the same names, so a new note appears in it by itself.
3. On your computer the last line would be \`Path(name + '.html').write_text(page)\`. This is what a static site generator does.`, hi: `1. \`to_html\` har line ki shuruaat dekhta hai: \`# \` heading, \`- \` list ka point, baaki paragraph. Ye chhota Markdown hai.
2. Menu unhi naamon se banta hai, isliye naya note khud usme aa jaata hai.
3. Apne computer par aakhri line \`Path(name + '.html').write_text(page)\` hoti. Static site generator yahi karta hai.` } },
    { exercise: { task: { en: '`li(items)` gives `<ul><li>a</li><li>b</li></ul>`.', hi: '`li(items)` de `<ul><li>a</li><li>b</li></ul>`.' }, lang: 'python', starter: `def li(items):
    pass`, test: `assert li(['a', 'b']) == '<ul><li>a</li><li>b</li></ul>', "li(['a', 'b']) should be <ul><li>a</li><li>b</li></ul>"
assert li([]) == '<ul></ul>', 'An empty list gives <ul></ul>'`, solution: `def li(items):
    return '<ul>' + ''.join(f'<li>{x}</li>' for x in items) + '</ul>'` } },
    { exercise: { task: { en: `\`table(rows)\` turns lists into a table: \`table([['Tea', 20]])\` gives \`<table><tr><td>Tea</td><td>20</td></tr></table>\`.`, hi: `\`table(rows)\` lists ko table banaye: \`table([['Tea', 20]])\` de \`<table><tr><td>Tea</td><td>20</td></tr></table>\`.` }, lang: 'python', starter: `def table(rows):
    pass`, test: `assert table([['Tea', 20]]) == '<table><tr><td>Tea</td><td>20</td></tr></table>', 'Look at the example once more'
assert table([['a'], ['b']]) == '<table><tr><td>a</td></tr><tr><td>b</td></tr></table>', 'Every list is one row'`, solution: `def table(rows):
    body = ''.join('<tr>' + ''.join(f'<td>{x}</td>' for x in row) + '</tr>' for row in rows)
    return f'<table>{body}</table>'` } },
    { exercise: { task: { en: 'Safe names: `hello(name)` gives `<p>Hello Asha</p>`, and for `<b>` it gives `<p>Hello &lt;b&gt;</p>`.', hi: 'Surakshit naam: `hello(name)` de `<p>Hello Asha</p>`, aur `<b>` ke liye `<p>Hello &lt;b&gt;</p>`.' }, lang: 'python', starter: `def hello(name):
    return f'<p>Hello {name}</p>'`, test: `assert hello('Asha') == '<p>Hello Asha</p>'
assert hello('<b>') == '<p>Hello &lt;b&gt;</p>', 'A tag in the name must become text: use html.escape'`, solution: `from html import escape

def hello(name):
    return f'<p>Hello {escape(name)}</p>'` } },
    { exercise: { task: { en: `Pages for a class: \`cards(marks)\` gets a dictionary like \`{'Asha': 82, 'Omar': 34}\` and gives one text with a line for each: \`<p class="pass">Asha: 82</p>\` from 40 marks on, otherwise the class \`fail\`. The lines are joined with \`\\n\`.`, hi: `Class ke page: \`cards(marks)\` ko \`{'Asha': 82, 'Omar': 34}\` jaisi dictionary milti hai; har ek ki line: 40 se \`<p class="pass">Asha: 82</p>\`, warna class \`fail\`. Lines \`\\n\` se judi.` }, lang: 'python', starter: `def cards(marks):
    pass`, test: `assert cards({'Asha': 82, 'Omar': 34}) == '<p class="pass">Asha: 82</p>\\n<p class="fail">Omar: 34</p>', 'Look at the class: pass from 40 on, otherwise fail'
assert cards({'Zoya': 40}) == '<p class="pass">Zoya: 40</p>', '40 is enough'`, solution: `def cards(marks):
    return '\\n'.join(f'<p class="{"pass" if m >= 40 else "fail"}">{n}: {m}</p>' for n, m in marks.items())` } },
    { exercise: { task: { en: 'Read HTML with Python: `links(html)` gives all addresses in `href="…"` as a list. Use `re.findall`.', hi: 'Python se HTML padho: `links(html)` `href="…"` ke saare address list mein de. `re.findall` lo.' }, lang: 'python', starter: `import re

def links(html):
    pass`, test: `assert links('<a href="a.html">A</a> <a class="x" href="https://b.in">B</a>') == ['a.html', 'https://b.in'], 'Both addresses should be in the list'
assert links('<p>nothing</p>') == []`, solution: `import re

def links(html):
    return re.findall(r'href="([^"]*)"', html)` } },
    { exercise: { task: { en: `A sitemap for search engines: \`sitemap(base, names)\` gives \`<urlset><url><loc>https://a.in/tea.html</loc></url></urlset>\` for \`sitemap('https://a.in', ['tea'])\`.`, hi: `Search engine ka sitemap: \`sitemap('https://a.in', ['tea'])\` de \`<urlset><url><loc>https://a.in/tea.html</loc></url></urlset>\`.` }, lang: 'python', starter: `def sitemap(base, names):
    pass`, test: `assert sitemap('https://a.in', ['tea']) == '<urlset><url><loc>https://a.in/tea.html</loc></url></urlset>', 'Look at the example once more'
assert sitemap('https://a.in', ['x', 'y']).count('<url>') == 2, 'One <url> for each name'`, solution: `def sitemap(base, names):
    urls = ''.join(f'<url><loc>{base}/{n}.html</loc></url>' for n in names)
    return f'<urlset>{urls}</urlset>'` } },
  ],
};
