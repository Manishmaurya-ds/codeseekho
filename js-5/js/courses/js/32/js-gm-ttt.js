export default {
  id: 'js-gm-ttt',
  title: { en: 'Noughts and crosses with an unbeatable computer', hi: 'Tic-tac-toe, computer jo kabhi nahi haarta' },
  blocks: [
    { en: 'The computer looks at **all** ways the game can go on and takes the one in which even your best play does not hurt it: *minimax*. That is how chess programs began.', hi: 'Computer game ke **saare** raaste dekhta hai aur wo leta hai jisme tumhara best khel bhi nuksaan na kare: *minimax*. Chess programs aise hi shuru hue.' },
    { result: 2 },
    { exercise: { task: { en: `**Step 1.** \`winner(b)\` for a board as text: \`{ who: 'X', line: [0, 1, 2] }\`, \`{ who: 'draw', line: [] }\` if it is full, otherwise \`null\`.`, hi: `**Step 1.** Text board ke liye \`winner(b)\`: \`{ who: 'X', line: [0, 1, 2] }\`, bhara ho toh \`{ who: 'draw', line: [] }\`, warna \`null\`.` }, html: `<style data-cs>
@layer base {
  html { background: #1d2a35; } body { padding: 20px; color: #eaf2f8; font-family: system-ui, sans-serif; text-align: center; } #board { display: grid; grid-template-columns: repeat(3, 92px); gap: 8px; justify-content: center; } #board button { height: 92px; border: 0; border-radius: 20px; background: #2c3e4c; color: #ffcf56; font-size: 48px; font-weight: 800; } #board .o { color: #5fd3bc; } #board .win { background: #3f5a6c; } #again { padding: 12px 24px; border: 0; border-radius: 99px; background: #ffcf56; font: inherit; font-weight: 700; } #info { font-size: 19px; }
}
</style>
<div id="board"></div><p id="info"></p><button id="again">New game</button>`, starter: `const $ = (selector) => document.querySelector(selector);
let board = '---------'; // 9 signs: X, O or -

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let board = '---------'; // 9 signs: X, O or -

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
function winner(b) {
  const line = LINES.find(
    ([i, j, k]) => b[i] !== '-' && b[i] === b[j] && b[j] === b[k],
  );
  if (line) return { who: b[line[0]], line };
  return b.includes('-') ? null : { who: 'draw', line: [] };
}`, test: `return jsx({"do":[["x","[winner('XXX-OO---'), winner('XO-XO-X--').line, winner('XOXXOOOXX').who, winner('X--------')]"]]},[["[{ who: \\"X\\", line: [0, 1, 2] }, [0, 3, 6], \\"draw\\", null]","[{ line: [0, 1, 2], who: \\"X\\" }, [0, 3, 6], \\"draw\\", null]"]]);` } },
    { exercise: { task: { en: '**Step 2.** `value(b, turn)`: how good is the board for `O` if both play perfectly: 1 `O` wins, −1 `X` wins, 0 draw (try all free fields; `O` takes the greatest value, `X` the smallest). `best(b)`: the field (0–8) for `O` with the best value, the first one if equal.', hi: '**Step 2.** `value(b, turn)`: dono perfect khelein toh board `O` ke liye kitna achha: 1 `O` jeete, −1 `X`, 0 draw (saare khaali fields try; `O` sabse badi value, `X` sabse chhoti). `best(b)`: `O` ke liye best field (0–8), barabar ho toh pehla.' }, html: `<style data-cs>
@layer base {
  html { background: #1d2a35; } body { padding: 20px; color: #eaf2f8; font-family: system-ui, sans-serif; text-align: center; } #board { display: grid; grid-template-columns: repeat(3, 92px); gap: 8px; justify-content: center; } #board button { height: 92px; border: 0; border-radius: 20px; background: #2c3e4c; color: #ffcf56; font-size: 48px; font-weight: 800; } #board .o { color: #5fd3bc; } #board .win { background: #3f5a6c; } #again { padding: 12px 24px; border: 0; border-radius: 99px; background: #ffcf56; font: inherit; font-weight: 700; } #info { font-size: 19px; }
}
</style>
<div id="board"></div><p id="info"></p><button id="again">New game</button>`, starter: `const $ = (selector) => document.querySelector(selector);
let board = '---------'; // 9 signs: X, O or -

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
function winner(b) {
  const line = LINES.find(
    ([i, j, k]) => b[i] !== '-' && b[i] === b[j] && b[j] === b[k],
  );
  if (line) return { who: b[line[0]], line };
  return b.includes('-') ? null : { who: 'draw', line: [] };
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let board = '---------'; // 9 signs: X, O or -

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
function winner(b) {
  const line = LINES.find(
    ([i, j, k]) => b[i] !== '-' && b[i] === b[j] && b[j] === b[k],
  );
  if (line) return { who: b[line[0]], line };
  return b.includes('-') ? null : { who: 'draw', line: [] };
}

const put = (b, i, sign) => b.slice(0, i) + sign + b.slice(i + 1);
const free = (b) => [...b].flatMap((c, i) => (c === '-' ? [i] : []));
function value(b, turn) {
  const end = winner(b);
  if (end) return { O: 1, X: -1, draw: 0 }[end.who];
  const all = free(b).map((i) =>
    value(put(b, i, turn), turn === 'O' ? 'X' : 'O'),
  );
  return turn === 'O' ? Math.max(...all) : Math.min(...all);
}
function best(b) {
  const list = free(b).map((i) => [i, value(put(b, i, 'O'), 'X')]);
  return list.reduce((top, x) => (x[1] > top[1] ? x : top))[0];
}`, test: `return jsx({"do":[["x","[value('---------', 'X'), value('XX-OO----', 'O'), best('XX--O----'), best('OO-XX----'), best('X--------')]"]]},["[0, 1, 2, 2, 4]"]);` } },
    { exercise: { task: { en: '**Step 3.** The page: nine buttons in `#board`; a click on a free field sets `X`, the computer answers at once with `O`. `#info`: `Your turn`, `You win!`, `The computer wins`, `Draw`; the three winning fields get the class `win`, `O` fields the class `o`. After the end no click counts. `#again` begins anew.', hi: '**Step 3.** Page: `#board` mein nau buttons; khaali field par click `X`, computer turant `O`. `#info`: `Your turn`, `You win!`, `The computer wins`, `Draw`; teen jeetne wale fields class `win`, `O` fields class `o`. Ant ke baad click nahi ginta. `#again` naya shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #1d2a35; } body { padding: 20px; color: #eaf2f8; font-family: system-ui, sans-serif; text-align: center; } #board { display: grid; grid-template-columns: repeat(3, 92px); gap: 8px; justify-content: center; } #board button { height: 92px; border: 0; border-radius: 20px; background: #2c3e4c; color: #ffcf56; font-size: 48px; font-weight: 800; } #board .o { color: #5fd3bc; } #board .win { background: #3f5a6c; } #again { padding: 12px 24px; border: 0; border-radius: 99px; background: #ffcf56; font: inherit; font-weight: 700; } #info { font-size: 19px; }
}
</style>
<div id="board"></div><p id="info"></p><button id="again">New game</button>`, starter: `const $ = (selector) => document.querySelector(selector);
let board = '---------'; // 9 signs: X, O or -

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
function winner(b) {
  const line = LINES.find(
    ([i, j, k]) => b[i] !== '-' && b[i] === b[j] && b[j] === b[k],
  );
  if (line) return { who: b[line[0]], line };
  return b.includes('-') ? null : { who: 'draw', line: [] };
}

const put = (b, i, sign) => b.slice(0, i) + sign + b.slice(i + 1);
const free = (b) => [...b].flatMap((c, i) => (c === '-' ? [i] : []));
function value(b, turn) {
  const end = winner(b);
  if (end) return { O: 1, X: -1, draw: 0 }[end.who];
  const all = free(b).map((i) =>
    value(put(b, i, turn), turn === 'O' ? 'X' : 'O'),
  );
  return turn === 'O' ? Math.max(...all) : Math.min(...all);
}
function best(b) {
  const list = free(b).map((i) => [i, value(put(b, i, 'O'), 'X')]);
  return list.reduce((top, x) => (x[1] > top[1] ? x : top))[0];
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let board = '---------'; // 9 signs: X, O or -

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
function winner(b) {
  const line = LINES.find(
    ([i, j, k]) => b[i] !== '-' && b[i] === b[j] && b[j] === b[k],
  );
  if (line) return { who: b[line[0]], line };
  return b.includes('-') ? null : { who: 'draw', line: [] };
}

const put = (b, i, sign) => b.slice(0, i) + sign + b.slice(i + 1);
const free = (b) => [...b].flatMap((c, i) => (c === '-' ? [i] : []));
function value(b, turn) {
  const end = winner(b);
  if (end) return { O: 1, X: -1, draw: 0 }[end.who];
  const all = free(b).map((i) =>
    value(put(b, i, turn), turn === 'O' ? 'X' : 'O'),
  );
  return turn === 'O' ? Math.max(...all) : Math.min(...all);
}
function best(b) {
  const list = free(b).map((i) => [i, value(put(b, i, 'O'), 'X')]);
  return list.reduce((top, x) => (x[1] > top[1] ? x : top))[0];
}

function render() {
  const end = winner(board);
  $('#board').innerHTML = [...board]
    .map(
      (c, i) =>
        \`<button class="\${c === 'O' ? 'o' : ''} \${end?.line.includes(i) ? 'win' : ''}">\${c === '-' ? '' : c}</button>\`,
    )
    .join('');
  $('#info').textContent = !end
    ? 'Your turn'
    : { X: 'You win!', O: 'The computer wins', draw: 'Draw' }[end.who];
}
$('#board').addEventListener('click', (event) => {
  const i = [...$('#board').children].indexOf(event.target);
  if (i < 0 || board[i] !== '-' || winner(board)) return;
  board = put(board, i, 'X');
  if (!winner(board)) board = put(board, best(board), 'O');
  render();
});
$('#again').addEventListener('click', () => {
  board = '---------';
  render();
});
render();`, test: `return jsx({"do":[["see","#info"],["click","#board button:nth-child(1)"],["x","[board, document.querySelectorAll('.o').length]"],["click","#board button:nth-child(1)"],["x","[...board].filter((c) => c !== '-').length"],["x","(() => { let b = 0; for (let guard = 0; guard < 9 && !winner(board); guard++) { const i = board.indexOf('-'); document.querySelectorAll('#board button')[i].click(); } return [see('#info') !== 'You win!', winner(board).who !== 'X']; })()"],["click","#again"],["x","[board, see('#info')]"]]},["\\"Your turn\\"","[\\"X---O----\\", 1]","2","[true, true]","[\\"---------\\", \\"Your turn\\"]"]);` } },
  ],
};
