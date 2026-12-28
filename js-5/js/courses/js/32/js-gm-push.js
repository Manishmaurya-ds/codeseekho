export default {
  id: 'js-gm-push',
  title: { en: 'Thinking games: crates, towers, pegs', hi: 'Sochne wale games: crates, towers, pegs' },
  blocks: [
    { en: 'Three classics without any luck. The board is plain data; every move is a function that gives a new board. That makes undo a present: just keep the old boards.', hi: 'Teen classics, bina kismat. Board sirf data; har move ek function jo naya board de. Isliye undo muft: bas purane boards rakho.' },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** `push(map, dx, dy)`: the new map after a step. Into a wall: the same map. A crate in the way is pushed if the field behind it is free (space or goal), otherwise nothing happens. Mind the goals under you and under crates.', hi: '**Step 1.** `push(map, dx, dy)`: step ke baad naya map. Deewar: wahi map. Raaste ka crate tab khiske jab uske peeche field khaali (space ya goal), warna kuch nahi. Apne aur crates ke neeche ke goals ka dhyaan.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: #3b2f2a; color: #f6ead9; font: 16px/1.4 system-ui, sans-serif; text-align: center; } #map { display: inline-grid; background: #2a211d; padding: 8px; border-radius: 14px; outline-offset: 4px; } #map i { width: 40px; height: 40px; display: grid; place-items: center; font-style: normal; box-sizing: border-box; } .wall { background: linear-gradient(#8a6a50, #6e523d); border-radius: 5px; border: 2px solid #5b4332; } .goal::before { content: ""; width: 14px; height: 14px; border-radius: 50%; background: #e7b75f; grid-area: 1/1; } .box::after { content: ""; width: 30px; height: 30px; border-radius: 6px; background: repeating-linear-gradient(45deg, #c98b4e 0 6px, #b87a3f 6px 12px); border: 2px solid #8b5626; box-sizing: border-box; grid-area: 1/1; } .box.goal::after { background: #6fae6a; border-color: #3f7a3c; } .me::after { content: ""; width: 26px; height: 26px; border-radius: 50%; background: #f1c9a5; box-shadow: inset 0 9px 0 #2f6f9f; grid-area: 1/1; } button { font: inherit; padding: 8px 16px; border: 0; border-radius: 10px; background: #e7b75f; }
}
</style>
<div id="map" tabindex="0" aria-label="Warehouse"></div><p><span id="moves">0 moves</span> <button id="undo">Undo</button></p>`, starter: `const start = ['#######', '#.@ $ #', '#  $  #', '#   . #', '#######'];
// '#' wall, '$' crate, '.' goal, '*' crate on goal, '@' you, '+' you on goal
let map = start;
const before = [];

// Step 1: write here`, solution: `const start = ['#######', '#.@ $ #', '#  $  #', '#   . #', '#######'];
// '#' wall, '$' crate, '.' goal, '*' crate on goal, '@' you, '+' you on goal
let map = start;
const before = [];

function push(map, dx, dy) {
  const y = map.findIndex((r) => /[@+]/.test(r));
  const x = map[y].search(/[@+]/);
  const cells = map.map((r) => [...r]);
  const isGoal = (c) => '.*+'.includes(c);
  const to = cells[y + dy][x + dx];
  if (to === '#') return map;
  if ('$*'.includes(to)) {
    const behind = cells[y + 2 * dy][x + 2 * dx];
    if (!' .'.includes(behind)) return map;
    cells[y + 2 * dy][x + 2 * dx] = isGoal(behind) ? '*' : '$';
  }
  cells[y + dy][x + dx] = isGoal(to) ? '+' : '@';
  cells[y][x] = isGoal(cells[y][x]) ? '.' : ' ';
  return cells.map((r) => r.join(''));
}`, test: `return jsx({"do":[["x","[push(['#@ #'], 1, 0), push(['#@$ #'], 1, 0), push(['#@$.#'], 1, 0), push(['#+  #'], 1, 0), push(['#@$$ #'], 1, 0), push(['#@#'], 1, 0)]"],["x","push(['#@#', '#*#', '# #', '###'], 0, 1)"]]},["[[\\"# @#\\"], [\\"# @$#\\"], [\\"# @*#\\"], [\\"#.@ #\\"], [\\"#@$$ #\\"], [\\"#@#\\"]]","[\\"# #\\", \\"#+#\\", \\"#$#\\", \\"###\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** The page: `#map` gets one column of 40px per sign and an `<i>` per field with the classes `wall`, `goal`, `box`, `me`. The arrow keys move; `#moves` counts real moves (`1 moves`, on winning `Solved in 9 moves`: no `$` left); `#undo` takes a move back.', hi: '**Step 2.** Page: `#map` mein har sign ka 40px column aur har field ka `<i>`, classes `wall`, `goal`, `box`, `me`. Arrow keys; `#moves` asli moves gine (`1 moves`, jeetne par `Solved in 9 moves`: `$` nahi bacha); `#undo` ek move wapas.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: #3b2f2a; color: #f6ead9; font: 16px/1.4 system-ui, sans-serif; text-align: center; } #map { display: inline-grid; background: #2a211d; padding: 8px; border-radius: 14px; outline-offset: 4px; } #map i { width: 40px; height: 40px; display: grid; place-items: center; font-style: normal; box-sizing: border-box; } .wall { background: linear-gradient(#8a6a50, #6e523d); border-radius: 5px; border: 2px solid #5b4332; } .goal::before { content: ""; width: 14px; height: 14px; border-radius: 50%; background: #e7b75f; grid-area: 1/1; } .box::after { content: ""; width: 30px; height: 30px; border-radius: 6px; background: repeating-linear-gradient(45deg, #c98b4e 0 6px, #b87a3f 6px 12px); border: 2px solid #8b5626; box-sizing: border-box; grid-area: 1/1; } .box.goal::after { background: #6fae6a; border-color: #3f7a3c; } .me::after { content: ""; width: 26px; height: 26px; border-radius: 50%; background: #f1c9a5; box-shadow: inset 0 9px 0 #2f6f9f; grid-area: 1/1; } button { font: inherit; padding: 8px 16px; border: 0; border-radius: 10px; background: #e7b75f; }
}
</style>
<div id="map" tabindex="0" aria-label="Warehouse"></div><p><span id="moves">0 moves</span> <button id="undo">Undo</button></p>`, starter: `const start = ['#######', '#.@ $ #', '#  $  #', '#   . #', '#######'];
// '#' wall, '$' crate, '.' goal, '*' crate on goal, '@' you, '+' you on goal
let map = start;
const before = [];

function push(map, dx, dy) {
  const y = map.findIndex((r) => /[@+]/.test(r));
  const x = map[y].search(/[@+]/);
  const cells = map.map((r) => [...r]);
  const isGoal = (c) => '.*+'.includes(c);
  const to = cells[y + dy][x + dx];
  if (to === '#') return map;
  if ('$*'.includes(to)) {
    const behind = cells[y + 2 * dy][x + 2 * dx];
    if (!' .'.includes(behind)) return map;
    cells[y + 2 * dy][x + 2 * dx] = isGoal(behind) ? '*' : '$';
  }
  cells[y + dy][x + dx] = isGoal(to) ? '+' : '@';
  cells[y][x] = isGoal(cells[y][x]) ? '.' : ' ';
  return cells.map((r) => r.join(''));
}

// Step 2: write here`, solution: `const start = ['#######', '#.@ $ #', '#  $  #', '#   . #', '#######'];
// '#' wall, '$' crate, '.' goal, '*' crate on goal, '@' you, '+' you on goal
let map = start;
const before = [];

function push(map, dx, dy) {
  const y = map.findIndex((r) => /[@+]/.test(r));
  const x = map[y].search(/[@+]/);
  const cells = map.map((r) => [...r]);
  const isGoal = (c) => '.*+'.includes(c);
  const to = cells[y + dy][x + dx];
  if (to === '#') return map;
  if ('$*'.includes(to)) {
    const behind = cells[y + 2 * dy][x + 2 * dx];
    if (!' .'.includes(behind)) return map;
    cells[y + 2 * dy][x + 2 * dx] = isGoal(behind) ? '*' : '$';
  }
  cells[y + dy][x + dx] = isGoal(to) ? '+' : '@';
  cells[y][x] = isGoal(cells[y][x]) ? '.' : ' ';
  return cells.map((r) => r.join(''));
}

const area = document.querySelector('#map');
const CLASSES = {
  '#': 'wall',
  $: 'box',
  '.': 'goal',
  '*': 'box goal',
  '@': 'me',
  '+': 'me goal',
  ' ': '',
};
function draw() {
  area.style.gridTemplateColumns = \`repeat(\${map[0].length}, 40px)\`;
  area.innerHTML = [...map.join('')]
    .map((c) => \`<i class="\${CLASSES[c]}"></i>\`)
    .join('');
  const solved = !map.join('').includes('$');
  document.querySelector('#moves').textContent = solved
    ? \`Solved in \${before.length} moves\`
    : \`\${before.length} moves\`;
}
const STEPS = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
};
area.addEventListener('keydown', (e) => {
  const step = STEPS[e.key];
  if (!step) return;
  e.preventDefault();
  const next = push(map, ...step);
  if (next === map) return;
  before.push(map);
  map = next;
  draw();
});
document.querySelector('#undo').addEventListener('click', () => {
  map = before.pop() ?? map;
  draw();
});
draw();`, test: `return jsx({"do":[["x","[document.querySelectorAll('.wall').length, document.querySelectorAll('.box').length, see('#moves')]"],["key","#map","ArrowRight"],["key","#map","ArrowUp"],["x","[see('#moves'), map[1]]"],["click","#undo"],["x","[see('#moves'), map[1]]"],["x","(() => { map = ['####', '#@$.#'.slice(0, 4), '####']; map = ['#####', '#@$.#', '#####']; before.length = 0; document.querySelector('#map').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' })); return see('#moves'); })()"]]},["[20, 2, \\"0 moves\\"]","[\\"1 moves\\", \\"#. @$ #\\"]","[\\"0 moves\\", \\"#.@ $ #\\"]","\\"Solved in 1 moves\\""]);` } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `can(towers, a, b)`: may the top disc go from `a` to `b` (never a bigger one on a smaller one)? `plan(n, a, b)`: all moves `[from, to]` for a tower of `n` discs, by recursion.', hi: '**Step 1.** `can(towers, a, b)`: upar wali disc `a` se `b` ja sakti hai (badi kabhi chhoti par nahi)? `plan(n, a, b)`: `n` discs ke saare moves `[from, to]`, recursion se.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 22px; background: linear-gradient(#fdf1e3, #f7d9bd); min-height: 300px; font: 16px/1.4 Georgia, serif; color: #4a2c17; text-align: center; } #towers { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; } #towers button { height: 180px; border: 0; border-bottom: 10px solid #8a5a33; background: linear-gradient(#8a5a33, #8a5a33) center 20px/8px 100% no-repeat; display: flex; flex-direction: column-reverse; align-items: center; padding: 0; cursor: pointer; } #towers button.on { background-color: #fff6; } #towers i { height: 22px; border-radius: 11px; box-shadow: inset 0 -5px 0 #0002; } #help { font: inherit; padding: 9px 18px; border: 0; border-radius: 999px; background: #4a2c17; color: white; }
}
</style>
<div id="towers"><button></button><button></button><button></button></div><p id="say"></p><button id="help">Show me</button>`, starter: `let towers = [[4, 3, 2, 1], [], []]; // the last number lies on top
let picked = null;
let moves = 0;

// Step 1: write here`, solution: `let towers = [[4, 3, 2, 1], [], []]; // the last number lies on top
let picked = null;
let moves = 0;

function can(towers, a, b) {
  const disc = towers[a].at(-1);
  return (
    a !== b && disc !== undefined && disc < (towers[b].at(-1) ?? Infinity)
  );
}
function plan(n, a, b) {
  if (n === 0) return [];
  const other = 3 - a - b;
  return [...plan(n - 1, a, other), [a, b], ...plan(n - 1, other, b)];
}`, test: 'return jsx({"do":[["x","[can([[2, 1], [], []], 0, 1), can([[2], [1], []], 0, 1), can([[], [1], []], 0, 1), can([[1], [], []], 0, 0)]"],["x","[plan(2, 0, 2), plan(4, 0, 2).length]"]]},["[true, false, false, false]","[[[0, 1], [0, 2], [1, 2]], 15]"]);' } },
    { exercise: { task: { en: '**Step 2.** The page: each button is a tower; the discs are `<i>` with the width `disc * 22 px` and a colour of `COLORS`. First click picks a tower (class `on`, only if it is not empty), second click moves if allowed. `#say`: `0 moves`, at the end (all on the third) `Done in 15 moves`. `#help` plays the whole solution from the beginning, one move every 60 ms.', hi: '**Step 2.** Page: har button ek tower; discs `<i>`, width `disc * 22 px`, rang `COLORS` se. Pehla click tower chune (class `on`, khaali nahi), doosra move kare agar allowed. `#say`: `0 moves`, ant mein (sab teesre par) `Done in 15 moves`. `#help` shuru se poora hal, har 60 ms ek move.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 22px; background: linear-gradient(#fdf1e3, #f7d9bd); min-height: 300px; font: 16px/1.4 Georgia, serif; color: #4a2c17; text-align: center; } #towers { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; } #towers button { height: 180px; border: 0; border-bottom: 10px solid #8a5a33; background: linear-gradient(#8a5a33, #8a5a33) center 20px/8px 100% no-repeat; display: flex; flex-direction: column-reverse; align-items: center; padding: 0; cursor: pointer; } #towers button.on { background-color: #fff6; } #towers i { height: 22px; border-radius: 11px; box-shadow: inset 0 -5px 0 #0002; } #help { font: inherit; padding: 9px 18px; border: 0; border-radius: 999px; background: #4a2c17; color: white; }
}
</style>
<div id="towers"><button></button><button></button><button></button></div><p id="say"></p><button id="help">Show me</button>`, starter: `let towers = [[4, 3, 2, 1], [], []]; // the last number lies on top
let picked = null;
let moves = 0;

function can(towers, a, b) {
  const disc = towers[a].at(-1);
  return (
    a !== b && disc !== undefined && disc < (towers[b].at(-1) ?? Infinity)
  );
}
function plan(n, a, b) {
  if (n === 0) return [];
  const other = 3 - a - b;
  return [...plan(n - 1, a, other), [a, b], ...plan(n - 1, other, b)];
}

// Step 2: write here`, solution: `let towers = [[4, 3, 2, 1], [], []]; // the last number lies on top
let picked = null;
let moves = 0;

function can(towers, a, b) {
  const disc = towers[a].at(-1);
  return (
    a !== b && disc !== undefined && disc < (towers[b].at(-1) ?? Infinity)
  );
}
function plan(n, a, b) {
  if (n === 0) return [];
  const other = 3 - a - b;
  return [...plan(n - 1, a, other), [a, b], ...plan(n - 1, other, b)];
}

const COLORS = ['', '#d1495b', '#edae49', '#30638e', '#00798c'];
const buttons = [...document.querySelectorAll('#towers button')];
function draw() {
  buttons.forEach((b, i) => {
    b.classList.toggle('on', picked === i);
    b.setAttribute(
      'aria-label',
      \`Tower \${i + 1}: \${towers[i].length} discs\`,
    );
    b.innerHTML = towers[i]
      .map(
        (d) => \`<i style="width:\${d * 22}px;background:\${COLORS[d]}"></i>\`,
      )
      .join('');
  });
  document.querySelector('#say').textContent =
    towers[2].length === 4 ? \`Done in \${moves} moves\` : \`\${moves} moves\`;
}
function move(a, b) {
  if (!can(towers, a, b)) return;
  towers[b].push(towers[a].pop());
  moves++;
}
buttons.forEach((b, i) =>
  b.addEventListener('click', () => {
    if (picked === null) picked = towers[i].length ? i : null;
    else {
      move(picked, i);
      picked = null;
    }
    draw();
  }),
);
document.querySelector('#help').addEventListener('click', () => {
  towers = [[4, 3, 2, 1], [], []];
  moves = 0;
  picked = null;
  const steps = plan(4, 0, 2);
  const timer = setInterval(() => {
    move(...steps.shift());
    draw();
    if (!steps.length) clearInterval(timer);
  }, 60);
});
draw();`, test: `return jsx({"do":[["x","[document.querySelectorAll('#towers button:first-child i').length, document.querySelector('#towers i').style.width, see('#say')]"],["click","#towers button:nth-child(1)"],["click","#towers button:nth-child(2)"],["x","[towers, see('#say')]"],["click","#towers button:nth-child(1)"],["click","#towers button:nth-child(2)"],["x","[towers, see('#say')]"],["click","#help"],["wait","1300"],["x","[see('#say'), towers]"]]},["[4, \\"88px\\", \\"0 moves\\"]","[[[4, 3, 2], [1], []], \\"1 moves\\"]","[[[4, 3, 2], [1], []], \\"1 moves\\"]","[\\"Done in 15 moves\\", [[], [], [4, 3, 2, 1]]]"]);` } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `jump(board, [x, y], [tx, ty])`: a peg jumps over a neighbour (straight, two fields) into a hole and the jumped one disappears: the new board, or `null` if that is not allowed. `anyJump(board)`: is there still a possible jump?', hi: '**Step 1.** `jump(board, [x, y], [tx, ty])`: peg padosi ke upar (seedha, do fields) hole mein koode, jiske upar kooda woh gayab: naya board, ya `null` agar mana. `anyJump(board)`: kya koi jump bacha?' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 22px; background: #16302b; color: #dfeee6; font: 16px/1.4 system-ui, sans-serif; text-align: center; } #pegs { display: inline-grid; grid-template-columns: repeat(7, 32px); gap: 5px; background: radial-gradient(#7a4b2a, #5a3219); padding: 20px; border-radius: 50%; } #pegs button { width: 32px; height: 32px; border-radius: 50%; border: 0; background: #3d200e; box-shadow: inset 0 3px 6px #0009; padding: 0; } #pegs button.peg { background: radial-gradient(circle at 35% 30%, #fff, #8fc6e8 30%, #2f6f9f 75%); box-shadow: 0 3px 5px #0008; } #pegs button.on { outline: 3px solid #ffd166; } #new { font: inherit; padding: 9px 18px; border: 0; border-radius: 999px; background: #ffd166; }
}
</style>
<div id="pegs"></div><p id="left"></p><button id="new">New game</button>`, starter: `// 1 = peg, 0 = hole, null = outside of the board
const fresh = () =>
  Array.from({ length: 7 }, (_, y) =>
    Array.from({ length: 7 }, (_, x) =>
      (y < 2 || y > 4) && (x < 2 || x > 4)
        ? null
        : x === 3 && y === 3
          ? 0
          : 1,
    ),
  );
let board = fresh();
let from = null;

// Step 1: write here`, solution: `// 1 = peg, 0 = hole, null = outside of the board
const fresh = () =>
  Array.from({ length: 7 }, (_, y) =>
    Array.from({ length: 7 }, (_, x) =>
      (y < 2 || y > 4) && (x < 2 || x > 4)
        ? null
        : x === 3 && y === 3
          ? 0
          : 1,
    ),
  );
let board = fresh();
let from = null;

function jump(board, [x, y], [tx, ty]) {
  const [mx, my] = [(x + tx) / 2, (y + ty) / 2];
  const far =
    Math.abs(x - tx) + Math.abs(y - ty) === 2 && (x === tx || y === ty);
  if (
    !far ||
    board[y][x] !== 1 ||
    board[ty]?.[tx] !== 0 ||
    board[my][mx] !== 1
  )
    return null;
  const next = board.map((r) => [...r]);
  next[y][x] = 0;
  next[my][mx] = 0;
  next[ty][tx] = 1;
  return next;
}
function anyJump(board) {
  return board.some((row, y) =>
    row.some((_, x) =>
      [
        [2, 0],
        [-2, 0],
        [0, 2],
        [0, -2],
      ].some(([a, b]) => jump(board, [x, y], [x + a, y + b])),
    ),
  );
}`, test: 'return jsx({"do":[["x","[jump([[1, 1, 0]], [0, 0], [2, 0]), jump([[1, 0, 0]], [0, 0], [2, 0]), jump([[1, 1, 1]], [0, 0], [2, 0]), jump([[1], [1], [0]], [0, 0], [0, 2])]"],["x","[anyJump(fresh()), anyJump([[1, 0, 1]])]"]]},["[[[0, 0, 1]], null, null, [[0], [0], [1]]]","[true, false]"]);' } },
    { exercise: { task: { en: '**Step 2.** The page: 49 `<button data-x data-y>` in `#pegs` (class `peg` for pegs; the outside ones get `hidden` through `style.visibility`). First click picks a peg (class `on`), the second jumps. `#left`: `32 pegs left`, at the end `Finished with 3 pegs`. `#new` starts anew.', hi: '**Step 2.** Page: `#pegs` mein 49 `<button data-x data-y>` (pegs ko class `peg`; bahar wale `style.visibility` se hidden). Pehla click peg chune (class `on`), doosra jump. `#left`: `32 pegs left`, ant mein `Finished with 3 pegs`. `#new` naya.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 22px; background: #16302b; color: #dfeee6; font: 16px/1.4 system-ui, sans-serif; text-align: center; } #pegs { display: inline-grid; grid-template-columns: repeat(7, 32px); gap: 5px; background: radial-gradient(#7a4b2a, #5a3219); padding: 20px; border-radius: 50%; } #pegs button { width: 32px; height: 32px; border-radius: 50%; border: 0; background: #3d200e; box-shadow: inset 0 3px 6px #0009; padding: 0; } #pegs button.peg { background: radial-gradient(circle at 35% 30%, #fff, #8fc6e8 30%, #2f6f9f 75%); box-shadow: 0 3px 5px #0008; } #pegs button.on { outline: 3px solid #ffd166; } #new { font: inherit; padding: 9px 18px; border: 0; border-radius: 999px; background: #ffd166; }
}
</style>
<div id="pegs"></div><p id="left"></p><button id="new">New game</button>`, starter: `// 1 = peg, 0 = hole, null = outside of the board
const fresh = () =>
  Array.from({ length: 7 }, (_, y) =>
    Array.from({ length: 7 }, (_, x) =>
      (y < 2 || y > 4) && (x < 2 || x > 4)
        ? null
        : x === 3 && y === 3
          ? 0
          : 1,
    ),
  );
let board = fresh();
let from = null;

function jump(board, [x, y], [tx, ty]) {
  const [mx, my] = [(x + tx) / 2, (y + ty) / 2];
  const far =
    Math.abs(x - tx) + Math.abs(y - ty) === 2 && (x === tx || y === ty);
  if (
    !far ||
    board[y][x] !== 1 ||
    board[ty]?.[tx] !== 0 ||
    board[my][mx] !== 1
  )
    return null;
  const next = board.map((r) => [...r]);
  next[y][x] = 0;
  next[my][mx] = 0;
  next[ty][tx] = 1;
  return next;
}
function anyJump(board) {
  return board.some((row, y) =>
    row.some((_, x) =>
      [
        [2, 0],
        [-2, 0],
        [0, 2],
        [0, -2],
      ].some(([a, b]) => jump(board, [x, y], [x + a, y + b])),
    ),
  );
}

// Step 2: write here`, solution: `// 1 = peg, 0 = hole, null = outside of the board
const fresh = () =>
  Array.from({ length: 7 }, (_, y) =>
    Array.from({ length: 7 }, (_, x) =>
      (y < 2 || y > 4) && (x < 2 || x > 4)
        ? null
        : x === 3 && y === 3
          ? 0
          : 1,
    ),
  );
let board = fresh();
let from = null;

function jump(board, [x, y], [tx, ty]) {
  const [mx, my] = [(x + tx) / 2, (y + ty) / 2];
  const far =
    Math.abs(x - tx) + Math.abs(y - ty) === 2 && (x === tx || y === ty);
  if (
    !far ||
    board[y][x] !== 1 ||
    board[ty]?.[tx] !== 0 ||
    board[my][mx] !== 1
  )
    return null;
  const next = board.map((r) => [...r]);
  next[y][x] = 0;
  next[my][mx] = 0;
  next[ty][tx] = 1;
  return next;
}
function anyJump(board) {
  return board.some((row, y) =>
    row.some((_, x) =>
      [
        [2, 0],
        [-2, 0],
        [0, 2],
        [0, -2],
      ].some(([a, b]) => jump(board, [x, y], [x + a, y + b])),
    ),
  );
}

const area = document.querySelector('#pegs');
function draw() {
  area.innerHTML = '';
  board.forEach((row, y) =>
    row.forEach((v, x) => {
      const b = document.createElement('button');
      Object.assign(b.dataset, { x, y });
      b.className =
        \`\${v === 1 ? 'peg' : ''} \${from?.[0] === x && from[1] === y ? 'on' : ''}\`.trim();
      b.setAttribute('aria-label', v === 1 ? 'Peg' : 'Hole');
      if (v === null) b.style.visibility = 'hidden';
      area.append(b);
    }),
  );
  const n = board.flat().filter((v) => v === 1).length;
  document.querySelector('#left').textContent = anyJump(board)
    ? \`\${n} pegs left\`
    : \`Finished with \${n} pegs\`;
}
area.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const at = [Number(b.dataset.x), Number(b.dataset.y)];
  const next = from && jump(board, from, at);
  if (next) board = next;
  from = !next && board[at[1]][at[0]] === 1 ? at : null;
  draw();
});
document.querySelector('#new').addEventListener('click', () => {
  board = fresh();
  from = null;
  draw();
});
draw();`, test: `return jsx({"do":[["x","[document.querySelectorAll('.peg').length, see('#left')]"],["click","[data-x=\\"1\\"][data-y=\\"3\\"]"],["x","document.querySelectorAll('.on').length"],["click","[data-x=\\"3\\"][data-y=\\"3\\"]"],["x","[see('#left'), board[3]]"],["click","[data-x=\\"0\\"][data-y=\\"2\\"]"],["click","[data-x=\\"5\\"][data-y=\\"5\\"]"],["x","see('#left')"],["click","#new"],["see","#left"]]},["[32, \\"32 pegs left\\"]","1","[\\"31 pegs left\\", [1, 0, 0, 1, 1, 1, 1]]","\\"31 pegs left\\"","\\"32 pegs left\\""]);` } },
  ],
};
