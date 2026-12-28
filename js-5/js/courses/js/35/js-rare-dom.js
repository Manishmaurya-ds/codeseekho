export default {
  id: 'js-rare-dom',
  title: { en: 'The page: commands hardly anybody uses', hi: 'Page: commands jo shayad hi koi use kare' },
  blocks: [
    { en: 'Two old collections (`getElementsByClassName`, `getElementsByTagName`) are *live*: they change by themselves when the page changes. A loop that removes elements from a live list jumps over every second one. `querySelectorAll` is a picture of one moment.', hi: 'Do purane collections (`getElementsByClassName`, `getElementsByTagName`) *live* hain: page badle toh khud badalte hain. Live list se hatane wala loop har doosra chhod deta hai. `querySelectorAll` ek pal ki tasveer hai.' },
    { exercise: { task: { en: 'Live or not: get all `.tea` with `getElementsByClassName` **and** with `querySelectorAll`, then add another `<li class="tea">` to the list. Write both lengths into `#out`: `3 / 2`.', hi: 'Live ya nahi: saare `.tea` `getElementsByClassName` **aur** `querySelectorAll` se lo, phir list mein ek aur `<li class="tea">`. Dono lengths `#out` mein: `3 / 2`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui, sans-serif; padding: 16px; color: #20302a; } #list { padding: 0; list-style: none; display: flex; gap: 8px; flex-wrap: wrap; } #list li { padding: 5px 13px; border-radius: 999px; background: #e3efe4; } input, select, button { font: inherit; padding: 6px 10px; } #long { background: #f5e6d3; padding: 6px; border-radius: 8px; margin-top: 10px; }
}
</style>
<ul id="list"><li class="tea">Assam</li><li class="tea">Darjeeling</li><li>Water</li></ul>
<p id="out">out</p><template id="tpl"><li class="tea"><b>new</b></li></template>
<form id="f"><input id="name" name="name" value="green tea" required maxlength="20"><select id="kinds" name="kinds" multiple size="3"><option selected>hot</option><option>iced</option><option selected>sweet</option></select><button>Send</button></form>
<div id="long" style="width:120px;overflow:hidden;white-space:nowrap">A very long line that does not fit into its small box</div>`, starter: '', solution: `const live = document.getElementsByClassName('tea');
const fixed = document.querySelectorAll('.tea');
const li = document.createElement('li');
li.className = 'tea';
document.querySelector('#list').append(li);
document.querySelector('#out').textContent =
  \`\${live.length} / \${fixed.length}\`;`, test: 'return jsx({"do":[["see","#out"]]},["\\"3 / 2\\""]);' } },
    { exercise: { task: { en: 'Remove **all** `.tea` with a live collection: a `for` loop upwards would forget some. Go backwards or loop as long as one is left.', hi: 'Live collection se **saare** `.tea` hatao: seedha `for` loop kuch bhool jaata. Ulta chalo ya jab tak ek bacha ho.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui, sans-serif; padding: 16px; color: #20302a; } #list { padding: 0; list-style: none; display: flex; gap: 8px; flex-wrap: wrap; } #list li { padding: 5px 13px; border-radius: 999px; background: #e3efe4; } input, select, button { font: inherit; padding: 6px 10px; } #long { background: #f5e6d3; padding: 6px; border-radius: 8px; margin-top: 10px; }
}
</style>
<ul id="list"><li class="tea">Assam</li><li class="tea">Darjeeling</li><li>Water</li></ul>
<p id="out">out</p><template id="tpl"><li class="tea"><b>new</b></li></template>
<form id="f"><input id="name" name="name" value="green tea" required maxlength="20"><select id="kinds" name="kinds" multiple size="3"><option selected>hot</option><option>iced</option><option selected>sweet</option></select><button>Send</button></form>
<div id="long" style="width:120px;overflow:hidden;white-space:nowrap">A very long line that does not fit into its small box</div>`, starter: '', solution: `const live = document.getElementsByClassName('tea');
while (live.length) live[0].remove();`, test: `return jsx({"do":[["x","[document.querySelectorAll('.tea').length, document.querySelectorAll('#list li').length]"]],"src":[["/getElementsByClassName|getElementsByTagName/","Use a live collection","Live collection use karo"]]},["[0, 1]"]);` } },
    { exercise: { task: { en: 'Take the content of the `<template>` twice into the list with `document.importNode(template.content, true)`.', hi: '`<template>` ka content do baar list mein: `document.importNode(template.content, true)`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui, sans-serif; padding: 16px; color: #20302a; } #list { padding: 0; list-style: none; display: flex; gap: 8px; flex-wrap: wrap; } #list li { padding: 5px 13px; border-radius: 999px; background: #e3efe4; } input, select, button { font: inherit; padding: 6px 10px; } #long { background: #f5e6d3; padding: 6px; border-radius: 8px; margin-top: 10px; }
}
</style>
<ul id="list"><li class="tea">Assam</li><li class="tea">Darjeeling</li><li>Water</li></ul>
<p id="out">out</p><template id="tpl"><li class="tea"><b>new</b></li></template>
<form id="f"><input id="name" name="name" value="green tea" required maxlength="20"><select id="kinds" name="kinds" multiple size="3"><option selected>hot</option><option>iced</option><option selected>sweet</option></select><button>Send</button></form>
<div id="long" style="width:120px;overflow:hidden;white-space:nowrap">A very long line that does not fit into its small box</div>`, starter: '', solution: `const list = document.querySelector('#list');
const tpl = document.querySelector('#tpl');
for (let i = 0; i < 2; i++)
  list.append(document.importNode(tpl.content, true));`, test: `return jsx({"do":[["x","[...document.querySelectorAll('#list li')].map((li) => li.textContent)"]]},["[\\"Assam\\", \\"Darjeeling\\", \\"Water\\", \\"new\\", \\"new\\"]"]);` } },
    { exercise: { task: { en: '`insertAdjacentElement` and `insertAdjacentText`: put a `<hr>` directly behind `#out`, and the text `Result: ` inside of `#out` at the beginning.', hi: '`insertAdjacentElement`, `insertAdjacentText`: `#out` ke theek peeche `<hr>`, aur `#out` ke andar shuru mein text `Result: `.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui, sans-serif; padding: 16px; color: #20302a; } #list { padding: 0; list-style: none; display: flex; gap: 8px; flex-wrap: wrap; } #list li { padding: 5px 13px; border-radius: 999px; background: #e3efe4; } input, select, button { font: inherit; padding: 6px 10px; } #long { background: #f5e6d3; padding: 6px; border-radius: 8px; margin-top: 10px; }
}
</style>
<ul id="list"><li class="tea">Assam</li><li class="tea">Darjeeling</li><li>Water</li></ul>
<p id="out">out</p><template id="tpl"><li class="tea"><b>new</b></li></template>
<form id="f"><input id="name" name="name" value="green tea" required maxlength="20"><select id="kinds" name="kinds" multiple size="3"><option selected>hot</option><option>iced</option><option selected>sweet</option></select><button>Send</button></form>
<div id="long" style="width:120px;overflow:hidden;white-space:nowrap">A very long line that does not fit into its small box</div>`, starter: '', solution: `const out = document.querySelector('#out');
out.insertAdjacentElement('afterend', document.createElement('hr'));
out.insertAdjacentText('afterbegin', 'Result: ');`, test: `return jsx({"do":[["x","[see('#out'), document.querySelector('#out').nextElementSibling.tagName]"]]},["[\\"Result: out\\", \\"HR\\"]"]);` } },
    { exercise: { task: { en: 'Is the text in `#long` cut off? Compare `scrollWidth` with `clientWidth` and write `cut` or `fits` into `#out`.', hi: 'Kya `#long` ka text kata hai? `scrollWidth` aur `clientWidth` compare, `#out` mein `cut` ya `fits`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui, sans-serif; padding: 16px; color: #20302a; } #list { padding: 0; list-style: none; display: flex; gap: 8px; flex-wrap: wrap; } #list li { padding: 5px 13px; border-radius: 999px; background: #e3efe4; } input, select, button { font: inherit; padding: 6px 10px; } #long { background: #f5e6d3; padding: 6px; border-radius: 8px; margin-top: 10px; }
}
</style>
<ul id="list"><li class="tea">Assam</li><li class="tea">Darjeeling</li><li>Water</li></ul>
<p id="out">out</p><template id="tpl"><li class="tea"><b>new</b></li></template>
<form id="f"><input id="name" name="name" value="green tea" required maxlength="20"><select id="kinds" name="kinds" multiple size="3"><option selected>hot</option><option>iced</option><option selected>sweet</option></select><button>Send</button></form>
<div id="long" style="width:120px;overflow:hidden;white-space:nowrap">A very long line that does not fit into its small box</div>`, starter: '', solution: `const box = document.querySelector('#long');
document.querySelector('#out').textContent =
  box.scrollWidth > box.clientWidth ? 'cut' : 'fits';`, test: 'return jsx({"do":[["see","#out"]]},["\\"cut\\""]);' } },
    { exercise: { task: { en: '`innerText` gives what one sees, `textContent` everything. Hide the second `li` (`hidden`) and write the number of lines or words that `innerText` of the list still shows into `#out`: names only, joined with `, `.', hi: '`innerText` jo dikhta hai woh, `textContent` sab. Doosra `li` chhupao (`hidden`), aur list ka `innerText` jo naam dikhaye unhe `, ` se jodkar `#out` mein.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui, sans-serif; padding: 16px; color: #20302a; } #list { padding: 0; list-style: none; display: flex; gap: 8px; flex-wrap: wrap; } #list li { padding: 5px 13px; border-radius: 999px; background: #e3efe4; } input, select, button { font: inherit; padding: 6px 10px; } #long { background: #f5e6d3; padding: 6px; border-radius: 8px; margin-top: 10px; }
}
</style>
<ul id="list"><li class="tea">Assam</li><li class="tea">Darjeeling</li><li>Water</li></ul>
<p id="out">out</p><template id="tpl"><li class="tea"><b>new</b></li></template>
<form id="f"><input id="name" name="name" value="green tea" required maxlength="20"><select id="kinds" name="kinds" multiple size="3"><option selected>hot</option><option>iced</option><option selected>sweet</option></select><button>Send</button></form>
<div id="long" style="width:120px;overflow:hidden;white-space:nowrap">A very long line that does not fit into its small box</div>`, starter: '', solution: `document.querySelectorAll('#list li')[1].style.display = 'none';
document.querySelector('#out').textContent = document
  .querySelector('#list')
  .innerText.split(/\\s+/)
  .filter(Boolean)
  .join(', ');`, test: 'return jsx({"do":[["see","#out"]],"src":[["/innerText/","Use `innerText`","`innerText` use karo"]]},["\\"Assam, Water\\""]);' } },
    { exercise: { task: { en: '`stopImmediatePropagation`: two listeners stand on the button. The first one stops the second one if the name field is empty. Write `first` or `second` into `#out`; prevent sending.', hi: '`stopImmediatePropagation`: button par do listeners. Name field khaali ho toh pehla doosre ko roke. `#out` mein `first` ya `second`; bhejna roko.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui, sans-serif; padding: 16px; color: #20302a; } #list { padding: 0; list-style: none; display: flex; gap: 8px; flex-wrap: wrap; } #list li { padding: 5px 13px; border-radius: 999px; background: #e3efe4; } input, select, button { font: inherit; padding: 6px 10px; } #long { background: #f5e6d3; padding: 6px; border-radius: 8px; margin-top: 10px; }
}
</style>
<ul id="list"><li class="tea">Assam</li><li class="tea">Darjeeling</li><li>Water</li></ul>
<p id="out">out</p><template id="tpl"><li class="tea"><b>new</b></li></template>
<form id="f"><input id="name" name="name" value="green tea" required maxlength="20"><select id="kinds" name="kinds" multiple size="3"><option selected>hot</option><option>iced</option><option selected>sweet</option></select><button>Send</button></form>
<div id="long" style="width:120px;overflow:hidden;white-space:nowrap">A very long line that does not fit into its small box</div>`, starter: '', solution: `const button = document.querySelector('#f button');
const out = document.querySelector('#out');
button.addEventListener('click', (e) => {
  e.preventDefault();
  out.textContent = 'first';
  if (!document.querySelector('#name').value) e.stopImmediatePropagation();
});
button.addEventListener('click', () => {
  out.textContent = 'second';
});`, test: 'return jsx({"do":[["click","#f button"],["see","#out"],["input","#name",""],["click","#f button"],["see","#out"]]},["\\"second\\"","\\"first\\""]);' } },
    { exercise: { task: { en: '`beforeinput`: no digits may get into the name field; whoever tries sees `No digits, please` in `#out`. (`event.data` is the new text, `preventDefault()` keeps it out.)', hi: '`beforeinput`: name field mein digits nahi aa sakte; koshish par `#out` mein `No digits, please`. (`event.data` naya text, `preventDefault()` rokta hai.)' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui, sans-serif; padding: 16px; color: #20302a; } #list { padding: 0; list-style: none; display: flex; gap: 8px; flex-wrap: wrap; } #list li { padding: 5px 13px; border-radius: 999px; background: #e3efe4; } input, select, button { font: inherit; padding: 6px 10px; } #long { background: #f5e6d3; padding: 6px; border-radius: 8px; margin-top: 10px; }
}
</style>
<ul id="list"><li class="tea">Assam</li><li class="tea">Darjeeling</li><li>Water</li></ul>
<p id="out">out</p><template id="tpl"><li class="tea"><b>new</b></li></template>
<form id="f"><input id="name" name="name" value="green tea" required maxlength="20"><select id="kinds" name="kinds" multiple size="3"><option selected>hot</option><option>iced</option><option selected>sweet</option></select><button>Send</button></form>
<div id="long" style="width:120px;overflow:hidden;white-space:nowrap">A very long line that does not fit into its small box</div>`, starter: '', solution: `document.querySelector('#name').addEventListener('beforeinput', (e) => {
  if (!/\\d/.test(e.data ?? '')) return;
  e.preventDefault();
  document.querySelector('#out').textContent = 'No digits, please';
});`, test: `return jsx({"do":[["x","(() => { const n = document.querySelector('#name'); const go = (data) => n.dispatchEvent(new InputEvent('beforeinput', { data, bubbles: true, cancelable: true })); const a = go('a'); const text = see('#out'); return [a, text, go('5'), see('#out')]; })()"]]},["[true, \\"out\\", false, \\"No digits, please\\"]"]);` } },
    { exercise: { task: { en: '`selectedOptions`: write all chosen kinds into `#out`, joined with ` + `.', hi: '`selectedOptions`: saare chune kinds `#out` mein, ` + ` se jude.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui, sans-serif; padding: 16px; color: #20302a; } #list { padding: 0; list-style: none; display: flex; gap: 8px; flex-wrap: wrap; } #list li { padding: 5px 13px; border-radius: 999px; background: #e3efe4; } input, select, button { font: inherit; padding: 6px 10px; } #long { background: #f5e6d3; padding: 6px; border-radius: 8px; margin-top: 10px; }
}
</style>
<ul id="list"><li class="tea">Assam</li><li class="tea">Darjeeling</li><li>Water</li></ul>
<p id="out">out</p><template id="tpl"><li class="tea"><b>new</b></li></template>
<form id="f"><input id="name" name="name" value="green tea" required maxlength="20"><select id="kinds" name="kinds" multiple size="3"><option selected>hot</option><option>iced</option><option selected>sweet</option></select><button>Send</button></form>
<div id="long" style="width:120px;overflow:hidden;white-space:nowrap">A very long line that does not fit into its small box</div>`, starter: '', solution: `const chosen = [...document.querySelector('#kinds').selectedOptions].map(
  (o) => o.textContent,
);
document.querySelector('#out').textContent = chosen.join(' + ');`, test: 'return jsx({"do":[["see","#out"]]},["\\"hot + sweet\\""]);' } },
    { exercise: { task: { en: '`setSelectionRange`: mark only the word `tea` in the name field, wherever it stands.', hi: '`setSelectionRange`: name field mein sirf word `tea` select, kahin bhi ho.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui, sans-serif; padding: 16px; color: #20302a; } #list { padding: 0; list-style: none; display: flex; gap: 8px; flex-wrap: wrap; } #list li { padding: 5px 13px; border-radius: 999px; background: #e3efe4; } input, select, button { font: inherit; padding: 6px 10px; } #long { background: #f5e6d3; padding: 6px; border-radius: 8px; margin-top: 10px; }
}
</style>
<ul id="list"><li class="tea">Assam</li><li class="tea">Darjeeling</li><li>Water</li></ul>
<p id="out">out</p><template id="tpl"><li class="tea"><b>new</b></li></template>
<form id="f"><input id="name" name="name" value="green tea" required maxlength="20"><select id="kinds" name="kinds" multiple size="3"><option selected>hot</option><option>iced</option><option selected>sweet</option></select><button>Send</button></form>
<div id="long" style="width:120px;overflow:hidden;white-space:nowrap">A very long line that does not fit into its small box</div>`, starter: '', solution: `const name = document.querySelector('#name');
const at = name.value.indexOf('tea');
name.focus();
name.setSelectionRange(at, at + 3);`, test: `return jsx({"do":[["x","(() => { const n = document.querySelector('#name'); return n.value.slice(n.selectionStart, n.selectionEnd); })()"]]},["\\"tea\\""]);` } },
    { exercise: { task: { en: '`requestSubmit`: `submit()` skips the check and the event, `requestSubmit()` does not. Write a function `trySend()` that empties the name field and calls it; the `submit` listener writes `sent` (and prevents loading), the `invalid` listener writes the `validationMessage` length > 0 as `refused`.', hi: '`requestSubmit`: `submit()` check aur event chhod deta hai, `requestSubmit()` nahi. Function `trySend()` jo name field khaali karke ise bulaye; `submit` listener `sent` likhe (loading roke), `invalid` listener `refused` (jab `validationMessage` ho).' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui, sans-serif; padding: 16px; color: #20302a; } #list { padding: 0; list-style: none; display: flex; gap: 8px; flex-wrap: wrap; } #list li { padding: 5px 13px; border-radius: 999px; background: #e3efe4; } input, select, button { font: inherit; padding: 6px 10px; } #long { background: #f5e6d3; padding: 6px; border-radius: 8px; margin-top: 10px; }
}
</style>
<ul id="list"><li class="tea">Assam</li><li class="tea">Darjeeling</li><li>Water</li></ul>
<p id="out">out</p><template id="tpl"><li class="tea"><b>new</b></li></template>
<form id="f"><input id="name" name="name" value="green tea" required maxlength="20"><select id="kinds" name="kinds" multiple size="3"><option selected>hot</option><option>iced</option><option selected>sweet</option></select><button>Send</button></form>
<div id="long" style="width:120px;overflow:hidden;white-space:nowrap">A very long line that does not fit into its small box</div>`, starter: '', solution: `const form = document.querySelector('#f');
const name = document.querySelector('#name');
const out = document.querySelector('#out');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  out.textContent = 'sent';
});
name.addEventListener('invalid', (e) => {
  e.preventDefault();
  if (name.validationMessage) out.textContent = 'refused';
});
function trySend() {
  name.value = '';
  form.requestSubmit();
}`, test: `return jsx({"do":[["x","(() => { document.querySelector('#f').requestSubmit(); const a = see('#out'); trySend(); return [a, see('#out')]; })()"]]},["[\\"sent\\", \\"refused\\"]"]);` } },
    { exercise: { task: { en: '`new Request` and `new Headers`: build (do not send) a POST request to `/api/tea` with JSON `{ "cups": 2 }` and the header `X-Shop: 7`; write `POST /api/tea 7` into `#out` by reading it from the request.', hi: '`new Request`, `new Headers`: `/api/tea` ka POST request banao (bhejo mat), JSON `{ "cups": 2 }`, header `X-Shop: 7`; `POST /api/tea 7` request se padhkar `#out` mein.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui, sans-serif; padding: 16px; color: #20302a; } #list { padding: 0; list-style: none; display: flex; gap: 8px; flex-wrap: wrap; } #list li { padding: 5px 13px; border-radius: 999px; background: #e3efe4; } input, select, button { font: inherit; padding: 6px 10px; } #long { background: #f5e6d3; padding: 6px; border-radius: 8px; margin-top: 10px; }
}
</style>
<ul id="list"><li class="tea">Assam</li><li class="tea">Darjeeling</li><li>Water</li></ul>
<p id="out">out</p><template id="tpl"><li class="tea"><b>new</b></li></template>
<form id="f"><input id="name" name="name" value="green tea" required maxlength="20"><select id="kinds" name="kinds" multiple size="3"><option selected>hot</option><option>iced</option><option selected>sweet</option></select><button>Send</button></form>
<div id="long" style="width:120px;overflow:hidden;white-space:nowrap">A very long line that does not fit into its small box</div>`, starter: '', solution: `const headers = new Headers({ 'Content-Type': 'application/json' });
headers.set('X-Shop', '7');
const request = new Request('https://shop.example/api/tea', {
  method: 'POST',
  headers,
  body: JSON.stringify({ cups: 2 }),
});
document.querySelector('#out').textContent =
  \`\${request.method} \${new URL(request.url).pathname} \${request.headers.get('X-Shop')}\`;`, test: 'return jsx({"do":[["see","#out"]]},["\\"POST /api/tea 7\\""]);' } },
    { exercise: { task: { en: `\`FileReader\`: the old way to read a file. Read \`new Blob(['tea'])\` as a data URL and write it into \`#out\`. (Today: \`await blob.text()\`.)`, hi: `\`FileReader\`: file padhne ka purana tareeka. \`new Blob(['tea'])\` ko data URL mein padhkar \`#out\` mein. (Aaj: \`await blob.text()\`.)` }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui, sans-serif; padding: 16px; color: #20302a; } #list { padding: 0; list-style: none; display: flex; gap: 8px; flex-wrap: wrap; } #list li { padding: 5px 13px; border-radius: 999px; background: #e3efe4; } input, select, button { font: inherit; padding: 6px 10px; } #long { background: #f5e6d3; padding: 6px; border-radius: 8px; margin-top: 10px; }
}
</style>
<ul id="list"><li class="tea">Assam</li><li class="tea">Darjeeling</li><li>Water</li></ul>
<p id="out">out</p><template id="tpl"><li class="tea"><b>new</b></li></template>
<form id="f"><input id="name" name="name" value="green tea" required maxlength="20"><select id="kinds" name="kinds" multiple size="3"><option selected>hot</option><option>iced</option><option selected>sweet</option></select><button>Send</button></form>
<div id="long" style="width:120px;overflow:hidden;white-space:nowrap">A very long line that does not fit into its small box</div>`, starter: '', solution: `const reader = new FileReader();
reader.addEventListener('load', () => {
  document.querySelector('#out').textContent = reader.result;
});
reader.readAsDataURL(new Blob(['tea'], { type: 'text/plain' }));`, test: 'return jsx({"do":[["wait","120"],["see","#out"]]},["\\"data:text/plain;base64,dGVh\\""]);' } },
    { exercise: { task: { en: '`cancelAnimationFrame`: start a counter that adds 1 with every picture and shows it in `#out`; a click on the button stops it for good.', hi: '`cancelAnimationFrame`: counter shuru jo har tasveer par 1 jode aur `#out` mein dikhaye; button click hamesha ke liye roke.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui, sans-serif; padding: 16px; color: #20302a; } #list { padding: 0; list-style: none; display: flex; gap: 8px; flex-wrap: wrap; } #list li { padding: 5px 13px; border-radius: 999px; background: #e3efe4; } input, select, button { font: inherit; padding: 6px 10px; } #long { background: #f5e6d3; padding: 6px; border-radius: 8px; margin-top: 10px; }
}
</style>
<ul id="list"><li class="tea">Assam</li><li class="tea">Darjeeling</li><li>Water</li></ul>
<p id="out">out</p><template id="tpl"><li class="tea"><b>new</b></li></template>
<form id="f"><input id="name" name="name" value="green tea" required maxlength="20"><select id="kinds" name="kinds" multiple size="3"><option selected>hot</option><option>iced</option><option selected>sweet</option></select><button>Send</button></form>
<div id="long" style="width:120px;overflow:hidden;white-space:nowrap">A very long line that does not fit into its small box</div>`, starter: '', solution: `let n = 0;
let id;
function step() {
  n++;
  document.querySelector('#out').textContent = n;
  id = requestAnimationFrame(step);
}
id = requestAnimationFrame(step);
document.querySelector('#f button').addEventListener('click', (e) => {
  e.preventDefault();
  cancelAnimationFrame(id);
});`, test: `return jsx({"do":[["wait","80"],["click","#f button"],["x","(async () => { const a = see('#out'); await new Promise((r) => setTimeout(r, 90)); return [Number(a) > 0, a === see('#out')]; })()"]]},["[true, true]"]);` } },
    { exercise: { task: { en: '`getAnimations`: start two animations of `#out` with `animate` (opacity, 5000 ms), then stop all at once by going through `document.getAnimations()` and `cancel()`. Write how many there were into `#long`.', hi: '`getAnimations`: `#out` ki do animations `animate` se (opacity, 5000 ms), phir `document.getAnimations()` se sab ek saath `cancel()`. Kitni thi, `#long` mein likho.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui, sans-serif; padding: 16px; color: #20302a; } #list { padding: 0; list-style: none; display: flex; gap: 8px; flex-wrap: wrap; } #list li { padding: 5px 13px; border-radius: 999px; background: #e3efe4; } input, select, button { font: inherit; padding: 6px 10px; } #long { background: #f5e6d3; padding: 6px; border-radius: 8px; margin-top: 10px; }
}
</style>
<ul id="list"><li class="tea">Assam</li><li class="tea">Darjeeling</li><li>Water</li></ul>
<p id="out">out</p><template id="tpl"><li class="tea"><b>new</b></li></template>
<form id="f"><input id="name" name="name" value="green tea" required maxlength="20"><select id="kinds" name="kinds" multiple size="3"><option selected>hot</option><option>iced</option><option selected>sweet</option></select><button>Send</button></form>
<div id="long" style="width:120px;overflow:hidden;white-space:nowrap">A very long line that does not fit into its small box</div>`, starter: '', solution: `const out = document.querySelector('#out');
out.animate([{ opacity: 0 }, { opacity: 1 }], 5000);
out.animate([{ color: 'red' }, { color: 'blue' }], 5000);
const all = document.getAnimations();
for (const a of all) a.cancel();
document.querySelector('#long').textContent = all.length;`, test: `return jsx({"do":[["x","[see('#long'), document.getAnimations().length]"]]},["[\\"2\\", 0]"]);` } },
    { en: `Four more, without a task:

| Command | What for |
|---|---|
| \`moveBefore(node, before)\` | moves an element without restarting its video, focus or animation |
| \`element.setHTML(text)\` | puts in foreign HTML and removes everything dangerous |
| \`input.showPicker()\` | opens the calendar or colour chooser by a click |
| \`addEventListener('touchmove', f, { passive: true })\` | promises not to call \`preventDefault\`: scrolling stays smooth |
| \`compositionstart\` / \`compositionend\` | somebody is writing Hindi, Chinese or Japanese with a keyboard that needs several keys per sign |
| \`element.shadowRoot\` | the closed area of an element, if it is open for others |
| \`pagehide\` | the last chance to save before the page disappears (better than \`unload\`) |`, hi: `Kuch aur, bina task:

| Command | Kis liye |
|---|---|
| \`moveBefore(node, before)\` | element hilao bina video, focus, animation restart kiye |
| \`element.setHTML(text)\` | paraya HTML daalo, khatarnaak sab hat jaaye |
| \`input.showPicker()\` | click se calendar ya colour chooser khole |
| \`addEventListener('touchmove', f, { passive: true })\` | vaada ki \`preventDefault\` nahi: scroll smooth |
| \`compositionstart\` / \`compositionend\` | koi Hindi, Chinese, Japanese aise keyboard se likh raha jisme ek sign ke kai keys |
| \`element.shadowRoot\` | element ka band area, agar doosron ke liye khula |
| \`pagehide\` | page jaane se pehle save ka aakhri mauka (\`unload\` se behtar) |` },
  ],
};
