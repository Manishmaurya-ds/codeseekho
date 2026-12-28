export default {
  id: 'js-big-meeting',
  title: { en: 'Video meetings (like Zoom, Google Meet)', hi: 'Video meetings (Zoom, Google Meet jaisa)' },
  blocks: [
    { en: `The browser can do video calls by itself: **WebRTC**. Four steps:

1. \`navigator.mediaDevices.getUserMedia({ video: true, audio: true })\` asks for camera and microphone.
2. Both sides exchange descriptions (*offer* and *answer*) and possible addresses (*ICE candidates*) over your own server: **signalling**.
3. \`RTCPeerConnection\` connects both browsers directly; a STUN server says "this is your address outside", a TURN server passes everything on if nothing else works.
4. For many people a server in the middle (*SFU*) gets each video once and gives it to all.`, hi: `Browser khud video call kar sakta hai: **WebRTC**. Chaar steps:

1. \`navigator.mediaDevices.getUserMedia({ video: true, audio: true })\` camera aur mic maangta hai.
2. Dono taraf descriptions (*offer*, *answer*) aur possible addresses (*ICE candidates*) tumhare server se badalte hain: **signalling**.
3. \`RTCPeerConnection\` dono browsers ko seedha jodta hai; STUN server bolta hai "bahar tumhara address ye", TURN server sab aage bhejta hai jab kuch aur na chale.
4. Bahut logon ke liye beech ka server (*SFU*) har video ek baar leta aur sabko deta hai.` },
    { title: { en: 'Two connections in one page: the real thing without a camera', hi: 'Ek page mein do connections: asli cheez bina camera' }, code: `const a = new RTCPeerConnection();
const b = new RTCPeerConnection();
a.onicecandidate = (e) => e.candidate && b.addIceCandidate(e.candidate);   // signalling: here only a function call
b.onicecandidate = (e) => e.candidate && a.addIceCandidate(e.candidate);

const channel = a.createDataChannel('chat');
await a.setLocalDescription(await a.createOffer());
console.log('offer has', a.localDescription.sdp.includes('application') ? 'a data channel' : 'nothing');
await b.setRemoteDescription(a.localDescription);
await b.setLocalDescription(await b.createAnswer());
await a.setRemoteDescription(b.localDescription);
console.log(a.signalingState, b.signalingState);
a.close();
b.close();` },
    { how: { en: 'In a real app `a` and `b` are two computers, and the two descriptions travel over your WebSocket.', hi: 'Asli app mein `a` aur `b` do computers hain, descriptions tumhare WebSocket se jaati hain.' } },
    { exercise: { task: { en: `Write the function \`tileGrid\`. \`n\` people in a window of \`w × h\`: which number of columns gives the biggest tiles of the shape 16:9? For each number of columns \`c\` there are \`r = ceil(n / c)\` rows; the tile width is the smaller one of \`w / c\` and \`h / r × 16 / 9\`. Give \`{ columns, width }\` (width rounded down; equal: fewer columns).

- \`tileGrid(4, 1280, 720)\` → \`{ columns: 2, width: 640 }\`
- \`tileGrid(5, 400, 800)\` → \`{ columns: 1, width: 284 }\``, hi: `Function \`tileGrid\` likho. \`w × h\` window mein \`n\` log: kitne columns se 16:9 tiles sabse badi? Har columns \`c\` par \`r = ceil(n / c)\` rows; tile width \`w / c\` aur \`h / r × 16 / 9\` mein chhoti. \`{ columns, width }\` do (width neeche round; barabar: kam columns).

- \`tileGrid(4, 1280, 720)\` → \`{ columns: 2, width: 640 }\`
- \`tileGrid(5, 400, 800)\` → \`{ columns: 1, width: 284 }\`` }, starter: `function tileGrid(n, w, h) {
  
}`, solution: `function tileGrid(n, w, h) {
  let best = { columns: 1, width: 0 };
  for (let c = 1; c <= n; c++) {
    const width = Math.floor(
      Math.min(w / c, (h / Math.ceil(n / c)) * (16 / 9)),
    );
    if (width > best.width) best = { columns: c, width };
  }
  return best;
}`, test: 'return jsx({"f":"tileGrid","args":["4, 1280, 720","5, 400, 800","1, 900, 300"]},["{ columns: 2, width: 640 }","{ columns: 1, width: 284 }","{ columns: 1, width: 533 }"]);' } },
    { exercise: { task: { en: `Write the function \`speaker\`. Who gets the big picture? \`volumes\` = \`[{ mia: 0.2, dev: 0.7 }, …]\`, one object per 100 ms. The big picture changes only if the same other person was the loudest (above 0.3) for 3 measurements in a row. Start: \`''\`. Give the final name.

- \`speaker([{ mia: 0.5 }, { mia: 0.6 }, { mia: 0.4 }, { dev: 0.9, mia: 0.1 }, { mia: 0.5 }])\` → \`"mia"\`
- \`speaker([{ a: 0.9 }, { a: 0.9 }])\` → \`""\``, hi: `Function \`speaker\` likho. Badi tasveer kise? \`volumes\` = \`[{ mia: 0.2, dev: 0.7 }, …]\`, har 100 ms ka object. Badi tasveer tabhi badle jab koi aur lagataar 3 baar sabse zor (0.3 se upar). Shuru: \`''\`. Aakhri naam do.

- \`speaker([{ mia: 0.5 }, { mia: 0.6 }, { mia: 0.4 }, { dev: 0.9, mia: 0.1 }, { mia: 0.5 }])\` → \`"mia"\`
- \`speaker([{ a: 0.9 }, { a: 0.9 }])\` → \`""\`` }, starter: `function speaker(volumes) {
  
}`, solution: `function speaker(volumes) {
  let big = '';
  let last = '';
  let n = 0;
  for (const v of volumes) {
    const [name, loud] = Object.entries(v).sort((x, y) => y[1] - x[1])[0];
    if (loud <= 0.3) {
      n = 0;
      last = '';
      continue;
    }
    n = name === last ? n + 1 : 1;
    last = name;
    if (n >= 3) big = name;
  }
  return big;
}`, test: 'return jsx({"f":"speaker","args":["[{ mia: 0.5 }, { mia: 0.6 }, { mia: 0.4 }, { dev: 0.9, mia: 0.1 }, { mia: 0.5 }]","[{ a: 0.9 }, { a: 0.9 }]","[{ a: 0.9 }, { a: 0.9 }, { a: 0.9 }, { b: 0.8 }, { b: 0.8 }, { b: 0.8 }]"]},["\\"mia\\"","\\"\\"","\\"b\\""]);' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `render()`: people with a raised hand first (otherwise the order stays); `--c` of `#tiles` = the root of the number, rounded up; each `<div style="--pic: url(photos/….jpg)"><span>Dev</span></div>`, the name with ` ✋` for the hand and ` (muted)` without microphone.', hi: '**Step 1.** `render()`: haath uthane wale pehle (baaki order wahi); `#tiles` ka `--c` = ginti ka root, upar round; har `<div style="--pic: url(photos/….jpg)"><span>Dev</span></div>`, haath par naam ke saath ` ✋`, mic band ho toh ` (muted)`.' }, html: `<style data-cs>
@layer base {
  html { background: #15181d; } body { max-width: 460px; margin: auto; padding: 12px; color: white; font-family: system-ui, sans-serif; } #tiles { display: grid; grid-template-columns: repeat(var(--c, 2), 1fr); gap: 8px; } #tiles div { position: relative; aspect-ratio: 4 / 3; border-radius: 16px; background: var(--pic, #2a3038) center / cover; border: 3px solid transparent; } #tiles .talk { border-color: #4ade80; } #tiles span { position: absolute; left: 8px; bottom: 8px; padding: 4px 10px; border-radius: 9px; background: #000a; font-size: 14px; } .keys { display: flex; justify-content: center; gap: 12px; margin-top: 18px; } .keys button { padding: 13px 18px; border: 0; border-radius: 99px; background: #333a44; color: white; font: inherit; } #bye { background: #dc2626; } #mic[aria-pressed="false"] { background: #f59e0b; color: black; }
}
</style>
<main id="tiles"></main><div class="keys"><button id="mic" aria-pressed="true">Mic on</button><button id="hand">✋</button><button id="bye">Leave</button></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
let people = [
  { name: 'You', pic: 'desk', mic: true, hand: false },
  { name: 'Asha', pic: 'room', mic: true, hand: false },
  { name: 'Dev', pic: 'workspace', mic: false, hand: true },
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let people = [
  { name: 'You', pic: 'desk', mic: true, hand: false },
  { name: 'Asha', pic: 'room', mic: true, hand: false },
  { name: 'Dev', pic: 'workspace', mic: false, hand: true },
];

function render() {
  $('#tiles').style.setProperty('--c', Math.ceil(Math.sqrt(people.length)));
  $('#tiles').innerHTML = people
    .toSorted((a, b) => b.hand - a.hand)
    .map(
      (p) =>
        \`<div style="--pic: url(photos/\${p.pic}.jpg)"><span>\${p.name}\${p.hand ? ' ✋' : ''}\${p.mic ? '' : ' (muted)'}</span></div>\`,
    )
    .join('');
}
render();`, test: `return jsx({"do":[["x","[see('#tiles span'), document.querySelector('#tiles').style.getPropertyValue('--c')]"]]},["[[\\"Dev ✋ (muted)\\", \\"You\\", \\"Asha\\"], \\"2\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `#mic` switches my microphone (`Mic on`/`Mic off`, `aria-pressed`), holding the **space** key turns it on for that time (if it is off). `#hand` switches my hand. `#bye`: nobody is shown any more, `#info` says `You left the meeting`, all buttons are `disabled`.', hi: '**Step 2.** `#mic` mera mic palte (`Mic on`/`Mic off`, `aria-pressed`), **space** key dabaye rakhna utni der on kare (agar off). `#hand` mera haath palte. `#bye`: koi nahi dikhe, `#info` `You left the meeting`, saare buttons `disabled`.' }, html: `<style data-cs>
@layer base {
  html { background: #15181d; } body { max-width: 460px; margin: auto; padding: 12px; color: white; font-family: system-ui, sans-serif; } #tiles { display: grid; grid-template-columns: repeat(var(--c, 2), 1fr); gap: 8px; } #tiles div { position: relative; aspect-ratio: 4 / 3; border-radius: 16px; background: var(--pic, #2a3038) center / cover; border: 3px solid transparent; } #tiles .talk { border-color: #4ade80; } #tiles span { position: absolute; left: 8px; bottom: 8px; padding: 4px 10px; border-radius: 9px; background: #000a; font-size: 14px; } .keys { display: flex; justify-content: center; gap: 12px; margin-top: 18px; } .keys button { padding: 13px 18px; border: 0; border-radius: 99px; background: #333a44; color: white; font: inherit; } #bye { background: #dc2626; } #mic[aria-pressed="false"] { background: #f59e0b; color: black; }
}
</style>
<main id="tiles"></main><div class="keys"><button id="mic" aria-pressed="true">Mic on</button><button id="hand">✋</button><button id="bye">Leave</button></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
let people = [
  { name: 'You', pic: 'desk', mic: true, hand: false },
  { name: 'Asha', pic: 'room', mic: true, hand: false },
  { name: 'Dev', pic: 'workspace', mic: false, hand: true },
];

function render() {
  $('#tiles').style.setProperty('--c', Math.ceil(Math.sqrt(people.length)));
  $('#tiles').innerHTML = people
    .toSorted((a, b) => b.hand - a.hand)
    .map(
      (p) =>
        \`<div style="--pic: url(photos/\${p.pic}.jpg)"><span>\${p.name}\${p.hand ? ' ✋' : ''}\${p.mic ? '' : ' (muted)'}</span></div>\`,
    )
    .join('');
}
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let people = [
  { name: 'You', pic: 'desk', mic: true, hand: false },
  { name: 'Asha', pic: 'room', mic: true, hand: false },
  { name: 'Dev', pic: 'workspace', mic: false, hand: true },
];

function render() {
  $('#tiles').style.setProperty('--c', Math.ceil(Math.sqrt(people.length)));
  $('#tiles').innerHTML = people
    .toSorted((a, b) => b.hand - a.hand)
    .map(
      (p) =>
        \`<div style="--pic: url(photos/\${p.pic}.jpg)"><span>\${p.name}\${p.hand ? ' ✋' : ''}\${p.mic ? '' : ' (muted)'}</span></div>\`,
    )
    .join('');
}
render();

const me = people[0];
function mic(on) {
  me.mic = on;
  $('#mic').textContent = on ? 'Mic on' : 'Mic off';
  $('#mic').setAttribute('aria-pressed', String(on));
  render();
}
$('#mic').addEventListener('click', () => mic(!me.mic));
let held = false;
document.addEventListener('keydown', (event) => {
  if (event.key !== ' ' || me.mic) return;
  event.preventDefault();
  held = true;
  mic(true);
});
document.addEventListener('keyup', (event) => {
  if (event.key !== ' ' || !held) return;
  held = false;
  mic(false);
});
$('#hand').addEventListener('click', () => {
  me.hand = !me.hand;
  render();
});
$('#bye').addEventListener('click', () => {
  people = [];
  render();
  $('#info').textContent = 'You left the meeting';
  for (const b of document.querySelectorAll('.keys button'))
    b.disabled = true;
});`, test: `return jsx({"do":[["click","#mic"],["x","[see('#mic'), document.querySelector('#mic').getAttribute('aria-pressed'), see('#tiles span')]"],["x","(() => { const r = []; for (const t of ['keydown', 'keyup']) { document.dispatchEvent(new KeyboardEvent(t, { key: ' ', bubbles: true, cancelable: true })); r.push(see('#mic')); } return r; })()"],["click","#hand"],["see","#tiles span"],["click","#bye"],["x","[document.querySelectorAll('#tiles div').length, see('#info'), document.querySelectorAll('button:disabled').length]"]]},["[\\"Mic off\\", \\"false\\", [\\"Dev ✋ (muted)\\", \\"You (muted)\\", \\"Asha\\"]]","[\\"Mic on\\", \\"Mic off\\"]","[\\"You ✋ (muted)\\", \\"Dev ✋ (muted)\\", \\"Asha\\"]","[0, \\"You left the meeting\\", 3]"]);` } },
  ],
};
