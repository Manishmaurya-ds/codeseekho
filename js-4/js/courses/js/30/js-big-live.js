export default {
  id: 'js-big-live',
  title: { en: 'Live sport (like a cricket score website)', hi: 'Live sport (cricket score website jaisa)' },
  blocks: [
    { en: 'Millions look at the same score at the same second. The page asks as little as possible: the server **pushes** each ball. From the list of balls everything else is calculated: score, overs, run rate, the chart.', hi: 'Lakhon log ek hi second mein score dekhte hain. Page kam se kam poochhe: server har ball **push** karta hai. Balls ki list se baaki sab: score, overs, run rate, chart.' },
    { exercise: { task: { en: `Write the function \`ballsToOvers\`. Cricket counts in sixes: 47 balls → \`'7.5'\`, 48 → \`'8'\`.

- \`ballsToOvers(47)\` → \`"7.5"\`
- \`ballsToOvers(48)\` → \`"8"\``, hi: `Function \`ballsToOvers\` likho. Cricket chhakon mein ginta hai: 47 balls → \`'7.5'\`, 48 → \`'8'\`.

- \`ballsToOvers(47)\` → \`"7.5"\`
- \`ballsToOvers(48)\` → \`"8"\`` }, starter: `function ballsToOvers(balls) {
  
}`, solution: `function ballsToOvers(balls) {
  return balls % 6
    ? \`\${Math.floor(balls / 6)}.\${balls % 6}\`
    : String(balls / 6);
}`, test: 'return jsx({"f":"ballsToOvers","args":["47","48","0"]},["\\"7.5\\"","\\"8\\"","\\"0\\""]);' } },
    { exercise: { task: { en: `Write the function \`scoreOf\`. A list of balls: numbers = runs, \`'W'\` wicket, \`'wd'\` and \`'nb'\` = 1 run and **no** counted ball. Give \`'31/2 (4.1)'\`.

- \`scoreOf([1, 4, 'W', 'wd', 0, 6, 2, 1])\` → \`"15/1 (1.1)"\`
- \`scoreOf(['nb', 6])\` → \`"7/0 (0.1)"\``, hi: `Function \`scoreOf\` likho. Balls ki list: numbers = runs, \`'W'\` wicket, \`'wd'\` aur \`'nb'\` = 1 run aur ball **nahi** ginti. \`'31/2 (4.1)'\` do.

- \`scoreOf([1, 4, 'W', 'wd', 0, 6, 2, 1])\` → \`"15/1 (1.1)"\`
- \`scoreOf(['nb', 6])\` → \`"7/0 (0.1)"\`` }, starter: `function scoreOf(balls) {
  
}`, solution: `function scoreOf(balls) {
  let runs = 0;
  let out = 0;
  let n = 0;
  for (const b of balls) {
    if (b === 'W') out++;
    else runs += typeof b === 'number' ? b : 1;
    if (b !== 'wd' && b !== 'nb') n++;
  }
  return \`\${runs}/\${out} (\${n % 6 ? \`\${Math.floor(n / 6)}.\${n % 6}\` : n / 6})\`;
}`, test: `return jsx({"f":"scoreOf","args":["[1, 4, 'W', 'wd', 0, 6, 2, 1]","['nb', 6]","[]"]},["\\"15/1 (1.1)\\"","\\"7/0 (0.1)\\"","\\"0/0 (0)\\""]);` } },
    { exercise: { task: { en: `Write the function \`needText\`. The chase: \`(target, runs, balls)\`: \`Need 24 runs in 18 balls (8.00 per over)\`; reached: \`Won!\`; no balls left: \`Lost by 5 runs\` (the target is one more than the score of the other team; equal: \`Tie\`).

- \`needText(151, 127, 18)\` → \`"Need 24 runs in 18 balls (8.00 per over)"\`
- \`needText(151, 152, 3)\` → \`"Won!"\``, hi: `Function \`needText\` likho. Chase: \`(target, runs, balls)\`: \`Need 24 runs in 18 balls (8.00 per over)\`; pahunche: \`Won!\`; balls khatam: \`Lost by 5 runs\` (target doosri team se ek zyada; barabar: \`Tie\`).

- \`needText(151, 127, 18)\` → \`"Need 24 runs in 18 balls (8.00 per over)"\`
- \`needText(151, 152, 3)\` → \`"Won!"\`` }, starter: `function needText(target, runs, balls) {
  
}`, solution: `function needText(target, runs, balls) {
  if (runs >= target) return 'Won!';
  if (balls === 0)
    return runs === target - 1
      ? 'Tie'
      : \`Lost by \${target - 1 - runs} runs\`;
  const need = target - runs;
  return \`Need \${need} runs in \${balls} balls (\${((need / balls) * 6).toFixed(2)} per over)\`;
}`, test: 'return jsx({"f":"needText","args":["151, 127, 18","151, 152, 3","151, 145, 0","151, 150, 0"]},["\\"Need 24 runs in 18 balls (8.00 per over)\\"","\\"Won!\\"","\\"Lost by 5 runs\\"","\\"Tie\\""]);' } },
    { result: 4 },
    { exercise: { task: { en: `**Step 1.** \`ball(x)\` adds one ball (0–6, \`'W'\`, \`'wd'\`) and draws: \`#total\` \`12/1\`, \`#overs\` \`1.3 overs\` (a \`wd\` does not count as a ball), \`#last\` the last six as \`<i class="six">6</i>\` (\`four\`, \`six\`, \`out\`, otherwise empty class), \`#text\` newest first: \`1.3 SIX!\`, \`0.2 Four runs\`, \`0.4 OUT!\`, \`0.4 Wide\`, otherwise \`0.1 2 runs\` (\`1 run\`, \`no run\`).`, hi: `**Step 1.** \`ball(x)\` ek ball jode (0–6, \`'W'\`, \`'wd'\`) aur draw kare: \`#total\` \`12/1\`, \`#overs\` \`1.3 overs\` (\`wd\` ball nahi), \`#last\` aakhri chhe \`<i class="six">6</i>\` (\`four\`, \`six\`, \`out\`, warna khaali class), \`#text\` naya pehle: \`1.3 SIX!\`, \`0.2 Four runs\`, \`0.4 OUT!\`, \`0.4 Wide\`, warna \`0.1 2 runs\` (\`1 run\`, \`no run\`).` }, html: `<style data-cs>
@layer base {
  html { background: #eaf4ec; } body { max-width: 420px; margin: auto; padding: 14px; color: #0f2d1d; font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; } .score { display: grid; grid-template-columns: 1fr auto; align-items: end; padding: 20px; border-radius: 22px; background: #0f5132; color: white; } h2 { grid-column: 1 / 3; margin: 0; font-size: 17px; font-weight: 400; } #total { font-size: 50px; line-height: 1; } #overs { color: #b5d6c2; }
  #last { display: flex; flex-wrap: wrap; gap: 6px; margin: 14px 0; min-height: 36px; } #last i { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: white; font-style: normal; font-weight: 700; font-size: 14px; } #last .four { background: #2a9d8f; color: white; } #last .six { background: #e85d04; color: white; } #last .out { background: #c1121f; color: white; } #worm { width: 100%; border-radius: 16px; background: white; } #text { padding-left: 0; list-style: none; } #text li { padding: 9px 0; border-bottom: 1px solid #cfe3d5; }
}
</style>
<section class="score"><h2>Pune Tigers</h2><strong id="total">0/0</strong><span id="overs">0 overs</span></section>
<div id="last"></div>
<svg id="worm" viewBox="0 0 300 120" role="img" aria-label="Runs over the balls"><polyline fill="none" stroke="#e85d04" stroke-width="3" points=""/></svg>
<ol id="text"></ol>`, starter: `const $ = (selector) => document.querySelector(selector);
const balls = [];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const balls = [];

const overs = (n) => \`\${Math.floor(n / 6)}.\${n % 6}\`;
function ball(x) {
  balls.push(x);
  const runs = balls.reduce(
    (s, b) => s + (b === 'W' ? 0 : b === 'wd' ? 1 : b),
    0,
  );
  const legal = balls.filter((b) => b !== 'wd').length;
  $('#total').textContent =
    \`\${runs}/\${balls.filter((b) => b === 'W').length}\`;
  $('#overs').textContent = \`\${overs(legal)} overs\`;
  $('#last').innerHTML = balls
    .slice(-6)
    .map(
      (b) =>
        \`<i class="\${{ 4: 'four', 6: 'six', W: 'out' }[b] ?? ''}">\${b}</i>\`,
    )
    .join('');
  const words = {
    0: 'no run',
    1: '1 run',
    4: 'Four runs',
    6: 'SIX!',
    W: 'OUT!',
    wd: 'Wide',
  };
  $('#text').prepend(
    Object.assign(document.createElement('li'), {
      textContent: \`\${overs(legal)} \${words[x] ?? \`\${x} runs\`}\`,
    }),
  );
}`, test: `return jsx({"do":[["x","(() => { for (const b of [1, 4, 'wd', 'W', 0, 2, 6]) ball(b); return [see('#total'), see('#overs'), see('#last i'), see('#text li'), see('.six')]; })()"]]},["[\\"14/1\\", \\"1.0 overs\\", [\\"4\\", \\"wd\\", \\"W\\", \\"0\\", \\"2\\", \\"6\\"], [\\"1.0 SIX!\\", \\"0.5 2 runs\\", \\"0.4 no run\\", \\"0.3 OUT!\\", \\"0.2 Wide\\", \\"0.2 Four runs\\", \\"0.1 1 run\\"], \\"6\\"]"]);` } },
    { exercise: { task: { en: `**Step 2.** The chart: after each ball the \`polyline\` gets the points \`x,y\` of all balls: \`x = i / 30 × 300\`, \`y = 120 − runs × 2\` (rounded), beginning with \`0,120\`. And the live connection: \`new EventSource('/api/live')\` sends messages \`{ "n": 1, "price": 107 }\`; use \`price % 7\` as the runs (5 counts as \`'W'\`). Close it after 12 balls.`, hi: `**Step 2.** Chart: har ball ke baad \`polyline\` ko saari balls ke points \`x,y\`: \`x = i / 30 × 300\`, \`y = 120 − runs × 2\` (round), \`0,120\` se shuru. Aur live connection: \`new EventSource('/api/live')\` messages \`{ "n": 1, "price": 107 }\` bheje; \`price % 7\` runs (5 = \`'W'\`). 12 balls ke baad band.` }, html: `<style data-cs>
@layer base {
  html { background: #eaf4ec; } body { max-width: 420px; margin: auto; padding: 14px; color: #0f2d1d; font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; } .score { display: grid; grid-template-columns: 1fr auto; align-items: end; padding: 20px; border-radius: 22px; background: #0f5132; color: white; } h2 { grid-column: 1 / 3; margin: 0; font-size: 17px; font-weight: 400; } #total { font-size: 50px; line-height: 1; } #overs { color: #b5d6c2; }
  #last { display: flex; flex-wrap: wrap; gap: 6px; margin: 14px 0; min-height: 36px; } #last i { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: white; font-style: normal; font-weight: 700; font-size: 14px; } #last .four { background: #2a9d8f; color: white; } #last .six { background: #e85d04; color: white; } #last .out { background: #c1121f; color: white; } #worm { width: 100%; border-radius: 16px; background: white; } #text { padding-left: 0; list-style: none; } #text li { padding: 9px 0; border-bottom: 1px solid #cfe3d5; }
}
</style>
<section class="score"><h2>Pune Tigers</h2><strong id="total">0/0</strong><span id="overs">0 overs</span></section>
<div id="last"></div>
<svg id="worm" viewBox="0 0 300 120" role="img" aria-label="Runs over the balls"><polyline fill="none" stroke="#e85d04" stroke-width="3" points=""/></svg>
<ol id="text"></ol>`, starter: `const $ = (selector) => document.querySelector(selector);
const balls = [];

const overs = (n) => \`\${Math.floor(n / 6)}.\${n % 6}\`;
function ball(x) {
  balls.push(x);
  const runs = balls.reduce(
    (s, b) => s + (b === 'W' ? 0 : b === 'wd' ? 1 : b),
    0,
  );
  const legal = balls.filter((b) => b !== 'wd').length;
  $('#total').textContent =
    \`\${runs}/\${balls.filter((b) => b === 'W').length}\`;
  $('#overs').textContent = \`\${overs(legal)} overs\`;
  $('#last').innerHTML = balls
    .slice(-6)
    .map(
      (b) =>
        \`<i class="\${{ 4: 'four', 6: 'six', W: 'out' }[b] ?? ''}">\${b}</i>\`,
    )
    .join('');
  const words = {
    0: 'no run',
    1: '1 run',
    4: 'Four runs',
    6: 'SIX!',
    W: 'OUT!',
    wd: 'Wide',
  };
  $('#text').prepend(
    Object.assign(document.createElement('li'), {
      textContent: \`\${overs(legal)} \${words[x] ?? \`\${x} runs\`}\`,
    }),
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const balls = [];

const overs = (n) => \`\${Math.floor(n / 6)}.\${n % 6}\`;
function ball(x) {
  balls.push(x);
  const runs = balls.reduce(
    (s, b) => s + (b === 'W' ? 0 : b === 'wd' ? 1 : b),
    0,
  );
  const legal = balls.filter((b) => b !== 'wd').length;
  $('#total').textContent =
    \`\${runs}/\${balls.filter((b) => b === 'W').length}\`;
  $('#overs').textContent = \`\${overs(legal)} overs\`;
  $('#last').innerHTML = balls
    .slice(-6)
    .map(
      (b) =>
        \`<i class="\${{ 4: 'four', 6: 'six', W: 'out' }[b] ?? ''}">\${b}</i>\`,
    )
    .join('');
  const words = {
    0: 'no run',
    1: '1 run',
    4: 'Four runs',
    6: 'SIX!',
    W: 'OUT!',
    wd: 'Wide',
  };
  $('#text').prepend(
    Object.assign(document.createElement('li'), {
      textContent: \`\${overs(legal)} \${words[x] ?? \`\${x} runs\`}\`,
    }),
  );
}

function worm() {
  let runs = 0;
  const points = ['0,120'];
  balls.forEach((b, i) => {
    runs += b === 'W' ? 0 : b === 'wd' ? 1 : b;
    points.push(\`\${(i + 1) * 10},\${Math.round(120 - runs * 2)}\`);
  });
  $('#worm polyline').setAttribute('points', points.join(' '));
}
const live = new EventSource('/api/live');
live.addEventListener('message', (event) => {
  const { price } = JSON.parse(event.data);
  const x = price % 7;
  ball(x === 5 ? 'W' : x);
  worm();
  if (balls.length >= 12) live.close();
});`, test: `return jsx({"do":[["x","(() => { balls.length = 0; for (const b of [4, 'W', 'wd', 6]) balls.push(b); worm(); const p = document.querySelector('#worm polyline').getAttribute('points'); balls.length = 0; return p; })()"],["wait","700"],["x","[balls.length > 0, see('#last i').length > 0, document.querySelector('#worm polyline').getAttribute('points').split(' ').length === balls.length + 1]"]],"src":[["/new EventSource/","Open the connection","Connection kholo"]]},["\\"0,120 10,112 20,112 30,110 40,98\\"","[true, true, true]"]);` } },
    { quiz: [{ q: { en: '5 million people watch the final. Why does the server not calculate the page for each of them?', hi: 'Final 50 lakh log dekh rahe hain. Server har ek ke liye page calculate kyun nahi karta?' }, options: [{ en: 'All see the same: it is calculated once and given out from the cache or CDN for one or two seconds', hi: 'Sab same dekhte hain: ek baar calculate, phir cache ya CDN se ek-do second tak' }, { en: 'It has no time for sport', hi: 'Sport ke liye time nahi' }, { en: 'Each browser calculates the score of the others', hi: 'Har browser doosron ka score calculate karta hai' }], answer: 0, why: { en: 'One second of cache turns 5,000,000 requests into one.', hi: 'Ek second ka cache 50 lakh requests ko ek bana deta hai.' } }] },
  ],
};
