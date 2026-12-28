export default {
  id: 'js-hc-carousel',
  title: { en: 'Carousel, lightbox, sticky header', hi: 'Carousel, lightbox, sticky header' },
  blocks: [
    { en: `Three parts of almost every shop. The trick is always the same: CSS does the moving (\`scroll-snap\`, \`transform\`), JavaScript only says **where**.

A carousel is a row that scrolls sideways with \`scroll-snap-type: x mandatory\`. The buttons only scroll. That way swiping with a finger works for free.`, hi: `Lagbhag har shop ke teen hisse. Trick hamesha same: movement CSS karta hai (\`scroll-snap\`, \`transform\`), JavaScript sirf **kahan** batata hai.

Carousel ek row hai jo \`scroll-snap-type: x mandatory\` se side mein scroll hoti hai. Buttons sirf scroll karte hain. Isse ungli se swipe free mein chalta hai.` },
    { exercise: { task: { en: '`#next` and `#prev` scroll `#row` by one picture (its `clientWidth`), at the ends round to the other side. `#pos` always shows `2 / 4`, also at the start. Keep the index in a variable and use `scrollTo({ left })`.', hi: '`#next` aur `#prev` `#row` ko ek tasveer (`clientWidth`) scroll karein, ant par doosri taraf. `#pos` hamesha `2 / 4` dikhaye, shuru mein bhi. Index variable mein, `scrollTo({ left })`.' }, html: `<style data-cs>
@layer base {
  .row { display: flex; gap: 0; width: 280px; overflow-x: auto; scroll-snap-type: x mandatory; border-radius: 16px; scrollbar-width: none; } .row figure { flex: 0 0 280px; height: 140px; margin: 0; display: grid; place-items: center; font-size: 40px; color: white; background: linear-gradient(135deg, #1d4ed8, #9333ea); scroll-snap-align: start; }
  .thumbs { display: flex; gap: 8px; margin-top: 14px; } .t { width: 70px; height: 50px; border: 0; border-radius: 10px; } #photo { width: 240px; height: 150px; border-radius: 10px; } header { padding: 14px; background: #111827; color: white; border-radius: 12px; margin-bottom: 12px; transition: translate .2s; } header.hide { translate: 0 -120%; } button { font: inherit; }
}
</style>
<header id="top">Shop</header>
<div class="row" id="row"><figure>1</figure><figure>2</figure><figure>3</figure><figure>4</figure></div>
<button id="prev">‹</button> <button id="next">›</button> <span id="pos"></span>
<div class="thumbs"><button class="t" style="background:#f97316" data-name="Sunset"></button><button class="t" style="background:#0ea5e9" data-name="Sea"></button><button class="t" style="background:#22c55e" data-name="Forest"></button></div>
<dialog id="big"><div id="photo"></div><p id="cap"></p></dialog>`, starter: '', solution: `const row = document.querySelector('#row');
const count = row.children.length;
let i = 0;
function go(to) {
  i = (to + count) % count;
  row.scrollTo({ left: i * row.clientWidth });
  document.querySelector('#pos').textContent = \`\${i + 1} / \${count}\`;
}
document.querySelector('#next').addEventListener('click', () => go(i + 1));
document.querySelector('#prev').addEventListener('click', () => go(i - 1));
go(0);`, test: `return jsx({"do":[["see","#pos"],["click","#next"],["wait","80"],["x","[see('#pos'), document.querySelector('#row').scrollLeft]"],["click","#prev"],["click","#prev"],["wait","80"],["x","[see('#pos'), document.querySelector('#row').scrollLeft]"]]},["\\"1 / 4\\"","[\\"2 / 4\\", 280]","[\\"4 / 4\\", 840]"]);` } },
    { exercise: { task: { en: '**Lightbox**: a click on a small picture `.t` opens `#big` (`showModal`), `#photo` gets its background colour and `#cap` its `data-name`. A click on the dialog closes it.', hi: '**Lightbox**: chhoti tasveer `.t` par click `#big` khole (`showModal`), `#photo` ko uska background rang, `#cap` ko `data-name`. Dialog par click band kare.' }, html: `<style data-cs>
@layer base {
  .row { display: flex; gap: 0; width: 280px; overflow-x: auto; scroll-snap-type: x mandatory; border-radius: 16px; scrollbar-width: none; } .row figure { flex: 0 0 280px; height: 140px; margin: 0; display: grid; place-items: center; font-size: 40px; color: white; background: linear-gradient(135deg, #1d4ed8, #9333ea); scroll-snap-align: start; }
  .thumbs { display: flex; gap: 8px; margin-top: 14px; } .t { width: 70px; height: 50px; border: 0; border-radius: 10px; } #photo { width: 240px; height: 150px; border-radius: 10px; } header { padding: 14px; background: #111827; color: white; border-radius: 12px; margin-bottom: 12px; transition: translate .2s; } header.hide { translate: 0 -120%; } button { font: inherit; }
}
</style>
<header id="top">Shop</header>
<div class="row" id="row"><figure>1</figure><figure>2</figure><figure>3</figure><figure>4</figure></div>
<button id="prev">‹</button> <button id="next">›</button> <span id="pos"></span>
<div class="thumbs"><button class="t" style="background:#f97316" data-name="Sunset"></button><button class="t" style="background:#0ea5e9" data-name="Sea"></button><button class="t" style="background:#22c55e" data-name="Forest"></button></div>
<dialog id="big"><div id="photo"></div><p id="cap"></p></dialog>`, starter: '', solution: `const big = document.querySelector('#big');
for (const t of document.querySelectorAll('.t')) {
  t.addEventListener('click', () => {
    document.querySelector('#photo').style.background = t.style.background;
    document.querySelector('#cap').textContent = t.dataset.name;
    big.showModal();
  });
}
big.addEventListener('click', () => big.close());`, test: `return jsx({"do":[["click",".t:nth-child(2)"],["x","[document.querySelector('#big').open, see('#cap'), getComputedStyle(document.querySelector('#photo')).backgroundColor]"],["click","#big"],["x","document.querySelector('#big').open"]]},["[true, \\"Sea\\", \\"rgb(14, 165, 233)\\"]","false"]);` } },
    { exercise: { task: { en: `A header that hides when scrolling down and comes back when scrolling up: write \`headerState(y, before)\`: \`'hide'\` if we go down and \`y > 80\`, otherwise \`''\`. Then use it in \`onScroll(y)\`, which sets the class of \`#top\` and remembers \`y\`.`, hi: `Header jo neeche scroll par chhupe, upar par wapas: \`headerState(y, before)\`: neeche jaate hain aur \`y > 80\` toh \`'hide'\`, warna \`''\`. Phir \`onScroll(y)\` mein \`#top\` ki class set karo aur \`y\` yaad rakho.` }, html: `<style data-cs>
@layer base {
  .row { display: flex; gap: 0; width: 280px; overflow-x: auto; scroll-snap-type: x mandatory; border-radius: 16px; scrollbar-width: none; } .row figure { flex: 0 0 280px; height: 140px; margin: 0; display: grid; place-items: center; font-size: 40px; color: white; background: linear-gradient(135deg, #1d4ed8, #9333ea); scroll-snap-align: start; }
  .thumbs { display: flex; gap: 8px; margin-top: 14px; } .t { width: 70px; height: 50px; border: 0; border-radius: 10px; } #photo { width: 240px; height: 150px; border-radius: 10px; } header { padding: 14px; background: #111827; color: white; border-radius: 12px; margin-bottom: 12px; transition: translate .2s; } header.hide { translate: 0 -120%; } button { font: inherit; }
}
</style>
<header id="top">Shop</header>
<div class="row" id="row"><figure>1</figure><figure>2</figure><figure>3</figure><figure>4</figure></div>
<button id="prev">‹</button> <button id="next">›</button> <span id="pos"></span>
<div class="thumbs"><button class="t" style="background:#f97316" data-name="Sunset"></button><button class="t" style="background:#0ea5e9" data-name="Sea"></button><button class="t" style="background:#22c55e" data-name="Forest"></button></div>
<dialog id="big"><div id="photo"></div><p id="cap"></p></dialog>`, starter: '', solution: `let last = 0;
function headerState(y, before) {
  return y > before && y > 80 ? 'hide' : '';
}
function onScroll(y) {
  document.querySelector('#top').className = headerState(y, last);
  last = y;
}
window.addEventListener('scroll', () => onScroll(window.scrollY));`, test: `return jsx({"do":[["x","[headerState(100, 50), headerState(60, 20), headerState(200, 300)]"],["x","[100, 300, 250, 260, 0].map((y) => { onScroll(y); return document.querySelector('#top').className; })"]]},["[\\"hide\\", \\"\\", \\"\\"]","[\\"hide\\", \\"hide\\", \\"\\", \\"hide\\", \\"\\"]"]);` } },
  ],
};
