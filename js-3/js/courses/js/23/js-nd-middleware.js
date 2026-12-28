export default {
  id: 'js-nd-middleware',
  title: { en: 'Middleware: the way through the server', hi: 'Middleware: server ke andar ka raasta' },
  blocks: [
    { en: `A request walks through a row of functions: \`(req, res, next)\`. Each one either answers, or passes on with \`next()\`.

\`\`\`
app.use((req, res, next) => {           // for everything
  console.log(req.method, req.url);
  next();
});
app.get('/admin', mustLogin, showAdmin); // only here
app.use((error, req, res, next) => {     // FOUR parameters: catches errors
  res.status(error.status ?? 500).json({ error: error.message });
});
\`\`\`

- The order counts: logging, security, \`express.json()\`, routes, 404, errors
- An error in an \`async\` route also ends in the error function (since Express 5)
- Big apps are divided with \`express.Router()\`
- Useful packages: \`cors\`, \`helmet\` (safe headers), \`compression\`, \`express-rate-limit\`, \`pino\` (logs)`, hi: `Request functions ki line se guzarti hai: \`(req, res, next)\`. Har ek ya jawab deta hai, ya \`next()\` se aage bhejta hai.

\`\`\`
app.use((req, res, next) => {           // for everything
  console.log(req.method, req.url);
  next();
});
app.get('/admin', mustLogin, showAdmin); // only here
app.use((error, req, res, next) => {     // FOUR parameters: catches errors
  res.status(error.status ?? 500).json({ error: error.message });
});
\`\`\`

- Order zaroori: logging, security, \`express.json()\`, routes, 404, errors
- \`async\` route ka error bhi error function mein (Express 5 se)
- Bade apps \`express.Router()\` se baante jaate hain
- Kaam ke packages: \`cors\`, \`helmet\` (safe headers), \`compression\`, \`express-rate-limit\`, \`pino\` (logs)` },
    { title: { en: 'The row', hi: 'Line' }, code: `import express from 'express';

const app = express();
app.use((req, res, next) => { console.log('1 log', req.method, req.url); next(); });
const mustLogin = (req, res, next) => {
  if (req.get('Authorization') !== 'Bearer tea') return res.status(401).json({ error: 'please sign in' });
  next();
};
app.get('/open', (req, res) => res.send('for all'));
app.get('/secret', mustLogin, (req, res) => res.send('only for you'));
app.get('/broken', () => { throw new Error('the lamp is out'); });
app.use((req, res) => res.status(404).json({ error: 'no such page' }));
app.use((error, req, res, next) => res.status(500).json({ error: error.message }));
app.listen(3000);

for (const [path, headers] of [['/open', {}], ['/secret', {}], ['/secret', { Authorization: 'Bearer tea' }], ['/broken', {}], ['/x', {}]]) {
  const r = await fetch(\`http://localhost:3000\${path}\`, { headers });
  console.log(r.status, await r.text());
}` },
    { exercise: { task: { en: `Write the middleware \`limit(max)\`: each visitor (\`req.ip\`) may make at most \`max\` requests, then 429 with \`{ error: 'too many requests' }\`. The route \`/\` answers \`ok\`; use \`limit(2)\`.`, hi: `Middleware \`limit(max)\` likho: har visitor (\`req.ip\`) zyada se zyada \`max\` requests, phir 429 aur \`{ error: 'too many requests' }\`. Route \`/\` \`ok\` deta hai; \`limit(2)\` lagao.` }, starter: '', solution: `const express = require('express');

function limit(max) {
  const counts = new Map();
  return (req, res, next) => {
    const n = (counts.get(req.ip) ?? 0) + 1;
    counts.set(req.ip, n);
    if (n > max)
      return res.status(429).json({ error: 'too many requests' });
    next();
  };
}
const app = express();
app.use(limit(2));
app.get('/', (req, res) => res.send('ok'));
app.listen(3000);`, test: `return jsx({"do":[["x","(async () => { const out = []; for (let i = 0; i < 3; i++) { const r = await fetch('http://localhost:3000/'); out.push([r.status, await r.text()]); } return out; })()"]]},["[[200, \\"ok\\"], [200, \\"ok\\"], [429, \\"{\\\\\\"error\\\\\\":\\\\\\"too many requests\\\\\\"}\\"]]"]);` } },
    { exercise: { task: { en: `Write the middleware \`validate(rules)\`. \`rules\` is an object such as \`{ name: (v) => typeof v === 'string' && v !== '' }\`. If a rule fails for \`req.body\`, answer 400 with \`{ errors: ['name'] }\` (all wrong fields). The route \`POST /users\` then answers 201 with the body.`, hi: `Middleware \`validate(rules)\` likho. \`rules\` object jaise \`{ name: (v) => typeof v === 'string' && v !== '' }\`. \`req.body\` ka rule fail ho toh 400 aur \`{ errors: ['name'] }\` (saare galat fields). Route \`POST /users\` phir 201 aur body.` }, starter: '', solution: `const express = require('express');

const validate = (rules) => (req, res, next) => {
  const errors = Object.keys(rules).filter((k) => !rules[k](req.body?.[k]));
  if (errors.length) return res.status(400).json({ errors });
  next();
};
const app = express();
app.use(express.json());
app.post(
  '/users',
  validate({
    name: (v) => typeof v === 'string' && v !== '',
    age: (v) => Number.isInteger(v) && v >= 0,
  }),
  (req, res) => res.status(201).json(req.body),
);
app.listen(3000);`, test: `return jsx({"do":[["x","(async () => { const go = async (b) => { const r = await fetch('http://localhost:3000/users', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }); return [r.status, await r.json()]; }; return [await go({ name: 'A', age: 5 }), await go({ name: '', age: 5 }), await go({})]; })()"]]},[["[[201, { name: \\"A\\", age: 5 }], [400, { errors: [\\"name\\"] }], [400, { errors: [\\"name\\", \\"age\\"] }]]","[[201, { age: 5, name: \\"A\\" }], [400, { errors: [\\"name\\"] }], [400, { errors: [\\"name\\", \\"age\\"] }]]"]]);` } },
    { exercise: { task: { en: `Errors in one place: \`GET /items/:id\` throws an error with \`status\` 404 and the text \`Item 9 not found\` for everything except id 1 (answer \`{ id: 1 }\`). An error function sends \`{ error: text }\` with the right status; for errors without \`status\` 500 and \`Something went wrong\` (never the real text!). \`GET /crash\` throws \`new Error('password is tea')\`.`, hi: `Errors ek jagah: \`GET /items/:id\` id 1 (jawab \`{ id: 1 }\`) ke alawa error throw kare, \`status\` 404, text \`Item 9 not found\`. Error function \`{ error: text }\` sahi status ke saath; bina \`status\` wale: 500 aur \`Something went wrong\` (asli text kabhi nahi!). \`GET /crash\` \`new Error('password is tea')\` throw kare.` }, starter: '', solution: `const express = require('express');

const app = express();
app.get('/items/:id', (req, res) => {
  if (req.params.id !== '1')
    throw Object.assign(new Error(\`Item \${req.params.id} not found\`), {
      status: 404,
    });
  res.json({ id: 1 });
});
app.get('/crash', () => {
  throw new Error('password is tea');
});
app.use((error, req, res, next) => {
  if (error.status) res.status(error.status).json({ error: error.message });
  else res.status(500).json({ error: 'Something went wrong' });
});
app.listen(3000);`, test: `return jsx({"do":[["x","(async () => { const out = []; for (const p of ['/items/1', '/items/9', '/crash']) { const r = await fetch(\`http://localhost:3000\${p}\`); out.push([r.status, await r.json()]); } return out; })()"]]},["[[200, { id: 1 }], [404, { error: \\"Item 9 not found\\" }], [500, { error: \\"Something went wrong\\" }]]"]);` } },
    { exercise: { task: { en: 'Divide the app: a `Router` for users with `GET /` (`users`) and `GET /:id` (`user 5`), hung in under `/api/users`; `GET /api/health` answers `{ ok: true }`.', hi: 'App baanto: users ka `Router` `GET /` (`users`) aur `GET /:id` (`user 5`), `/api/users` ke neeche; `GET /api/health` `{ ok: true }`.' }, starter: '', solution: `const express = require('express');

const users = express.Router();
users.get('/', (req, res) => res.send('users'));
users.get('/:id', (req, res) => res.send(\`user \${req.params.id}\`));

const app = express();
app.use('/api/users', users);
app.get('/api/health', (req, res) => res.json({ ok: true }));
app.listen(3000);`, test: `return jsx({"do":[["x","(async () => { const out = []; for (const p of ['/api/users', '/api/users/5', '/api/health', '/users']) { const r = await fetch(\`http://localhost:3000\${p}\`); out.push([r.status, r.ok ? await r.text() : '']); } return out; })()"]]},["[[200, \\"users\\"], [200, \\"user 5\\"], [200, \\"{\\\\\\"ok\\\\\\":true}\\"], [404, \\"\\"]]"]);` } },
    { quiz: [{ q: { en: 'An error function in Express is recognised by …', hi: 'Express mein error function pehchana jaata hai …' }, options: [{ en: 'its name', hi: 'naam se' }, { en: 'its four parameters', hi: 'chaar parameters se' }, { en: 'its place at the beginning', hi: 'shuru mein hone se' }], answer: 1, why: { en: `\`(error, req, res, next)\`, all four, even if you don't need \`next\`.`, hi: '`(error, req, res, next)`, chaaron, `next` na chahiye tab bhi.' } }] },
  ],
};
