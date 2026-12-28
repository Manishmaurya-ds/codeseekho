export default {
  id: 'js-dom-attributes',
  title: { en: 'Attributes, properties and data-*', hi: 'Attributes, properties aur data-*' },
  blocks: [
    { en: `An **attribute** stands in the HTML (\`<input value="5" disabled>\`). A **property** belongs to the object (\`input.value\`). At the start they are equal, later the property tells what is **now**: if somebody types 7, \`input.value\` is \`'7'\`, the attribute still \`'5'\`.

- Properties: \`link.href\`, \`image.src\`, \`image.alt\`, \`input.value\`, \`box.checked\`, \`button.disabled = true\`
- Attributes: \`getAttribute('href')\`, \`setAttribute('aria-expanded', 'true')\`, \`removeAttribute\`, \`hasAttribute\`, \`toggleAttribute\`. Needed for \`aria-…\` and your own names.
- **Your own data**: \`<li data-id="7" data-price-inr="60">\` → \`li.dataset.id\`, \`li.dataset.priceInr\`. Always text!`, hi: `**Attribute** HTML mein hota hai (\`<input value="5" disabled>\`). **Property** object ki (\`input.value\`). Shuru mein barabar, baad mein property batati hai **abhi** kya hai: koi 7 likhe toh \`input.value\` \`'7'\`, attribute abhi bhi \`'5'\`.

- Properties: \`link.href\`, \`image.src\`, \`image.alt\`, \`input.value\`, \`box.checked\`, \`button.disabled = true\`
- Attributes: \`getAttribute('href')\`, \`setAttribute('aria-expanded', 'true')\`, \`removeAttribute\`, \`hasAttribute\`, \`toggleAttribute\`. \`aria-…\` aur apne naamon ke liye.
- **Apna data**: \`<li data-id="7" data-price-inr="60">\` → \`li.dataset.id\`, \`li.dataset.priceInr\`. Hamesha text!` },
    { title: { en: 'Data in the page', hi: 'Page mein data' }, code: `const li = document.querySelector('[data-id="3"]');
console.log(li.dataset.price, typeof li.dataset.price, 'sold' in li.dataset);
li.dataset.color = 'blue';
console.log(li.getAttribute('data-color'));

const link = document.querySelector('#link');
console.log(link.getAttribute('href'), link.hash);
link.setAttribute('aria-current', 'page');
console.log(link.outerHTML);`, html: `<style data-cs>
@layer base {
  li { padding: 6px 0; }
  [data-sold] { opacity: .5; text-decoration: line-through; }
  button { padding: 10px 18px; border: 0; border-radius: 10px; background: #14532d; color: white; font: inherit; }
  button:disabled { background: #9aa5a0; }
}
</style>
<ul id="list">
  <li data-id="1" data-price="60">Notebook</li>
  <li data-id="2" data-price="10">Pen</li>
  <li data-id="3" data-price="1200" data-sold>Backpack</li>
</ul>
<a id="link" href="#home">Home</a>
<button id="buy">Buy</button>
<label><input type="checkbox" id="agree"> I agree</label>` },
    { exercise: { task: { en: 'Put the sum of all `data-price` into `sum`.', hi: 'Saare `data-price` ka jod `sum` mein.' }, html: `<style data-cs>
@layer base {
  li { padding: 6px 0; }
  [data-sold] { opacity: .5; text-decoration: line-through; }
  button { padding: 10px 18px; border: 0; border-radius: 10px; background: #14532d; color: white; font: inherit; }
  button:disabled { background: #9aa5a0; }
}
</style>
<ul id="list">
  <li data-id="1" data-price="60">Notebook</li>
  <li data-id="2" data-price="10">Pen</li>
  <li data-id="3" data-price="1200" data-sold>Backpack</li>
</ul>
<a id="link" href="#home">Home</a>
<button id="buy">Buy</button>
<label><input type="checkbox" id="agree"> I agree</label>`, starter: '', solution: `let sum = 0;
for (const li of document.querySelectorAll('li'))
  sum += Number(li.dataset.price);`, test: 'return jsx({"do":[["x","sum"]]},["1270"]);' } },
    { exercise: { task: { en: 'Disable the button `#buy` and write `Sold out` on it.', hi: 'Button `#buy` disable karo aur uspar `Sold out` likho.' }, html: `<style data-cs>
@layer base {
  li { padding: 6px 0; }
  [data-sold] { opacity: .5; text-decoration: line-through; }
  button { padding: 10px 18px; border: 0; border-radius: 10px; background: #14532d; color: white; font: inherit; }
  button:disabled { background: #9aa5a0; }
}
</style>
<ul id="list">
  <li data-id="1" data-price="60">Notebook</li>
  <li data-id="2" data-price="10">Pen</li>
  <li data-id="3" data-price="1200" data-sold>Backpack</li>
</ul>
<a id="link" href="#home">Home</a>
<button id="buy">Buy</button>
<label><input type="checkbox" id="agree"> I agree</label>`, starter: '', solution: `const buy = document.querySelector('#buy');
buy.disabled = true;
buy.textContent = 'Sold out';`, test: `return jsx({"do":[["see","#buy"],["x","document.querySelector('#buy').disabled"]]},["\\"Sold out\\"","true"]);` } },
    { exercise: { task: { en: 'Write `openLink(url)`: `#link` leads to this address and opens in a new tab (`target` `_blank`, `rel` `noopener`).', hi: '`openLink(url)` likho: `#link` is address par le jaaye aur naye tab mein khule (`target` `_blank`, `rel` `noopener`).' }, html: `<style data-cs>
@layer base {
  li { padding: 6px 0; }
  [data-sold] { opacity: .5; text-decoration: line-through; }
  button { padding: 10px 18px; border: 0; border-radius: 10px; background: #14532d; color: white; font: inherit; }
  button:disabled { background: #9aa5a0; }
}
</style>
<ul id="list">
  <li data-id="1" data-price="60">Notebook</li>
  <li data-id="2" data-price="10">Pen</li>
  <li data-id="3" data-price="1200" data-sold>Backpack</li>
</ul>
<a id="link" href="#home">Home</a>
<button id="buy">Buy</button>
<label><input type="checkbox" id="agree"> I agree</label>`, starter: '', solution: `function openLink(url) {
  const link = document.querySelector('#link');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
}`, test: `return jsx({"do":[["x","(() => { openLink('https://example.org/a'); const l = document.querySelector('#link'); return [l.getAttribute('href'), l.target, l.rel]; })()"]]},["[\\"https://example.org/a\\", \\"_blank\\", \\"noopener\\"]"]);` } },
    { exercise: { task: { en: 'Write `markSold(id)`: the product with this `data-id` gets the attribute `data-sold`. If there is no such product, nothing happens.', hi: '`markSold(id)` likho: is `data-id` wale product ko `data-sold` attribute. Aisa product na ho toh kuch na ho.' }, html: `<style data-cs>
@layer base {
  li { padding: 6px 0; }
  [data-sold] { opacity: .5; text-decoration: line-through; }
  button { padding: 10px 18px; border: 0; border-radius: 10px; background: #14532d; color: white; font: inherit; }
  button:disabled { background: #9aa5a0; }
}
</style>
<ul id="list">
  <li data-id="1" data-price="60">Notebook</li>
  <li data-id="2" data-price="10">Pen</li>
  <li data-id="3" data-price="1200" data-sold>Backpack</li>
</ul>
<a id="link" href="#home">Home</a>
<button id="buy">Buy</button>
<label><input type="checkbox" id="agree"> I agree</label>`, starter: '', solution: `function markSold(id) {
  document
    .querySelector(\`[data-id="\${id}"]\`)
    ?.setAttribute('data-sold', '');
}`, test: `return jsx({"do":[["x","(() => { markSold(1); markSold(99); return [...document.querySelectorAll('[data-sold]')].map((e) => e.dataset.id); })()"]]},["[\\"1\\", \\"3\\"]"]);` } },
    { quiz: [{ q: { en: 'What type has `li.dataset.price`?', hi: '`li.dataset.price` ka type?' }, options: ['number', 'string'], answer: 1, why: { en: 'Everything in HTML is text. Convert it: `Number(li.dataset.price)`.', hi: 'HTML mein sab text hai. Badlo: `Number(li.dataset.price)`.' } }] },
  ],
};
