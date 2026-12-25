export default {
  id: 'subgrids',
  title: { en: 'Cards whose lines match: subgrid', hi: 'Cards jinki lines milti hain: subgrid' },
  blocks: [
    { en: 'Three cards next to each other: one title has two lines, and already all prices stand at different heights. `subgrid` solves it: the card takes over the rows of the outer grid, so title stands next to title, price next to price.', hi: 'Teen cards saath-saath: ek title do line ka, aur saare daam alag oonchai par. `subgrid` isse suljhata hai: card bahar ke grid ki row le leta hai, title title ke barabar, daam daam ke barabar.' },
    { title: { en: 'Title, text and price on common lines', hi: 'Title, text, daam ek line par' }, code: `.shop article {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
}`, html: `<style data-cs>
@layer base {
  .shop { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .shop article { background: #fff0c2; padding: 10px; } .shop h3, .shop p { margin: 0; }
}
</style>
<div class="shop">
  <article><h3>Cup</h3><p>Red clay.</p><b>₹350</b></article>
  <article><h3>Large bowl for soup and other sorrows</h3><p>Fired twice.</p><b>₹480</b></article>
  <article><h3>Jug</h3><p>One litre of water, or a small storm.</p><b>₹900</b></article>
</div>` },
    { how: { en: `1. The card itself is a grid.
2. It takes three rows of the outer grid.
3. \`subgrid\` means: do not make own rows, use these three.`, hi: `1. Card khud grid hai.
2. Bahar ke grid ki teen row leta hai.
3. \`subgrid\` yaani: apni row mat banao, ye teen use karo.` } },
    { exercise: { task: { en: 'The same, but with only `4px` between the three rows inside of the card: `row-gap: 4px`.', hi: 'Wahi, par card ke andar teen row ke beech sirf `4px`: `row-gap: 4px`.' }, html: `<style data-cs>
@layer base {
  .shop { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .shop article { background: #fff0c2; padding: 10px; } .shop h3, .shop p { margin: 0; }
}
</style>
<div class="shop">
  <article><h3>Cup</h3><p>Red clay.</p><b>₹350</b></article>
  <article><h3>Large bowl for soup and other sorrows</h3><p>Fired twice.</p><b>₹480</b></article>
  <article><h3>Jug</h3><p>One litre of water, or a small storm.</p><b>₹900</b></article>
</div>`, starter: '', test: 'return sheet(".shop article {\\n  display: grid;\\n  grid-row: span 3;\\n  grid-template-rows: subgrid;\\n  row-gap: 4px;\\n}");', solution: `.shop article {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  row-gap: 4px;
}` } },
    { exercise: { task: { en: 'Now with columns: `.shop` has the columns `auto 1fr auto`, each article goes over all three (`1 / -1`) and takes them over: `grid-template-columns: subgrid`.', hi: 'Ab column ke saath: `.shop` ke column `auto 1fr auto`, har article teeno par (`1 / -1`) aur unhe le: `grid-template-columns: subgrid`.' }, html: `<style data-cs>
@layer base {
  .shop { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .shop article { background: #fff0c2; padding: 10px; } .shop h3, .shop p { margin: 0; }
}
</style>
<div class="shop">
  <article><h3>Cup</h3><p>Red clay.</p><b>₹350</b></article>
  <article><h3>Large bowl for soup and other sorrows</h3><p>Fired twice.</p><b>₹480</b></article>
  <article><h3>Jug</h3><p>One litre of water, or a small storm.</p><b>₹900</b></article>
</div>`, starter: '', test: 'return sheet(".shop {\\n  grid-template-columns: auto 1fr auto;\\n}\\n.shop article {\\n  display: grid;\\n  grid-column: 1 / -1;\\n  grid-template-columns: subgrid;\\n}");', solution: `.shop {
  grid-template-columns: auto 1fr auto;
}
.shop article {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: subgrid;
}` } },
  ],
};
