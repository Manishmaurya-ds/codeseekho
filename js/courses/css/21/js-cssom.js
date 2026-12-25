export default {
  id: 'js-cssom',
  title: { en: 'CSS as objects: the CSSOM', hi: 'Object ke roop mein CSS: CSSOM' },
  blocks: [
    { en: `For the browser every stylesheet is a list of objects. You can read, add and take away rules.

| You write | What it does |
|---|---|
| \`document.styleSheets\` | all stylesheets |
| \`sheet.cssRules\` | the rules in one |
| \`sheet.insertRule('p { color: red }')\` | adds a rule |
| \`new CSSStyleSheet()\` | a new sheet, without a \`<style>\` element |
| \`document.adoptedStyleSheets\` | the list of such sheets that are in use |
| \`CSS.supports('display', 'grid')\` | does the browser know it? |
| \`CSS.escape('2nd')\` | makes any text safe for a selector |`, hi: `Browser ke liye har stylesheet objects ki list hai. Rules padh, jod, hata sakte ho.

| Tum likhte ho | Kya karta hai |
|---|---|
| \`document.styleSheets\` | saari stylesheets |
| \`sheet.cssRules\` | ek ke rules |
| \`sheet.insertRule('p { color: red }')\` | rule jodta hai |
| \`new CSSStyleSheet()\` | nayi sheet, bina \`<style>\` element |
| \`document.adoptedStyleSheets\` | aisi use ho rahi sheets ki list |
| \`CSS.supports('display', 'grid')\` | browser jaanta hai? |
| \`CSS.escape('2nd')\` | kisi bhi text ko selector ke layak |` },
    { exercise: { task: { en: `Make a sheet with \`new CSSStyleSheet()\`, fill it with \`replaceSync('.line { color: crimson; }')\` and put it into \`document.adoptedStyleSheets\`.`, hi: `\`new CSSStyleSheet()\` se sheet banao, \`replaceSync('.line { color: crimson; }')\` se bharo, \`document.adoptedStyleSheets\` mein daalo.` }, lang: 'js', html: '<p class="line">One</p><p class="line">Two</p><section id="2nd">Second</section>', starter: '', test: `return ck(["loose",["js:$$('.line').every((p) => getComputedStyle(p).color === 'rgb(220, 20, 60)')","Both lines should be crimson","Dono lines crimson hon"],["js:document.adoptedStyleSheets.length === 1","Use adoptedStyleSheets","adoptedStyleSheets use karo"]]);`, solution: `const sheet = new CSSStyleSheet();
sheet.replaceSync('.line { color: crimson; }');
document.adoptedStyleSheets = [sheet];` } },
    { exercise: { task: { en: 'An id may begin with a digit, but the selector `#2nd` is broken. Find it with `CSS.escape` and give it the class `found`.', hi: 'Id digit se shuru ho sakti hai, par selector `#2nd` toota hai. `CSS.escape` se dhoondho aur class `found` do.' }, lang: 'js', html: '<p class="line">One</p><p class="line">Two</p><section id="2nd">Second</section>', starter: '', test: `return ck(["loose",["js:document.getElementById('2nd').matches('.found')","The section should have the class found","section par class found ho"],["src:/CSS\\\\.escape/","Use CSS.escape","CSS.escape use karo"]]);`, solution: `const id = '2nd';
document.querySelector('#' + CSS.escape(id)).classList.add('found');` } },
    { exercise: { task: { en: 'Print two lines: does the browser know `display: grid`? Does it know `display: spaghetti`? (`CSS.supports`)', hi: 'Do lines print karo: browser `display: grid` jaanta hai? `display: spaghetti`? (`CSS.supports`)' }, lang: 'js', expect: `true
false`, html: '<p class="line">One</p><p class="line">Two</p><section id="2nd">Second</section>', starter: '', solution: `console.log(CSS.supports('display', 'grid'));
console.log(CSS.supports('display', 'spaghetti'));` } },
    { exercise: { task: { en: `Register a variable with a type, so that it can move softly: \`CSS.registerProperty\` with \`name: '--turn'\`, \`syntax: '<angle>'\`, \`inherits: false\`, \`initialValue: '0deg'\`. Then print the value of \`--turn\` of the first \`.line\`.`, hi: `Type wala variable register karo, taaki naram badle: \`CSS.registerProperty\`, \`name: '--turn'\`, \`syntax: '<angle>'\`, \`inherits: false\`, \`initialValue: '0deg'\`. Phir pehli \`.line\` ka \`--turn\` print karo.` }, lang: 'js', expect: '0deg', html: '<p class="line">One</p><p class="line">Two</p><section id="2nd">Second</section>', starter: '', solution: `CSS.registerProperty({ name: '--turn', syntax: '<angle>', inherits: false, initialValue: '0deg' });
const line = document.querySelector('.line');
console.log(getComputedStyle(line).getPropertyValue('--turn'));` } },
  ],
};
