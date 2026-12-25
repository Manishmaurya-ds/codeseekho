export default {
  id: 'js-highlight-paint',
  title: { en: 'Mark words, paint with a program', hi: 'Shabd mark karo, program se rango' },
  blocks: [
    { en: `Two special doors between script and CSS:

**Custom highlights**: colour parts of a text without changing the HTML. JavaScript names a range, CSS styles it with \`::highlight(name)\`.

**Houdini paint**: a small program paints backgrounds, \`background: paint(dots)\`. Chrome and Edge know it.`, hi: `Script aur CSS ke beech do khaas darwaze:

**Custom highlights**: HTML badle bina text ke hisse rango. JavaScript range ko naam deta hai, CSS \`::highlight(naam)\` se style karti hai.

**Houdini paint**: chhota program background rangta hai, \`background: paint(dots)\`. Chrome aur Edge jaante hain.` },
    { title: { en: 'Mark every "wind"', hi: 'Har "wind" mark karo' }, code: `const node = document.querySelector('#text').firstChild;
const ranges = [];
for (const hit of node.data.matchAll(/wind/g)) {
  const range = new Range();
  range.setStart(node, hit.index);
  range.setEnd(node, hit.index + 4);
  ranges.push(range);
}
CSS.highlights.set('found', new Highlight(...ranges));`, lang: 'js', html: `<style data-cs>
@layer base {
  ::highlight(found) { background: gold; }
}
</style>
<p id="text">The boat waits for the wind, the wind waits for nobody.</p>` },
    { how: { en: 'The HTML stays untouched, there is no `<mark>` anywhere. This is how good search fields inside of a page work.', hi: 'HTML waisa hi, kahin `<mark>` nahi. Page ke andar ke achhe search aise hi chalte hain.' } },
    { exercise: { task: { en: 'Mark every `waits` under the name `found`.', hi: 'Har `waits` ko naam `found` se mark karo.' }, lang: 'js', html: `<style data-cs>
@layer base {
  ::highlight(found) { background: gold; }
}
</style>
<p id="text">The boat waits for the wind, the wind waits for nobody.</p>`, starter: '', test: `return ck(["loose",["js:CSS.highlights.has('found')","CSS.highlights needs the name found","CSS.highlights mein naam found ho"],["js:[...CSS.highlights.get('found')].map((r) => r.toString()).join() === 'waits,waits'","Both words waits should be marked","Dono waits mark hon"]]);`, solution: `const node = document.querySelector('#text').firstChild;
const marks = new Highlight();
for (const hit of node.data.matchAll(/waits/g)) {
  const range = new Range();
  range.setStart(node, hit.index);
  range.setEnd(node, hit.index + 5);
  marks.add(range);
}
CSS.highlights.set('found', marks);` } },
    { title: { en: 'A painter in its own file', hi: 'Apni file mein painter' }, code: `// dots.js
registerPaint('dots', class {
  static get inputProperties() { return ['--dot-size', '--dot-color']; }
  paint(ctx, size, props) {
    const r = parseFloat(props.get('--dot-size')) || 4;
    ctx.fillStyle = props.get('--dot-color').toString() || 'gold';
    for (let x = r * 2; x < size.width; x += r * 5) {
      for (let y = r * 2; y < size.height; y += r * 5) {
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      }
    }
  }
});

// page.js
if ('paintWorklet' in CSS) CSS.paintWorklet.addModule('dots.js');

// page.css:  .card { --dot-size: 5; background: ivory; background: paint(dots); }`, run: false, lang: 'js' },
    { how: { en: 'For other browsers the line before it counts: `ivory`. Nothing breaks.', hi: 'Baaki browser ke liye pehli line: `ivory`. Kuch nahi toot-ta.' } },
  ],
};
