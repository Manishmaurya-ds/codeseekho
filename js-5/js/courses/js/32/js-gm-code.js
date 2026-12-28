export default {
  id: 'js-gm-code',
  title: { en: 'Crack the code', hi: 'Code todo' },
  blocks: [
    { exercise: { task: { en: `Write the function \`codeHint\`. A secret of 4 colours (letters). For a guess give \`[black, white]\`: \`black\` = right colour at the right place, \`white\` = right colour at a wrong place; every peg counts once.

- \`codeHint('RGBY', 'RBGO')\` → \`[1, 2]\`
- \`codeHint('RRGG', 'GGRR')\` → \`[0, 4]\``, hi: `Function \`codeHint\` likho. 4 rangon (letters) ka secret. Guess par \`[black, white]\`: \`black\` = sahi rang sahi jagah, \`white\` = sahi rang galat jagah; har ek ek baar ginta.

- \`codeHint('RGBY', 'RBGO')\` → \`[1, 2]\`
- \`codeHint('RRGG', 'GGRR')\` → \`[0, 4]\`` }, starter: `function codeHint(secret, guess) {
  
}`, solution: `function codeHint(secret, guess) {
  let black = 0;
  const left = {};
  for (let i = 0; i < 4; i++) if (secret[i] === guess[i]) black++;
  for (const c of secret) left[c] = (left[c] ?? 0) + 1;
  let all = 0;
  for (const c of guess)
    if (left[c]) {
      left[c]--;
      all++;
    }
  return [black, all - black];
}`, test: `return jsx({"f":"codeHint","args":["'RGBY', 'RBGO'","'RRGG', 'GGRR'","'RRGG', 'RRRB'","'RGBY', 'RGBY'"]},["[1, 2]","[0, 4]","[2, 0]","[4, 0]"]);` } },
    { exercise: { task: { en: `Write the function \`codesLeft\`. Which codes are still possible? \`colors\` = \`'RGB'\`, codes of length \`n\`, \`history\` = \`[[guess, black, white], …]\`. Try all codes (in the order of the letters) and keep those that would have given exactly these hints. Write your own hint function inside.

- \`codesLeft('RG', 2, [['RR', 1, 0]])\` → \`["RG", "GR"]\`
- \`codesLeft('RGB', 3, [['RGB', 1, 2], ['RRG', 1, 1]])\` → \`["GRB"]\``, hi: `Function \`codesLeft\` likho. Kaunse codes abhi possible? \`colors\` = \`'RGB'\`, length \`n\`, \`history\` = \`[[guess, black, white], …]\`. Saare codes try (letters ke order mein), wahi rakho jo exactly yahi hints dete. Hint function andar likho.

- \`codesLeft('RG', 2, [['RR', 1, 0]])\` → \`["RG", "GR"]\`
- \`codesLeft('RGB', 3, [['RGB', 1, 2], ['RRG', 1, 1]])\` → \`["GRB"]\`` }, starter: `function codesLeft(colors, n, history) {
  
}`, solution: `function codesLeft(colors, n, history) {
  const hint = (s, g) => {
    let b = 0;
    let all = 0;
    const left = [...s];
    for (let i = 0; i < s.length; i++) if (s[i] === g[i]) b++;
    for (const c of g) {
      const k = left.indexOf(c);
      if (k >= 0) {
        left.splice(k, 1);
        all++;
      }
    }
    return [b, all - b];
  };
  let codes = [''];
  for (let i = 0; i < n; i++)
    codes = codes.flatMap((c) => [...colors].map((x) => c + x));
  return codes.filter((c) =>
    history.every(([g, b, w]) => {
      const h = hint(c, g);
      return h[0] === b && h[1] === w;
    }),
  );
}`, test: `return jsx({"f":"codesLeft","args":["'RG', 2, [['RR', 1, 0]]","'RGB', 3, [['RGB', 1, 2], ['RRG', 1, 1]]","'RG', 1, []"]},["[\\"RG\\", \\"GR\\"]","[\\"GRB\\"]","[\\"R\\", \\"G\\"]"]);` } },
    { exercise: { task: { en: 'The game: colours `tomato`, `gold`, `limegreen`, `dodgerblue`, `orchid`, `white` as buttons (`style="--c: tomato"`) in `#colors`; `secret` is given. A click adds a peg `<i style="--c: …">` to `#now` (at most 4; a click on a peg removes it); `#go` is enabled with 4. `Check` writes `<li>` with the four `<i>` and `<small>●●○</small>` (black ●, white ○, nothing: `–`) into `#log` and empties `#now`. 4 black: `Cracked in 2 tries`; after 8 tries `Too late`; then nothing more goes.', hi: 'Game: rang `tomato`, `gold`, `limegreen`, `dodgerblue`, `orchid`, `white` buttons (`style="--c: tomato"`) `#colors` mein; `secret` diya hai. Click `#now` mein `<i style="--c: …">` jode (max 4; us par click hataye); 4 par `#go` enabled. `Check` `#log` mein `<li>` chaar `<i>` aur `<small>●●○</small>` (black ●, white ○, kuch nahi: `–`) likhe, `#now` khaali. 4 black: `Cracked in 2 tries`; 8 tries ke baad `Too late`; phir kuch nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #3b2a20; } body { max-width: 320px; margin: auto; padding: 16px; color: #f7ead9; font-family: system-ui, sans-serif; } ol { padding: 0; list-style: none; } li, #now { display: flex; gap: 8px; align-items: center; min-height: 40px; padding: 6px 12px; margin-bottom: 6px; border-radius: 12px; background: #4d382c; } i { width: 28px; height: 28px; border-radius: 50%; background: var(--c); box-shadow: inset -4px -4px 8px #0005; } li small { margin-left: auto; letter-spacing: 2px; font-size: 18px; } #colors { display: flex; justify-content: space-between; margin: 14px 0; } #colors button { width: 40px; height: 40px; border: 0; border-radius: 50%; background: var(--c); } #go { width: 100%; padding: 13px; border: 0; border-radius: 13px; background: #f4a259; font: inherit; font-weight: 700; } #go:disabled { opacity: .4; }
}
</style>
<ol id="log"></ol><div id="now"></div><div id="colors"></div><button id="go" disabled>Check</button><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const COLORS = [
  'tomato',
  'gold',
  'limegreen',
  'dodgerblue',
  'orchid',
  'white',
];
const secret = ['gold', 'gold', 'dodgerblue', 'white'];`, solution: `const $ = (selector) => document.querySelector(selector);
const COLORS = [
  'tomato',
  'gold',
  'limegreen',
  'dodgerblue',
  'orchid',
  'white',
];
const secret = ['gold', 'gold', 'dodgerblue', 'white'];
let now = [];
let tries = 0;
let over = false;

const pegs = (list) =>
  list.map((c) => \`<i style="--c: \${c}"></i>\`).join('');
$('#colors').innerHTML = COLORS.map(
  (c) => \`<button style="--c: \${c}" aria-label="\${c}"></button>\`,
).join('');
function show() {
  $('#now').innerHTML = pegs(now);
  $('#go').disabled = over || now.length < 4;
}
$('#colors').addEventListener('click', (event) => {
  const c = event.target.getAttribute('aria-label');
  if (!c || over || now.length === 4) return;
  now.push(c);
  show();
});
$('#now').addEventListener('click', (event) => {
  const i = [...$('#now').children].indexOf(event.target);
  if (i >= 0) now.splice(i, 1);
  show();
});
$('#go').addEventListener('click', () => {
  const black = now.filter((c, i) => c === secret[i]).length;
  const left = [...secret];
  let all = 0;
  for (const c of now) {
    const i = left.indexOf(c);
    if (i < 0) continue;
    left.splice(i, 1);
    all++;
  }
  tries++;
  $('#log').insertAdjacentHTML(
    'beforeend',
    \`<li>\${pegs(now)}<small>\${'●'.repeat(black)}\${'○'.repeat(all - black) || (black ? '' : '–')}</small></li>\`,
  );
  over = black === 4 || tries === 8;
  $('#info').textContent =
    black === 4 ? \`Cracked in \${tries} tries\` : over ? 'Too late' : '';
  now = [];
  show();
});
show();`, test: `return jsx({"do":[["x","(() => { const pick = (...l) => { for (const c of l) document.querySelector(\`#colors [aria-label=\\"\${c}\\"]\`).click(); }; pick('tomato', 'gold', 'white', 'gold', 'orchid'); const a = [now.length, document.querySelector('#go').disabled]; document.querySelector('#go').click(); pick('tomato', 'tomato'); document.querySelector('#now i').click(); const b = now.length; pick('orchid', 'orchid', 'orchid'); document.querySelector('#go').click(); pick('gold', 'gold', 'dodgerblue', 'white'); document.querySelector('#go').click(); pick('gold'); return [...a, b, see('#log small'), see('#info'), now.length]; })()"]]},["[4, false, 1, [\\"●○○\\", \\"–\\", \\"●●●●\\"], \\"Cracked in 3 tries\\", 0]"]);` } },
  ],
};
