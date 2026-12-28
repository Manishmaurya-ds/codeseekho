export default {
  id: 'js-pj-sound',
  title: { en: 'Sound: piano, drums, metronome', hi: 'Sound: piano, drums, metronome' },
  blocks: [
    { en: 'The **Web Audio API** makes sounds without any file: an `AudioContext`, an *oscillator* (makes a tone), a *gain* (loudness), all connected like cables. Browsers only allow sound after a click. Put headphones on and be careful with the volume!', hi: '**Web Audio API** bina file sound banati hai: `AudioContext`, *oscillator* (tone), *gain* (loudness), cables ki tarah jude. Browser click ke baad hi sound allow karta hai. Headphones lagao, volume dhyaan se!' },
    { h: { en: 'Piano', hi: 'Piano' } },
    { result: 1 },
    { exercise: { task: { en: `**Step 1.** \`hertz(n)\`: the frequency of key n (0 = C4 … 11 = B4). A4 (n = 9) has 440 Hz, each step multiplies by the 12th root of 2; one digit. \`play(n)\`: a tone of this frequency through a new \`gain\`: \`oscillator.type = 'triangle'\`, the gain goes from 0.3 with \`exponentialRampToValueAtTime(0.001, now + 0.8)\` to nearly silent, then the oscillator stops. Use one \`AudioContext\` for all tones, made at the first tone.`, hi: `**Step 1.** \`hertz(n)\`: key n ki frequency (0 = C4 … 11 = B4). A4 (n = 9) 440 Hz, har step 2 ke 12th root se guna; ek digit. \`play(n)\`: is frequency ka tone naye \`gain\` se: \`oscillator.type = 'triangle'\`, gain 0.3 se \`exponentialRampToValueAtTime(0.001, now + 0.8)\` tak lagbhag silent, phir oscillator stop. Sab tones ke liye ek \`AudioContext\`, pehle tone par bane.` }, html: `<style data-cs>
@layer base {
  html { background: #2a1a12; } body { margin: 0; padding: 26px 14px; color: #f7e9d7; font-family: Georgia, serif; text-align: center; } #keys { display: flex; justify-content: center; height: 190px; } #keys button { width: 40px; border: 1px solid #0004; border-radius: 0 0 8px 8px; background: linear-gradient(#fff, #eadfce); padding: 0; display: flex; align-items: end; justify-content: center; padding-bottom: 8px; color: #7d6650; } #keys .black { z-index: 1; width: 26px; height: 118px; margin: 0 -13px; background: linear-gradient(#444, #111); color: #aaa; font-size: 11px; } #keys .on { background: #f4b860; } #note { font-size: 28px; }
}
</style>
<div id="keys"></div><p id="note">Play!</p>`, starter: `const $ = (selector) => document.querySelector(selector);
const NAMES = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B',
];
const LETTERS = 'awsedftgyhuj'; // the row of the computer keyboard

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const NAMES = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B',
];
const LETTERS = 'awsedftgyhuj'; // the row of the computer keyboard

const hertz = (n) => Number((440 * 2 ** ((n - 9) / 12)).toFixed(1));
let audio;
function play(n) {
  audio ??= new AudioContext();
  const now = audio.currentTime;
  const tone = audio.createOscillator();
  const loud = audio.createGain();
  tone.type = 'triangle';
  tone.frequency.value = hertz(n);
  loud.gain.setValueAtTime(0.3, now);
  loud.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
  tone.connect(loud).connect(audio.destination);
  tone.start(now);
  tone.stop(now + 0.8);
}`, test: 'return jsx({"do":[["x","[hertz(9), hertz(0), hertz(11)]"],["x","(() => { const made = []; const old = AudioContext.prototype.createOscillator; AudioContext.prototype.createOscillator = function () { const o = old.call(this); made.push(o); return o; }; play(9); const first = audio; play(0); AudioContext.prototype.createOscillator = old; return [made.map((o) => [o.type, Math.round(o.frequency.value)]), first === audio]; })()"]]},["[440, 261.6, 493.9]","[[[\\"triangle\\", 440], [\\"triangle\\", 262]], true]"]);' } },
    { exercise: { task: { en: '**Step 2.** Build the keys: 12 `<button>` in `#keys` with the letter of the keyboard as text, black ones (`#`) with the class `black`. `press(n)`: plays, shows `C#4` in `#note` and gives the key the class `on` for 120 ms. It runs with `pointerdown` on a key and with `keydown` of its letter (holding the key down does not repeat: `event.repeat`).', hi: '**Step 2.** Keys banao: `#keys` mein 12 `<button>`, text keyboard ka letter, kaale (`#`) class `black`. `press(n)`: bajaye, `#note` mein `C#4`, key ko 120 ms class `on`. Key par `pointerdown` aur uske letter ke `keydown` par (dabaye rakhna repeat na kare: `event.repeat`).' }, html: `<style data-cs>
@layer base {
  html { background: #2a1a12; } body { margin: 0; padding: 26px 14px; color: #f7e9d7; font-family: Georgia, serif; text-align: center; } #keys { display: flex; justify-content: center; height: 190px; } #keys button { width: 40px; border: 1px solid #0004; border-radius: 0 0 8px 8px; background: linear-gradient(#fff, #eadfce); padding: 0; display: flex; align-items: end; justify-content: center; padding-bottom: 8px; color: #7d6650; } #keys .black { z-index: 1; width: 26px; height: 118px; margin: 0 -13px; background: linear-gradient(#444, #111); color: #aaa; font-size: 11px; } #keys .on { background: #f4b860; } #note { font-size: 28px; }
}
</style>
<div id="keys"></div><p id="note">Play!</p>`, starter: `const $ = (selector) => document.querySelector(selector);
const NAMES = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B',
];
const LETTERS = 'awsedftgyhuj'; // the row of the computer keyboard

const hertz = (n) => Number((440 * 2 ** ((n - 9) / 12)).toFixed(1));
let audio;
function play(n) {
  audio ??= new AudioContext();
  const now = audio.currentTime;
  const tone = audio.createOscillator();
  const loud = audio.createGain();
  tone.type = 'triangle';
  tone.frequency.value = hertz(n);
  loud.gain.setValueAtTime(0.3, now);
  loud.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
  tone.connect(loud).connect(audio.destination);
  tone.start(now);
  tone.stop(now + 0.8);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const NAMES = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B',
];
const LETTERS = 'awsedftgyhuj'; // the row of the computer keyboard

const hertz = (n) => Number((440 * 2 ** ((n - 9) / 12)).toFixed(1));
let audio;
function play(n) {
  audio ??= new AudioContext();
  const now = audio.currentTime;
  const tone = audio.createOscillator();
  const loud = audio.createGain();
  tone.type = 'triangle';
  tone.frequency.value = hertz(n);
  loud.gain.setValueAtTime(0.3, now);
  loud.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
  tone.connect(loud).connect(audio.destination);
  tone.start(now);
  tone.stop(now + 0.8);
}

$('#keys').innerHTML = NAMES.map(
  (name, n) =>
    \`<button class="\${name.includes('#') ? 'black' : ''}">\${LETTERS[n]}</button>\`,
).join('');
const keys = [...$('#keys').children];
function press(n) {
  play(n);
  $('#note').textContent = \`\${NAMES[n]}4\`;
  keys[n].classList.add('on');
  setTimeout(() => keys[n].classList.remove('on'), 120);
}
$('#keys').addEventListener('pointerdown', (event) => {
  const n = keys.indexOf(event.target);
  if (n >= 0) press(n);
});
document.addEventListener('keydown', (event) => {
  const n = LETTERS.indexOf(event.key.toLowerCase());
  if (n >= 0 && event.key.length === 1 && !event.repeat) press(n);
});`, test: `return jsx({"do":[["x","[document.querySelectorAll('.black').length, see('#keys button')]"],["fire","#keys button:nth-child(2)","pointerdown"],["x","[see('#note'), document.querySelectorAll('.on').length]"],["key","page","h"],["see","#note"],["wait","200"],["x","document.querySelectorAll('.on').length"]]},["[5, [\\"a\\", \\"w\\", \\"s\\", \\"e\\", \\"d\\", \\"f\\", \\"t\\", \\"g\\", \\"y\\", \\"h\\", \\"u\\", \\"j\\"]]","[\\"C#4\\", 1]","\\"A4\\"","0"]);` } },
    { h: { en: 'Drum machine', hi: 'Drum machine' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `hit(name)` makes the sounds: `kick`: a sine oscillator that falls from 150 to 40 Hz in 0.2 s; `snare` and `hat`: noise (a buffer with `Math.random() * 2 - 1`, 0.2 s and 0.05 s; the hat through a `highpass` filter of 7000 Hz). `stepTime(bpm)`: milliseconds for half a beat (120 → 250).', hi: '**Step 1.** `hit(name)` sounds banaye: `kick`: sine oscillator 150 se 40 Hz 0.2 s mein; `snare` aur `hat`: noise (buffer `Math.random() * 2 - 1`, 0.2 s aur 0.05 s; hat 7000 Hz ke `highpass` filter se). `stepTime(bpm)`: aadhe beat ke milliseconds (120 → 250).' }, html: `<style data-cs>
@layer base {
  html { background: #14161f; } body { max-width: 420px; margin: auto; padding: 20px; color: #dfe3f0; font-family: system-ui, sans-serif; } #grid { display: grid; grid-template-columns: 58px repeat(8, 1fr); gap: 6px; margin-bottom: 18px; } #grid span { align-self: center; font-size: 14px; } #grid button { aspect-ratio: 1; border: 0; border-radius: 9px; background: #272b3b; } #grid .hit { background: #ff5d8f; } #grid .now { outline: 2px solid white; } #run { width: 62px; height: 62px; margin-right: 16px; border: 0; border-radius: 50%; background: #ff5d8f; color: white; font-size: 22px; } input { accent-color: #ff5d8f; }
}
</style>
<div id="grid"></div><button id="run">▶</button><label>Speed <input id="bpm" type="range" min="60" max="180" value="120"><output>120</output></label>`, starter: `const $ = (selector) => document.querySelector(selector);
const DRUMS = ['kick', 'snare', 'hat'];
const beat = {
  kick: [1, 0, 0, 0, 1, 0, 0, 0],
  snare: [0, 0, 1, 0, 0, 0, 1, 0],
  hat: [1, 1, 1, 1, 1, 1, 1, 1],
};
let audio;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DRUMS = ['kick', 'snare', 'hat'];
const beat = {
  kick: [1, 0, 0, 0, 1, 0, 0, 0],
  snare: [0, 0, 1, 0, 0, 0, 1, 0],
  hat: [1, 1, 1, 1, 1, 1, 1, 1],
};
let audio;

const stepTime = (bpm) => 30000 / bpm;
function hit(name) {
  audio ??= new AudioContext();
  const now = audio.currentTime;
  const loud = audio.createGain();
  loud.connect(audio.destination);
  if (name === 'kick') {
    const tone = audio.createOscillator();
    tone.frequency.setValueAtTime(150, now);
    tone.frequency.exponentialRampToValueAtTime(40, now + 0.2);
    loud.gain.setValueAtTime(0.8, now);
    loud.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    tone.connect(loud);
    tone.start(now);
    tone.stop(now + 0.25);
    return;
  }
  const seconds = name === 'snare' ? 0.2 : 0.05;
  const buffer = audio.createBuffer(
    1,
    audio.sampleRate * seconds,
    audio.sampleRate,
  );
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const noise = audio.createBufferSource();
  noise.buffer = buffer;
  loud.gain.setValueAtTime(name === 'snare' ? 0.4 : 0.2, now);
  loud.gain.exponentialRampToValueAtTime(0.001, now + seconds);
  if (name === 'hat') {
    const filter = new BiquadFilterNode(audio, {
      type: 'highpass',
      frequency: 7000,
    });
    noise.connect(filter).connect(loud);
  } else noise.connect(loud);
  noise.start(now);
}`, test: `return jsx({"do":[["x","[stepTime(120), stepTime(60)]"],["x","(() => { const log = []; for (const m of ['createOscillator', 'createBuffer', 'createBufferSource']) { const old = BaseAudioContext.prototype[m]; BaseAudioContext.prototype[m] = function (...a) { log.push(m === 'createBuffer' ? \`\${m} \${Math.round((a[1] / a[2]) * 100) / 100}\` : m); return old.apply(this, a); }; } hit('kick'); hit('snare'); hit('hat'); return log; })()"]]},["[250, 500]","[\\"createOscillator\\", \\"createBuffer 0.2\\", \\"createBufferSource\\", \\"createBuffer 0.05\\", \\"createBufferSource\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** The grid: per drum `<span>kick</span>` and 8 buttons (class `hit` if set; a click switches it in `beat`, too). `#run` starts and stops (`▶`/`■`): each step plays all drums that are set and gives this column the class `now`. `#bpm` also works while it runs and shows its value in the `output`.', hi: '**Step 2.** Grid: har drum `<span>kick</span>` aur 8 buttons (set ho toh class `hit`; click `beat` mein bhi palte). `#run` start/stop (`▶`/`■`): har step saare set drums bajaye aur us column ko class `now`. `#bpm` chalte waqt bhi kaam kare, value `output` mein.' }, html: `<style data-cs>
@layer base {
  html { background: #14161f; } body { max-width: 420px; margin: auto; padding: 20px; color: #dfe3f0; font-family: system-ui, sans-serif; } #grid { display: grid; grid-template-columns: 58px repeat(8, 1fr); gap: 6px; margin-bottom: 18px; } #grid span { align-self: center; font-size: 14px; } #grid button { aspect-ratio: 1; border: 0; border-radius: 9px; background: #272b3b; } #grid .hit { background: #ff5d8f; } #grid .now { outline: 2px solid white; } #run { width: 62px; height: 62px; margin-right: 16px; border: 0; border-radius: 50%; background: #ff5d8f; color: white; font-size: 22px; } input { accent-color: #ff5d8f; }
}
</style>
<div id="grid"></div><button id="run">▶</button><label>Speed <input id="bpm" type="range" min="60" max="180" value="120"><output>120</output></label>`, starter: `const $ = (selector) => document.querySelector(selector);
const DRUMS = ['kick', 'snare', 'hat'];
const beat = {
  kick: [1, 0, 0, 0, 1, 0, 0, 0],
  snare: [0, 0, 1, 0, 0, 0, 1, 0],
  hat: [1, 1, 1, 1, 1, 1, 1, 1],
};
let audio;

const stepTime = (bpm) => 30000 / bpm;
function hit(name) {
  audio ??= new AudioContext();
  const now = audio.currentTime;
  const loud = audio.createGain();
  loud.connect(audio.destination);
  if (name === 'kick') {
    const tone = audio.createOscillator();
    tone.frequency.setValueAtTime(150, now);
    tone.frequency.exponentialRampToValueAtTime(40, now + 0.2);
    loud.gain.setValueAtTime(0.8, now);
    loud.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    tone.connect(loud);
    tone.start(now);
    tone.stop(now + 0.25);
    return;
  }
  const seconds = name === 'snare' ? 0.2 : 0.05;
  const buffer = audio.createBuffer(
    1,
    audio.sampleRate * seconds,
    audio.sampleRate,
  );
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const noise = audio.createBufferSource();
  noise.buffer = buffer;
  loud.gain.setValueAtTime(name === 'snare' ? 0.4 : 0.2, now);
  loud.gain.exponentialRampToValueAtTime(0.001, now + seconds);
  if (name === 'hat') {
    const filter = new BiquadFilterNode(audio, {
      type: 'highpass',
      frequency: 7000,
    });
    noise.connect(filter).connect(loud);
  } else noise.connect(loud);
  noise.start(now);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DRUMS = ['kick', 'snare', 'hat'];
const beat = {
  kick: [1, 0, 0, 0, 1, 0, 0, 0],
  snare: [0, 0, 1, 0, 0, 0, 1, 0],
  hat: [1, 1, 1, 1, 1, 1, 1, 1],
};
let audio;

const stepTime = (bpm) => 30000 / bpm;
function hit(name) {
  audio ??= new AudioContext();
  const now = audio.currentTime;
  const loud = audio.createGain();
  loud.connect(audio.destination);
  if (name === 'kick') {
    const tone = audio.createOscillator();
    tone.frequency.setValueAtTime(150, now);
    tone.frequency.exponentialRampToValueAtTime(40, now + 0.2);
    loud.gain.setValueAtTime(0.8, now);
    loud.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    tone.connect(loud);
    tone.start(now);
    tone.stop(now + 0.25);
    return;
  }
  const seconds = name === 'snare' ? 0.2 : 0.05;
  const buffer = audio.createBuffer(
    1,
    audio.sampleRate * seconds,
    audio.sampleRate,
  );
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const noise = audio.createBufferSource();
  noise.buffer = buffer;
  loud.gain.setValueAtTime(name === 'snare' ? 0.4 : 0.2, now);
  loud.gain.exponentialRampToValueAtTime(0.001, now + seconds);
  if (name === 'hat') {
    const filter = new BiquadFilterNode(audio, {
      type: 'highpass',
      frequency: 7000,
    });
    noise.connect(filter).connect(loud);
  } else noise.connect(loud);
  noise.start(now);
}

$('#grid').innerHTML = DRUMS.map(
  (d) =>
    \`<span>\${d}</span>\${beat[d].map((on, i) => \`<button data-d="\${d}" data-i="\${i}" class="\${on ? 'hit' : ''}" aria-label="\${d} \${i + 1}"></button>\`).join('')}\`,
).join('');
$('#grid').addEventListener('click', (event) => {
  const { d, i } = event.target.dataset;
  if (!d) return;
  beat[d][i] = beat[d][i] ? 0 : 1;
  event.target.classList.toggle('hit', beat[d][i] === 1);
});
let at = -1;
let timer = null;
function step() {
  at = (at + 1) % 8;
  for (const b of document.querySelectorAll('#grid button'))
    b.classList.toggle('now', Number(b.dataset.i) === at);
  for (const d of DRUMS) if (beat[d][at]) hit(d);
  timer = setTimeout(step, stepTime(Number($('#bpm').value)));
}
$('#run').addEventListener('click', () => {
  if (timer) {
    clearTimeout(timer);
    timer = null;
    at = -1;
    for (const b of document.querySelectorAll('.now'))
      b.classList.remove('now');
  } else step();
  $('#run').textContent = timer ? '■' : '▶';
});
$('#bpm').addEventListener('input', () => {
  $('output').textContent = $('#bpm').value;
});`, test: `return jsx({"do":[["x","document.querySelectorAll('.hit').length"],["click","[data-d=\\"kick\\"][data-i=\\"1\\"]"],["x","[beat.kick, document.querySelectorAll('.hit').length]"],["click","#run"],["x","[see('#run'), document.querySelectorAll('.now').length]"],["input","#bpm","180"],["wait","260"],["x","[see('output'), document.querySelector('.now').dataset.i > 0]"],["click","#run"],["x","[see('#run'), document.querySelectorAll('.now').length]"]]},["12","[[1, 1, 0, 0, 1, 0, 0, 0], 13]","[\\"■\\", 3]","[\\"180\\", true]","[\\"▶\\", 0]"]);` } },
    { h: { en: 'Metronome with a pendulum', hi: 'Pendulum wala metronome' } },
    { exercise: { task: { en: '`tempoName(bpm)`: below 66 `Largo`, below 76 `Adagio`, below 108 `Andante`, below 120 `Moderato`, below 168 `Allegro`, otherwise `Presto`. `#show` says `100 Andante`; `−` and `+` change by 4 (40–208). `#tap`: from the last taps (at most 5, a break of more than 2 s begins anew) the tempo is `60000 / average distance`, rounded. `#run`: `Start`/`Stop`; each beat swings `#arm` (`rotate` 28deg and −28deg in turn, `transition-duration` = length of a beat) and clicks (short oscillator).', hi: '`tempoName(bpm)`: 66 se kam `Largo`, 76 `Adagio`, 108 `Andante`, 120 `Moderato`, 168 `Allegro`, warna `Presto`. `#show` `100 Andante`; `−` aur `+` 4 se badlein (40–208). `#tap`: aakhri taps se (max 5, 2 s se zyada gap naya shuru) tempo `60000 / average doori`, round. `#run`: `Start`/`Stop`; har beat `#arm` ghumaye (`rotate` 28deg aur −28deg baari baari, `transition-duration` = beat ki lambai) aur click kare (chhota oscillator).' }, html: `<style data-cs>
@layer base {
  html { background: #f3ede3; } body { padding: 20px; color: #3b2b1a; font-family: Georgia, serif; text-align: center; } .body { position: relative; width: 170px; height: 200px; margin: auto; clip-path: polygon(30% 0, 70% 0, 100% 100%, 0 100%); background: linear-gradient(#8a5a33, #5f3a1d); } #arm { position: absolute; left: 82px; bottom: 14px; width: 6px; height: 160px; border-radius: 6px; background: #f1d9a7; transform-origin: bottom; transition: rotate linear; } h2 { font-size: 30px; font-weight: 400; } button { padding: 11px 20px; margin: 4px; border: 0; border-radius: 12px; background: #5f3a1d; color: white; font: inherit; }
}
</style>
<div class="body"><i id="arm"></i></div><h2 id="show"></h2><button id="less">−</button> <button id="tap">Tap</button> <button id="more">+</button><br><button id="run">Start</button>`, starter: '', solution: `const $ = (selector) => document.querySelector(selector);
let bpm = 100;
let audio;
let timer = null;
let side = 1;
const tempoName = (n) =>
  [
    [66, 'Largo'],
    [76, 'Adagio'],
    [108, 'Andante'],
    [120, 'Moderato'],
    [168, 'Allegro'],
  ].find(([max]) => n < max)?.[1] ?? 'Presto';
function set(n) {
  bpm = Math.min(208, Math.max(40, Math.round(n)));
  $('#show').textContent = \`\${bpm} \${tempoName(bpm)}\`;
}
function beat() {
  audio ??= new AudioContext();
  const tone = audio.createOscillator();
  tone.frequency.value = 1200;
  tone.connect(audio.destination);
  tone.start();
  tone.stop(audio.currentTime + 0.02);
  side = -side;
  $('#arm').style.transitionDuration = \`\${60000 / bpm}ms\`;
  $('#arm').style.rotate = \`\${28 * side}deg\`;
  timer = setTimeout(beat, 60000 / bpm);
}
let taps = [];
$('#tap').addEventListener('click', () => {
  const now = performance.now();
  if (now - taps.at(-1) > 2000) taps = [];
  taps = [...taps, now].slice(-5);
  if (taps.length > 1) set(60000 / ((now - taps[0]) / (taps.length - 1)));
});
$('#less').addEventListener('click', () => set(bpm - 4));
$('#more').addEventListener('click', () => set(bpm + 4));
$('#run').addEventListener('click', () => {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  } else beat();
  $('#run').textContent = timer ? 'Stop' : 'Start';
});
set(100);`, test: `return jsx({"do":[["x","[[40, 70, 100, 110, 150, 200].map(tempoName), see('#show')]"],["click","#more"],["click","#more"],["see","#show"],["x","(async () => { for (let i = 0; i < 4; i++) { document.querySelector('#tap').click(); await new Promise((r) => setTimeout(r, 400)); } return bpm > 125 && bpm < 160; })()"],["click","#run"],["x","[see('#run'), document.querySelector('#arm').style.rotate]"],["wait","600"],["x","document.querySelector('#arm').style.rotate !== ''"],["click","#run"],["see","#run"]]},["[[\\"Largo\\", \\"Adagio\\", \\"Andante\\", \\"Moderato\\", \\"Allegro\\", \\"Presto\\"], \\"100 Andante\\"]","\\"108 Moderato\\"","true","[\\"Stop\\", \\"-28deg\\"]","true","\\"Start\\""]);` } },
    { h: { en: 'Morse code sender', hi: 'Morse code sender' } },
    { exercise: { task: { en: '`MORSE` is given. `morse(text)`: letters separated by a space, words by ` / `, unknown signs left out. `#code` always shows it (`input`, start). `#send`: the lamp (class `on`) and a tone of 600 Hz follow the code: `.` 1 unit, `-` 3 units, 1 unit pause between signs, 3 between letters, 7 between words. Take 12 ms as a unit; the button is `disabled` meanwhile. Collect the times in `log` as `[on, units]` before you use them: `plan(code)` → `[[1, 1], [0, 1], [1, 1] …]`.', hi: '`MORSE` diya hai. `morse(text)`: letters space se, words ` / ` se, anjaan signs nahi. `#code` hamesha dikhaye (`input`, shuru). `#send`: lamp (class `on`) aur 600 Hz tone code follow karein: `.` 1 unit, `-` 3 units, signs ke beech 1 unit pause, letters ke beech 3, words ke beech 7. Unit 12 ms; tab tak button `disabled`. Times pehle `plan(code)` → `[[1, 1], [0, 1], [1, 1] …]` (`[on, units]`) mein nikaalo.' }, html: `<style data-cs>
@layer base {
  html { background: #0c1216; } body { max-width: 360px; margin: auto; padding: 22px; color: #d9e6ec; font-family: ui-monospace, Menlo, monospace; text-align: center; } input { box-sizing: border-box; width: 100%; padding: 14px; border: 1px solid #2c3d47; border-radius: 12px; background: #142027; color: inherit; font: inherit; text-align: center; letter-spacing: 4px; } #code { min-height: 26px; font-size: 24px; letter-spacing: 3px; } #lamp { width: 110px; height: 110px; margin: 16px auto; border-radius: 50%; background: #22323b; } #lamp.on { background: #ffe45c; box-shadow: 0 0 60px #ffe45c; } button { padding: 13px 34px; border: 0; border-radius: 12px; background: #ffe45c; font: inherit; font-weight: 700; } button:disabled { opacity: .4; }
}
</style>
<input id="t" value="SOS" maxlength="20"><p id="code"></p><div id="lamp"></div><button id="send">Send</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const MORSE = Object.fromEntries(
  'A.- B-... C-.-. D-.. E. F..-. G--. H.... I.. J.--- K-.- L.-.. M-- N-. O--- P.--. Q--.- R.-. S... T- U..- V...- W.-- X-..- Y-.-- Z--..'
    .split(' ')
    .map((x) => [x[0], x.slice(1)]),
);`, solution: `const $ = (selector) => document.querySelector(selector);
const MORSE = Object.fromEntries(
  'A.- B-... C-.-. D-.. E. F..-. G--. H.... I.. J.--- K-.- L.-.. M-- N-. O--- P.--. Q--.- R.-. S... T- U..- V...- W.-- X-..- Y-.-- Z--..'
    .split(' ')
    .map((x) => [x[0], x.slice(1)]),
);

const morse = (text) =>
  text
    .toUpperCase()
    .split(/\\s+/)
    .map((w) =>
      [...w]
        .map((c) => MORSE[c])
        .filter(Boolean)
        .join(' '),
    )
    .filter(Boolean)
    .join(' / ');
function plan(code) {
  const out = [];
  code.split(' / ').forEach((word, w) => {
    if (w) out.push([0, 7]);
    word.split(' ').forEach((letter, l) => {
      if (l) out.push([0, 3]);
      [...letter].forEach((sign, s) => {
        if (s) out.push([0, 1]);
        out.push([1, sign === '.' ? 1 : 3]);
      });
    });
  });
  return out;
}
const show = () => {
  $('#code').textContent = morse($('#t').value);
};
$('#t').addEventListener('input', show);
show();
$('#send').addEventListener('click', async () => {
  $('#send').disabled = true;
  const audio = new AudioContext();
  const loud = audio.createGain();
  loud.gain.value = 0;
  const tone = new OscillatorNode(audio, { frequency: 600 });
  tone.connect(loud).connect(audio.destination);
  tone.start();
  for (const [on, units] of plan(morse($('#t').value))) {
    $('#lamp').classList.toggle('on', on === 1);
    loud.gain.value = on ? 0.2 : 0;
    await new Promise((r) => setTimeout(r, units * 12));
  }
  $('#lamp').classList.remove('on');
  audio.close();
  $('#send').disabled = false;
});`, test: `return jsx({"do":[["x","[see('#code'), morse('Hi  you!'), plan('.- /'.slice(0, 2)), plan('. / -')]"],["input","#t","tea"],["see","#code"],["click","#send"],["x","[document.querySelector('#lamp').className, document.querySelector('#send').disabled]"],["wait","500"],["x","[document.querySelector('#lamp').className, document.querySelector('#send').disabled]"]]},["[\\"... --- ...\\", \\".... .. / -.-- --- ..-\\", [[1, 1], [0, 1], [1, 3]], [[1, 1], [0, 7], [1, 3]]]","\\"- . .-\\"","[\\"on\\", true]","[\\"\\", false]"]);` } },
    { h: { en: 'Dancing bars for a tone', hi: 'Tone ke naachte bars' } },
    { exercise: { task: { en: 'An `AnalyserNode` (`fftSize` 64 → 32 numbers from 0 to 255) listens to the oscillator. `bars(data)`: a list `[x, y, w, h]` for the canvas: 32 bars, 10 px from bar to bar, 8 wide, height `value / 255 × 140` rounded, standing at the bottom (150). `#run` starts tone and drawing (`requestAnimationFrame`), and stops both (`Sound off`/`Sound on`); the slider changes the frequency while it sounds and shows `1200 Hz`.', hi: '`AnalyserNode` (`fftSize` 64 → 32 numbers 0 se 255) oscillator sune. `bars(data)`: canvas ke liye list `[x, y, w, h]`: 32 bars, bar se bar 10 px, 8 chaudi, height `value / 255 × 140` round, neeche (150) khadi. `#run` tone aur drawing (`requestAnimationFrame`) shuru, phir dono band (`Sound off`/`Sound on`); slider bajte waqt frequency badle aur `1200 Hz` dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #0a0a16; } body { max-width: 360px; margin: auto; padding: 18px; color: #d8d8f5; font-family: system-ui, sans-serif; } canvas { width: 100%; border-radius: 18px; background: #13132a; } label { display: block; margin: 14px 0; } input { accent-color: #7c5cff; } button { padding: 13px 24px; border: 0; border-radius: 13px; background: #7c5cff; color: white; font: inherit; }
}
</style>
<canvas id="c" width="320" height="150"></canvas><label>Tone <input id="f" type="range" min="100" max="4000" value="440"> <output>440 Hz</output></label><button id="run">Sound on</button>`, starter: '', solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
let sound = null;
const bars = (data) =>
  Array.from(data, (v, i) => {
    const h = Math.round((v / 255) * 140);
    return [i * 10, 150 - h, 8, h];
  });
function draw() {
  if (!sound) return;
  const data = new Uint8Array(sound.ear.frequencyBinCount);
  sound.ear.getByteFrequencyData(data);
  c.clearRect(0, 0, 320, 150);
  bars(data).forEach(([x, y, w, h], i) => {
    c.fillStyle = \`hsl(\${250 - i * 5} 90% 65%)\`;
    c.fillRect(x, y, w, h);
  });
  requestAnimationFrame(draw);
}
$('#run').addEventListener('click', () => {
  if (sound) {
    sound.audio.close();
    sound = null;
  } else {
    const audio = new AudioContext();
    const tone = new OscillatorNode(audio, {
      type: 'sawtooth',
      frequency: Number($('#f').value),
    });
    const loud = new GainNode(audio, { gain: 0.1 });
    const ear = new AnalyserNode(audio, { fftSize: 64 });
    tone.connect(ear).connect(loud).connect(audio.destination);
    tone.start();
    sound = { audio, tone, ear };
    draw();
  }
  $('#run').textContent = sound ? 'Sound off' : 'Sound on';
});
$('#f').addEventListener('input', () => {
  $('output').textContent = \`\${$('#f').value} Hz\`;
  if (sound) sound.tone.frequency.value = Number($('#f').value);
});`, test: `return jsx({"do":[["x","bars([0, 255, 51])"],["input","#f","1200"],["see","output"],["click","#run"],["x","[see('#run'), sound.ear.frequencyBinCount, Math.round(sound.tone.frequency.value)]"],["input","#f","300"],["x","Math.round(sound.tone.frequency.value)"],["click","#run"],["x","[see('#run'), sound === null]"]]},["[[0, 150, 8, 0], [10, 10, 8, 140], [20, 122, 8, 28]]","\\"1200 Hz\\"","[\\"Sound off\\", 32, 1200]","300","[\\"Sound on\\", true]"]);` } },
  ],
};
