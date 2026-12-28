export default {
  id: 'js-modules-more',
  title: { en: 'Re-export, dynamic import, live bindings', hi: 'Re-export, dynamic import, live bindings' },
  blocks: [
    { en: `- **Index file**: \`export { a } from './a.js'; export * from './b.js';\` collects many modules behind one door.
- **Dynamic import**: \`const { draw } = await import('./chart.js')\` loads a module only when it is needed. The start of the page gets faster (**code splitting**).
- **Live bindings**: an imported name always shows the current value of the module, but only the module itself can change it.
- \`import data from './data.json' with { type: 'json' }\`: JSON as a module.
- \`import.meta.url\`: the address of the module. \`import.meta.resolve(…)\`.
- **Circles** (a imports b, b imports a) work only if nothing is needed at once. Better: move the shared part into a third file.`, hi: `- **Index file**: \`export { a } from './a.js'; export * from './b.js';\` kai modules ek darwaze ke peeche.
- **Dynamic import**: \`const { draw } = await import('./chart.js')\` module tabhi load jab chahiye. Page jaldi shuru (**code splitting**).
- **Live bindings**: import kiya naam hamesha module ki current value dikhata hai, par sirf module khud badal sakta hai.
- \`import data from './data.json' with { type: 'json' }\`: JSON module ki tarah.
- \`import.meta.url\`: module ka address. \`import.meta.resolve(…)\`.
- **Circles** (a b ko, b a ko import kare) tabhi chalte hain jab turant kuch na chahiye. Behtar: common hissa teesri file mein.` },
    { title: { en: 'Loaded only when needed', hi: 'Zaroorat par hi load' }, code: `import { count, up } from './counter.js';
import cities from './cities.json' with { type: 'json' };

console.log(count);
up();
console.log(count, cities.Pune);

console.log('before');
const { draw } = await import('./chart.js');
console.log(draw(5));`, html: `<script type="text/plain" data-file="counter.js">
export let count = 0;
export function up() { count++; }
</script>
<script type="text/plain" data-file="chart.js">
console.log('chart.js is loaded now');
export const draw = (n) => '#'.repeat(n);
</script>
<script type="text/plain" data-file="cities.json">{ "Pune": 7, "Goa": 2 }</script>
<script type="text/plain" data-file="index.js">
export { draw } from './chart.js';
export * from './counter.js';
export { default as cities } from './city-list.js';
</script>
<script type="text/plain" data-file="city-list.js">export default ['Pune', 'Goa'];</script>` },
    { exercise: { task: { en: `Import \`up\`, \`count\` and \`cities\` from the index file \`./index.js\` in one line, call \`up()\` twice and print \`count\` and the number of cities.

Output:

\`\`\`
chart.js is loaded now
2 2
\`\`\``, hi: `Index file \`./index.js\` se \`up\`, \`count\`, \`cities\` ek line mein import karo, \`up()\` do baar, phir \`count\` aur cities ki ginti print karo.

Output:

\`\`\`
chart.js is loaded now
2 2
\`\`\`` }, html: `<script type="text/plain" data-file="counter.js">
export let count = 0;
export function up() { count++; }
</script>
<script type="text/plain" data-file="chart.js">
console.log('chart.js is loaded now');
export const draw = (n) => '#'.repeat(n);
</script>
<script type="text/plain" data-file="cities.json">{ "Pune": 7, "Goa": 2 }</script>
<script type="text/plain" data-file="index.js">
export { draw } from './chart.js';
export * from './counter.js';
export { default as cities } from './city-list.js';
</script>
<script type="text/plain" data-file="city-list.js">export default ['Pune', 'Goa'];</script>`, starter: '', solution: `import { up, count, cities } from './index.js';
up();
up();
console.log(count, cities.length);`, expect: `chart.js is loaded now
2 2` } },
    { exercise: { task: { en: 'Load `./chart.js` only if `show` is true, with a dynamic import, and print `draw(3)`.', hi: '`./chart.js` tabhi load karo jab `show` true ho, dynamic import se, aur `draw(3)` print karo.' }, html: `<script type="text/plain" data-file="counter.js">
export let count = 0;
export function up() { count++; }
</script>
<script type="text/plain" data-file="chart.js">
console.log('chart.js is loaded now');
export const draw = (n) => '#'.repeat(n);
</script>
<script type="text/plain" data-file="cities.json">{ "Pune": 7, "Goa": 2 }</script>
<script type="text/plain" data-file="index.js">
export { draw } from './chart.js';
export * from './counter.js';
export { default as cities } from './city-list.js';
</script>
<script type="text/plain" data-file="city-list.js">export default ['Pune', 'Goa'];</script>`, starter: 'const show = true;', solution: `const show = true;
if (show) {
  const chart = await import('./chart.js');
  console.log(chart.draw(3));
}
await null;`, test: 'return jsx({"do":[["out",""]],"src":[["/import\\\\(/","Use import( … )","import( … ) use karo"]]},["\\"chart.js is loaded now\\\\n###\\""]);' } },
    { quiz: [{ q: { en: 'Somebody writes `count = 5` for an imported `count`. What happens?', hi: 'Koi import kiye `count` par `count = 5` likhe toh?' }, options: [{ en: 'TypeError: imports are read-only', hi: 'TypeError: imports read-only' }, { en: 'It changes everywhere', hi: 'Har jagah badal jaata hai' }, { en: 'Only the own copy changes', hi: 'Sirf apni copy badalti hai' }], answer: 0, why: { en: 'Only the module that owns the variable may change it.', hi: 'Sirf jis module ka variable hai wahi badal sakta hai.' } }, { q: { en: 'A big editor is needed by one of a hundred visitors. How do you load it?', hi: 'Bada editor sau mein se ek visitor ko chahiye. Kaise load karoge?' }, options: [{ en: 'With a normal import at the top', hi: 'Upar normal import se' }, { en: `With \`await import('./editor.js')\` at the click`, hi: `Click par \`await import('./editor.js')\` se` }, 'With `eval`'], answer: 1, why: { en: `The other 99 don't load it at all.`, hi: 'Baaki 99 use load hi nahi karte.' } }] },
  ],
};
