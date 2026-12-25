export default {
  id: 'lib-parts-4',
  title: { en: 'Parts with JavaScript 4', hi: 'JavaScript wale parts 4' },
  blocks: [
    { en: `The parts that every big website has: menu, tabs, stars, basket, seats, search. Page and look are ready, you write the script.

1. **Try the finished one.** Click everything. What changes on the page?
2. **Which event?** \`onclick\`, \`oninput\`, \`onsubmit\` …
3. **What must happen?** Say it in one sentence, then write that sentence in JavaScript.`, hi: `Wo parts jo har badi website mein hote hain: menu, tabs, stars, basket, seats, search. Page aur look taiyaar, script tum likho.

1. **Taiyaar wala chalao.** Sab par click karo. Page par kya badalta hai?
2. **Kaunsa event?** \`onclick\`, \`oninput\`, \`onsubmit\` …
3. **Kya hona chahiye?** Ek vaakya mein bolo, phir wahi vaakya JavaScript mein likho.` },
    { h: { en: 'Progress while you scroll', hi: 'Progress while you scroll' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Progress while you scroll.** A bar at the top shows how far the reader is. Set its width in percent while the page scrolls.', hi: '**Progress while you scroll.** Upar ki bar dikhaye ki padhne wala kahan tak hai. Scroll par uski width percent mein lagao.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  body { margin: 0; padding: 16px; }
  #bar { position: fixed; left: 0; top: 0; height: 6px; width: 0; background: #e4572e; }
  p { height: 700px; }
</style>
<div id="bar"></div>
<h1>A long story</h1>
<p>It begins with rain.</p>
<p>It goes on with tea.</p>
<p>It ends with a nap.</p>
<script>

</script>`, test: `return ck([["js:(document.documentElement.scrollTop = 1e6, window.dispatchEvent(new Event('scroll')), document.dispatchEvent(new Event('scroll')), parseFloat($('#bar').style.width) > 98)","At the end of the page the bar is 100% wide.","Page ke ant mein bar 100% chaudi ho."],["js:(document.documentElement.scrollTop = 0, window.dispatchEvent(new Event('scroll')), document.dispatchEvent(new Event('scroll')), parseFloat($('#bar').style.width) \\u003c 2)","At the top it is 0% wide.","Upar 0% ho."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  body { margin: 0; padding: 16px; }
  #bar { position: fixed; left: 0; top: 0; height: 6px; width: 0; background: #e4572e; }
  p { height: 700px; }
</style>
<div id="bar"></div>
<h1>A long story</h1>
<p>It begins with rain.</p>
<p>It goes on with tea.</p>
<p>It ends with a nap.</p>
<script>
  const bar = document.getElementById('bar');
  onscroll = () => {
    const h = document.documentElement;
    bar.style.width = \`\${h.scrollTop / (h.scrollHeight - h.clientHeight) * 100}%\`;
  };
</script>` } },
    { h: { en: 'Menu for small screens', hi: 'Menu for small screens' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Menu for small screens.** The button opens and closes the menu (`hidden`) and tells it with `aria-expanded`.', hi: '**Menu for small screens.** Button menu ko khole-band kare (`hidden`) aur `aria-expanded` se bataye.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  nav a { display: block; padding: 14px; font-size: 22px; color: #1d2433; }
  nav[hidden] { display: none; }
</style>
<button id="burger" aria-expanded="false">Menu</button>
<nav id="menu" hidden><a href="#a">Rooms</a><a href="#b">Food</a><a href="#c">Way</a></nav>
<script>

</script>`, test: `return ck([["js:($('#burger').click(), !$('#menu').hidden && $('#burger').getAttribute('aria-expanded') === 'true')","The first click opens the menu, aria-expanded is true.","Pehla click menu khole, aria-expanded true."],["js:($('#burger').click(), $('#menu').hidden && $('#burger').getAttribute('aria-expanded') === 'false')","The second click closes it.","Doosra click band kare."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  nav a { display: block; padding: 14px; font-size: 22px; color: #1d2433; }
  nav[hidden] { display: none; }
</style>
<button id="burger" aria-expanded="false">Menu</button>
<nav id="menu" hidden><a href="#a">Rooms</a><a href="#b">Food</a><a href="#c">Way</a></nav>
<script>
  const burger = document.getElementById('burger'), menu = document.getElementById('menu');
  burger.onclick = () => {
    menu.hidden = !menu.hidden;
    burger.setAttribute('aria-expanded', !menu.hidden);
  };
</script>` } },
    { h: { en: 'Seats of a small cinema', hi: 'Seats of a small cinema' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Seats of a small cinema.** A click on a free seat takes it (class `mine`), a second click gives it back. Taken seats (`sold`) do nothing. The text shows `2 seats, ₹300` (150 each).', hi: '**Seats of a small cinema.** Khaali seat par click le le (class `mine`), doosra click wapas. Biki seat (`sold`) kuch na kare. Text `2 seats, ₹300` (150 har ek).' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  #hall { display: grid; grid-template-columns: repeat(4, 48px); gap: 8px; }
  #hall button { padding: 12px 0; background: #cfd8ea; color: #1d2433; }
  #hall .mine { background: #22a06b; color: white; }
  #hall .sold { background: #7a8296; color: white; }
</style>
<div id="hall"><button>A1</button><button class="sold">A2</button><button>A3</button><button>A4</button><button>B1</button><button>B2</button><button class="sold">B3</button><button>B4</button></div>
<p id="say">0 seats, ₹0</p>
<script>

</script>`, test: `return ck([["js:($$('#hall button')[0].click(), $$('#hall button')[2].click(), $$('#hall button')[1].click(), $$('.mine').length === 2 && $('#say').textContent === '2 seats, ₹300')","A1 and A3 are yours, A2 is sold: 2 seats, ₹300.","A1, A3 tumhari, A2 biki: 2 seats, ₹300."],["js:($$('#hall button')[0].click(), $('#say').textContent === '1 seats, ₹150')","A second click on A1 gives it back.","A1 par doosra click wapas kare."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  #hall { display: grid; grid-template-columns: repeat(4, 48px); gap: 8px; }
  #hall button { padding: 12px 0; background: #cfd8ea; color: #1d2433; }
  #hall .mine { background: #22a06b; color: white; }
  #hall .sold { background: #7a8296; color: white; }
</style>
<div id="hall"><button>A1</button><button class="sold">A2</button><button>A3</button><button>A4</button><button>B1</button><button>B2</button><button class="sold">B3</button><button>B4</button></div>
<p id="say">0 seats, ₹0</p>
<script>
  const hall = document.getElementById('hall');
  hall.onclick = (e) => {
    if (e.target.tagName !== 'BUTTON' || e.target.classList.contains('sold')) return;
    e.target.classList.toggle('mine');
    const n = hall.querySelectorAll('.mine').length;
    document.getElementById('say').textContent = \`\${n} seats, ₹\${n * 150}\`;
  };
</script>` } },
    { h: { en: 'Quote of the moment', hi: 'Quote of the moment' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Quote of the moment.** Each click shows the next of the three sentences, after the last the first.', hi: '**Quote of the moment.** Har click teen mein se agla vaakya dikhaye, aakhri ke baad pehla.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  blockquote { font-size: 28px; line-height: 1.2; margin: 0 0 20px; }
</style>
<blockquote id="q">Tea first.</blockquote>
<button id="new2">Another one</button>
<script>

</script>`, test: `return ck([["js:($('#new2').click(), $('#q').textContent === 'Bread cannot be hurried.')","The second sentence is: Bread cannot be hurried.","Doosra vaakya: Bread cannot be hurried."],["js:($('#new2').click(), $('#q').textContent === 'Ask the rain.' && ($('#new2').click(), $('#q').textContent === 'Tea first.'))","Then: Ask the rain. Then again: Tea first.","Phir: Ask the rain. Phir wapas: Tea first."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  blockquote { font-size: 28px; line-height: 1.2; margin: 0 0 20px; }
</style>
<blockquote id="q">Tea first.</blockquote>
<button id="new2">Another one</button>
<script>
  const lines = ['Tea first.', 'Bread cannot be hurried.', 'Ask the rain.'];
  let at = 0;
  document.getElementById('new2').onclick = () => {
    at = (at + 1) % lines.length;
    document.getElementById('q').textContent = lines[at];
  };
</script>` } },
    { h: { en: 'Form with friendly words', hi: 'Form with friendly words' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Form with friendly words.** On sending: without `@` in the mail the text is `Is there an @ missing?`, otherwise `Thank you!`. The page must not reload.', hi: '**Form with friendly words.** Bhejne par: mail mein `@` nahi to text `Is there an @ missing?`, warna `Thank you!`. Page reload na ho.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
</style>
<form id="f" novalidate><input id="mail" aria-label="Mail"> <button>Send</button></form>
<p id="say" role="status"></p>
<script>

</script>`, test: `return ck([["js:($('#mail').value = 'asha', $('#f button').click(), $('#say').textContent === 'Is there an @ missing?')","asha has no @.","asha mein @ nahi."],["js:($('#mail').value = 'asha@example.com', $('#f button').click(), $('#say').textContent === 'Thank you!')","asha@example.com is fine.","asha@example.com theek hai."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
</style>
<form id="f" novalidate><input id="mail" aria-label="Mail"> <button>Send</button></form>
<p id="say" role="status"></p>
<script>
  document.getElementById('f').onsubmit = (e) => {
    e.preventDefault();
    const ok = document.getElementById('mail').value.includes('@');
    document.getElementById('say').textContent = ok ? 'Thank you!' : 'Is there an @ missing?';
  };
</script>` } },
    { h: { en: 'Guess the number', hi: 'Guess the number' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Guess the number.** The secret number is 37. The text says `Higher`, `Lower` or `Yes, in 3 tries`.', hi: '**Guess the number.** Chhupa number 37. Text `Higher`, `Lower` ya `Yes, in 3 tries` kahe.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  #say { font-size: 26px; }
</style>
<form id="f"><input id="guess" type="number" aria-label="Your guess"> <button>Try</button></form>
<p id="say">Between 1 and 100</p>
<script>

</script>`, test: `return ck([["js:($('#guess').value = '20', $('#f button').click(), $('#say').textContent === 'Higher')","After 20 comes Higher.","20 ke baad Higher."],["js:($('#guess').value = '50', $('#f button').click(), $('#say').textContent === 'Lower')","After 50 comes Lower.","50 ke baad Lower."],["js:($('#guess').value = '37', $('#f button').click(), $('#say').textContent === 'Yes, in 3 tries')","After 37: Yes, in 3 tries.","37 ke baad: Yes, in 3 tries."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  #say { font-size: 26px; }
</style>
<form id="f"><input id="guess" type="number" aria-label="Your guess"> <button>Try</button></form>
<p id="say">Between 1 and 100</p>
<script>
  const secret = 37;
  let tries = 0;
  document.getElementById('f').onsubmit = (e) => {
    e.preventDefault();
    const g = Number(document.getElementById('guess').value);
    tries += 1;
    document.getElementById('say').textContent = g < secret ? 'Higher' : g > secret ? 'Lower' : \`Yes, in \${tries} tries\`;
  };
</script>` } },
    { h: { en: 'Typing test', hi: 'Typing test' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Typing test.** When the text in the box is the same as the sentence, the box turns green (class `right`). When a letter is wrong, it turns red (class `wrong`).', hi: '**Typing test.** Box ka text vaakya jaisa ho to hara (class `right`). Koi akshar galat ho to laal (class `wrong`).' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  textarea { width: 100%; font: inherit; box-sizing: border-box; border: 3px solid #c8d0e0; border-radius: 12px; padding: 10px; }
  .right { border-color: #1f9d61; }
  .wrong { border-color: #d3302f; }
</style>
<p id="line">tea and rain</p>
<textarea id="t" aria-label="Type here"></textarea>
<script>

</script>`, test: `return ck([["js:(($('#t').value = 'tea a', $('#t').dispatchEvent(new Event('input', { bubbles: true }))), !$('#t').matches('.right, .wrong'))","\\"tea a\\" is right so far: no class.","\\"tea a\\" ab tak sahi: koi class nahi."],["js:(($('#t').value = 'tea x', $('#t').dispatchEvent(new Event('input', { bubbles: true }))), $('#t').matches('.wrong'))","\\"tea x\\" is wrong.","\\"tea x\\" galat."],["js:(($('#t').value = 'tea and rain', $('#t').dispatchEvent(new Event('input', { bubbles: true }))), $('#t').matches('.right') && !$('#t').matches('.wrong'))","The whole sentence makes it green.","Poora vaakya hara kare."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  textarea { width: 100%; font: inherit; box-sizing: border-box; border: 3px solid #c8d0e0; border-radius: 12px; padding: 10px; }
  .right { border-color: #1f9d61; }
  .wrong { border-color: #d3302f; }
</style>
<p id="line">tea and rain</p>
<textarea id="t" aria-label="Type here"></textarea>
<script>
  const line = document.getElementById('line').textContent, t = document.getElementById('t');
  t.oninput = () => {
    t.classList.toggle('right', t.value === line);
    t.classList.toggle('wrong', !line.startsWith(t.value));
  };
</script>` } },
    { h: { en: 'Piano keys', hi: 'Piano keys' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: '**Piano keys.** The keys `a`, `s`, `d` light up the piano key with the same letter: class `on` on `keydown`, away on `keyup`.', hi: '**Piano keys.** Keyboard ke `a`, `s`, `d` usi akshar wali piano key ko chamkayen: `keydown` par class `on`, `keyup` par hatao.' }, starter: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  #piano { display: flex; gap: 4px; }
  #piano b { flex: 0 0 70px; height: 190px; border: 2px solid #1d2433; border-radius: 0 0 14px 14px; display: grid; place-content: end center; padding-bottom: 10px; box-sizing: border-box; }
  #piano .on { background: #ffcf5c; }
</style>
<div id="piano"><b data-key="a">a</b><b data-key="s">s</b><b data-key="d">d</b></div>
<script>

</script>`, test: `return ck([["js:(document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 's', bubbles: true })), $$('#piano .on').map((x) => x.textContent).join() === 's')","keydown with s lights up the key s.","s ka keydown key s ko chamkaye."],["js:(document.body.dispatchEvent(new KeyboardEvent('keyup', { key: 's', bubbles: true })), !$('#piano .on'))","keyup takes the light away.","keyup roshni hataye."],["js:(document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'q', bubbles: true })), !$('#piano .on'))","Other keys do nothing.","Doosri keys kuch na karein."]]);`, solution: `<style>
  body { font: 17px/1.5 system-ui, sans-serif; color: #1d2433; padding: 16px; }
  button { font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 12px; background: #2f5bea; color: white; cursor: pointer; }
  input { font: inherit; padding: 10px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
  #piano { display: flex; gap: 4px; }
  #piano b { flex: 0 0 70px; height: 190px; border: 2px solid #1d2433; border-radius: 0 0 14px 14px; display: grid; place-content: end center; padding-bottom: 10px; box-sizing: border-box; }
  #piano .on { background: #ffcf5c; }
</style>
<div id="piano"><b data-key="a">a</b><b data-key="s">s</b><b data-key="d">d</b></div>
<script>
  const find2 = (e) => document.querySelector(\`[data-key="\${e.key}"]\`);
  document.addEventListener('keydown', (e) => find2(e)?.classList.add('on'));
  document.addEventListener('keyup', (e) => find2(e)?.classList.remove('on'));
</script>` } },
  ],
};
