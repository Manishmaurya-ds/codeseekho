export default {
  id: 'web-components',
  title: { en: 'The DOM, templates and web components', hi: 'DOM, templates aur web components' },
  blocks: [
    { en: `The browser turns your HTML into a tree of objects, the **DOM** (Document Object Model). JavaScript changes this tree, and the page changes at once.

- \`document.createElement('p')\`, \`parent.append(p)\`: new element
- \`el.remove()\`: take away
- \`el.children\`, \`el.parentElement\`, \`el.nextElementSibling\`: move in the tree

\`<template>\` holds HTML that is not shown. You copy it as often as you need.

With **web components** you invent your own elements: \`<price-tag>\`. The name must contain a hyphen. With a **shadow root** the styles inside don't disturb the page, and \`<slot>\` is the place for the content.`, hi: `Browser HTML ko objects ka ped banata hai, **DOM** (Document Object Model). JavaScript ye ped badalta hai, page turant badalta hai.

- \`document.createElement('p')\`, \`parent.append(p)\`: naya element
- \`el.remove()\`: hatao
- \`el.children\`, \`el.parentElement\`, \`el.nextElementSibling\`: ped mein ghoomo

\`<template>\` mein woh HTML hai jo dikhta nahi. Jitni baar chaaho copy karo.

**Web components** se apne elements banao: \`<price-tag>\`. Naam mein hyphen zaroori. **Shadow root** se andar ke styles page ko nahi chhedte, \`<slot>\` content ki jagah hai.` },
    { title: { en: 'A list from a template', hi: 'Template se list' }, code: `<template id="row">
  <li><b class="name"></b>: ₹<span class="price"></span></li>
</template>
<ul id="list"></ul>
<script>
  const items = [{ name: 'Pen', price: 10 }, { name: 'Diary', price: 120 }];
  for (const item of items) {
    const copy = row.content.cloneNode(true);
    copy.querySelector('.name').textContent = item.name;
    copy.querySelector('.price').textContent = item.price;
    list.append(copy);
  }
</script>` },
    { how: { en: `1. The template is invisible, but ready.
2. \`cloneNode(true)\` copies everything inside it.
3. We fill the copy with \`textContent\` (safe!) and hang it into the list.`, hi: `1. Template dikhta nahi, par taiyaar hai.
2. \`cloneNode(true)\` andar ka sab copy karta hai.
3. Copy ko \`textContent\` (surakshit!) se bharkar list mein lagate hain.` } },
    { title: { en: 'Your own element', hi: 'Apna element' }, code: `<script>
  class PriceTag extends HTMLElement {
    connectedCallback() {
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = \`
        <style>
          span { display: inline-block; background: #143d33; color: white; padding: 8px 18px; border-radius: 999px; }
          b { color: #ffd27a; }
        </style>
        <span><slot></slot> <b></b></span>\`;
      root.querySelector('b').textContent = '₹' + Number(this.getAttribute('price')).toLocaleString('en-IN');
    }
  }
  customElements.define('price-tag', PriceTag);
</script>
<p><price-tag price="1499">Silk scarf</price-tag></p>
<p><price-tag price="125000">Gold ring</price-tag></p>
<p><b>This bold word keeps its normal colour.</b></p>` },
    { how: { en: `1. \`connectedCallback\` runs when the element appears on the page.
2. \`attachShadow\` opens a private area. Its rule for \`b\` does not touch the last line.
3. \`<slot>\` shows what stands between the tags.
4. \`customElements.define\` connects the name with the class. From now on \`<price-tag>\` works like any other element.`, hi: `1. Element page par aate hi \`connectedCallback\` chalta hai.
2. \`attachShadow\` private jagah kholta hai. Uska \`b\` rule aakhri line ko nahi chhuta.
3. \`<slot>\` tags ke beech ka content dikhata hai.
4. \`customElements.define\` naam ko class se jodta hai. Ab \`<price-tag>\` kisi bhi element jaisa chalta hai.` } },
    { quiz: [{ q: { en: '? Which name is allowed for an own element?', hi: 'Apne element ka kaunsa naam allowed hai?' }, options: ['`<card>`', '`<user-card>`', '`<UserCard>`', '`<user_card>`'], answer: 1, why: { en: 'With a hyphen it can never collide with future HTML elements.', hi: 'Hyphen se woh future ke HTML elements se kabhi nahi takrayega.' } }, { q: { en: '? What does `<slot>` do?', hi: '`<slot>` kya karta hai?' }, options: [{ en: 'Stores data', hi: 'Data rakhta hai' }, { en: 'Shows the content that stands between the tags of your element', hi: 'Tumhare element ke tags ke beech ka content dikhata hai' }, { en: 'Opens a window', hi: 'Window kholta hai' }, { en: 'Loads a file', hi: 'File laata hai' }], answer: 1, why: { en: 'It is the hole in your component.', hi: 'Woh component ka khaali khaana hai.' } }] },
    { exercise: { task: { en: 'Add a new `li` with the text `Mango` to the list, by script.', hi: 'Script se list mein `Mango` text wala naya `li` jodo.' }, starter: `<ul id="list"><li>Apple</li></ul>
<script>

</script>`, test: `return ck([["js:$$('#list > li').map((l) => l.textContent.trim()).join() === 'Apple,Mango'","The list should be: Apple, Mango.","List ho: Apple, Mango."]]);`, solution: `<ul id="list"><li>Apple</li></ul>
<script>
  const li = document.createElement('li');
  li.textContent = 'Mango';
  list.append(li);
</script>` } },
    { exercise: { task: { en: 'The button removes the paragraph with the id `ad`.', hi: 'Button id `ad` wala paragraph hataye.' }, starter: `<p id="ad">Buy now!</p>
<button id="x">Close</button>
<script>

</script>`, test: `return ck([["js:($('#x').click(), !document.getElementById('ad'))","After the click the paragraph should be gone.","Click ke baad paragraph gayab ho."]]);`, solution: `<p id="ad">Buy now!</p>
<button id="x">Close</button>
<script>
  x.onclick = () => ad.remove();
</script>` } },
    { exercise: { task: { en: 'Use the template twice: `Hello Ali` and `Hello Bina`.', hi: 'Template do baar use karo: `Hello Ali` aur `Hello Bina`.' }, starter: `<template id="t"><p>Hello <b></b></p></template>
<div id="out"></div>
<script>
  for (const name of ['Ali', 'Bina']) {

  }
</script>`, test: `return ck([["js:$$('#out p').map((p) => p.textContent.trim()).join() === 'Hello Ali,Hello Bina'","Two paragraphs: Hello Ali and Hello Bina.","Do paragraph: Hello Ali aur Hello Bina."]]);`, solution: `<template id="t"><p>Hello <b></b></p></template>
<div id="out"></div>
<script>
  for (const name of ['Ali', 'Bina']) {
    const copy = t.content.cloneNode(true);
    copy.querySelector('b').textContent = name;
    out.append(copy);
  }
</script>` } },
    { exercise: { task: { en: 'Define the element `<hello-box>` that shows the text `Namaste!` (set `textContent` in `connectedCallback`).', hi: 'Element `<hello-box>` banao jo `Namaste!` dikhaye (`connectedCallback` mein `textContent`).' }, starter: `<script>

</script>
<hello-box></hello-box>`, test: `return ck([["js:!!customElements.get('hello-box')","Register it with customElements.define('hello-box', …).","customElements.define('hello-box', …) se register karo."],["js:$('hello-box').textContent.trim() === 'Namaste!'","The element should show Namaste!","Element Namaste! dikhaye."]]);`, solution: `<script>
  class HelloBox extends HTMLElement {
    connectedCallback() { this.textContent = 'Namaste!'; }
  }
  customElements.define('hello-box', HelloBox);
</script>
<hello-box></hello-box>` } },
    { exercise: { task: { en: '`<star-rating value="3">` should show 3 full and 2 empty stars: `★★★☆☆`.', hi: '`<star-rating value="3">` 3 bhare aur 2 khaali taare dikhaye: `★★★☆☆`.' }, starter: `<star-rating value="3"></star-rating>
<script>
  customElements.define('star-rating', class extends HTMLElement {
    connectedCallback() {

    }
  });
</script>`, test: `return ck([["js:$('star-rating').textContent.trim() === '★★★☆☆'","For 3 it should show ★★★☆☆","3 ke liye ★★★☆☆"],["js:(() => { const e = document.createElement('star-rating'); e.setAttribute('value', '5'); document.body.append(e); const ok = e.textContent.trim() === '★★★★★'; e.remove(); return ok; })()","It must work for other values too, e.g. 5.","Baaki values par bhi chale, jaise 5."]]);`, solution: `<star-rating value="3"></star-rating>
<script>
  customElements.define('star-rating', class extends HTMLElement {
    connectedCallback() {
      const n = Number(this.getAttribute('value'));
      this.textContent = '★'.repeat(n) + '☆'.repeat(5 - n);
    }
  });
</script>` } },
  ],
};
