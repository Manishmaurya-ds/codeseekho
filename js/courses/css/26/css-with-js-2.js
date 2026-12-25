export default {
  id: 'css-with-js-2',
  title: { en: 'CSS and JavaScript 2', hi: 'CSS aur JavaScript 2' },
  blocks: [
    { en: `The look is ready, and it reads variables and classes. You write the few lines of JavaScript that change them.

1. Which event? \`input\`, \`click\`, \`pointermove\`, \`scroll\` …
2. What changes: a class (\`classList\`) or a variable (\`setProperty\`)?
3. The rest is done by the CSS. Open the panel under the code and read it.`, hi: `Look taiyaar hai, aur wo variables aur classes padhta hai. Tum JavaScript ki wo chand lines likho jo unhe badalti hain.

1. Kaunsa event? \`input\`, \`click\`, \`pointermove\`, \`scroll\` …
2. Kya badalta hai: class (\`classList\`) ya variable (\`setProperty\`)?
3. Baaki CSS karti hai. Code ke neeche ka panel kholo aur padho.` },
    { h: { en: 'Bars that grow from numbers', hi: 'Number se badhte bars' } },
    { result: 0 },
    { exercise: { task: { en: 'For each number in `[30, 75, 50, 95]` add an `i` to `.chart` with `--v` as percent, for example `30%`.', hi: '`[30, 75, 50, 95]` ke har number ke liye `.chart` mein `i`, `--v` percent mein, jaise `30%`.' }, lang: 'js', html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui, sans-serif;
    color: #1d2433;
  }
  button {
    padding: 12px 20px;
    border: 0;
    border-radius: 12px;
    background: #2f5bea;
    color: white;
    font: 600 16px system-ui;
  }
  .chart {
    display: flex;
    align-items: flex-end;
    gap: 10px;
    height: 180px;
  }
  .chart i {
    flex: 1;
    height: var(--v);
    border-radius: 10px 10px 0 0;
    background: linear-gradient(#fb923c, #c2410c);
    animation: up 0.6s ease-out backwards;
  }
  @keyframes up {
    from {
      height: 0;
    }
  }
}
</style>
<div class="chart">
</div>`, starter: '', test: `return ck(["loose",["js:$$('.chart i').map((b) => b.style.getPropertyValue('--v').trim()).join() === '30%,75%,50%,95%'","Four bars with 30%, 75%, 50%, 95%.","Chaar bars: 30%, 75%, 50%, 95%."]]);`, solution: `const chart = document.querySelector('.chart');
for (const value of [30, 75, 50, 95]) {
  const bar = document.createElement('i');
  bar.style.setProperty('--v', value + '%');
  chart.append(bar);
}` } },
    { h: { en: 'Ring that counts down', hi: 'Ulti ginti wala ring' } },
    { result: 1 },
    { exercise: { task: { en: 'Write the function `show(left)`: `--v` of `.ring` is `left / 60 * 100` as percent, and its text is the number. Call it with `45`.', hi: 'Function `show(left)` likho: `.ring` ka `--v` `left / 60 * 100` percent, aur text wahi number. `45` se bulao.' }, lang: 'js', html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui, sans-serif;
    color: #1d2433;
  }
  button {
    padding: 12px 20px;
    border: 0;
    border-radius: 12px;
    background: #2f5bea;
    color: white;
    font: 600 16px system-ui;
  }
  .ring {
    --v: 100%;
    display: grid;
    place-items: center;
    width: 170px;
    height: 170px;
    border-radius: 50%;
    background: radial-gradient(white 62%, transparent 63%), conic-gradient(#0d9488 var(--v), #d1fae5 0);
    font: 800 48px system-ui;
  }
}
</style>
<div class="ring">60</div>`, starter: '', test: `return ck(["loose",["js:$('.ring').textContent.trim() === '45' && $('.ring').style.getPropertyValue('--v').trim() === '75%'","show(45): the text 45 and --v 75%.","show(45): text 45, --v 75%."],["js:(show(15), $('.ring').textContent.trim() === '15' && $('.ring').style.getPropertyValue('--v').trim() === '25%')","show(15): the text 15 and --v 25%.","show(15): text 15, --v 25%."]]);`, solution: `const ring = document.querySelector('.ring');
function show(left) {
  ring.style.setProperty('--v', (left / 60) * 100 + '%');
  ring.textContent = left;
}
show(45);` } },
    { h: { en: 'Things appear when you reach them', hi: 'Paas aane par dikhna' } },
    { result: 2 },
    { exercise: { task: { en: 'With an `IntersectionObserver`: when an `article` becomes visible, it gets the class `seen`.', hi: '`IntersectionObserver` se: `article` dikhne lage to use class `seen` mile.' }, lang: 'js', html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui, sans-serif;
    color: #1d2433;
  }
  button {
    padding: 12px 20px;
    border: 0;
    border-radius: 12px;
    background: #2f5bea;
    color: white;
    font: 600 16px system-ui;
  }
  article {
    margin: 18px 0;
    padding: 26px;
    border-radius: 18px;
    background: #eef2ff;
    opacity: 0;
    translate: 0 40px;
    transition: opacity 0.6s, translate 0.6s;
  }
  article.seen {
    opacity: 1;
    translate: 0 0;
  }
}
</style>
<article>One</article>
<article>Two</article>
<article>Three</article>`, starter: '', test: `return ck(["loose",["src:/IntersectionObserver/","Use an IntersectionObserver.","IntersectionObserver use karo."],["src:/isIntersecting/","Ask isIntersecting: is it visible?","isIntersecting poochho: dikh raha hai?"],["src:/classList\\\\.(add|toggle)\\\\(\\\\s*['\\"]seen/","Give it the class seen.","Class seen do."],["src:/\\\\.observe\\\\(/","Watch every article with observe().","Har article ko observe() se dekho."]]);`, solution: `const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) entry.target.classList.add('seen');
  }
});
document.querySelectorAll('article').forEach((article) => observer.observe(article));` } },
    { h: { en: 'Type tester', hi: 'Font tester' } },
    { result: 3 },
    { exercise: { task: { en: 'The three fields change `.word`: `#t` its text, `#s` the variable `--s` (with `px`), `#w` the variable `--w` (a plain number).', hi: 'Teen fields `.word` badlen: `#t` text, `#s` variable `--s` (`px` ke saath), `#w` variable `--w` (sirf number).' }, lang: 'js', html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui, sans-serif;
    color: #1d2433;
  }
  button {
    padding: 12px 20px;
    border: 0;
    border-radius: 12px;
    background: #2f5bea;
    color: white;
    font: 600 16px system-ui;
  }
  .word {
    --s: 40px;
    --w: 700;
    overflow-wrap: anywhere;
    font: var(--w) var(--s) / 1.1 system-ui, sans-serif;
    color: #7c2d12;
  }
  input {
    font: inherit;
  }
}
</style>
<p class="word">Hamburg</p>
<input id="t" value="Hamburg" aria-label="Text">
<input id="s" type="range" min="16" max="120" value="40" aria-label="Size">
<input id="w" type="range" min="100" max="900" step="100" value="700" aria-label="Weight">`, starter: '', test: `return ck(["loose",["js:(($('#t').value = 'Tea', $('#t').dispatchEvent(new Event('input', { bubbles: true }))), $('.word').textContent === 'Tea')","The text should follow #t.","Text #t ke saath badle."],["js:(($('#s').value = '90', $('#s').dispatchEvent(new Event('input', { bubbles: true }))), getComputedStyle($('.word')).fontSize === '90px')","#s at 90: the letters are 90px.","#s 90 par: akshar 90px."],["js:(($('#w').value = '300', $('#w').dispatchEvent(new Event('input', { bubbles: true }))), getComputedStyle($('.word')).fontWeight === '300')","#w at 300: weight 300.","#w 300 par: weight 300."]]);`, solution: `const word = document.querySelector('.word');
document.querySelector('#t').addEventListener('input', (event) => { word.textContent = event.target.value; });
document.querySelector('#s').addEventListener('input', (event) => { word.style.setProperty('--s', event.target.value + 'px'); });
document.querySelector('#w').addEventListener('input', (event) => { word.style.setProperty('--w', event.target.value); });` } },
    { h: { en: 'Drag a card', hi: 'Card kheencho' } },
    { result: 4 },
    { exercise: { task: { en: 'Pull `.box` with the mouse: on `pointerdown` remember that it is held, on `pointermove` write `--x` and `--y` (`event.pageX`, `event.pageY`, with `px`) if it is held, on `pointerup` let go. Listen on `document` for the last two.', hi: '`.box` ko mouse se kheencho: `pointerdown` par yaad rakho ki pakda hai, `pointermove` par pakda ho to `--x` aur `--y` (`event.pageX`, `event.pageY`, `px`), `pointerup` par chhodo. Aakhri do `document` par suno.' }, lang: 'js', html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui, sans-serif;
    color: #1d2433;
  }
  button {
    padding: 12px 20px;
    border: 0;
    border-radius: 12px;
    background: #2f5bea;
    color: white;
    font: 600 16px system-ui;
  }
  .field {
    height: 260px;
    border-radius: 20px;
    background: #ecfccb;
  }
  .box {
    --x: 60px;
    --y: 60px;
    position: absolute;
    left: 0;
    top: 0;
    width: 80px;
    height: 80px;
    border-radius: 18px;
    background: #4d7c0f;
    translate: calc(var(--x) - 50%) calc(var(--y) - 50%);
    cursor: grab;
    touch-action: none;
  }
}
</style>
<div class="field">
  <div class="box">
  </div>
</div>`, starter: '', test: `return ck(["loose",["js:(document.dispatchEvent(new PointerEvent('pointermove', { clientX: 200, clientY: 90 })), !$('.box').style.getPropertyValue('--x'))","Without holding nothing moves.","Bina pakde kuch na hile."],["js:($('.box').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })), document.dispatchEvent(new PointerEvent('pointermove', { clientX: 200, clientY: 90 })), $('.box').style.getPropertyValue('--x').trim() === '200px' && $('.box').style.getPropertyValue('--y').trim() === '90px')","Held, the box follows: --x 200px, --y 90px.","Pakda ho to box peeche aaye: --x 200px, --y 90px."],["js:(document.dispatchEvent(new PointerEvent('pointerup')), document.dispatchEvent(new PointerEvent('pointermove', { clientX: 10, clientY: 10 })), $('.box').style.getPropertyValue('--x').trim() === '200px')","After pointerup it stays.","pointerup ke baad wahin rahe."]]);`, solution: `const box = document.querySelector('.box');
let held = false;
box.addEventListener('pointerdown', () => { held = true; });
document.addEventListener('pointerup', () => { held = false; });
document.addEventListener('pointermove', (event) => {
  if (!held) return;
  box.style.setProperty('--x', event.pageX + 'px');
  box.style.setProperty('--y', event.pageY + 'px');
});` } },
    { h: { en: 'Copy the shadow you built', hi: 'Banayi shadow copy karo' } },
    { result: 5 },
    { exercise: { task: { en: 'Two sliders: `#y` (down) and `#b` (blur). Write the shadow `0 {y}px {b}px rgb(0 0 0 / 30%)` as `box-shadow` on `.box` and as text `box-shadow: …;` into `code`, at every input and once at the start.', hi: 'Do slider: `#y` (neeche) aur `#b` (blur). Shadow `0 {y}px {b}px rgb(0 0 0 / 30%)` `.box` par `box-shadow` aur `code` mein text `box-shadow: …;`, har input par aur ek baar shuru mein.' }, lang: 'js', html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui, sans-serif;
    color: #1d2433;
  }
  button {
    padding: 12px 20px;
    border: 0;
    border-radius: 12px;
    background: #2f5bea;
    color: white;
    font: 600 16px system-ui;
  }
  .box {
    width: 160px;
    height: 110px;
    margin: 20px;
    border-radius: 20px;
    background: #fde68a;
  }
  code {
    display: block;
    margin-top: 16px;
    padding: 12px;
    border-radius: 10px;
    background: #111827;
    color: #fde68a;
  }
}
</style>
<div class="box">
</div>
<input type="range" id="y" max="40" value="10" aria-label="Down">
<input type="range" id="b" max="80" value="30" aria-label="Blur">
<code>
</code>`, starter: '', test: `return ck(["loose",["js:$('code').textContent === 'box-shadow: 0 10px 30px rgb(0 0 0 / 30%);'","At the start: box-shadow: 0 10px 30px rgb(0 0 0 / 30%);","Shuru mein: box-shadow: 0 10px 30px rgb(0 0 0 / 30%);"],["js:(($('#y').value = '4', $('#y').dispatchEvent(new Event('input', { bubbles: true }))), $('code').textContent.includes('0 4px 30px') && getComputedStyle($('.box')).boxShadow.includes('4px 30px'))","With #y at 4 the box and the text change.","#y 4 par box aur text badlen."]]);`, solution: `const box = document.querySelector('.box');
const y = document.querySelector('#y');
const b = document.querySelector('#b');
function show() {
  const shadow = \`0 \${y.value}px \${b.value}px rgb(0 0 0 / 30%)\`;
  box.style.boxShadow = shadow;
  document.querySelector('code').textContent = \`box-shadow: \${shadow};\`;
}
y.addEventListener('input', show);
b.addEventListener('input', show);
show();` } },
  ],
};
