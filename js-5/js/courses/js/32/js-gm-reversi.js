export default {
  id: 'js-gm-reversi',
  title: { en: 'Turn them over (Reversi)', hi: 'Palto (Reversi)' },
  blocks: [
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `flips(board, i, who)`: which places are turned over if `who` puts a stone on `i`? In all 8 directions: a row of foreign stones that ends with an own one. Field not empty: an empty list. Ascending.', hi: '**Step 1.** `flips(board, i, who)`: `who` `i` par patthar rakhe toh kaunsi jagah palten? Saari 8 directions: paraye pattharon ki line jo apne par khatam. Field khaali nahi: khaali list. Chhote se bade.' }, html: `<style data-cs>
@layer base {
  html { background: #0b3d2e; } body { max-width: 340px; margin: auto; padding: 16px; color: white; font-family: system-ui, sans-serif; text-align: center; } #board { display: grid; grid-template-columns: repeat(6, 1fr); gap: 3px; } #board button { aspect-ratio: 1; padding: 0; border: 0; border-radius: 6px; background: #14735a; } #board .b::after, #board .w::after { content: ""; display: block; width: 78%; height: 78%; margin: auto; border-radius: 50%; background: #111; box-shadow: 0 3px 5px #0007; } #board .w::after { background: #f6f6f0; } #board .can { box-shadow: inset 0 0 0 3px #ffffff55; }
}
</style>
<div id="board"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const N = 6;
let board = '..............wb....bw..............'; // b = black (you), w = white

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const N = 6;
let board = '..............wb....bw..............'; // b = black (you), w = white

function flips(b, i, who) {
  if (b[i] !== '.') return [];
  const other = who === 'b' ? 'w' : 'b';
  const out = [];
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ]) {
    const line = [];
    let [x, y] = [(i % N) + dx, Math.floor(i / N) + dy];
    while (x >= 0 && x < N && y >= 0 && y < N && b[y * N + x] === other) {
      line.push(y * N + x);
      x += dx;
      y += dy;
    }
    if (
      line.length &&
      x >= 0 &&
      x < N &&
      y >= 0 &&
      y < N &&
      b[y * N + x] === who
    )
      out.push(...line);
  }
  return out.sort((p, q) => p - q);
}`, test: `return jsx({"do":[["x","[flips(board, 8, 'b'), flips(board, 0, 'b'), flips(board, 14, 'b'), flips('bww...'.padEnd(36, '.'), 3, 'b'), flips(board, 9, 'w')]"]]},["[[14], [], [], [1, 2], [15]]"]);` } },
    { exercise: { task: { en: `**Step 2.** \`play(board, i, who)\`: the new board. \`reply(board)\`: white's best place: corners first (0, 5, 30, 35), otherwise the one that turns most stones (equal: the first), \`-1\` if there is none.`, hi: '**Step 2.** `play(board, i, who)`: naya board. `reply(board)`: white ki best jagah: pehle corners (0, 5, 30, 35), warna jo sabse zyada palte (barabar: pehli), na ho toh `-1`.' }, html: `<style data-cs>
@layer base {
  html { background: #0b3d2e; } body { max-width: 340px; margin: auto; padding: 16px; color: white; font-family: system-ui, sans-serif; text-align: center; } #board { display: grid; grid-template-columns: repeat(6, 1fr); gap: 3px; } #board button { aspect-ratio: 1; padding: 0; border: 0; border-radius: 6px; background: #14735a; } #board .b::after, #board .w::after { content: ""; display: block; width: 78%; height: 78%; margin: auto; border-radius: 50%; background: #111; box-shadow: 0 3px 5px #0007; } #board .w::after { background: #f6f6f0; } #board .can { box-shadow: inset 0 0 0 3px #ffffff55; }
}
</style>
<div id="board"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const N = 6;
let board = '..............wb....bw..............'; // b = black (you), w = white

function flips(b, i, who) {
  if (b[i] !== '.') return [];
  const other = who === 'b' ? 'w' : 'b';
  const out = [];
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ]) {
    const line = [];
    let [x, y] = [(i % N) + dx, Math.floor(i / N) + dy];
    while (x >= 0 && x < N && y >= 0 && y < N && b[y * N + x] === other) {
      line.push(y * N + x);
      x += dx;
      y += dy;
    }
    if (
      line.length &&
      x >= 0 &&
      x < N &&
      y >= 0 &&
      y < N &&
      b[y * N + x] === who
    )
      out.push(...line);
  }
  return out.sort((p, q) => p - q);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const N = 6;
let board = '..............wb....bw..............'; // b = black (you), w = white

function flips(b, i, who) {
  if (b[i] !== '.') return [];
  const other = who === 'b' ? 'w' : 'b';
  const out = [];
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ]) {
    const line = [];
    let [x, y] = [(i % N) + dx, Math.floor(i / N) + dy];
    while (x >= 0 && x < N && y >= 0 && y < N && b[y * N + x] === other) {
      line.push(y * N + x);
      x += dx;
      y += dy;
    }
    if (
      line.length &&
      x >= 0 &&
      x < N &&
      y >= 0 &&
      y < N &&
      b[y * N + x] === who
    )
      out.push(...line);
  }
  return out.sort((p, q) => p - q);
}

const play = (b, i, who) => {
  const turned = new Set([i, ...flips(b, i, who)]);
  return [...b].map((c, k) => (turned.has(k) ? who : c)).join('');
};
function reply(b) {
  const worth = (i) => {
    const n = flips(b, i, 'w').length;
    return n && [0, 5, 30, 35].includes(i) ? 100 + n : n;
  };
  let best = -1;
  for (let i = 0; i < N * N; i++)
    if (worth(i) > (best < 0 ? 0 : worth(best))) best = i;
  return best;
}`, test: `return jsx({"do":[["x","[play(board, 8, 'b'), reply(play(board, 8, 'b')), reply('.bw...'.padEnd(36, '.')), reply('b'.repeat(36))]"]]},["[\\"........b.....bb....bw..............\\", 7, 0, -1]"]);` } },
    { exercise: { task: { en: '**Step 3.** The page: 36 buttons (`b`, `w`, and `can` where black can play). A click on such a place plays; white answers; if black then has no move but white has, white goes on. `#info`: `You 4 : 1`; when nobody can move `You win 20 : 16`, `White wins …` or `Draw …`.', hi: '**Step 3.** Page: 36 buttons (`b`, `w`, aur `can` jahan black chal sakta hai). Aisi jagah click chale; white jawab de; black ke paas move na ho par white ke paas ho toh white aage khele. `#info`: `You 4 : 1`; kisi ke paas move nahi: `You win 20 : 16`, `White wins …` ya `Draw …`.' }, html: `<style data-cs>
@layer base {
  html { background: #0b3d2e; } body { max-width: 340px; margin: auto; padding: 16px; color: white; font-family: system-ui, sans-serif; text-align: center; } #board { display: grid; grid-template-columns: repeat(6, 1fr); gap: 3px; } #board button { aspect-ratio: 1; padding: 0; border: 0; border-radius: 6px; background: #14735a; } #board .b::after, #board .w::after { content: ""; display: block; width: 78%; height: 78%; margin: auto; border-radius: 50%; background: #111; box-shadow: 0 3px 5px #0007; } #board .w::after { background: #f6f6f0; } #board .can { box-shadow: inset 0 0 0 3px #ffffff55; }
}
</style>
<div id="board"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const N = 6;
let board = '..............wb....bw..............'; // b = black (you), w = white

function flips(b, i, who) {
  if (b[i] !== '.') return [];
  const other = who === 'b' ? 'w' : 'b';
  const out = [];
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ]) {
    const line = [];
    let [x, y] = [(i % N) + dx, Math.floor(i / N) + dy];
    while (x >= 0 && x < N && y >= 0 && y < N && b[y * N + x] === other) {
      line.push(y * N + x);
      x += dx;
      y += dy;
    }
    if (
      line.length &&
      x >= 0 &&
      x < N &&
      y >= 0 &&
      y < N &&
      b[y * N + x] === who
    )
      out.push(...line);
  }
  return out.sort((p, q) => p - q);
}

const play = (b, i, who) => {
  const turned = new Set([i, ...flips(b, i, who)]);
  return [...b].map((c, k) => (turned.has(k) ? who : c)).join('');
};
function reply(b) {
  const worth = (i) => {
    const n = flips(b, i, 'w').length;
    return n && [0, 5, 30, 35].includes(i) ? 100 + n : n;
  };
  let best = -1;
  for (let i = 0; i < N * N; i++)
    if (worth(i) > (best < 0 ? 0 : worth(best))) best = i;
  return best;
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const N = 6;
let board = '..............wb....bw..............'; // b = black (you), w = white

function flips(b, i, who) {
  if (b[i] !== '.') return [];
  const other = who === 'b' ? 'w' : 'b';
  const out = [];
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ]) {
    const line = [];
    let [x, y] = [(i % N) + dx, Math.floor(i / N) + dy];
    while (x >= 0 && x < N && y >= 0 && y < N && b[y * N + x] === other) {
      line.push(y * N + x);
      x += dx;
      y += dy;
    }
    if (
      line.length &&
      x >= 0 &&
      x < N &&
      y >= 0 &&
      y < N &&
      b[y * N + x] === who
    )
      out.push(...line);
  }
  return out.sort((p, q) => p - q);
}

const play = (b, i, who) => {
  const turned = new Set([i, ...flips(b, i, who)]);
  return [...b].map((c, k) => (turned.has(k) ? who : c)).join('');
};
function reply(b) {
  const worth = (i) => {
    const n = flips(b, i, 'w').length;
    return n && [0, 5, 30, 35].includes(i) ? 100 + n : n;
  };
  let best = -1;
  for (let i = 0; i < N * N; i++)
    if (worth(i) > (best < 0 ? 0 : worth(best))) best = i;
  return best;
}

const can = (b, who) => [...b].some((_, i) => flips(b, i, who).length);
function render() {
  $('#board').innerHTML = [...board]
    .map(
      (c, i) =>
        \`<button class="\${c === '.' ? (flips(board, i, 'b').length ? 'can' : '') : c}" aria-label="Field \${i + 1}"></button>\`,
    )
    .join('');
  const [b, w] = ['b', 'w'].map((x) => board.split(x).length - 1);
  const over = !can(board, 'b') && !can(board, 'w');
  $('#info').textContent =
    \`\${!over ? 'You' : b > w ? 'You win' : w > b ? 'White wins' : 'Draw'} \${b} : \${w}\`;
}
$('#board').addEventListener('click', (event) => {
  const i = [...$('#board').children].indexOf(event.target);
  if (i < 0 || !flips(board, i, 'b').length) return;
  board = play(board, i, 'b');
  while (can(board, 'w')) {
    board = play(board, reply(board), 'w');
    if (can(board, 'b')) break;
  }
  render();
});
render();`, test: `return jsx({"do":[["x","[document.querySelectorAll('.can').length, see('#info')]"],["click",".can"],["x","[see('#info'), document.querySelectorAll('.b, .w').length]"],["x","(() => { for (let g = 0; g < 40 && document.querySelector('.can'); g++) document.querySelector('.can').click(); return [document.querySelectorAll('.can').length, /^(You win|White wins|Draw) \\\\d+ : \\\\d+$/.test(see('#info'))]; })()"]]},["[4, \\"You 2 : 2\\"]","[\\"You 3 : 3\\", 6]","[0, true]"]);` } },
  ],
};
