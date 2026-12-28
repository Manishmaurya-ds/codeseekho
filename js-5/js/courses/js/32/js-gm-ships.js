export default {
  id: 'js-gm-ships',
  title: { en: 'Sink the ships', hi: 'Jahaaz dubao' },
  blocks: [
    { exercise: { task: { en: `Write the function \`shipsPlace\`. Do ships fit? \`ships\` = lists of fields such as \`[['A1', 'A2'], ['C3']]\`: every ship lies straight and without gaps, no two ships touch (not even at corners).

- \`shipsPlace([['A1', 'A2'], ['C3']])\` → \`true\`
- \`shipsPlace([['A1', 'A2'], ['B3']])\` → \`false\``, hi: `Function \`shipsPlace\` likho. Kya jahaaz fit? \`ships\` = fields ki lists \`[['A1', 'A2'], ['C3']]\`: har jahaaz seedha bina gap, koi do ek doosre ko na chhooyein (kone se bhi nahi).

- \`shipsPlace([['A1', 'A2'], ['C3']])\` → \`true\`
- \`shipsPlace([['A1', 'A2'], ['B3']])\` → \`false\`` }, starter: `function shipsPlace(ships) {
  
}`, solution: `function shipsPlace(ships) {
  const at = (f) => [f.charCodeAt(0) - 65, Number(f.slice(1))];
  const straight = (s) => {
    const p = s.map(at);
    const same = (k) => p.every((q) => q[k] === p[0][k]);
    if (!same(0) && !same(1)) return false;
    const k = same(0) ? 1 : 0;
    const v = p.map((q) => q[k]).sort((a, b) => a - b);
    return v.every((x, i) => !i || x === v[i - 1] + 1);
  };
  const near = (a, b) =>
    a.some((f) =>
      b.some(
        (g) =>
          Math.abs(at(f)[0] - at(g)[0]) <= 1 &&
          Math.abs(at(f)[1] - at(g)[1]) <= 1,
      ),
    );
  return (
    ships.every(straight) &&
    ships.every((a, i) => ships.every((b, k) => k <= i || !near(a, b)))
  );
}`, test: `return jsx({"f":"shipsPlace","args":["[['A1', 'A2'], ['C3']]","[['A1', 'A2'], ['B3']]","[['A1', 'A3']]","[['A1', 'B2']]"]},["true","false","false","false"]);` } },
    { result: 2 },
    { exercise: { task: { en: `**Step 1.** \`state(sea, i)\`: \`'sunk'\` (all fields of this ship were hit), \`'hit'\`, \`'miss'\` or \`''\` (no shot yet). \`aim(sea)\`: where the computer shoots: if there is a \`hit\` ship that is not sunk, a free neighbour of a hit field (order: right, left, below, above, over the hits ascending); if there are two hits in a row, only in the direction of this line; otherwise the first field without a shot of the pattern \`(x + y) % 2 === 0\`, then any.`, hi: `**Step 1.** \`state(sea, i)\`: \`'sunk'\` (jahaaz ke saare fields hit), \`'hit'\`, \`'miss'\` ya \`''\` (abhi shot nahi). \`aim(sea)\`: computer kahan: koi \`hit\` jahaaz jo dooba nahi, toh hit field ka khaali padosi (order: daayein, baayein, neeche, upar, hits chhote se bade); do hits line mein hon toh sirf usi line mein; warna \`(x + y) % 2 === 0\` pattern ka pehla bina shot field, phir koi bhi.` }, html: `<style data-cs>
@layer base {
  html { background: #06283d; } body { max-width: 260px; margin: auto; padding: 14px; color: #dff6ff; font-family: system-ui, sans-serif; text-align: center; } .sea { display: grid; grid-template-columns: repeat(6, 1fr); gap: 3px; } .sea button { aspect-ratio: 1; padding: 0; border: 0; border-radius: 6px; background: #1363df; color: white; font-size: 20px; } .sea .ship { background: #9fb4c7; } .sea .hit { background: #ef476f; } .sea .sunk { background: #6d1f33; } .sea .miss { background: #47b5ff; } #mine { zoom: .7; }
}
</style>
<div class="sea" id="mine"></div><p id="info"></p><div class="sea" id="foe"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const N = 6;
const mine = { ships: [[0, 1, 2], [20, 26], [35]], shots: new Set() };
const foe = { ships: [[3, 9, 15], [24, 25], [34]], shots: new Set() };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const N = 6;
const mine = { ships: [[0, 1, 2], [20, 26], [35]], shots: new Set() };
const foe = { ships: [[3, 9, 15], [24, 25], [34]], shots: new Set() };

function state(sea, i) {
  if (!sea.shots.has(i)) return '';
  const ship = sea.ships.find((s) => s.includes(i));
  if (!ship) return 'miss';
  return ship.every((k) => sea.shots.has(k)) ? 'sunk' : 'hit';
}
function aim(sea) {
  const all = Array.from({ length: N * N }, (_, i) => i);
  const hits = all.filter((i) => state(sea, i) === 'hit');
  const steps =
    hits.length < 2
      ? [1, -1, N, -N]
      : hits[1] - hits[0] < N
        ? [1, -1]
        : [N, -N];
  for (const i of hits) {
    for (const d of steps) {
      const k = i + d;
      const row =
        Math.abs(d) === 1 && Math.floor(k / N) !== Math.floor(i / N);
      if (k >= 0 && k < N * N && !row && !sea.shots.has(k)) return k;
    }
  }
  const free = all.filter((i) => !sea.shots.has(i));
  return (
    free.find((i) => ((i % N) + Math.floor(i / N)) % 2 === 0) ?? free[0]
  );
}`, test: 'return jsx({"do":[["x","(() => { const s = { ships: [[7, 8, 9], [20]], shots: new Set([20, 0, 8]) }; const r = [state(s, 20), state(s, 0), state(s, 8), state(s, 1), aim(s)]; s.shots.add(9); r.push(aim(s)); s.shots.add(10); r.push(aim(s)); s.shots.add(7); r.push(aim(s), state(s, 9)); return r; })()"]]},["[\\"sunk\\", \\"miss\\", \\"hit\\", \\"\\", 9, 7, 7, 2, \\"sunk\\"]"]);' } },
    { exercise: { task: { en: '**Step 2.** `render()` draws both seas (36 buttons, class from `state`; in mine also `ship` for ships without a hit; `×` for hits, `·` for misses). A click in `#foe` shoots (each field once); after a miss the computer shoots until it misses, too; after a hit you go on. `#info`: `Hit!`, `Sunk!`, `Water`; at the end `You win!` or `All your ships are gone`.', hi: '**Step 2.** `render()` dono samundar draw kare (36 buttons, class `state` se; mere mein bina hit jahaaz `ship`; hit `×`, miss `·`). `#foe` mein click shoot kare (har field ek baar); miss ke baad computer tab tak shoot kare jab tak miss na ho; hit ke baad tum aage. `#info`: `Hit!`, `Sunk!`, `Water`; ant mein `You win!` ya `All your ships are gone`.' }, html: `<style data-cs>
@layer base {
  html { background: #06283d; } body { max-width: 260px; margin: auto; padding: 14px; color: #dff6ff; font-family: system-ui, sans-serif; text-align: center; } .sea { display: grid; grid-template-columns: repeat(6, 1fr); gap: 3px; } .sea button { aspect-ratio: 1; padding: 0; border: 0; border-radius: 6px; background: #1363df; color: white; font-size: 20px; } .sea .ship { background: #9fb4c7; } .sea .hit { background: #ef476f; } .sea .sunk { background: #6d1f33; } .sea .miss { background: #47b5ff; } #mine { zoom: .7; }
}
</style>
<div class="sea" id="mine"></div><p id="info"></p><div class="sea" id="foe"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const N = 6;
const mine = { ships: [[0, 1, 2], [20, 26], [35]], shots: new Set() };
const foe = { ships: [[3, 9, 15], [24, 25], [34]], shots: new Set() };

function state(sea, i) {
  if (!sea.shots.has(i)) return '';
  const ship = sea.ships.find((s) => s.includes(i));
  if (!ship) return 'miss';
  return ship.every((k) => sea.shots.has(k)) ? 'sunk' : 'hit';
}
function aim(sea) {
  const all = Array.from({ length: N * N }, (_, i) => i);
  const hits = all.filter((i) => state(sea, i) === 'hit');
  const steps =
    hits.length < 2
      ? [1, -1, N, -N]
      : hits[1] - hits[0] < N
        ? [1, -1]
        : [N, -N];
  for (const i of hits) {
    for (const d of steps) {
      const k = i + d;
      const row =
        Math.abs(d) === 1 && Math.floor(k / N) !== Math.floor(i / N);
      if (k >= 0 && k < N * N && !row && !sea.shots.has(k)) return k;
    }
  }
  const free = all.filter((i) => !sea.shots.has(i));
  return (
    free.find((i) => ((i % N) + Math.floor(i / N)) % 2 === 0) ?? free[0]
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const N = 6;
const mine = { ships: [[0, 1, 2], [20, 26], [35]], shots: new Set() };
const foe = { ships: [[3, 9, 15], [24, 25], [34]], shots: new Set() };

function state(sea, i) {
  if (!sea.shots.has(i)) return '';
  const ship = sea.ships.find((s) => s.includes(i));
  if (!ship) return 'miss';
  return ship.every((k) => sea.shots.has(k)) ? 'sunk' : 'hit';
}
function aim(sea) {
  const all = Array.from({ length: N * N }, (_, i) => i);
  const hits = all.filter((i) => state(sea, i) === 'hit');
  const steps =
    hits.length < 2
      ? [1, -1, N, -N]
      : hits[1] - hits[0] < N
        ? [1, -1]
        : [N, -N];
  for (const i of hits) {
    for (const d of steps) {
      const k = i + d;
      const row =
        Math.abs(d) === 1 && Math.floor(k / N) !== Math.floor(i / N);
      if (k >= 0 && k < N * N && !row && !sea.shots.has(k)) return k;
    }
  }
  const free = all.filter((i) => !sea.shots.has(i));
  return (
    free.find((i) => ((i % N) + Math.floor(i / N)) % 2 === 0) ?? free[0]
  );
}

const lost = (sea) => sea.ships.flat().every((i) => sea.shots.has(i));
function render() {
  for (const [id, sea] of [
    ['#mine', mine],
    ['#foe', foe],
  ]) {
    $(id).innerHTML = Array.from({ length: N * N }, (_, i) => {
      const s = state(sea, i);
      const ship =
        sea === mine && !s && sea.ships.flat().includes(i) ? 'ship' : '';
      return \`<button class="\${s || ship}">\${s === 'miss' ? '·' : s ? '×' : ''}</button>\`;
    }).join('');
  }
}
$('#foe').addEventListener('click', (event) => {
  const i = [...$('#foe').children].indexOf(event.target);
  if (i < 0 || foe.shots.has(i) || lost(foe) || lost(mine)) return;
  foe.shots.add(i);
  const s = state(foe, i);
  $('#info').textContent = { miss: 'Water', hit: 'Hit!', sunk: 'Sunk!' }[s];
  if (s === 'miss') {
    let k;
    do {
      k = aim(mine);
      mine.shots.add(k);
    } while (state(mine, k) !== 'miss' && !lost(mine));
  }
  if (lost(foe)) $('#info').textContent = 'You win!';
  if (lost(mine)) $('#info').textContent = 'All your ships are gone';
  render();
});
render();`, test: `return jsx({"do":[["x","document.querySelectorAll('.ship').length"],["click","#foe button:nth-child(4)"],["x","[see('#info'), mine.shots.size]"],["click","#foe button:nth-child(1)"],["x","[see('#info'), mine.shots.size > 0, [...mine.shots].filter((k) => state(mine, k) === 'miss').length]"],["x","(() => { for (const i of foe.ships.flat()) document.querySelectorAll('#foe button')[i].click(); return [see('#info'), document.querySelectorAll('#foe .sunk').length]; })()"]]},["6","[\\"Hit!\\", 0]","[\\"Water\\", true, 1]","[\\"You win!\\", 6]"]);` } },
  ],
};
