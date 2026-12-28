export default {
  id: 'js-ev-pointer',
  title: { en: 'Mouse, finger, pen: pointer events', hi: 'Mouse, ungli, pen: pointer events' },
  blocks: [
    { en: `\`pointerdown\`, \`pointermove\`, \`pointerup\`, \`pointercancel\`, \`pointerenter\`, \`pointerleave\` work for mouse, finger and pen alike. In the event: \`clientX\`, \`clientY\` (position in the window), \`offsetX\`, \`offsetY\` (in the element), \`pointerType\`, \`pressure\`.

**Dragging** always follows the same pattern:

1. \`pointerdown\`: remember the start, \`element.setPointerCapture(event.pointerId)\` (all further moves come to this element, also outside of it)
2. \`pointermove\`: only if dragging is on: calculate the new position
3. \`pointerup\` and \`pointercancel\`: done

In the CSS add \`touch-action: none\`, otherwise the phone scrolls instead.

Others: \`dblclick\`, \`contextmenu\` (right click), \`wheel\`.`, hi: `\`pointerdown\`, \`pointermove\`, \`pointerup\`, \`pointercancel\`, \`pointerenter\`, \`pointerleave\` mouse, ungli, pen sabke liye. Event mein: \`clientX\`, \`clientY\` (window mein position), \`offsetX\`, \`offsetY\` (element mein), \`pointerType\`, \`pressure\`.

**Dragging** ka pattern hamesha same:

1. \`pointerdown\`: shuruaat yaad rakho, \`element.setPointerCapture(event.pointerId)\` (aage ke saare moves isi element ko, bahar bhi)
2. \`pointermove\`: sirf jab drag on ho: nayi position
3. \`pointerup\` aur \`pointercancel\`: khatam

CSS mein \`touch-action: none\`, warna phone scroll karega.

Aur: \`dblclick\`, \`contextmenu\` (right click), \`wheel\`.` },
    { title: { en: 'Drag the ball', hi: 'Ball kheencho' }, code: `const ball = document.querySelector('#ball');
let start = null;

ball.addEventListener('pointerdown', (e) => {
  start = { x: e.clientX - ball.offsetLeft, y: e.clientY - ball.offsetTop };
  try { ball.setPointerCapture(e.pointerId); } catch { /* not a real pointer */ }
});
ball.addEventListener('pointermove', (e) => {
  if (!start) return;
  ball.style.left = \`\${e.clientX - start.x}px\`;
  ball.style.top = \`\${e.clientY - start.y}px\`;
});
for (const name of ['pointerup', 'pointercancel']) ball.addEventListener(name, () => { start = null; });`, html: `<style data-cs>
@layer base {
  #area { position: relative; width: 320px; height: 180px; border-radius: 16px; background: #dbeafe; }
  #ball { position: absolute; left: 20px; top: 20px; width: 50px; height: 50px; border-radius: 50%; background: #1d4ed8; touch-action: none; cursor: grab; }
}
</style>
<div id="area"><div id="ball"></div></div>
<p id="tip" hidden>I am a tip</p>` },
    { exercise: { task: { en: 'While the pointer is on `#area`, `#tip` is visible (`hidden = false`), otherwise not.', hi: 'Pointer `#area` par ho toh `#tip` dikhe (`hidden = false`), warna nahi.' }, html: `<style data-cs>
@layer base {
  #area { position: relative; width: 320px; height: 180px; border-radius: 16px; background: #dbeafe; }
  #ball { position: absolute; left: 20px; top: 20px; width: 50px; height: 50px; border-radius: 50%; background: #1d4ed8; touch-action: none; cursor: grab; }
}
</style>
<div id="area"><div id="ball"></div></div>
<p id="tip" hidden>I am a tip</p>`, starter: '', solution: `const area = document.querySelector('#area');
const tip = document.querySelector('#tip');
area.addEventListener('pointerenter', () => {
  tip.hidden = false;
});
area.addEventListener('pointerleave', () => {
  tip.hidden = true;
});`, test: `return jsx({"do":[["hover","#area"],["x","document.querySelector('#tip').hidden"],["leave","#area"],["x","document.querySelector('#tip').hidden"]]},["false","true"]);` } },
    { exercise: { task: { en: 'Make `#ball` draggable, but only from left to right (`left`), between 0 and 270 px.', hi: '`#ball` ko drag karne layak banao, sirf left-right (`left`), 0 aur 270 px ke beech.' }, html: `<style data-cs>
@layer base {
  #area { position: relative; width: 320px; height: 180px; border-radius: 16px; background: #dbeafe; }
  #ball { position: absolute; left: 20px; top: 20px; width: 50px; height: 50px; border-radius: 50%; background: #1d4ed8; touch-action: none; cursor: grab; }
}
</style>
<div id="area"><div id="ball"></div></div>
<p id="tip" hidden>I am a tip</p>`, starter: '', solution: `const ball = document.querySelector('#ball');
let grip = null;
ball.addEventListener('pointerdown', (e) => {
  grip = e.clientX - ball.offsetLeft;
});
document.addEventListener('pointermove', (e) => {
  if (grip === null) return;
  ball.style.left = \`\${Math.min(270, Math.max(0, e.clientX - grip))}px\`;
});
document.addEventListener('pointerup', () => {
  grip = null;
});`, test: `return jsx({"do":[["drag","#ball","60,0"],["x","Math.round(document.querySelector('#ball').offsetLeft)"],["drag","#ball","900,0"],["x","document.querySelector('#ball').offsetLeft"],["x","document.querySelector('#ball').offsetTop"]]},["80","270","20"]);` } },
    { exercise: { task: { en: 'A double click on `#area` puts the ball back to `20px`, `20px`.', hi: '`#area` par double click ball ko wapas `20px`, `20px`.' }, html: `<style data-cs>
@layer base {
  #area { position: relative; width: 320px; height: 180px; border-radius: 16px; background: #dbeafe; }
  #ball { position: absolute; left: 20px; top: 20px; width: 50px; height: 50px; border-radius: 50%; background: #1d4ed8; touch-action: none; cursor: grab; }
}
</style>
<div id="area"><div id="ball"></div></div>
<p id="tip" hidden>I am a tip</p>`, starter: `document.querySelector('#ball').style.left = '200px';`, solution: `document.querySelector('#ball').style.left = '200px';
document.querySelector('#area').addEventListener('dblclick', () => {
  const ball = document.querySelector('#ball');
  ball.style.left = '20px';
  ball.style.top = '20px';
});`, test: `return jsx({"do":[["fire","#area","dblclick"],["x","[document.querySelector('#ball').style.left, document.querySelector('#ball').style.top]"]]},["[\\"20px\\", \\"20px\\"]"]);` } },
    { quiz: [{ q: { en: 'Why `touch-action: none` on a draggable element?', hi: 'Drag hone wale element par `touch-action: none` kyun?' }, options: [{ en: 'Otherwise the phone scrolls the page and cancels the dragging', hi: 'Warna phone page scroll karta hai aur drag cancel' }, { en: 'It makes it round', hi: 'Gol karta hai' }, { en: 'It forbids touching', hi: 'Chhoona mana' }], answer: 0, why: { en: 'The browser sends `pointercancel` as soon as it takes over for scrolling.', hi: 'Browser scroll ke liye lete hi `pointercancel` bhejta hai.' } }] },
  ],
};
