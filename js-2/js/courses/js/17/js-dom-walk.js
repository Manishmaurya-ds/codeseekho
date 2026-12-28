export default {
  id: 'js-dom-walk',
  title: { en: 'Walk through the tree', hi: 'Tree mein ghoomna' },
  blocks: [
    { en: `From one element to its relatives:

| | Elements |
|---|---|
| up | \`parentElement\`, \`closest('.card')\` (the next one upwards that fits, itself included) |
| down | \`children\`, \`firstElementChild\`, \`lastElementChild\`, \`childElementCount\` |
| sideways | \`nextElementSibling\`, \`previousElementSibling\` |
| tests | \`matches('.open')\`, \`contains(other)\` |

\`closest\` is worth gold: a click on the bin in a card → \`event.target.closest('.card').remove()\`.

The names without "Element" (\`childNodes\`, \`firstChild\`, \`nextSibling\`) also give texts and line breaks. You rarely want that.`, hi: `Ek element se rishtedaaron tak:

| | Elements |
|---|---|
| upar | \`parentElement\`, \`closest('.card')\` (upar ka agla fit hone wala, khud bhi) |
| neeche | \`children\`, \`firstElementChild\`, \`lastElementChild\`, \`childElementCount\` |
| bagal | \`nextElementSibling\`, \`previousElementSibling\` |
| jaanch | \`matches('.open')\`, \`contains(other)\` |

\`closest\` sona hai: card ke dustbin par click → \`event.target.closest('.card').remove()\`.

Bina "Element" wale naam (\`childNodes\`, \`firstChild\`, \`nextSibling\`) texts aur line breaks bhi dete hain. Kam chahiye.` },
    { title: { en: 'From the button to the price', hi: 'Button se price tak' }, code: `const button = document.querySelector('#c2 button');
const card = button.closest('.card');
console.log(card.id, card.querySelector('.price').textContent);
console.log(button.previousElementSibling.tagName, card.previousElementSibling.id);
console.log(card.children.length, card.childNodes.length, card.parentElement.tagName);
console.log(card.matches('#c2'), document.body.contains(button));`, html: `<style data-cs>
@layer base {
  .card { max-width: 280px; padding: 14px 18px; margin-bottom: 12px; border: 1px solid #cfd8e3; border-radius: 14px; }
  .card h3 { margin: 0; }
}
</style>
<section class="card" id="c1"><h3>Goa</h3><p>Beach <b class="price">4500</b></p><button>Book</button></section>
<section class="card" id="c2"><h3>Agra</h3><p>Taj <b class="price">2100</b></p><button>Book</button></section>` },
    { exercise: { task: { en: 'Write `priceFor(button)`: the price (number) from the card of this button.', hi: '`priceFor(button)` likho: is button ke card ki price (number).' }, html: `<style data-cs>
@layer base {
  .card { max-width: 280px; padding: 14px 18px; margin-bottom: 12px; border: 1px solid #cfd8e3; border-radius: 14px; }
  .card h3 { margin: 0; }
}
</style>
<section class="card" id="c1"><h3>Goa</h3><p>Beach <b class="price">4500</b></p><button>Book</button></section>
<section class="card" id="c2"><h3>Agra</h3><p>Taj <b class="price">2100</b></p><button>Book</button></section>`, starter: '', solution: `function priceFor(button) {
  return Number(
    button.closest('.card').querySelector('.price').textContent,
  );
}`, test: `return jsx({"do":[["x","[...document.querySelectorAll('button')].map(priceFor)"]]},["[4500, 2100]"]);` } },
    { exercise: { task: { en: 'Write `depth(element)`: how many elements lie above it (up to `html`)?', hi: '`depth(element)` likho: upar kitne elements (`html` tak)?' }, html: `<style data-cs>
@layer base {
  .card { max-width: 280px; padding: 14px 18px; margin-bottom: 12px; border: 1px solid #cfd8e3; border-radius: 14px; }
  .card h3 { margin: 0; }
}
</style>
<section class="card" id="c1"><h3>Goa</h3><p>Beach <b class="price">4500</b></p><button>Book</button></section>
<section class="card" id="c2"><h3>Agra</h3><p>Taj <b class="price">2100</b></p><button>Book</button></section>`, starter: '', solution: `function depth(element) {
  let n = 0;
  while (element.parentElement) {
    element = element.parentElement;
    n++;
  }
  return n;
}`, test: `return jsx({"do":[["x","[depth(document.documentElement), depth(document.body), depth(document.querySelector('.price'))]"]]},["[0, 1, 4]"]);` } },
    { exercise: { task: { en: 'Write `siblings(element)`: a list of all brothers and sisters, without itself.', hi: '`siblings(element)` likho: saare bhai-behen ki list, khud nahi.' }, html: `<style data-cs>
@layer base {
  .card { max-width: 280px; padding: 14px 18px; margin-bottom: 12px; border: 1px solid #cfd8e3; border-radius: 14px; }
  .card h3 { margin: 0; }
}
</style>
<section class="card" id="c1"><h3>Goa</h3><p>Beach <b class="price">4500</b></p><button>Book</button></section>
<section class="card" id="c2"><h3>Agra</h3><p>Taj <b class="price">2100</b></p><button>Book</button></section>`, starter: '', solution: `function siblings(element) {
  return [...element.parentElement.children].filter((x) => x !== element);
}`, test: `return jsx({"do":[["x","siblings(document.querySelector('#c1 p')).map((e) => e.tagName)"]]},["[\\"H3\\", \\"BUTTON\\"]"]);` } },
    { exercise: { task: { en: 'Write `outline(element)`: a nested text like `section(h3 p(b) button)`: the small tag name, children in brackets.', hi: '`outline(element)` likho: nested text jaise `section(h3 p(b) button)`: chhota tag naam, bachche brackets mein.' }, html: `<style data-cs>
@layer base {
  .card { max-width: 280px; padding: 14px 18px; margin-bottom: 12px; border: 1px solid #cfd8e3; border-radius: 14px; }
  .card h3 { margin: 0; }
}
</style>
<section class="card" id="c1"><h3>Goa</h3><p>Beach <b class="price">4500</b></p><button>Book</button></section>
<section class="card" id="c2"><h3>Agra</h3><p>Taj <b class="price">2100</b></p><button>Book</button></section>`, starter: '', solution: `function outline(element) {
  const name = element.tagName.toLowerCase();
  if (!element.children.length) return name;
  return \`\${name}(\${[...element.children].map(outline).join(' ')})\`;
}`, test: `return jsx({"do":[["x","outline(document.querySelector('#c1'))"],["x","outline(document.querySelector('.price'))"]]},["\\"section(h3 p(b) button)\\"","\\"b\\""]);` } },
  ],
};
