// Python › Concurrency, the internet and packaging › 3. The web from Python: URLs, HTTP, JSON APIs, requests, web apps (WSGI, Flask, FastAPI), email and sockets. Original lesson for CodeSeekho.
const c = String.raw;

const APP = c`import json
from urllib.parse import parse_qs

def call(app, path, query="", method="GET", body=b""):
    """Calls a WSGI app directly, like a test client. Returns (status, decoded JSON)."""
    captured = {}
    def start_response(status, headers):
        captured["status"] = status
    environ = {"PATH_INFO": path, "QUERY_STRING": query, "REQUEST_METHOD": method, "wsgi.input_bytes": body}
    raw = b"".join(app(environ, start_response))
    return captured["status"], json.loads(raw)
`;

export default {
  id: 'web-apis',
  title: { en: 'Python and the web: URLs, HTTP, JSON APIs, web apps, email and sockets', hi: 'Python aur web: URLs, HTTP, JSON APIs, web apps, email aur sockets' },
  blocks: [
    { en: `Most programs today talk to the internet: they call **APIs** (weather, payments, maps, LLMs), serve **web pages** and **APIs** of their own, send **emails**, and exchange **JSON**. The basics are the same everywhere.

**How a web request works:** your program (the **client**) sends an **HTTP request** to a **server**: a **method** (GET read, POST create, PUT/PATCH update, DELETE remove), a **URL**, **headers** (like \`Authorization\`, \`Content-Type\`) and sometimes a **body** (often JSON). The server replies with a **status code**, headers and a body.

| Status | Meaning |
|---|---|
| 200 OK, 201 Created, 204 No Content | success |
| 301/302 | moved; follow the new URL |
| 400 Bad Request, 422 | your data was wrong |
| 401 Unauthorized, 403 Forbidden | not logged in / not allowed |
| 404 Not Found | wrong URL |
| 429 Too Many Requests | slow down (rate limit) |
| 500, 502, 503 | the server failed; maybe retry later |

| Task | Standard library | Popular packages |
|---|---|---|
| Build and read URLs | \`urllib.parse\` | – |
| Make HTTP requests | \`urllib.request\` | **requests**, **httpx** (sync + async), aiohttp |
| JSON | \`json\` | orjson (faster), **pydantic** (validation) |
| Build a website / API | \`http.server\`, \`wsgiref\` | **Flask**, **Django**, **FastAPI** |
| Send email | \`smtplib\`, \`email\` | – (or services like SES, SendGrid) |
| Raw network connections | \`socket\` | websockets |

**In this browser** Python can't open network connections, so request-making code is marked to run on your computer; the exercises practise everything around it: URLs, JSON responses, status handling, routing, a real web app (WSGI) called directly, and emails built in memory.`,
      hi: `Aaj zyaadatar programs internet se baat karte hain: **APIs** bulaate hain (mausam, payments, maps, LLMs), apne **web pages** aur **APIs** serve karte hain, **emails** bhejte hain, aur **JSON** ka len-den karte hain. Buniyaad har jagah ek jaisi hai.

**Web request kaise kaam karti hai:** aapka program (**client**) **server** ko **HTTP request** bhejta hai: ek **method** (GET padhna, POST banana, PUT/PATCH badalna, DELETE hataana), ek **URL**, **headers** (jaise \`Authorization\`, \`Content-Type\`) aur kabhi-kabhi **body** (aksar JSON). Server **status code**, headers aur body ke saath jawab deta hai.

| Status | Matlab |
|---|---|
| 200 OK, 201 Created, 204 No Content | safalta |
| 301/302 | jagah badli; naya URL follow karo |
| 400 Bad Request, 422 | aapka data galat tha |
| 401 Unauthorized, 403 Forbidden | login nahi / ijaazat nahi |
| 404 Not Found | galat URL |
| 429 Too Many Requests | dheere karo (rate limit) |
| 500, 502, 503 | server fail hua; shaayad baad mein retry |

| Kaam | Standard library | Mashhoor packages |
|---|---|---|
| URLs banana aur padhna | \`urllib.parse\` | – |
| HTTP requests bhejna | \`urllib.request\` | **requests**, **httpx** (sync + async), aiohttp |
| JSON | \`json\` | orjson (tez), **pydantic** (validation) |
| Website / API banana | \`http.server\`, \`wsgiref\` | **Flask**, **Django**, **FastAPI** |
| Email bhejna | \`smtplib\`, \`email\` | – (ya SES, SendGrid jaisi services) |
| Kachche network connections | \`socket\` | websockets |

**Is browser mein** Python network connections nahi khol sakta, isliye request bhejne wala code apne computer par chalane ke liye mark hai; exercises uske aas-paas ki har cheez practice karti hain: URLs, JSON responses, status sambhalna, routing, seedha bulaayi asli web app (WSGI), aur memory mein bane emails.` },

    { h: { en: 'Calling APIs (on your computer)', hi: 'APIs bulaana (apne computer par)' } },
    { run: false, title: { en: 'requests, urllib and a tiny server', hi: 'requests, urllib aur chhota server' },
      code: c`# pip install requests
import os
import requests

r = requests.get("https://api.github.com/repos/python/cpython", timeout=10)
print(r.status_code, r.headers["Content-Type"])     # 200 application/json; charset=utf-8
data = r.json()                                     # parsed JSON -> dict
print(data["stargazers_count"])

r = requests.get("https://api.example.com/v1/search",
                 params={"q": "python books", "page": 2},        # builds ?q=python+books&page=2
                 headers={"Authorization": f"Bearer {os.environ['API_TOKEN']}"},
                 timeout=10)
r.raise_for_status()                                # raises HTTPError for 4xx/5xx

r = requests.post("https://api.example.com/v1/orders", json={"item": "pen", "qty": 2}, timeout=10)
print(r.status_code)                                # 201 Created

# Only the standard library
import json, urllib.request
with urllib.request.urlopen("https://api.github.com/zen", timeout=10) as resp:
    print(resp.status, resp.read().decode())

# A web server in one command (serves the files in the current folder):
#   python -m http.server 8000      then open http://localhost:8000

# FastAPI: pip install fastapi uvicorn, save as main.py, run: uvicorn main:app --reload
from fastapi import FastAPI
app = FastAPI()

@app.get("/hello")
def hello(name: str = "world"):
    return {"message": f"Hello, {name}!"}           # visit /docs for automatic API docs` },
    { how: { en: `- \`requests.get(url, params=..., headers=..., timeout=...)\` sends a GET; \`r.status_code\`, \`r.headers\`, \`r.text\`, \`r.json()\` read the reply. **Always set a timeout**, otherwise a stuck server can hang your program forever.
- \`raise_for_status()\` turns 4xx/5xx into an exception so errors don't pass silently.
- \`json=...\` sends a JSON body and sets the Content-Type header for you.
- API keys come from **environment variables**, never from the code.
- \`python -m http.server\` instantly serves a folder (handy for testing HTML).
- **FastAPI** reads the function's parameters and type hints (\`name: str = "world"\`) to validate input and create documentation at /docs automatically: the introspection lesson in action. **Flask** looks similar (\`@app.route("/hello")\`), and **Django** is the "batteries included" framework with database models, admin and login built in.`,
      hi: `- \`requests.get(url, params=..., headers=..., timeout=...)\` GET bhejta hai; \`r.status_code\`, \`r.headers\`, \`r.text\`, \`r.json()\` jawab padhte hain. **Timeout hamesha lagao**, warna atka server aapka program hamesha ke liye rok sakta hai.
- \`raise_for_status()\` 4xx/5xx ko exception banata hai taaki errors chupchaap na nikal jaayein.
- \`json=...\` JSON body bhejta hai aur Content-Type header khud set karta hai.
- API keys **environment variables** se aati hain, code se kabhi nahi.
- \`python -m http.server\` turant ek folder serve karta hai (HTML test karne mein kaam ka).
- **FastAPI** function ke parameters aur type hints (\`name: str = "world"\`) padh kar input jaanchta hai aur /docs par documentation apne aap banata hai: introspection lesson kaam karte hue. **Flask** milta-julta dikhta hai (\`@app.route("/hello")\`), aur **Django** database models, admin aur login ke saath "batteries included" framework hai.` } },

    { h: { en: 'URLs, JSON, a web app and an email (runs here)', hi: 'URLs, JSON, web app aur email (yahin chalta hai)' } },
    { title: { en: 'Everything around a request', hi: 'Request ke aas-paas ki har cheez' },
      code: c`import json
from email.message import EmailMessage
from urllib.parse import parse_qs, quote, urlencode, urljoin, urlparse

u = urlparse("https://api.example.com:8443/v1/search?q=python+books&page=2#top")
print(u.scheme, u.hostname, u.port, u.path, u.query, u.fragment)
print(parse_qs(u.query), urlencode({"q": "chai & samosa", "page": 3}))
print(quote("my file.pdf"), urljoin("https://site.in/docs/a.html", "../img/logo.png"))

body = '{"page": 1, "total_pages": 3, "results": [{"name": "Asha", "city": "Patna"}, {"name": "Ravi", "city": null}]}'
data = json.loads(body)
print([r["name"] for r in data["results"]], data["results"][1]["city"] is None, data["page"] < data["total_pages"])

def app(environ, start_response):                    # a complete WSGI web app
    qs = parse_qs(environ.get("QUERY_STRING", ""))
    if environ["PATH_INFO"] == "/hello":
        status, reply = "200 OK", {"message": f"Hello, {qs.get('name', ['world'])[0]}!"}
    else:
        status, reply = "404 Not Found", {"error": "not found"}
    start_response(status, [("Content-Type", "application/json")])
    return [json.dumps(reply).encode()]

def call(app, path, query=""):
    captured = {}
    def start_response(status, headers):
        captured["status"] = status
    raw = b"".join(app({"PATH_INFO": path, "QUERY_STRING": query, "REQUEST_METHOD": "GET"}, start_response))
    return captured["status"], json.loads(raw)

print(call(app, "/hello", "name=Asha"), call(app, "/nope"))

msg = EmailMessage()
msg["From"], msg["To"], msg["Subject"] = "noreply@codeseekho.in", "asha@example.com", "Your certificate"
msg.set_content("Congratulations! Your certificate is attached.")
msg.add_attachment(b"%PDF-1.4 demo", maintype="application", subtype="pdf", filename="certificate.pdf")
print(msg["Subject"], msg.is_multipart(), [p.get_filename() for p in msg.iter_attachments()])` },
    { how: { en: `- **Lines 5–6** \`urlparse\` splits a URL into parts → https api.example.com 8443 /v1/search q=python+books&page=2 top.
- **Line 7** \`parse_qs\` reads a query string into lists (a key can repeat); \`urlencode\` builds one, escaping special characters → {'q': ['python books'], 'page': ['2']} q=chai+%26+samosa&page=3.
- **Line 8** \`quote\` makes text safe for a URL path; \`urljoin\` resolves a relative link the way a browser does → my%20file.pdf https://site.in/img/logo.png.
- **Lines 10–12** an API response is just JSON text: \`null\` becomes None. Checking \`page < total_pages\` is how you know to request the next page (**pagination**) → ['Asha', 'Ravi'] True True.
- **Lines 14–21** **WSGI** is the standard interface behind Flask and Django: a web app is a function receiving the request (\`environ\` dict) and a \`start_response\` callback, returning the body bytes. Servers like gunicorn call it for each request.
- **Lines 23–30** we call the app directly, exactly like a framework's **test client** → ('200 OK', {'message': 'Hello, Asha!'}) ('404 Not Found', {'error': 'not found'}).
- **Lines 32–36** \`EmailMessage\` builds a proper email with an attachment → Your certificate True ['certificate.pdf']. Sending it: \`with smtplib.SMTP_SSL("smtp.gmail.com", 465) as s: s.login(user, app_password); s.send_message(msg)\` on your computer.`,
      hi: `- **Line 5–6** \`urlparse\` URL ko hisson mein todta hai → https api.example.com 8443 /v1/search q=python+books&page=2 top.
- **Line 7** \`parse_qs\` query string ko lists mein padhta hai (key dohra sakti hai); \`urlencode\` banata hai, khaas characters escape karke → {'q': ['python books'], 'page': ['2']} q=chai+%26+samosa&page=3.
- **Line 8** \`quote\` text ko URL path ke liye surakshit banata hai; \`urljoin\` relative link browser ki tarah hal karta hai → my%20file.pdf https://site.in/img/logo.png.
- **Line 10–12** API response bas JSON text hai: \`null\` None ban jaata hai. \`page < total_pages\` jaanchna batata hai agla page maangna hai (**pagination**) → ['Asha', 'Ravi'] True True.
- **Line 14–21** **WSGI** Flask aur Django ke peeche ka standard interface hai: web app ek function hai jo request (\`environ\` dict) aur \`start_response\` callback leta hai, aur body bytes lautata hai. gunicorn jaise servers har request par ise bulaate hain.
- **Line 23–30** app ko seedha bulaate hain, bilkul framework ke **test client** ki tarah → ('200 OK', {'message': 'Hello, Asha!'}) ('404 Not Found', {'error': 'not found'}).
- **Line 32–36** \`EmailMessage\` attachment ke saath sahi email banata hai → Your certificate True ['certificate.pdf']. Bhejna: apne computer par \`with smtplib.SMTP_SSL("smtp.gmail.com", 465) as s: s.login(user, app_password); s.send_message(msg)\`.` } },
    { run: false, title: { en: 'Sockets: the layer under HTTP (on your computer)', hi: 'Sockets: HTTP ke neeche ki parat (apne computer par)' },
      code: c`import socket

# A tiny TCP echo server (run in one terminal)
with socket.create_server(("127.0.0.1", 5000)) as server:
    conn, addr = server.accept()               # waits for a client
    with conn:
        data = conn.recv(1024)
        conn.sendall(b"echo: " + data)

# A client (run in another terminal)
with socket.create_connection(("127.0.0.1", 5000), timeout=5) as s:
    s.sendall(b"hello")
    print(s.recv(1024))                         # b'echo: hello'

# HTTP is just text sent over a socket:
with socket.create_connection(("example.com", 80)) as s:
    s.sendall(b"GET / HTTP/1.1\r\nHost: example.com\r\nConnection: close\r\n\r\n")
    print(s.recv(200).decode())                 # HTTP/1.1 200 OK ...` },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from urllib.parse import urlparse\nu = urlparse("http://site.in/a/b?x=1")\nprint(u.netloc, u.path, u.query)', answer: 'site.in /a/b x=1', out: true, why: { en: 'netloc is host (and port).', hi: 'netloc host (aur port) hai.' } },
      { q: { en: 'An API returns 429. What should your code do?', hi: 'API 429 lautati hai. Code kya kare?' }, options: [{ en: 'Wait and retry later (respect the rate limit)', hi: 'Ruk kar baad mein retry (rate limit maano)' }, { en: 'Retry immediately in a tight loop', hi: 'Turant tight loop mein retry' }, { en: 'Treat it as success', hi: 'Safalta maano' }], answer: 0, why: { en: '429 = too many requests.', hi: '429 = bahut zyada requests.' } },
      { q: { en: 'Which HTTP method normally creates a new resource?', hi: 'Naya resource aam taur par kaunsa HTTP method banata hai?' }, options: ['POST', 'GET', 'DELETE'], answer: 0, why: { en: 'GET reads, DELETE removes.', hi: 'GET padhta, DELETE hataata.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import json\nprint(json.loads(\'{"ok": true, "n": null}\'))', answer: "{'ok': True, 'n': None}", out: true, why: { en: 'JSON true/null → Python True/None.', hi: 'JSON true/null → Python True/None.' } },
      { q: { en: 'Why always pass `timeout=` to requests.get?', hi: 'requests.get ko `timeout=` hamesha kyun dena?' }, options: [{ en: 'So a stuck server can\'t hang the program forever', hi: 'Taaki atka server program ko hamesha na roke' }, { en: 'It makes downloads faster', hi: 'Downloads tez hote hain' }], answer: 0, why: { en: 'There is no default timeout.', hi: 'Koi default timeout nahi.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `build_url(base, path, params)` joining the base and path with exactly one "/" between them and adding `?` + `urlencode(params)` when params is non-empty.', hi: '`build_url(base, path, params)` likho jo base aur path ko beech mein bilkul ek "/" ke saath jode aur params khaali na ho to `?` + `urlencode(params)` jode.' }, starter: 'from urllib.parse import urlencode\n\ndef build_url(base, path, params):\n    pass\n',
      test: c`assert build_url("https://api.site.in/", "/v1/search", {"q": "chai & samosa", "page": 2}) == "https://api.site.in/v1/search?q=chai+%26+samosa&page=2"
assert build_url("https://api.site.in", "users", {}) == "https://api.site.in/users"`, solution: 'from urllib.parse import urlencode\n\ndef build_url(base, path, params):\n    url = base.rstrip("/") + "/" + path.lstrip("/")\n    if params:\n        url += "?" + urlencode(params)\n    return url' } },
    { exercise: { task: { en: 'Write `url_info(url)` returning a dict with "host", "port" (default 443 for https, 80 for http when not given), "path", and "params" (from `parse_qs`, single values unwrapped from their lists).', hi: '`url_info(url)` likho jo dict lautaye jisme "host", "port" (na diya ho to https ke liye 443, http ke liye 80), "path", aur "params" (`parse_qs` se, akeli values unki lists se bahar) hon.' }, starter: 'from urllib.parse import urlparse, parse_qs\n\ndef url_info(url):\n    pass\n',
      test: c`assert url_info("https://shop.in/item?id=7&color=red&color=blue") == {"host": "shop.in", "port": 443, "path": "/item", "params": {"id": "7", "color": ["red", "blue"]}}
assert url_info("http://localhost:8000/") == {"host": "localhost", "port": 8000, "path": "/", "params": {}}
assert url_info("http://a.in/x")["port"] == 80`, solution: 'from urllib.parse import urlparse, parse_qs\n\ndef url_info(url):\n    u = urlparse(url)\n    port = u.port or (443 if u.scheme == "https" else 80)\n    params = {k: v[0] if len(v) == 1 else v for k, v in parse_qs(u.query).items()}\n    return {"host": u.hostname, "port": port, "path": u.path, "params": params}' } },
    { exercise: { task: { en: 'Find all links on a page: `absolute_links(page_url, hrefs)` turns each href (relative or absolute) into an absolute URL with `urljoin`, drops "#…" fragments and "mailto:"/"javascript:" links, and returns them sorted without duplicates.', hi: 'Page ke saare links: `absolute_links(page_url, hrefs)` har href (relative ya absolute) ko `urljoin` se absolute URL banaye, "#…" fragments aur "mailto:"/"javascript:" links hataye, aur bina duplicates sorted lautaye.' }, starter: 'from urllib.parse import urljoin, urldefrag\n\ndef absolute_links(page_url, hrefs):\n    pass\n',
      test: c`hrefs = ["/python", "sql#joins", "https://ext.com/a", "mailto:x@y.in", "../about", "javascript:void(0)", "/python#top"]
assert absolute_links("https://codeseekho.in/learn/index.html", hrefs) == ["https://codeseekho.in/about", "https://codeseekho.in/learn/sql", "https://codeseekho.in/python", "https://ext.com/a"]`, solution: 'from urllib.parse import urljoin, urldefrag\n\ndef absolute_links(page_url, hrefs):\n    out = set()\n    for h in hrefs:\n        if h.startswith(("mailto:", "javascript:")):\n            continue\n        out.add(urldefrag(urljoin(page_url, h)).url)\n    return sorted(out)' } },
    { exercise: { task: { en: 'Parse a weather API response: `summary(json_text)` returns lines like "Patna: 31.5°C, rain" for each item in `data["list"]`, using `item["main"]["temp"]` and the first weather description; if the JSON has `"cod"` other than "200", return `["error: " + message]`.', hi: 'Weather API response parse karo: `summary(json_text)` `data["list"]` ke har item ke liye "Patna: 31.5°C, rain" jaisi lines lautaye, `item["main"]["temp"]` aur pehla weather description use karke; JSON mein `"cod"` "200" ke alawa ho to `["error: " + message]`.' }, starter: 'import json\n\ndef summary(json_text):\n    pass\n',
      test: c`ok = '{"cod": "200", "list": [{"name": "Patna", "main": {"temp": 31.5}, "weather": [{"description": "rain"}]}, {"name": "Agra", "main": {"temp": 40}, "weather": [{"description": "clear sky"}, {"description": "haze"}]}]}'
assert summary(ok) == ["Patna: 31.5°C, rain", "Agra: 40°C, clear sky"]
assert summary('{"cod": "401", "message": "Invalid API key"}') == ["error: Invalid API key"]`, solution: 'import json\n\ndef summary(json_text):\n    data = json.loads(json_text)\n    if data.get("cod") != "200":\n        return [f"error: {data.get(\'message\', \'unknown\')}"]\n    return [f"{i[\'name\']}: {i[\'main\'][\'temp\']}°C, {i[\'weather\'][0][\'description\']}" for i in data["list"]]' } },
    { exercise: { task: { en: 'Pagination: `fetch_all_pages(get_page)` where `get_page(n)` returns a dict `{"page": n, "total_pages": T, "results": [...]}`; call pages 1, 2, … until the last one and return all results combined.', hi: 'Pagination: `fetch_all_pages(get_page)` jahan `get_page(n)` dict `{"page": n, "total_pages": T, "results": [...]}` lautata hai; pages 1, 2, … aakhri tak bulao aur saare results jod kar lautao.' }, starter: 'def fetch_all_pages(get_page):\n    pass\n',
      test: c`calls = []
def get_page(n):
    calls.append(n)
    pages = {1: ["a", "b"], 2: ["c", "d"], 3: ["e"]}
    return {"page": n, "total_pages": 3, "results": pages[n]}
assert fetch_all_pages(get_page) == ["a", "b", "c", "d", "e"] and calls == [1, 2, 3]
assert fetch_all_pages(lambda n: {"page": 1, "total_pages": 1, "results": []}) == []`, solution: 'def fetch_all_pages(get_page):\n    results, n = [], 1\n    while True:\n        data = get_page(n)\n        results += data["results"]\n        if data["page"] >= data["total_pages"]:\n            return results\n        n += 1' } },
    { exercise: { task: { en: 'Handle status codes: `handle(status)` returns "ok" for 2xx, "redirect" for 3xx, "fix request" for 400/404/422, "login" for 401/403, "slow down" for 429, "retry" for 5xx, else "unknown".', hi: 'Status codes sambhalo: `handle(status)` 2xx par "ok", 3xx par "redirect", 400/404/422 par "fix request", 401/403 par "login", 429 par "slow down", 5xx par "retry", warna "unknown" lautaye.' }, starter: 'def handle(status):\n    pass\n',
      test: c`assert [handle(s) for s in [200, 201, 204, 301, 400, 404, 422, 401, 403, 429, 500, 503, 418, 99]] == ["ok", "ok", "ok", "redirect", "fix request", "fix request", "fix request", "login", "login", "slow down", "retry", "retry", "unknown", "unknown"]`, solution: 'def handle(status):\n    if 200 <= status < 300:\n        return "ok"\n    if 300 <= status < 400:\n        return "redirect"\n    if status in (400, 404, 422):\n        return "fix request"\n    if status in (401, 403):\n        return "login"\n    if status == 429:\n        return "slow down"\n    if 500 <= status < 600:\n        return "retry"\n    return "unknown"' } },
    { exercise: { task: { en: 'Validate API input like pydantic: `validate_order(data)` returns a list of error strings for a JSON-like dict: "item" must be a non-empty str, "qty" an int from 1 to 100, "email" must contain "@" and "."; return [] if valid. Errors in that field order, e.g. "qty must be an int between 1 and 100".', hi: 'Pydantic ki tarah API input jaancho: `validate_order(data)` JSON jaise dict ke liye error strings ki list lautaye: "item" khaali na ho aisi str, "qty" 1 se 100 ka int, "email" mein "@" aur "." ho; valid ho to []. Errors usi field kram mein, jaise "qty must be an int between 1 and 100".' }, starter: 'def validate_order(data):\n    pass\n',
      test: c`assert validate_order({"item": "pen", "qty": 2, "email": "a@b.in"}) == []
assert validate_order({"item": "", "qty": 0, "email": "bad"}) == ["item must be a non-empty string", "qty must be an int between 1 and 100", "email is not valid"]
assert validate_order({"qty": "3", "email": "x@y.com"}) == ["item must be a non-empty string", "qty must be an int between 1 and 100"]`, solution: 'def validate_order(data):\n    errors = []\n    item = data.get("item")\n    if not isinstance(item, str) or not item:\n        errors.append("item must be a non-empty string")\n    qty = data.get("qty")\n    if not isinstance(qty, int) or isinstance(qty, bool) or not 1 <= qty <= 100:\n        errors.append("qty must be an int between 1 and 100")\n    email = data.get("email", "")\n    if not isinstance(email, str) or "@" not in email or "." not in email:\n        errors.append("email is not valid")\n    return errors' } },
    { exercise: { task: { en: 'A mini web framework: write a `Router` with a `route(path)` decorator that registers handler functions, and `dispatch(path)` that returns `(200, handler())` or `(404, "Not Found")`. Paths may contain one parameter like "/users/<id>", passed to the handler as a keyword argument.', hi: 'Mini web framework: `Router` likho jiska `route(path)` decorator handler functions register kare, aur `dispatch(path)` `(200, handler())` ya `(404, "Not Found")` lautaye. Paths mein "/users/<id>" jaisa ek parameter ho sakta hai, jo handler ko keyword argument ki tarah jaaye.' }, starter: 'class Router:\n    def __init__(self):\n        self.routes = []\n',
      test: c`r = Router()
@r.route("/")
def home(): return "home"
@r.route("/users/<id>")
def user(id): return f"user {id}"
@r.route("/users/<id>/orders")
def orders(id): return f"orders of {id}"
assert r.dispatch("/") == (200, "home") and r.dispatch("/users/42") == (200, "user 42") and r.dispatch("/users/7/orders") == (200, "orders of 7") and r.dispatch("/nope") == (404, "Not Found")`, solution: 'class Router:\n    def __init__(self):\n        self.routes = []\n\n    def route(self, path):\n        def decorator(func):\n            self.routes.append((path.strip("/").split("/"), func))\n            return func\n        return decorator\n\n    def dispatch(self, path):\n        parts = path.strip("/").split("/")\n        for pattern, func in self.routes:\n            if len(pattern) != len(parts):\n                continue\n            kwargs = {}\n            for p, actual in zip(pattern, parts):\n                if p.startswith("<") and p.endswith(">"):\n                    kwargs[p[1:-1]] = actual\n                elif p != actual:\n                    break\n            else:\n                return 200, func(**kwargs)\n        return 404, "Not Found"' } },
    { exercise: { task: { en: 'Write a WSGI app `app(environ, start_response)` for a tiny notes API: GET "/notes" returns `{"notes": [...]}` from the global `NOTES` list; GET "/notes/count" returns `{"count": n}`; anything else returns status "404 Not Found" and `{"error": "not found"}`. Use the given `call()` helper (a test client) to try it.', hi: 'Chhoti notes API ke liye WSGI app `app(environ, start_response)` likho: GET "/notes" global `NOTES` list se `{"notes": [...]}` lautaye; GET "/notes/count" `{"count": n}`; baaki sab status "404 Not Found" aur `{"error": "not found"}`. Diye `call()` helper (test client) se aazmao.' }, starter: APP + '\nNOTES = ["buy milk", "learn SQL"]\n\ndef app(environ, start_response):\n    pass\n',
      test: c`assert call(app, "/notes") == ("200 OK", {"notes": ["buy milk", "learn SQL"]}) and call(app, "/notes/count") == ("200 OK", {"count": 2}) and call(app, "/x") == ("404 Not Found", {"error": "not found"})`, solution: APP + '\nNOTES = ["buy milk", "learn SQL"]\n\ndef app(environ, start_response):\n    path = environ["PATH_INFO"]\n    if path == "/notes":\n        status, reply = "200 OK", {"notes": NOTES}\n    elif path == "/notes/count":\n        status, reply = "200 OK", {"count": len(NOTES)}\n    else:\n        status, reply = "404 Not Found", {"error": "not found"}\n    start_response(status, [("Content-Type", "application/json")])\n    return [json.dumps(reply).encode()]' } },
    { exercise: { task: { en: 'Extend the notes app with POST: a POST to "/notes" reads the JSON body from `environ["wsgi.input_bytes"]` (`{"text": "..."}`), appends the text to `NOTES` and returns "201 Created" with `{"added": text}`; an empty or missing text returns "400 Bad Request" with `{"error": "text required"}`.', hi: 'Notes app mein POST jodo: "/notes" par POST `environ["wsgi.input_bytes"]` se JSON body (`{"text": "..."}`) padhe, text `NOTES` mein jode aur `{"added": text}` ke saath "201 Created" lautaye; khaali ya gayab text par `{"error": "text required"}` ke saath "400 Bad Request".' }, starter: APP + '\nNOTES = []\n\ndef app(environ, start_response):\n    pass\n',
      test: c`import json
assert call(app, "/notes", method="POST", body=json.dumps({"text": "revise loops"}).encode()) == ("201 Created", {"added": "revise loops"}) and NOTES == ["revise loops"]
assert call(app, "/notes", method="POST", body=b"{}") == ("400 Bad Request", {"error": "text required"}) and len(NOTES) == 1
assert call(app, "/notes") == ("200 OK", {"notes": ["revise loops"]})`, solution: APP + '\nNOTES = []\n\ndef app(environ, start_response):\n    path, method = environ["PATH_INFO"], environ["REQUEST_METHOD"]\n    if path == "/notes" and method == "POST":\n        data = json.loads(environ.get("wsgi.input_bytes") or b"{}")\n        text = data.get("text")\n        if text:\n            NOTES.append(text)\n            status, reply = "201 Created", {"added": text}\n        else:\n            status, reply = "400 Bad Request", {"error": "text required"}\n    elif path == "/notes":\n        status, reply = "200 OK", {"notes": NOTES}\n    else:\n        status, reply = "404 Not Found", {"error": "not found"}\n    start_response(status, [("Content-Type", "application/json")])\n    return [json.dumps(reply).encode()]' } },
    { exercise: { task: { en: 'Parse a raw HTTP request (it\'s just text!): `parse_request(raw)` returns `(method, path, headers_dict, body)`; header names lower-cased; the body is what comes after the blank line ("\\r\\n\\r\\n").', hi: 'Kachchi HTTP request parse karo (ye bas text hai!): `parse_request(raw)` `(method, path, headers_dict, body)` lautaye; header naam lowercase; body khaali line ("\\r\\n\\r\\n") ke baad ka hissa.' }, starter: 'def parse_request(raw):\n    pass\n',
      test: c`raw = "POST /api/orders HTTP/1.1\r\nHost: shop.in\r\nContent-Type: application/json\r\nContent-Length: 13\r\n\r\n{\"qty\": 2}"
assert parse_request(raw) == ("POST", "/api/orders", {"host": "shop.in", "content-type": "application/json", "content-length": "13"}, '{"qty": 2}')
assert parse_request("GET / HTTP/1.1\r\nHost: a.in\r\n\r\n") == ("GET", "/", {"host": "a.in"}, "")`, solution: 'def parse_request(raw):\n    head, _, body = raw.partition("\\r\\n\\r\\n")\n    lines = head.split("\\r\\n")\n    method, path, _ = lines[0].split(" ")\n    headers = {}\n    for line in lines[1:]:\n        name, _, value = line.partition(":")\n        headers[name.strip().lower()] = value.strip()\n    return method, path, headers, body' } },
    { exercise: { task: { en: 'Rate limiter (token bucket), used by APIs to answer 429: class `TokenBucket(capacity, refill_per_sec)` starts full; `allow(now)` refills tokens for the time passed since the last call (never above capacity), then if a token is available uses it and returns True, else False.', hi: 'Rate limiter (token bucket), jisse APIs 429 deti hain: class `TokenBucket(capacity, refill_per_sec)` bhari shuru hoti hai; `allow(now)` pichhli call se beete samay ke tokens bhare (capacity se upar kabhi nahi), phir token ho to use karke True, warna False lautaye.' }, starter: 'class TokenBucket:\n    pass\n',
      test: c`b = TokenBucket(3, 1)
assert [b.allow(0) for _ in range(4)] == [True, True, True, False]
assert b.allow(0.5) is False and b.allow(1.0) is True and b.allow(1.1) is False
assert [b.allow(10) for _ in range(4)] == [True, True, True, False]`, solution: 'class TokenBucket:\n    def __init__(self, capacity, refill_per_sec):\n        self.capacity = capacity\n        self.rate = refill_per_sec\n        self.tokens = capacity\n        self.last = None\n\n    def allow(self, now):\n        if self.last is not None:\n            self.tokens = min(self.capacity, self.tokens + (now - self.last) * self.rate)\n        self.last = now\n        if self.tokens >= 1:\n            self.tokens -= 1\n            return True\n        return False' } },
    { exercise: { task: { en: 'Cache API responses for a time (TTL): `cached_get(url, fetch, cache, now, ttl=60)` returns the cached body if it was stored less than `ttl` seconds ago, otherwise calls `fetch(url)`, stores `(now, body)` in the `cache` dict and returns it.', hi: 'API responses ko kuch samay ke liye cache karo (TTL): `cached_get(url, fetch, cache, now, ttl=60)` cached body lautaye agar `ttl` seconds se kam pehle rakhi gayi, warna `fetch(url)` bulaye, `cache` dict mein `(now, body)` rakhe aur lautaye.' }, starter: 'def cached_get(url, fetch, cache, now, ttl=60):\n    pass\n',
      test: c`calls = []
def fetch(u):
    calls.append(u); return f"body{len(calls)}"
cache = {}
assert cached_get("a", fetch, cache, now=0) == "body1" and cached_get("a", fetch, cache, now=30) == "body1" and cached_get("a", fetch, cache, now=61) == "body2"
assert cached_get("b", fetch, cache, now=61) == "body3" and calls == ["a", "a", "b"]`, solution: 'def cached_get(url, fetch, cache, now, ttl=60):\n    if url in cache:\n        stored_at, body = cache[url]\n        if now - stored_at < ttl:\n            return body\n    body = fetch(url)\n    cache[url] = (now, body)\n    return body' } },
    { exercise: { task: { en: 'Build a result email: `result_email(to, name, marks, pdf_bytes)` returns an `EmailMessage` from "results@codeseekho.in" with subject "Result: <name>", a plain-text body "Dear <name>, you scored <marks>/100." and the PDF attached as "<name>_result.pdf".', hi: 'Result email banao: `result_email(to, name, marks, pdf_bytes)` "results@codeseekho.in" se `EmailMessage` lautaye jiska subject "Result: <name>", plain-text body "Dear <name>, you scored <marks>/100." aur PDF "<name>_result.pdf" naam se attach ho.' }, starter: 'from email.message import EmailMessage\n\ndef result_email(to, name, marks, pdf_bytes):\n    pass\n',
      test: c`m = result_email("asha@x.in", "Asha", 91, b"%PDF-1.4 x")
assert m["From"] == "results@codeseekho.in" and m["To"] == "asha@x.in" and m["Subject"] == "Result: Asha"
assert m.get_body(("plain",)).get_content().strip() == "Dear Asha, you scored 91/100."
att = list(m.iter_attachments())
assert len(att) == 1 and att[0].get_filename() == "Asha_result.pdf" and att[0].get_content() == b"%PDF-1.4 x"`, solution: 'from email.message import EmailMessage\n\ndef result_email(to, name, marks, pdf_bytes):\n    m = EmailMessage()\n    m["From"] = "results@codeseekho.in"\n    m["To"] = to\n    m["Subject"] = f"Result: {name}"\n    m.set_content(f"Dear {name}, you scored {marks}/100.")\n    m.add_attachment(pdf_bytes, maintype="application", subtype="pdf", filename=f"{name}_result.pdf")\n    return m' } },
    { exercise: { task: { en: 'Webhook receiver logic: `process_webhook(headers, body, secret, seen_ids)` checks that `headers["X-Signature"]` equals the hex HMAC-SHA256 of the body bytes (else return 401), parses the JSON, ignores events whose "id" is already in the `seen_ids` set (return 200 "duplicate"), otherwise adds the id and returns `(200, event["type"])`.', hi: 'Webhook receiver logic: `process_webhook(headers, body, secret, seen_ids)` jaanche ki `headers["X-Signature"]` body bytes ka hex HMAC-SHA256 hai (warna 401), JSON parse kare, jinka "id" pehle se `seen_ids` set mein ho unhe chhode (200 "duplicate"), warna id jode aur `(200, event["type"])` lautaye.' }, starter: 'import hashlib\nimport hmac\nimport json\n\ndef process_webhook(headers, body, secret, seen_ids):\n    pass\n',
      test: c`import hmac, hashlib, json
secret = b"k"
body = json.dumps({"id": "evt_1", "type": "payment.captured"}).encode()
good = {"X-Signature": hmac.new(secret, body, hashlib.sha256).hexdigest()}
seen = set()
assert process_webhook(good, body, secret, seen) == (200, "payment.captured") and process_webhook(good, body, secret, seen) == (200, "duplicate")
assert process_webhook({"X-Signature": "0" * 64}, body, secret, set()) == (401, "bad signature") and seen == {"evt_1"}`, solution: 'import hashlib\nimport hmac\nimport json\n\ndef process_webhook(headers, body, secret, seen_ids):\n    expected = hmac.new(secret, body, hashlib.sha256).hexdigest()\n    if not hmac.compare_digest(expected, headers.get("X-Signature", "")):\n        return 401, "bad signature"\n    event = json.loads(body)\n    if event["id"] in seen_ids:\n        return 200, "duplicate"\n    seen_ids.add(event["id"])\n    return 200, event["type"]' } },
  ],
};
