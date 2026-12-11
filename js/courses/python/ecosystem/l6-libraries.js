// Python › Concurrency, the internet and packaging › 6. A tour of the Python ecosystem, with Pillow (images) and NetworkX (graphs) hands-on. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'libraries-tour',
  title: { en: 'The Python ecosystem: which library for which job, with Pillow and NetworkX hands-on', hi: 'Python ecosystem: kaunse kaam ke liye kaunsi library, Pillow aur NetworkX haath se' },
  blocks: [
    { en: `Python's real power is its **ecosystem**: more than half a million packages on PyPI. You never need to know them all; you need to know **which one solves which problem**, and how to learn a new one quickly (read its README "quick start", try the smallest example, then look up the API reference).

| Area | Libraries | Typical jobs |
|---|---|---|
| **Data & science** | NumPy, pandas, Polars, SciPy, statsmodels, SymPy | tables, statistics, maths, symbolic algebra |
| **Charts** | Matplotlib, seaborn, Plotly, Altair, Bokeh | reports, dashboards, interactive charts |
| **Machine learning** | scikit-learn, XGBoost, LightGBM | prediction on tables |
| **Deep learning & LLMs** | PyTorch, TensorFlow/Keras, JAX, Hugging Face transformers, LangChain, LlamaIndex | images, text, speech, chatbots, RAG |
| **Images & video** | **Pillow**, OpenCV, scikit-image, imageio, moviepy | resize, filters, face detection, video editing |
| **Audio** | librosa, pydub, soundfile | music analysis, speech features |
| **Graphs & networks** | **NetworkX**, igraph | routes, social networks, dependencies |
| **Office files & PDFs** | openpyxl, xlsxwriter, python-docx, python-pptx, pypdf, pdfplumber, reportlab, PyMuPDF | read/write Excel, Word, PowerPoint, PDFs |
| **Web apps & APIs** | Django, Flask, FastAPI, requests, httpx, pydantic | websites, REST APIs, data validation |
| **Scraping & browser automation** | BeautifulSoup, lxml, Scrapy, Selenium, Playwright | collect data, test websites |
| **Databases** | SQLAlchemy, psycopg, PyMySQL, pymongo, redis-py | SQL and NoSQL from Python |
| **Command line & terminal** | argparse, click, typer, rich, textual | professional CLI tools |
| **Automation** | schedule, APScheduler, pyautogui, watchdog, paramiko | timed jobs, desktop automation, SSH |
| **Testing & quality** | pytest, hypothesis, coverage, black, ruff, mypy | tests, formatting, linting, type checking |
| **Maps & geo** | geopandas, shapely, folium | maps, distances, regions |
| **Hardware & IoT** | pyserial, RPi.GPIO, MicroPython | Arduino, Raspberry Pi, sensors |
| **Finance** | yfinance, QuantLib, backtrader | prices, risk, trading strategies |

Two of these run right here in your browser: **Pillow** for images and **NetworkX** for graphs. The rest are shown with short "on your computer" examples.`,
      hi: `Python ki asli taaqat uska **ecosystem** hai: PyPI par aadhe million se zyada packages. Sab jaanne ki zaroorat nahi; jaanna hai **kaunsa kaunsi problem hal karta hai**, aur naya jaldi kaise seekhein (README ka "quick start" padho, sabse chhota example aazmao, phir API reference dekho).

| Kshetra | Libraries | Aam kaam |
|---|---|---|
| **Data aur science** | NumPy, pandas, Polars, SciPy, statsmodels, SymPy | tables, statistics, maths, symbolic algebra |
| **Charts** | Matplotlib, seaborn, Plotly, Altair, Bokeh | reports, dashboards, interactive charts |
| **Machine learning** | scikit-learn, XGBoost, LightGBM | tables par prediction |
| **Deep learning aur LLMs** | PyTorch, TensorFlow/Keras, JAX, Hugging Face transformers, LangChain, LlamaIndex | images, text, speech, chatbots, RAG |
| **Images aur video** | **Pillow**, OpenCV, scikit-image, imageio, moviepy | resize, filters, face detection, video editing |
| **Audio** | librosa, pydub, soundfile | music analysis, speech features |
| **Graphs aur networks** | **NetworkX**, igraph | raaste, social networks, dependencies |
| **Office files aur PDFs** | openpyxl, xlsxwriter, python-docx, python-pptx, pypdf, pdfplumber, reportlab, PyMuPDF | Excel, Word, PowerPoint, PDFs padhna/likhna |
| **Web apps aur APIs** | Django, Flask, FastAPI, requests, httpx, pydantic | websites, REST APIs, data validation |
| **Scraping aur browser automation** | BeautifulSoup, lxml, Scrapy, Selenium, Playwright | data ikattha karna, websites test karna |
| **Databases** | SQLAlchemy, psycopg, PyMySQL, pymongo, redis-py | Python se SQL aur NoSQL |
| **Command line aur terminal** | argparse, click, typer, rich, textual | professional CLI tools |
| **Automation** | schedule, APScheduler, pyautogui, watchdog, paramiko | samay par jobs, desktop automation, SSH |
| **Testing aur quality** | pytest, hypothesis, coverage, black, ruff, mypy | tests, formatting, linting, type checking |
| **Maps aur geo** | geopandas, shapely, folium | naqshe, dooriyan, kshetra |
| **Hardware aur IoT** | pyserial, RPi.GPIO, MicroPython | Arduino, Raspberry Pi, sensors |
| **Finance** | yfinance, QuantLib, backtrader | daam, risk, trading strategies |

Inme se do yahin browser mein chalti hain: images ke liye **Pillow** aur graphs ke liye **NetworkX**. Baaki chhote "apne computer par" examples ke saath dikhaayi gayi hain.` },

    { h: { en: 'Pillow: images in Python (runs here)', hi: 'Pillow: Python mein images (yahin chalta hai)' } },
    { title: { en: 'Create, edit and save an image', hi: 'Image banana, badalna aur save karna' },
      code: c`import io
from PIL import Image, ImageDraw, ImageOps
import matplotlib.pyplot as plt

img = Image.new("RGB", (320, 180), "#12355B")                 # width × height, background colour
draw = ImageDraw.Draw(img)
for i in range(6):
    draw.ellipse((20 + i * 45, 50, 70 + i * 45, 100), fill=(255, 140 - i * 20, 30 + i * 35))
draw.rectangle((10, 130, 310, 170), outline="white", width=2)
draw.text((20, 142), "Made with Pillow", fill="white")

small = img.resize((160, 90))
gray = ImageOps.grayscale(img)
thumb = img.copy()
thumb.thumbnail((100, 100))                                    # keeps the aspect ratio
print(img.size, img.mode, small.size, gray.mode, thumb.size)
print(img.getpixel((45, 75)), img.getpixel((0, 0)))

buf = io.BytesIO()
img.save(buf, format="PNG")                                    # img.save("banner.png") on disk
print(Image.open(io.BytesIO(buf.getvalue())).format)

fig, axes = plt.subplots(1, 3, figsize=(9, 2))
for ax, (title, pic) in zip(axes, [("original", img), ("grayscale", gray), ("mirrored", ImageOps.mirror(img))]):
    ax.imshow(pic, cmap="gray" if pic.mode == "L" else None)
    ax.set_title(title)
    ax.axis("off")
plt.show()` },
    { how: { en: `- **Line 5** \`Image.new(mode, size, colour)\`: "RGB" has 3 numbers per pixel (red, green, blue, 0–255), "L" is grayscale, "RGBA" adds transparency. Open files with \`Image.open("photo.jpg")\`.
- **Lines 6–10** \`ImageDraw\` draws shapes and text onto the image; coordinates start at the **top-left** corner and y grows downwards.
- **Lines 12–16** \`resize\` sets an exact size; \`thumbnail\` shrinks **in place** keeping the aspect ratio (320×180 → 100×56) → (320, 180) RGB (160, 90) L (100, 56).
- **Line 17** read single pixels → (255, 140, 30) inside the first circle and (18, 53, 91), the background colour #12355B.
- **Lines 19–21** save to a file or to memory (to send over the web) → PNG.
- **Lines 23–28** Matplotlib can display Pillow images, side by side.
- Under the hood an image is a grid of numbers: \`numpy.array(img)\` gives a height × width × 3 array, which is how deep-learning models receive photos.`,
      hi: `- **Line 5** \`Image.new(mode, size, colour)\`: "RGB" mein har pixel ke 3 numbers (red, green, blue, 0–255), "L" grayscale, "RGBA" transparency jodta hai. Files \`Image.open("photo.jpg")\` se kholo.
- **Line 6–10** \`ImageDraw\` image par shapes aur text draw karta hai; coordinates **upar-baayein** kone se shuru aur y neeche badhta hai.
- **Line 12–16** \`resize\` bilkul size set karta hai; \`thumbnail\` aspect ratio rakhte hue **usi image mein** chhota karta hai (320×180 → 100×56) → (320, 180) RGB (160, 90) L (100, 56).
- **Line 17** ek-ek pixel padho → pehle circle ke andar (255, 140, 30) aur (18, 53, 91), background colour #12355B.
- **Line 19–21** file mein ya memory mein save karo (web par bhejne ke liye) → PNG.
- **Line 23–28** Matplotlib Pillow images ko saath-saath dikha sakta hai.
- Andar se image numbers ka grid hai: \`numpy.array(img)\` height × width × 3 array deta hai, isi tarah deep-learning models photos lete hain.` } },

    { h: { en: 'NetworkX: graphs and networks (runs here)', hi: 'NetworkX: graphs aur networks (yahin chalta hai)' } },
    { title: { en: 'Shortest routes between cities', hi: 'Shaharon ke beech sabse chhote raaste' },
      code: c`import networkx as nx

roads = nx.Graph()
roads.add_weighted_edges_from([
    ("Delhi", "Agra", 233), ("Agra", "Lucknow", 335), ("Delhi", "Jaipur", 281),
    ("Jaipur", "Agra", 239), ("Lucknow", "Varanasi", 320), ("Agra", "Gwalior", 120),
    ("Gwalior", "Varanasi", 690),
])
path = nx.shortest_path(roads, "Delhi", "Varanasi", weight="weight")
km = nx.shortest_path_length(roads, "Delhi", "Varanasi", weight="weight")
print(" -> ".join(path), km)
print(max(roads.degree, key=lambda d: d[1]), roads.number_of_nodes(), roads.number_of_edges())
print(sorted(roads.neighbors("Agra")))

deps = nx.DiGraph([("app", "pandas"), ("pandas", "numpy"), ("app", "requests"), ("requests", "urllib3")])
print(nx.is_directed_acyclic_graph(deps), sorted(nx.descendants(deps, "app")))` },
    { how: { en: `- A **graph** is **nodes** (cities, people, web pages, packages) connected by **edges** (roads, friendships, links, "depends on"), possibly with **weights** (distance, cost).
- **Lines 3–8** \`Graph\` is undirected (a road works both ways); \`add_weighted_edges_from\` adds edges with a "weight".
- **Lines 9–11** Dijkstra's algorithm finds the cheapest route → Delhi -> Agra -> Lucknow -> Varanasi 888. Google Maps, delivery apps and network routers solve this problem constantly.
- **Line 12** the **degree** is the number of connections; Agra is the hub → ('Agra', 4) 6 7.
- **Line 13** neighbours → ['Delhi', 'Gwalior', 'Jaipur', 'Lucknow'].
- **Lines 15–16** a \`DiGraph\` has one-way edges; for dependencies it must have no cycles (a DAG). \`descendants\` = everything "app" needs directly or indirectly → True ['numpy', 'pandas', 'requests', 'urllib3'].
- NetworkX also does PageRank (Google's original ranking), communities in social networks, centrality (most important nodes) and much more; the DSA course covers the algorithms themselves.`,
      hi: `- **Graph** **nodes** (shahar, log, web pages, packages) ka **edges** (sadkein, dostiyaan, links, "depends on") se juda samooh hai, shaayad **weights** (doori, kharcha) ke saath.
- **Line 3–8** \`Graph\` undirected hai (sadak dono taraf chalti hai); \`add_weighted_edges_from\` "weight" wale edges jodta hai.
- **Line 9–11** Dijkstra ka algorithm sabse sasta raasta dhoondhta hai → Delhi -> Agra -> Lucknow -> Varanasi 888. Google Maps, delivery apps aur network routers ye problem lagaataar hal karte hain.
- **Line 12** **degree** connections ki ginti hai; Agra hub hai → ('Agra', 4) 6 7.
- **Line 13** padosi → ['Delhi', 'Gwalior', 'Jaipur', 'Lucknow'].
- **Line 15–16** \`DiGraph\` ke edges ek-taraf hote hain; dependencies mein cycles nahi hone chahiye (DAG). \`descendants\` = jo kuch "app" ko seedhe ya ghuma-phira kar chahiye → True ['numpy', 'pandas', 'requests', 'urllib3'].
- NetworkX PageRank (Google ki asli ranking), social networks mein communities, centrality (sabse zaroori nodes) aur bahut kuch karta hai; algorithms khud DSA course mein hain.` } },

    { run: false, title: { en: 'Office files, PDFs, automation and terminal tools (on your computer)', hi: 'Office files, PDFs, automation aur terminal tools (apne computer par)' },
      code: c`# Excel: pip install openpyxl
from openpyxl import Workbook, load_workbook
wb = Workbook(); ws = wb.active; ws.title = "Marks"
ws.append(["Name", "Maths", "Science", "Total"])
for row, (name, m, s) in enumerate([("Asha", 91, 88), ("Ravi", 78, 85)], start=2):
    ws.append([name, m, s, f"=B{row}+C{row}"])          # real Excel formulas
wb.save("marks.xlsx")
print(load_workbook("marks.xlsx")["Marks"]["A2"].value)  # Asha

# Word: pip install python-docx
from docx import Document
doc = Document(); doc.add_heading("Certificate", 0); doc.add_paragraph("Awarded to Asha"); doc.save("cert.docx")

# PDF text: pip install pypdf
from pypdf import PdfReader
print(PdfReader("notes.pdf").pages[0].extract_text()[:200])

# Run a job every day at 9:00: pip install schedule
import schedule, time
schedule.every().day.at("09:00").do(lambda: print("send daily report"))
while True:
    schedule.run_pending(); time.sleep(30)

# Beautiful terminal output and CLIs: pip install rich typer
from rich.console import Console
from rich.table import Table
table = Table(title="Toppers"); table.add_column("Name"); table.add_column("Marks", justify="right")
table.add_row("Asha", "91"); table.add_row("Ravi", "78")
Console().print(table)

# Browser automation for testing websites: pip install playwright && playwright install
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    page = p.chromium.launch().new_page()
    page.goto("https://example.com"); print(page.title())

# Computer vision: pip install opencv-python
import cv2
img = cv2.imread("class.jpg")
faces = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml").detectMultiScale(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY))
print(len(faces), "faces")` },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'You must fill an Excel sheet with formulas from Python. Which library?', hi: 'Python se formulas wali Excel sheet bharni hai. Kaunsi library?' }, options: ['openpyxl', 'NetworkX', 'Pillow', 'requests'], answer: 0, why: { en: 'openpyxl reads and writes .xlsx.', hi: 'openpyxl .xlsx padhti-likhti hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from PIL import Image\nimg = Image.new("RGB", (400, 200))\nimg.thumbnail((100, 100))\nprint(img.size)', answer: '(100, 50)', out: true, why: { en: 'Aspect ratio 2:1 is kept.', hi: '2:1 aspect ratio bana rehta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import networkx as nx\ng = nx.Graph([(1, 2), (2, 3), (4, 5)])\nprint(nx.number_connected_components(g), g.degree[2])', answer: '2 2', out: true, why: { en: '{1,2,3} and {4,5}; node 2 has 2 edges.', hi: '{1,2,3} aur {4,5}; node 2 ke 2 edges.' } },
      { q: { en: 'Which library would you use to test a website by clicking through it automatically?', hi: 'Website ko apne aap click karke test karne ke liye kaunsi library?' }, options: ['Playwright or Selenium', 'pandas', 'SymPy'], answer: 0, why: { en: 'Browser automation.', hi: 'Browser automation.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Pick the library: `suggest_library(task)` returns the best match from this dict for keywords in the task (lower-cased): "excel" → "openpyxl", "pdf" → "pypdf", "image"/"photo" → "Pillow", "scrape" → "BeautifulSoup", "api" → "FastAPI", "graph"/"route" → "NetworkX", "chart" → "Matplotlib", else "search PyPI". The first keyword found (in dict order) wins.', hi: 'Library chuno: `suggest_library(task)` task (lowercase) ke keywords se is dict ka sabse achha match lautaye: "excel" → "openpyxl", "pdf" → "pypdf", "image"/"photo" → "Pillow", "scrape" → "BeautifulSoup", "api" → "FastAPI", "graph"/"route" → "NetworkX", "chart" → "Matplotlib", warna "search PyPI". Pehla mila keyword (dict kram mein) jeetega.' }, starter: 'LIBS = {"excel": "openpyxl", "pdf": "pypdf", "image": "Pillow", "photo": "Pillow", "scrape": "BeautifulSoup", "api": "FastAPI", "graph": "NetworkX", "route": "NetworkX", "chart": "Matplotlib"}\n\ndef suggest_library(task):\n    pass\n',
      test: c`assert suggest_library("Resize every Photo in a folder") == "Pillow" and suggest_library("make an Excel report with a chart") == "openpyxl" and suggest_library("shortest route between shops") == "NetworkX" and suggest_library("play music") == "search PyPI"`, solution: 'LIBS = {"excel": "openpyxl", "pdf": "pypdf", "image": "Pillow", "photo": "Pillow", "scrape": "BeautifulSoup", "api": "FastAPI", "graph": "NetworkX", "route": "NetworkX", "chart": "Matplotlib"}\n\ndef suggest_library(task):\n    text = task.lower()\n    for keyword, lib in LIBS.items():\n        if keyword in text:\n            return lib\n    return "search PyPI"' } },
    { exercise: { task: { en: 'Write `fit_size(size, box)` returning the largest `(w, h)` (ints, rounded to the nearest whole pixel) that fits inside `box` keeping the aspect ratio of `size`, never enlarging (like `thumbnail`). Check your answer against Pillow\'s `thumbnail` for the same sizes.', hi: '`fit_size(size, box)` likho jo `size` ka aspect ratio rakhte hue `box` mein aane wala sabse bada `(w, h)` (ints, sabse paas ke poore pixel tak round) lautaye, kabhi bada na kare (`thumbnail` jaisa). Pillow ke `thumbnail` se milaao.' }, starter: 'def fit_size(size, box):\n    pass\n',
      test: c`assert fit_size((400, 200), (100, 100)) == (100, 50) and fit_size((300, 600), (100, 100)) == (50, 100) and fit_size((50, 40), (100, 100)) == (50, 40) and fit_size((1920, 1080), (640, 640)) == (640, 360)`, solution: 'def fit_size(size, box):\n    w, h = size\n    scale = min(box[0] / w, box[1] / h, 1)\n    return round(w * scale), round(h * scale)' } },
    { exercise: { task: { en: 'Write `make_badge(text, color)` returning a 200×60 RGB Pillow image filled with `color` with a 3-pixel white border (`draw.rectangle(..., outline="white", width=3)`) and the text drawn in white at (12, 20).', hi: '`make_badge(text, color)` likho jo `color` se bhari 200×60 RGB Pillow image lautaye jisme 3-pixel safed border (`draw.rectangle(..., outline="white", width=3)`) aur (12, 20) par safed text ho.' }, starter: 'from PIL import Image, ImageDraw\n\ndef make_badge(text, color):\n    pass\n',
      test: c`img = make_badge("Python Pro", (20, 120, 60))
assert img.size == (200, 60) and img.mode == "RGB" and img.getpixel((0, 0)) == (255, 255, 255) and img.getpixel((100, 5)) == (20, 120, 60) and img.getpixel((199, 59)) == (255, 255, 255)
assert any(img.getpixel((x, y)) != (20, 120, 60) for x in range(12, 100) for y in range(20, 35))`, solution: 'from PIL import Image, ImageDraw\n\ndef make_badge(text, color):\n    img = Image.new("RGB", (200, 60), color)\n    draw = ImageDraw.Draw(img)\n    draw.rectangle((0, 0, 199, 59), outline="white", width=3)\n    draw.text((12, 20), text, fill="white")\n    return img' } },
    { exercise: { task: { en: 'Square crop for profile pictures: `center_square(img)` returns the largest centred square crop (`img.crop((left, top, right, bottom))`).', hi: 'Profile pictures ke liye square crop: `center_square(img)` beech ka sabse bada square crop lautaye (`img.crop((left, top, right, bottom))`).' }, starter: 'from PIL import Image\n\ndef center_square(img):\n    pass\n',
      test: c`from PIL import Image
im = Image.new("RGB", (300, 200), "black")
im.putpixel((50, 0), (255, 0, 0)); im.putpixel((49, 0), (0, 255, 0))
sq = center_square(im)
assert sq.size == (200, 200) and sq.getpixel((0, 0)) == (255, 0, 0) and center_square(Image.new("L", (80, 120))).size == (80, 80)`, solution: 'from PIL import Image\n\ndef center_square(img):\n    w, h = img.size\n    side = min(w, h)\n    left, top = (w - side) // 2, (h - side) // 2\n    return img.crop((left, top, left + side, top + side))' } },
    { exercise: { task: { en: 'Brightness: `average_brightness(img)` converts to grayscale ("L") and returns the mean pixel value rounded to 1 (use `list(gray.getdata())` or `gray.histogram()`). Then `is_dark(img)` = brightness below 60.', hi: 'Chamak: `average_brightness(img)` grayscale ("L") mein badal kar pixels ki mean value 1 round lautaye (`list(gray.getdata())` ya `gray.histogram()`). Phir `is_dark(img)` = chamak 60 se kam.' }, starter: 'from PIL import Image\n\ndef average_brightness(img):\n    pass\n\ndef is_dark(img):\n    pass\n',
      test: c`from PIL import Image
im = Image.new("L", (10, 10), 0)
for x in range(5):
    for y in range(10): im.putpixel((x, y), 200)
assert average_brightness(im) == 100.0 and not is_dark(im) and is_dark(Image.new("RGB", (4, 4), (10, 20, 30))) and average_brightness(Image.new("RGB", (2, 2), "white")) == 255.0`, solution: 'from PIL import Image\n\ndef average_brightness(img):\n    gray = img.convert("L")\n    hist = gray.histogram()\n    total = sum(value * count for value, count in enumerate(hist))\n    return round(total / (gray.width * gray.height), 1)\n\ndef is_dark(img):\n    return average_brightness(img) < 60' } },
    { exercise: { task: { en: 'Pixel maths: `invert(img)` returns a new RGB image where every channel value v becomes 255 − v, using `Image.eval` or `ImageOps.invert`; and `red_only(img)` keeps the red channel and sets green and blue to 0 (use `img.split()` and `Image.merge`).', hi: 'Pixel maths: `invert(img)` nayi RGB image lautaye jahan har channel value v, 255 − v ban jaaye, `Image.eval` ya `ImageOps.invert` se; aur `red_only(img)` red channel rakhe aur green-blue 0 kare (`img.split()` aur `Image.merge`).' }, starter: 'from PIL import Image, ImageOps\n\ndef invert(img):\n    pass\n\ndef red_only(img):\n    pass\n',
      test: c`from PIL import Image
im = Image.new("RGB", (3, 3), (10, 100, 250))
assert invert(im).getpixel((1, 1)) == (245, 155, 5) and red_only(im).getpixel((2, 2)) == (10, 0, 0) and red_only(im).size == (3, 3)`, solution: 'from PIL import Image, ImageOps\n\ndef invert(img):\n    return ImageOps.invert(img.convert("RGB"))\n\ndef red_only(img):\n    r, g, b = img.convert("RGB").split()\n    zero = Image.new("L", img.size, 0)\n    return Image.merge("RGB", (r, zero, zero))' } },
    { exercise: { task: { en: 'Photo grid: `collage(images, cols, cell)` pastes images (each resized to `cell` × `cell`) into a grid with `cols` columns on a white RGB canvas, left to right, top to bottom, and returns the canvas.', hi: 'Photo grid: `collage(images, cols, cell)` images (har ek `cell` × `cell` mein resize) ko safed RGB canvas par `cols` columns wale grid mein, baayein se daayein, upar se neeche paste kare aur canvas lautaye.' }, starter: 'from PIL import Image\n\ndef collage(images, cols, cell):\n    pass\n',
      test: c`from PIL import Image
imgs = [Image.new("RGB", (40, 30), c_) for c_ in ["red", "green", "blue", "yellow", "black"]]
out = collage(imgs, 3, 20)
assert out.size == (60, 40) and out.getpixel((5, 5)) == (255, 0, 0) and out.getpixel((45, 5)) == (0, 0, 255) and out.getpixel((25, 25)) == (0, 0, 0) and out.getpixel((55, 35)) == (255, 255, 255)`, solution: 'from PIL import Image\n\ndef collage(images, cols, cell):\n    rows = (len(images) + cols - 1) // cols\n    canvas = Image.new("RGB", (cols * cell, rows * cell), "white")\n    for i, img in enumerate(images):\n        r, c_ = divmod(i, cols)\n        canvas.paste(img.resize((cell, cell)), (c_ * cell, r * cell))\n    return canvas' } },
    { exercise: { task: { en: 'Save in memory: `to_bytes(img, fmt)` saves the image into an `io.BytesIO` in the given format ("PNG" or "JPEG"; convert RGBA to RGB for JPEG) and returns the bytes; `from_bytes(data)` opens it again and returns `(format, size)`.', hi: 'Memory mein save: `to_bytes(img, fmt)` image ko diye format ("PNG" ya "JPEG"; JPEG ke liye RGBA ko RGB banao) mein `io.BytesIO` mein save karke bytes lautaye; `from_bytes(data)` use dobara khol kar `(format, size)` lautaye.' }, starter: 'import io\nfrom PIL import Image\n\ndef to_bytes(img, fmt):\n    pass\n\ndef from_bytes(data):\n    pass\n',
      test: c`from PIL import Image
im = Image.new("RGBA", (30, 20), (255, 0, 0, 128))
png, jpg = to_bytes(im, "PNG"), to_bytes(im, "JPEG")
assert png[:8] == b"\x89PNG\r\n\x1a\n" and jpg[:2] == b"\xff\xd8"
assert from_bytes(png) == ("PNG", (30, 20)) and from_bytes(jpg) == ("JPEG", (30, 20))`, solution: 'import io\nfrom PIL import Image\n\ndef to_bytes(img, fmt):\n    if fmt == "JPEG" and img.mode != "RGB":\n        img = img.convert("RGB")\n    buf = io.BytesIO()\n    img.save(buf, format=fmt)\n    return buf.getvalue()\n\ndef from_bytes(data):\n    img = Image.open(io.BytesIO(data))\n    return img.format, img.size' } },
    { exercise: { task: { en: 'Delivery routes: `best_route(edges, start, end)` builds a weighted NetworkX graph from `(a, b, km)` tuples and returns `(path, km)` for the shortest route, or `(None, None)` if there is no route (catch `nx.NetworkXNoPath`).', hi: 'Delivery raaste: `best_route(edges, start, end)` `(a, b, km)` tuples se weighted NetworkX graph banaye aur sabse chhote raaste ka `(path, km)` lautaye, raasta na ho to `(None, None)` (`nx.NetworkXNoPath` pakdo).' }, starter: 'import networkx as nx\n\ndef best_route(edges, start, end):\n    pass\n',
      test: c`edges = [("Shop", "A", 4), ("A", "B", 3), ("Shop", "B", 10), ("B", "Home", 2), ("X", "Y", 1)]
assert best_route(edges, "Shop", "Home") == (["Shop", "A", "B", "Home"], 9) and best_route(edges, "Shop", "Y") == (None, None)`, solution: 'import networkx as nx\n\ndef best_route(edges, start, end):\n    g = nx.Graph()\n    g.add_weighted_edges_from(edges)\n    try:\n        path = nx.shortest_path(g, start, end, weight="weight")\n        return path, nx.shortest_path_length(g, start, end, weight="weight")\n    except nx.NetworkXNoPath:\n        return None, None' } },
    { exercise: { task: { en: 'Friend suggestions: `suggest_friends(friendships, person)` returns people who are friends of `person`\'s friends but not already friends (and not the person), sorted by the number of mutual friends (most first, ties alphabetical), as `(name, mutual_count)` pairs. Use `nx.Graph` and `common_neighbors`.', hi: 'Dost sujhaav: `suggest_friends(friendships, person)` un logon ko lautaye jo `person` ke doston ke dost hain par pehle se dost nahi (aur khud person nahi), mutual friends ki ginti ke kram mein (zyada pehle, barabari alphabetical), `(name, mutual_count)` jodon mein. `nx.Graph` aur `common_neighbors` use karo.' }, starter: 'import networkx as nx\n\ndef suggest_friends(friendships, person):\n    pass\n',
      test: c`f = [("Asha", "Ravi"), ("Asha", "Meena"), ("Ravi", "Kiran"), ("Meena", "Kiran"), ("Meena", "Dev"), ("Kiran", "Zoya")]
assert suggest_friends(f, "Asha") == [("Kiran", 2), ("Dev", 1)] and suggest_friends(f, "Zoya") == [("Meena", 1), ("Ravi", 1)]`, solution: 'import networkx as nx\n\ndef suggest_friends(friendships, person):\n    g = nx.Graph(friendships)\n    friends = set(g.neighbors(person))\n    candidates = {fof for f in friends for fof in g.neighbors(f)} - friends - {person}\n    scored = [(c_, len(list(nx.common_neighbors(g, person, c_)))) for c_ in candidates]\n    return sorted(scored, key=lambda p: (-p[1], p[0]))' } },
    { exercise: { task: { en: 'Groups in a network: `groups(edges, people)` returns the connected components of a graph containing every person in `people` (even people with no edges), each component as a sorted list, the list of components sorted by size (largest first, then alphabetically by first name).', hi: 'Network mein groups: `groups(edges, people)` aise graph ke connected components lautaye jisme `people` ka har vyakti ho (bina edges wale bhi), har component sorted list, aur components ki list size ke kram mein (sabse bada pehle, phir pehle naam ke alphabetical).' }, starter: 'import networkx as nx\n\ndef groups(edges, people):\n    pass\n',
      test: c`assert groups([("a", "b"), ("c", "d"), ("d", "e")], ["a", "b", "c", "d", "e", "z"]) == [["c", "d", "e"], ["a", "b"], ["z"]]`, solution: 'import networkx as nx\n\ndef groups(edges, people):\n    g = nx.Graph()\n    g.add_nodes_from(people)\n    g.add_edges_from(edges)\n    comps = [sorted(c_) for c_ in nx.connected_components(g)]\n    return sorted(comps, key=lambda c_: (-len(c_), c_[0]))' } },
    { exercise: { task: { en: 'Course prerequisites: `study_order(prereqs)` where prereqs is a list of `(before, after)` pairs returns a valid study order using `nx.DiGraph` and `nx.lexicographical_topological_sort` (alphabetical among choices), or raises ValueError("cycle") if the graph has a cycle. ([LeetCode 210](https://leetcode.com/problems/course-schedule-ii/) idea)', hi: 'Course prerequisites: `study_order(prereqs)` jahan prereqs `(before, after)` jodon ki list hai, `nx.DiGraph` aur `nx.lexicographical_topological_sort` (vikalpon mein alphabetical) se sahi padhai kram lautaye, ya graph mein cycle ho to ValueError("cycle"). ([LeetCode 210](https://leetcode.com/problems/course-schedule-ii/) ka vichaar)' }, starter: 'import networkx as nx\n\ndef study_order(prereqs):\n    pass\n',
      test: c`p = [("python", "pandas"), ("python", "dsa"), ("pandas", "ml"), ("maths", "ml"), ("dsa", "interviews")]
assert study_order(p) == ["maths", "python", "dsa", "interviews", "pandas", "ml"]
try:
    study_order([("a", "b"), ("b", "a")]); ok = False
except ValueError:
    ok = True
assert ok`, solution: 'import networkx as nx\n\ndef study_order(prereqs):\n    g = nx.DiGraph(prereqs)\n    if not nx.is_directed_acyclic_graph(g):\n        raise ValueError("cycle")\n    return list(nx.lexicographical_topological_sort(g))' } },
    { exercise: { task: { en: 'Most important page: `top_pages(links, n)` builds a directed graph from `(from_page, to_page)` links and returns the `n` page names with the highest `nx.pagerank` scores (highest first).', hi: 'Sabse zaroori page: `top_pages(links, n)` `(from_page, to_page)` links se directed graph banaye aur sabse oonche `nx.pagerank` scores wale `n` page naam lautaye (sabse oonche pehle).' }, starter: 'import networkx as nx\n\ndef top_pages(links, n):\n    pass\n',
      test: c`links = [("a", "home"), ("b", "home"), ("c", "home"), ("home", "about"), ("about", "home"), ("c", "about"), ("d", "c")]
assert top_pages(links, 2) == ["home", "about"] and len(top_pages(links, 10)) == 6`, solution: 'import networkx as nx\n\ndef top_pages(links, n):\n    scores = nx.pagerank(nx.DiGraph(links))\n    return sorted(scores, key=scores.get, reverse=True)[:n]' } },
    { exercise: { task: { en: 'Hub finder: `busiest(edges)` returns `(node, degree)` for the node with the most connections in an undirected graph (ties: alphabetically first), and `isolated_after_removing(edges, node)` returns the sorted nodes that would have no connections if `node` were removed (like a station closing).', hi: 'Hub dhoondho: `busiest(edges)` undirected graph mein sabse zyada connections wale node ka `(node, degree)` lautaye (barabari: alphabetical pehla), aur `isolated_after_removing(edges, node)` un nodes ko sorted lautaye jinka `node` hatne par koi connection na bache (jaise station band hona).' }, starter: 'import networkx as nx\n\ndef busiest(edges):\n    pass\n\ndef isolated_after_removing(edges, node):\n    pass\n',
      test: c`e = [("Hub", "A"), ("Hub", "B"), ("Hub", "C"), ("C", "D"), ("E", "F")]
assert busiest(e) == ("Hub", 3) and isolated_after_removing(e, "Hub") == ["A", "B"] and isolated_after_removing(e, "E") == ["F"]`, solution: 'import networkx as nx\n\ndef busiest(edges):\n    g = nx.Graph(edges)\n    return min(g.degree, key=lambda d: (-d[1], d[0]))\n\ndef isolated_after_removing(edges, node):\n    g = nx.Graph(edges)\n    g.remove_node(node)\n    return sorted(n for n, d in g.degree if d == 0)' } },
    { exercise: { task: { en: 'Image as numbers: `brightest_region(img, size)` converts to grayscale, makes a NumPy array (`np.array(gray)`), and returns `(x, y)` of the top-left corner of the `size` × `size` block (stepping by `size`, no overlap) with the highest mean brightness.', hi: 'Image numbers ki tarah: `brightest_region(img, size)` grayscale mein badal kar NumPy array (`np.array(gray)`) banaye, aur sabse zyada mean chamak wale `size` × `size` block (`size` ke kadam, bina overlap) ke upar-baayein kone ka `(x, y)` lautaye.' }, starter: 'import numpy as np\nfrom PIL import Image\n\ndef brightest_region(img, size):\n    pass\n',
      test: c`from PIL import Image, ImageDraw
im = Image.new("RGB", (40, 30), "black")
ImageDraw.Draw(im).rectangle((20, 10, 29, 19), fill="white")
assert brightest_region(im, 10) == (20, 10)`, solution: 'import numpy as np\nfrom PIL import Image\n\ndef brightest_region(img, size):\n    a = np.array(img.convert("L"), dtype=float)\n    best, best_xy = -1.0, (0, 0)\n    for y in range(0, a.shape[0] - size + 1, size):\n        for x in range(0, a.shape[1] - size + 1, size):\n            m = float(a[y:y + size, x:x + size].mean())\n            if m > best:\n                best, best_xy = m, (x, y)\n    return best_xy' } },
  ],
};
