export default {
  id: 'js-gm-story',
  title: { en: 'Stories and patience: adventure, tea stall, word search', hi: 'Kahani aur sabr: adventure, chai stall, word search' },
  blocks: [
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** `ways(story, place, bag)`: the choices that are possible now: without those that `need` something that is not in the bag, and without those whose `get` you already have. `choose(state, way)`: the new state `{ place, bag }` after a choice (new bag, the old one stays).', hi: '**Step 1.** `ways(story, place, bag)`: abhi mumkin choices: jinka `need` bag mein nahi woh nahi, jinka `get` pehle se hai woh nahi. `choose(state, way)`: choice ke baad naya state `{ place, bag }` (naya bag, purana waisa hi).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; background: #14110f; color: #efe6d8; font: 18px/1.55 Georgia, serif; } article { max-width: 460px; margin: auto; } #pic { width: 100%; height: 190px; object-fit: cover; display: block; mask-image: linear-gradient(#000 60%, transparent); } #text, #bag { padding: 0 20px; margin: 10px 0; } #ways { display: grid; gap: 8px; padding: 0 20px; } #ways button { font: inherit; font-size: 1rem; text-align: left; padding: 11px 14px; border-radius: 10px; border: 1px solid #5a4b3c; background: #241d18; color: inherit; cursor: pointer; } #ways button:hover { border-color: #e0b070; } #bag { color: #b9a487; font-size: .95rem; padding-bottom: 14px; }
}
</style>
<article><img id="pic" src="photos/forest.jpg" alt=""><p id="text"></p><div id="ways"></div><p id="bag"></p></article>`, starter: `const STORY = {
  start: {
    pic: 'forest',
    text: 'You wake up in a forest. A path leads north, something glitters in the grass.',
    ways: [
      ['Take the shiny thing', 'start', { get: 'key' }],
      ['Go north', 'hut'],
    ],
  },
  hut: {
    pic: 'hills-fog',
    text: 'An old hut. The door is locked.',
    ways: [
      ['Open the door', 'room', { need: 'key' }],
      ['Back to the forest', 'start'],
    ],
  },
  room: {
    pic: 'desk',
    text: 'On the desk lies a map of the mountains. You found the way home!',
    ways: [],
  },
};
let place = 'start';
let bag = [];

// Step 1: write here`, solution: `const STORY = {
  start: {
    pic: 'forest',
    text: 'You wake up in a forest. A path leads north, something glitters in the grass.',
    ways: [
      ['Take the shiny thing', 'start', { get: 'key' }],
      ['Go north', 'hut'],
    ],
  },
  hut: {
    pic: 'hills-fog',
    text: 'An old hut. The door is locked.',
    ways: [
      ['Open the door', 'room', { need: 'key' }],
      ['Back to the forest', 'start'],
    ],
  },
  room: {
    pic: 'desk',
    text: 'On the desk lies a map of the mountains. You found the way home!',
    ways: [],
  },
};
let place = 'start';
let bag = [];

const ways = (story, place, bag) =>
  story[place].ways.filter(
    ([, , extra = {}]) =>
      (!extra.need || bag.includes(extra.need)) && !bag.includes(extra.get),
  );
const choose = ({ bag }, [, to, extra = {}]) => ({
  place: to,
  bag: extra.get ? [...bag, extra.get] : bag,
});`, test: `return jsx({"do":[["x","[ways(STORY, 'hut', []).length, ways(STORY, 'hut', ['key']).length, ways(STORY, 'start', ['key']).map((w) => w[0]), choose({ place: 'start', bag: [] }, STORY.start.ways[0]), choose({ place: 'start', bag: ['key'] }, STORY.start.ways[1])]"]]},[["[1, 2, [\\"Go north\\"], { place: \\"start\\", bag: [\\"key\\"] }, { place: \\"hut\\", bag: [\\"key\\"] }]","[1, 2, [\\"Go north\\"], { bag: [\\"key\\"], place: \\"start\\" }, { bag: [\\"key\\"], place: \\"hut\\" }]"]]);` } },
    { exercise: { task: { en: '**Step 2.** The page: `#pic` (`photos/….jpg`), `#text`, one button per way in `#ways`, `#bag`: `Your bag: key` or `Your bag is empty`. At a place without ways: one button `Play again`. The state is stored under `story` and survives a reload.', hi: '**Step 2.** Page: `#pic` (`photos/….jpg`), `#text`, `#ways` mein har raaste ka button, `#bag`: `Your bag: key` ya `Your bag is empty`. Jahan raasta nahi: button `Play again`. State `story` mein save, reload ke baad bhi.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; background: #14110f; color: #efe6d8; font: 18px/1.55 Georgia, serif; } article { max-width: 460px; margin: auto; } #pic { width: 100%; height: 190px; object-fit: cover; display: block; mask-image: linear-gradient(#000 60%, transparent); } #text, #bag { padding: 0 20px; margin: 10px 0; } #ways { display: grid; gap: 8px; padding: 0 20px; } #ways button { font: inherit; font-size: 1rem; text-align: left; padding: 11px 14px; border-radius: 10px; border: 1px solid #5a4b3c; background: #241d18; color: inherit; cursor: pointer; } #ways button:hover { border-color: #e0b070; } #bag { color: #b9a487; font-size: .95rem; padding-bottom: 14px; }
}
</style>
<article><img id="pic" src="photos/forest.jpg" alt=""><p id="text"></p><div id="ways"></div><p id="bag"></p></article>`, starter: `const STORY = {
  start: {
    pic: 'forest',
    text: 'You wake up in a forest. A path leads north, something glitters in the grass.',
    ways: [
      ['Take the shiny thing', 'start', { get: 'key' }],
      ['Go north', 'hut'],
    ],
  },
  hut: {
    pic: 'hills-fog',
    text: 'An old hut. The door is locked.',
    ways: [
      ['Open the door', 'room', { need: 'key' }],
      ['Back to the forest', 'start'],
    ],
  },
  room: {
    pic: 'desk',
    text: 'On the desk lies a map of the mountains. You found the way home!',
    ways: [],
  },
};
let place = 'start';
let bag = [];

const ways = (story, place, bag) =>
  story[place].ways.filter(
    ([, , extra = {}]) =>
      (!extra.need || bag.includes(extra.need)) && !bag.includes(extra.get),
  );
const choose = ({ bag }, [, to, extra = {}]) => ({
  place: to,
  bag: extra.get ? [...bag, extra.get] : bag,
});

// Step 2: write here`, solution: `const STORY = {
  start: {
    pic: 'forest',
    text: 'You wake up in a forest. A path leads north, something glitters in the grass.',
    ways: [
      ['Take the shiny thing', 'start', { get: 'key' }],
      ['Go north', 'hut'],
    ],
  },
  hut: {
    pic: 'hills-fog',
    text: 'An old hut. The door is locked.',
    ways: [
      ['Open the door', 'room', { need: 'key' }],
      ['Back to the forest', 'start'],
    ],
  },
  room: {
    pic: 'desk',
    text: 'On the desk lies a map of the mountains. You found the way home!',
    ways: [],
  },
};
let place = 'start';
let bag = [];

const ways = (story, place, bag) =>
  story[place].ways.filter(
    ([, , extra = {}]) =>
      (!extra.need || bag.includes(extra.need)) && !bag.includes(extra.get),
  );
const choose = ({ bag }, [, to, extra = {}]) => ({
  place: to,
  bag: extra.get ? [...bag, extra.get] : bag,
});

({ place, bag } = JSON.parse(localStorage.getItem('story')) ?? {
  place,
  bag,
});
const area = document.querySelector('#ways');
function show() {
  const { pic, text } = STORY[place];
  document.querySelector('#pic').src = \`photos/\${pic}.jpg\`;
  document.querySelector('#text').textContent = text;
  document.querySelector('#bag').textContent = bag.length
    ? \`Your bag: \${bag.join(', ')}\`
    : 'Your bag is empty';
  const list = STORY[place].ways.length
    ? ways(STORY, place, bag)
    : [['Play again', 'start', { fresh: true }]];
  area.replaceChildren(
    ...list.map((way) => {
      const b = document.createElement('button');
      b.textContent = way[0];
      b.addEventListener('click', () => {
        ({ place, bag } = way[2]?.fresh
          ? { place: 'start', bag: [] }
          : choose({ place, bag }, way));
        localStorage.setItem('story', JSON.stringify({ place, bag }));
        show();
      });
      return b;
    }),
  );
}
show();`, test: `return jsx({"do":[["x","[see('#text').slice(0, 11), document.querySelectorAll('#ways button').length, see('#bag')]"],["click","#ways button:nth-child(2)"],["x","[place, [...document.querySelectorAll('#ways button')].map((b) => b.textContent)]"],["click","#ways button"],["click","#ways button"],["x","[see('#bag'), document.querySelectorAll('#ways button').length, localStorage.getItem('story')]"],["click","#ways button"],["click","#ways button"],["x","[place, see('#ways button'), document.querySelector('#pic').getAttribute('src')]"],["click","#ways button"],["x","[place, bag]"]]},["[\\"You wake up\\", 2, \\"Your bag is empty\\"]","[\\"hut\\", [\\"Back to the forest\\"]]","[\\"Your bag: key\\", 1, \\"{\\\\\\"place\\\\\\":\\\\\\"start\\\\\\",\\\\\\"bag\\\\\\":[\\\\\\"key\\\\\\"]}\\"]","[\\"room\\", \\"Play again\\", \\"photos/desk.jpg\\"]","[\\"start\\", []]"]);` } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** A tea stall that grows. `priceOf(i, owned)`: each further piece costs 15 % more: `Math.round(price * 1.15 ** owned[i])`. `perSecond(owned)`: the sum of `gives * owned`. `buy(state, i)`: buys if there is enough money and says whether it worked.', hi: '**Step 1.** Badhne wala chai stall. `priceOf(i, owned)`: har agla 15 % mehnga: `Math.round(price * 1.15 ** owned[i])`. `perSecond(owned)`: `gives * owned` ka jod. `buy(state, i)`: paisa ho toh kharide, bataye hua ya nahi.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #fbf3e7; color: #3b2314; font: 16px/1.4 "Avenir Next", system-ui, sans-serif; text-align: center; } header { display: flex; justify-content: space-between; align-items: baseline; } #money { font-size: 1.9rem; } #rate { color: #8a6a52; } #tea { border: 0; padding: 0; width: 150px; height: 150px; border-radius: 50%; overflow: hidden; box-shadow: 0 10px 24px #0003, 0 0 0 8px #fff; margin: 18px; cursor: pointer; transition: transform .1s; } #tea:active { transform: scale(.94); } #tea img { width: 100%; height: 100%; object-fit: cover; } #shop { list-style: none; padding: 0; display: grid; gap: 8px; text-align: left; } #shop li { background: white; border-radius: 14px; padding: 11px 14px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 1px 4px #0001; } #shop button { font: inherit; font-weight: 600; border: 0; border-radius: 10px; padding: 9px 14px; background: #b4532a; color: white; } #shop button:disabled { background: #d9c9ba; }
}
</style>
<header><strong id="money"></strong><span id="rate"></span></header><button id="tea" aria-label="Sell tea"><img src="photos/cup.jpg" alt=""></button><ul id="shop"></ul>`, starter: `const HELPERS = [
  { name: 'Helper', price: 10, gives: 1 },
  { name: 'Bigger stove', price: 60, gives: 8 },
  { name: 'Second stall', price: 400, gives: 50 },
];
const state = { money: 0, owned: [0, 0, 0] };

// Step 1: write here`, solution: `const HELPERS = [
  { name: 'Helper', price: 10, gives: 1 },
  { name: 'Bigger stove', price: 60, gives: 8 },
  { name: 'Second stall', price: 400, gives: 50 },
];
const state = { money: 0, owned: [0, 0, 0] };

const priceOf = (i, owned) =>
  Math.round(HELPERS[i].price * 1.15 ** owned[i]);
const perSecond = (owned) =>
  HELPERS.reduce((sum, h, i) => sum + h.gives * owned[i], 0);
function buy(state, i) {
  const price = priceOf(i, state.owned);
  if (state.money < price) return false;
  state.money -= price;
  state.owned[i]++;
  return true;
}`, test: 'return jsx({"do":[["x","(() => { const s = { money: 25, owned: [0, 0, 0] }; return [priceOf(0, [3, 0, 0]), perSecond([2, 1, 0]), buy(s, 0), buy(s, 0), buy(s, 0), s]; })()"]]},["[15, 10, true, true, false, { money: 3, owned: [2, 0, 0] }]"]);' } },
    { exercise: { task: { en: '**Step 2.** The page: a click on `#tea` earns ₹1 (`#money`: `₹1`, whole numbers). `#shop` shows each helper: `<li><span>Helper × 0</span><button>₹10</button></li>`, the button `disabled` as long as the money is not enough. `#rate`: `₹0 per second`; ten times a second a tenth of it is added (`setInterval`).', hi: '**Step 2.** Page: `#tea` click ₹1 kamaye (`#money`: `₹1`, poore numbers). `#shop` har helper: `<li><span>Helper × 0</span><button>₹10</button></li>`, paisa kam toh button `disabled`. `#rate`: `₹0 per second`; second mein das baar uska dasva hissa jude (`setInterval`).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #fbf3e7; color: #3b2314; font: 16px/1.4 "Avenir Next", system-ui, sans-serif; text-align: center; } header { display: flex; justify-content: space-between; align-items: baseline; } #money { font-size: 1.9rem; } #rate { color: #8a6a52; } #tea { border: 0; padding: 0; width: 150px; height: 150px; border-radius: 50%; overflow: hidden; box-shadow: 0 10px 24px #0003, 0 0 0 8px #fff; margin: 18px; cursor: pointer; transition: transform .1s; } #tea:active { transform: scale(.94); } #tea img { width: 100%; height: 100%; object-fit: cover; } #shop { list-style: none; padding: 0; display: grid; gap: 8px; text-align: left; } #shop li { background: white; border-radius: 14px; padding: 11px 14px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 1px 4px #0001; } #shop button { font: inherit; font-weight: 600; border: 0; border-radius: 10px; padding: 9px 14px; background: #b4532a; color: white; } #shop button:disabled { background: #d9c9ba; }
}
</style>
<header><strong id="money"></strong><span id="rate"></span></header><button id="tea" aria-label="Sell tea"><img src="photos/cup.jpg" alt=""></button><ul id="shop"></ul>`, starter: `const HELPERS = [
  { name: 'Helper', price: 10, gives: 1 },
  { name: 'Bigger stove', price: 60, gives: 8 },
  { name: 'Second stall', price: 400, gives: 50 },
];
const state = { money: 0, owned: [0, 0, 0] };

const priceOf = (i, owned) =>
  Math.round(HELPERS[i].price * 1.15 ** owned[i]);
const perSecond = (owned) =>
  HELPERS.reduce((sum, h, i) => sum + h.gives * owned[i], 0);
function buy(state, i) {
  const price = priceOf(i, state.owned);
  if (state.money < price) return false;
  state.money -= price;
  state.owned[i]++;
  return true;
}

// Step 2: write here`, solution: `const HELPERS = [
  { name: 'Helper', price: 10, gives: 1 },
  { name: 'Bigger stove', price: 60, gives: 8 },
  { name: 'Second stall', price: 400, gives: 50 },
];
const state = { money: 0, owned: [0, 0, 0] };

const priceOf = (i, owned) =>
  Math.round(HELPERS[i].price * 1.15 ** owned[i]);
const perSecond = (owned) =>
  HELPERS.reduce((sum, h, i) => sum + h.gives * owned[i], 0);
function buy(state, i) {
  const price = priceOf(i, state.owned);
  if (state.money < price) return false;
  state.money -= price;
  state.owned[i]++;
  return true;
}

const $ = (s) => document.querySelector(s);
$('#shop').innerHTML = HELPERS.map(
  () => '<li><span></span><button></button></li>',
).join('');
function draw() {
  $('#money').textContent = \`₹\${Math.floor(state.money)}\`;
  $('#rate').textContent = \`₹\${perSecond(state.owned)} per second\`;
  document.querySelectorAll('#shop li').forEach((li, i) => {
    li.firstElementChild.textContent = \`\${HELPERS[i].name} × \${state.owned[i]}\`;
    li.lastElementChild.textContent = \`₹\${priceOf(i, state.owned)}\`;
    li.lastElementChild.disabled = state.money < priceOf(i, state.owned);
  });
}
$('#tea').addEventListener('click', () => {
  state.money++;
  draw();
});
document.querySelectorAll('#shop button').forEach((b, i) =>
  b.addEventListener('click', () => {
    buy(state, i);
    draw();
  }),
);
setInterval(() => {
  state.money += perSecond(state.owned) / 10;
  draw();
}, 100);
draw();`, test: `return jsx({"do":[["x","[see('#money'), see('#rate'), see('#shop span'), see('#shop button'), document.querySelector('#shop button').disabled]"],["click","#tea"],["x","see('#money')"],["x","(() => { for (let i = 0; i < 10; i++) document.querySelector('#tea').click(); document.querySelector('#shop button').click(); return [see('#rate'), see('#shop span'), see('#shop button')]; })()"],["wait","700"],["x","state.money > 1.2"]]},["[\\"₹0\\", \\"₹0 per second\\", [\\"Helper × 0\\", \\"Bigger stove × 0\\", \\"Second stall × 0\\"], [\\"₹10\\", \\"₹60\\", \\"₹400\\"], true]","\\"₹1\\"","[\\"₹1 per second\\", [\\"Helper × 1\\", \\"Bigger stove × 0\\", \\"Second stall × 0\\"], [\\"₹12\\", \\"₹60\\", \\"₹400\\"]]","true"]);` } },
    { result: 5 },
    { exercise: { task: { en: `**Step 1.** \`line(rows, a, b)\`: the letters from place \`[x, y]\` to place \`[x, y]\` as \`{ word, places }\` if both lie on a straight line (across, down, diagonal, also backwards), otherwise \`null\`. \`places\` are \`'x,y'\` texts.`, hi: `**Step 1.** \`line(rows, a, b)\`: jagah \`[x, y]\` se \`[x, y]\` tak ke letters \`{ word, places }\`, agar dono seedhi line par (across, down, diagonal, ulta bhi), warna \`null\`. \`places\` \`'x,y'\` texts.` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #e8f0f7; color: #1d2f43; font: 16px/1.4 system-ui, sans-serif; text-align: center; } #letters { display: inline-grid; grid-template-columns: repeat(8, 36px); gap: 3px; background: white; padding: 10px; border-radius: 16px; box-shadow: 0 6px 20px #1d2f4320; } #letters button { width: 36px; height: 36px; border: 0; border-radius: 9px; background: none; font: 600 17px system-ui; color: inherit; cursor: pointer; } #letters .on { background: #ffd166; } #letters .hit { background: #9be3c1; } #words { list-style: none; padding: 0; display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; } #words li { background: white; padding: 5px 13px; border-radius: 999px; } #words .hit { text-decoration: line-through; background: #9be3c1; }
}
</style>
<div id="letters"></div><ul id="words"></ul><p id="msg">Tap the first and the last letter of a word.</p>`, starter: `const ROWS = [
  'MANGOXQP',
  'AKLIMEZB',
  'TRICEWUA',
  'ESPNBKTN',
  'APPLECIA',
  'VDGHEROW',
  'YFIGTUOP',
  'CJMQSVXN',
];
const WORDS = ['MANGO', 'LIME', 'RICE', 'APPLE', 'FIG', 'TEA', 'BEET'];

// Step 1: write here`, solution: `const ROWS = [
  'MANGOXQP',
  'AKLIMEZB',
  'TRICEWUA',
  'ESPNBKTN',
  'APPLECIA',
  'VDGHEROW',
  'YFIGTUOP',
  'CJMQSVXN',
];
const WORDS = ['MANGO', 'LIME', 'RICE', 'APPLE', 'FIG', 'TEA', 'BEET'];

function line(rows, [x1, y1], [x2, y2]) {
  const [dx, dy] = [x2 - x1, y2 - y1];
  if (dx && dy && Math.abs(dx) !== Math.abs(dy)) return null;
  const places = Array.from(
    { length: Math.max(Math.abs(dx), Math.abs(dy)) + 1 },
    (_, i) => [x1 + Math.sign(dx) * i, y1 + Math.sign(dy) * i],
  );
  return {
    word: places.map(([x, y]) => rows[y][x]).join(''),
    places: places.map(String),
  };
}`, test: 'return jsx({"do":[["x","[line(ROWS, [0, 0], [4, 0]).word, line(ROWS, [4, 0], [0, 0]).word, line(ROWS, [0, 2], [0, 4]), line(ROWS, [0, 0], [2, 1]), line(ROWS, [1, 1], [3, 3]).word]"]]},[["[\\"MANGO\\", \\"OGNAM\\", { word: \\"TEA\\", places: [\\"0,2\\", \\"0,3\\", \\"0,4\\"] }, null, \\"KIN\\"]","[\\"MANGO\\", \\"OGNAM\\", { places: [\\"0,2\\", \\"0,3\\", \\"0,4\\"], word: \\"TEA\\" }, null, \\"KIN\\"]"]]);' } },
    { exercise: { task: { en: '**Step 2.** The page: 64 buttons in `#letters`, the words in `#words`. The first tap marks a letter (class `on`), the second checks: found (forwards or backwards) gives the letters and the word the class `hit` and `#msg` = `Found: MANGO`; otherwise `Nothing there`. All found: `All words found!`.', hi: '**Step 2.** Page: `#letters` mein 64 buttons, words `#words` mein. Pehla tap letter mark kare (class `on`), doosra check: mila (seedha ya ulta) toh letters aur word class `hit`, `#msg` = `Found: MANGO`; warna `Nothing there`. Sab mile: `All words found!`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #e8f0f7; color: #1d2f43; font: 16px/1.4 system-ui, sans-serif; text-align: center; } #letters { display: inline-grid; grid-template-columns: repeat(8, 36px); gap: 3px; background: white; padding: 10px; border-radius: 16px; box-shadow: 0 6px 20px #1d2f4320; } #letters button { width: 36px; height: 36px; border: 0; border-radius: 9px; background: none; font: 600 17px system-ui; color: inherit; cursor: pointer; } #letters .on { background: #ffd166; } #letters .hit { background: #9be3c1; } #words { list-style: none; padding: 0; display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; } #words li { background: white; padding: 5px 13px; border-radius: 999px; } #words .hit { text-decoration: line-through; background: #9be3c1; }
}
</style>
<div id="letters"></div><ul id="words"></ul><p id="msg">Tap the first and the last letter of a word.</p>`, starter: `const ROWS = [
  'MANGOXQP',
  'AKLIMEZB',
  'TRICEWUA',
  'ESPNBKTN',
  'APPLECIA',
  'VDGHEROW',
  'YFIGTUOP',
  'CJMQSVXN',
];
const WORDS = ['MANGO', 'LIME', 'RICE', 'APPLE', 'FIG', 'TEA', 'BEET'];

function line(rows, [x1, y1], [x2, y2]) {
  const [dx, dy] = [x2 - x1, y2 - y1];
  if (dx && dy && Math.abs(dx) !== Math.abs(dy)) return null;
  const places = Array.from(
    { length: Math.max(Math.abs(dx), Math.abs(dy)) + 1 },
    (_, i) => [x1 + Math.sign(dx) * i, y1 + Math.sign(dy) * i],
  );
  return {
    word: places.map(([x, y]) => rows[y][x]).join(''),
    places: places.map(String),
  };
}

// Step 2: write here`, solution: `const ROWS = [
  'MANGOXQP',
  'AKLIMEZB',
  'TRICEWUA',
  'ESPNBKTN',
  'APPLECIA',
  'VDGHEROW',
  'YFIGTUOP',
  'CJMQSVXN',
];
const WORDS = ['MANGO', 'LIME', 'RICE', 'APPLE', 'FIG', 'TEA', 'BEET'];

function line(rows, [x1, y1], [x2, y2]) {
  const [dx, dy] = [x2 - x1, y2 - y1];
  if (dx && dy && Math.abs(dx) !== Math.abs(dy)) return null;
  const places = Array.from(
    { length: Math.max(Math.abs(dx), Math.abs(dy)) + 1 },
    (_, i) => [x1 + Math.sign(dx) * i, y1 + Math.sign(dy) * i],
  );
  return {
    word: places.map(([x, y]) => rows[y][x]).join(''),
    places: places.map(String),
  };
}

const area = document.querySelector('#letters');
const list = document.querySelector('#words');
const msg = document.querySelector('#msg');
let first = null;
area.append(
  ...ROWS.flatMap((row, y) =>
    [...row].map((letter, x) => {
      const b = document.createElement('button');
      b.textContent = letter;
      b.dataset.at = \`\${x},\${y}\`;
      return b;
    }),
  ),
);
for (const w of WORDS) {
  const li = document.createElement('li');
  li.textContent = w;
  list.append(li);
}
area.addEventListener('click', (e) => {
  const at = e.target.dataset.at;
  if (!at) return;
  if (!first) {
    first = at;
    e.target.classList.add('on');
    return;
  }
  const found = line(
    ROWS,
    first.split(',').map(Number),
    at.split(',').map(Number),
  );
  area.querySelector('.on').classList.remove('on');
  first = null;
  const back = found && [...found.word].reverse().join('');
  const word = found && WORDS.find((w) => w === found.word || w === back);
  if (!word) {
    msg.textContent = 'Nothing there';
    return;
  }
  for (const p of found.places)
    area.querySelector(\`[data-at="\${p}"]\`).classList.add('hit');
  [...list.children]
    .find((li) => li.textContent === word)
    .classList.add('hit');
  msg.textContent =
    list.querySelectorAll('.hit').length === WORDS.length
      ? 'All words found!'
      : \`Found: \${word}\`;
});`, test: `return jsx({"do":[["x","document.querySelectorAll('#letters button').length"],["click","[data-at=\\"4,0\\"]"],["click","[data-at=\\"0,0\\"]"],["x","[see('#msg'), document.querySelectorAll('#letters .hit').length, see('#words .hit')]"],["click","[data-at=\\"0,0\\"]"],["click","[data-at=\\"2,1\\"]"],["x","[see('#msg'), document.querySelectorAll('.on').length]"]]},["64","[\\"Found: MANGO\\", 5, \\"MANGO\\"]","[\\"Nothing there\\", 0]"]);` } },
  ],
};
