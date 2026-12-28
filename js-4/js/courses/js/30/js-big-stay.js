export default {
  id: 'js-big-stay',
  title: { en: 'Homes and hotels (like Airbnb, Booking)', hi: 'Ghar aur hotels (Airbnb, Booking jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`nightsPrice\`. The price of a stay: \`(from, to, price)\` ISO dates; the night of the arrival counts, the day of leaving does not. Nights from Friday to Saturday and Saturday to Sunday cost 20 % more; from 7 nights on 10 % off everything. Rounded.

- \`nightsPrice('2026-03-05', '2026-03-07', 1000)\` → \`2200\`
- \`nightsPrice('2026-03-02', '2026-03-09', 1000)\` → \`6660\``, hi: `Function \`nightsPrice\` likho. Stay ki price: \`(from, to, price)\` ISO dates; aane ki raat ginti hai, jaane ka din nahi. Friday aur Saturday ki raat 20 % mehngi; 7 raat se sab par 10 % off. Round.

- \`nightsPrice('2026-03-05', '2026-03-07', 1000)\` → \`2200\`
- \`nightsPrice('2026-03-02', '2026-03-09', 1000)\` → \`6660\`` }, starter: `function nightsPrice(from, to, price) {
  
}`, solution: `function nightsPrice(from, to, price) {
  let sum = 0;
  let n = 0;
  for (
    let d = new Date(from);
    d < new Date(to);
    d.setUTCDate(d.getUTCDate() + 1)
  ) {
    sum += [5, 6].includes(d.getUTCDay()) ? price * 1.2 : price;
    n++;
  }
  return Math.round(n >= 7 ? sum * 0.9 : sum);
}`, test: `return jsx({"f":"nightsPrice","args":["'2026-03-05', '2026-03-07', 1000","'2026-03-02', '2026-03-09', 1000","'2026-03-02', '2026-03-03', 1500"]},["2200","6660","1500"]);` } },
    { exercise: { task: { en: `Write the function \`isFree\`. Is a flat free from \`from\` to \`to\`? \`booked\` = \`[['2026-03-01', '2026-03-04'], …]\`. One leaves on the day the next one arrives: that is fine.

- \`isFree('2026-03-04', '2026-03-06', [['2026-03-01', '2026-03-04']])\` → \`true\`
- \`isFree('2026-03-03', '2026-03-06', [['2026-03-01', '2026-03-04']])\` → \`false\``, hi: `Function \`isFree\` likho. Flat \`from\` se \`to\` tak free? \`booked\` = \`[['2026-03-01', '2026-03-04'], …]\`. Ek jaaye usi din doosra aaye: theek hai.

- \`isFree('2026-03-04', '2026-03-06', [['2026-03-01', '2026-03-04']])\` → \`true\`
- \`isFree('2026-03-03', '2026-03-06', [['2026-03-01', '2026-03-04']])\` → \`false\`` }, starter: `function isFree(from, to, booked) {
  
}`, solution: `function isFree(from, to, booked) {
  return booked.every(([a, b]) => to <= a || from >= b);
}`, test: `return jsx({"f":"isFree","args":["'2026-03-04', '2026-03-06', [['2026-03-01', '2026-03-04']]","'2026-03-03', '2026-03-06', [['2026-03-01', '2026-03-04']]","'2026-02-01', '2026-04-01', [['2026-03-01', '2026-03-04']]"]},["true","false","false"]);` } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `offers()` reads the three fields and gives the homes that are free and big enough as `{ home, nights, sum }`, cheapest first. If `to` is not after `from`: an empty list.', hi: '**Step 1.** `offers()` teeno fields padhe aur free aur bade ghar `{ home, nights, sum }` de, sasta pehle. `to` `from` ke baad na ho: khaali list.' }, html: `<style data-cs>
@layer base {
  html { background: #fbfbf9; } body { max-width: 440px; margin: auto; padding: 14px; color: #232a26; font-family: 'Avenir Next', 'Segoe UI', sans-serif; } .find { display: grid; grid-template-columns: 1fr 1fr 54px; gap: 8px; padding: 12px; border-radius: 20px; background: white; box-shadow: 0 6px 26px #0000001a; } .find label { min-width: 0; font-size: 13px; color: #6f7a73; } .find input { box-sizing: border-box; width: 100%; padding: 8px 0; border: 0; background: none; font: inherit; font-size: 14px; color: #232a26; } #map { position: relative; height: 130px; margin: 14px 0; border-radius: 20px; background: linear-gradient(120deg, #cfe3d6 60%, #a9cfe0 61%); } #map button { position: absolute; padding: 6px 11px; border: 0; border-radius: 99px; background: white; font: inherit; font-size: 14px; font-weight: 700; box-shadow: 0 2px 8px #0003; translate: -50% -50%; } #map .on { background: #232a26; color: white; z-index: 1; } #list { display: grid; gap: 16px; } #list article { border-radius: 20px; } #list img { display: block; width: 100%; height: 180px; border-radius: 20px; object-fit: cover; } #list h3 { margin: 10px 0 0; font-size: 17px; } #list p { margin: 2px 0; color: #6f7a73; } #list .on img { outline: 4px solid #232a26; }
}
</style>
<div class="find"><label>From <input id="from" type="date" value="2026-03-05"></label><label>To <input id="to" type="date" value="2026-03-08"></label><label>Guests <input id="guests" type="number" min="1" value="2"></label></div>
<div id="map"></div><div id="list"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const HOMES = [
  {
    id: 1,
    name: 'House with a view',
    pic: 'villa',
    price: 6200,
    guests: 6,
    x: 30,
    y: 40,
    booked: [['2026-03-10', '2026-03-14']],
  },
  {
    id: 2,
    name: 'Room at the sea',
    pic: 'room',
    price: 2800,
    guests: 2,
    x: 78,
    y: 30,
    booked: [],
  },
  {
    id: 3,
    name: 'Hut in the forest',
    pic: 'forest',
    price: 1900,
    guests: 3,
    x: 50,
    y: 75,
    booked: [['2026-03-06', '2026-03-07']],
  },
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const HOMES = [
  {
    id: 1,
    name: 'House with a view',
    pic: 'villa',
    price: 6200,
    guests: 6,
    x: 30,
    y: 40,
    booked: [['2026-03-10', '2026-03-14']],
  },
  {
    id: 2,
    name: 'Room at the sea',
    pic: 'room',
    price: 2800,
    guests: 2,
    x: 78,
    y: 30,
    booked: [],
  },
  {
    id: 3,
    name: 'Hut in the forest',
    pic: 'forest',
    price: 1900,
    guests: 3,
    x: 50,
    y: 75,
    booked: [['2026-03-06', '2026-03-07']],
  },
];

function offers() {
  const [from, to] = [$('#from').value, $('#to').value];
  const nights = (new Date(to) - new Date(from)) / 86400000;
  if (!(nights > 0)) return [];
  return HOMES.filter(
    (h) =>
      h.guests >= Number($('#guests').value) &&
      h.booked.every(([a, b]) => to <= a || from >= b),
  )
    .map((home) => ({ home, nights, sum: nights * home.price }))
    .sort((a, b) => a.sum - b.sum);
}`, test: 'return jsx({"do":[["x","offers().map((o) => [o.home.id, o.nights, o.sum])"],["input","#from","2026-03-01"],["input","#to","2026-03-06"],["x","offers().map((o) => o.home.id)"],["input","#to","2026-02-01"],["x","offers().length"]]},["[[2, 3, 8400], [1, 3, 18600]]","[3, 2, 1]","0"]);' } },
    { exercise: { task: { en: '**Step 2.** `render()`: `#list` the offers `<article data-id="2"><img src="photos/….jpg" alt=""><h3>name</h3><p>₹2,800 × 3 nights = ₹8,400</p></article>` (`1 night`), or `<p>Nothing free. Try other days.</p>`; `#map` a `<button data-id="2" style="left: 78%; top: 30%">₹2.8K</button>` for each. Each change of a field draws again. Pointing (`pointerover`) at a card or a button gives both the class `on`.', hi: '**Step 2.** `render()`: `#list` offers `<article data-id="2"><img src="photos/….jpg" alt=""><h3>naam</h3><p>₹2,800 × 3 nights = ₹8,400</p></article>` (`1 night`), ya `<p>Nothing free. Try other days.</p>`; `#map` har ek ka `<button data-id="2" style="left: 78%; top: 30%">₹2.8K</button>`. Field badle toh dobara draw. Card ya button par pointer (`pointerover`) dono ko class `on`.' }, html: `<style data-cs>
@layer base {
  html { background: #fbfbf9; } body { max-width: 440px; margin: auto; padding: 14px; color: #232a26; font-family: 'Avenir Next', 'Segoe UI', sans-serif; } .find { display: grid; grid-template-columns: 1fr 1fr 54px; gap: 8px; padding: 12px; border-radius: 20px; background: white; box-shadow: 0 6px 26px #0000001a; } .find label { min-width: 0; font-size: 13px; color: #6f7a73; } .find input { box-sizing: border-box; width: 100%; padding: 8px 0; border: 0; background: none; font: inherit; font-size: 14px; color: #232a26; } #map { position: relative; height: 130px; margin: 14px 0; border-radius: 20px; background: linear-gradient(120deg, #cfe3d6 60%, #a9cfe0 61%); } #map button { position: absolute; padding: 6px 11px; border: 0; border-radius: 99px; background: white; font: inherit; font-size: 14px; font-weight: 700; box-shadow: 0 2px 8px #0003; translate: -50% -50%; } #map .on { background: #232a26; color: white; z-index: 1; } #list { display: grid; gap: 16px; } #list article { border-radius: 20px; } #list img { display: block; width: 100%; height: 180px; border-radius: 20px; object-fit: cover; } #list h3 { margin: 10px 0 0; font-size: 17px; } #list p { margin: 2px 0; color: #6f7a73; } #list .on img { outline: 4px solid #232a26; }
}
</style>
<div class="find"><label>From <input id="from" type="date" value="2026-03-05"></label><label>To <input id="to" type="date" value="2026-03-08"></label><label>Guests <input id="guests" type="number" min="1" value="2"></label></div>
<div id="map"></div><div id="list"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const HOMES = [
  {
    id: 1,
    name: 'House with a view',
    pic: 'villa',
    price: 6200,
    guests: 6,
    x: 30,
    y: 40,
    booked: [['2026-03-10', '2026-03-14']],
  },
  {
    id: 2,
    name: 'Room at the sea',
    pic: 'room',
    price: 2800,
    guests: 2,
    x: 78,
    y: 30,
    booked: [],
  },
  {
    id: 3,
    name: 'Hut in the forest',
    pic: 'forest',
    price: 1900,
    guests: 3,
    x: 50,
    y: 75,
    booked: [['2026-03-06', '2026-03-07']],
  },
];

function offers() {
  const [from, to] = [$('#from').value, $('#to').value];
  const nights = (new Date(to) - new Date(from)) / 86400000;
  if (!(nights > 0)) return [];
  return HOMES.filter(
    (h) =>
      h.guests >= Number($('#guests').value) &&
      h.booked.every(([a, b]) => to <= a || from >= b),
  )
    .map((home) => ({ home, nights, sum: nights * home.price }))
    .sort((a, b) => a.sum - b.sum);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const HOMES = [
  {
    id: 1,
    name: 'House with a view',
    pic: 'villa',
    price: 6200,
    guests: 6,
    x: 30,
    y: 40,
    booked: [['2026-03-10', '2026-03-14']],
  },
  {
    id: 2,
    name: 'Room at the sea',
    pic: 'room',
    price: 2800,
    guests: 2,
    x: 78,
    y: 30,
    booked: [],
  },
  {
    id: 3,
    name: 'Hut in the forest',
    pic: 'forest',
    price: 1900,
    guests: 3,
    x: 50,
    y: 75,
    booked: [['2026-03-06', '2026-03-07']],
  },
];

function offers() {
  const [from, to] = [$('#from').value, $('#to').value];
  const nights = (new Date(to) - new Date(from)) / 86400000;
  if (!(nights > 0)) return [];
  return HOMES.filter(
    (h) =>
      h.guests >= Number($('#guests').value) &&
      h.booked.every(([a, b]) => to <= a || from >= b),
  )
    .map((home) => ({ home, nights, sum: nights * home.price }))
    .sort((a, b) => a.sum - b.sum);
}

const money = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
function render() {
  const list = offers();
  $('#list').innerHTML =
    list
      .map(
        ({ home, nights, sum }) =>
          \`<article data-id="\${home.id}"><img src="photos/\${home.pic}.jpg" alt=""><h3>\${home.name}</h3><p>\${money(home.price)} × \${nights} night\${nights === 1 ? '' : 's'} = \${money(sum)}</p></article>\`,
      )
      .join('') || '<p>Nothing free. Try other days.</p>';
  $('#map').innerHTML = list
    .map(
      ({ home }) =>
        \`<button data-id="\${home.id}" style="left: \${home.x}%; top: \${home.y}%">₹\${home.price / 1000}K</button>\`,
    )
    .join('');
}
$('.find').addEventListener('input', render);
document.addEventListener('pointerover', (event) => {
  const id = event.target.closest('[data-id]')?.dataset.id;
  for (const e of document.querySelectorAll('[data-id]'))
    e.classList.toggle('on', e.dataset.id === id);
});
render();`, test: `return jsx({"do":[["x","[see('#list h3'), see('#list p'), see('#map button')]"],["fire","#map button:nth-child(2)","pointerover"],["x","[see('article.on h3'), see('#map .on')]"],["input","#guests","9"],["x","[see('#list p'), document.querySelectorAll('#map button').length]"]]},["[[\\"Room at the sea\\", \\"House with a view\\"], [\\"₹2,800 × 3 nights = ₹8,400\\", \\"₹6,200 × 3 nights = ₹18,600\\"], [\\"₹2.8K\\", \\"₹6.2K\\"]]","[\\"House with a view\\", \\"₹6.2K\\"]","[\\"Nothing free. Try other days.\\", 0]"]);` } },
  ],
};
