export default {
  id: 'js-gm-dice',
  title: { en: 'Race games: snakes, ladders and tambola', hi: 'Race games: saanp seedhi aur tambola' },
  blocks: [
    { exercise: { task: { en: `Write the function \`laddersGo\`. Snakes and ladders: \`jumps\` = \`{ 3: 22, 17: 4 }\`. From \`at\` with a throw: beyond 100 one stays; a jump is taken once.

- \`laddersGo(1, 2, { 3: 22, 17: 4 })\` → \`22\`
- \`laddersGo(98, 5, {})\` → \`98\``, hi: `Function \`laddersGo\` likho. Saanp seedhi: \`jumps\` = \`{ 3: 22, 17: 4 }\`. \`at\` se throw: 100 se aage toh wahin; jump ek baar.

- \`laddersGo(1, 2, { 3: 22, 17: 4 })\` → \`22\`
- \`laddersGo(98, 5, {})\` → \`98\`` }, starter: `function laddersGo(at, dice, jumps) {
  
}`, solution: `function laddersGo(at, dice, jumps) {
  const to = at + dice;
  if (to > 100) return at;
  return jumps[to] ?? to;
}`, test: 'return jsx({"f":"laddersGo","args":["1, 2, { 3: 22, 17: 4 }","98, 5, {}","14, 3, { 3: 22, 17: 4 }"]},["22","98","4"]);' } },
    { exercise: { task: { en: `Write the function \`laddersShort\`. The fewest throws from 1 to 100 (you may choose the dice): breadth-first search.

- \`laddersShort({})\` → \`17\`
- \`laddersShort({ 2: 90 })\` → \`3\``, hi: `Function \`laddersShort\` likho. 1 se 100 tak sabse kam throws (dice tum chuno): breadth-first search.

- \`laddersShort({})\` → \`17\`
- \`laddersShort({ 2: 90 })\` → \`3\`` }, starter: `function laddersShort(jumps) {
  
}`, solution: `function laddersShort(jumps) {
  let ring = [1];
  const seen = new Set(ring);
  for (let n = 0; ring.length; n++) {
    if (ring.includes(100)) return n;
    const next = [];
    for (const p of ring)
      for (let d = 1; d <= 6; d++) {
        if (p + d > 100) continue;
        const t = jumps[p + d] ?? p + d;
        if (!seen.has(t)) {
          seen.add(t);
          next.push(t);
        }
      }
    ring = next;
  }
  return -1;
}`, test: 'return jsx({"f":"laddersShort","args":["{}","{ 2: 90 }","{ 7: 60, 65: 98, 12: 3 }"]},["17","3","3"]);' } },
    { exercise: { task: { en: `Write the function \`tambolaTicket\`. Is it a right tambola ticket? 3 rows of 9 numbers (0 = empty): 5 numbers per row; column c holds only \`c × 10 … c × 10 + 9\` (first 1–9, last 80–90), ascending from above; every column has at least one number.

- \`tambolaTicket([[1, 11, 0, 31, 0, 51, 0, 71, 0], [0, 12, 22, 0, 42, 0, 62, 0, 82], [3, 0, 23, 0, 43, 0, 63, 0, 90]])\` → \`true\`
- \`tambolaTicket([[1, 11, 0, 31, 0, 51, 0, 71, 0], [0, 12, 22, 0, 42, 0, 62, 0, 82], [3, 0, 21, 0, 43, 0, 63, 0, 90]])\` → \`false\``, hi: `Function \`tambolaTicket\` likho. Kya sahi tambola ticket? 3 rows, 9 numbers (0 = khaali): har row 5 numbers; column c mein sirf \`c × 10 … c × 10 + 9\` (pehla 1–9, aakhri 80–90), upar se badhte; har column mein kam se kam ek.

- \`tambolaTicket([[1, 11, 0, 31, 0, 51, 0, 71, 0], [0, 12, 22, 0, 42, 0, 62, 0, 82], [3, 0, 23, 0, 43, 0, 63, 0, 90]])\` → \`true\`
- \`tambolaTicket([[1, 11, 0, 31, 0, 51, 0, 71, 0], [0, 12, 22, 0, 42, 0, 62, 0, 82], [3, 0, 21, 0, 43, 0, 63, 0, 90]])\` → \`false\`` }, starter: `function tambolaTicket(rows) {
  
}`, solution: `function tambolaTicket(rows) {
  return (
    rows.every((r) => r.filter(Boolean).length === 5) &&
    Array.from({ length: 9 }, (_, c) =>
      rows.map((r) => r[c]).filter(Boolean),
    ).every(
      (col, c) =>
        col.length > 0 &&
        col.every(
          (n, i) =>
            n >= (c ? c * 10 : 1) &&
            n <= (c === 8 ? 90 : c * 10 + 9) &&
            (!i || n > col[i - 1]),
        ),
    )
  );
}`, test: 'return jsx({"f":"tambolaTicket","args":["[[1, 11, 0, 31, 0, 51, 0, 71, 0], [0, 12, 22, 0, 42, 0, 62, 0, 82], [3, 0, 23, 0, 43, 0, 63, 0, 90]]","[[1, 11, 0, 31, 0, 51, 0, 71, 0], [0, 12, 22, 0, 42, 0, 62, 0, 82], [3, 0, 21, 0, 43, 0, 63, 0, 90]]","[[1, 2, 3, 4, 5, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0]]"]},["true","false","false"]);' } },
    { exercise: { task: { en: 'Snakes and ladders for two (`🔴` you, `🔵` the computer). `JUMPS` and `dice()` are given. `#board`: 100 `<div>`, field 100 at the top left, rows in zigzag (91 at the top right side, 81 below it on the right …: the lowest row goes from left to right, the next from right to left), with the number; classes `up` (foot of a ladder) and `down` (head of a snake); the pieces as `<b>`. `#roll`: you, then the computer; `#dice` shows your throw (`⚀`…`⚅`); `#info`: `You: 14, computer: 3`; at 100 `You win!` / `The computer wins`, and `#roll` is `disabled`.', hi: 'Do ke liye saanp seedhi (`🔴` tum, `🔵` computer). `JUMPS` aur `dice()` diye hain. `#board`: 100 `<div>`, field 100 upar-baayein, rows zigzag (sabse neeche ki row baayein se daayein, agli daayein se baayein), number ke saath; class `up` (seedhi ka neeche), `down` (saanp ka sir); pieces `<b>`. `#roll`: tum, phir computer; `#dice` tumhara throw (`⚀`…`⚅`); `#info`: `You: 14, computer: 3`; 100 par `You win!` / `The computer wins`, `#roll` `disabled`.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0d5; } body { max-width: 350px; margin: auto; padding: 14px; color: #003049; font-family: system-ui, sans-serif; } #board { display: grid; grid-template-columns: repeat(10, 1fr); border-radius: 12px; overflow: hidden; } #board div { position: relative; aspect-ratio: 1; padding: 2px; background: #fff; font-size: 10px; } #board div:nth-child(odd) { background: #f7dfae; } #board .up { background: #a7e0b7; } #board .down { background: #f3a9a0; } #board b { position: absolute; inset: 0; display: grid; place-items: center; font-size: 19px; } #roll { padding: 13px 26px; margin: 14px 10px 0 0; border: 0; border-radius: 13px; background: #c1121f; color: white; font: inherit; font-weight: 700; } #dice { font-size: 40px; vertical-align: middle; }
}
</style>
<div id="board"></div><button id="roll">Roll</button><span id="dice">⚀</span><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const JUMPS = {
  4: 25,
  13: 46,
  42: 63,
  50: 69,
  74: 92,
  27: 5,
  40: 3,
  54: 31,
  66: 45,
  89: 53,
  99: 41,
};
let dice = () => 1 + Math.floor(Math.random() * 6);`, solution: `const $ = (selector) => document.querySelector(selector);
const JUMPS = {
  4: 25,
  13: 46,
  42: 63,
  50: 69,
  74: 92,
  27: 5,
  40: 3,
  54: 31,
  66: 45,
  89: 53,
  99: 41,
};
let dice = () => 1 + Math.floor(Math.random() * 6);
const at = { '🔴': 1, '🔵': 1 };

function render() {
  let out = '';
  for (let row = 9; row >= 0; row--) {
    for (let x = 0; x < 10; x++) {
      const n = row * 10 + (row % 2 ? 10 - x : x + 1);
      const kind = !JUMPS[n] ? '' : JUMPS[n] > n ? 'up' : 'down';
      const here = Object.keys(at)
        .filter((p) => at[p] === n)
        .join('');
      out += \`<div class="\${kind}">\${n}\${here ? \`<b>\${here}</b>\` : ''}</div>\`;
    }
  }
  $('#board').innerHTML = out;
}
function go(who, n) {
  const to = at[who] + n;
  if (to <= 100) at[who] = JUMPS[to] ?? to;
  return at[who] === 100;
}
$('#roll').addEventListener('click', () => {
  const mine = dice();
  $('#dice').textContent = '⚀⚁⚂⚃⚄⚅'[mine - 1];
  const won = go('🔴', mine);
  const lost = !won && go('🔵', dice());
  render();
  $('#info').textContent = won
    ? 'You win!'
    : lost
      ? 'The computer wins'
      : \`You: \${at['🔴']}, computer: \${at['🔵']}\`;
  $('#roll').disabled = won || lost;
});
render();`, test: `return jsx({"do":[["x","[see('#board div').length, see('#board div').slice(0, 2), see('#board div').slice(10, 12), document.querySelectorAll('.up').length, document.querySelectorAll('.down').length]"],["x","(() => { const list = [3, 6]; dice = () => list.shift(); document.querySelector('#roll').click(); return [see('#info'), see('#dice'), see('#board b')]; })()"],["x","(() => { at['🔴'] = 97; const list = [5, 1, 3]; dice = () => list.shift(); document.querySelector('#roll').click(); const a = see('#info'); document.querySelector('#roll').click(); return [a, see('#info'), document.querySelector('#roll').disabled]; })()"]]},["[100, [\\"100\\", \\"99\\"], [\\"81\\", \\"82\\"], 5, 6]","[\\"You: 25, computer: 7\\", \\"⚂\\", [\\"🔴\\", \\"🔵\\"]]","[\\"You: 97, computer: 8\\", \\"You win!\\", true]"]);` } },
  ],
};
