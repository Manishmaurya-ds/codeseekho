export default {
  id: 'lib-parts-2',
  title: { en: 'Parts with JavaScript 2', hi: 'JavaScript wale parts 2' },
  blocks: [
    { en: `The parts that every big website has: menu, tabs, stars, basket, seats, search. Page and look are ready, you write the script.

1. **Try the finished one.** Click everything. What changes on the page?
2. **Which event?** \`onclick\`, \`oninput\`, \`onsubmit\` …
3. **What must happen?** Say it in one sentence, then write that sentence in JavaScript.`, hi: `Wo parts jo har badi website mein hote hain: menu, tabs, stars, basket, seats, search. Page aur look taiyaar, script tum likho.

1. **Taiyaar wala chalao.** Sab par click karo. Page par kya badalta hai?
2. **Kaunsa event?** \`onclick\`, \`oninput\`, \`onsubmit\` …
3. **Kya hona chahiye?** Ek vaakya mein bolo, phir wahi vaakya JavaScript mein likho.` },
    { h: { en: 'Stars', hi: 'Stars' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Stars.** A click on the third star fills stars one to three with the class `on`, and the text says `3 of 5`.', hi: '**Stars.** Teesre star par click ek se teen star par class `on` lagaye, text `3 of 5` kahe.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  #stars button { background: none; color: #c8d0e0; font-size: 34px; padding: 0 4px; }
  #stars .on { color: #f2a900; }
</style>
<div id="stars"><button>★</button><button>★</button><button>★</button><button>★</button><button>★</button></div>
<p id="say">0 of 5</p>
<script>

</script>`, test: `return ck([["js:($$('#stars button')[3].click(), $$('#stars .on').length === 4 && $('#say').textContent === '4 of 5')","The fourth star gives 4 of 5.","Chautha star 4 of 5 de."],["js:($$('#stars button')[1].click(), $$('#stars .on').length === 2 && $('#say').textContent === '2 of 5')","Then the second star: only two stay on.","Phir doosra star: sirf do chamken."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  #stars button { background: none; color: #c8d0e0; font-size: 34px; padding: 0 4px; }
  #stars .on { color: #f2a900; }
</style>
<div id="stars"><button>★</button><button>★</button><button>★</button><button>★</button><button>★</button></div>
<p id="say">0 of 5</p>
<script>
  const stars = [...document.querySelectorAll('#stars button')], say = document.getElementById('say');
  stars.forEach((s, i) => {
    s.onclick = () => {
      stars.forEach((x, k) => x.classList.toggle('on', k <= i));
      say.textContent = \`\${i + 1} of 5\`;
    };
  });
</script>` } },
    { h: { en: 'Search in a list', hi: 'Search in a list' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Search in a list.** While somebody types, only the lines with these letters stay. Big and small letters are the same.', hi: '**Search in a list.** Type karte waqt sirf wahi lines bachen jinme ye akshar hain. Bade-chhote akshar ek jaise.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  li { padding: 6px 0; }
</style>
<input id="q" type="search" placeholder="Search" aria-label="Search">
<ul><li>Mango</li><li>Orange</li><li>Mandarin</li><li>Grape</li><li>Guava</li></ul>
<script>

</script>`, test: `return ck([["js:(($('#q').value = 'MAN', $('#q').dispatchEvent(new Event('input', { bubbles: true }))), $$('li').filter((l) => getComputedStyle(l).display !== 'none').map((l) => l.textContent).join() === 'Mango,Mandarin')","MAN should leave Mango and Mandarin.","MAN par Mango aur Mandarin bachen."],["js:(($('#q').value = '', $('#q').dispatchEvent(new Event('input', { bubbles: true }))), $$('li').filter((l) => getComputedStyle(l).display !== 'none').length === 5)","With an empty box all five come back.","Khaali box par paanchon wapas aayen."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  li { padding: 6px 0; }
</style>
<input id="q" type="search" placeholder="Search" aria-label="Search">
<ul><li>Mango</li><li>Orange</li><li>Mandarin</li><li>Grape</li><li>Guava</li></ul>
<script>
  const q = document.getElementById('q');
  q.oninput = () => {
    document.querySelectorAll('li').forEach((li) => {
      li.hidden = !li.textContent.toLowerCase().includes(q.value.toLowerCase());
    });
  };
</script>` } },
    { h: { en: 'Buttons that filter', hi: 'Buttons that filter' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Buttons that filter.** Each button shows only the cards of its kind. `All` shows all of them.', hi: '**Buttons that filter.** Har button sirf apni kind ke card dikhaye. `All` sab dikhaye.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 10px; margin-top: 14px; }
  .cards div { padding: 24px 14px; border-radius: 16px; background: #e8edf9; }
  .cards [hidden] { display: none; }
</style>
<button data-kind="all">All</button> <button data-kind="fruit">Fruit</button> <button data-kind="drink">Drinks</button>
<div class="cards"><div data-is="fruit">Mango</div><div data-is="drink">Chai</div><div data-is="fruit">Litchi</div><div data-is="drink">Lassi</div><div data-is="drink">Coffee</div></div>
<script>

</script>`, test: `return ck([["js:($('[data-kind=fruit]').click(), $$('[data-is]').filter((c) => getComputedStyle(c).display !== 'none').map((c) => c.textContent).join() === 'Mango,Litchi')","Fruit should leave Mango and Litchi.","Fruit par Mango aur Litchi bachen."],["js:($('[data-kind=all]').click(), $$('[data-is]').filter((c) => getComputedStyle(c).display !== 'none').length === 5)","All should show all five.","All paanchon dikhaye."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 10px; margin-top: 14px; }
  .cards div { padding: 24px 14px; border-radius: 16px; background: #e8edf9; }
  .cards [hidden] { display: none; }
</style>
<button data-kind="all">All</button> <button data-kind="fruit">Fruit</button> <button data-kind="drink">Drinks</button>
<div class="cards"><div data-is="fruit">Mango</div><div data-is="drink">Chai</div><div data-is="fruit">Litchi</div><div data-is="drink">Lassi</div><div data-is="drink">Coffee</div></div>
<script>
  document.querySelectorAll('[data-kind]').forEach((b) => {
    b.onclick = () => document.querySelectorAll('[data-is]').forEach((c) => {
      c.hidden = b.dataset.kind !== 'all' && c.dataset.is !== b.dataset.kind;
    });
  });
</script>` } },
    { h: { en: 'Sort a table', hi: 'Sort a table' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Sort a table.** A click on `Price` sorts the rows from cheap to expensive.', hi: '**Sort a table.** `Price` par click rows ko saste se mehnge mein lagaye.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  table { border-collapse: collapse; width: 100%; }
  th, td { padding: 10px; border-bottom: 1px solid #d5dbe8; text-align: left; }
  th { cursor: pointer; }
</style>
<table><thead><tr><th>Thing</th><th id="price">Price</th></tr></thead><tbody><tr><td>Lamp</td><td>1200</td></tr><tr><td>Cup</td><td>350</td></tr><tr><td>Chair</td><td>4800</td></tr><tr><td>Pen</td><td>90</td></tr></tbody></table>
<script>

</script>`, test: `return ck([["js:($('#price').click(), $$('tbody tr').map((r) => r.cells[0].textContent).join() === 'Pen,Cup,Lamp,Chair')","The order should be Pen, Cup, Lamp, Chair.","Order Pen, Cup, Lamp, Chair ho."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  table { border-collapse: collapse; width: 100%; }
  th, td { padding: 10px; border-bottom: 1px solid #d5dbe8; text-align: left; }
  th { cursor: pointer; }
</style>
<table><thead><tr><th>Thing</th><th id="price">Price</th></tr></thead><tbody><tr><td>Lamp</td><td>1200</td></tr><tr><td>Cup</td><td>350</td></tr><tr><td>Chair</td><td>4800</td></tr><tr><td>Pen</td><td>90</td></tr></tbody></table>
<script>
  document.getElementById('price').onclick = () => {
    const body = document.querySelector('tbody');
    const rows = [...body.rows].sort((a, b) => a.cells[1].textContent - b.cells[1].textContent);
    body.append(...rows);
  };
</script>` } },
    { h: { en: 'Plus and minus', hi: 'Plus and minus' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Plus and minus.** The number goes up and down, never below 1 and never above 9.', hi: '**Plus and minus.** Number upar-neeche jaaye, 1 se kam aur 9 se zyada kabhi nahi.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  output { display: inline-block; width: 50px; text-align: center; font-size: 22px; }
</style>
<button id="less" aria-label="Less">−</button><output id="n">1</output><button id="more" aria-label="More">+</button>
<script>

</script>`, test: `return ck([["js:($('#less').click(), $('#n').textContent === '1')","Never below 1.","1 se kam nahi."],["js:($('#more').click(), $('#more').click(), $('#n').textContent === '3')","Two clicks on + make 3.","+ par do click 3 karein."],["js:(Array.from({ length: 12 }, () => $('#more').click()), $('#n').textContent === '9')","Never above 9.","9 se zyada nahi."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  output { display: inline-block; width: 50px; text-align: center; font-size: 22px; }
</style>
<button id="less" aria-label="Less">−</button><output id="n">1</output><button id="more" aria-label="More">+</button>
<script>
  const n = document.getElementById('n');
  function step(d) {
    n.textContent = Math.min(9, Math.max(1, Number(n.textContent) + d));
  }
  document.getElementById('more').onclick = () => step(1);
  document.getElementById('less').onclick = () => step(-1);
</script>` } },
    { h: { en: 'Shopping list', hi: 'Shopping list' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Shopping list.** The form adds a line to the list and empties the field. An empty text adds nothing. A click on a line removes it.', hi: '**Shopping list.** Form list mein line jode aur field khaali kare. Khaali text kuch na jode. Line par click use hataye.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  li { cursor: pointer; padding: 6px 0; }
</style>
<form id="f"><input id="thing" aria-label="Thing"> <button>Add</button></form>
<ul id="list"></ul>
<script>

</script>`, test: `return ck([["js:($('#thing').value = 'Milk', $('#f button').click(), $('#thing').value = 'Eggs', $('#f button').click(), $$('#list li').map((l) => l.textContent).join() === 'Milk,Eggs' && $('#thing').value === '')","Milk and Eggs should stand in the list, the field is empty.","Milk aur Eggs list mein hon, field khaali."],["js:($('#thing').value = '  ', $('#f button').click(), $$('#list li').length === 2)","Spaces alone add nothing.","Sirf space kuch na jode."],["js:($('#list li').click(), $$('#list li').map((l) => l.textContent).join() === 'Eggs')","A click on Milk removes it.","Milk par click use hataye."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  li { cursor: pointer; padding: 6px 0; }
</style>
<form id="f"><input id="thing" aria-label="Thing"> <button>Add</button></form>
<ul id="list"></ul>
<script>
  const f = document.getElementById('f'), thing = document.getElementById('thing'), list = document.getElementById('list');
  f.onsubmit = (e) => {
    e.preventDefault();
    if (!thing.value.trim()) return;
    const li = document.createElement('li');
    li.textContent = thing.value.trim();
    li.onclick = () => li.remove();
    list.append(li);
    thing.value = '';
  };
</script>` } },
    { h: { en: 'Tags', hi: 'Tags' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Tags.** Enter in the field makes a tag from the text. The same tag never comes twice.', hi: '**Tags.** Field mein Enter text se tag banaye. Wahi tag do baar kabhi nahi.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  .tag { display: inline-block; margin: 4px; padding: 4px 14px; border-radius: 99px; background: #dfe8ff; }
</style>
<div id="tags"></div>
<input id="t" placeholder="Type and press Enter" aria-label="New tag">
<script>

</script>`, test: `return ck([["js:(['tea', 'rain', 'tea'].forEach((w) => { $('#t').value = w; $('#t').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }), $$('.tag').map((x) => x.textContent).join() === 'tea,rain')","tea, rain, tea should make two tags: tea and rain.","tea, rain, tea se do tag: tea aur rain."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  .tag { display: inline-block; margin: 4px; padding: 4px 14px; border-radius: 99px; background: #dfe8ff; }
</style>
<div id="tags"></div>
<input id="t" placeholder="Type and press Enter" aria-label="New tag">
<script>
  const t = document.getElementById('t'), tags = document.getElementById('tags');
  t.onkeydown = (e) => {
    if (e.key !== 'Enter' || !t.value.trim()) return;
    const have = [...tags.children].map((x) => x.textContent);
    if (!have.includes(t.value.trim())) {
      const s = document.createElement('span');
      s.className = 'tag';
      s.textContent = t.value.trim();
      tags.append(s);
    }
    t.value = '';
  };
</script>` } },
    { h: { en: 'Dice', hi: 'Dice' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Dice.** The button shows a number from 1 to 6. Use `Math.random()`.', hi: '**Dice.** Button 1 se 6 tak ka number dikhaye. `Math.random()` lagao.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  #dice { font-size: 90px; line-height: 1; margin: 10px 0; }
</style>
<div id="dice">⚀</div>
<button id="roll">Roll</button>
<script>

</script>`, test: `return ck([["js:(window.seen = new Set(Array.from({ length: 300 }, () => ($('#roll').click(), $('#dice').textContent.trim()))), window.seen.size === 6 && [...window.seen].every((x) => '⚀⚁⚂⚃⚄⚅'.includes(x) || '123456'.includes(x)))","In 300 rolls all six faces should come, and nothing else.","300 baar mein chhe ke chhe face aayen, aur kuch nahi."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  #dice { font-size: 90px; line-height: 1; margin: 10px 0; }
</style>
<div id="dice">⚀</div>
<button id="roll">Roll</button>
<script>
  const faces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  document.getElementById('roll').onclick = () => {
    document.getElementById('dice').textContent = faces[Math.floor(Math.random() * 6)];
  };
</script>` } },
  ],
};
