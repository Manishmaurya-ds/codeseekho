export default {
  id: 'js-dom-text',
  title: { en: 'Change text and HTML', hi: 'Text aur HTML badlo' },
  blocks: [
    { en: `- \`element.textContent = 'New'\`: writes text. **The normal choice.** Tags in it are shown as text, so nothing dangerous can happen.
- \`element.innerHTML = '<b>New</b>'\`: the text is read as HTML. Practical for templates, but **never with text from people**: \`<img src=x onerror=…>\` would run as program (**XSS**, the most common attack on websites).
- \`input.value\`: what stands in a field.
- \`element.append(…)\`: adds something behind the content.
- \`innerText\` is like \`textContent\`, but only what is visible.`, hi: `- \`element.textContent = 'New'\`: text likhta hai. **Normal pasand.** Tags text ki tarah dikhte hain, khatra nahi.
- \`element.innerHTML = '<b>New</b>'\`: text HTML ki tarah padha jaata hai. Templates ke liye achha, par **logon ke text ke saath kabhi nahi**: \`<img src=x onerror=…>\` program ban kar chalega (**XSS**, websites par sabse aam hamla).
- \`input.value\`: field mein kya likha hai.
- \`element.append(…)\`: content ke peeche jodta hai.
- \`innerText\` \`textContent\` jaisa, par sirf jo dikhta hai.` },
    { title: { en: 'Safe and unsafe', hi: 'Safe aur unsafe' }, code: `const about = document.querySelector('#about');
about.textContent = 'I like <b>tea</b>';
console.log(about.children.length);

about.innerHTML = 'I like <b>tea</b>';
console.log(about.children.length, about.textContent);

const count = document.querySelector('#count');
count.textContent = Number(count.textContent) + 1;
console.log(document.querySelector('#field').value);`, html: `<style data-cs>
@layer base {
  .card { max-width: 320px; padding: 20px; border-radius: 14px; background: #10243e; color: #eaf2ff; }
  .card b { color: #7fd1ff; }
  input { margin-top: 12px; padding: 8px 12px; font: inherit; }
}
</style>
<article class="card"><h2 id="name">Name</h2><p id="about">…</p><p>Visitors: <b id="count">0</b></p></article>
<input id="field" value="Pune">` },
    { exercise: { task: { en: 'Write `Asha Rao` into `#name` and `Web developer from Pune` into `#about`.', hi: '`#name` mein `Asha Rao` aur `#about` mein `Web developer from Pune` likho.' }, html: `<style data-cs>
@layer base {
  .card { max-width: 320px; padding: 20px; border-radius: 14px; background: #10243e; color: #eaf2ff; }
  .card b { color: #7fd1ff; }
  input { margin-top: 12px; padding: 8px 12px; font: inherit; }
}
</style>
<article class="card"><h2 id="name">Name</h2><p id="about">…</p><p>Visitors: <b id="count">0</b></p></article>
<input id="field" value="Pune">`, starter: '', solution: `document.querySelector('#name').textContent = 'Asha Rao';
document.querySelector('#about').textContent = 'Web developer from Pune';`, test: 'return jsx({"do":[["see","#name"],["see","#about"]]},["\\"Asha Rao\\"","\\"Web developer from Pune\\""]);' } },
    { exercise: { task: { en: 'Raise the number in `#count` by 5. Whatever stands there, it must be calculated, not joined.', hi: '`#count` ka number 5 badhao. Jo bhi ho, hisaab ho, chipakna nahi.' }, html: `<style data-cs>
@layer base {
  .card { max-width: 320px; padding: 20px; border-radius: 14px; background: #10243e; color: #eaf2ff; }
  .card b { color: #7fd1ff; }
  input { margin-top: 12px; padding: 8px 12px; font: inherit; }
}
</style>
<article class="card"><h2 id="name">Name</h2><p id="about">…</p><p>Visitors: <b id="count">0</b></p></article>
<input id="field" value="Pune">`, starter: '', solution: `const count = document.querySelector('#count');
count.textContent = Number(count.textContent) + 5;`, test: 'return jsx({"do":[["see","#count"]]},["\\"5\\""]);' } },
    { exercise: { task: { en: 'Write `Good <b>morning</b>` into `#about` so that "morning" is really bold.', hi: '`#about` mein `Good <b>morning</b>` aise likho ki "morning" sach mein bold ho.' }, html: `<style data-cs>
@layer base {
  .card { max-width: 320px; padding: 20px; border-radius: 14px; background: #10243e; color: #eaf2ff; }
  .card b { color: #7fd1ff; }
  input { margin-top: 12px; padding: 8px 12px; font: inherit; }
}
</style>
<article class="card"><h2 id="name">Name</h2><p id="about">…</p><p>Visitors: <b id="count">0</b></p></article>
<input id="field" value="Pune">`, starter: '', solution: `document.querySelector('#about').innerHTML = 'Good <b>morning</b>';`, test: `return jsx({"do":[["x","document.querySelector('#about b').textContent"],["see","#about"]]},["\\"morning\\"","\\"Good morning\\""]);` } },
    { exercise: { task: { en: 'Write `showComment(text)`: puts the text of a visitor into `#about`, safely: `<b>` must be shown as signs.', hi: '`showComment(text)` likho: visitor ka text `#about` mein, safe: `<b>` signs ki tarah dikhe.' }, html: `<style data-cs>
@layer base {
  .card { max-width: 320px; padding: 20px; border-radius: 14px; background: #10243e; color: #eaf2ff; }
  .card b { color: #7fd1ff; }
  input { margin-top: 12px; padding: 8px 12px; font: inherit; }
}
</style>
<article class="card"><h2 id="name">Name</h2><p id="about">…</p><p>Visitors: <b id="count">0</b></p></article>
<input id="field" value="Pune">`, starter: '', solution: `function showComment(text) {
  document.querySelector('#about').textContent = text;
}`, test: `return jsx({"do":[["x","(() => { showComment('<b>hi</b>'); const a = document.querySelector('#about'); return [a.children.length, a.textContent]; })()"]],"src":[["!/innerHTML/","innerHTML is dangerous here","Yahan innerHTML khatarnak"]]},["[0, \\"<b>hi</b>\\"]"]);` } },
    { quiz: [{ q: { en: 'A guest book shows texts of visitors. What do you use?', hi: 'Guest book visitors ke texts dikhata hai. Kya use karoge?' }, options: ['`textContent`', '`innerHTML`', '`document.write`'], answer: 0, why: { en: 'With innerHTML a visitor could place a program into your page.', hi: 'innerHTML se visitor tumhare page mein program daal sakta hai.' } }] },
  ],
};
