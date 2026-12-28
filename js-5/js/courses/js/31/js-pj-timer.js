export default {
  id: 'js-pj-timer',
  title: { en: 'Clocks and timers', hi: 'Ghadiyan aur timers' },
  blocks: [
    { en: 'The trick of every clock: one function tells what is shown at second `t`. It needs no waiting, so it can be tested in a moment. The interval only raises `t`.', hi: 'Har ghadi ka trick: ek function batata hai second `t` par kya dikhe. Use intezaar nahi chahiye, isliye turant test hota hai. Interval sirf `t` badhata hai.' },
    { h: { en: 'Pomodoro', hi: 'Pomodoro' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** Write `at(t)`: what does the clock show at second `t`? `{ phase, time, share }`: 25 minutes `Work`, then 5 minutes `Break`, again and again; `time` counts down. `time` with the given `clock`, `share` (0 to 1) is the part of the phase that is left.', hi: '**Step 1.** `at(t)` likho: second `t` par ghadi kya dikhati hai? `{ phase, time, share }`: 25 minute `Work`, phir 5 minute `Break`, baar baar; `time` ulta ginta. `time` diye `clock` se, `share` (0 se 1) phase ka bacha hissa.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 10; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 999px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Pomodoro</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

// Step 1: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const s = t % 1800;
  const work = s < 1500;
  const left = work ? 1500 - s : 1800 - s;
  return {
    phase: work ? 'Work' : 'Break',
    time: clock(left),
    share: left / (work ? 1500 : 300),
  };
}`, test: 'return jsx({"do":[["x","[at(0), at(61), at(1500), at(1799), at(1800)].map((x) => [x.phase, x.time, Math.round(x.share * 1000) / 1000])"]]},["[[\\"Work\\", \\"25:00\\", 1], [\\"Work\\", \\"23:59\\", 0.959], [\\"Break\\", \\"05:00\\", 1], [\\"Break\\", \\"00:01\\", 0.003], [\\"Work\\", \\"25:00\\", 1]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#time` and `#phase` from `at(t)`, and the ring: `#arc` gets `strokeDashoffset = 100 - share * 100`. Write `tick()`: one second later, then show.', hi: '**Step 2.** `show()` likho: `#time` aur `#phase` `at(t)` se, aur ring: `#arc` ka `strokeDashoffset = 100 - share * 100`. `tick()` likho: ek second aage, phir show.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 10; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 999px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Pomodoro</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const s = t % 1800;
  const work = s < 1500;
  const left = work ? 1500 - s : 1800 - s;
  return {
    phase: work ? 'Work' : 'Break',
    time: clock(left),
    share: left / (work ? 1500 : 300),
  };
}

// Step 2: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const s = t % 1800;
  const work = s < 1500;
  const left = work ? 1500 - s : 1800 - s;
  return {
    phase: work ? 'Work' : 'Break',
    time: clock(left),
    share: left / (work ? 1500 : 300),
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();`, test: `return jsx({"do":[["x","[see('#time'), see('#phase')]"],["x","(() => { for (let i = 0; i < 61; i++) tick(); return [see('#time'), see('#phase'), Math.round(parseFloat(document.querySelector('#arc').style.strokeDashoffset))]; })()"]]},["[\\"25:00\\", \\"Work\\"]","[\\"23:59\\", \\"Work\\", 4]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#start` starts and pauses (`setInterval(tick, 1000)`), its text is `Pause` while the clock runs, otherwise `Start`. `#reset` stops and goes back to 0. There may never be two intervals at once.', hi: '**Step 3.** Button `#start` shuru aur pause kare (`setInterval(tick, 1000)`), chalte waqt text `Pause`, warna `Start`. `#reset` roke aur 0 par. Kabhi do intervals ek saath nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 10; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 999px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Pomodoro</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const s = t % 1800;
  const work = s < 1500;
  const left = work ? 1500 - s : 1800 - s;
  return {
    phase: work ? 'Work' : 'Break',
    time: clock(left),
    share: left / (work ? 1500 : 300),
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

// Step 3: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const s = t % 1800;
  const work = s < 1500;
  const left = work ? 1500 - s : 1800 - s;
  return {
    phase: work ? 'Work' : 'Break',
    time: clock(left),
    share: left / (work ? 1500 : 300),
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

const start = document.querySelector('#start');
function stop() {
  clearInterval(timer);
  timer = null;
  start.textContent = 'Start';
}
start.addEventListener('click', () => {
  if (timer) {
    stop();
    return;
  }
  timer = setInterval(tick, 1000);
  start.textContent = 'Pause';
});
document.querySelector('#reset').addEventListener('click', () => {
  stop();
  t = 0;
  show();
});`, test: `return jsx({"do":[["click","#start"],["see","#start"],["wait","1150"],["x","t"],["click","#start"],["x","[see('#start'), timer === null]"],["x","(() => { tick(); return true; })()"],["click","#reset"],["x","[t, see('#time'), see('#start')]"]]},["\\"Pause\\"","1","[\\"Start\\", true]","true","[0, \\"25:00\\", \\"Start\\"]"]);` } },
    { h: { en: 'Egg timer', hi: 'Egg timer' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `at(t)`: what does the clock show at second `t`? `{ phase, time, share }`: `Boiling` for 7 minutes, then `Ready!` with `00:00`. `time` with the given `clock`, `share` (0 to 1) is the part of the phase that is left.', hi: '**Step 1.** `at(t)` likho: second `t` par ghadi kya dikhati hai? `{ phase, time, share }`: 7 minute `Boiling`, phir `Ready!` aur `00:00`. `time` diye `clock` se, `share` (0 se 1) phase ka bacha hissa.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 16; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Egg timer</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

// Step 1: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 420 - t);
  return {
    phase: left ? 'Boiling' : 'Ready!',
    time: clock(left),
    share: left / 420,
  };
}`, test: 'return jsx({"do":[["x","[at(0), at(100), at(420), at(999)].map((x) => [x.phase, x.time, Math.round(x.share * 1000) / 1000])"]]},["[[\\"Boiling\\", \\"07:00\\", 1], [\\"Boiling\\", \\"05:20\\", 0.762], [\\"Ready!\\", \\"00:00\\", 0], [\\"Ready!\\", \\"00:00\\", 0]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#time` and `#phase` from `at(t)`, and the ring: `#arc` gets `strokeDashoffset = 100 - share * 100`. Write `tick()`: one second later, then show.', hi: '**Step 2.** `show()` likho: `#time` aur `#phase` `at(t)` se, aur ring: `#arc` ka `strokeDashoffset = 100 - share * 100`. `tick()` likho: ek second aage, phir show.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 16; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Egg timer</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 420 - t);
  return {
    phase: left ? 'Boiling' : 'Ready!',
    time: clock(left),
    share: left / 420,
  };
}

// Step 2: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 420 - t);
  return {
    phase: left ? 'Boiling' : 'Ready!',
    time: clock(left),
    share: left / 420,
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();`, test: `return jsx({"do":[["x","[see('#time'), see('#phase')]"],["x","(() => { for (let i = 0; i < 100; i++) tick(); return [see('#time'), see('#phase'), Math.round(parseFloat(document.querySelector('#arc').style.strokeDashoffset))]; })()"]]},["[\\"07:00\\", \\"Boiling\\"]","[\\"05:20\\", \\"Boiling\\", 24]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#start` starts and pauses (`setInterval(tick, 1000)`), its text is `Pause` while the clock runs, otherwise `Start`. `#reset` stops and goes back to 0. There may never be two intervals at once.', hi: '**Step 3.** Button `#start` shuru aur pause kare (`setInterval(tick, 1000)`), chalte waqt text `Pause`, warna `Start`. `#reset` roke aur 0 par. Kabhi do intervals ek saath nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 16; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Egg timer</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 420 - t);
  return {
    phase: left ? 'Boiling' : 'Ready!',
    time: clock(left),
    share: left / 420,
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

// Step 3: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 420 - t);
  return {
    phase: left ? 'Boiling' : 'Ready!',
    time: clock(left),
    share: left / 420,
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

const start = document.querySelector('#start');
function stop() {
  clearInterval(timer);
  timer = null;
  start.textContent = 'Start';
}
start.addEventListener('click', () => {
  if (timer) {
    stop();
    return;
  }
  timer = setInterval(tick, 1000);
  start.textContent = 'Pause';
});
document.querySelector('#reset').addEventListener('click', () => {
  stop();
  t = 0;
  show();
});`, test: `return jsx({"do":[["click","#start"],["see","#start"],["wait","1150"],["x","t"],["click","#start"],["x","[see('#start'), timer === null]"],["x","(() => { tick(); return true; })()"],["click","#reset"],["x","[t, see('#time'), see('#start')]"]]},["\\"Pause\\"","1","[\\"Start\\", true]","true","[0, \\"07:00\\", \\"Start\\"]"]);` } },
    { h: { en: 'Interval training', hi: 'Interval training' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** Write `at(t)`: what does the clock show at second `t`? `{ phase, time, share }`: 20 seconds `Go!`, 10 seconds `Rest`, 8 rounds, then `Done` with `00:00`; `phase` also shows the round: `Go! 1/8`. `time` with the given `clock`, `share` (0 to 1) is the part of the phase that is left.', hi: '**Step 1.** `at(t)` likho: second `t` par ghadi kya dikhati hai? `{ phase, time, share }`: 20 second `Go!`, 10 second `Rest`, 8 rounds, phir `Done` aur `00:00`; `phase` mein round bhi: `Go! 1/8`. `time` diye `clock` se, `share` (0 se 1) phase ka bacha hissa.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 5; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 4px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Interval training</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

// Step 1: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const round = Math.floor(t / 30) + 1;
  if (round > 8) return { phase: 'Done', time: '00:00', share: 0 };
  const s = t % 30;
  const left = s < 20 ? 20 - s : 30 - s;
  return {
    phase: \`\${s < 20 ? 'Go!' : 'Rest'} \${round}/8\`,
    time: clock(left),
    share: left / (s < 20 ? 20 : 10),
  };
}`, test: 'return jsx({"do":[["x","[at(0), at(19), at(20), at(31), at(239), at(240)].map((x) => [x.phase, x.time, Math.round(x.share * 1000) / 1000])"]]},["[[\\"Go! 1/8\\", \\"00:20\\", 1], [\\"Go! 1/8\\", \\"00:01\\", 0.05], [\\"Rest 1/8\\", \\"00:10\\", 1], [\\"Go! 2/8\\", \\"00:19\\", 0.95], [\\"Rest 8/8\\", \\"00:01\\", 0.1], [\\"Done\\", \\"00:00\\", 0]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#time` and `#phase` from `at(t)`, and the ring: `#arc` gets `strokeDashoffset = 100 - share * 100`. Write `tick()`: one second later, then show.', hi: '**Step 2.** `show()` likho: `#time` aur `#phase` `at(t)` se, aur ring: `#arc` ka `strokeDashoffset = 100 - share * 100`. `tick()` likho: ek second aage, phir show.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 5; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 4px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Interval training</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const round = Math.floor(t / 30) + 1;
  if (round > 8) return { phase: 'Done', time: '00:00', share: 0 };
  const s = t % 30;
  const left = s < 20 ? 20 - s : 30 - s;
  return {
    phase: \`\${s < 20 ? 'Go!' : 'Rest'} \${round}/8\`,
    time: clock(left),
    share: left / (s < 20 ? 20 : 10),
  };
}

// Step 2: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const round = Math.floor(t / 30) + 1;
  if (round > 8) return { phase: 'Done', time: '00:00', share: 0 };
  const s = t % 30;
  const left = s < 20 ? 20 - s : 30 - s;
  return {
    phase: \`\${s < 20 ? 'Go!' : 'Rest'} \${round}/8\`,
    time: clock(left),
    share: left / (s < 20 ? 20 : 10),
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();`, test: `return jsx({"do":[["x","[see('#time'), see('#phase')]"],["x","(() => { for (let i = 0; i < 19; i++) tick(); return [see('#time'), see('#phase'), Math.round(parseFloat(document.querySelector('#arc').style.strokeDashoffset))]; })()"]]},["[\\"00:20\\", \\"Go! 1/8\\"]","[\\"00:01\\", \\"Go! 1/8\\", 95]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#start` starts and pauses (`setInterval(tick, 1000)`), its text is `Pause` while the clock runs, otherwise `Start`. `#reset` stops and goes back to 0. There may never be two intervals at once.', hi: '**Step 3.** Button `#start` shuru aur pause kare (`setInterval(tick, 1000)`), chalte waqt text `Pause`, warna `Start`. `#reset` roke aur 0 par. Kabhi do intervals ek saath nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 5; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 4px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Interval training</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const round = Math.floor(t / 30) + 1;
  if (round > 8) return { phase: 'Done', time: '00:00', share: 0 };
  const s = t % 30;
  const left = s < 20 ? 20 - s : 30 - s;
  return {
    phase: \`\${s < 20 ? 'Go!' : 'Rest'} \${round}/8\`,
    time: clock(left),
    share: left / (s < 20 ? 20 : 10),
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

// Step 3: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const round = Math.floor(t / 30) + 1;
  if (round > 8) return { phase: 'Done', time: '00:00', share: 0 };
  const s = t % 30;
  const left = s < 20 ? 20 - s : 30 - s;
  return {
    phase: \`\${s < 20 ? 'Go!' : 'Rest'} \${round}/8\`,
    time: clock(left),
    share: left / (s < 20 ? 20 : 10),
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

const start = document.querySelector('#start');
function stop() {
  clearInterval(timer);
  timer = null;
  start.textContent = 'Start';
}
start.addEventListener('click', () => {
  if (timer) {
    stop();
    return;
  }
  timer = setInterval(tick, 1000);
  start.textContent = 'Pause';
});
document.querySelector('#reset').addEventListener('click', () => {
  stop();
  t = 0;
  show();
});`, test: `return jsx({"do":[["click","#start"],["see","#start"],["wait","1150"],["x","t"],["click","#start"],["x","[see('#start'), timer === null]"],["x","(() => { tick(); return true; })()"],["click","#reset"],["x","[t, see('#time'), see('#start')]"]]},["\\"Pause\\"","1","[\\"Start\\", true]","true","[0, \\"00:20\\", \\"Start\\"]"]);` } },
    { h: { en: 'Breathing guide', hi: 'Saans guide' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `at(t)`: what does the clock show at second `t`? `{ phase, time, share }`: one round: 4 s `Breathe in`, 4 s `Hold`, 6 s `Breathe out`; `time` counts the seconds of the phase from 1 up, as `00:01`. `time` with the given `clock`, `share` (0 to 1) is the part of the phase that is over.', hi: '**Step 1.** `at(t)` likho: second `t` par ghadi kya dikhati hai? `{ phase, time, share }`: ek round: 4 s `Breathe in`, 4 s `Hold`, 6 s `Breathe out`; `time` phase ke seconds 1 se, `00:01`. `time` diye `clock` se, `share` (0 se 1) phase ka beeta hissa.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 10; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 999px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Breathing guide</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

// Step 1: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const s = t % 14;
  const [phase, from, length] =
    s < 4
      ? ['Breathe in', 0, 4]
      : s < 8
        ? ['Hold', 4, 4]
        : ['Breathe out', 8, 6];
  return {
    phase,
    time: clock(s - from + 1),
    share: (s - from + 1) / length,
  };
}`, test: 'return jsx({"do":[["x","[at(0), at(3), at(4), at(8), at(13), at(14)].map((x) => [x.phase, x.time, Math.round(x.share * 1000) / 1000])"]]},["[[\\"Breathe in\\", \\"00:01\\", 0.25], [\\"Breathe in\\", \\"00:04\\", 1], [\\"Hold\\", \\"00:01\\", 0.25], [\\"Breathe out\\", \\"00:01\\", 0.167], [\\"Breathe out\\", \\"00:06\\", 1], [\\"Breathe in\\", \\"00:01\\", 0.25]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#time` and `#phase` from `at(t)`, and the ring: `#arc` gets `strokeDashoffset = 100 - share * 100`. Write `tick()`: one second later, then show.', hi: '**Step 2.** `show()` likho: `#time` aur `#phase` `at(t)` se, aur ring: `#arc` ka `strokeDashoffset = 100 - share * 100`. `tick()` likho: ek second aage, phir show.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 10; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 999px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Breathing guide</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const s = t % 14;
  const [phase, from, length] =
    s < 4
      ? ['Breathe in', 0, 4]
      : s < 8
        ? ['Hold', 4, 4]
        : ['Breathe out', 8, 6];
  return {
    phase,
    time: clock(s - from + 1),
    share: (s - from + 1) / length,
  };
}

// Step 2: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const s = t % 14;
  const [phase, from, length] =
    s < 4
      ? ['Breathe in', 0, 4]
      : s < 8
        ? ['Hold', 4, 4]
        : ['Breathe out', 8, 6];
  return {
    phase,
    time: clock(s - from + 1),
    share: (s - from + 1) / length,
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();`, test: `return jsx({"do":[["x","[see('#time'), see('#phase')]"],["x","(() => { for (let i = 0; i < 3; i++) tick(); return [see('#time'), see('#phase'), Math.round(parseFloat(document.querySelector('#arc').style.strokeDashoffset))]; })()"]]},["[\\"00:01\\", \\"Breathe in\\"]","[\\"00:04\\", \\"Breathe in\\", 0]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#start` starts and pauses (`setInterval(tick, 1000)`), its text is `Pause` while the clock runs, otherwise `Start`. `#reset` stops and goes back to 0. There may never be two intervals at once.', hi: '**Step 3.** Button `#start` shuru aur pause kare (`setInterval(tick, 1000)`), chalte waqt text `Pause`, warna `Start`. `#reset` roke aur 0 par. Kabhi do intervals ek saath nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 10; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 999px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Breathing guide</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const s = t % 14;
  const [phase, from, length] =
    s < 4
      ? ['Breathe in', 0, 4]
      : s < 8
        ? ['Hold', 4, 4]
        : ['Breathe out', 8, 6];
  return {
    phase,
    time: clock(s - from + 1),
    share: (s - from + 1) / length,
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

// Step 3: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const s = t % 14;
  const [phase, from, length] =
    s < 4
      ? ['Breathe in', 0, 4]
      : s < 8
        ? ['Hold', 4, 4]
        : ['Breathe out', 8, 6];
  return {
    phase,
    time: clock(s - from + 1),
    share: (s - from + 1) / length,
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

const start = document.querySelector('#start');
function stop() {
  clearInterval(timer);
  timer = null;
  start.textContent = 'Start';
}
start.addEventListener('click', () => {
  if (timer) {
    stop();
    return;
  }
  timer = setInterval(tick, 1000);
  start.textContent = 'Pause';
});
document.querySelector('#reset').addEventListener('click', () => {
  stop();
  t = 0;
  show();
});`, test: `return jsx({"do":[["click","#start"],["see","#start"],["wait","1150"],["x","t"],["click","#start"],["x","[see('#start'), timer === null]"],["x","(() => { tick(); return true; })()"],["click","#reset"],["x","[t, see('#time'), see('#start')]"]]},["\\"Pause\\"","1","[\\"Start\\", true]","true","[0, \\"00:01\\", \\"Start\\"]"]);` } },
    { h: { en: 'Stopwatch', hi: 'Stopwatch' } },
    { result: 14 },
    { exercise: { task: { en: '**Step 1.** Write `at(t)`: what does the clock show at second `t`? `{ phase, time, share }`: `time` counts up; `phase` is `Lap 1` for the first 60 seconds, then `Lap 2` …; `share` is the part of the current minute. `time` with the given `clock`.', hi: '**Step 1.** `at(t)` likho: second `t` par ghadi kya dikhati hai? `{ phase, time, share }`: `time` upar ginta; `phase` pehle 60 second `Lap 1`, phir `Lap 2` …; `share` is minute ka hissa. `time` diye `clock` se.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 16; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Stopwatch</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

// Step 1: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  return {
    phase: \`Lap \${Math.floor(t / 60) + 1}\`,
    time: clock(t),
    share: (t % 60) / 60,
  };
}`, test: 'return jsx({"do":[["x","[at(0), at(59), at(60), at(135)].map((x) => [x.phase, x.time, Math.round(x.share * 1000) / 1000])"]]},["[[\\"Lap 1\\", \\"00:00\\", 0], [\\"Lap 1\\", \\"00:59\\", 0.983], [\\"Lap 2\\", \\"01:00\\", 0], [\\"Lap 3\\", \\"02:15\\", 0.25]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#time` and `#phase` from `at(t)`, and the ring: `#arc` gets `strokeDashoffset = 100 - share * 100`. Write `tick()`: one second later, then show.', hi: '**Step 2.** `show()` likho: `#time` aur `#phase` `at(t)` se, aur ring: `#arc` ka `strokeDashoffset = 100 - share * 100`. `tick()` likho: ek second aage, phir show.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 16; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Stopwatch</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  return {
    phase: \`Lap \${Math.floor(t / 60) + 1}\`,
    time: clock(t),
    share: (t % 60) / 60,
  };
}

// Step 2: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  return {
    phase: \`Lap \${Math.floor(t / 60) + 1}\`,
    time: clock(t),
    share: (t % 60) / 60,
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();`, test: `return jsx({"do":[["x","[see('#time'), see('#phase')]"],["x","(() => { for (let i = 0; i < 59; i++) tick(); return [see('#time'), see('#phase'), Math.round(parseFloat(document.querySelector('#arc').style.strokeDashoffset))]; })()"]]},["[\\"00:00\\", \\"Lap 1\\"]","[\\"00:59\\", \\"Lap 1\\", 2]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#start` starts and pauses (`setInterval(tick, 1000)`), its text is `Pause` while the clock runs, otherwise `Start`. `#reset` stops and goes back to 0. There may never be two intervals at once.', hi: '**Step 3.** Button `#start` shuru aur pause kare (`setInterval(tick, 1000)`), chalte waqt text `Pause`, warna `Start`. `#reset` roke aur 0 par. Kabhi do intervals ek saath nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 16; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Stopwatch</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  return {
    phase: \`Lap \${Math.floor(t / 60) + 1}\`,
    time: clock(t),
    share: (t % 60) / 60,
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

// Step 3: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  return {
    phase: \`Lap \${Math.floor(t / 60) + 1}\`,
    time: clock(t),
    share: (t % 60) / 60,
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

const start = document.querySelector('#start');
function stop() {
  clearInterval(timer);
  timer = null;
  start.textContent = 'Start';
}
start.addEventListener('click', () => {
  if (timer) {
    stop();
    return;
  }
  timer = setInterval(tick, 1000);
  start.textContent = 'Pause';
});
document.querySelector('#reset').addEventListener('click', () => {
  stop();
  t = 0;
  show();
});`, test: `return jsx({"do":[["click","#start"],["see","#start"],["wait","1150"],["x","t"],["click","#start"],["x","[see('#start'), timer === null]"],["x","(() => { tick(); return true; })()"],["click","#reset"],["x","[t, see('#time'), see('#start')]"]]},["\\"Pause\\"","1","[\\"Start\\", true]","true","[0, \\"00:00\\", \\"Start\\"]"]);` } },
    { h: { en: 'Exam clock', hi: 'Exam clock' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `at(t)`: what does the clock show at second `t`? `{ phase, time, share }`: an exam of 3 hours in minutes and seconds (`180:00`); `phase` is `Plenty of time`, in the last 30 minutes `Hurry`, in the last 5 `Check everything`, at the end `Pens down`. `time` with the given `clock`, `share` (0 to 1) is the part of the phase that is left.', hi: '**Step 1.** `at(t)` likho: second `t` par ghadi kya dikhati hai? `{ phase, time, share }`: 3 ghante ka exam minutes aur seconds mein (`180:00`); `phase` `Plenty of time`, aakhri 30 minute `Hurry`, aakhri 5 `Check everything`, ant mein `Pens down`. `time` diye `clock` se, `share` (0 se 1) phase ka bacha hissa.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 5; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 4px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Exam clock</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

// Step 1: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 10800 - t);
  const phase = !left
    ? 'Pens down'
    : left <= 300
      ? 'Check everything'
      : left <= 1800
        ? 'Hurry'
        : 'Plenty of time';
  return { phase, time: clock(left), share: left / 10800 };
}`, test: 'return jsx({"do":[["x","[at(0), at(9000), at(10500), at(10800)].map((x) => [x.phase, x.time, Math.round(x.share * 1000) / 1000])"]]},["[[\\"Plenty of time\\", \\"180:00\\", 1], [\\"Hurry\\", \\"30:00\\", 0.167], [\\"Check everything\\", \\"05:00\\", 0.028], [\\"Pens down\\", \\"00:00\\", 0]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#time` and `#phase` from `at(t)`, and the ring: `#arc` gets `strokeDashoffset = 100 - share * 100`. Write `tick()`: one second later, then show.', hi: '**Step 2.** `show()` likho: `#time` aur `#phase` `at(t)` se, aur ring: `#arc` ka `strokeDashoffset = 100 - share * 100`. `tick()` likho: ek second aage, phir show.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 5; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 4px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Exam clock</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 10800 - t);
  const phase = !left
    ? 'Pens down'
    : left <= 300
      ? 'Check everything'
      : left <= 1800
        ? 'Hurry'
        : 'Plenty of time';
  return { phase, time: clock(left), share: left / 10800 };
}

// Step 2: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 10800 - t);
  const phase = !left
    ? 'Pens down'
    : left <= 300
      ? 'Check everything'
      : left <= 1800
        ? 'Hurry'
        : 'Plenty of time';
  return { phase, time: clock(left), share: left / 10800 };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();`, test: `return jsx({"do":[["x","[see('#time'), see('#phase')]"],["x","(() => { for (let i = 0; i < 9000; i++) tick(); return [see('#time'), see('#phase'), Math.round(parseFloat(document.querySelector('#arc').style.strokeDashoffset))]; })()"]]},["[\\"180:00\\", \\"Plenty of time\\"]","[\\"30:00\\", \\"Hurry\\", 83]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#start` starts and pauses (`setInterval(tick, 1000)`), its text is `Pause` while the clock runs, otherwise `Start`. `#reset` stops and goes back to 0. There may never be two intervals at once.', hi: '**Step 3.** Button `#start` shuru aur pause kare (`setInterval(tick, 1000)`), chalte waqt text `Pause`, warna `Start`. `#reset` roke aur 0 par. Kabhi do intervals ek saath nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 5; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 4px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Exam clock</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 10800 - t);
  const phase = !left
    ? 'Pens down'
    : left <= 300
      ? 'Check everything'
      : left <= 1800
        ? 'Hurry'
        : 'Plenty of time';
  return { phase, time: clock(left), share: left / 10800 };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

// Step 3: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 10800 - t);
  const phase = !left
    ? 'Pens down'
    : left <= 300
      ? 'Check everything'
      : left <= 1800
        ? 'Hurry'
        : 'Plenty of time';
  return { phase, time: clock(left), share: left / 10800 };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

const start = document.querySelector('#start');
function stop() {
  clearInterval(timer);
  timer = null;
  start.textContent = 'Start';
}
start.addEventListener('click', () => {
  if (timer) {
    stop();
    return;
  }
  timer = setInterval(tick, 1000);
  start.textContent = 'Pause';
});
document.querySelector('#reset').addEventListener('click', () => {
  stop();
  t = 0;
  show();
});`, test: `return jsx({"do":[["click","#start"],["see","#start"],["wait","1150"],["x","t"],["click","#start"],["x","[see('#start'), timer === null]"],["x","(() => { tick(); return true; })()"],["click","#reset"],["x","[t, see('#time'), see('#start')]"]]},["\\"Pause\\"","1","[\\"Start\\", true]","true","[0, \\"180:00\\", \\"Start\\"]"]);` } },
    { h: { en: 'Speaking timer', hi: 'Speech timer' } },
    { result: 20 },
    { exercise: { task: { en: '**Step 1.** Write `at(t)`: what does the clock show at second `t`? `{ phase, time, share }`: a talk of 5 minutes: `Green` up to 4:00, `Yellow` up to 5:00, then `Red`; `time` counts up. `time` with the given `clock`, `share` (0 to 1) is the part of the phase that is over.', hi: '**Step 1.** `at(t)` likho: second `t` par ghadi kya dikhati hai? `{ phase, time, share }`: 5 minute ka talk: 4:00 tak `Green`, 5:00 tak `Yellow`, phir `Red`; `time` upar ginta. `time` diye `clock` se, `share` (0 se 1) phase ka beeta hissa.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 10; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 999px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Speaking timer</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

// Step 1: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  return {
    phase: t < 240 ? 'Green' : t < 300 ? 'Yellow' : 'Red',
    time: clock(t),
    share: Math.min(1, t / 300),
  };
}`, test: 'return jsx({"do":[["x","[at(0), at(240), at(299), at(300), at(400)].map((x) => [x.phase, x.time, Math.round(x.share * 1000) / 1000])"]]},["[[\\"Green\\", \\"00:00\\", 0], [\\"Yellow\\", \\"04:00\\", 0.8], [\\"Yellow\\", \\"04:59\\", 0.997], [\\"Red\\", \\"05:00\\", 1], [\\"Red\\", \\"06:40\\", 1]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#time` and `#phase` from `at(t)`, and the ring: `#arc` gets `strokeDashoffset = 100 - share * 100`. Write `tick()`: one second later, then show.', hi: '**Step 2.** `show()` likho: `#time` aur `#phase` `at(t)` se, aur ring: `#arc` ka `strokeDashoffset = 100 - share * 100`. `tick()` likho: ek second aage, phir show.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 10; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 999px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Speaking timer</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  return {
    phase: t < 240 ? 'Green' : t < 300 ? 'Yellow' : 'Red',
    time: clock(t),
    share: Math.min(1, t / 300),
  };
}

// Step 2: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  return {
    phase: t < 240 ? 'Green' : t < 300 ? 'Yellow' : 'Red',
    time: clock(t),
    share: Math.min(1, t / 300),
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();`, test: `return jsx({"do":[["x","[see('#time'), see('#phase')]"],["x","(() => { for (let i = 0; i < 240; i++) tick(); return [see('#time'), see('#phase'), Math.round(parseFloat(document.querySelector('#arc').style.strokeDashoffset))]; })()"]]},["[\\"00:00\\", \\"Green\\"]","[\\"04:00\\", \\"Yellow\\", 20]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#start` starts and pauses (`setInterval(tick, 1000)`), its text is `Pause` while the clock runs, otherwise `Start`. `#reset` stops and goes back to 0. There may never be two intervals at once.', hi: '**Step 3.** Button `#start` shuru aur pause kare (`setInterval(tick, 1000)`), chalte waqt text `Pause`, warna `Start`. `#reset` roke aur 0 par. Kabhi do intervals ek saath nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 10; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 999px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Speaking timer</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  return {
    phase: t < 240 ? 'Green' : t < 300 ? 'Yellow' : 'Red',
    time: clock(t),
    share: Math.min(1, t / 300),
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

// Step 3: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  return {
    phase: t < 240 ? 'Green' : t < 300 ? 'Yellow' : 'Red',
    time: clock(t),
    share: Math.min(1, t / 300),
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

const start = document.querySelector('#start');
function stop() {
  clearInterval(timer);
  timer = null;
  start.textContent = 'Start';
}
start.addEventListener('click', () => {
  if (timer) {
    stop();
    return;
  }
  timer = setInterval(tick, 1000);
  start.textContent = 'Pause';
});
document.querySelector('#reset').addEventListener('click', () => {
  stop();
  t = 0;
  show();
});`, test: `return jsx({"do":[["click","#start"],["see","#start"],["wait","1150"],["x","t"],["click","#start"],["x","[see('#start'), timer === null]"],["x","(() => { tick(); return true; })()"],["click","#reset"],["x","[t, see('#time'), see('#start')]"]]},["\\"Pause\\"","1","[\\"Start\\", true]","true","[0, \\"00:00\\", \\"Start\\"]"]);` } },
    { h: { en: 'Eye break', hi: 'Aankhon ka break' } },
    { result: 23 },
    { exercise: { task: { en: '**Step 1.** Write `at(t)`: what does the clock show at second `t`? `{ phase, time, share }`: 20 minutes `Screen time`, then 20 seconds `Look far away`, again and again; counts down. `time` with the given `clock`, `share` (0 to 1) is the part of the phase that is left.', hi: '**Step 1.** `at(t)` likho: second `t` par ghadi kya dikhati hai? `{ phase, time, share }`: 20 minute `Screen time`, phir 20 second `Look far away`, baar baar; ulta ginta. `time` diye `clock` se, `share` (0 se 1) phase ka bacha hissa.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 16; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Eye break</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

// Step 1: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const s = t % 1220;
  const screen = s < 1200;
  const left = screen ? 1200 - s : 1220 - s;
  return {
    phase: screen ? 'Screen time' : 'Look far away',
    time: clock(left),
    share: left / (screen ? 1200 : 20),
  };
}`, test: 'return jsx({"do":[["x","[at(0), at(1199), at(1200), at(1220)].map((x) => [x.phase, x.time, Math.round(x.share * 1000) / 1000])"]]},["[[\\"Screen time\\", \\"20:00\\", 1], [\\"Screen time\\", \\"00:01\\", 0.001], [\\"Look far away\\", \\"00:20\\", 1], [\\"Screen time\\", \\"20:00\\", 1]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#time` and `#phase` from `at(t)`, and the ring: `#arc` gets `strokeDashoffset = 100 - share * 100`. Write `tick()`: one second later, then show.', hi: '**Step 2.** `show()` likho: `#time` aur `#phase` `at(t)` se, aur ring: `#arc` ka `strokeDashoffset = 100 - share * 100`. `tick()` likho: ek second aage, phir show.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 16; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Eye break</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const s = t % 1220;
  const screen = s < 1200;
  const left = screen ? 1200 - s : 1220 - s;
  return {
    phase: screen ? 'Screen time' : 'Look far away',
    time: clock(left),
    share: left / (screen ? 1200 : 20),
  };
}

// Step 2: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const s = t % 1220;
  const screen = s < 1200;
  const left = screen ? 1200 - s : 1220 - s;
  return {
    phase: screen ? 'Screen time' : 'Look far away',
    time: clock(left),
    share: left / (screen ? 1200 : 20),
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();`, test: `return jsx({"do":[["x","[see('#time'), see('#phase')]"],["x","(() => { for (let i = 0; i < 1199; i++) tick(); return [see('#time'), see('#phase'), Math.round(parseFloat(document.querySelector('#arc').style.strokeDashoffset))]; })()"]]},["[\\"20:00\\", \\"Screen time\\"]","[\\"00:01\\", \\"Screen time\\", 100]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#start` starts and pauses (`setInterval(tick, 1000)`), its text is `Pause` while the clock runs, otherwise `Start`. `#reset` stops and goes back to 0. There may never be two intervals at once.', hi: '**Step 3.** Button `#start` shuru aur pause kare (`setInterval(tick, 1000)`), chalte waqt text `Pause`, warna `Start`. `#reset` roke aur 0 par. Kabhi do intervals ek saath nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 16; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Eye break</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const s = t % 1220;
  const screen = s < 1200;
  const left = screen ? 1200 - s : 1220 - s;
  return {
    phase: screen ? 'Screen time' : 'Look far away',
    time: clock(left),
    share: left / (screen ? 1200 : 20),
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

// Step 3: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const s = t % 1220;
  const screen = s < 1200;
  const left = screen ? 1200 - s : 1220 - s;
  return {
    phase: screen ? 'Screen time' : 'Look far away',
    time: clock(left),
    share: left / (screen ? 1200 : 20),
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

const start = document.querySelector('#start');
function stop() {
  clearInterval(timer);
  timer = null;
  start.textContent = 'Start';
}
start.addEventListener('click', () => {
  if (timer) {
    stop();
    return;
  }
  timer = setInterval(tick, 1000);
  start.textContent = 'Pause';
});
document.querySelector('#reset').addEventListener('click', () => {
  stop();
  t = 0;
  show();
});`, test: `return jsx({"do":[["click","#start"],["see","#start"],["wait","1150"],["x","t"],["click","#start"],["x","[see('#start'), timer === null]"],["x","(() => { tick(); return true; })()"],["click","#reset"],["x","[t, see('#time'), see('#start')]"]]},["\\"Pause\\"","1","[\\"Start\\", true]","true","[0, \\"20:00\\", \\"Start\\"]"]);` } },
    { h: { en: 'Tooth brushing', hi: 'Brush timer' } },
    { result: 26 },
    { exercise: { task: { en: '**Step 1.** Write `at(t)`: what does the clock show at second `t`? `{ phase, time, share }`: 2 minutes in four parts of 30 seconds: `Top left`, `Top right`, `Bottom right`, `Bottom left`, then `Smile!`; counts down the part. `time` with the given `clock`, `share` (0 to 1) is the part of the phase that is left.', hi: '**Step 1.** `at(t)` likho: second `t` par ghadi kya dikhati hai? `{ phase, time, share }`: 2 minute, 30 second ke chaar hisse: `Top left`, `Top right`, `Bottom right`, `Bottom left`, phir `Smile!`; hissa ulta ginta. `time` diye `clock` se, `share` (0 se 1) phase ka bacha hissa.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 5; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 4px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Tooth brushing</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

// Step 1: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const part = ['Top left', 'Top right', 'Bottom right', 'Bottom left'][
    Math.floor(t / 30)
  ];
  if (!part) return { phase: 'Smile!', time: '00:00', share: 0 };
  const left = 30 - (t % 30);
  return { phase: part, time: clock(left), share: left / 30 };
}`, test: 'return jsx({"do":[["x","[at(0), at(29), at(30), at(90), at(120)].map((x) => [x.phase, x.time, Math.round(x.share * 1000) / 1000])"]]},["[[\\"Top left\\", \\"00:30\\", 1], [\\"Top left\\", \\"00:01\\", 0.033], [\\"Top right\\", \\"00:30\\", 1], [\\"Bottom left\\", \\"00:30\\", 1], [\\"Smile!\\", \\"00:00\\", 0]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#time` and `#phase` from `at(t)`, and the ring: `#arc` gets `strokeDashoffset = 100 - share * 100`. Write `tick()`: one second later, then show.', hi: '**Step 2.** `show()` likho: `#time` aur `#phase` `at(t)` se, aur ring: `#arc` ka `strokeDashoffset = 100 - share * 100`. `tick()` likho: ek second aage, phir show.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 5; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 4px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Tooth brushing</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const part = ['Top left', 'Top right', 'Bottom right', 'Bottom left'][
    Math.floor(t / 30)
  ];
  if (!part) return { phase: 'Smile!', time: '00:00', share: 0 };
  const left = 30 - (t % 30);
  return { phase: part, time: clock(left), share: left / 30 };
}

// Step 2: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const part = ['Top left', 'Top right', 'Bottom right', 'Bottom left'][
    Math.floor(t / 30)
  ];
  if (!part) return { phase: 'Smile!', time: '00:00', share: 0 };
  const left = 30 - (t % 30);
  return { phase: part, time: clock(left), share: left / 30 };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();`, test: `return jsx({"do":[["x","[see('#time'), see('#phase')]"],["x","(() => { for (let i = 0; i < 29; i++) tick(); return [see('#time'), see('#phase'), Math.round(parseFloat(document.querySelector('#arc').style.strokeDashoffset))]; })()"]]},["[\\"00:30\\", \\"Top left\\"]","[\\"00:01\\", \\"Top left\\", 97]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#start` starts and pauses (`setInterval(tick, 1000)`), its text is `Pause` while the clock runs, otherwise `Start`. `#reset` stops and goes back to 0. There may never be two intervals at once.', hi: '**Step 3.** Button `#start` shuru aur pause kare (`setInterval(tick, 1000)`), chalte waqt text `Pause`, warna `Start`. `#reset` roke aur 0 par. Kabhi do intervals ek saath nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 5; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 4px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Tooth brushing</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const part = ['Top left', 'Top right', 'Bottom right', 'Bottom left'][
    Math.floor(t / 30)
  ];
  if (!part) return { phase: 'Smile!', time: '00:00', share: 0 };
  const left = 30 - (t % 30);
  return { phase: part, time: clock(left), share: left / 30 };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

// Step 3: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const part = ['Top left', 'Top right', 'Bottom right', 'Bottom left'][
    Math.floor(t / 30)
  ];
  if (!part) return { phase: 'Smile!', time: '00:00', share: 0 };
  const left = 30 - (t % 30);
  return { phase: part, time: clock(left), share: left / 30 };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

const start = document.querySelector('#start');
function stop() {
  clearInterval(timer);
  timer = null;
  start.textContent = 'Start';
}
start.addEventListener('click', () => {
  if (timer) {
    stop();
    return;
  }
  timer = setInterval(tick, 1000);
  start.textContent = 'Pause';
});
document.querySelector('#reset').addEventListener('click', () => {
  stop();
  t = 0;
  show();
});`, test: `return jsx({"do":[["click","#start"],["see","#start"],["wait","1150"],["x","t"],["click","#start"],["x","[see('#start'), timer === null]"],["x","(() => { tick(); return true; })()"],["click","#reset"],["x","[t, see('#time'), see('#start')]"]]},["\\"Pause\\"","1","[\\"Start\\", true]","true","[0, \\"00:30\\", \\"Start\\"]"]);` } },
    { h: { en: 'Parking meter', hi: 'Parking meter' } },
    { result: 29 },
    { exercise: { task: { en: '**Step 1.** Write `at(t)`: what does the clock show at second `t`? `{ phase, time, share }`: paid for 1 hour: `Parked`, in the last 10 minutes `Come back`, afterwards `Fine: ₹50` and 50 more for each further started 15 minutes; counts down to `00:00`. `time` with the given `clock`, `share` (0 to 1) is the part of the phase that is left.', hi: '**Step 1.** `at(t)` likho: second `t` par ghadi kya dikhati hai? `{ phase, time, share }`: 1 ghante ka paid: `Parked`, aakhri 10 minute `Come back`, phir `Fine: ₹50` aur har agle shuru 15 minute par 50 zyada; `00:00` tak ulta. `time` diye `clock` se, `share` (0 se 1) phase ka bacha hissa.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 10; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 999px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Parking meter</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

// Step 1: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 3600 - t);
  const phase =
    left > 600
      ? 'Parked'
      : left
        ? 'Come back'
        : \`Fine: ₹\${50 * (Math.floor((t - 3600) / 900) + 1)}\`;
  return { phase, time: clock(left), share: left / 3600 };
}`, test: 'return jsx({"do":[["x","[at(0), at(3000), at(3600), at(4500), at(5400)].map((x) => [x.phase, x.time, Math.round(x.share * 1000) / 1000])"]]},["[[\\"Parked\\", \\"60:00\\", 1], [\\"Come back\\", \\"10:00\\", 0.167], [\\"Fine: ₹50\\", \\"00:00\\", 0], [\\"Fine: ₹100\\", \\"00:00\\", 0], [\\"Fine: ₹150\\", \\"00:00\\", 0]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#time` and `#phase` from `at(t)`, and the ring: `#arc` gets `strokeDashoffset = 100 - share * 100`. Write `tick()`: one second later, then show.', hi: '**Step 2.** `show()` likho: `#time` aur `#phase` `at(t)` se, aur ring: `#arc` ka `strokeDashoffset = 100 - share * 100`. `tick()` likho: ek second aage, phir show.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 10; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 999px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Parking meter</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 3600 - t);
  const phase =
    left > 600
      ? 'Parked'
      : left
        ? 'Come back'
        : \`Fine: ₹\${50 * (Math.floor((t - 3600) / 900) + 1)}\`;
  return { phase, time: clock(left), share: left / 3600 };
}

// Step 2: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 3600 - t);
  const phase =
    left > 600
      ? 'Parked'
      : left
        ? 'Come back'
        : \`Fine: ₹\${50 * (Math.floor((t - 3600) / 900) + 1)}\`;
  return { phase, time: clock(left), share: left / 3600 };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();`, test: `return jsx({"do":[["x","[see('#time'), see('#phase')]"],["x","(() => { for (let i = 0; i < 3000; i++) tick(); return [see('#time'), see('#phase'), Math.round(parseFloat(document.querySelector('#arc').style.strokeDashoffset))]; })()"]]},["[\\"60:00\\", \\"Parked\\"]","[\\"10:00\\", \\"Come back\\", 83]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#start` starts and pauses (`setInterval(tick, 1000)`), its text is `Pause` while the clock runs, otherwise `Start`. `#reset` stops and goes back to 0. There may never be two intervals at once.', hi: '**Step 3.** Button `#start` shuru aur pause kare (`setInterval(tick, 1000)`), chalte waqt text `Pause`, warna `Start`. `#reset` roke aur 0 par. Kabhi do intervals ek saath nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 10; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 999px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Parking meter</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 3600 - t);
  const phase =
    left > 600
      ? 'Parked'
      : left
        ? 'Come back'
        : \`Fine: ₹\${50 * (Math.floor((t - 3600) / 900) + 1)}\`;
  return { phase, time: clock(left), share: left / 3600 };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

// Step 3: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 3600 - t);
  const phase =
    left > 600
      ? 'Parked'
      : left
        ? 'Come back'
        : \`Fine: ₹\${50 * (Math.floor((t - 3600) / 900) + 1)}\`;
  return { phase, time: clock(left), share: left / 3600 };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

const start = document.querySelector('#start');
function stop() {
  clearInterval(timer);
  timer = null;
  start.textContent = 'Start';
}
start.addEventListener('click', () => {
  if (timer) {
    stop();
    return;
  }
  timer = setInterval(tick, 1000);
  start.textContent = 'Pause';
});
document.querySelector('#reset').addEventListener('click', () => {
  stop();
  t = 0;
  show();
});`, test: `return jsx({"do":[["click","#start"],["see","#start"],["wait","1150"],["x","t"],["click","#start"],["x","[see('#start'), timer === null]"],["x","(() => { tick(); return true; })()"],["click","#reset"],["x","[t, see('#time'), see('#start')]"]]},["\\"Pause\\"","1","[\\"Start\\", true]","true","[0, \\"60:00\\", \\"Start\\"]"]);` } },
    { h: { en: 'Tea timer', hi: 'Chai timer' } },
    { result: 32 },
    { exercise: { task: { en: '**Step 1.** Write `at(t)`: what does the clock show at second `t`? `{ phase, time, share }`: the first 3 minutes `Steeping`, up to 4 minutes `Perfect`, later `Too strong`; counts up. `time` with the given `clock`, `share` (0 to 1) is the part of the phase that is over.', hi: '**Step 1.** `at(t)` likho: second `t` par ghadi kya dikhati hai? `{ phase, time, share }`: pehle 3 minute `Steeping`, 4 minute tak `Perfect`, baad mein `Too strong`; upar ginta. `time` diye `clock` se, `share` (0 se 1) phase ka beeta hissa.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 16; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Tea timer</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

// Step 1: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  return {
    phase: t < 180 ? 'Steeping' : t <= 240 ? 'Perfect' : 'Too strong',
    time: clock(t),
    share: Math.min(1, t / 240),
  };
}`, test: 'return jsx({"do":[["x","[at(0), at(180), at(240), at(241)].map((x) => [x.phase, x.time, Math.round(x.share * 1000) / 1000])"]]},["[[\\"Steeping\\", \\"00:00\\", 0], [\\"Perfect\\", \\"03:00\\", 0.75], [\\"Perfect\\", \\"04:00\\", 1], [\\"Too strong\\", \\"04:01\\", 1]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#time` and `#phase` from `at(t)`, and the ring: `#arc` gets `strokeDashoffset = 100 - share * 100`. Write `tick()`: one second later, then show.', hi: '**Step 2.** `show()` likho: `#time` aur `#phase` `at(t)` se, aur ring: `#arc` ka `strokeDashoffset = 100 - share * 100`. `tick()` likho: ek second aage, phir show.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 16; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Tea timer</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  return {
    phase: t < 180 ? 'Steeping' : t <= 240 ? 'Perfect' : 'Too strong',
    time: clock(t),
    share: Math.min(1, t / 240),
  };
}

// Step 2: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  return {
    phase: t < 180 ? 'Steeping' : t <= 240 ? 'Perfect' : 'Too strong',
    time: clock(t),
    share: Math.min(1, t / 240),
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();`, test: `return jsx({"do":[["x","[see('#time'), see('#phase')]"],["x","(() => { for (let i = 0; i < 180; i++) tick(); return [see('#time'), see('#phase'), Math.round(parseFloat(document.querySelector('#arc').style.strokeDashoffset))]; })()"]]},["[\\"00:00\\", \\"Steeping\\"]","[\\"03:00\\", \\"Perfect\\", 25]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#start` starts and pauses (`setInterval(tick, 1000)`), its text is `Pause` while the clock runs, otherwise `Start`. `#reset` stops and goes back to 0. There may never be two intervals at once.', hi: '**Step 3.** Button `#start` shuru aur pause kare (`setInterval(tick, 1000)`), chalte waqt text `Pause`, warna `Start`. `#reset` roke aur 0 par. Kabhi do intervals ek saath nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 16; } #arc { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>Tea timer</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  return {
    phase: t < 180 ? 'Steeping' : t <= 240 ? 'Perfect' : 'Too strong',
    time: clock(t),
    share: Math.min(1, t / 240),
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

// Step 3: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  return {
    phase: t < 180 ? 'Steeping' : t <= 240 ? 'Perfect' : 'Too strong',
    time: clock(t),
    share: Math.min(1, t / 240),
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

const start = document.querySelector('#start');
function stop() {
  clearInterval(timer);
  timer = null;
  start.textContent = 'Start';
}
start.addEventListener('click', () => {
  if (timer) {
    stop();
    return;
  }
  timer = setInterval(tick, 1000);
  start.textContent = 'Pause';
});
document.querySelector('#reset').addEventListener('click', () => {
  stop();
  t = 0;
  show();
});`, test: `return jsx({"do":[["click","#start"],["see","#start"],["wait","1150"],["x","t"],["click","#start"],["x","[see('#start'), timer === null]"],["x","(() => { tick(); return true; })()"],["click","#reset"],["x","[t, see('#time'), see('#start')]"]]},["\\"Pause\\"","1","[\\"Start\\", true]","true","[0, \\"00:00\\", \\"Start\\"]"]);` } },
    { h: { en: 'New Year countdown', hi: 'New Year countdown' } },
    { result: 35 },
    { exercise: { task: { en: '**Step 1.** Write `at(t)`: what does the clock show at second `t`? `{ phase, time, share }`: `time` counts down from 1 minute; `phase` is `Wait for it` until 10 seconds are left, then the number itself (`10`, `9` …), at 0 `Happy New Year!`. `time` with the given `clock`, `share` (0 to 1) is the part of the phase that is left.', hi: '**Step 1.** `at(t)` likho: second `t` par ghadi kya dikhati hai? `{ phase, time, share }`: `time` 1 minute se ulta; `phase` 10 second bachne tak `Wait for it`, phir number (`10`, `9` …), 0 par `Happy New Year!`. `time` diye `clock` se, `share` (0 se 1) phase ka bacha hissa.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 5; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 4px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>New Year countdown</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

// Step 1: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 60 - t);
  return {
    phase: !left
      ? 'Happy New Year!'
      : left <= 10
        ? String(left)
        : 'Wait for it',
    time: clock(left),
    share: left / 60,
  };
}`, test: 'return jsx({"do":[["x","[at(0), at(50), at(59), at(60)].map((x) => [x.phase, x.time, Math.round(x.share * 1000) / 1000])"]]},["[[\\"Wait for it\\", \\"01:00\\", 1], [\\"10\\", \\"00:10\\", 0.167], [\\"1\\", \\"00:01\\", 0.017], [\\"Happy New Year!\\", \\"00:00\\", 0]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#time` and `#phase` from `at(t)`, and the ring: `#arc` gets `strokeDashoffset = 100 - share * 100`. Write `tick()`: one second later, then show.', hi: '**Step 2.** `show()` likho: `#time` aur `#phase` `at(t)` se, aur ring: `#arc` ka `strokeDashoffset = 100 - share * 100`. `tick()` likho: ek second aage, phir show.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 5; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 4px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>New Year countdown</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 60 - t);
  return {
    phase: !left
      ? 'Happy New Year!'
      : left <= 10
        ? String(left)
        : 'Wait for it',
    time: clock(left),
    share: left / 60,
  };
}

// Step 2: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 60 - t);
  return {
    phase: !left
      ? 'Happy New Year!'
      : left <= 10
        ? String(left)
        : 'Wait for it',
    time: clock(left),
    share: left / 60,
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();`, test: `return jsx({"do":[["x","[see('#time'), see('#phase')]"],["x","(() => { for (let i = 0; i < 50; i++) tick(); return [see('#time'), see('#phase'), Math.round(parseFloat(document.querySelector('#arc').style.strokeDashoffset))]; })()"]]},["[\\"01:00\\", \\"Wait for it\\"]","[\\"00:10\\", \\"10\\", 83]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#start` starts and pauses (`setInterval(tick, 1000)`), its text is `Pause` while the clock runs, otherwise `Start`. `#reset` stops and goes back to 0. There may never be two intervals at once.', hi: '**Step 3.** Button `#start` shuru aur pause kare (`setInterval(tick, 1000)`), chalte waqt text `Pause`, warna `Start`. `#reset` roke aur 0 par. Kabhi do intervals ek saath nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .timer { max-width: 300px; margin: auto; text-align: center; } .timer h2 { margin: 0 0 14px; font-size: 20px; }
  .ring { position: relative; width: 230px; height: 230px; margin: auto; } .ring svg { width: 100%; transform: rotate(-90deg); } .ring circle { fill: none; stroke: var(--line); stroke-width: 5; } #arc { stroke: var(--accent); stroke-linecap: butt; transition: stroke-dashoffset .25s linear; }
  .face { position: absolute; inset: 0; display: grid; place-content: center; gap: 2px; } #time { font: 700 44px/1 ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: -1px; } #phase { color: var(--soft); font-weight: 600; }
  .timer button { margin: 18px 5px 0; padding: 12px 24px; border: 0; border-radius: 4px; background: var(--accent); color: var(--on); font-weight: 700; } #reset { background: var(--card); color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }
}
</style>
<div class="timer"><h2>New Year countdown</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle id="arc" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><div class="face"><span id="time">00:00</span><span id="phase"></span></div></div><button id="start">Start</button><button id="reset">Reset</button></div>`, starter: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 60 - t);
  return {
    phase: !left
      ? 'Happy New Year!'
      : left <= 10
        ? String(left)
        : 'Wait for it',
    time: clock(left),
    share: left / 60,
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

// Step 3: write here`, solution: `const clock = (s) =>
  \`\${String(Math.floor(s / 60)).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
let t = 0;
let timer = null;

function at(t) {
  const left = Math.max(0, 60 - t);
  return {
    phase: !left
      ? 'Happy New Year!'
      : left <= 10
        ? String(left)
        : 'Wait for it',
    time: clock(left),
    share: left / 60,
  };
}

function show() {
  const { phase, time, share } = at(t);
  document.querySelector('#time').textContent = time;
  document.querySelector('#phase').textContent = phase;
  document.querySelector('#arc').style.strokeDashoffset = 100 - share * 100;
}
function tick() {
  t++;
  show();
}
show();

const start = document.querySelector('#start');
function stop() {
  clearInterval(timer);
  timer = null;
  start.textContent = 'Start';
}
start.addEventListener('click', () => {
  if (timer) {
    stop();
    return;
  }
  timer = setInterval(tick, 1000);
  start.textContent = 'Pause';
});
document.querySelector('#reset').addEventListener('click', () => {
  stop();
  t = 0;
  show();
});`, test: `return jsx({"do":[["click","#start"],["see","#start"],["wait","1150"],["x","t"],["click","#start"],["x","[see('#start'), timer === null]"],["x","(() => { tick(); return true; })()"],["click","#reset"],["x","[t, see('#time'), see('#start')]"]]},["\\"Pause\\"","1","[\\"Start\\", true]","true","[0, \\"01:00\\", \\"Start\\"]"]);` } },
  ],
};
