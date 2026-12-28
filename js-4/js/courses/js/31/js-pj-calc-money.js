export default {
  id: 'js-pj-calc-money',
  title: { en: 'Money calculators', hi: 'Paisa calculators' },
  blocks: [
    { en: 'Every project here is a small finished app. First you see it working, then you build it in steps: the calculating as a **pure function**, afterwards the page around it. That is exactly how professionals separate the two.', hi: 'Har project ek chhota taiyaar app hai. Pehle chalta dekho, phir steps mein banao: calculation **pure function** mein, phir uske gird page. Professionals bhi dono ko aise hi alag rakhte hain.' },
    { h: { en: 'Tip and split', hi: 'Tip aur split' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ bill, tip, people })`: `total = bill × (1 + tip / 100)`, `each = total / people`. Give back `{ each, total }`; use `round` for the results.', hi: '**Step 1.** `calculate({ bill, tip, people })` likho: `total = bill × (1 + tip / 100)`, `each = total / people`. `{ each, total }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Tip and split</h2>
  <label>Bill <input name="bill" type="number" step="any" value="1200"> <small>₹</small></label>
  <label>Tip <input name="tip" type="number" step="any" value="10"> <small>%</small></label>
  <label>People <input name="people" type="number" step="any" value="4"></label>
  <div class="out"><p><span>Each pays</span><span>₹<output id="each">–</output></span></p><p><span>Together</span><span>₹<output id="total">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ bill, tip, people }) {
  const total = bill * (1 + tip / 100);
  return { each: round(total / people), total: round(total) };
}`, test: 'return jsx({"do":[["x","calculate({ bill: 1200, tip: 10, people: 4 })"],["x","calculate({ bill: 850, tip: 5, people: 3 })"]]},["{ each: 330, total: 1320 }","{ each: 297.5, total: 892.5 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#each`, `#total`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#each`, `#total` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Tip and split</h2>
  <label>Bill <input name="bill" type="number" step="any" value="1200"> <small>₹</small></label>
  <label>Tip <input name="tip" type="number" step="any" value="10"> <small>%</small></label>
  <label>People <input name="people" type="number" step="any" value="4"></label>
  <div class="out"><p><span>Each pays</span><span>₹<output id="each">–</output></span></p><p><span>Together</span><span>₹<output id="total">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ bill, tip, people }) {
  const total = bill * (1 + tip / 100);
  return { each: round(total / people), total: round(total) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ bill, tip, people }) {
  const total = bill * (1 + tip / 100);
  return { each: round(total / people), total: round(total) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#each'), see('#total')]"],["input","[name=\\"bill\\"]","850"],["x","[see('#each'), see('#total')]"]]},["[\\"330\\", \\"1320\\"]","[\\"233.75\\", \\"935\\"]"]);` } },
    { h: { en: 'Loan instalment (EMI)', hi: 'Loan EMI' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ amount, rate, years })`: with `r = rate / 1200` and `n = years × 12`: `emi = amount × r × (1 + r) ** n / ((1 + r) ** n − 1)`, `interest = emi × n − amount`. Give back `{ emi, interest }`; use `round` for the results.', hi: '**Step 1.** `calculate({ amount, rate, years })` likho: with `r = rate / 1200` and `n = years × 12`: `emi = amount × r × (1 + r) ** n / ((1 + r) ** n − 1)`, `interest = emi × n − amount`. `{ emi, interest }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Loan instalment (EMI)</h2>
  <div class="out"><p><span>Each month</span><span>₹<output id="emi">–</output></span></p><p><span>Interest altogether</span><span>₹<output id="interest">–</output></span></p></div>
  <label>Loan <input name="amount" type="number" step="any" value="500000"> <small>₹</small></label>
  <label>Interest a year <input name="rate" type="number" step="any" value="9"> <small>%</small></label>
  <label>Years <input name="years" type="number" step="any" value="5"> <small>y</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ amount, rate, years }) {
  const r = rate / 1200;
  const n = years * 12;
  const q = (1 + r) ** n;
  const emi = (amount * r * q) / (q - 1);
  return { emi: round(emi), interest: round(emi * n - amount) };
}`, test: 'return jsx({"do":[["x","calculate({ amount: 500000, rate: 9, years: 5 })"],["x","calculate({ amount: 1000000, rate: 8.5, years: 10 })"]]},["{ emi: 10379.18, interest: 122750.66 }","{ emi: 12398.57, interest: 487828.27 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#emi`, `#interest`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#emi`, `#interest` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Loan instalment (EMI)</h2>
  <div class="out"><p><span>Each month</span><span>₹<output id="emi">–</output></span></p><p><span>Interest altogether</span><span>₹<output id="interest">–</output></span></p></div>
  <label>Loan <input name="amount" type="number" step="any" value="500000"> <small>₹</small></label>
  <label>Interest a year <input name="rate" type="number" step="any" value="9"> <small>%</small></label>
  <label>Years <input name="years" type="number" step="any" value="5"> <small>y</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ amount, rate, years }) {
  const r = rate / 1200;
  const n = years * 12;
  const q = (1 + r) ** n;
  const emi = (amount * r * q) / (q - 1);
  return { emi: round(emi), interest: round(emi * n - amount) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ amount, rate, years }) {
  const r = rate / 1200;
  const n = years * 12;
  const q = (1 + r) ** n;
  const emi = (amount * r * q) / (q - 1);
  return { emi: round(emi), interest: round(emi * n - amount) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#emi'), see('#interest')]"],["input","[name=\\"amount\\"]","1000000"],["x","[see('#emi'), see('#interest')]"]]},["[\\"10379.18\\", \\"122750.66\\"]","[\\"20758.36\\", \\"245501.31\\"]"]);` } },
    { h: { en: 'GST adder', hi: 'GST jodo' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ net, percent })`: tax = `net × percent / 100`, half of it is CGST, half SGST. Give back `{ gross, cgst, sgst }`; use `round` for the results.', hi: '**Step 1.** `calculate({ net, percent })` likho: tax = `net × percent / 100`, half of it is CGST, half SGST. `{ gross, cgst, sgst }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>GST adder</h2>
  <label>Net price <input name="net" type="number" step="any" value="1000"> <small>₹</small></label>
  <label>GST <input name="percent" type="number" step="any" value="18"> <small>%</small></label>
  <div class="out"><p><span>To pay</span><span>₹<output id="gross">–</output></span></p><p><span>CGST</span><span>₹<output id="cgst">–</output></span></p><p><span>SGST</span><span>₹<output id="sgst">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ net, percent }) {
  const tax = (net * percent) / 100;
  return {
    gross: round(net + tax),
    cgst: round(tax / 2),
    sgst: round(tax / 2),
  };
}`, test: 'return jsx({"do":[["x","calculate({ net: 1000, percent: 18 })"],["x","calculate({ net: 450, percent: 5 })"]]},[["{ gross: 1180, cgst: 90, sgst: 90 }","{ cgst: 90, gross: 1180, sgst: 90 }"],["{ gross: 472.5, cgst: 11.25, sgst: 11.25 }","{ cgst: 11.25, gross: 472.5, sgst: 11.25 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#gross`, `#cgst`, `#sgst`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#gross`, `#cgst`, `#sgst` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>GST adder</h2>
  <label>Net price <input name="net" type="number" step="any" value="1000"> <small>₹</small></label>
  <label>GST <input name="percent" type="number" step="any" value="18"> <small>%</small></label>
  <div class="out"><p><span>To pay</span><span>₹<output id="gross">–</output></span></p><p><span>CGST</span><span>₹<output id="cgst">–</output></span></p><p><span>SGST</span><span>₹<output id="sgst">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ net, percent }) {
  const tax = (net * percent) / 100;
  return {
    gross: round(net + tax),
    cgst: round(tax / 2),
    sgst: round(tax / 2),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ net, percent }) {
  const tax = (net * percent) / 100;
  return {
    gross: round(net + tax),
    cgst: round(tax / 2),
    sgst: round(tax / 2),
  };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#gross'), see('#cgst'), see('#sgst')]"],["input","[name=\\"net\\"]","450"],["x","[see('#gross'), see('#cgst'), see('#sgst')]"]]},["[\\"1180\\", \\"90\\", \\"90\\"]","[\\"531\\", \\"40.5\\", \\"40.5\\"]"]);` } },
    { h: { en: 'GST remover', hi: 'GST hatao' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ gross, percent })`: `net = gross / (1 + percent / 100)`, `tax = gross − net`. Give back `{ net, tax }`; use `round` for the results.', hi: '**Step 1.** `calculate({ gross, percent })` likho: `net = gross / (1 + percent / 100)`, `tax = gross − net`. `{ net, tax }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>GST remover</h2>
  <label>Price with tax <input name="gross" type="number" step="any" value="1180"> <small>₹</small></label>
  <label>GST <input name="percent" type="number" step="any" value="18"> <small>%</small></label>
  <div class="out"><p><span>Without tax</span><span>₹<output id="net">–</output></span></p><p><span>Tax in it</span><span>₹<output id="tax">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ gross, percent }) {
  const net = gross / (1 + percent / 100);
  return { net: round(net), tax: round(gross - net) };
}`, test: 'return jsx({"do":[["x","calculate({ gross: 1180, percent: 18 })"],["x","calculate({ gross: 525, percent: 5 })"]]},["{ net: 1000, tax: 180 }","{ net: 500, tax: 25 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#net`, `#tax`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#net`, `#tax` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>GST remover</h2>
  <label>Price with tax <input name="gross" type="number" step="any" value="1180"> <small>₹</small></label>
  <label>GST <input name="percent" type="number" step="any" value="18"> <small>%</small></label>
  <div class="out"><p><span>Without tax</span><span>₹<output id="net">–</output></span></p><p><span>Tax in it</span><span>₹<output id="tax">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ gross, percent }) {
  const net = gross / (1 + percent / 100);
  return { net: round(net), tax: round(gross - net) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ gross, percent }) {
  const net = gross / (1 + percent / 100);
  return { net: round(net), tax: round(gross - net) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#net'), see('#tax')]"],["input","[name=\\"gross\\"]","525"],["x","[see('#net'), see('#tax')]"]]},["[\\"1000\\", \\"180\\"]","[\\"444.92\\", \\"80.08\\"]"]);` } },
    { h: { en: 'Compound interest', hi: 'Chakravriddhi byaaj' } },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ start, rate, years })`: `end = start × (1 + rate / 100) ** years`, `gain = end − start`. Give back `{ end, gain }`; use `round` for the results.', hi: '**Step 1.** `calculate({ start, rate, years })` likho: `end = start × (1 + rate / 100) ** years`, `gain = end − start`. `{ end, gain }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Compound interest</h2>
  <div class="out"><p><span>In the end</span><span>₹<output id="end">–</output></span></p><p><span>Gain</span><span>₹<output id="gain">–</output></span></p></div>
  <label>Start <input name="start" type="number" step="any" value="10000"> <small>₹</small></label>
  <label>A year <input name="rate" type="number" step="any" value="8"> <small>%</small></label>
  <label>Years <input name="years" type="number" step="any" value="10"> <small>y</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ start, rate, years }) {
  const end = start * (1 + rate / 100) ** years;
  return { end: round(end), gain: round(end - start) };
}`, test: 'return jsx({"do":[["x","calculate({ start: 10000, rate: 8, years: 10 })"],["x","calculate({ start: 5000, rate: 12, years: 3 })"]]},["{ end: 21589.25, gain: 11589.25 }","{ end: 7024.64, gain: 2024.64 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#end`, `#gain`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#end`, `#gain` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Compound interest</h2>
  <div class="out"><p><span>In the end</span><span>₹<output id="end">–</output></span></p><p><span>Gain</span><span>₹<output id="gain">–</output></span></p></div>
  <label>Start <input name="start" type="number" step="any" value="10000"> <small>₹</small></label>
  <label>A year <input name="rate" type="number" step="any" value="8"> <small>%</small></label>
  <label>Years <input name="years" type="number" step="any" value="10"> <small>y</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ start, rate, years }) {
  const end = start * (1 + rate / 100) ** years;
  return { end: round(end), gain: round(end - start) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ start, rate, years }) {
  const end = start * (1 + rate / 100) ** years;
  return { end: round(end), gain: round(end - start) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#end'), see('#gain')]"],["input","[name=\\"start\\"]","5000"],["x","[see('#end'), see('#gain')]"]]},["[\\"21589.25\\", \\"11589.25\\"]","[\\"10794.62\\", \\"5794.62\\"]"]);` } },
    { h: { en: 'Monthly saving plan', hi: 'Monthly saving plan' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ monthly, rate, years })`: each month first pay in, then `× (1 + rate / 1200)`; `paid = monthly × months`. Give back `{ value, paid }`; use `round` for the results.', hi: '**Step 1.** `calculate({ monthly, rate, years })` likho: each month first pay in, then `× (1 + rate / 1200)`; `paid = monthly × months`. `{ value, paid }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Monthly saving plan</h2>
  <label>Each month <input name="monthly" type="number" step="any" value="2000"> <small>₹</small></label>
  <label>A year <input name="rate" type="number" step="any" value="12"> <small>%</small></label>
  <label>Years <input name="years" type="number" step="any" value="5"> <small>y</small></label>
  <div class="out"><p><span>Value</span><span>₹<output id="value">–</output></span></p><p><span>Paid in</span><span>₹<output id="paid">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ monthly, rate, years }) {
  let value = 0;
  const months = years * 12;
  for (let i = 0; i < months; i++)
    value = (value + monthly) * (1 + rate / 1200);
  return { value: round(value), paid: monthly * months };
}`, test: 'return jsx({"do":[["x","calculate({ monthly: 2000, rate: 12, years: 5 })"],["x","calculate({ monthly: 500, rate: 8, years: 1 })"]]},[["{ value: 164972.73, paid: 120000 }","{ paid: 120000, value: 164972.73 }"],["{ value: 6266.46, paid: 6000 }","{ paid: 6000, value: 6266.46 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#value`, `#paid`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#value`, `#paid` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Monthly saving plan</h2>
  <label>Each month <input name="monthly" type="number" step="any" value="2000"> <small>₹</small></label>
  <label>A year <input name="rate" type="number" step="any" value="12"> <small>%</small></label>
  <label>Years <input name="years" type="number" step="any" value="5"> <small>y</small></label>
  <div class="out"><p><span>Value</span><span>₹<output id="value">–</output></span></p><p><span>Paid in</span><span>₹<output id="paid">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ monthly, rate, years }) {
  let value = 0;
  const months = years * 12;
  for (let i = 0; i < months; i++)
    value = (value + monthly) * (1 + rate / 1200);
  return { value: round(value), paid: monthly * months };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ monthly, rate, years }) {
  let value = 0;
  const months = years * 12;
  for (let i = 0; i < months; i++)
    value = (value + monthly) * (1 + rate / 1200);
  return { value: round(value), paid: monthly * months };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#value'), see('#paid')]"],["input","[name=\\"monthly\\"]","500"],["x","[see('#value'), see('#paid')]"]]},["[\\"164972.73\\", \\"120000\\"]","[\\"41243.18\\", \\"30000\\"]"]);` } },
    { h: { en: 'Saving goal', hi: 'Saving goal' } },
    { result: 13 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ goal, have, monthly })`: `months` = what is missing divided by `monthly`, rounded up; `last` = what remains for the last month. Give back `{ months, last }`; use `round` for the results.', hi: '**Step 1.** `calculate({ goal, have, monthly })` likho: `months` = what is missing divided by `monthly`, rounded up; `last` = what remains for the last month. `{ months, last }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Saving goal</h2>
  <label>Goal <input name="goal" type="number" step="any" value="60000"> <small>₹</small></label>
  <label>Already there <input name="have" type="number" step="any" value="6000"> <small>₹</small></label>
  <label>Each month <input name="monthly" type="number" step="any" value="4500"> <small>₹</small></label>
  <div class="out"><p><span>Months</span><span><output id="months">–</output></span></p><p><span>Last payment</span><span>₹<output id="last">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ goal, have, monthly }) {
  const missing = goal - have;
  const months = Math.ceil(missing / monthly);
  return { months, last: round(missing - (months - 1) * monthly) };
}`, test: 'return jsx({"do":[["x","calculate({ goal: 60000, have: 6000, monthly: 4500 })"],["x","calculate({ goal: 10000, have: 0, monthly: 3000 })"]]},[["{ months: 12, last: 4500 }","{ last: 4500, months: 12 }"],["{ months: 4, last: 1000 }","{ last: 1000, months: 4 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#months`, `#last`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#months`, `#last` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Saving goal</h2>
  <label>Goal <input name="goal" type="number" step="any" value="60000"> <small>₹</small></label>
  <label>Already there <input name="have" type="number" step="any" value="6000"> <small>₹</small></label>
  <label>Each month <input name="monthly" type="number" step="any" value="4500"> <small>₹</small></label>
  <div class="out"><p><span>Months</span><span><output id="months">–</output></span></p><p><span>Last payment</span><span>₹<output id="last">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ goal, have, monthly }) {
  const missing = goal - have;
  const months = Math.ceil(missing / monthly);
  return { months, last: round(missing - (months - 1) * monthly) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ goal, have, monthly }) {
  const missing = goal - have;
  const months = Math.ceil(missing / monthly);
  return { months, last: round(missing - (months - 1) * monthly) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#months'), see('#last')]"],["input","[name=\\"goal\\"]","10000"],["x","[see('#months'), see('#last')]"]]},["[\\"12\\", \\"4500\\"]","[\\"1\\", \\"4000\\"]"]);` } },
    { h: { en: 'Discount', hi: 'Discount' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ price, off })`: `save = price × off / 100`, `pay = price − save`. Give back `{ pay, save }`; use `round` for the results.', hi: '**Step 1.** `calculate({ price, off })` likho: `save = price × off / 100`, `pay = price − save`. `{ pay, save }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Discount</h2>
  <div class="out"><p><span>You pay</span><span>₹<output id="pay">–</output></span></p><p><span>You save</span><span>₹<output id="save">–</output></span></p></div>
  <label>Price <input name="price" type="number" step="any" value="1999"> <small>₹</small></label>
  <label>Discount <input name="off" type="number" step="any" value="25"> <small>%</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ price, off }) {
  const save = (price * off) / 100;
  return { pay: round(price - save), save: round(save) };
}`, test: 'return jsx({"do":[["x","calculate({ price: 1999, off: 25 })"],["x","calculate({ price: 640, off: 15 })"]]},["{ pay: 1499.25, save: 499.75 }","{ pay: 544, save: 96 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#pay`, `#save`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#pay`, `#save` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Discount</h2>
  <div class="out"><p><span>You pay</span><span>₹<output id="pay">–</output></span></p><p><span>You save</span><span>₹<output id="save">–</output></span></p></div>
  <label>Price <input name="price" type="number" step="any" value="1999"> <small>₹</small></label>
  <label>Discount <input name="off" type="number" step="any" value="25"> <small>%</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ price, off }) {
  const save = (price * off) / 100;
  return { pay: round(price - save), save: round(save) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ price, off }) {
  const save = (price * off) / 100;
  return { pay: round(price - save), save: round(save) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#pay'), see('#save')]"],["input","[name=\\"price\\"]","640"],["x","[see('#pay'), see('#save')]"]]},["[\\"1499.25\\", \\"499.75\\"]","[\\"480\\", \\"160\\"]"]);` } },
    { h: { en: 'Two discounts', hi: 'Do discounts' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ price, first, second })`: the second discount counts from the reduced price; `real` = saved percent of the first price. Give back `{ pay, real }`; use `round` for the results.', hi: '**Step 1.** `calculate({ price, first, second })` likho: the second discount counts from the reduced price; `real` = saved percent of the first price. `{ pay, real }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Two discounts</h2>
  <label>Price <input name="price" type="number" step="any" value="2000"> <small>₹</small></label>
  <label>First <input name="first" type="number" step="any" value="20"> <small>%</small></label>
  <label>Second <input name="second" type="number" step="any" value="10"> <small>%</small></label>
  <div class="out"><p><span>You pay</span><span>₹<output id="pay">–</output></span></p><p><span>Real discount</span><span><output id="real">–</output> %</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ price, first, second }) {
  const pay = price * (1 - first / 100) * (1 - second / 100);
  return { pay: round(pay), real: round((1 - pay / price) * 100) };
}`, test: 'return jsx({"do":[["x","calculate({ price: 2000, first: 20, second: 10 })"],["x","calculate({ price: 500, first: 50, second: 50 })"]]},["{ pay: 1440, real: 28 }","{ pay: 125, real: 75 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#pay`, `#real`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#pay`, `#real` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Two discounts</h2>
  <label>Price <input name="price" type="number" step="any" value="2000"> <small>₹</small></label>
  <label>First <input name="first" type="number" step="any" value="20"> <small>%</small></label>
  <label>Second <input name="second" type="number" step="any" value="10"> <small>%</small></label>
  <div class="out"><p><span>You pay</span><span>₹<output id="pay">–</output></span></p><p><span>Real discount</span><span><output id="real">–</output> %</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ price, first, second }) {
  const pay = price * (1 - first / 100) * (1 - second / 100);
  return { pay: round(pay), real: round((1 - pay / price) * 100) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ price, first, second }) {
  const pay = price * (1 - first / 100) * (1 - second / 100);
  return { pay: round(pay), real: round((1 - pay / price) * 100) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#pay'), see('#real')]"],["input","[name=\\"price\\"]","500"],["x","[see('#pay'), see('#real')]"]]},["[\\"1440\\", \\"28\\"]","[\\"360\\", \\"28\\"]"]);` } },
    { h: { en: 'Which pack is cheaper?', hi: 'Kaunsa pack sasta?' } },
    { result: 19 },
    { exercise: { task: { en: `**Step 1.** Write \`calculate({ priceA, gramsA, priceB, gramsB })\`: price per kg = \`price / grams × 1000\`; \`winner\` is \`'A'\` or \`'B'\` (the cheaper one, A if equal). Give back \`{ a, b, winner }\`; use \`round\` for the results.`, hi: `**Step 1.** \`calculate({ priceA, gramsA, priceB, gramsB })\` likho: price per kg = \`price / grams × 1000\`; \`winner\` is \`'A'\` or \`'B'\` (the cheaper one, A if equal). \`{ a, b, winner }\` wapas do; results \`round\` se.` }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Which pack is cheaper?</h2>
  <label>Price A <input name="priceA" type="number" step="any" value="120"> <small>₹</small></label>
  <label>Grams A <input name="gramsA" type="number" step="any" value="500"> <small>g</small></label>
  <label>Price B <input name="priceB" type="number" step="any" value="210"> <small>₹</small></label>
  <label>Grams B <input name="gramsB" type="number" step="any" value="1000"> <small>g</small></label>
  <div class="out"><p><span>A per kg</span><span>₹<output id="a">–</output></span></p><p><span>B per kg</span><span>₹<output id="b">–</output></span></p><p><span>Better</span><span><output id="winner">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ priceA, gramsA, priceB, gramsB }) {
  const a = (priceA / gramsA) * 1000;
  const b = (priceB / gramsB) * 1000;
  return { a: round(a), b: round(b), winner: a <= b ? 'A' : 'B' };
}`, test: 'return jsx({"do":[["x","calculate({ priceA: 120, gramsA: 500, priceB: 210, gramsB: 1000 })"],["x","calculate({ priceA: 90, gramsA: 250, priceB: 80, gramsB: 200 })"]]},["{ a: 240, b: 210, winner: \\"B\\" }","{ a: 360, b: 400, winner: \\"A\\" }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#a`, `#b`, `#winner`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#a`, `#b`, `#winner` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Which pack is cheaper?</h2>
  <label>Price A <input name="priceA" type="number" step="any" value="120"> <small>₹</small></label>
  <label>Grams A <input name="gramsA" type="number" step="any" value="500"> <small>g</small></label>
  <label>Price B <input name="priceB" type="number" step="any" value="210"> <small>₹</small></label>
  <label>Grams B <input name="gramsB" type="number" step="any" value="1000"> <small>g</small></label>
  <div class="out"><p><span>A per kg</span><span>₹<output id="a">–</output></span></p><p><span>B per kg</span><span>₹<output id="b">–</output></span></p><p><span>Better</span><span><output id="winner">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ priceA, gramsA, priceB, gramsB }) {
  const a = (priceA / gramsA) * 1000;
  const b = (priceB / gramsB) * 1000;
  return { a: round(a), b: round(b), winner: a <= b ? 'A' : 'B' };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ priceA, gramsA, priceB, gramsB }) {
  const a = (priceA / gramsA) * 1000;
  const b = (priceB / gramsB) * 1000;
  return { a: round(a), b: round(b), winner: a <= b ? 'A' : 'B' };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#a'), see('#b'), see('#winner')]"],["input","[name=\\"priceA\\"]","90"],["x","[see('#a'), see('#b'), see('#winner')]"]]},["[\\"240\\", \\"210\\", \\"B\\"]","[\\"180\\", \\"210\\", \\"A\\"]"]);` } },
    { h: { en: 'Salary after tax', hi: 'Tax ke baad salary' } },
    { result: 21 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ yearly, free, rate })`: tax = `rate` percent of what lies above `free`; `net = (yearly − tax) / 12`. Give back `{ net, tax }`; use `round` for the results.', hi: '**Step 1.** `calculate({ yearly, free, rate })` likho: tax = `rate` percent of what lies above `free`; `net = (yearly − tax) / 12`. `{ net, tax }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Salary after tax</h2>
  <div class="out"><p><span>Each month</span><span>₹<output id="net">–</output></span></p><p><span>Tax a year</span><span>₹<output id="tax">–</output></span></p></div>
  <label>A year <input name="yearly" type="number" step="any" value="900000"> <small>₹</small></label>
  <label>Tax free <input name="free" type="number" step="any" value="300000"> <small>₹</small></label>
  <label>Rate <input name="rate" type="number" step="any" value="10"> <small>%</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ yearly, free, rate }) {
  const tax = (Math.max(0, yearly - free) * rate) / 100;
  return { net: round((yearly - tax) / 12), tax: round(tax) };
}`, test: 'return jsx({"do":[["x","calculate({ yearly: 900000, free: 300000, rate: 10 })"],["x","calculate({ yearly: 250000, free: 300000, rate: 5 })"]]},["{ net: 70000, tax: 60000 }","{ net: 20833.33, tax: 0 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#net`, `#tax`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#net`, `#tax` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Salary after tax</h2>
  <div class="out"><p><span>Each month</span><span>₹<output id="net">–</output></span></p><p><span>Tax a year</span><span>₹<output id="tax">–</output></span></p></div>
  <label>A year <input name="yearly" type="number" step="any" value="900000"> <small>₹</small></label>
  <label>Tax free <input name="free" type="number" step="any" value="300000"> <small>₹</small></label>
  <label>Rate <input name="rate" type="number" step="any" value="10"> <small>%</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ yearly, free, rate }) {
  const tax = (Math.max(0, yearly - free) * rate) / 100;
  return { net: round((yearly - tax) / 12), tax: round(tax) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ yearly, free, rate }) {
  const tax = (Math.max(0, yearly - free) * rate) / 100;
  return { net: round((yearly - tax) / 12), tax: round(tax) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#net'), see('#tax')]"],["input","[name=\\"yearly\\"]","250000"],["x","[see('#net'), see('#tax')]"]]},["[\\"70000\\", \\"60000\\"]","[\\"20833.33\\", \\"0\\"]"]);` } },
    { h: { en: 'Hourly wage', hi: 'Ghante ka wage' } },
    { result: 23 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ monthly, hours, days })`: `hour = monthly / (hours × days)`, `minute = hour / 60`. Give back `{ hour, minute }`; use `round` for the results.', hi: '**Step 1.** `calculate({ monthly, hours, days })` likho: `hour = monthly / (hours × days)`, `minute = hour / 60`. `{ hour, minute }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Hourly wage</h2>
  <label>Salary <input name="monthly" type="number" step="any" value="26000"> <small>₹</small></label>
  <label>Hours a day <input name="hours" type="number" step="any" value="8"> <small>h</small></label>
  <label>Days <input name="days" type="number" step="any" value="26"></label>
  <div class="out"><p><span>Per hour</span><span>₹<output id="hour">–</output></span></p><p><span>Per minute</span><span>₹<output id="minute">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ monthly, hours, days }) {
  const hour = monthly / (hours * days);
  return { hour: round(hour), minute: round(hour / 60) };
}`, test: 'return jsx({"do":[["x","calculate({ monthly: 26000, hours: 8, days: 26 })"],["x","calculate({ monthly: 18000, hours: 9, days: 25 })"]]},["{ hour: 125, minute: 2.08 }","{ hour: 80, minute: 1.33 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#hour`, `#minute`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#hour`, `#minute` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Hourly wage</h2>
  <label>Salary <input name="monthly" type="number" step="any" value="26000"> <small>₹</small></label>
  <label>Hours a day <input name="hours" type="number" step="any" value="8"> <small>h</small></label>
  <label>Days <input name="days" type="number" step="any" value="26"></label>
  <div class="out"><p><span>Per hour</span><span>₹<output id="hour">–</output></span></p><p><span>Per minute</span><span>₹<output id="minute">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ monthly, hours, days }) {
  const hour = monthly / (hours * days);
  return { hour: round(hour), minute: round(hour / 60) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ monthly, hours, days }) {
  const hour = monthly / (hours * days);
  return { hour: round(hour), minute: round(hour / 60) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#hour'), see('#minute')]"],["input","[name=\\"monthly\\"]","18000"],["x","[see('#hour'), see('#minute')]"]]},["[\\"125\\", \\"2.08\\"]","[\\"86.54\\", \\"1.44\\"]"]);` } },
    { h: { en: 'Profit margin', hi: 'Profit margin' } },
    { result: 25 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ cost, price, count })`: `profit = (price − cost) × count`; margin counts from the price, markup from the cost (percent). Give back `{ profit, margin, markup }`; use `round` for the results.', hi: '**Step 1.** `calculate({ cost, price, count })` likho: `profit = (price − cost) × count`; margin counts from the price, markup from the cost (percent). `{ profit, margin, markup }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Profit margin</h2>
  <label>Cost <input name="cost" type="number" step="any" value="300"> <small>₹</small></label>
  <label>Selling price <input name="price" type="number" step="any" value="420"> <small>₹</small></label>
  <label>Pieces <input name="count" type="number" step="any" value="50"></label>
  <div class="out"><p><span>Profit</span><span>₹<output id="profit">–</output></span></p><p><span>Margin</span><span><output id="margin">–</output> %</span></p><p><span>Markup</span><span><output id="markup">–</output> %</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ cost, price, count }) {
  const each = price - cost;
  return {
    profit: round(each * count),
    margin: round((each / price) * 100),
    markup: round((each / cost) * 100),
  };
}`, test: 'return jsx({"do":[["x","calculate({ cost: 300, price: 420, count: 50 })"],["x","calculate({ cost: 80, price: 100, count: 10 })"]]},[["{ profit: 6000, margin: 28.57, markup: 40 }","{ margin: 28.57, markup: 40, profit: 6000 }"],["{ profit: 200, margin: 20, markup: 25 }","{ margin: 20, markup: 25, profit: 200 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#profit`, `#margin`, `#markup`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#profit`, `#margin`, `#markup` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Profit margin</h2>
  <label>Cost <input name="cost" type="number" step="any" value="300"> <small>₹</small></label>
  <label>Selling price <input name="price" type="number" step="any" value="420"> <small>₹</small></label>
  <label>Pieces <input name="count" type="number" step="any" value="50"></label>
  <div class="out"><p><span>Profit</span><span>₹<output id="profit">–</output></span></p><p><span>Margin</span><span><output id="margin">–</output> %</span></p><p><span>Markup</span><span><output id="markup">–</output> %</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ cost, price, count }) {
  const each = price - cost;
  return {
    profit: round(each * count),
    margin: round((each / price) * 100),
    markup: round((each / cost) * 100),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ cost, price, count }) {
  const each = price - cost;
  return {
    profit: round(each * count),
    margin: round((each / price) * 100),
    markup: round((each / cost) * 100),
  };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#profit'), see('#margin'), see('#markup')]"],["input","[name=\\"cost\\"]","80"],["x","[see('#profit'), see('#margin'), see('#markup')]"]]},["[\\"6000\\", \\"28.57\\", \\"40\\"]","[\\"17000\\", \\"80.95\\", \\"425\\"]"]);` } },
    { h: { en: 'Break-even point', hi: 'Break-even point' } },
    { result: 27 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ fixed, cost, price })`: `pieces = fixed / (price − cost)`, rounded up; `sales = pieces × price`. Give back `{ pieces, sales }`; use `round` for the results.', hi: '**Step 1.** `calculate({ fixed, cost, price })` likho: `pieces = fixed / (price − cost)`, rounded up; `sales = pieces × price`. `{ pieces, sales }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Break-even point</h2>
  <div class="out"><p><span>Pieces needed</span><span><output id="pieces">–</output></span></p><p><span>Sales then</span><span>₹<output id="sales">–</output></span></p></div>
  <label>Fixed costs <input name="fixed" type="number" step="any" value="50000"> <small>₹</small></label>
  <label>Cost each <input name="cost" type="number" step="any" value="120"> <small>₹</small></label>
  <label>Price each <input name="price" type="number" step="any" value="200"> <small>₹</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ fixed, cost, price }) {
  const pieces = Math.ceil(fixed / (price - cost));
  return { pieces, sales: pieces * price };
}`, test: 'return jsx({"do":[["x","calculate({ fixed: 50000, cost: 120, price: 200 })"],["x","calculate({ fixed: 1000, cost: 5, price: 8 })"]]},["{ pieces: 625, sales: 125000 }","{ pieces: 334, sales: 2672 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#pieces`, `#sales`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#pieces`, `#sales` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Break-even point</h2>
  <div class="out"><p><span>Pieces needed</span><span><output id="pieces">–</output></span></p><p><span>Sales then</span><span>₹<output id="sales">–</output></span></p></div>
  <label>Fixed costs <input name="fixed" type="number" step="any" value="50000"> <small>₹</small></label>
  <label>Cost each <input name="cost" type="number" step="any" value="120"> <small>₹</small></label>
  <label>Price each <input name="price" type="number" step="any" value="200"> <small>₹</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ fixed, cost, price }) {
  const pieces = Math.ceil(fixed / (price - cost));
  return { pieces, sales: pieces * price };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ fixed, cost, price }) {
  const pieces = Math.ceil(fixed / (price - cost));
  return { pieces, sales: pieces * price };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#pieces'), see('#sales')]"],["input","[name=\\"fixed\\"]","1000"],["x","[see('#pieces'), see('#sales')]"]]},["[\\"625\\", \\"125000\\"]","[\\"13\\", \\"2600\\"]"]);` } },
    { h: { en: 'Currency with fee', hi: 'Fee ke saath currency' } },
    { result: 29 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ rupees, rate, fee })`: first the fee is taken off the rupees, then divided by `rate`. Give back `{ dollars, lost }`; use `round` for the results.', hi: '**Step 1.** `calculate({ rupees, rate, fee })` likho: first the fee is taken off the rupees, then divided by `rate`. `{ dollars, lost }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Currency with fee</h2>
  <label>Rupees <input name="rupees" type="number" step="any" value="10000"> <small>₹</small></label>
  <label>One dollar <input name="rate" type="number" step="any" value="88.5"> <small>₹</small></label>
  <label>Fee <input name="fee" type="number" step="any" value="2"> <small>%</small></label>
  <div class="out"><p><span>You get</span><span>$<output id="dollars">–</output></span></p><p><span>Fee</span><span>₹<output id="lost">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ rupees, rate, fee }) {
  const lost = (rupees * fee) / 100;
  return { dollars: round((rupees - lost) / rate), lost: round(lost) };
}`, test: 'return jsx({"do":[["x","calculate({ rupees: 10000, rate: 88.5, fee: 2 })"],["x","calculate({ rupees: 5000, rate: 90, fee: 1 })"]]},["{ dollars: 110.73, lost: 200 }","{ dollars: 55, lost: 50 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#dollars`, `#lost`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#dollars`, `#lost` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Currency with fee</h2>
  <label>Rupees <input name="rupees" type="number" step="any" value="10000"> <small>₹</small></label>
  <label>One dollar <input name="rate" type="number" step="any" value="88.5"> <small>₹</small></label>
  <label>Fee <input name="fee" type="number" step="any" value="2"> <small>%</small></label>
  <div class="out"><p><span>You get</span><span>$<output id="dollars">–</output></span></p><p><span>Fee</span><span>₹<output id="lost">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ rupees, rate, fee }) {
  const lost = (rupees * fee) / 100;
  return { dollars: round((rupees - lost) / rate), lost: round(lost) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ rupees, rate, fee }) {
  const lost = (rupees * fee) / 100;
  return { dollars: round((rupees - lost) / rate), lost: round(lost) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#dollars'), see('#lost')]"],["input","[name=\\"rupees\\"]","5000"],["x","[see('#dollars'), see('#lost')]"]]},["[\\"110.73\\", \\"200\\"]","[\\"55.37\\", \\"100\\"]"]);` } },
    { h: { en: 'Cost of a habit', hi: 'Aadat ka kharch' } },
    { result: 31 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ price, perDay, years })`: a month has 30 days, a year 365. Give back `{ month, total }`; use `round` for the results.', hi: '**Step 1.** `calculate({ price, perDay, years })` likho: a month has 30 days, a year 365. `{ month, total }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Cost of a habit</h2>
  <label>Price <input name="price" type="number" step="any" value="20"> <small>₹</small></label>
  <label>A day <input name="perDay" type="number" step="any" value="3"></label>
  <label>Years <input name="years" type="number" step="any" value="10"> <small>y</small></label>
  <div class="out"><p><span>A month</span><span>₹<output id="month">–</output></span></p><p><span>Altogether</span><span>₹<output id="total">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ price, perDay, years }) {
  return {
    month: round(price * perDay * 30),
    total: round(price * perDay * 365 * years),
  };
}`, test: 'return jsx({"do":[["x","calculate({ price: 20, perDay: 3, years: 10 })"],["x","calculate({ price: 350, perDay: 1, years: 5 })"]]},["{ month: 1800, total: 219000 }","{ month: 10500, total: 638750 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#month`, `#total`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#month`, `#total` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Cost of a habit</h2>
  <label>Price <input name="price" type="number" step="any" value="20"> <small>₹</small></label>
  <label>A day <input name="perDay" type="number" step="any" value="3"></label>
  <label>Years <input name="years" type="number" step="any" value="10"> <small>y</small></label>
  <div class="out"><p><span>A month</span><span>₹<output id="month">–</output></span></p><p><span>Altogether</span><span>₹<output id="total">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ price, perDay, years }) {
  return {
    month: round(price * perDay * 30),
    total: round(price * perDay * 365 * years),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ price, perDay, years }) {
  return {
    month: round(price * perDay * 30),
    total: round(price * perDay * 365 * years),
  };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#month'), see('#total')]"],["input","[name=\\"price\\"]","350"],["x","[see('#month'), see('#total')]"]]},["[\\"1800\\", \\"219000\\"]","[\\"31500\\", \\"3832500\\"]"]);` } },
    { h: { en: 'Rent or buy a machine', hi: 'Machine rent ya buy' } },
    { result: 33 },
    { exercise: { task: { en: `**Step 1.** Write \`calculate({ rent, price, days })\`: compare \`rent × days\` with \`price\`: \`cheaper\` is \`'rent'\` or \`'buy'\` (buy if equal); \`even = price / rent\`, rounded up. Give back \`{ cheaper, difference, even }\`; use \`round\` for the results.`, hi: `**Step 1.** \`calculate({ rent, price, days })\` likho: compare \`rent × days\` with \`price\`: \`cheaper\` is \`'rent'\` or \`'buy'\` (buy if equal); \`even = price / rent\`, rounded up. \`{ cheaper, difference, even }\` wapas do; results \`round\` se.` }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Rent or buy a machine</h2>
  <div class="out"><p><span>Cheaper</span><span><output id="cheaper">–</output></span></p><p><span>Difference</span><span>₹<output id="difference">–</output></span></p><p><span>Equal after days</span><span><output id="even">–</output></span></p></div>
  <label>Rent a day <input name="rent" type="number" step="any" value="800"> <small>₹</small></label>
  <label>Price <input name="price" type="number" step="any" value="24000"> <small>₹</small></label>
  <label>Days needed <input name="days" type="number" step="any" value="25"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ rent, price, days }) {
  const cost = rent * days;
  return {
    cheaper: cost < price ? 'rent' : 'buy',
    difference: round(Math.abs(cost - price)),
    even: Math.ceil(price / rent),
  };
}`, test: 'return jsx({"do":[["x","calculate({ rent: 800, price: 24000, days: 25 })"],["x","calculate({ rent: 500, price: 5000, days: 20 })"]]},["{ cheaper: \\"rent\\", difference: 4000, even: 30 }","{ cheaper: \\"buy\\", difference: 5000, even: 10 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#cheaper`, `#difference`, `#even`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#cheaper`, `#difference`, `#even` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Rent or buy a machine</h2>
  <div class="out"><p><span>Cheaper</span><span><output id="cheaper">–</output></span></p><p><span>Difference</span><span>₹<output id="difference">–</output></span></p><p><span>Equal after days</span><span><output id="even">–</output></span></p></div>
  <label>Rent a day <input name="rent" type="number" step="any" value="800"> <small>₹</small></label>
  <label>Price <input name="price" type="number" step="any" value="24000"> <small>₹</small></label>
  <label>Days needed <input name="days" type="number" step="any" value="25"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ rent, price, days }) {
  const cost = rent * days;
  return {
    cheaper: cost < price ? 'rent' : 'buy',
    difference: round(Math.abs(cost - price)),
    even: Math.ceil(price / rent),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ rent, price, days }) {
  const cost = rent * days;
  return {
    cheaper: cost < price ? 'rent' : 'buy',
    difference: round(Math.abs(cost - price)),
    even: Math.ceil(price / rent),
  };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#cheaper'), see('#difference'), see('#even')]"],["input","[name=\\"rent\\"]","500"],["x","[see('#cheaper'), see('#difference'), see('#even')]"]]},["[\\"rent\\", \\"4000\\", \\"30\\"]","[\\"rent\\", \\"11500\\", \\"48\\"]"]);` } },
    { h: { en: 'Inflation', hi: 'Mehngai' } },
    { result: 35 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ today, rate, years })`: `later = today × (1 + rate / 100) ** years`; `worth = 1000 / (1 + rate / 100) ** years`. Give back `{ later, worth }`; use `round` for the results.', hi: '**Step 1.** `calculate({ today, rate, years })` likho: `later = today × (1 + rate / 100) ** years`; `worth = 1000 / (1 + rate / 100) ** years`. `{ later, worth }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Inflation</h2>
  <label>Price today <input name="today" type="number" step="any" value="1000"> <small>₹</small></label>
  <label>A year <input name="rate" type="number" step="any" value="6"> <small>%</small></label>
  <label>Years <input name="years" type="number" step="any" value="10"> <small>y</small></label>
  <div class="out"><p><span>Price then</span><span>₹<output id="later">–</output></span></p><p><span>1000 will be worth</span><span>₹<output id="worth">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ today, rate, years }) {
  const f = (1 + rate / 100) ** years;
  return { later: round(today * f), worth: round(1000 / f) };
}`, test: 'return jsx({"do":[["x","calculate({ today: 1000, rate: 6, years: 10 })"],["x","calculate({ today: 50, rate: 8, years: 20 })"]]},["{ later: 1790.85, worth: 558.39 }","{ later: 233.05, worth: 214.55 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#later`, `#worth`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#later`, `#worth` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Inflation</h2>
  <label>Price today <input name="today" type="number" step="any" value="1000"> <small>₹</small></label>
  <label>A year <input name="rate" type="number" step="any" value="6"> <small>%</small></label>
  <label>Years <input name="years" type="number" step="any" value="10"> <small>y</small></label>
  <div class="out"><p><span>Price then</span><span>₹<output id="later">–</output></span></p><p><span>1000 will be worth</span><span>₹<output id="worth">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ today, rate, years }) {
  const f = (1 + rate / 100) ** years;
  return { later: round(today * f), worth: round(1000 / f) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ today, rate, years }) {
  const f = (1 + rate / 100) ** years;
  return { later: round(today * f), worth: round(1000 / f) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#later'), see('#worth')]"],["input","[name=\\"today\\"]","50"],["x","[see('#later'), see('#worth')]"]]},["[\\"1790.85\\", \\"558.39\\"]","[\\"89.54\\", \\"558.39\\"]"]);` } },
    { h: { en: 'Commission', hi: 'Commission' } },
    { result: 37 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ sales, limit, low, high })`: up to `limit` the `low` rate, only the part above gets the `high` rate. Give back `{ earned, average }`; use `round` for the results.', hi: '**Step 1.** `calculate({ sales, limit, low, high })` likho: up to `limit` the `low` rate, only the part above gets the `high` rate. `{ earned, average }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Commission</h2>
  <label>Sales <input name="sales" type="number" step="any" value="250000"> <small>₹</small></label>
  <label>Limit <input name="limit" type="number" step="any" value="100000"> <small>₹</small></label>
  <label>Up to it <input name="low" type="number" step="any" value="3"> <small>%</small></label>
  <label>Above <input name="high" type="number" step="any" value="5"> <small>%</small></label>
  <div class="out"><p><span>Commission</span><span>₹<output id="earned">–</output></span></p><p><span>On average</span><span><output id="average">–</output> %</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ sales, limit, low, high }) {
  const earned =
    (Math.min(sales, limit) * low + Math.max(0, sales - limit) * high) /
    100;
  return { earned: round(earned), average: round((earned / sales) * 100) };
}`, test: 'return jsx({"do":[["x","calculate({ sales: 250000, limit: 100000, low: 3, high: 5 })"],["x","calculate({ sales: 80000, limit: 100000, low: 2, high: 4 })"]]},[["{ earned: 10500, average: 4.2 }","{ average: 4.2, earned: 10500 }"],["{ earned: 1600, average: 2 }","{ average: 2, earned: 1600 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#earned`, `#average`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#earned`, `#average` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Commission</h2>
  <label>Sales <input name="sales" type="number" step="any" value="250000"> <small>₹</small></label>
  <label>Limit <input name="limit" type="number" step="any" value="100000"> <small>₹</small></label>
  <label>Up to it <input name="low" type="number" step="any" value="3"> <small>%</small></label>
  <label>Above <input name="high" type="number" step="any" value="5"> <small>%</small></label>
  <div class="out"><p><span>Commission</span><span>₹<output id="earned">–</output></span></p><p><span>On average</span><span><output id="average">–</output> %</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ sales, limit, low, high }) {
  const earned =
    (Math.min(sales, limit) * low + Math.max(0, sales - limit) * high) /
    100;
  return { earned: round(earned), average: round((earned / sales) * 100) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ sales, limit, low, high }) {
  const earned =
    (Math.min(sales, limit) * low + Math.max(0, sales - limit) * high) /
    100;
  return { earned: round(earned), average: round((earned / sales) * 100) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#earned'), see('#average')]"],["input","[name=\\"sales\\"]","80000"],["x","[see('#earned'), see('#average')]"]]},["[\\"10500\\", \\"4.2\\"]","[\\"2400\\", \\"3\\"]"]);` } },
    { h: { en: 'Electricity bill', hi: 'Bijli bill' } },
    { result: 39 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ units, fixed })`: first 100 units at 4, next 200 at 7, all above at 9; plus `fixed`. Give back `{ bill, perUnit }`; use `round` for the results.', hi: '**Step 1.** `calculate({ units, fixed })` likho: first 100 units at 4, next 200 at 7, all above at 9; plus `fixed`. `{ bill, perUnit }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Electricity bill</h2>
  <div class="out"><p><span>To pay</span><span>₹<output id="bill">–</output></span></p><p><span>Per unit</span><span>₹<output id="perUnit">–</output></span></p></div>
  <label>Units <input name="units" type="number" step="any" value="320"> <small>kWh</small></label>
  <label>Fixed <input name="fixed" type="number" step="any" value="100"> <small>₹</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ units, fixed }) {
  const bill =
    fixed +
    Math.min(units, 100) * 4 +
    Math.min(Math.max(units - 100, 0), 200) * 7 +
    Math.max(units - 300, 0) * 9;
  return { bill: round(bill), perUnit: round(bill / units) };
}`, test: 'return jsx({"do":[["x","calculate({ units: 320, fixed: 100 })"],["x","calculate({ units: 80, fixed: 50 })"]]},["{ bill: 2080, perUnit: 6.5 }","{ bill: 370, perUnit: 4.63 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#bill`, `#perUnit`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#bill`, `#perUnit` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Electricity bill</h2>
  <div class="out"><p><span>To pay</span><span>₹<output id="bill">–</output></span></p><p><span>Per unit</span><span>₹<output id="perUnit">–</output></span></p></div>
  <label>Units <input name="units" type="number" step="any" value="320"> <small>kWh</small></label>
  <label>Fixed <input name="fixed" type="number" step="any" value="100"> <small>₹</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ units, fixed }) {
  const bill =
    fixed +
    Math.min(units, 100) * 4 +
    Math.min(Math.max(units - 100, 0), 200) * 7 +
    Math.max(units - 300, 0) * 9;
  return { bill: round(bill), perUnit: round(bill / units) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ units, fixed }) {
  const bill =
    fixed +
    Math.min(units, 100) * 4 +
    Math.min(Math.max(units - 100, 0), 200) * 7 +
    Math.max(units - 300, 0) * 9;
  return { bill: round(bill), perUnit: round(bill / units) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#bill'), see('#perUnit')]"],["input","[name=\\"units\\"]","80"],["x","[see('#bill'), see('#perUnit')]"]]},["[\\"2080\\", \\"6.5\\"]","[\\"420\\", \\"5.25\\"]"]);` } },
  ],
};
