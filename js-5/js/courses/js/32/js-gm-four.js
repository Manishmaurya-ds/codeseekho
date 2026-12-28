export default {
  id: 'js-gm-four',
  title: { en: 'Four in a row with a thinking opponent', hi: 'Chaar in a row, sochne wala opponent' },
  blocks: [
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `drop(columns, x, who)`: new columns, or `null` if column `x` is full (6). `four(columns, who)`: the four places `[[x, y], …]` of a row of four (all directions; first found from left to right, bottom to top), otherwise `null`.', hi: '**Step 1.** `drop(columns, x, who)`: naye columns, ya column `x` full (6) ho toh `null`. `four(columns, who)`: chaar in a row ki jagah `[[x, y], …]` (saari directions; baayein se daayein, neeche se upar pehli), warna `null`.' }, html: `<style data-cs>
@layer base {
  html { background: #12355b; } body { max-width: 350px; margin: auto; padding: 18px; color: white; font-family: system-ui, sans-serif; text-align: center; } #board { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; padding: 10px; border-radius: 20px; background: #2a6db0; } #board button { aspect-ratio: 1; padding: 0; border: 0; border-radius: 50%; background: #12355b; } #board .y { background: #ffd23f; } #board .r { background: #ee4266; } #board .win { outline: 4px solid white; } #info { font-size: 19px; }
}
</style>
<div id="board"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
// 7 columns, each a text from below: 'yr' = yellow, then red on top
let columns = Array(7).fill('');

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
// 7 columns, each a text from below: 'yr' = yellow, then red on top
let columns = Array(7).fill('');

const drop = (cols, x, who) =>
  cols[x].length < 6 ? cols.with(x, cols[x] + who) : null;
function four(cols, who) {
  for (let x = 0; x < 7; x++) {
    for (let y = 0; y < 6; y++) {
      for (const [dx, dy] of [
        [1, 0],
        [0, 1],
        [1, 1],
        [1, -1],
      ]) {
        const line = [0, 1, 2, 3].map((k) => [x + dx * k, y + dy * k]);
        if (line.every(([a, b]) => cols[a]?.[b] === who)) return line;
      }
    }
  }
  return null;
}`, test: `return jsx({"do":[["x","[drop(columns, 3, 'y'), drop(Array(7).fill('yryryr'), 0, 'y'), four(['y', 'y', 'y', 'y', '', '', ''], 'y'), four(['yyyy', '', '', '', '', '', ''], 'y').length, four(['y', 'ry', 'rry', 'rrry', '', '', ''], 'y'), four(columns, 'r')]"]]},["[[\\"\\", \\"\\", \\"\\", \\"y\\", \\"\\", \\"\\", \\"\\"], null, [[0, 0], [1, 0], [2, 0], [3, 0]], 4, [[0, 0], [1, 1], [2, 2], [3, 3]], null]"]);` } },
    { exercise: { task: { en: '**Step 2.** `choose(columns)`: the column for red (`r`), looking ahead: 1. a column with which red wins at once; 2. one with which yellow would win at once (block it); 3. never one after which yellow can win **on top of it**, if there is another; among the rest the nearest to the middle (3, 2, 4, 1, 5, 0, 6).', hi: '**Step 2.** `choose(columns)`: red (`r`) ka column, aage soch kar: 1. jisse red turant jeete; 2. jisse yellow turant jeetta (block); 3. wo nahi jiske **upar** yellow jeet jaaye, agar doosra ho; baaki mein beech ke sabse paas (3, 2, 4, 1, 5, 0, 6).' }, html: `<style data-cs>
@layer base {
  html { background: #12355b; } body { max-width: 350px; margin: auto; padding: 18px; color: white; font-family: system-ui, sans-serif; text-align: center; } #board { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; padding: 10px; border-radius: 20px; background: #2a6db0; } #board button { aspect-ratio: 1; padding: 0; border: 0; border-radius: 50%; background: #12355b; } #board .y { background: #ffd23f; } #board .r { background: #ee4266; } #board .win { outline: 4px solid white; } #info { font-size: 19px; }
}
</style>
<div id="board"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
// 7 columns, each a text from below: 'yr' = yellow, then red on top
let columns = Array(7).fill('');

const drop = (cols, x, who) =>
  cols[x].length < 6 ? cols.with(x, cols[x] + who) : null;
function four(cols, who) {
  for (let x = 0; x < 7; x++) {
    for (let y = 0; y < 6; y++) {
      for (const [dx, dy] of [
        [1, 0],
        [0, 1],
        [1, 1],
        [1, -1],
      ]) {
        const line = [0, 1, 2, 3].map((k) => [x + dx * k, y + dy * k]);
        if (line.every(([a, b]) => cols[a]?.[b] === who)) return line;
      }
    }
  }
  return null;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
// 7 columns, each a text from below: 'yr' = yellow, then red on top
let columns = Array(7).fill('');

const drop = (cols, x, who) =>
  cols[x].length < 6 ? cols.with(x, cols[x] + who) : null;
function four(cols, who) {
  for (let x = 0; x < 7; x++) {
    for (let y = 0; y < 6; y++) {
      for (const [dx, dy] of [
        [1, 0],
        [0, 1],
        [1, 1],
        [1, -1],
      ]) {
        const line = [0, 1, 2, 3].map((k) => [x + dx * k, y + dy * k]);
        if (line.every(([a, b]) => cols[a]?.[b] === who)) return line;
      }
    }
  }
  return null;
}

function choose(cols) {
  const order = [3, 2, 4, 1, 5, 0, 6].filter((x) => cols[x].length < 6);
  const wins = (list, x, who) => {
    const next = drop(list, x, who);
    return next !== null && four(next, who) !== null;
  };
  const now =
    order.find((x) => wins(cols, x, 'r')) ??
    order.find((x) => wins(cols, x, 'y'));
  if (now !== undefined) return now;
  return order.find((x) => !wins(drop(cols, x, 'r'), x, 'y')) ?? order[0];
}`, test: `return jsx({"do":[["x","[choose(columns), choose(['r', 'r', 'r', '', 'y', 'y', '']), choose(['y', 'y', 'y', '', '', 'r', 'r']), choose(['', 'y', 'yy', 'y', '', '', '']), choose(['yy', 'yr', 'yr', '', '', '', ''])]"]]},["[3, 3, 3, 4, 3]"]);` } },
    { exercise: { task: { en: '**Step 3.** The page: 42 buttons, the top row first (`y`/`r` as class). A click anywhere in a column drops yellow, then red answers. `#info`: `Your turn`, `You win!`, `Red wins`, `Draw`; the four get the class `win`. After the end nothing happens any more.', hi: '**Step 3.** Page: 42 buttons, upar ki row pehle (`y`/`r` class). Column mein kahin bhi click yellow giraye, phir red jawab de. `#info`: `Your turn`, `You win!`, `Red wins`, `Draw`; chaaron class `win`. Ant ke baad kuch nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #12355b; } body { max-width: 350px; margin: auto; padding: 18px; color: white; font-family: system-ui, sans-serif; text-align: center; } #board { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; padding: 10px; border-radius: 20px; background: #2a6db0; } #board button { aspect-ratio: 1; padding: 0; border: 0; border-radius: 50%; background: #12355b; } #board .y { background: #ffd23f; } #board .r { background: #ee4266; } #board .win { outline: 4px solid white; } #info { font-size: 19px; }
}
</style>
<div id="board"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
// 7 columns, each a text from below: 'yr' = yellow, then red on top
let columns = Array(7).fill('');

const drop = (cols, x, who) =>
  cols[x].length < 6 ? cols.with(x, cols[x] + who) : null;
function four(cols, who) {
  for (let x = 0; x < 7; x++) {
    for (let y = 0; y < 6; y++) {
      for (const [dx, dy] of [
        [1, 0],
        [0, 1],
        [1, 1],
        [1, -1],
      ]) {
        const line = [0, 1, 2, 3].map((k) => [x + dx * k, y + dy * k]);
        if (line.every(([a, b]) => cols[a]?.[b] === who)) return line;
      }
    }
  }
  return null;
}

function choose(cols) {
  const order = [3, 2, 4, 1, 5, 0, 6].filter((x) => cols[x].length < 6);
  const wins = (list, x, who) => {
    const next = drop(list, x, who);
    return next !== null && four(next, who) !== null;
  };
  const now =
    order.find((x) => wins(cols, x, 'r')) ??
    order.find((x) => wins(cols, x, 'y'));
  if (now !== undefined) return now;
  return order.find((x) => !wins(drop(cols, x, 'r'), x, 'y')) ?? order[0];
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
// 7 columns, each a text from below: 'yr' = yellow, then red on top
let columns = Array(7).fill('');

const drop = (cols, x, who) =>
  cols[x].length < 6 ? cols.with(x, cols[x] + who) : null;
function four(cols, who) {
  for (let x = 0; x < 7; x++) {
    for (let y = 0; y < 6; y++) {
      for (const [dx, dy] of [
        [1, 0],
        [0, 1],
        [1, 1],
        [1, -1],
      ]) {
        const line = [0, 1, 2, 3].map((k) => [x + dx * k, y + dy * k]);
        if (line.every(([a, b]) => cols[a]?.[b] === who)) return line;
      }
    }
  }
  return null;
}

function choose(cols) {
  const order = [3, 2, 4, 1, 5, 0, 6].filter((x) => cols[x].length < 6);
  const wins = (list, x, who) => {
    const next = drop(list, x, who);
    return next !== null && four(next, who) !== null;
  };
  const now =
    order.find((x) => wins(cols, x, 'r')) ??
    order.find((x) => wins(cols, x, 'y'));
  if (now !== undefined) return now;
  return order.find((x) => !wins(drop(cols, x, 'r'), x, 'y')) ?? order[0];
}

function render() {
  const line = four(columns, 'y') ?? four(columns, 'r');
  let out = '';
  for (let y = 5; y >= 0; y--) {
    for (let x = 0; x < 7; x++)
      out += \`<button class="\${columns[x][y] ?? ''} \${line?.some(([a, b]) => a === x && b === y) ? 'win' : ''}" aria-label="Column \${x + 1}"></button>\`;
  }
  $('#board').innerHTML = out;
  const full = columns.every((c) => c.length === 6);
  $('#info').textContent = four(columns, 'y')
    ? 'You win!'
    : four(columns, 'r')
      ? 'Red wins'
      : full
        ? 'Draw'
        : 'Your turn';
}
$('#board').addEventListener('click', (event) => {
  const i = [...$('#board').children].indexOf(event.target);
  if (i < 0 || $('#info').textContent !== 'Your turn') return;
  const next = drop(columns, i % 7, 'y');
  if (!next) return;
  columns = next;
  if (!four(columns, 'y') && columns.some((c) => c.length < 6))
    columns = drop(columns, choose(columns), 'r');
  render();
});
render();`, test: `return jsx({"do":[["x","[document.querySelectorAll('#board button').length, see('#info')]"],["click","#board button:nth-child(1)"],["x","[columns.join('|'), document.querySelector('#board button:nth-child(36)').className.trim()]"],["x","(() => { columns = ['yyy', 'rr', 'r', '', '', '', '']; render(); return true; })()"],["click","#board button:nth-child(8)"],["x","[see('#info'), document.querySelectorAll('.win').length]"],["click","#board button:nth-child(5)"],["x","columns[4]"]]},["[42, \\"Your turn\\"]","[\\"y|||r|||\\", \\"y\\"]","true","[\\"You win!\\", 4]","\\"\\""]);` } },
  ],
};
