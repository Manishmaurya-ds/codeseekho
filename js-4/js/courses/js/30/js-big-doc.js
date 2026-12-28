export default {
  id: 'js-big-doc',
  title: { en: 'Documents (like Google Docs, Notion)', hi: 'Documents (Google Docs, Notion jaisa)' },
  blocks: [
    { en: 'Two people type into the same text at the same time. If the server simply took the last version, the words of the other would be lost. The solution: send only the **operations** ("insert `x` at 5") and shift them against each other. This idea is called *operational transformation*; the newer relatives are called *CRDT*.', hi: 'Do log ek hi text mein ek saath likhte hain. Server bas aakhri version le toh doosre ke words kho jaayein. Hal: sirf **operations** bhejo ("insert `x` at 5") aur ek doosre ke hisaab se khiskao. Is idea ka naam *operational transformation*; naye rishtedaar *CRDT*.' },
    { exercise: { task: { en: `Write the function \`applyOp\`. An operation is \`{ at, del, ins }\`: at place \`at\` delete \`del\` signs and insert \`ins\`. Give the new text.

- \`applyOp('Hello world', { at: 6, del: 5, ins: 'Mia' })\` → \`"Hello Mia"\`
- \`applyOp('ab', { at: 1, del: 0, ins: 'X' })\` → \`"aXb"\``, hi: `Function \`applyOp\` likho. Operation \`{ at, del, ins }\`: jagah \`at\` par \`del\` signs hatao aur \`ins\` daalo. Naya text do.

- \`applyOp('Hello world', { at: 6, del: 5, ins: 'Mia' })\` → \`"Hello Mia"\`
- \`applyOp('ab', { at: 1, del: 0, ins: 'X' })\` → \`"aXb"\`` }, starter: `function applyOp(text, op) {
  
}`, solution: `function applyOp(text, op) {
  return text.slice(0, op.at) + op.ins + text.slice(op.at + op.del);
}`, test: `return jsx({"f":"applyOp","args":["'Hello world', { at: 6, del: 5, ins: 'Mia' }","'ab', { at: 1, del: 0, ins: 'X' }"]},["\\"Hello Mia\\"","\\"aXb\\""]);` } },
    { exercise: { task: { en: `Write the function \`shiftOp\`. My operation \`mine\` was made without knowing \`theirs\`, which came first at the server. Only insertions (\`{ at, ins }\`): if theirs stands before mine or at the same place, mine moves by the length of theirs.

- \`shiftOp({ at: 5, ins: 'A' }, { at: 2, ins: 'xyz' })\` → \`{ at: 8, ins: "A" }\`
- \`shiftOp({ at: 2, ins: 'A' }, { at: 5, ins: 'xyz' })\` → \`{ at: 2, ins: "A" }\``, hi: `Function \`shiftOp\` likho. Mera operation \`mine\` \`theirs\` jaane bina bana, jo server par pehle aaya. Sirf insertions (\`{ at, ins }\`): unka mere se pehle ya same jagah ho toh mera unki length se khiske.

- \`shiftOp({ at: 5, ins: 'A' }, { at: 2, ins: 'xyz' })\` → \`{ at: 8, ins: "A" }\`
- \`shiftOp({ at: 2, ins: 'A' }, { at: 5, ins: 'xyz' })\` → \`{ at: 2, ins: "A" }\`` }, starter: `function shiftOp(mine, theirs) {
  
}`, solution: `function shiftOp(mine, theirs) {
  return theirs.at <= mine.at
    ? { ...mine, at: mine.at + theirs.ins.length }
    : mine;
}`, test: `return jsx({"f":"shiftOp","args":["{ at: 5, ins: 'A' }, { at: 2, ins: 'xyz' }","{ at: 2, ins: 'A' }, { at: 5, ins: 'xyz' }","{ at: 3, ins: 'A' }, { at: 3, ins: 'B' }"]},["{ at: 8, ins: \\"A\\" }","{ at: 2, ins: \\"A\\" }","{ at: 4, ins: \\"A\\" }"]);` } },
    { exercise: { task: { en: `Write the function \`diffOp\`. From the old and the new text find the smallest single operation \`{ at, del, ins }\` (same beginning, same end). No difference: \`{ at: length, del: 0, ins: '' }\`.

- \`diffOp('Hello world', 'Hello big world')\` → \`{ at: 6, del: 0, ins: "big " }\`
- \`diffOp('abcabc', 'abc')\` → \`{ at: 3, del: 3, ins: "" }\``, hi: `Function \`diffOp\` likho. Purane aur naye text se sabse chhota ek operation \`{ at, del, ins }\` (same shuruaat, same ant). Farq nahi: \`{ at: length, del: 0, ins: '' }\`.

- \`diffOp('Hello world', 'Hello big world')\` → \`{ at: 6, del: 0, ins: "big " }\`
- \`diffOp('abcabc', 'abc')\` → \`{ at: 3, del: 3, ins: "" }\`` }, starter: `function diffOp(a, b) {
  
}`, solution: `function diffOp(a, b) {
  let s = 0;
  while (s < a.length && s < b.length && a[s] === b[s]) s++;
  let e = 0;
  while (
    e < a.length - s &&
    e < b.length - s &&
    a[a.length - 1 - e] === b[b.length - 1 - e]
  )
    e++;
  return { at: s, del: a.length - s - e, ins: b.slice(s, b.length - e) };
}`, test: `return jsx({"f":"diffOp","args":["'Hello world', 'Hello big world'","'abcabc', 'abc'","'same', 'same'","'cat', 'cut'"]},["{ at: 6, del: 0, ins: \\"big \\" }","{ at: 3, del: 3, ins: \\"\\" }","{ at: 4, del: 0, ins: \\"\\" }","{ at: 1, del: 1, ins: \\"u\\" }"]);` } },
    { exercise: { task: { en: `Write the function \`outline\`. The table of contents: \`blocks\` = \`[{ type, text }]\` (\`h1\`, \`h2\`, \`h3\` or \`p\`) → lines with numbers \`1 Start\`, \`1.1 Why\`, \`2 End\`.

- \`outline([{ type: 'p', text: 'x' }])\` → \`[]\``, hi: `Function \`outline\` likho. Contents: \`blocks\` = \`[{ type, text }]\` (\`h1\`, \`h2\`, \`h3\` ya \`p\`) → numbers wali lines \`1 Start\`, \`1.1 Why\`, \`2 End\`.

- \`outline([{ type: 'p', text: 'x' }])\` → \`[]\`` }, starter: `function outline(blocks) {
  
}`, solution: `function outline(blocks) {
  const n = [0, 0, 0];
  const out = [];
  for (const { type, text } of blocks) {
    if (type[0] !== 'h') continue;
    const level = Number(type[1]);
    n[level - 1]++;
    n.fill(0, level);
    out.push(\`\${n.slice(0, level).join('.')} \${text}\`);
  }
  return out;
}`, test: `return jsx({"f":"outline","args":["[{ type: 'h1', text: 'Start' }, { type: 'h2', text: 'Why' }, { type: 'p', text: 'x' }, { type: 'h2', text: 'How' }, { type: 'h1', text: 'End' }, { type: 'h2', text: 'Thanks' }]","[{ type: 'p', text: 'x' }]"]},["[\\"1 Start\\", \\"1.1 Why\\", \\"1.2 How\\", \\"2 End\\", \\"2.1 Thanks\\"]","[]"]);` } },
    { result: 6 },
    { exercise: { task: { en: '**Step 1.** `block(tag, text)` makes an editable block: `<p contenteditable="plaintext-only" data-hint="Write, or type # - >">text</p>`. `read()` gives the page as `[{ tag, text }]` (small letters), `show(list)` builds it from such a list. Start with an `h2` `My page` and an empty `p`.', hi: '**Step 1.** `block(tag, text)` editable block banaye: `<p contenteditable="plaintext-only" data-hint="Write, or type # - >">text</p>`. `read()` page ko `[{ tag, text }]` de (chhote letters), `show(list)` aisi list se banaye. `h2` `My page` aur khaali `p` se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #e9e7e2; } body { max-width: 460px; margin: auto; padding: 14px; font-family: system-ui, sans-serif; color: #22201c; } #page { min-height: 300px; padding: 26px 22px; border-radius: 4px; background: white; box-shadow: 0 2px 14px #0002; } #page > * { position: relative; margin: 0 0 6px; padding: 5px 6px; border-radius: 6px; outline: 0; min-height: 1.4em; line-height: 1.5; } #page > *:focus { background: #f5f3ee; } #page > *:empty::before { content: attr(data-hint); color: #a8a296; } #page h2 { font-size: 26px; line-height: 1.25; } #page li { margin-left: 22px; } #page blockquote { border-left: 4px solid #22201c; padding-left: 14px; font-style: italic; } #info { color: #77726a; }
}
</style>
<article id="page"></article><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const TAGS = { p: 'p', '# ': 'h2', '- ': 'li', '> ': 'blockquote' };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const TAGS = { p: 'p', '# ': 'h2', '- ': 'li', '> ': 'blockquote' };

function block(tag, text) {
  const e = document.createElement(tag);
  e.setAttribute('contenteditable', 'plaintext-only');
  e.dataset.hint = 'Write, or type # - >';
  e.textContent = text;
  return e;
}
const read = () =>
  [...$('#page').children].map((e) => ({
    tag: e.tagName.toLowerCase(),
    text: e.textContent,
  }));
const show = (list) =>
  $('#page').replaceChildren(
    ...list.map(({ tag, text }) => block(tag, text)),
  );
show([
  { tag: 'h2', text: 'My page' },
  { tag: 'p', text: '' },
]);`, test: `return jsx({"do":[["x","[read(), document.querySelector('#page p').dataset.hint, document.querySelector('#page h2').getAttribute('contenteditable')]"],["x","(() => { show([{ tag: 'li', text: 'a <b>' }]); return read(); })()"]]},["[[{ tag: \\"h2\\", text: \\"My page\\" }, { tag: \\"p\\", text: \\"\\" }], \\"Write, or type # - >\\", \\"plaintext-only\\"]","[{ tag: \\"li\\", text: \\"a <b>\\" }]"]);` } },
    { exercise: { task: { en: '**Step 2.** **Shortcuts.** With `input` a `p` whose text begins with `# `, `- ` or `> ` becomes an `h2`, `li` or `blockquote` without these signs, and the focus stays in it. `Enter` puts a new block behind (after an `li` again an `li`, otherwise `p`) and goes there; `Backspace` in an empty block makes it a `p`, or if it is one already, removes it (not the last one) and goes to the one before.', hi: '**Step 2.** **Shortcuts.** `input` par `# `, `- ` ya `> ` se shuru `p` `h2`, `li` ya `blockquote` bane bina in signs ke, focus usme rahe. `Enter` peeche naya block (`li` ke baad phir `li`, warna `p`) aur wahan jaaye; khaali block mein `Backspace` use `p` banaye, pehle se `p` ho toh hataye (aakhri nahi) aur pichle par jaaye.' }, html: `<style data-cs>
@layer base {
  html { background: #e9e7e2; } body { max-width: 460px; margin: auto; padding: 14px; font-family: system-ui, sans-serif; color: #22201c; } #page { min-height: 300px; padding: 26px 22px; border-radius: 4px; background: white; box-shadow: 0 2px 14px #0002; } #page > * { position: relative; margin: 0 0 6px; padding: 5px 6px; border-radius: 6px; outline: 0; min-height: 1.4em; line-height: 1.5; } #page > *:focus { background: #f5f3ee; } #page > *:empty::before { content: attr(data-hint); color: #a8a296; } #page h2 { font-size: 26px; line-height: 1.25; } #page li { margin-left: 22px; } #page blockquote { border-left: 4px solid #22201c; padding-left: 14px; font-style: italic; } #info { color: #77726a; }
}
</style>
<article id="page"></article><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const TAGS = { p: 'p', '# ': 'h2', '- ': 'li', '> ': 'blockquote' };

function block(tag, text) {
  const e = document.createElement(tag);
  e.setAttribute('contenteditable', 'plaintext-only');
  e.dataset.hint = 'Write, or type # - >';
  e.textContent = text;
  return e;
}
const read = () =>
  [...$('#page').children].map((e) => ({
    tag: e.tagName.toLowerCase(),
    text: e.textContent,
  }));
const show = (list) =>
  $('#page').replaceChildren(
    ...list.map(({ tag, text }) => block(tag, text)),
  );
show([
  { tag: 'h2', text: 'My page' },
  { tag: 'p', text: '' },
]);

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const TAGS = { p: 'p', '# ': 'h2', '- ': 'li', '> ': 'blockquote' };

function block(tag, text) {
  const e = document.createElement(tag);
  e.setAttribute('contenteditable', 'plaintext-only');
  e.dataset.hint = 'Write, or type # - >';
  e.textContent = text;
  return e;
}
const read = () =>
  [...$('#page').children].map((e) => ({
    tag: e.tagName.toLowerCase(),
    text: e.textContent,
  }));
const show = (list) =>
  $('#page').replaceChildren(
    ...list.map(({ tag, text }) => block(tag, text)),
  );
show([
  { tag: 'h2', text: 'My page' },
  { tag: 'p', text: '' },
]);

function swap(e, tag, text) {
  const fresh = block(tag, text);
  e.replaceWith(fresh);
  fresh.focus();
}
$('#page').addEventListener('input', (event) => {
  const e = event.target;
  const sign = e.textContent.slice(0, 2);
  if (e.tagName === 'P' && TAGS[sign])
    swap(e, TAGS[sign], e.textContent.slice(2));
});
$('#page').addEventListener('keydown', (event) => {
  const e = event.target;
  if (event.key === 'Enter') {
    event.preventDefault();
    const fresh = block(e.tagName === 'LI' ? 'li' : 'p', '');
    e.after(fresh);
    fresh.focus();
  }
  if (event.key === 'Backspace' && !e.textContent) {
    event.preventDefault();
    if (e.tagName !== 'P') swap(e, 'p', '');
    else if (e.previousElementSibling) {
      e.previousElementSibling.focus();
      e.remove();
    }
  }
});`, test: `return jsx({"do":[["x","(() => { const p = document.querySelector('#page p'); p.textContent = '- tea'; p.dispatchEvent(new InputEvent('input', { bubbles: true })); return [read(), document.activeElement.tagName]; })()"],["key","#page li","Enter"],["x","[read(), document.activeElement === document.querySelector('#page li:last-child')]"],["key","#page li:last-child","Backspace"],["x","read().map((b) => b.tag)"],["key","#page p","Backspace"],["x","[read().map((b) => b.tag), document.activeElement.textContent]"]]},["[[{ tag: \\"h2\\", text: \\"My page\\" }, { tag: \\"li\\", text: \\"tea\\" }], \\"LI\\"]","[[{ tag: \\"h2\\", text: \\"My page\\" }, { tag: \\"li\\", text: \\"tea\\" }, { tag: \\"li\\", text: \\"\\" }], true]","[\\"h2\\", \\"li\\", \\"p\\"]","[[\\"h2\\", \\"li\\"], \\"tea\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** **Autosave with history.** 100 ms after the last `input`, `versions` (a list) gets the JSON of `read()` if it differs from the last one, and `#info` says `Saved, version 2`. `Ctrl + S` saves at once. `back()` shows the version before (at the first one nothing happens). The first version is stored at the start.', hi: '**Step 3.** **History ke saath autosave.** Aakhri `input` ke 100 ms baad `versions` (list) mein `read()` ka JSON, agar pichle se alag, aur `#info` `Saved, version 2`. `Ctrl + S` turant save. `back()` pichla version dikhaye (pehle par kuch nahi). Pehla version shuru mein store.' }, html: `<style data-cs>
@layer base {
  html { background: #e9e7e2; } body { max-width: 460px; margin: auto; padding: 14px; font-family: system-ui, sans-serif; color: #22201c; } #page { min-height: 300px; padding: 26px 22px; border-radius: 4px; background: white; box-shadow: 0 2px 14px #0002; } #page > * { position: relative; margin: 0 0 6px; padding: 5px 6px; border-radius: 6px; outline: 0; min-height: 1.4em; line-height: 1.5; } #page > *:focus { background: #f5f3ee; } #page > *:empty::before { content: attr(data-hint); color: #a8a296; } #page h2 { font-size: 26px; line-height: 1.25; } #page li { margin-left: 22px; } #page blockquote { border-left: 4px solid #22201c; padding-left: 14px; font-style: italic; } #info { color: #77726a; }
}
</style>
<article id="page"></article><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const TAGS = { p: 'p', '# ': 'h2', '- ': 'li', '> ': 'blockquote' };

function block(tag, text) {
  const e = document.createElement(tag);
  e.setAttribute('contenteditable', 'plaintext-only');
  e.dataset.hint = 'Write, or type # - >';
  e.textContent = text;
  return e;
}
const read = () =>
  [...$('#page').children].map((e) => ({
    tag: e.tagName.toLowerCase(),
    text: e.textContent,
  }));
const show = (list) =>
  $('#page').replaceChildren(
    ...list.map(({ tag, text }) => block(tag, text)),
  );
show([
  { tag: 'h2', text: 'My page' },
  { tag: 'p', text: '' },
]);

function swap(e, tag, text) {
  const fresh = block(tag, text);
  e.replaceWith(fresh);
  fresh.focus();
}
$('#page').addEventListener('input', (event) => {
  const e = event.target;
  const sign = e.textContent.slice(0, 2);
  if (e.tagName === 'P' && TAGS[sign])
    swap(e, TAGS[sign], e.textContent.slice(2));
});
$('#page').addEventListener('keydown', (event) => {
  const e = event.target;
  if (event.key === 'Enter') {
    event.preventDefault();
    const fresh = block(e.tagName === 'LI' ? 'li' : 'p', '');
    e.after(fresh);
    fresh.focus();
  }
  if (event.key === 'Backspace' && !e.textContent) {
    event.preventDefault();
    if (e.tagName !== 'P') swap(e, 'p', '');
    else if (e.previousElementSibling) {
      e.previousElementSibling.focus();
      e.remove();
    }
  }
});

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const TAGS = { p: 'p', '# ': 'h2', '- ': 'li', '> ': 'blockquote' };

function block(tag, text) {
  const e = document.createElement(tag);
  e.setAttribute('contenteditable', 'plaintext-only');
  e.dataset.hint = 'Write, or type # - >';
  e.textContent = text;
  return e;
}
const read = () =>
  [...$('#page').children].map((e) => ({
    tag: e.tagName.toLowerCase(),
    text: e.textContent,
  }));
const show = (list) =>
  $('#page').replaceChildren(
    ...list.map(({ tag, text }) => block(tag, text)),
  );
show([
  { tag: 'h2', text: 'My page' },
  { tag: 'p', text: '' },
]);

function swap(e, tag, text) {
  const fresh = block(tag, text);
  e.replaceWith(fresh);
  fresh.focus();
}
$('#page').addEventListener('input', (event) => {
  const e = event.target;
  const sign = e.textContent.slice(0, 2);
  if (e.tagName === 'P' && TAGS[sign])
    swap(e, TAGS[sign], e.textContent.slice(2));
});
$('#page').addEventListener('keydown', (event) => {
  const e = event.target;
  if (event.key === 'Enter') {
    event.preventDefault();
    const fresh = block(e.tagName === 'LI' ? 'li' : 'p', '');
    e.after(fresh);
    fresh.focus();
  }
  if (event.key === 'Backspace' && !e.textContent) {
    event.preventDefault();
    if (e.tagName !== 'P') swap(e, 'p', '');
    else if (e.previousElementSibling) {
      e.previousElementSibling.focus();
      e.remove();
    }
  }
});

const versions = [JSON.stringify(read())];
function save() {
  const now = JSON.stringify(read());
  if (now === versions.at(-1)) return;
  versions.push(now);
  $('#info').textContent = \`Saved, version \${versions.length}\`;
}
let timer;
$('#page').addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(save, 100);
});
document.addEventListener('keydown', (event) => {
  if (!event.ctrlKey || event.key !== 's') return;
  event.preventDefault();
  save();
});
function back() {
  if (versions.length < 2) return;
  versions.pop();
  show(JSON.parse(versions.at(-1)));
}`, test: `return jsx({"do":[["x","(() => { const p = document.querySelector('#page p'); p.textContent = 'one'; p.dispatchEvent(new InputEvent('input', { bubbles: true })); return versions.length; })()"],["wait","200"],["x","[versions.length, see('#info')]"],["x","(() => { document.querySelector('#page p').textContent = 'two'; return true; })()"],["key","page","Ctrl+s"],["x","[versions.length, see('#info')]"],["x","(() => { back(); const a = read()[1].text; back(); back(); return [a, read()[1].text]; })()"]]},["1","[2, \\"Saved, version 2\\"]","true","[3, \\"Saved, version 3\\"]","[\\"one\\", \\"\\"]"]);` } },
  ],
};
