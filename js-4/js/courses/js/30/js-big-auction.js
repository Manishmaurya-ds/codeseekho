export default {
  id: 'js-big-auction',
  title: { en: 'An auction site (like eBay)', hi: 'Auction site (eBay jaisi)' },
  blocks: [
    { en: 'Bids, a clock that runs down, and a robot that bids for you up to your limit. This **automatic bidding** is the heart: you say your highest price, but you pay only as much as is needed to beat the others.', hi: 'Boliyan, ulti ghadi, aur ek robot jo tumhari limit tak boli lagata hai. Ye **automatic bidding** dil hai: tum apni sabse zyada price batate ho, par utna hi dete ho jitna doosron ko harane ko chahiye.' },
    { exercise: { task: { en: `Write the function \`bidStep\`. How much must the next bid be higher? Below 500: 10, below 5000: 50, otherwise 100. Give the smallest allowed next bid.

- \`bidStep(490)\` → \`500\`
- \`bidStep(500)\` → \`550\``, hi: `Function \`bidStep\` likho. Agli boli kitni zyada ho? 500 se kam: 10, 5000 se kam: 50, warna 100. Sabse chhoti allowed agli boli do.

- \`bidStep(490)\` → \`500\`
- \`bidStep(500)\` → \`550\`` }, starter: `function bidStep(price) {
  
}`, solution: `function bidStep(price) {
  return price + (price < 500 ? 10 : price < 5000 ? 50 : 100);
}`, test: 'return jsx({"f":"bidStep","args":["490","500","5000"]},["500","550","5100"]);' } },
    { exercise: { task: { en: `Write the function \`autoBid\`. \`limits\` is a list \`{ who, max }\` in the order in which they came, \`start\` the first price. The highest limit wins (equal: who came first) and pays the second highest limit plus 10, but never more than the own limit; alone: \`start\`. Limits below \`start\` do not count. Nobody: \`null\`. Give \`{ who, price }\`.

- \`autoBid([{ who: 'A', max: 300 }, { who: 'B', max: 500 }, { who: 'C', max: 400 }], 100)\` → \`{ who: "B", price: 410 }\`
- \`autoBid([{ who: 'A', max: 300 }, { who: 'B', max: 300 }], 100)\` → \`{ who: "A", price: 300 }\``, hi: `Function \`autoBid\` likho. \`limits\` list \`{ who, max }\` aane ke order mein, \`start\` pehli price. Sabse badi limit jeete (barabar: jo pehle aaya), doosri badi limit plus 10 de, par apni limit se zyada nahi; akela: \`start\`. \`start\` se kam limits nahi ginte. Koi nahi: \`null\`. \`{ who, price }\` do.

- \`autoBid([{ who: 'A', max: 300 }, { who: 'B', max: 500 }, { who: 'C', max: 400 }], 100)\` → \`{ who: "B", price: 410 }\`
- \`autoBid([{ who: 'A', max: 300 }, { who: 'B', max: 300 }], 100)\` → \`{ who: "A", price: 300 }\`` }, starter: `function autoBid(limits, start) {
  
}`, solution: `function autoBid(limits, start) {
  const ok = limits
    .filter((l) => l.max >= start)
    .sort((a, b) => b.max - a.max);
  if (!ok.length) return null;
  return {
    who: ok[0].who,
    price: ok[1] ? Math.min(ok[0].max, ok[1].max + 10) : start,
  };
}`, test: `return jsx({"f":"autoBid","args":["[{ who: 'A', max: 300 }, { who: 'B', max: 500 }, { who: 'C', max: 400 }], 100","[{ who: 'A', max: 300 }, { who: 'B', max: 300 }], 100","[{ who: 'A', max: 150 }], 100","[{ who: 'A', max: 50 }], 100"]},[["{ who: \\"B\\", price: 410 }","{ price: 410, who: \\"B\\" }"],["{ who: \\"A\\", price: 300 }","{ price: 300, who: \\"A\\" }"],["{ who: \\"A\\", price: 100 }","{ price: 100, who: \\"A\\" }"],"null"]);` } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `clock(ms)` gives the remaining time: `1:05` (minutes:seconds, rounded up), from one hour on `2 h 5 min`, from two days on `3 days`; at 0 and below `ended`.', hi: '**Step 1.** `clock(ms)` bacha time de: `1:05` (minutes:seconds, upar round), ek ghante se `2 h 5 min`, do din se `3 days`; 0 aur usse kam `ended`.' }, html: `<style data-cs>
@layer base {
  html { background: #1d1a16; }
  body { margin: 0; padding: 14px; color: #f7f1e6; font-family: Georgia, 'Times New Roman', serif; }
  .lot { max-width: 420px; margin: auto; border-radius: 6px; background: #2a251f; overflow: hidden; }
  .lot img { display: block; width: 100%; height: 220px; object-fit: cover; }
  .in { padding: 18px; } h2 { margin: 0 0 14px; font-weight: 400; font-size: 28px; }
  .row { display: flex; justify-content: space-between; margin: 0 0 16px; color: #bfae91; } .row b { display: block; color: #f0c674; font-size: 27px; font-weight: 400; font-variant-numeric: tabular-nums; }
  form { display: flex; gap: 8px; } input { flex: 1; min-width: 0; padding: 13px; border: 1px solid #5d5140; border-radius: 4px; background: #1d1a16; color: inherit; font: inherit; }
  button { padding: 13px 24px; border: 0; border-radius: 4px; background: #f0c674; color: #2a251f; font: inherit; font-weight: 700; } button:disabled { opacity: .4; }
  #info { min-height: 22px; color: #f0c674; } #log { margin: 0; padding: 0; list-style: none; } #log li { padding: 8px 0; border-top: 1px solid #453c30; color: #d6c8ae; }
}
</style>
<article class="lot"><img src="photos/cameras.jpg" alt="Three old cameras"><div class="in"><h2>Three old cameras</h2><p class="row"><span>Now<b id="price"></b></span><span>Ends in<b id="clock"></b></span></p><form id="f"><input id="bid" type="number" inputmode="numeric" aria-label="Your bid"><button>Bid</button></form><p id="info"></p><ul id="log"></ul></div></article>`, starter: `const $ = (selector) => document.querySelector(selector);
const bids = [{ who: 'Mia', price: 1200 }];
let endsAt = Date.now() + 65_000;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const bids = [{ who: 'Mia', price: 1200 }];
let endsAt = Date.now() + 65_000;

function clock(ms) {
  const s = Math.ceil(ms / 1000);
  if (s <= 0) return 'ended';
  if (s >= 2 * 86400) return \`\${Math.floor(s / 86400)} days\`;
  if (s >= 3600)
    return \`\${Math.floor(s / 3600)} h \${Math.floor((s % 3600) / 60)} min\`;
  return \`\${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
}`, test: 'return jsx({"do":[["x","[clock(65000), clock(400), clock(7500000), clock(3 * 86400000), clock(0), clock(3599000)]"]]},["[\\"1:05\\", \\"0:01\\", \\"2 h 5 min\\", \\"3 days\\", \\"ended\\", \\"59:59\\"]"]);' } },
    { exercise: { task: { en: '**Step 2.** `render()` shows the highest bid as `₹1,200` in `#price`, all bids in `#log`, newest first (`Mia: ₹1,200`), and sets the smallest allowed next bid (+ 50) as `min` and `value` of `#bid`. Call it.', hi: '**Step 2.** `render()` sabse badi boli `₹1,200` `#price` mein, saari `#log` mein, nayi pehle (`Mia: ₹1,200`), aur sabse chhoti allowed agli (+ 50) `#bid` ka `min` aur `value`. Call karo.' }, html: `<style data-cs>
@layer base {
  html { background: #1d1a16; }
  body { margin: 0; padding: 14px; color: #f7f1e6; font-family: Georgia, 'Times New Roman', serif; }
  .lot { max-width: 420px; margin: auto; border-radius: 6px; background: #2a251f; overflow: hidden; }
  .lot img { display: block; width: 100%; height: 220px; object-fit: cover; }
  .in { padding: 18px; } h2 { margin: 0 0 14px; font-weight: 400; font-size: 28px; }
  .row { display: flex; justify-content: space-between; margin: 0 0 16px; color: #bfae91; } .row b { display: block; color: #f0c674; font-size: 27px; font-weight: 400; font-variant-numeric: tabular-nums; }
  form { display: flex; gap: 8px; } input { flex: 1; min-width: 0; padding: 13px; border: 1px solid #5d5140; border-radius: 4px; background: #1d1a16; color: inherit; font: inherit; }
  button { padding: 13px 24px; border: 0; border-radius: 4px; background: #f0c674; color: #2a251f; font: inherit; font-weight: 700; } button:disabled { opacity: .4; }
  #info { min-height: 22px; color: #f0c674; } #log { margin: 0; padding: 0; list-style: none; } #log li { padding: 8px 0; border-top: 1px solid #453c30; color: #d6c8ae; }
}
</style>
<article class="lot"><img src="photos/cameras.jpg" alt="Three old cameras"><div class="in"><h2>Three old cameras</h2><p class="row"><span>Now<b id="price"></b></span><span>Ends in<b id="clock"></b></span></p><form id="f"><input id="bid" type="number" inputmode="numeric" aria-label="Your bid"><button>Bid</button></form><p id="info"></p><ul id="log"></ul></div></article>`, starter: `const $ = (selector) => document.querySelector(selector);
const bids = [{ who: 'Mia', price: 1200 }];
let endsAt = Date.now() + 65_000;

function clock(ms) {
  const s = Math.ceil(ms / 1000);
  if (s <= 0) return 'ended';
  if (s >= 2 * 86400) return \`\${Math.floor(s / 86400)} days\`;
  if (s >= 3600)
    return \`\${Math.floor(s / 3600)} h \${Math.floor((s % 3600) / 60)} min\`;
  return \`\${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const bids = [{ who: 'Mia', price: 1200 }];
let endsAt = Date.now() + 65_000;

function clock(ms) {
  const s = Math.ceil(ms / 1000);
  if (s <= 0) return 'ended';
  if (s >= 2 * 86400) return \`\${Math.floor(s / 86400)} days\`;
  if (s >= 3600)
    return \`\${Math.floor(s / 3600)} h \${Math.floor((s % 3600) / 60)} min\`;
  return \`\${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
}

const money = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
function render() {
  const top = bids.at(-1).price;
  $('#price').textContent = money(top);
  $('#log').replaceChildren(
    ...bids
      .toReversed()
      .map((b) =>
        Object.assign(document.createElement('li'), {
          textContent: \`\${b.who}: \${money(b.price)}\`,
        }),
      ),
  );
  $('#bid').min = top + 50;
  $('#bid').value = top + 50;
}
render();`, test: `return jsx({"do":[["x","[see('#price'), see('#log li'), document.querySelector('#bid').value, document.querySelector('#bid').min]"]]},["[\\"₹1,200\\", \\"Mia: ₹1,200\\", \\"1250\\", \\"1250\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** Sending the form: too low: `#info` says `At least ₹1,250`; otherwise the bid of `You` is added and `#info` says `You lead`. If fewer than 30 seconds are left, the end moves to 30 seconds from now (so nobody wins by clicking in the last moment).', hi: '**Step 3.** Form bhejna: kam ho toh `#info` `At least ₹1,250`; warna `You` ki boli jude, `#info` `You lead`. 30 second se kam bache ho toh ant ab se 30 second (aakhri pal ka click na jeete).' }, html: `<style data-cs>
@layer base {
  html { background: #1d1a16; }
  body { margin: 0; padding: 14px; color: #f7f1e6; font-family: Georgia, 'Times New Roman', serif; }
  .lot { max-width: 420px; margin: auto; border-radius: 6px; background: #2a251f; overflow: hidden; }
  .lot img { display: block; width: 100%; height: 220px; object-fit: cover; }
  .in { padding: 18px; } h2 { margin: 0 0 14px; font-weight: 400; font-size: 28px; }
  .row { display: flex; justify-content: space-between; margin: 0 0 16px; color: #bfae91; } .row b { display: block; color: #f0c674; font-size: 27px; font-weight: 400; font-variant-numeric: tabular-nums; }
  form { display: flex; gap: 8px; } input { flex: 1; min-width: 0; padding: 13px; border: 1px solid #5d5140; border-radius: 4px; background: #1d1a16; color: inherit; font: inherit; }
  button { padding: 13px 24px; border: 0; border-radius: 4px; background: #f0c674; color: #2a251f; font: inherit; font-weight: 700; } button:disabled { opacity: .4; }
  #info { min-height: 22px; color: #f0c674; } #log { margin: 0; padding: 0; list-style: none; } #log li { padding: 8px 0; border-top: 1px solid #453c30; color: #d6c8ae; }
}
</style>
<article class="lot"><img src="photos/cameras.jpg" alt="Three old cameras"><div class="in"><h2>Three old cameras</h2><p class="row"><span>Now<b id="price"></b></span><span>Ends in<b id="clock"></b></span></p><form id="f"><input id="bid" type="number" inputmode="numeric" aria-label="Your bid"><button>Bid</button></form><p id="info"></p><ul id="log"></ul></div></article>`, starter: `const $ = (selector) => document.querySelector(selector);
const bids = [{ who: 'Mia', price: 1200 }];
let endsAt = Date.now() + 65_000;

function clock(ms) {
  const s = Math.ceil(ms / 1000);
  if (s <= 0) return 'ended';
  if (s >= 2 * 86400) return \`\${Math.floor(s / 86400)} days\`;
  if (s >= 3600)
    return \`\${Math.floor(s / 3600)} h \${Math.floor((s % 3600) / 60)} min\`;
  return \`\${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
}

const money = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
function render() {
  const top = bids.at(-1).price;
  $('#price').textContent = money(top);
  $('#log').replaceChildren(
    ...bids
      .toReversed()
      .map((b) =>
        Object.assign(document.createElement('li'), {
          textContent: \`\${b.who}: \${money(b.price)}\`,
        }),
      ),
  );
  $('#bid').min = top + 50;
  $('#bid').value = top + 50;
}
render();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const bids = [{ who: 'Mia', price: 1200 }];
let endsAt = Date.now() + 65_000;

function clock(ms) {
  const s = Math.ceil(ms / 1000);
  if (s <= 0) return 'ended';
  if (s >= 2 * 86400) return \`\${Math.floor(s / 86400)} days\`;
  if (s >= 3600)
    return \`\${Math.floor(s / 3600)} h \${Math.floor((s % 3600) / 60)} min\`;
  return \`\${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
}

const money = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
function render() {
  const top = bids.at(-1).price;
  $('#price').textContent = money(top);
  $('#log').replaceChildren(
    ...bids
      .toReversed()
      .map((b) =>
        Object.assign(document.createElement('li'), {
          textContent: \`\${b.who}: \${money(b.price)}\`,
        }),
      ),
  );
  $('#bid').min = top + 50;
  $('#bid').value = top + 50;
}
render();

$('#f').noValidate = true;
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  const price = Number($('#bid').value);
  const least = bids.at(-1).price + 50;
  if (price < least) {
    $('#info').textContent = \`At least \${money(least)}\`;
    return;
  }
  bids.push({ who: 'You', price });
  endsAt = Math.max(endsAt, Date.now() + 30_000);
  render();
  $('#info').textContent = 'You lead';
});`, test: `return jsx({"do":[["input","#bid","1210"],["submit","#f"],["see","#info"],["input","#bid","1500"],["submit","#f"],["x","[see('#info'), see('#price'), see('#log li'), document.querySelector('#bid').value]"],["x","(() => { endsAt = Date.now() + 5000; document.querySelector('#f').requestSubmit(); return endsAt - Date.now() > 29000; })()"]]},["\\"At least ₹1,250\\"","[\\"You lead\\", \\"₹1,500\\", [\\"You: ₹1,500\\", \\"Mia: ₹1,200\\"], \\"1550\\"]","true"]);` } },
    { exercise: { task: { en: '**Step 4.** `tick()` shows the time in `#clock` and runs every 250 ms. After the end the button is `disabled` and `#info` says `Sold to You for ₹1,500`.', hi: '**Step 4.** `tick()` time `#clock` mein dikhaye, har 250 ms chale. Ant ke baad button `disabled`, `#info` `Sold to You for ₹1,500`.' }, html: `<style data-cs>
@layer base {
  html { background: #1d1a16; }
  body { margin: 0; padding: 14px; color: #f7f1e6; font-family: Georgia, 'Times New Roman', serif; }
  .lot { max-width: 420px; margin: auto; border-radius: 6px; background: #2a251f; overflow: hidden; }
  .lot img { display: block; width: 100%; height: 220px; object-fit: cover; }
  .in { padding: 18px; } h2 { margin: 0 0 14px; font-weight: 400; font-size: 28px; }
  .row { display: flex; justify-content: space-between; margin: 0 0 16px; color: #bfae91; } .row b { display: block; color: #f0c674; font-size: 27px; font-weight: 400; font-variant-numeric: tabular-nums; }
  form { display: flex; gap: 8px; } input { flex: 1; min-width: 0; padding: 13px; border: 1px solid #5d5140; border-radius: 4px; background: #1d1a16; color: inherit; font: inherit; }
  button { padding: 13px 24px; border: 0; border-radius: 4px; background: #f0c674; color: #2a251f; font: inherit; font-weight: 700; } button:disabled { opacity: .4; }
  #info { min-height: 22px; color: #f0c674; } #log { margin: 0; padding: 0; list-style: none; } #log li { padding: 8px 0; border-top: 1px solid #453c30; color: #d6c8ae; }
}
</style>
<article class="lot"><img src="photos/cameras.jpg" alt="Three old cameras"><div class="in"><h2>Three old cameras</h2><p class="row"><span>Now<b id="price"></b></span><span>Ends in<b id="clock"></b></span></p><form id="f"><input id="bid" type="number" inputmode="numeric" aria-label="Your bid"><button>Bid</button></form><p id="info"></p><ul id="log"></ul></div></article>`, starter: `const $ = (selector) => document.querySelector(selector);
const bids = [{ who: 'Mia', price: 1200 }];
let endsAt = Date.now() + 65_000;

function clock(ms) {
  const s = Math.ceil(ms / 1000);
  if (s <= 0) return 'ended';
  if (s >= 2 * 86400) return \`\${Math.floor(s / 86400)} days\`;
  if (s >= 3600)
    return \`\${Math.floor(s / 3600)} h \${Math.floor((s % 3600) / 60)} min\`;
  return \`\${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
}

const money = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
function render() {
  const top = bids.at(-1).price;
  $('#price').textContent = money(top);
  $('#log').replaceChildren(
    ...bids
      .toReversed()
      .map((b) =>
        Object.assign(document.createElement('li'), {
          textContent: \`\${b.who}: \${money(b.price)}\`,
        }),
      ),
  );
  $('#bid').min = top + 50;
  $('#bid').value = top + 50;
}
render();

$('#f').noValidate = true;
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  const price = Number($('#bid').value);
  const least = bids.at(-1).price + 50;
  if (price < least) {
    $('#info').textContent = \`At least \${money(least)}\`;
    return;
  }
  bids.push({ who: 'You', price });
  endsAt = Math.max(endsAt, Date.now() + 30_000);
  render();
  $('#info').textContent = 'You lead';
});

// Step 4: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const bids = [{ who: 'Mia', price: 1200 }];
let endsAt = Date.now() + 65_000;

function clock(ms) {
  const s = Math.ceil(ms / 1000);
  if (s <= 0) return 'ended';
  if (s >= 2 * 86400) return \`\${Math.floor(s / 86400)} days\`;
  if (s >= 3600)
    return \`\${Math.floor(s / 3600)} h \${Math.floor((s % 3600) / 60)} min\`;
  return \`\${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
}

const money = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
function render() {
  const top = bids.at(-1).price;
  $('#price').textContent = money(top);
  $('#log').replaceChildren(
    ...bids
      .toReversed()
      .map((b) =>
        Object.assign(document.createElement('li'), {
          textContent: \`\${b.who}: \${money(b.price)}\`,
        }),
      ),
  );
  $('#bid').min = top + 50;
  $('#bid').value = top + 50;
}
render();

$('#f').noValidate = true;
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  const price = Number($('#bid').value);
  const least = bids.at(-1).price + 50;
  if (price < least) {
    $('#info').textContent = \`At least \${money(least)}\`;
    return;
  }
  bids.push({ who: 'You', price });
  endsAt = Math.max(endsAt, Date.now() + 30_000);
  render();
  $('#info').textContent = 'You lead';
});

function tick() {
  const left = endsAt - Date.now();
  $('#clock').textContent = clock(left);
  if (left > 0) return;
  $('#f button').disabled = true;
  const { who, price } = bids.at(-1);
  $('#info').textContent = \`Sold to \${who} for \${money(price)}\`;
}
tick();
setInterval(tick, 250);`, test: `return jsx({"do":[["x","/^1:0[3-5]$/.test(see('#clock'))"],["x","(() => { endsAt = Date.now() - 1; tick(); return [see('#clock'), see('#info'), document.querySelector('#f button').disabled]; })()"]]},["true","[\\"ended\\", \\"Sold to Mia for ₹1,200\\", true]"]);` } },
    { en: '**On the server**: the time of the server counts, not the one of the browser. All visitors get a new bid at once by **WebSocket** or **Server-Sent Events**. Two bids in the same millisecond: the database takes them one after the other (`UPDATE lots SET price = 1500 WHERE id = 7 AND price < 1500`: if no row changed, somebody was faster).', hi: '**Server par**: server ka time gina jaata hai, browser ka nahi. Nayi boli sab visitors ko turant **WebSocket** ya **Server-Sent Events** se. Ek hi millisecond mein do boliyan: database ek ke baad ek le (`UPDATE lots SET price = 1500 WHERE id = 7 AND price < 1500`: koi row nahi badli toh koi aur tez tha).' },
  ],
};
