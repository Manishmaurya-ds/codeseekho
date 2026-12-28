export default {
  id: 'js-dom-classes',
  title: { en: 'Classes and styles', hi: 'Classes aur styles' },
  blocks: [
    { en: `The look belongs into CSS. JavaScript only switches **classes** on and off:

- \`element.classList.add('open')\`, \`.remove('open')\`, \`.toggle('open')\`, \`.contains('open')\`, \`.replace('a', 'b')\`
- \`toggle('open', isOpen)\`: on if the second value is true, off if not. Saves an \`if\`.

For values that are calculated: \`element.style.width = '50%'\` (always with a unit; names in camelCase: \`backgroundColor\`), or a CSS variable: \`element.style.setProperty('--size', '50%')\`. Reading the real, calculated look: \`getComputedStyle(element).color\`.`, hi: `Look CSS mein rehna chahiye. JavaScript sirf **classes** on-off karta hai:

- \`element.classList.add('open')\`, \`.remove('open')\`, \`.toggle('open')\`, \`.contains('open')\`, \`.replace('a', 'b')\`
- \`toggle('open', isOpen)\`: doosri value true ho toh on, warna off. Ek \`if\` bachta hai.

Calculate ki hui values: \`element.style.width = '50%'\` (hamesha unit ke saath; naam camelCase: \`backgroundColor\`), ya CSS variable: \`element.style.setProperty('--size', '50%')\`. Asli dikhne wala look padhna: \`getComputedStyle(element).color\`.` },
    { title: { en: 'Switch a light on', hi: 'Batti jalao' }, code: `const red = document.querySelector('.red');
red.classList.add('on');
console.log(red.className, red.classList.contains('on'));
red.classList.toggle('on');
console.log(red.classList.contains('on'));

const fill = document.querySelector('#fill');
fill.style.width = '40%';
console.log(fill.style.width, getComputedStyle(red).borderRadius);`, html: `<style data-cs>
@layer base {
  .light { display: inline-block; padding: 16px 18px; margin: 4px; border-radius: 12px; background: #d7dbe2; color: #555; }
  .light.on.red { background: #d92c2c; color: white; }
  .light.on.yellow { background: #f0b400; color: black; }
  .light.on.green { background: #1f9d55; color: white; }
  .bar { height: 16px; margin-top: 16px; border-radius: 8px; background: #e3e7ee; overflow: hidden; }
  .bar i { display: block; height: 100%; width: 0; background: #2563eb; transition: width .2s; }
}
</style>
<div class="light red">Red</div><div class="light yellow">Yellow</div><div class="light green">Green</div>
<div class="bar"><i id="fill"></i></div>` },
    { exercise: { task: { en: 'Switch on the green light (class `on`) and only this one.', hi: 'Sirf green light on karo (class `on`).' }, html: `<style data-cs>
@layer base {
  .light { display: inline-block; padding: 16px 18px; margin: 4px; border-radius: 12px; background: #d7dbe2; color: #555; }
  .light.on.red { background: #d92c2c; color: white; }
  .light.on.yellow { background: #f0b400; color: black; }
  .light.on.green { background: #1f9d55; color: white; }
  .bar { height: 16px; margin-top: 16px; border-radius: 8px; background: #e3e7ee; overflow: hidden; }
  .bar i { display: block; height: 100%; width: 0; background: #2563eb; transition: width .2s; }
}
</style>
<div class="light red">Red</div><div class="light yellow">Yellow</div><div class="light green">Green</div>
<div class="bar"><i id="fill"></i></div>`, starter: '', solution: `document.querySelector('.green').classList.add('on');`, test: `return jsx({"do":[["x","[...document.querySelectorAll('.on')].map((e) => e.textContent)"]]},["[\\"Green\\"]"]);` } },
    { exercise: { task: { en: 'Write `show(color)`: exactly the light with this class is on, all others are off.', hi: '`show(color)` likho: theek is class wali light on, baaki sab off.' }, html: `<style data-cs>
@layer base {
  .light { display: inline-block; padding: 16px 18px; margin: 4px; border-radius: 12px; background: #d7dbe2; color: #555; }
  .light.on.red { background: #d92c2c; color: white; }
  .light.on.yellow { background: #f0b400; color: black; }
  .light.on.green { background: #1f9d55; color: white; }
  .bar { height: 16px; margin-top: 16px; border-radius: 8px; background: #e3e7ee; overflow: hidden; }
  .bar i { display: block; height: 100%; width: 0; background: #2563eb; transition: width .2s; }
}
</style>
<div class="light red">Red</div><div class="light yellow">Yellow</div><div class="light green">Green</div>
<div class="bar"><i id="fill"></i></div>`, starter: '', solution: `function show(color) {
  for (const light of document.querySelectorAll('.light')) {
    light.classList.toggle('on', light.classList.contains(color));
  }
}`, test: `return jsx({"do":[["x","(() => { show('red'); const a = [...document.querySelectorAll('.on')].map((e) => e.textContent); show('yellow'); return [a, [...document.querySelectorAll('.on')].map((e) => e.textContent)]; })()"]]},["[[\\"Red\\"], [\\"Yellow\\"]]"]);` } },
    { exercise: { task: { en: 'Write `setProgress(percent)`: the blue bar gets this width, but never less than 0 % or more than 100 %.', hi: '`setProgress(percent)` likho: neeli bar ki width itni, par 0 % se kam ya 100 % se zyada nahi.' }, html: `<style data-cs>
@layer base {
  .light { display: inline-block; padding: 16px 18px; margin: 4px; border-radius: 12px; background: #d7dbe2; color: #555; }
  .light.on.red { background: #d92c2c; color: white; }
  .light.on.yellow { background: #f0b400; color: black; }
  .light.on.green { background: #1f9d55; color: white; }
  .bar { height: 16px; margin-top: 16px; border-radius: 8px; background: #e3e7ee; overflow: hidden; }
  .bar i { display: block; height: 100%; width: 0; background: #2563eb; transition: width .2s; }
}
</style>
<div class="light red">Red</div><div class="light yellow">Yellow</div><div class="light green">Green</div>
<div class="bar"><i id="fill"></i></div>`, starter: '', solution: `function setProgress(percent) {
  const p = Math.min(100, Math.max(0, percent));
  document.querySelector('#fill').style.width = \`\${p}%\`;
}`, test: `return jsx({"do":[["x","(() => { const f = document.querySelector('#fill'); return [30, 150, -5].map((n) => { setProgress(n); return f.style.width; }); })()"]]},["[\\"30%\\", \\"100%\\", \\"0%\\"]"]);` } },
    { exercise: { task: { en: 'Write `isOn(color)`: is this light on at the moment?', hi: '`isOn(color)` likho: kya ye light abhi on hai?' }, html: `<style data-cs>
@layer base {
  .light { display: inline-block; padding: 16px 18px; margin: 4px; border-radius: 12px; background: #d7dbe2; color: #555; }
  .light.on.red { background: #d92c2c; color: white; }
  .light.on.yellow { background: #f0b400; color: black; }
  .light.on.green { background: #1f9d55; color: white; }
  .bar { height: 16px; margin-top: 16px; border-radius: 8px; background: #e3e7ee; overflow: hidden; }
  .bar i { display: block; height: 100%; width: 0; background: #2563eb; transition: width .2s; }
}
</style>
<div class="light red">Red</div><div class="light yellow">Yellow</div><div class="light green">Green</div>
<div class="bar"><i id="fill"></i></div>`, starter: '', solution: `function isOn(color) {
  return document.querySelector(\`.\${color}\`).classList.contains('on');
}`, test: `return jsx({"do":[["x","(() => { const a = isOn('red'); document.querySelector('.red').classList.add('on'); return [a, isOn('red')]; })()"]]},["[false, true]"]);` } },
    { quiz: [{ q: { en: `Why \`classList.toggle('dark')\` and not \`element.style.background = 'black'; element.style.color = …\`?`, hi: `\`element.style.background = 'black' …\` ki jagah \`classList.toggle('dark')\` kyun?` }, options: [{ en: 'The look stays in the CSS, and one word switches everything', hi: 'Look CSS mein rehta hai, ek shabd sab switch karta hai' }, { en: 'It is the only way that works', hi: 'Sirf yahi chalta hai' }, { en: 'Styles are forbidden', hi: 'Styles mana hain' }], answer: 0, why: { en: 'Designers can change the look later without touching the program.', hi: 'Designer baad mein program chhue bina look badal sakta hai.' } }] },
  ],
};
