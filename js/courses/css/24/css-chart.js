export default {
  id: 'css-chart',
  title: { en: 'Charts', hi: 'Charts' },
  blocks: [
    { en: 'Numbers become pictures. The values stand in the HTML as variables, the CSS draws.', hi: 'Number picture ban jaate hain. Values HTML mein variable hain, CSS banati hai.' },
    { h: { en: 'Standing columns', hi: 'Khade columns' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.g\`**: its children side by side, all stand at the bottom, \`12px\` between them, \`200px\` high, at most \`320px\` wide, no margin, no padding, no points
- **\`.g li\`**: a grid, all stand at the bottom, flex \`1\`, \`var(--v)\` high, \`8px\` air below, padding and border count into the width, corners \`10px 10px 0 0\`, ground \`linear-gradient(#a78bfa, #6d28d9)\`, letters \`white\`, text in the middle`, hi: `Design sheet:

- **\`.g\`**: bachche saath-saath, sab neeche khade, beech mein \`12px\`, \`200px\` ooncha, zyada se zyada \`320px\` chauda, bina margin, bina padding, bina points
- **\`.g li\`**: ek grid, sab neeche khade, flex \`1\`, \`var(--v)\` ooncha, neeche \`8px\` hawa, padding aur border chaudai mein gine, kone \`10px 10px 0 0\`, zameen \`linear-gradient(#a78bfa, #6d28d9)\`, akshar \`white\`, text beech mein` }, html: `<style data-cs>
@layer base {
  body {
    font: 15px/1.4 system-ui;
  }
}
</style>
<ol class="g">
  <li style="--v: 60%">Mon</li>
  <li style="--v: 90%">Tue</li>
  <li style="--v: 40%">Wed</li>
  <li style="--v: 75%">Thu</li>
</ol>`, starter: `.g {

}
.g li {

}`, test: 'return sheet(".g {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 12px;\\n  height: 200px;\\n  max-width: 320px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\n.g li {\\n  display: grid;\\n  align-items: end;\\n  flex: 1;\\n  height: var(--v);\\n  padding-bottom: 8px;\\n  box-sizing: border-box;\\n  border-radius: 10px 10px 0 0;\\n  background: linear-gradient(#a78bfa, #6d28d9);\\n  color: white;\\n  text-align: center;\\n}");', solution: `.g {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  height: 200px;
  max-width: 320px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.g li {
  display: grid;
  align-items: end;
  flex: 1;
  height: var(--v);
  padding-bottom: 8px;
  box-sizing: border-box;
  border-radius: 10px 10px 0 0;
  background: linear-gradient(#a78bfa, #6d28d9);
  color: white;
  text-align: center;
}`, hint: { en: 'Properties you need: `display`, `align-items`, `gap`, `height`, `max-width`, `margin`, `padding`, `list-style`, `flex`, `padding-bottom`, `box-sizing`, `border-radius`, `background`, `color`, `text-align`', hi: 'Ye properties lagengi: `display`, `align-items`, `gap`, `height`, `max-width`, `margin`, `padding`, `list-style`, `flex`, `padding-bottom`, `box-sizing`, `border-radius`, `background`, `color`, `text-align`' } } },
    { h: { en: 'Lying bars with values', hi: 'Value wale lete bars' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.g\`**: a grid, \`10px\` between them, at most \`340px\` wide, no margin, no padding, no points, \`counter-reset: v\`
- **\`.g li\`**: \`calc(var(--v) * 1%)\` wide, at least \`fit-content\` wide, \`9px 14px\` air inside, padding and border count into the width, corners \`0 99px 99px 0\`, ground \`#fb923c\`, letters \`#431407\`, weight \`600\`, \`counter-set: v var(--v)\`
- **\`.g li::after\`**: content \`" " counter(v) "%"\``, hi: `Design sheet:

- **\`.g\`**: ek grid, beech mein \`10px\`, zyada se zyada \`340px\` chauda, bina margin, bina padding, bina points, \`counter-reset: v\`
- **\`.g li\`**: \`calc(var(--v) * 1%)\` chauda, kam se kam \`fit-content\` chauda, andar \`9px 14px\` hawa, padding aur border chaudai mein gine, kone \`0 99px 99px 0\`, zameen \`#fb923c\`, akshar \`#431407\`, motai \`600\`, \`counter-set: v var(--v)\`
- **\`.g li::after\`**: content \`" " counter(v) "%"\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 15px/1.4 system-ui;
  }
}
</style>
<ul class="g">
  <li style="--v: 82">Tea</li>
  <li style="--v: 57">Coffee</li>
  <li style="--v: 24">Lassi</li>
</ul>`, starter: '', test: 'return sheet(".g {\\n  display: grid;\\n  gap: 10px;\\n  max-width: 340px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n  counter-reset: v;\\n}\\n.g li {\\n  width: calc(var(--v) * 1%);\\n  min-width: fit-content;\\n  padding: 9px 14px;\\n  box-sizing: border-box;\\n  border-radius: 0 99px 99px 0;\\n  background: #fb923c;\\n  color: #431407;\\n  font-weight: 600;\\n  counter-set: v var(--v);\\n}\\n.g li::after {\\n  content: \\" \\" counter(v) \\"%\\";\\n}");', solution: `.g {
  display: grid;
  gap: 10px;
  max-width: 340px;
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: v;
}
.g li {
  width: calc(var(--v) * 1%);
  min-width: fit-content;
  padding: 9px 14px;
  box-sizing: border-box;
  border-radius: 0 99px 99px 0;
  background: #fb923c;
  color: #431407;
  font-weight: 600;
  counter-set: v var(--v);
}
.g li::after {
  content: " " counter(v) "%";
}`, hint: { en: 'Properties you need: `display`, `gap`, `max-width`, `margin`, `padding`, `list-style`, `counter-reset`, `width`, `min-width`, `box-sizing`, `border-radius`, `background`, `color`, `font-weight`, `counter-set`, `content`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `margin`, `padding`, `list-style`, `counter-reset`, `width`, `min-width`, `box-sizing`, `border-radius`, `background`, `color`, `font-weight`, `counter-set`, `content`' } } },
    { h: { en: 'Pie with a legend', hi: 'Pie chart' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.g\`**: its children side by side, middle from top to bottom, \`20px\` between them, no margin
- **\`.g i\`**: \`140px\` wide, \`140px\` high, round as a circle, ground \`conic-gradient(#0f766e 0 33.3%, #f59e0b 0 70.8%, #e11d48 0)\``, hi: `Design sheet:

- **\`.g\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`20px\`, bina margin
- **\`.g i\`**: \`140px\` chauda, \`140px\` ooncha, gol, circle jaisa, zameen \`conic-gradient(#0f766e 0 33.3%, #f59e0b 0 70.8%, #e11d48 0)\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 15px/1.4 system-ui;
  }
}
</style>
<figure class="g">
  <i>
  </i>
  <figcaption>Sleep 8, work 9, tea 7</figcaption>
</figure>`, starter: '', test: 'return sheet(".g {\\n  display: flex;\\n  align-items: center;\\n  gap: 20px;\\n  margin: 0;\\n}\\n.g i {\\n  width: 140px;\\n  height: 140px;\\n  border-radius: 50%;\\n  background: conic-gradient(#0f766e 0 33.3%, #f59e0b 0 70.8%, #e11d48 0);\\n}");', solution: `.g {
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 0;
}
.g i {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: conic-gradient(#0f766e 0 33.3%, #f59e0b 0 70.8%, #e11d48 0);
}`, hint: { en: 'Properties you need: `display`, `align-items`, `gap`, `margin`, `width`, `height`, `border-radius`, `background`', hi: 'Ye properties lagengi: `display`, `align-items`, `gap`, `margin`, `width`, `height`, `border-radius`, `background`' } } },
    { h: { en: 'Half ring like a speedometer', hi: 'Speedometer' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.g\`**: the reference for what lies on it, what sticks out is cut off, \`220px\` wide, \`110px\` high
- **\`.g::before\`**: content \`""\`, a line of its own (block), \`220px\` wide, \`220px\` high, round as a circle, ground \`conic-gradient(from 270deg, #16a34a 0 115deg, #e5e7eb 115deg 180deg, transparent 0)\`, mask \`radial-gradient(farthest-side, transparent 72%, black 73%)\`
- **\`.g b\`**: lies freely on its parent, distance to the edges \`auto 0 0\`, text in the middle, letters \`44px\` big, line height \`1\``, hi: `Design sheet:

- **\`.g\`**: uske upar wali cheezon ka sandarbh, jo bahar nikle wo kata, \`220px\` chauda, \`110px\` ooncha
- **\`.g::before\`**: content \`""\`, apni alag line (block), \`220px\` chauda, \`220px\` ooncha, gol, circle jaisa, zameen \`conic-gradient(from 270deg, #16a34a 0 115deg, #e5e7eb 115deg 180deg, transparent 0)\`, mask \`radial-gradient(farthest-side, transparent 72%, black 73%)\`
- **\`.g b\`**: parent par aazaad, kinaron se \`auto 0 0\`, text beech mein, akshar \`44px\` bade, line height \`1\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 15px/1.4 system-ui;
  }
}
</style>
<div class="g">
  <b>64</b>
</div>`, starter: `.g {

}
.g::before {

}
.g b {

}`, test: 'return sheet(".g {\\n  position: relative;\\n  overflow: hidden;\\n  width: 220px;\\n  height: 110px;\\n}\\n.g::before {\\n  content: \\"\\";\\n  display: block;\\n  width: 220px;\\n  height: 220px;\\n  border-radius: 50%;\\n  background: conic-gradient(from 270deg, #16a34a 0 115deg, #e5e7eb 115deg 180deg, transparent 0);\\n  mask: radial-gradient(farthest-side, transparent 72%, black 73%);\\n}\\n.g b {\\n  position: absolute;\\n  inset: auto 0 0;\\n  text-align: center;\\n  font-size: 44px;\\n  line-height: 1;\\n}");', solution: `.g {
  position: relative;
  overflow: hidden;
  width: 220px;
  height: 110px;
}
.g::before {
  content: "";
  display: block;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: conic-gradient(from 270deg, #16a34a 0 115deg, #e5e7eb 115deg 180deg, transparent 0);
  mask: radial-gradient(farthest-side, transparent 72%, black 73%);
}
.g b {
  position: absolute;
  inset: auto 0 0;
  text-align: center;
  font-size: 44px;
  line-height: 1;
}`, hint: { en: 'Properties you need: `position`, `overflow`, `width`, `height`, `content`, `display`, `border-radius`, `background`, `mask`, `inset`, `text-align`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `position`, `overflow`, `width`, `height`, `content`, `display`, `border-radius`, `background`, `mask`, `inset`, `text-align`, `font-size`, `line-height`' } } },
    { h: { en: 'Line from points', hi: 'Points se line' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.g\`**: \`180px\` high, line below \`2px solid #334155\`, ground \`linear-gradient(#60a5fa, rgb(96 165 250 / 10%))\`, cut out with \`polygon(0 80%, 16% 55%, 33% 64%, 50% 30%, 66% 42%, 83% 12%, 100% 22%, 100% 100%, 0 100%)\``, hi: `Design sheet:

- **\`.g\`**: \`180px\` ooncha, neeche line \`2px solid #334155\`, zameen \`linear-gradient(#60a5fa, rgb(96 165 250 / 10%))\`, \`polygon(0 80%, 16% 55%, 33% 64%, 50% 30%, 66% 42%, 83% 12%, 100% 22%, 100% 100%, 0 100%)\` se kata` }, html: `<style data-cs>
@layer base {
  body {
    font: 15px/1.4 system-ui;
  }
}
</style>
<div class="g">
</div>`, starter: '', test: 'return sheet(".g {\\n  height: 180px;\\n  border-bottom: 2px solid #334155;\\n  background: linear-gradient(#60a5fa, rgb(96 165 250 / 10%));\\n  clip-path: polygon(0 80%, 16% 55%, 33% 64%, 50% 30%, 66% 42%, 83% 12%, 100% 22%, 100% 100%, 0 100%);\\n}");', solution: `.g {
  height: 180px;
  border-bottom: 2px solid #334155;
  background: linear-gradient(#60a5fa, rgb(96 165 250 / 10%));
  clip-path: polygon(0 80%, 16% 55%, 33% 64%, 50% 30%, 66% 42%, 83% 12%, 100% 22%, 100% 100%, 0 100%);
}`, hint: { en: 'Properties you need: `height`, `border-bottom`, `background`, `clip-path`', hi: 'Ye properties lagengi: `height`, `border-bottom`, `background`, `clip-path`' } } },
    { h: { en: 'Heat of a week', hi: 'Hafte ki heat' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.g\`**: a grid, seven equal columns, \`5px\` between them, at most \`300px\` wide
- **\`.g i\`**: shape \`1\` (width to height), corners \`7px\`, ground \`color-mix(in srgb, #15803d var(--v), #e7f5ec)\``, hi: `Design sheet:

- **\`.g\`**: ek grid, saat barabar column, beech mein \`5px\`, zyada se zyada \`300px\` chauda
- **\`.g i\`**: shape \`1\` (chaudai aur oonchai), kone \`7px\`, zameen \`color-mix(in srgb, #15803d var(--v), #e7f5ec)\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 15px/1.4 system-ui;
  }
}
</style>
<div class="g">
  <i style="--v: 10%">
  </i>
  <i style="--v: 40%">
  </i>
  <i style="--v: 85%">
  </i>
  <i style="--v: 60%">
  </i>
  <i style="--v: 100%">
  </i>
  <i style="--v: 25%">
  </i>
  <i style="--v: 5%">
  </i>
  <i style="--v: 70%">
  </i>
  <i style="--v: 35%">
  </i>
  <i style="--v: 90%">
  </i>
  <i style="--v: 15%">
  </i>
  <i style="--v: 50%">
  </i>
  <i style="--v: 75%">
  </i>
  <i style="--v: 0%">
  </i>
</div>`, starter: '', test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: repeat(7, 1fr);\\n  gap: 5px;\\n  max-width: 300px;\\n}\\n.g i {\\n  aspect-ratio: 1;\\n  border-radius: 7px;\\n  background: color-mix(in srgb, #15803d var(--v), #e7f5ec);\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 5px;
  max-width: 300px;
}
.g i {
  aspect-ratio: 1;
  border-radius: 7px;
  background: color-mix(in srgb, #15803d var(--v), #e7f5ec);
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `gap`, `max-width`, `aspect-ratio`, `border-radius`, `background`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `max-width`, `aspect-ratio`, `border-radius`, `background`' } } },
    { h: { en: 'Plan of a project', hi: 'Project ka plan' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.g\`**: a grid, ten equal columns, \`8px 0\` between them, at most \`360px\` wide, no margin, \`12px 0\` air inside, no points, ground \`repeating-linear-gradient(90deg, #eef2f7 0 1px, transparent 1px 10%)\`
- **\`.g li\`**: columns \`var(--a) / var(--b)\`, \`9px 12px\` air inside, corners \`9px\`, ground \`#0ea5e9\`, letters \`white\`, the text never breaks into a new line`, hi: `Design sheet:

- **\`.g\`**: ek grid, das barabar column, beech mein \`8px 0\`, zyada se zyada \`360px\` chauda, bina margin, andar \`12px 0\` hawa, bina points, zameen \`repeating-linear-gradient(90deg, #eef2f7 0 1px, transparent 1px 10%)\`
- **\`.g li\`**: column \`var(--a) / var(--b)\`, andar \`9px 12px\` hawa, kone \`9px\`, zameen \`#0ea5e9\`, akshar \`white\`, text kabhi nayi line mein nahi toot-ta` }, html: `<style data-cs>
@layer base {
  body {
    font: 15px/1.4 system-ui;
  }
}
</style>
<ol class="g">
  <li style="--a: 1; --b: 4">Buy wood</li>
  <li style="--a: 3; --b: 8">Build the boat</li>
  <li style="--a: 7; --b: 11">Paint it</li>
</ol>`, starter: `.g {

}
.g li {

}`, test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: repeat(10, 1fr);\\n  gap: 8px 0;\\n  max-width: 360px;\\n  margin: 0;\\n  padding: 12px 0;\\n  list-style: none;\\n  background: repeating-linear-gradient(90deg, #eef2f7 0 1px, transparent 1px 10%);\\n}\\n.g li {\\n  grid-column: var(--a) / var(--b);\\n  padding: 9px 12px;\\n  border-radius: 9px;\\n  background: #0ea5e9;\\n  color: white;\\n  white-space: nowrap;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 8px 0;
  max-width: 360px;
  margin: 0;
  padding: 12px 0;
  list-style: none;
  background: repeating-linear-gradient(90deg, #eef2f7 0 1px, transparent 1px 10%);
}
.g li {
  grid-column: var(--a) / var(--b);
  padding: 9px 12px;
  border-radius: 9px;
  background: #0ea5e9;
  color: white;
  white-space: nowrap;
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `gap`, `max-width`, `margin`, `padding`, `list-style`, `background`, `grid-column`, `border-radius`, `color`, `white-space`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `max-width`, `margin`, `padding`, `list-style`, `background`, `grid-column`, `border-radius`, `color`, `white-space`' } } },
    { h: { en: 'Two sides, like a population', hi: 'Do taraf wala chart' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.g\`**: a grid, two equal columns, \`6px 4px\` between them, at most \`320px\` wide
- **\`.g i\`**: \`justify-self: end\`, \`var(--v)\` wide, \`26px\` high, corners \`6px 0 0 6px\`, ground \`#4f46e5\`
- **\`.g i:nth-child(even)\`**: \`justify-self: start\`, corners \`0 6px 6px 0\`, ground \`#ec4899\``, hi: `Design sheet:

- **\`.g\`**: ek grid, do barabar column, beech mein \`6px 4px\`, zyada se zyada \`320px\` chauda
- **\`.g i\`**: \`justify-self: end\`, \`var(--v)\` chauda, \`26px\` ooncha, kone \`6px 0 0 6px\`, zameen \`#4f46e5\`
- **\`.g i:nth-child(even)\`**: \`justify-self: start\`, kone \`0 6px 6px 0\`, zameen \`#ec4899\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 15px/1.4 system-ui;
  }
}
</style>
<div class="g">
  <i style="--v: 70%">
  </i>
  <i style="--v: 60%">
  </i>
  <i style="--v: 90%">
  </i>
  <i style="--v: 80%">
  </i>
  <i style="--v: 45%">
  </i>
  <i style="--v: 55%">
  </i>
</div>`, starter: '', test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: 1fr 1fr;\\n  gap: 6px 4px;\\n  max-width: 320px;\\n}\\n.g i {\\n  justify-self: end;\\n  width: var(--v);\\n  height: 26px;\\n  border-radius: 6px 0 0 6px;\\n  background: #4f46e5;\\n}\\n.g i:nth-child(even) {\\n  justify-self: start;\\n  border-radius: 0 6px 6px 0;\\n  background: #ec4899;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px 4px;
  max-width: 320px;
}
.g i {
  justify-self: end;
  width: var(--v);
  height: 26px;
  border-radius: 6px 0 0 6px;
  background: #4f46e5;
}
.g i:nth-child(even) {
  justify-self: start;
  border-radius: 0 6px 6px 0;
  background: #ec4899;
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `gap`, `max-width`, `justify-self`, `width`, `height`, `border-radius`, `background`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `max-width`, `justify-self`, `width`, `height`, `border-radius`, `background`' } } },
    { h: { en: 'Three rings of an active day', hi: 'Active din ke teen ring' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.g\`**: a grid, everything in the middle of its cell, both ways, \`210px\` wide, \`210px\` high, corners \`40px\`, ground \`#0a0a0a\`
- **\`.g i\`**: its place in the grid \`1 / 1\`, \`var(--s)\` wide, \`var(--s)\` high, round as a circle, ground \`conic-gradient(var(--c) var(--v), rgb(255 255 255 / 14%) 0)\`, mask \`radial-gradient(farthest-side, transparent calc(100% - 19px), black calc(100% - 18px))\``, hi: `Design sheet:

- **\`.g\`**: ek grid, sab apne cell ke beech, dono taraf se, \`210px\` chauda, \`210px\` ooncha, kone \`40px\`, zameen \`#0a0a0a\`
- **\`.g i\`**: grid mein jagah \`1 / 1\`, \`var(--s)\` chauda, \`var(--s)\` ooncha, gol, circle jaisa, zameen \`conic-gradient(var(--c) var(--v), rgb(255 255 255 / 14%) 0)\`, mask \`radial-gradient(farthest-side, transparent calc(100% - 19px), black calc(100% - 18px))\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 15px/1.4 system-ui;
  }
}
</style>
<div class="g">
  <i style="--s: 180px; --v: 82%; --c: #f43f5e">
  </i>
  <i style="--s: 134px; --v: 64%; --c: #a3e635">
  </i>
  <i style="--s: 88px; --v: 45%; --c: #22d3ee">
  </i>
</div>`, starter: '', test: 'return sheet(".g {\\n  display: grid;\\n  place-items: center;\\n  width: 210px;\\n  height: 210px;\\n  border-radius: 40px;\\n  background: #0a0a0a;\\n}\\n.g i {\\n  grid-area: 1 / 1;\\n  width: var(--s);\\n  height: var(--s);\\n  border-radius: 50%;\\n  background: conic-gradient(var(--c) var(--v), rgb(255 255 255 / 14%) 0);\\n  mask: radial-gradient(farthest-side, transparent calc(100% - 19px), black calc(100% - 18px));\\n}");', solution: `.g {
  display: grid;
  place-items: center;
  width: 210px;
  height: 210px;
  border-radius: 40px;
  background: #0a0a0a;
}
.g i {
  grid-area: 1 / 1;
  width: var(--s);
  height: var(--s);
  border-radius: 50%;
  background: conic-gradient(var(--c) var(--v), rgb(255 255 255 / 14%) 0);
  mask: radial-gradient(farthest-side, transparent calc(100% - 19px), black calc(100% - 18px));
}`, hint: { en: 'Properties you need: `display`, `place-items`, `width`, `height`, `border-radius`, `background`, `grid-area`, `mask`', hi: 'Ye properties lagengi: `display`, `place-items`, `width`, `height`, `border-radius`, `background`, `grid-area`, `mask`' } } },
    { h: { en: 'Stock with a goal line', hi: 'Goal line wala stock' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`.g\`**: the reference for what lies on it, at most \`320px\` wide, \`44px\` high, corners \`12px\`, ground \`linear-gradient(90deg, #dc2626, #f87171) 0 0 / var(--v) 100% no-repeat, #f1f5f9\`
- **\`.g::after\`**: content \`""\`, lies freely on its parent, \`50%\` from the left, \`-6px\` from the top, \`-6px\` from the bottom, \`3px\` wide, ground \`#0f172a\`
- **\`.g span\`**: a line of its own (block), \`11px 14px\` air inside, letters \`white\`, weight \`700\``, hi: `Design sheet:

- **\`.g\`**: uske upar wali cheezon ka sandarbh, zyada se zyada \`320px\` chauda, \`44px\` ooncha, kone \`12px\`, zameen \`linear-gradient(90deg, #dc2626, #f87171) 0 0 / var(--v) 100% no-repeat, #f1f5f9\`
- **\`.g::after\`**: content \`""\`, parent par aazaad, left se \`50%\`, upar se \`-6px\`, neeche se \`-6px\`, \`3px\` chauda, zameen \`#0f172a\`
- **\`.g span\`**: apni alag line (block), andar \`11px 14px\` hawa, akshar \`white\`, motai \`700\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 15px/1.4 system-ui;
  }
}
</style>
<div class="g" style="--v: 35%">
  <span>Flour</span>
</div>`, starter: `.g {

}
.g::after {

}
.g span {

}`, test: 'return sheet(".g {\\n  position: relative;\\n  max-width: 320px;\\n  height: 44px;\\n  border-radius: 12px;\\n  background: linear-gradient(90deg, #dc2626, #f87171) 0 0 / var(--v) 100% no-repeat, #f1f5f9;\\n}\\n.g::after {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 50%;\\n  top: -6px;\\n  bottom: -6px;\\n  width: 3px;\\n  background: #0f172a;\\n}\\n.g span {\\n  display: block;\\n  padding: 11px 14px;\\n  color: white;\\n  font-weight: 700;\\n}");', solution: `.g {
  position: relative;
  max-width: 320px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(90deg, #dc2626, #f87171) 0 0 / var(--v) 100% no-repeat, #f1f5f9;
}
.g::after {
  content: "";
  position: absolute;
  left: 50%;
  top: -6px;
  bottom: -6px;
  width: 3px;
  background: #0f172a;
}
.g span {
  display: block;
  padding: 11px 14px;
  color: white;
  font-weight: 700;
}`, hint: { en: 'Properties you need: `position`, `max-width`, `height`, `border-radius`, `background`, `content`, `left`, `top`, `bottom`, `width`, `display`, `padding`, `color`, `font-weight`', hi: 'Ye properties lagengi: `position`, `max-width`, `height`, `border-radius`, `background`, `content`, `left`, `top`, `bottom`, `width`, `display`, `padding`, `color`, `font-weight`' } } },
  ],
};
