export default {
  id: 'js-big-forum',
  title: { en: 'A forum with votes (like Reddit)', hi: 'Votes wala forum (Reddit jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`hotScore\`. The order "hot": \`(ups, downs, hours)\`. Difference \`d = ups − downs\`; size \`log10(max(|d|, 1))\`; sign of \`d\`; minus \`hours / 12\`: \`sign × size − hours / 12\`, three digits. So a post needs ten times the votes to stand 12 hours longer.

- \`hotScore(100, 0, 0)\` → \`2\`
- \`hotScore(1000, 0, 12)\` → \`2\``, hi: `Function \`hotScore\` likho. Order "hot": \`(ups, downs, hours)\`. Difference \`d = ups − downs\`; size \`log10(max(|d|, 1))\`; \`d\` ka sign; minus \`hours / 12\`: \`sign × size − hours / 12\`, teen digits. Yaani 12 ghante zyada tikne ko das guna votes.

- \`hotScore(100, 0, 0)\` → \`2\`
- \`hotScore(1000, 0, 12)\` → \`2\`` }, starter: `function hotScore(ups, downs, hours) {
  
}`, solution: `function hotScore(ups, downs, hours) {
  const d = ups - downs;
  return Number(
    (
      Math.sign(d) * Math.log10(Math.max(Math.abs(d), 1)) -
      hours / 12
    ).toFixed(3),
  );
}`, test: 'return jsx({"f":"hotScore","args":["100, 0, 0","1000, 0, 12","5, 25, 0","3, 3, 6"]},["2","2","-1.301","-0.5"]);' } },
    { exercise: { task: { en: `Write the function \`bestScore\`. The order "best" for comments: 5 of 5 is less certain than 95 of 100. Wilson's lower limit with z = 1.96: \`p = up / n\`, \`(p + z²/2n − z √(p(1−p)/n + z²/4n²)) / (1 + z²/n)\`, three digits; no votes: 0.

- \`bestScore(5, 5)\` → \`0.566\`
- \`bestScore(95, 100)\` → \`0.888\``, hi: `Function \`bestScore\` likho. Comments ka order "best": 5 mein se 5, 100 mein se 95 se kam pakka. Wilson ki neeche wali limit, z = 1.96: \`p = up / n\`, \`(p + z²/2n − z √(p(1−p)/n + z²/4n²)) / (1 + z²/n)\`, teen digits; votes nahi: 0.

- \`bestScore(5, 5)\` → \`0.566\`
- \`bestScore(95, 100)\` → \`0.888\`` }, starter: `function bestScore(up, n) {
  
}`, solution: `function bestScore(up, n) {
  if (!n) return 0;
  const z = 1.96;
  const p = up / n;
  return Number(
    (
      (p +
        z ** 2 / (2 * n) -
        z * Math.sqrt((p * (1 - p)) / n + z ** 2 / (4 * n * n))) /
      (1 + z ** 2 / n)
    ).toFixed(3),
  );
}`, test: 'return jsx({"f":"bestScore","args":["5, 5","95, 100","0, 0","50, 100"]},["0.566","0.888","0","0.404"]);' } },
    { exercise: { task: { en: `Write the function \`nest\`. Comments come from the database as a flat list \`{ id, parent, text }\` (\`parent: null\` = top). Make a tree \`{ text, replies: […] }\`. The order stays.

- \`nest([])\` → \`[]\``, hi: `Function \`nest\` likho. Comments database se seedhi list \`{ id, parent, text }\` (\`parent: null\` = upar). Tree \`{ text, replies: […] }\` banao. Order wahi.

- \`nest([])\` → \`[]\`` }, starter: `function nest(rows) {
  
}`, solution: `function nest(rows) {
  const all = new Map(
    rows.map((r) => [r.id, { text: r.text, replies: [] }]),
  );
  const top = [];
  for (const r of rows)
    (r.parent === null ? top : all.get(r.parent).replies).push(
      all.get(r.id),
    );
  return top;
}`, test: `return jsx({"f":"nest","args":["[{ id: 1, parent: null, text: 'a' }, { id: 2, parent: 1, text: 'b' }, { id: 3, parent: 2, text: 'c' }, { id: 4, parent: null, text: 'd' }]","[]"]},[["[{ text: \\"a\\", replies: [{ text: \\"b\\", replies: [{ text: \\"c\\", replies: [] }] }] }, { text: \\"d\\", replies: [] }]","[{ replies: [{ replies: [{ replies: [], text: \\"c\\" }], text: \\"b\\" }], text: \\"a\\" }, { replies: [], text: \\"d\\" }]"],"[]"]);` } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `sorted(order)`: `new` = youngest first, `top` = most votes, `hot` = by `sign × log10(max(|votes|, 1)) − hours / 12`. `votes` and `mine` are added.', hi: '**Step 1.** `sorted(order)`: `new` = naya pehle, `top` = sabse zyada votes, `hot` = `sign × log10(max(|votes|, 1)) − hours / 12` se. `votes` aur `mine` jude.' }, html: `<style data-cs>
@layer base {
  html { background: #101114; } body { max-width: 460px; margin: auto; padding: 12px; color: #e8e6e1; font-family: system-ui, sans-serif; }
  nav { display: flex; gap: 6px; margin-bottom: 12px; } nav button { padding: 8px 16px; border: 0; border-radius: 8px; background: none; color: #9c988e; font: inherit; } nav .on { background: #26282e; color: #ffb703; font-weight: 700; }
  article { display: grid; grid-template-columns: 46px 1fr; gap: 12px; padding: 14px; margin-bottom: 10px; border-radius: 12px; background: #1a1c21; } .vote { display: grid; justify-items: center; align-content: start; gap: 2px; } .vote button { padding: 0 8px; border: 0; background: none; color: #6d6a62; font-size: 22px; line-height: 1; } .vote [aria-pressed="true"] { color: #ffb703; } .vote b { font-variant-numeric: tabular-nums; } h3 { margin: 0 0 6px; font-size: 17px; line-height: 1.35; font-weight: 600; } article small { color: #9c988e; }
}
</style>
<nav id="sort"><button class="on">hot</button><button>new</button><button>top</button></nav>
<main id="list"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const posts = [
  {
    id: 1,
    title: 'I built a clock with 12 lines',
    board: 'webdev',
    votes: 240,
    hours: 30,
    mine: 0,
  },
  {
    id: 2,
    title: 'Which tea do you drink while coding?',
    board: 'tea',
    votes: 85,
    hours: 3,
    mine: 0,
  },
  {
    id: 3,
    title: 'My cat deleted the database',
    board: 'cats',
    votes: 1900,
    hours: 50,
    mine: 0,
  },
  {
    id: 4,
    title: 'Is this a bug or a feature?',
    board: 'webdev',
    votes: -4,
    hours: 1,
    mine: 0,
  },
];
let order = 'hot';

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const posts = [
  {
    id: 1,
    title: 'I built a clock with 12 lines',
    board: 'webdev',
    votes: 240,
    hours: 30,
    mine: 0,
  },
  {
    id: 2,
    title: 'Which tea do you drink while coding?',
    board: 'tea',
    votes: 85,
    hours: 3,
    mine: 0,
  },
  {
    id: 3,
    title: 'My cat deleted the database',
    board: 'cats',
    votes: 1900,
    hours: 50,
    mine: 0,
  },
  {
    id: 4,
    title: 'Is this a bug or a feature?',
    board: 'webdev',
    votes: -4,
    hours: 1,
    mine: 0,
  },
];
let order = 'hot';

const total = (p) => p.votes + p.mine;
const hot = (p) =>
  Math.sign(total(p)) * Math.log10(Math.max(Math.abs(total(p)), 1)) -
  p.hours / 12;
const ORDER = {
  new: (a, b) => a.hours - b.hours,
  top: (a, b) => total(b) - total(a),
  hot: (a, b) => hot(b) - hot(a),
};
const sorted = (name) => posts.toSorted(ORDER[name]);`, test: `return jsx({"do":[["x","['hot', 'new', 'top'].map((o) => sorted(o).map((p) => p.id))"]]},["[[2, 1, 4, 3], [4, 2, 1, 3], [3, 1, 2, 4]]"]);` } },
    { exercise: { task: { en: '**Step 2.** Draw: `<article data-id="1"><div class="vote"><button aria-pressed="false">▲</button><b>240</b><button aria-pressed="false">▼</button></div><div><h3>title</h3><small>webdev · 30 h</small></div></article>`. ▲ and ▼ vote (+1, −1); the same again takes the vote back; the other one changes it. The places stay as they are while voting; only a click on `#sort` sorts anew (class `on`).', hi: '**Step 2.** Draw: `<article data-id="1"><div class="vote"><button aria-pressed="false">▲</button><b>240</b><button aria-pressed="false">▼</button></div><div><h3>title</h3><small>webdev · 30 h</small></div></article>`. ▲ aur ▼ vote (+1, −1); wahi phir = vote wapas; doosra = badal. Vote par jagah wahi; sirf `#sort` click dobara sort kare (class `on`).' }, html: `<style data-cs>
@layer base {
  html { background: #101114; } body { max-width: 460px; margin: auto; padding: 12px; color: #e8e6e1; font-family: system-ui, sans-serif; }
  nav { display: flex; gap: 6px; margin-bottom: 12px; } nav button { padding: 8px 16px; border: 0; border-radius: 8px; background: none; color: #9c988e; font: inherit; } nav .on { background: #26282e; color: #ffb703; font-weight: 700; }
  article { display: grid; grid-template-columns: 46px 1fr; gap: 12px; padding: 14px; margin-bottom: 10px; border-radius: 12px; background: #1a1c21; } .vote { display: grid; justify-items: center; align-content: start; gap: 2px; } .vote button { padding: 0 8px; border: 0; background: none; color: #6d6a62; font-size: 22px; line-height: 1; } .vote [aria-pressed="true"] { color: #ffb703; } .vote b { font-variant-numeric: tabular-nums; } h3 { margin: 0 0 6px; font-size: 17px; line-height: 1.35; font-weight: 600; } article small { color: #9c988e; }
}
</style>
<nav id="sort"><button class="on">hot</button><button>new</button><button>top</button></nav>
<main id="list"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const posts = [
  {
    id: 1,
    title: 'I built a clock with 12 lines',
    board: 'webdev',
    votes: 240,
    hours: 30,
    mine: 0,
  },
  {
    id: 2,
    title: 'Which tea do you drink while coding?',
    board: 'tea',
    votes: 85,
    hours: 3,
    mine: 0,
  },
  {
    id: 3,
    title: 'My cat deleted the database',
    board: 'cats',
    votes: 1900,
    hours: 50,
    mine: 0,
  },
  {
    id: 4,
    title: 'Is this a bug or a feature?',
    board: 'webdev',
    votes: -4,
    hours: 1,
    mine: 0,
  },
];
let order = 'hot';

const total = (p) => p.votes + p.mine;
const hot = (p) =>
  Math.sign(total(p)) * Math.log10(Math.max(Math.abs(total(p)), 1)) -
  p.hours / 12;
const ORDER = {
  new: (a, b) => a.hours - b.hours,
  top: (a, b) => total(b) - total(a),
  hot: (a, b) => hot(b) - hot(a),
};
const sorted = (name) => posts.toSorted(ORDER[name]);

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const posts = [
  {
    id: 1,
    title: 'I built a clock with 12 lines',
    board: 'webdev',
    votes: 240,
    hours: 30,
    mine: 0,
  },
  {
    id: 2,
    title: 'Which tea do you drink while coding?',
    board: 'tea',
    votes: 85,
    hours: 3,
    mine: 0,
  },
  {
    id: 3,
    title: 'My cat deleted the database',
    board: 'cats',
    votes: 1900,
    hours: 50,
    mine: 0,
  },
  {
    id: 4,
    title: 'Is this a bug or a feature?',
    board: 'webdev',
    votes: -4,
    hours: 1,
    mine: 0,
  },
];
let order = 'hot';

const total = (p) => p.votes + p.mine;
const hot = (p) =>
  Math.sign(total(p)) * Math.log10(Math.max(Math.abs(total(p)), 1)) -
  p.hours / 12;
const ORDER = {
  new: (a, b) => a.hours - b.hours,
  top: (a, b) => total(b) - total(a),
  hot: (a, b) => hot(b) - hot(a),
};
const sorted = (name) => posts.toSorted(ORDER[name]);

function render() {
  for (const b of $('#sort').children)
    b.classList.toggle('on', b.textContent === order);
  $('#list').innerHTML = sorted(order)
    .map(
      (
        p,
      ) => \`<article data-id="\${p.id}"><div class="vote"><button aria-pressed="false">▲</button><b></b><button aria-pressed="false">▼</button></div>
        <div><h3>\${p.title}</h3><small>\${p.board} · \${p.hours} h</small></div></article>\`,
    )
    .join('');
  posts.forEach(showVote);
}
function showVote(p) {
  const [up, down] = document.querySelectorAll(
    \`[data-id="\${p.id}"] button\`,
  );
  $(\`[data-id="\${p.id}"] b\`).textContent = total(p);
  up.setAttribute('aria-pressed', String(p.mine === 1));
  down.setAttribute('aria-pressed', String(p.mine === -1));
}
$('#list').addEventListener('click', (event) => {
  if (!event.target.matches('.vote button')) return;
  const p = posts.find(
    (x) => x.id === Number(event.target.closest('article').dataset.id),
  );
  const vote = event.target.textContent === '▲' ? 1 : -1;
  p.mine = p.mine === vote ? 0 : vote;
  showVote(p);
});
$('#sort').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  order = event.target.textContent;
  render();
});
render();`, test: `return jsx({"do":[["x","[see('#list h3'), see('.vote b'), see('#list small')]"],["click","[data-id=\\"4\\"] .vote button:nth-of-type(2)"],["x","[see('[data-id=\\"4\\"] b'), see('[aria-pressed=\\"true\\"]')]"],["click","[data-id=\\"4\\"] .vote button:nth-of-type(1)"],["see","[data-id=\\"4\\"] b"],["click","[data-id=\\"4\\"] .vote button:nth-of-type(1)"],["see","[data-id=\\"4\\"] b"],["click","#sort button:nth-child(3)"],["x","[see('#sort .on'), see('.vote b')]"]]},["[[\\"Which tea do you drink while coding?\\", \\"I built a clock with 12 lines\\", \\"Is this a bug or a feature?\\", \\"My cat deleted the database\\"], [\\"85\\", \\"240\\", \\"-4\\", \\"1900\\"], [\\"tea · 3 h\\", \\"webdev · 30 h\\", \\"webdev · 1 h\\", \\"cats · 50 h\\"]]","[\\"-5\\", \\"▼\\"]","\\"-3\\"","\\"-4\\"","[\\"top\\", [\\"1900\\", \\"240\\", \\"85\\", \\"-4\\"]]"]);` } },
  ],
};
