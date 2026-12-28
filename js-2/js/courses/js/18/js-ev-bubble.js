export default {
  id: 'js-ev-bubble',
  title: { en: 'Bubbling and delegation: one listener for a thousand', hi: 'Bubbling aur delegation: hazaar ke liye ek listener' },
  blocks: [
    { en: `A click on a button also happens to everything around it: button → card → list → body → document. The event rises like a bubble. That is **bubbling**.

It allows a great trick: put **one** listener on the list instead of one on each entry, and ask where the click came from:

\`\`\`
list.addEventListener('click', (event) => {
  const button = event.target.closest('.delete');
  if (!button) return;                  // somewhere else
  button.closest('li').remove();
});
\`\`\`

This is called **delegation**. It is fast, and it works also for entries that are added later.

- \`event.stopPropagation()\` stops the rising (rarely a good idea)
- Before rising, the event goes down from the document to the target (**capture phase**): \`{ capture: true }\` listens there
- Some events do not rise: \`focus\`, \`blur\` (take \`focusin\`, \`focusout\`), \`mouseenter\``, hi: `Button par click uske aas-paas sab par bhi hota hai: button → card → list → body → document. Event bulbule ki tarah upar jaata hai. Yahi **bubbling**.

Isse kamaal ka trick: har entry par listener ki jagah list par **ek**, aur poocho click kahan se aaya:

\`\`\`
list.addEventListener('click', (event) => {
  const button = event.target.closest('.delete');
  if (!button) return;                  // kahin aur
  button.closest('li').remove();
});
\`\`\`

Ise **delegation** kehte hain. Tez hai, aur baad mein jodi entries par bhi chalta hai.

- \`event.stopPropagation()\` upar jaana rokta hai (kam hi achha idea)
- Upar se pehle event document se target tak neeche jaata hai (**capture phase**): \`{ capture: true }\` wahan sunta hai
- Kuch events upar nahi jaate: \`focus\`, \`blur\` (\`focusin\`, \`focusout\` lo), \`mouseenter\`` },
    { title: { en: 'The way of a click', hi: 'Click ka raasta' }, code: `for (const s of ['.delete', 'li', '#tasks', 'body']) {
  document.querySelector(s).addEventListener('click', () => console.log('passes', s));
}
document.querySelector('.delete').click();`, html: `<style data-cs>
@layer base {
  #tasks { list-style: none; padding: 0; max-width: 340px; }
  #tasks li { display: flex; gap: 8px; align-items: center; padding: 10px 14px; margin-bottom: 8px; border-radius: 12px; background: #eef4ff; }
  #tasks li .done { margin-left: auto; }
  #tasks li.ok { opacity: .55; text-decoration: line-through; }
  button { border: 0; border-radius: 8px; padding: 6px 10px; background: #334155; color: white; }
}
</style>
<ul id="tasks">
  <li>Buy tickets <button class="done">✓</button><button class="delete">✕</button></li>
  <li>Pack bag <button class="done">✓</button><button class="delete">✕</button></li>
  <li>Water plants <button class="done">✓</button><button class="delete">✕</button></li>
</ul>
<button id="add">New task</button>
<p id="info"></p>` },
    { exercise: { task: { en: 'Use **one** listener on `#tasks`: `.delete` removes its `li`, `.done` switches the class `ok` of its `li`.', hi: '`#tasks` par **ek** listener: `.delete` apna `li` hataye, `.done` apne `li` ki class `ok` switch kare.' }, html: `<style data-cs>
@layer base {
  #tasks { list-style: none; padding: 0; max-width: 340px; }
  #tasks li { display: flex; gap: 8px; align-items: center; padding: 10px 14px; margin-bottom: 8px; border-radius: 12px; background: #eef4ff; }
  #tasks li .done { margin-left: auto; }
  #tasks li.ok { opacity: .55; text-decoration: line-through; }
  button { border: 0; border-radius: 8px; padding: 6px 10px; background: #334155; color: white; }
}
</style>
<ul id="tasks">
  <li>Buy tickets <button class="done">✓</button><button class="delete">✕</button></li>
  <li>Pack bag <button class="done">✓</button><button class="delete">✕</button></li>
  <li>Water plants <button class="done">✓</button><button class="delete">✕</button></li>
</ul>
<button id="add">New task</button>
<p id="info"></p>`, starter: '', solution: `document.querySelector('#tasks').addEventListener('click', (event) => {
  const li = event.target.closest('li');
  if (event.target.matches('.delete')) li.remove();
  if (event.target.matches('.done')) li.classList.toggle('ok');
});`, test: `return jsx({"do":[["click","li:nth-child(1) .done"],["x","[...document.querySelectorAll('.ok')].map((x) => x.firstChild.textContent.trim())"],["click","li:nth-child(2) .delete"],["x","document.querySelectorAll('#tasks li').length"],["click","li:nth-child(1) .done"],["x","document.querySelectorAll('.ok').length"]],"src":[["/#tasks/","The listener belongs on #tasks","Listener #tasks par ho"]]},["[\\"Buy tickets\\"]","2","0"]);` } },
    { exercise: { task: { en: 'A click on `#add` adds a new task `Task 4` (then 5 …) with both buttons. Deleting with a listener on the list must work for it, too.', hi: '`#add` par click naya task `Task 4` (phir 5 …) dono buttons ke saath. List wale listener se uska delete bhi chale.' }, html: `<style data-cs>
@layer base {
  #tasks { list-style: none; padding: 0; max-width: 340px; }
  #tasks li { display: flex; gap: 8px; align-items: center; padding: 10px 14px; margin-bottom: 8px; border-radius: 12px; background: #eef4ff; }
  #tasks li .done { margin-left: auto; }
  #tasks li.ok { opacity: .55; text-decoration: line-through; }
  button { border: 0; border-radius: 8px; padding: 6px 10px; background: #334155; color: white; }
}
</style>
<ul id="tasks">
  <li>Buy tickets <button class="done">✓</button><button class="delete">✕</button></li>
  <li>Pack bag <button class="done">✓</button><button class="delete">✕</button></li>
  <li>Water plants <button class="done">✓</button><button class="delete">✕</button></li>
</ul>
<button id="add">New task</button>
<p id="info"></p>`, starter: '', solution: `const tasks = document.querySelector('#tasks');
let n = tasks.children.length;
document.querySelector('#add').addEventListener('click', () => {
  n++;
  const li = document.createElement('li');
  li.innerHTML = \`Task \${n} <button class="done">✓</button><button class="delete">✕</button>\`;
  tasks.append(li);
});
tasks.addEventListener('click', (event) => {
  event.target.closest('.delete')?.closest('li').remove();
});`, test: `return jsx({"do":[["click","#add"],["click","#add"],["x","[...document.querySelectorAll('#tasks li')].map((x) => x.firstChild.textContent.trim())"],["click","li:last-child .delete"],["x","document.querySelectorAll('#tasks li').length"]]},["[\\"Buy tickets\\", \\"Pack bag\\", \\"Water plants\\", \\"Task 4\\", \\"Task 5\\"]","4"]);` } },
    { exercise: { task: { en: 'Show in `#info` which task was clicked, for example `Pack bag`, but not when one of its buttons was pressed.', hi: '`#info` mein dikhao kis task par click, jaise `Pack bag`, par button dabane par nahi.' }, html: `<style data-cs>
@layer base {
  #tasks { list-style: none; padding: 0; max-width: 340px; }
  #tasks li { display: flex; gap: 8px; align-items: center; padding: 10px 14px; margin-bottom: 8px; border-radius: 12px; background: #eef4ff; }
  #tasks li .done { margin-left: auto; }
  #tasks li.ok { opacity: .55; text-decoration: line-through; }
  button { border: 0; border-radius: 8px; padding: 6px 10px; background: #334155; color: white; }
}
</style>
<ul id="tasks">
  <li>Buy tickets <button class="done">✓</button><button class="delete">✕</button></li>
  <li>Pack bag <button class="done">✓</button><button class="delete">✕</button></li>
  <li>Water plants <button class="done">✓</button><button class="delete">✕</button></li>
</ul>
<button id="add">New task</button>
<p id="info"></p>`, starter: '', solution: `document.querySelector('#tasks').addEventListener('click', (event) => {
  if (event.target.closest('button')) return;
  const li = event.target.closest('li');
  if (li)
    document.querySelector('#info').textContent =
      li.firstChild.textContent.trim();
});`, test: 'return jsx({"do":[["click","li:nth-child(2)"],["see","#info"],["click","li:nth-child(1) .done"],["see","#info"]]},["\\"Pack bag\\"","\\"Pack bag\\""]);' } },
    { quiz: [{ q: { en: 'Why is delegation good for a chat with 5,000 messages?', hi: '5,000 messages wali chat ke liye delegation achha kyun?' }, options: [{ en: 'One listener instead of 5,000, and new messages work at once', hi: '5,000 ki jagah ek listener, aur naye messages turant chalte hain' }, { en: 'The messages become shorter', hi: 'Messages chhote ho jaate hain' }, { en: 'It loads fewer messages', hi: 'Kam messages load' }], answer: 0, why: { en: 'Each listener needs memory, and forgetting one for new entries is a typical mistake.', hi: 'Har listener memory leta hai, aur naye entries par bhoolna typical galti hai.' } }] },
  ],
};
