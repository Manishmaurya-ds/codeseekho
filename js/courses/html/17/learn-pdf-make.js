export default {
  id: 'learn-pdf-make',
  title: { en: 'Two hundred PDFs with one command', hi: 'Ek command se do sau PDF' },
  blocks: [
    { en: `Nobody prints two hundred files by hand. A small program opens the page of each day in an invisible browser and saves it as PDF. The page is the same HTML, only with \`?day=7\` at the end. Two well-known ways:

| Way | Good to know |
|---|---|
| **Playwright** (Python or JavaScript) | a real Chrome without a window, exactly what you see in the print preview |
| **WeasyPrint** (Python) | no browser needed, good for text, does not run JavaScript |

Afterwards \`pypdf\` can add titles, join files and set bookmarks. On your own computer: \`pip install playwright pypdf\`, then \`playwright install chromium\`.`, hi: `Do sau files haath se koi print nahi karta. Chhota program har din ka page ek adrishya browser mein kholta hai aur PDF save karta hai. Page wahi HTML hai, bas ant mein \`?day=7\`. Do mashhoor tarike:

| Tarika | Jaanne layak |
|---|---|
| **Playwright** (Python ya JavaScript) | bina window ka asli Chrome, bilkul print preview jaisa |
| **WeasyPrint** (Python) | browser nahi chahiye, text ke liye achha, JavaScript nahi chalata |

Uske baad \`pypdf\` title jod sakta hai, files mila sakta hai, bookmarks laga sakta hai. Apne computer par: \`pip install playwright pypdf\`, phir \`playwright install chromium\`.` },
    { title: { en: 'make_pdfs.py: all days', hi: 'make_pdfs.py: saare din' }, code: `from pathlib import Path
from playwright.sync_api import sync_playwright
from pypdf import PdfWriter

SITE = 'http://localhost:8000/sheet.html'   # start before: python -m http.server
out = Path('pdfs')
out.mkdir(exist_ok=True)

with sync_playwright() as p:
    page = p.chromium.launch().new_page()
    for day in range(1, 201):
        page.goto(f'{SITE}?day={day}', wait_until='networkidle')
        page.evaluate('document.fonts.ready')
        page.pdf(path=out / f'Day-{day:03}.pdf', prefer_css_page_size=True, print_background=True)
        print('Day', day)

book = PdfWriter()
for day in range(1, 201):
    book.append(out / f'Day-{day:03}.pdf', outline_item=f'Day {day}')
book.add_metadata({'/Title': '200 days of words', '/Author': 'Shabd'})
book.write(out / 'All-days.pdf')`, run: false, lang: 'python' },
    { how: { en: `1. \`prefer_css_page_size=True\` takes the size from your \`@page\`, \`print_background=True\` prints the colours.
2. \`document.fonts.ready\` waits for the fonts. Without it the first pages may come out in Times.
3. \`{day:03}\` writes 7 as \`007\`, so the files stand in the right order in every folder.
4. The second part joins all files and gives every day a bookmark.`, hi: `1. \`prefer_css_page_size=True\` size tumhare \`@page\` se leta hai, \`print_background=True\` rang chhapta hai.
2. \`document.fonts.ready\` fonts ka intezaar karta hai. Iske bina pehle pages Times mein aa sakte hain.
3. \`{day:03}\` 7 ko \`007\` likhta hai, isliye files har folder mein sahi kram mein.
4. Doosra hissa saari files milata hai aur har din ko bookmark deta hai.` } },
    { title: { en: 'The page that reads its number', hi: 'Page jo apna number padhta hai' }, code: `<h1 id="t"></h1>
<script>
  const text = new URLSearchParams('?day=7').get('day'); // on your site: location.search
  const day = Math.min(200, Math.max(1, parseInt(text) || 1));
  t.textContent = 'Day ' + day;
  document.title = 'Day ' + String(day).padStart(3, '0');
</script>` },
    { how: { en: `1. \`URLSearchParams\` reads the part after \`?\`.
2. \`parseInt(text) || 1\` gives 1 when nothing or nonsense stands there. \`min\` and \`max\` keep it between 1 and 200.
3. The title of the page becomes the suggested file name when somebody saves the PDF by hand.`, hi: `1. \`URLSearchParams\` \`?\` ke baad ka hissa padhta hai.
2. \`parseInt(text) || 1\` kuch na ho ya bakwaas ho to 1 deta hai. \`min\` aur \`max\` use 1 se 200 mein rakhte hain.
3. Haath se PDF save karte waqt page ka title hi file ka naam ban jaata hai.` } },
    { title: { en: 'The same idea in Python: HTML from data', hi: 'Wahi idea Python mein: data se HTML' }, code: `days = {
    1: [('Frugal', 'किफ़ायती', 'careful with money'), ('Brisk', 'फुर्तीला', 'quick and fresh')],
    2: [('Lucid', 'स्पष्ट', 'easy to understand')],
}

def sheet(day, words):
    cards = ''.join(f'<article><h2>{w}</h2><p class="hi">{h}</p><p>{m}</p></article>' for w, h, m in words)
    return f'''<style>
  body {{ font-family: Georgia, serif; background: #fbf7ef; color: #2a2521; padding: 16px; }}
  h1 {{ text-align: center; border-bottom: 4px solid; }}
  article {{ border-left: 4px solid #a3472f; padding: 4px 14px; margin: 12px 0; background: #fffdf8; }}
  .hi {{ color: #1f5e5b; font-weight: bold; }}
</style>
<h1>Day {day}</h1>{cards}'''

print(sheet(1, days[1]))`, lang: 'python' },
    { how: { en: `1. An f-string builds the page. \`{{\` and \`}}\` are real curly brackets of the CSS, \`{day}\` is the variable.
2. The program only prints text. Because the text is HTML, you see it here as a page as well.
3. With \`Path(f'day-{day}.html').write_text(...)\` in a loop you have a file for each day.`, hi: `1. f-string page banata hai. \`{{\` aur \`}}\` CSS ke asli curly bracket hain, \`{day}\` variable.
2. Program sirf text print karta hai. Text HTML hai, isliye yahan page bhi dikhta hai.
3. Loop mein \`Path(f'day-{day}.html').write_text(...)\` se har din ki file.` } },
    { exercise: { task: { en: '**Python.** `name(day)` gives the file name `Day-007.pdf` for 7 and `Day-112.pdf` for 112.', hi: '**Python.** `name(day)` 7 ke liye `Day-007.pdf`, 112 ke liye `Day-112.pdf` de.' }, lang: 'python', starter: `def name(day):
    pass`, test: `assert name(7) == 'Day-007.pdf', 'name(7) should be Day-007.pdf'
assert name(112) == 'Day-112.pdf', 'name(112) should be Day-112.pdf'`, solution: `def name(day):
    return f'Day-{day:03}.pdf'` } },
    { exercise: { task: { en: '**Python.** `card(word, meaning)` gives `<article><h2>Zeal</h2><p>great energy</p></article>`.', hi: '**Python.** `card(word, meaning)` de `<article><h2>Zeal</h2><p>great energy</p></article>`.' }, lang: 'python', starter: `def card(word, meaning):
    pass`, test: `assert card('Zeal', 'great energy') == '<article><h2>Zeal</h2><p>great energy</p></article>', 'Look at the example once more'
assert card('A', 'b') == '<article><h2>A</h2><p>b</p></article>'`, solution: `def card(word, meaning):
    return f'<article><h2>{word}</h2><p>{meaning}</p></article>'` } },
    { exercise: { task: { en: '**Python.** Which days belong to which revision sheet? `groups(days, size)`: `groups(25, 10)` gives `[(1, 10), (11, 20), (21, 25)]`.', hi: '**Python.** Kaunse din kis revision sheet mein? `groups(days, size)`: `groups(25, 10)` de `[(1, 10), (11, 20), (21, 25)]`.' }, lang: 'python', starter: `def groups(days, size):
    pass`, test: `assert groups(25, 10) == [(1, 10), (11, 20), (21, 25)], 'groups(25, 10) should be [(1, 10), (11, 20), (21, 25)]'
assert groups(20, 10) == [(1, 10), (11, 20)] and groups(3, 5) == [(1, 3)]`, solution: `def groups(days, size):
    return [(a, min(a + size - 1, days)) for a in range(1, days + 1, size)]` } },
  ],
};
