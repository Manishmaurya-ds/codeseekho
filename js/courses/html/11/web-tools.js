export default {
  id: 'web-tools',
  title: { en: 'Site 9: small tools people use every day', hi: 'Site 9: roz kaam aane wale chhote tools' },
  blocks: [
    { en: 'A tool is a form with a script. Each of these is a small product that you can put online: calculator, to-do list, timer, password maker, unit converter.', hi: 'Tool ek form aur script hai. Inmein se har ek chhota product hai jo online daal sakte ho: calculator, to-do list, timer, password maker, unit converter.' },
    { title: { en: 'A to-do list that remembers', hi: 'Yaad rakhne wali to-do list' }, code: `<style>
  body { font-family: system-ui; max-width: 420px; margin: 20px auto; padding: 0 16px; }
  form { display: flex; gap: 8px; } input { flex: 1; padding: 12px; font: inherit; } button { padding: 12px; font: inherit; }
  li { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #ddd; } ul { padding: 0; }
  .done span { text-decoration: line-through; color: #999; }
</style>
<h1>To do</h1>
<form id="f"><input id="text" aria-label="New task" placeholder="New task" required><button>Add</button></form>
<ul id="list"></ul>
<script>
  let tasks = JSON.parse(localStorage.getItem('tasks') || '[{"text":"Water the plants","done":false}]');
  function show() {
    list.replaceChildren(...tasks.map((t, i) => {
      const li = document.createElement('li');
      li.className = t.done ? 'done' : '';
      const span = document.createElement('span');
      span.textContent = t.text;
      span.onclick = () => { t.done = !t.done; show(); };
      const x = document.createElement('button');
      x.textContent = '✕';
      x.setAttribute('aria-label', 'Delete ' + t.text);
      x.onclick = () => { tasks.splice(i, 1); show(); };
      li.append(span, x);
      return li;
    }));
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }
  f.onsubmit = (e) => { e.preventDefault(); tasks.push({ text: text.value, done: false }); text.value = ''; show(); };
  show();
</script>` },
    { how: { en: `1. \`tasks\` is the truth, the page is only its picture. After every change \`show()\` draws everything again.
2. A tap on the text switches \`done\`, ✕ takes the task out of the list.
3. \`localStorage\` keeps the list for the next visit.
4. The text goes in with \`textContent\`, so it is safe.`, hi: `1. \`tasks\` sach hai, page sirf uski tasveer. Har badlaav ke baad \`show()\` sab phir banata hai.
2. Text par tap \`done\` badalta hai, ✕ task hatata hai.
3. \`localStorage\` list agli visit ke liye rakhta hai.
4. Text \`textContent\` se jaata hai, isliye surakshit.` } },
    { exercise: { task: { en: 'A converter: finish the script so that `inch` always shows `cm` ÷ 2.54 with one decimal.', hi: 'Converter: script poora karo ki `inch` hamesha `cm` ÷ 2.54 ek decimal ke saath dikhaye.' }, starter: `<label>cm <input id="cm" type="number" value="100"></label>
<p><b id="inch">39.4</b> inches</p>
<script>

</script>`, test: `return ck([["js:($('#cm').value = '180', $('#cm').dispatchEvent(new Event('input', { bubbles: true })), $('#inch').textContent.trim() === '70.9')","180 cm are 70.9 inches.","180 cm 70.9 inch hain."]]);`, solution: `<label>cm <input id="cm" type="number" value="100"></label>
<p><b id="inch">39.4</b> inches</p>
<script>
  cm.oninput = () => { inch.textContent = (cm.value / 2.54).toFixed(1); };
</script>` } },
    { exercise: { task: { en: 'A counter with three buttons: `plus` adds 1, `minus` takes 1 away but never goes below 0, `zero` sets it to 0. The number stands in `n`.', hi: 'Teen buttons ka counter: `plus` 1 jode, `minus` 1 ghataye par 0 se neeche nahi, `zero` 0 kare. Number `n` mein.' }, starter: `<b id="n">0</b>
<button id="plus">+</button> <button id="minus">−</button> <button id="zero">0</button>
<script>
  let value = 0;

</script>`, test: `return ck([["js:($('#plus').click(), $('#plus').click(), $('#plus').click(), $('#minus').click(), $('#n').textContent.trim() === '2')","plus, plus, plus, minus should give 2.","plus, plus, plus, minus se 2."],["js:($('#minus').click(), $('#minus').click(), $('#minus').click(), $('#n').textContent.trim() === '0')","It must not go below 0.","0 se neeche na jaaye."],["js:($('#plus').click(), $('#zero').click(), $('#n').textContent.trim() === '0')","zero should set it to 0.","zero se 0 ho."]]);`, solution: `<b id="n">0</b>
<button id="plus">+</button> <button id="minus">−</button> <button id="zero">0</button>
<script>
  let value = 0;
  const show = () => { n.textContent = value; };
  plus.onclick = () => { value++; show(); };
  minus.onclick = () => { value = Math.max(0, value - 1); show(); };
  zero.onclick = () => { value = 0; show(); };
</script>` } },
    { exercise: { task: { en: 'Body mass index: write weight ÷ (height in metres)² with one decimal into `out` when `go` is clicked. Height comes in centimetres.', hi: 'BMI: `go` par click se weight ÷ (height metre mein)² ek decimal ke saath `out` mein. Height centimetre mein aati hai.' }, starter: `<label>kg <input id="kg" type="number" value="60"></label>
<label>cm <input id="tall" type="number" value="165"></label>
<button id="go">Calculate</button> <b id="out"></b>
<script>

</script>`, test: `return ck([["js:($('#go').click(), $('#out').textContent.trim() === '22.0')","60 kg and 165 cm give 22.0.","60 kg aur 165 cm se 22.0."]]);`, solution: `<label>kg <input id="kg" type="number" value="60"></label>
<label>cm <input id="tall" type="number" value="165"></label>
<button id="go">Calculate</button> <b id="out"></b>
<script>
  go.onclick = () => {
    const m = tall.value / 100;
    out.textContent = (kg.value / (m * m)).toFixed(1);
  };
</script>` } },
    { exercise: { task: { en: 'A password maker: a click on `make` writes 12 random characters from `signs` into `out`.', hi: 'Password maker: `make` par click `signs` se 12 random characters `out` mein likhe.' }, starter: `<button id="make">New password</button> <code id="out"></code>
<script>
  const signs = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!?#%';

</script>`, test: `return ck([["js:($('#make').click(), /^[A-Za-z2-9!?#%]{12}$/.test($('#out').textContent))","It should have 12 characters from signs.","signs se 12 characters hon."],["js:(() => { const a = $('#out').textContent; $('#make').click(); return a !== $('#out').textContent; })()","Every click should give a new one.","Har click naya de."]]);`, solution: `<button id="make">New password</button> <code id="out"></code>
<script>
  const signs = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!?#%';
  make.onclick = () => {
    const dice = crypto.getRandomValues(new Uint32Array(12));
    out.textContent = [...dice].map((d) => signs[d % signs.length]).join('');
  };
</script>` } },
    { exercise: { task: { en: 'Copy with one click: a click on `copy` puts the text of `code` into the clipboard (`navigator.clipboard.writeText`) and changes the button to `Copied`.', hi: 'Ek click mein copy: `copy` par click `code` ka text clipboard mein (`navigator.clipboard.writeText`) aur button `Copied`.' }, starter: `<code id="code">SAVE20</code> <button id="copy">Copy</button>
<script>

</script>`, test: `return ck([["js:(() => { let got = ''; const fake = { writeText: (t) => { got = t; return Promise.resolve(); } }; try { Object.defineProperty(navigator, 'clipboard', { value: fake, configurable: true }); } catch (e) { return false; } $('#copy').click(); return got === 'SAVE20' && $('#copy').textContent.trim() === 'Copied'; })()","After a click SAVE20 is copied and the button says Copied.","Click ke baad SAVE20 copy ho aur button Copied bole."]]);`, solution: `<code id="code">SAVE20</code> <button id="copy">Copy</button>
<script>
  copy.onclick = () => {
    navigator.clipboard.writeText(code.textContent);
    copy.textContent = 'Copied';
  };
</script>` } },
    { exercise: { task: { en: 'Hours and minutes: turn the number of minutes in `m` into the form `2 h 5 min` in `out`, on every input.', hi: 'Ghante aur minute: `m` ke minutes ko `2 h 5 min` roop mein `out` mein likho, har input par.' }, starter: `<input id="m" type="number" value="60" aria-label="Minutes">
<p id="out">1 h 0 min</p>
<script>

</script>`, test: `return ck([["js:($('#m').value = '125', $('#m').dispatchEvent(new Event('input', { bubbles: true })), $('#out').textContent.trim() === '2 h 5 min')","125 minutes are 2 h 5 min.","125 minute 2 h 5 min hain."]]);`, solution: `<input id="m" type="number" value="60" aria-label="Minutes">
<p id="out">1 h 0 min</p>
<script>
  m.oninput = () => { out.textContent = \`\${Math.floor(m.value / 60)} h \${m.value % 60} min\`; };
</script>` } },
    { exercise: { task: { en: `Search a list: \`q\` hides all \`li\` that don't contain the typed text (big and small letters are equal).`, hi: 'List mein search: `q` woh saare `li` chhupaye jinme likha text nahi (bade-chhote akshar barabar).' }, starter: `<input id="q" aria-label="Search">
<ul><li>Delhi</li><li>Dehradun</li><li>Mumbai</li></ul>
<script>

</script>`, test: `return ck([["js:($('#q').value = 'de', $('#q').dispatchEvent(new Event('input', { bubbles: true })), $$('li').filter((l) => l.offsetParent).map((l) => l.textContent).join() === 'Delhi,Dehradun')","de should leave Delhi and Dehradun.","de se Delhi aur Dehradun rahein."],["js:($('#q').value = '', $('#q').dispatchEvent(new Event('input', { bubbles: true })), $$('li').filter((l) => l.offsetParent).length === 3)","An empty search shows all.","Khaali search sab dikhaye."]]);`, solution: `<input id="q" aria-label="Search">
<ul><li>Delhi</li><li>Dehradun</li><li>Mumbai</li></ul>
<script>
  q.oninput = () => {
    document.querySelectorAll('li').forEach((li) => {
      li.hidden = !li.textContent.toLowerCase().includes(q.value.toLowerCase());
    });
  };
</script>` } },
  ],
};
