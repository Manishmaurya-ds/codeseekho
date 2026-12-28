export default {
  id: 'js-big-stream',
  title: { en: 'Films and series (like Netflix)', hi: 'Films aur series (Netflix jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`nextEpisode\`. \`show\` = \`{ 1: 3, 2: 2 }\` (season → number of episodes), \`now\` = \`'S1E3'\`. The next one, or \`'the end'\`.

- \`nextEpisode({ 1: 3, 2: 2 }, 'S1E2')\` → \`"S1E3"\`
- \`nextEpisode({ 1: 3, 2: 2 }, 'S1E3')\` → \`"S2E1"\``, hi: `Function \`nextEpisode\` likho. \`show\` = \`{ 1: 3, 2: 2 }\` (season → episodes), \`now\` = \`'S1E3'\`. Agla, ya \`'the end'\`.

- \`nextEpisode({ 1: 3, 2: 2 }, 'S1E2')\` → \`"S1E3"\`
- \`nextEpisode({ 1: 3, 2: 2 }, 'S1E3')\` → \`"S2E1"\`` }, starter: `function nextEpisode(show, now) {
  
}`, solution: `function nextEpisode(show, now) {
  const [, s, e] = now.match(/S(\\d+)E(\\d+)/).map(Number);
  if (e < show[s]) return \`S\${s}E\${e + 1}\`;
  return show[s + 1] ? \`S\${s + 1}E1\` : 'the end';
}`, test: `return jsx({"f":"nextEpisode","args":["{ 1: 3, 2: 2 }, 'S1E2'","{ 1: 3, 2: 2 }, 'S1E3'","{ 1: 3, 2: 2 }, 'S2E2'"]},["\\"S1E3\\"","\\"S2E1\\"","\\"the end\\""]);` } },
    { exercise: { task: { en: `Write the function \`kidsOnly\`. A profile has an age. \`films\` = \`[{ name, age }]\` with \`age\` as \`'U'\` (0), \`'U/A 7+'\`, \`'U/A 13+'\`, \`'A'\` (18). Give the names that fit.

- \`kidsOnly([{ name: 'Hills', age: 'U' }, { name: 'Storm', age: 'U/A 13+' }, { name: 'Night', age: 'A' }], 13)\` → \`["Hills", "Storm"]\`
- \`kidsOnly([{ name: 'Night', age: 'A' }], 17)\` → \`[]\``, hi: `Function \`kidsOnly\` likho. Profile ki umar. \`films\` = \`[{ name, age }]\`, \`age\` \`'U'\` (0), \`'U/A 7+'\`, \`'U/A 13+'\`, \`'A'\` (18). Fit naam do.

- \`kidsOnly([{ name: 'Hills', age: 'U' }, { name: 'Storm', age: 'U/A 13+' }, { name: 'Night', age: 'A' }], 13)\` → \`["Hills", "Storm"]\`
- \`kidsOnly([{ name: 'Night', age: 'A' }], 17)\` → \`[]\`` }, starter: `function kidsOnly(films, years) {
  
}`, solution: `function kidsOnly(films, years) {
  return films
    .filter(
      ({ age }) =>
        (age === 'U'
          ? 0
          : age === 'A'
            ? 18
            : Number(age.match(/\\d+/)[0])) <= years,
    )
    .map((f) => f.name);
}`, test: `return jsx({"f":"kidsOnly","args":["[{ name: 'Hills', age: 'U' }, { name: 'Storm', age: 'U/A 13+' }, { name: 'Night', age: 'A' }], 13","[{ name: 'Night', age: 'A' }], 17"]},["[\\"Hills\\", \\"Storm\\"]","[]"]);` } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `rows()` gives the rows of the page as `[title, films]`: `Continue watching` (watched between 3 and 94 percent, most first), `My list` (order of `mine`), `New` (2026), then each kind in alphabetical order. Empty rows are left out.', hi: '**Step 1.** `rows()` page ki rows `[title, films]` de: `Continue watching` (3 se 94 percent dekhi, zyada pehle), `My list` (`mine` ke order mein), `New` (2026), phir har kind alphabetically. Khaali rows nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #0b0d12; } body { margin: 0; color: #f2f3f5; font-family: system-ui, sans-serif; } #hero { display: flex; flex-wrap: wrap; gap: 10px; align-content: end; height: 330px; padding: 20px; box-sizing: border-box; background: linear-gradient(#0000 30%, #0b0d12), var(--pic) center / cover; transition: background .3s; } h1 { width: 100%; margin: 0; font-size: 34px; letter-spacing: -1px; } #hero p { width: 100%; margin: 0; color: #c3c7d1; } #hero button { padding: 12px 22px; border: 0; border-radius: 9px; background: white; font: inherit; font-weight: 700; } #mine { background: #ffffff2b !important; color: white; }
  .row { padding: 8px 0 14px; } .row h2 { margin: 0 20px 10px; font-size: 17px; } .row > div { display: flex; gap: 9px; padding: 0 20px; overflow-x: auto; scroll-snap-type: x proximity; scroll-padding: 20px; } .film { flex: 0 0 128px; padding: 0; border: 0; border-radius: 10px; background: #1a1e28; color: inherit; font: inherit; font-size: 13px; text-align: left; scroll-snap-align: start; overflow: hidden; } .film img { display: block; width: 100%; height: 84px; object-fit: cover; } .film span { display: block; padding: 8px 10px; } .film i { display: block; height: 4px; background: linear-gradient(90deg, #f43f7c var(--p), #3a4050 0); }
}
</style>
<header id="hero"><h1></h1><p></p><button id="play">▶ Play</button><button id="mine"></button></header>
<div id="rows"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const FILMS = [
  { id: 'stars', name: 'Under the stars', kind: 'Science', year: 2025 },
  { id: 'rocket', name: 'Ten seconds', kind: 'Science', year: 2023 },
  { id: 'city', name: 'City of glass', kind: 'Drama', year: 2026 },
  { id: 'car', name: 'The last kilometre', kind: 'Action', year: 2024 },
  { id: 'forest', name: 'What the trees say', kind: 'Nature', year: 2022 },
  { id: 'sea', name: 'Low tide', kind: 'Nature', year: 2026 },
];
const watched = { city: 40, forest: 97, sea: 5 };
let mine = JSON.parse(localStorage.getItem('mine')) ?? [];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const FILMS = [
  { id: 'stars', name: 'Under the stars', kind: 'Science', year: 2025 },
  { id: 'rocket', name: 'Ten seconds', kind: 'Science', year: 2023 },
  { id: 'city', name: 'City of glass', kind: 'Drama', year: 2026 },
  { id: 'car', name: 'The last kilometre', kind: 'Action', year: 2024 },
  { id: 'forest', name: 'What the trees say', kind: 'Nature', year: 2022 },
  { id: 'sea', name: 'Low tide', kind: 'Nature', year: 2026 },
];
const watched = { city: 40, forest: 97, sea: 5 };
let mine = JSON.parse(localStorage.getItem('mine')) ?? [];

function rows() {
  const list = [
    [
      'Continue watching',
      FILMS.filter((f) => watched[f.id] >= 3 && watched[f.id] <= 94).sort(
        (a, b) => watched[b.id] - watched[a.id],
      ),
    ],
    ['My list', mine.map((id) => FILMS.find((f) => f.id === id))],
    ['New', FILMS.filter((f) => f.year === 2026)],
  ];
  for (const kind of [...new Set(FILMS.map((f) => f.kind))].sort())
    list.push([kind, FILMS.filter((f) => f.kind === kind)]);
  return list.filter(([, films]) => films.length);
}`, test: 'return jsx({"do":[["x","rows().map(([t, films]) => `${t}: ${films.map((f) => f.id)}`)"]]},["[\\"Continue watching: city,sea\\", \\"New: city,sea\\", \\"Action: car\\", \\"Drama: city\\", \\"Nature: forest,sea\\", \\"Science: stars,rocket\\"]"]);' } },
    { exercise: { task: { en: '**Step 2.** `render()` draws them: `<section class="row"><h2>title</h2><div><button class="film" data-id="city"><img src="photos/city.jpg" alt=""><span>name</span></button>…`; in `Continue watching` each one also has `<i style="--p: 40%"></i>`.', hi: '**Step 2.** `render()` draw kare: `<section class="row"><h2>title</h2><div><button class="film" data-id="city"><img src="photos/city.jpg" alt=""><span>naam</span></button>…`; `Continue watching` mein har ek mein `<i style="--p: 40%"></i>` bhi.' }, html: `<style data-cs>
@layer base {
  html { background: #0b0d12; } body { margin: 0; color: #f2f3f5; font-family: system-ui, sans-serif; } #hero { display: flex; flex-wrap: wrap; gap: 10px; align-content: end; height: 330px; padding: 20px; box-sizing: border-box; background: linear-gradient(#0000 30%, #0b0d12), var(--pic) center / cover; transition: background .3s; } h1 { width: 100%; margin: 0; font-size: 34px; letter-spacing: -1px; } #hero p { width: 100%; margin: 0; color: #c3c7d1; } #hero button { padding: 12px 22px; border: 0; border-radius: 9px; background: white; font: inherit; font-weight: 700; } #mine { background: #ffffff2b !important; color: white; }
  .row { padding: 8px 0 14px; } .row h2 { margin: 0 20px 10px; font-size: 17px; } .row > div { display: flex; gap: 9px; padding: 0 20px; overflow-x: auto; scroll-snap-type: x proximity; scroll-padding: 20px; } .film { flex: 0 0 128px; padding: 0; border: 0; border-radius: 10px; background: #1a1e28; color: inherit; font: inherit; font-size: 13px; text-align: left; scroll-snap-align: start; overflow: hidden; } .film img { display: block; width: 100%; height: 84px; object-fit: cover; } .film span { display: block; padding: 8px 10px; } .film i { display: block; height: 4px; background: linear-gradient(90deg, #f43f7c var(--p), #3a4050 0); }
}
</style>
<header id="hero"><h1></h1><p></p><button id="play">▶ Play</button><button id="mine"></button></header>
<div id="rows"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const FILMS = [
  { id: 'stars', name: 'Under the stars', kind: 'Science', year: 2025 },
  { id: 'rocket', name: 'Ten seconds', kind: 'Science', year: 2023 },
  { id: 'city', name: 'City of glass', kind: 'Drama', year: 2026 },
  { id: 'car', name: 'The last kilometre', kind: 'Action', year: 2024 },
  { id: 'forest', name: 'What the trees say', kind: 'Nature', year: 2022 },
  { id: 'sea', name: 'Low tide', kind: 'Nature', year: 2026 },
];
const watched = { city: 40, forest: 97, sea: 5 };
let mine = JSON.parse(localStorage.getItem('mine')) ?? [];

function rows() {
  const list = [
    [
      'Continue watching',
      FILMS.filter((f) => watched[f.id] >= 3 && watched[f.id] <= 94).sort(
        (a, b) => watched[b.id] - watched[a.id],
      ),
    ],
    ['My list', mine.map((id) => FILMS.find((f) => f.id === id))],
    ['New', FILMS.filter((f) => f.year === 2026)],
  ];
  for (const kind of [...new Set(FILMS.map((f) => f.kind))].sort())
    list.push([kind, FILMS.filter((f) => f.kind === kind)]);
  return list.filter(([, films]) => films.length);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const FILMS = [
  { id: 'stars', name: 'Under the stars', kind: 'Science', year: 2025 },
  { id: 'rocket', name: 'Ten seconds', kind: 'Science', year: 2023 },
  { id: 'city', name: 'City of glass', kind: 'Drama', year: 2026 },
  { id: 'car', name: 'The last kilometre', kind: 'Action', year: 2024 },
  { id: 'forest', name: 'What the trees say', kind: 'Nature', year: 2022 },
  { id: 'sea', name: 'Low tide', kind: 'Nature', year: 2026 },
];
const watched = { city: 40, forest: 97, sea: 5 };
let mine = JSON.parse(localStorage.getItem('mine')) ?? [];

function rows() {
  const list = [
    [
      'Continue watching',
      FILMS.filter((f) => watched[f.id] >= 3 && watched[f.id] <= 94).sort(
        (a, b) => watched[b.id] - watched[a.id],
      ),
    ],
    ['My list', mine.map((id) => FILMS.find((f) => f.id === id))],
    ['New', FILMS.filter((f) => f.year === 2026)],
  ];
  for (const kind of [...new Set(FILMS.map((f) => f.kind))].sort())
    list.push([kind, FILMS.filter((f) => f.kind === kind)]);
  return list.filter(([, films]) => films.length);
}

function render() {
  $('#rows').innerHTML = rows()
    .map(([title, films]) => {
      const film = (f) =>
        \`<button class="film" data-id="\${f.id}"><img src="photos/\${f.id}.jpg" alt=""><span>\${f.name}</span>\${title === 'Continue watching' ? \`<i style="--p: \${watched[f.id]}%"></i>\` : ''}</button>\`;
      return \`<section class="row"><h2>\${title}</h2><div>\${films.map(film).join('')}</div></section>\`;
    })
    .join('');
}
render();`, test: `return jsx({"do":[["x","[see('.row h2'), document.querySelectorAll('.film').length, document.querySelectorAll('.film i').length, document.querySelector('.film i').style.getPropertyValue('--p')]"]]},["[[\\"Continue watching\\", \\"New\\", \\"Action\\", \\"Drama\\", \\"Nature\\", \\"Science\\"], 10, 2, \\"40%\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `open(id)` fills the big picture: `h1` the name, `p` `Drama, 2026`, `--pic: url(photos/city.jpg)`; `#mine` says `+ My list` or `✓ My list` and switches it (stored under `mine`, newest first; draw again). A click on a film opens it; start with `city`.', hi: '**Step 3.** `open(id)` badi photo bhare: `h1` naam, `p` `Drama, 2026`, `--pic: url(photos/city.jpg)`; `#mine` `+ My list` ya `✓ My list`, click palte (`mine` ke neeche store, naya pehle; dobara draw). Film par click use khole; `city` se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #0b0d12; } body { margin: 0; color: #f2f3f5; font-family: system-ui, sans-serif; } #hero { display: flex; flex-wrap: wrap; gap: 10px; align-content: end; height: 330px; padding: 20px; box-sizing: border-box; background: linear-gradient(#0000 30%, #0b0d12), var(--pic) center / cover; transition: background .3s; } h1 { width: 100%; margin: 0; font-size: 34px; letter-spacing: -1px; } #hero p { width: 100%; margin: 0; color: #c3c7d1; } #hero button { padding: 12px 22px; border: 0; border-radius: 9px; background: white; font: inherit; font-weight: 700; } #mine { background: #ffffff2b !important; color: white; }
  .row { padding: 8px 0 14px; } .row h2 { margin: 0 20px 10px; font-size: 17px; } .row > div { display: flex; gap: 9px; padding: 0 20px; overflow-x: auto; scroll-snap-type: x proximity; scroll-padding: 20px; } .film { flex: 0 0 128px; padding: 0; border: 0; border-radius: 10px; background: #1a1e28; color: inherit; font: inherit; font-size: 13px; text-align: left; scroll-snap-align: start; overflow: hidden; } .film img { display: block; width: 100%; height: 84px; object-fit: cover; } .film span { display: block; padding: 8px 10px; } .film i { display: block; height: 4px; background: linear-gradient(90deg, #f43f7c var(--p), #3a4050 0); }
}
</style>
<header id="hero"><h1></h1><p></p><button id="play">▶ Play</button><button id="mine"></button></header>
<div id="rows"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const FILMS = [
  { id: 'stars', name: 'Under the stars', kind: 'Science', year: 2025 },
  { id: 'rocket', name: 'Ten seconds', kind: 'Science', year: 2023 },
  { id: 'city', name: 'City of glass', kind: 'Drama', year: 2026 },
  { id: 'car', name: 'The last kilometre', kind: 'Action', year: 2024 },
  { id: 'forest', name: 'What the trees say', kind: 'Nature', year: 2022 },
  { id: 'sea', name: 'Low tide', kind: 'Nature', year: 2026 },
];
const watched = { city: 40, forest: 97, sea: 5 };
let mine = JSON.parse(localStorage.getItem('mine')) ?? [];

function rows() {
  const list = [
    [
      'Continue watching',
      FILMS.filter((f) => watched[f.id] >= 3 && watched[f.id] <= 94).sort(
        (a, b) => watched[b.id] - watched[a.id],
      ),
    ],
    ['My list', mine.map((id) => FILMS.find((f) => f.id === id))],
    ['New', FILMS.filter((f) => f.year === 2026)],
  ];
  for (const kind of [...new Set(FILMS.map((f) => f.kind))].sort())
    list.push([kind, FILMS.filter((f) => f.kind === kind)]);
  return list.filter(([, films]) => films.length);
}

function render() {
  $('#rows').innerHTML = rows()
    .map(([title, films]) => {
      const film = (f) =>
        \`<button class="film" data-id="\${f.id}"><img src="photos/\${f.id}.jpg" alt=""><span>\${f.name}</span>\${title === 'Continue watching' ? \`<i style="--p: \${watched[f.id]}%"></i>\` : ''}</button>\`;
      return \`<section class="row"><h2>\${title}</h2><div>\${films.map(film).join('')}</div></section>\`;
    })
    .join('');
}
render();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const FILMS = [
  { id: 'stars', name: 'Under the stars', kind: 'Science', year: 2025 },
  { id: 'rocket', name: 'Ten seconds', kind: 'Science', year: 2023 },
  { id: 'city', name: 'City of glass', kind: 'Drama', year: 2026 },
  { id: 'car', name: 'The last kilometre', kind: 'Action', year: 2024 },
  { id: 'forest', name: 'What the trees say', kind: 'Nature', year: 2022 },
  { id: 'sea', name: 'Low tide', kind: 'Nature', year: 2026 },
];
const watched = { city: 40, forest: 97, sea: 5 };
let mine = JSON.parse(localStorage.getItem('mine')) ?? [];

function rows() {
  const list = [
    [
      'Continue watching',
      FILMS.filter((f) => watched[f.id] >= 3 && watched[f.id] <= 94).sort(
        (a, b) => watched[b.id] - watched[a.id],
      ),
    ],
    ['My list', mine.map((id) => FILMS.find((f) => f.id === id))],
    ['New', FILMS.filter((f) => f.year === 2026)],
  ];
  for (const kind of [...new Set(FILMS.map((f) => f.kind))].sort())
    list.push([kind, FILMS.filter((f) => f.kind === kind)]);
  return list.filter(([, films]) => films.length);
}

function render() {
  $('#rows').innerHTML = rows()
    .map(([title, films]) => {
      const film = (f) =>
        \`<button class="film" data-id="\${f.id}"><img src="photos/\${f.id}.jpg" alt=""><span>\${f.name}</span>\${title === 'Continue watching' ? \`<i style="--p: \${watched[f.id]}%"></i>\` : ''}</button>\`;
      return \`<section class="row"><h2>\${title}</h2><div>\${films.map(film).join('')}</div></section>\`;
    })
    .join('');
}
render();

let current;
function open(id) {
  current = FILMS.find((f) => f.id === id);
  $('#hero h1').textContent = current.name;
  $('#hero p').textContent = \`\${current.kind}, \${current.year}\`;
  $('#hero').style.setProperty('--pic', \`url(photos/\${id}.jpg)\`);
  $('#mine').textContent = mine.includes(id) ? '✓ My list' : '+ My list';
}
$('#mine').addEventListener('click', () => {
  mine = mine.includes(current.id)
    ? mine.filter((x) => x !== current.id)
    : [current.id, ...mine];
  localStorage.setItem('mine', JSON.stringify(mine));
  open(current.id);
  render();
});
$('#rows').addEventListener('click', (event) => {
  const film = event.target.closest('.film');
  if (film) open(film.dataset.id);
});
open('city');`, test: `return jsx({"do":[["x","[see('h1'), see('#hero p'), see('#mine')]"],["click","[data-id=\\"car\\"]"],["click","#mine"],["x","[see('h1'), see('#mine'), see('.row:nth-child(2) h2'), localStorage.getItem('mine')]"],["click","#mine"],["x","[see('#mine'), see('.row h2'), localStorage.getItem('mine')]"]]},["[\\"City of glass\\", \\"Drama, 2026\\", \\"+ My list\\"]","[\\"The last kilometre\\", \\"✓ My list\\", \\"My list\\", \\"[\\\\\\"car\\\\\\"]\\"]","[\\"+ My list\\", [\\"Continue watching\\", \\"New\\", \\"Action\\", \\"Drama\\", \\"Nature\\", \\"Science\\"], \\"[]\\"]"]);` } },
  ],
};
