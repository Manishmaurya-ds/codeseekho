export default {
  id: 'js-pj-api-1',
  title: { en: 'Apps with a server: students, stock, login', hi: 'Server wale apps: students, stock, login' },
  blocks: [
    { en: 'Here the data lives on a server (our practice server answers in the page). Everything that makes real apps difficult comes with it: waiting, errors, two things at once, no network.', hi: 'Yahan data server par rehta hai (hamara practice server page ke andar jawab deta hai). Asli apps ki saari mushkil saath aati hai: intezaar, errors, do cheezein ek saath, network nahi.' },
    { h: { en: 'Student administration', hi: 'Student administration' } },
    { result: 2 },
    { exercise: { task: { en: `**Step 1.** Write \`api(method, path, body)\`: it sends to \`/api/students\` + \`path\` (JSON body with the right header if there is one) and gives the JSON; for 204 \`null\`; for a status that is not fine it throws \`Error('404 not found')\` (status and the \`error\` of the answer).`, hi: `**Step 1.** \`api(method, path, body)\` likho: \`/api/students\` + \`path\` par bheje (body ho toh JSON sahi header ke saath) aur JSON de; 204 par \`null\`; kharab status par \`Error('404 not found')\` throw (status aur jawab ka \`error\`).` }, html: `<style data-cs>
@layer base {
  html { background: #f0f4ff; } body { max-width: 460px; margin: auto; padding: 16px; color: #1c2547; font-family: system-ui, sans-serif; } form { display: grid; grid-template-columns: 1fr 1fr 74px; gap: 8px; } input { min-width: 0; padding: 12px; border: 0; border-radius: 12px; background: white; font: inherit; } form button { grid-column: 1 / 4; padding: 12px; border: 0; border-radius: 12px; background: #3949ab; color: white; font: inherit; font-weight: 700; } #info { min-height: 22px; color: #3949ab; } table { width: 100%; border-collapse: collapse; } td { padding: 11px 8px; border-bottom: 1px solid #d5dcf2; } td button { padding: 6px 11px; border: 0; border-radius: 8px; background: #dfe5fb; color: #3949ab; font: inherit; }
}
</style>
<form id="f"><input name="name" placeholder="Name" required><input name="city" placeholder="City" required><input name="marks" type="number" min="0" max="100" placeholder="Marks" required><button>Add</button></form><p id="info" role="status"></p><table><tbody id="list"></tbody></table>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

async function api(method, path = '', body) {
  const options = { method };
  if (body) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(body);
  }
  const r = await fetch(\`/api/students\${path}\`, options);
  const data = r.status === 204 ? null : await r.json();
  if (!r.ok) throw Error(\`\${r.status} \${data.error}\`);
  return data;
}`, test: `return jsx({"do":[["x","(async () => [await api('GET', '/3'), await api('PATCH', '/3', { marks: 96 }).then((s) => s.marks), await api('GET', '/99').catch((e) => e.message), await api('DELETE', '/12')])()"]]},[["[{ id: 3, name: \\"Mia\\", city: \\"Agra\\", marks: 95 }, 96, \\"404 not found\\", null]","[{ city: \\"Agra\\", id: 3, marks: 95, name: \\"Mia\\" }, 96, \\"404 not found\\", null]"]]);` } },
    { exercise: { task: { en: '**Step 2.** `load()` shows the 5 best students (`?sort=-marks&limit=5`) as `<tr data-id="3"><td>Mia</td><td>Agra</td><td>95</td><td><button>+1</button> <button>Delete</button></td></tr>` (texts safe). The form adds one (`marks` as a number), empties itself, loads again; `#info`: `Added: Zoya`.', hi: '**Step 2.** `load()` 5 best students (`?sort=-marks&limit=5`) `<tr data-id="3"><td>Mia</td><td>Agra</td><td>95</td><td><button>+1</button> <button>Delete</button></td></tr>` dikhaye (text safe). Form ek jode (`marks` number), khud khaali, phir load; `#info`: `Added: Zoya`.' }, html: `<style data-cs>
@layer base {
  html { background: #f0f4ff; } body { max-width: 460px; margin: auto; padding: 16px; color: #1c2547; font-family: system-ui, sans-serif; } form { display: grid; grid-template-columns: 1fr 1fr 74px; gap: 8px; } input { min-width: 0; padding: 12px; border: 0; border-radius: 12px; background: white; font: inherit; } form button { grid-column: 1 / 4; padding: 12px; border: 0; border-radius: 12px; background: #3949ab; color: white; font: inherit; font-weight: 700; } #info { min-height: 22px; color: #3949ab; } table { width: 100%; border-collapse: collapse; } td { padding: 11px 8px; border-bottom: 1px solid #d5dcf2; } td button { padding: 6px 11px; border: 0; border-radius: 8px; background: #dfe5fb; color: #3949ab; font: inherit; }
}
</style>
<form id="f"><input name="name" placeholder="Name" required><input name="city" placeholder="City" required><input name="marks" type="number" min="0" max="100" placeholder="Marks" required><button>Add</button></form><p id="info" role="status"></p><table><tbody id="list"></tbody></table>`, starter: `const $ = (selector) => document.querySelector(selector);

async function api(method, path = '', body) {
  const options = { method };
  if (body) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(body);
  }
  const r = await fetch(\`/api/students\${path}\`, options);
  const data = r.status === 204 ? null : await r.json();
  if (!r.ok) throw Error(\`\${r.status} \${data.error}\`);
  return data;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

async function api(method, path = '', body) {
  const options = { method };
  if (body) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(body);
  }
  const r = await fetch(\`/api/students\${path}\`, options);
  const data = r.status === 204 ? null : await r.json();
  if (!r.ok) throw Error(\`\${r.status} \${data.error}\`);
  return data;
}

async function load() {
  const list = await api('GET', '?sort=-marks&limit=5');
  $('#list').replaceChildren(
    ...list.map((s) => {
      const tr = document.createElement('tr');
      tr.dataset.id = s.id;
      for (const x of [s.name, s.city, s.marks])
        tr.insertCell().textContent = x;
      tr.insertCell().innerHTML =
        '<button>+1</button> <button>Delete</button>';
      return tr;
    }),
  );
}
$('#f').addEventListener('submit', async (event) => {
  event.preventDefault();
  const { name, city, marks } = Object.fromEntries(
    new FormData(event.target),
  );
  await api('POST', '', { name, city, marks: Number(marks) });
  event.target.reset();
  $('#info').textContent = \`Added: \${name}\`;
  load();
});
load();`, test: `return jsx({"do":[["wait","80"],["x","[see('#list td:nth-child(1)'), see('#list td:nth-child(3)')]"],["input","[name=\\"name\\"]","<Zoe>"],["input","[name=\\"city\\"]","Goa"],["input","[name=\\"marks\\"]","99"],["submit","#f"],["wait","120"],["x","[see('#info'), see('#list td:nth-child(1)'), document.querySelector('[name=\\"name\\"]').value]"]]},["[[\\"Mia\\", \\"Zoya\\", \\"Asha\\", \\"Nina\\", \\"Imran\\"], [\\"95\\", \\"91\\", \\"88\\", \\"85\\", \\"82\\"]]","[\\"Added: <Zoe>\\", [\\"<Zoe>\\", \\"Mia\\", \\"Zoya\\", \\"Asha\\", \\"Nina\\"], \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The buttons of the rows with one listener: `+1` sends `PATCH` with the new marks (never above 100), `Delete` sends `DELETE`; then load again. An error stands in `#info`: `Sorry: 404 not found`. While a request runs, the pressed button is `disabled`.', hi: '**Step 3.** Rows ke buttons ek listener se: `+1` naye marks ke saath `PATCH` (100 se upar nahi), `Delete` `DELETE`; phir load. Error `#info` mein: `Sorry: 404 not found`. Request chalte waqt daba button `disabled`.' }, html: `<style data-cs>
@layer base {
  html { background: #f0f4ff; } body { max-width: 460px; margin: auto; padding: 16px; color: #1c2547; font-family: system-ui, sans-serif; } form { display: grid; grid-template-columns: 1fr 1fr 74px; gap: 8px; } input { min-width: 0; padding: 12px; border: 0; border-radius: 12px; background: white; font: inherit; } form button { grid-column: 1 / 4; padding: 12px; border: 0; border-radius: 12px; background: #3949ab; color: white; font: inherit; font-weight: 700; } #info { min-height: 22px; color: #3949ab; } table { width: 100%; border-collapse: collapse; } td { padding: 11px 8px; border-bottom: 1px solid #d5dcf2; } td button { padding: 6px 11px; border: 0; border-radius: 8px; background: #dfe5fb; color: #3949ab; font: inherit; }
}
</style>
<form id="f"><input name="name" placeholder="Name" required><input name="city" placeholder="City" required><input name="marks" type="number" min="0" max="100" placeholder="Marks" required><button>Add</button></form><p id="info" role="status"></p><table><tbody id="list"></tbody></table>`, starter: `const $ = (selector) => document.querySelector(selector);

async function api(method, path = '', body) {
  const options = { method };
  if (body) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(body);
  }
  const r = await fetch(\`/api/students\${path}\`, options);
  const data = r.status === 204 ? null : await r.json();
  if (!r.ok) throw Error(\`\${r.status} \${data.error}\`);
  return data;
}

async function load() {
  const list = await api('GET', '?sort=-marks&limit=5');
  $('#list').replaceChildren(
    ...list.map((s) => {
      const tr = document.createElement('tr');
      tr.dataset.id = s.id;
      for (const x of [s.name, s.city, s.marks])
        tr.insertCell().textContent = x;
      tr.insertCell().innerHTML =
        '<button>+1</button> <button>Delete</button>';
      return tr;
    }),
  );
}
$('#f').addEventListener('submit', async (event) => {
  event.preventDefault();
  const { name, city, marks } = Object.fromEntries(
    new FormData(event.target),
  );
  await api('POST', '', { name, city, marks: Number(marks) });
  event.target.reset();
  $('#info').textContent = \`Added: \${name}\`;
  load();
});
load();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);

async function api(method, path = '', body) {
  const options = { method };
  if (body) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(body);
  }
  const r = await fetch(\`/api/students\${path}\`, options);
  const data = r.status === 204 ? null : await r.json();
  if (!r.ok) throw Error(\`\${r.status} \${data.error}\`);
  return data;
}

async function load() {
  const list = await api('GET', '?sort=-marks&limit=5');
  $('#list').replaceChildren(
    ...list.map((s) => {
      const tr = document.createElement('tr');
      tr.dataset.id = s.id;
      for (const x of [s.name, s.city, s.marks])
        tr.insertCell().textContent = x;
      tr.insertCell().innerHTML =
        '<button>+1</button> <button>Delete</button>';
      return tr;
    }),
  );
}
$('#f').addEventListener('submit', async (event) => {
  event.preventDefault();
  const { name, city, marks } = Object.fromEntries(
    new FormData(event.target),
  );
  await api('POST', '', { name, city, marks: Number(marks) });
  event.target.reset();
  $('#info').textContent = \`Added: \${name}\`;
  load();
});
load();

$('#list').addEventListener('click', async (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const row = button.closest('tr');
  button.disabled = true;
  try {
    if (button.textContent === 'Delete')
      await api('DELETE', \`/\${row.dataset.id}\`);
    else
      await api('PATCH', \`/\${row.dataset.id}\`, {
        marks: Math.min(100, Number(row.cells[2].textContent) + 1),
      });
    await load();
  } catch (e) {
    $('#info').textContent = \`Sorry: \${e.message}\`;
    button.disabled = false;
  }
});`, test: `return jsx({"do":[["wait","80"],["click","#list tr:nth-child(1) button:nth-child(1)"],["x","document.querySelectorAll('button:disabled').length"],["wait","120"],["see","#list td:nth-child(3)"],["click","#list tr:nth-child(1) button:nth-child(2)"],["wait","120"],["x","[see('#list td:nth-child(1)'), document.querySelectorAll('button:disabled').length]"],["x","(async () => { await api('DELETE', \`/\${document.querySelector('#list tr').dataset.id}\`); document.querySelector('#list button').click(); await new Promise((r) => setTimeout(r, 100)); return see('#info'); })()"]]},["1","[\\"96\\", \\"91\\", \\"88\\", \\"85\\", \\"82\\"]","[[\\"Zoya\\", \\"Asha\\", \\"Nina\\", \\"Imran\\", \\"Tara\\"], 0]","\\"Sorry: 404 not found\\""]);` } },
    { h: { en: 'Stock with quick answers', hi: 'Turant jawab wala stock' } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `load()` fetches `/api/products?limit=3` into `goods` and draws `<li data-id="1"><span>Notebook</span><button>−</button><b>120</b><button>+</button></li>` (the number is `stock`).', hi: '**Step 1.** `load()` `/api/products?limit=3` `goods` mein laaye aur `<li data-id="1"><span>Notebook</span><button>−</button><b>120</b><button>+</button></li>` draw kare (number `stock`).' }, html: `<style data-cs>
@layer base {
  html { background: #11231d; } body { max-width: 400px; margin: auto; padding: 18px; color: #e5f5ee; font-family: system-ui, sans-serif; } ul { padding: 0; list-style: none; } li { display: flex; align-items: center; gap: 10px; padding: 12px 14px; margin-bottom: 8px; border-radius: 14px; background: #1a352c; } li span { flex: 1; } li b { min-width: 40px; text-align: center; font-variant-numeric: tabular-nums; } li button { width: 38px; height: 38px; border: 0; border-radius: 50%; background: #34d399; color: #06281c; font-size: 20px; } li.wait b { opacity: .5; } #info { color: #fbbf24; }
}
</style>
<h2>Stock</h2><ul id="list"></ul><p id="info" role="status"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
let goods = [];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let goods = [];

function draw() {
  $('#list').innerHTML = goods
    .map(
      (g) =>
        \`<li data-id="\${g.id}"><span>\${g.name}</span><button>−</button><b>\${g.stock}</b><button>+</button></li>\`,
    )
    .join('');
}
async function load() {
  goods = await (await fetch('/api/products?limit=3')).json();
  draw();
}
load();`, test: `return jsx({"do":[["wait","80"],["x","[see('li span'), see('li b')]"]]},["[[\\"Notebook\\", \\"Pen\\", \\"Backpack\\"], [\\"120\\", \\"500\\", \\"14\\"]]"]);` } },
    { exercise: { task: { en: '**Step 2.** **Optimistic**: a click changes the number at once and gives the `li` the class `wait`; only after 80 ms without a further click **one** `PATCH /api/products/1` with the last number is sent; then `wait` goes away. If it fails (network or status), the number of the server comes back and `#info` says `Not saved: Notebook`. Never below 0.', hi: '**Step 2.** **Optimistic**: click number turant badle aur `li` ko class `wait` de; 80 ms tak aur click na ho tabhi **ek** `PATCH /api/products/1` aakhri number ke saath; phir `wait` hate. Fail ho (network ya status) toh server ka number wapas, `#info` `Not saved: Notebook`. 0 se kam nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #11231d; } body { max-width: 400px; margin: auto; padding: 18px; color: #e5f5ee; font-family: system-ui, sans-serif; } ul { padding: 0; list-style: none; } li { display: flex; align-items: center; gap: 10px; padding: 12px 14px; margin-bottom: 8px; border-radius: 14px; background: #1a352c; } li span { flex: 1; } li b { min-width: 40px; text-align: center; font-variant-numeric: tabular-nums; } li button { width: 38px; height: 38px; border: 0; border-radius: 50%; background: #34d399; color: #06281c; font-size: 20px; } li.wait b { opacity: .5; } #info { color: #fbbf24; }
}
</style>
<h2>Stock</h2><ul id="list"></ul><p id="info" role="status"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
let goods = [];

function draw() {
  $('#list').innerHTML = goods
    .map(
      (g) =>
        \`<li data-id="\${g.id}"><span>\${g.name}</span><button>−</button><b>\${g.stock}</b><button>+</button></li>\`,
    )
    .join('');
}
async function load() {
  goods = await (await fetch('/api/products?limit=3')).json();
  draw();
}
load();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let goods = [];

function draw() {
  $('#list').innerHTML = goods
    .map(
      (g) =>
        \`<li data-id="\${g.id}"><span>\${g.name}</span><button>−</button><b>\${g.stock}</b><button>+</button></li>\`,
    )
    .join('');
}
async function load() {
  goods = await (await fetch('/api/products?limit=3')).json();
  draw();
}
load();

const timers = new Map();
$('#list').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const li = event.target.closest('li');
  const g = goods.find((x) => x.id === Number(li.dataset.id));
  g.wish = Math.max(
    0,
    (g.wish ?? g.stock) + (event.target.textContent === '+' ? 1 : -1),
  );
  li.querySelector('b').textContent = g.wish;
  li.classList.add('wait');
  clearTimeout(timers.get(g.id));
  timers.set(
    g.id,
    setTimeout(() => save(g, li), 80),
  );
});
async function save(g, li) {
  const stock = g.wish;
  try {
    const r = await fetch(\`/api/products/\${g.id}\`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stock }),
    });
    if (!r.ok) throw Error(r.status);
    g.stock = stock;
  } catch {
    $('#info').textContent = \`Not saved: \${g.name}\`;
  }
  if (g.wish !== stock) return;
  delete g.wish;
  li.querySelector('b').textContent = g.stock;
  li.classList.remove('wait');
}`, test: `return jsx({"do":[["wait","80"],["x","(async () => { window.__requests.length = 0; const plus = document.querySelector('li button:last-child'); plus.click(); plus.click(); plus.click(); const now = [document.querySelector('li b').textContent, document.querySelector('li').className]; await new Promise((r) => setTimeout(r, 180)); return [...now, window.__requests.filter((x) => x.startsWith('PATCH')), document.querySelector('li').className, (await (await fetch('/api/products/1')).json()).stock]; })()"],["x","(async () => { const real = window.fetch; window.fetch = () => Promise.reject(new TypeError('no network')); document.querySelector('li button').click(); const a = document.querySelector('li b').textContent; await new Promise((r) => setTimeout(r, 140)); window.fetch = real; return [a, document.querySelector('li b').textContent, see('#info')]; })()"]]},["[\\"123\\", \\"wait\\", [\\"PATCH /api/products/1\\"], \\"\\", 123]","[\\"122\\", \\"123\\", \\"Not saved: Notebook\\"]"]);` } },
    { h: { en: 'Login and a private page', hi: 'Login aur private page' } },
    { result: 6 },
    { exercise: { task: { en: `**Step 1.** \`showLogin(error = '')\` draws \`<form>\` with \`<h2>Welcome</h2>\`, the inputs \`name\` and \`password\` (type \`password\`), a button \`Log in\`, and \`<p class="error">\` if there is an error. Sending goes to \`POST /api/login\` (JSON); an answer with \`token\` is stored in \`sessionStorage\` (\`token\`) and \`start()\` is called; otherwise the login is shown again with the \`error\` of the server. (The password of the practice server is \`open\`.) \`start\` may do nothing for now.`, hi: `**Step 1.** \`showLogin(error = '')\` \`<form>\` draw kare: \`<h2>Welcome</h2>\`, inputs \`name\` aur \`password\` (type \`password\`), button \`Log in\`, error ho toh \`<p class="error">\`. Bhejna \`POST /api/login\` (JSON); \`token\` wala jawab \`sessionStorage\` (\`token\`) mein, \`start()\` call; warna login server ke \`error\` ke saath dobara. (Practice server ka password \`open\`.) \`start\` abhi kuch na kare.` }, html: `<style data-cs>
@layer base {
  html { background: #ece5f4; } body { display: grid; place-items: center; min-height: 300px; margin: 0; padding: 18px; color: #2c1d3f; font-family: system-ui, sans-serif; } form, .home { display: grid; gap: 12px; width: 270px; padding: 26px; border-radius: 26px; background: white; } input { padding: 13px; border: 1.5px solid #d9cbe8; border-radius: 13px; font: inherit; } button { padding: 13px; border: 0; border-radius: 13px; background: #6b3fa0; color: white; font: inherit; font-weight: 700; } .error { margin: 0; color: #c0261c; } h2 { margin: 0; }
}
</style>
<main id="app"></main>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

let start = () => {};
function showLogin(error = '') {
  $('#app').innerHTML =
    \`<form><h2>Welcome</h2><input name="name" placeholder="Name"><input name="password" type="password" placeholder="Password">\${error && '<p class="error"></p>'}<button>Log in</button></form>\`;
  if (error) $('.error').textContent = error;
  $('form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const body = JSON.stringify(
      Object.fromEntries(new FormData(event.target)),
    );
    const r = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    });
    const data = await r.json();
    if (!r.ok) return showLogin(data.error);
    sessionStorage.setItem('token', data.token);
    start();
  });
}
showLogin();`, test: `return jsx({"do":[["input","[name=\\"name\\"]","mia"],["input","[name=\\"password\\"]","1234"],["submit","form"],["wait","80"],["see",".error"],["input","[name=\\"name\\"]","mia"],["input","[name=\\"password\\"]","open"],["submit","form"],["wait","80"],["x","sessionStorage.getItem('token')?.startsWith('token-')"]]},["\\"wrong password\\"","true"]);` } },
    { exercise: { task: { en: '**Step 2.** `start` (now a real one, also called when the page opens): without a token the login; otherwise `GET /api/me` with the header `Authorization: Bearer …`: `<div class="home"><h2>Hello Mia</h2><button>Log out</button></div>`. If the server says 401 (token too old), delete the token and show the login with `Please log in again`. `Log out` deletes the token and shows the login.', hi: '**Step 2.** `start` (ab asli, page khulne par bhi): token nahi toh login; warna `GET /api/me` header `Authorization: Bearer …` ke saath: `<div class="home"><h2>Hello Mia</h2><button>Log out</button></div>`. Server 401 de (token purana) toh token delete, login `Please log in again` ke saath. `Log out` token delete aur login.' }, html: `<style data-cs>
@layer base {
  html { background: #ece5f4; } body { display: grid; place-items: center; min-height: 300px; margin: 0; padding: 18px; color: #2c1d3f; font-family: system-ui, sans-serif; } form, .home { display: grid; gap: 12px; width: 270px; padding: 26px; border-radius: 26px; background: white; } input { padding: 13px; border: 1.5px solid #d9cbe8; border-radius: 13px; font: inherit; } button { padding: 13px; border: 0; border-radius: 13px; background: #6b3fa0; color: white; font: inherit; font-weight: 700; } .error { margin: 0; color: #c0261c; } h2 { margin: 0; }
}
</style>
<main id="app"></main>`, starter: `const $ = (selector) => document.querySelector(selector);

let start = () => {};
function showLogin(error = '') {
  $('#app').innerHTML =
    \`<form><h2>Welcome</h2><input name="name" placeholder="Name"><input name="password" type="password" placeholder="Password">\${error && '<p class="error"></p>'}<button>Log in</button></form>\`;
  if (error) $('.error').textContent = error;
  $('form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const body = JSON.stringify(
      Object.fromEntries(new FormData(event.target)),
    );
    const r = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    });
    const data = await r.json();
    if (!r.ok) return showLogin(data.error);
    sessionStorage.setItem('token', data.token);
    start();
  });
}
showLogin();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

let start = () => {};
function showLogin(error = '') {
  $('#app').innerHTML =
    \`<form><h2>Welcome</h2><input name="name" placeholder="Name"><input name="password" type="password" placeholder="Password">\${error && '<p class="error"></p>'}<button>Log in</button></form>\`;
  if (error) $('.error').textContent = error;
  $('form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const body = JSON.stringify(
      Object.fromEntries(new FormData(event.target)),
    );
    const r = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    });
    const data = await r.json();
    if (!r.ok) return showLogin(data.error);
    sessionStorage.setItem('token', data.token);
    start();
  });
}
showLogin();

start = async function () {
  const token = sessionStorage.getItem('token');
  if (!token) return showLogin();
  const r = await fetch('/api/me', {
    headers: { Authorization: \`Bearer \${token}\` },
  });
  if (r.status === 401) {
    sessionStorage.removeItem('token');
    return showLogin('Please log in again');
  }
  const { name } = await r.json();
  $('#app').innerHTML =
    '<div class="home"><h2></h2><button>Log out</button></div>';
  $('h2').textContent = \`Hello \${name}\`;
  $('button').addEventListener('click', () => {
    sessionStorage.removeItem('token');
    showLogin();
  });
};
start();`, test: `return jsx({"do":[["input","[name=\\"name\\"]","Mia"],["input","[name=\\"password\\"]","open"],["submit","form"],["wait","160"],["x","[see('.home h2'), see('.home button')]"],["click",".home button"],["x","[see('h2'), sessionStorage.getItem('token') === null]"],["x","(async () => { sessionStorage.setItem('token', 'old!'); await start(); return [see('.error'), sessionStorage.getItem('token') === null]; })()"]]},["[\\"Hello Mia\\", \\"Log out\\"]","[\\"Welcome\\", true]","[\\"Please log in again\\", true]"]);` } },
    { h: { en: 'Notes that work offline', hi: 'Offline bhi chalne wale notes' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** Notes are kept in `localStorage` (`notes`, a list `{ key, text, saved }`). `add(text)` puts a new one at the front (`key` from `crypto.randomUUID()`, `saved: false`). `render()` draws `<li><span>text</span><small>waiting</small></li>` (saved ones without `small`), `#state` says `online` or `offline` (class `off`). The form adds (empty texts not).', hi: '**Step 1.** Notes `localStorage` mein (`notes`, list `{ key, text, saved }`). `add(text)` naya aage daale (`key` `crypto.randomUUID()` se, `saved: false`). `render()` `<li><span>text</span><small>waiting</small></li>` draw kare (saved bina `small`), `#state` `online` ya `offline` (class `off`). Form jode (khaali nahi).' }, html: `<style data-cs>
@layer base {
  html { background: #fffbea; } body { max-width: 400px; margin: auto; padding: 18px; color: #33291a; font-family: ui-rounded, system-ui, sans-serif; } header { display: flex; justify-content: space-between; align-items: center; } #state { padding: 5px 13px; border-radius: 99px; background: #d9f2d0; font-size: 14px; } #state.off { background: #f8d7c4; } form { display: flex; gap: 8px; } input { flex: 1; min-width: 0; padding: 13px; border: 0; border-radius: 14px; background: white; font: inherit; } button { padding: 0 20px; border: 0; border-radius: 14px; background: #33291a; color: white; font: inherit; } ul { padding: 0; list-style: none; } li { display: flex; justify-content: space-between; padding: 14px; margin-bottom: 8px; border-radius: 4px 16px 16px; background: #ffe9a3; } li small { color: #8a7544; }
}
</style>
<header><h2>Notes</h2><span id="state"></span></header><form id="f"><input id="t" placeholder="Write a note"><button>Add</button></form><ul id="list"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
let online = navigator.onLine;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let online = navigator.onLine;

const read = () => JSON.parse(localStorage.getItem('notes')) ?? [];
function write(list) {
  localStorage.setItem('notes', JSON.stringify(list));
  render();
}
function render() {
  $('#state').textContent = online ? 'online' : 'offline';
  $('#state').className = online ? '' : 'off';
  $('#list').replaceChildren(
    ...read().map((n) => {
      const li = document.createElement('li');
      li.append(
        Object.assign(document.createElement('span'), {
          textContent: n.text,
        }),
      );
      if (!n.saved)
        li.append(
          Object.assign(document.createElement('small'), {
            textContent: 'waiting',
          }),
        );
      return li;
    }),
  );
}
const add = (text) =>
  write([{ key: crypto.randomUUID(), text, saved: false }, ...read()]);
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = $('#t').value.trim();
  if (text) add(text);
  $('#t').value = '';
});
render();`, test: `return jsx({"do":[["input","#t","Buy tea"],["submit","#f"],["submit","#f"],["input","#t","Call Dev"],["submit","#f"],["x","[see('#list span'), see('#list small'), read().map((n) => n.saved), see('#state')]"]]},["[[\\"Call Dev\\", \\"Buy tea\\"], [\\"waiting\\", \\"waiting\\"], [false, false], \\"online\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `sync()`: if online, send all unsaved notes, the **oldest first**, one after the other, with `POST /api/posts` (`{ key, text }`), and mark each one `saved` as soon as it is accepted; an error ends the round (the rest stays `waiting`). Never two rounds at the same time. It runs after each `add` and when the event `online` comes; the event `offline` changes the display.', hi: '**Step 2.** `sync()`: online ho toh saare unsaved notes, **purane pehle**, ek ke baad ek `POST /api/posts` (`{ key, text }`) se bheje, accept hote hi `saved`; error round khatam kare (baaki `waiting`). Do rounds ek saath kabhi nahi. Har `add` ke baad aur event `online` par chale; event `offline` display badle.' }, html: `<style data-cs>
@layer base {
  html { background: #fffbea; } body { max-width: 400px; margin: auto; padding: 18px; color: #33291a; font-family: ui-rounded, system-ui, sans-serif; } header { display: flex; justify-content: space-between; align-items: center; } #state { padding: 5px 13px; border-radius: 99px; background: #d9f2d0; font-size: 14px; } #state.off { background: #f8d7c4; } form { display: flex; gap: 8px; } input { flex: 1; min-width: 0; padding: 13px; border: 0; border-radius: 14px; background: white; font: inherit; } button { padding: 0 20px; border: 0; border-radius: 14px; background: #33291a; color: white; font: inherit; } ul { padding: 0; list-style: none; } li { display: flex; justify-content: space-between; padding: 14px; margin-bottom: 8px; border-radius: 4px 16px 16px; background: #ffe9a3; } li small { color: #8a7544; }
}
</style>
<header><h2>Notes</h2><span id="state"></span></header><form id="f"><input id="t" placeholder="Write a note"><button>Add</button></form><ul id="list"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
let online = navigator.onLine;

const read = () => JSON.parse(localStorage.getItem('notes')) ?? [];
function write(list) {
  localStorage.setItem('notes', JSON.stringify(list));
  render();
}
function render() {
  $('#state').textContent = online ? 'online' : 'offline';
  $('#state').className = online ? '' : 'off';
  $('#list').replaceChildren(
    ...read().map((n) => {
      const li = document.createElement('li');
      li.append(
        Object.assign(document.createElement('span'), {
          textContent: n.text,
        }),
      );
      if (!n.saved)
        li.append(
          Object.assign(document.createElement('small'), {
            textContent: 'waiting',
          }),
        );
      return li;
    }),
  );
}
const add = (text) =>
  write([{ key: crypto.randomUUID(), text, saved: false }, ...read()]);
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = $('#t').value.trim();
  if (text) add(text);
  $('#t').value = '';
});
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let online = navigator.onLine;

const read = () => JSON.parse(localStorage.getItem('notes')) ?? [];
function write(list) {
  localStorage.setItem('notes', JSON.stringify(list));
  render();
}
function render() {
  $('#state').textContent = online ? 'online' : 'offline';
  $('#state').className = online ? '' : 'off';
  $('#list').replaceChildren(
    ...read().map((n) => {
      const li = document.createElement('li');
      li.append(
        Object.assign(document.createElement('span'), {
          textContent: n.text,
        }),
      );
      if (!n.saved)
        li.append(
          Object.assign(document.createElement('small'), {
            textContent: 'waiting',
          }),
        );
      return li;
    }),
  );
}
const add = (text) =>
  write([{ key: crypto.randomUUID(), text, saved: false }, ...read()]);
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = $('#t').value.trim();
  if (text) add(text);
  $('#t').value = '';
});
render();

let running = false;
async function sync() {
  if (running || !online) return;
  running = true;
  try {
    for (let n; (n = read().findLast((x) => !x.saved));) {
      const r = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: n.key, text: n.text }),
      });
      if (!r.ok) break;
      write(
        read().map((x) => (x.key === n.key ? { ...x, saved: true } : x)),
      );
    }
  } catch {
    // no network: the next round tries again
  }
  running = false;
}
function net(now) {
  online = now;
  render();
  sync();
}
addEventListener('online', () => net(true));
addEventListener('offline', () => net(false));
$('#f').addEventListener('submit', sync);
sync();`, test: `return jsx({"do":[["x","(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); const type = (t) => { document.querySelector('#t').value = t; document.querySelector('#f').requestSubmit(); }; dispatchEvent(new Event('offline')); const a = see('#state'); type('one'); type('two'); await wait(60); const b = see('#list small'); window.__requests.length = 0; dispatchEvent(new Event('online')); dispatchEvent(new Event('online')); await wait(200); const list = await (await fetch('/api/posts')).json(); return [a, b, see('#state'), document.querySelectorAll('#list small').length, window.__requests.filter((x) => x.startsWith('POST')).length, list.slice(-2).map((x) => x.text)]; })()"]]},["[\\"offline\\", [\\"waiting\\", \\"waiting\\"], \\"online\\", 0, 2, [\\"one\\", \\"two\\"]]"]);` } },
  ],
};
