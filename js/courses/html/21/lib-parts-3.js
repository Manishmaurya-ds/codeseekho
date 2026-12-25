export default {
  id: 'lib-parts-3',
  title: { en: 'Parts with JavaScript 3', hi: 'JavaScript wale parts 3' },
  blocks: [
    { en: `The parts that every big website has: menu, tabs, stars, basket, seats, search. Page and look are ready, you write the script.

1. **Try the finished one.** Click everything. What changes on the page?
2. **Which event?** \`onclick\`, \`oninput\`, \`onsubmit\` …
3. **What must happen?** Say it in one sentence, then write that sentence in JavaScript.`, hi: `Wo parts jo har badi website mein hote hain: menu, tabs, stars, basket, seats, search. Page aur look taiyaar, script tum likho.

1. **Taiyaar wala chalao.** Sab par click karo. Page par kya badalta hai?
2. **Kaunsa event?** \`onclick\`, \`oninput\`, \`onsubmit\` …
3. **Kya hona chahiye?** Ek vaakya mein bolo, phir wahi vaakya JavaScript mein likho.` },
    { h: { en: 'Colour mixer', hi: 'Colour mixer' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Colour mixer.** Three sliders for red, green and blue. The box takes the colour, and the text shows it as `rgb(255, 0, 0)`.', hi: '**Colour mixer.** Red, green, blue ke teen slider. Box wo rang le, aur text `rgb(255, 0, 0)` dikhaye.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  #box { height: 130px; border-radius: 20px; margin-bottom: 12px; }
  input { width: 100%; box-sizing: border-box; padding: 0; }
</style>
<div id="box"></div>
<code id="name"></code>
<input id="red" type="range" max="255" value="255" aria-label="Red">
<input id="green" type="range" max="255" value="120" aria-label="Green">
<input id="blue" type="range" max="255" value="0" aria-label="Blue">
<script>

</script>`, test: `return ck([["js:getComputedStyle($('#box')).backgroundColor === 'rgb(255, 120, 0)'","At the start the box is rgb(255, 120, 0).","Shuru mein box rgb(255, 120, 0) ho."],["js:(($('#blue').value = '200', $('#blue').dispatchEvent(new Event('input', { bubbles: true }))), getComputedStyle($('#box')).backgroundColor === 'rgb(255, 120, 200)' && $('#name').textContent === 'rgb(255, 120, 200)')","After blue = 200 the box and the text change.","blue = 200 ke baad box aur text badlein."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  #box { height: 130px; border-radius: 20px; margin-bottom: 12px; }
  input { width: 100%; box-sizing: border-box; padding: 0; }
</style>
<div id="box"></div>
<code id="name"></code>
<input id="red" type="range" max="255" value="255" aria-label="Red">
<input id="green" type="range" max="255" value="120" aria-label="Green">
<input id="blue" type="range" max="255" value="0" aria-label="Blue">
<script>
  const get = (id) => document.getElementById(id);
  function mix() {
    const c = \`rgb(\${get('red').value}, \${get('green').value}, \${get('blue').value})\`;
    get('box').style.background = c;
    get('name').textContent = c;
  }
  ['red', 'green', 'blue'].forEach((id) => (get(id).oninput = mix));
  mix();
</script>` } },
    { h: { en: 'Message that goes away', hi: 'Message that goes away' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Message that goes away.** The button makes a `<div class="toast">Saved</div>` at the end of the body. It disappears after half a second.', hi: '**Message that goes away.** Button body ke ant mein `<div class="toast">Saved</div>` banaye. Aadhe second baad gayab.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  .toast { position: fixed; left: 50%; bottom: 24px; translate: -50% 0; padding: 14px 26px; border-radius: 99px; background: #1d2433; color: white; }
</style>
<button id="save">Save</button>
<script>

</script>`, test: `return ck([["js:($('#save').click(), $('.toast') && $('.toast').textContent === 'Saved')","After the click there is a .toast with Saved.","Click ke baad Saved wala .toast ho."],["src:/setTimeout/","Use setTimeout to take it away.","Hatane ke liye setTimeout lagao."],["js:/remove\\\\(|removeChild|hidden|innerHTML/.test(SRC)","Take the message away again.","Message ko hatao bhi."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  .toast { position: fixed; left: 50%; bottom: 24px; translate: -50% 0; padding: 14px 26px; border-radius: 99px; background: #1d2433; color: white; }
</style>
<button id="save">Save</button>
<script>
  document.getElementById('save').onclick = () => {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = 'Saved';
    document.body.append(t);
    setTimeout(() => t.remove(), 500);
  };
</script>` } },
    { h: { en: 'A window over the page', hi: 'A window over the page' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**A window over the page.** The first button opens the `<dialog>` in front of everything, the button inside closes it.', hi: '**A window over the page.** Pehla button `<dialog>` ko sabke aage khole, andar wala band kare.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  dialog { border: 0; border-radius: 24px; padding: 32px; }
  dialog::backdrop { background: rgb(10 15 30 / 60%); }
</style>
<button id="ask">Delete everything</button>
<dialog id="d"><h2>Really?</h2><button id="no">No, thank you</button></dialog>
<script>

</script>`, test: `return ck([["js:($('#ask').click(), $('#d').open && $('#d').matches(':modal'))","The dialog should open with showModal().","Dialog showModal() se khule."],["js:($('#no').click(), !$('#d').open)","The second button closes it.","Doosra button band kare."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  dialog { border: 0; border-radius: 24px; padding: 32px; }
  dialog::backdrop { background: rgb(10 15 30 / 60%); }
</style>
<button id="ask">Delete everything</button>
<dialog id="d"><h2>Really?</h2><button id="no">No, thank you</button></dialog>
<script>
  const d = document.getElementById('d');
  document.getElementById('ask').onclick = () => d.showModal();
  document.getElementById('no').onclick = () => d.close();
</script>` } },
    { h: { en: 'Pages of a list', hi: 'Pages of a list' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Pages of a list.** Show three things at a time. `More` shows three more. When all are there, the button disappears.', hi: '**Pages of a list.** Ek baar mein teen cheezein. `More` teen aur dikhaye. Sab aa jaayen to button gayab.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
</style>
<ol id="list"><li>Agra</li><li>Bhopal</li><li>Chennai</li><li>Delhi</li><li>Erode</li><li>Faridabad</li><li>Goa</li></ol>
<button id="more">More</button>
<script>

</script>`, test: `return ck([["js:$$('#list li').filter((l) => getComputedStyle(l).display !== 'none').length === 3","At the start there are three.","Shuru mein teen."],["js:($('#more').click(), $$('#list li').filter((l) => getComputedStyle(l).display !== 'none').length === 6 && getComputedStyle($('#more')).display !== 'none')","After one click six, and the button is still there.","Ek click ke baad chhe, button abhi bhi."],["js:($('#more').click(), $$('#list li').filter((l) => getComputedStyle(l).display !== 'none').length === 7 && getComputedStyle($('#more')).display === 'none')","After two clicks seven, and no button.","Do click ke baad saat, button gayab."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
</style>
<ol id="list"><li>Agra</li><li>Bhopal</li><li>Chennai</li><li>Delhi</li><li>Erode</li><li>Faridabad</li><li>Goa</li></ol>
<button id="more">More</button>
<script>
  const items = [...document.querySelectorAll('#list li')], more = document.getElementById('more');
  let shown = 3;
  function draw() {
    items.forEach((li, i) => (li.hidden = i >= shown));
    more.hidden = shown >= items.length;
  }
  more.onclick = () => {
    shown += 3;
    draw();
  };
  draw();
</script>` } },
    { h: { en: 'Words and letters', hi: 'Words and letters' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Words and letters.** Count the words and the letters (without spaces) while somebody types: `3 words, 11 letters`.', hi: '**Words and letters.** Type karte waqt shabd aur akshar (bina space) gino: `3 words, 11 letters`.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  textarea { width: 100%; font: inherit; box-sizing: border-box; }
</style>
<textarea id="t" rows="4" aria-label="Text"></textarea>
<p id="say">0 words, 0 letters</p>
<script>

</script>`, test: `return ck([["js:(($('#t').value = 'the red door', $('#t').dispatchEvent(new Event('input', { bubbles: true }))), $('#say').textContent === '3 words, 10 letters')","\\"the red door\\" has 3 words, 10 letters.","\\"the red door\\" mein 3 words, 10 letters."],["js:(($('#t').value = '   ', $('#t').dispatchEvent(new Event('input', { bubbles: true }))), $('#say').textContent === '0 words, 0 letters')","Only spaces: 0 words, 0 letters.","Sirf space: 0 words, 0 letters."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  textarea { width: 100%; font: inherit; box-sizing: border-box; }
</style>
<textarea id="t" rows="4" aria-label="Text"></textarea>
<p id="say">0 words, 0 letters</p>
<script>
  const t = document.getElementById('t'), say = document.getElementById('say');
  t.oninput = () => {
    const words = t.value.split(/\\s+/).filter(Boolean);
    say.textContent = \`\${words.length} words, \${words.join('').length} letters\`;
  };
</script>` } },
    { h: { en: 'Basket', hi: 'Basket' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Basket.** Each `Add` button puts its price into the basket. The text shows the number of things and the sum: `2 things, ₹440`.', hi: '**Basket.** Har `Add` button apna daam basket mein daale. Text ginti aur jod dikhaye: `2 things, ₹440`.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  #sum { font-size: 24px; font-weight: 800; }
</style>
<p>Cup <button data-price="350">Add</button></p>
<p>Pen <button data-price="90">Add</button></p>
<p>Lamp <button data-price="1200">Add</button></p>
<p id="sum">0 things, ₹0</p>
<script>

</script>`, test: `return ck([["js:($$('[data-price]')[0].click(), $$('[data-price]')[1].click(), $('#sum').textContent === '2 things, ₹440')","Cup and pen: 2 things, ₹440.","Cup aur pen: 2 things, ₹440."],["js:($$('[data-price]')[2].click(), $('#sum').textContent === '3 things, ₹1640')","And the lamp: 3 things, ₹1640.","Aur lamp: 3 things, ₹1640."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  #sum { font-size: 24px; font-weight: 800; }
</style>
<p>Cup <button data-price="350">Add</button></p>
<p>Pen <button data-price="90">Add</button></p>
<p>Lamp <button data-price="1200">Add</button></p>
<p id="sum">0 things, ₹0</p>
<script>
  let things = 0, sum = 0;
  document.querySelectorAll('[data-price]').forEach((b) => {
    b.onclick = () => {
      things += 1;
      sum += Number(b.dataset.price);
      document.getElementById('sum').textContent = \`\${things} things, ₹\${sum}\`;
    };
  });
</script>` } },
    { h: { en: 'Drag to sort', hi: 'Drag to sort' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Drag to sort.** The lines can be dragged. When one is over another, it goes before it. Use `dragstart` and `dragover`.', hi: '**Drag to sort.** Lines ko drag kar sakte hain. Ek doosri ke upar aaye to uske pehle chali jaaye. `dragstart` aur `dragover` lagao.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  li { padding: 12px; margin: 6px 0; background: #e8edf9; border-radius: 10px; cursor: grab; list-style: none; }
</style>
<ul id="list"><li draggable="true">Wash</li><li draggable="true">Cook</li><li draggable="true">Eat</li></ul>
<script>

</script>`, test: `return ck([["js:($$('#list li')[2].dispatchEvent(new DragEvent('dragstart', { bubbles: true, cancelable: true })), $$('#list li')[0].dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true })), $$('#list li').map((l) => l.textContent).join() === 'Eat,Wash,Cook')","Dragging Eat over Wash should give Eat, Wash, Cook.","Eat ko Wash ke upar laane par Eat, Wash, Cook ho."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  li { padding: 12px; margin: 6px 0; background: #e8edf9; border-radius: 10px; cursor: grab; list-style: none; }
</style>
<ul id="list"><li draggable="true">Wash</li><li draggable="true">Cook</li><li draggable="true">Eat</li></ul>
<script>
  const list = document.getElementById('list');
  let dragged;
  list.ondragstart = (e) => {
    dragged = e.target;
  };
  list.ondragover = (e) => {
    e.preventDefault();
    const over = e.target.closest('li');
    if (over && over !== dragged) list.insertBefore(dragged, over);
  };
</script>` } },
    { h: { en: 'Copy with one click', hi: 'Copy with one click' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Copy with one click.** The button copies the code to the clipboard and says `Copied`.', hi: '**Copy with one click.** Button code ko clipboard mein copy kare aur `Copied` kahe.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  code { font-size: 24px; padding: 8px 16px; background: #eef1f8; border-radius: 10px; }
</style>
<code id="code">MONSOON15</code>
<button id="copy">Copy</button>
<script>

</script>`, test: `return ck([["src:/clipboard\\\\s*\\\\.\\\\s*writeText/","Use navigator.clipboard.writeText().","navigator.clipboard.writeText() lagao."],["js:(Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (x) => ((window.got = x), Promise.resolve()) } }), $('#copy').click(), new Promise((r) => r(1)) && window.got === 'MONSOON15')","The text of the code should be copied.","Code ka text copy ho."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  code { font-size: 24px; padding: 8px 16px; background: #eef1f8; border-radius: 10px; }
</style>
<code id="code">MONSOON15</code>
<button id="copy">Copy</button>
<script>
  const copy = document.getElementById('copy');
  copy.onclick = () => {
    navigator.clipboard.writeText(document.getElementById('code').textContent);
    copy.textContent = 'Copied';
  };
</script>` } },
  ],
};
