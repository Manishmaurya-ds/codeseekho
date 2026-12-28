export default {
  id: 'js-gm-strategy',
  title: { en: 'Two against each other: draughts, five in a row, boxes', hi: 'Ek doosre ke khilaaf: draughts, five in a row, boxes' },
  blocks: [
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** `movesOf(board, x, y)`: all moves of a piece `{ x, y, hit }`: diagonally one step forward into an empty field (`hit: null`), or a jump over a piece of the other colour into the empty field behind it (`hit: [x, y]`). Kings (big letters) also move backwards. If the piece can jump, give only the jumps.', hi: '**Step 1.** `movesOf(board, x, y)`: piece ke saare moves `{ x, y, hit }`: diagonal ek step aage khaali field mein (`hit: null`), ya doosre rang ke piece ke upar jump (`hit: [x, y]`). Kings (bade letters) peeche bhi. Jump mumkin ho toh sirf jumps.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #24323b; color: #eef3f5; font: 16px/1.4 system-ui, sans-serif; text-align: center; } #board { display: inline-grid; grid-template-columns: repeat(8, 40px); border: 8px solid #4d2f1c; border-radius: 10px; } #board button { width: 40px; height: 40px; border: 0; padding: 0; background: #ecd9b8; display: grid; place-items: center; } #board button.dark { background: #9a6a43; cursor: pointer; } #board i { width: 30px; height: 30px; border-radius: 50%; box-shadow: inset 0 0 0 4px #0002, 0 3px 4px #0006; font: 700 16px/30px serif; } #board .w i { background: #f7f1e6; color: #a33; } #board .b i { background: #2c2320; color: #e0b75c; } #board .on { box-shadow: inset 0 0 0 3px #ffd166; } #board .to { box-shadow: inset 0 0 0 3px #7ee08a; }
}
</style>
<div id="board"></div><p id="who"></p>`, starter: `// w, b = pieces, W, B = kings, . = empty; white moves up and begins
let board = [
  '.b.b.b.b',
  'b.b.b.b.',
  '.b.b.b.b',
  '........',
  '........',
  'w.w.w.w.',
  '.w.w.w.w',
  'w.w.w.w.',
];
let turn = 'w';
let from = null;

// Step 1: write here`, solution: `// w, b = pieces, W, B = kings, . = empty; white moves up and begins
let board = [
  '.b.b.b.b',
  'b.b.b.b.',
  '.b.b.b.b',
  '........',
  '........',
  'w.w.w.w.',
  '.w.w.w.w',
  'w.w.w.w.',
];
let turn = 'w';
let from = null;

function movesOf(board, x, y) {
  const piece = board[y][x];
  if (piece === '.') return [];
  const mine = piece.toLowerCase();
  const rows = piece === 'w' ? [-1] : piece === 'b' ? [1] : [-1, 1];
  const steps = [];
  const jumps = [];
  for (const dy of rows) {
    for (const dx of [-1, 1]) {
      const near = board[y + dy]?.[x + dx];
      if (near === '.') steps.push({ x: x + dx, y: y + dy, hit: null });
      else if (
        near &&
        near.toLowerCase() !== mine &&
        board[y + 2 * dy]?.[x + 2 * dx] === '.'
      )
        jumps.push({ x: x + 2 * dx, y: y + 2 * dy, hit: [x + dx, y + dy] });
    }
  }
  return jumps.length ? jumps : steps;
}`, test: `return jsx({"do":[["x","[movesOf(board, 0, 5), movesOf(board, 1, 6), movesOf(['...', '.b.', 'w..'], 0, 2), movesOf(['.', 'W', '.'].map((c) => \`.\${c}.\`), 1, 1).length]"]]},[["[[{ x: 1, y: 4, hit: null }], [], [{ x: 2, y: 0, hit: [1, 1] }], 4]","[[{ hit: null, x: 1, y: 4 }], [], [{ hit: [1, 1], x: 2, y: 0 }], 4]"]]);` } },
    { exercise: { task: { en: '**Step 2.** The page: 64 buttons (`data-x`, `data-y`, dark ones class `dark`, pieces class `w` or `b` with an `<i>`, kings with `♛` in it). Click a piece of whose turn it is (class `on`, its targets class `to`), click a target. A piece that reaches the last row becomes a king. `#who`: `White to move` / `Black to move`; if one side has no piece left: `White wins` / `Black wins`.', hi: '**Step 2.** Page: 64 buttons (`data-x`, `data-y`, dark class `dark`, pieces class `w`/`b` aur `<i>`, kings mein `♛`). Jiski baari uske piece par click (class `on`, targets class `to`), phir target. Aakhri row par king. `#who`: `White to move` / `Black to move`; ek side khatam: `White wins` / `Black wins`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #24323b; color: #eef3f5; font: 16px/1.4 system-ui, sans-serif; text-align: center; } #board { display: inline-grid; grid-template-columns: repeat(8, 40px); border: 8px solid #4d2f1c; border-radius: 10px; } #board button { width: 40px; height: 40px; border: 0; padding: 0; background: #ecd9b8; display: grid; place-items: center; } #board button.dark { background: #9a6a43; cursor: pointer; } #board i { width: 30px; height: 30px; border-radius: 50%; box-shadow: inset 0 0 0 4px #0002, 0 3px 4px #0006; font: 700 16px/30px serif; } #board .w i { background: #f7f1e6; color: #a33; } #board .b i { background: #2c2320; color: #e0b75c; } #board .on { box-shadow: inset 0 0 0 3px #ffd166; } #board .to { box-shadow: inset 0 0 0 3px #7ee08a; }
}
</style>
<div id="board"></div><p id="who"></p>`, starter: `// w, b = pieces, W, B = kings, . = empty; white moves up and begins
let board = [
  '.b.b.b.b',
  'b.b.b.b.',
  '.b.b.b.b',
  '........',
  '........',
  'w.w.w.w.',
  '.w.w.w.w',
  'w.w.w.w.',
];
let turn = 'w';
let from = null;

function movesOf(board, x, y) {
  const piece = board[y][x];
  if (piece === '.') return [];
  const mine = piece.toLowerCase();
  const rows = piece === 'w' ? [-1] : piece === 'b' ? [1] : [-1, 1];
  const steps = [];
  const jumps = [];
  for (const dy of rows) {
    for (const dx of [-1, 1]) {
      const near = board[y + dy]?.[x + dx];
      if (near === '.') steps.push({ x: x + dx, y: y + dy, hit: null });
      else if (
        near &&
        near.toLowerCase() !== mine &&
        board[y + 2 * dy]?.[x + 2 * dx] === '.'
      )
        jumps.push({ x: x + 2 * dx, y: y + 2 * dy, hit: [x + dx, y + dy] });
    }
  }
  return jumps.length ? jumps : steps;
}

// Step 2: write here`, solution: `// w, b = pieces, W, B = kings, . = empty; white moves up and begins
let board = [
  '.b.b.b.b',
  'b.b.b.b.',
  '.b.b.b.b',
  '........',
  '........',
  'w.w.w.w.',
  '.w.w.w.w',
  'w.w.w.w.',
];
let turn = 'w';
let from = null;

function movesOf(board, x, y) {
  const piece = board[y][x];
  if (piece === '.') return [];
  const mine = piece.toLowerCase();
  const rows = piece === 'w' ? [-1] : piece === 'b' ? [1] : [-1, 1];
  const steps = [];
  const jumps = [];
  for (const dy of rows) {
    for (const dx of [-1, 1]) {
      const near = board[y + dy]?.[x + dx];
      if (near === '.') steps.push({ x: x + dx, y: y + dy, hit: null });
      else if (
        near &&
        near.toLowerCase() !== mine &&
        board[y + 2 * dy]?.[x + 2 * dx] === '.'
      )
        jumps.push({ x: x + 2 * dx, y: y + 2 * dy, hit: [x + dx, y + dy] });
    }
  }
  return jumps.length ? jumps : steps;
}

const area = document.querySelector('#board');
function draw() {
  const targets = from
    ? movesOf(board, ...from).map((m) => \`\${m.x},\${m.y}\`)
    : [];
  area.innerHTML = board
    .flatMap((row, y) =>
      [...row].map((c, x) => {
        const on = from?.[0] === x && from[1] === y;
        const classes = [
          (x + y) % 2 ? 'dark' : '',
          c === '.' ? '' : c.toLowerCase(),
          on ? 'on' : '',
          targets.includes(\`\${x},\${y}\`) ? 'to' : '',
        ]
          .filter(Boolean)
          .join(' ');
        const piece =
          c === '.' ? '' : \`<i>\${c === c.toUpperCase() ? '♛' : ''}</i>\`;
        return \`<button class="\${classes}" data-x="\${x}" data-y="\${y}" aria-label="\${x},\${y}">\${piece}</button>\`;
      }),
    )
    .join('');
  const all = board.join('').toLowerCase();
  document.querySelector('#who').textContent = !all.includes('b')
    ? 'White wins'
    : !all.includes('w')
      ? 'Black wins'
      : \`\${turn === 'w' ? 'White' : 'Black'} to move\`;
}
function go(target) {
  const cells = board.map((r) => [...r]);
  const [x, y] = from;
  let piece = cells[y][x];
  if (target.y === (turn === 'w' ? 0 : board.length - 1))
    piece = piece.toUpperCase();
  cells[y][x] = '.';
  if (target.hit) cells[target.hit[1]][target.hit[0]] = '.';
  cells[target.y][target.x] = piece;
  board = cells.map((r) => r.join(''));
  turn = turn === 'w' ? 'b' : 'w';
}
area.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const [x, y] = [Number(b.dataset.x), Number(b.dataset.y)];
  const target =
    from && movesOf(board, ...from).find((m) => m.x === x && m.y === y);
  if (target) {
    go(target);
    from = null;
  } else from = board[y][x].toLowerCase() === turn ? [x, y] : null;
  draw();
});
draw();`, test: `return jsx({"do":[["x","[document.querySelectorAll('.w').length, document.querySelectorAll('.b').length, see('#who')]"],["click","[data-x=\\"2\\"][data-y=\\"5\\"]"],["x","document.querySelectorAll('.to').length"],["click","[data-x=\\"3\\"][data-y=\\"4\\"]"],["x","[see('#who'), board[4]]"],["click","[data-x=\\"0\\"][data-y=\\"5\\"]"],["x","document.querySelectorAll('.on').length"],["x","(() => { board = ['........', '..b.....', '.w......', '........', '........', '........', '........', '........']; turn = 'w'; from = null; const c = (x, y) => document.querySelector(\`[data-x=\\"\${x}\\"][data-y=\\"\${y}\\"]\`).click(); c(1, 2); c(1, 2); c(3, 0); return [board[0], see('#who')]; })()"]]},["[12, 12, \\"White to move\\"]","2","[\\"Black to move\\", \\"...w....\\"]","0","[\\"...W....\\", \\"White wins\\"]"]);` } },
    { result: 3 },
    { exercise: { task: { en: `**Step 1.** Five in a row. \`rowLength(cells, i, who)\`: if \`who\` puts a stone on field \`i\`, how long is the longest straight row through it (4 directions)? \`think(cells)\`: the computer (\`'o'\`) values each empty field: \`rowLength\` for itself · 10 (+ 5000 if 5) plus for \`'x'\` · 9 (+ 2000 if 5, + 300 if 4), minus the distance to the middle (rows + columns) / 100; the field with the biggest value, the first one if equal.`, hi: `**Step 1.** Five in a row. \`rowLength(cells, i, who)\`: \`who\` field \`i\` par stone rakhe toh usse guzarti sabse lambi seedhi row (4 directions)? \`think(cells)\`: computer (\`'o'\`) har khaali field ko value de: apna \`rowLength\` · 10 (+ 5000 agar 5), plus \`'x'\` ka · 9 (+ 2000 agar 5, + 300 agar 4), minus beech se doori (rows + columns) / 100; sabse badi value, barabar: pehla.` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #e9e2d2; color: #3a2d1d; font: 16px/1.4 Georgia, serif; text-align: center; } #go { display: inline-grid; grid-template-columns: repeat(11, 28px); padding: 8px; background: #d9a860; border-radius: 10px; box-shadow: 0 8px 20px #0003; } #go button { width: 28px; height: 28px; border: 0; padding: 0; background: linear-gradient(#7a5426, #7a5426) center/100% 1px no-repeat, linear-gradient(#7a5426, #7a5426) center/1px 100% no-repeat; display: grid; place-items: center; cursor: pointer; } #go .x::after, #go .o::after { content: ""; width: 23px; height: 23px; border-radius: 50%; box-shadow: 0 2px 3px #0006; } #go .x::after { background: radial-gradient(circle at 35% 30%, #777, #111 60%); } #go .o::after { background: radial-gradient(circle at 35% 30%, #fff, #d8d3c8 80%); } #go .last::after { outline: 2px solid #c8362b; } #new { font: inherit; padding: 8px 18px; border-radius: 999px; border: 0; background: #3a2d1d; color: white; }
}
</style>
<div id="go"></div><p id="info"></p><button id="new">New game</button>`, starter: `const N = 11;
let cells = Array(N * N).fill('');
let last = -1;

// Step 1: write here`, solution: `const N = 11;
let cells = Array(N * N).fill('');
let last = -1;

function rowLength(cells, i, who) {
  const [x, y] = [i % N, Math.floor(i / N)];
  const count = (dx, dy) => {
    let n = 0;
    for (
      let a = x + dx, b = y + dy;
      a >= 0 && a < N && b >= 0 && b < N && cells[b * N + a] === who;
      a += dx, b += dy
    )
      n++;
    return n;
  };
  return Math.max(
    ...[
      [1, 0],
      [0, 1],
      [1, 1],
      [1, -1],
    ].map(([dx, dy]) => 1 + count(dx, dy) + count(-dx, -dy)),
  );
}
function think(cells) {
  const middle = (N - 1) / 2;
  let best = [-1, -Infinity];
  cells.forEach((c, i) => {
    if (c) return;
    const own = rowLength(cells, i, 'o');
    const other = rowLength(cells, i, 'x');
    const far =
      Math.abs((i % N) - middle) + Math.abs(Math.floor(i / N) - middle);
    const value =
      own * 10 +
      (own >= 5 ? 5000 : 0) +
      other * 9 +
      (other >= 5 ? 2000 : other === 4 ? 300 : 0) -
      far / 100;
    if (value > best[1]) best = [i, value];
  });
  return best[0];
}`, test: `return jsx({"do":[["x","(() => { const c = Array(N * N).fill(''); c[0] = c[1] = c[3] = 'x'; const four = Array(N * N).fill(''); for (const i of [24, 25, 26, 27]) four[i] = 'x'; four[28] = 'o'; return [rowLength(c, 2, 'x'), rowLength(c, 12, 'x'), think(Array(N * N).fill('')), think(four)]; })()"]]},["[4, 2, 60, 23]"]);` } },
    { exercise: { task: { en: '**Step 2.** The page: 121 buttons in `#go`, classes `x` (you) and `o`; your click sets a stone, the computer answers; its stone gets the class `last`. `#info`: `You have black`, `You win!`, `The computer wins`; after that no more stones. `#new` starts again.', hi: '**Step 2.** Page: `#go` mein 121 buttons, classes `x` (tum) aur `o`; tumhara click stone rakhe, computer jawab de; uska stone class `last`. `#info`: `You have black`, `You win!`, `The computer wins`; phir stones band. `#new` naya.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #e9e2d2; color: #3a2d1d; font: 16px/1.4 Georgia, serif; text-align: center; } #go { display: inline-grid; grid-template-columns: repeat(11, 28px); padding: 8px; background: #d9a860; border-radius: 10px; box-shadow: 0 8px 20px #0003; } #go button { width: 28px; height: 28px; border: 0; padding: 0; background: linear-gradient(#7a5426, #7a5426) center/100% 1px no-repeat, linear-gradient(#7a5426, #7a5426) center/1px 100% no-repeat; display: grid; place-items: center; cursor: pointer; } #go .x::after, #go .o::after { content: ""; width: 23px; height: 23px; border-radius: 50%; box-shadow: 0 2px 3px #0006; } #go .x::after { background: radial-gradient(circle at 35% 30%, #777, #111 60%); } #go .o::after { background: radial-gradient(circle at 35% 30%, #fff, #d8d3c8 80%); } #go .last::after { outline: 2px solid #c8362b; } #new { font: inherit; padding: 8px 18px; border-radius: 999px; border: 0; background: #3a2d1d; color: white; }
}
</style>
<div id="go"></div><p id="info"></p><button id="new">New game</button>`, starter: `const N = 11;
let cells = Array(N * N).fill('');
let last = -1;

function rowLength(cells, i, who) {
  const [x, y] = [i % N, Math.floor(i / N)];
  const count = (dx, dy) => {
    let n = 0;
    for (
      let a = x + dx, b = y + dy;
      a >= 0 && a < N && b >= 0 && b < N && cells[b * N + a] === who;
      a += dx, b += dy
    )
      n++;
    return n;
  };
  return Math.max(
    ...[
      [1, 0],
      [0, 1],
      [1, 1],
      [1, -1],
    ].map(([dx, dy]) => 1 + count(dx, dy) + count(-dx, -dy)),
  );
}
function think(cells) {
  const middle = (N - 1) / 2;
  let best = [-1, -Infinity];
  cells.forEach((c, i) => {
    if (c) return;
    const own = rowLength(cells, i, 'o');
    const other = rowLength(cells, i, 'x');
    const far =
      Math.abs((i % N) - middle) + Math.abs(Math.floor(i / N) - middle);
    const value =
      own * 10 +
      (own >= 5 ? 5000 : 0) +
      other * 9 +
      (other >= 5 ? 2000 : other === 4 ? 300 : 0) -
      far / 100;
    if (value > best[1]) best = [i, value];
  });
  return best[0];
}

// Step 2: write here`, solution: `const N = 11;
let cells = Array(N * N).fill('');
let last = -1;

function rowLength(cells, i, who) {
  const [x, y] = [i % N, Math.floor(i / N)];
  const count = (dx, dy) => {
    let n = 0;
    for (
      let a = x + dx, b = y + dy;
      a >= 0 && a < N && b >= 0 && b < N && cells[b * N + a] === who;
      a += dx, b += dy
    )
      n++;
    return n;
  };
  return Math.max(
    ...[
      [1, 0],
      [0, 1],
      [1, 1],
      [1, -1],
    ].map(([dx, dy]) => 1 + count(dx, dy) + count(-dx, -dy)),
  );
}
function think(cells) {
  const middle = (N - 1) / 2;
  let best = [-1, -Infinity];
  cells.forEach((c, i) => {
    if (c) return;
    const own = rowLength(cells, i, 'o');
    const other = rowLength(cells, i, 'x');
    const far =
      Math.abs((i % N) - middle) + Math.abs(Math.floor(i / N) - middle);
    const value =
      own * 10 +
      (own >= 5 ? 5000 : 0) +
      other * 9 +
      (other >= 5 ? 2000 : other === 4 ? 300 : 0) -
      far / 100;
    if (value > best[1]) best = [i, value];
  });
  return best[0];
}

const area = document.querySelector('#go');
let winner = '';
function draw() {
  area.innerHTML = cells
    .map(
      (c, i) =>
        \`<button class="\${c}\${i === last ? ' last' : ''}" aria-label="Field \${i + 1}"></button>\`,
    )
    .join('');
  document.querySelector('#info').textContent = {
    '': 'You have black',
    x: 'You win!',
    o: 'The computer wins',
  }[winner];
}
function put(i, who) {
  if (rowLength(cells, i, who) >= 5) winner = who;
  cells[i] = who;
  last = i;
}
area.addEventListener('click', (e) => {
  const i = [...area.children].indexOf(e.target);
  if (i < 0 || cells[i] || winner) return;
  put(i, 'x');
  if (!winner) put(think(cells), 'o');
  draw();
});
document.querySelector('#new').addEventListener('click', () => {
  cells = Array(N * N).fill('');
  last = -1;
  winner = '';
  draw();
});
draw();`, test: `return jsx({"do":[["x","[document.querySelectorAll('#go button').length, see('#info')]"],["click","#go button:nth-child(61)"],["x","[document.querySelectorAll('.x').length, document.querySelectorAll('.o.last').length]"],["x","(() => { cells = Array(N * N).fill(''); for (const i of [0, 1, 2, 3]) cells[i] = 'x'; winner = ''; document.querySelectorAll('#go button')[4].click(); return [see('#info'), document.querySelectorAll('.x').length]; })()"],["click","#new"],["x","[see('#info'), document.querySelectorAll('.x').length]"]]},["[121, \\"You have black\\"]","[1, 1]","[\\"You win!\\", 5]","[\\"You have black\\", 0]"]);` } },
    { result: 5 },
    { exercise: { task: { en: `**Step 1.** Dots and boxes: \`sides(x, y)\`: the four lines of a box: \`['h-x-y', 'h-x-(y+1)', 'v-x-y', 'v-(x+1)-y']\`. \`play(line)\`: draws a line (nothing if it exists), every box that has all four sides now belongs to the player, who may go on; otherwise it is the other's turn. Gives the number of new boxes.`, hi: `**Step 1.** Dots and boxes: \`sides(x, y)\`: box ki chaar lines: \`['h-x-y', 'h-x-(y+1)', 'v-x-y', 'v-(x+1)-y']\`. \`play(line)\`: line khinche (ho toh kuch nahi), jis box ki chaaron sides ho gayi woh us player ka, aur woh phir khele; warna doosre ki baari. Naye boxes ki ginti de.` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f4f6fb; color: #27304a; font: 16px/1.4 system-ui, sans-serif; text-align: center; } svg { max-width: 100%; touch-action: manipulation; } .line { stroke: #d5dbea; stroke-width: 9; stroke-linecap: round; cursor: pointer; } .line.a { stroke: #e4572e; } .line.b { stroke: #17a398; } .dot { fill: #27304a; } .area.a { fill: #e4572e44; } .area.b { fill: #17a39844; } .area { fill: none; }
}
</style>
<svg id="boxes" viewBox="0 0 320 320" width="320" role="group" aria-label="Dots and boxes"></svg><p id="score"></p>`, starter: `const SIZE = 3; // 3 x 3 boxes
const drawn = new Map(); // 'h-x-y' (across) and 'v-x-y' (down) -> who drew it
const owner = {}; // 'x,y' -> who closed the box
let turn = 'a';

// Step 1: write here`, solution: `const SIZE = 3; // 3 x 3 boxes
const drawn = new Map(); // 'h-x-y' (across) and 'v-x-y' (down) -> who drew it
const owner = {}; // 'x,y' -> who closed the box
let turn = 'a';

const sides = (x, y) => [
  \`h-\${x}-\${y}\`,
  \`h-\${x}-\${y + 1}\`,
  \`v-\${x}-\${y}\`,
  \`v-\${x + 1}-\${y}\`,
];
function play(line) {
  if (drawn.has(line)) return 0;
  drawn.set(line, turn);
  let closed = 0;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (owner[\`\${x},\${y}\`] || !sides(x, y).every((s) => drawn.has(s)))
        continue;
      owner[\`\${x},\${y}\`] = turn;
      closed++;
    }
  }
  if (!closed) turn = turn === 'a' ? 'b' : 'a';
  return closed;
}`, test: `return jsx({"do":[["x","[sides(1, 2), play('h-0-0'), turn, play('h-0-0'), turn, play('h-0-1'), play('v-0-0'), play('v-1-0'), turn, owner]"]]},["[[\\"h-1-2\\", \\"h-1-3\\", \\"v-1-2\\", \\"v-2-2\\"], 0, \\"b\\", 0, \\"b\\", 0, 0, 1, \\"b\\", { \\"0,0\\": \\"b\\" }]"]);` } },
    { exercise: { task: { en: `**Step 2.** The page: draw into \`#boxes\` (distance 90, border 25) the areas \`<rect class="area">\` (with the owner as a class), the lines \`<line class="line" data-line="h-0-0">\` and 16 dots \`<circle class="dot">\`. A click on a line plays it. \`#score\`: \`Red 0 : 0 Green, Red's turn\`; at the end \`Red wins 5 : 4\`.`, hi: `**Step 2.** Page: \`#boxes\` mein (doori 90, border 25) areas \`<rect class="area">\` (owner class ke saath), lines \`<line class="line" data-line="h-0-0">\`, 16 dots \`<circle class="dot">\`. Line par click khele. \`#score\`: \`Red 0 : 0 Green, Red's turn\`; ant mein \`Red wins 5 : 4\`.` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f4f6fb; color: #27304a; font: 16px/1.4 system-ui, sans-serif; text-align: center; } svg { max-width: 100%; touch-action: manipulation; } .line { stroke: #d5dbea; stroke-width: 9; stroke-linecap: round; cursor: pointer; } .line.a { stroke: #e4572e; } .line.b { stroke: #17a398; } .dot { fill: #27304a; } .area.a { fill: #e4572e44; } .area.b { fill: #17a39844; } .area { fill: none; }
}
</style>
<svg id="boxes" viewBox="0 0 320 320" width="320" role="group" aria-label="Dots and boxes"></svg><p id="score"></p>`, starter: `const SIZE = 3; // 3 x 3 boxes
const drawn = new Map(); // 'h-x-y' (across) and 'v-x-y' (down) -> who drew it
const owner = {}; // 'x,y' -> who closed the box
let turn = 'a';

const sides = (x, y) => [
  \`h-\${x}-\${y}\`,
  \`h-\${x}-\${y + 1}\`,
  \`v-\${x}-\${y}\`,
  \`v-\${x + 1}-\${y}\`,
];
function play(line) {
  if (drawn.has(line)) return 0;
  drawn.set(line, turn);
  let closed = 0;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (owner[\`\${x},\${y}\`] || !sides(x, y).every((s) => drawn.has(s)))
        continue;
      owner[\`\${x},\${y}\`] = turn;
      closed++;
    }
  }
  if (!closed) turn = turn === 'a' ? 'b' : 'a';
  return closed;
}

// Step 2: write here`, solution: `const SIZE = 3; // 3 x 3 boxes
const drawn = new Map(); // 'h-x-y' (across) and 'v-x-y' (down) -> who drew it
const owner = {}; // 'x,y' -> who closed the box
let turn = 'a';

const sides = (x, y) => [
  \`h-\${x}-\${y}\`,
  \`h-\${x}-\${y + 1}\`,
  \`v-\${x}-\${y}\`,
  \`v-\${x + 1}-\${y}\`,
];
function play(line) {
  if (drawn.has(line)) return 0;
  drawn.set(line, turn);
  let closed = 0;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (owner[\`\${x},\${y}\`] || !sides(x, y).every((s) => drawn.has(s)))
        continue;
      owner[\`\${x},\${y}\`] = turn;
      closed++;
    }
  }
  if (!closed) turn = turn === 'a' ? 'b' : 'a';
  return closed;
}

const svg = document.querySelector('#boxes');
const at = (n) => 25 + n * 90;
function draw() {
  let html = '';
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++)
      html += \`<rect class="area \${owner[\`\${x},\${y}\`] ?? ''}" x="\${at(x)}" y="\${at(y)}" width="90" height="90"/>\`;
  const line = (id, x1, y1, x2, y2) =>
    \`<line class="line \${drawn.get(id) ?? ''}" data-line="\${id}" x1="\${at(x1)}" y1="\${at(y1)}" x2="\${at(x2)}" y2="\${at(y2)}"/>\`;
  for (let y = 0; y <= SIZE; y++)
    for (let x = 0; x < SIZE; x++)
      html += line(\`h-\${x}-\${y}\`, x, y, x + 1, y);
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x <= SIZE; x++)
      html += line(\`v-\${x}-\${y}\`, x, y, x, y + 1);
  for (let y = 0; y <= SIZE; y++)
    for (let x = 0; x <= SIZE; x++)
      html += \`<circle class="dot" cx="\${at(x)}" cy="\${at(y)}" r="7"/>\`;
  svg.innerHTML = html;
  const count = (who) =>
    Object.values(owner).filter((o) => o === who).length;
  const [a, b] = [count('a'), count('b')];
  document.querySelector('#score').textContent =
    a + b === SIZE * SIZE
      ? a > b
        ? \`Red wins \${a} : \${b}\`
        : \`Green wins \${b} : \${a}\`
      : \`Red \${a} : \${b} Green, \${turn === 'a' ? 'Red' : 'Green'}'s turn\`;
}
svg.addEventListener('click', (e) => {
  const id = e.target.dataset.line;
  if (!id) return;
  play(id);
  draw();
});
draw();`, test: `return jsx({"do":[["x","[document.querySelectorAll('.line').length, document.querySelectorAll('.dot').length, see('#score')]"],["click","[data-line=\\"v-1-1\\"]"],["x","[document.querySelectorAll('.line.a').length, see('#score')]"],["x","(() => { for (const l of [...document.querySelectorAll('.line')].map((x) => x.dataset.line)) document.querySelector(\`[data-line=\\"\${l}\\"]\`).dispatchEvent(new MouseEvent('click', { bubbles: true })); return /^(Red|Green) wins \\\\d : \\\\d$/.test(see('#score')); })()"]]},["[24, 16, \\"Red 0 : 0 Green, Red's turn\\"]","[1, \\"Red 0 : 0 Green, Green's turn\\"]","true"]);` } },
  ],
};
