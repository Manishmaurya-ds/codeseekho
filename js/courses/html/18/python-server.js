export default {
  id: 'python-server',
  title: { en: 'A server with Python: forms that really work', hi: 'Python ka server: form jo sach mein kaam kare' },
  blocks: [
    { en: `Until now the pages lay there as files. A **server** makes the page at the moment somebody asks for it. It works like a waiter:

1. The browser sends a **request**: a method (\`GET\`, \`POST\`), a path (\`/menu\`), maybe data.
2. The server chooses a function for this path (a **route**).
3. The function gives back a **response**: a status (\`200\`), a kind, and the HTML.

The best known small framework for Python is **Flask**. On your computer: \`pip install flask\`, save the first example as \`app.py\`, start \`flask run --debug\`, open \`http://127.0.0.1:5000\`.

A server cannot run inside this page. But the idea can: the second example is a tiny framework of thirty lines, and you call it like a browser would.`, hi: `Ab tak pages files ki tarah pade the. **Server** page usi pal banata hai jab koi maangta hai. Ye waiter ki tarah hai:

1. Browser **request** bhejta hai: method (\`GET\`, \`POST\`), path (\`/menu\`), shayad data.
2. Server is path ke liye function chunta hai (**route**).
3. Function **response** deta hai: status (\`200\`), prakaar, aur HTML.

Python ka sabse mashhoor chhota framework **Flask** hai. Apne computer par: \`pip install flask\`, pehla example \`app.py\` naam se save, \`flask run --debug\`, phir \`http://127.0.0.1:5000\` kholo.

Is page ke andar server nahi chal sakta. Par idea chal sakta hai: doosra example tees line ka chhota framework hai, aur tum use browser ki tarah bulaate ho.` },
    { title: { en: 'app.py with Flask', hi: 'Flask wala app.py' }, code: `from flask import Flask, request, redirect, render_template_string

app = Flask(__name__)
wishes = []

PAGE = '''<!DOCTYPE html>
<title>Wishes</title>
<h1>Visitors' book</h1>
<form method="post"><input name="text" required> <button>Send</button></form>
<ul>{% for w in wishes %}<li>{{ w }}</li>{% endfor %}</ul>'''

@app.get('/')
def show():
    return render_template_string(PAGE, wishes=wishes)

@app.post('/')
def add():
    wishes.append(request.form['text'][:200])
    return redirect('/')`, run: false, lang: 'python' },
    { how: { en: `1. \`@app.get('/')\` ties the path \`/\` to the function below it.
2. The template language is called Jinja: \`{% for … %}\` repeats, \`{{ w }}\` writes a value and makes it safe by itself.
3. After a \`post\` the server answers with \`redirect\`. So pressing "reload" does not send the wish twice.`, hi: `1. \`@app.get('/')\` path \`/\` ko neeche ke function se jodta hai.
2. Template ki bhasha Jinja hai: \`{% for … %}\` dohrata hai, \`{{ w }}\` value likhta hai aur khud surakshit karta hai.
3. \`post\` ke baad server \`redirect\` se jawab deta hai. Isliye reload dabane par wish do baar nahi jaati.` } },
    { title: { en: 'A framework in thirty lines', hi: 'Tees line ka framework' }, code: `from html import escape

routes = {}

def route(method, path):
    def keep(fn):
        routes[method, path] = fn
        return fn
    return keep

def ask(method, path, form=None):
    fn = routes.get((method, path))
    if not fn:
        return 404, '<h1>404: not here</h1>'
    return 200, fn(form or {})

orders = []

@route('GET', '/')
def home(form):
    items = ''.join(f'<li>{escape(o)}</li>' for o in orders) or '<li>No orders yet</li>'
    return f'<h1>Tea stall</h1><form method="post" action="/order"><input name="what"> <button>Order</button></form><ul>{items}</ul>'

@route('POST', '/order')
def order(form):
    orders.append(form['what'])
    return home({})

ask('POST', '/order', {'what': 'Two ginger teas'})
ask('POST', '/order', {'what': '<b>One</b> biscuit'})
status, page = ask('GET', '/')
print(page)`, lang: 'python' },
    { how: { en: `1. \`routes\` maps a pair of method and path to a function. \`@route(...)\` only writes into this dictionary.
2. \`ask\` is the browser: it looks for the function, calls it and gets a status and a page.
3. \`escape\` keeps the second order harmless: the tag is shown as text.`, hi: `1. \`routes\` method aur path ki jodi ko function se jodta hai. \`@route(...)\` sirf is dictionary mein likhta hai.
2. \`ask\` browser hai: function dhoondhta, chalata, status aur page leta hai.
3. \`escape\` doosre order ko bekaar kar deta hai: tag text ki tarah dikhta hai.` } },
    { quiz: [{ q: { en: '? Which status does a server send for a page that does not exist?', hi: 'Jo page nahi hai uske liye server kaunsa status bhejta hai?' }, options: ['200', '301', '404', '500'], answer: 2, why: { en: '500 would be a mistake in the server itself.', hi: '500 server ki apni galti hoti.' } }, { q: { en: '? Why `redirect` after a form was sent?', hi: 'Form bhejne ke baad `redirect` kyun?' }, options: [{ en: 'It is faster', hi: 'Tez hai' }, { en: 'Loading the page again does not send the form twice', hi: 'Page reload karne par form do baar nahi jaata' }, { en: 'To hide the address', hi: 'Address chhupane ke liye' }, { en: 'Because of the colours', hi: 'Rangon ke liye' }], answer: 1, why: { en: 'The pattern is called post, redirect, get.', hi: 'Is tarike ka naam post, redirect, get hai.' } }] },
    { exercise: { task: { en: `\`answer(path)\` gives \`(200, '<h1>Home</h1>')\` for \`/\`, \`(200, '<h1>Menu</h1>')\` for \`/menu\` and \`(404, '<h1>Not found</h1>')\` for all others.`, hi: `\`answer(path)\`: \`/\` par \`(200, '<h1>Home</h1>')\`, \`/menu\` par \`(200, '<h1>Menu</h1>')\`, baaki sab par \`(404, '<h1>Not found</h1>')\`.` }, lang: 'python', starter: `def answer(path):
    pass`, test: `assert answer('/') == (200, '<h1>Home</h1>') and answer('/menu') == (200, '<h1>Menu</h1>'), 'Two known pages with the status 200'
assert answer('/x') == (404, '<h1>Not found</h1>'), 'Everything else is 404'`, solution: `def answer(path):
    pages = {'/': '<h1>Home</h1>', '/menu': '<h1>Menu</h1>'}
    if path in pages:
        return 200, pages[path]
    return 404, '<h1>Not found</h1>'` } },
    { exercise: { task: { en: `Read a sent form: \`parse('name=Asha&city=New+Delhi')\` gives \`{'name': 'Asha', 'city': 'New Delhi'}\`. Use \`urllib.parse.parse_qsl\`.`, hi: `Bheja form padho: \`parse('name=Asha&city=New+Delhi')\` de \`{'name': 'Asha', 'city': 'New Delhi'}\`. \`urllib.parse.parse_qsl\` lo.` }, lang: 'python', starter: `from urllib.parse import parse_qsl

def parse(body):
    pass`, test: `assert parse('name=Asha&city=New+Delhi') == {'name': 'Asha', 'city': 'New Delhi'}, 'Look at the example once more'
assert parse('a=1%262') == {'a': '1&2'}, 'Encoded signs should be decoded'`, solution: `from urllib.parse import parse_qsl

def parse(body):
    return dict(parse_qsl(body))` } },
    { exercise: { task: { en: 'Check before you save: `mistakes(form)` gives a list of texts: `Name is missing` when `name` is empty or missing, `Age must be a number` when `age` has other signs than digits.', hi: 'Save se pehle check: `mistakes(form)` texts ki list de: `name` khaali ya na ho to `Name is missing`, `age` mein digit ke alawa kuch ho to `Age must be a number`.' }, lang: 'python', starter: `def mistakes(form):
    pass`, test: `assert mistakes({'name': 'Asha', 'age': '20'}) == [], 'A good form has no mistakes'
assert mistakes({'name': ' ', 'age': '2x'}) == ['Name is missing', 'Age must be a number']
assert mistakes({}) == ['Name is missing', 'Age must be a number'], 'Fields may be missing completely'`, solution: `def mistakes(form):
    out = []
    if not form.get('name', '').strip():
        out.append('Name is missing')
    if not form.get('age', '').isdigit():
        out.append('Age must be a number')
    return out` } },
  ],
};
