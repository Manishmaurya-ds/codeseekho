export default {
  id: 'js-gm-word',
  title: { en: 'Guess the word', hi: 'Word guess karo' },
  blocks: [
    { result: 2 },
    { exercise: { task: { en: `**Step 1.** \`judge(guess, secret)\`: for each letter \`'hit'\` (right place), \`'near'\` (in the word, other place) or \`'no'\`. Careful with double letters: each letter of the secret can only be used once, hits first: \`LLAMA\` for \`HELLO\`.`, hi: `**Step 1.** \`judge(guess, secret)\`: har letter \`'hit'\` (sahi jagah), \`'near'\` (word mein, doosri jagah) ya \`'no'\`. Double letters dhyaan se: secret ka har letter ek hi baar use, hits pehle: \`HELLO\` ke liye \`LLAMA\`.` }, html: `<style data-cs>
@layer base {
  html { background: #161821; } body { max-width: 340px; margin: auto; padding: 16px; color: white; font-family: system-ui, sans-serif; text-align: center; } .row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin-bottom: 6px; } .row span { display: grid; place-items: center; aspect-ratio: 1; border: 2px solid #3a3f52; border-radius: 10px; font-size: 26px; font-weight: 800; } .row .hit { border-color: transparent; background: #2f9e6a; } .row .near { border-color: transparent; background: #c98a1b; } .row .no { border-color: transparent; background: #3a3f52; } #keys { display: flex; flex-wrap: wrap; justify-content: center; gap: 5px; margin-top: 14px; } #keys button { width: 29px; height: 42px; padding: 0; border: 0; border-radius: 7px; background: #60667d; color: white; font: 700 15px system-ui; } #keys .hit { background: #2f9e6a; } #keys .near { background: #c98a1b; } #keys .no { background: #2a2e3c; }
}
</style>
<div id="rows"></div><div id="keys"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const SECRET = 'HELLO';
const tries = [];
let typed = '';

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SECRET = 'HELLO';
const tries = [];
let typed = '';

function judge(guess, secret) {
  const left = [...secret];
  const out = Array(guess.length).fill('no');
  [...guess].forEach((c, i) => {
    if (secret[i] !== c) return;
    out[i] = 'hit';
    left[i] = '';
  });
  [...guess].forEach((c, i) => {
    if (out[i] === 'hit' || !left.includes(c)) return;
    out[i] = 'near';
    left[left.indexOf(c)] = '';
  });
  return out;
}`, test: `return jsx({"do":[["x","[judge('LLAMA', 'HELLO'), judge('HOLLY', 'HELLO'), judge('HELLO', 'HELLO'), judge('EERIE', 'THREE')]"]]},["[[\\"near\\", \\"near\\", \\"no\\", \\"no\\", \\"no\\"], [\\"hit\\", \\"near\\", \\"hit\\", \\"hit\\", \\"no\\"], [\\"hit\\", \\"hit\\", \\"hit\\", \\"hit\\", \\"hit\\"], [\\"near\\", \\"no\\", \\"hit\\", \\"no\\", \\"hit\\"]]"]);` } },
    { exercise: { task: { en: `**Step 2.** \`render()\`: 6 rows \`<div class="row">\` with 5 \`<span>\`: past tries with the classes, then the word that is being typed, the rest empty. \`#keys\`: \`ENTER\`'s job does the keyboard; draw 26 buttons \`Q\`…\`M\` in the order \`QWERTYUIOPASDFGHJKLZXCVBNM\` with the best class that this letter ever had (\`hit\` before \`near\` before \`no\`).`, hi: '**Step 2.** `render()`: 6 rows `<div class="row">`, 5 `<span>`: purane tries classes ke saath, phir likha ja raha word, baaki khaali. `#keys`: 26 buttons `QWERTYUIOPASDFGHJKLZXCVBNM` order mein, us letter ki ab tak ki best class ke saath (`hit`, phir `near`, phir `no`).' }, html: `<style data-cs>
@layer base {
  html { background: #161821; } body { max-width: 340px; margin: auto; padding: 16px; color: white; font-family: system-ui, sans-serif; text-align: center; } .row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin-bottom: 6px; } .row span { display: grid; place-items: center; aspect-ratio: 1; border: 2px solid #3a3f52; border-radius: 10px; font-size: 26px; font-weight: 800; } .row .hit { border-color: transparent; background: #2f9e6a; } .row .near { border-color: transparent; background: #c98a1b; } .row .no { border-color: transparent; background: #3a3f52; } #keys { display: flex; flex-wrap: wrap; justify-content: center; gap: 5px; margin-top: 14px; } #keys button { width: 29px; height: 42px; padding: 0; border: 0; border-radius: 7px; background: #60667d; color: white; font: 700 15px system-ui; } #keys .hit { background: #2f9e6a; } #keys .near { background: #c98a1b; } #keys .no { background: #2a2e3c; }
}
</style>
<div id="rows"></div><div id="keys"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const SECRET = 'HELLO';
const tries = [];
let typed = '';

function judge(guess, secret) {
  const left = [...secret];
  const out = Array(guess.length).fill('no');
  [...guess].forEach((c, i) => {
    if (secret[i] !== c) return;
    out[i] = 'hit';
    left[i] = '';
  });
  [...guess].forEach((c, i) => {
    if (out[i] === 'hit' || !left.includes(c)) return;
    out[i] = 'near';
    left[left.indexOf(c)] = '';
  });
  return out;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SECRET = 'HELLO';
const tries = [];
let typed = '';

function judge(guess, secret) {
  const left = [...secret];
  const out = Array(guess.length).fill('no');
  [...guess].forEach((c, i) => {
    if (secret[i] !== c) return;
    out[i] = 'hit';
    left[i] = '';
  });
  [...guess].forEach((c, i) => {
    if (out[i] === 'hit' || !left.includes(c)) return;
    out[i] = 'near';
    left[left.indexOf(c)] = '';
  });
  return out;
}

function render() {
  $('#rows').innerHTML = Array.from({ length: 6 }, (_, r) => {
    const word = tries[r] ?? (r === tries.length ? typed : '');
    const kinds = tries[r] ? judge(tries[r], SECRET) : [];
    return \`<div class="row">\${[0, 1, 2, 3, 4].map((i) => \`<span class="\${kinds[i] ?? ''}">\${word[i] ?? ''}</span>\`).join('')}</div>\`;
  }).join('');
  const best = {};
  for (const t of tries) {
    judge(t, SECRET).forEach((kind, i) => {
      const order = ['no', 'near', 'hit'];
      if (order.indexOf(kind) > order.indexOf(best[t[i]]))
        best[t[i]] = kind;
    });
  }
  $('#keys').innerHTML = [...'QWERTYUIOPASDFGHJKLZXCVBNM']
    .map((c) => \`<button class="\${best[c] ?? ''}">\${c}</button>\`)
    .join('');
}
render();`, test: `return jsx({"do":[["x","(() => { tries.push('LLAMA'); typed = 'HO'; render(); const r = [see('.row:nth-child(1) span'), document.querySelectorAll('.row .near').length, see('.row:nth-child(2) span').slice(0, 2), see('#keys .near'), see('#keys .no')]; tries.length = 0; typed = ''; render(); return r; })()"]]},["[[\\"L\\", \\"L\\", \\"A\\", \\"M\\", \\"A\\"], 2, [\\"H\\", \\"O\\"], \\"L\\", [\\"A\\", \\"M\\"]]"]);` } },
    { exercise: { task: { en: '**Step 3.** Typing: letters (keyboard or `#keys`), `Backspace`, `Enter`. Fewer than 5 letters at `Enter`: `#info` `Too short`. After a right try `Well done in 2!`, after six wrong ones `It was HELLO`; then nothing more can be typed.', hi: '**Step 3.** Likhna: letters (keyboard ya `#keys`), `Backspace`, `Enter`. `Enter` par 5 se kam: `#info` `Too short`. Sahi try ke baad `Well done in 2!`, chhe galat ke baad `It was HELLO`; phir kuch nahi likha jaata.' }, html: `<style data-cs>
@layer base {
  html { background: #161821; } body { max-width: 340px; margin: auto; padding: 16px; color: white; font-family: system-ui, sans-serif; text-align: center; } .row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin-bottom: 6px; } .row span { display: grid; place-items: center; aspect-ratio: 1; border: 2px solid #3a3f52; border-radius: 10px; font-size: 26px; font-weight: 800; } .row .hit { border-color: transparent; background: #2f9e6a; } .row .near { border-color: transparent; background: #c98a1b; } .row .no { border-color: transparent; background: #3a3f52; } #keys { display: flex; flex-wrap: wrap; justify-content: center; gap: 5px; margin-top: 14px; } #keys button { width: 29px; height: 42px; padding: 0; border: 0; border-radius: 7px; background: #60667d; color: white; font: 700 15px system-ui; } #keys .hit { background: #2f9e6a; } #keys .near { background: #c98a1b; } #keys .no { background: #2a2e3c; }
}
</style>
<div id="rows"></div><div id="keys"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const SECRET = 'HELLO';
const tries = [];
let typed = '';

function judge(guess, secret) {
  const left = [...secret];
  const out = Array(guess.length).fill('no');
  [...guess].forEach((c, i) => {
    if (secret[i] !== c) return;
    out[i] = 'hit';
    left[i] = '';
  });
  [...guess].forEach((c, i) => {
    if (out[i] === 'hit' || !left.includes(c)) return;
    out[i] = 'near';
    left[left.indexOf(c)] = '';
  });
  return out;
}

function render() {
  $('#rows').innerHTML = Array.from({ length: 6 }, (_, r) => {
    const word = tries[r] ?? (r === tries.length ? typed : '');
    const kinds = tries[r] ? judge(tries[r], SECRET) : [];
    return \`<div class="row">\${[0, 1, 2, 3, 4].map((i) => \`<span class="\${kinds[i] ?? ''}">\${word[i] ?? ''}</span>\`).join('')}</div>\`;
  }).join('');
  const best = {};
  for (const t of tries) {
    judge(t, SECRET).forEach((kind, i) => {
      const order = ['no', 'near', 'hit'];
      if (order.indexOf(kind) > order.indexOf(best[t[i]]))
        best[t[i]] = kind;
    });
  }
  $('#keys').innerHTML = [...'QWERTYUIOPASDFGHJKLZXCVBNM']
    .map((c) => \`<button class="\${best[c] ?? ''}">\${c}</button>\`)
    .join('');
}
render();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SECRET = 'HELLO';
const tries = [];
let typed = '';

function judge(guess, secret) {
  const left = [...secret];
  const out = Array(guess.length).fill('no');
  [...guess].forEach((c, i) => {
    if (secret[i] !== c) return;
    out[i] = 'hit';
    left[i] = '';
  });
  [...guess].forEach((c, i) => {
    if (out[i] === 'hit' || !left.includes(c)) return;
    out[i] = 'near';
    left[left.indexOf(c)] = '';
  });
  return out;
}

function render() {
  $('#rows').innerHTML = Array.from({ length: 6 }, (_, r) => {
    const word = tries[r] ?? (r === tries.length ? typed : '');
    const kinds = tries[r] ? judge(tries[r], SECRET) : [];
    return \`<div class="row">\${[0, 1, 2, 3, 4].map((i) => \`<span class="\${kinds[i] ?? ''}">\${word[i] ?? ''}</span>\`).join('')}</div>\`;
  }).join('');
  const best = {};
  for (const t of tries) {
    judge(t, SECRET).forEach((kind, i) => {
      const order = ['no', 'near', 'hit'];
      if (order.indexOf(kind) > order.indexOf(best[t[i]]))
        best[t[i]] = kind;
    });
  }
  $('#keys').innerHTML = [...'QWERTYUIOPASDFGHJKLZXCVBNM']
    .map((c) => \`<button class="\${best[c] ?? ''}">\${c}</button>\`)
    .join('');
}
render();

function press(key) {
  if (tries.at(-1) === SECRET || tries.length === 6) return;
  $('#info').textContent = '';
  if (/^[A-Z]$/.test(key) && typed.length < 5) typed += key;
  else if (key === 'BACKSPACE') typed = typed.slice(0, -1);
  else if (key === 'ENTER') {
    if (typed.length < 5) {
      $('#info').textContent = 'Too short';
      return;
    }
    tries.push(typed);
    typed = '';
    if (tries.at(-1) === SECRET)
      $('#info').textContent = \`Well done in \${tries.length}!\`;
    else if (tries.length === 6)
      $('#info').textContent = \`It was \${SECRET}\`;
  }
  render();
}
document.addEventListener('keydown', (event) => {
  if (!event.ctrlKey && !event.metaKey) press(event.key.toUpperCase());
});
$('#keys').addEventListener('click', (event) => {
  if (event.target.matches('button')) press(event.target.textContent);
});`, test: `return jsx({"do":[["key","page","w"],["click","#keys button:nth-child(3)"],["key","page","Enter"],["x","[typed, see('#info')]"],["key","page","Backspace"],["x","typed"],["x","(() => { const type = (w) => { for (const k of [...w, 'Enter']) document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true })); }; type('orld'); const a = [tries.at(-1), document.querySelectorAll('.row .hit').length]; type('hello'); type('again'); return [...a, see('#info'), tries.length]; })()"]]},["[\\"WE\\", \\"Too short\\"]","\\"W\\"","[\\"WORLD\\", 1, \\"Well done in 2!\\", 2]"]);` } },
  ],
};
