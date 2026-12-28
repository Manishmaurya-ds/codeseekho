export default {
  id: 'js-br-dialog',
  title: { en: 'Windows, popovers and toasts', hi: 'Windows, popovers aur toasts' },
  blocks: [
    { en: `Never build a window from a \`div\` again. The browser has it:

- \`<dialog>\`: \`dialog.showModal()\` (blocks everything else, Escape closes it, the focus stays inside), \`dialog.close('ok')\` → \`dialog.returnValue\`. A \`<form method="dialog">\` closes it by itself.
- \`popover\`: \`<div popover id="p">\` with \`<button popovertarget="p">\`: works without JavaScript; by hand \`p.showPopover()\`, \`hidePopover()\`, \`togglePopover()\`; event \`toggle\`
- \`<details>\`: open and close, attribute \`open\`

\`alert\`, \`confirm\`, \`prompt\` stop everything and look old. For real apps, build your own as a promise: \`if (await ask('Delete?')) …\``, hi: `\`div\` se window phir kabhi mat banao. Browser ke paas hai:

- \`<dialog>\`: \`dialog.showModal()\` (baaki sab block, Escape band karta hai, focus andar), \`dialog.close('ok')\` → \`dialog.returnValue\`. \`<form method="dialog">\` khud band karta hai.
- \`popover\`: \`<div popover id="p">\` aur \`<button popovertarget="p">\`: bina JavaScript; haath se \`p.showPopover()\`, \`hidePopover()\`, \`togglePopover()\`; event \`toggle\`
- \`<details>\`: khol-band, attribute \`open\`

\`alert\`, \`confirm\`, \`prompt\` sab rok dete hain aur purane lagte hain. Asli app mein apna promise wala: \`if (await ask('Delete?')) …\`` },
    { exercise: { task: { en: 'Write `ask(question)`: shows the dialog with the question and gives a promise with `true` (Yes) or `false` (No, Escape). `#del` uses it: only after Yes, `#info` says `Deleted`.', hi: '`ask(question)` likho: dialog sawaal ke saath, promise `true` (Yes) ya `false` (No, Escape). `#del` ise use kare: sirf Yes par `#info` `Deleted`.' }, html: `<style data-cs>
@layer base {
  dialog { border: 0; border-radius: 18px; padding: 22px 26px; box-shadow: 0 20px 60px #0005; } dialog::backdrop { background: #0b1220aa; } button { padding: 9px 18px; border: 0; border-radius: 10px; background: #1f2937; color: white; font: inherit; } #no { background: #e5e7eb; color: #111; }
  #toasts { position: fixed; bottom: 12px; right: 12px; display: grid; gap: 6px; } #toasts p { margin: 0; padding: 10px 16px; border-radius: 10px; background: #14532d; color: white; }
}
</style>
<button id="del">Delete</button><p id="info">Item is there</p>
<dialog id="d"><form method="dialog"><p id="dq"></p><button value="no" id="no">No</button> <button value="yes" id="yes">Yes</button></form></dialog><div id="toasts"></div>`, starter: '', solution: `function ask(question) {
  const dialog = document.querySelector('#d');
  document.querySelector('#dq').textContent = question;
  dialog.returnValue = '';
  dialog.showModal();
  return new Promise((resolve) => {
    dialog.addEventListener(
      'close',
      () => resolve(dialog.returnValue === 'yes'),
      { once: true },
    );
  });
}
document.querySelector('#del').addEventListener('click', async () => {
  if (await ask('Really delete?'))
    document.querySelector('#info').textContent = 'Deleted';
});`, test: `return jsx({"do":[["click","#del"],["x","[document.querySelector('#d').open, see('#dq')]"],["click","#no"],["wait","60"],["see","#info"],["click","#del"],["click","#yes"],["wait","60"],["see","#info"]]},["[true, \\"Really delete?\\"]","\\"Item is there\\"","\\"Deleted\\""]);` } },
    { exercise: { task: { en: 'Write `toast(text, ms)`: a `<p>` in `#toasts` that disappears after `ms` milliseconds. Several can be there at the same time.', hi: '`toast(text, ms)` likho: `#toasts` mein `<p>` jo `ms` baad gayab. Kai ek saath ho sakte hain.' }, html: `<style data-cs>
@layer base {
  dialog { border: 0; border-radius: 18px; padding: 22px 26px; box-shadow: 0 20px 60px #0005; } dialog::backdrop { background: #0b1220aa; } button { padding: 9px 18px; border: 0; border-radius: 10px; background: #1f2937; color: white; font: inherit; } #no { background: #e5e7eb; color: #111; }
  #toasts { position: fixed; bottom: 12px; right: 12px; display: grid; gap: 6px; } #toasts p { margin: 0; padding: 10px 16px; border-radius: 10px; background: #14532d; color: white; }
}
</style>
<button id="del">Delete</button><p id="info">Item is there</p>
<dialog id="d"><form method="dialog"><p id="dq"></p><button value="no" id="no">No</button> <button value="yes" id="yes">Yes</button></form></dialog><div id="toasts"></div>`, starter: '', solution: `function toast(text, ms) {
  const p = document.createElement('p');
  p.textContent = text;
  p.setAttribute('role', 'status');
  document.querySelector('#toasts').append(p);
  setTimeout(() => p.remove(), ms);
}`, test: `return jsx({"do":[["x","(() => { toast('Saved', 60); toast('Sent', 400); return see('#toasts p'); })()"],["wait","150"],["x","[...document.querySelectorAll('#toasts p')].map((p) => p.textContent)"],["wait","400"],["x","document.querySelectorAll('#toasts p').length"]]},["[\\"Saved\\", \\"Sent\\"]","[\\"Sent\\"]","0"]);` } },
    { quiz: [{ q: { en: 'What does `showModal()` do that a `div` cannot?', hi: '`showModal()` kya karta hai jo `div` nahi?' }, options: [{ en: 'The rest of the page is blocked, Escape works, the focus stays inside', hi: 'Baaki page block, Escape chalta, focus andar' }, { en: 'It is prettier', hi: 'Sundar hai' }, { en: 'It saves the data', hi: 'Data save' }], answer: 0, why: { en: 'And screen readers know that a window is open.', hi: 'Aur screen readers ko pata chalta hai window khuli hai.' } }] },
  ],
};
