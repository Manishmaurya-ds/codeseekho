export default {
  id: 'js-big-wiki',
  title: { en: 'An encyclopedia (like Wikipedia)', hi: 'Encyclopedia (Wikipedia jaisi)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`wikiText\`. Wiki signs to HTML, line by line: \`== Title ==\` → \`<h2>Title</h2>\`, \`* point\` → \`<li>point</li>\` (all points that follow each other in one \`<ul>\`), others \`<p>…</p>\`, empty lines away; inside \`'''bold'''\` → \`<b>\`, \`[[Tea]]\` → \`<a href="#Tea">Tea</a>\`, \`[[Tea|chai]]\` → \`<a href="#Tea">chai</a>\`. Everything in one text without breaks.

- \`wikiText('')\` → \`""\``, hi: `Function \`wikiText\` likho. Wiki signs se HTML, line by line: \`== Title ==\` → \`<h2>Title</h2>\`, \`* point\` → \`<li>point</li>\` (lagataar points ek \`<ul>\` mein), baaki \`<p>…</p>\`, khaali lines nahi; andar \`'''bold'''\` → \`<b>\`, \`[[Tea]]\` → \`<a href="#Tea">Tea</a>\`, \`[[Tea|chai]]\` → \`<a href="#Tea">chai</a>\`. Sab ek text, bina breaks.

- \`wikiText('')\` → \`""\`` }, starter: `function wikiText(text) {
  
}`, solution: `function wikiText(text) {
  const inside = (t) =>
    t
      .replace(/'''(.+?)'''/g, '<b>$1</b>')
      .replace(
        /\\[\\[([^\\]|]+)(?:\\|([^\\]]+))?\\]\\]/g,
        (_, page, word) => \`<a href="#\${page}">\${word ?? page}</a>\`,
      );
  let out = '';
  let list = '';
  for (const line of [...text.split('\\n'), '']) {
    if (line.startsWith('* ')) {
      list += \`<li>\${inside(line.slice(2))}</li>\`;
      continue;
    }
    if (list) out += \`<ul>\${list}</ul>\`;
    list = '';
    const title = line.match(/^== (.+) ==$/);
    if (title) out += \`<h2>\${title[1]}</h2>\`;
    else if (line.trim()) out += \`<p>\${inside(line)}</p>\`;
  }
  return out;
}`, test: `return jsx({"f":"wikiText","args":["\\"== Tea ==\\\\n'''Tea''' is a [[drink]].\\\\n* green\\\\n* [[Black tea|black]]\\\\nEnd\\"","''"]},["\\"<h2>Tea</h2><p><b>Tea</b> is a <a href=\\\\\\"#drink\\\\\\">drink</a>.</p><ul><li>green</li><li><a href=\\\\\\"#Black tea\\\\\\">black</a></li></ul><p>End</p>\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`wordDiff\`. What was changed? Compare two texts word by word (longest common subsequence): taken away \`-word\`, new \`+word\`, the same as it is.

- \`wordDiff('tea is hot', 'tea is very hot')\` → \`"tea is +very hot"\`
- \`wordDiff('a b c', 'a x c')\` → \`"a -b +x c"\``, hi: `Function \`wordDiff\` likho. Kya badla? Do texts word by word compare karo (longest common subsequence): hata \`-word\`, naya \`+word\`, same waisa.

- \`wordDiff('tea is hot', 'tea is very hot')\` → \`"tea is +very hot"\`
- \`wordDiff('a b c', 'a x c')\` → \`"a -b +x c"\`` }, starter: `function wordDiff(a, b) {
  
}`, solution: `function wordDiff(a, b) {
  const [p, q] = [a.split(' '), b.split(' ')];
  const n = Array.from({ length: p.length + 1 }, () =>
    Array(q.length + 1).fill(0),
  );
  for (let i = p.length - 1; i >= 0; i--)
    for (let j = q.length - 1; j >= 0; j--)
      n[i][j] =
        p[i] === q[j]
          ? n[i + 1][j + 1] + 1
          : Math.max(n[i + 1][j], n[i][j + 1]);
  const out = [];
  let [i, j] = [0, 0];
  while (i < p.length || j < q.length) {
    if (i < p.length && j < q.length && p[i] === q[j]) {
      out.push(p[i]);
      i++;
      j++;
    } else if (
      i < p.length &&
      (j === q.length || n[i + 1][j] >= n[i][j + 1])
    )
      out.push(\`-\${p[i++]}\`);
    else out.push(\`+\${q[j++]}\`);
  }
  return out.join(' ');
}`, test: `return jsx({"f":"wordDiff","args":["'tea is hot', 'tea is very hot'","'a b c', 'a x c'","'x', 'x'"]},["\\"tea is +very hot\\"","\\"a -b +x c\\"","\\"x\\""]);` } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** Each page is a **list of versions** (the last one counts). `html(text)`: safe, links as `<a href="#Milk" class="none">milk</a>` (class `none` if the page does not exist yet, otherwise no class). `read(name)` shows the title in `h1` and the text in `#page` as `<p>`; a missing page: `<p>This page does not exist yet.</p>`. Start with `Tea`.', hi: '**Step 1.** Har page **versions ki list** (aakhri ginta hai). `html(text)`: safe, links `<a href="#Milk" class="none">milk</a>` (page nahi ho toh class `none`, warna class nahi). `read(name)` title `h1` mein aur text `#page` mein `<p>`; page nahi: `<p>This page does not exist yet.</p>`. `Tea` se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #f7f6f3; } body { max-width: 480px; margin: auto; padding: 16px; color: #222; font-family: Georgia, 'Times New Roman', serif; } nav { display: flex; gap: 4px; border-bottom: 1px solid #c9c4b8; } nav button { padding: 9px 15px; border: 1px solid transparent; border-bottom: 0; background: none; font: 15px system-ui, sans-serif; } nav .on { border-color: #c9c4b8; background: white; margin-bottom: -1px; } h1 { font-weight: 400; font-size: 31px; border-bottom: 1px solid #c9c4b8; padding-bottom: 6px; } main { line-height: 1.6; font-size: 17px; } main a { color: #0a58a8; } main a.none { color: #b3261e; } textarea { box-sizing: border-box; width: 100%; height: 160px; padding: 12px; border: 1px solid #c9c4b8; font: 15px/1.5 ui-monospace, Menlo, monospace; } main button { margin-top: 8px; padding: 10px 18px; border: 0; background: #0a58a8; color: white; font: 15px system-ui, sans-serif; } main li button { padding: 4px 10px; margin-left: 8px; }
}
</style>
<nav><button id="read" class="on">Read</button><button id="edit">Edit</button><button id="history">History</button></nav><h1></h1><main id="page"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const pages = {
  Tea: [
    'Tea is a [[Drink|drink]] made with water and leaves. In India it is often drunk with [[Milk|milk]].',
  ],
  Drink: [
    'A drink is something to drink. The most popular one is [[Tea|tea]].',
  ],
};
let now = 'Tea';

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const pages = {
  Tea: [
    'Tea is a [[Drink|drink]] made with water and leaves. In India it is often drunk with [[Milk|milk]].',
  ],
  Drink: [
    'A drink is something to drink. The most popular one is [[Tea|tea]].',
  ],
};
let now = 'Tea';

function html(text) {
  const safe = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return safe.replace(
    /\\[\\[([^\\]|]+)(?:\\|([^\\]]+))?\\]\\]/g,
    (_, page, word) =>
      \`<a href="#\${page}"\${pages[page] ? '' : ' class="none"'}>\${word ?? page}</a>\`,
  );
}
function read(name) {
  now = name;
  $('h1').textContent = name;
  $('#page').innerHTML =
    \`<p>\${pages[name] ? html(pages[name].at(-1)) : 'This page does not exist yet.'}</p>\`;
  mark('read');
}
function mark(id) {
  for (const b of document.querySelectorAll('nav button'))
    b.classList.toggle('on', b.id === id);
}
read('Tea');`, test: `return jsx({"do":[["x","[see('h1'), see('#page p'), see('#page a'), see('#page .none')]"],["x","(() => { read('Milk'); const a = see('#page p'); read('Tea'); return a; })()"]]},["[\\"Tea\\", \\"Tea is a drink made with water and leaves. In India it is often drunk with milk.\\", [\\"drink\\", \\"milk\\"], \\"milk\\"]","\\"This page does not exist yet.\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Links: a click on an `a` in `#page` shows this page (`preventDefault`). `#read` shows the page, `#edit` a `<textarea>` with the last version (or empty) and a button `Save`; saving adds a version (only if something changed) and shows the page.', hi: '**Step 2.** Links: `#page` ke `a` par click wo page dikhaye (`preventDefault`). `#read` page, `#edit` aakhri version (ya khaali) wala `<textarea>` aur button `Save`; save version jode (sirf badla ho toh) aur page dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #f7f6f3; } body { max-width: 480px; margin: auto; padding: 16px; color: #222; font-family: Georgia, 'Times New Roman', serif; } nav { display: flex; gap: 4px; border-bottom: 1px solid #c9c4b8; } nav button { padding: 9px 15px; border: 1px solid transparent; border-bottom: 0; background: none; font: 15px system-ui, sans-serif; } nav .on { border-color: #c9c4b8; background: white; margin-bottom: -1px; } h1 { font-weight: 400; font-size: 31px; border-bottom: 1px solid #c9c4b8; padding-bottom: 6px; } main { line-height: 1.6; font-size: 17px; } main a { color: #0a58a8; } main a.none { color: #b3261e; } textarea { box-sizing: border-box; width: 100%; height: 160px; padding: 12px; border: 1px solid #c9c4b8; font: 15px/1.5 ui-monospace, Menlo, monospace; } main button { margin-top: 8px; padding: 10px 18px; border: 0; background: #0a58a8; color: white; font: 15px system-ui, sans-serif; } main li button { padding: 4px 10px; margin-left: 8px; }
}
</style>
<nav><button id="read" class="on">Read</button><button id="edit">Edit</button><button id="history">History</button></nav><h1></h1><main id="page"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const pages = {
  Tea: [
    'Tea is a [[Drink|drink]] made with water and leaves. In India it is often drunk with [[Milk|milk]].',
  ],
  Drink: [
    'A drink is something to drink. The most popular one is [[Tea|tea]].',
  ],
};
let now = 'Tea';

function html(text) {
  const safe = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return safe.replace(
    /\\[\\[([^\\]|]+)(?:\\|([^\\]]+))?\\]\\]/g,
    (_, page, word) =>
      \`<a href="#\${page}"\${pages[page] ? '' : ' class="none"'}>\${word ?? page}</a>\`,
  );
}
function read(name) {
  now = name;
  $('h1').textContent = name;
  $('#page').innerHTML =
    \`<p>\${pages[name] ? html(pages[name].at(-1)) : 'This page does not exist yet.'}</p>\`;
  mark('read');
}
function mark(id) {
  for (const b of document.querySelectorAll('nav button'))
    b.classList.toggle('on', b.id === id);
}
read('Tea');

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const pages = {
  Tea: [
    'Tea is a [[Drink|drink]] made with water and leaves. In India it is often drunk with [[Milk|milk]].',
  ],
  Drink: [
    'A drink is something to drink. The most popular one is [[Tea|tea]].',
  ],
};
let now = 'Tea';

function html(text) {
  const safe = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return safe.replace(
    /\\[\\[([^\\]|]+)(?:\\|([^\\]]+))?\\]\\]/g,
    (_, page, word) =>
      \`<a href="#\${page}"\${pages[page] ? '' : ' class="none"'}>\${word ?? page}</a>\`,
  );
}
function read(name) {
  now = name;
  $('h1').textContent = name;
  $('#page').innerHTML =
    \`<p>\${pages[name] ? html(pages[name].at(-1)) : 'This page does not exist yet.'}</p>\`;
  mark('read');
}
function mark(id) {
  for (const b of document.querySelectorAll('nav button'))
    b.classList.toggle('on', b.id === id);
}
read('Tea');

$('#page').addEventListener('click', (event) => {
  if (!event.target.matches('a')) return;
  event.preventDefault();
  read(event.target.getAttribute('href').slice(1));
});
$('#read').addEventListener('click', () => read(now));
$('#edit').addEventListener('click', () => {
  mark('edit');
  const field = document.createElement('textarea');
  field.value = pages[now]?.at(-1) ?? '';
  const save = Object.assign(document.createElement('button'), {
    textContent: 'Save',
  });
  save.addEventListener('click', () => {
    if (field.value !== pages[now]?.at(-1))
      (pages[now] ??= []).push(field.value);
    read(now);
  });
  $('#page').replaceChildren(field, save);
});`, test: `return jsx({"do":[["click","#page a:nth-of-type(2)"],["x","[see('h1'), see('#page p')]"],["click","#edit"],["input","textarea","Milk is <white>."],["click","#page button"],["x","[see('#page p'), pages.Milk, see('nav .on')]"],["click","#edit"],["click","#page button"],["x","pages.Milk.length"]]},["[\\"Milk\\", \\"This page does not exist yet.\\"]","[\\"Milk is <white>.\\", [\\"Milk is <white>.\\"], \\"Read\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 3.** `#history` shows the versions, the newest first: `<ol><li>Version 2, 17 signs <button>Restore</button></li>…</ol>`; the newest has no button. `Restore` adds the old text as a **new** version (nothing is ever lost).', hi: '**Step 3.** `#history` versions dikhaye, naya pehle: `<ol><li>Version 2, 17 signs <button>Restore</button></li>…</ol>`; sabse naye par button nahi. `Restore` purana text **naye** version ki tarah jode (kuch kabhi nahi khota).' }, html: `<style data-cs>
@layer base {
  html { background: #f7f6f3; } body { max-width: 480px; margin: auto; padding: 16px; color: #222; font-family: Georgia, 'Times New Roman', serif; } nav { display: flex; gap: 4px; border-bottom: 1px solid #c9c4b8; } nav button { padding: 9px 15px; border: 1px solid transparent; border-bottom: 0; background: none; font: 15px system-ui, sans-serif; } nav .on { border-color: #c9c4b8; background: white; margin-bottom: -1px; } h1 { font-weight: 400; font-size: 31px; border-bottom: 1px solid #c9c4b8; padding-bottom: 6px; } main { line-height: 1.6; font-size: 17px; } main a { color: #0a58a8; } main a.none { color: #b3261e; } textarea { box-sizing: border-box; width: 100%; height: 160px; padding: 12px; border: 1px solid #c9c4b8; font: 15px/1.5 ui-monospace, Menlo, monospace; } main button { margin-top: 8px; padding: 10px 18px; border: 0; background: #0a58a8; color: white; font: 15px system-ui, sans-serif; } main li button { padding: 4px 10px; margin-left: 8px; }
}
</style>
<nav><button id="read" class="on">Read</button><button id="edit">Edit</button><button id="history">History</button></nav><h1></h1><main id="page"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const pages = {
  Tea: [
    'Tea is a [[Drink|drink]] made with water and leaves. In India it is often drunk with [[Milk|milk]].',
  ],
  Drink: [
    'A drink is something to drink. The most popular one is [[Tea|tea]].',
  ],
};
let now = 'Tea';

function html(text) {
  const safe = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return safe.replace(
    /\\[\\[([^\\]|]+)(?:\\|([^\\]]+))?\\]\\]/g,
    (_, page, word) =>
      \`<a href="#\${page}"\${pages[page] ? '' : ' class="none"'}>\${word ?? page}</a>\`,
  );
}
function read(name) {
  now = name;
  $('h1').textContent = name;
  $('#page').innerHTML =
    \`<p>\${pages[name] ? html(pages[name].at(-1)) : 'This page does not exist yet.'}</p>\`;
  mark('read');
}
function mark(id) {
  for (const b of document.querySelectorAll('nav button'))
    b.classList.toggle('on', b.id === id);
}
read('Tea');

$('#page').addEventListener('click', (event) => {
  if (!event.target.matches('a')) return;
  event.preventDefault();
  read(event.target.getAttribute('href').slice(1));
});
$('#read').addEventListener('click', () => read(now));
$('#edit').addEventListener('click', () => {
  mark('edit');
  const field = document.createElement('textarea');
  field.value = pages[now]?.at(-1) ?? '';
  const save = Object.assign(document.createElement('button'), {
    textContent: 'Save',
  });
  save.addEventListener('click', () => {
    if (field.value !== pages[now]?.at(-1))
      (pages[now] ??= []).push(field.value);
    read(now);
  });
  $('#page').replaceChildren(field, save);
});

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const pages = {
  Tea: [
    'Tea is a [[Drink|drink]] made with water and leaves. In India it is often drunk with [[Milk|milk]].',
  ],
  Drink: [
    'A drink is something to drink. The most popular one is [[Tea|tea]].',
  ],
};
let now = 'Tea';

function html(text) {
  const safe = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return safe.replace(
    /\\[\\[([^\\]|]+)(?:\\|([^\\]]+))?\\]\\]/g,
    (_, page, word) =>
      \`<a href="#\${page}"\${pages[page] ? '' : ' class="none"'}>\${word ?? page}</a>\`,
  );
}
function read(name) {
  now = name;
  $('h1').textContent = name;
  $('#page').innerHTML =
    \`<p>\${pages[name] ? html(pages[name].at(-1)) : 'This page does not exist yet.'}</p>\`;
  mark('read');
}
function mark(id) {
  for (const b of document.querySelectorAll('nav button'))
    b.classList.toggle('on', b.id === id);
}
read('Tea');

$('#page').addEventListener('click', (event) => {
  if (!event.target.matches('a')) return;
  event.preventDefault();
  read(event.target.getAttribute('href').slice(1));
});
$('#read').addEventListener('click', () => read(now));
$('#edit').addEventListener('click', () => {
  mark('edit');
  const field = document.createElement('textarea');
  field.value = pages[now]?.at(-1) ?? '';
  const save = Object.assign(document.createElement('button'), {
    textContent: 'Save',
  });
  save.addEventListener('click', () => {
    if (field.value !== pages[now]?.at(-1))
      (pages[now] ??= []).push(field.value);
    read(now);
  });
  $('#page').replaceChildren(field, save);
});

$('#history').addEventListener('click', () => {
  mark('history');
  const list = document.createElement('ol');
  (pages[now] ?? []).forEach((text, i, all) => {
    const li = Object.assign(document.createElement('li'), {
      textContent: \`Version \${i + 1}, \${text.length} signs\`,
    });
    if (i < all.length - 1) {
      const b = Object.assign(document.createElement('button'), {
        textContent: 'Restore',
      });
      b.addEventListener('click', () => {
        pages[now].push(text);
        read(now);
      });
      li.append(' ', b);
    }
    list.prepend(li);
  });
  $('#page').replaceChildren(list);
});`, test: `return jsx({"do":[["x","(() => { pages.Drink.push('Bad text'); read('Drink'); return true; })()"],["click","#history"],["x","see('#page li')"],["click","#page li:nth-child(2) button"],["x","[see('#page a'), pages.Drink.length, pages.Drink[2] === pages.Drink[0]]"]]},["true","[\\"Version 2, 8 signs\\", \\"Version 1, 67 signs Restore\\"]","[\\"tea\\", 3, true]"]);` } },
  ],
};
