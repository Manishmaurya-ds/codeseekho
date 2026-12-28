export default {
  id: 'js-gm-simon',
  title: { en: 'Memory and speed: four quick games', hi: 'Memory aur speed: chaar tez games' },
  blocks: [
    { h: { en: 'Follow the lights', hi: 'Lights follow karo' } },
    { exercise: { task: { en: '`Start` begins with a sequence of one random number (0–3; take `random()`, it is a variable) and shows it: each pad gets the class `lit` for 60 ms with a pause of 30 ms. Then you repeat it by clicking. Right to the end: `#info` `Round 2`, the sequence grows by one and is shown anew. Wrong: `Game over: 1 round` (`3 rounds`: finished rounds), and `Start` begins anew. While it is shown, clicks do not count.', hi: '`Start` ek random number (0–3; `random()` lo, variable hai) ki sequence se shuru aur dikhaye: har pad 60 ms class `lit`, 30 ms pause. Phir tum click se dohrao. Poora sahi: `#info` `Round 2`, sequence ek badhe, phir dikhe. Galat: `Game over: 1 round` (`3 rounds`: poore rounds), `Start` naya. Dikhate waqt clicks nahi ginte.' }, html: `<style data-cs>
@layer base {
  html { background: #15151d; } body { padding: 20px; color: white; font-family: system-ui, sans-serif; text-align: center; } #pads { display: grid; grid-template-columns: 110px 110px; gap: 12px; justify-content: center; margin-bottom: 18px; } #pads button { height: 110px; border: 0; border-radius: 26px; background: var(--c); opacity: .35; } #pads button:nth-child(1) { --c: #ff595e; } #pads button:nth-child(2) { --c: #ffca3a; } #pads button:nth-child(3) { --c: #8ac926; } #pads button:nth-child(4) { --c: #1982c4; } #pads .lit { opacity: 1; box-shadow: 0 0 36px var(--c); } #go { padding: 13px 28px; border: 0; border-radius: 99px; font: inherit; font-weight: 700; }
}
</style>
<div id="pads"><button></button><button></button><button></button><button></button></div><button id="go">Start</button><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
let random = () => Math.floor(Math.random() * 4);`, solution: `const $ = (selector) => document.querySelector(selector);
let random = () => Math.floor(Math.random() * 4);
const pads = [...$('#pads').children];
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
let list = [];
let at = -1; // -1 = no clicks now

async function show() {
  at = -1;
  for (const n of list) {
    await pause(30);
    pads[n].classList.add('lit');
    await pause(60);
    pads[n].classList.remove('lit');
  }
  at = 0;
}
function round() {
  list.push(random());
  $('#info').textContent = \`Round \${list.length}\`;
  show();
}
$('#go').addEventListener('click', () => {
  list = [];
  round();
});
$('#pads').addEventListener('click', (event) => {
  const n = pads.indexOf(event.target);
  if (n < 0 || at < 0) return;
  if (list[at] !== n) {
    const done = list.length - 1;
    $('#info').textContent =
      \`Game over: \${done} round\${done === 1 ? '' : 's'}\`;
    at = -1;
    return;
  }
  at++;
  if (at === list.length) round();
});`, test: `return jsx({"do":[["x","(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); const next = [2, 0, 3]; random = () => next.shift(); const p = [...document.querySelectorAll('#pads button')]; document.querySelector('#go').click(); await wait(55); const lit = p.findIndex((b) => b.className === 'lit'); p[1].click(); const early = see('#info'); await wait(120); p[2].click(); const two = see('#info'); await wait(280); p[2].click(); p[0].click(); const three = see('#info'); await wait(380); p[2].click(); p[1].click(); const end = see('#info'); p[0].click(); return [lit, early, two, three, end, see('#info')]; })()"]]},["[2, \\"Round 1\\", \\"Round 2\\", \\"Round 3\\", \\"Game over: 2 rounds\\", \\"Game over: 2 rounds\\"]"]);` } },
    { h: { en: 'Whack the mole', hi: 'Mole maaro' } },
    { exercise: { task: { en: '`Start`: for `TIME` ms a mole `🐹` sits in a random hole (of 9 buttons), changing the hole every `STEP` ms, never the same twice in a row. A click on it: +1 and it is gone until the next change; a click beside: −1 (not below 0). At the end all holes are empty, the button says `Again`. While it runs, `Start` is `disabled`.', hi: '`Start`: `TIME` ms tak mole `🐹` random hole mein (9 buttons), har `STEP` ms hole badle, lagataar same nahi. Us par click: +1 aur agle badlaav tak gayab; bagal mein click: −1 (0 se kam nahi). Ant mein saare holes khaali, button `Again`. Chalte waqt `Start` `disabled`.' }, html: `<style data-cs>
@layer base {
  html { background: #6a994e; } body { padding: 18px; color: white; font-family: system-ui, sans-serif; text-align: center; } #holes { display: grid; grid-template-columns: repeat(3, 84px); gap: 12px; justify-content: center; } #holes button { height: 84px; border: 0; border-radius: 50%; background: radial-gradient(#2c1b10 60%, #4a2f1b); font-size: 44px; line-height: 1; } #go { padding: 12px 26px; border: 0; border-radius: 99px; font: inherit; font-weight: 700; } #points { font-size: 26px; }
}
</style>
<div id="holes"></div><p><b id="points">0</b> points</p><button id="go">Start</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const TIME = 700;
const STEP = 100;`, solution: `const $ = (selector) => document.querySelector(selector);
const TIME = 700;
const STEP = 100;
$('#holes').innerHTML = '<button></button>'.repeat(9);
const holes = [...$('#holes').children];
let points = 0;
let mole = -1;
let running = false;

function put(n) {
  if (mole >= 0) holes[mole].textContent = '';
  if (n >= 0) {
    mole = n;
    holes[n].textContent = '🐹';
  }
}
$('#go').addEventListener('click', () => {
  points = 0;
  running = true;
  $('#points').textContent = points;
  $('#go').disabled = true;
  const move = () => {
    let n;
    do n = Math.floor(Math.random() * 9);
    while (n === mole);
    put(n);
  };
  move();
  const timer = setInterval(move, STEP);
  setTimeout(() => {
    clearInterval(timer);
    put(-1);
    running = false;
    $('#go').disabled = false;
    $('#go').textContent = 'Again';
  }, TIME);
});
$('#holes').addEventListener('click', (event) => {
  if (!running || !event.target.matches('button')) return;
  const hit = event.target.textContent !== '';
  points = Math.max(0, points + (hit ? 1 : -1));
  $('#points').textContent = points;
  if (hit) event.target.textContent = '';
});`, test: `return jsx({"do":[["x","(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); document.querySelector('#go').click(); const find = () => holes.find((h) => h.textContent); const r = [holes.filter((h) => h.textContent).length, document.querySelector('#go').disabled]; find().click(); r.push(see('#points')); holes[0].click(); r.push(see('#points')); holes[1].click(); r.push(see('#points')); await wait(250); r.push(holes.filter((h) => h.textContent).length); await wait(600); return [...r, holes.filter((h) => h.textContent).length, see('#go')]; })()"]]},["[1, true, \\"1\\", \\"0\\", \\"0\\", 1, 0, \\"Again\\"]"]);` } },
    { h: { en: 'Reaction test', hi: 'Reaction test' } },
    { exercise: { task: { en: 'States of `#field`: `Click to start` → (click) class `wait`, `Wait for green …` → after a random time between `MIN` and `MAX` ms class `now`, `Click!` → (click) `243 ms, click to start` (rounded, no class). A click while it is red: `Too early! Click to start`. `#best` shows `Best: 243 ms` (kept in `localStorage`, `best`).', hi: '`#field` ke states: `Click to start` → (click) class `wait`, `Wait for green …` → `MIN` aur `MAX` ms ke beech random time baad class `now`, `Click!` → (click) `243 ms, click to start` (round, class nahi). Laal mein click: `Too early! Click to start`. `#best` `Best: 243 ms` (`localStorage`, `best`).' }, html: `<style data-cs>
@layer base {
  html { background: #202431; } body { padding: 18px; color: white; font-family: system-ui, sans-serif; text-align: center; } #field { width: 100%; height: 230px; border: 0; border-radius: 30px; background: #3a4160; color: white; font: 700 26px system-ui; } #field.wait { background: #c1121f; } #field.now { background: #2a9d4a; }
}
</style>
<button id="field">Click to start</button><p id="best"></p>`, starter: `const field = document.querySelector('#field');
const MIN = 60;
const MAX = 120;`, solution: `const field = document.querySelector('#field');
const MIN = 60;
const MAX = 120;
let state = 'start';
let timer;
let since;

function set(next, text) {
  state = next;
  field.className = next === 'start' ? '' : next;
  field.textContent = text;
}
function showBest() {
  const best = localStorage.getItem('best');
  document.querySelector('#best').textContent = best
    ? \`Best: \${best} ms\`
    : '';
}
field.addEventListener('click', () => {
  if (state === 'start') {
    set('wait', 'Wait for green …');
    timer = setTimeout(
      () => {
        since = performance.now();
        set('now', 'Click!');
      },
      MIN + Math.random() * (MAX - MIN),
    );
  } else if (state === 'wait') {
    clearTimeout(timer);
    set('start', 'Too early! Click to start');
  } else {
    const ms = Math.round(performance.now() - since);
    localStorage.setItem(
      'best',
      Math.min(ms, Number(localStorage.getItem('best')) || Infinity),
    );
    set('start', \`\${ms} ms, click to start\`);
    showBest();
  }
});
showBest();`, test: `return jsx({"do":[["click","#field"],["x","[see('#field'), document.querySelector('#field').className]"],["click","#field"],["wait","180"],["x","[see('#field'), document.querySelector('#field').className]"],["click","#field"],["wait","190"],["x","[see('#field'), document.querySelector('#field').className]"],["click","#field"],["x","[/^\\\\d+ ms, click to start$/.test(see('#field')), /^Best: \\\\d+ ms$/.test(see('#best')), document.querySelector('#field').className]"]]},["[\\"Wait for green …\\", \\"wait\\"]","[\\"Too early! Click to start\\", \\"\\"]","[\\"Click!\\", \\"now\\"]","[true, true, \\"\\"]"]);` } },
    { h: { en: 'Typing race', hi: 'Typing race' } },
    { exercise: { task: { en: '`TEXT` appears as one `<span>` per sign: typed right `ok`, wrong `bad`, the next one `now`. The clock starts with the first sign. When the whole text stands there without a mistake: `#info` `52 words per minute, 96% right`: words = signs / 5; right = share of the pressed signs that were right at that moment (count each added sign; deleting does not count); the field is `disabled`.', hi: '`TEXT` har sign ka ek `<span>`: sahi `ok`, galat `bad`, agla `now`. Ghadi pehle sign se. Poora text bina galti: `#info` `52 words per minute, 96% right`: words = signs / 5; right = dabaye signs mein sahi ka hissa (har jude sign ko gino; delete nahi); field `disabled`.' }, html: `<style data-cs>
@layer base {
  html { background: #fbfaf5; } body { max-width: 430px; margin: auto; padding: 22px; color: #a9a294; font: 22px/1.6 ui-monospace, Menlo, monospace; } #text .ok { color: #26231c; } #text .bad { background: #ffd4cf; color: #b3261e; } #text .now { border-bottom: 3px solid #26231c; } #t { box-sizing: border-box; width: 100%; padding: 13px; border: 2px solid #ded8c9; border-radius: 12px; font: inherit; font-size: 18px; } #info { font: 17px system-ui, sans-serif; color: #26231c; }
}
</style>
<p id="text"></p><input id="t" autocomplete="off" spellcheck="false"><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const TEXT = 'tea and code';`, solution: `const $ = (selector) => document.querySelector(selector);
const TEXT = 'tea and code';
let start = 0;
let pressed = 0;
let good = 0;
let before = '';

function render(typed) {
  $('#text').innerHTML = [...TEXT]
    .map(
      (c, i) =>
        \`<span class="\${i < typed.length ? (typed[i] === c ? 'ok' : 'bad') : i === typed.length ? 'now' : ''}">\${c}</span>\`,
    )
    .join('');
}
$('#t').addEventListener('input', () => {
  const typed = $('#t').value;
  if (!start) start = performance.now();
  for (let i = before.length; i < typed.length; i++) {
    pressed++;
    if (typed[i] === TEXT[i]) good++;
  }
  before = typed;
  render(typed);
  if (typed !== TEXT) return;
  const minutes = (performance.now() - start) / 60000;
  $('#info').textContent =
    \`\${Math.round(TEXT.length / 5 / minutes)} words per minute, \${Math.round((good / pressed) * 100)}% right\`;
  $('#t').disabled = true;
});
render('');`, test: `return jsx({"do":[["x","(async () => { const f = document.querySelector('#t'); const set = (v) => { f.value = v; f.dispatchEvent(new Event('input')); }; const r = [document.querySelectorAll('#text span').length, see('.now')]; set('t'); set('tx'); r.push(document.querySelectorAll('.ok').length, document.querySelectorAll('.bad').length); await new Promise((x) => setTimeout(x, 120)); set('t'); for (let i = 2; i <= 12; i++) set('tea and code'.slice(0, i)); return [...r, /^\\\\d+ words per minute, 92% right$/.test(see('#info')), f.disabled]; })()"]]},["[12, \\"t\\", 1, 1, true, true]"]);` } },
  ],
};
