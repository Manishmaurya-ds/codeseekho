export default {
  id: 'js-big-blog',
  title: { en: 'Blogs and website builders (like WordPress, Medium, Wix)', hi: 'Blogs aur website builders (WordPress, Medium, Wix jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`addressOf\`. An address from a title: \`Tea & Milk: 5 Tips!\` → \`tea-milk-5-tips\`; accents away (\`é\` → \`e\`), at most \`max\` signs, cut only between words.

- \`addressOf('Tea & Milk: 5 Tips!', 50)\` → \`"tea-milk-5-tips"\`
- \`addressOf('Café crème at home', 12)\` → \`"cafe-creme"\``, hi: `Function \`addressOf\` likho. Title se address: \`Tea & Milk: 5 Tips!\` → \`tea-milk-5-tips\`; accents hatao (\`é\` → \`e\`), max \`max\` signs, sirf words ke beech kaato.

- \`addressOf('Tea & Milk: 5 Tips!', 50)\` → \`"tea-milk-5-tips"\`
- \`addressOf('Café crème at home', 12)\` → \`"cafe-creme"\`` }, starter: `function addressOf(title, max) {
  
}`, solution: `function addressOf(title, max) {
  const s = title
    .normalize('NFD')
    .replace(/[\\u0300-\\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  if (s.length <= max) return s;
  const cut = s.slice(0, max + 1);
  return cut.includes('-')
    ? cut.slice(0, cut.lastIndexOf('-'))
    : s.slice(0, max);
}`, test: `return jsx({"f":"addressOf","args":["'Tea & Milk: 5 Tips!', 50","'Café crème at home', 12","'  ', 9"]},["\\"tea-milk-5-tips\\"","\\"cafe-creme\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`feedXml\`. An RSS feed for readers and podcasts: \`items\` = \`[{ title, url }]\` → \`<rss version="2.0"><channel><title>name</title><item><title>…</title><link>…</link></item></channel></rss>\` in one line, \`&\` and \`<\` safe.

- \`feedXml('x', [])\` → \`"<rss version=\\"2.0\\"><channel><title>x</title></channel></rss>"\``, hi: `Function \`feedXml\` likho. Readers aur podcasts ke liye RSS feed: \`items\` = \`[{ title, url }]\` → \`<rss version="2.0"><channel><title>name</title><item><title>…</title><link>…</link></item></channel></rss>\` ek line mein, \`&\` aur \`<\` safe.

- \`feedXml('x', [])\` → \`"<rss version=\\"2.0\\"><channel><title>x</title></channel></rss>"\`` }, starter: `function feedXml(name, items) {
  
}`, solution: `function feedXml(name, items) {
  const safe = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return \`<rss version="2.0"><channel><title>\${safe(name)}</title>\${items.map((i) => \`<item><title>\${safe(i.title)}</title><link>\${safe(i.url)}</link></item>\`).join('')}</channel></rss>\`;
}`, test: `return jsx({"f":"feedXml","args":["'My blog', [{ title: 'Tea & me', url: 'https://a.io/1' }]","'x', []"]},["\\"<rss version=\\\\\\"2.0\\\\\\"><channel><title>My blog</title><item><title>Tea &amp; me</title><link>https://a.io/1</link></item></channel></rss>\\"","\\"<rss version=\\\\\\"2.0\\\\\\"><channel><title>x</title></channel></rss>\\""]);` } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `KINDS` describes each kind of block: `start` (first text) and `html(text)`: `title` `Your title` `<h1>…</h1>`, `text` `Write something` `<p>…</p>`, `photo` `sea` `<img src="photos/sea.jpg" alt="sea">`, `button` `Click me` `<a href="#">…</a>` (texts safe). `render()` puts each block into `#site` as `<div>` + html + `<span class="tools"><button>↑</button><button>↓</button><button>✕</button></span>`. `#parts` adds blocks.', hi: '**Step 1.** `KINDS` har block bataye: `start` (pehla text) aur `html(text)`: `title` `Your title` `<h1>…</h1>`, `text` `Write something` `<p>…</p>`, `photo` `sea` `<img src="photos/sea.jpg" alt="sea">`, `button` `Click me` `<a href="#">…</a>` (text safe). `render()` har block `#site` mein `<div>` + html + `<span class="tools"><button>↑</button><button>↓</button><button>✕</button></span>`. `#parts` blocks jode.' }, html: `<style data-cs>
@layer base {
  html { background: #e7ecf3; } body { max-width: 460px; margin: auto; padding: 14px; color: #1c2430; font-family: system-ui, sans-serif; } #parts { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; } #parts button, #export { padding: 9px 13px; border: 0; border-radius: 10px; background: #1c2430; color: white; font: inherit; font-size: 15px; } #site { min-height: 220px; padding: 20px; border-radius: 6px; background: white; } #site > div { position: relative; padding: 4px; border: 1.5px dashed transparent; border-radius: 8px; } #site > div:hover, #site > div:focus-within { border-color: #7aa2f7; } #site h1 { margin: 4px 0; font-size: 32px; } #site p { margin: 6px 0; line-height: 1.6; } #site img { display: block; width: 100%; height: 170px; object-fit: cover; border-radius: 12px; } #site a { display: inline-block; padding: 12px 22px; border-radius: 99px; background: #0f766e; color: white; text-decoration: none; } .tools { position: absolute; top: -12px; right: 4px; display: flex; gap: 3px; } .tools button { width: 28px; height: 28px; padding: 0; border: 0; border-radius: 8px; background: #7aa2f7; color: white; } #export { margin-top: 12px; background: #0f766e; } #code { white-space: pre-wrap; overflow-wrap: anywhere; font-size: 13px; }
}
</style>
<div id="parts"><button data-kind="title">+ Title</button><button data-kind="text">+ Text</button><button data-kind="photo">+ Photo</button><button data-kind="button">+ Button</button></div><main id="site"></main><button id="export">Get the HTML</button><pre id="code"></pre>`, starter: `const $ = (selector) => document.querySelector(selector);
let blocks = [
  { kind: 'title', text: 'Tea under the tree' },
  { kind: 'photo', text: 'forest' },
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let blocks = [
  { kind: 'title', text: 'Tea under the tree' },
  { kind: 'photo', text: 'forest' },
];

const safe = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const KINDS = {
  title: { start: 'Your title', html: (t) => \`<h1>\${safe(t)}</h1>\` },
  text: { start: 'Write something', html: (t) => \`<p>\${safe(t)}</p>\` },
  photo: {
    start: 'sea',
    html: (t) => \`<img src="photos/\${t}.jpg" alt="\${t}">\`,
  },
  button: { start: 'Click me', html: (t) => \`<a href="#">\${safe(t)}</a>\` },
};
function render() {
  $('#site').innerHTML = blocks
    .map(
      (b) =>
        \`<div>\${KINDS[b.kind].html(b.text)}<span class="tools"><button>↑</button><button>↓</button><button>✕</button></span></div>\`,
    )
    .join('');
}
$('#parts').addEventListener('click', (event) => {
  const { kind } = event.target.dataset;
  if (!kind) return;
  blocks.push({ kind, text: KINDS[kind].start });
  render();
});
render();`, test: `return jsx({"do":[["x","[see('#site h1'), document.querySelectorAll('#site > div').length]"],["click","[data-kind=\\"button\\"]"],["click","[data-kind=\\"text\\"]"],["x","[see('#site a'), see('#site p'), blocks.length]"]]},["[\\"Tea under the tree\\", 2]","[\\"Click me\\", \\"Write something\\", 4]"]);` } },
    { exercise: { task: { en: '**Step 2.** `↑` and `↓` exchange a block with its neighbour, `✕` removes it. A double click on a title, text or button makes it editable (`contentEditable`, focus); when it is left (`focusout`), the text goes into `blocks`. `#export` writes the clean HTML (without the tools, one block per line) into `#code`.', hi: '**Step 2.** `↑`, `↓` block ko padosi se badlein, `✕` hataye. Title, text ya button par double click use editable banaye (`contentEditable`, focus); chhodne par (`focusout`) text `blocks` mein. `#export` saaf HTML (bina tools, har block ek line) `#code` mein likhe.' }, html: `<style data-cs>
@layer base {
  html { background: #e7ecf3; } body { max-width: 460px; margin: auto; padding: 14px; color: #1c2430; font-family: system-ui, sans-serif; } #parts { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; } #parts button, #export { padding: 9px 13px; border: 0; border-radius: 10px; background: #1c2430; color: white; font: inherit; font-size: 15px; } #site { min-height: 220px; padding: 20px; border-radius: 6px; background: white; } #site > div { position: relative; padding: 4px; border: 1.5px dashed transparent; border-radius: 8px; } #site > div:hover, #site > div:focus-within { border-color: #7aa2f7; } #site h1 { margin: 4px 0; font-size: 32px; } #site p { margin: 6px 0; line-height: 1.6; } #site img { display: block; width: 100%; height: 170px; object-fit: cover; border-radius: 12px; } #site a { display: inline-block; padding: 12px 22px; border-radius: 99px; background: #0f766e; color: white; text-decoration: none; } .tools { position: absolute; top: -12px; right: 4px; display: flex; gap: 3px; } .tools button { width: 28px; height: 28px; padding: 0; border: 0; border-radius: 8px; background: #7aa2f7; color: white; } #export { margin-top: 12px; background: #0f766e; } #code { white-space: pre-wrap; overflow-wrap: anywhere; font-size: 13px; }
}
</style>
<div id="parts"><button data-kind="title">+ Title</button><button data-kind="text">+ Text</button><button data-kind="photo">+ Photo</button><button data-kind="button">+ Button</button></div><main id="site"></main><button id="export">Get the HTML</button><pre id="code"></pre>`, starter: `const $ = (selector) => document.querySelector(selector);
let blocks = [
  { kind: 'title', text: 'Tea under the tree' },
  { kind: 'photo', text: 'forest' },
];

const safe = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const KINDS = {
  title: { start: 'Your title', html: (t) => \`<h1>\${safe(t)}</h1>\` },
  text: { start: 'Write something', html: (t) => \`<p>\${safe(t)}</p>\` },
  photo: {
    start: 'sea',
    html: (t) => \`<img src="photos/\${t}.jpg" alt="\${t}">\`,
  },
  button: { start: 'Click me', html: (t) => \`<a href="#">\${safe(t)}</a>\` },
};
function render() {
  $('#site').innerHTML = blocks
    .map(
      (b) =>
        \`<div>\${KINDS[b.kind].html(b.text)}<span class="tools"><button>↑</button><button>↓</button><button>✕</button></span></div>\`,
    )
    .join('');
}
$('#parts').addEventListener('click', (event) => {
  const { kind } = event.target.dataset;
  if (!kind) return;
  blocks.push({ kind, text: KINDS[kind].start });
  render();
});
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let blocks = [
  { kind: 'title', text: 'Tea under the tree' },
  { kind: 'photo', text: 'forest' },
];

const safe = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const KINDS = {
  title: { start: 'Your title', html: (t) => \`<h1>\${safe(t)}</h1>\` },
  text: { start: 'Write something', html: (t) => \`<p>\${safe(t)}</p>\` },
  photo: {
    start: 'sea',
    html: (t) => \`<img src="photos/\${t}.jpg" alt="\${t}">\`,
  },
  button: { start: 'Click me', html: (t) => \`<a href="#">\${safe(t)}</a>\` },
};
function render() {
  $('#site').innerHTML = blocks
    .map(
      (b) =>
        \`<div>\${KINDS[b.kind].html(b.text)}<span class="tools"><button>↑</button><button>↓</button><button>✕</button></span></div>\`,
    )
    .join('');
}
$('#parts').addEventListener('click', (event) => {
  const { kind } = event.target.dataset;
  if (!kind) return;
  blocks.push({ kind, text: KINDS[kind].start });
  render();
});
render();

const placeOf = (e) =>
  [...$('#site').children].indexOf(e.closest('#site > div'));
$('#site').addEventListener('click', (event) => {
  if (event.target.matches('a')) event.preventDefault();
  if (!event.target.matches('.tools button')) return;
  const i = placeOf(event.target);
  const sign = event.target.textContent;
  if (sign === '✕') blocks.splice(i, 1);
  else {
    const k = i + (sign === '↑' ? -1 : 1);
    if (!blocks[k]) return;
    [blocks[i], blocks[k]] = [blocks[k], blocks[i]];
  }
  render();
});
$('#site').addEventListener('dblclick', (event) => {
  if (!event.target.matches('h1, p, a')) return;
  event.target.contentEditable = 'true';
  event.target.focus();
});
$('#site').addEventListener('focusout', (event) => {
  if (event.target.contentEditable !== 'true') return;
  blocks[placeOf(event.target)].text = event.target.textContent;
  render();
});
$('#export').addEventListener('click', () => {
  $('#code').textContent = blocks
    .map((b) => KINDS[b.kind].html(b.text))
    .join('\\n');
});`, test: `return jsx({"do":[["click","#site > div:nth-child(2) .tools button:nth-child(1)"],["click","#site > div:nth-child(1) .tools button:nth-child(1)"],["x","blocks.map((b) => b.kind)"],["fire","h1","dblclick"],["x","(() => { const h = document.querySelector('h1'); h.textContent = 'Tea <3'; h.dispatchEvent(new FocusEvent('focusout', { bubbles: true })); return [blocks[1].text, see('h1')]; })()"],["click","#export"],["x","document.querySelector('#code').textContent"],["click","#site > div:nth-child(1) .tools button:nth-child(3)"],["x","blocks.length"]]},["[\\"photo\\", \\"title\\"]","[\\"Tea <3\\", \\"Tea <3\\"]","\\"<img src=\\\\\\"photos/forest.jpg\\\\\\" alt=\\\\\\"forest\\\\\\">\\\\n<h1>Tea &lt;3</h1>\\"","1"]);` } },
  ],
};
