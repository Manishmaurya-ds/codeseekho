export default {
  id: 'js-dom-template',
  title: { en: 'Build lists from data: templates', hi: 'Data se lists: templates' },
  blocks: [
    { en: `Nearly every app does the same: it has a list of objects and must show it. Three ways:

1. **\`createElement\`**: safe, but long.
2. **Template string + \`innerHTML\`**: short, but every value from outside must be made harmless first (\`escapeHtml\`).
3. **\`<template>\`**: HTML that is not shown. Clone it for each object and fill in the gaps with \`textContent\`. Safe and readable.

The most important idea of all modern frameworks: **the data is the truth, the page only shows it**. Change the data, then call \`render()\` again. Never read the state back out of the page.`, hi: `Lagbhag har app yahi karta hai: objects ki list hai, dikhani hai. Teen tareeke:

1. **\`createElement\`**: safe, par lamba.
2. **Template string + \`innerHTML\`**: chhota, par bahar ki har value pehle harmless karo (\`escapeHtml\`).
3. **\`<template>\`**: HTML jo dikhta nahi. Har object ke liye clone karo, gaps \`textContent\` se bharo. Safe aur padhne layak.

Modern frameworks ka sabse zaroori idea: **data sach hai, page sirf dikhata hai**. Data badlo, phir \`render()\` bulao. State kabhi page se wapas mat padho.` },
    { title: { en: 'Cards from a list', hi: 'List se cards' }, code: `const products = [
  { name: 'Mug', price: 240, stock: 5 },
  { name: 'Lamp', price: 850, stock: 0 },
  { name: 'Book <new>', price: 399, stock: 12 },
];
const template = document.querySelector('#card');

function render(list) {
  document.querySelector('#shop').replaceChildren(...list.map((p) => {
    const card = template.content.cloneNode(true);
    card.querySelector('h3').textContent = p.name;
    card.querySelector('.price').textContent = \`₹\${p.price}\`;
    card.querySelector('.stock').textContent = p.stock ? '' : 'Sold out';
    return card;
  }));
}
render(products);
console.log(document.querySelectorAll('.p').length);`, html: `<style data-cs>
@layer base {
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 12px; }
  .p { padding: 14px; border-radius: 14px; background: #f4f1ea; }
  .p h3 { margin: 0 0 6px; font-size: 17px; }
  .price { margin: 0; font-weight: 700; }
  .stock { margin: 4px 0 0; color: #a33; font-size: 14px; }
}
</style>
<div id="shop" class="grid"></div>
<template id="card"><article class="p"><h3></h3><p class="price"></p><p class="stock"></p></article></template>` },
    { exercise: { task: { en: `Write \`render(list)\` with the template: name, price as \`₹240\`, and in \`.stock\` \`'Sold out'\` or \`'5 left'\`.`, hi: `Template se \`render(list)\` likho: naam, price \`₹240\`, aur \`.stock\` mein \`'Sold out'\` ya \`'5 left'\`.` }, html: `<style data-cs>
@layer base {
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 12px; }
  .p { padding: 14px; border-radius: 14px; background: #f4f1ea; }
  .p h3 { margin: 0 0 6px; font-size: 17px; }
  .price { margin: 0; font-weight: 700; }
  .stock { margin: 4px 0 0; color: #a33; font-size: 14px; }
}
</style>
<div id="shop" class="grid"></div>
<template id="card"><article class="p"><h3></h3><p class="price"></p><p class="stock"></p></article></template>`, starter: '', solution: `function render(list) {
  const template = document.querySelector('#card');
  document.querySelector('#shop').replaceChildren(
    ...list.map(({ name, price, stock }) => {
      const card = template.content.cloneNode(true);
      card.querySelector('h3').textContent = name;
      card.querySelector('.price').textContent = \`₹\${price}\`;
      card.querySelector('.stock').textContent = stock
        ? \`\${stock} left\`
        : 'Sold out';
      return card;
    }),
  );
}`, test: `return jsx({"do":[["x","(() => { render([{ name: 'Mug', price: 240, stock: 5 }, { name: 'Lamp <x>', price: 850, stock: 0 }]); return [see('.p h3'), see('.p .price'), see('.p .stock')]; })()"],["x","(() => { render([]); return document.querySelectorAll('.p').length; })()"]]},["[[\\"Mug\\", \\"Lamp <x>\\"], [\\"₹240\\", \\"₹850\\"], [\\"5 left\\", \\"Sold out\\"]]","0"]);` } },
    { exercise: { task: { en: 'With template strings: `cardHtml({ name, price })` gives `<article class="p"><h3>…</h3><p class="price">₹…</p></article>`; the name must be made harmless (`&`, `<`, `>`, `"`).', hi: 'Template string se: `cardHtml({ name, price })` `<article class="p"><h3>…</h3><p class="price">₹…</p></article>` de; naam harmless ho (`&`, `<`, `>`, `"`).' }, html: `<style data-cs>
@layer base {
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 12px; }
  .p { padding: 14px; border-radius: 14px; background: #f4f1ea; }
  .p h3 { margin: 0 0 6px; font-size: 17px; }
  .price { margin: 0; font-weight: 700; }
  .stock { margin: 4px 0 0; color: #a33; font-size: 14px; }
}
</style>
<div id="shop" class="grid"></div>
<template id="card"><article class="p"><h3></h3><p class="price"></p><p class="stock"></p></article></template>`, starter: '', solution: `const escapeHtml = (t) =>
  t.replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
  );
function cardHtml({ name, price }) {
  return \`<article class="p"><h3>\${escapeHtml(name)}</h3><p class="price">₹\${price}</p></article>\`;
}`, test: `return jsx({"do":[["x","cardHtml({ name: 'Mug', price: 240 })"],["x","cardHtml({ name: '<img src=x> & \\"q\\"', price: 1 })"]]},["\\"<article class=\\\\\\"p\\\\\\"><h3>Mug</h3><p class=\\\\\\"price\\\\\\">₹240</p></article>\\"","\\"<article class=\\\\\\"p\\\\\\"><h3>&lt;img src=x&gt; &amp; &quot;q&quot;</h3><p class=\\\\\\"price\\\\\\">₹1</p></article>\\""]);` } },
    { exercise: { task: { en: `Write \`renderSorted(products, by)\`: shows the names in \`#shop\` as \`<p>\` lines, sorted by \`'name'\` or \`'price'\`. The list of the caller stays unchanged.`, hi: `\`renderSorted(products, by)\` likho: \`#shop\` mein naam \`<p>\` lines, \`'name'\` ya \`'price'\` se sorted. Bulane wale ki list na badle.` }, html: `<style data-cs>
@layer base {
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 12px; }
  .p { padding: 14px; border-radius: 14px; background: #f4f1ea; }
  .p h3 { margin: 0 0 6px; font-size: 17px; }
  .price { margin: 0; font-weight: 700; }
  .stock { margin: 4px 0 0; color: #a33; font-size: 14px; }
}
</style>
<div id="shop" class="grid"></div>
<template id="card"><article class="p"><h3></h3><p class="price"></p><p class="stock"></p></article></template>`, starter: '', solution: `function renderSorted(products, by) {
  const sorted = products.toSorted((a, b) =>
    a[by] < b[by] ? -1 : a[by] > b[by] ? 1 : 0,
  );
  document
    .querySelector('#shop')
    .replaceChildren(
      ...sorted.map((p) =>
        Object.assign(document.createElement('p'), { textContent: p.name }),
      ),
    );
}`, test: `return jsx({"do":[["x","(() => { const l = [{ name: 'B', price: 1 }, { name: 'A', price: 5 }]; renderSorted(l, 'name'); const a = see('#shop p'); renderSorted(l, 'price'); return [a, see('#shop p'), l[0].name]; })()"]]},["[[\\"A\\", \\"B\\"], [\\"B\\", \\"A\\"], \\"B\\"]"]);` } },
    { quiz: [{ q: { en: 'A name comes from a form. Which way is dangerous?', hi: 'Naam form se aata hai. Kaunsa tareeka khatarnak?' }, options: ['`h3.textContent = name`', '`` div.innerHTML = `<h3>${name}</h3>` ``', '`h3.append(name)`'], answer: 1, why: { en: 'The other two write pure text.', hi: 'Baaki do sirf text likhte hain.' } }] },
  ],
};
