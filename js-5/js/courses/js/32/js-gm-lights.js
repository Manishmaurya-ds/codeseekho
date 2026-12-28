export default {
  id: 'js-gm-lights',
  title: { en: 'Lights out, nim and other small thinkers', hi: 'Lights out, nim aur chhote dimaag wale' },
  blocks: [
    { exercise: { task: { en: `Write the function \`lightsPress\`. A 3 × 3 field of lights as text (\`'#'\` on, \`'.'\` off, row by row). Pressing field \`i\` switches it and its neighbours above, below, left and right. Give the new text.

- \`lightsPress('.........', 4)\` → \`".#.###.#."\`
- \`lightsPress('#########', 0)\` → \`"..#.#####"\``, hi: `Function \`lightsPress\` likho. 3 × 3 lights text mein (\`'#'\` on, \`'.'\` off, row by row). Field \`i\` dabana use aur upar, neeche, baayein, daayein padosi ko palte. Naya text do.

- \`lightsPress('.........', 4)\` → \`".#.###.#."\`
- \`lightsPress('#########', 0)\` → \`"..#.#####"\`` }, starter: `function lightsPress(field, i) {
  
}`, solution: `function lightsPress(field, i) {
  return [...field]
    .map((c, k) => {
      const near =
        k === i ||
        Math.abs(k - i) === 3 ||
        (Math.abs(k - i) === 1 && Math.floor(k / 3) === Math.floor(i / 3));
      return near ? (c === '#' ? '.' : '#') : c;
    })
    .join('');
}`, test: `return jsx({"f":"lightsPress","args":["'.........', 4","'#########', 0","'.#.#.#.#.', 4"]},["\\".#.###.#.\\"","\\"..#.#####\\"","\\"....#....\\""]);` } },
    { exercise: { task: { en: `Write the function \`lightsSolve\`. Find the shortest way to switch all lights off: each field is pressed at most once, so there are only 512 possibilities. Give the pressed fields (smallest number; equal: the first in counting order of the bits 0 … 8), otherwise \`null\`.

- \`lightsSolve('.#.###.#.')\` → \`[4]\`
- \`lightsSolve('.........')\` → \`[]\``, hi: `Function \`lightsSolve\` likho. Saari lights band karne ka sabse chhota tareeka: har field max ek baar, yaani sirf 512 options. Dabe fields do (sabse kam; barabar: bits 0 … 8 ki ginti mein pehla), warna \`null\`.

- \`lightsSolve('.#.###.#.')\` → \`[4]\`
- \`lightsSolve('.........')\` → \`[]\`` }, starter: `function lightsSolve(field) {
  
}`, solution: `function lightsSolve(field) {
  const press = (f, i) =>
    [...f]
      .map((c, k) =>
        k === i ||
        Math.abs(k - i) === 3 ||
        (Math.abs(k - i) === 1 && Math.floor(k / 3) === Math.floor(i / 3))
          ? c === '#'
            ? '.'
            : '#'
          : c,
      )
      .join('');
  let best = null;
  for (let m = 0; m < 512; m++) {
    const list = [...Array(9).keys()].filter((i) => m & (1 << i));
    if (best && list.length >= best.length) continue;
    if (!list.reduce(press, field).includes('#')) best = list;
  }
  return best;
}`, test: `return jsx({"f":"lightsSolve","args":["'.#.###.#.'","'.........'","'#.#......'"]},["[4]","[]","[3, 5, 6, 8]"]);` } },
    { exercise: { task: { en: `Write the function \`takeMatches\`. One heap of \`n\` matches; each player takes 1 to \`max\`; whoever takes the last one wins. Leave the other one a multiple of \`max + 1\`: give the number to take, or 1 if that is not possible.

- \`takeMatches(21, 3)\` → \`1\`
- \`takeMatches(10, 3)\` → \`2\``, hi: `Function \`takeMatches\` likho. \`n\` maachis ka ek dher; har player 1 se \`max\` le; aakhri lene wala jeete. Doosre ko \`max + 1\` ka multiple chhodo: kitni leni hai, na ho sake toh 1.

- \`takeMatches(21, 3)\` → \`1\`
- \`takeMatches(10, 3)\` → \`2\`` }, starter: `function takeMatches(n, max) {
  
}`, solution: `function takeMatches(n, max) {
  return n % (max + 1) || 1;
}`, test: 'return jsx({"f":"takeMatches","args":["21, 3","10, 3","8, 3","100, 10"]},["1","2","1","1"]);' } },
    { exercise: { task: { en: `Write the function \`pegMoves\`. Peg solitaire in a line: \`'##.#.'\` (\`#\` peg, \`.\` hole). A peg jumps over a neighbour into the hole behind it, the neighbour is taken away. Give all lines that are possible after one move (from left to right by the place of the jumping peg, first to the right, then to the left).

- \`pegMoves('##.#.')\` → \`["..##."]\`
- \`pegMoves('.##.')\` → \`["...#", "#..."]\``, hi: `Function \`pegMoves\` likho. Line mein peg solitaire: \`'##.#.'\` (\`#\` peg, \`.\` khaali). Peg padosi ke upar se peeche ke khaali mein kudta hai, padosi hatta hai. Ek move ke baad ki saari lines do (kudne wale peg ki jagah se baayein se daayein, pehle daayein, phir baayein).

- \`pegMoves('##.#.')\` → \`["..##."]\`
- \`pegMoves('.##.')\` → \`["...#", "#..."]\`` }, starter: `function pegMoves(line) {
  
}`, solution: `function pegMoves(line) {
  const out = [];
  for (let i = 0; i < line.length; i++)
    for (const d of [1, -1]) {
      if (line[i] !== '#' || line[i + d] !== '#' || line[i + 2 * d] !== '.')
        continue;
      const next = [...line];
      next[i] = '.';
      next[i + d] = '.';
      next[i + 2 * d] = '#';
      out.push(next.join(''));
    }
  return out;
}`, test: `return jsx({"f":"pegMoves","args":["'##.#.'","'.##.'","'###'"]},["[\\"..##.\\"]","[\\"...#\\", \\"#...\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`queensOk\`. Eight queens: \`cols[i]\` = the column of the queen in row \`i\`. Does no queen attack another one?

- \`queensOk([0, 4, 7, 5, 2, 6, 1, 3])\` → \`true\`
- \`queensOk([0, 1])\` → \`false\``, hi: `Function \`queensOk\` likho. Aath raniyan: \`cols[i]\` = row \`i\` ki rani ka column. Koi kisi par hamla nahi?

- \`queensOk([0, 4, 7, 5, 2, 6, 1, 3])\` → \`true\`
- \`queensOk([0, 1])\` → \`false\`` }, starter: `function queensOk(cols) {
  
}`, solution: `function queensOk(cols) {
  return cols.every((c, i) =>
    cols.every(
      (d, k) => i === k || (c !== d && Math.abs(c - d) !== Math.abs(i - k)),
    ),
  );
}`, test: 'return jsx({"f":"queensOk","args":["[0, 4, 7, 5, 2, 6, 1, 3]","[0, 1]","[1, 3, 0, 2]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`knightTour\`. A knight must visit all fields of an \`n × n\` board. Warnsdorff's rule: always go to the free field that itself has the **fewest** free next fields (equal: the first in the order of the jumps \`[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]\`). Begin at (0, 0) and give how many fields were visited when it got stuck or finished.

- \`knightTour(5)\` → \`25\`
- \`knightTour(8)\` → \`64\``, hi: `Function \`knightTour\` likho. Ghoda \`n × n\` board ke saare fields ghoome. Warnsdorff ka rule: hamesha us khaali field par jiske apne khaali agle fields **sabse kam** (barabar: jumps \`[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]\` ke order mein pehla). (0, 0) se shuru, atakne ya khatam hone tak kitne fields.

- \`knightTour(5)\` → \`25\`
- \`knightTour(8)\` → \`64\`` }, starter: `function knightTour(n) {
  
}`, solution: `function knightTour(n) {
  const J = [
    [1, 2],
    [2, 1],
    [2, -1],
    [1, -2],
    [-1, -2],
    [-2, -1],
    [-2, 1],
    [-1, 2],
  ];
  const seen = new Set([0]);
  const next = ([x, y]) =>
    J.map(([a, b]) => [x + a, y + b]).filter(
      ([a, b]) =>
        a >= 0 && b >= 0 && a < n && b < n && !seen.has(b * n + a),
    );
  let at = [0, 0];
  for (;;) {
    const list = next(at);
    if (!list.length) return seen.size;
    at = list.reduce((best, p) =>
      next(p).length < next(best).length ? p : best,
    );
    seen.add(at[1] * n + at[0]);
  }
}`, test: 'return jsx({"f":"knightTour","args":["5","8","3","1"]},["25","64","8","1"]);' } },
    { exercise: { task: { en: 'The game **Lights out**: 9 buttons (class `on` = light). A click switches the field and its neighbours; all dark: `#info` `Dark in 3 clicks`. `#new`: begin with a dark field and press 5 random fields (so it can always be solved; if it is dark by accident, again). `#hint` gives a field of the shortest solution the class `tip` until the next click. (`lightsPress` and `lightsSolve` from above may be written again.)', hi: 'Game **Lights out**: 9 buttons (class `on` = light). Click field aur padosi palte; sab band: `#info` `Dark in 3 clicks`. `#new`: andhere se shuru, 5 random fields dabao (hamesha solvable; galti se andhera ho toh phir). `#hint` sabse chhote solution ke ek field ko agle click tak class `tip`. (Upar ke `lightsPress` aur `lightsSolve` phir likh sakte ho.)' }, html: `<style data-cs>
@layer base {
  html { background: #0b0f1a; } body { padding: 22px; color: #e6ecff; font-family: system-ui, sans-serif; text-align: center; } #field { display: inline-grid; grid-template-columns: repeat(3, 82px); gap: 10px; } #field button { height: 82px; border: 0; border-radius: 20px; background: #1b2338; transition: .2s; } #field .on { background: #ffd54a; box-shadow: 0 0 34px #ffd54a99; } #field .tip { outline: 3px solid white; } body > button { padding: 11px 20px; border: 0; border-radius: 12px; background: #2b3657; color: inherit; font: inherit; }
}
</style>
<div id="field"></div><p id="info"></p><button id="new">New puzzle</button> <button id="hint">Hint</button>`, starter: '', solution: `const $ = (selector) => document.querySelector(selector);
let field = '.#.###.#.';
let clicks = 0;
let tip = -1;

const press = (f, i) =>
  [...f]
    .map((c, k) =>
      k === i ||
      Math.abs(k - i) === 3 ||
      (Math.abs(k - i) === 1 && Math.floor(k / 3) === Math.floor(i / 3))
        ? c === '#'
          ? '.'
          : '#'
        : c,
    )
    .join('');
function solve(f) {
  let best = null;
  for (let m = 0; m < 512; m++) {
    const list = [...Array(9).keys()].filter((i) => m & (1 << i));
    if (
      (!best || list.length < best.length) &&
      !list.reduce(press, f).includes('#')
    )
      best = list;
  }
  return best;
}
function render() {
  $('#field').innerHTML = [...field]
    .map(
      (c, i) =>
        \`<button class="\${c === '#' ? 'on' : ''} \${i === tip ? 'tip' : ''}" aria-label="Field \${i + 1}"></button>\`,
    )
    .join('');
  $('#info').textContent =
    clicks && !field.includes('#') ? \`Dark in \${clicks} clicks\` : '';
}
$('#field').addEventListener('click', (event) => {
  const i = [...$('#field').children].indexOf(event.target);
  if (i < 0) return;
  field = press(field, i);
  clicks++;
  tip = -1;
  render();
});
$('#new').addEventListener('click', () => {
  do {
    field = '.........';
    for (let k = 0; k < 5; k++)
      field = press(field, Math.floor(Math.random() * 9));
  } while (!field.includes('#'));
  clicks = 0;
  render();
});
$('#hint').addEventListener('click', () => {
  tip = solve(field)[0] ?? -1;
  render();
});
render();`, test: `return jsx({"do":[["x","document.querySelectorAll('.on').length"],["click","#hint"],["x","[...document.querySelectorAll('#field button')].findIndex((b) => b.classList.contains('tip'))"],["click","#field button:nth-child(5)"],["x","[see('#info') , document.querySelectorAll('.on').length, document.querySelectorAll('.tip').length]"],["click","#new"],["x","[document.querySelectorAll('.on').length > 0, see('#info')]"],["x","(() => { let n = 0; while (document.querySelector('.on') && n < 9) { document.querySelector('#hint').click(); document.querySelector('.tip').click(); n++; } return [document.querySelectorAll('.on').length, see('#info') === \`Dark in \${n} click\${'s'}\`]; })()"]]},["5","4","[\\"Dark in 1 clicks\\", 0, 0]","[true, \\"\\"]","[0, true]"]);` } },
  ],
};
