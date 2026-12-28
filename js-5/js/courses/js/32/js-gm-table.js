export default {
  id: 'js-gm-table',
  title: { en: 'Table games: pairs, higher or lower, a computer that learns you', hi: 'Table games: pairs, higher or lower, computer jo tumhe seekhta hai' },
  blocks: [
    { result: 1 },
    { exercise: { task: { en: `**Step 1.** \`deal(pics, random)\`: every picture twice, mixed with Fisher-Yates (from the end: \`j = Math.floor(random() * (i + 1))\`, swap). \`result(open, cards)\`: for the places of open cards: \`'wait'\` (fewer than two), \`'pair'\`, \`'wrong'\`.`, hi: `**Step 1.** \`deal(pics, random)\`: har picture do baar, Fisher-Yates se mix (ant se: \`j = Math.floor(random() * (i + 1))\`, swap). \`result(open, cards)\`: khule cards ki jagah ke liye: \`'wait'\` (do se kam), \`'pair'\`, \`'wrong'\`.` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: linear-gradient(160deg, #20404a, #0f252d); min-height: 380px; color: #eaf3f2; font: 16px/1.4 "Avenir Next", system-ui, sans-serif; text-align: center; } #cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px; max-width: 360px; margin: auto; } #cards button { aspect-ratio: 3/4; border: 0; border-radius: 12px; padding: 0; overflow: hidden; background: repeating-linear-gradient(45deg, #e0a458 0 8px, #d8954a 8px 16px); box-shadow: 0 5px 12px #0006, inset 0 0 0 4px #fff3; cursor: pointer; transition: transform .2s; } #cards button:active { transform: scale(.95); } #cards img { width: 100%; height: 100%; object-fit: cover; display: block; } #cards .found { opacity: .55; box-shadow: 0 0 0 3px #7ee0a5; }
}
</style>
<div id="cards"></div><p id="info"></p>`, starter: `const PICS = ['cup', 'guitar', 'cat', 'strawberry', 'cameras', 'moon'];

// Step 1: write here`, solution: `const PICS = ['cup', 'guitar', 'cat', 'strawberry', 'cameras', 'moon'];

function deal(pics, random = Math.random) {
  const cards = [...pics, ...pics];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}
function result(open, cards) {
  if (open.length < 2) return 'wait';
  return cards[open[0]] === cards[open[1]] ? 'pair' : 'wrong';
}`, test: `return jsx({"do":[["x","[deal(['a', 'b'], () => 0), deal(['a', 'b', 'c'], () => 0.99), result([1], ['a', 'a']), result([0, 1], ['a', 'a']), result([0, 1], ['a', 'b'])]"]]},["[[\\"b\\", \\"a\\", \\"b\\", \\"a\\"], [\\"a\\", \\"b\\", \\"c\\", \\"a\\", \\"b\\", \\"c\\"], \\"wait\\", \\"pair\\", \\"wrong\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** The page: 12 card buttons in `#cards`, closed ones empty with `aria-label="Closed card"`, open ones with `<img src="photos/cup.jpg" alt="cup">`. Two wrong ones close after 150 ms (clicks do not count until then); found ones get the class `found`. `#info`: `0 of 6 pairs, 0 tries`, at the end `All found in 8 tries!`. Keep the cards in `let cards`.', hi: '**Step 2.** Page: `#cards` mein 12 card buttons, band wale khaali, `aria-label="Closed card"`, khule `<img src="photos/cup.jpg" alt="cup">`. Do galat 150 ms baad band (tab tak clicks nahi); mile hue class `found`. `#info`: `0 of 6 pairs, 0 tries`, ant mein `All found in 8 tries!`. Cards `let cards` mein.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: linear-gradient(160deg, #20404a, #0f252d); min-height: 380px; color: #eaf3f2; font: 16px/1.4 "Avenir Next", system-ui, sans-serif; text-align: center; } #cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px; max-width: 360px; margin: auto; } #cards button { aspect-ratio: 3/4; border: 0; border-radius: 12px; padding: 0; overflow: hidden; background: repeating-linear-gradient(45deg, #e0a458 0 8px, #d8954a 8px 16px); box-shadow: 0 5px 12px #0006, inset 0 0 0 4px #fff3; cursor: pointer; transition: transform .2s; } #cards button:active { transform: scale(.95); } #cards img { width: 100%; height: 100%; object-fit: cover; display: block; } #cards .found { opacity: .55; box-shadow: 0 0 0 3px #7ee0a5; }
}
</style>
<div id="cards"></div><p id="info"></p>`, starter: `const PICS = ['cup', 'guitar', 'cat', 'strawberry', 'cameras', 'moon'];

function deal(pics, random = Math.random) {
  const cards = [...pics, ...pics];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}
function result(open, cards) {
  if (open.length < 2) return 'wait';
  return cards[open[0]] === cards[open[1]] ? 'pair' : 'wrong';
}

// Step 2: write here`, solution: `const PICS = ['cup', 'guitar', 'cat', 'strawberry', 'cameras', 'moon'];

function deal(pics, random = Math.random) {
  const cards = [...pics, ...pics];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}
function result(open, cards) {
  if (open.length < 2) return 'wait';
  return cards[open[0]] === cards[open[1]] ? 'pair' : 'wrong';
}

let cards = deal(PICS);
let open = [];
let found = new Set();
let tries = 0;
const area = document.querySelector('#cards');
function draw() {
  area.innerHTML = cards
    .map((p, i) => {
      const shown = open.includes(i) || found.has(p);
      return \`<button class="\${found.has(p) ? 'found' : ''}" \${shown ? '' : 'aria-label="Closed card"'}>\${shown ? \`<img src="photos/\${p}.jpg" alt="\${p}">\` : ''}</button>\`;
    })
    .join('');
  document.querySelector('#info').textContent =
    found.size === PICS.length
      ? \`All found in \${tries} tries!\`
      : \`\${found.size} of \${PICS.length} pairs, \${tries} tries\`;
}
area.addEventListener('click', (e) => {
  const i = [...area.children].indexOf(e.target.closest('button'));
  if (i < 0 || open.length === 2 || open.includes(i) || found.has(cards[i]))
    return;
  open.push(i);
  const r = result(open, cards);
  if (r !== 'wait') tries++;
  if (r === 'pair') {
    found.add(cards[i]);
    open = [];
  }
  if (r === 'wrong') {
    setTimeout(() => {
      open = [];
      draw();
    }, 150);
  }
  draw();
});
draw();`, test: `return jsx({"do":[["x","[document.querySelectorAll('#cards button').length, see('#info')]"],["x","(() => { const a = 0; const b = cards.findIndex((c, i) => i > 0 && c === cards[0]); const w = cards.findIndex((c) => c !== cards[0]); const press = (i) => document.querySelectorAll('#cards button')[i].click(); press(a); press(w); const both = document.querySelectorAll('#cards img').length; press(b); return [both, document.querySelectorAll('#cards img').length, see('#info')]; })()"],["wait","260"],["x","document.querySelectorAll('#cards img').length"],["x","(() => { const press = (i) => document.querySelectorAll('#cards button')[i].click(); for (const p of new Set(cards)) { press(cards.indexOf(p)); press(cards.lastIndexOf(p)); } return [see('#info'), document.querySelectorAll('.found').length]; })()"]]},["[12, \\"0 of 6 pairs, 0 tries\\"]","[2, 2, \\"0 of 6 pairs, 1 tries\\"]","0","[\\"All found in 7 tries!\\", 12]"]);` } },
    { result: 3 },
    { exercise: { task: { en: `**Step 1.** \`newDeck()\`: 52 cards \`{ suit, value, rank }\` (\`rank\` 0 for 2 … 12 for the ace), suit by suit. \`chance(card, deck)\`: which guess is better for the next card: \`'up'\` if more remaining cards are higher than lower, otherwise \`'down'\`.`, hi: `**Step 1.** \`newDeck()\`: 52 cards \`{ suit, value, rank }\` (\`rank\` 2 ka 0 … ace ka 12), suit ke hisaab se. \`chance(card, deck)\`: agle card ke liye behtar guess: baaki cards mein zyada bade toh \`'up'\`, warna \`'down'\`.` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 22px; background: radial-gradient(circle at 50% 30%, #2b7a55, #12402c); min-height: 330px; color: #f4fff8; font: 17px/1.4 Georgia, serif; text-align: center; } #card { display: inline-grid; place-items: center; width: 120px; height: 170px; border-radius: 14px; background: white; color: #1d1d1d; font-size: 52px; box-shadow: 0 14px 26px #0006; } #card.red { color: #c62828; } .row { margin: 20px 0; display: flex; gap: 12px; justify-content: center; } button { font: inherit; padding: 11px 24px; border: 0; border-radius: 999px; background: #f0c75e; color: #2b2205; } button:disabled { opacity: .4; }
}
</style>
<div id="table"><div id="card"></div></div><div class="row"><button id="up">Higher</button><button id="down">Lower</button></div><p id="msg"></p>`, starter: `const SUITS = ['♠', '♥', '♦', '♣'];
const VALUES = [
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  'J',
  'Q',
  'K',
  'A',
];

// Step 1: write here`, solution: `const SUITS = ['♠', '♥', '♦', '♣'];
const VALUES = [
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  'J',
  'Q',
  'K',
  'A',
];

const newDeck = () =>
  SUITS.flatMap((suit) =>
    VALUES.map((value, rank) => ({ suit, value, rank })),
  );
function chance(card, deck) {
  const higher = deck.filter((c) => c.rank > card.rank).length;
  const lower = deck.filter((c) => c.rank < card.rank).length;
  return higher > lower ? 'up' : 'down';
}`, test: 'return jsx({"do":[["x","[newDeck().length, newDeck()[12], newDeck()[13], chance({ rank: 3 }, newDeck()), chance({ rank: 9 }, newDeck()), chance({ rank: 6 }, [{ rank: 5 }, { rank: 7 }])]"]]},[["[52, { suit: \\"♠\\", value: \\"A\\", rank: 12 }, { suit: \\"♥\\", value: \\"2\\", rank: 0 }, \\"up\\", \\"down\\", \\"down\\"]","[52, { rank: 12, suit: \\"♠\\", value: \\"A\\" }, { rank: 0, suit: \\"♥\\", value: \\"2\\" }, \\"up\\", \\"down\\", \\"down\\"]"]]);' } },
    { exercise: { task: { en: '**Step 2.** The page: `let deck` (mixed), `let card`. `#card` shows for example `10♥` (class `red` for ♥ and ♦). `#up`/`#down`: the next card (`deck.pop()`); right (equal counts as right): the streak grows, `Streak: 3`; wrong: `Wrong! Your streak was 3` and the streak begins at 0 again; the best one is stored under `best` and shown behind it: `Streak: 0 (best 0)`. Deck empty: both buttons `disabled`.', hi: '**Step 2.** Page: `let deck` (mix), `let card`. `#card` jaise `10♥` (♥ ♦ ko class `red`). `#up`/`#down`: agla card (`deck.pop()`); sahi (barabar bhi sahi): streak badhe, `Streak: 3`; galat: `Wrong! Your streak was 3` aur streak phir 0; best `best` mein save, peeche dikhe: `Streak: 0 (best 0)`. Deck khaali: dono buttons `disabled`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 22px; background: radial-gradient(circle at 50% 30%, #2b7a55, #12402c); min-height: 330px; color: #f4fff8; font: 17px/1.4 Georgia, serif; text-align: center; } #card { display: inline-grid; place-items: center; width: 120px; height: 170px; border-radius: 14px; background: white; color: #1d1d1d; font-size: 52px; box-shadow: 0 14px 26px #0006; } #card.red { color: #c62828; } .row { margin: 20px 0; display: flex; gap: 12px; justify-content: center; } button { font: inherit; padding: 11px 24px; border: 0; border-radius: 999px; background: #f0c75e; color: #2b2205; } button:disabled { opacity: .4; }
}
</style>
<div id="table"><div id="card"></div></div><div class="row"><button id="up">Higher</button><button id="down">Lower</button></div><p id="msg"></p>`, starter: `const SUITS = ['♠', '♥', '♦', '♣'];
const VALUES = [
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  'J',
  'Q',
  'K',
  'A',
];

const newDeck = () =>
  SUITS.flatMap((suit) =>
    VALUES.map((value, rank) => ({ suit, value, rank })),
  );
function chance(card, deck) {
  const higher = deck.filter((c) => c.rank > card.rank).length;
  const lower = deck.filter((c) => c.rank < card.rank).length;
  return higher > lower ? 'up' : 'down';
}

// Step 2: write here`, solution: `const SUITS = ['♠', '♥', '♦', '♣'];
const VALUES = [
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  'J',
  'Q',
  'K',
  'A',
];

const newDeck = () =>
  SUITS.flatMap((suit) =>
    VALUES.map((value, rank) => ({ suit, value, rank })),
  );
function chance(card, deck) {
  const higher = deck.filter((c) => c.rank > card.rank).length;
  const lower = deck.filter((c) => c.rank < card.rank).length;
  return higher > lower ? 'up' : 'down';
}

let deck = newDeck().sort(() => Math.random() - 0.5);
let card = deck.pop();
let streak = 0;
let best = Number(localStorage.getItem('best') ?? 0);
const $ = (s) => document.querySelector(s);
function draw(message = \`Streak: \${streak} (best \${best})\`) {
  $('#card').textContent = card.value + card.suit;
  $('#card').className = '♥♦'.includes(card.suit) ? 'red' : '';
  $('#msg').textContent = message;
  $('#up').disabled = $('#down').disabled = !deck.length;
}
function guess(way) {
  const next = deck.pop();
  const right =
    way === 'up' ? next.rank >= card.rank : next.rank <= card.rank;
  card = next;
  if (right) {
    streak++;
    best = Math.max(best, streak);
    localStorage.setItem('best', best);
    draw();
  } else {
    draw(\`Wrong! Your streak was \${streak}\`);
    streak = 0;
  }
}
$('#up').addEventListener('click', () => guess('up'));
$('#down').addEventListener('click', () => guess('down'));
draw();`, test: `return jsx({"do":[["see","#msg"],["x","(() => { card = { suit: '♠', value: '5', rank: 3 }; deck = [{ suit: '♣', value: '2', rank: 0 }, { suit: '♥', value: 'K', rank: 11 }, { suit: '♦', value: '9', rank: 7 }]; return deck.length; })()"],["click","#up"],["x","[see('#card'), document.querySelector('#card').className, see('#msg')]"],["click","#up"],["click","#up"],["x","[see('#msg'), document.querySelector('#up').disabled, localStorage.getItem('best')]"]]},["\\"Streak: 0 (best 0)\\"","3","[\\"9♦\\", \\"red\\", \\"Streak: 1 (best 1)\\"]","[\\"Wrong! Your streak was 2\\", true, \\"2\\"]"]);` } },
    { result: 5 },
    { exercise: { task: { en: `**Step 1.** People are not random: after two equal moves they often do the same as last time. \`guessNext(list)\`: look at the last two moves; what did the player most often do after the same two before? No such place: the most frequent move at all; no moves: \`'rock'\`. Equal: the one that came first. \`answer(move)\`: the move that beats it.`, hi: `**Step 1.** Log random nahi: pichhle do moves ke baad aksar wahi karte hain. \`guessNext(list)\`: aakhri do moves dekho; pehle inhi do ke baad player ne sabse zyada kya kiya? Aisi jagah nahi: sabse aam move; moves nahi: \`'rock'\`. Barabar: jo pehle aaya. \`answer(move)\`: jo use haraaye.` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 24px; background: #fffaf3; color: #2d2a32; font: 17px/1.4 system-ui, sans-serif; text-align: center; } #me { display: flex; gap: 12px; justify-content: center; } #me button { width: 92px; height: 92px; border-radius: 26px; border: 0; font-size: 44px; background: linear-gradient(#ffd9b0, #ffb77a); box-shadow: 0 6px 0 #d98a4c; cursor: pointer; } #me button:active { transform: translateY(5px); box-shadow: 0 1px 0 #d98a4c; } #round { font-size: 1.2rem; min-height: 1.5em; margin-top: 24px; } meter { width: 260px; height: 14px; }
}
</style>
<div id="me"><button data-m="rock">✊</button><button data-m="paper">✋</button><button data-m="scissors">✌️</button></div><p id="round"></p><meter id="bar" min="0" max="1" value="0"></meter><p id="total"></p>`, starter: `const BEATS = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
const history = []; // your moves so far
const score = { me: 0, computer: 0, draw: 0 };

// Step 1: write here`, solution: `const BEATS = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
const history = []; // your moves so far
const score = { me: 0, computer: 0, draw: 0 };

function guessNext(list) {
  if (!list.length) return 'rock';
  const [a, b] = list.slice(-2);
  const after = [];
  if (list.length > 2)
    for (let i = 2; i < list.length; i++)
      if (list[i - 2] === a && list[i - 1] === b) after.push(list[i]);
  const pool = after.length ? after : list;
  const count = new Map();
  for (const m of pool) count.set(m, (count.get(m) ?? 0) + 1);
  return [...count].reduce((best, x) => (x[1] > best[1] ? x : best))[0];
}
const answer = (move) => Object.keys(BEATS).find((m) => BEATS[m] === move);`, test: `return jsx({"do":[["x","[guessNext([]), guessNext(['paper']), guessNext(['rock', 'rock', 'paper', 'rock', 'rock']), guessNext(['rock', 'paper', 'rock', 'scissors']), answer('rock'), answer('paper'), answer('scissors')]"]]},["[\\"rock\\", \\"paper\\", \\"paper\\", \\"rock\\", \\"paper\\", \\"scissors\\", \\"rock\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** The page: a click on a button plays: first the computer decides (`answer(guessNext(history))`), then your move is noted. `#round`: `You: rock, computer: paper. The computer wins` (`You win`, `Draw`). `#total`: `You 1 : 2 computer (1 draws)`; `#bar` shows your share of the decided rounds.', hi: '**Step 2.** Page: button click khele: pehle computer tay kare (`answer(guessNext(history))`), phir tumhara move note. `#round`: `You: rock, computer: paper. The computer wins` (`You win`, `Draw`). `#total`: `You 1 : 2 computer (1 draws)`; `#bar` faisle wale rounds mein tumhara hissa.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 24px; background: #fffaf3; color: #2d2a32; font: 17px/1.4 system-ui, sans-serif; text-align: center; } #me { display: flex; gap: 12px; justify-content: center; } #me button { width: 92px; height: 92px; border-radius: 26px; border: 0; font-size: 44px; background: linear-gradient(#ffd9b0, #ffb77a); box-shadow: 0 6px 0 #d98a4c; cursor: pointer; } #me button:active { transform: translateY(5px); box-shadow: 0 1px 0 #d98a4c; } #round { font-size: 1.2rem; min-height: 1.5em; margin-top: 24px; } meter { width: 260px; height: 14px; }
}
</style>
<div id="me"><button data-m="rock">✊</button><button data-m="paper">✋</button><button data-m="scissors">✌️</button></div><p id="round"></p><meter id="bar" min="0" max="1" value="0"></meter><p id="total"></p>`, starter: `const BEATS = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
const history = []; // your moves so far
const score = { me: 0, computer: 0, draw: 0 };

function guessNext(list) {
  if (!list.length) return 'rock';
  const [a, b] = list.slice(-2);
  const after = [];
  if (list.length > 2)
    for (let i = 2; i < list.length; i++)
      if (list[i - 2] === a && list[i - 1] === b) after.push(list[i]);
  const pool = after.length ? after : list;
  const count = new Map();
  for (const m of pool) count.set(m, (count.get(m) ?? 0) + 1);
  return [...count].reduce((best, x) => (x[1] > best[1] ? x : best))[0];
}
const answer = (move) => Object.keys(BEATS).find((m) => BEATS[m] === move);

// Step 2: write here`, solution: `const BEATS = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
const history = []; // your moves so far
const score = { me: 0, computer: 0, draw: 0 };

function guessNext(list) {
  if (!list.length) return 'rock';
  const [a, b] = list.slice(-2);
  const after = [];
  if (list.length > 2)
    for (let i = 2; i < list.length; i++)
      if (list[i - 2] === a && list[i - 1] === b) after.push(list[i]);
  const pool = after.length ? after : list;
  const count = new Map();
  for (const m of pool) count.set(m, (count.get(m) ?? 0) + 1);
  return [...count].reduce((best, x) => (x[1] > best[1] ? x : best))[0];
}
const answer = (move) => Object.keys(BEATS).find((m) => BEATS[m] === move);

const $ = (s) => document.querySelector(s);
function show() {
  $('#total').textContent =
    \`You \${score.me} : \${score.computer} computer (\${score.draw} draws)\`;
  $('#bar').value = score.me / (score.me + score.computer || 1);
}
$('#me').addEventListener('click', (e) => {
  const mine = e.target.closest('button')?.dataset.m;
  if (!mine) return;
  const theirs = answer(guessNext(history));
  history.push(mine);
  const who =
    mine === theirs ? 'draw' : BEATS[mine] === theirs ? 'me' : 'computer';
  score[who]++;
  $('#round').textContent =
    \`You: \${mine}, computer: \${theirs}. \${{ me: 'You win', computer: 'The computer wins', draw: 'Draw' }[who]}\`;
  show();
});
show();`, test: `return jsx({"do":[["see","#total"],["click","[data-m=\\"scissors\\"]"],["x","[see('#round'), see('#total')]"],["click","[data-m=\\"scissors\\"]"],["click","[data-m=\\"paper\\"]"],["x","[see('#round'), see('#total'), document.querySelector('#bar').value]"]]},["\\"You 0 : 0 computer (0 draws)\\"","[\\"You: scissors, computer: paper. You win\\", \\"You 1 : 0 computer (0 draws)\\"]","[\\"You: paper, computer: rock. You win\\", \\"You 2 : 1 computer (0 draws)\\", 0.666666666667]"]);` } },
  ],
};
