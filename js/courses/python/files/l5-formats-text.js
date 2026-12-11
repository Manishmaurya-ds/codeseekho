// Python › Files › 5. XML, HTML, INI/TOML config files and text tools (textwrap, difflib, string.Template). Original lesson for CodeSeekho.
const c = String.raw;

const XML = c`xml_text = """<library city="Patna">
  <book id="b1" lang="en"><title>Python Basics</title><author>A. Rao</author><price currency="INR">299</price></book>
  <book id="b2" lang="hi"><title>Data Ki Kahani</title><author>B. Sen</author><price currency="INR">450</price></book>
  <magazine id="m1"><title>Tech Monthly</title></magazine>
</library>"""
`;

export default {
  id: 'formats-text-tools',
  title: { en: 'More formats and text tools: XML, HTML, INI/TOML config, textwrap, difflib, Template', hi: 'Aur formats aur text tools: XML, HTML, INI/TOML config, textwrap, difflib, Template' },
  blocks: [
    { en: `Real projects meet many more formats than CSV and JSON. Python's standard library reads and writes all the common ones:

| Format / tool | Module | Seen in |
|---|---|---|
| **XML** | \`xml.etree.ElementTree\` | RSS feeds, government and bank data exports, Android layouts, SVG, Office files, sitemaps |
| **HTML** | \`html.parser\`, \`html\` (escape) | web scraping, cleaning user input, email templates |
| **INI** config | \`configparser\` | settings files for desktop apps, Windows programs, many tools (\`setup.cfg\`, \`.gitconfig\`-style) |
| **TOML** config | \`tomllib\` (read, 3.11+) | \`pyproject.toml\` of every modern Python project, Rust's Cargo |
| **Wrapping text** | \`textwrap\` | command-line output, emails, reports |
| **Comparing text** | \`difflib\` | "did you mean…?", showing what changed (like git diff), plagiarism and duplicate checks |
| **Simple templates** | \`string.Template\` | user-editable message templates (SMS, emails) |

For scraping real websites most people install **BeautifulSoup** (\`pip install beautifulsoup4\`) and **requests**, and for big XML files **lxml**; the ideas are the same as in this lesson.`,
      hi: `Asli projects CSV aur JSON se kahin zyada formats milte hain. Python ki standard library sab aam formats padhti aur likhti hai:

| Format / tool | Module | Kahan dikhta hai |
|---|---|---|
| **XML** | \`xml.etree.ElementTree\` | RSS feeds, sarkari aur bank data exports, Android layouts, SVG, Office files, sitemaps |
| **HTML** | \`html.parser\`, \`html\` (escape) | web scraping, user input saaf karna, email templates |
| **INI** config | \`configparser\` | desktop apps, Windows programs, kai tools ki settings files (\`setup.cfg\`, \`.gitconfig\` jaisi) |
| **TOML** config | \`tomllib\` (padhna, 3.11+) | har aadhunik Python project ka \`pyproject.toml\`, Rust ka Cargo |
| **Text wrap karna** | \`textwrap\` | command-line output, emails, reports |
| **Text compare karna** | \`difflib\` | "kya aapka matlab…?", kya badla dikhana (git diff jaisa), nakal aur duplicate check |
| **Saadhe templates** | \`string.Template\` | users dwara badle ja sakne wale message templates (SMS, emails) |

Asli websites scrape karne ke liye zyaadatar log **BeautifulSoup** (\`pip install beautifulsoup4\`) aur **requests** install karte hain, aur badi XML files ke liye **lxml**; vichaar is lesson jaise hi hain.` },

    { h: { en: 'XML with ElementTree', hi: 'ElementTree se XML' } },
    { title: { en: 'Read, search and change an XML document', hi: 'XML document padhna, khojna aur badalna' },
      code: XML + c`
import xml.etree.ElementTree as ET

root = ET.fromstring(xml_text)
print(root.tag, root.attrib, len(root))
for book in root.findall("book"):
    print(book.get("id"), book.find("title").text, int(book.findtext("price")), book.find("price").get("currency"))
print([t.text for t in root.iter("title")])
print(root.find(".//book[@lang='hi']/title").text)

new = ET.SubElement(root, "book", id="b3", lang="en")
ET.SubElement(new, "title").text = "SQL Seekho"
root.remove(root.find("magazine"))
print(len(root), [b.get("id") for b in root.findall("book")])
print(ET.tostring(new, encoding="unicode"))
ET.ElementTree(root).write("library.xml", encoding="utf-8", xml_declaration=True)` },
    { how: { en: `- XML is a tree of **elements**: each has a **tag** (\`book\`), **attributes** (\`id="b1"\`), **text**, and **children**.
- **Lines 9–10** \`fromstring\` parses text (\`ET.parse("file.xml").getroot()\` parses a file) → library {'city': 'Patna'} 3 (three children).
- **Lines 11–12** \`findall("book")\` = direct children called book; \`get\` reads an attribute; \`find\` the first matching child; \`findtext\` its text → b1 Python Basics 299 INR / b2 Data Ki Kahani 450 INR. Text is always a **string**, so convert numbers yourself.
- **Line 13** \`iter("title")\` searches the **whole tree**, at any depth → ['Python Basics', 'Data Ki Kahani', 'Tech Monthly'].
- **Line 14** ElementTree supports a small **XPath** language: \`.//\` any depth, \`[@lang='hi']\` attribute filter → Data Ki Kahani.
- **Lines 16–19** \`SubElement\` adds a child, \`remove\` deletes one → 3 ['b1', 'b2', 'b3'].
- **Line 20** \`tostring\` gives the XML text → <book id="b3" lang="en"><title>SQL Seekho</title></book>; line 21 writes a file.
- **Security:** for XML from untrusted sources use the \`defusedxml\` package, which blocks "billion laughs" style attacks.`,
      hi: `- XML **elements** ka tree hai: har ek ka **tag** (\`book\`), **attributes** (\`id="b1"\`), **text**, aur **children** hote hain.
- **Lines 9–10** \`fromstring\` text parse karta hai (\`ET.parse("file.xml").getroot()\` file parse karta hai) → library {'city': 'Patna'} 3 (teen children).
- **Line 11–12** \`findall("book")\` = book naam ke seedhe children; \`get\` attribute padhta hai; \`find\` pehla milta child; \`findtext\` uska text → b1 Python Basics 299 INR / b2 Data Ki Kahani 450 INR. Text hamesha **string** hota hai, numbers khud badlo.
- **Line 13** \`iter("title")\` **poore tree** mein kisi bhi gehraai par khojta hai → ['Python Basics', 'Data Ki Kahani', 'Tech Monthly'].
- **Line 14** ElementTree chhoti **XPath** bhasha support karta hai: \`.//\` koi bhi gehraai, \`[@lang='hi']\` attribute filter → Data Ki Kahani.
- **Line 16–19** \`SubElement\` child jodta hai, \`remove\` hataata hai → 3 ['b1', 'b2', 'b3'].
- **Line 20** \`tostring\` XML text deta hai → <book id="b3" lang="en"><title>SQL Seekho</title></book>; line 21 file likhti hai.
- **Security:** anjaan sources ki XML ke liye \`defusedxml\` package use karo, jo "billion laughs" jaise hamle rokta hai.` } },

    { h: { en: 'HTML: parsing and escaping', hi: 'HTML: parse karna aur escape karna' } },
    { title: { en: 'Collect the title and links of a page', hi: 'Page ka title aur links ikattha karo' },
      code: c`from html.parser import HTMLParser
import html

page = ('<html><head><title>CodeSeekho</title></head><body><h1>Learn &amp; build</h1>'
        '<a href="/python">Python</a> <a href="https://example.com/sql" class="x">SQL</a></body></html>')

class LinkCollector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.title = ""
        self._in_title = False

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self.links.append(dict(attrs).get("href"))
        self._in_title = tag == "title"

    def handle_endtag(self, tag):
        self._in_title = False

    def handle_data(self, data):
        if self._in_title:
            self.title += data

p = LinkCollector()
p.feed(page)
print(p.title, p.links)
print(html.escape('<script>alert("hi")</script>'), html.unescape("5 &lt; 7 &amp;&amp; 8 &gt; 2"))` },
    { how: { en: `- \`HTMLParser\` reads the page and **calls your methods** as it meets things: \`handle_starttag(tag, attrs)\` for \`<a ...>\`, \`handle_endtag\`, \`handle_data\` for text. You subclass it and keep what you need.
- **Lines 14–17** \`attrs\` is a list of (name, value) pairs; \`dict(attrs).get("href")\` reads the link.
- **Lines 22–24** text is kept only while we're inside \`<title>\`.
- **Line 28** → CodeSeekho ['/python', 'https://example.com/sql'].
- **Line 29** \`html.escape\` turns < > & " into entities, so text from users is **shown, not run**, which prevents **XSS** attacks; \`unescape\` reverses it → &lt;script&gt;alert(&quot;hi&quot;)&lt;/script&gt; 5 < 7 && 8 > 2.
- With BeautifulSoup the same job is \`soup.title.string\` and \`[a["href"] for a in soup.find_all("a")]\`. Always check a site's terms and robots.txt before scraping, and don't overload it with requests.`,
      hi: `- \`HTMLParser\` page padhta hai aur cheezein milne par **aapke methods bulata** hai: \`<a ...>\` ke liye \`handle_starttag(tag, attrs)\`, \`handle_endtag\`, text ke liye \`handle_data\`. Aap ise subclass karke zaroori cheez rakhte ho.
- **Line 14–17** \`attrs\` (name, value) jodon ki list hai; \`dict(attrs).get("href")\` link padhta hai.
- **Line 22–24** text sirf \`<title>\` ke andar hone par rakha jaata hai.
- **Line 28** → CodeSeekho ['/python', 'https://example.com/sql'].
- **Line 29** \`html.escape\` < > & " ko entities banata hai, taaki users ka text **dikhe, chale nahi**, jo **XSS** hamle rokta hai; \`unescape\` ulta → &lt;script&gt;alert(&quot;hi&quot;)&lt;/script&gt; 5 < 7 && 8 > 2.
- BeautifulSoup mein yahi kaam \`soup.title.string\` aur \`[a["href"] for a in soup.find_all("a")]\` hai. Scrape karne se pehle site ki terms aur robots.txt hamesha dekho, aur requests se use overload mat karo.` } },

    { h: { en: 'Config files: INI and TOML', hi: 'Config files: INI aur TOML' } },
    { title: { en: 'Read settings instead of hard-coding them', hi: 'Settings hard-code karne ki jagah padho' },
      code: c`import configparser
import tomllib

ini = """[app]
name = CodeSeekho
debug = true
port = 8080

[database]
path = data/site.db
timeout = 5.5
"""
cfg = configparser.ConfigParser()
cfg.read_string(ini)                     # cfg.read("settings.ini") for a file
print(cfg.sections(), cfg["app"]["name"], cfg.getint("app", "port"), cfg.getboolean("app", "debug"))
print(cfg.get("app", "theme", fallback="light"), "database" in cfg, dict(cfg["database"]))
cfg["app"]["port"] = "9000"
with open("settings.ini", "w") as f:
    cfg.write(f)

toml_text = """title = "Site"
[owner]
name = "Manish"
langs = ["python", "sql"]
[server]
port = 8000
debug = false
"""
data = tomllib.loads(toml_text)          # tomllib.load(open("pyproject.toml", "rb")) for a file
print(data["owner"]["langs"], data["server"]["port"], type(data["server"]["debug"]).__name__)` },
    { how: { en: `- **INI** files have \`[sections]\` with \`key = value\` lines. \`configparser\` keeps every value as a **string**, so it gives typed getters.
- **Line 15** → ['app', 'database'] CodeSeekho 8080 True (\`getboolean\` understands true/false, yes/no, on/off, 1/0).
- **Line 16** \`fallback\` for missing keys; sections work like dicts → light True {'path': 'data/site.db', 'timeout': '5.5'}.
- **Lines 17–19** change a value (as a string) and write the file back.
- **TOML** is newer and has real types: strings, numbers, booleans, lists, nested tables. \`tomllib\` (Python 3.11+) only **reads** (writing needs the \`tomli-w\` package) → ['python', 'sql'] 8000 bool.
- Why config files: the same program can run with different settings (development vs production) without editing code, and **secrets** (passwords, API keys) are kept in environment variables or a \`.env\` file that is **never** committed to git.`,
      hi: `- **INI** files mein \`[sections]\` aur \`key = value\` lines hoti hain. \`configparser\` har value **string** mein rakhta hai, isliye typed getters deta hai.
- **Line 15** → ['app', 'database'] CodeSeekho 8080 True (\`getboolean\` true/false, yes/no, on/off, 1/0 samajhta hai).
- **Line 16** gayab keys ke liye \`fallback\`; sections dict jaise chalte hain → light True {'path': 'data/site.db', 'timeout': '5.5'}.
- **Line 17–19** value badlo (string mein) aur file wapas likho.
- **TOML** naya hai aur asli types rakhta hai: strings, numbers, booleans, lists, nested tables. \`tomllib\` (Python 3.11+) sirf **padhta** hai (likhne ke liye \`tomli-w\` package) → ['python', 'sql'] 8000 bool.
- Config files kyun: wahi program code badle bina alag settings (development vs production) se chal sakta hai, aur **secrets** (passwords, API keys) environment variables ya \`.env\` file mein rakhe jaate hain jo git mein **kabhi** commit nahi hoti.` } },

    { tip: { en: `**More config tricks.** A \`[DEFAULT]\` section in an INI file gives values that **every** section inherits (e.g. a shared \`timeout\`). **YAML** (\`.yml\`, used by Docker Compose, GitHub Actions, Kubernetes) needs the PyYAML package: \`yaml.safe_load(text)\` (never plain \`yaml.load\` on untrusted files). **.env** files are read with the python-dotenv package.`,
      hi: `**Config ki aur tricks.** INI file ka \`[DEFAULT]\` section aisi values deta hai jo **har** section ko milti hain (jaise saanjha \`timeout\`). **YAML** (\`.yml\`, Docker Compose, GitHub Actions, Kubernetes mein) ko PyYAML package chahiye: \`yaml.safe_load(text)\` (anjaan files par saadha \`yaml.load\` kabhi nahi). **.env** files python-dotenv package se padhi jaati hain.` } },

    { h: { en: 'Text tools: textwrap, difflib, Template', hi: 'Text tools: textwrap, difflib, Template' } },
    { title: { en: 'Wrap, compare and fill in text', hi: 'Text wrap, compare aur bharna' },
      code: c`import difflib
import textwrap
from string import Template

text = "Python is a simple and powerful language used for web apps, data science, machine learning and automation."
print(textwrap.fill(text, width=40))
print(textwrap.shorten(text, width=50, placeholder=" ..."))
print(textwrap.indent("line one\nline two", "> "))

old = ["apple", "banana", "cherry"]
new = ["apple", "blueberry", "cherry", "date"]
print("\n".join(difflib.unified_diff(old, new, "old.txt", "new.txt", lineterm="")))
print(difflib.get_close_matches("pyhton", ["python", "pandas", "typhoon", "java"]))
print(round(difflib.SequenceMatcher(None, "kitten", "sitting").ratio(), 3))

t = Template("Hello $name, your total is ₹${'$'}{amount}.")
print(t.substitute(name="Asha", amount=250))
print(t.safe_substitute(name="Ravi"))` },
    { how: { en: `- **Line 6** \`fill\` wraps at word boundaries to lines of at most 40 characters → three lines. (\`wrap\` returns the list of lines instead.)
- **Line 7** \`shorten\` fits text into a width, cutting whole words → "Python is a simple and powerful language used ...".
- **Line 8** \`indent\` adds a prefix to every line (used for quoting replies). \`textwrap.dedent\` does the opposite: removes common leading spaces from a triple-quoted string.
- **Line 12** \`unified_diff\` shows what changed, exactly like \`git diff\`: \`-banana\` removed, \`+blueberry\` and \`+date\` added, with a \`@@ -1,3 +1,4 @@\` header.
- **Line 13** \`get_close_matches\` powers "did you mean?" → ['python'].
- **Line 14** \`SequenceMatcher.ratio()\` is a similarity score from 0 to 1 → 0.615.
- **Lines 16–18** \`$name\` / \`\${amount}\` placeholders; \`substitute\` raises KeyError if one is missing, \`safe_substitute\` leaves it → Hello Asha, your total is ₹250. / Hello Ravi, your total is ₹\${amount}. Templates are safer than f-strings or \`format()\` for **user-written** templates because they can't access attributes or run expressions.`,
      hi: `- **Line 6** \`fill\` shabdon ki seema par zyada se zyada 40 characters ki lines mein todta hai → teen lines. (\`wrap\` lines ki list lautata hai.)
- **Line 7** \`shorten\` text ko chaudai mein fit karta hai, poore shabd kaat kar → "Python is a simple and powerful language used ...".
- **Line 8** \`indent\` har line ke aage prefix jodta hai (replies quote karne mein). \`textwrap.dedent\` ulta karta hai: triple-quoted string se common shuruaati spaces hataata hai.
- **Line 12** \`unified_diff\` dikhata hai kya badla, bilkul \`git diff\` jaisa: \`-banana\` hata, \`+blueberry\` aur \`+date\` jude, \`@@ -1,3 +1,4 @@\` header ke saath.
- **Line 13** \`get_close_matches\` "kya aapka matlab?" chalata hai → ['python'].
- **Line 14** \`SequenceMatcher.ratio()\` 0 se 1 tak similarity score → 0.615.
- **Line 16–18** \`$name\` / \`\${amount}\` placeholders; \`substitute\` koi gayab ho to KeyError deta hai, \`safe_substitute\` use chhod deta hai → Hello Asha, your total is ₹250. / Hello Ravi, your total is ₹\${amount}. **Users ke likhe** templates ke liye Templates f-strings ya \`format()\` se surakshit hain kyunki ye attributes access ya expressions nahi chala sakte.` } },

    { title: { en: 'Unicode details and Indian number formatting', hi: 'Unicode ki baarikiyaan aur Indian number formatting' },
      code: c`import unicodedata

for ch in ["A", "é", "₹", "७", "😀"]:
    print(ch, unicodedata.name(ch), unicodedata.category(ch))
print(unicodedata.numeric("७"), unicodedata.normalize("NFC", "é") == "é")
plain = "".join(c for c in unicodedata.normalize("NFD", "Café Señor") if unicodedata.category(c) != "Mn")
print(plain)

def inr(n):
    s = str(n)
    if len(s) <= 3:
        return s
    head, tail = s[:-3], s[-3:]
    groups = []
    while len(head) > 2:
        groups.insert(0, head[-2:])
        head = head[:-2]
    return ",".join([head, *groups, tail])

print(inr(1234567), inr(100000), inr(999), f"{1234567:,}")` },
    { how: { en: `- **Lines 3–4** \`unicodedata\` knows every character: its official **name** and **category** (Lu = uppercase letter, Ll = lowercase, Sc = currency symbol, Nd = decimal digit, So = other symbol) → A LATIN CAPITAL LETTER A Lu / é LATIN SMALL LETTER E WITH ACUTE Ll / ₹ INDIAN RUPEE SIGN Sc / ७ DEVANAGARI DIGIT SEVEN Nd / 😀 GRINNING FACE So.
- **Line 5** Devanagari digits have numeric values → 7.0. The same "é" can be stored as one character or as e + a combining accent; \`normalize("NFC", ...)\` makes them equal → True. Always normalise before comparing user text.
- **Lines 6–7** decompose (NFD), then drop the combining marks (category Mn) → Cafe Senor. Search engines do this so "cafe" finds "café".
- **Lines 9–18** Indian grouping (lakh, crore): last 3 digits, then groups of 2 → 12,34,567 1,00,000 999, while Python's \`,\` format uses groups of 3 → 1,234,567. (The \`locale\` module and the Babel package can also format numbers per country.)`,
      hi: `- **Line 3–4** \`unicodedata\` har character jaanta hai: uska aadhikarik **naam** aur **category** (Lu = uppercase letter, Ll = lowercase, Sc = currency symbol, Nd = decimal digit, So = other symbol) → A LATIN CAPITAL LETTER A Lu / é LATIN SMALL LETTER E WITH ACUTE Ll / ₹ INDIAN RUPEE SIGN Sc / ७ DEVANAGARI DIGIT SEVEN Nd / 😀 GRINNING FACE So.
- **Line 5** Devanagari digits ki numeric values hoti hain → 7.0. Wahi "é" ek character ya e + jodne wala accent ki tarah rakha ja sakta hai; \`normalize("NFC", ...)\` dono ko barabar karta hai → True. Users ka text compare karne se pehle hamesha normalise karo.
- **Line 6–7** todo (NFD), phir jodne wale marks (category Mn) hatao → Cafe Senor. Search engines yahi karte hain taaki "cafe" se "café" mile.
- **Line 9–18** Indian grouping (lakh, crore): aakhri 3 digits, phir 2-2 ke group → 12,34,567 1,00,000 999, jabki Python ka \`,\` format 3-3 ke group → 1,234,567. (\`locale\` module aur Babel package bhi desh ke hisaab se numbers format karte hain.)` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import xml.etree.ElementTree as ET\nr = ET.fromstring("<a><b x=\'1\'>hi</b><b x=\'2\'/></a>")\nprint(len(r), r.find("b").text, [b.get("x") for b in r])', answer: "2 hi ['1', '2']", out: true, why: { en: 'Attributes are strings.', hi: 'Attributes strings hote hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import html\nprint(html.escape("a < b & c"))', answer: 'a &lt; b &amp; c', out: true, why: { en: 'Special characters become entities.', hi: 'Khaas characters entities bante hain.' } },
      { q: { en: 'What type does `ConfigParser()["app"]["port"]` give for `port = 8080`?', hi: '`port = 8080` ke liye `ConfigParser()["app"]["port"]` ka type?' }, options: ['str', 'int', 'float'], answer: 0, why: { en: 'Use getint for an int.', hi: 'int ke liye getint.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from string import Template\nprint(Template("$a-$b").safe_substitute(a=1))', answer: '1-$b', out: true, why: { en: 'Missing names are left as they are.', hi: 'Gayab naam waise hi rehte hain.' } },
      { q: { en: 'Where would you keep an API key for your app?', hi: 'App ki API key kahan rakhoge?' }, options: [{ en: 'In an environment variable or an uncommitted .env file', hi: 'Environment variable ya bina commit ki .env file mein' }, { en: 'Inside the code on GitHub', hi: 'GitHub par code ke andar' }], answer: 0, why: { en: 'Secrets must never be committed.', hi: 'Secrets kabhi commit nahi hone chahiye.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Using the `xml_text` library document (given), write `book_prices(xml_text)` returning a dict title → price (int) for every `<book>`.', hi: 'Diye `xml_text` library document se `book_prices(xml_text)` likho jo har `<book>` ke liye dict title → price (int) lautaye.' }, starter: XML + 'import xml.etree.ElementTree as ET\n\ndef book_prices(xml_text):\n    pass\n',
      test: c`assert book_prices(xml_text) == {"Python Basics": 299, "Data Ki Kahani": 450} and book_prices("<library/>") == {}`, solution: XML + 'import xml.etree.ElementTree as ET\n\ndef book_prices(xml_text):\n    root = ET.fromstring(xml_text)\n    return {b.findtext("title"): int(b.findtext("price")) for b in root.findall("book")}' } },
    { exercise: { task: { en: 'Write `titles_in(xml_text, lang)` returning the titles of books whose `lang` attribute equals `lang`, using an XPath filter `book[@lang=\'...\']`.', hi: 'XPath filter `book[@lang=\'...\']` se `titles_in(xml_text, lang)` likho jo un books ki titles lautaye jinka `lang` attribute `lang` ho.' }, starter: XML + 'import xml.etree.ElementTree as ET\n\ndef titles_in(xml_text, lang):\n    pass\n',
      test: c`import linecache
assert "@lang" in "".join(linecache.getlines("main.py"))
assert titles_in(xml_text, "hi") == ["Data Ki Kahani"] and titles_in(xml_text, "en") == ["Python Basics"] and titles_in(xml_text, "fr") == []`, solution: XML + 'import xml.etree.ElementTree as ET\n\ndef titles_in(xml_text, lang):\n    root = ET.fromstring(xml_text)\n    return [b.findtext("title") for b in root.findall(f"book[@lang=\'{lang}\']")]' } },
    { exercise: { task: { en: 'Write `to_xml(students)` that turns a list of dicts like `{"name": "Asha", "marks": 91}` into `<students><student name="Asha">91</student>...</students>` text using ElementTree (`ET.tostring(..., encoding="unicode")`).', hi: '`to_xml(students)` likho jo `{"name": "Asha", "marks": 91}` jaise dicts ki list ko ElementTree (`ET.tostring(..., encoding="unicode")`) se `<students><student name="Asha">91</student>...</students>` text banaye.' }, starter: 'import xml.etree.ElementTree as ET\n\ndef to_xml(students):\n    pass\n',
      test: c`assert to_xml([{"name": "Asha", "marks": 91}, {"name": "Ravi", "marks": 78}]) == '<students><student name="Asha">91</student><student name="Ravi">78</student></students>'
assert to_xml([{"name": "A&B", "marks": 1}]) == '<students><student name="A&amp;B">1</student></students>'`, solution: 'import xml.etree.ElementTree as ET\n\ndef to_xml(students):\n    root = ET.Element("students")\n    for s in students:\n        ET.SubElement(root, "student", name=s["name"]).text = str(s["marks"])\n    return ET.tostring(root, encoding="unicode")' } },
    { exercise: { task: { en: 'RSS feeds are XML. Write `latest_headlines(rss, n)` returning the first `n` `(title, link)` pairs of `<item>` elements anywhere under `<channel>` (use `.iter("item")`).', hi: 'RSS feeds XML hote hain. `latest_headlines(rss, n)` likho jo `<channel>` ke neeche kahin bhi `<item>` elements ke pehle `n` `(title, link)` jode lautaye (`.iter("item")` use karo).' }, starter: 'import xml.etree.ElementTree as ET\n\ndef latest_headlines(rss, n):\n    pass\n',
      test: c`rss = """<rss version="2.0"><channel><title>News</title>
<item><title>Monsoon arrives</title><link>https://n.in/1</link></item>
<item><title>Exam dates out</title><link>https://n.in/2</link></item>
<item><title>New metro line</title><link>https://n.in/3</link></item></channel></rss>"""
assert latest_headlines(rss, 2) == [("Monsoon arrives", "https://n.in/1"), ("Exam dates out", "https://n.in/2")] and len(latest_headlines(rss, 10)) == 3`, solution: 'import xml.etree.ElementTree as ET\n\ndef latest_headlines(rss, n):\n    root = ET.fromstring(rss)\n    return [(i.findtext("title"), i.findtext("link")) for i in root.iter("item")][:n]' } },
    { exercise: { task: { en: 'Write an `HTMLParser` subclass `TextOnly` that collects all text (data) from a page except inside `<script>` and `<style>`, and a function `visible_text(page)` returning the pieces joined with single spaces (each piece stripped, empty pieces skipped).', hi: '`HTMLParser` subclass `TextOnly` likho jo page ka saara text (data) ikattha kare, `<script>` aur `<style>` ke andar ka chhod kar, aur function `visible_text(page)` jo tukde ek space se jod kar lautaye (har tukda strip, khaali chhodo).' }, starter: 'from html.parser import HTMLParser\n\nclass TextOnly(HTMLParser):\n    pass\n\ndef visible_text(page):\n    pass\n',
      test: c`page = "<html><head><style>p{color:red}</style><title>Hi</title></head><body><p>Hello <b>world</b></p><script>var x = 1;</script><p> Bye </p></body></html>"
assert visible_text(page) == "Hi Hello world Bye"`, solution: 'from html.parser import HTMLParser\n\nclass TextOnly(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.parts = []\n        self.skip = 0\n\n    def handle_starttag(self, tag, attrs):\n        if tag in ("script", "style"):\n            self.skip += 1\n\n    def handle_endtag(self, tag):\n        if tag in ("script", "style"):\n            self.skip -= 1\n\n    def handle_data(self, data):\n        if not self.skip and data.strip():\n            self.parts.append(data.strip())\n\ndef visible_text(page):\n    p = TextOnly()\n    p.feed(page)\n    return " ".join(p.parts)' } },
    { exercise: { task: { en: 'Write `image_sources(page)` returning the `src` of every `<img>` tag whose `alt` attribute is missing or empty (an accessibility check), using `HTMLParser`.', hi: '`HTMLParser` se `image_sources(page)` likho jo har us `<img>` tag ka `src` lautaye jiska `alt` attribute gayab ya khaali ho (accessibility check).' }, starter: 'from html.parser import HTMLParser\n\ndef image_sources(page):\n    pass\n',
      test: c`page = '<img src="a.png" alt="Logo"><p><img src="b.jpg"></p><img src="c.gif" alt=""><IMG SRC="d.png">'
assert image_sources(page) == ["b.jpg", "c.gif", "d.png"]`, solution: 'from html.parser import HTMLParser\n\ndef image_sources(page):\n    found = []\n\n    class Finder(HTMLParser):\n        def handle_starttag(self, tag, attrs):\n            a = dict(attrs)\n            if tag == "img" and not a.get("alt"):\n                found.append(a.get("src"))\n\n    Finder().feed(page)\n    return found' } },
    { exercise: { task: { en: 'Safe comments: write `render_comments(comments)` that returns an HTML `<ul>` with one `<li>` per comment, **escaping** each comment with `html.escape` so nobody can inject a script.', hi: 'Surakshit comments: `render_comments(comments)` likho jo har comment ke liye ek `<li>` wali HTML `<ul>` lautaye, har comment `html.escape` se **escape** karke taaki koi script na ghusa sake.' }, starter: 'import html\n\ndef render_comments(comments):\n    pass\n',
      test: c`assert render_comments(["Nice!", "<script>steal()</script>"]) == "<ul><li>Nice!</li><li>&lt;script&gt;steal()&lt;/script&gt;</li></ul>" and render_comments([]) == "<ul></ul>"`, solution: 'import html\n\ndef render_comments(comments):\n    items = "".join(f"<li>{html.escape(c)}</li>" for c in comments)\n    return f"<ul>{items}</ul>"' } },
    { exercise: { task: { en: 'Write `load_settings(ini_text)` returning a dict `{"name": str, "port": int, "debug": bool, "timeout": float}` from the `[app]` and `[database]` sections, with defaults port 8000, debug False, timeout 3.0 if missing.', hi: '`load_settings(ini_text)` likho jo `[app]` aur `[database]` sections se dict `{"name": str, "port": int, "debug": bool, "timeout": float}` lautaye, gayab hon to defaults port 8000, debug False, timeout 3.0.' }, starter: 'import configparser\n\ndef load_settings(ini_text):\n    pass\n',
      test: c`full = "[app]\nname = Shop\nport = 9000\ndebug = yes\n[database]\ntimeout = 7.5\n"
assert load_settings(full) == {"name": "Shop", "port": 9000, "debug": True, "timeout": 7.5}
assert load_settings("[app]\nname = Mini\n[database]\n") == {"name": "Mini", "port": 8000, "debug": False, "timeout": 3.0}`, solution: 'import configparser\n\ndef load_settings(ini_text):\n    cfg = configparser.ConfigParser()\n    cfg.read_string(ini_text)\n    return {\n        "name": cfg.get("app", "name"),\n        "port": cfg.getint("app", "port", fallback=8000),\n        "debug": cfg.getboolean("app", "debug", fallback=False),\n        "timeout": cfg.getfloat("database", "timeout", fallback=3.0),\n    }' } },
    { exercise: { task: { en: 'Write `write_ini(path, settings)` where settings is a dict of dicts (section → key → value). Write it with `configparser` (convert values to strings) and return the text of the file.', hi: '`write_ini(path, settings)` likho jahan settings dicts ka dict (section → key → value) hai. Ise `configparser` se likho (values strings mein badlo) aur file ka text lautao.' }, starter: 'import configparser\n\ndef write_ini(path, settings):\n    pass\n',
      test: c`import configparser
text = write_ini("out.ini", {"app": {"name": "Site", "port": 80}, "db": {"path": "x.db"}})
c2 = configparser.ConfigParser(); c2.read("out.ini")
assert c2.sections() == ["app", "db"] and c2.getint("app", "port") == 80 and "[db]" in text and "path = x.db" in text`, solution: 'import configparser\n\ndef write_ini(path, settings):\n    cfg = configparser.ConfigParser()\n    for section, values in settings.items():\n        cfg[section] = {k: str(v) for k, v in values.items()}\n    with open(path, "w") as f:\n        cfg.write(f)\n    with open(path) as f:\n        return f.read()' } },
    { exercise: { task: { en: 'Write `project_info(toml_text)` that reads a `pyproject.toml`-style text with `tomllib` and returns `(name, version, dependencies)` from the `[project]` table (dependencies default to an empty list).', hi: '`project_info(toml_text)` likho jo `tomllib` se `pyproject.toml` jaisa text padh kar `[project]` table se `(name, version, dependencies)` lautaye (dependencies default khaali list).' }, starter: 'import tomllib\n\ndef project_info(toml_text):\n    pass\n',
      test: c`t = '[project]\nname = "codeseekho"\nversion = "1.2.0"\ndependencies = ["pandas>=2", "numpy"]\n[tool.black]\nline-length = 100\n'
assert project_info(t) == ("codeseekho", "1.2.0", ["pandas>=2", "numpy"]) and project_info('[project]\nname = "x"\nversion = "0.1"\n') == ("x", "0.1", [])`, solution: 'import tomllib\n\ndef project_info(toml_text):\n    project = tomllib.loads(toml_text)["project"]\n    return project["name"], project["version"], project.get("dependencies", [])' } },
    { exercise: { task: { en: 'Write `box(text, width)` that wraps `text` with `textwrap.wrap` to `width` and draws a box around it: a top/bottom line of `+` and `-`, and each line as `| line padded to width |`. Return the box as one string with newlines.', hi: '`box(text, width)` likho jo `text` ko `textwrap.wrap` se `width` tak wrap kare aur uske chaaron taraf box banaye: `+` aur `-` ki upar/neeche ki line, aur har line `| width tak padded line |`. Box newlines ke saath ek string mein lautao.' }, starter: 'import textwrap\n\ndef box(text, width):\n    pass\n',
      test: c`assert box("Python is fun to learn", 10) == "+------------+\n| Python is  |\n| fun to     |\n| learn      |\n+------------+"`, solution: 'import textwrap\n\ndef box(text, width):\n    border = "+" + "-" * (width + 2) + "+"\n    lines = [f"| {line.ljust(width)} |" for line in textwrap.wrap(text, width)]\n    return "\\n".join([border, *lines, border])' } },
    { exercise: { task: { en: '"Did you mean?": write `suggest(command, known)` returning `"Unknown command: X. Did you mean Y?"` using the best `difflib.get_close_matches` result, or `"Unknown command: X"` if nothing is close, or `"OK"` if the command is known.', hi: '"Kya aapka matlab?": `suggest(command, known)` likho jo `difflib.get_close_matches` ke sabse achhe result se `"Unknown command: X. Did you mean Y?"` lautaye, kuch paas na ho to `"Unknown command: X"`, aur command pata ho to `"OK"`.' }, starter: 'import difflib\n\ndef suggest(command, known):\n    pass\n',
      test: c`known = ["install", "uninstall", "list", "freeze", "show"]
assert suggest("instal", known) == "Unknown command: instal. Did you mean install?" and suggest("lst", known) == "Unknown command: lst. Did you mean list?"
assert suggest("xyz", known) == "Unknown command: xyz" and suggest("show", known) == "OK"`, solution: 'import difflib\n\ndef suggest(command, known):\n    if command in known:\n        return "OK"\n    close = difflib.get_close_matches(command, known, n=1)\n    if close:\n        return f"Unknown command: {command}. Did you mean {close[0]}?"\n    return f"Unknown command: {command}"' } },
    { exercise: { task: { en: 'Write `changed_lines(old_text, new_text)` returning `(removed, added)` lists of lines using `difflib.ndiff` (lines starting with "- " were removed, "+ " added; strip the 2-character prefix).', hi: '`difflib.ndiff` se `changed_lines(old_text, new_text)` likho jo lines ki `(removed, added)` lists lautaye ("- " se shuru lines hati, "+ " judi; 2-character prefix hatao).' }, starter: 'import difflib\n\ndef changed_lines(old_text, new_text):\n    pass\n',
      test: c`old = "name: Asha\ncity: Patna\nmarks: 90"
new = "name: Asha\ncity: Delhi\nmarks: 90\nrank: 2"
assert changed_lines(old, new) == (["city: Patna"], ["city: Delhi", "rank: 2"]) and changed_lines("a", "a") == ([], [])`, solution: 'import difflib\n\ndef changed_lines(old_text, new_text):\n    removed, added = [], []\n    for line in difflib.ndiff(old_text.splitlines(), new_text.splitlines()):\n        if line.startswith("- "):\n            removed.append(line[2:])\n        elif line.startswith("+ "):\n            added.append(line[2:])\n    return removed, added' } },
    { exercise: { task: { en: 'Duplicate questions: write `similar_pairs(questions, threshold)` returning the index pairs `(i, j)` (i < j) whose lower-cased texts have a `SequenceMatcher` ratio ≥ threshold.', hi: 'Duplicate sawaal: `similar_pairs(questions, threshold)` likho jo un index jodon `(i, j)` (i < j) ko lautaye jinke lowercase texts ka `SequenceMatcher` ratio ≥ threshold ho.' }, starter: 'import difflib\n\ndef similar_pairs(questions, threshold):\n    pass\n',
      test: c`qs = ["How do I reset my password?", "How can I reset my password?", "What is the course fee?", "how do i reset my PASSWORD"]
assert similar_pairs(qs, 0.85) == [(0, 1), (0, 3), (1, 3)] and similar_pairs(qs, 0.99) == []`, solution: 'import difflib\n\ndef similar_pairs(questions, threshold):\n    low = [q.lower() for q in questions]\n    pairs = []\n    for i in range(len(low)):\n        for j in range(i + 1, len(low)):\n            if difflib.SequenceMatcher(None, low[i], low[j]).ratio() >= threshold:\n                pairs.append((i, j))\n    return pairs' } },
    { exercise: { task: { en: 'SMS templates: write `render_sms(template, data)` using `string.Template.safe_substitute`, and `missing_fields(template, data)` returning the sorted list of placeholder names in the template that `data` doesn\'t provide (use `Template.get_identifiers()`, Python 3.11+).', hi: 'SMS templates: `string.Template.safe_substitute` se `render_sms(template, data)` likho, aur `missing_fields(template, data)` jo template ke un placeholder naamon ki sorted list lautaye jo `data` nahi deta (`Template.get_identifiers()`, Python 3.11+, use karo).' }, starter: 'from string import Template\n\ndef render_sms(template, data):\n    pass\n\ndef missing_fields(template, data):\n    pass\n',
      test: c`tpl = "Hi $name, your order $order_id of ₹${'$'}{amount} ships on $date."
assert render_sms(tpl, {"name": "Asha", "order_id": "A12", "amount": 499, "date": "Mon"}) == "Hi Asha, your order A12 of ₹499 ships on Mon."
assert render_sms(tpl, {"name": "Ravi"}) == "Hi Ravi, your order $order_id of ₹${'$'}{amount} ships on $date." and missing_fields(tpl, {"name": "Ravi"}) == ["amount", "date", "order_id"]`, solution: 'from string import Template\n\ndef render_sms(template, data):\n    return Template(template).safe_substitute(data)\n\ndef missing_fields(template, data):\n    return sorted(set(Template(template).get_identifiers()) - set(data))' } },
    { exercise: { task: { en: 'Write `strip_accents(text)` that removes accents (combining marks, category "Mn") after `unicodedata.normalize("NFD", ...)`, so "Crème Brûlée" → "Creme Brulee".', hi: '`strip_accents(text)` likho jo `unicodedata.normalize("NFD", ...)` ke baad accents (jodne wale marks, category "Mn") hataye, taaki "Crème Brûlée" → "Creme Brulee".' }, starter: 'import unicodedata\n\ndef strip_accents(text):\n    pass\n',
      test: c`assert strip_accents("Crème Brûlée") == "Creme Brulee" and strip_accents("São Paulo") == "Sao Paulo" and strip_accents("plain") == "plain"`, solution: 'import unicodedata\n\ndef strip_accents(text):\n    return "".join(ch for ch in unicodedata.normalize("NFD", text) if unicodedata.category(ch) != "Mn")' } },
    { exercise: { task: { en: 'Write `format_inr(amount)` for a non-negative number: Indian digit grouping for the whole part and exactly 2 decimals with a ₹ sign (1234567.5 → "₹12,34,567.50", 999 → "₹999.00").', hi: 'Non-negative number ke liye `format_inr(amount)` likho: poore hisse mein Indian digit grouping aur ₹ ke saath bilkul 2 decimals (1234567.5 → "₹12,34,567.50", 999 → "₹999.00").' }, starter: 'def format_inr(amount):\n    pass\n',
      test: c`assert format_inr(1234567.5) == "₹12,34,567.50" and format_inr(999) == "₹999.00" and format_inr(100000) == "₹1,00,000.00" and format_inr(12345678901.239) == "₹12,34,56,78,901.24" and format_inr(0) == "₹0.00"`, solution: 'def format_inr(amount):\n    whole, frac = f"{amount:.2f}".split(".")\n    if len(whole) > 3:\n        head, tail = whole[:-3], whole[-3:]\n        groups = []\n        while len(head) > 2:\n            groups.insert(0, head[-2:])\n            head = head[:-2]\n        whole = ",".join([head, *groups, tail])\n    return f"₹{whole}.{frac}"' } },
  ],
};
