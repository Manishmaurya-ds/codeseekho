export default {
  id: 'js-big-ads',
  title: { en: 'Second-hand ads (like OLX)', hi: 'Purani cheezon ke ads (OLX jaisi)' },
  blocks: [
    { en: 'People sell to people nearby. New ideas here: **distance**, "2 h ago", drafts that are not lost, and an offer that goes back and forth.', hi: 'Log paas ke logon ko bechte hain. Naye ideas: **doori**, "2 h ago", drafts jo khote nahi, aur offer jo aage-peeche jaata hai.' },
    { exercise: { task: { en: `Write the function \`kmBetween\`. Distance of two places \`[lat, lon]\` in km (haversine formula, radius of the earth 6371, one digit): \`a = sin²(dLat/2) + cos lat1 · cos lat2 · sin²(dLon/2)\`, distance \`2 R asin(√a)\`. Angles in radians!

- \`kmBetween([18.52, 73.86], [19.08, 72.88])\` → \`120.5\`
- \`kmBetween([28.61, 77.21], [28.61, 77.21])\` → \`0\``, hi: `Function \`kmBetween\` likho. Do jagah \`[lat, lon]\` ki doori km mein (haversine formula, dharti ka radius 6371, ek digit): \`a = sin²(dLat/2) + cos lat1 · cos lat2 · sin²(dLon/2)\`, doori \`2 R asin(√a)\`. Angles radians mein!

- \`kmBetween([18.52, 73.86], [19.08, 72.88])\` → \`120.5\`
- \`kmBetween([28.61, 77.21], [28.61, 77.21])\` → \`0\`` }, starter: `function kmBetween([lat1, lon1], [lat2, lon2]) {
  
}`, solution: `function kmBetween([lat1, lon1], [lat2, lon2]) {
  const rad = (x) => (x * Math.PI) / 180;
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) *
      Math.cos(rad(lat2)) *
      Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return Number((2 * 6371 * Math.asin(Math.sqrt(a))).toFixed(1));
}`, test: 'return jsx({"f":"kmBetween","args":["[18.52, 73.86], [19.08, 72.88]","[28.61, 77.21], [28.61, 77.21]","[0, 0], [0, 180]"]},["120.5","0","20015.1"]);' } },
    { exercise: { task: { en: `Write the function \`agoText\`. How old is an ad? \`minutes\` → \`just now\` (below 1), \`5 min ago\`, \`2 h ago\` (from 60), \`yesterday\` (from 24 h), \`3 days ago\` (from 48 h), always rounded down.

- \`agoText(0.5)\` → \`"just now"\`
- \`agoText(59)\` → \`"59 min ago"\``, hi: `Function \`agoText\` likho. Ad kitna purana? \`minutes\` → \`just now\` (1 se kam), \`5 min ago\`, \`2 h ago\` (60 se), \`yesterday\` (24 h se), \`3 days ago\` (48 h se), hamesha neeche round.

- \`agoText(0.5)\` → \`"just now"\`
- \`agoText(59)\` → \`"59 min ago"\`` }, starter: `function agoText(minutes) {
  
}`, solution: `function agoText(minutes) {
  if (minutes < 1) return 'just now';
  if (minutes < 60) return \`\${Math.floor(minutes)} min ago\`;
  const h = Math.floor(minutes / 60);
  if (h < 24) return \`\${h} h ago\`;
  if (h < 48) return 'yesterday';
  return \`\${Math.floor(h / 24)} days ago\`;
}`, test: 'return jsx({"f":"agoText","args":["0.5","59","150","1500","5000"]},["\\"just now\\"","\\"59 min ago\\"","\\"2 h ago\\"","\\"yesterday\\"","\\"3 days ago\\""]);' } },
    { exercise: { task: { en: `Write the function \`fairOffer\`. Buyer and seller meet: each round the seller goes down by 10 % of the price, the buyer up by 10 % of the own offer (both rounded). They agree as soon as the offer reaches the price: give the offer, at most 20 rounds, otherwise \`0\`.

- \`fairOffer(1000, 600)\` → \`799\`
- \`fairOffer(500, 500)\` → \`500\``, hi: `Function \`fairOffer\` likho. Buyer aur seller milte hain: har round seller 10 % neeche, buyer apne offer ka 10 % upar (dono round). Offer price tak pahunche toh deal: offer do, zyada se zyada 20 rounds, warna \`0\`.

- \`fairOffer(1000, 600)\` → \`799\`
- \`fairOffer(500, 500)\` → \`500\`` }, starter: `function fairOffer(price, offer) {
  
}`, solution: `function fairOffer(price, offer) {
  for (let i = 0; i < 20; i++) {
    if (offer >= price) return offer;
    price = Math.round(price * 0.9);
    offer = Math.round(offer * 1.1);
  }
  return 0;
}`, test: 'return jsx({"f":"fairOffer","args":["1000, 600","500, 500","1000, 1"]},["799","500","0"]);' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `near(km)`: the ads within this distance, nearest first. `render()` shows them for the value of `#km`: `<article><img src="photos/….jpg" alt=""><div><b>₹900</b><span>title</span><small>0.8 km</small></div></article>`; titles come from people, so use `textContent` for them. `#kmtext` says `10 km`. Also with each `input` of `#km`.', hi: '**Step 1.** `near(km)`: is doori ke ads, paas wale pehle. `render()` `#km` ki value se dikhaye: `<article><img src="photos/….jpg" alt=""><div><b>₹900</b><span>title</span><small>0.8 km</small></div></article>`; title log likhte hain, isliye `textContent`. `#kmtext` `10 km`. `#km` ke har `input` par bhi.' }, html: `<style data-cs>
@layer base {
  html { background: #eef6f1; }
  body { max-width: 480px; margin: auto; padding: 14px; color: #12312a; font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  header { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; align-items: center; margin-bottom: 14px; } header b { font-size: 26px; letter-spacing: -1px; color: #0a7d5a; } header input { width: 110px; accent-color: #0a7d5a; }
  #ads { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  #ads article { border-radius: 16px; background: white; overflow: hidden; } #ads img { display: block; width: 100%; height: 104px; object-fit: cover; }
  #ads div { padding: 10px 12px 13px; } #ads b { display: block; font-size: 18px; } #ads small { color: #5c7a71; }
  #sell { display: grid; gap: 9px; margin-top: 18px; padding: 16px; border-radius: 18px; background: #0a7d5a; color: white; } #sell h3 { margin: 0; } #sell input { padding: 12px; border: 0; border-radius: 10px; font: inherit; } #sell button { padding: 12px; border: 0; border-radius: 10px; background: #ffd84d; font: inherit; font-weight: 700; }
}
</style>
<header><b>aas-paas</b><label>within <input id="km" type="range" min="1" max="30" value="10"> <output id="kmtext"></output></label></header>
<div id="ads"></div>
<form id="sell"><h3>Sell something</h3><input name="title" placeholder="What is it?" required><input name="price" type="number" placeholder="Price" required><button>Publish</button><small id="note"></small></form>`, starter: `const $ = (selector) => document.querySelector(selector);
let ads = [
  {
    title: 'Guitar, two years old',
    price: 6500,
    km: 3.2,
    minutes: 40,
    pic: 'guitar',
  },
  { title: 'Desk', price: 2200, km: 12, minutes: 300, pic: 'desk' },
  {
    title: 'Phone from grandma',
    price: 900,
    km: 0.8,
    minutes: 2000,
    pic: 'telephone',
  },
  { title: 'Tools', price: 1500, km: 25, minutes: 10, pic: 'tools' },
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let ads = [
  {
    title: 'Guitar, two years old',
    price: 6500,
    km: 3.2,
    minutes: 40,
    pic: 'guitar',
  },
  { title: 'Desk', price: 2200, km: 12, minutes: 300, pic: 'desk' },
  {
    title: 'Phone from grandma',
    price: 900,
    km: 0.8,
    minutes: 2000,
    pic: 'telephone',
  },
  { title: 'Tools', price: 1500, km: 25, minutes: 10, pic: 'tools' },
];

const near = (km) =>
  ads.filter((a) => a.km <= km).sort((a, b) => a.km - b.km);
function render() {
  const km = Number($('#km').value);
  $('#kmtext').textContent = \`\${km} km\`;
  $('#ads').replaceChildren(
    ...near(km).map((a) => {
      const article = document.createElement('article');
      article.innerHTML = \`<img src="photos/\${a.pic}.jpg" alt=""><div><b>₹\${a.price}</b><span></span> <small>\${a.km} km</small></div>\`;
      article.querySelector('span').textContent = a.title;
      return article;
    }),
  );
}
$('#km').addEventListener('input', render);
render();`, test: `return jsx({"do":[["x","[near(5).map((a) => a.title), see('#ads b'), see('#kmtext')]"],["input","#km","30"],["x","[see('#ads span'), see('#ads small')]"],["x","(() => { ads.push({ title: '<img src=x onerror=alert(1)>', price: 1, km: 0.1, minutes: 0, pic: 'cup' }); render(); return see('#ads span')[0]; })()"]]},["[[\\"Phone from grandma\\", \\"Guitar, two years old\\"], [\\"₹900\\", \\"₹6500\\"], \\"10 km\\"]","[[\\"Phone from grandma\\", \\"Guitar, two years old\\", \\"Desk\\", \\"Tools\\"], [\\"0.8 km\\", \\"3.2 km\\", \\"12 km\\", \\"25 km\\"]]","\\"<img src=x onerror=alert(1)>\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Nothing is lost: with each `input` in `#sell` the form is stored in `localStorage` (`draft`, JSON `{ title, price }`), and it is filled in when the page opens. `#note` says `Draft saved`.', hi: '**Step 2.** Kuch khoye nahi: `#sell` ke har `input` par form `localStorage` mein (`draft`, JSON `{ title, price }`), page khulne par bhar jaaye. `#note` `Draft saved`.' }, html: `<style data-cs>
@layer base {
  html { background: #eef6f1; }
  body { max-width: 480px; margin: auto; padding: 14px; color: #12312a; font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  header { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; align-items: center; margin-bottom: 14px; } header b { font-size: 26px; letter-spacing: -1px; color: #0a7d5a; } header input { width: 110px; accent-color: #0a7d5a; }
  #ads { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  #ads article { border-radius: 16px; background: white; overflow: hidden; } #ads img { display: block; width: 100%; height: 104px; object-fit: cover; }
  #ads div { padding: 10px 12px 13px; } #ads b { display: block; font-size: 18px; } #ads small { color: #5c7a71; }
  #sell { display: grid; gap: 9px; margin-top: 18px; padding: 16px; border-radius: 18px; background: #0a7d5a; color: white; } #sell h3 { margin: 0; } #sell input { padding: 12px; border: 0; border-radius: 10px; font: inherit; } #sell button { padding: 12px; border: 0; border-radius: 10px; background: #ffd84d; font: inherit; font-weight: 700; }
}
</style>
<header><b>aas-paas</b><label>within <input id="km" type="range" min="1" max="30" value="10"> <output id="kmtext"></output></label></header>
<div id="ads"></div>
<form id="sell"><h3>Sell something</h3><input name="title" placeholder="What is it?" required><input name="price" type="number" placeholder="Price" required><button>Publish</button><small id="note"></small></form>`, starter: `const $ = (selector) => document.querySelector(selector);
let ads = [
  {
    title: 'Guitar, two years old',
    price: 6500,
    km: 3.2,
    minutes: 40,
    pic: 'guitar',
  },
  { title: 'Desk', price: 2200, km: 12, minutes: 300, pic: 'desk' },
  {
    title: 'Phone from grandma',
    price: 900,
    km: 0.8,
    minutes: 2000,
    pic: 'telephone',
  },
  { title: 'Tools', price: 1500, km: 25, minutes: 10, pic: 'tools' },
];

const near = (km) =>
  ads.filter((a) => a.km <= km).sort((a, b) => a.km - b.km);
function render() {
  const km = Number($('#km').value);
  $('#kmtext').textContent = \`\${km} km\`;
  $('#ads').replaceChildren(
    ...near(km).map((a) => {
      const article = document.createElement('article');
      article.innerHTML = \`<img src="photos/\${a.pic}.jpg" alt=""><div><b>₹\${a.price}</b><span></span> <small>\${a.km} km</small></div>\`;
      article.querySelector('span').textContent = a.title;
      return article;
    }),
  );
}
$('#km').addEventListener('input', render);
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let ads = [
  {
    title: 'Guitar, two years old',
    price: 6500,
    km: 3.2,
    minutes: 40,
    pic: 'guitar',
  },
  { title: 'Desk', price: 2200, km: 12, minutes: 300, pic: 'desk' },
  {
    title: 'Phone from grandma',
    price: 900,
    km: 0.8,
    minutes: 2000,
    pic: 'telephone',
  },
  { title: 'Tools', price: 1500, km: 25, minutes: 10, pic: 'tools' },
];

const near = (km) =>
  ads.filter((a) => a.km <= km).sort((a, b) => a.km - b.km);
function render() {
  const km = Number($('#km').value);
  $('#kmtext').textContent = \`\${km} km\`;
  $('#ads').replaceChildren(
    ...near(km).map((a) => {
      const article = document.createElement('article');
      article.innerHTML = \`<img src="photos/\${a.pic}.jpg" alt=""><div><b>₹\${a.price}</b><span></span> <small>\${a.km} km</small></div>\`;
      article.querySelector('span').textContent = a.title;
      return article;
    }),
  );
}
$('#km').addEventListener('input', render);
render();

const form = $('#sell');
form.addEventListener('input', () => {
  localStorage.setItem(
    'draft',
    JSON.stringify(Object.fromEntries(new FormData(form))),
  );
  $('#note').textContent = 'Draft saved';
});
function restore() {
  const draft = JSON.parse(localStorage.getItem('draft')) ?? {};
  for (const [name, value] of Object.entries(draft))
    form.elements[name].value = value;
}
restore();`, test: `return jsx({"do":[["input","[name=\\"title\\"]","Red bike"],["x","[JSON.parse(localStorage.getItem('draft')), see('#note')]"],["x","(() => { form.reset(); restore(); return form.elements.title.value; })()"]]},[["[{ title: \\"Red bike\\", price: \\"\\" }, \\"Draft saved\\"]","[{ price: \\"\\", title: \\"Red bike\\" }, \\"Draft saved\\"]"],"\\"Red bike\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `Publish`: the ad comes to the page (`km: 0`, `minutes: 0`, picture `flatlay`), the form is empty, the draft is deleted and `#note` says `Your ad is online`.', hi: '**Step 3.** `Publish`: ad page par aaye (`km: 0`, `minutes: 0`, photo `flatlay`), form khaali, draft delete, `#note` `Your ad is online`.' }, html: `<style data-cs>
@layer base {
  html { background: #eef6f1; }
  body { max-width: 480px; margin: auto; padding: 14px; color: #12312a; font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  header { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; align-items: center; margin-bottom: 14px; } header b { font-size: 26px; letter-spacing: -1px; color: #0a7d5a; } header input { width: 110px; accent-color: #0a7d5a; }
  #ads { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  #ads article { border-radius: 16px; background: white; overflow: hidden; } #ads img { display: block; width: 100%; height: 104px; object-fit: cover; }
  #ads div { padding: 10px 12px 13px; } #ads b { display: block; font-size: 18px; } #ads small { color: #5c7a71; }
  #sell { display: grid; gap: 9px; margin-top: 18px; padding: 16px; border-radius: 18px; background: #0a7d5a; color: white; } #sell h3 { margin: 0; } #sell input { padding: 12px; border: 0; border-radius: 10px; font: inherit; } #sell button { padding: 12px; border: 0; border-radius: 10px; background: #ffd84d; font: inherit; font-weight: 700; }
}
</style>
<header><b>aas-paas</b><label>within <input id="km" type="range" min="1" max="30" value="10"> <output id="kmtext"></output></label></header>
<div id="ads"></div>
<form id="sell"><h3>Sell something</h3><input name="title" placeholder="What is it?" required><input name="price" type="number" placeholder="Price" required><button>Publish</button><small id="note"></small></form>`, starter: `const $ = (selector) => document.querySelector(selector);
let ads = [
  {
    title: 'Guitar, two years old',
    price: 6500,
    km: 3.2,
    minutes: 40,
    pic: 'guitar',
  },
  { title: 'Desk', price: 2200, km: 12, minutes: 300, pic: 'desk' },
  {
    title: 'Phone from grandma',
    price: 900,
    km: 0.8,
    minutes: 2000,
    pic: 'telephone',
  },
  { title: 'Tools', price: 1500, km: 25, minutes: 10, pic: 'tools' },
];

const near = (km) =>
  ads.filter((a) => a.km <= km).sort((a, b) => a.km - b.km);
function render() {
  const km = Number($('#km').value);
  $('#kmtext').textContent = \`\${km} km\`;
  $('#ads').replaceChildren(
    ...near(km).map((a) => {
      const article = document.createElement('article');
      article.innerHTML = \`<img src="photos/\${a.pic}.jpg" alt=""><div><b>₹\${a.price}</b><span></span> <small>\${a.km} km</small></div>\`;
      article.querySelector('span').textContent = a.title;
      return article;
    }),
  );
}
$('#km').addEventListener('input', render);
render();

const form = $('#sell');
form.addEventListener('input', () => {
  localStorage.setItem(
    'draft',
    JSON.stringify(Object.fromEntries(new FormData(form))),
  );
  $('#note').textContent = 'Draft saved';
});
function restore() {
  const draft = JSON.parse(localStorage.getItem('draft')) ?? {};
  for (const [name, value] of Object.entries(draft))
    form.elements[name].value = value;
}
restore();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let ads = [
  {
    title: 'Guitar, two years old',
    price: 6500,
    km: 3.2,
    minutes: 40,
    pic: 'guitar',
  },
  { title: 'Desk', price: 2200, km: 12, minutes: 300, pic: 'desk' },
  {
    title: 'Phone from grandma',
    price: 900,
    km: 0.8,
    minutes: 2000,
    pic: 'telephone',
  },
  { title: 'Tools', price: 1500, km: 25, minutes: 10, pic: 'tools' },
];

const near = (km) =>
  ads.filter((a) => a.km <= km).sort((a, b) => a.km - b.km);
function render() {
  const km = Number($('#km').value);
  $('#kmtext').textContent = \`\${km} km\`;
  $('#ads').replaceChildren(
    ...near(km).map((a) => {
      const article = document.createElement('article');
      article.innerHTML = \`<img src="photos/\${a.pic}.jpg" alt=""><div><b>₹\${a.price}</b><span></span> <small>\${a.km} km</small></div>\`;
      article.querySelector('span').textContent = a.title;
      return article;
    }),
  );
}
$('#km').addEventListener('input', render);
render();

const form = $('#sell');
form.addEventListener('input', () => {
  localStorage.setItem(
    'draft',
    JSON.stringify(Object.fromEntries(new FormData(form))),
  );
  $('#note').textContent = 'Draft saved';
});
function restore() {
  const draft = JSON.parse(localStorage.getItem('draft')) ?? {};
  for (const [name, value] of Object.entries(draft))
    form.elements[name].value = value;
}
restore();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const { title, price } = Object.fromEntries(new FormData(form));
  ads.push({
    title,
    price: Number(price),
    km: 0,
    minutes: 0,
    pic: 'flatlay',
  });
  form.reset();
  localStorage.removeItem('draft');
  $('#note').textContent = 'Your ad is online';
  render();
});`, test: `return jsx({"do":[["input","[name=\\"title\\"]","Red bike"],["input","[name=\\"price\\"]","3000"],["submit","#sell"],["x","[see('#ads span'), see('#ads b'), see('#note'), localStorage.getItem('draft') === null, form.elements.title.value]"]]},["[[\\"Red bike\\", \\"Phone from grandma\\", \\"Guitar, two years old\\"], [\\"₹3000\\", \\"₹900\\", \\"₹6500\\"], \\"Your ad is online\\", true, \\"\\"]"]);` } },
    { title: { en: 'Ads near me with SQL', hi: 'Mere paas ke ads SQL se' }, code: `CREATE TABLE ads (id INTEGER PRIMARY KEY, title TEXT, price INTEGER, lat REAL, lon REAL);
INSERT INTO ads VALUES (1, 'Guitar', 6500, 18.53, 73.85), (2, 'Desk', 2200, 18.61, 73.80), (3, 'Tools', 1500, 19.07, 72.87);
CREATE INDEX ads_place ON ads (lat, lon);

-- first a box around me (the index is used), later the exact distance
SELECT title, price FROM ads
WHERE lat BETWEEN 18.42 AND 18.62 AND lon BETWEEN 73.76 AND 73.96
ORDER BY price;`, lang: 'sql' },
    { how: { en: '0.1 degrees of latitude are about 11 km. The box throws away almost all ads quickly; only for the rest the exact formula is calculated.', hi: '0.1 degree latitude lagbhag 11 km. Box zyadatar ads jaldi hata deta hai; sirf baaki ke liye poora formula.' } },
  ],
};
