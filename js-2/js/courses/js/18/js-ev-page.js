export default {
  id: 'js-ev-page',
  title: { en: 'Events of the page: loaded, scrolled, resized, left', hi: 'Page ke events: load, scroll, resize, chhodna' },
  blocks: [
    { en: `| Event | On | When |
|---|---|---|
| \`DOMContentLoaded\` | document | the HTML is read (not needed with \`defer\` or modules) |
| \`load\` | window, image | everything is there, also pictures |
| \`error\` | image, script | could not be loaded |
| \`scroll\`, \`scrollend\` | document, element | while / after scrolling |
| \`resize\` | window | the size changes |
| \`visibilitychange\` | document | the tab is hidden or shown: \`document.hidden\` |
| \`beforeunload\` | window | somebody wants to leave ("unsaved changes") |
| \`online\`, \`offline\` | window | the network comes and goes |
| \`hashchange\`, \`popstate\` | window | the address changes, back button |
| \`copy\`, \`paste\` | element | clipboard |

\`scroll\` and \`resize\` come very often: never do heavy work in them. Usually an **observer** is better (next section).

You can also **invent events**: \`element.dispatchEvent(new CustomEvent('sold', { detail: { id: 7 }, bubbles: true }))\`. So parts of a page can talk without knowing each other.`, hi: `| Event | Kis par | Kab |
|---|---|---|
| \`DOMContentLoaded\` | document | HTML padh liya (\`defer\` ya modules mein zaroorat nahi) |
| \`load\` | window, image | sab aa gaya, pictures bhi |
| \`error\` | image, script | load nahi ho paya |
| \`scroll\`, \`scrollend\` | document, element | scroll ke dauraan / baad |
| \`resize\` | window | size badla |
| \`visibilitychange\` | document | tab chhupa ya dikha: \`document.hidden\` |
| \`beforeunload\` | window | koi jaana chahta hai ("unsaved changes") |
| \`online\`, \`offline\` | window | network aata-jaata hai |
| \`hashchange\`, \`popstate\` | window | address badla, back button |
| \`copy\`, \`paste\` | element | clipboard |

\`scroll\` aur \`resize\` bahut baar aate hain: bhaari kaam mat karo. Aksar **observer** behtar (agla section).

Khud **events bana** bhi sakte ho: \`element.dispatchEvent(new CustomEvent('sold', { detail: { id: 7 }, bubbles: true }))\`. Page ke hisse bina ek doosre ko jaane baat kar sakte hain.` },
    { title: { en: 'An event of your own', hi: 'Apna khud ka event' }, code: `const shop = document.querySelector('#shop');
document.addEventListener('sold', (e) => console.log('sold:', e.detail.id));
shop.addEventListener('click', (e) => {
  const id = e.target.dataset.id;
  if (id) e.target.dispatchEvent(new CustomEvent('sold', { detail: { id }, bubbles: true }));
});
document.querySelector('[data-id="7"]').click();`, html: `<style data-cs>
@layer base {
  button { padding: 10px 16px; margin-right: 8px; border: 0; border-radius: 10px; background: #1e3a5f; color: white; font: inherit; }
}
</style>
<div id="shop"><button data-id="7">Buy lamp</button><button data-id="9">Buy mug</button></div>
<p id="cart">0 items</p><img id="pic" alt="Goa"><p id="net"></p>` },
    { exercise: { task: { en: `The shop buttons send a \`CustomEvent\` \`'buy'\` (bubbling, \`detail.id\` is the id as a number). A listener on \`document\` counts and shows \`2 items\` in \`#cart\`.`, hi: `Shop buttons \`CustomEvent\` \`'buy'\` bhejein (bubbling, \`detail.id\` number id). \`document\` par listener gine aur \`#cart\` mein \`2 items\` dikhaye.` }, html: `<style data-cs>
@layer base {
  button { padding: 10px 16px; margin-right: 8px; border: 0; border-radius: 10px; background: #1e3a5f; color: white; font: inherit; }
}
</style>
<div id="shop"><button data-id="7">Buy lamp</button><button data-id="9">Buy mug</button></div>
<p id="cart">0 items</p><img id="pic" alt="Goa"><p id="net"></p>`, starter: '', solution: `let items = 0;
document.querySelector('#shop').addEventListener('click', (e) => {
  const id = Number(e.target.dataset.id);
  if (id)
    e.target.dispatchEvent(
      new CustomEvent('buy', { detail: { id }, bubbles: true }),
    );
});
document.addEventListener('buy', () => {
  items++;
  document.querySelector('#cart').textContent = \`\${items} items\`;
});`, test: `return jsx({"do":[["x","(() => { window.__ids = []; document.addEventListener('buy', (e) => window.__ids.push(e.detail.id)); return 'listening'; })()"],["click","[data-id=\\"7\\"]"],["click","[data-id=\\"9\\"]"],["see","#cart"],["x","window.__ids"]]},["\\"listening\\"","\\"2 items\\"","[7, 9]"]);` } },
    { exercise: { task: { en: 'If a picture cannot be loaded (`error`), its `alt` changes to `Picture not found`. Then set the address `nothing-here.png`.', hi: 'Picture load na ho (`error`) toh `alt` `Picture not found` bane. Phir address `nothing-here.png` do.' }, html: `<style data-cs>
@layer base {
  button { padding: 10px 16px; margin-right: 8px; border: 0; border-radius: 10px; background: #1e3a5f; color: white; font: inherit; }
}
</style>
<div id="shop"><button data-id="7">Buy lamp</button><button data-id="9">Buy mug</button></div>
<p id="cart">0 items</p><img id="pic" alt="Goa"><p id="net"></p>`, starter: '', solution: `const pic = document.querySelector('#pic');
pic.addEventListener('error', () => {
  pic.alt = 'Picture not found';
});
pic.src = 'nothing-here.png';`, test: `return jsx({"do":[["wait","400"],["x","document.querySelector('#pic').alt"]],"calm":1},["\\"Picture not found\\""]);` } },
    { exercise: { task: { en: '`#net` shows `offline` or `online` when the network goes or comes.', hi: 'Network jaane-aane par `#net` `offline` ya `online` dikhaye.' }, html: `<style data-cs>
@layer base {
  button { padding: 10px 16px; margin-right: 8px; border: 0; border-radius: 10px; background: #1e3a5f; color: white; font: inherit; }
}
</style>
<div id="shop"><button data-id="7">Buy lamp</button><button data-id="9">Buy mug</button></div>
<p id="cart">0 items</p><img id="pic" alt="Goa"><p id="net"></p>`, starter: '', solution: `const net = document.querySelector('#net');
for (const name of ['online', 'offline']) {
  window.addEventListener(name, () => {
    net.textContent = name;
  });
}`, test: 'return jsx({"do":[["fire","window","offline"],["see","#net"],["fire","window","online"],["see","#net"]]},["\\"offline\\"","\\"online\\""]);' } },
    { quiz: [{ q: { en: 'What do you use so that a video stops when the tab is hidden?', hi: 'Tab chhupne par video rukne ke liye?' }, options: ['`resize`', '`visibilitychange`', '`beforeunload`'], answer: 1, why: { en: 'Then ask `document.hidden`.', hi: 'Phir `document.hidden` poocho.' } }] },
  ],
};
