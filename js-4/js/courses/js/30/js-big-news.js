export default {
  id: 'js-big-news',
  title: { en: 'A news website (like BBC, NDTV)', hi: 'News website (BBC, NDTV jaisi)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`readTime\`. \`4 min read\`: 200 words per minute, each picture 12 seconds; rounded up, at least 1.

- \`readTime(650, 3)\` → \`"4 min read"\`
- \`readTime(20, 0)\` → \`"1 min read"\``, hi: `Function \`readTime\` likho. \`4 min read\`: 200 words per minute, har photo 12 seconds; upar round, kam se kam 1.

- \`readTime(650, 3)\` → \`"4 min read"\`
- \`readTime(20, 0)\` → \`"1 min read"\`` }, starter: `function readTime(words, pictures) {
  
}`, solution: `function readTime(words, pictures) {
  return \`\${Math.max(1, Math.ceil(words / 200 + (pictures * 12) / 60))} min read\`;
}`, test: 'return jsx({"f":"readTime","args":["650, 3","20, 0","400, 5"]},["\\"4 min read\\"","\\"1 min read\\"","\\"3 min read\\""]);' } },
    { exercise: { task: { en: `Write the function \`frontPage\`. The front page: \`news\` = \`[{ title, minutes, weight }]\`. Points = \`weight / (1 + minutes / 180)\`. The best is the lead; then the others with more than 1 point; give the titles.

- \`frontPage([])\` → \`[]\``, hi: `Function \`frontPage\` likho. Front page: \`news\` = \`[{ title, minutes, weight }]\`. Points = \`weight / (1 + minutes / 180)\`. Sabse achha lead; phir 1 point se zyada wale; titles do.

- \`frontPage([])\` → \`[]\`` }, starter: `function frontPage(news) {
  
}`, solution: `function frontPage(news) {
  const p = (n) => n.weight / (1 + n.minutes / 180);
  return news
    .toSorted((a, b) => p(b) - p(a))
    .filter((n, i) => i === 0 || p(n) > 1)
    .map((n) => n.title);
}`, test: `return jsx({"f":"frontPage","args":["[{ title: 'Rain', minutes: 10, weight: 3 }, { title: 'Election', minutes: 180, weight: 9 }, { title: 'Cat', minutes: 600, weight: 2 }]","[]"]},["[\\"Election\\", \\"Rain\\"]","[]"]);` } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `render()`: `#tabs` (`All` and each kind, class `on`), `#list` the fitting news, newest first: `<article data-id="1"><img src="photos/….jpg" alt=""><h2>title</h2><p>text</p><small>City, 25 min ago</small></article>` (`2 h ago`, from 24 h on `1 day ago`/`2 days ago`; rounded down). Tabs work.', hi: '**Step 1.** `render()`: `#tabs` (`All` aur har kind, class `on`), `#list` fit news, nayi pehle: `<article data-id="1"><img src="photos/….jpg" alt=""><h2>title</h2><p>text</p><small>City, 25 min ago</small></article>` (`2 h ago`, 24 h se `1 day ago`/`2 days ago`; neeche round). Tabs chalein.' }, html: `<style data-cs>
@layer base {
  html { background: white; } body { max-width: 460px; margin: auto; padding: 0 16px 20px; color: #1a1a1a; font-family: Georgia, 'Times New Roman', serif; font-size: var(--s, 17px); } header { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; border-bottom: 3px double; } header b { font-size: 25px; } #size { width: 42px; height: 38px; border: 1px solid #bbb; background: none; font: inherit; } #tabs { display: flex; gap: 18px; padding: 10px 0; overflow-x: auto; border-bottom: 1px solid #ddd; } #tabs button { padding: 4px 0; border: 0; background: none; font: 600 15px system-ui, sans-serif; color: #666; } #tabs .on { color: #a4161a; box-shadow: 0 2px; } article { padding: 14px 0; border-bottom: 1px solid #ddd; } article img { width: 100%; height: 190px; object-fit: cover; } article h2 { margin: 10px 0 4px; font-size: 1.45em; line-height: 1.2; } article:not(:first-child) h2 { font-size: 1.1em; margin-top: 0; } article:not(:first-child) img { float: right; width: 96px; height: 72px; margin-left: 14px; } article p { margin: 0; color: #444; line-height: 1.45; } article small { font: 13px system-ui, sans-serif; color: #777; } article.seen h2 { color: #777; }
}
</style>
<header><b>The Morning Page</b><button id="size">A+</button></header><div id="tabs"></div><main id="list"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const NEWS = [
  {
    id: 1,
    kind: 'City',
    title: 'New bridge opens on Monday',
    text: 'Cars wait, walkers go first.',
    pic: 'city',
    minutes: 25,
  },
  {
    id: 2,
    kind: 'Science',
    title: 'A rocket that lands on its feet',
    text: 'The third try was the best one.',
    pic: 'rocket',
    minutes: 130,
  },
  {
    id: 3,
    kind: 'Nature',
    title: 'The larch turns yellow early',
    text: 'Biologists ask why.',
    pic: 'larch',
    minutes: 1500,
  },
  {
    id: 4,
    kind: 'City',
    title: 'Coffee prices rise again',
    text: 'What the farmers say.',
    pic: 'beans',
    minutes: 400,
  },
];
let kind = 'All';

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const NEWS = [
  {
    id: 1,
    kind: 'City',
    title: 'New bridge opens on Monday',
    text: 'Cars wait, walkers go first.',
    pic: 'city',
    minutes: 25,
  },
  {
    id: 2,
    kind: 'Science',
    title: 'A rocket that lands on its feet',
    text: 'The third try was the best one.',
    pic: 'rocket',
    minutes: 130,
  },
  {
    id: 3,
    kind: 'Nature',
    title: 'The larch turns yellow early',
    text: 'Biologists ask why.',
    pic: 'larch',
    minutes: 1500,
  },
  {
    id: 4,
    kind: 'City',
    title: 'Coffee prices rise again',
    text: 'What the farmers say.',
    pic: 'beans',
    minutes: 400,
  },
];
let kind = 'All';

function ago(m) {
  if (m < 60) return \`\${m} min ago\`;
  if (m < 1440) return \`\${Math.floor(m / 60)} h ago\`;
  const d = Math.floor(m / 1440);
  return \`\${d} day\${d === 1 ? '' : 's'} ago\`;
}
function render() {
  $('#tabs').innerHTML = ['All', ...new Set(NEWS.map((n) => n.kind))]
    .map((k) => \`<button class="\${k === kind ? 'on' : ''}">\${k}</button>\`)
    .join('');
  $('#list').innerHTML = NEWS.filter(
    (n) => kind === 'All' || n.kind === kind,
  )
    .sort((a, b) => a.minutes - b.minutes)
    .map(
      (n) =>
        \`<article data-id="\${n.id}"><img src="photos/\${n.pic}.jpg" alt=""><h2>\${n.title}</h2><p>\${n.text}</p><small>\${n.kind}, \${ago(n.minutes)}</small></article>\`,
    )
    .join('');
}
$('#tabs').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  kind = event.target.textContent;
  render();
});
render();`, test: `return jsx({"do":[["x","[see('#tabs button'), see('#list h2'), see('#list small')]"],["click","#tabs button:nth-child(2)"],["x","[see('#tabs .on'), see('#list h2')]"]]},["[[\\"All\\", \\"City\\", \\"Science\\", \\"Nature\\"], [\\"New bridge opens on Monday\\", \\"A rocket that lands on its feet\\", \\"Coffee prices rise again\\", \\"The larch turns yellow early\\"], [\\"City, 25 min ago\\", \\"Science, 2 h ago\\", \\"City, 6 h ago\\", \\"Nature, 1 day ago\\"]]","[\\"City\\", [\\"New bridge opens on Monday\\", \\"Coffee prices rise again\\"]]"]);` } },
    { exercise: { task: { en: '**Step 2.** Comfort: `#size` makes the text bigger (`--s` of `body`: 17 → 20 → 23 → 17 px), kept in `localStorage` (`size`) and used at the start. A click on an article marks it with `seen`; the ids are kept in `seen` (JSON), also after a new `render()` (wrap the drawing: a `MutationObserver` on `#list` or your own way).', hi: '**Step 2.** Aaram: `#size` text bada kare (`body` ka `--s`: 17 → 20 → 23 → 17 px), `localStorage` (`size`) mein, shuru mein use. Article par click `seen` lagaye; ids `seen` (JSON) mein, naye `render()` ke baad bhi (`#list` par `MutationObserver` ya apna tareeka).' }, html: `<style data-cs>
@layer base {
  html { background: white; } body { max-width: 460px; margin: auto; padding: 0 16px 20px; color: #1a1a1a; font-family: Georgia, 'Times New Roman', serif; font-size: var(--s, 17px); } header { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; border-bottom: 3px double; } header b { font-size: 25px; } #size { width: 42px; height: 38px; border: 1px solid #bbb; background: none; font: inherit; } #tabs { display: flex; gap: 18px; padding: 10px 0; overflow-x: auto; border-bottom: 1px solid #ddd; } #tabs button { padding: 4px 0; border: 0; background: none; font: 600 15px system-ui, sans-serif; color: #666; } #tabs .on { color: #a4161a; box-shadow: 0 2px; } article { padding: 14px 0; border-bottom: 1px solid #ddd; } article img { width: 100%; height: 190px; object-fit: cover; } article h2 { margin: 10px 0 4px; font-size: 1.45em; line-height: 1.2; } article:not(:first-child) h2 { font-size: 1.1em; margin-top: 0; } article:not(:first-child) img { float: right; width: 96px; height: 72px; margin-left: 14px; } article p { margin: 0; color: #444; line-height: 1.45; } article small { font: 13px system-ui, sans-serif; color: #777; } article.seen h2 { color: #777; }
}
</style>
<header><b>The Morning Page</b><button id="size">A+</button></header><div id="tabs"></div><main id="list"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const NEWS = [
  {
    id: 1,
    kind: 'City',
    title: 'New bridge opens on Monday',
    text: 'Cars wait, walkers go first.',
    pic: 'city',
    minutes: 25,
  },
  {
    id: 2,
    kind: 'Science',
    title: 'A rocket that lands on its feet',
    text: 'The third try was the best one.',
    pic: 'rocket',
    minutes: 130,
  },
  {
    id: 3,
    kind: 'Nature',
    title: 'The larch turns yellow early',
    text: 'Biologists ask why.',
    pic: 'larch',
    minutes: 1500,
  },
  {
    id: 4,
    kind: 'City',
    title: 'Coffee prices rise again',
    text: 'What the farmers say.',
    pic: 'beans',
    minutes: 400,
  },
];
let kind = 'All';

function ago(m) {
  if (m < 60) return \`\${m} min ago\`;
  if (m < 1440) return \`\${Math.floor(m / 60)} h ago\`;
  const d = Math.floor(m / 1440);
  return \`\${d} day\${d === 1 ? '' : 's'} ago\`;
}
function render() {
  $('#tabs').innerHTML = ['All', ...new Set(NEWS.map((n) => n.kind))]
    .map((k) => \`<button class="\${k === kind ? 'on' : ''}">\${k}</button>\`)
    .join('');
  $('#list').innerHTML = NEWS.filter(
    (n) => kind === 'All' || n.kind === kind,
  )
    .sort((a, b) => a.minutes - b.minutes)
    .map(
      (n) =>
        \`<article data-id="\${n.id}"><img src="photos/\${n.pic}.jpg" alt=""><h2>\${n.title}</h2><p>\${n.text}</p><small>\${n.kind}, \${ago(n.minutes)}</small></article>\`,
    )
    .join('');
}
$('#tabs').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  kind = event.target.textContent;
  render();
});
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const NEWS = [
  {
    id: 1,
    kind: 'City',
    title: 'New bridge opens on Monday',
    text: 'Cars wait, walkers go first.',
    pic: 'city',
    minutes: 25,
  },
  {
    id: 2,
    kind: 'Science',
    title: 'A rocket that lands on its feet',
    text: 'The third try was the best one.',
    pic: 'rocket',
    minutes: 130,
  },
  {
    id: 3,
    kind: 'Nature',
    title: 'The larch turns yellow early',
    text: 'Biologists ask why.',
    pic: 'larch',
    minutes: 1500,
  },
  {
    id: 4,
    kind: 'City',
    title: 'Coffee prices rise again',
    text: 'What the farmers say.',
    pic: 'beans',
    minutes: 400,
  },
];
let kind = 'All';

function ago(m) {
  if (m < 60) return \`\${m} min ago\`;
  if (m < 1440) return \`\${Math.floor(m / 60)} h ago\`;
  const d = Math.floor(m / 1440);
  return \`\${d} day\${d === 1 ? '' : 's'} ago\`;
}
function render() {
  $('#tabs').innerHTML = ['All', ...new Set(NEWS.map((n) => n.kind))]
    .map((k) => \`<button class="\${k === kind ? 'on' : ''}">\${k}</button>\`)
    .join('');
  $('#list').innerHTML = NEWS.filter(
    (n) => kind === 'All' || n.kind === kind,
  )
    .sort((a, b) => a.minutes - b.minutes)
    .map(
      (n) =>
        \`<article data-id="\${n.id}"><img src="photos/\${n.pic}.jpg" alt=""><h2>\${n.title}</h2><p>\${n.text}</p><small>\${n.kind}, \${ago(n.minutes)}</small></article>\`,
    )
    .join('');
}
$('#tabs').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  kind = event.target.textContent;
  render();
});
render();

function setSize(px) {
  document.body.style.setProperty('--s', \`\${px}px\`);
  localStorage.setItem('size', px);
}
setSize(Number(localStorage.getItem('size')) || 17);
$('#size').addEventListener('click', () => {
  const next = Number(localStorage.getItem('size')) + 3;
  setSize(next > 23 ? 17 : next);
});
const seen = new Set(JSON.parse(localStorage.getItem('seen')) ?? []);
function paint() {
  for (const a of $('#list').children)
    a.classList.toggle('seen', seen.has(Number(a.dataset.id)));
}
$('#list').addEventListener('click', (event) => {
  const a = event.target.closest('article');
  if (!a) return;
  seen.add(Number(a.dataset.id));
  localStorage.setItem('seen', JSON.stringify([...seen]));
  paint();
});
new MutationObserver(paint).observe($('#list'), { childList: true });
paint();`, test: `return jsx({"do":[["click","#size"],["x","[document.body.style.getPropertyValue('--s'), localStorage.getItem('size')]"],["click","#size"],["click","#size"],["x","document.body.style.getPropertyValue('--s')"],["click","[data-id=\\"2\\"] h2"],["x","[see('.seen h2'), localStorage.getItem('seen')]"],["click","#tabs button:nth-child(3)"],["wait","40"],["see",".seen h2"]]},["[\\"20px\\", \\"20\\"]","\\"17px\\"","[\\"A rocket that lands on its feet\\", \\"[2]\\"]","\\"A rocket that lands on its feet\\""]);` } },
  ],
};
