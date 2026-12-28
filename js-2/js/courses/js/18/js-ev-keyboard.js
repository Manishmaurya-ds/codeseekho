export default {
  id: 'js-ev-keyboard',
  title: { en: 'Keyboard', hi: 'Keyboard' },
  blocks: [
    { en: `\`keydown\` and \`keyup\` tell about keys. In the event:

- \`event.key\`: what it means: \`'a'\`, \`'A'\`, \`'Enter'\`, \`'Escape'\`, \`'ArrowLeft'\`, \`' '\`
- \`event.code\`: which key on the keyboard: \`'KeyA'\`, \`'Space'\` (for games, independent of the language)
- \`event.ctrlKey\`, \`shiftKey\`, \`altKey\`, \`metaKey\` (Cmd on a Mac)
- \`event.repeat\`: the key is being held

For text fields don't use keys but the event \`input\`: it also comes with pasting, voice input and phone keyboards.

Everything that works with the mouse must also work with the keyboard. If you use real \`<button>\` elements, you get this for free.`, hi: `\`keydown\` aur \`keyup\` keys ke baare mein. Event mein:

- \`event.key\`: matlab kya hai: \`'a'\`, \`'A'\`, \`'Enter'\`, \`'Escape'\`, \`'ArrowLeft'\`, \`' '\`
- \`event.code\`: keyboard par kaunsi key: \`'KeyA'\`, \`'Space'\` (games ke liye, language se azaad)
- \`event.ctrlKey\`, \`shiftKey\`, \`altKey\`, \`metaKey\` (Mac par Cmd)
- \`event.repeat\`: key dabi hui hai

Text fields ke liye keys nahi, event \`input\` lo: paste, voice aur phone keyboard par bhi aata hai.

Jo mouse se chale wo keyboard se bhi chale. Asli \`<button>\` lo toh ye free milta hai.` },
    { title: { en: 'Which key was that?', hi: 'Ye kaunsi key thi?' }, code: `document.addEventListener('keydown', (event) => {
  document.querySelector('#keys').textContent = \`key \${event.key}, code \${event.code}, shift \${event.shiftKey}\`;
});`, html: `<style data-cs>
@layer base {
  #field { position: relative; width: 300px; height: 120px; border-radius: 14px; background: #0b1530; }
  #ship { position: absolute; left: 0; top: 0; width: 20px; height: 20px; border-radius: 50%; background: #ffcf4a; }
}
</style>
<div id="field" tabindex="0"><i id="ship"></i></div>
<p id="keys">Press a key</p>
<dialog id="box" open>Close me with Escape</dialog>` },
    { exercise: { task: { en: 'The arrow keys move `#ship` by 20 px in the field (300 × 120), but not out of it. Keep the position in variables and set `style.left` and `style.top`.', hi: 'Arrow keys `#ship` ko field (300 × 120) mein 20 px khiskayein, bahar nahi. Position variables mein, `style.left` aur `style.top` set karo.' }, html: `<style data-cs>
@layer base {
  #field { position: relative; width: 300px; height: 120px; border-radius: 14px; background: #0b1530; }
  #ship { position: absolute; left: 0; top: 0; width: 20px; height: 20px; border-radius: 50%; background: #ffcf4a; }
}
</style>
<div id="field" tabindex="0"><i id="ship"></i></div>
<p id="keys">Press a key</p>
<dialog id="box" open>Close me with Escape</dialog>`, starter: '', solution: `const ship = document.querySelector('#ship');
let x = 0;
let y = 0;
const steps = {
  ArrowLeft: [-20, 0],
  ArrowRight: [20, 0],
  ArrowUp: [0, -20],
  ArrowDown: [0, 20],
};
document.addEventListener('keydown', (event) => {
  const step = steps[event.key];
  if (!step) return;
  event.preventDefault();
  x = Math.min(280, Math.max(0, x + step[0]));
  y = Math.min(100, Math.max(0, y + step[1]));
  ship.style.left = \`\${x}px\`;
  ship.style.top = \`\${y}px\`;
});`, test: `return jsx({"do":[["key","#field","ArrowRight"],["key","#field","ArrowRight"],["key","#field","ArrowDown"],["x","[document.querySelector('#ship').style.left, document.querySelector('#ship').style.top]"],["key","#field","ArrowLeft"],["key","#field","ArrowLeft"],["key","#field","ArrowLeft"],["x","parseInt(document.querySelector('#ship').style.left)"]]},["[\\"40px\\", \\"20px\\"]","0"]);` } },
    { exercise: { task: { en: '`Escape` closes `#box` (`close()`), `Ctrl+K` opens it again (`show()`).', hi: '`Escape` `#box` band kare (`close()`), `Ctrl+K` phir khole (`show()`).' }, html: `<style data-cs>
@layer base {
  #field { position: relative; width: 300px; height: 120px; border-radius: 14px; background: #0b1530; }
  #ship { position: absolute; left: 0; top: 0; width: 20px; height: 20px; border-radius: 50%; background: #ffcf4a; }
}
</style>
<div id="field" tabindex="0"><i id="ship"></i></div>
<p id="keys">Press a key</p>
<dialog id="box" open>Close me with Escape</dialog>`, starter: '', solution: `const box = document.querySelector('#box');
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') box.close();
  if (event.ctrlKey && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    box.show();
  }
});`, test: `return jsx({"do":[["key","page","Escape"],["x","document.querySelector('#box').open"],["key","page","Ctrl+k"],["x","document.querySelector('#box').open"]]},["false","true"]);` } },
    { exercise: { task: { en: `Write \`shortcut(event)\`: a text like \`'Ctrl+Shift+S'\` or \`'Enter'\` for a keyboard event (order Ctrl, Alt, Shift, Meta; letters big).`, hi: `\`shortcut(event)\` likho: keyboard event ka text \`'Ctrl+Shift+S'\` ya \`'Enter'\` (order Ctrl, Alt, Shift, Meta; akshar bade).` }, html: `<style data-cs>
@layer base {
  #field { position: relative; width: 300px; height: 120px; border-radius: 14px; background: #0b1530; }
  #ship { position: absolute; left: 0; top: 0; width: 20px; height: 20px; border-radius: 50%; background: #ffcf4a; }
}
</style>
<div id="field" tabindex="0"><i id="ship"></i></div>
<p id="keys">Press a key</p>
<dialog id="box" open>Close me with Escape</dialog>`, starter: '', solution: `function shortcut(event) {
  const parts = [];
  if (event.ctrlKey) parts.push('Ctrl');
  if (event.altKey) parts.push('Alt');
  if (event.shiftKey) parts.push('Shift');
  if (event.metaKey) parts.push('Meta');
  parts.push(event.key.length === 1 ? event.key.toUpperCase() : event.key);
  return parts.join('+');
}`, test: `return jsx({"do":[["x","shortcut({ key: 's', ctrlKey: true, shiftKey: true })"],["x","shortcut({ key: 'Enter' })"]]},["\\"Ctrl+Shift+S\\"","\\"Enter\\""]);` } },
    { quiz: [{ q: { en: 'Which event do you take to react to typing in a search field?', hi: 'Search field mein likhne par kaunsa event?' }, options: ['`keydown`', '`click`', '`input`'], answer: 2, why: { en: '`input` also comes when something is pasted or dictated.', hi: '`input` paste ya bolkar likhne par bhi aata hai.' } }] },
  ],
};
