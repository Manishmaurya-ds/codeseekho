export default {
  id: 'practice-javascript',
  title: { en: 'Practice: JavaScript in pages', hi: 'Practice: pages mein JavaScript' },
  blocks: [
    { en: `A solved task: "A click on \`more\` doubles the number in \`n\`."

1. What happens when? On a click: \`more.onclick = () => { … }\`.
2. Read the number: \`Number(n.textContent)\`. Text must become a number, otherwise \`"2" + "2"\` is \`"22"\`.
3. Calculate and write back: \`n.textContent = 2 * …\`.`, hi: `Solve kiya task: "\`more\` par click \`n\` ka number dugna kare."

1. Kab kya hota hai? Click par: \`more.onclick = () => { … }\`.
2. Number padho: \`Number(n.textContent)\`. Text ko number banana zaroori, warna \`"2" + "2"\` \`"22"\` hai.
3. Hisaab karke wapas likho: \`n.textContent = 2 * …\`.` },
    { title: { en: 'The solved task', hi: 'Solve kiya task' }, code: `<b id="n">1</b> <button id="more">× 2</button>
<script>
  more.onclick = () => { n.textContent = 2 * Number(n.textContent); };
</script>` },
    { exercise: { task: { en: 'A click on `b` changes the heading `h` to `Welcome back`.', hi: '`b` par click heading `h` ko `Welcome back` kare.' }, starter: `<h1 id="h">Hello</h1>
<button id="b">Change</button>`, test: `return ck([["js:$('#h').textContent === 'Hello'","Before the click it says Hello.","Click se pehle Hello."],["js:($('#b').click(), $('#h').textContent.trim() === 'Welcome back')","After the click: Welcome back","Click ke baad: Welcome back"]]);`, solution: `<h1 id="h">Hello</h1>
<button id="b">Change</button>
<script>
  b.onclick = () => { h.textContent = 'Welcome back'; };
</script>` } },
    { exercise: { task: { en: 'A click on `b` hides the paragraph `tip`, the next click shows it again.', hi: '`b` par click paragraph `tip` chhupaye, agla click phir dikhaye.' }, starter: `<p id="tip">Drink enough water.</p>
<button id="b">Show / hide</button>`, test: `return ck([["js:($('#b').click(), getComputedStyle($('#tip')).display === 'none')","First click: hidden","Pehla click: chhupa"],["js:($('#b').click(), getComputedStyle($('#tip')).display !== 'none')","Second click: visible","Doosra click: dikhe"]]);`, solution: `<p id="tip">Drink enough water.</p>
<button id="b">Show / hide</button>
<script>
  b.onclick = () => { tip.hidden = !tip.hidden; };
</script>` } },
    { exercise: { task: { en: 'Write the sum of `a` and `b` into `sum` on every input.', hi: 'Har input par `a` aur `b` ka jod `sum` mein likho.' }, starter: '<input id="a" type="number" value="2" aria-label="a"> + <input id="b" type="number" value="3" aria-label="b"> = <b id="sum">5</b>', test: `return ck([["js:($('#a').value = '40', $('#a').dispatchEvent(new Event('input', { bubbles: true })), $('#sum').textContent.trim() === '43')","40 + 3 should be 43, not 403.","40 + 3 43 ho, 403 nahi."],["js:($('#b').value = '1', $('#b').dispatchEvent(new Event('input', { bubbles: true })), $('#sum').textContent.trim() === '41')","Changing b must count too.","b badalne par bhi chale."]]);`, solution: `<input id="a" type="number" value="2" aria-label="a"> + <input id="b" type="number" value="3" aria-label="b"> = <b id="sum">5</b>
<script>
  const add = () => { sum.textContent = Number(a.value) + Number(b.value); };
  a.oninput = b.oninput = add;
</script>` } },
    { exercise: { task: { en: 'Show the text of `word` in capital letters in `big` while typing.', hi: 'Likhte waqt `word` ka text `big` mein bade aksharon mein dikhao.' }, starter: '<input id="word" aria-label="Word"> <b id="big"></b>', test: `return ck([["js:($('#word').value = 'chai', $('#word').dispatchEvent(new Event('input', { bubbles: true })), $('#big').textContent.trim() === 'CHAI')","chai should become CHAI.","chai CHAI ban jaaye."]]);`, solution: `<input id="word" aria-label="Word"> <b id="big"></b>
<script>
  word.oninput = () => { big.textContent = word.value.toUpperCase(); };
</script>` } },
    { exercise: { task: { en: 'The slider `s` sets the letter size of `t` in pixels.', hi: 'Slider `s` `t` ke akshar ka size pixel mein set kare.' }, starter: `<input id="s" type="range" min="10" max="80" value="20" aria-label="Size">
<p id="t" style="font-size: 20px">Size me</p>`, test: `return ck([["js:($('#s').value = '55', $('#s').dispatchEvent(new Event('input', { bubbles: true })), $('#t').style.fontSize === '55px')","At 55 the letters should have 55px.","55 par akshar 55px ho."]]);`, solution: `<input id="s" type="range" min="10" max="80" value="20" aria-label="Size">
<p id="t" style="font-size: 20px">Size me</p>
<script>
  s.oninput = () => { t.style.fontSize = s.value + 'px'; };
</script>` } },
    { exercise: { task: { en: 'A chosen colour in the list `c` becomes the background of the page.', hi: 'List `c` mein chuna rang page ka background bane.' }, starter: '<select id="c" aria-label="Colour"><option>white</option><option>pink</option><option>lightblue</option></select>', test: `return ck([["js:($('#c').value = 'pink', $('#c').dispatchEvent(new Event('input', { bubbles: true })), $('#c').dispatchEvent(new Event('change', { bubbles: true })), getComputedStyle(document.body).backgroundColor === 'rgb(255, 192, 203)')","Choosing pink should make the page pink.","pink chunne par page pink ho."]]);`, solution: `<select id="c" aria-label="Colour"><option>white</option><option>pink</option><option>lightblue</option></select>
<script>
  c.onchange = () => { document.body.style.background = c.value; };
</script>` } },
    { exercise: { task: { en: 'The button may be used only once: after a click it is switched off and says `Sent`.', hi: 'Button ek hi baar: click ke baad band aur `Sent` likha.' }, starter: '<button id="b">Send</button>', test: `return ck([["js:($('#b').click(), $('#b').disabled && $('#b').textContent.trim() === 'Sent')","After the click: switched off, text Sent.","Click ke baad: band, text Sent."]]);`, solution: `<button id="b">Send</button>
<script>
  b.onclick = () => { b.disabled = true; b.textContent = 'Sent'; };
</script>` } },
    { exercise: { task: { en: 'Switch `send` on only while the box `ok` is ticked.', hi: '`send` sirf tab chalu ho jab box `ok` par tick ho.' }, starter: `<label><input type="checkbox" id="ok"> I have read the rules</label>
<button id="send" disabled>Send</button>`, test: `return ck([["js:($('#ok').click(), !$('#send').disabled)","Ticked: the button works.","Tick: button chale."],["js:($('#ok').click(), $('#send').disabled)","Not ticked: the button is off.","Bina tick: button band."]]);`, solution: `<label><input type="checkbox" id="ok"> I have read the rules</label>
<button id="send" disabled>Send</button>
<script>
  ok.onchange = () => { send.disabled = !ok.checked; };
</script>` } },
    { exercise: { task: { en: 'A list of names from an array: write one `li` for each into `list`.', hi: 'Array se naamon ki list: `list` mein har ek ka `li`.' }, starter: `<ul id="list"></ul>
<script>
  const team = ['Asha', 'Bilal', 'Chitra', 'Dev'];

</script>`, test: `return ck([["js:$$('#list > li').map((l) => l.textContent.trim()).join() === 'Asha,Bilal,Chitra,Dev'","Four items: Asha, Bilal, Chitra, Dev.","Chaar items: Asha, Bilal, Chitra, Dev."]]);`, solution: `<ul id="list"></ul>
<script>
  const team = ['Asha', 'Bilal', 'Chitra', 'Dev'];
  for (const name of team) {
    const li = document.createElement('li');
    li.textContent = name;
    list.append(li);
  }
</script>` } },
    { exercise: { task: { en: 'How many pictures are on this page? Write the number into `n`.', hi: 'Page par kitni pictures? Number `n` mein likho.' }, starter: `<img src="pics/cat.svg" alt="Cat" width="60"><img src="pics/chai.svg" alt="Tea" width="60"><img src="pics/bike.svg" alt="Bike" width="60">
<p id="n"></p>`, test: `return ck([["js:$('#n').textContent.trim() === '3'","There are 3 pictures.","3 pictures hain."],["src:/querySelectorAll|images|getElementsByTagName/","Let the script count them.","Script ko ginne do."]]);`, solution: `<img src="pics/cat.svg" alt="Cat" width="60"><img src="pics/chai.svg" alt="Tea" width="60"><img src="pics/bike.svg" alt="Bike" width="60">
<p id="n"></p>
<script>
  n.textContent = document.querySelectorAll('img').length;
</script>` } },
    { exercise: { task: { en: 'Give every paragraph with the class `old` the style of a crossed-out text, by script (`text-decoration: line-through`).', hi: 'Class `old` wale har paragraph ko script se kata hua karo (`text-decoration: line-through`).' }, starter: `<p class="old">Monday</p>
<p>Tuesday</p>
<p class="old">Wednesday</p>`, test: `return ck([["js:$$('p').map((p) => getComputedStyle(p).textDecorationLine).join() === 'line-through,none,line-through'","Only Monday and Wednesday are crossed out.","Sirf Monday aur Wednesday kate hon."],["src:/\\u003cscript/","Use a script.","Script use karo."]]);`, solution: `<p class="old">Monday</p>
<p>Tuesday</p>
<p class="old">Wednesday</p>
<script>
  document.querySelectorAll('.old').forEach((p) => { p.style.textDecoration = 'line-through'; });
</script>` } },
    { exercise: { task: { en: 'Add up the prices of all rows and write the total into `total`.', hi: 'Saari rows ke daam jodo aur total `total` mein likho.' }, starter: `<table><tr><td>Bag</td><td class="p">450</td></tr><tr><td>Belt</td><td class="p">220</td></tr><tr><td>Cap</td><td class="p">130</td></tr></table>
<p>Total: <b id="total"></b></p>`, test: `return ck([["js:$('#total').textContent.trim() === '800'","450 + 220 + 130 = 800","450 + 220 + 130 = 800"]]);`, solution: `<table><tr><td>Bag</td><td class="p">450</td></tr><tr><td>Belt</td><td class="p">220</td></tr><tr><td>Cap</td><td class="p">130</td></tr></table>
<p>Total: <b id="total"></b></p>
<script>
  let t = 0;
  document.querySelectorAll('.p').forEach((cell) => { t += Number(cell.textContent); });
  total.textContent = t;
</script>` } },
    { exercise: { task: { en: 'The form must not leave the page: on sending, write `Thank you, ` and the name into `out`.', hi: 'Form page na chhode: bhejne par `out` mein `Thank you, ` aur naam likho.' }, starter: `<form id="f"><input name="who" aria-label="Name" value="Kiran"><button>Send</button></form>
<p id="out"></p>`, test: `return ck([["js:(() => { const e = new Event('submit', { bubbles: true, cancelable: true }); $('#f').dispatchEvent(e); return e.defaultPrevented; })()","Stop the sending with preventDefault().","preventDefault() se bhejna roko."],["js:$('#out').textContent.trim() === 'Thank you, Kiran'","out should say: Thank you, Kiran","out mein: Thank you, Kiran"]]);`, solution: `<form id="f"><input name="who" aria-label="Name" value="Kiran"><button>Send</button></form>
<p id="out"></p>
<script>
  f.onsubmit = (e) => {
    e.preventDefault();
    out.textContent = 'Thank you, ' + f.elements.who.value;
  };
</script>` } },
    { exercise: { task: { en: 'Picture viewer: a click on a small picture shows it in `big`.', hi: 'Picture viewer: chhoti picture par click use `big` mein dikhaye.' }, starter: `<img id="big" src="photos/sea.jpg" alt="Chosen photo" width="300"><br>
<img class="s" src="photos/sea.jpg" alt="Sea" width="80">
<img class="s" src="photos/city.jpg" alt="City" width="80">
<img class="s" src="photos/larch.jpg" alt="Trees" width="80">`, test: `return ck([["js:($$('.s')[1].click(), /city\\\\.jpg$/.test($('#big').src))","A click on the city should show the city.","City par click se city dikhe."],["js:($$('.s')[2].click(), /larch\\\\.jpg$/.test($('#big').src))","A click on the trees should show the trees.","Trees par click se trees dikhein."]]);`, solution: `<img id="big" src="photos/sea.jpg" alt="Chosen photo" width="300"><br>
<img class="s" src="photos/sea.jpg" alt="Sea" width="80">
<img class="s" src="photos/city.jpg" alt="City" width="80">
<img class="s" src="photos/larch.jpg" alt="Trees" width="80">
<script>
  document.querySelectorAll('.s').forEach((s) => { s.onclick = () => { big.src = s.src; }; });
</script>` } },
    { exercise: { task: { en: 'Next and back: `next` and `back` go through the list `words` and show the word in `w`. After the last comes the first again, before the first the last.', hi: 'Next aur back: `next` aur `back` list `words` mein chalein aur `w` mein shabd dikhayein. Aakhri ke baad pehla, pehle se pehle aakhri.' }, starter: `<button id="back">‹</button> <b id="w">sun</b> <button id="next">›</button>
<script>
  const words = ['sun', 'moon', 'star'];
  let i = 0;

</script>`, test: `return ck([["js:['next', 'next', 'next', 'back', 'back'].map((b) => { $('#' + b).click(); return $('#w').textContent.trim(); }).join() === 'moon,star,sun,star,moon'","next, next, next, back, back: moon, star, sun, star, moon","next, next, next, back, back: moon, star, sun, star, moon"]]);`, solution: `<button id="back">‹</button> <b id="w">sun</b> <button id="next">›</button>
<script>
  const words = ['sun', 'moon', 'star'];
  let i = 0;
  const go = (d) => { i = (i + d + words.length) % words.length; w.textContent = words[i]; };
  next.onclick = () => go(1);
  back.onclick = () => go(-1);
</script>` } },
    { exercise: { task: { en: 'A countdown of 3 seconds: `n` shows 3, 2, 1 and then `Go!`. Use `setInterval` with 1000 and stop it at the end.', hi: '3 second ka countdown: `n` 3, 2, 1 aur phir `Go!` dikhaye. 1000 wala `setInterval`, ant mein roko.' }, starter: '<b id="n">3</b>', test: 'return ck([["src:/setInterval\\\\([\\\\s\\\\S]*?,\\\\s*1000\\\\s*\\\\)/","Use setInterval(…, 1000).","setInterval(…, 1000) use karo."],["src:/clearInterval/","Stop it with clearInterval.","clearInterval se roko."],["src:/Go!/","At the end n shows Go!","Ant mein n Go! dikhaye."],"#n=3"]);', solution: `<b id="n">3</b>
<script>
  let left = 3;
  const clock = setInterval(() => {
    left--;
    if (left > 0) n.textContent = left;
    else { n.textContent = 'Go!'; clearInterval(clock); }
  }, 1000);
</script>` } },
    { exercise: { task: { en: 'Sort the list by the alphabet with a click on `sort`.', hi: '`sort` par click se list alphabet ke order mein.' }, starter: `<ul id="l"><li>Pear</li><li>Apple</li><li>Mango</li></ul>
<button id="sort">Sort</button>`, test: `return ck([["js:($('#sort').click(), $$('#l li').map((x) => x.textContent.trim()).join() === 'Apple,Mango,Pear')","After the click: Apple, Mango, Pear","Click ke baad: Apple, Mango, Pear"]]);`, solution: `<ul id="l"><li>Pear</li><li>Apple</li><li>Mango</li></ul>
<button id="sort">Sort</button>
<script>
  sort.onclick = () => {
    l.append(...[...l.children].sort((a, b) => a.textContent.localeCompare(b.textContent)));
  };
</script>` } },
    { exercise: { task: { en: 'Show the password: a click on `eye` changes the field `pw` between `password` and `text`.', hi: 'Password dikhao: `eye` par click field `pw` ko `password` aur `text` ke beech badle.' }, starter: '<input id="pw" type="password" value="mango" aria-label="Password"> <button id="eye" type="button">Show</button>', test: `return ck([["js:($('#eye').click(), $('#pw').type === 'text')","First click: visible","Pehla click: dikhe"],["js:($('#eye').click(), $('#pw').type === 'password')","Second click: hidden again","Doosra click: phir chhupa"]]);`, solution: `<input id="pw" type="password" value="mango" aria-label="Password"> <button id="eye" type="button">Show</button>
<script>
  eye.onclick = () => { pw.type = pw.type === 'password' ? 'text' : 'password'; };
</script>` } },
    { exercise: { task: { en: 'Tables by script: write the 5 times table from 1 to 10 as rows `5 × 1` | `5` … into the `tbody` `t`.', hi: 'Script se table: 5 ka pahada 1 se 10 tak rows mein, do cells `5 × 1` aur `5` …, `tbody` `t` mein.' }, starter: '<table><tbody id="t"></tbody></table>', test: `return ck([["js:$$('#t tr').length === 10 && $$('#t tr').every((r, i) => r.cells.length === 2 && r.cells[0].textContent.trim() === '5 × ' + (i + 1) && r.cells[1].textContent.trim() === String(5 * (i + 1)))","Ten rows: 5 × 1 and 5 … 5 × 10 and 50.","Das rows: 5 × 1 aur 5 … 5 × 10 aur 50."],["src:/\\u003cscript/","Use a script.","Script use karo."]]);`, solution: `<table><tbody id="t"></tbody></table>
<script>
  let html = '';
  for (let i = 1; i <= 10; i++) html += \`<tr><td>5 × \${i}</td><td>\${5 * i}</td></tr>\`;
  t.innerHTML = html;
</script>` } },
  ],
};
