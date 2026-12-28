export default {
  id: 'js-dom-create',
  title: { en: 'Make, insert, remove elements', hi: 'Elements banao, daalo, hatao' },
  blocks: [
    { en: `\`\`\`
const li = document.createElement('li');   // make (not visible yet)
li.textContent = 'Milk';
li.className = 'item';
list.append(li);                           // insert: now it is visible
\`\`\`

Where to?

| Call | Place |
|---|---|
| \`parent.append(x)\` / \`prepend(x)\` | at the end / beginning, inside |
| \`x.before(y)\` / \`x.after(y)\` | before / behind, as a neighbour |
| \`x.replaceWith(y)\` | in place of x |
| \`parent.replaceChildren(…)\` | throws everything out, puts the new things in |
| \`x.remove()\` | away with it |
| \`x.cloneNode(true)\` | a copy with everything inside |

An element can only be in **one** place: if you append an existing one, it **moves**.

Many elements at once? Collect them in a list and insert them with \`append(...list)\`. That is much faster than changing the page a thousand times.`, hi: `\`\`\`
const li = document.createElement('li');   // banao (abhi dikhta nahi)
li.textContent = 'Milk';
li.className = 'item';
list.append(li);                           // daalo: ab dikhta hai
\`\`\`

Kahan?

| Call | Jagah |
|---|---|
| \`parent.append(x)\` / \`prepend(x)\` | andar ant / shuru mein |
| \`x.before(y)\` / \`x.after(y)\` | padosi ki tarah pehle / baad |
| \`x.replaceWith(y)\` | x ki jagah |
| \`parent.replaceChildren(…)\` | sab bahar, naya andar |
| \`x.remove()\` | hatao |
| \`x.cloneNode(true)\` | andar ke sab ke saath copy |

Element sirf **ek** jagah ho sakta hai: maujood element ko append karo toh wo **khisak** jaata hai.

Ek saath bahut elements? List mein jodo aur \`append(...list)\` se daalo. Page hazaar baar badalne se bahut tez.` },
    { title: { en: 'Three new lines', hi: 'Teen nayi lines' }, code: `const list = document.querySelector('#list');

const milk = document.createElement('li');
milk.textContent = 'Milk';
list.append(milk);

list.prepend(Object.assign(document.createElement('li'), { textContent: 'Tea' }));
list.children[1].after('(a text can stand here too)');

list.append(...['Salt', 'Oil'].map((name) => {
  const li = document.createElement('li');
  li.textContent = name;
  return li;
}));
console.log(list.children.length, list.lastElementChild.textContent);`, html: `<style data-cs>
@layer base {
  #list { max-width: 260px; padding: 0; list-style: none; }
  #list li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: #fff3d6; }
}
</style>
<h2>Shopping list</h2>
<ul id="list"><li>Rice</li><li>Dal</li></ul>
<p id="info"></p>` },
    { exercise: { task: { en: 'Write `addItem(name)`: a new `li` with this text at the end of `#list`.', hi: '`addItem(name)` likho: is text wala naya `li` `#list` ke ant mein.' }, html: `<style data-cs>
@layer base {
  #list { max-width: 260px; padding: 0; list-style: none; }
  #list li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: #fff3d6; }
}
</style>
<h2>Shopping list</h2>
<ul id="list"><li>Rice</li><li>Dal</li></ul>
<p id="info"></p>`, starter: '', solution: `function addItem(name) {
  const li = document.createElement('li');
  li.textContent = name;
  document.querySelector('#list').append(li);
}`, test: `return jsx({"do":[["x","(() => { addItem('Milk'); addItem('<b>Oil</b>'); return see('#list li'); })()"]]},["[\\"Rice\\", \\"Dal\\", \\"Milk\\", \\"<b>Oil</b>\\"]"]);` } },
    { exercise: { task: { en: 'Write `render(names)`: the list shows exactly these names, nothing else.', hi: '`render(names)` likho: list theek yahi naam dikhaye, aur kuch nahi.' }, html: `<style data-cs>
@layer base {
  #list { max-width: 260px; padding: 0; list-style: none; }
  #list li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: #fff3d6; }
}
</style>
<h2>Shopping list</h2>
<ul id="list"><li>Rice</li><li>Dal</li></ul>
<p id="info"></p>`, starter: '', solution: `function render(names) {
  document.querySelector('#list').replaceChildren(
    ...names.map((name) => {
      const li = document.createElement('li');
      li.textContent = name;
      return li;
    }),
  );
}`, test: `return jsx({"do":[["x","(() => { render(['A', 'B', 'C']); render(['X', 'Y']); return see('#list li'); })()"],["x","(() => { render([]); return document.querySelectorAll('#list li').length; })()"]]},["[\\"X\\", \\"Y\\"]","0"]);` } },
    { exercise: { task: { en: 'Write `removeItem(name)`: removes the `li` with exactly this text.', hi: '`removeItem(name)` likho: theek is text wala `li` hataye.' }, html: `<style data-cs>
@layer base {
  #list { max-width: 260px; padding: 0; list-style: none; }
  #list li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: #fff3d6; }
}
</style>
<h2>Shopping list</h2>
<ul id="list"><li>Rice</li><li>Dal</li></ul>
<p id="info"></p>`, starter: '', solution: `function removeItem(name) {
  for (const li of document.querySelectorAll('#list li')) {
    if (li.textContent === name) li.remove();
  }
}`, test: `return jsx({"do":[["x","(() => { removeItem('Rice'); removeItem('Gold'); return [...document.querySelectorAll('#list li')].map((x) => x.textContent); })()"]]},["[\\"Dal\\"]"]);` } },
    { exercise: { task: { en: 'Write `moveToTop(name)`: moves this `li` to the first place.', hi: '`moveToTop(name)` likho: is `li` ko pehli jagah.' }, html: `<style data-cs>
@layer base {
  #list { max-width: 260px; padding: 0; list-style: none; }
  #list li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: #fff3d6; }
}
</style>
<h2>Shopping list</h2>
<ul id="list"><li>Rice</li><li>Dal</li></ul>
<p id="info"></p>`, starter: '', solution: `function moveToTop(name) {
  const list = document.querySelector('#list');
  const li = [...list.children].find((x) => x.textContent === name);
  if (li) list.prepend(li);
}`, test: `return jsx({"do":[["x","(() => { moveToTop('Dal'); return see('#list li'); })()"]]},["[\\"Dal\\", \\"Rice\\"]"]);` } },
    { exercise: { task: { en: 'Build a table with `makeTable(rows)`: a list of lists becomes a `<table>` with `tr` and `td`, inserted into `#info` (which is empty first).', hi: '`makeTable(rows)` se table: lists ki list `<table>` bane, `tr` aur `td`, `#info` mein (pehle khaali).' }, html: `<style data-cs>
@layer base {
  #list { max-width: 260px; padding: 0; list-style: none; }
  #list li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: #fff3d6; }
}
</style>
<h2>Shopping list</h2>
<ul id="list"><li>Rice</li><li>Dal</li></ul>
<p id="info"></p>`, starter: '', solution: `function makeTable(rows) {
  const table = document.createElement('table');
  for (const row of rows) {
    const tr = document.createElement('tr');
    for (const cell of row) {
      const td = document.createElement('td');
      td.textContent = cell;
      tr.append(td);
    }
    table.append(tr);
  }
  document.querySelector('#info').replaceChildren(table);
}`, test: `return jsx({"do":[["x","(() => { makeTable([[1, 2], [3, 4]]); return [see('#info td'), document.querySelectorAll('#info tr').length]; })()"],["x","(() => { makeTable([['x']]); return document.querySelectorAll('#info table').length; })()"]]},["[[\\"1\\", \\"2\\", \\"3\\", \\"4\\"], 2]","1"]);` } },
    { exercise: { task: { en: `Write a helper that professionals love: \`el(tag, props, ...children)\`. \`el('a', { href: '#x', className: 'big' }, 'Go ', el('b', {}, 'now'))\` gives the finished element.`, hi: `Professionals ka pasandeeda helper: \`el(tag, props, ...children)\`. \`el('a', { href: '#x', className: 'big' }, 'Go ', el('b', {}, 'now'))\` taiyaar element de.` }, html: `<style data-cs>
@layer base {
  #list { max-width: 260px; padding: 0; list-style: none; }
  #list li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: #fff3d6; }
}
</style>
<h2>Shopping list</h2>
<ul id="list"><li>Rice</li><li>Dal</li></ul>
<p id="info"></p>`, starter: '', solution: `function el(tag, props, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
}`, test: `return jsx({"do":[["x","el('a', { href: '#x', className: 'big' }, 'Go ', el('b', {}, 'now')).outerHTML"],["x","el('p', {}).childNodes.length"]]},["\\"<a href=\\\\\\"#x\\\\\\" class=\\\\\\"big\\\\\\">Go <b>now</b></a>\\"","0"]);` } },
    { quiz: [{ q: { en: 'You append an `li` that is already in list A to list B. What happens?', hi: 'List A mein maujood `li` ko list B mein append karo toh?' }, options: [{ en: 'It is in both', hi: 'Dono mein' }, { en: 'It moves from A to B', hi: 'A se B mein khisakta hai' }, { en: 'An error', hi: 'Error' }], answer: 1, why: { en: 'For a second one you need `cloneNode(true)`.', hi: 'Doosre ke liye `cloneNode(true)`.' } }] },
  ],
};
