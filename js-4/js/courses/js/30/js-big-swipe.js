export default {
  id: 'js-big-swipe',
  title: { en: 'Swipe cards (like dating or flat-finding apps)', hi: 'Swipe cards (dating ya flat dhoondhne wale apps jaisa)' },
  blocks: [
    { en: 'Swipe to the right: yes, to the left: no. Used for people, flats, jobs, pets. We look for a **flatmate**. The interesting rule: a **match** needs two yeses.', hi: 'Daayein swipe: haan, baayein: nahi. Log, flats, jobs, pets ke liye use hota hai. Hum **flatmate** dhoondhte hain. Mazedaar rule: **match** ko do haan chahiye.' },
    { exercise: { task: { en: `Write the function \`swipeResult\`. What does a finger mean? \`(dx, dy, ms)\`: up (\`'super'\`) if it goes up by more than 100 and more up than sideways; right \`'yes'\`, left \`'no'\` if more than 100 px sideways or faster than 0.5 px per ms with at least 30 px; otherwise \`'back'\`.

- \`swipeResult(150, 5, 900)\` → \`"yes"\`
- \`swipeResult(-40, 0, 60)\` → \`"no"\``, hi: `Function \`swipeResult\` likho. Ungli ka matlab? \`(dx, dy, ms)\`: upar (\`'super'\`) agar 100 se zyada upar aur side se zyada upar; daayein \`'yes'\`, baayein \`'no'\` agar 100 px se zyada side ya 0.5 px per ms se tez kam se kam 30 px; warna \`'back'\`.

- \`swipeResult(150, 5, 900)\` → \`"yes"\`
- \`swipeResult(-40, 0, 60)\` → \`"no"\`` }, starter: `function swipeResult(dx, dy, ms) {
  
}`, solution: `function swipeResult(dx, dy, ms) {
  if (-dy > 100 && -dy > Math.abs(dx)) return 'super';
  const far = Math.abs(dx) > 100;
  const quick = Math.abs(dx) >= 30 && Math.abs(dx) / ms > 0.5;
  if (!far && !quick) return 'back';
  return dx > 0 ? 'yes' : 'no';
}`, test: 'return jsx({"f":"swipeResult","args":["150, 5, 900","-40, 0, 60","40, 0, 500","20, -160, 300","200, -120, 300"]},["\\"yes\\"","\\"no\\"","\\"back\\"","\\"super\\"","\\"yes\\""]);' } },
    { exercise: { task: { en: `Write the function \`matches\`. \`yes\` is a list \`[who, whom]\` in the order of time. Give all pairs that said yes to each other as texts \`a + b\` (alphabetically inside), in the order in which they became matches.

- \`matches([['dev', 'mia'], ['asha', 'dev'], ['mia', 'dev'], ['dev', 'asha']])\` → \`["dev + mia", "asha + dev"]\`
- \`matches([['a', 'b'], ['a', 'b']])\` → \`[]\``, hi: `Function \`matches\` likho. \`yes\` list \`[kaun, kisko]\` time ke order mein. Saare pairs jinhone ek doosre ko haan kaha, text \`a + b\` (andar alphabetically), match banne ke order mein.

- \`matches([['dev', 'mia'], ['asha', 'dev'], ['mia', 'dev'], ['dev', 'asha']])\` → \`["dev + mia", "asha + dev"]\`
- \`matches([['a', 'b'], ['a', 'b']])\` → \`[]\`` }, starter: `function matches(yes) {
  
}`, solution: `function matches(yes) {
  const said = new Set();
  const out = [];
  for (const [a, b] of yes) {
    if (said.has(\`\${b}>\${a}\`) && !said.has(\`\${a}>\${b}\`))
      out.push([a, b].sort().join(' + '));
    said.add(\`\${a}>\${b}\`);
  }
  return out;
}`, test: `return jsx({"f":"matches","args":["[['dev', 'mia'], ['asha', 'dev'], ['mia', 'dev'], ['dev', 'asha']]","[['a', 'b'], ['a', 'b']]"]},["[\\"dev + mia\\", \\"asha + dev\\"]","[]"]);` } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `render()`: the people who are not in `done` yet as `<article style="--pic: url(photos/….jpg)"><h3>name</h3><p>text</p></article>`, the **first** one as the last element (it lies on top). Nobody left: `#info` says `That was everybody`.', hi: '**Step 1.** `render()`: jo abhi `done` mein nahi, `<article style="--pic: url(photos/….jpg)"><h3>naam</h3><p>text</p></article>`, **pehla** aakhri element (sabse upar). Koi nahi: `#info` `That was everybody`.' }, html: `<style data-cs>
@layer base {
  html { background: linear-gradient(160deg, #fff1ec, #ffe3ee); min-height: 100%; } body { max-width: 340px; margin: auto; padding: 18px; color: #3a1726; font-family: ui-rounded, 'Segoe UI', system-ui, sans-serif; text-align: center; }
  #deck { position: relative; height: 360px; } #deck article { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: end; padding: 20px; box-sizing: border-box; border-radius: 28px; background: linear-gradient(transparent 50%, #000c), var(--pic) center / cover; color: white; text-align: left; box-shadow: 0 18px 40px #7a1f4340; touch-action: none; user-select: none; transition: transform .25s, opacity .25s; } #deck article:nth-last-child(2) { transform: scale(.95) translateY(16px); } #deck h3 { margin: 0; font-size: 25px; } #deck p { margin: 4px 0 0; }
  .keys { display: flex; justify-content: center; gap: 18px; margin-top: 34px; } .keys button { width: 62px; height: 62px; border: 0; border-radius: 50%; background: white; font-size: 25px; box-shadow: 0 8px 20px #7a1f4326; } #yes { background: #e11d6b; color: white; } #undo { width: 46px; height: 46px; align-self: center; font-size: 18px; } #info { min-height: 24px; font-weight: 600; }
}
</style>
<div id="deck"></div>
<div class="keys"><button id="undo">↺</button><button id="no">✕</button><button id="yes">♥</button></div>
<p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const people = [
  {
    name: 'Asha, 22',
    text: 'Cooks, gets up early',
    pic: 'cookbook',
    likesMe: true,
  },
  {
    name: 'Dev, 25',
    text: 'Plays guitar (quietly)',
    pic: 'guitar',
    likesMe: false,
  },
  { name: 'Zoya, 23', text: 'Has a cat', pic: 'cat', likesMe: true },
];
const done = [];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const people = [
  {
    name: 'Asha, 22',
    text: 'Cooks, gets up early',
    pic: 'cookbook',
    likesMe: true,
  },
  {
    name: 'Dev, 25',
    text: 'Plays guitar (quietly)',
    pic: 'guitar',
    likesMe: false,
  },
  { name: 'Zoya, 23', text: 'Has a cat', pic: 'cat', likesMe: true },
];
const done = [];

function render() {
  const left = people.slice(done.length);
  $('#deck').innerHTML = left
    .toReversed()
    .map(
      (p) =>
        \`<article style="--pic: url(photos/\${p.pic}.jpg)"><h3>\${p.name}</h3><p>\${p.text}</p></article>\`,
    )
    .join('');
  if (!left.length) $('#info').textContent = 'That was everybody';
}
render();`, test: `return jsx({"do":[["x","[see('#deck h3'), /cat/.test(document.querySelector('#deck article').style.getPropertyValue('--pic'))]"]]},["[[\\"Zoya, 23\\", \\"Dev, 25\\", \\"Asha, 22\\"], true]"]);` } },
    { exercise: { task: { en: `**Step 2.** \`decide(yes)\`: puts the answer into \`done\`; \`#info\` says \`It's a match with Asha!\` if both say yes (only the first name), otherwise it is empty; then draw. \`#yes\`, \`#no\` use it. \`#undo\` takes the last answer back and empties \`#info\`.`, hi: `**Step 2.** \`decide(yes)\`: jawab \`done\` mein; dono haan toh \`#info\` \`It's a match with Asha!\` (sirf pehla naam), warna khaali; phir draw. \`#yes\`, \`#no\` use karein. \`#undo\` aakhri jawab wapas le aur \`#info\` khaali.` }, html: `<style data-cs>
@layer base {
  html { background: linear-gradient(160deg, #fff1ec, #ffe3ee); min-height: 100%; } body { max-width: 340px; margin: auto; padding: 18px; color: #3a1726; font-family: ui-rounded, 'Segoe UI', system-ui, sans-serif; text-align: center; }
  #deck { position: relative; height: 360px; } #deck article { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: end; padding: 20px; box-sizing: border-box; border-radius: 28px; background: linear-gradient(transparent 50%, #000c), var(--pic) center / cover; color: white; text-align: left; box-shadow: 0 18px 40px #7a1f4340; touch-action: none; user-select: none; transition: transform .25s, opacity .25s; } #deck article:nth-last-child(2) { transform: scale(.95) translateY(16px); } #deck h3 { margin: 0; font-size: 25px; } #deck p { margin: 4px 0 0; }
  .keys { display: flex; justify-content: center; gap: 18px; margin-top: 34px; } .keys button { width: 62px; height: 62px; border: 0; border-radius: 50%; background: white; font-size: 25px; box-shadow: 0 8px 20px #7a1f4326; } #yes { background: #e11d6b; color: white; } #undo { width: 46px; height: 46px; align-self: center; font-size: 18px; } #info { min-height: 24px; font-weight: 600; }
}
</style>
<div id="deck"></div>
<div class="keys"><button id="undo">↺</button><button id="no">✕</button><button id="yes">♥</button></div>
<p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const people = [
  {
    name: 'Asha, 22',
    text: 'Cooks, gets up early',
    pic: 'cookbook',
    likesMe: true,
  },
  {
    name: 'Dev, 25',
    text: 'Plays guitar (quietly)',
    pic: 'guitar',
    likesMe: false,
  },
  { name: 'Zoya, 23', text: 'Has a cat', pic: 'cat', likesMe: true },
];
const done = [];

function render() {
  const left = people.slice(done.length);
  $('#deck').innerHTML = left
    .toReversed()
    .map(
      (p) =>
        \`<article style="--pic: url(photos/\${p.pic}.jpg)"><h3>\${p.name}</h3><p>\${p.text}</p></article>\`,
    )
    .join('');
  if (!left.length) $('#info').textContent = 'That was everybody';
}
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const people = [
  {
    name: 'Asha, 22',
    text: 'Cooks, gets up early',
    pic: 'cookbook',
    likesMe: true,
  },
  {
    name: 'Dev, 25',
    text: 'Plays guitar (quietly)',
    pic: 'guitar',
    likesMe: false,
  },
  { name: 'Zoya, 23', text: 'Has a cat', pic: 'cat', likesMe: true },
];
const done = [];

function render() {
  const left = people.slice(done.length);
  $('#deck').innerHTML = left
    .toReversed()
    .map(
      (p) =>
        \`<article style="--pic: url(photos/\${p.pic}.jpg)"><h3>\${p.name}</h3><p>\${p.text}</p></article>\`,
    )
    .join('');
  if (!left.length) $('#info').textContent = 'That was everybody';
}
render();

function decide(yes) {
  const p = people[done.length];
  if (!p) return;
  done.push(yes);
  $('#info').textContent =
    yes && p.likesMe ? \`It's a match with \${p.name.split(',')[0]}!\` : '';
  render();
}
$('#yes').addEventListener('click', () => decide(true));
$('#no').addEventListener('click', () => decide(false));
$('#undo').addEventListener('click', () => {
  done.pop();
  $('#info').textContent = '';
  render();
});`, test: `return jsx({"do":[["click","#yes"],["x","[see('#info'), see('#deck h3')]"],["click","#yes"],["x","see('#info')"],["click","#undo"],["x","[see('#deck h3'), done]"],["click","#no"],["click","#no"],["x","[see('#info'), document.querySelectorAll('#deck article').length]"]]},["[\\"It's a match with Asha!\\", [\\"Zoya, 23\\", \\"Dev, 25\\"]]","\\"\\"","[[\\"Zoya, 23\\", \\"Dev, 25\\"], [true]]","[\\"That was everybody\\", 0]"]);` } },
    { exercise: { task: { en: '**Step 3.** Swiping: the top card follows the pointer (`transform: translate(…px, …px) rotate(…deg)`, angle = dx / 15). Letting go beyond 90 px sideways decides, otherwise the card jumps back (inline `transform` empty).', hi: '**Step 3.** Swipe: upar wala card pointer ke saath (`transform: translate(…px, …px) rotate(…deg)`, angle = dx / 15). 90 px se zyada side chhodo toh faisla, warna card wapas (inline `transform` khaali).' }, html: `<style data-cs>
@layer base {
  html { background: linear-gradient(160deg, #fff1ec, #ffe3ee); min-height: 100%; } body { max-width: 340px; margin: auto; padding: 18px; color: #3a1726; font-family: ui-rounded, 'Segoe UI', system-ui, sans-serif; text-align: center; }
  #deck { position: relative; height: 360px; } #deck article { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: end; padding: 20px; box-sizing: border-box; border-radius: 28px; background: linear-gradient(transparent 50%, #000c), var(--pic) center / cover; color: white; text-align: left; box-shadow: 0 18px 40px #7a1f4340; touch-action: none; user-select: none; transition: transform .25s, opacity .25s; } #deck article:nth-last-child(2) { transform: scale(.95) translateY(16px); } #deck h3 { margin: 0; font-size: 25px; } #deck p { margin: 4px 0 0; }
  .keys { display: flex; justify-content: center; gap: 18px; margin-top: 34px; } .keys button { width: 62px; height: 62px; border: 0; border-radius: 50%; background: white; font-size: 25px; box-shadow: 0 8px 20px #7a1f4326; } #yes { background: #e11d6b; color: white; } #undo { width: 46px; height: 46px; align-self: center; font-size: 18px; } #info { min-height: 24px; font-weight: 600; }
}
</style>
<div id="deck"></div>
<div class="keys"><button id="undo">↺</button><button id="no">✕</button><button id="yes">♥</button></div>
<p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const people = [
  {
    name: 'Asha, 22',
    text: 'Cooks, gets up early',
    pic: 'cookbook',
    likesMe: true,
  },
  {
    name: 'Dev, 25',
    text: 'Plays guitar (quietly)',
    pic: 'guitar',
    likesMe: false,
  },
  { name: 'Zoya, 23', text: 'Has a cat', pic: 'cat', likesMe: true },
];
const done = [];

function render() {
  const left = people.slice(done.length);
  $('#deck').innerHTML = left
    .toReversed()
    .map(
      (p) =>
        \`<article style="--pic: url(photos/\${p.pic}.jpg)"><h3>\${p.name}</h3><p>\${p.text}</p></article>\`,
    )
    .join('');
  if (!left.length) $('#info').textContent = 'That was everybody';
}
render();

function decide(yes) {
  const p = people[done.length];
  if (!p) return;
  done.push(yes);
  $('#info').textContent =
    yes && p.likesMe ? \`It's a match with \${p.name.split(',')[0]}!\` : '';
  render();
}
$('#yes').addEventListener('click', () => decide(true));
$('#no').addEventListener('click', () => decide(false));
$('#undo').addEventListener('click', () => {
  done.pop();
  $('#info').textContent = '';
  render();
});

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const people = [
  {
    name: 'Asha, 22',
    text: 'Cooks, gets up early',
    pic: 'cookbook',
    likesMe: true,
  },
  {
    name: 'Dev, 25',
    text: 'Plays guitar (quietly)',
    pic: 'guitar',
    likesMe: false,
  },
  { name: 'Zoya, 23', text: 'Has a cat', pic: 'cat', likesMe: true },
];
const done = [];

function render() {
  const left = people.slice(done.length);
  $('#deck').innerHTML = left
    .toReversed()
    .map(
      (p) =>
        \`<article style="--pic: url(photos/\${p.pic}.jpg)"><h3>\${p.name}</h3><p>\${p.text}</p></article>\`,
    )
    .join('');
  if (!left.length) $('#info').textContent = 'That was everybody';
}
render();

function decide(yes) {
  const p = people[done.length];
  if (!p) return;
  done.push(yes);
  $('#info').textContent =
    yes && p.likesMe ? \`It's a match with \${p.name.split(',')[0]}!\` : '';
  render();
}
$('#yes').addEventListener('click', () => decide(true));
$('#no').addEventListener('click', () => decide(false));
$('#undo').addEventListener('click', () => {
  done.pop();
  $('#info').textContent = '';
  render();
});

let start = null;
let dx = 0;
$('#deck').addEventListener('pointerdown', (event) => {
  start = { x: event.clientX, y: event.clientY };
  dx = 0;
});
document.addEventListener('pointermove', (event) => {
  if (!start) return;
  dx = event.clientX - start.x;
  const card = $('#deck').lastElementChild;
  if (card)
    card.style.transform = \`translate(\${dx}px, \${event.clientY - start.y}px) rotate(\${dx / 15}deg)\`;
});
document.addEventListener('pointerup', () => {
  if (!start) return;
  start = null;
  if (Math.abs(dx) > 90) return decide(dx > 0);
  const card = $('#deck').lastElementChild;
  if (card) card.style.transform = '';
});`, test: `return jsx({"do":[["drag","#deck article:last-child","40,0"],["x","[done.length, document.querySelector('#deck article:last-child').style.transform]"],["drag","#deck article:last-child","150,0"],["x","[done, see('#info')]"],["drag","#deck article:last-child","-150,0"],["x","done"]]},["[0, \\"\\"]","[[true], \\"It's a match with Asha!\\"]","[true, false]"]);` } },
  ],
};
