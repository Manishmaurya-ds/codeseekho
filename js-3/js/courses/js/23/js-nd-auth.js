export default {
  id: 'js-nd-auth',
  title: { en: 'Login, passwords, tokens', hi: 'Login, passwords, tokens' },
  blocks: [
    { en: `**Passwords are never stored.** Only a slow fingerprint with a random "salt" is stored:

\`\`\`
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const salt = randomBytes(16).toString('hex');
const hash = scryptSync(password, salt, 64).toString('hex');
// store \`\${salt}:\${hash}\`
\`\`\`

At the login you calculate again and compare with \`timingSafeEqual\`.

Afterwards the browser needs a proof for each request:

- **Session**: a random id in a cookie (\`HttpOnly; Secure; SameSite=Lax\`), the data stay on the server. Simple, can be ended at any time.
- **Token (JWT)**: \`header.payload.signature\`. The server signs, anybody can read it, nobody can change it. Never put secrets in. Cannot be called back easily: let it end after a short time.

For real apps use a proven service or library. But you must know how it works.`, hi: `**Passwords kabhi store nahi hote.** Sirf random "salt" ke saath ek slow fingerprint:

\`\`\`
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const salt = randomBytes(16).toString('hex');
const hash = scryptSync(password, salt, 64).toString('hex');
// store \`\${salt}:\${hash}\`
\`\`\`

Login par phir calculate karo aur \`timingSafeEqual\` se milao.

Uske baad browser ko har request par saboot chahiye:

- **Session**: cookie mein random id (\`HttpOnly; Secure; SameSite=Lax\`), data server par. Simple, kabhi bhi khatam ho sakta hai.
- **Token (JWT)**: \`header.payload.signature\`. Server sign karta hai, padh koi bhi sakta hai, badal koi nahi. Secrets kabhi mat daalo. Wapas lena mushkil: jaldi khatam hone do.

Asli apps mein aazmayi hui service ya library lo. Par kaam kaise karta hai ye aana chahiye.` },
    { title: { en: 'A signed token by hand', hi: 'Haath se signed token' }, code: `import { createHmac } from 'node:crypto';

const secret = 'only the server knows this';
const b64 = (x) => Buffer.from(JSON.stringify(x)).toString('base64url');
const sign = (text) => createHmac('sha256', secret).update(text).digest('base64url');

const body = \`\${b64({ alg: 'HS256', typ: 'JWT' })}.\${b64({ user: 'Asha', exp: 2000000000 })}\`;
const token = \`\${body}.\${sign(body)}\`;
console.log(token.split('.').length, 'parts');

const [head, payload, signature] = token.split('.');
console.log(JSON.parse(Buffer.from(payload, 'base64url').toString()));
console.log(sign(\`\${head}.\${payload}\`) === signature);` },
    { exercise: { task: { en: 'Write `hashPassword(password)` (text `salt:hash`, both hexadecimal, 16 and 64 bytes) and `checkPassword(password, stored)`.', hi: '`hashPassword(password)` (text `salt:hash`, dono hexadecimal, 16 aur 64 bytes) aur `checkPassword(password, stored)` likho.' }, starter: '', solution: `const { randomBytes, scryptSync, timingSafeEqual } = require('node:crypto');

function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  return \`\${salt}:\${scryptSync(password, salt, 64).toString('hex')}\`;
}
function checkPassword(password, stored) {
  const [salt, hash] = stored.split(':');
  return timingSafeEqual(
    scryptSync(password, salt, 64),
    Buffer.from(hash, 'hex'),
  );
}`, test: `return jsx({"do":[["x","/^[0-9a-f]{32}:[0-9a-f]{128}$/.test(hashPassword('tea'))"],["x","(() => { const h = hashPassword('tea'); return [checkPassword('tea', h), checkPassword('Tea', h), h !== hashPassword('tea')]; })()"]]},["true","[true, false, true]"]);` } },
    { exercise: { task: { en: `Write \`makeToken(data, secret)\` and \`readToken(token, secret)\`: \`base64url(JSON) + '.' + HMAC-SHA256 (base64url)\`. \`readToken\` gives the data, or null if somebody changed something.`, hi: `\`makeToken(data, secret)\` aur \`readToken(token, secret)\` likho: \`base64url(JSON) + '.' + HMAC-SHA256 (base64url)\`. \`readToken\` data de, ya kisi ne kuch badla ho toh null.` }, starter: '', solution: `const { createHmac } = require('node:crypto');

const sign = (text, secret) =>
  createHmac('sha256', secret).update(text).digest('base64url');
function makeToken(data, secret) {
  const body = Buffer.from(JSON.stringify(data)).toString('base64url');
  return \`\${body}.\${sign(body, secret)}\`;
}
function readToken(token, secret) {
  const [body, signature] = token.split('.');
  if (sign(body, secret) !== signature) return null;
  return JSON.parse(Buffer.from(body, 'base64url').toString());
}`, test: `return jsx({"do":[["x","readToken(makeToken({ user: 7 }, 'k'), 'k')"],["x","readToken(makeToken({ user: 7 }, 'k'), 'other') === null"],["x","(() => { const t = makeToken({ user: 7 }, 'k'); const fake = Buffer.from('{\\"user\\":1}').toString('base64url'); return readToken(\`\${fake}.\${t.split('.')[1]}\`, 'k') === null; })()"]]},["{ user: 7 }","true","true"]);` } },
    { exercise: { task: { en: 'A server with `POST /login` (`{ name, password }`, only `asha` with `open` is right → `{ token }`, a random text; otherwise 401), and `GET /me` (header `Authorization: Bearer <token>` → `{ name }`, otherwise 401). Keep the sessions in a `Map`.', hi: 'Server: `POST /login` (`{ name, password }`, sirf `asha` aur `open` sahi → `{ token }`, random text; warna 401), aur `GET /me` (header `Authorization: Bearer <token>` → `{ name }`, warna 401). Sessions `Map` mein.' }, starter: '', solution: `const express = require('express');
const { randomUUID } = require('node:crypto');

const app = express();
app.use(express.json());
const sessions = new Map();
app.post('/login', (req, res) => {
  const { name, password } = req.body;
  if (name !== 'asha' || password !== 'open') return res.sendStatus(401);
  const token = randomUUID();
  sessions.set(token, name);
  res.json({ token });
});
app.get('/me', (req, res) => {
  const token = req.get('Authorization')?.replace('Bearer ', '');
  if (!sessions.has(token)) return res.sendStatus(401);
  res.json({ name: sessions.get(token) });
});
app.listen(3000);`, test: `return jsx({"do":[["x","(async () => { const u = 'http://localhost:3000'; const login = (password) => fetch(\`\${u}/login\`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'asha', password }) }); const bad = await login('x'); const { token } = await (await login('open')).json(); const me = await fetch(\`\${u}/me\`, { headers: { Authorization: \`Bearer \${token}\` } }); const no = await fetch(\`\${u}/me\`); const fake = await fetch(\`\${u}/me\`, { headers: { Authorization: 'Bearer 123' } }); return [bad.status, typeof token, me.status, await me.json(), no.status, fake.status]; })()"]]},["[401, \\"string\\", 200, { name: \\"asha\\" }, 401, 401]"]);` } },
    { exercise: { task: { en: `Write the function \`isExpired\`. A token has \`exp\` in **seconds** since 1970; \`now\` is \`Date.now()\` in milliseconds. Is it over?

- \`isExpired({ exp: 1000 }, 999999)\` → \`false\`
- \`isExpired({ exp: 1000 }, 1000000)\` → \`true\``, hi: `Function \`isExpired\` likho. Token mein \`exp\` 1970 se **seconds** mein; \`now\` \`Date.now()\` milliseconds. Khatam?

- \`isExpired({ exp: 1000 }, 999999)\` → \`false\`
- \`isExpired({ exp: 1000 }, 1000000)\` → \`true\`` }, starter: `function isExpired(token, now) {
  
}`, solution: `function isExpired(token, now) {
  return token.exp * 1000 <= now;
}`, test: 'return jsx({"f":"isExpired","args":["{ exp: 1000 }, 999999","{ exp: 1000 }, 1000000","{ exp: 2000000000 }, 1700000000000"]},["false","true","false"]);' } },
    { exercise: { task: { en: `Write the function \`can\`. Rights by role: \`admin\` may do everything, \`editor\` \`read\` and \`write\`, \`reader\` only \`read\`. Everybody may \`delete\` their own things.

- \`can({ id: 1, role: 'admin' }, 'delete', { owner: 2 })\` → \`true\`
- \`can({ id: 1, role: 'reader' }, 'write', { owner: 1 })\` → \`false\``, hi: `Function \`can\` likho. Role ke hisaab se: \`admin\` sab, \`editor\` \`read\` aur \`write\`, \`reader\` sirf \`read\`. Apni cheez sab \`delete\` kar sakte hain.

- \`can({ id: 1, role: 'admin' }, 'delete', { owner: 2 })\` → \`true\`
- \`can({ id: 1, role: 'reader' }, 'write', { owner: 1 })\` → \`false\`` }, starter: `function can(user, action, thing) {
  
}`, solution: `function can(user, action, thing) {
  if (user.role === 'admin') return true;
  if (action === 'delete') return thing.owner === user.id;
  return { editor: ['read', 'write'], reader: ['read'] }[
    user.role
  ].includes(action);
}`, test: `return jsx({"f":"can","args":["{ id: 1, role: 'admin' }, 'delete', { owner: 2 }","{ id: 1, role: 'reader' }, 'write', { owner: 1 }","{ id: 1, role: 'reader' }, 'delete', { owner: 1 }","{ id: 3, role: 'editor' }, 'delete', { owner: 1 }"]},["true","false","true","false"]);` } },
    { quiz: [{ q: { en: 'A website sends you your old password by e-mail. What does that tell you?', hi: 'Website tumhara purana password e-mail karti hai. Iska matlab?' }, options: [{ en: 'It stores passwords readably: dangerous', hi: 'Passwords padhne layak store karti hai: khatarnak' }, { en: 'It is especially friendly', hi: 'Bahut friendly hai' }, { en: 'It uses hashing', hi: 'Hashing karti hai' }], answer: 0, why: { en: 'From a hash nobody can get the password back.', hi: 'Hash se password koi wapas nahi la sakta.' } }] },
  ],
};
