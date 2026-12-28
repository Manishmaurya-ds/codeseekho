export default {
  id: 'js-br-fetch-real',
  title: { en: 'Fetch for professionals: loading, errors, cancel, retry', hi: 'Professionals ka fetch: loading, errors, cancel, retry' },
  blocks: [
    { en: `Real apps show three states: **loading**, **error** (with a button to try again), **data** (also: an empty list!). Forgetting one is the most common mistake in frontends.

- **Cancel**: \`const c = new AbortController(); fetch(url, { signal: c.signal }); c.abort()\`. Important for search while typing: only the newest answer counts.
- **Time limit**: \`fetch(url, { signal: AbortSignal.timeout(5000) })\`
- **Retry**: for 503 or 429 wait a little and try again, each time twice as long (exponential backoff)
- **At the same time**: \`Promise.all([…])\` instead of one after the other
- **Cache**: don't load the same thing twice
- **Files**: put a \`FormData\` into \`body\`, without setting \`Content-Type\`
- **CORS**: the browser forbids reading answers of *other* websites unless their server allows it. This is not an error in your code; the server must send the header \`Access-Control-Allow-Origin\`.`, hi: `Asli apps teen haalat dikhate hain: **loading**, **error** (dobara try ka button), **data** (aur khaali list bhi!). Ek bhoolna frontends ki sabse aam galti hai.

- **Cancel**: \`const c = new AbortController(); fetch(url, { signal: c.signal }); c.abort()\`. Likhte waqt search mein zaroori: sirf sabse naya jawab ginta hai.
- **Time limit**: \`fetch(url, { signal: AbortSignal.timeout(5000) })\`
- **Retry**: 503 ya 429 par thoda ruko, phir try, har baar double (exponential backoff)
- **Ek saath**: ek ke baad ek ki jagah \`Promise.all([…])\`
- **Cache**: same cheez do baar load mat karo
- **Files**: \`body\` mein \`FormData\`, bina \`Content-Type\` set kiye
- **CORS**: browser *doosri* websites ke jawab padhne se rokta hai jab tak unka server allow na kare. Ye tumhare code ki galti nahi; server ko header \`Access-Control-Allow-Origin\` bhejna hota hai.` },
    { title: { en: 'The three states', hi: 'Teen haalat' }, code: `const state = document.querySelector('#state');
document.querySelector('#load').addEventListener('click', async () => {
  state.textContent = 'Loading …';
  try {
    const answer = await fetch('/api/products?limit=3');
    if (!answer.ok) throw new Error(\`HTTP \${answer.status}\`);
    const list = await answer.json();
    state.textContent = list.length ? \`\${list.length} products\` : 'Nothing found';
    document.querySelector('#list').replaceChildren(...list.map((p) => {
      const li = document.createElement('li');
      li.textContent = \`\${p.name} ₹\${p.price}\`;
      return li;
    }));
  } catch (error) {
    state.textContent = \`Sorry: \${error.message}\`;
  }
});
document.querySelector('#load').click();`, html: `<style data-cs>
@layer base {
  button { padding: 9px 16px; border: 0; border-radius: 9px; background: #0b5fff; color: white; font: inherit; } #state { color: #556; }
}
</style>
<button id="load">Load</button> <button id="stop">Stop</button><p id="state">ready</p><ul id="list"></ul><input id="q" placeholder="Search students">` },
    { exercise: { task: { en: '`#load` loads `/api/students?limit=3`: `#state` says `Loading …` at once, later `3 students`; the names appear as `li`.', hi: '`#load` `/api/students?limit=3` load kare: `#state` turant `Loading …`, baad mein `3 students`; naam `li` mein.' }, html: `<style data-cs>
@layer base {
  button { padding: 9px 16px; border: 0; border-radius: 9px; background: #0b5fff; color: white; font: inherit; } #state { color: #556; }
}
</style>
<button id="load">Load</button> <button id="stop">Stop</button><p id="state">ready</p><ul id="list"></ul><input id="q" placeholder="Search students">`, starter: '', solution: `document.querySelector('#load').addEventListener('click', async () => {
  const state = document.querySelector('#state');
  state.textContent = 'Loading …';
  const list = await (await fetch('/api/students?limit=3')).json();
  state.textContent = \`\${list.length} students\`;
  document
    .querySelector('#list')
    .replaceChildren(
      ...list.map((s) =>
        Object.assign(document.createElement('li'), {
          textContent: s.name,
        }),
      ),
    );
});`, test: `return jsx({"do":[["x","(() => { document.querySelector('#load').click(); return see('#state'); })()"],["wait","120"],["see","#state"],["see","#list li"]]},["\\"Loading …\\"","\\"3 students\\"","[\\"Asha\\", \\"Dev\\", \\"Mia\\"]"]);` } },
    { exercise: { task: { en: '`#load` starts `/api/slow?ms=2000`, `#stop` cancels it: `#state` then says `Stopped`.', hi: '`#load` `/api/slow?ms=2000` shuru kare, `#stop` cancel kare: tab `#state` `Stopped` bole.' }, html: `<style data-cs>
@layer base {
  button { padding: 9px 16px; border: 0; border-radius: 9px; background: #0b5fff; color: white; font: inherit; } #state { color: #556; }
}
</style>
<button id="load">Load</button> <button id="stop">Stop</button><p id="state">ready</p><ul id="list"></ul><input id="q" placeholder="Search students">`, starter: '', solution: `const state = document.querySelector('#state');
let controller;
document.querySelector('#load').addEventListener('click', async () => {
  controller = new AbortController();
  state.textContent = 'Loading …';
  try {
    await fetch('/api/slow?ms=2000', { signal: controller.signal });
    state.textContent = 'Done';
  } catch (error) {
    state.textContent = error.name === 'AbortError' ? 'Stopped' : 'Error';
  }
});
document
  .querySelector('#stop')
  .addEventListener('click', () => controller?.abort());`, test: 'return jsx({"do":[["click","#load"],["see","#state"],["click","#stop"],["wait","40"],["see","#state"]]},["\\"Loading …\\"","\\"Stopped\\""]);' } },
    { exercise: { task: { en: 'Write `withRetry(url, tries)`: loads JSON; if the status is 503, it waits 10 ms, then 20, 40 … and tries again, at most `tries` times in all. After that it throws `gave up`. (`/api/flaky` works at the third try.)', hi: '`withRetry(url, tries)` likho: JSON load; status 503 par 10 ms, phir 20, 40 … ruke aur phir try, kul zyada se zyada `tries` baar. Phir `gave up` throw. (`/api/flaky` teesri baar chalta hai.)' }, html: `<style data-cs>
@layer base {
  button { padding: 9px 16px; border: 0; border-radius: 9px; background: #0b5fff; color: white; font: inherit; } #state { color: #556; }
}
</style>
<button id="load">Load</button> <button id="stop">Stop</button><p id="state">ready</p><ul id="list"></ul><input id="q" placeholder="Search students">`, starter: '', solution: `async function withRetry(url, tries) {
  for (let i = 0; i < tries; i++) {
    const answer = await fetch(url);
    if (answer.ok) return answer.json();
    if (answer.status !== 503) throw new Error(\`HTTP \${answer.status}\`);
    await new Promise((done) => setTimeout(done, 10 * 2 ** i));
  }
  throw new Error('gave up');
}`, test: `return jsx({"do":[["x","withRetry('/api/flaky', 5).then((d) => d.message)"],["x","withRetry('/api/flaky', 2).catch((e) => e.message)"],["x","withRetry('/api/status/404', 3).catch((e) => e.message)"]]},["\\"worked\\"","\\"gave up\\"","\\"HTTP 404\\""]);` } },
    { exercise: { task: { en: 'Search while typing in `#q`: 80 ms after the last key load `/api/students?q=…` and show the names in `#list`. Older answers must never overwrite newer ones.', hi: '`#q` mein likhte waqt search: aakhri key ke 80 ms baad `/api/students?q=…` load, naam `#list` mein. Purane jawab naye ko kabhi na mitayein.' }, html: `<style data-cs>
@layer base {
  button { padding: 9px 16px; border: 0; border-radius: 9px; background: #0b5fff; color: white; font: inherit; } #state { color: #556; }
}
</style>
<button id="load">Load</button> <button id="stop">Stop</button><p id="state">ready</p><ul id="list"></ul><input id="q" placeholder="Search students">`, starter: '', solution: `const q = document.querySelector('#q');
let timer;
let controller;
q.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(async () => {
    controller?.abort();
    controller = new AbortController();
    try {
      const answer = await fetch(
        \`/api/students?q=\${encodeURIComponent(q.value)}\`,
        { signal: controller.signal },
      );
      const list = await answer.json();
      document
        .querySelector('#list')
        .replaceChildren(
          ...list.map((s) =>
            Object.assign(document.createElement('li'), {
              textContent: s.name,
            }),
          ),
        );
    } catch (error) {
      if (error.name !== 'AbortError') throw error;
    }
  }, 80);
});`, test: 'return jsx({"do":[["input","#q","a"],["input","#q","as"],["input","#q","ash"],["wait","250"],["see","#list li"],["x","window.__requests.length","Requests for three fast keys","Teen tez keys ke requests"]]},["\\"Asha\\"","1"]);' } },
    { exercise: { task: { en: 'Write `cached(url)`: loads JSON, but each address only once, also when it is called twice at the same moment.', hi: '`cached(url)` likho: JSON load, par har address sirf ek baar, ek hi waqt do baar bulane par bhi.' }, html: `<style data-cs>
@layer base {
  button { padding: 9px 16px; border: 0; border-radius: 9px; background: #0b5fff; color: white; font: inherit; } #state { color: #556; }
}
</style>
<button id="load">Load</button> <button id="stop">Stop</button><p id="state">ready</p><ul id="list"></ul><input id="q" placeholder="Search students">`, starter: '', solution: `const store = new Map();
function cached(url) {
  if (!store.has(url)) {
    store.set(
      url,
      fetch(url).then((a) => a.json()),
    );
  }
  return store.get(url);
}`, test: `return jsx({"do":[["x","(async () => { const [a, b] = await Promise.all([cached('/api/posts/1'), cached('/api/posts/1')]); await cached('/api/posts/1'); return [a.title, a === b, window.__requests.length]; })()"]]},["[\\"Rain in Goa\\", true, 1]"]);` } },
    { exercise: { task: { en: 'Write `ordersWithNames()`: loads `/api/orders`, `/api/students` and `/api/products` **at the same time** and gives texts such as `Asha: 2 x Pen` (`studentId`, `productId`, `count`).', hi: '`ordersWithNames()` likho: `/api/orders`, `/api/students`, `/api/products` **ek saath** load, aur text jaise `Asha: 2 x Pen` (`studentId`, `productId`, `count`).' }, html: `<style data-cs>
@layer base {
  button { padding: 9px 16px; border: 0; border-radius: 9px; background: #0b5fff; color: white; font: inherit; } #state { color: #556; }
}
</style>
<button id="load">Load</button> <button id="stop">Stop</button><p id="state">ready</p><ul id="list"></ul><input id="q" placeholder="Search students">`, starter: '', solution: `async function ordersWithNames() {
  const [orders, students, products] = await Promise.all(
    ['orders', 'students', 'products'].map((what) =>
      fetch(\`/api/\${what}\`).then((a) => a.json()),
    ),
  );
  const name = (list, id) => list.find((x) => x.id === id)?.name ?? '?';
  return orders.map(
    (o) =>
      \`\${name(students, o.studentId)}: \${o.count} x \${name(products, o.productId)}\`,
  );
}`, test: 'return jsx({"do":[["x","ordersWithNames()"]],"src":[["/Promise\\\\.all/","Load them at the same time with Promise.all","Promise.all se ek saath load karo"]]},["[\\"Asha: 2 x Notebook\\", \\"Dev: 1 x Backpack\\", \\"Asha: 4 x Mug\\", \\"Ravi: 10 x Pen\\", \\"Imran: 1 x Desk\\"]"]);' } },
    { quiz: [{ q: { en: 'Two searches run at the same time: first "a", then "asha". The answer for "a" comes last. What happens without care?', hi: 'Do search saath: pehle "a", phir "asha". "a" ka jawab baad mein aata hai. Bina dhyaan ke?' }, options: [{ en: 'The page shows the results for "a" although "asha" is in the field', hi: 'Field mein "asha" hai par "a" ke results dikhte hain' }, { en: 'The browser sorts it out', hi: 'Browser khud theek karta hai' }, { en: 'Both are shown', hi: 'Dono dikhte hain' }], answer: 0, why: { en: 'This is a **race condition**. Cancel the old request, or compare a number before showing.', hi: 'Ye **race condition** hai. Purani request cancel karo, ya dikhane se pehle number milao.' } }] },
  ],
};
