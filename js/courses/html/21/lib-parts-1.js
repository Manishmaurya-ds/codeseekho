export default {
  id: 'lib-parts-1',
  title: { en: 'Parts with JavaScript 1', hi: 'JavaScript wale parts 1' },
  blocks: [
    { en: `The parts that every big website has: menu, tabs, stars, basket, seats, search. Page and look are ready, you write the script.

1. **Try the finished one.** Click everything. What changes on the page?
2. **Which event?** \`onclick\`, \`oninput\`, \`onsubmit\` …
3. **What must happen?** Say it in one sentence, then write that sentence in JavaScript.`, hi: `Wo parts jo har badi website mein hote hain: menu, tabs, stars, basket, seats, search. Page aur look taiyaar, script tum likho.

1. **Taiyaar wala chalao.** Sab par click karo. Page par kya badalta hai?
2. **Kaunsa event?** \`onclick\`, \`oninput\`, \`onsubmit\` …
3. **Kya hona chahiye?** Ek vaakya mein bolo, phir wahi vaakya JavaScript mein likho.` },
    { h: { en: 'Letters left', hi: 'Letters left' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Letters left.** Under the text box stands how many of 80 letters are left. From 10 on the number gets the class `low`.', hi: '**Letters left.** Text box ke neeche 80 mein se bache akshar. 10 se number ko class `low` mile.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  textarea { width: 100%; font: inherit; box-sizing: border-box; }
  .low { color: #d3302f; font-weight: 700; }
</style>
<textarea id="msg" maxlength="80" rows="3" aria-label="Message"></textarea>
<p><span id="left">80</span> letters left</p>
<script>

</script>`, test: `return ck([["js:(($('#msg').value = 'hello', $('#msg').dispatchEvent(new Event('input', { bubbles: true }))), $('#left').textContent === '75' && !$('#left').matches('.low'))","After 5 letters 75 are left.","5 akshar ke baad 75 bache."],["js:(($('#msg').value = 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', $('#msg').dispatchEvent(new Event('input', { bubbles: true }))), $('#left').textContent === '8' && $('#left').matches('.low'))","With 8 letters left the number needs the class low.","8 bache hon to class low chahiye."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  textarea { width: 100%; font: inherit; box-sizing: border-box; }
  .low { color: #d3302f; font-weight: 700; }
</style>
<textarea id="msg" maxlength="80" rows="3" aria-label="Message"></textarea>
<p><span id="left">80</span> letters left</p>
<script>
  const msg = document.getElementById('msg'), left = document.getElementById('left');
  msg.oninput = () => {
    left.textContent = 80 - msg.value.length;
    left.classList.toggle('low', 80 - msg.value.length <= 10);
  };
</script>` } },
    { h: { en: 'Show the password', hi: 'Show the password' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Show the password.** The button switches between dots and letters, and its own text between `Show` and `Hide`.', hi: '**Show the password.** Button dots aur akshar ke beech badle, aur apna text `Show` aur `Hide` ke beech.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
</style>
<input id="pw" type="password" value="mango-tree-42" aria-label="Password">
<button id="eye" type="button">Show</button>
<script>

</script>`, test: `return ck([["js:($('#eye').click(), $('#pw').type === 'text' && $('#eye').textContent.trim() === 'Hide')","The first click shows the letters, the button says Hide.","Pehla click akshar dikhaye, button Hide kahe."],["js:($('#eye').click(), $('#pw').type === 'password' && $('#eye').textContent.trim() === 'Show')","The second click hides them again.","Doosra click phir chhupaye."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
</style>
<input id="pw" type="password" value="mango-tree-42" aria-label="Password">
<button id="eye" type="button">Show</button>
<script>
  const pw = document.getElementById('pw'), eye = document.getElementById('eye');
  eye.onclick = () => {
    const hidden = pw.type === 'password';
    pw.type = hidden ? 'text' : 'password';
    eye.textContent = hidden ? 'Hide' : 'Show';
  };
</script>` } },
    { h: { en: 'How strong is the password', hi: 'How strong is the password' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**How strong is the password.** One point each for: 8 letters or more, a digit, a capital letter. The meter shows the points (0 to 3).', hi: '**How strong is the password.** Ek-ek point: 8 ya zyada akshar, ek digit, ek bada akshar. Meter points dikhaye (0 se 3).' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  meter { width: 100%; height: 26px; }
</style>
<input id="pw" aria-label="New password">
<meter id="power" max="3" value="0" low="2" high="3" optimum="3"></meter>
<script>

</script>`, test: `return ck([["js:(($('#pw').value = 'abc', $('#pw').dispatchEvent(new Event('input', { bubbles: true }))), $('#power').value === 0)","abc should have 0 points.","abc ke 0 point hone chahiye."],["js:(($('#pw').value = 'abcdefgh', $('#pw').dispatchEvent(new Event('input', { bubbles: true }))), $('#power').value === 1)","abcdefgh should have 1 points.","abcdefgh ke 1 point hone chahiye."],["js:(($('#pw').value = 'abcdefg7', $('#pw').dispatchEvent(new Event('input', { bubbles: true }))), $('#power').value === 2)","abcdefg7 should have 2 points.","abcdefg7 ke 2 point hone chahiye."],["js:(($('#pw').value = 'Abcdefg7', $('#pw').dispatchEvent(new Event('input', { bubbles: true }))), $('#power').value === 3)","Abcdefg7 should have 3 points.","Abcdefg7 ke 3 point hone chahiye."],["js:(($('#pw').value = 'A7', $('#pw').dispatchEvent(new Event('input', { bubbles: true }))), $('#power').value === 2)","A7 should have 2 points.","A7 ke 2 point hone chahiye."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  meter { width: 100%; height: 26px; }
</style>
<input id="pw" aria-label="New password">
<meter id="power" max="3" value="0" low="2" high="3" optimum="3"></meter>
<script>
  const pw = document.getElementById('pw'), power = document.getElementById('power');
  pw.oninput = () => {
    const v = pw.value;
    power.value = (v.length >= 8) + /\\d/.test(v) + /[A-Z]/.test(v);
  };
</script>` } },
    { h: { en: 'Accordion, only one open', hi: 'Accordion, only one open' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Accordion, only one open.** Click on a question: its answer opens, all others close. A second click closes it. Use the class `open` on the `section`.', hi: '**Accordion, only one open.** Sawaal par click: uska jawab khule, baaki band. Doosra click band kare. `section` par class `open` lagao.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  section { border-bottom: 1px solid #d5dbe8; }
  section p { display: none; margin: 0 0 16px; }
  section.open p { display: block; }
  h3 { cursor: pointer; }
</style>
<section><h3>Where are you?</h3><p>Behind the station.</p></section>
<section><h3>When?</h3><p>From nine to six.</p></section>
<section><h3>How much?</h3><p>Less than you think.</p></section>
<script>

</script>`, test: `return ck([["js:($$('h3')[0].click(), $$('h3')[1].click(), $$('section.open').length === 1 && $$('section')[1].matches('.open'))","After a click on the second question only the second is open.","Doosre sawaal par click ke baad sirf doosra khula ho."],["js:($$('h3')[1].click(), $$('section.open').length === 0)","A click on the open one closes it.","Khule par click usse band kare."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  section { border-bottom: 1px solid #d5dbe8; }
  section p { display: none; margin: 0 0 16px; }
  section.open p { display: block; }
  h3 { cursor: pointer; }
</style>
<section><h3>Where are you?</h3><p>Behind the station.</p></section>
<section><h3>When?</h3><p>From nine to six.</p></section>
<section><h3>How much?</h3><p>Less than you think.</p></section>
<script>
  const all = document.querySelectorAll('section');
  all.forEach((s) => {
    s.querySelector('h3').onclick = () => {
      const was = s.classList.contains('open');
      all.forEach((x) => x.classList.remove('open'));
      if (!was) s.classList.add('open');
    };
  });
</script>` } },
    { h: { en: 'Tabs', hi: 'Tabs' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Tabs.** A click on a button shows its text and hides the others. The button gets `aria-selected="true"`, the others `false`.', hi: '**Tabs.** Button par click uska text dikhaye, baaki chhupaye. Button ko `aria-selected="true"`, baaki ko `false`.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  [aria-selected=false] { background: #dfe5f2; color: #1d2433; }
</style>
<div role="tablist"><button role="tab" aria-selected="true">Tea</button> <button role="tab" aria-selected="false">Rain</button> <button role="tab" aria-selected="false">Books</button></div>
<article>Ginger and patience.</article>
<article hidden>Loud on a tin roof.</article>
<article hidden>Better on paper.</article>
<script>

</script>`, test: `return ck([["js:($$('[role=tab]')[2].click(), $$('article').map((a) => a.hidden).join() === 'true,true,false')","The third button shows only the third text.","Teesra button sirf teesra text dikhaye."],["js:$$('[role=tab]').map((a) => a.getAttribute('aria-selected')).join() === 'false,false,true'","Only the clicked button has aria-selected=\\"true\\".","Sirf clicked button par aria-selected=\\"true\\" ho."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  [aria-selected=false] { background: #dfe5f2; color: #1d2433; }
</style>
<div role="tablist"><button role="tab" aria-selected="true">Tea</button> <button role="tab" aria-selected="false">Rain</button> <button role="tab" aria-selected="false">Books</button></div>
<article>Ginger and patience.</article>
<article hidden>Loud on a tin roof.</article>
<article hidden>Better on paper.</article>
<script>
  const tabs = [...document.querySelectorAll('[role=tab]')], parts = [...document.querySelectorAll('article')];
  tabs.forEach((t, i) => {
    t.onclick = () => tabs.forEach((x, k) => {
      x.setAttribute('aria-selected', k === i);
      parts[k].hidden = k !== i;
    });
  });
</script>` } },
    { h: { en: 'Picture show', hi: 'Picture show' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Picture show.** The two buttons go to the next and the last picture. After the third comes the first again. The text says `2 / 3`.', hi: '**Picture show.** Do button agli aur pichhli picture par le jaayen. Teesri ke baad pehli. Text `2 / 3` kahe.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  img { width: 100%; max-width: 420px; aspect-ratio: 3 / 2; object-fit: cover; border-radius: 20px; display: block; margin-bottom: 12px; }
</style>
<img id="pic" src="photos/sea.jpg" alt="">
<button id="prev">Back</button> <b id="num">1 / 3</b> <button id="next">Next</button>
<script>

</script>`, test: `return ck([["js:($('#next').click(), $('#pic').getAttribute('src').includes('hills') && $('#num').textContent === '2 / 3')","Next should show photos/hills.jpg and 2 / 3.","Next par photos/hills.jpg aur 2 / 3 aaye."],["js:($('#next').click(), $('#pic').getAttribute('src').includes('city') && ($('#next').click(), $('#pic').getAttribute('src').includes('sea') && $('#num').textContent === '1 / 3'))","Third is photos/city.jpg, then the first again.","Teesri photos/city.jpg, phir pehli."],["js:($('#prev').click(), $('#pic').getAttribute('src').includes('city') && $('#num').textContent === '3 / 3')","Back from the first goes to the third.","Pehli se Back teesri par le jaaye."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  img { width: 100%; max-width: 420px; aspect-ratio: 3 / 2; object-fit: cover; border-radius: 20px; display: block; margin-bottom: 12px; }
</style>
<img id="pic" src="photos/sea.jpg" alt="">
<button id="prev">Back</button> <b id="num">1 / 3</b> <button id="next">Next</button>
<script>
  const list = ['photos/sea.jpg', 'photos/hills.jpg', 'photos/city.jpg'];
  const pic = document.getElementById('pic'), num = document.getElementById('num');
  let at = 0;
  function go(step) {
    at = (at + step + list.length) % list.length;
    pic.src = list[at];
    num.textContent = \`\${at + 1} / \${list.length}\`;
  }
  document.getElementById('next').onclick = () => go(1);
  document.getElementById('prev').onclick = () => go(-1);
</script>` } },
    { h: { en: 'Before and after', hi: 'Before and after' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Before and after.** Two photos lie on each other. The slider moves the edge: set `clip-path: inset(0 0 0 …%)` on the upper photo.', hi: '**Before and after.** Do photo ek doosre par. Slider kinara khisakaye: upar wali photo par `clip-path: inset(0 0 0 …%)` lagao.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  .ba { position: relative; max-width: 420px; }
  .ba img { width: 100%; aspect-ratio: 3 / 2; object-fit: cover; display: block; }
  .ba img + img { position: absolute; inset: 0; clip-path: inset(0 0 0 50%); }
  input { width: min(100%, 420px); box-sizing: border-box; }
</style>
<div class="ba"><img src="photos/hills.jpg" alt="Before"><img id="after" src="photos/peaks.jpg" alt="After"></div>
<input id="edge" type="range" value="50" aria-label="Edge">
<script>

</script>`, test: `return ck([["js:(($('#edge').value = '20', $('#edge').dispatchEvent(new Event('input', { bubbles: true }))), getComputedStyle($('#after')).clipPath.replace(/0px/g, '0').includes('20%'))","At 20 the photo starts at 20%.","20 par photo 20% se shuru ho."],["js:(($('#edge').value = '75', $('#edge').dispatchEvent(new Event('input', { bubbles: true }))), getComputedStyle($('#after')).clipPath.includes('75%'))","At 75 it starts at 75%.","75 par 75% se."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  .ba { position: relative; max-width: 420px; }
  .ba img { width: 100%; aspect-ratio: 3 / 2; object-fit: cover; display: block; }
  .ba img + img { position: absolute; inset: 0; clip-path: inset(0 0 0 50%); }
  input { width: min(100%, 420px); box-sizing: border-box; }
</style>
<div class="ba"><img src="photos/hills.jpg" alt="Before"><img id="after" src="photos/peaks.jpg" alt="After"></div>
<input id="edge" type="range" value="50" aria-label="Edge">
<script>
  const edge = document.getElementById('edge'), after = document.getElementById('after');
  edge.oninput = () => {
    after.style.clipPath = \`inset(0 0 0 \${edge.value}%)\`;
  };
</script>` } },
    { h: { en: 'Dark mode with a memory', hi: 'Dark mode with a memory' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Dark mode with a memory.** The button puts the class `dark` on the `body` and takes it away again. Its text is `Dark` or `Light`: the one that comes next.', hi: '**Dark mode with a memory.** Button `body` par class `dark` lagaye aur hataye. Text `Dark` ya `Light`: jo agla aayega.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  body { transition: 0.3s; }
  body.dark { background: #12141c; color: #eef0f7; }
</style>
<h1>Good evening</h1>
<button id="mode">Dark</button>
<script>

</script>`, test: `return ck([["js:($('#mode').click(), document.body.matches('.dark') && $('#mode').textContent.trim() === 'Light')","After one click the body has the class dark and the button says Light.","Ek click ke baad body par dark aur button Light kahe."],["js:($('#mode').click(), !document.body.matches('.dark') && $('#mode').textContent.trim() === 'Dark')","The second click goes back.","Doosra click wapas le jaaye."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  body { transition: 0.3s; }
  body.dark { background: #12141c; color: #eef0f7; }
</style>
<h1>Good evening</h1>
<button id="mode">Dark</button>
<script>
  const mode = document.getElementById('mode');
  mode.onclick = () => {
    const dark = document.body.classList.toggle('dark');
    mode.textContent = dark ? 'Light' : 'Dark';
  };
</script>` } },
  ],
};
