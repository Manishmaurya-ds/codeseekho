export default {
  id: 'js-big-clips',
  title: { en: 'Short videos (like Reels, Shorts, TikTok)', hi: 'Chhote videos (Reels, Shorts, TikTok jaisa)' },
  blocks: [
    { en: 'One clip fills the screen, the next one snaps into place (CSS `scroll-snap`). Only the visible clip may play. And the machine learns from **how long** you watch.', hi: 'Ek clip screen bhar, agla khud jagah par (CSS `scroll-snap`). Sirf dikhta clip chale. Aur machine seekhti hai ki tum **kitni der** dekhte ho.' },
    { exercise: { task: { en: `Write the function \`watchPoints\`. What did the user like? For each view \`{ tag, seconds, length }\`: below 20 % −1, from 80 % +2, watched more than once (over 100 %) +4, otherwise 0. Sum per tag; give the tags with more than 0, best first (equal: alphabetically).

- \`watchPoints([{ tag: 'a', seconds: 5, length: 10 }])\` → \`[]\``, hi: `Function \`watchPoints\` likho. User ko kya pasand? Har view \`{ tag, seconds, length }\`: 20 % se kam −1, 80 % se +2, ek se zyada baar (100 % se upar) +4, warna 0. Tag ka jod; 0 se zyada wale tags, best pehle (barabar: alphabetically).

- \`watchPoints([{ tag: 'a', seconds: 5, length: 10 }])\` → \`[]\`` }, starter: `function watchPoints(views) {
  
}`, solution: `function watchPoints(views) {
  const sum = new Map();
  for (const { tag, seconds, length } of views) {
    const k = seconds / length;
    const p = k > 1 ? 4 : k >= 0.8 ? 2 : k < 0.2 ? -1 : 0;
    sum.set(tag, (sum.get(tag) ?? 0) + p);
  }
  return [...sum]
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([t]) => t);
}`, test: `return jsx({"f":"watchPoints","args":["[{ tag: 'cats', seconds: 30, length: 10 }, { tag: 'cars', seconds: 1, length: 20 }, { tag: 'tea', seconds: 9, length: 10 }, { tag: 'cars', seconds: 20, length: 20 }]","[{ tag: 'a', seconds: 5, length: 10 }]"]},["[\\"cats\\", \\"tea\\", \\"cars\\"]","[]"]);` } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** Build the clips: `<section class="clip" style="--pic: url(photos/cat.jpg)"><h3>@mia</h3><p>text</p><div><button class="like" aria-pressed="false">♥ 120</button><button class="mute">🔇</button></div></section>`. Like switches (±1). Mute counts for **all** clips: `🔇` ↔ `🔊`.', hi: '**Step 1.** Clips banao: `<section class="clip" style="--pic: url(photos/cat.jpg)"><h3>@mia</h3><p>text</p><div><button class="like" aria-pressed="false">♥ 120</button><button class="mute">🔇</button></div></section>`. Like palte (±1). Mute **sab** clips ke liye: `🔇` ↔ `🔊`.' }, html: `<style data-cs>
@layer base {
  html { background: black; } body { margin: 0; color: white; font-family: system-ui, sans-serif; } #reel { height: 480px; overflow-y: auto; scroll-snap-type: y mandatory; } .clip { position: relative; height: 480px; scroll-snap-align: start; background: linear-gradient(#0002 40%, #000c), var(--pic) center / cover; } .clip h3 { position: absolute; left: 18px; bottom: 42px; margin: 0; } .clip p { position: absolute; left: 18px; bottom: 18px; margin: 0; opacity: .85; } .clip div { position: absolute; right: 12px; bottom: 20px; display: grid; gap: 10px; } .clip button { width: 54px; min-height: 54px; border: 0; border-radius: 18px; background: #ffffff2e; color: white; font: inherit; font-size: 15px; backdrop-filter: blur(8px); } .clip [aria-pressed="true"] { background: #ff3d6e; } .clip::after { content: ""; position: absolute; left: 0; bottom: 0; height: 4px; width: 0; background: white; } .clip.on::after { width: 100%; transition: width 3s linear; }
}
</style>
<main id="reel"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const CLIPS = [
  { pic: 'cat', by: 'mia', text: 'He found the box', likes: 120 },
  { pic: 'coffee', by: 'dev', text: 'Eight cups, one table', likes: 45 },
  { pic: 'rocket', by: 'asha', text: 'Three, two, one …', likes: 980 },
];
const seen = [];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const CLIPS = [
  { pic: 'cat', by: 'mia', text: 'He found the box', likes: 120 },
  { pic: 'coffee', by: 'dev', text: 'Eight cups, one table', likes: 45 },
  { pic: 'rocket', by: 'asha', text: 'Three, two, one …', likes: 980 },
];
const seen = [];

$('#reel').innerHTML = CLIPS.map(
  (c) =>
    \`<section class="clip" style="--pic: url(photos/\${c.pic}.jpg)"><h3>@\${c.by}</h3><p>\${c.text}</p><div><button class="like" aria-pressed="false">♥ \${c.likes}</button><button class="mute">🔇</button></div></section>\`,
).join('');
let muted = true;
$('#reel').addEventListener('click', (event) => {
  const b = event.target;
  if (b.matches('.like')) {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    b.textContent = \`♥ \${CLIPS[[...$('#reel').children].indexOf(b.closest('.clip'))].likes + (on ? 1 : 0)}\`;
  } else if (b.matches('.mute')) {
    muted = !muted;
    for (const m of document.querySelectorAll('.mute'))
      m.textContent = muted ? '🔇' : '🔊';
  }
});`, test: `return jsx({"do":[["x","[see('.clip h3'), see('.like')]"],["click",".clip:nth-child(2) .like"],["click",".clip:nth-child(1) .mute"],["x","[see('.like'), see('.mute')]"],["click",".clip:nth-child(2) .like"],["see",".like"]]},["[[\\"@mia\\", \\"@dev\\", \\"@asha\\"], [\\"♥ 120\\", \\"♥ 45\\", \\"♥ 980\\"]]","[[\\"♥ 120\\", \\"♥ 46\\", \\"♥ 980\\"], [\\"🔊\\", \\"🔊\\", \\"🔊\\"]]","[\\"♥ 120\\", \\"♥ 45\\", \\"♥ 980\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** Only the clip that is visible by at least 60 % gets the class `on` (`IntersectionObserver` with `root: #reel`, `threshold: 0.6`); the others lose it. Each clip that becomes visible is added to `seen` (its number).', hi: '**Step 2.** Sirf wo clip jo kam se kam 60 % dikhe class `on` paaye (`IntersectionObserver`, `root: #reel`, `threshold: 0.6`); baaki se hate. Jo clip dikhne lage uska number `seen` mein.' }, html: `<style data-cs>
@layer base {
  html { background: black; } body { margin: 0; color: white; font-family: system-ui, sans-serif; } #reel { height: 480px; overflow-y: auto; scroll-snap-type: y mandatory; } .clip { position: relative; height: 480px; scroll-snap-align: start; background: linear-gradient(#0002 40%, #000c), var(--pic) center / cover; } .clip h3 { position: absolute; left: 18px; bottom: 42px; margin: 0; } .clip p { position: absolute; left: 18px; bottom: 18px; margin: 0; opacity: .85; } .clip div { position: absolute; right: 12px; bottom: 20px; display: grid; gap: 10px; } .clip button { width: 54px; min-height: 54px; border: 0; border-radius: 18px; background: #ffffff2e; color: white; font: inherit; font-size: 15px; backdrop-filter: blur(8px); } .clip [aria-pressed="true"] { background: #ff3d6e; } .clip::after { content: ""; position: absolute; left: 0; bottom: 0; height: 4px; width: 0; background: white; } .clip.on::after { width: 100%; transition: width 3s linear; }
}
</style>
<main id="reel"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const CLIPS = [
  { pic: 'cat', by: 'mia', text: 'He found the box', likes: 120 },
  { pic: 'coffee', by: 'dev', text: 'Eight cups, one table', likes: 45 },
  { pic: 'rocket', by: 'asha', text: 'Three, two, one …', likes: 980 },
];
const seen = [];

$('#reel').innerHTML = CLIPS.map(
  (c) =>
    \`<section class="clip" style="--pic: url(photos/\${c.pic}.jpg)"><h3>@\${c.by}</h3><p>\${c.text}</p><div><button class="like" aria-pressed="false">♥ \${c.likes}</button><button class="mute">🔇</button></div></section>\`,
).join('');
let muted = true;
$('#reel').addEventListener('click', (event) => {
  const b = event.target;
  if (b.matches('.like')) {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    b.textContent = \`♥ \${CLIPS[[...$('#reel').children].indexOf(b.closest('.clip'))].likes + (on ? 1 : 0)}\`;
  } else if (b.matches('.mute')) {
    muted = !muted;
    for (const m of document.querySelectorAll('.mute'))
      m.textContent = muted ? '🔇' : '🔊';
  }
});

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const CLIPS = [
  { pic: 'cat', by: 'mia', text: 'He found the box', likes: 120 },
  { pic: 'coffee', by: 'dev', text: 'Eight cups, one table', likes: 45 },
  { pic: 'rocket', by: 'asha', text: 'Three, two, one …', likes: 980 },
];
const seen = [];

$('#reel').innerHTML = CLIPS.map(
  (c) =>
    \`<section class="clip" style="--pic: url(photos/\${c.pic}.jpg)"><h3>@\${c.by}</h3><p>\${c.text}</p><div><button class="like" aria-pressed="false">♥ \${c.likes}</button><button class="mute">🔇</button></div></section>\`,
).join('');
let muted = true;
$('#reel').addEventListener('click', (event) => {
  const b = event.target;
  if (b.matches('.like')) {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    b.textContent = \`♥ \${CLIPS[[...$('#reel').children].indexOf(b.closest('.clip'))].likes + (on ? 1 : 0)}\`;
  } else if (b.matches('.mute')) {
    muted = !muted;
    for (const m of document.querySelectorAll('.mute'))
      m.textContent = muted ? '🔇' : '🔊';
  }
});

const eye = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      e.target.classList.toggle('on', e.isIntersecting);
      if (e.isIntersecting)
        seen.push([...$('#reel').children].indexOf(e.target));
    }
  },
  { root: $('#reel'), threshold: 0.6 },
);
for (const clip of $('#reel').children) eye.observe(clip);`, test: `return jsx({"do":[["wait","200"],["x","see('.on h3')"],["x","(async () => { const r = document.querySelector('#reel'); r.scrollTo({ top: 480, behavior: 'instant' }); await new Promise((x) => setTimeout(x, 300)); return [see('.on h3'), seen]; })()"]],"src":[["/threshold/","Say from which share on it counts","Batao kitne hisse se ginti ho"]]},["\\"@mia\\"","[\\"@dev\\", [0, 1]]"]);` } },
  ],
};
