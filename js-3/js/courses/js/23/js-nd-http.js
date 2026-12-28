export default {
  id: 'js-nd-http',
  title: { en: 'A web server without any library', hi: 'Bina library web server' },
  blocks: [
    { en: `\`\`\`
import http from 'node:http';

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Hello</h1>');
    return;
  }
  res.writeHead(404).end('Not found');
});
server.listen(3000);
\`\`\`

A program that listens on a **port**. For each request the function runs with \`req\` (method, url, headers, and the body as a stream) and \`res\` (status, headers, \`end\`). Forgetting \`end()\` means: the browser waits forever.

After that open \`http://localhost:3000\`. Here in the lesson we visit the server with \`fetch\`.`, hi: `\`\`\`
import http from 'node:http';

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Hello</h1>');
    return;
  }
  res.writeHead(404).end('Not found');
});
server.listen(3000);
\`\`\`

Program jo ek **port** par sunta hai. Har request par function chalta hai: \`req\` (method, url, headers, body stream) aur \`res\` (status, headers, \`end\`). \`end()\` bhoolna matlab: browser hamesha intezaar.

Phir \`http://localhost:3000\` kholo. Yahan lesson mein \`fetch\` se server par jaate hain.` },
    { title: { en: 'Two pages and a JSON answer', hi: 'Do pages aur JSON jawab' }, code: `import http from 'node:http';

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/') return res.end('Welcome');
  if (url.pathname === '/hello') return res.end(\`Hello \${url.searchParams.get('name') ?? 'you'}\`);
  if (url.pathname === '/api/time') {
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ year: 2026 }));
  }
  res.statusCode = 404;
  res.end('Not found');
});
server.listen(3000);

for (const path of ['/', '/hello?name=Asha', '/api/time', '/nope']) {
  const answer = await fetch(\`http://localhost:3000\${path}\`);
  console.log(path, answer.status, await answer.text());
}` },
    { exercise: { task: { en: 'A server on port 3000: `/` gives `Home`, `/about` gives `About us`, everything else status 404 with `Not found`.', hi: 'Port 3000 par server: `/` `Home`, `/about` `About us`, baaki sab status 404 aur `Not found`.' }, starter: '', solution: `const http = require('node:http');

const pages = { '/': 'Home', '/about': 'About us' };
http
  .createServer((req, res) => {
    const text = pages[req.url];
    if (!text) res.statusCode = 404;
    res.end(text ?? 'Not found');
  })
  .listen(3000);`, test: `return jsx({"do":[["x","fetch('http://localhost:3000/').then(async (r) => [r.status, await r.text()])"],["x","fetch('http://localhost:3000/about').then(async (r) => [r.status, await r.text()])"],["x","fetch('http://localhost:3000/xyz').then(async (r) => [r.status, await r.text()])"]]},["[200, \\"Home\\"]","[200, \\"About us\\"]","[404, \\"Not found\\"]"]);` } },
    { exercise: { task: { en: '`POST /add` gets JSON such as `{ "a": 2, "b": 3 }` and answers with JSON `{ "sum": 5 }`. Broken JSON gives status 400 with `{ "error": "bad JSON" }`.', hi: '`POST /add` ko JSON `{ "a": 2, "b": 3 }` milta hai, jawab JSON `{ "sum": 5 }`. Toota JSON: status 400 aur `{ "error": "bad JSON" }`.' }, starter: '', solution: `const http = require('node:http');

http
  .createServer(async (req, res) => {
    let text = '';
    for await (const chunk of req) text += chunk;
    res.setHeader('Content-Type', 'application/json');
    try {
      const { a, b } = JSON.parse(text);
      res.end(JSON.stringify({ sum: a + b }));
    } catch {
      res.statusCode = 400;
      res.end(JSON.stringify({ error: 'bad JSON' }));
    }
  })
  .listen(3000);`, test: `return jsx({"do":[["x","fetch('http://localhost:3000/add', { method: 'POST', body: '{\\"a\\":2,\\"b\\":3}' }).then((r) => r.json())"],["x","fetch('http://localhost:3000/add', { method: 'POST', body: '{oops' }).then(async (r) => [r.status, await r.json()])"]]},["{ sum: 5 }","[400, { error: \\"bad JSON\\" }]"]);` } },
    { exercise: { task: { en: '`GET /visit` counts: the answers are `Visit 1`, `Visit 2` … Each answer has the header `X-Server: practice`.', hi: '`GET /visit` ginta hai: jawab `Visit 1`, `Visit 2` … Har jawab mein header `X-Server: practice`.' }, starter: '', solution: `const http = require('node:http');

let visits = 0;
http
  .createServer((req, res) => {
    visits++;
    res.setHeader('X-Server', 'practice');
    res.end(\`Visit \${visits}\`);
  })
  .listen(3000);`, test: `return jsx({"do":[["x","(async () => { const a = await fetch('http://localhost:3000/visit'); const b = await fetch('http://localhost:3000/visit'); return [await a.text(), await b.text(), b.headers.get('X-Server')]; })()"]]},["[\\"Visit 1\\", \\"Visit 2\\", \\"practice\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`mimeType\`. Which \`Content-Type\` does a file need? html → \`text/html\`, css → \`text/css\`, js → \`text/javascript\`, json → \`application/json\`, png → \`image/png\`, svg → \`image/svg+xml\`, otherwise \`application/octet-stream\`.

- \`mimeType('index.html')\` → \`"text/html"\`
- \`mimeType('a/app.js')\` → \`"text/javascript"\``, hi: `Function \`mimeType\` likho. File ko kaunsa \`Content-Type\`? html → \`text/html\`, css → \`text/css\`, js → \`text/javascript\`, json → \`application/json\`, png → \`image/png\`, svg → \`image/svg+xml\`, warna \`application/octet-stream\`.

- \`mimeType('index.html')\` → \`"text/html"\`
- \`mimeType('a/app.js')\` → \`"text/javascript"\`` }, starter: `function mimeType(file) {
  
}`, solution: `function mimeType(file) {
  return (
    {
      html: 'text/html',
      css: 'text/css',
      js: 'text/javascript',
      json: 'application/json',
      png: 'image/png',
      svg: 'image/svg+xml',
    }[file.split('.').pop().toLowerCase()] ?? 'application/octet-stream'
  );
}`, test: `return jsx({"f":"mimeType","args":["'index.html'","'a/app.js'","'pic.SVG'","'data.bin'"]},["\\"text/html\\"","\\"text/javascript\\"","\\"image/svg+xml\\"","\\"application/octet-stream\\""]);` } },
    { quiz: [{ q: { en: 'The browser loads and loads and never finishes. Typical mistake?', hi: 'Browser load karta rehta hai, khatam nahi. Aam galti?' }, options: [{ en: '`res.end()` was forgotten', hi: '`res.end()` bhool gaye' }, { en: 'The port is too big', hi: 'Port bada hai' }, { en: 'HTML is missing', hi: 'HTML nahi hai' }], answer: 0, why: { en: 'The answer is only complete with `end()`.', hi: 'Jawab `end()` se hi poora hota hai.' } }] },
  ],
};
