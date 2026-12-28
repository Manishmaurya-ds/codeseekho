export default {
  id: 'js-ev-first',
  title: { en: 'Listen: addEventListener', hi: 'Suno: addEventListener' },
  blocks: [
    { en: `Something happens on the page (a click, a key, a finger, a loaded picture), and the browser tells everybody who listens: an **event**.

\`element.addEventListener('click', (event) => { … })\`

- first the name of the event, **without** "on"
- then the function. No round brackets behind it!
- the function gets the **event object** with everything about it: \`event.target\` (where exactly was the click), \`event.currentTarget\` (the element that listens), \`event.type\`

Take it away again: \`removeEventListener('click', sameFunction)\`. Only once: \`{ once: true }\`. Take many away together: \`{ signal: controller.signal }\` and later \`controller.abort()\`.`, hi: `Page par kuch hota hai (click, key, ungli, picture load), aur browser sab sunne walon ko batata hai: **event**.

\`element.addEventListener('click', (event) => { … })\`

- pehle event ka naam, **bina** "on"
- phir function. Uske peeche round brackets nahi!
- function ko **event object** milta hai: \`event.target\` (click theek kahan), \`event.currentTarget\` (sunne wala element), \`event.type\`

Hatao: \`removeEventListener('click', sameFunction)\`. Sirf ek baar: \`{ once: true }\`. Kai ek saath: \`{ signal: controller.signal }\` aur baad mein \`controller.abort()\`.` },
    { title: { en: 'A counter', hi: 'Counter' }, code: `const n = document.querySelector('#n');
let count = 0;

function change(by) {
  count += by;
  n.textContent = count;
}
document.querySelector('#plus').addEventListener('click', () => change(1));
document.querySelector('#minus').addEventListener('click', () => change(-1));
document.querySelector('.panel').addEventListener('click', (event) => {
  document.querySelector('#log').textContent = \`\${event.type} on \${event.target.tagName}\`;
});`, html: `<style data-cs>
@layer base {
  .panel { display: inline-flex; align-items: center; gap: 14px; padding: 12px; border-radius: 16px; background: #1d2433; color: white; }
  .panel button { width: 44px; height: 44px; border: 0; border-radius: 12px; background: #4f7cff; color: white; font-size: 22px; }
  #n { min-width: 50px; text-align: center; font-size: 22px; }
}
</style>
<div class="panel"><button id="minus">−</button><output id="n">0</output><button id="plus">+</button></div>
<p id="log">Nothing yet</p>` },
    { exercise: { task: { en: 'The button `#plus` raises the number by 1, `#minus` lowers it, but never below 0.', hi: '`#plus` number 1 badhaye, `#minus` ghataye, par 0 se neeche nahi.' }, html: `<style data-cs>
@layer base {
  .panel { display: inline-flex; align-items: center; gap: 14px; padding: 12px; border-radius: 16px; background: #1d2433; color: white; }
  .panel button { width: 44px; height: 44px; border: 0; border-radius: 12px; background: #4f7cff; color: white; font-size: 22px; }
  #n { min-width: 50px; text-align: center; font-size: 22px; }
}
</style>
<div class="panel"><button id="minus">−</button><output id="n">0</output><button id="plus">+</button></div>
<p id="log">Nothing yet</p>`, starter: '', solution: `let count = 0;
const show = () => {
  document.querySelector('#n').textContent = count;
};
document.querySelector('#plus').addEventListener('click', () => {
  count++;
  show();
});
document.querySelector('#minus').addEventListener('click', () => {
  if (count > 0) count--;
  show();
});`, test: 'return jsx({"do":[["click","#plus"],["click","#plus"],["see","#n"],["click","#minus"],["click","#minus"],["click","#minus"],["see","#n"]]},["\\"2\\"","\\"0\\""]);' } },
    { exercise: { task: { en: 'A click on `#plus` shows `You pressed plus` in `#log`, a click on `#minus` `You pressed minus`.', hi: '`#plus` par click `#log` mein `You pressed plus`, `#minus` par `You pressed minus`.' }, html: `<style data-cs>
@layer base {
  .panel { display: inline-flex; align-items: center; gap: 14px; padding: 12px; border-radius: 16px; background: #1d2433; color: white; }
  .panel button { width: 44px; height: 44px; border: 0; border-radius: 12px; background: #4f7cff; color: white; font-size: 22px; }
  #n { min-width: 50px; text-align: center; font-size: 22px; }
}
</style>
<div class="panel"><button id="minus">−</button><output id="n">0</output><button id="plus">+</button></div>
<p id="log">Nothing yet</p>`, starter: '', solution: `const log = document.querySelector('#log');
document.querySelector('#plus').addEventListener('click', () => {
  log.textContent = 'You pressed plus';
});
document.querySelector('#minus').addEventListener('click', () => {
  log.textContent = 'You pressed minus';
});`, test: 'return jsx({"do":[["click","#minus"],["see","#log"],["click","#plus"],["see","#log"]]},["\\"You pressed minus\\"","\\"You pressed plus\\""]);' } },
    { exercise: { task: { en: 'The function runs at once instead of at the click. Repair it.', hi: 'Function click par nahi, turant chalta hai. Theek karo.' }, html: `<style data-cs>
@layer base {
  .panel { display: inline-flex; align-items: center; gap: 14px; padding: 12px; border-radius: 16px; background: #1d2433; color: white; }
  .panel button { width: 44px; height: 44px; border: 0; border-radius: 12px; background: #4f7cff; color: white; font-size: 22px; }
  #n { min-width: 50px; text-align: center; font-size: 22px; }
}
</style>
<div class="panel"><button id="minus">−</button><output id="n">0</output><button id="plus">+</button></div>
<p id="log">Nothing yet</p>`, starter: `function hello() {
  document.querySelector('#log').textContent = 'Hello!';
}
document.querySelector('#plus').addEventListener('click', hello());`, solution: `function hello() {
  document.querySelector('#log').textContent = 'Hello!';
}
document.querySelector('#plus').addEventListener('click', hello);`, test: 'return jsx({"do":[["see","#log"],["click","#plus"],["see","#log"]]},["\\"Nothing yet\\"","\\"Hello!\\""]);' } },
    { exercise: { task: { en: '`#plus` may be used only once: after the first click `#log` says `Thank you`, and further clicks do nothing (a list `clicks` counts them).', hi: '`#plus` sirf ek baar: pehle click par `#log` `Thank you`, baaki clicks kuch na karein (`clicks` ginta hai).' }, html: `<style data-cs>
@layer base {
  .panel { display: inline-flex; align-items: center; gap: 14px; padding: 12px; border-radius: 16px; background: #1d2433; color: white; }
  .panel button { width: 44px; height: 44px; border: 0; border-radius: 12px; background: #4f7cff; color: white; font-size: 22px; }
  #n { min-width: 50px; text-align: center; font-size: 22px; }
}
</style>
<div class="panel"><button id="minus">−</button><output id="n">0</output><button id="plus">+</button></div>
<p id="log">Nothing yet</p>`, starter: '', solution: `let clicks = 0;
document.querySelector('#plus').addEventListener(
  'click',
  () => {
    clicks++;
    document.querySelector('#log').textContent = 'Thank you';
  },
  { once: true },
);`, test: 'return jsx({"do":[["click","#plus"],["click","#plus"],["see","#log"],["x","clicks"]]},["\\"Thank you\\"","1"]);' } },
    { quiz: [{ q: { en: 'What is the difference between `event.target` and `event.currentTarget`?', hi: '`event.target` aur `event.currentTarget` mein fark?' }, options: [{ en: 'target: the innermost element that was hit; currentTarget: the one that listens', hi: 'target: sabse andar ka jis par laga; currentTarget: jo sun raha hai' }, { en: 'They are always the same', hi: 'Hamesha same' }, { en: 'currentTarget is the page', hi: 'currentTarget page hai' }], answer: 0, why: { en: 'A click on the picture in a button: target is the picture, currentTarget the button.', hi: 'Button ke andar picture par click: target picture, currentTarget button.' } }] },
  ],
};
