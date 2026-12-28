export default {
  id: 'js-pj-api-2',
  title: { en: 'Apps with a server: waiting, retrying, talking', hi: 'Server wale apps: intezaar, retry, baat' },
  blocks: [
    { h: { en: 'A server that is often busy', hi: 'Aksar busy server' } },
    { exercise: { task: { en: '`/api/flaky` says 503 twice and then works. Write `retry(work, times, ms)`: runs the async function `work`; after an error it waits `ms`, then `2 × ms`, `4 × ms` … and tries again, at most `times` tries; then the last error is thrown. `#go` uses it (4 tries, 20 ms): each try writes a line into `#log`: `Try 1: 503`, …, `Try 3: worked`; meanwhile the button is `disabled`.', hi: '`/api/flaky` do baar 503 de phir chale. `retry(work, times, ms)` likho: async function `work` chalaye; error ke baad `ms`, phir `2 × ms`, `4 × ms` … ruke aur phir koshish, max `times`; phir aakhri error throw. `#go` ise use kare (4 tries, 20 ms): har try `#log` mein line: `Try 1: 503`, …, `Try 3: worked`; tab tak button `disabled`.' }, html: `<style data-cs>
@layer base {
  html { background: #1f2430; } body { max-width: 380px; margin: auto; padding: 20px; color: #e8ebf2; font-family: system-ui, sans-serif; } button { width: 100%; padding: 15px; border: 0; border-radius: 15px; background: #ff8fab; color: #3a0d1b; font: inherit; font-weight: 700; } button:disabled { opacity: .5; } li { padding: 7px 0; }
}
</style>
<button id="go">Ask the server</button><ol id="log"></ol>`, starter: '', solution: `const $ = (selector) => document.querySelector(selector);
async function retry(work, times, ms) {
  for (let i = 1; ; i++) {
    try {
      return await work(i);
    } catch (e) {
      if (i === times) throw e;
      await new Promise((r) => setTimeout(r, ms * 2 ** (i - 1)));
    }
  }
}
$('#go').addEventListener('click', async () => {
  $('#go').disabled = true;
  const say = (text) =>
    $('#log').append(
      Object.assign(document.createElement('li'), { textContent: text }),
    );
  await retry(
    async (i) => {
      const r = await fetch('/api/flaky');
      if (!r.ok) {
        say(\`Try \${i}: \${r.status}\`);
        throw Error(r.status);
      }
      say(\`Try \${i}: \${(await r.json()).message}\`);
    },
    4,
    20,
  );
  $('#go').disabled = false;
});`, test: `return jsx({"do":[["click","#go"],["x","document.querySelector('#go').disabled"],["wait","400"],["x","[see('#log li'), document.querySelector('#go').disabled]"],["x","(async () => { const at = []; const t0 = performance.now(); const e = await retry(async (i) => { at.push(Math.round((performance.now() - t0) / 30)); throw Error(\`no \${i}\`); }, 3, 30).catch((x) => x.message); return [e, at.length, at[1] >= 1, at[2] >= 3]; })()"]]},["true","[[\\"Try 1: 503\\", \\"Try 2: 503\\", \\"Try 3: worked\\"], false]","[\\"no 3\\", 3, true, true]"]);` } },
    { h: { en: 'Search with memory', hi: 'Yaad rakhne wali search' } },
    { exercise: { task: { en: 'While typing: 60 ms after the last letter ask `/api/students?q=…` (trimmed, small letters); an older request that still runs is aborted; answers are kept in a `Map` for 5 seconds, so the same text does not ask again. `#hits` shows the names, `#info` `3 hits` with ` (from memory)` if no request was needed. An empty field empties both.', hi: 'Likhte waqt: aakhri letter ke 60 ms baad `/api/students?q=…` poochho (trim, chhote letters); purani chalti request abort; jawab `Map` mein 5 second, same text dobara na poochhe. `#hits` naam, `#info` `3 hits`, request na lagi ho toh ` (from memory)`. Khaali field dono khaali kare.' }, html: `<style data-cs>
@layer base {
  html { background: #e3f4f1; } body { max-width: 380px; margin: auto; padding: 20px; color: #0d322c; font-family: system-ui, sans-serif; } input { box-sizing: border-box; width: 100%; padding: 16px 20px; border: 0; border-radius: 20px; background: white; font: inherit; } ul { padding: 6px; border-radius: 20px; background: white; list-style: none; } li { padding: 11px 14px; border-radius: 13px; } li:nth-child(odd) { background: #f1faf8; }
}
</style>
<input id="q" placeholder="Student or city"><ul id="hits"></ul><small id="info"></small>`, starter: '', solution: `const $ = (selector) => document.querySelector(selector);
const memory = new Map();
let timer;
let stop = new AbortController();

async function find(q) {
  const old = memory.get(q);
  if (old && Date.now() - old.at < 5000)
    return { list: old.list, fresh: false };
  const r = await fetch(\`/api/students?q=\${encodeURIComponent(q)}\`, {
    signal: stop.signal,
  });
  const list = await r.json();
  memory.set(q, { list, at: Date.now() });
  return { list, fresh: true };
}
function show(list, info) {
  $('#hits').replaceChildren(
    ...list.map((s) =>
      Object.assign(document.createElement('li'), { textContent: s.name }),
    ),
  );
  $('#info').textContent = info;
}
$('#q').addEventListener('input', () => {
  clearTimeout(timer);
  stop.abort();
  stop = new AbortController();
  const q = $('#q').value.trim().toLowerCase();
  if (!q) return show([], '');
  timer = setTimeout(async () => {
    try {
      const { list, fresh } = await find(q);
      show(list, \`\${list.length} hits\${fresh ? '' : ' (from memory)'}\`);
    } catch (e) {
      if (e.name !== 'AbortError') show([], 'No connection');
    }
  }, 60);
});`, test: `return jsx({"do":[["x","(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); const f = document.querySelector('#q'); const type = (t) => { f.value = t; f.dispatchEvent(new Event('input')); }; window.__requests.length = 0; type('g'); type('go'); type('goa'); await wait(160); const a = [see('#hits li'), see('#info'), window.__requests.length]; type('as'); await wait(70); type(' GOA '); await wait(160); const b = [see('#hits li'), see('#info')]; type(''); return [...a, ...b, see('#info'), document.querySelectorAll('#hits li').length]; })()"]]},["[[\\"Dev\\", \\"Zoya\\"], \\"2 hits\\", 1, [\\"Dev\\", \\"Zoya\\"], \\"2 hits (from memory)\\", \\"\\", 0]"]);` } },
    { h: { en: 'Upload with a progress bar', hi: 'Progress bar wala upload' } },
    { exercise: { task: { en: 'When files are chosen, `take(files)` makes a line per file: `<li><span>sea.jpg</span><b>0%</b><progress max="100" value="0"></progress></li>`. No picture (`type` does not begin with `image/`) or more than 2 MB: the line gets the class `bad` and says `not an image` or `too big` instead of the percent. The good ones are uploaded **two at a time** with `send(file, onProgress)` (given); at the end `#info` says `3 of 4 uploaded`.', hi: 'Files chunne par `take(files)` har file ki line banaye: `<li><span>sea.jpg</span><b>0%</b><progress max="100" value="0"></progress></li>`. Photo nahi (`type` `image/` se shuru nahi) ya 2 MB se badi: line ko class `bad`, percent ki jagah `not an image` ya `too big`. Achhi wali **do ek saath** `send(file, onProgress)` (diya hai) se; ant mein `#info` `3 of 4 uploaded`.' }, html: `<style data-cs>
@layer base {
  html { background: #f6f1ec; } body { max-width: 380px; margin: auto; padding: 20px; color: #37281c; font-family: system-ui, sans-serif; } #drop { display: grid; place-items: center; height: 130px; border: 3px dashed #cdb9a7; border-radius: 24px; background: white; } #drop input { display: none; } ul { padding: 0; list-style: none; } li { display: grid; grid-template-columns: 1fr auto; gap: 5px; padding: 9px 0; } progress { grid-column: 1 / 3; width: 100%; height: 9px; accent-color: #b45309; } .bad { color: #b91c1c; }
}
</style>
<label id="drop">Choose pictures<input id="files" type="file" multiple accept="image/*"></label><ul id="list"></ul><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
// like XMLHttpRequest.upload.onprogress: calls onProgress(25), (50), (75), (100)
async function send(file, onProgress) {
  window.active = (window.active ?? 0) + 1;
  window.most = Math.max(window.most ?? 0, window.active);
  for (const p of [25, 50, 75, 100]) {
    await new Promise((r) => setTimeout(r, 15));
    onProgress(p);
  }
  window.active--;
}`, solution: `const $ = (selector) => document.querySelector(selector);
// like XMLHttpRequest.upload.onprogress: calls onProgress(25), (50), (75), (100)
async function send(file, onProgress) {
  window.active = (window.active ?? 0) + 1;
  window.most = Math.max(window.most ?? 0, window.active);
  for (const p of [25, 50, 75, 100]) {
    await new Promise((r) => setTimeout(r, 15));
    onProgress(p);
  }
  window.active--;
}
async function take(files) {
  const good = [];
  for (const file of files) {
    const li = document.createElement('li');
    li.innerHTML =
      '<span></span><b>0%</b><progress max="100" value="0"></progress>';
    li.querySelector('span').textContent = file.name;
    $('#list').append(li);
    const problem = !file.type.startsWith('image/')
      ? 'not an image'
      : file.size > 2e6
        ? 'too big'
        : '';
    if (problem) {
      li.className = 'bad';
      li.querySelector('b').textContent = problem;
    } else good.push([file, li]);
  }
  const all = good.length;
  async function worker() {
    for (let next; (next = good.shift());) {
      const [file, li] = next;
      await send(file, (p) => {
        li.querySelector('b').textContent = \`\${p}%\`;
        li.querySelector('progress').value = p;
      });
    }
  }
  await Promise.all([worker(), worker()]);
  $('#info').textContent = \`\${all} of \${files.length} uploaded\`;
}
$('#files').addEventListener('change', (event) =>
  take([...event.target.files]),
);`, test: `return jsx({"do":[["x","(async () => { const f = (name, type, n = 10) => new File(['x'.repeat(n)], name, { type }); const p = take([f('a.jpg', 'image/jpeg'), f('b.txt', 'text/plain'), f('c.png', 'image/png'), f('d.png', 'image/png', 2_100_000), f('e.gif', 'image/gif')]); const start = see('#list b'); await p; return [start, see('#list b'), see('.bad span'), window.most, see('#info'), document.querySelector('progress').value]; })()"]]},["[[\\"0%\\", \\"not an image\\", \\"0%\\", \\"too big\\", \\"0%\\"], [\\"100%\\", \\"not an image\\", \\"100%\\", \\"too big\\", \\"100%\\"], [\\"b.txt\\", \\"d.png\\"], 2, \\"3 of 5 uploaded\\", 100]"]);` } },
    { h: { en: 'Chat room with a WebSocket', hi: 'WebSocket wala chat room' } },
    { exercise: { task: { en: `\`connect()\` opens \`new WebSocket('wss://practice/room')\`: at \`open\` \`#state\` says \`connected\` and the button is enabled; a message appears as \`<p>\` (this server sends back \`echo: text\`); at \`close\` \`#state\` says \`connection lost\`, the button is \`disabled\`, and after 100 ms \`connect()\` runs again (after 200, 400 … ms if it breaks again; a good connection resets this). Sending shows \`<p class="me">\` and sends the text.`, hi: `\`connect()\` \`new WebSocket('wss://practice/room')\` khole: \`open\` par \`#state\` \`connected\`, button enabled; message \`<p>\` mein (server \`echo: text\` wapas bhejta hai); \`close\` par \`#state\` \`connection lost\`, button \`disabled\`, 100 ms baad \`connect()\` phir (phir toote toh 200, 400 … ms; achha connection reset kare). Bhejna \`<p class="me">\` dikhaye aur text bheje.` }, html: `<style data-cs>
@layer base {
  html { background: #0a2540; } body { max-width: 400px; margin: auto; padding: 18px; color: white; font-family: system-ui, sans-serif; } #state { color: #8fb8e0; } #log { display: grid; gap: 7px; min-height: 180px; align-content: end; } #log p { width: fit-content; margin: 0; padding: 9px 14px; border-radius: 14px; background: #163a5f; } #log .me { justify-self: end; background: #38bdf8; color: #05263d; } form { display: flex; gap: 8px; margin-top: 14px; } input { flex: 1; min-width: 0; padding: 13px; border: 0; border-radius: 13px; font: inherit; } button { padding: 0 20px; border: 0; border-radius: 13px; background: #38bdf8; font: inherit; font-weight: 700; } button:disabled { opacity: .4; }
}
</style>
<p id="state">connecting …</p><div id="log"></div><form id="f"><input id="t" autocomplete="off" placeholder="Say something"><button disabled>Send</button></form>`, starter: '', solution: `const $ = (selector) => document.querySelector(selector);
let socket;
let pause = 100;
const say = (text, className = '') =>
  $('#log').append(
    Object.assign(document.createElement('p'), {
      textContent: text,
      className,
    }),
  );

function connect() {
  socket = new WebSocket('wss://practice/room');
  socket.addEventListener('open', () => {
    pause = 100;
    $('#state').textContent = 'connected';
    $('#f button').disabled = false;
  });
  socket.addEventListener('message', (event) => say(event.data));
  socket.addEventListener('close', () => {
    $('#state').textContent = 'connection lost';
    $('#f button').disabled = true;
    setTimeout(connect, pause);
    pause *= 2;
  });
}
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = $('#t').value.trim();
  if (!text || socket.readyState !== WebSocket.OPEN) return;
  say(text, 'me');
  socket.send(text);
  $('#t').value = '';
});
connect();`, test: `return jsx({"do":[["x","[see('#state'), document.querySelector('#f button').disabled]"],["wait","60"],["see","#state"],["input","#t","Hello room"],["submit","#f"],["wait","60"],["see","#log p"],["x","(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); const old = socket; socket.close(); await wait(40); const a = [see('#state'), document.querySelector('#f button').disabled]; await wait(180); return [...a, see('#state'), socket !== old]; })()"]]},["[\\"connected\\", false]","\\"connected\\"","[\\"Hello room\\", \\"echo: Hello room\\"]","[\\"connection lost\\", true, \\"connected\\", true]"]);` } },
  ],
};
