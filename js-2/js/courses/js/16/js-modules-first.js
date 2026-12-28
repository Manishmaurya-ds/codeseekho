export default {
  id: 'js-modules-first',
  title: { en: 'Modules: a program in several files', hi: 'Modules: kai files ka program' },
  blocks: [
    { en: `A real program has hundreds of files. Each file is a **module** with a scope of its own: nothing leaks out by accident.

- \`export\` offers something: \`export function add(a, b) { … }\`, \`export const PI = 3.14;\`
- \`import { add } from './math.js'\` gets it. The names must be the same; \`import { add as plus }\` renames.
- **One** thing per file can be the default: \`export default class Cart { … }\` → \`import Cart from './cart.js'\` (without braces, any name).
- Everything: \`import * as math from './math.js'\` → \`math.add(1, 2)\`
- On a page: \`<script type="module" src="main.js"></script>\`

Modules run once, however often they are imported, are always strict, and wait until the page has been read. In this lesson the other files stand in the panel "The HTML of this page" as \`data-file\`.`, hi: `Asli program mein saikdon files hoti hain. Har file apne scope wala **module** hai: kuch galti se bahar nahi nikalta.

- \`export\` kuch deta hai: \`export function add(a, b) { … }\`, \`export const PI = 3.14;\`
- \`import { add } from './math.js'\` leta hai. Naam same hone chahiye; \`import { add as plus }\` naam badalta hai.
- File ki **ek** cheez default ho sakti hai: \`export default class Cart { … }\` → \`import Cart from './cart.js'\` (bina braces, koi bhi naam).
- Sab: \`import * as math from './math.js'\` → \`math.add(1, 2)\`
- Page par: \`<script type="module" src="main.js"></script>\`

Modules ek hi baar chalte hain, kitni bhi baar import ho, hamesha strict, aur page padhe jaane tak rukte hain. Is lesson mein doosri files panel "The HTML of this page" mein \`data-file\` ke saath hain.` },
    { title: { en: 'Three files', hi: 'Teen files' }, code: `import double, { PI, area as circleArea } from './math.js';
import * as people from './names.js';
import { count } from './names.js';

console.log(PI, circleArea(2).toFixed(2), double(21));
console.log(people.names.join(' and '), people.count === count, count());`, html: `<script type="text/plain" data-file="math.js">
export const PI = 3.14159;
export function area(r) { return PI * r * r; }
export default function double(n) { return n * 2; }
</script>
<script type="text/plain" data-file="names.js">
import double from './math.js';
console.log('names.js runs once');
export const names = ['Asha', 'Dev'];
export const count = () => double(names.length);
</script>` },
    { exercise: { task: { en: 'Import `names` from `./names.js` and print the last name.', hi: '`./names.js` se `names` import karo aur aakhri naam print karo.' }, html: `<script type="text/plain" data-file="math.js">
export const PI = 3.14159;
export function area(r) { return PI * r * r; }
export default function double(n) { return n * 2; }
</script>
<script type="text/plain" data-file="names.js">
import double from './math.js';
console.log('names.js runs once');
export const names = ['Asha', 'Dev'];
export const count = () => double(names.length);
</script>`, starter: '', solution: `import { names } from './names.js';
console.log(names.at(-1));`, test: 'return jsx({"do":[["out",""]],"src":[["/import/","Use import","import use karo"]]},["\\"names.js runs once\\\\nDev\\""]);' } },
    { exercise: { task: { en: 'Import the default function of `./math.js` under the name `twice` and print `twice(50)`.', hi: '`./math.js` ka default function `twice` naam se import karo aur `twice(50)` print karo.' }, html: `<script type="text/plain" data-file="math.js">
export const PI = 3.14159;
export function area(r) { return PI * r * r; }
export default function double(n) { return n * 2; }
</script>
<script type="text/plain" data-file="names.js">
import double from './math.js';
console.log('names.js runs once');
export const names = ['Asha', 'Dev'];
export const count = () => double(names.length);
</script>`, starter: '', solution: `import twice from './math.js';
console.log(twice(50));`, test: `return jsx({"do":[["out",""]],"src":[["/import\\\\s+twice/","import twice from './math.js'","import twice from './math.js'"]]},["\\"100\\""]);` } },
    { exercise: { task: { en: 'Import `area` under the name `circle` and print `circle(1)`.', hi: '`area` ko `circle` naam se import karo aur `circle(1)` print karo.' }, html: `<script type="text/plain" data-file="math.js">
export const PI = 3.14159;
export function area(r) { return PI * r * r; }
export default function double(n) { return n * 2; }
</script>
<script type="text/plain" data-file="names.js">
import double from './math.js';
console.log('names.js runs once');
export const names = ['Asha', 'Dev'];
export const count = () => double(names.length);
</script>`, starter: '', solution: `import { area as circle } from './math.js';
console.log(circle(1));`, test: 'return jsx({"do":[["out",""]],"src":[["/area\\\\s+as\\\\s+circle/","Rename with as","as se naam badlo"]]},["\\"3.14159\\""]);' } },
    { exercise: { task: { en: `Now you write a module yourself: export the function \`greet(name)\` (\`'Hello Asha'\`) and the constant \`VERSION\` with \`'1.0'\`.`, hi: `Ab khud module likho: function \`greet(name)\` (\`'Hello Asha'\`) aur constant \`VERSION\` = \`'1.0'\` export karo.` }, starter: '', solution: `export const VERSION = '1.0';
export function greet(name) {
  return \`Hello \${name}\`;
}`, test: `return jsx({"do":[["x","exports.greet('Asha')"],["x","exports.VERSION"]]},["\\"Hello Asha\\"","\\"1.0\\""]);` } },
    { exercise: { task: { en: 'Export a class `Counter` (method `up()`, property `n` from 0) as the **default** of the file.', hi: 'Class `Counter` (method `up()`, property `n` 0 se) file ka **default** export karo.' }, starter: '', solution: `export default class Counter {
  n = 0;
  up() {
    this.n++;
  }
}`, test: 'return jsx({"do":[["x","(() => { const c = new exports.default(); c.up(); c.up(); return c.n; })()"]]},["2"]);' } },
    { exercise: { task: { en: '`secret` should stay inside of the module. Export only `check(text)`, which compares with it.', hi: '`secret` module ke andar rahe. Sirf `check(text)` export karo jo usse compare kare.' }, starter: `const secret = 'open sesame';`, solution: `const secret = 'open sesame';
export function check(text) {
  return text === secret;
}`, test: `return jsx({"do":[["x","[exports.check('open sesame'), exports.check('x')]"],["x","Object.keys(exports)"]]},["[true, false]","[\\"check\\"]"]);` } },
    { quiz: [{ q: { en: 'What is right for `export default function run() {}`?', hi: '`export default function run() {}` ke liye sahi?' }, options: [`\`import { run } from './run.js'\``, `\`import run from './run.js'\``, `\`import * run from './run.js'\``], answer: 1, why: { en: 'The default comes without braces and may get any name.', hi: 'Default bina braces, koi bhi naam.' } }, { q: { en: 'A module is imported by five files. How often does its code run?', hi: 'Module paanch files import karti hain. Code kitni baar chalta hai?' }, options: [{ en: 'Once', hi: 'Ek baar' }, { en: 'Five times', hi: 'Paanch baar' }], answer: 0, why: { en: 'All five share the same values. That is why a module is also a place for shared state.', hi: 'Paancho same values share karte hain. Isliye module shared state ki jagah bhi hai.' } }] },
  ],
};
