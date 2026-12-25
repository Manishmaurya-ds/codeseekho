export default {
  id: 'view-transitions',
  title: { en: 'Pages that flow into each other: view transitions', hi: 'Ek doosre mein behte pages: view transitions' },
  blocks: [
    { en: `In phone apps a small photo grows into the big one when you tap it. On websites this was very hard. Now it takes one function: \`document.startViewTransition(change)\`.

The browser takes a photo of the old state, runs your change, takes a photo of the new state and blends from one to the other. When two elements have the same \`view-transition-name\`, it lets the first one fly to the place of the second.

Between two **pages** of the same site it even works without a script: write \`@view-transition { navigation: auto; }\` into the CSS of both pages.`, hi: `Phone apps mein chhoti photo tap karne par badi ho jaati hai. Website par ye bahut mushkil tha. Ab ek function: \`document.startViewTransition(change)\`.

Browser purani haalat ki photo leta hai, tumhara badlaav chalata hai, nayi haalat ki photo leta hai aur ek se doosre mein ghulta hai. Do elements ka \`view-transition-name\` ek ho, to pehla ud ke doosre ki jagah jaata hai.

Ek site ke do **pages** ke beech bina script bhi chalta hai: dono pages ke CSS mein \`@view-transition { navigation: auto; }\` likho.` },
    { title: { en: 'A list that sorts itself visibly', hi: 'List jo dikhte hue sort hoti hai' }, code: `<style>
  ul { list-style: none; padding: 0; display: grid; gap: 8px; max-width: 320px; font-family: system-ui, sans-serif; }
  li { display: flex; justify-content: space-between; padding: 14px 18px; border-radius: 12px; background: #eaf2ff; }
  ::view-transition-group(*) { animation-duration: 0.5s; }
</style>
<button onclick="sort((a, b) => a.price - b.price)">Cheap first</button>
<button onclick="sort((a, b) => a.name.localeCompare(b.name))">A to Z</button>
<ul id="shop"></ul>
<script>
  const things = [{ name: 'Lamp', price: 900 }, { name: 'Chair', price: 2400 }, { name: 'Cup', price: 250 }, { name: 'Vase', price: 1200 }];
  function draw() {
    shop.innerHTML = things.map((t) => \`<li style="view-transition-name: t-\${t.name}">\${t.name} <b>₹\${t.price}</b></li>\`).join('');
  }
  function sort(rule) {
    const change = () => { things.sort(rule); draw(); };
    if (document.startViewTransition) document.startViewTransition(change); else change();
  }
  draw();
</script>` },
    { how: { en: `1. Every \`li\` has a name of its own (\`t-Lamp\`, \`t-Cup\` …). By this name the browser recognises it after the change.
2. \`change\` sorts and draws again. Without the transition the list would jump.
3. The line with \`if\` is the safety net: older browsers just run \`change()\`.
4. \`::view-transition-group(*)\` is the flying layer. Here only its time is changed.`, hi: `1. Har \`li\` ka apna naam hai (\`t-Lamp\`, \`t-Cup\` …). Isi naam se browser use badlaav ke baad pehchaanta hai.
2. \`change\` sort karke phir se banata hai. Bina transition list jhatke se badalti.
3. \`if\` wali line safety hai: purane browser bas \`change()\` chalate hain.
4. \`::view-transition-group(*)\` udne wali parat hai. Yahan sirf uska samay badla hai.` } },
    { exercise: { task: { en: 'Write `smooth(change)`: it uses `document.startViewTransition` when the browser has it, otherwise it simply calls `change()`.', hi: '`smooth(change)` likho: browser mein ho to `document.startViewTransition`, warna seedha `change()` chalao.' }, starter: `<p id="t">Old</p>
<script>
  function smooth(change) {

  }
</script>`, test: 'return ck([["js:(() => { const old = document.startViewTransition; let got = 0, ran = 0; document.startViewTransition = (f) => { got++; }; smooth(() => ran++); document.startViewTransition = undefined; smooth(() => ran++); document.startViewTransition = old; return got === 1 && ran === 1; })()","With the function it should be used once, without it change() should run.","Function ho to wahi chale, na ho to change() chale."]]);', solution: `<p id="t">Old</p>
<script>
  function smooth(change) {
    if (document.startViewTransition) document.startViewTransition(change);
    else change();
  }
</script>` } },
    { exercise: { task: { en: 'Switch it on between pages: write the rule `@view-transition` with `navigation: auto` into a `style`.', hi: 'Pages ke beech chalu karo: `style` mein rule `@view-transition`, `navigation: auto`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck([["src:/@view-transition\\\\s*\\\\{\\\\s*navigation:\\\\s*auto;?\\\\s*\\\\}/","The rule is @view-transition { navigation: auto; }","Rule hai @view-transition { navigation: auto; }"]]);', solution: `<style>
  @view-transition { navigation: auto; }
</style>` } },
    { exercise: { task: { en: 'Give the photo of the card the name `cover`, so that it can fly into the big photo of the next page: `img` gets `view-transition-name: cover`.', hi: 'Card ki photo ko naam `cover` do, taaki woh agle page ki badi photo mein ud jaaye: `img` ko `view-transition-name: cover`.' }, starter: '<img src="photos/watch.jpg" alt="Watch" width="200">', test: 'return same("\\u003cstyle>\\n  img { view-transition-name: cover; }\\n\\u003c/style>\\n\\u003cimg src=\\"photos/watch.jpg\\" alt=\\"Watch\\" width=\\"200\\">");', solution: `<style>
  img { view-transition-name: cover; }
</style>
<img src="photos/watch.jpg" alt="Watch" width="200">` } },
    { exercise: { task: { en: 'Day and night with a soft change: a click on `#b` switches the class `night` of `body` inside `document.startViewTransition(…)`.', hi: 'Naram badlaav se din aur raat: `#b` par click `document.startViewTransition(…)` ke andar `body` ki class `night` badle.' }, starter: `<style>.night { background: #111; color: #eee; }</style>
<button id="b">Day and night</button>
<script>

</script>`, test: `return ck([["js:(() => { const old = document.startViewTransition; let n = 0; document.startViewTransition = (f) => { n++; f(); return {}; }; $('#b').click(); const on = document.body.classList.contains('night'); $('#b').click(); const off = !document.body.classList.contains('night'); document.startViewTransition = old; return n === 2 && on && off; })()","A click should switch the class night inside startViewTransition.","Click par class night startViewTransition ke andar badle."]]);`, solution: `<style>.night { background: #111; color: #eee; }</style>
<button id="b">Day and night</button>
<script>
  b.onclick = () => document.startViewTransition(() => document.body.classList.toggle('night'));
</script>` } },
  ],
};
