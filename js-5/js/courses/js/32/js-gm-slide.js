export default {
  id: 'js-gm-slide',
  title: { en: 'Fifteen: the sliding puzzle', hi: 'Fifteen: khiskane wala puzzle' },
  blocks: [
    { exercise: { task: { en: `Write the function \`solvable\`. Half of all mixtures of the 15-puzzle cannot be solved! For a width of 4: count the inversions (a greater number before a smaller one, without 0); with the empty field in row \`r\` counted from below (1 = lowest): solvable if \`inversions + r\` is odd.

- \`solvable([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0])\` → \`true\`
- \`solvable([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 14, 0])\` → \`false\``, hi: `Function \`solvable\` likho. 15-puzzle ke aadhe mixtures solve ho hi nahi sakte! Width 4: inversions gino (bada number chhote se pehle, 0 ke bina); khaali field neeche se row \`r\` (1 = sabse neeche): solvable agar \`inversions + r\` odd.

- \`solvable([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0])\` → \`true\`
- \`solvable([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 14, 0])\` → \`false\`` }, starter: `function solvable(list) {
  
}`, solution: `function solvable(list) {
  let n = 0;
  const real = list.filter(Boolean);
  for (let i = 0; i < real.length; i++)
    for (let k = i + 1; k < real.length; k++) if (real[i] > real[k]) n++;
  const r = 4 - Math.floor(list.indexOf(0) / 4);
  return (n + r) % 2 === 1;
}`, test: 'return jsx({"f":"solvable","args":["[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0]","[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 14, 0]","[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 13, 14, 15, 12]"]},["true","false","true"]);' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `push(tiles, i)`: a click on place `i`: if it is in the same row or column as the empty place, **all** tiles between them move by one; otherwise the same list. A new list.', hi: '**Step 1.** `push(tiles, i)`: jagah `i` par click: khaali jagah ki same row ya column mein ho toh beech ke **saare** tiles ek khiskein; warna wahi list. Nayi list.' }, html: `<style data-cs>
@layer base {
  html { background: #f1ebe0; } body { padding: 18px; color: #3b3123; font-family: Georgia, serif; text-align: center; } #box { position: relative; width: 280px; height: 280px; margin: auto; border: 10px solid #7a5b36; border-radius: 14px; background: #b7a27f; } #box button { position: absolute; width: 68px; height: 68px; border: 0; border-radius: 9px; background: linear-gradient(#fdf6e7, #ead9b8); font: 700 25px Georgia, serif; transition: translate .12s; translate: calc(var(--x) * 70px + 1px) calc(var(--y) * 70px + 1px); left: 0; top: 0; } #mix { padding: 11px 26px; border: 0; border-radius: 11px; background: #7a5b36; color: white; font: inherit; }
}
</style>
<div id="box"></div><p><b id="moves">0</b> moves</p><button id="mix">Mix</button><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
let tiles = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0]; // 0 = empty
let moves = 0;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let tiles = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0]; // 0 = empty
let moves = 0;

function push(list, i) {
  let hole = list.indexOf(0);
  const row = Math.floor(i / 4) === Math.floor(hole / 4);
  if (i === hole || (!row && i % 4 !== hole % 4)) return list;
  const step = (row ? 1 : 4) * Math.sign(i - hole);
  const next = [...list];
  while (hole !== i) {
    next[hole] = next[hole + step];
    hole += step;
  }
  next[i] = 0;
  return next;
}`, test: 'return jsx({"do":[["x","[push(tiles, 14).slice(12), push(tiles, 12).slice(12), push(tiles, 3).filter((_, i) => i % 4 === 3), push(tiles, 0) === tiles]"]]},["[[13, 14, 0, 15], [0, 13, 14, 15], [0, 4, 8, 12], true]"]);' } },
    { exercise: { task: { en: '**Step 2.** The page: a `<button style="--x: 0; --y: 0">1</button>` per tile (made **once**, then only `--x`/`--y` change, so that the CSS lets them glide). A click pushes, `#moves` counts, arrow keys move a tile into the hole (`ArrowLeft`: the tile on the right of the hole). `#mix` makes 200 random legal moves (so it is always solvable) and sets the counter to 0. In order again: `#info` `Done!`.', hi: '**Step 2.** Page: har tile ka `<button style="--x: 0; --y: 0">1</button>` (**ek baar** banao, phir sirf `--x`/`--y` badlein, CSS khiskaye). Click dhakele, `#moves` gine, arrow keys tile ko khaali jagah mein (`ArrowLeft`: daayein wala tile). `#mix` 200 random legal moves (isliye hamesha solvable), counter 0. Phir order mein: `#info` `Done!`.' }, html: `<style data-cs>
@layer base {
  html { background: #f1ebe0; } body { padding: 18px; color: #3b3123; font-family: Georgia, serif; text-align: center; } #box { position: relative; width: 280px; height: 280px; margin: auto; border: 10px solid #7a5b36; border-radius: 14px; background: #b7a27f; } #box button { position: absolute; width: 68px; height: 68px; border: 0; border-radius: 9px; background: linear-gradient(#fdf6e7, #ead9b8); font: 700 25px Georgia, serif; transition: translate .12s; translate: calc(var(--x) * 70px + 1px) calc(var(--y) * 70px + 1px); left: 0; top: 0; } #mix { padding: 11px 26px; border: 0; border-radius: 11px; background: #7a5b36; color: white; font: inherit; }
}
</style>
<div id="box"></div><p><b id="moves">0</b> moves</p><button id="mix">Mix</button><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
let tiles = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0]; // 0 = empty
let moves = 0;

function push(list, i) {
  let hole = list.indexOf(0);
  const row = Math.floor(i / 4) === Math.floor(hole / 4);
  if (i === hole || (!row && i % 4 !== hole % 4)) return list;
  const step = (row ? 1 : 4) * Math.sign(i - hole);
  const next = [...list];
  while (hole !== i) {
    next[hole] = next[hole + step];
    hole += step;
  }
  next[i] = 0;
  return next;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let tiles = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0]; // 0 = empty
let moves = 0;

function push(list, i) {
  let hole = list.indexOf(0);
  const row = Math.floor(i / 4) === Math.floor(hole / 4);
  if (i === hole || (!row && i % 4 !== hole % 4)) return list;
  const step = (row ? 1 : 4) * Math.sign(i - hole);
  const next = [...list];
  while (hole !== i) {
    next[hole] = next[hole + step];
    hole += step;
  }
  next[i] = 0;
  return next;
}

const buttons = Array.from({ length: 15 }, (_, i) =>
  Object.assign(document.createElement('button'), { textContent: i + 1 }),
);
$('#box').append(...buttons);
function render() {
  tiles.forEach((n, i) => {
    if (!n) return;
    buttons[n - 1].style.setProperty('--x', i % 4);
    buttons[n - 1].style.setProperty('--y', Math.floor(i / 4));
  });
  $('#moves').textContent = moves;
  $('#info').textContent =
    moves && tiles.every((n, i) => n === (i + 1) % 16) ? 'Done!' : '';
}
function go(i) {
  const next = push(tiles, i);
  if (next === tiles) return;
  tiles = next;
  moves++;
  render();
}
$('#box').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    go(tiles.indexOf(Number(event.target.textContent)));
});
document.addEventListener('keydown', (event) => {
  const hole = tiles.indexOf(0);
  const step = {
    ArrowLeft: hole % 4 < 3 && 1,
    ArrowRight: hole % 4 > 0 && -1,
    ArrowUp: hole < 12 && 4,
    ArrowDown: hole > 3 && -4,
  }[event.key];
  if (step) go(hole + step);
});
$('#mix').addEventListener('click', () => {
  for (let i = 0; i < 200; i++) {
    const hole = tiles.indexOf(0);
    const same = Array.from({ length: 16 }, (_, k) => k).filter(
      (k) =>
        k !== hole &&
        (k % 4 === hole % 4 || Math.floor(k / 4) === Math.floor(hole / 4)),
    );
    tiles = push(tiles, same[Math.floor(Math.random() * same.length)]);
  }
  moves = 0;
  render();
});
render();`, test: `return jsx({"do":[["x","(() => { buttons[11].click(); const a = [tiles.slice(8), see('#moves'), buttons[11].style.getPropertyValue('--y')]; document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })); a.push(tiles[11], tiles[10]); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true })); buttons[11].click(); return [...a, see('#info'), see('#moves')]; })()"],["click","#mix"],["x","[see('#moves'), new Set(tiles).size, tiles.every((n, i) => n === (i + 1) % 16)]"]]},["[[9, 10, 11, 0, 13, 14, 15, 12], \\"1\\", \\"3\\", 11, 0, \\"Done!\\", \\"4\\"]","[\\"0\\", 16, false]"]);` } },
  ],
};
