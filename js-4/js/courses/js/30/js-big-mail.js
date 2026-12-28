export default {
  id: 'js-big-mail',
  title: { en: 'E-mail (like Gmail)', hi: 'E-mail (Gmail jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`mailSearch\`. \`from:asha tea is:unread -milk\` → \`{ from: 'asha', is: ['unread'], words: ['tea'], not: ['milk'] }\` (missing parts: \`''\` and empty lists).

- \`mailSearch('from:asha tea is:unread -milk')\` → \`{ from: "asha", is: ["unread"], words: ["tea"], not: ["milk"] }\`
- \`mailSearch('is:unread is:star')\` → \`{ from: "", is: ["unread", "star"], words: [], not: [] }\``, hi: `Function \`mailSearch\` likho. \`from:asha tea is:unread -milk\` → \`{ from: 'asha', is: ['unread'], words: ['tea'], not: ['milk'] }\` (missing: \`''\` aur khaali lists).

- \`mailSearch('from:asha tea is:unread -milk')\` → \`{ from: "asha", is: ["unread"], words: ["tea"], not: ["milk"] }\`
- \`mailSearch('is:unread is:star')\` → \`{ from: "", is: ["unread", "star"], words: [], not: [] }\`` }, starter: `function mailSearch(text) {
  
}`, solution: `function mailSearch(text) {
  const out = { from: '', is: [], words: [], not: [] };
  for (const w of text.split(/\\s+/).filter(Boolean)) {
    if (w.startsWith('from:')) out.from = w.slice(5);
    else if (w.startsWith('is:')) out.is.push(w.slice(3));
    else if (w.startsWith('-') && w.length > 1) out.not.push(w.slice(1));
    else out.words.push(w);
  }
  return out;
}`, test: `return jsx({"f":"mailSearch","args":["'from:asha tea is:unread -milk'","'is:unread is:star'","''"]},[["{ from: \\"asha\\", is: [\\"unread\\"], words: [\\"tea\\"], not: [\\"milk\\"] }","{ from: \\"asha\\", is: [\\"unread\\"], not: [\\"milk\\"], words: [\\"tea\\"] }"],["{ from: \\"\\", is: [\\"unread\\", \\"star\\"], words: [], not: [] }","{ from: \\"\\", is: [\\"unread\\", \\"star\\"], not: [], words: [] }"],["{ from: \\"\\", is: [], words: [], not: [] }","{ from: \\"\\", is: [], not: [], words: [] }"]]);` } },
    { exercise: { task: { en: `Write the function \`threadsOf\`. Mails with the same subject belong together, whatever stands in front (\`Re:\`, \`Fwd:\`, also several times, any case). \`mails\` = \`[{ by, subject }]\` → \`[{ subject, by: ['Asha', 'Dev'], n }]\`: names without doubles, the order of the first mails.

- \`threadsOf([])\` → \`[]\``, hi: `Function \`threadsOf\` likho. Same subject wali mails saath, aage kuch bhi ho (\`Re:\`, \`Fwd:\`, kai baar bhi, koi bhi case). \`mails\` = \`[{ by, subject }]\` → \`[{ subject, by: ['Asha', 'Dev'], n }]\`: naam bina double, pehli mail ke order mein.

- \`threadsOf([])\` → \`[]\`` }, starter: `function threadsOf(mails) {
  
}`, solution: `function threadsOf(mails) {
  const all = new Map();
  for (const { by, subject } of mails) {
    const key = subject.replace(/^((re|fwd):\\s*)+/i, '');
    const t = all.get(key) ?? { subject: key, by: [], n: 0 };
    t.n++;
    if (!t.by.includes(by)) t.by.push(by);
    all.set(key, t);
  }
  return [...all.values()];
}`, test: `return jsx({"f":"threadsOf","args":["[{ by: 'Asha', subject: 'Trip' }, { by: 'Dev', subject: 'Re: Trip' }, { by: 'Mia', subject: 'Bill' }, { by: 'Asha', subject: 'RE: Fwd: Trip' }]","[]"]},[["[{ subject: \\"Trip\\", by: [\\"Asha\\", \\"Dev\\"], n: 3 }, { subject: \\"Bill\\", by: [\\"Mia\\"], n: 1 }]","[{ by: [\\"Asha\\", \\"Dev\\"], n: 3, subject: \\"Trip\\" }, { by: [\\"Mia\\"], n: 1, subject: \\"Bill\\" }]"],"[]"]);` } },
    { exercise: { task: { en: `Write the function \`quoteMail\`. For an answer the old text is quoted: each line gets \`> \` in front (lines that already begin with \`>\` only \`>\`), above it \`Asha wrote:\`.

- \`quoteMail('Asha', 'Hi\\nTea?')\` → \`"Asha wrote:\\n> Hi\\n> Tea?"\`
- \`quoteMail('Dev', 'Yes\\n> Tea?')\` → \`"Dev wrote:\\n> Yes\\n>> Tea?"\``, hi: `Function \`quoteMail\` likho. Jawab ke liye purana text quote: har line ke aage \`> \` (jo pehle se \`>\` se shuru unke aage sirf \`>\`), upar \`Asha wrote:\`.

- \`quoteMail('Asha', 'Hi\\nTea?')\` → \`"Asha wrote:\\n> Hi\\n> Tea?"\`
- \`quoteMail('Dev', 'Yes\\n> Tea?')\` → \`"Dev wrote:\\n> Yes\\n>> Tea?"\`` }, starter: `function quoteMail(by, text) {
  
}`, solution: `function quoteMail(by, text) {
  return \`\${by} wrote:\\n\${text
    .split('\\n')
    .map((l) => (l.startsWith('>') ? \`>\${l}\` : \`> \${l}\`))
    .join('\\n')}\`;
}`, test: `return jsx({"f":"quoteMail","args":["'Asha', 'Hi\\\\nTea?'","'Dev', 'Yes\\\\n> Tea?'"]},["\\"Asha wrote:\\\\n> Hi\\\\n> Tea?\\"","\\"Dev wrote:\\\\n> Yes\\\\n>> Tea?\\""]);` } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `find(text)` reads the search line: `from:x` (name begins with x), `is:unread`, `is:star`, all other words must be in the subject or name; big and small letters are the same. `render()` shows the hits for `#q`: `<article data-id="1" class="unread"><button aria-pressed="false">★</button><b>Asha</b><span>subject</span><button>✕</button></article>`, also with each `input`.', hi: '**Step 1.** `find(text)` search line padhe: `from:x` (naam x se shuru), `is:unread`, `is:star`, baaki words subject ya naam mein; case ek jaisa. `render()` `#q` ke hits dikhaye: `<article data-id="1" class="unread"><button aria-pressed="false">★</button><b>Asha</b><span>subject</span><button>✕</button></article>`, har `input` par bhi.' }, html: `<style data-cs>
@layer base {
  html { background: #f4f6fb; } body { max-width: 460px; margin: auto; padding: 14px; color: #1f2430; font-family: system-ui, sans-serif; } #q { box-sizing: border-box; width: 100%; padding: 13px 18px; border: 0; border-radius: 99px; background: white; font: inherit; } #list { margin-top: 12px; border-radius: 16px; background: white; overflow: hidden; } article { display: grid; grid-template-columns: 26px 1fr auto; gap: 2px 8px; align-items: center; padding: 12px 14px; border-bottom: 1px solid #e8ebf3; color: #59627a; } article.unread { color: #10131c; font-weight: 700; } article span { grid-column: 2; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; } article button { grid-row: 1 / 3; border: 0; background: none; font-size: 19px; color: #aab1c4; } article button:last-child { grid-column: 3; } article [aria-pressed="true"] { color: #e8a300; } #toast { position: sticky; bottom: 10px; display: flex; justify-content: space-between; margin-top: 14px; padding: 13px 18px; border-radius: 12px; background: #1f2430; color: white; } #toast[hidden] { display: none; } #toast button { border: 0; background: none; color: #8ec5ff; font: inherit; font-weight: 700; }
}
</style>
<input id="q" type="search" placeholder="Search mail (is:unread, from:asha)"><div id="list"></div><div id="toast" hidden><span></span><button>Undo</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);
let mails = [
  {
    id: 1,
    by: 'Asha',
    subject: 'Trip to the hills',
    unread: true,
    star: false,
  },
  {
    id: 2,
    by: 'Library',
    subject: 'Your book is due',
    unread: false,
    star: true,
  },
  {
    id: 3,
    by: 'Dev',
    subject: 'Photos of the trip',
    unread: true,
    star: false,
  },
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let mails = [
  {
    id: 1,
    by: 'Asha',
    subject: 'Trip to the hills',
    unread: true,
    star: false,
  },
  {
    id: 2,
    by: 'Library',
    subject: 'Your book is due',
    unread: false,
    star: true,
  },
  {
    id: 3,
    by: 'Dev',
    subject: 'Photos of the trip',
    unread: true,
    star: false,
  },
];

function find(text) {
  const parts = text.toLowerCase().split(/\\s+/).filter(Boolean);
  return mails.filter((m) =>
    parts.every((p) => {
      if (p.startsWith('from:'))
        return m.by.toLowerCase().startsWith(p.slice(5));
      if (p === 'is:unread') return m.unread;
      if (p === 'is:star') return m.star;
      return \`\${m.by} \${m.subject}\`.toLowerCase().includes(p);
    }),
  );
}
function render() {
  $('#list').innerHTML = find($('#q').value)
    .map(
      (m) =>
        \`<article data-id="\${m.id}" class="\${m.unread ? 'unread' : ''}"><button aria-pressed="\${m.star}">★</button><b>\${m.by}</b><span>\${m.subject}</span><button>✕</button></article>\`,
    )
    .join('');
}
$('#q').addEventListener('input', render);
render();`, test: `return jsx({"do":[["x","[see('#list b'), see('.unread b')]"],["input","#q","trip is:unread from:d"],["see","#list b"],["x","[find('is:star').length, find('TRIP').length, find('from:lib trip').length]"]]},["[[\\"Asha\\", \\"Library\\", \\"Dev\\"], [\\"Asha\\", \\"Dev\\"]]","\\"Dev\\"","[1, 2, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** `★` switches the star. A click on the rest of the row reads the mail (no longer `unread`); a second click changes nothing.', hi: '**Step 2.** `★` star palte. Baaki row par click mail padhe (`unread` nahi); doosra click kuch na badle.' }, html: `<style data-cs>
@layer base {
  html { background: #f4f6fb; } body { max-width: 460px; margin: auto; padding: 14px; color: #1f2430; font-family: system-ui, sans-serif; } #q { box-sizing: border-box; width: 100%; padding: 13px 18px; border: 0; border-radius: 99px; background: white; font: inherit; } #list { margin-top: 12px; border-radius: 16px; background: white; overflow: hidden; } article { display: grid; grid-template-columns: 26px 1fr auto; gap: 2px 8px; align-items: center; padding: 12px 14px; border-bottom: 1px solid #e8ebf3; color: #59627a; } article.unread { color: #10131c; font-weight: 700; } article span { grid-column: 2; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; } article button { grid-row: 1 / 3; border: 0; background: none; font-size: 19px; color: #aab1c4; } article button:last-child { grid-column: 3; } article [aria-pressed="true"] { color: #e8a300; } #toast { position: sticky; bottom: 10px; display: flex; justify-content: space-between; margin-top: 14px; padding: 13px 18px; border-radius: 12px; background: #1f2430; color: white; } #toast[hidden] { display: none; } #toast button { border: 0; background: none; color: #8ec5ff; font: inherit; font-weight: 700; }
}
</style>
<input id="q" type="search" placeholder="Search mail (is:unread, from:asha)"><div id="list"></div><div id="toast" hidden><span></span><button>Undo</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);
let mails = [
  {
    id: 1,
    by: 'Asha',
    subject: 'Trip to the hills',
    unread: true,
    star: false,
  },
  {
    id: 2,
    by: 'Library',
    subject: 'Your book is due',
    unread: false,
    star: true,
  },
  {
    id: 3,
    by: 'Dev',
    subject: 'Photos of the trip',
    unread: true,
    star: false,
  },
];

function find(text) {
  const parts = text.toLowerCase().split(/\\s+/).filter(Boolean);
  return mails.filter((m) =>
    parts.every((p) => {
      if (p.startsWith('from:'))
        return m.by.toLowerCase().startsWith(p.slice(5));
      if (p === 'is:unread') return m.unread;
      if (p === 'is:star') return m.star;
      return \`\${m.by} \${m.subject}\`.toLowerCase().includes(p);
    }),
  );
}
function render() {
  $('#list').innerHTML = find($('#q').value)
    .map(
      (m) =>
        \`<article data-id="\${m.id}" class="\${m.unread ? 'unread' : ''}"><button aria-pressed="\${m.star}">★</button><b>\${m.by}</b><span>\${m.subject}</span><button>✕</button></article>\`,
    )
    .join('');
}
$('#q').addEventListener('input', render);
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let mails = [
  {
    id: 1,
    by: 'Asha',
    subject: 'Trip to the hills',
    unread: true,
    star: false,
  },
  {
    id: 2,
    by: 'Library',
    subject: 'Your book is due',
    unread: false,
    star: true,
  },
  {
    id: 3,
    by: 'Dev',
    subject: 'Photos of the trip',
    unread: true,
    star: false,
  },
];

function find(text) {
  const parts = text.toLowerCase().split(/\\s+/).filter(Boolean);
  return mails.filter((m) =>
    parts.every((p) => {
      if (p.startsWith('from:'))
        return m.by.toLowerCase().startsWith(p.slice(5));
      if (p === 'is:unread') return m.unread;
      if (p === 'is:star') return m.star;
      return \`\${m.by} \${m.subject}\`.toLowerCase().includes(p);
    }),
  );
}
function render() {
  $('#list').innerHTML = find($('#q').value)
    .map(
      (m) =>
        \`<article data-id="\${m.id}" class="\${m.unread ? 'unread' : ''}"><button aria-pressed="\${m.star}">★</button><b>\${m.by}</b><span>\${m.subject}</span><button>✕</button></article>\`,
    )
    .join('');
}
$('#q').addEventListener('input', render);
render();

$('#list').addEventListener('click', (event) => {
  const m = mails.find(
    (x) => x.id === Number(event.target.closest('article')?.dataset.id),
  );
  if (!m) return;
  if (event.target.textContent === '✕') return remove(m);
  if (event.target.textContent === '★') m.star = !m.star;
  else m.unread = false;
  render();
});
let remove = () => {};`, test: `return jsx({"do":[["click","[data-id=\\"1\\"] button:first-child"],["x","[mails[0].star, mails[0].unread, document.querySelectorAll('[aria-pressed=\\"true\\"]').length]"],["click","[data-id=\\"1\\"] span"],["click","[data-id=\\"1\\"] span"],["x","[mails[0].unread, see('.unread b')]"]]},["[true, true, 2]","[false, \\"Dev\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `✕` calls `remove(mail)` (a variable from step 2: give it a function): the mail disappears at once, `#toast` shows `Deleted: Trip to the hills`. It is only really gone after 400 ms; until then `Undo` brings it back to its old place. This is also how "Undo send" works: the server just waits.', hi: '**Step 3.** `✕` `remove(mail)` bulaye (step 2 ka variable: function do): mail turant gayab, `#toast` `Deleted: Trip to the hills`. Asal mein 400 ms baad jaaye; tab tak `Undo` purani jagah wapas laaye. "Undo send" bhi aise hi: server bas ruk jaata hai.' }, html: `<style data-cs>
@layer base {
  html { background: #f4f6fb; } body { max-width: 460px; margin: auto; padding: 14px; color: #1f2430; font-family: system-ui, sans-serif; } #q { box-sizing: border-box; width: 100%; padding: 13px 18px; border: 0; border-radius: 99px; background: white; font: inherit; } #list { margin-top: 12px; border-radius: 16px; background: white; overflow: hidden; } article { display: grid; grid-template-columns: 26px 1fr auto; gap: 2px 8px; align-items: center; padding: 12px 14px; border-bottom: 1px solid #e8ebf3; color: #59627a; } article.unread { color: #10131c; font-weight: 700; } article span { grid-column: 2; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; } article button { grid-row: 1 / 3; border: 0; background: none; font-size: 19px; color: #aab1c4; } article button:last-child { grid-column: 3; } article [aria-pressed="true"] { color: #e8a300; } #toast { position: sticky; bottom: 10px; display: flex; justify-content: space-between; margin-top: 14px; padding: 13px 18px; border-radius: 12px; background: #1f2430; color: white; } #toast[hidden] { display: none; } #toast button { border: 0; background: none; color: #8ec5ff; font: inherit; font-weight: 700; }
}
</style>
<input id="q" type="search" placeholder="Search mail (is:unread, from:asha)"><div id="list"></div><div id="toast" hidden><span></span><button>Undo</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);
let mails = [
  {
    id: 1,
    by: 'Asha',
    subject: 'Trip to the hills',
    unread: true,
    star: false,
  },
  {
    id: 2,
    by: 'Library',
    subject: 'Your book is due',
    unread: false,
    star: true,
  },
  {
    id: 3,
    by: 'Dev',
    subject: 'Photos of the trip',
    unread: true,
    star: false,
  },
];

function find(text) {
  const parts = text.toLowerCase().split(/\\s+/).filter(Boolean);
  return mails.filter((m) =>
    parts.every((p) => {
      if (p.startsWith('from:'))
        return m.by.toLowerCase().startsWith(p.slice(5));
      if (p === 'is:unread') return m.unread;
      if (p === 'is:star') return m.star;
      return \`\${m.by} \${m.subject}\`.toLowerCase().includes(p);
    }),
  );
}
function render() {
  $('#list').innerHTML = find($('#q').value)
    .map(
      (m) =>
        \`<article data-id="\${m.id}" class="\${m.unread ? 'unread' : ''}"><button aria-pressed="\${m.star}">★</button><b>\${m.by}</b><span>\${m.subject}</span><button>✕</button></article>\`,
    )
    .join('');
}
$('#q').addEventListener('input', render);
render();

$('#list').addEventListener('click', (event) => {
  const m = mails.find(
    (x) => x.id === Number(event.target.closest('article')?.dataset.id),
  );
  if (!m) return;
  if (event.target.textContent === '✕') return remove(m);
  if (event.target.textContent === '★') m.star = !m.star;
  else m.unread = false;
  render();
});
let remove = () => {};

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let mails = [
  {
    id: 1,
    by: 'Asha',
    subject: 'Trip to the hills',
    unread: true,
    star: false,
  },
  {
    id: 2,
    by: 'Library',
    subject: 'Your book is due',
    unread: false,
    star: true,
  },
  {
    id: 3,
    by: 'Dev',
    subject: 'Photos of the trip',
    unread: true,
    star: false,
  },
];

function find(text) {
  const parts = text.toLowerCase().split(/\\s+/).filter(Boolean);
  return mails.filter((m) =>
    parts.every((p) => {
      if (p.startsWith('from:'))
        return m.by.toLowerCase().startsWith(p.slice(5));
      if (p === 'is:unread') return m.unread;
      if (p === 'is:star') return m.star;
      return \`\${m.by} \${m.subject}\`.toLowerCase().includes(p);
    }),
  );
}
function render() {
  $('#list').innerHTML = find($('#q').value)
    .map(
      (m) =>
        \`<article data-id="\${m.id}" class="\${m.unread ? 'unread' : ''}"><button aria-pressed="\${m.star}">★</button><b>\${m.by}</b><span>\${m.subject}</span><button>✕</button></article>\`,
    )
    .join('');
}
$('#q').addEventListener('input', render);
render();

$('#list').addEventListener('click', (event) => {
  const m = mails.find(
    (x) => x.id === Number(event.target.closest('article')?.dataset.id),
  );
  if (!m) return;
  if (event.target.textContent === '✕') return remove(m);
  if (event.target.textContent === '★') m.star = !m.star;
  else m.unread = false;
  render();
});
let remove = () => {};

let last = null;
remove = (m) => {
  const at = mails.indexOf(m);
  mails = mails.filter((x) => x !== m);
  clearTimeout(last?.timer);
  last = {
    m,
    at,
    timer: setTimeout(() => {
      last = null;
      $('#toast').hidden = true;
    }, 400),
  };
  $('#toast span').textContent = \`Deleted: \${m.subject}\`;
  $('#toast').hidden = false;
  render();
};
$('#toast button').addEventListener('click', () => {
  if (!last) return;
  clearTimeout(last.timer);
  mails.splice(last.at, 0, last.m);
  last = null;
  $('#toast').hidden = true;
  render();
});`, test: `return jsx({"do":[["click","[data-id=\\"2\\"] button:last-child"],["x","[see('#list b'), see('#toast span'), document.querySelector('#toast').hidden]"],["click","#toast button"],["x","[see('#list b'), document.querySelector('#toast').hidden]"],["click","[data-id=\\"3\\"] button:last-child"],["wait","500"],["x","[see('#list b'), document.querySelector('#toast').hidden]"]]},["[[\\"Asha\\", \\"Dev\\"], \\"Deleted: Your book is due\\", false]","[[\\"Asha\\", \\"Library\\", \\"Dev\\"], true]","[[\\"Asha\\", \\"Library\\"], true]"]);` } },
  ],
};
