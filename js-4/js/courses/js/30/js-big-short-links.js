export default {
  id: 'js-big-short-links',
  title: { en: 'Short links (like Bitly)', hi: 'Chhote links (Bitly jaisa)' },
  blocks: [
    { en: '`short.example/aZ3` leads to a long address. The smallest useful service on the net, and a favourite question in job interviews.', hi: '`short.example/aZ3` lambe address par le jaata hai. Net ki sabse chhoti kaam ki service, aur job interviews ka pasandeeda sawaal.' },
    { exercise: { task: { en: `Write the function \`shortCode\`. People type short links by hand, so signs that look alike are left out: no \`0\`, \`O\`, \`I\`, \`l\`. A number becomes a text with the 58 signs \`123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ\` in this order: 0 → \`1\`, 57 → \`Z\`, 58 → \`21\`.

- \`shortCode(0)\` → \`"1"\`
- \`shortCode(57)\` → \`"Z"\``, hi: `Function \`shortCode\` likho. Log short links haath se likhte hain, isliye ek jaise dikhne wale signs nahi: \`0\`, \`O\`, \`I\`, \`l\` nahi. Number ko 58 signs \`123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ\` se text banao: 0 → \`1\`, 57 → \`Z\`, 58 → \`21\`.

- \`shortCode(0)\` → \`"1"\`
- \`shortCode(57)\` → \`"Z"\`` }, starter: `function shortCode(n) {
  
}`, solution: `function shortCode(n) {
  const signs =
    '123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
  let out = '';
  do {
    out = signs[n % 58] + out;
    n = Math.floor(n / 58);
  } while (n);
  return out;
}`, test: 'return jsx({"f":"shortCode","args":["0","57","58","125000"]},["\\"1\\"","\\"Z\\"","\\"21\\"","\\"Dab\\""]);' } },
    { exercise: { task: { en: `Write the function \`codeNumber\`. And back: from the text to the number (same 58 signs). A sign that does not belong to them: \`-1\`.

- \`codeNumber('1')\` → \`0\`
- \`codeNumber('Z')\` → \`57\``, hi: `Function \`codeNumber\` likho. Aur wapas: text se number (wahi 58 signs). Koi aur sign: \`-1\`.

- \`codeNumber('1')\` → \`0\`
- \`codeNumber('Z')\` → \`57\`` }, starter: `function codeNumber(text) {
  
}`, solution: `function codeNumber(text) {
  const signs =
    '123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
  let n = 0;
  for (const c of text) {
    if (!signs.includes(c)) return -1;
    n = n * 58 + signs.indexOf(c);
  }
  return n;
}`, test: `return jsx({"f":"codeNumber","args":["'1'","'Z'","'21'","'a0b'"]},["0","57","58","-1"]);` } },
    { exercise: { task: { en: `The whole server with Express: \`POST /api/links\` \`{ url }\` → 201 \`{ code }\`: codes count up in base 36 (\`toString(36)\`), beginning with 1000; the same address gets the same code (200); only \`http:\` and \`https:\` addresses, otherwise 400 \`{ error: 'bad url' }\`. \`GET /:code\` answers with status 302 and the header \`Location\` and counts the click; unknown: 404. \`GET /api/links/:code\` → \`{ url, clicks }\`.`, hi: `Poora server Express se: \`POST /api/links\` \`{ url }\` → 201 \`{ code }\`: codes base 36 (\`toString(36)\`), 1000 se badhte; same address ko same code (200); sirf \`http:\` aur \`https:\`, warna 400 \`{ error: 'bad url' }\`. \`GET /:code\` status 302 aur header \`Location\` de aur click gine; anjaan: 404. \`GET /api/links/:code\` → \`{ url, clicks }\`.` }, starter: `const express = require('express');

const app = express();
app.use(express.json());

app.listen(3000);`, solution: `const express = require('express');

const app = express();
app.use(express.json());

const links = new Map();
let next = 1000;

app.post('/api/links', (req, res) => {
  const { url } = req.body;
  if (!URL.canParse(url) || !/^https?:$/.test(new URL(url).protocol))
    return res.status(400).json({ error: 'bad url' });
  for (const [code, link] of links)
    if (link.url === url) return res.json({ code });
  const code = (next++).toString(36);
  links.set(code, { url, clicks: 0 });
  res.status(201).json({ code });
});

app.get('/api/links/:code', (req, res) => {
  const link = links.get(req.params.code);
  if (!link) return res.status(404).json({ error: 'not found' });
  res.json(link);
});

app.get('/:code', (req, res) => {
  const link = links.get(req.params.code);
  if (!link) return res.status(404).json({ error: 'not found' });
  link.clicks++;
  res.set('Location', link.url).status(302).end();
});

app.listen(3000);`, test: `return jsx({"do":[["x","(async () => { const u = 'http://localhost:3000'; const post = async (url) => { const r = await fetch(\`\${u}/api/links\`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }) }); return [r.status, await r.json()]; }; const r = [await post('https://example.com/a/long/way'), await post('https://example.com/b'), await post('https://example.com/b'), await post('javascript:alert(1)'), await post('hello')]; const go = await fetch(\`\${u}/rt\`, { redirect: 'manual' }); r.push([go.status, go.headers.get('Location')]); await fetch(\`\${u}/rt\`, { redirect: 'manual' }); r.push(await (await fetch(\`\${u}/api/links/rt\`)).json(), (await fetch(\`\${u}/zzz\`)).status); return r; })()"]]},[["[[201, { code: \\"rs\\" }], [201, { code: \\"rt\\" }], [200, { code: \\"rt\\" }], [400, { error: \\"bad url\\" }], [400, { error: \\"bad url\\" }], [302, \\"https://example.com/b\\"], { url: \\"https://example.com/b\\", clicks: 2 }, 404]","[[201, { code: \\"rs\\" }], [201, { code: \\"rt\\" }], [200, { code: \\"rt\\" }], [400, { error: \\"bad url\\" }], [400, { error: \\"bad url\\" }], [302, \\"https://example.com/b\\"], { clicks: 2, url: \\"https://example.com/b\\" }, 404]"]]);` } },
    { quiz: [{ q: { en: 'Why 302 and not 301?', hi: '302 kyun, 301 kyun nahi?' }, options: [{ en: '301 means "for ever": the browser remembers it and never asks again, so no clicks are counted', hi: '301 matlab "hamesha": browser yaad rakhta hai aur phir nahi poochhta, clicks nahi ginte' }, { en: '301 is an error', hi: '301 error hai' }, { en: '302 is faster', hi: '302 tez hai' }], answer: 0, why: { en: 'The choice of a status code decides here whether the business idea works.', hi: 'Yahan status code ka chunaav tay karta hai ki business idea chalega ya nahi.' } }] },
  ],
};
