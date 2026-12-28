export default {
  id: 'js-dom-tree',
  title: { en: 'What the DOM is, and how to find elements', hi: 'DOM kya hai, aur elements kaise dhoondhein' },
  blocks: [
    { en: `When the browser reads HTML, it builds a tree of objects from it: the **DOM** (Document Object Model). Each tag becomes an object, its content hangs below it. JavaScript changes these objects, and the page changes at once.

Finding elements:

| Call | Gives |
|---|---|
| \`document.querySelector('.card')\` | the **first** element that fits the CSS selector, or \`null\` |
| \`document.querySelectorAll('.card')\` | **all** of them, as a list (NodeList) |
| \`document.getElementById('menu')\` | the element with this id |
| \`element.querySelector('b')\` | searches only inside of this element |

Every CSS selector works: \`'#menu li:last-child'\`, \`'input[type="email"]'\`, \`'a[href^="https"]'\`.

If nothing is found, you get \`null\`, and the next line stops with the most famous error of the web: \`Cannot read properties of null\`. Then check: is the selector right? Does the element exist already at this moment?`, hi: `Browser HTML padhkar usse objects ka tree banata hai: **DOM** (Document Object Model). Har tag object banta hai, uska content uske neeche. JavaScript in objects ko badalta hai aur page turant badalta hai.

Elements dhoondhna:

| Call | Deta hai |
|---|---|
| \`document.querySelector('.card')\` | CSS selector mein fit **pehla** element, ya \`null\` |
| \`document.querySelectorAll('.card')\` | **saare**, list mein (NodeList) |
| \`document.getElementById('menu')\` | is id wala element |
| \`element.querySelector('b')\` | sirf is element ke andar |

Har CSS selector chalta hai: \`'#menu li:last-child'\`, \`'input[type="email"]'\`, \`'a[href^="https"]'\`.

Kuch na mile toh \`null\`, aur agli line web ke sabse mashhoor error par rukti hai: \`Cannot read properties of null\`. Tab dekho: selector sahi hai? Element is waqt tak bana hai?` },
    { title: { en: 'Found elements', hi: 'Mile hue elements' }, code: `const title = document.querySelector('#shop');
console.log(title.textContent, title.tagName);

const items = document.querySelectorAll('.item');
console.log(items.length, items[1].textContent);

for (const item of items) console.log(item.querySelector('b').textContent);

console.log(document.querySelector('.pizza'));
console.log([...items].map((x) => Number(x.querySelector('b').textContent)).reduce((a, b) => a + b));`, html: `<style data-cs>
@layer base {
  body { font-family: Georgia, serif; color: #2b2118; }
  .menu { list-style: none; padding: 0; max-width: 300px; }
  .item { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px dotted #b59b7a; }
  .note { color: #7a6650; }
}
</style>
<h1 id="shop">Blue Lotus Cafe</h1>
<ul class="menu">
  <li class="item">Masala tea <b>25</b></li>
  <li class="item hot">Ginger coffee <b>60</b></li>
  <li class="item">Mango lassi <b>80</b></li>
</ul>
<p class="note">Open until <time>22:00</time></p>
<a href="#map">Map</a> <a href="https://example.org">Partner</a>` },
    { how: { en: 'A NodeList knows `forEach` and `length`, but not `map`. Spread it into a real list first: `[...items].map(…)`.', hi: 'NodeList `forEach` aur `length` jaanta hai, `map` nahi. Pehle asli list mein phailao: `[...items].map(…)`.' } },
    { exercise: { task: { en: 'Put the text of the time (`22:00`) into the variable `closing`.', hi: 'Time ka text (`22:00`) variable `closing` mein rakho.' }, html: `<style data-cs>
@layer base {
  body { font-family: Georgia, serif; color: #2b2118; }
  .menu { list-style: none; padding: 0; max-width: 300px; }
  .item { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px dotted #b59b7a; }
  .note { color: #7a6650; }
}
</style>
<h1 id="shop">Blue Lotus Cafe</h1>
<ul class="menu">
  <li class="item">Masala tea <b>25</b></li>
  <li class="item hot">Ginger coffee <b>60</b></li>
  <li class="item">Mango lassi <b>80</b></li>
</ul>
<p class="note">Open until <time>22:00</time></p>
<a href="#map">Map</a> <a href="https://example.org">Partner</a>`, starter: '', solution: `const closing = document.querySelector('time').textContent;`, test: 'return jsx({"do":[["x","closing"]]},["\\"22:00\\""]);' } },
    { exercise: { task: { en: 'Make a list `names` with the texts of all prices as **numbers**.', hi: 'Saare prices ki list `prices` banao, **numbers** mein.' }, html: `<style data-cs>
@layer base {
  body { font-family: Georgia, serif; color: #2b2118; }
  .menu { list-style: none; padding: 0; max-width: 300px; }
  .item { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px dotted #b59b7a; }
  .note { color: #7a6650; }
}
</style>
<h1 id="shop">Blue Lotus Cafe</h1>
<ul class="menu">
  <li class="item">Masala tea <b>25</b></li>
  <li class="item hot">Ginger coffee <b>60</b></li>
  <li class="item">Mango lassi <b>80</b></li>
</ul>
<p class="note">Open until <time>22:00</time></p>
<a href="#map">Map</a> <a href="https://example.org">Partner</a>`, starter: '', solution: `const prices = [...document.querySelectorAll('.item b')].map((b) =>
  Number(b.textContent),
);`, test: 'return jsx({"do":[["x","prices"]]},["[25, 60, 80]"]);' } },
    { exercise: { task: { en: 'Put the number of all links whose address begins with `https` into `outside`.', hi: '`https` se shuru address wale links ki ginti `outside` mein.' }, html: `<style data-cs>
@layer base {
  body { font-family: Georgia, serif; color: #2b2118; }
  .menu { list-style: none; padding: 0; max-width: 300px; }
  .item { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px dotted #b59b7a; }
  .note { color: #7a6650; }
}
</style>
<h1 id="shop">Blue Lotus Cafe</h1>
<ul class="menu">
  <li class="item">Masala tea <b>25</b></li>
  <li class="item hot">Ginger coffee <b>60</b></li>
  <li class="item">Mango lassi <b>80</b></li>
</ul>
<p class="note">Open until <time>22:00</time></p>
<a href="#map">Map</a> <a href="https://example.org">Partner</a>`, starter: '', solution: `const outside = document.querySelectorAll('a[href^="https"]').length;`, test: 'return jsx({"do":[["x","outside"]]},["1"]);' } },
    { exercise: { task: { en: 'Write `priceOfItem(word)`: the price (number) of the menu line that contains the word, or null.', hi: '`priceOfItem(word)` likho: us menu line ki price (number) jisme word ho, ya null.' }, html: `<style data-cs>
@layer base {
  body { font-family: Georgia, serif; color: #2b2118; }
  .menu { list-style: none; padding: 0; max-width: 300px; }
  .item { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px dotted #b59b7a; }
  .note { color: #7a6650; }
}
</style>
<h1 id="shop">Blue Lotus Cafe</h1>
<ul class="menu">
  <li class="item">Masala tea <b>25</b></li>
  <li class="item hot">Ginger coffee <b>60</b></li>
  <li class="item">Mango lassi <b>80</b></li>
</ul>
<p class="note">Open until <time>22:00</time></p>
<a href="#map">Map</a> <a href="https://example.org">Partner</a>`, starter: '', solution: `function priceOfItem(word) {
  for (const li of document.querySelectorAll('.item')) {
    if (li.textContent.includes(word))
      return Number(li.querySelector('b').textContent);
  }
  return null;
}`, test: `return jsx({"do":[["x","priceOfItem('coffee')"],["x","priceOfItem('lassi')"],["x","priceOfItem('pizza') === null"]]},["60","80","true"]);` } },
    { quiz: [{ q: { en: `\`document.querySelectorAll('p')\` finds nothing. What do you get?`, hi: `\`document.querySelectorAll('p')\` ko kuch na mile toh?` }, options: ['`null`', { en: 'An empty list', hi: 'Khaali list' }, { en: 'An error', hi: 'Error' }], answer: 1, why: { en: 'Only `querySelector` gives null.', hi: 'Sirf `querySelector` null deta hai.' } }, { q: { en: 'Which selector fits "every `b` inside of `.menu`"?', hi: '"`.menu` ke andar har `b`" ka selector?' }, options: [`\`'.menu b'\``, `\`'.menu.b'\``, `\`'menu > b'\``], answer: 0, why: { en: 'A space means "somewhere inside".', hi: 'Space matlab "andar kahin bhi".' } }] },
  ],
};
