export default {
  id: 'app-timer',
  title: { en: 'App: stopwatch and study timer', hi: 'App: stopwatch aur padhai ka timer' },
  blocks: [
    { en: 'The mistake nearly everybody makes: counting up in `setInterval`. The interval is never exact, and in a tab in the background it nearly stops. The right way: remember the **moment** of the start and calculate the difference with `Date.now()` every time.', hi: 'Galti jo lagbhag sab karte hain: `setInterval` mein gin-na. Interval kabhi theek nahi hota, aur peeche wale tab mein lagbhag ruk jaata hai. Sahi tarika: shuru ka **pal** yaad rakho aur har baar `Date.now()` se farak nikalo.' },
    { title: { en: 'A study timer: 25 minutes work, 5 minutes rest', hi: 'Padhai ka timer: 25 minute kaam, 5 minute aaram' }, code: `<style>
  body { margin: 0; min-height: 420px; display: grid; place-content: center; text-align: center; font-family: system-ui, sans-serif; transition: background 0.6s; background: #b3392f; color: white; }
  body.rest { background: #1f7a5c; }
  svg { width: 260px; transform: rotate(-90deg); }
  circle { fill: none; stroke-width: 8; }
  #ring { stroke: white; stroke-linecap: round; stroke-dasharray: 100; stroke-dashoffset: 0; }
  #time { font-size: 60px; font-weight: 200; font-variant-numeric: tabular-nums; margin: -170px 0 100px; }
  button { font: inherit; padding: 14px 30px; border: 0; border-radius: 99px; }
</style>
<div>
  <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" stroke="rgb(255 255 255 / 25%)"/><circle id="ring" cx="60" cy="60" r="52" pathLength="100"/></svg>
  <p id="time">25:00</p>
  <button id="go">Start</button>
</div>
<script>
  const LONG = { work: 25 * 60, rest: 5 * 60 };
  let mode = 'work', end = 0, timer = 0;
  function draw() {
    const left = Math.max(0, Math.round((end - Date.now()) / 1000));
    time.textContent = \`\${Math.floor(left / 60)}:\${String(left % 60).padStart(2, '0')}\`;
    ring.style.strokeDashoffset = 100 - left / LONG[mode] * 100;
    if (left === 0) { mode = mode === 'work' ? 'rest' : 'work'; begin(); }
  }
  function begin() {
    document.body.className = mode;
    end = Date.now() + LONG[mode] * 1000;
    clearInterval(timer);
    timer = setInterval(draw, 250);
    draw();
  }
  go.onclick = () => { begin(); go.textContent = 'Start again'; };
</script>` },
    { how: { en: `1. \`end\` is the moment when the time is over. Each \`draw\` calculates how much is left. A late interval does no harm.
2. \`pathLength="100"\` makes the circle 100 long, however big it is. So the offset is simply a percentage.
3. At zero the mode changes and the next part begins by itself, with another colour.`, hi: `1. \`end\` woh pal hai jab samay khatam. Har \`draw\` bacha hua nikalta hai. Interval der se aaye to bhi farak nahi.
2. \`pathLength="100"\` circle ko 100 lamba maanta hai, chahe kitna bada ho. Isliye offset seedha percent hai.
3. Zero par mode badalta hai aur agla hissa khud shuru, doosre rang mein.` } },
    { exercise: { task: { en: '`clock(seconds)` gives `1:05` for 65 and `0:09` for 9.', hi: '`clock(seconds)` 65 par `1:05`, 9 par `0:09` de.' }, starter: `<p>Time</p>
<script>
  function clock(seconds) {

  }
</script>`, test: `return ck([["js:clock(65) === '1:05' && clock(9) === '0:09' && clock(600) === '10:00'","65 is 1:05, 9 is 0:09, 600 is 10:00.","65 hai 1:05, 9 hai 0:09, 600 hai 10:00."]]);`, solution: `<p>Time</p>
<script>
  function clock(seconds) {
    return \`\${Math.floor(seconds / 60)}:\${String(seconds % 60).padStart(2, '0')}\`;
  }
</script>` } },
    { exercise: { task: { en: 'A stopwatch that can pause: `start(now)`, `stop(now)`, `read(now)`. All get the time in milliseconds. `read` gives the milliseconds that ran, pauses not counted.', hi: 'Pause wali stopwatch: `start(now)`, `stop(now)`, `read(now)`. Sabko millisecond mein samay milta hai. `read` chale hue millisecond de, pause ginna nahi.' }, starter: `<p>Run</p>
<script>
  let since = null, saved = 0;
  function start(now) {

  }
  function stop2(now) {

  }
  function read(now) {

  }
</script>`, test: 'return ck([["js:(start(1000), read(1500) === 500)","Started at 1000, at 1500 there are 500.","1000 par shuru, 1500 par 500."],["js:(stop2(2000), read(9000) === 1000)","Stopped at 2000: it stays at 1000.","2000 par band: 1000 par ruka rahe."],["js:(start(10000), read(10250) === 1250)","Started again at 10000: at 10250 there are 1250.","10000 par phir shuru: 10250 par 1250."]]);', solution: `<p>Run</p>
<script>
  let since = null, saved = 0;
  function start(now) {
    if (since === null) since = now;
  }
  function stop2(now) {
    if (since !== null) saved += now - since;
    since = null;
  }
  function read(now) {
    return saved + (since === null ? 0 : now - since);
  }
</script>`, hint: { en: 'The second function is called `stop2`, because `stop` already belongs to the browser.', hi: 'Doosra function `stop2` hai, kyunki `stop` browser ka apna hai.' } } },
  ],
};
