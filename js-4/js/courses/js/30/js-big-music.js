export default {
  id: 'js-big-music',
  title: { en: 'Music (like Spotify)', hi: 'Music (Spotify jaisa)' },
  blocks: [
    { en: 'The heart is the **queue**: what plays now, what comes next, what happens with shuffle and repeat. Think of it as data first; the sound is one line (`audio.play()`).', hi: 'Dil **queue** hai: abhi kya, aage kya, shuffle aur repeat mein kya. Pehle data socho; awaaz ek line hai (`audio.play()`).' },
    { result: 2 },
    { exercise: { task: { en: `**Step 1.** \`step(p, by)\` returns the new place in the queue for \`next\` (1) and \`back\` (−1): with \`repeat: 'one'\` it stays; at the ends \`repeat: 'all'\` goes round, \`'off'\` stays at the first; behind the last: \`-1\` (the music stops).`, hi: `**Step 1.** \`step(p, by)\` queue mein nayi jagah de, \`next\` (1) aur \`back\` (−1): \`repeat: 'one'\` wahin; kinare par \`repeat: 'all'\` ghoome, \`'off'\` pehle par ruke; aakhri ke baad \`-1\` (music band).` }, html: `<style data-cs>
@layer base {
  html { background: #161a1d; } body { max-width: 380px; margin: auto; padding: 18px; color: #f0efe9; font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; } .now { text-align: center; } #cover { width: 100%; height: 270px; border-radius: 26px; object-fit: cover; box-shadow: 0 20px 50px #0009; } h2 { margin: 18px 0 2px; } #by { margin: 0 0 12px; color: #a9aeb0; } #seek { width: 100%; accent-color: #f2a154; }
  .keys { display: flex; justify-content: center; align-items: center; gap: 14px; margin: 12px 0 20px; } .keys button { min-width: 46px; height: 46px; border: 0; border-radius: 50%; background: none; color: inherit; font: inherit; font-size: 19px; } #play { width: 66px; height: 66px; background: #f2a154; color: #221304; } .keys [aria-pressed="true"] { color: #f2a154; } #repeat { font-size: 14px; } #repeat.on { color: #f2a154; }
  #queue { margin: 0; padding: 0; list-style: none; } #queue li { display: flex; justify-content: space-between; padding: 13px 14px; border-radius: 12px; } #queue .on { background: #262c31; color: #f2a154; font-weight: 700; }
}
</style>
<div class="now"><img id="cover" alt=""><h2 id="title"></h2><p id="by"></p><input id="seek" type="range" min="0" max="100" value="0" aria-label="Position"><div class="keys"><button id="shuffle" aria-pressed="false">⤮</button><button id="back">⏮</button><button id="play">▶</button><button id="next">⏭</button><button id="repeat">off</button></div></div>
<ol id="queue"></ol>`, starter: `const $ = (selector) => document.querySelector(selector);
const SONGS = [
  { title: 'Monsoon drive', by: 'Night Shift', s: 201, pic: 'car' },
  { title: 'Chai at five', by: 'Asha & Dev', s: 164, pic: 'cup' },
  { title: 'Low tide', by: 'Blue Hour', s: 238, pic: 'sea' },
  { title: 'Pixels', by: 'Null Pointer', s: 187, pic: 'code' },
];
const player = {
  order: [0, 1, 2, 3],
  at: 0,
  repeat: 'off',
  shuffle: false,
  playing: false,
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SONGS = [
  { title: 'Monsoon drive', by: 'Night Shift', s: 201, pic: 'car' },
  { title: 'Chai at five', by: 'Asha & Dev', s: 164, pic: 'cup' },
  { title: 'Low tide', by: 'Blue Hour', s: 238, pic: 'sea' },
  { title: 'Pixels', by: 'Null Pointer', s: 187, pic: 'code' },
];
const player = {
  order: [0, 1, 2, 3],
  at: 0,
  repeat: 'off',
  shuffle: false,
  playing: false,
};

function step(p, by) {
  const n = p.order.length;
  if (p.repeat === 'one') return p.at;
  const to = p.at + by;
  if (p.repeat === 'all') return (to + n) % n;
  if (to < 0) return 0;
  return to < n ? to : -1;
}`, test: `return jsx({"do":[["x","(() => { const p = { order: [0, 1, 2], at: 2, repeat: 'off' }; return [step(p, 1), step(p, -1), step({ ...p, repeat: 'all' }, 1), step({ ...p, at: 0, repeat: 'all' }, -1), step({ ...p, at: 0 }, -1), step({ ...p, repeat: 'one' }, 1)]; })()"]]},["[-1, 1, 0, 2, 0, 2]"]);` } },
    { exercise: { task: { en: '**Step 2.** `mix(p, random)` turns shuffle on or off: on: the current song goes to the front, the others are shuffled behind it (Fisher–Yates with `random()`); off: the normal order `0, 1, 2 …`, and `at` still points to the same song. It returns a new `p`.', hi: '**Step 2.** `mix(p, random)` shuffle on/off: on: abhi wala gaana aage, baaki shuffle (Fisher–Yates `random()` se); off: normal order `0, 1, 2 …`, `at` usi gaane par. Naya `p` do.' }, html: `<style data-cs>
@layer base {
  html { background: #161a1d; } body { max-width: 380px; margin: auto; padding: 18px; color: #f0efe9; font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; } .now { text-align: center; } #cover { width: 100%; height: 270px; border-radius: 26px; object-fit: cover; box-shadow: 0 20px 50px #0009; } h2 { margin: 18px 0 2px; } #by { margin: 0 0 12px; color: #a9aeb0; } #seek { width: 100%; accent-color: #f2a154; }
  .keys { display: flex; justify-content: center; align-items: center; gap: 14px; margin: 12px 0 20px; } .keys button { min-width: 46px; height: 46px; border: 0; border-radius: 50%; background: none; color: inherit; font: inherit; font-size: 19px; } #play { width: 66px; height: 66px; background: #f2a154; color: #221304; } .keys [aria-pressed="true"] { color: #f2a154; } #repeat { font-size: 14px; } #repeat.on { color: #f2a154; }
  #queue { margin: 0; padding: 0; list-style: none; } #queue li { display: flex; justify-content: space-between; padding: 13px 14px; border-radius: 12px; } #queue .on { background: #262c31; color: #f2a154; font-weight: 700; }
}
</style>
<div class="now"><img id="cover" alt=""><h2 id="title"></h2><p id="by"></p><input id="seek" type="range" min="0" max="100" value="0" aria-label="Position"><div class="keys"><button id="shuffle" aria-pressed="false">⤮</button><button id="back">⏮</button><button id="play">▶</button><button id="next">⏭</button><button id="repeat">off</button></div></div>
<ol id="queue"></ol>`, starter: `const $ = (selector) => document.querySelector(selector);
const SONGS = [
  { title: 'Monsoon drive', by: 'Night Shift', s: 201, pic: 'car' },
  { title: 'Chai at five', by: 'Asha & Dev', s: 164, pic: 'cup' },
  { title: 'Low tide', by: 'Blue Hour', s: 238, pic: 'sea' },
  { title: 'Pixels', by: 'Null Pointer', s: 187, pic: 'code' },
];
const player = {
  order: [0, 1, 2, 3],
  at: 0,
  repeat: 'off',
  shuffle: false,
  playing: false,
};

function step(p, by) {
  const n = p.order.length;
  if (p.repeat === 'one') return p.at;
  const to = p.at + by;
  if (p.repeat === 'all') return (to + n) % n;
  if (to < 0) return 0;
  return to < n ? to : -1;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SONGS = [
  { title: 'Monsoon drive', by: 'Night Shift', s: 201, pic: 'car' },
  { title: 'Chai at five', by: 'Asha & Dev', s: 164, pic: 'cup' },
  { title: 'Low tide', by: 'Blue Hour', s: 238, pic: 'sea' },
  { title: 'Pixels', by: 'Null Pointer', s: 187, pic: 'code' },
];
const player = {
  order: [0, 1, 2, 3],
  at: 0,
  repeat: 'off',
  shuffle: false,
  playing: false,
};

function step(p, by) {
  const n = p.order.length;
  if (p.repeat === 'one') return p.at;
  const to = p.at + by;
  if (p.repeat === 'all') return (to + n) % n;
  if (to < 0) return 0;
  return to < n ? to : -1;
}

function mix(p, random = Math.random) {
  const song = p.order[p.at];
  const normal = p.order.toSorted((a, b) => a - b);
  if (p.shuffle)
    return {
      ...p,
      shuffle: false,
      order: normal,
      at: normal.indexOf(song),
    };
  const rest = normal.filter((x) => x !== song);
  for (let i = rest.length - 1; i > 0; i--) {
    const k = Math.floor(random() * (i + 1));
    [rest[i], rest[k]] = [rest[k], rest[i]];
  }
  return { ...p, shuffle: true, order: [song, ...rest], at: 0 };
}`, test: `return jsx({"do":[["x","(() => { const a = mix({ order: [0, 1, 2, 3], at: 2, shuffle: false }, () => 0); const b = mix({ ...a, at: 1 }); return [a.order, a.at, a.shuffle, b.order, b.at, b.shuffle]; })()"],["x","new Set(Array.from({ length: 200 }, () => mix({ order: [0, 1, 2, 3], at: 0, shuffle: false }).order.join(''))).size"]]},["[[2, 1, 3, 0], 0, true, [0, 1, 2, 3], 1, false]","6"]);` } },
    { exercise: { task: { en: '**Step 3.** `render()`: picture, title and singer of the current song; `#play` `▶` or `❚❚`; `#shuffle` `aria-pressed`; `#repeat` shows `off`, `all`, `one` (class `on` if not off); `#queue` all songs in the order of the queue `<li><span>title</span><span>3:21</span></li>`, the current one with `on`. Buttons: `#play` switches, `#next`/`#back` move (`-1`: `playing` false, place 0), `#shuffle` mixes, `#repeat` goes round, a click on a song plays it.', hi: '**Step 3.** `render()`: abhi wale gaane ki photo, title, singer; `#play` `▶` ya `❚❚`; `#shuffle` `aria-pressed`; `#repeat` `off`, `all`, `one` (off na ho toh class `on`); `#queue` queue ke order mein `<li><span>title</span><span>3:21</span></li>`, abhi wala `on`. Buttons: `#play` palte, `#next`/`#back` chalein (`-1`: `playing` false, jagah 0), `#shuffle` mix, `#repeat` ghoome, gaane par click use chalaye.' }, html: `<style data-cs>
@layer base {
  html { background: #161a1d; } body { max-width: 380px; margin: auto; padding: 18px; color: #f0efe9; font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; } .now { text-align: center; } #cover { width: 100%; height: 270px; border-radius: 26px; object-fit: cover; box-shadow: 0 20px 50px #0009; } h2 { margin: 18px 0 2px; } #by { margin: 0 0 12px; color: #a9aeb0; } #seek { width: 100%; accent-color: #f2a154; }
  .keys { display: flex; justify-content: center; align-items: center; gap: 14px; margin: 12px 0 20px; } .keys button { min-width: 46px; height: 46px; border: 0; border-radius: 50%; background: none; color: inherit; font: inherit; font-size: 19px; } #play { width: 66px; height: 66px; background: #f2a154; color: #221304; } .keys [aria-pressed="true"] { color: #f2a154; } #repeat { font-size: 14px; } #repeat.on { color: #f2a154; }
  #queue { margin: 0; padding: 0; list-style: none; } #queue li { display: flex; justify-content: space-between; padding: 13px 14px; border-radius: 12px; } #queue .on { background: #262c31; color: #f2a154; font-weight: 700; }
}
</style>
<div class="now"><img id="cover" alt=""><h2 id="title"></h2><p id="by"></p><input id="seek" type="range" min="0" max="100" value="0" aria-label="Position"><div class="keys"><button id="shuffle" aria-pressed="false">⤮</button><button id="back">⏮</button><button id="play">▶</button><button id="next">⏭</button><button id="repeat">off</button></div></div>
<ol id="queue"></ol>`, starter: `const $ = (selector) => document.querySelector(selector);
const SONGS = [
  { title: 'Monsoon drive', by: 'Night Shift', s: 201, pic: 'car' },
  { title: 'Chai at five', by: 'Asha & Dev', s: 164, pic: 'cup' },
  { title: 'Low tide', by: 'Blue Hour', s: 238, pic: 'sea' },
  { title: 'Pixels', by: 'Null Pointer', s: 187, pic: 'code' },
];
const player = {
  order: [0, 1, 2, 3],
  at: 0,
  repeat: 'off',
  shuffle: false,
  playing: false,
};

function step(p, by) {
  const n = p.order.length;
  if (p.repeat === 'one') return p.at;
  const to = p.at + by;
  if (p.repeat === 'all') return (to + n) % n;
  if (to < 0) return 0;
  return to < n ? to : -1;
}

function mix(p, random = Math.random) {
  const song = p.order[p.at];
  const normal = p.order.toSorted((a, b) => a - b);
  if (p.shuffle)
    return {
      ...p,
      shuffle: false,
      order: normal,
      at: normal.indexOf(song),
    };
  const rest = normal.filter((x) => x !== song);
  for (let i = rest.length - 1; i > 0; i--) {
    const k = Math.floor(random() * (i + 1));
    [rest[i], rest[k]] = [rest[k], rest[i]];
  }
  return { ...p, shuffle: true, order: [song, ...rest], at: 0 };
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SONGS = [
  { title: 'Monsoon drive', by: 'Night Shift', s: 201, pic: 'car' },
  { title: 'Chai at five', by: 'Asha & Dev', s: 164, pic: 'cup' },
  { title: 'Low tide', by: 'Blue Hour', s: 238, pic: 'sea' },
  { title: 'Pixels', by: 'Null Pointer', s: 187, pic: 'code' },
];
const player = {
  order: [0, 1, 2, 3],
  at: 0,
  repeat: 'off',
  shuffle: false,
  playing: false,
};

function step(p, by) {
  const n = p.order.length;
  if (p.repeat === 'one') return p.at;
  const to = p.at + by;
  if (p.repeat === 'all') return (to + n) % n;
  if (to < 0) return 0;
  return to < n ? to : -1;
}

function mix(p, random = Math.random) {
  const song = p.order[p.at];
  const normal = p.order.toSorted((a, b) => a - b);
  if (p.shuffle)
    return {
      ...p,
      shuffle: false,
      order: normal,
      at: normal.indexOf(song),
    };
  const rest = normal.filter((x) => x !== song);
  for (let i = rest.length - 1; i > 0; i--) {
    const k = Math.floor(random() * (i + 1));
    [rest[i], rest[k]] = [rest[k], rest[i]];
  }
  return { ...p, shuffle: true, order: [song, ...rest], at: 0 };
}

let p = player;
function render() {
  const song = SONGS[p.order[p.at]];
  $('#cover').src = \`photos/\${song.pic}.jpg\`;
  $('#title').textContent = song.title;
  $('#by').textContent = song.by;
  $('#play').textContent = p.playing ? '❚❚' : '▶';
  $('#shuffle').setAttribute('aria-pressed', String(p.shuffle));
  $('#repeat').textContent = p.repeat;
  $('#repeat').className = p.repeat === 'off' ? '' : 'on';
  $('#queue').innerHTML = p.order
    .map(
      (i, k) =>
        \`<li class="\${k === p.at ? 'on' : ''}"><span>\${SONGS[i].title}</span><span>\${Math.floor(SONGS[i].s / 60)}:\${String(SONGS[i].s % 60).padStart(2, '0')}</span></li>\`,
    )
    .join('');
}
function change(more) {
  p = { ...p, ...more };
  render();
}
function move(by) {
  const at = step(p, by);
  change(at < 0 ? { at: 0, playing: false } : { at });
}
$('#play').addEventListener('click', () => change({ playing: !p.playing }));
$('#next').addEventListener('click', () => move(1));
$('#back').addEventListener('click', () => move(-1));
$('#shuffle').addEventListener('click', () => change(mix(p)));
$('#repeat').addEventListener('click', () =>
  change({ repeat: { off: 'all', all: 'one', one: 'off' }[p.repeat] }),
);
$('#queue').addEventListener('click', (event) => {
  const at = [...$('#queue').children].indexOf(event.target.closest('li'));
  if (at >= 0) change({ at, playing: true });
});
render();`, test: `return jsx({"do":[["x","[see('#title'), see('#by'), see('#queue li')]"],["click","#queue li:nth-child(4)"],["x","[see('#title'), see('#play'), see('#queue .on')]"],["click","#next"],["x","[see('#title'), see('#play')]"],["click","#repeat"],["click","#back"],["x","[see('#repeat'), see('#title')]"],["click","#shuffle"],["x","[document.querySelector('#shuffle').getAttribute('aria-pressed'), see('#title'), see('#queue .on'), document.querySelectorAll('#queue li').length]"]]},["[\\"Monsoon drive\\", \\"Night Shift\\", [\\"Monsoon drive 3:21\\", \\"Chai at five 2:44\\", \\"Low tide 3:58\\", \\"Pixels 3:07\\"]]","[\\"Pixels\\", \\"❚❚\\", \\"Pixels 3:07\\"]","[\\"Monsoon drive\\", \\"▶\\"]","[\\"all\\", \\"Pixels\\"]","[\\"true\\", \\"Pixels\\", \\"Pixels 3:07\\", 4]"]);` } },
    { exercise: { task: { en: `Write the function \`artistMix\`. A radio for a song: from \`plays\` = \`[{ user, song }]\` find the songs that people who heard \`song\` also heard, by the number of different people, most first (equal: alphabetically), at most 3.

- \`artistMix([], 'A')\` → \`[]\``, hi: `Function \`artistMix\` likho. Ek gaane ka radio: \`plays\` = \`[{ user, song }]\` se wo gaane jo \`song\` sunne walon ne bhi sune, alag logon ki ginti se, zyada pehle (barabar: alphabetically), max 3.

- \`artistMix([], 'A')\` → \`[]\`` }, starter: `function artistMix(plays, song) {
  
}`, solution: `function artistMix(plays, song) {
  const fans = new Set(
    plays.filter((p) => p.song === song).map((p) => p.user),
  );
  const who = new Map();
  for (const p of plays)
    if (fans.has(p.user) && p.song !== song)
      who.set(p.song, (who.get(p.song) ?? new Set()).add(p.user));
  return [...who]
    .sort((a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0]))
    .slice(0, 3)
    .map(([s]) => s);
}`, test: `return jsx({"f":"artistMix","args":["[{ user: 1, song: 'A' }, { user: 1, song: 'B' }, { user: 2, song: 'A' }, { user: 2, song: 'B' }, { user: 2, song: 'C' }, { user: 3, song: 'D' }, { user: 1, song: 'B' }], 'A'","[], 'A'"]},["[\\"B\\", \\"C\\"]","[]"]);` } },
  ],
};
