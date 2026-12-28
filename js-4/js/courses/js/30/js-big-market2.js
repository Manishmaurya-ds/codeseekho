export default {
  id: 'js-big-market2',
  title: { en: 'Marketplace: product page and order', hi: 'Marketplace: product page aur order' },
  blocks: [
    { en: 'The second important page: **one** product. Pictures, delivery date, variants, reviews and "bought together". Then the way of the order: `ordered → packed → sent → delivered`.', hi: 'Doosra zaroori page: **ek** product. Photos, delivery date, variants, reviews aur "saath kharida". Phir order ka raasta: `ordered → packed → sent → delivered`.' },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** **Pictures.** One `<button><img src="photos/….jpg" alt=""></button>` per picture in `#small`; a click shows the picture in `#main`, the chosen button has the class `on` (at the start the first).', hi: '**Step 1.** **Photos.** `#small` mein har photo ka `<button><img src="photos/….jpg" alt=""></button>`; click `#main` mein dikhaye, chune button par class `on` (shuru mein pehla).' }, html: `<style data-cs>
@layer base {
  html { background: white; }
  body { max-width: 440px; margin: auto; padding: 16px; color: #16213a; font-family: system-ui, sans-serif; }
  #main { width: 100%; height: 250px; border-radius: 18px; object-fit: cover; }
  #small { display: flex; gap: 8px; margin-top: 8px; }
  #small button { width: 62px; height: 50px; padding: 0; border: 2px solid transparent; border-radius: 10px; overflow: hidden; }
  #small img { width: 100%; height: 100%; object-fit: cover; }
  #small .on { border-color: #ff9d2e; }
  h1 { margin: 16px 0 8px; font-size: 25px; }
  #colours { display: flex; gap: 8px; }
  #colours button { padding: 9px 15px; border: 1.5px solid #cfd6e4; border-radius: 11px; background: white; font-size: 15px; }
  #colours .on { border-color: #13294b; background: #13294b; color: white; }
  #colours button:disabled { opacity: .4; text-decoration: line-through; }
  #price { margin: 14px 0 4px; font-size: 28px; font-weight: 700; }
  #when { margin: 0 0 14px; color: #12805c; }
  #buy { width: 100%; padding: 15px; border: 0; border-radius: 14px; background: #ff9d2e; font-size: 17px; font-weight: 700; }
  #bars { display: grid; gap: 7px; }
  #bars div { display: grid; grid-template-columns: 34px 1fr 44px; gap: 10px; align-items: center; }
  #bars i { height: 10px; border-radius: 9px; background: linear-gradient(90deg, #ff9d2e var(--p), #e8ecf3 0); }
  #way { display: flex; padding: 0; list-style: none; }
  #way li { flex: 1; padding-top: 12px; border-top: 5px solid #e8ecf3; color: #8893a8; font-size: 14px; }
  #way .done { border-color: #12805c; color: #16213a; }
}
</style>
<div class="pics"><img id="main" src="photos/headphones.jpg" alt="Studio headphones"><div id="small"></div></div>
<h1>Studio headphones</h1>
<div id="colours"></div>
<p id="price"></p>
<p id="when"></p>
<button id="buy">Buy now</button>
<h2>Reviews</h2>
<div id="bars"></div>
<ol id="way"></ol>`, starter: `const $ = (selector) => document.querySelector(selector);
const item = {
  pics: ['headphones', 'desk', 'room'],
  variants: [
    { colour: 'Black', price: 4990, stock: 12 },
    { colour: 'Silver', price: 5290, stock: 3 },
    { colour: 'Red', price: 5490, stock: 0 },
  ],
  votes: { 5: 60, 4: 25, 3: 10, 2: 1, 1: 4 },
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const item = {
  pics: ['headphones', 'desk', 'room'],
  variants: [
    { colour: 'Black', price: 4990, stock: 12 },
    { colour: 'Silver', price: 5290, stock: 3 },
    { colour: 'Red', price: 5490, stock: 0 },
  ],
  votes: { 5: 60, 4: 25, 3: 10, 2: 1, 1: 4 },
};

$('#small').innerHTML = item.pics
  .map((p) => \`<button><img src="photos/\${p}.jpg" alt=""></button>\`)
  .join('');
function showPicture(i) {
  $('#main').src = \`photos/\${item.pics[i]}.jpg\`;
  [...$('#small').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
}
[...$('#small').children].forEach((b, i) =>
  b.addEventListener('click', () => showPicture(i)),
);
showPicture(0);`, test: `return jsx({"do":[["x","[document.querySelector('#main').getAttribute('src'), document.querySelectorAll('#small button').length]"],["click","#small button:nth-child(2)"],["x","[document.querySelector('#main').getAttribute('src'), [...document.querySelectorAll('#small button')].map((b) => b.className)]"]]},["[\\"photos/headphones.jpg\\", 3]","[\\"photos/desk.jpg\\", [\\"\\", \\"on\\", \\"\\"]]"]);` } },
    { exercise: { task: { en: '**Step 2.** **Variants.** `#colours` gets a button per variant; no stock: `disabled`. `choose(i)` marks it (`on`) and writes the price (`₹4,990`) into `#price`; with fewer than 5 left ` (only 3 left)` follows. Start with 0.', hi: '**Step 2.** **Variants.** `#colours` mein har variant ka button; stock nahi: `disabled`. `choose(i)` mark kare (`on`), price (`₹4,990`) `#price` mein; 5 se kam bache toh ` (only 3 left)`. 0 se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: white; }
  body { max-width: 440px; margin: auto; padding: 16px; color: #16213a; font-family: system-ui, sans-serif; }
  #main { width: 100%; height: 250px; border-radius: 18px; object-fit: cover; }
  #small { display: flex; gap: 8px; margin-top: 8px; }
  #small button { width: 62px; height: 50px; padding: 0; border: 2px solid transparent; border-radius: 10px; overflow: hidden; }
  #small img { width: 100%; height: 100%; object-fit: cover; }
  #small .on { border-color: #ff9d2e; }
  h1 { margin: 16px 0 8px; font-size: 25px; }
  #colours { display: flex; gap: 8px; }
  #colours button { padding: 9px 15px; border: 1.5px solid #cfd6e4; border-radius: 11px; background: white; font-size: 15px; }
  #colours .on { border-color: #13294b; background: #13294b; color: white; }
  #colours button:disabled { opacity: .4; text-decoration: line-through; }
  #price { margin: 14px 0 4px; font-size: 28px; font-weight: 700; }
  #when { margin: 0 0 14px; color: #12805c; }
  #buy { width: 100%; padding: 15px; border: 0; border-radius: 14px; background: #ff9d2e; font-size: 17px; font-weight: 700; }
  #bars { display: grid; gap: 7px; }
  #bars div { display: grid; grid-template-columns: 34px 1fr 44px; gap: 10px; align-items: center; }
  #bars i { height: 10px; border-radius: 9px; background: linear-gradient(90deg, #ff9d2e var(--p), #e8ecf3 0); }
  #way { display: flex; padding: 0; list-style: none; }
  #way li { flex: 1; padding-top: 12px; border-top: 5px solid #e8ecf3; color: #8893a8; font-size: 14px; }
  #way .done { border-color: #12805c; color: #16213a; }
}
</style>
<div class="pics"><img id="main" src="photos/headphones.jpg" alt="Studio headphones"><div id="small"></div></div>
<h1>Studio headphones</h1>
<div id="colours"></div>
<p id="price"></p>
<p id="when"></p>
<button id="buy">Buy now</button>
<h2>Reviews</h2>
<div id="bars"></div>
<ol id="way"></ol>`, starter: `const $ = (selector) => document.querySelector(selector);
const item = {
  pics: ['headphones', 'desk', 'room'],
  variants: [
    { colour: 'Black', price: 4990, stock: 12 },
    { colour: 'Silver', price: 5290, stock: 3 },
    { colour: 'Red', price: 5490, stock: 0 },
  ],
  votes: { 5: 60, 4: 25, 3: 10, 2: 1, 1: 4 },
};

$('#small').innerHTML = item.pics
  .map((p) => \`<button><img src="photos/\${p}.jpg" alt=""></button>\`)
  .join('');
function showPicture(i) {
  $('#main').src = \`photos/\${item.pics[i]}.jpg\`;
  [...$('#small').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
}
[...$('#small').children].forEach((b, i) =>
  b.addEventListener('click', () => showPicture(i)),
);
showPicture(0);

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const item = {
  pics: ['headphones', 'desk', 'room'],
  variants: [
    { colour: 'Black', price: 4990, stock: 12 },
    { colour: 'Silver', price: 5290, stock: 3 },
    { colour: 'Red', price: 5490, stock: 0 },
  ],
  votes: { 5: 60, 4: 25, 3: 10, 2: 1, 1: 4 },
};

$('#small').innerHTML = item.pics
  .map((p) => \`<button><img src="photos/\${p}.jpg" alt=""></button>\`)
  .join('');
function showPicture(i) {
  $('#main').src = \`photos/\${item.pics[i]}.jpg\`;
  [...$('#small').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
}
[...$('#small').children].forEach((b, i) =>
  b.addEventListener('click', () => showPicture(i)),
);
showPicture(0);

$('#colours').replaceChildren(
  ...item.variants.map((v, i) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: v.colour,
      disabled: v.stock === 0,
    });
    b.addEventListener('click', () => choose(i));
    return b;
  }),
);
function choose(i) {
  const v = item.variants[i];
  [...$('#colours').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
  $('#price').textContent =
    \`₹\${v.price.toLocaleString('en-IN')}\${v.stock < 5 ? \` (only \${v.stock} left)\` : ''}\`;
}
choose(0);`, test: `return jsx({"do":[["x","[see('#price'), see('#colours button:disabled')]"],["click","#colours button:nth-child(2)"],["x","[see('#price'), see('#colours .on')]"]]},["[\\"₹4,990\\", \\"Red\\"]","[\\"₹5,290 (only 3 left)\\", \\"Silver\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** **When does it arrive?** `arrival(date, days)`: orders after 14:00 begin on the next day; then `days` working days are counted (Saturday counts, Sunday does not). Give the text `Tue, 3 Mar`. Show for now and 2 days: `Arrives: …` in `#when`.', hi: '**Step 3.** **Kab aayega?** `arrival(date, days)`: 14:00 ke baad ke orders agle din se; phir `days` working days gino (Saturday haan, Sunday nahi). Text `Tue, 3 Mar`. Abhi aur 2 days ke liye `#when` mein `Arrives: …`.' }, html: `<style data-cs>
@layer base {
  html { background: white; }
  body { max-width: 440px; margin: auto; padding: 16px; color: #16213a; font-family: system-ui, sans-serif; }
  #main { width: 100%; height: 250px; border-radius: 18px; object-fit: cover; }
  #small { display: flex; gap: 8px; margin-top: 8px; }
  #small button { width: 62px; height: 50px; padding: 0; border: 2px solid transparent; border-radius: 10px; overflow: hidden; }
  #small img { width: 100%; height: 100%; object-fit: cover; }
  #small .on { border-color: #ff9d2e; }
  h1 { margin: 16px 0 8px; font-size: 25px; }
  #colours { display: flex; gap: 8px; }
  #colours button { padding: 9px 15px; border: 1.5px solid #cfd6e4; border-radius: 11px; background: white; font-size: 15px; }
  #colours .on { border-color: #13294b; background: #13294b; color: white; }
  #colours button:disabled { opacity: .4; text-decoration: line-through; }
  #price { margin: 14px 0 4px; font-size: 28px; font-weight: 700; }
  #when { margin: 0 0 14px; color: #12805c; }
  #buy { width: 100%; padding: 15px; border: 0; border-radius: 14px; background: #ff9d2e; font-size: 17px; font-weight: 700; }
  #bars { display: grid; gap: 7px; }
  #bars div { display: grid; grid-template-columns: 34px 1fr 44px; gap: 10px; align-items: center; }
  #bars i { height: 10px; border-radius: 9px; background: linear-gradient(90deg, #ff9d2e var(--p), #e8ecf3 0); }
  #way { display: flex; padding: 0; list-style: none; }
  #way li { flex: 1; padding-top: 12px; border-top: 5px solid #e8ecf3; color: #8893a8; font-size: 14px; }
  #way .done { border-color: #12805c; color: #16213a; }
}
</style>
<div class="pics"><img id="main" src="photos/headphones.jpg" alt="Studio headphones"><div id="small"></div></div>
<h1>Studio headphones</h1>
<div id="colours"></div>
<p id="price"></p>
<p id="when"></p>
<button id="buy">Buy now</button>
<h2>Reviews</h2>
<div id="bars"></div>
<ol id="way"></ol>`, starter: `const $ = (selector) => document.querySelector(selector);
const item = {
  pics: ['headphones', 'desk', 'room'],
  variants: [
    { colour: 'Black', price: 4990, stock: 12 },
    { colour: 'Silver', price: 5290, stock: 3 },
    { colour: 'Red', price: 5490, stock: 0 },
  ],
  votes: { 5: 60, 4: 25, 3: 10, 2: 1, 1: 4 },
};

$('#small').innerHTML = item.pics
  .map((p) => \`<button><img src="photos/\${p}.jpg" alt=""></button>\`)
  .join('');
function showPicture(i) {
  $('#main').src = \`photos/\${item.pics[i]}.jpg\`;
  [...$('#small').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
}
[...$('#small').children].forEach((b, i) =>
  b.addEventListener('click', () => showPicture(i)),
);
showPicture(0);

$('#colours').replaceChildren(
  ...item.variants.map((v, i) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: v.colour,
      disabled: v.stock === 0,
    });
    b.addEventListener('click', () => choose(i));
    return b;
  }),
);
function choose(i) {
  const v = item.variants[i];
  [...$('#colours').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
  $('#price').textContent =
    \`₹\${v.price.toLocaleString('en-IN')}\${v.stock < 5 ? \` (only \${v.stock} left)\` : ''}\`;
}
choose(0);

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const item = {
  pics: ['headphones', 'desk', 'room'],
  variants: [
    { colour: 'Black', price: 4990, stock: 12 },
    { colour: 'Silver', price: 5290, stock: 3 },
    { colour: 'Red', price: 5490, stock: 0 },
  ],
  votes: { 5: 60, 4: 25, 3: 10, 2: 1, 1: 4 },
};

$('#small').innerHTML = item.pics
  .map((p) => \`<button><img src="photos/\${p}.jpg" alt=""></button>\`)
  .join('');
function showPicture(i) {
  $('#main').src = \`photos/\${item.pics[i]}.jpg\`;
  [...$('#small').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
}
[...$('#small').children].forEach((b, i) =>
  b.addEventListener('click', () => showPicture(i)),
);
showPicture(0);

$('#colours').replaceChildren(
  ...item.variants.map((v, i) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: v.colour,
      disabled: v.stock === 0,
    });
    b.addEventListener('click', () => choose(i));
    return b;
  }),
);
function choose(i) {
  const v = item.variants[i];
  [...$('#colours').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
  $('#price').textContent =
    \`₹\${v.price.toLocaleString('en-IN')}\${v.stock < 5 ? \` (only \${v.stock} left)\` : ''}\`;
}
choose(0);

function arrival(date, days) {
  const d = new Date(date);
  if (d.getHours() >= 14) d.setDate(d.getDate() + 1);
  for (let left = days; left > 0;) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) left--;
  }
  const name = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][
    d.getDay()
  ];
  const month = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ][d.getMonth()];
  return \`\${name}, \${d.getDate()} \${month}\`;
}
$('#when').textContent = \`Arrives: \${arrival(new Date(), 2)}\`;`, test: `return jsx({"do":[["x","[arrival('2026-03-02T10:00', 1), arrival('2026-03-02T15:00', 1), arrival('2026-03-06T10:00', 2), arrival('2026-02-27T16:00', 1)]"],["x","see('#when').startsWith('Arrives: ')"]]},["[\\"Tue, 3 Mar\\", \\"Wed, 4 Mar\\", \\"Mon, 9 Mar\\", \\"Mon, 2 Mar\\"]","true"]);` } },
    { exercise: { task: { en: '**Step 4.** **Reviews.** `#bars`: for 5 down to 1 stars `<div><span>5 ★</span><i></i><b>60%</b></div>`; the share is rounded, and `--p` of `<i>` gets it as `60%`. In front of all: `<strong>4.4 of 5 (100 reviews)</strong>` (average with one digit).', hi: '**Step 4.** **Reviews.** `#bars`: 5 se 1 star tak `<div><span>5 ★</span><i></i><b>60%</b></div>`; hissa round, `<i>` ka `--p` `60%`. Sabse pehle: `<strong>4.4 of 5 (100 reviews)</strong>` (average ek digit).' }, html: `<style data-cs>
@layer base {
  html { background: white; }
  body { max-width: 440px; margin: auto; padding: 16px; color: #16213a; font-family: system-ui, sans-serif; }
  #main { width: 100%; height: 250px; border-radius: 18px; object-fit: cover; }
  #small { display: flex; gap: 8px; margin-top: 8px; }
  #small button { width: 62px; height: 50px; padding: 0; border: 2px solid transparent; border-radius: 10px; overflow: hidden; }
  #small img { width: 100%; height: 100%; object-fit: cover; }
  #small .on { border-color: #ff9d2e; }
  h1 { margin: 16px 0 8px; font-size: 25px; }
  #colours { display: flex; gap: 8px; }
  #colours button { padding: 9px 15px; border: 1.5px solid #cfd6e4; border-radius: 11px; background: white; font-size: 15px; }
  #colours .on { border-color: #13294b; background: #13294b; color: white; }
  #colours button:disabled { opacity: .4; text-decoration: line-through; }
  #price { margin: 14px 0 4px; font-size: 28px; font-weight: 700; }
  #when { margin: 0 0 14px; color: #12805c; }
  #buy { width: 100%; padding: 15px; border: 0; border-radius: 14px; background: #ff9d2e; font-size: 17px; font-weight: 700; }
  #bars { display: grid; gap: 7px; }
  #bars div { display: grid; grid-template-columns: 34px 1fr 44px; gap: 10px; align-items: center; }
  #bars i { height: 10px; border-radius: 9px; background: linear-gradient(90deg, #ff9d2e var(--p), #e8ecf3 0); }
  #way { display: flex; padding: 0; list-style: none; }
  #way li { flex: 1; padding-top: 12px; border-top: 5px solid #e8ecf3; color: #8893a8; font-size: 14px; }
  #way .done { border-color: #12805c; color: #16213a; }
}
</style>
<div class="pics"><img id="main" src="photos/headphones.jpg" alt="Studio headphones"><div id="small"></div></div>
<h1>Studio headphones</h1>
<div id="colours"></div>
<p id="price"></p>
<p id="when"></p>
<button id="buy">Buy now</button>
<h2>Reviews</h2>
<div id="bars"></div>
<ol id="way"></ol>`, starter: `const $ = (selector) => document.querySelector(selector);
const item = {
  pics: ['headphones', 'desk', 'room'],
  variants: [
    { colour: 'Black', price: 4990, stock: 12 },
    { colour: 'Silver', price: 5290, stock: 3 },
    { colour: 'Red', price: 5490, stock: 0 },
  ],
  votes: { 5: 60, 4: 25, 3: 10, 2: 1, 1: 4 },
};

$('#small').innerHTML = item.pics
  .map((p) => \`<button><img src="photos/\${p}.jpg" alt=""></button>\`)
  .join('');
function showPicture(i) {
  $('#main').src = \`photos/\${item.pics[i]}.jpg\`;
  [...$('#small').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
}
[...$('#small').children].forEach((b, i) =>
  b.addEventListener('click', () => showPicture(i)),
);
showPicture(0);

$('#colours').replaceChildren(
  ...item.variants.map((v, i) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: v.colour,
      disabled: v.stock === 0,
    });
    b.addEventListener('click', () => choose(i));
    return b;
  }),
);
function choose(i) {
  const v = item.variants[i];
  [...$('#colours').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
  $('#price').textContent =
    \`₹\${v.price.toLocaleString('en-IN')}\${v.stock < 5 ? \` (only \${v.stock} left)\` : ''}\`;
}
choose(0);

function arrival(date, days) {
  const d = new Date(date);
  if (d.getHours() >= 14) d.setDate(d.getDate() + 1);
  for (let left = days; left > 0;) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) left--;
  }
  const name = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][
    d.getDay()
  ];
  const month = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ][d.getMonth()];
  return \`\${name}, \${d.getDate()} \${month}\`;
}
$('#when').textContent = \`Arrives: \${arrival(new Date(), 2)}\`;

// Step 4: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const item = {
  pics: ['headphones', 'desk', 'room'],
  variants: [
    { colour: 'Black', price: 4990, stock: 12 },
    { colour: 'Silver', price: 5290, stock: 3 },
    { colour: 'Red', price: 5490, stock: 0 },
  ],
  votes: { 5: 60, 4: 25, 3: 10, 2: 1, 1: 4 },
};

$('#small').innerHTML = item.pics
  .map((p) => \`<button><img src="photos/\${p}.jpg" alt=""></button>\`)
  .join('');
function showPicture(i) {
  $('#main').src = \`photos/\${item.pics[i]}.jpg\`;
  [...$('#small').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
}
[...$('#small').children].forEach((b, i) =>
  b.addEventListener('click', () => showPicture(i)),
);
showPicture(0);

$('#colours').replaceChildren(
  ...item.variants.map((v, i) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: v.colour,
      disabled: v.stock === 0,
    });
    b.addEventListener('click', () => choose(i));
    return b;
  }),
);
function choose(i) {
  const v = item.variants[i];
  [...$('#colours').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
  $('#price').textContent =
    \`₹\${v.price.toLocaleString('en-IN')}\${v.stock < 5 ? \` (only \${v.stock} left)\` : ''}\`;
}
choose(0);

function arrival(date, days) {
  const d = new Date(date);
  if (d.getHours() >= 14) d.setDate(d.getDate() + 1);
  for (let left = days; left > 0;) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) left--;
  }
  const name = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][
    d.getDay()
  ];
  const month = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ][d.getMonth()];
  return \`\${name}, \${d.getDate()} \${month}\`;
}
$('#when').textContent = \`Arrives: \${arrival(new Date(), 2)}\`;

const all = Object.values(item.votes).reduce((a, n) => a + n, 0);
const average =
  Object.entries(item.votes).reduce(
    (sum, [stars, n]) => sum + stars * n,
    0,
  ) / all;
$('#bars').innerHTML =
  \`<strong>\${average.toFixed(1)} of 5 (\${all} reviews)</strong>\${[
    5, 4, 3, 2, 1,
  ]
    .map((s) => {
      const p = \`\${Math.round((item.votes[s] / all) * 100)}%\`;
      return \`<div><span>\${s} ★</span><i style="--p: \${p}"></i><b>\${p}</b></div>\`;
    })
    .join('')}\`;`, test: `return jsx({"do":[["x","[see('#bars strong'), see('#bars b'), document.querySelector('#bars i').style.getPropertyValue('--p')]"]]},["[\\"4.4 of 5 (100 reviews)\\", [\\"60%\\", \\"25%\\", \\"10%\\", \\"1%\\", \\"4%\\"], \\"60%\\"]"]);` } },
    { exercise: { task: { en: '**Step 5.** **The order.** `#buy` starts: `#way` shows `Ordered`, `Packed`, `Sent`, `Delivered` as `li`; every 80 ms one more gets the class `done` (the first at once). Meanwhile `#buy` is `disabled` and says `On its way …`, at the end `Delivered ✓`.', hi: '**Step 5.** **Order.** `#buy` shuru kare: `#way` mein `Ordered`, `Packed`, `Sent`, `Delivered` `li`; har 80 ms ek aur ko class `done` (pehla turant). Tab tak `#buy` `disabled`, likha `On its way …`, ant mein `Delivered ✓`.' }, html: `<style data-cs>
@layer base {
  html { background: white; }
  body { max-width: 440px; margin: auto; padding: 16px; color: #16213a; font-family: system-ui, sans-serif; }
  #main { width: 100%; height: 250px; border-radius: 18px; object-fit: cover; }
  #small { display: flex; gap: 8px; margin-top: 8px; }
  #small button { width: 62px; height: 50px; padding: 0; border: 2px solid transparent; border-radius: 10px; overflow: hidden; }
  #small img { width: 100%; height: 100%; object-fit: cover; }
  #small .on { border-color: #ff9d2e; }
  h1 { margin: 16px 0 8px; font-size: 25px; }
  #colours { display: flex; gap: 8px; }
  #colours button { padding: 9px 15px; border: 1.5px solid #cfd6e4; border-radius: 11px; background: white; font-size: 15px; }
  #colours .on { border-color: #13294b; background: #13294b; color: white; }
  #colours button:disabled { opacity: .4; text-decoration: line-through; }
  #price { margin: 14px 0 4px; font-size: 28px; font-weight: 700; }
  #when { margin: 0 0 14px; color: #12805c; }
  #buy { width: 100%; padding: 15px; border: 0; border-radius: 14px; background: #ff9d2e; font-size: 17px; font-weight: 700; }
  #bars { display: grid; gap: 7px; }
  #bars div { display: grid; grid-template-columns: 34px 1fr 44px; gap: 10px; align-items: center; }
  #bars i { height: 10px; border-radius: 9px; background: linear-gradient(90deg, #ff9d2e var(--p), #e8ecf3 0); }
  #way { display: flex; padding: 0; list-style: none; }
  #way li { flex: 1; padding-top: 12px; border-top: 5px solid #e8ecf3; color: #8893a8; font-size: 14px; }
  #way .done { border-color: #12805c; color: #16213a; }
}
</style>
<div class="pics"><img id="main" src="photos/headphones.jpg" alt="Studio headphones"><div id="small"></div></div>
<h1>Studio headphones</h1>
<div id="colours"></div>
<p id="price"></p>
<p id="when"></p>
<button id="buy">Buy now</button>
<h2>Reviews</h2>
<div id="bars"></div>
<ol id="way"></ol>`, starter: `const $ = (selector) => document.querySelector(selector);
const item = {
  pics: ['headphones', 'desk', 'room'],
  variants: [
    { colour: 'Black', price: 4990, stock: 12 },
    { colour: 'Silver', price: 5290, stock: 3 },
    { colour: 'Red', price: 5490, stock: 0 },
  ],
  votes: { 5: 60, 4: 25, 3: 10, 2: 1, 1: 4 },
};

$('#small').innerHTML = item.pics
  .map((p) => \`<button><img src="photos/\${p}.jpg" alt=""></button>\`)
  .join('');
function showPicture(i) {
  $('#main').src = \`photos/\${item.pics[i]}.jpg\`;
  [...$('#small').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
}
[...$('#small').children].forEach((b, i) =>
  b.addEventListener('click', () => showPicture(i)),
);
showPicture(0);

$('#colours').replaceChildren(
  ...item.variants.map((v, i) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: v.colour,
      disabled: v.stock === 0,
    });
    b.addEventListener('click', () => choose(i));
    return b;
  }),
);
function choose(i) {
  const v = item.variants[i];
  [...$('#colours').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
  $('#price').textContent =
    \`₹\${v.price.toLocaleString('en-IN')}\${v.stock < 5 ? \` (only \${v.stock} left)\` : ''}\`;
}
choose(0);

function arrival(date, days) {
  const d = new Date(date);
  if (d.getHours() >= 14) d.setDate(d.getDate() + 1);
  for (let left = days; left > 0;) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) left--;
  }
  const name = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][
    d.getDay()
  ];
  const month = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ][d.getMonth()];
  return \`\${name}, \${d.getDate()} \${month}\`;
}
$('#when').textContent = \`Arrives: \${arrival(new Date(), 2)}\`;

const all = Object.values(item.votes).reduce((a, n) => a + n, 0);
const average =
  Object.entries(item.votes).reduce(
    (sum, [stars, n]) => sum + stars * n,
    0,
  ) / all;
$('#bars').innerHTML =
  \`<strong>\${average.toFixed(1)} of 5 (\${all} reviews)</strong>\${[
    5, 4, 3, 2, 1,
  ]
    .map((s) => {
      const p = \`\${Math.round((item.votes[s] / all) * 100)}%\`;
      return \`<div><span>\${s} ★</span><i style="--p: \${p}"></i><b>\${p}</b></div>\`;
    })
    .join('')}\`;

// Step 5: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const item = {
  pics: ['headphones', 'desk', 'room'],
  variants: [
    { colour: 'Black', price: 4990, stock: 12 },
    { colour: 'Silver', price: 5290, stock: 3 },
    { colour: 'Red', price: 5490, stock: 0 },
  ],
  votes: { 5: 60, 4: 25, 3: 10, 2: 1, 1: 4 },
};

$('#small').innerHTML = item.pics
  .map((p) => \`<button><img src="photos/\${p}.jpg" alt=""></button>\`)
  .join('');
function showPicture(i) {
  $('#main').src = \`photos/\${item.pics[i]}.jpg\`;
  [...$('#small').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
}
[...$('#small').children].forEach((b, i) =>
  b.addEventListener('click', () => showPicture(i)),
);
showPicture(0);

$('#colours').replaceChildren(
  ...item.variants.map((v, i) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: v.colour,
      disabled: v.stock === 0,
    });
    b.addEventListener('click', () => choose(i));
    return b;
  }),
);
function choose(i) {
  const v = item.variants[i];
  [...$('#colours').children].forEach((b, k) =>
    b.classList.toggle('on', k === i),
  );
  $('#price').textContent =
    \`₹\${v.price.toLocaleString('en-IN')}\${v.stock < 5 ? \` (only \${v.stock} left)\` : ''}\`;
}
choose(0);

function arrival(date, days) {
  const d = new Date(date);
  if (d.getHours() >= 14) d.setDate(d.getDate() + 1);
  for (let left = days; left > 0;) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) left--;
  }
  const name = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][
    d.getDay()
  ];
  const month = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ][d.getMonth()];
  return \`\${name}, \${d.getDate()} \${month}\`;
}
$('#when').textContent = \`Arrives: \${arrival(new Date(), 2)}\`;

const all = Object.values(item.votes).reduce((a, n) => a + n, 0);
const average =
  Object.entries(item.votes).reduce(
    (sum, [stars, n]) => sum + stars * n,
    0,
  ) / all;
$('#bars').innerHTML =
  \`<strong>\${average.toFixed(1)} of 5 (\${all} reviews)</strong>\${[
    5, 4, 3, 2, 1,
  ]
    .map((s) => {
      const p = \`\${Math.round((item.votes[s] / all) * 100)}%\`;
      return \`<div><span>\${s} ★</span><i style="--p: \${p}"></i><b>\${p}</b></div>\`;
    })
    .join('')}\`;

$('#buy').addEventListener('click', async () => {
  $('#buy').disabled = true;
  $('#buy').textContent = 'On its way …';
  $('#way').innerHTML = ['Ordered', 'Packed', 'Sent', 'Delivered']
    .map((s) => \`<li>\${s}</li>\`)
    .join('');
  for (const li of $('#way').children) {
    li.classList.add('done');
    await new Promise((resolve) => setTimeout(resolve, 80));
  }
  $('#buy').textContent = 'Delivered ✓';
});`, test: `return jsx({"do":[["click","#buy"],["x","[see('#way li'), see('#way .done'), see('#buy')]"],["wait","500"],["x","[see('#way .done'), see('#buy'), document.querySelector('#buy').disabled]"]]},["[[\\"Ordered\\", \\"Packed\\", \\"Sent\\", \\"Delivered\\"], \\"Ordered\\", \\"On its way …\\"]","[[\\"Ordered\\", \\"Packed\\", \\"Sent\\", \\"Delivered\\"], \\"Delivered ✓\\", true]"]);` } },
    { h: { en: 'The database', hi: 'Database' } },
    { title: { en: 'The tables of a shop, with real SQL', hi: 'Shop ki tables, asli SQL' }, code: `CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER, stock INTEGER CHECK (stock >= 0));
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT, made TEXT);
CREATE TABLE lines (order_id INTEGER REFERENCES orders(id), product_id INTEGER REFERENCES products(id), pieces INTEGER, price INTEGER);

INSERT INTO products VALUES (1, 'Headphones', 4990, 12), (2, 'Watch', 8900, 3), (3, 'Cup', 340, 40);
INSERT INTO orders VALUES (1, 'Asha', '2026-03-01'), (2, 'Dev', '2026-03-01'), (3, 'Mia', '2026-03-02');
INSERT INTO lines VALUES (1, 1, 1, 4990), (1, 3, 2, 340), (2, 3, 1, 340), (3, 1, 1, 4990), (3, 3, 4, 340);

SELECT other.product_id, p.name, COUNT(*) AS together
FROM lines AS mine
JOIN lines AS other ON other.order_id = mine.order_id AND other.product_id <> mine.product_id
JOIN products AS p ON p.id = other.product_id
WHERE mine.product_id = 1
GROUP BY other.product_id
ORDER BY together DESC;`, lang: 'sql' },
    { how: { en: '"Customers who bought headphones also bought …": the table `lines` is joined with itself. The price stands in the line, too: if the product gets more expensive later, the old order must not change.', hi: '"Headphones lene walon ne ye bhi liya …": table `lines` khud se judti hai. Price line mein bhi: product baad mein mehnga ho toh purana order nahi badalna chahiye.' } },
    { exercise: { task: { en: `Write the function \`boughtWith\`. The same in JavaScript: \`orders\` is a list of lists of product names. Which products were bought together with \`name\`, most often first (equal: alphabetically)? At most 3.

- \`boughtWith([['cup', 'tea'], ['tea', 'cup', 'milk'], ['milk'], ['tea', 'honey']], 'tea')\` → \`["cup", "honey", "milk"]\`
- \`boughtWith([['a', 'b']], 'x')\` → \`[]\``, hi: `Function \`boughtWith\` likho. Wahi JavaScript mein: \`orders\` product naamon ki lists. \`name\` ke saath kya kharida gaya, sabse zyada pehle (barabar: alphabetically)? Zyada se zyada 3.

- \`boughtWith([['cup', 'tea'], ['tea', 'cup', 'milk'], ['milk'], ['tea', 'honey']], 'tea')\` → \`["cup", "honey", "milk"]\`
- \`boughtWith([['a', 'b']], 'x')\` → \`[]\`` }, starter: `function boughtWith(orders, name) {
  
}`, solution: `function boughtWith(orders, name) {
  const n = new Map();
  for (const o of orders)
    if (o.includes(name))
      for (const p of o) if (p !== name) n.set(p, (n.get(p) ?? 0) + 1);
  return [...n]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 3)
    .map(([p]) => p);
}`, test: `return jsx({"f":"boughtWith","args":["[['cup', 'tea'], ['tea', 'cup', 'milk'], ['milk'], ['tea', 'honey']], 'tea'","[['a', 'b']], 'x'","[['a', 'e', 'd'], ['a', 'c', 'b']], 'a'"]},["[\\"cup\\", \\"honey\\", \\"milk\\"]","[]","[\\"b\\", \\"c\\", \\"d\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`takeStock\`. Two customers want the last piece at the same time. The server handles the orders one after the other: \`stock\` is \`{ id: pieces }\`, \`orders\` a list \`{ who, id, pieces }\`. Give the names of those who get everything they want; the others get nothing.

- \`takeStock({ 1: 3 }, [{ who: 'A', id: 1, pieces: 2 }, { who: 'B', id: 1, pieces: 2 }, { who: 'C', id: 1, pieces: 1 }])\` → \`["A", "C"]\`
- \`takeStock({}, [{ who: 'A', id: 9, pieces: 1 }])\` → \`[]\``, hi: `Function \`takeStock\` likho. Do customers ek saath aakhri piece chahte hain. Server orders ek ke baad ek kare: \`stock\` \`{ id: pieces }\`, \`orders\` list \`{ who, id, pieces }\`. Unke naam do jinhe sab mila; baaki ko kuch nahi.

- \`takeStock({ 1: 3 }, [{ who: 'A', id: 1, pieces: 2 }, { who: 'B', id: 1, pieces: 2 }, { who: 'C', id: 1, pieces: 1 }])\` → \`["A", "C"]\`
- \`takeStock({}, [{ who: 'A', id: 9, pieces: 1 }])\` → \`[]\`` }, starter: `function takeStock(stock, orders) {
  
}`, solution: `function takeStock(stock, orders) {
  const left = { ...stock };
  return orders
    .filter(({ id, pieces }) => {
      if ((left[id] ?? 0) < pieces) return false;
      left[id] -= pieces;
      return true;
    })
    .map((o) => o.who);
}`, test: `return jsx({"f":"takeStock","args":["{ 1: 3 }, [{ who: 'A', id: 1, pieces: 2 }, { who: 'B', id: 1, pieces: 2 }, { who: 'C', id: 1, pieces: 1 }]","{}, [{ who: 'A', id: 9, pieces: 1 }]"]},["[\\"A\\", \\"C\\"]","[]"]);` } },
    { exercise: { task: { en: `**The server.** \`POST /api/orders\` gets \`{ lines: [{ id, pieces }] }\`. Never trust a price from the browser: take it from \`PRODUCTS\`. Unknown product or pieces below 1: 400 \`{ error: 'bad order' }\`. Too little stock: 409 \`{ error: 'sold out' }\`. Otherwise lower the stock and answer 201 with \`{ id: 1, total }\` (ids count up).`, hi: `**Server.** \`POST /api/orders\` ko \`{ lines: [{ id, pieces }] }\` milta hai. Browser ki price par bharosa nahi: \`PRODUCTS\` se lo. Anjaan product ya pieces 1 se kam: 400 \`{ error: 'bad order' }\`. Stock kam: 409 \`{ error: 'sold out' }\`. Warna stock ghatao aur 201 \`{ id: 1, total }\` (ids badhein).` }, starter: `const express = require('express');

const PRODUCTS = {
  1: { price: 4990, stock: 2 },
  3: { price: 340, stock: 40 },
};
const app = express();
app.use(express.json());

app.listen(3000);`, solution: `const express = require('express');

const PRODUCTS = {
  1: { price: 4990, stock: 2 },
  3: { price: 340, stock: 40 },
};
const app = express();
app.use(express.json());

let next = 1;
app.post('/api/orders', (req, res) => {
  const lines = req.body.lines ?? [];
  if (
    !lines.length ||
    lines.some(
      (l) => !PRODUCTS[l.id] || !Number.isInteger(l.pieces) || l.pieces < 1,
    )
  ) {
    return res.status(400).json({ error: 'bad order' });
  }
  if (lines.some((l) => PRODUCTS[l.id].stock < l.pieces))
    return res.status(409).json({ error: 'sold out' });
  let total = 0;
  for (const l of lines) {
    PRODUCTS[l.id].stock -= l.pieces;
    total += PRODUCTS[l.id].price * l.pieces;
  }
  res.status(201).json({ id: next++, total });
});

app.listen(3000);`, test: `return jsx({"do":[["x","(async () => { const go = async (lines) => { const r = await fetch('http://localhost:3000/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lines }) }); return [r.status, await r.json()]; }; return [await go([{ id: 1, pieces: 2, price: 1 }]), await go([{ id: 1, pieces: 1 }]), await go([{ id: 7, pieces: 1 }]), await go([{ id: 3, pieces: 3 }]), await go([{ id: 3, pieces: -5 }])]; })()"]]},["[[201, { id: 1, total: 9980 }], [409, { error: \\"sold out\\" }], [400, { error: \\"bad order\\" }], [201, { id: 2, total: 1020 }], [400, { error: \\"bad order\\" }]]"]);` } },
    { en: `**When it gets big**: search in its own index (not \`LIKE '%…%'\`), product pages from the cache, pictures from a CDN in small sizes (\`srcset\`), the order in a database **transaction** (all or nothing), mails and the invoice in a queue, prices always calculated on the server.`, hi: `**Jab bada ho**: search apne index mein (\`LIKE '%…%'\` nahi), product pages cache se, photos CDN se chhote size mein (\`srcset\`), order database **transaction** mein (sab ya kuch nahi), mails aur invoice queue mein, prices hamesha server par.` },
  ],
};
