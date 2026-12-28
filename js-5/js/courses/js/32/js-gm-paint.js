export default {
  id: 'js-gm-paint',
  title: { en: 'Colour, pipes, picture puzzles', hi: 'Rang, pipes, picture puzzles' },
  blocks: [
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** Colour flood: `flood(grid, color)`: the whole area that hangs together with the field at the top left takes the new colour (new grid; same colour: nothing changes).', hi: '**Step 1.** Colour flood: `flood(grid, color)`: upar-baayein field se juda poora area naya rang le (naya grid; same rang: kuch nahi).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: #fff; font: 16px/1.4 "Avenir Next", system-ui, sans-serif; color: #2b2b3a; text-align: center; } #field { display: inline-grid; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 26px #0002; } #field i { width: 34px; height: 34px; transition: background .25s; } #colors { display: flex; gap: 10px; justify-content: center; } #colors button { width: 46px; height: 46px; border-radius: 50%; border: 4px solid white; box-shadow: 0 2px 8px #0003; cursor: pointer; }
}
</style>
<div id="field"></div><p id="info"></p><div id="colors"></div>`, starter: `const COLORS = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2'];
const NAMES = ['Red', 'Yellow', 'Green', 'Blue'];
let grid = [
  [0, 1, 2, 2, 3, 1],
  [1, 1, 3, 2, 0, 0],
  [2, 3, 3, 1, 1, 0],
  [0, 0, 2, 1, 3, 3],
  [3, 2, 2, 0, 0, 1],
  [1, 1, 0, 3, 2, 2],
];
let turns = 0;

// Step 1: write here`, solution: `const COLORS = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2'];
const NAMES = ['Red', 'Yellow', 'Green', 'Blue'];
let grid = [
  [0, 1, 2, 2, 3, 1],
  [1, 1, 3, 2, 0, 0],
  [2, 3, 3, 1, 1, 0],
  [0, 0, 2, 1, 3, 3],
  [3, 2, 2, 0, 0, 1],
  [1, 1, 0, 3, 2, 2],
];
let turns = 0;

function flood(grid, color) {
  const old = grid[0][0];
  if (old === color) return grid;
  const next = grid.map((r) => [...r]);
  const open = [[0, 0]];
  while (open.length) {
    const [x, y] = open.pop();
    if (next[y]?.[x] !== old) continue;
    next[y][x] = color;
    open.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  return next;
}`, test: 'return jsx({"do":[["x","[flood([[0, 0, 1], [1, 0, 1], [0, 1, 1]], 1), flood([[0, 0]], 0)]"]]},["[[[1, 1, 1], [1, 1, 1], [0, 1, 1]], [[0, 0]]]"]);' } },
    { exercise: { task: { en: '**Step 2.** The page: `#field` shows the grid (`<i>` with a background), `#colors` four buttons with `aria-label` from `NAMES`. A click floods; `#info`: `Turn 0 of 12`, all one colour: `You did it in 9 turns`, after 12 turns: `No turns left`; then clicks do nothing any more.', hi: '**Step 2.** Page: `#field` grid dikhaye (`<i>` background ke saath), `#colors` mein chaar buttons, `aria-label` `NAMES` se. Click flood kare; `#info`: `Turn 0 of 12`, sab ek rang: `You did it in 9 turns`, 12 ke baad: `No turns left`; phir clicks band.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: #fff; font: 16px/1.4 "Avenir Next", system-ui, sans-serif; color: #2b2b3a; text-align: center; } #field { display: inline-grid; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 26px #0002; } #field i { width: 34px; height: 34px; transition: background .25s; } #colors { display: flex; gap: 10px; justify-content: center; } #colors button { width: 46px; height: 46px; border-radius: 50%; border: 4px solid white; box-shadow: 0 2px 8px #0003; cursor: pointer; }
}
</style>
<div id="field"></div><p id="info"></p><div id="colors"></div>`, starter: `const COLORS = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2'];
const NAMES = ['Red', 'Yellow', 'Green', 'Blue'];
let grid = [
  [0, 1, 2, 2, 3, 1],
  [1, 1, 3, 2, 0, 0],
  [2, 3, 3, 1, 1, 0],
  [0, 0, 2, 1, 3, 3],
  [3, 2, 2, 0, 0, 1],
  [1, 1, 0, 3, 2, 2],
];
let turns = 0;

function flood(grid, color) {
  const old = grid[0][0];
  if (old === color) return grid;
  const next = grid.map((r) => [...r]);
  const open = [[0, 0]];
  while (open.length) {
    const [x, y] = open.pop();
    if (next[y]?.[x] !== old) continue;
    next[y][x] = color;
    open.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  return next;
}

// Step 2: write here`, solution: `const COLORS = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2'];
const NAMES = ['Red', 'Yellow', 'Green', 'Blue'];
let grid = [
  [0, 1, 2, 2, 3, 1],
  [1, 1, 3, 2, 0, 0],
  [2, 3, 3, 1, 1, 0],
  [0, 0, 2, 1, 3, 3],
  [3, 2, 2, 0, 0, 1],
  [1, 1, 0, 3, 2, 2],
];
let turns = 0;

function flood(grid, color) {
  const old = grid[0][0];
  if (old === color) return grid;
  const next = grid.map((r) => [...r]);
  const open = [[0, 0]];
  while (open.length) {
    const [x, y] = open.pop();
    if (next[y]?.[x] !== old) continue;
    next[y][x] = color;
    open.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  return next;
}

const MAX = 12;
const done = () => grid.flat().every((c) => c === grid[0][0]);
function draw() {
  const field = document.querySelector('#field');
  field.style.gridTemplateColumns = \`repeat(\${grid[0].length}, 34px)\`;
  field.innerHTML = grid
    .flat()
    .map((c) => \`<i style="background:\${COLORS[c]}"></i>\`)
    .join('');
  document.querySelector('#info').textContent = done()
    ? \`You did it in \${turns} turns\`
    : turns >= MAX
      ? 'No turns left'
      : \`Turn \${turns} of \${MAX}\`;
}
document.querySelector('#colors').append(
  ...COLORS.map((color, i) => {
    const b = document.createElement('button');
    b.style.background = color;
    b.setAttribute('aria-label', NAMES[i]);
    b.addEventListener('click', () => {
      if (done() || turns >= MAX || grid[0][0] === i) return;
      grid = flood(grid, i);
      turns++;
      draw();
    });
    return b;
  }),
);
draw();`, test: `return jsx({"do":[["x","[document.querySelectorAll('#field i').length, see('#info'), document.querySelector('#colors button').getAttribute('aria-label')]"],["click","#colors [aria-label=\\"Yellow\\"]"],["x","[see('#info'), grid[0][0]]"],["click","#colors [aria-label=\\"Yellow\\"]"],["see","#info"],["x","(() => { const b = document.querySelectorAll('#colors button'); for (let i = 0; i < 40; i++) b[i % 4].click(); return ['You did it', 'No turns'].some((t) => see('#info').startsWith(t)); })()"]]},["[36, \\"Turn 0 of 12\\", \\"Red\\"]","[\\"Turn 1 of 12\\", 1]","\\"Turn 1 of 12\\"","true"]);` } },
    { result: 3 },
    { exercise: { task: { en: `**Step 1.** \`turn(p)\`: the pipe a quarter turn clockwise (up → right → down → left → up). \`wet(pipes)\`: list of \`'x,y'\` of all fields the water reaches, beginning with \`0,0\` (only if this pipe is open to the left, 8): it flows on if both pipes are open to each other. In the order top to bottom, left to right.`, hi: `**Step 1.** \`turn(p)\`: pipe quarter turn ghadi ki disha mein (up → right → down → left → up). \`wet(pipes)\`: jahan paani pahunche un fields ke \`'x,y'\`, \`0,0\` se shuru (sirf agar left khula, 8): dono pipes ek doosre ki taraf khule toh aage. Order: upar se neeche, left se right.` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: #0d2538; color: #cfe6f5; font: 16px/1.4 system-ui, sans-serif; text-align: center; } #pipes { display: inline-grid; grid-template-columns: repeat(4, 60px); gap: 3px; padding: 10px; border-radius: 16px; background: #143650; } #pipes button { width: 60px; height: 60px; border: 0; border-radius: 8px; background: #1b4566; padding: 0; cursor: pointer; } #pipes svg { display: block; transition: transform .2s; } #pipes path { fill: none; stroke: #6b8aa0; stroke-width: 14; } #pipes .wet path { stroke: #4cc9f0; }
}
</style>
<div id="pipes"></div><p id="water"></p>`, starter: `// a pipe is a set of openings: 1 up, 2 right, 4 down, 8 left (added up)
let pipes = [
  [6, 5, 10, 12],
  [5, 3, 10, 9],
  [3, 12, 6, 10],
  [1, 3, 9, 8],
];
// the water enters from the left at the top left and must reach the bottom right field

// Step 1: write here`, solution: `// a pipe is a set of openings: 1 up, 2 right, 4 down, 8 left (added up)
let pipes = [
  [6, 5, 10, 12],
  [5, 3, 10, 9],
  [3, 12, 6, 10],
  [1, 3, 9, 8],
];
// the water enters from the left at the top left and must reach the bottom right field

const turn = (p) => ((p << 1) & 15) + (p >> 3);
function wet(pipes) {
  const ways = [
    [0, -1, 1, 4],
    [1, 0, 2, 8],
    [0, 1, 4, 1],
    [-1, 0, 8, 2],
  ];
  const seen = new Set();
  const open = pipes[0][0] & 8 ? [[0, 0]] : [];
  while (open.length) {
    const [x, y] = open.pop();
    if (seen.has(\`\${x},\${y}\`)) continue;
    seen.add(\`\${x},\${y}\`);
    for (const [dx, dy, out, into] of ways) {
      const next = pipes[y + dy]?.[x + dx];
      if (next !== undefined && pipes[y][x] & out && next & into)
        open.push([x + dx, y + dy]);
    }
  }
  return pipes
    .flatMap((r, y) => r.map((_, x) => \`\${x},\${y}\`))
    .filter((k) => seen.has(k));
}`, test: 'return jsx({"do":[["x","[turn(1), turn(8), turn(5), turn(12), turn(15)]"],["x","[wet([[10, 10, 12]]), wet([[6, 10]]), wet([[12, 0], [3, 8]])]"]]},["[2, 1, 10, 9, 15]","[[\\"0,0\\", \\"1,0\\", \\"2,0\\"], [], [\\"0,0\\", \\"0,1\\", \\"1,1\\"]]"]);' } },
    { exercise: { task: { en: '**Step 2.** The page: 16 buttons in `#pipes` with an SVG each (lines from the middle to every opening); a click turns the pipe, fields with water get the class `wet`. `#water`: `Water reaches 0 fields`, and `The water runs!` as soon as it reaches the last field.', hi: '**Step 2.** Page: `#pipes` mein 16 buttons, har ek mein SVG (beech se har khule side tak lines); click ghumaye, paani wale fields class `wet`. `#water`: `Water reaches 0 fields`, aakhri field tak pahunche: `The water runs!`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: #0d2538; color: #cfe6f5; font: 16px/1.4 system-ui, sans-serif; text-align: center; } #pipes { display: inline-grid; grid-template-columns: repeat(4, 60px); gap: 3px; padding: 10px; border-radius: 16px; background: #143650; } #pipes button { width: 60px; height: 60px; border: 0; border-radius: 8px; background: #1b4566; padding: 0; cursor: pointer; } #pipes svg { display: block; transition: transform .2s; } #pipes path { fill: none; stroke: #6b8aa0; stroke-width: 14; } #pipes .wet path { stroke: #4cc9f0; }
}
</style>
<div id="pipes"></div><p id="water"></p>`, starter: `// a pipe is a set of openings: 1 up, 2 right, 4 down, 8 left (added up)
let pipes = [
  [6, 5, 10, 12],
  [5, 3, 10, 9],
  [3, 12, 6, 10],
  [1, 3, 9, 8],
];
// the water enters from the left at the top left and must reach the bottom right field

const turn = (p) => ((p << 1) & 15) + (p >> 3);
function wet(pipes) {
  const ways = [
    [0, -1, 1, 4],
    [1, 0, 2, 8],
    [0, 1, 4, 1],
    [-1, 0, 8, 2],
  ];
  const seen = new Set();
  const open = pipes[0][0] & 8 ? [[0, 0]] : [];
  while (open.length) {
    const [x, y] = open.pop();
    if (seen.has(\`\${x},\${y}\`)) continue;
    seen.add(\`\${x},\${y}\`);
    for (const [dx, dy, out, into] of ways) {
      const next = pipes[y + dy]?.[x + dx];
      if (next !== undefined && pipes[y][x] & out && next & into)
        open.push([x + dx, y + dy]);
    }
  }
  return pipes
    .flatMap((r, y) => r.map((_, x) => \`\${x},\${y}\`))
    .filter((k) => seen.has(k));
}

// Step 2: write here`, solution: `// a pipe is a set of openings: 1 up, 2 right, 4 down, 8 left (added up)
let pipes = [
  [6, 5, 10, 12],
  [5, 3, 10, 9],
  [3, 12, 6, 10],
  [1, 3, 9, 8],
];
// the water enters from the left at the top left and must reach the bottom right field

const turn = (p) => ((p << 1) & 15) + (p >> 3);
function wet(pipes) {
  const ways = [
    [0, -1, 1, 4],
    [1, 0, 2, 8],
    [0, 1, 4, 1],
    [-1, 0, 8, 2],
  ];
  const seen = new Set();
  const open = pipes[0][0] & 8 ? [[0, 0]] : [];
  while (open.length) {
    const [x, y] = open.pop();
    if (seen.has(\`\${x},\${y}\`)) continue;
    seen.add(\`\${x},\${y}\`);
    for (const [dx, dy, out, into] of ways) {
      const next = pipes[y + dy]?.[x + dx];
      if (next !== undefined && pipes[y][x] & out && next & into)
        open.push([x + dx, y + dy]);
    }
  }
  return pipes
    .flatMap((r, y) => r.map((_, x) => \`\${x},\${y}\`))
    .filter((k) => seen.has(k));
}

const area = document.querySelector('#pipes');
const PATHS = {
  1: 'M30 30V0',
  2: 'M30 30H60',
  4: 'M30 30V60',
  8: 'M30 30H0',
};
function draw() {
  const water = wet(pipes);
  area.innerHTML = pipes
    .flatMap((row, y) =>
      row.map((p, x) => {
        const d = [1, 2, 4, 8]
          .filter((b) => p & b)
          .map((b) => PATHS[b])
          .join('');
        return \`<button data-x="\${x}" data-y="\${y}" class="\${water.includes(\`\${x},\${y}\`) ? 'wet' : ''}" aria-label="Pipe \${x + 1}, \${y + 1}"><svg width="60" height="60"><path d="\${d}"/></svg></button>\`;
      }),
    )
    .join('');
  document.querySelector('#water').textContent = water.includes('3,3')
    ? 'The water runs!'
    : \`Water reaches \${water.length} fields\`;
}
area.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const { x, y } = b.dataset;
  pipes[y][x] = turn(pipes[y][x]);
  draw();
});
draw();`, test: `return jsx({"do":[["x","[document.querySelectorAll('#pipes button').length, see('#water')]"],["click","[data-x=\\"0\\"][data-y=\\"0\\"]"],["x","[pipes[0][0], document.querySelectorAll('.wet').length, see('#water')]"],["x","(() => { pipes = [[10, 10, 10, 12], [0, 0, 0, 5], [0, 0, 0, 5], [0, 0, 0, 8]]; document.querySelector('[data-x=\\"3\\"][data-y=\\"3\\"]').click(); return [pipes[3][3], see('#water')]; })()"]]},["[16, \\"Water reaches 0 fields\\"]","[12, 8, \\"Water reaches 8 fields\\"]","[1, \\"The water runs!\\"]"]);` } },
    { result: 5 },
    { exercise: { task: { en: `**Step 1.** Picture puzzle (*nonogram*): the numbers at the edge say how many filled fields stand together. \`clue(line)\`: \`'.##.##.'\` → \`[2, 2]\`, empty: \`[0]\`. \`columns(rows)\`: the rows as columns.`, hi: `**Step 1.** Picture puzzle (*nonogram*): kinare ke numbers batate hain kitne bhare fields saath. \`clue(line)\`: \`'.##.##.'\` → \`[2, 2]\`, khaali: \`[0]\`. \`columns(rows)\`: rows ko columns.` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: #f3efe6; color: #2e2a24; font: 15px/1.2 Georgia, serif; display: grid; justify-items: center; } #puzzle { border-collapse: collapse; } #puzzle th { font-weight: 600; padding: 4px 8px; color: #6d6353; } #puzzle thead th { vertical-align: bottom; } #puzzle td { padding: 0; border: 1px solid #b9ad97; } #puzzle td button { width: 36px; height: 36px; border: 0; background: white; display: block; cursor: pointer; font: 18px/1 system-ui; color: #b9ad97; } #puzzle td button.full { background: #2e2a24; }
}
</style>
<table id="puzzle"></table><p id="state"></p>`, starter: `const secret = [
  '.##.##.',
  '#######',
  '#######',
  '.#####.',
  '..###..',
  '...#...',
]; // a heart
let marks = secret.map((row) => [...row].map(() => ''));

// Step 1: write here`, solution: `const secret = [
  '.##.##.',
  '#######',
  '#######',
  '.#####.',
  '..###..',
  '...#...',
]; // a heart
let marks = secret.map((row) => [...row].map(() => ''));

function clue(line) {
  const groups = line.match(/#+/g);
  return groups ? groups.map((g) => g.length) : [0];
}
const columns = (rows) =>
  [...rows[0]].map((_, x) => rows.map((r) => r[x]).join(''));`, test: `return jsx({"do":[["x","[clue('.##.##.'), clue('...'), clue('#.#'), columns(['ab', 'cd', 'ef'])]"]]},["[[2, 2], [0], [1, 1], [\\"ace\\", \\"bdf\\"]]"]);` } },
    { exercise: { task: { en: '**Step 2.** The page: a table with the clues of the columns in `thead` (each number in a line of its own, `<br>`), the clues of the rows as `<th>` (`2 2`), and a `<button>` per field. Clicks change empty → full (class `full`) → `×` → empty. `#state`: `Find the picture`, and `Solved: a heart!` as soon as all clues fit (compare the **clues**, not the secret).', hi: '**Step 2.** Page: table, columns ke clues `thead` mein (har number apni line, `<br>`), rows ke clues `<th>` (`2 2`), har field `<button>`. Click: khaali → bhara (class `full`) → `×` → khaali. `#state`: `Find the picture`, saare clues fit hote hi `Solved: a heart!` (**clues** compare karo, secret nahi).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: #f3efe6; color: #2e2a24; font: 15px/1.2 Georgia, serif; display: grid; justify-items: center; } #puzzle { border-collapse: collapse; } #puzzle th { font-weight: 600; padding: 4px 8px; color: #6d6353; } #puzzle thead th { vertical-align: bottom; } #puzzle td { padding: 0; border: 1px solid #b9ad97; } #puzzle td button { width: 36px; height: 36px; border: 0; background: white; display: block; cursor: pointer; font: 18px/1 system-ui; color: #b9ad97; } #puzzle td button.full { background: #2e2a24; }
}
</style>
<table id="puzzle"></table><p id="state"></p>`, starter: `const secret = [
  '.##.##.',
  '#######',
  '#######',
  '.#####.',
  '..###..',
  '...#...',
]; // a heart
let marks = secret.map((row) => [...row].map(() => ''));

function clue(line) {
  const groups = line.match(/#+/g);
  return groups ? groups.map((g) => g.length) : [0];
}
const columns = (rows) =>
  [...rows[0]].map((_, x) => rows.map((r) => r[x]).join(''));

// Step 2: write here`, solution: `const secret = [
  '.##.##.',
  '#######',
  '#######',
  '.#####.',
  '..###..',
  '...#...',
]; // a heart
let marks = secret.map((row) => [...row].map(() => ''));

function clue(line) {
  const groups = line.match(/#+/g);
  return groups ? groups.map((g) => g.length) : [0];
}
const columns = (rows) =>
  [...rows[0]].map((_, x) => rows.map((r) => r[x]).join(''));

const table = document.querySelector('#puzzle');
const rowClues = secret.map(clue);
const colClues = columns(secret).map(clue);
function solved() {
  const rows = marks.map((r) =>
    r.map((m) => (m === 'full' ? '#' : '.')).join(''),
  );
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  return (
    same(rows.map(clue), rowClues) &&
    same(columns(rows).map(clue), colClues)
  );
}
function draw() {
  const head = colClues.map((c) => \`<th>\${c.join('<br>')}</th>\`).join('');
  const body = marks
    .map(
      (row, y) =>
        \`<tr><th>\${rowClues[y].join(' ')}</th>\${row.map((m, x) => \`<td><button data-x="\${x}" data-y="\${y}" class="\${m === 'full' ? 'full' : ''}" aria-label="Row \${y + 1}, column \${x + 1}">\${m === 'x' ? '×' : ''}</button></td>\`).join('')}</tr>\`,
    )
    .join('');
  table.innerHTML = \`<thead><tr><td style="border:0"></td>\${head}</tr></thead><tbody>\${body}</tbody>\`;
  document.querySelector('#state').textContent = solved()
    ? 'Solved: a heart!'
    : 'Find the picture';
}
table.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const { x, y } = b.dataset;
  marks[y][x] = { '': 'full', full: 'x', x: '' }[marks[y][x]];
  draw();
});
draw();`, test: `return jsx({"do":[["x","[[...document.querySelectorAll('#puzzle thead th')].map((t) => t.innerHTML), [...document.querySelectorAll('#puzzle tbody th')].map((t) => t.textContent), see('#state')]"],["click","[data-x=\\"1\\"][data-y=\\"0\\"]"],["x","document.querySelectorAll('.full').length"],["click","[data-x=\\"1\\"][data-y=\\"0\\"]"],["x","see('[data-x=\\"1\\"][data-y=\\"0\\"]')"],["click","[data-x=\\"1\\"][data-y=\\"0\\"]"],["x","(() => { secret.forEach((r, y) => [...r].forEach((c, x) => { if (c === '#') document.querySelector(\`[data-x=\\"\${x}\\"][data-y=\\"\${y}\\"]\`).click(); })); return see('#state'); })()"]]},["[[\\"2\\", \\"4\\", \\"5\\", \\"5\\", \\"5\\", \\"4\\", \\"2\\"], [\\"2 2\\", \\"7\\", \\"7\\", \\"5\\", \\"3\\", \\"1\\"], \\"Find the picture\\"]","1","\\"×\\"","\\"Solved: a heart!\\""]);` } },
  ],
};
