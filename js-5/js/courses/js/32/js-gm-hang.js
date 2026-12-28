export default {
  id: 'js-gm-hang',
  title: { en: 'Hangman without a gallows: save the balloon', hi: 'Balloon bachao (word guess)' },
  blocks: [
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** `mask(secret, used)`: `K_NG____` (letters that were guessed; spaces and `-` are always shown). `wrong(secret, used)`: how many guessed letters are not in the word. `picture(n)`: a balloon hangs on 6 strings: `<circle cx="100" cy="50" r="40" fill="#ff6b6b"/>` and `6 − n` lines from (`75 + 10 i`, 85) to (100, 140) (`stroke="#17324a"`).', hi: '**Step 1.** `mask(secret, used)`: `K_NG____` (guess kiye letters; spaces aur `-` hamesha dikhein). `wrong(secret, used)`: kitne guess word mein nahi. `picture(n)`: balloon 6 dhaagon par: `<circle cx="100" cy="50" r="40" fill="#ff6b6b"/>` aur `6 − n` lines (`75 + 10 i`, 85) se (100, 140) (`stroke="#17324a"`).' }, html: `<style data-cs>
@layer base {
  html { background: #bfe3ff; } body { max-width: 340px; margin: auto; padding: 14px; color: #17324a; font-family: ui-rounded, system-ui, sans-serif; text-align: center; } #sky { width: 200px; } #word { font-size: 30px; font-weight: 800; letter-spacing: 8px; } #keys { display: grid; grid-template-columns: repeat(9, 1fr); gap: 5px; } #keys button { height: 40px; padding: 0; border: 0; border-radius: 9px; background: white; font: 700 16px system-ui; } #keys button:disabled { opacity: .3; } #info { min-height: 24px; font-weight: 700; }
}
</style>
<svg id="sky" viewBox="0 0 200 150"></svg><p id="word"></p><div id="keys"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const SECRET = 'KANGAROO';
const used = new Set();

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SECRET = 'KANGAROO';
const used = new Set();

const mask = (secret, set) =>
  [...secret]
    .map((c) => (/[A-Z]/.test(c) && !set.has(c) ? '_' : c))
    .join('');
const wrong = (secret, set) =>
  [...set].filter((c) => !secret.includes(c)).length;
function picture(n) {
  const lines = Array.from(
    { length: 6 - n },
    (_, i) =>
      \`<line x1="\${75 + 10 * i}" y1="85" x2="100" y2="140" stroke="#17324a"/>\`,
  );
  return \`<circle cx="100" cy="50" r="40" fill="#ff6b6b"/>\${lines.join('')}\`;
}`, test: `return jsx({"do":[["x","[mask(SECRET, new Set('KNG')), mask('ICE-CREAM A', new Set('E')), wrong('TEA', new Set('TXYE')), (picture(2).match(/<line/g) ?? []).length]"]]},["[\\"K_NG____\\", \\"__E-__E__ _\\", 2, 4]"]);` } },
    { exercise: { task: { en: '**Step 2.** The page: 26 buttons `A`–`Z` (used ones `disabled`), also with the keyboard; `#word`, `#sky`. All letters found: `Saved!`; six wrong ones: `It flew away. KANGAROO`; then all buttons are `disabled`.', hi: '**Step 2.** Page: 26 buttons `A`–`Z` (use hue `disabled`), keyboard bhi; `#word`, `#sky`. Sab letters mile: `Saved!`; chhe galat: `It flew away. KANGAROO`; phir saare buttons `disabled`.' }, html: `<style data-cs>
@layer base {
  html { background: #bfe3ff; } body { max-width: 340px; margin: auto; padding: 14px; color: #17324a; font-family: ui-rounded, system-ui, sans-serif; text-align: center; } #sky { width: 200px; } #word { font-size: 30px; font-weight: 800; letter-spacing: 8px; } #keys { display: grid; grid-template-columns: repeat(9, 1fr); gap: 5px; } #keys button { height: 40px; padding: 0; border: 0; border-radius: 9px; background: white; font: 700 16px system-ui; } #keys button:disabled { opacity: .3; } #info { min-height: 24px; font-weight: 700; }
}
</style>
<svg id="sky" viewBox="0 0 200 150"></svg><p id="word"></p><div id="keys"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const SECRET = 'KANGAROO';
const used = new Set();

const mask = (secret, set) =>
  [...secret]
    .map((c) => (/[A-Z]/.test(c) && !set.has(c) ? '_' : c))
    .join('');
const wrong = (secret, set) =>
  [...set].filter((c) => !secret.includes(c)).length;
function picture(n) {
  const lines = Array.from(
    { length: 6 - n },
    (_, i) =>
      \`<line x1="\${75 + 10 * i}" y1="85" x2="100" y2="140" stroke="#17324a"/>\`,
  );
  return \`<circle cx="100" cy="50" r="40" fill="#ff6b6b"/>\${lines.join('')}\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SECRET = 'KANGAROO';
const used = new Set();

const mask = (secret, set) =>
  [...secret]
    .map((c) => (/[A-Z]/.test(c) && !set.has(c) ? '_' : c))
    .join('');
const wrong = (secret, set) =>
  [...set].filter((c) => !secret.includes(c)).length;
function picture(n) {
  const lines = Array.from(
    { length: 6 - n },
    (_, i) =>
      \`<line x1="\${75 + 10 * i}" y1="85" x2="100" y2="140" stroke="#17324a"/>\`,
  );
  return \`<circle cx="100" cy="50" r="40" fill="#ff6b6b"/>\${lines.join('')}\`;
}

function render() {
  const n = wrong(SECRET, used);
  const won = !mask(SECRET, used).includes('_');
  const over = won || n >= 6;
  $('#word').textContent = mask(SECRET, used);
  $('#sky').innerHTML = picture(Math.min(6, n));
  $('#info').textContent = won
    ? 'Saved!'
    : n >= 6
      ? \`It flew away. \${SECRET}\`
      : \`\${6 - n} strings left\`;
  $('#keys').innerHTML = Array.from({ length: 26 }, (_, i) =>
    String.fromCharCode(65 + i),
  )
    .map(
      (c) =>
        \`<button\${over || used.has(c) ? ' disabled' : ''}>\${c}</button>\`,
    )
    .join('');
}
function guess(c) {
  if (
    !/^[A-Z]$/.test(c) ||
    wrong(SECRET, used) >= 6 ||
    !mask(SECRET, used).includes('_')
  )
    return;
  used.add(c);
  render();
}
$('#keys').addEventListener('click', (event) =>
  guess(event.target.textContent),
);
document.addEventListener('keydown', (event) =>
  guess(event.key.toUpperCase()),
);
render();`, test: `return jsx({"do":[["click","#keys button:nth-child(1)"],["key","page","z"],["key","page","z"],["x","[see('#word'), see('#info'), document.querySelectorAll('#keys button:disabled').length, document.querySelectorAll('line').length]"],["x","(() => { for (const c of 'KNGRO') guess(c); return [see('#info'), document.querySelectorAll('#keys button:disabled').length]; })()"],["x","(() => { used.clear(); for (const c of 'ZXCVBMQ') guess(c); return [see('#info'), document.querySelectorAll('line').length, used.size]; })()"]]},["[\\"_A__A___\\", \\"5 strings left\\", 2, 5]","[\\"Saved!\\", 26]","[\\"It flew away. KANGAROO\\", 0, 6]"]);` } },
  ],
};
