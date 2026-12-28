export default {
  id: 'js-gm-chess',
  title: { en: 'Chess: how the pieces move', hi: 'Chess: pieces kaise chalte hain' },
  blocks: [
    { en: 'A complete chess program is big, but its first half (the moves) is a wonderful exercise. The board is a list of 8 texts, top row first; big letters are White (`KQRBNP`), small ones Black, `.` is empty. A place is `[x, y]` with `[0, 0]` at the top left.', hi: 'Poora chess program bada hai, par pehla hissa (moves) shaandaar exercise hai. Board 8 texts ki list, upar ki row pehle; bade letters White (`KQRBNP`), chhote Black, `.` khaali. Jagah `[x, y]`, `[0, 0]` upar-baayein.' },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `moves(board, [x, y])` for rook, bishop, queen, knight and king: all places that the piece can reach (not onto an own piece; long movers stop at the first piece and may take a foreign one). Sort them by y, then x. (Pawns: an empty list for now; check is not looked at.)', hi: '**Step 1.** `moves(board, [x, y])` rook, bishop, queen, knight, king ke liye: saari jagah jahan piece ja sakta hai (apne piece par nahi; lambe chalne wale pehle piece par rukein, paraya le sakte hain). y, phir x se sort. (Pawns: abhi khaali list; check nahi dekhte.)' }, html: `<style data-cs>
@layer base {
  html { background: #312e2b; } body { max-width: 370px; margin: auto; padding: 14px; color: #f0ece4; font-family: system-ui, sans-serif; text-align: center; } #board { display: grid; grid-template-columns: repeat(8, 1fr); border-radius: 8px; overflow: hidden; } #board button { aspect-ratio: 1; padding: 0; border: 0; background: #ebecd0; font-size: 30px; line-height: 1; color: #1b1b1b; } #board .dark { background: #739552; } #board .on { background: #f5f682; } #board .to { box-shadow: inset 0 0 0 5px #00000040; }
}
</style>
<div id="board"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
let board = [
  'rnbqkbnr',
  'pppppppp',
  '........',
  '........',
  '........',
  '........',
  'PPPPPPPP',
  'RNBQKBNR',
];
let turn = 'white';

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let board = [
  'rnbqkbnr',
  'pppppppp',
  '........',
  '........',
  '........',
  '........',
  'PPPPPPPP',
  'RNBQKBNR',
];
let turn = 'white';

const color = (c) =>
  c === '.' ? null : c === c.toUpperCase() ? 'white' : 'black';
const STRAIGHT = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];
const SLANTED = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];
const JUMPS = [
  [1, 2],
  [2, 1],
  [2, -1],
  [1, -2],
  [-1, -2],
  [-2, -1],
  [-2, 1],
  [-1, 2],
];
let pawn = () => [];
function moves(b, [x, y]) {
  const piece = b[y][x];
  const kind = piece.toLowerCase();
  if (kind === '.') return [];
  if (kind === 'p') return pawn(b, [x, y]);
  const ways = {
    r: STRAIGHT,
    b: SLANTED,
    q: [...STRAIGHT, ...SLANTED],
    k: [...STRAIGHT, ...SLANTED],
    n: JUMPS,
  }[kind];
  const far = 'rbq'.includes(kind) ? 7 : 1;
  const out = [];
  for (const [dx, dy] of ways) {
    for (let k = 1; k <= far; k++) {
      const [a, c] = [x + dx * k, y + dy * k];
      const there = b[c]?.[a];
      if (!there || color(there) === color(piece)) break;
      out.push([a, c]);
      if (there !== '.') break;
    }
  }
  return out.sort((p, q) => p[1] - q[1] || p[0] - q[0]);
}`, test: `return jsx({"do":[["x","[moves(board, [1, 7]), moves(board, [0, 7]), moves(['R..p....', '........', 'P.......'].concat(Array(5).fill('........')), [0, 0])]"],["x","[moves(Array(8).fill('........').with(4, '....Q...'), [4, 4]).length, moves(Array(8).fill('........').with(0, 'K.......'), [0, 0])]"]]},["[[[0, 5], [2, 5]], [], [[1, 0], [2, 0], [3, 0], [0, 1]]]","[27, [[1, 0], [0, 1], [1, 1]]]"]);` } },
    { exercise: { task: { en: '**Step 2.** `pawn(b, [x, y])` (give the variable a function): White moves up (y smaller), Black down: one step if it is free, two from the start row (6 or 1) if both are free, slanting only to take a foreign piece. Same sorting.', hi: '**Step 2.** `pawn(b, [x, y])` (variable ko function do): White upar (y chhota), Black neeche: ek step agar khaali, start row (6 ya 1) se do agar dono khaali, tirchha sirf paraya piece lene ko. Wahi sorting.' }, html: `<style data-cs>
@layer base {
  html { background: #312e2b; } body { max-width: 370px; margin: auto; padding: 14px; color: #f0ece4; font-family: system-ui, sans-serif; text-align: center; } #board { display: grid; grid-template-columns: repeat(8, 1fr); border-radius: 8px; overflow: hidden; } #board button { aspect-ratio: 1; padding: 0; border: 0; background: #ebecd0; font-size: 30px; line-height: 1; color: #1b1b1b; } #board .dark { background: #739552; } #board .on { background: #f5f682; } #board .to { box-shadow: inset 0 0 0 5px #00000040; }
}
</style>
<div id="board"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
let board = [
  'rnbqkbnr',
  'pppppppp',
  '........',
  '........',
  '........',
  '........',
  'PPPPPPPP',
  'RNBQKBNR',
];
let turn = 'white';

const color = (c) =>
  c === '.' ? null : c === c.toUpperCase() ? 'white' : 'black';
const STRAIGHT = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];
const SLANTED = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];
const JUMPS = [
  [1, 2],
  [2, 1],
  [2, -1],
  [1, -2],
  [-1, -2],
  [-2, -1],
  [-2, 1],
  [-1, 2],
];
let pawn = () => [];
function moves(b, [x, y]) {
  const piece = b[y][x];
  const kind = piece.toLowerCase();
  if (kind === '.') return [];
  if (kind === 'p') return pawn(b, [x, y]);
  const ways = {
    r: STRAIGHT,
    b: SLANTED,
    q: [...STRAIGHT, ...SLANTED],
    k: [...STRAIGHT, ...SLANTED],
    n: JUMPS,
  }[kind];
  const far = 'rbq'.includes(kind) ? 7 : 1;
  const out = [];
  for (const [dx, dy] of ways) {
    for (let k = 1; k <= far; k++) {
      const [a, c] = [x + dx * k, y + dy * k];
      const there = b[c]?.[a];
      if (!there || color(there) === color(piece)) break;
      out.push([a, c]);
      if (there !== '.') break;
    }
  }
  return out.sort((p, q) => p[1] - q[1] || p[0] - q[0]);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let board = [
  'rnbqkbnr',
  'pppppppp',
  '........',
  '........',
  '........',
  '........',
  'PPPPPPPP',
  'RNBQKBNR',
];
let turn = 'white';

const color = (c) =>
  c === '.' ? null : c === c.toUpperCase() ? 'white' : 'black';
const STRAIGHT = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];
const SLANTED = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];
const JUMPS = [
  [1, 2],
  [2, 1],
  [2, -1],
  [1, -2],
  [-1, -2],
  [-2, -1],
  [-2, 1],
  [-1, 2],
];
let pawn = () => [];
function moves(b, [x, y]) {
  const piece = b[y][x];
  const kind = piece.toLowerCase();
  if (kind === '.') return [];
  if (kind === 'p') return pawn(b, [x, y]);
  const ways = {
    r: STRAIGHT,
    b: SLANTED,
    q: [...STRAIGHT, ...SLANTED],
    k: [...STRAIGHT, ...SLANTED],
    n: JUMPS,
  }[kind];
  const far = 'rbq'.includes(kind) ? 7 : 1;
  const out = [];
  for (const [dx, dy] of ways) {
    for (let k = 1; k <= far; k++) {
      const [a, c] = [x + dx * k, y + dy * k];
      const there = b[c]?.[a];
      if (!there || color(there) === color(piece)) break;
      out.push([a, c]);
      if (there !== '.') break;
    }
  }
  return out.sort((p, q) => p[1] - q[1] || p[0] - q[0]);
}

pawn = (b, [x, y]) => {
  const white = color(b[y][x]) === 'white';
  const dy = white ? -1 : 1;
  const out = [];
  if (b[y + dy]?.[x] === '.') {
    out.push([x, y + dy]);
    if (y === (white ? 6 : 1) && b[y + 2 * dy][x] === '.')
      out.push([x, y + 2 * dy]);
  }
  for (const a of [x - 1, x + 1]) {
    const there = b[y + dy]?.[a];
    if (there && there !== '.' && color(there) !== color(b[y][x]))
      out.push([a, y + dy]);
  }
  return out.sort((p, q) => p[1] - q[1] || p[0] - q[0]);
};`, test: `return jsx({"do":[["x","[moves(board, [4, 6]), moves(board, [4, 1]), moves(['........', '........', '........', '...p.p..', '....P...', '........', '........', '........'], [4, 4]), moves(['........', '....P...', '....p...'].concat(Array(5).fill('........')), [4, 2])]"]]},["[[[4, 4], [4, 5]], [[4, 2], [4, 3]], [[3, 3], [4, 3], [5, 3]], [[4, 3]]]"]);` } },
    { exercise: { task: { en: `**Step 3.** The page: 64 buttons with the signs \`♚♛♜♝♞♟\` (black) and \`♔♕♖♗♘♙\` (white), dark fields with class \`dark\` (x + y odd). A click on a piece of the side to move chooses it (\`on\`) and marks its moves (\`to\`); a click on a marked field moves (a pawn on the last row becomes a queen), then it is the other's turn. \`#info\`: \`white to move\`; if a king is taken: \`white wins\`.`, hi: '**Step 3.** Page: 64 buttons, signs `♚♛♜♝♞♟` (black) aur `♔♕♖♗♘♙` (white), gehre fields class `dark` (x + y odd). Jiski baari uske piece par click chune (`on`), moves dikhaye (`to`); marked field par click chale (aakhri row par pawn queen bane), phir doosre ki baari. `#info`: `white to move`; king gaya: `white wins`.' }, html: `<style data-cs>
@layer base {
  html { background: #312e2b; } body { max-width: 370px; margin: auto; padding: 14px; color: #f0ece4; font-family: system-ui, sans-serif; text-align: center; } #board { display: grid; grid-template-columns: repeat(8, 1fr); border-radius: 8px; overflow: hidden; } #board button { aspect-ratio: 1; padding: 0; border: 0; background: #ebecd0; font-size: 30px; line-height: 1; color: #1b1b1b; } #board .dark { background: #739552; } #board .on { background: #f5f682; } #board .to { box-shadow: inset 0 0 0 5px #00000040; }
}
</style>
<div id="board"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
let board = [
  'rnbqkbnr',
  'pppppppp',
  '........',
  '........',
  '........',
  '........',
  'PPPPPPPP',
  'RNBQKBNR',
];
let turn = 'white';

const color = (c) =>
  c === '.' ? null : c === c.toUpperCase() ? 'white' : 'black';
const STRAIGHT = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];
const SLANTED = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];
const JUMPS = [
  [1, 2],
  [2, 1],
  [2, -1],
  [1, -2],
  [-1, -2],
  [-2, -1],
  [-2, 1],
  [-1, 2],
];
let pawn = () => [];
function moves(b, [x, y]) {
  const piece = b[y][x];
  const kind = piece.toLowerCase();
  if (kind === '.') return [];
  if (kind === 'p') return pawn(b, [x, y]);
  const ways = {
    r: STRAIGHT,
    b: SLANTED,
    q: [...STRAIGHT, ...SLANTED],
    k: [...STRAIGHT, ...SLANTED],
    n: JUMPS,
  }[kind];
  const far = 'rbq'.includes(kind) ? 7 : 1;
  const out = [];
  for (const [dx, dy] of ways) {
    for (let k = 1; k <= far; k++) {
      const [a, c] = [x + dx * k, y + dy * k];
      const there = b[c]?.[a];
      if (!there || color(there) === color(piece)) break;
      out.push([a, c]);
      if (there !== '.') break;
    }
  }
  return out.sort((p, q) => p[1] - q[1] || p[0] - q[0]);
}

pawn = (b, [x, y]) => {
  const white = color(b[y][x]) === 'white';
  const dy = white ? -1 : 1;
  const out = [];
  if (b[y + dy]?.[x] === '.') {
    out.push([x, y + dy]);
    if (y === (white ? 6 : 1) && b[y + 2 * dy][x] === '.')
      out.push([x, y + 2 * dy]);
  }
  for (const a of [x - 1, x + 1]) {
    const there = b[y + dy]?.[a];
    if (there && there !== '.' && color(there) !== color(b[y][x]))
      out.push([a, y + dy]);
  }
  return out.sort((p, q) => p[1] - q[1] || p[0] - q[0]);
};

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let board = [
  'rnbqkbnr',
  'pppppppp',
  '........',
  '........',
  '........',
  '........',
  'PPPPPPPP',
  'RNBQKBNR',
];
let turn = 'white';

const color = (c) =>
  c === '.' ? null : c === c.toUpperCase() ? 'white' : 'black';
const STRAIGHT = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];
const SLANTED = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];
const JUMPS = [
  [1, 2],
  [2, 1],
  [2, -1],
  [1, -2],
  [-1, -2],
  [-2, -1],
  [-2, 1],
  [-1, 2],
];
let pawn = () => [];
function moves(b, [x, y]) {
  const piece = b[y][x];
  const kind = piece.toLowerCase();
  if (kind === '.') return [];
  if (kind === 'p') return pawn(b, [x, y]);
  const ways = {
    r: STRAIGHT,
    b: SLANTED,
    q: [...STRAIGHT, ...SLANTED],
    k: [...STRAIGHT, ...SLANTED],
    n: JUMPS,
  }[kind];
  const far = 'rbq'.includes(kind) ? 7 : 1;
  const out = [];
  for (const [dx, dy] of ways) {
    for (let k = 1; k <= far; k++) {
      const [a, c] = [x + dx * k, y + dy * k];
      const there = b[c]?.[a];
      if (!there || color(there) === color(piece)) break;
      out.push([a, c]);
      if (there !== '.') break;
    }
  }
  return out.sort((p, q) => p[1] - q[1] || p[0] - q[0]);
}

pawn = (b, [x, y]) => {
  const white = color(b[y][x]) === 'white';
  const dy = white ? -1 : 1;
  const out = [];
  if (b[y + dy]?.[x] === '.') {
    out.push([x, y + dy]);
    if (y === (white ? 6 : 1) && b[y + 2 * dy][x] === '.')
      out.push([x, y + 2 * dy]);
  }
  for (const a of [x - 1, x + 1]) {
    const there = b[y + dy]?.[a];
    if (there && there !== '.' && color(there) !== color(b[y][x]))
      out.push([a, y + dy]);
  }
  return out.sort((p, q) => p[1] - q[1] || p[0] - q[0]);
};

const SIGN = {
  k: '♚',
  q: '♛',
  r: '♜',
  b: '♝',
  n: '♞',
  p: '♟',
  K: '♔',
  Q: '♕',
  R: '♖',
  B: '♗',
  N: '♘',
  P: '♙',
  '.': '',
};
let chosen = null;
function render() {
  const can = chosen ? moves(board, chosen).map(String) : [];
  $('#board').innerHTML = board
    .flatMap((row, y) =>
      [...row].map(
        (c, x) =>
          \`<button class="\${(x + y) % 2 ? 'dark' : ''} \${String(chosen) === \`\${x},\${y}\` ? 'on' : ''} \${can.includes(\`\${x},\${y}\`) ? 'to' : ''}">\${SIGN[c]}</button>\`,
      ),
    )
    .join('');
  const all = board.join('');
  $('#info').textContent = !all.includes('k')
    ? 'white wins'
    : !all.includes('K')
      ? 'black wins'
      : \`\${turn} to move\`;
}
const set = (b, [x, y], c) =>
  b.with(y, b[y].slice(0, x) + c + b[y].slice(x + 1));
$('#board').addEventListener('click', (event) => {
  const i = [...$('#board').children].indexOf(event.target);
  if (i < 0 || $('#info').textContent.includes('wins')) return;
  const at = [i % 8, Math.floor(i / 8)];
  if (
    chosen &&
    moves(board, chosen).some((m) => String(m) === String(at))
  ) {
    let piece = board[chosen[1]][chosen[0]];
    if (piece === 'P' && at[1] === 0) piece = 'Q';
    if (piece === 'p' && at[1] === 7) piece = 'q';
    board = set(set(board, chosen, '.'), at, piece);
    turn = turn === 'white' ? 'black' : 'white';
    chosen = null;
  } else chosen = color(board[at[1]][at[0]]) === turn ? at : null;
  render();
});
render();`, test: `return jsx({"do":[["x","[document.querySelectorAll('.dark').length, see('#info')]"],["click","#board button:nth-child(53)"],["x","document.querySelectorAll('.to').length"],["click","#board button:nth-child(37)"],["x","[board[4], board[6], see('#info')]"],["click","#board button:nth-child(53)"],["x","document.querySelectorAll('.on').length"],["x","(() => { board = ['....k...', 'P.......', '....R...'].concat(Array(4).fill('........'), ['....K...']); turn = 'white'; render(); const b = () => document.querySelectorAll('#board button'); b()[8].click(); b()[0].click(); const a = board[0]; turn = 'white'; b()[20].click(); b()[4].click(); return [a, see('#info')]; })()"]]},["[32, \\"white to move\\"]","2","[\\"....P...\\", \\"PPPP.PPP\\", \\"black to move\\"]","0","[\\"Q...k...\\", \\"white wins\\"]"]);` } },
  ],
};
