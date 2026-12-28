export default {
  id: 'js-hc-a11y',
  title: { en: 'For everybody: accessibility with JavaScript', hi: 'Sabke liye: accessibility JavaScript ke saath' },
  blocks: [
    { en: `Everything JavaScript builds must also work with the keyboard and be announced by screen readers:

- Real \`<button>\`, \`<a>\`, \`<dialog>\`, \`<input>\`: 90 % of the work is done
- State in attributes: \`aria-expanded\`, \`aria-pressed\`, \`aria-selected\`, \`aria-current\`, \`aria-busy\`
- News: \`<p role="status">\` is read aloud when its text changes; \`role="alert"\` at once
- **Focus**: after opening a window into it, after closing back to the button; after deleting an entry to the next one
- \`inert\` on everything that must not be reachable at the moment
- Lists with arrow keys: "roving tabindex": only one element has \`tabindex="0"\`, the others \`-1\``, hi: `Jo bhi JavaScript banaye wo keyboard se chale aur screen reader bole:

- Asli \`<button>\`, \`<a>\`, \`<dialog>\`, \`<input>\`: 90 % kaam ho gaya
- State attributes mein: \`aria-expanded\`, \`aria-pressed\`, \`aria-selected\`, \`aria-current\`, \`aria-busy\`
- Khabar: \`<p role="status">\` text badalne par bola jaata hai; \`role="alert"\` turant
- **Focus**: window kholne par uske andar, band karne par wapas button; entry delete par agli
- \`inert\` un sab par jahan abhi pahunchna nahi chahiye
- Arrow keys wali lists: "roving tabindex": sirf ek element \`tabindex="0"\`, baaki \`-1\`` },
    { exercise: { task: { en: 'The like button is a switch: each click changes `aria-pressed`, and `#live` announces `Liked` or `Like removed`.', hi: 'Like button switch hai: har click `aria-pressed` badle, aur `#live` `Liked` ya `Like removed` bole.' }, html: `<style data-cs>
@layer base {
  #list { width: 180px; padding: 6px; border-radius: 12px; background: #f1f5f9; list-style: none; } #list li { padding: 8px 12px; border-radius: 8px; } #list li:focus { outline: 3px solid #2563eb; } #list li[aria-selected="true"] { background: #bfdbfe; } .like[aria-pressed="true"] { background: #db2777; color: white; }
}
</style>
<ul id="list" role="listbox" aria-label="Colours"><li role="option" tabindex="0">Red</li><li role="option" tabindex="-1">Green</li><li role="option" tabindex="-1">Blue</li></ul><p id="live" role="status"></p><button class="like" aria-pressed="false">Like</button>
<ul id="todo"><li>Milk <button>Delete</button></li><li>Tea <button>Delete</button></li><li>Rice <button>Delete</button></li></ul>`, starter: '', solution: `const like = document.querySelector('.like');
like.addEventListener('click', () => {
  const on = like.getAttribute('aria-pressed') !== 'true';
  like.setAttribute('aria-pressed', String(on));
  document.querySelector('#live').textContent = on
    ? 'Liked'
    : 'Like removed';
});`, test: `return jsx({"do":[["click",".like"],["x","[document.querySelector('.like').getAttribute('aria-pressed'), see('#live')]"],["click",".like"],["x","[document.querySelector('.like').getAttribute('aria-pressed'), see('#live')]"]]},["[\\"true\\", \\"Liked\\"]","[\\"false\\", \\"Like removed\\"]"]);` } },
    { exercise: { task: { en: 'Roving tabindex: in `#list`, `ArrowDown`/`ArrowUp` move the focus (not beyond the ends) and the `tabindex="0"`; `Enter` sets `aria-selected="true"` on the focused entry and removes it from the others.', hi: 'Roving tabindex: `#list` mein `ArrowDown`/`ArrowUp` focus (kinare se aage nahi) aur `tabindex="0"` le jaayein; `Enter` focus wali entry par `aria-selected="true"`, baaki se hataye.' }, html: `<style data-cs>
@layer base {
  #list { width: 180px; padding: 6px; border-radius: 12px; background: #f1f5f9; list-style: none; } #list li { padding: 8px 12px; border-radius: 8px; } #list li:focus { outline: 3px solid #2563eb; } #list li[aria-selected="true"] { background: #bfdbfe; } .like[aria-pressed="true"] { background: #db2777; color: white; }
}
</style>
<ul id="list" role="listbox" aria-label="Colours"><li role="option" tabindex="0">Red</li><li role="option" tabindex="-1">Green</li><li role="option" tabindex="-1">Blue</li></ul><p id="live" role="status"></p><button class="like" aria-pressed="false">Like</button>
<ul id="todo"><li>Milk <button>Delete</button></li><li>Tea <button>Delete</button></li><li>Rice <button>Delete</button></li></ul>`, starter: '', solution: `const list = document.querySelector('#list');
const items = [...list.children];
list.addEventListener('keydown', (e) => {
  const i = items.indexOf(document.activeElement);
  if (e.key === 'Enter') {
    for (const x of items) x.removeAttribute('aria-selected');
    items[i].setAttribute('aria-selected', 'true');
    return;
  }
  const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (!step) return;
  e.preventDefault();
  const next = items[Math.min(items.length - 1, Math.max(0, i + step))];
  for (const x of items) x.tabIndex = -1;
  next.tabIndex = 0;
  next.focus();
});`, test: `return jsx({"do":[["focus","#list li:nth-child(1)"],["key","#list li:nth-child(1)","ArrowDown"],["x","[document.activeElement.textContent, [...document.querySelectorAll('#list li')].map((x) => x.tabIndex)]"],["key","#list li:nth-child(2)","ArrowDown"],["key","#list li:nth-child(3)","ArrowDown"],["x","document.activeElement.textContent"],["key","#list li:nth-child(3)","Enter"],["x","[...document.querySelectorAll('[aria-selected=\\"true\\"]')].map((x) => x.textContent)"]]},["[\\"Green\\", [-1, 0, -1]]","\\"Blue\\"","[\\"Blue\\"]"]);` } },
    { exercise: { task: { en: 'After deleting an entry in `#todo` the focus goes to the delete button of the next entry, or of the previous one if it was the last; `#live` says `Tea deleted`.', hi: '`#todo` ki entry delete hone par focus agli entry ke delete button par, aakhri thi toh pichhli par; `#live` `Tea deleted` bole.' }, html: `<style data-cs>
@layer base {
  #list { width: 180px; padding: 6px; border-radius: 12px; background: #f1f5f9; list-style: none; } #list li { padding: 8px 12px; border-radius: 8px; } #list li:focus { outline: 3px solid #2563eb; } #list li[aria-selected="true"] { background: #bfdbfe; } .like[aria-pressed="true"] { background: #db2777; color: white; }
}
</style>
<ul id="list" role="listbox" aria-label="Colours"><li role="option" tabindex="0">Red</li><li role="option" tabindex="-1">Green</li><li role="option" tabindex="-1">Blue</li></ul><p id="live" role="status"></p><button class="like" aria-pressed="false">Like</button>
<ul id="todo"><li>Milk <button>Delete</button></li><li>Tea <button>Delete</button></li><li>Rice <button>Delete</button></li></ul>`, starter: '', solution: `document.querySelector('#todo').addEventListener('click', (e) => {
  if (!e.target.matches('button')) return;
  const li = e.target.closest('li');
  const next = li.nextElementSibling ?? li.previousElementSibling;
  document.querySelector('#live').textContent =
    \`\${li.firstChild.textContent.trim()} deleted\`;
  li.remove();
  next?.querySelector('button').focus();
});`, test: `return jsx({"do":[["click","#todo li:nth-child(2) button"],["x","[see('#live'), document.activeElement.parentElement.textContent.trim()]"],["click","#todo li:nth-child(2) button"],["x","[see('#live'), document.activeElement.parentElement.textContent.trim()]"]]},["[\\"Tea deleted\\", \\"Rice Delete\\"]","[\\"Rice deleted\\", \\"Milk Delete\\"]"]);` } },
    { quiz: [{ q: { en: 'A `<div onclick>` looks like a button. What is missing?', hi: '`<div onclick>` button jaisa dikhta hai. Kya kami?' }, options: [{ en: 'Focus, Enter and space, and "button" for screen readers', hi: 'Focus, Enter aur space, aur screen readers ke liye "button"' }, { en: 'Only the colour', hi: 'Sirf rang' }, { en: 'Nothing', hi: 'Kuch nahi' }], answer: 0, why: { en: 'Take `<button>`, it has everything.', hi: '`<button>` lo, usme sab hai.' } }] },
  ],
};
