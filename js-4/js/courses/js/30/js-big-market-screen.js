export default {
  id: 'js-big-market-screen',
  title: { en: 'Prices live (like a stock or crypto website)', hi: 'Live prices (stock ya crypto website jaisa)' },
  blocks: [
    { warn: { en: 'This lesson shows how such pages are **built**. It is no advice to buy or sell anything; the prices are invented.', hi: 'Ye lesson dikhata hai ki aise pages kaise **bante** hain. Kuch khareedne-bechne ki salah nahi; prices banawati hain.' } },
    { exercise: { task: { en: `Write the function \`changeText\`. \`(open, now)\` → \`▲ 2.50 (+1.25%)\`, \`▼ 3.00 (-1.50%)\`, \`0.00 (0.00%)\`.

- \`changeText(200, 202.5)\` → \`"▲ 2.50 (+1.25%)"\`
- \`changeText(200, 197)\` → \`"▼ 3.00 (-1.50%)"\``, hi: `Function \`changeText\` likho. \`(open, now)\` → \`▲ 2.50 (+1.25%)\`, \`▼ 3.00 (-1.50%)\`, \`0.00 (0.00%)\`.

- \`changeText(200, 202.5)\` → \`"▲ 2.50 (+1.25%)"\`
- \`changeText(200, 197)\` → \`"▼ 3.00 (-1.50%)"\`` }, starter: `function changeText(open, now) {
  
}`, solution: `function changeText(open, now) {
  const d = now - open;
  const p = ((d / open) * 100).toFixed(2);
  if (!d) return '0.00 (0.00%)';
  return \`\${d > 0 ? '▲' : '▼'} \${Math.abs(d).toFixed(2)} (\${d > 0 ? '+' : ''}\${p}%)\`;
}`, test: 'return jsx({"f":"changeText","args":["200, 202.5","200, 197","200, 200"]},["\\"▲ 2.50 (+1.25%)\\"","\\"▼ 3.00 (-1.50%)\\"","\\"0.00 (0.00%)\\""]);' } },
    { exercise: { task: { en: `Write the function \`thinOut\`. 10,000 prices do not fit into 300 px. Divide the list into \`n\` equal parts (\`from = floor(i × length / n)\`) and keep of each part the smallest and the greatest value \`[min, max]\`: so no peak gets lost.

- \`thinOut([1, 5, 2, 9, 3, 4], 3)\` → \`[[1, 5], [2, 9], [3, 4]]\`
- \`thinOut([1, 2, 3, 4, 5], 2)\` → \`[[1, 2], [3, 5]]\``, hi: `Function \`thinOut\` likho. 10,000 prices 300 px mein nahi aatin. List ko \`n\` barabar hisson mein baanto (\`from = floor(i × length / n)\`), har hisse ka sabse chhota aur bada \`[min, max]\` rakho: koi peak nahi khota.

- \`thinOut([1, 5, 2, 9, 3, 4], 3)\` → \`[[1, 5], [2, 9], [3, 4]]\`
- \`thinOut([1, 2, 3, 4, 5], 2)\` → \`[[1, 2], [3, 5]]\`` }, starter: `function thinOut(list, n) {
  
}`, solution: `function thinOut(list, n) {
  return Array.from({ length: n }, (_, i) => {
    const part = list.slice(
      Math.floor((i * list.length) / n),
      Math.floor(((i + 1) * list.length) / n),
    );
    return [Math.min(...part), Math.max(...part)];
  });
}`, test: 'return jsx({"f":"thinOut","args":["[1, 5, 2, 9, 3, 4], 3","[1, 2, 3, 4, 5], 2"]},["[[1, 5], [2, 9], [3, 4]]","[[1, 2], [3, 5]]"]);' } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** Build one row per name **once**: `<tr id="TEA"><td>TEA</td><td><svg viewBox="0 0 84 30"><polyline fill="none" stroke="currentColor" stroke-width="2"/></svg></td><td>100.00</td><td>0.00%</td></tr>`. `tick(name, price)` changes only this row: price (two digits), change to `open` in percent (`+2.00%`, class `plus`/`minus` of this cell), and the row gets `up` or `down` for 100 ms. (Building the table anew 20 times per second would be slow.)', hi: '**Step 1.** Har naam ki row **ek baar** banao: `<tr id="TEA"><td>TEA</td><td><svg viewBox="0 0 84 30"><polyline fill="none" stroke="currentColor" stroke-width="2"/></svg></td><td>100.00</td><td>0.00%</td></tr>`. `tick(name, price)` sirf ye row badle: price (do digits), `open` se badlaav percent (`+2.00%`, cell ki class `plus`/`minus`), row ko 100 ms `up` ya `down`. (Second mein 20 baar poori table banana slow hota.)' }, html: `<style data-cs>
@layer base {
  html { background: #0d1114; } body { max-width: 440px; margin: auto; padding: 14px; color: #dfe7ea; font-family: system-ui, sans-serif; } table { width: 100%; border-collapse: collapse; } td { padding: 13px 6px; border-bottom: 1px solid #222a30; } td:nth-child(n+2) { text-align: right; font-variant-numeric: tabular-nums; } td svg { width: 84px; height: 30px; display: block; margin-left: auto; } tr { transition: background .5s; } tr.up { background: #0b3b2a; transition: none; } tr.down { background: #45161c; transition: none; } .plus { color: #3ddc97; } .minus { color: #ff6b7a; } form { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 18px; } input { width: 80px; padding: 9px; border: 1px solid #33404a; border-radius: 9px; background: #161c21; color: inherit; font: inherit; } form button { padding: 10px 18px; border: 0; border-radius: 9px; background: #3ddc97; font: inherit; font-weight: 700; } #info { color: #ffd166; }
}
</style>
<table id="t"><tbody></tbody></table><form id="f"><label>Tell me when TEA is above <input id="limit" type="number" value="105"></label><button>Set</button></form><p id="info" role="status"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const stocks = {
  TEA: { open: 100, prices: [100] },
  MILK: { open: 50, prices: [50] },
  GINGER: { open: 20, prices: [20] },
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const stocks = {
  TEA: { open: 100, prices: [100] },
  MILK: { open: 50, prices: [50] },
  GINGER: { open: 20, prices: [20] },
};

$('#t tbody').innerHTML = Object.entries(stocks)
  .map(
    ([name, s]) =>
      \`<tr id="\${name}"><td>\${name}</td><td><svg viewBox="0 0 84 30"><polyline fill="none" stroke="currentColor" stroke-width="2"/></svg></td><td>\${s.open.toFixed(2)}</td><td>0.00%</td></tr>\`,
  )
  .join('');
function tick(name, price) {
  const s = stocks[name];
  const before = s.prices.at(-1);
  s.prices.push(price);
  const row = $(\`#\${name}\`);
  row.cells[2].textContent = price.toFixed(2);
  const p = (price / s.open - 1) * 100;
  row.cells[3].textContent = \`\${p > 0 ? '+' : ''}\${p.toFixed(2)}%\`;
  row.cells[3].className = p > 0 ? 'plus' : p < 0 ? 'minus' : '';
  if (price === before) return;
  const flash = price > before ? 'up' : 'down';
  row.className = flash;
  setTimeout(() => row.classList.remove(flash), 100);
}`, test: `return jsx({"do":[["x","(() => { tick('TEA', 102); tick('MILK', 49); tick('GINGER', 20); return [see('#t td:nth-child(3)'), see('#t td:nth-child(4)'), document.querySelector('#TEA').className, document.querySelector('#MILK').className, see('.minus')]; })()"],["wait","200"],["x","[...document.querySelectorAll('tr')].map((r) => r.className)"]]},["[[\\"102.00\\", \\"49.00\\", \\"20.00\\"], [\\"+2.00%\\", \\"-2.00%\\", \\"0.00%\\"], \\"up\\", \\"down\\", \\"-2.00%\\"]","[\\"\\", \\"\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `line(name)`: the last 20 prices as points of the `polyline` of this row: x from 0 to 84 evenly, y = 28 for the smallest and 2 for the greatest price (one digit; all equal: 15). Call it at the end of `tick` (put it into a `MutationObserver` or change `tick`: here we listen for changes of the price cell).', hi: '**Step 2.** `line(name)`: aakhri 20 prices is row ke `polyline` ke points: x 0 se 84 barabar, y = sabse chhoti 28, sabse badi 2 (ek digit; sab barabar: 15). Har `tick` ke ant mein (yahan price cell ke badlaav sune jaate hain).' }, html: `<style data-cs>
@layer base {
  html { background: #0d1114; } body { max-width: 440px; margin: auto; padding: 14px; color: #dfe7ea; font-family: system-ui, sans-serif; } table { width: 100%; border-collapse: collapse; } td { padding: 13px 6px; border-bottom: 1px solid #222a30; } td:nth-child(n+2) { text-align: right; font-variant-numeric: tabular-nums; } td svg { width: 84px; height: 30px; display: block; margin-left: auto; } tr { transition: background .5s; } tr.up { background: #0b3b2a; transition: none; } tr.down { background: #45161c; transition: none; } .plus { color: #3ddc97; } .minus { color: #ff6b7a; } form { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 18px; } input { width: 80px; padding: 9px; border: 1px solid #33404a; border-radius: 9px; background: #161c21; color: inherit; font: inherit; } form button { padding: 10px 18px; border: 0; border-radius: 9px; background: #3ddc97; font: inherit; font-weight: 700; } #info { color: #ffd166; }
}
</style>
<table id="t"><tbody></tbody></table><form id="f"><label>Tell me when TEA is above <input id="limit" type="number" value="105"></label><button>Set</button></form><p id="info" role="status"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const stocks = {
  TEA: { open: 100, prices: [100] },
  MILK: { open: 50, prices: [50] },
  GINGER: { open: 20, prices: [20] },
};

$('#t tbody').innerHTML = Object.entries(stocks)
  .map(
    ([name, s]) =>
      \`<tr id="\${name}"><td>\${name}</td><td><svg viewBox="0 0 84 30"><polyline fill="none" stroke="currentColor" stroke-width="2"/></svg></td><td>\${s.open.toFixed(2)}</td><td>0.00%</td></tr>\`,
  )
  .join('');
function tick(name, price) {
  const s = stocks[name];
  const before = s.prices.at(-1);
  s.prices.push(price);
  const row = $(\`#\${name}\`);
  row.cells[2].textContent = price.toFixed(2);
  const p = (price / s.open - 1) * 100;
  row.cells[3].textContent = \`\${p > 0 ? '+' : ''}\${p.toFixed(2)}%\`;
  row.cells[3].className = p > 0 ? 'plus' : p < 0 ? 'minus' : '';
  if (price === before) return;
  const flash = price > before ? 'up' : 'down';
  row.className = flash;
  setTimeout(() => row.classList.remove(flash), 100);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const stocks = {
  TEA: { open: 100, prices: [100] },
  MILK: { open: 50, prices: [50] },
  GINGER: { open: 20, prices: [20] },
};

$('#t tbody').innerHTML = Object.entries(stocks)
  .map(
    ([name, s]) =>
      \`<tr id="\${name}"><td>\${name}</td><td><svg viewBox="0 0 84 30"><polyline fill="none" stroke="currentColor" stroke-width="2"/></svg></td><td>\${s.open.toFixed(2)}</td><td>0.00%</td></tr>\`,
  )
  .join('');
function tick(name, price) {
  const s = stocks[name];
  const before = s.prices.at(-1);
  s.prices.push(price);
  const row = $(\`#\${name}\`);
  row.cells[2].textContent = price.toFixed(2);
  const p = (price / s.open - 1) * 100;
  row.cells[3].textContent = \`\${p > 0 ? '+' : ''}\${p.toFixed(2)}%\`;
  row.cells[3].className = p > 0 ? 'plus' : p < 0 ? 'minus' : '';
  if (price === before) return;
  const flash = price > before ? 'up' : 'down';
  row.className = flash;
  setTimeout(() => row.classList.remove(flash), 100);
}

function line(name) {
  const list = stocks[name].prices.slice(-20);
  const [min, max] = [Math.min(...list), Math.max(...list)];
  const points = list.map((v, i) => {
    const x = list.length > 1 ? (i / (list.length - 1)) * 84 : 0;
    const y = max > min ? 28 - ((v - min) / (max - min)) * 26 : 15;
    return \`\${Number(x.toFixed(1))},\${Number(y.toFixed(1))}\`;
  });
  $(\`#\${name} polyline\`).setAttribute('points', points.join(' '));
}
for (const name of Object.keys(stocks)) {
  line(name);
  new MutationObserver(() => line(name)).observe($(\`#\${name}\`).cells[2], {
    childList: true,
  });
}`, test: `return jsx({"do":[["x","(async () => { for (const p of [101, 99, 103]) tick('TEA', p); await new Promise((r) => setTimeout(r, 30)); return [document.querySelector('#TEA polyline').getAttribute('points'), document.querySelector('#MILK polyline').getAttribute('points')]; })()"],["x","(async () => { for (let i = 0; i < 40; i++) tick('MILK', 50 + (i % 3)); await new Promise((r) => setTimeout(r, 30)); return document.querySelector('#MILK polyline').getAttribute('points').split(' ').length; })()"]]},["[\\"0,21.5 28,15 56,28 84,2\\", \\"0,15\\"]","20"]);` } },
    { exercise: { task: { en: `**Step 3.** **The alarm** and the live data. \`#f\` stores the limit; as soon as a TEA price is **above** it, \`#info\` says \`TEA is at 106.00\`, once, until a new limit is set. The prices come from \`new EventSource('/api/live')\`: use \`price\` of each message for \`TEA\`.`, hi: `**Step 3.** **Alarm** aur live data. \`#f\` limit rakhe; TEA ki price **upar** jaate hi \`#info\` \`TEA is at 106.00\`, ek baar, jab tak nayi limit na ho. Prices \`new EventSource('/api/live')\` se: har message ka \`price\` \`TEA\` ke liye.` }, html: `<style data-cs>
@layer base {
  html { background: #0d1114; } body { max-width: 440px; margin: auto; padding: 14px; color: #dfe7ea; font-family: system-ui, sans-serif; } table { width: 100%; border-collapse: collapse; } td { padding: 13px 6px; border-bottom: 1px solid #222a30; } td:nth-child(n+2) { text-align: right; font-variant-numeric: tabular-nums; } td svg { width: 84px; height: 30px; display: block; margin-left: auto; } tr { transition: background .5s; } tr.up { background: #0b3b2a; transition: none; } tr.down { background: #45161c; transition: none; } .plus { color: #3ddc97; } .minus { color: #ff6b7a; } form { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 18px; } input { width: 80px; padding: 9px; border: 1px solid #33404a; border-radius: 9px; background: #161c21; color: inherit; font: inherit; } form button { padding: 10px 18px; border: 0; border-radius: 9px; background: #3ddc97; font: inherit; font-weight: 700; } #info { color: #ffd166; }
}
</style>
<table id="t"><tbody></tbody></table><form id="f"><label>Tell me when TEA is above <input id="limit" type="number" value="105"></label><button>Set</button></form><p id="info" role="status"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const stocks = {
  TEA: { open: 100, prices: [100] },
  MILK: { open: 50, prices: [50] },
  GINGER: { open: 20, prices: [20] },
};

$('#t tbody').innerHTML = Object.entries(stocks)
  .map(
    ([name, s]) =>
      \`<tr id="\${name}"><td>\${name}</td><td><svg viewBox="0 0 84 30"><polyline fill="none" stroke="currentColor" stroke-width="2"/></svg></td><td>\${s.open.toFixed(2)}</td><td>0.00%</td></tr>\`,
  )
  .join('');
function tick(name, price) {
  const s = stocks[name];
  const before = s.prices.at(-1);
  s.prices.push(price);
  const row = $(\`#\${name}\`);
  row.cells[2].textContent = price.toFixed(2);
  const p = (price / s.open - 1) * 100;
  row.cells[3].textContent = \`\${p > 0 ? '+' : ''}\${p.toFixed(2)}%\`;
  row.cells[3].className = p > 0 ? 'plus' : p < 0 ? 'minus' : '';
  if (price === before) return;
  const flash = price > before ? 'up' : 'down';
  row.className = flash;
  setTimeout(() => row.classList.remove(flash), 100);
}

function line(name) {
  const list = stocks[name].prices.slice(-20);
  const [min, max] = [Math.min(...list), Math.max(...list)];
  const points = list.map((v, i) => {
    const x = list.length > 1 ? (i / (list.length - 1)) * 84 : 0;
    const y = max > min ? 28 - ((v - min) / (max - min)) * 26 : 15;
    return \`\${Number(x.toFixed(1))},\${Number(y.toFixed(1))}\`;
  });
  $(\`#\${name} polyline\`).setAttribute('points', points.join(' '));
}
for (const name of Object.keys(stocks)) {
  line(name);
  new MutationObserver(() => line(name)).observe($(\`#\${name}\`).cells[2], {
    childList: true,
  });
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const stocks = {
  TEA: { open: 100, prices: [100] },
  MILK: { open: 50, prices: [50] },
  GINGER: { open: 20, prices: [20] },
};

$('#t tbody').innerHTML = Object.entries(stocks)
  .map(
    ([name, s]) =>
      \`<tr id="\${name}"><td>\${name}</td><td><svg viewBox="0 0 84 30"><polyline fill="none" stroke="currentColor" stroke-width="2"/></svg></td><td>\${s.open.toFixed(2)}</td><td>0.00%</td></tr>\`,
  )
  .join('');
function tick(name, price) {
  const s = stocks[name];
  const before = s.prices.at(-1);
  s.prices.push(price);
  const row = $(\`#\${name}\`);
  row.cells[2].textContent = price.toFixed(2);
  const p = (price / s.open - 1) * 100;
  row.cells[3].textContent = \`\${p > 0 ? '+' : ''}\${p.toFixed(2)}%\`;
  row.cells[3].className = p > 0 ? 'plus' : p < 0 ? 'minus' : '';
  if (price === before) return;
  const flash = price > before ? 'up' : 'down';
  row.className = flash;
  setTimeout(() => row.classList.remove(flash), 100);
}

function line(name) {
  const list = stocks[name].prices.slice(-20);
  const [min, max] = [Math.min(...list), Math.max(...list)];
  const points = list.map((v, i) => {
    const x = list.length > 1 ? (i / (list.length - 1)) * 84 : 0;
    const y = max > min ? 28 - ((v - min) / (max - min)) * 26 : 15;
    return \`\${Number(x.toFixed(1))},\${Number(y.toFixed(1))}\`;
  });
  $(\`#\${name} polyline\`).setAttribute('points', points.join(' '));
}
for (const name of Object.keys(stocks)) {
  line(name);
  new MutationObserver(() => line(name)).observe($(\`#\${name}\`).cells[2], {
    childList: true,
  });
}

let limit = Infinity;
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  limit = Number($('#limit').value);
  $('#info').textContent = \`Alarm at \${limit}\`;
});
new MutationObserver(() => {
  const now = stocks.TEA.prices.at(-1);
  if (now <= limit) return;
  $('#info').textContent = \`TEA is at \${now.toFixed(2)}\`;
  limit = Infinity;
}).observe($('#TEA').cells[2], { childList: true });
const live = new EventSource('/api/live');
live.addEventListener('message', (event) =>
  tick('TEA', JSON.parse(event.data).price),
);`, test: `return jsx({"do":[["x","(async () => { live.close(); const wait = () => new Promise((r) => setTimeout(r, 20)); document.querySelector('#limit').value = 105; document.querySelector('#f').requestSubmit(); const a = see('#info'); tick('TEA', 105); await wait(); const b = see('#info'); tick('TEA', 106); await wait(); const c = see('#info'); tick('TEA', 110); await wait(); return [a, b, c, see('#info')]; })()"]],"src":[["/new EventSource/","Connect to the live prices","Live prices se judo"]]},["[\\"Alarm at 105\\", \\"Alarm at 105\\", \\"TEA is at 106.00\\", \\"TEA is at 106.00\\"]"]);` } },
  ],
};
