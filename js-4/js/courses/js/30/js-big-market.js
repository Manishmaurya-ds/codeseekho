export default {
  id: 'js-big-market',
  title: { en: 'A marketplace (like Amazon, Flipkart): the front page', hi: 'Marketplace (Amazon, Flipkart jaisa): front page' },
  blocks: [
    { en: '**What the user can do**: search, filter, sort, compare stars and prices, put things into the cart. The most important part is the **search**: three out of four customers begin there.', hi: '**User kya kar sakta hai**: search, filter, sort, stars aur prices compare, cart mein daalna. Sabse zaroori **search**: chaar mein se teen customer wahin se shuru karte hain.' },
    { result: 7 },
    { exercise: { task: { en: `**Step 1.** **Prices.** \`rupees(n)\` gives \`₹1,25,900\` (Indian grouping with \`toLocaleString('en-IN')\`), \`off(p)\` the saving in whole percent against the old price (\`0\` if there is none).`, hi: `**Step 1.** **Prices.** \`rupees(n)\` \`₹1,25,900\` de (Indian grouping, \`toLocaleString('en-IN')\`), \`off(p)\` purani price se bachat poore percent mein (na ho toh \`0\`).` }, html: `<style data-cs>
@layer base {
  html { background: #f3f4f7; }
  body { margin: 0; color: #1a2233; font-family: system-ui, sans-serif; }
  #bar { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; padding: 12px 14px; background: #13294b; color: white; }
  .logo { font-size: 22px; letter-spacing: -1px; }
  #q { flex: 1 1 180px; order: 3; padding: 12px 14px; border: 0; border-radius: 10px; font-size: 16px; }
  #bag { margin-left: auto; padding: 9px 13px; border: 0; border-radius: 10px; background: #ffffff1c; color: white; font-weight: 600; }
  #bag i { display: inline-block; min-width: 20px; margin-left: 4px; border-radius: 99px; background: #ff9d2e; color: #13294b; font-style: normal; text-align: center; }
  .tools { display: flex; gap: 10px; align-items: center; padding: 12px 14px 0; }
  #cats { display: flex; flex: 1; gap: 8px; overflow-x: auto; }
  #cats button { padding: 8px 14px; border: 1px solid #cfd6e4; border-radius: 99px; background: white; white-space: nowrap; }
  #cats .on { background: #13294b; color: white; }
  #sort { padding: 9px; border: 1px solid #cfd6e4; border-radius: 9px; background: white; }
  #info { margin: 12px 14px 0; color: #5a6782; }
  #grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; padding: 12px 14px 30px; }
  #grid article { display: flex; flex-direction: column; overflow: hidden; border-radius: 14px; background: white; }
  #grid img { width: 100%; height: 130px; object-fit: cover; }
  #grid h3 { margin: 10px 12px 4px; font-size: 15px; line-height: 1.3; }
  .stars { margin: 0 12px; color: #e58a00; font-size: 14px; }
  .stars small { color: #5a6782; }
  .price { margin: 6px 12px; font-size: 19px; font-weight: 700; }
  .price s { color: #8893a8; font-size: 14px; font-weight: 400; }
  .price em { color: #12805c; font-size: 14px; font-style: normal; }
  #grid button { margin: auto 12px 12px; padding: 10px; border: 0; border-radius: 10px; background: #ff9d2e; color: #13294b; font-weight: 700; }
}
</style>
<header id="bar"><b class="logo">bazaro</b><input id="q" type="search" placeholder="Search for headphones, coffee …"><button id="bag">Cart <i>0</i></button></header>
<div class="tools"><div id="cats"></div><select id="sort"><option value="best">Best match</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="stars">Customer stars</option></select></div>
<p id="info"></p>
<main id="grid"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

const rupees = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
const off = (p) => Math.round((1 - p.price / p.old) * 100);`, test: 'return jsx({"do":[["x","[rupees(125900), rupees(340), off(PRODUCTS[0]), off(PRODUCTS[1])]"]]},["[\\"₹1,25,900\\", \\"₹340\\", 38, 0]"]);' } },
    { exercise: { task: { en: '**Step 2.** **Stars that can be trusted.** 5.0 from two people is worth less than 4.6 from two thousand. `score(p)` mixes the stars with 50 imaginary votes of 3.5: `(stars × votes + 3.5 × 50) / (votes + 50)`, two digits. This trick is called a *Bayesian average*; big shops use it.', hi: '**Step 2.** **Bharosemand stars.** Do logon ka 5.0, do hazaar ke 4.6 se kam hai. `score(p)` stars mein 3.5 ke 50 khayali votes milaye: `(stars × votes + 3.5 × 50) / (votes + 50)`, do digits. Is trick ka naam *Bayesian average*; bade shops use karte hain.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f4f7; }
  body { margin: 0; color: #1a2233; font-family: system-ui, sans-serif; }
  #bar { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; padding: 12px 14px; background: #13294b; color: white; }
  .logo { font-size: 22px; letter-spacing: -1px; }
  #q { flex: 1 1 180px; order: 3; padding: 12px 14px; border: 0; border-radius: 10px; font-size: 16px; }
  #bag { margin-left: auto; padding: 9px 13px; border: 0; border-radius: 10px; background: #ffffff1c; color: white; font-weight: 600; }
  #bag i { display: inline-block; min-width: 20px; margin-left: 4px; border-radius: 99px; background: #ff9d2e; color: #13294b; font-style: normal; text-align: center; }
  .tools { display: flex; gap: 10px; align-items: center; padding: 12px 14px 0; }
  #cats { display: flex; flex: 1; gap: 8px; overflow-x: auto; }
  #cats button { padding: 8px 14px; border: 1px solid #cfd6e4; border-radius: 99px; background: white; white-space: nowrap; }
  #cats .on { background: #13294b; color: white; }
  #sort { padding: 9px; border: 1px solid #cfd6e4; border-radius: 9px; background: white; }
  #info { margin: 12px 14px 0; color: #5a6782; }
  #grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; padding: 12px 14px 30px; }
  #grid article { display: flex; flex-direction: column; overflow: hidden; border-radius: 14px; background: white; }
  #grid img { width: 100%; height: 130px; object-fit: cover; }
  #grid h3 { margin: 10px 12px 4px; font-size: 15px; line-height: 1.3; }
  .stars { margin: 0 12px; color: #e58a00; font-size: 14px; }
  .stars small { color: #5a6782; }
  .price { margin: 6px 12px; font-size: 19px; font-weight: 700; }
  .price s { color: #8893a8; font-size: 14px; font-weight: 400; }
  .price em { color: #12805c; font-size: 14px; font-style: normal; }
  #grid button { margin: auto 12px 12px; padding: 10px; border: 0; border-radius: 10px; background: #ff9d2e; color: #13294b; font-weight: 700; }
}
</style>
<header id="bar"><b class="logo">bazaro</b><input id="q" type="search" placeholder="Search for headphones, coffee …"><button id="bag">Cart <i>0</i></button></header>
<div class="tools"><div id="cats"></div><select id="sort"><option value="best">Best match</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="stars">Customer stars</option></select></div>
<p id="info"></p>
<main id="grid"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

const rupees = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
const off = (p) => Math.round((1 - p.price / p.old) * 100);

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

const rupees = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
const off = (p) => Math.round((1 - p.price / p.old) * 100);

const score = (p) =>
  Number(((p.stars * p.votes + 3.5 * 50) / (p.votes + 50)).toFixed(2));`, test: 'return jsx({"do":[["x","[score({ stars: 5, votes: 2 }), score(PRODUCTS[0]), PRODUCTS.map(score)]"]]},["[3.56, 4.58, [4.58, 3.99, 4.79, 4.06, 4.07, 4.28, 3.59, 4.53]]"]);' } },
    { exercise: { task: { en: '**Step 3.** **Search.** `match(p, text)` gives points: for each word of the text 10 if a word of the name is the same, 5 if one begins with it, 2 if the category begins with it (only the best one counts). A word without any points: the whole result is 0. An empty text gives 1. Big and small letters are the same.', hi: '**Step 3.** **Search.** `match(p, text)` points de: text ke har word par 10 agar naam ka koi word same, 5 agar koi usse shuru, 2 agar category usse shuru (sirf sabse achha). Koi word bina points: poora result 0. Khaali text 1. Case ek jaisa.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f4f7; }
  body { margin: 0; color: #1a2233; font-family: system-ui, sans-serif; }
  #bar { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; padding: 12px 14px; background: #13294b; color: white; }
  .logo { font-size: 22px; letter-spacing: -1px; }
  #q { flex: 1 1 180px; order: 3; padding: 12px 14px; border: 0; border-radius: 10px; font-size: 16px; }
  #bag { margin-left: auto; padding: 9px 13px; border: 0; border-radius: 10px; background: #ffffff1c; color: white; font-weight: 600; }
  #bag i { display: inline-block; min-width: 20px; margin-left: 4px; border-radius: 99px; background: #ff9d2e; color: #13294b; font-style: normal; text-align: center; }
  .tools { display: flex; gap: 10px; align-items: center; padding: 12px 14px 0; }
  #cats { display: flex; flex: 1; gap: 8px; overflow-x: auto; }
  #cats button { padding: 8px 14px; border: 1px solid #cfd6e4; border-radius: 99px; background: white; white-space: nowrap; }
  #cats .on { background: #13294b; color: white; }
  #sort { padding: 9px; border: 1px solid #cfd6e4; border-radius: 9px; background: white; }
  #info { margin: 12px 14px 0; color: #5a6782; }
  #grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; padding: 12px 14px 30px; }
  #grid article { display: flex; flex-direction: column; overflow: hidden; border-radius: 14px; background: white; }
  #grid img { width: 100%; height: 130px; object-fit: cover; }
  #grid h3 { margin: 10px 12px 4px; font-size: 15px; line-height: 1.3; }
  .stars { margin: 0 12px; color: #e58a00; font-size: 14px; }
  .stars small { color: #5a6782; }
  .price { margin: 6px 12px; font-size: 19px; font-weight: 700; }
  .price s { color: #8893a8; font-size: 14px; font-weight: 400; }
  .price em { color: #12805c; font-size: 14px; font-style: normal; }
  #grid button { margin: auto 12px 12px; padding: 10px; border: 0; border-radius: 10px; background: #ff9d2e; color: #13294b; font-weight: 700; }
}
</style>
<header id="bar"><b class="logo">bazaro</b><input id="q" type="search" placeholder="Search for headphones, coffee …"><button id="bag">Cart <i>0</i></button></header>
<div class="tools"><div id="cats"></div><select id="sort"><option value="best">Best match</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="stars">Customer stars</option></select></div>
<p id="info"></p>
<main id="grid"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

const rupees = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
const off = (p) => Math.round((1 - p.price / p.old) * 100);

const score = (p) =>
  Number(((p.stars * p.votes + 3.5 * 50) / (p.votes + 50)).toFixed(2));

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

const rupees = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
const off = (p) => Math.round((1 - p.price / p.old) * 100);

const score = (p) =>
  Number(((p.stars * p.votes + 3.5 * 50) / (p.votes + 50)).toFixed(2));

function match(p, text) {
  const wanted = text.toLowerCase().split(/\\s+/).filter(Boolean);
  if (!wanted.length) return 1;
  const words = p.name.toLowerCase().split(' ');
  let sum = 0;
  for (const w of wanted) {
    const points = words.includes(w)
      ? 10
      : words.some((x) => x.startsWith(w))
        ? 5
        : p.cat.toLowerCase().startsWith(w)
          ? 2
          : 0;
    if (!points) return 0;
    sum += points;
  }
  return sum;
}`, test: `return jsx({"do":[["x","[match(PRODUCTS[2], 'coffee'), match(PRODUCTS[3], 'Black cof'), match(PRODUCTS[4], 'audio red'), match(PRODUCTS[0], 'coffee black'), match(PRODUCTS[0], ' ')]"],["x","PRODUCTS.filter((p) => match(p, 'b')).map((p) => p.id)"]]},["[10, 15, 12, 0, 1]","[1, 3, 4, 8]"]);` } },
    { exercise: { task: { en: '**Step 4.** **The list.** `visible()` uses `state`: products with points and the right category (`All` = every one), sorted: `best` by points, then `score`; `low`/`high` by price; `stars` by `score` downwards.', hi: '**Step 4.** **List.** `visible()` `state` use kare: points wale aur sahi category (`All` = sab), sorted: `best` points se, phir `score`; `low`/`high` price se; `stars` `score` se ghat-ta.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f4f7; }
  body { margin: 0; color: #1a2233; font-family: system-ui, sans-serif; }
  #bar { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; padding: 12px 14px; background: #13294b; color: white; }
  .logo { font-size: 22px; letter-spacing: -1px; }
  #q { flex: 1 1 180px; order: 3; padding: 12px 14px; border: 0; border-radius: 10px; font-size: 16px; }
  #bag { margin-left: auto; padding: 9px 13px; border: 0; border-radius: 10px; background: #ffffff1c; color: white; font-weight: 600; }
  #bag i { display: inline-block; min-width: 20px; margin-left: 4px; border-radius: 99px; background: #ff9d2e; color: #13294b; font-style: normal; text-align: center; }
  .tools { display: flex; gap: 10px; align-items: center; padding: 12px 14px 0; }
  #cats { display: flex; flex: 1; gap: 8px; overflow-x: auto; }
  #cats button { padding: 8px 14px; border: 1px solid #cfd6e4; border-radius: 99px; background: white; white-space: nowrap; }
  #cats .on { background: #13294b; color: white; }
  #sort { padding: 9px; border: 1px solid #cfd6e4; border-radius: 9px; background: white; }
  #info { margin: 12px 14px 0; color: #5a6782; }
  #grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; padding: 12px 14px 30px; }
  #grid article { display: flex; flex-direction: column; overflow: hidden; border-radius: 14px; background: white; }
  #grid img { width: 100%; height: 130px; object-fit: cover; }
  #grid h3 { margin: 10px 12px 4px; font-size: 15px; line-height: 1.3; }
  .stars { margin: 0 12px; color: #e58a00; font-size: 14px; }
  .stars small { color: #5a6782; }
  .price { margin: 6px 12px; font-size: 19px; font-weight: 700; }
  .price s { color: #8893a8; font-size: 14px; font-weight: 400; }
  .price em { color: #12805c; font-size: 14px; font-style: normal; }
  #grid button { margin: auto 12px 12px; padding: 10px; border: 0; border-radius: 10px; background: #ff9d2e; color: #13294b; font-weight: 700; }
}
</style>
<header id="bar"><b class="logo">bazaro</b><input id="q" type="search" placeholder="Search for headphones, coffee …"><button id="bag">Cart <i>0</i></button></header>
<div class="tools"><div id="cats"></div><select id="sort"><option value="best">Best match</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="stars">Customer stars</option></select></div>
<p id="info"></p>
<main id="grid"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

const rupees = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
const off = (p) => Math.round((1 - p.price / p.old) * 100);

const score = (p) =>
  Number(((p.stars * p.votes + 3.5 * 50) / (p.votes + 50)).toFixed(2));

function match(p, text) {
  const wanted = text.toLowerCase().split(/\\s+/).filter(Boolean);
  if (!wanted.length) return 1;
  const words = p.name.toLowerCase().split(' ');
  let sum = 0;
  for (const w of wanted) {
    const points = words.includes(w)
      ? 10
      : words.some((x) => x.startsWith(w))
        ? 5
        : p.cat.toLowerCase().startsWith(w)
          ? 2
          : 0;
    if (!points) return 0;
    sum += points;
  }
  return sum;
}

// Step 4: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

const rupees = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
const off = (p) => Math.round((1 - p.price / p.old) * 100);

const score = (p) =>
  Number(((p.stars * p.votes + 3.5 * 50) / (p.votes + 50)).toFixed(2));

function match(p, text) {
  const wanted = text.toLowerCase().split(/\\s+/).filter(Boolean);
  if (!wanted.length) return 1;
  const words = p.name.toLowerCase().split(' ');
  let sum = 0;
  for (const w of wanted) {
    const points = words.includes(w)
      ? 10
      : words.some((x) => x.startsWith(w))
        ? 5
        : p.cat.toLowerCase().startsWith(w)
          ? 2
          : 0;
    if (!points) return 0;
    sum += points;
  }
  return sum;
}

function visible() {
  const list = PRODUCTS.filter(
    (p) =>
      (state.cat === 'All' || p.cat === state.cat) && match(p, state.text),
  );
  const order = {
    best: (a, b) =>
      match(b, state.text) - match(a, state.text) || score(b) - score(a),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    stars: (a, b) => score(b) - score(a),
  };
  return list.sort(order[state.sort]);
}`, test: `return jsx({"do":[["x","(() => { const go = (s) => { Object.assign(state, { text: '', cat: 'All', sort: 'best' }, s); const r = visible().map((p) => p.id); Object.assign(state, { text: '', cat: 'All', sort: 'best' }); return r; }; return [go({}), go({ text: 'co' }), go({ sort: 'low' }), go({ cat: 'Audio', sort: 'high' })]; })()"]]},["[[3, 1, 8, 6, 5, 4, 2, 7], [3, 8, 4, 6], [4, 8, 3, 7, 1, 2, 5, 6], [5, 1]]"]);` } },
    { exercise: { task: { en: `**Step 5.** **The cards.** \`card(p)\` returns the HTML of an \`<article data-id="1">\`: \`img\` (\`photos/….jpg\`, \`alt\` = name), \`h3\`, \`<p class="stars">★★★★★ <small>(2,310)</small></p>\` (stars rounded, filled up with \`☆\` to five; votes with \`toLocaleString('en-IN')\`), \`<p class="price">₹4,990 <s>₹7,990</s> <em>-38%</em></p>\` (old price and percent only if it is cheaper) and \`<button>Add to cart</button>\`.`, hi: `**Step 5.** **Cards.** \`card(p)\` \`<article data-id="1">\` ka HTML de: \`img\` (\`photos/….jpg\`, \`alt\` = naam), \`h3\`, \`<p class="stars">★★★★★ <small>(2,310)</small></p>\` (stars round, paanch tak \`☆\`; votes \`toLocaleString('en-IN')\`), \`<p class="price">₹4,990 <s>₹7,990</s> <em>-38%</em></p>\` (purani price aur percent sirf sasta ho tab), \`<button>Add to cart</button>\`.` }, html: `<style data-cs>
@layer base {
  html { background: #f3f4f7; }
  body { margin: 0; color: #1a2233; font-family: system-ui, sans-serif; }
  #bar { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; padding: 12px 14px; background: #13294b; color: white; }
  .logo { font-size: 22px; letter-spacing: -1px; }
  #q { flex: 1 1 180px; order: 3; padding: 12px 14px; border: 0; border-radius: 10px; font-size: 16px; }
  #bag { margin-left: auto; padding: 9px 13px; border: 0; border-radius: 10px; background: #ffffff1c; color: white; font-weight: 600; }
  #bag i { display: inline-block; min-width: 20px; margin-left: 4px; border-radius: 99px; background: #ff9d2e; color: #13294b; font-style: normal; text-align: center; }
  .tools { display: flex; gap: 10px; align-items: center; padding: 12px 14px 0; }
  #cats { display: flex; flex: 1; gap: 8px; overflow-x: auto; }
  #cats button { padding: 8px 14px; border: 1px solid #cfd6e4; border-radius: 99px; background: white; white-space: nowrap; }
  #cats .on { background: #13294b; color: white; }
  #sort { padding: 9px; border: 1px solid #cfd6e4; border-radius: 9px; background: white; }
  #info { margin: 12px 14px 0; color: #5a6782; }
  #grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; padding: 12px 14px 30px; }
  #grid article { display: flex; flex-direction: column; overflow: hidden; border-radius: 14px; background: white; }
  #grid img { width: 100%; height: 130px; object-fit: cover; }
  #grid h3 { margin: 10px 12px 4px; font-size: 15px; line-height: 1.3; }
  .stars { margin: 0 12px; color: #e58a00; font-size: 14px; }
  .stars small { color: #5a6782; }
  .price { margin: 6px 12px; font-size: 19px; font-weight: 700; }
  .price s { color: #8893a8; font-size: 14px; font-weight: 400; }
  .price em { color: #12805c; font-size: 14px; font-style: normal; }
  #grid button { margin: auto 12px 12px; padding: 10px; border: 0; border-radius: 10px; background: #ff9d2e; color: #13294b; font-weight: 700; }
}
</style>
<header id="bar"><b class="logo">bazaro</b><input id="q" type="search" placeholder="Search for headphones, coffee …"><button id="bag">Cart <i>0</i></button></header>
<div class="tools"><div id="cats"></div><select id="sort"><option value="best">Best match</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="stars">Customer stars</option></select></div>
<p id="info"></p>
<main id="grid"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

const rupees = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
const off = (p) => Math.round((1 - p.price / p.old) * 100);

const score = (p) =>
  Number(((p.stars * p.votes + 3.5 * 50) / (p.votes + 50)).toFixed(2));

function match(p, text) {
  const wanted = text.toLowerCase().split(/\\s+/).filter(Boolean);
  if (!wanted.length) return 1;
  const words = p.name.toLowerCase().split(' ');
  let sum = 0;
  for (const w of wanted) {
    const points = words.includes(w)
      ? 10
      : words.some((x) => x.startsWith(w))
        ? 5
        : p.cat.toLowerCase().startsWith(w)
          ? 2
          : 0;
    if (!points) return 0;
    sum += points;
  }
  return sum;
}

function visible() {
  const list = PRODUCTS.filter(
    (p) =>
      (state.cat === 'All' || p.cat === state.cat) && match(p, state.text),
  );
  const order = {
    best: (a, b) =>
      match(b, state.text) - match(a, state.text) || score(b) - score(a),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    stars: (a, b) => score(b) - score(a),
  };
  return list.sort(order[state.sort]);
}

// Step 5: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

const rupees = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
const off = (p) => Math.round((1 - p.price / p.old) * 100);

const score = (p) =>
  Number(((p.stars * p.votes + 3.5 * 50) / (p.votes + 50)).toFixed(2));

function match(p, text) {
  const wanted = text.toLowerCase().split(/\\s+/).filter(Boolean);
  if (!wanted.length) return 1;
  const words = p.name.toLowerCase().split(' ');
  let sum = 0;
  for (const w of wanted) {
    const points = words.includes(w)
      ? 10
      : words.some((x) => x.startsWith(w))
        ? 5
        : p.cat.toLowerCase().startsWith(w)
          ? 2
          : 0;
    if (!points) return 0;
    sum += points;
  }
  return sum;
}

function visible() {
  const list = PRODUCTS.filter(
    (p) =>
      (state.cat === 'All' || p.cat === state.cat) && match(p, state.text),
  );
  const order = {
    best: (a, b) =>
      match(b, state.text) - match(a, state.text) || score(b) - score(a),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    stars: (a, b) => score(b) - score(a),
  };
  return list.sort(order[state.sort]);
}

function card(p) {
  const n = Math.round(p.stars);
  const cheaper = off(p)
    ? \` <s>\${rupees(p.old)}</s> <em>-\${off(p)}%</em>\`
    : '';
  return \`<article data-id="\${p.id}">
    <img src="photos/\${p.pic}.jpg" alt="\${p.name}" loading="lazy">
    <h3>\${p.name}</h3>
    <p class="stars">\${'★'.repeat(n)}\${'☆'.repeat(5 - n)} <small>(\${p.votes.toLocaleString('en-IN')})</small></p>
    <p class="price">\${rupees(p.price)}\${cheaper}</p>
    <button>Add to cart</button>
  </article>\`;
}`, test: `return jsx({"do":[["x","(() => { const d = document.createElement('div'); d.innerHTML = card(PRODUCTS[0]) + card(PRODUCTS[1]); return [d.querySelector('.stars').textContent.trim(), [...d.querySelectorAll('.price')].map((x) => x.textContent.trim()), d.querySelectorAll('s').length, d.querySelector('article').dataset.id, d.querySelector('img').alt]; })()"]]},["[\\"★★★★★ (2,310)\\", [\\"₹4,990 ₹7,990 -38%\\", \\"₹8,900\\"], 1, \\"1\\", \\"Studio headphones black\\"]"]);` } },
    { exercise: { task: { en: '**Step 6.** **Draw everything.** `render()` puts the cards into `#grid` and writes `8 results` (or `1 result`, or `Nothing found for "tea"`) into `#info`. `#cats` gets a button for `All` and each category (in the order of the list), the chosen one with the class `on`. Call it once.', hi: '**Step 6.** **Sab draw.** `render()` cards `#grid` mein daale aur `#info` mein `8 results` (ya `1 result`, ya `Nothing found for "tea"`). `#cats` mein `All` aur har category ka button (list ke order mein), chune hue par class `on`. Ek baar call karo.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f4f7; }
  body { margin: 0; color: #1a2233; font-family: system-ui, sans-serif; }
  #bar { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; padding: 12px 14px; background: #13294b; color: white; }
  .logo { font-size: 22px; letter-spacing: -1px; }
  #q { flex: 1 1 180px; order: 3; padding: 12px 14px; border: 0; border-radius: 10px; font-size: 16px; }
  #bag { margin-left: auto; padding: 9px 13px; border: 0; border-radius: 10px; background: #ffffff1c; color: white; font-weight: 600; }
  #bag i { display: inline-block; min-width: 20px; margin-left: 4px; border-radius: 99px; background: #ff9d2e; color: #13294b; font-style: normal; text-align: center; }
  .tools { display: flex; gap: 10px; align-items: center; padding: 12px 14px 0; }
  #cats { display: flex; flex: 1; gap: 8px; overflow-x: auto; }
  #cats button { padding: 8px 14px; border: 1px solid #cfd6e4; border-radius: 99px; background: white; white-space: nowrap; }
  #cats .on { background: #13294b; color: white; }
  #sort { padding: 9px; border: 1px solid #cfd6e4; border-radius: 9px; background: white; }
  #info { margin: 12px 14px 0; color: #5a6782; }
  #grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; padding: 12px 14px 30px; }
  #grid article { display: flex; flex-direction: column; overflow: hidden; border-radius: 14px; background: white; }
  #grid img { width: 100%; height: 130px; object-fit: cover; }
  #grid h3 { margin: 10px 12px 4px; font-size: 15px; line-height: 1.3; }
  .stars { margin: 0 12px; color: #e58a00; font-size: 14px; }
  .stars small { color: #5a6782; }
  .price { margin: 6px 12px; font-size: 19px; font-weight: 700; }
  .price s { color: #8893a8; font-size: 14px; font-weight: 400; }
  .price em { color: #12805c; font-size: 14px; font-style: normal; }
  #grid button { margin: auto 12px 12px; padding: 10px; border: 0; border-radius: 10px; background: #ff9d2e; color: #13294b; font-weight: 700; }
}
</style>
<header id="bar"><b class="logo">bazaro</b><input id="q" type="search" placeholder="Search for headphones, coffee …"><button id="bag">Cart <i>0</i></button></header>
<div class="tools"><div id="cats"></div><select id="sort"><option value="best">Best match</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="stars">Customer stars</option></select></div>
<p id="info"></p>
<main id="grid"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

const rupees = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
const off = (p) => Math.round((1 - p.price / p.old) * 100);

const score = (p) =>
  Number(((p.stars * p.votes + 3.5 * 50) / (p.votes + 50)).toFixed(2));

function match(p, text) {
  const wanted = text.toLowerCase().split(/\\s+/).filter(Boolean);
  if (!wanted.length) return 1;
  const words = p.name.toLowerCase().split(' ');
  let sum = 0;
  for (const w of wanted) {
    const points = words.includes(w)
      ? 10
      : words.some((x) => x.startsWith(w))
        ? 5
        : p.cat.toLowerCase().startsWith(w)
          ? 2
          : 0;
    if (!points) return 0;
    sum += points;
  }
  return sum;
}

function visible() {
  const list = PRODUCTS.filter(
    (p) =>
      (state.cat === 'All' || p.cat === state.cat) && match(p, state.text),
  );
  const order = {
    best: (a, b) =>
      match(b, state.text) - match(a, state.text) || score(b) - score(a),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    stars: (a, b) => score(b) - score(a),
  };
  return list.sort(order[state.sort]);
}

function card(p) {
  const n = Math.round(p.stars);
  const cheaper = off(p)
    ? \` <s>\${rupees(p.old)}</s> <em>-\${off(p)}%</em>\`
    : '';
  return \`<article data-id="\${p.id}">
    <img src="photos/\${p.pic}.jpg" alt="\${p.name}" loading="lazy">
    <h3>\${p.name}</h3>
    <p class="stars">\${'★'.repeat(n)}\${'☆'.repeat(5 - n)} <small>(\${p.votes.toLocaleString('en-IN')})</small></p>
    <p class="price">\${rupees(p.price)}\${cheaper}</p>
    <button>Add to cart</button>
  </article>\`;
}

// Step 6: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

const rupees = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
const off = (p) => Math.round((1 - p.price / p.old) * 100);

const score = (p) =>
  Number(((p.stars * p.votes + 3.5 * 50) / (p.votes + 50)).toFixed(2));

function match(p, text) {
  const wanted = text.toLowerCase().split(/\\s+/).filter(Boolean);
  if (!wanted.length) return 1;
  const words = p.name.toLowerCase().split(' ');
  let sum = 0;
  for (const w of wanted) {
    const points = words.includes(w)
      ? 10
      : words.some((x) => x.startsWith(w))
        ? 5
        : p.cat.toLowerCase().startsWith(w)
          ? 2
          : 0;
    if (!points) return 0;
    sum += points;
  }
  return sum;
}

function visible() {
  const list = PRODUCTS.filter(
    (p) =>
      (state.cat === 'All' || p.cat === state.cat) && match(p, state.text),
  );
  const order = {
    best: (a, b) =>
      match(b, state.text) - match(a, state.text) || score(b) - score(a),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    stars: (a, b) => score(b) - score(a),
  };
  return list.sort(order[state.sort]);
}

function card(p) {
  const n = Math.round(p.stars);
  const cheaper = off(p)
    ? \` <s>\${rupees(p.old)}</s> <em>-\${off(p)}%</em>\`
    : '';
  return \`<article data-id="\${p.id}">
    <img src="photos/\${p.pic}.jpg" alt="\${p.name}" loading="lazy">
    <h3>\${p.name}</h3>
    <p class="stars">\${'★'.repeat(n)}\${'☆'.repeat(5 - n)} <small>(\${p.votes.toLocaleString('en-IN')})</small></p>
    <p class="price">\${rupees(p.price)}\${cheaper}</p>
    <button>Add to cart</button>
  </article>\`;
}

function render() {
  const list = visible();
  $('#grid').innerHTML = list.map(card).join('');
  $('#info').textContent = !list.length
    ? \`Nothing found for "\${state.text}"\`
    : list.length === 1
      ? '1 result'
      : \`\${list.length} results\`;
  const cats = ['All', ...new Set(PRODUCTS.map((p) => p.cat))];
  $('#cats').innerHTML = cats
    .map(
      (c) => \`<button class="\${c === state.cat ? 'on' : ''}">\${c}</button>\`,
    )
    .join('');
}
render();`, test: `return jsx({"do":[["x","[see('#info'), see('#cats button'), see('#cats .on'), document.querySelectorAll('#grid article').length, see('#grid h3')]"]]},["[\\"8 results\\", [\\"All\\", \\"Audio\\", \\"Fashion\\", \\"Food\\", \\"Home\\", \\"Computers\\", \\"Books\\"], \\"All\\", 8, [\\"Roasted coffee beans 1 kg\\", \\"Studio headphones black\\", \\"Cook book of the hills\\", \\"Notebook laptop 14 inch\\", \\"Electric guitar red\\", \\"Coffee cup black\\", \\"Classic wrist watch\\", \\"Perfume amber 50 ml\\"]]"]);` } },
    { exercise: { task: { en: '**Step 7.** **Search, filter, sort.** Typing in `#q` (wait 150 ms after the last letter: *debounce*), a click on a category and a new choice in `#sort` change `state` and draw again.', hi: '**Step 7.** **Search, filter, sort.** `#q` mein likhna (aakhri letter ke 150 ms baad: *debounce*), category par click aur `#sort` ki nayi choice `state` badlein aur dobara draw karein.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f4f7; }
  body { margin: 0; color: #1a2233; font-family: system-ui, sans-serif; }
  #bar { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; padding: 12px 14px; background: #13294b; color: white; }
  .logo { font-size: 22px; letter-spacing: -1px; }
  #q { flex: 1 1 180px; order: 3; padding: 12px 14px; border: 0; border-radius: 10px; font-size: 16px; }
  #bag { margin-left: auto; padding: 9px 13px; border: 0; border-radius: 10px; background: #ffffff1c; color: white; font-weight: 600; }
  #bag i { display: inline-block; min-width: 20px; margin-left: 4px; border-radius: 99px; background: #ff9d2e; color: #13294b; font-style: normal; text-align: center; }
  .tools { display: flex; gap: 10px; align-items: center; padding: 12px 14px 0; }
  #cats { display: flex; flex: 1; gap: 8px; overflow-x: auto; }
  #cats button { padding: 8px 14px; border: 1px solid #cfd6e4; border-radius: 99px; background: white; white-space: nowrap; }
  #cats .on { background: #13294b; color: white; }
  #sort { padding: 9px; border: 1px solid #cfd6e4; border-radius: 9px; background: white; }
  #info { margin: 12px 14px 0; color: #5a6782; }
  #grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; padding: 12px 14px 30px; }
  #grid article { display: flex; flex-direction: column; overflow: hidden; border-radius: 14px; background: white; }
  #grid img { width: 100%; height: 130px; object-fit: cover; }
  #grid h3 { margin: 10px 12px 4px; font-size: 15px; line-height: 1.3; }
  .stars { margin: 0 12px; color: #e58a00; font-size: 14px; }
  .stars small { color: #5a6782; }
  .price { margin: 6px 12px; font-size: 19px; font-weight: 700; }
  .price s { color: #8893a8; font-size: 14px; font-weight: 400; }
  .price em { color: #12805c; font-size: 14px; font-style: normal; }
  #grid button { margin: auto 12px 12px; padding: 10px; border: 0; border-radius: 10px; background: #ff9d2e; color: #13294b; font-weight: 700; }
}
</style>
<header id="bar"><b class="logo">bazaro</b><input id="q" type="search" placeholder="Search for headphones, coffee …"><button id="bag">Cart <i>0</i></button></header>
<div class="tools"><div id="cats"></div><select id="sort"><option value="best">Best match</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="stars">Customer stars</option></select></div>
<p id="info"></p>
<main id="grid"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

const rupees = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
const off = (p) => Math.round((1 - p.price / p.old) * 100);

const score = (p) =>
  Number(((p.stars * p.votes + 3.5 * 50) / (p.votes + 50)).toFixed(2));

function match(p, text) {
  const wanted = text.toLowerCase().split(/\\s+/).filter(Boolean);
  if (!wanted.length) return 1;
  const words = p.name.toLowerCase().split(' ');
  let sum = 0;
  for (const w of wanted) {
    const points = words.includes(w)
      ? 10
      : words.some((x) => x.startsWith(w))
        ? 5
        : p.cat.toLowerCase().startsWith(w)
          ? 2
          : 0;
    if (!points) return 0;
    sum += points;
  }
  return sum;
}

function visible() {
  const list = PRODUCTS.filter(
    (p) =>
      (state.cat === 'All' || p.cat === state.cat) && match(p, state.text),
  );
  const order = {
    best: (a, b) =>
      match(b, state.text) - match(a, state.text) || score(b) - score(a),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    stars: (a, b) => score(b) - score(a),
  };
  return list.sort(order[state.sort]);
}

function card(p) {
  const n = Math.round(p.stars);
  const cheaper = off(p)
    ? \` <s>\${rupees(p.old)}</s> <em>-\${off(p)}%</em>\`
    : '';
  return \`<article data-id="\${p.id}">
    <img src="photos/\${p.pic}.jpg" alt="\${p.name}" loading="lazy">
    <h3>\${p.name}</h3>
    <p class="stars">\${'★'.repeat(n)}\${'☆'.repeat(5 - n)} <small>(\${p.votes.toLocaleString('en-IN')})</small></p>
    <p class="price">\${rupees(p.price)}\${cheaper}</p>
    <button>Add to cart</button>
  </article>\`;
}

function render() {
  const list = visible();
  $('#grid').innerHTML = list.map(card).join('');
  $('#info').textContent = !list.length
    ? \`Nothing found for "\${state.text}"\`
    : list.length === 1
      ? '1 result'
      : \`\${list.length} results\`;
  const cats = ['All', ...new Set(PRODUCTS.map((p) => p.cat))];
  $('#cats').innerHTML = cats
    .map(
      (c) => \`<button class="\${c === state.cat ? 'on' : ''}">\${c}</button>\`,
    )
    .join('');
}
render();

// Step 7: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

const rupees = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
const off = (p) => Math.round((1 - p.price / p.old) * 100);

const score = (p) =>
  Number(((p.stars * p.votes + 3.5 * 50) / (p.votes + 50)).toFixed(2));

function match(p, text) {
  const wanted = text.toLowerCase().split(/\\s+/).filter(Boolean);
  if (!wanted.length) return 1;
  const words = p.name.toLowerCase().split(' ');
  let sum = 0;
  for (const w of wanted) {
    const points = words.includes(w)
      ? 10
      : words.some((x) => x.startsWith(w))
        ? 5
        : p.cat.toLowerCase().startsWith(w)
          ? 2
          : 0;
    if (!points) return 0;
    sum += points;
  }
  return sum;
}

function visible() {
  const list = PRODUCTS.filter(
    (p) =>
      (state.cat === 'All' || p.cat === state.cat) && match(p, state.text),
  );
  const order = {
    best: (a, b) =>
      match(b, state.text) - match(a, state.text) || score(b) - score(a),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    stars: (a, b) => score(b) - score(a),
  };
  return list.sort(order[state.sort]);
}

function card(p) {
  const n = Math.round(p.stars);
  const cheaper = off(p)
    ? \` <s>\${rupees(p.old)}</s> <em>-\${off(p)}%</em>\`
    : '';
  return \`<article data-id="\${p.id}">
    <img src="photos/\${p.pic}.jpg" alt="\${p.name}" loading="lazy">
    <h3>\${p.name}</h3>
    <p class="stars">\${'★'.repeat(n)}\${'☆'.repeat(5 - n)} <small>(\${p.votes.toLocaleString('en-IN')})</small></p>
    <p class="price">\${rupees(p.price)}\${cheaper}</p>
    <button>Add to cart</button>
  </article>\`;
}

function render() {
  const list = visible();
  $('#grid').innerHTML = list.map(card).join('');
  $('#info').textContent = !list.length
    ? \`Nothing found for "\${state.text}"\`
    : list.length === 1
      ? '1 result'
      : \`\${list.length} results\`;
  const cats = ['All', ...new Set(PRODUCTS.map((p) => p.cat))];
  $('#cats').innerHTML = cats
    .map(
      (c) => \`<button class="\${c === state.cat ? 'on' : ''}">\${c}</button>\`,
    )
    .join('');
}
render();

let timer;
$('#q').addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    state.text = $('#q').value;
    render();
  }, 150);
});
$('#cats').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  state.cat = event.target.textContent;
  render();
});
$('#sort').addEventListener('change', () => {
  state.sort = $('#sort').value;
  render();
});`, test: `return jsx({"do":[["input","#q","coffee"],["x","see('#info')"],["wait","250"],["x","[see('#info'), see('#grid h3')]"],["pick","#sort","low"],["x","see('#grid h3')"],["click","#cats button:nth-child(2)"],["x","[see('#cats .on'), see('#info')]"]]},["\\"8 results\\"","[\\"2 results\\", [\\"Roasted coffee beans 1 kg\\", \\"Coffee cup black\\"]]","[\\"Coffee cup black\\", \\"Roasted coffee beans 1 kg\\"]","[\\"Audio\\", \\"Nothing found for \\\\\\"coffee\\\\\\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 8.** **The cart.** `Add to cart` counts in `state.cart` (`{ 3: 2 }`), `#bag i` shows the number of pieces, and the button says `Added ✓` for 200 ms.', hi: '**Step 8.** **Cart.** `Add to cart` `state.cart` mein gine (`{ 3: 2 }`), `#bag i` pieces ki ginti dikhaye, button 200 ms `Added ✓` kahe.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f4f7; }
  body { margin: 0; color: #1a2233; font-family: system-ui, sans-serif; }
  #bar { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; padding: 12px 14px; background: #13294b; color: white; }
  .logo { font-size: 22px; letter-spacing: -1px; }
  #q { flex: 1 1 180px; order: 3; padding: 12px 14px; border: 0; border-radius: 10px; font-size: 16px; }
  #bag { margin-left: auto; padding: 9px 13px; border: 0; border-radius: 10px; background: #ffffff1c; color: white; font-weight: 600; }
  #bag i { display: inline-block; min-width: 20px; margin-left: 4px; border-radius: 99px; background: #ff9d2e; color: #13294b; font-style: normal; text-align: center; }
  .tools { display: flex; gap: 10px; align-items: center; padding: 12px 14px 0; }
  #cats { display: flex; flex: 1; gap: 8px; overflow-x: auto; }
  #cats button { padding: 8px 14px; border: 1px solid #cfd6e4; border-radius: 99px; background: white; white-space: nowrap; }
  #cats .on { background: #13294b; color: white; }
  #sort { padding: 9px; border: 1px solid #cfd6e4; border-radius: 9px; background: white; }
  #info { margin: 12px 14px 0; color: #5a6782; }
  #grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; padding: 12px 14px 30px; }
  #grid article { display: flex; flex-direction: column; overflow: hidden; border-radius: 14px; background: white; }
  #grid img { width: 100%; height: 130px; object-fit: cover; }
  #grid h3 { margin: 10px 12px 4px; font-size: 15px; line-height: 1.3; }
  .stars { margin: 0 12px; color: #e58a00; font-size: 14px; }
  .stars small { color: #5a6782; }
  .price { margin: 6px 12px; font-size: 19px; font-weight: 700; }
  .price s { color: #8893a8; font-size: 14px; font-weight: 400; }
  .price em { color: #12805c; font-size: 14px; font-style: normal; }
  #grid button { margin: auto 12px 12px; padding: 10px; border: 0; border-radius: 10px; background: #ff9d2e; color: #13294b; font-weight: 700; }
}
</style>
<header id="bar"><b class="logo">bazaro</b><input id="q" type="search" placeholder="Search for headphones, coffee …"><button id="bag">Cart <i>0</i></button></header>
<div class="tools"><div id="cats"></div><select id="sort"><option value="best">Best match</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="stars">Customer stars</option></select></div>
<p id="info"></p>
<main id="grid"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

const rupees = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
const off = (p) => Math.round((1 - p.price / p.old) * 100);

const score = (p) =>
  Number(((p.stars * p.votes + 3.5 * 50) / (p.votes + 50)).toFixed(2));

function match(p, text) {
  const wanted = text.toLowerCase().split(/\\s+/).filter(Boolean);
  if (!wanted.length) return 1;
  const words = p.name.toLowerCase().split(' ');
  let sum = 0;
  for (const w of wanted) {
    const points = words.includes(w)
      ? 10
      : words.some((x) => x.startsWith(w))
        ? 5
        : p.cat.toLowerCase().startsWith(w)
          ? 2
          : 0;
    if (!points) return 0;
    sum += points;
  }
  return sum;
}

function visible() {
  const list = PRODUCTS.filter(
    (p) =>
      (state.cat === 'All' || p.cat === state.cat) && match(p, state.text),
  );
  const order = {
    best: (a, b) =>
      match(b, state.text) - match(a, state.text) || score(b) - score(a),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    stars: (a, b) => score(b) - score(a),
  };
  return list.sort(order[state.sort]);
}

function card(p) {
  const n = Math.round(p.stars);
  const cheaper = off(p)
    ? \` <s>\${rupees(p.old)}</s> <em>-\${off(p)}%</em>\`
    : '';
  return \`<article data-id="\${p.id}">
    <img src="photos/\${p.pic}.jpg" alt="\${p.name}" loading="lazy">
    <h3>\${p.name}</h3>
    <p class="stars">\${'★'.repeat(n)}\${'☆'.repeat(5 - n)} <small>(\${p.votes.toLocaleString('en-IN')})</small></p>
    <p class="price">\${rupees(p.price)}\${cheaper}</p>
    <button>Add to cart</button>
  </article>\`;
}

function render() {
  const list = visible();
  $('#grid').innerHTML = list.map(card).join('');
  $('#info').textContent = !list.length
    ? \`Nothing found for "\${state.text}"\`
    : list.length === 1
      ? '1 result'
      : \`\${list.length} results\`;
  const cats = ['All', ...new Set(PRODUCTS.map((p) => p.cat))];
  $('#cats').innerHTML = cats
    .map(
      (c) => \`<button class="\${c === state.cat ? 'on' : ''}">\${c}</button>\`,
    )
    .join('');
}
render();

let timer;
$('#q').addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    state.text = $('#q').value;
    render();
  }, 150);
});
$('#cats').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  state.cat = event.target.textContent;
  render();
});
$('#sort').addEventListener('change', () => {
  state.sort = $('#sort').value;
  render();
});

// Step 8: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  {
    id: 1,
    name: 'Studio headphones black',
    cat: 'Audio',
    price: 4990,
    old: 7990,
    stars: 4.6,
    votes: 2310,
    pic: 'headphones',
  },
  {
    id: 2,
    name: 'Classic wrist watch',
    cat: 'Fashion',
    price: 8900,
    old: 8900,
    stars: 4.2,
    votes: 120,
    pic: 'watch',
  },
  {
    id: 3,
    name: 'Roasted coffee beans 1 kg',
    cat: 'Food',
    price: 890,
    old: 1100,
    stars: 4.8,
    votes: 5400,
    pic: 'beans',
  },
  {
    id: 4,
    name: 'Coffee cup black',
    cat: 'Home',
    price: 340,
    old: 500,
    stars: 4.1,
    votes: 760,
    pic: 'cup',
  },
  {
    id: 5,
    name: 'Electric guitar red',
    cat: 'Audio',
    price: 15900,
    old: 19900,
    stars: 4.4,
    votes: 88,
    pic: 'guitar',
  },
  {
    id: 6,
    name: 'Notebook laptop 14 inch',
    cat: 'Computers',
    price: 52900,
    old: 64900,
    stars: 4.3,
    votes: 1902,
    pic: 'laptop',
  },
  {
    id: 7,
    name: 'Perfume amber 50 ml',
    cat: 'Fashion',
    price: 2400,
    old: 3000,
    stars: 3.9,
    votes: 14,
    pic: 'perfume',
  },
  {
    id: 8,
    name: 'Cook book of the hills',
    cat: 'Books',
    price: 650,
    old: 650,
    stars: 4.7,
    votes: 310,
    pic: 'cookbook',
  },
];
const state = { text: '', cat: 'All', sort: 'best', cart: {} };

const rupees = (n) => \`₹\${n.toLocaleString('en-IN')}\`;
const off = (p) => Math.round((1 - p.price / p.old) * 100);

const score = (p) =>
  Number(((p.stars * p.votes + 3.5 * 50) / (p.votes + 50)).toFixed(2));

function match(p, text) {
  const wanted = text.toLowerCase().split(/\\s+/).filter(Boolean);
  if (!wanted.length) return 1;
  const words = p.name.toLowerCase().split(' ');
  let sum = 0;
  for (const w of wanted) {
    const points = words.includes(w)
      ? 10
      : words.some((x) => x.startsWith(w))
        ? 5
        : p.cat.toLowerCase().startsWith(w)
          ? 2
          : 0;
    if (!points) return 0;
    sum += points;
  }
  return sum;
}

function visible() {
  const list = PRODUCTS.filter(
    (p) =>
      (state.cat === 'All' || p.cat === state.cat) && match(p, state.text),
  );
  const order = {
    best: (a, b) =>
      match(b, state.text) - match(a, state.text) || score(b) - score(a),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    stars: (a, b) => score(b) - score(a),
  };
  return list.sort(order[state.sort]);
}

function card(p) {
  const n = Math.round(p.stars);
  const cheaper = off(p)
    ? \` <s>\${rupees(p.old)}</s> <em>-\${off(p)}%</em>\`
    : '';
  return \`<article data-id="\${p.id}">
    <img src="photos/\${p.pic}.jpg" alt="\${p.name}" loading="lazy">
    <h3>\${p.name}</h3>
    <p class="stars">\${'★'.repeat(n)}\${'☆'.repeat(5 - n)} <small>(\${p.votes.toLocaleString('en-IN')})</small></p>
    <p class="price">\${rupees(p.price)}\${cheaper}</p>
    <button>Add to cart</button>
  </article>\`;
}

function render() {
  const list = visible();
  $('#grid').innerHTML = list.map(card).join('');
  $('#info').textContent = !list.length
    ? \`Nothing found for "\${state.text}"\`
    : list.length === 1
      ? '1 result'
      : \`\${list.length} results\`;
  const cats = ['All', ...new Set(PRODUCTS.map((p) => p.cat))];
  $('#cats').innerHTML = cats
    .map(
      (c) => \`<button class="\${c === state.cat ? 'on' : ''}">\${c}</button>\`,
    )
    .join('');
}
render();

let timer;
$('#q').addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    state.text = $('#q').value;
    render();
  }, 150);
});
$('#cats').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  state.cat = event.target.textContent;
  render();
});
$('#sort').addEventListener('change', () => {
  state.sort = $('#sort').value;
  render();
});

$('#grid').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const { id } = event.target.closest('article').dataset;
  state.cart[id] = (state.cart[id] ?? 0) + 1;
  $('#bag i').textContent = Object.values(state.cart).reduce(
    (a, n) => a + n,
    0,
  );
  event.target.textContent = 'Added ✓';
  setTimeout(() => {
    event.target.textContent = 'Add to cart';
  }, 200);
});`, test: `return jsx({"do":[["click","[data-id=\\"3\\"] button"],["click","[data-id=\\"3\\"] button"],["click","[data-id=\\"1\\"] button"],["x","[state.cart, see('#bag i'), see('[data-id=\\"1\\"] button')]"],["wait","300"],["see","[data-id=\\"1\\"] button"]]},["[{ 1: 1, 3: 2 }, \\"3\\", \\"Added ✓\\"]","\\"Add to cart\\""]);` } },
    { quiz: [{ q: { en: 'Why do we wait 150 ms after the last letter before searching?', hi: 'Search se pehle aakhri letter ke 150 ms baad tak kyun rukte hain?' }, options: [{ en: 'Otherwise each letter asks the server: 10 letters = 10 requests, 9 of them for nothing', hi: 'Warna har letter server se poochhe: 10 letters = 10 requests, 9 bekaar' }, { en: '`input` comes too late', hi: '`input` der se aata hai' }, { en: 'The user must not notice the search', hi: 'User ko search pata na chale' }], answer: 0, why: { en: 'This is called *debounce*. With millions of users it saves many servers.', hi: 'Isse *debounce* kehte hain. Lakhon users par bahut servers bachte hain.' } }] },
  ],
};
