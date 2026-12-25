export default {
  id: 'py-css-tools',
  title: { en: 'Little tools for CSS files', hi: 'CSS files ke chhote tools' },
  blocks: [
    { en: 'CSS is text. So Python can make it smaller, search it, and find mistakes. Real tools do more, but the idea fits on one page.', hi: 'CSS text hai. To Python use chhota kar sakta hai, khoj sakta hai, galti dhoondh sakta hai. Asli tools zyada karte hain, par vichaar ek page mein aa jaata hai.' },
    { title: { en: 'A small minifier', hi: 'Chhota minifier' }, code: `import re

css = """
/* the card */
.card {
  color: navy;
  padding: 20px 10px;
}
"""
css = re.sub(r"/\\*.*?\\*/", "", css, flags=re.S)
css = re.sub(r"\\s+", " ", css)
css = re.sub(r"\\s*([{};:,])\\s*", r"\\1", css)
print(css.replace(";}", "}").strip())`, lang: 'python' },
    { how: { en: `1. All comments go.
2. Many spaces become one.
3. No spaces around brackets, semicolons, colons and commas.
4. The last semicolon before \`}\` is not needed.`, hi: `1. Saare comments gaye.
2. Bahut space ek bane.
3. Bracket, semicolon, colon, comma ke aas-paas space nahi.
4. \`}\` se pehle aakhri semicolon ki zaroorat nahi.` } },
    { exercise: { task: { en: 'Write `classes(css)`: a sorted list of all class names in the selectors, each once. Class names are `\\.([a-zA-Z][\\w-]*)`; look only outside of the curly brackets.', hi: '`classes(css)` likho: selectors ke saare class naam, sorted, har ek ek baar. Class naam `\\.([a-zA-Z][\\w-]*)`; sirf curly bracket ke bahar dekho.' }, lang: 'python', starter: `import re

def classes(css):
    pass`, test: `assert classes(".card { color: red } .btn.big { width: 1.5em }") == ["big", "btn", "card"], ".card, .btn.big should give big, btn, card."
assert classes(".a { background: url(x.png) } .a:hover { top: 0 }") == ["a"], "x.png inside of the brackets is not a class, and a comes only once."
assert classes("p { color: red }") == []`, solution: `import re

def classes(css):
    selectors = re.sub(r"\\{[^{}]*\\}", " ", css)
    return sorted(set(re.findall(r"\\.([a-zA-Z][\\w-]*)", selectors)))` } },
    { exercise: { task: { en: 'Write `unused(css_classes, html)`: which class names of the list do not stand in any `class="…"` of the HTML? Keep the order of the list.', hi: '`unused(css_classes, html)` likho: list ke kaunse class naam HTML ke kisi `class="…"` mein nahi? List ka order rakho.' }, lang: 'python', starter: `import re

def unused(css_classes, html):
    pass`, test: `assert unused(["card", "big", "old"], '<p class="card big">x</p>') == ["old"], "card and big are used, old is not."
assert unused(["a"], "<p>a</p>") == ["a"], "The word a in the text is not a class."
assert unused([], '<p class="x">') == []`, solution: `import re

def unused(css_classes, html):
    used = set()
    for value in re.findall(r'class="([^"]*)"', html):
        used.update(value.split())
    return [name for name in css_classes if name not in used]` } },
    { exercise: { task: { en: 'Write `inline(html, rules)` for mails: `rules` is a dictionary such as `{"p": "color: navy"}`; every opening tag `<p>` without attributes becomes `<p style="color: navy">`.', hi: 'Mail ke liye `inline(html, rules)`: `rules` dictionary jaise `{"p": "color: navy"}`; bina attribute wala har khulta tag `<p>` `<p style="color: navy">` bane.' }, lang: 'python', starter: `def inline(html, rules):
    pass`, test: `assert inline("<p>Hi</p>", {"p": "color: navy"}) == '<p style="color: navy">Hi</p>'
assert inline("<h1>A</h1><p>B</p><p>C</p>", {"h1": "margin: 0", "p": "margin: 4px"}) == '<h1 style="margin: 0">A</h1><p style="margin: 4px">B</p><p style="margin: 4px">C</p>', "Every h1 and every p gets its style."
assert inline("<b>x</b>", {}) == "<b>x</b>"`, solution: `def inline(html, rules):
    for tag, style in rules.items():
        html = html.replace(f"<{tag}>", f'<{tag} style="{style}">')
    return html` } },
    { title: { en: 'A PDF from HTML and CSS with Python', hi: 'Python se HTML aur CSS ka PDF' }, code: `# pip install weasyprint
from weasyprint import HTML, CSS

HTML("invoice.html").write_pdf("invoice.pdf", stylesheets=[CSS("paper.css")])`, run: false, lang: 'python' },
    { how: { en: 'WeasyPrint reads `@page`, margin boxes and page numbers very well. A list of 300 customers and a loop make 300 invoices. It runs on your computer, not in this page.', hi: 'WeasyPrint `@page`, margin box aur page number achhe se padhta hai. 300 customers ki list aur ek loop se 300 bill. Ye tumhare computer par chalta hai, is page mein nahi.' } },
  ],
};
