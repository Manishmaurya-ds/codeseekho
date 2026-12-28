export default {
  id: 'js-nd-express',
  title: { en: 'Express: routes, params, JSON', hi: 'Express: routes, params, JSON' },
  blocks: [
    { en: `**Express** is the best-known helper for servers: \`npm install express\`.

\`\`\`
import express from 'express';
const app = express();
app.use(express.json());                       // read JSON bodies

app.get('/students/:id', (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ error: 'not found' });
  res.json(student);
});
app.listen(3000);
\`\`\`

- \`req.params\` (from \`/:id\`), \`req.query\` (from \`?page=2\`), \`req.body\` (JSON), \`req.get('Authorization')\`
- \`res.status(201).json(data)\`, \`res.send(text)\`, \`res.redirect('/login')\`, \`res.sendStatus(204)\`

**REST**, the usual plan of addresses:

| | |
|---|---|
| \`GET /todos\` | list, 200 |
| \`GET /todos/7\` | one, 200 or 404 |
| \`POST /todos\` | new, 201 |
| \`PATCH /todos/7\` | change some fields, 200 |
| \`PUT /todos/7\` | replace, 200 |
| \`DELETE /todos/7\` | delete, 204 |

Relatives: **Fastify** (faster), **Hono** (runs everywhere), **NestJS** (big teams).`, hi: `**Express** servers ka sabse mashhoor helper: \`npm install express\`.

\`\`\`
import express from 'express';
const app = express();
app.use(express.json());                       // read JSON bodies

app.get('/students/:id', (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ error: 'not found' });
  res.json(student);
});
app.listen(3000);
\`\`\`

- \`req.params\` (\`/:id\` se), \`req.query\` (\`?page=2\` se), \`req.body\` (JSON), \`req.get('Authorization')\`
- \`res.status(201).json(data)\`, \`res.send(text)\`, \`res.redirect('/login')\`, \`res.sendStatus(204)\`

**REST**, addresses ka aam plan:

| | |
|---|---|
| \`GET /todos\` | list, 200 |
| \`GET /todos/7\` | ek, 200 ya 404 |
| \`POST /todos\` | naya, 201 |
| \`PATCH /todos/7\` | kuch fields badlo, 200 |
| \`PUT /todos/7\` | poora badlo, 200 |
| \`DELETE /todos/7\` | delete, 204 |

Rishtedaar: **Fastify** (tez), **Hono** (har jagah), **NestJS** (badi teams).` },
    { title: { en: 'A small API', hi: 'Chhoti API' }, code: `import express from 'express';

const app = express();
app.use(express.json());
const todos = [{ id: 1, text: 'Buy milk', done: false }];

app.get('/todos', (req, res) => res.json(todos));
app.post('/todos', (req, res) => {
  const todo = { id: todos.length + 1, text: req.body.text, done: false };
  todos.push(todo);
  res.status(201).json(todo);
});
app.listen(3000);

const url = 'http://localhost:3000/todos';
const made = await fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: 'Learn Express' }),
});
console.log(made.status, await made.json());
console.log((await (await fetch(url)).json()).length);` },
    { exercise: { task: { en: '`GET /hello/:name` answers `Hello Asha!` (text). With `?loud=1` everything is big.', hi: '`GET /hello/:name` jawab `Hello Asha!` (text). `?loud=1` ke saath sab bada.' }, starter: '', solution: `const express = require('express');

const app = express();
app.get('/hello/:name', (req, res) => {
  const text = \`Hello \${req.params.name}!\`;
  res.send(req.query.loud === '1' ? text.toUpperCase() : text);
});
app.listen(3000);`, test: `return jsx({"do":[["x","fetch('http://localhost:3000/hello/Asha').then((r) => r.text())"],["x","fetch('http://localhost:3000/hello/Dev?loud=1').then((r) => r.text())"]]},["\\"Hello Asha!\\"","\\"HELLO DEV!\\""]);` } },
    { exercise: { task: { en: `The full set for \`/books\`, kept in a list: \`GET\` list, \`GET /:id\`, \`POST\` (\`{ title }\`, 201), \`PATCH /:id\`, \`DELETE /:id\` (204). Unknown ids: 404 with \`{ error: 'not found' }\`. Ids count from 1.`, hi: `\`/books\` ka poora set, list mein: \`GET\` list, \`GET /:id\`, \`POST\` (\`{ title }\`, 201), \`PATCH /:id\`, \`DELETE /:id\` (204). Anjaan id: 404 aur \`{ error: 'not found' }\`. Ids 1 se.` }, starter: '', solution: `const express = require('express');

const app = express();
app.use(express.json());
let books = [];
let next = 1;

const find = (req, res, go) => {
  req.book = books.find((b) => b.id === Number(req.params.id));
  if (!req.book) return res.status(404).json({ error: 'not found' });
  go();
};
app.get('/books', (req, res) => res.json(books));
app.get('/books/:id', find, (req, res) => res.json(req.book));
app.post('/books', (req, res) => {
  const book = { id: next++, title: req.body.title };
  books.push(book);
  res.status(201).json(book);
});
app.patch('/books/:id', find, (req, res) => {
  Object.assign(req.book, req.body, { id: req.book.id });
  res.json(req.book);
});
app.delete('/books/:id', find, (req, res) => {
  books = books.filter((b) => b !== req.book);
  res.sendStatus(204);
});
app.listen(3000);`, test: `return jsx({"do":[["x","(async () => { const u = 'http://localhost:3000/books'; const go = async (m, p = '', b) => { const r = await fetch(u + p, { method: m, headers: { 'Content-Type': 'application/json' }, body: b && JSON.stringify(b) }); const t = await r.text(); return [r.status, t && t[0] !== 'N' ? JSON.parse(t) : '']; }; return [await go('POST', '', { title: 'A' }), await go('POST', '', { title: 'B' }), await go('PATCH', '/2', { title: 'C' }), await go('GET', '/2'), (await go('DELETE', '/1'))[0], await go('GET', '/1'), await go('GET')]; })()"]]},["[[201, { id: 1, title: \\"A\\" }], [201, { id: 2, title: \\"B\\" }], [200, { id: 2, title: \\"C\\" }], [200, { id: 2, title: \\"C\\" }], 204, [404, { error: \\"not found\\" }], [200, [{ id: 2, title: \\"C\\" }]]]"]);` } },
    { exercise: { task: { en: '`GET /products` with `?max=100` (highest price), `?sort=price` or `?sort=-price`, `?page=1&limit=2`. Answer: `{ total, items }`, where `total` counts all hits before the pages.', hi: '`GET /products` `?max=100` (sabse zyada price), `?sort=price` ya `?sort=-price`, `?page=1&limit=2` ke saath. Jawab: `{ total, items }`, `total` pages se pehle ke saare hits.' }, starter: `const express = require('express');

const products = [
  { name: 'Pen', price: 10 },
  { name: 'Mug', price: 240 },
  { name: 'Book', price: 90 },
  { name: 'Ink', price: 60 },
];
const app = express();
// your route
app.listen(3000);`, solution: `const express = require('express');

const products = [
  { name: 'Pen', price: 10 },
  { name: 'Mug', price: 240 },
  { name: 'Book', price: 90 },
  { name: 'Ink', price: 60 },
];
const app = express();
app.get('/products', (req, res) => {
  const { max = Infinity, sort, page = 1, limit = 10 } = req.query;
  let items = products.filter((p) => p.price <= Number(max));
  if (sort) {
    const sign = sort.startsWith('-') ? -1 : 1;
    items = items.toSorted((a, b) => sign * (a.price - b.price));
  }
  const start = (Number(page) - 1) * Number(limit);
  res.json({
    total: items.length,
    items: items.slice(start, start + Number(limit)),
  });
});
app.listen(3000);`, test: `return jsx({"do":[["x","fetch('http://localhost:3000/products?max=100&sort=-price').then((r) => r.json())"],["x","fetch('http://localhost:3000/products?sort=price&page=2&limit=3').then((r) => r.json())"],["x","fetch('http://localhost:3000/products').then((r) => r.json()).then((d) => [d.total, d.items.length])"]]},[["{ total: 3, items: [{ name: \\"Book\\", price: 90 }, { name: \\"Ink\\", price: 60 }, { name: \\"Pen\\", price: 10 }] }","{ items: [{ name: \\"Book\\", price: 90 }, { name: \\"Ink\\", price: 60 }, { name: \\"Pen\\", price: 10 }], total: 3 }"],["{ total: 4, items: [{ name: \\"Mug\\", price: 240 }] }","{ items: [{ name: \\"Mug\\", price: 240 }], total: 4 }"],"[4, 4]"]);` } },
    { exercise: { task: { en: `Write the function \`restStatus\`. The right status: \`(method, found, valid)\`. Not found and method not POST: 404. Invalid: 400. POST: 201. DELETE: 204. Otherwise 200.

- \`restStatus('GET', true, true)\` → \`200\`
- \`restStatus('GET', false, true)\` → \`404\``, hi: `Function \`restStatus\` likho. Sahi status: \`(method, found, valid)\`. Na mila aur method POST nahi: 404. Invalid: 400. POST: 201. DELETE: 204. Warna 200.

- \`restStatus('GET', true, true)\` → \`200\`
- \`restStatus('GET', false, true)\` → \`404\`` }, starter: `function restStatus(method, found, valid) {
  
}`, solution: `function restStatus(method, found, valid) {
  if (!found && method !== 'POST') return 404;
  if (!valid) return 400;
  return { POST: 201, DELETE: 204 }[method] ?? 200;
}`, test: `return jsx({"f":"restStatus","args":["'GET', true, true","'GET', false, true","'POST', false, true","'POST', false, false","'DELETE', true, true"]},["200","404","201","400","204"]);` } },
    { quiz: [{ q: { en: 'Which request changes something?', hi: 'Kaunsi request kuch badalti hai?' }, options: ['`GET /todos/7`', '`PATCH /todos/7`', '`HEAD /todos/7`'], answer: 1, why: { en: 'GET must never change data: browsers and search engines call it at any time.', hi: 'GET kabhi data na badle: browsers aur search engines kabhi bhi bulate hain.' } }] },
  ],
};
