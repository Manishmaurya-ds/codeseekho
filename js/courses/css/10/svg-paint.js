export default {
  id: 'svg-paint',
  title: { en: 'Paint SVG with CSS', hi: 'CSS se SVG rango' },
  blocks: [
    { en: 'Drawings in SVG have their own properties, and CSS can set nearly all of them: `fill` (inside), `stroke` (line), `stroke-width`, `stroke-dasharray` (dashes). They beat the attributes in the SVG code.', hi: 'SVG drawing ki apni property hain, aur CSS lagbhag sab laga sakta hai: `fill` (andar), `stroke` (line), `stroke-width`, `stroke-dasharray` (dash). Ye SVG code ke attributes ko haraati hain.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { fill: tomato; }
.two { fill: none; stroke: teal; stroke-width: 6px; }
.three {
  stroke: crimson;
  stroke-width: 8px;
  stroke-dasharray: 14 10;
}
.four {
  stroke: navy;
  stroke-width: 12px;
  stroke-linejoin: round;
}
.five {
  stroke: orange;
  stroke-width: 10px;
  stroke-dasharray: 1 20;
  stroke-linecap: round;
}
.six { fill: gold; fill-opacity: 0.4; }
.seven {
  stroke: black;
  stroke-width: 10px;
  stroke-opacity: 0.3;
}
.eight {
  stroke: white;
  stroke-width: 12px;
  paint-order: stroke;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .sun { fill: #ffb703; }
}
</style>
<main class="show">
<section>
  <code>fill: tomato</code>
  <svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#cfefff"/><circle class="sun one" cx="100" cy="60" r="34"/></svg>
</section>
<section>
  <code>fill: none; stroke: teal; stroke-width: 6px</code>
  <svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#cfefff"/><circle class="sun two" cx="100" cy="60" r="34"/></svg>
</section>
<section>
  <code>stroke: crimson; stroke-width: 8px; stroke-dasharray: 14 10</code>
  <svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#cfefff"/><circle class="sun three" cx="100" cy="60" r="34"/></svg>
</section>
<section>
  <code>stroke: navy; stroke-width: 12px; stroke-linejoin: round</code>
  <svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#cfefff"/><circle class="sun four" cx="100" cy="60" r="34"/></svg>
</section>
<section>
  <code>stroke: orange; stroke-width: 10px; stroke-dasharray: 1 20; stroke-linecap: round</code>
  <svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#cfefff"/><circle class="sun five" cx="100" cy="60" r="34"/></svg>
</section>
<section>
  <code>fill: gold; fill-opacity: 0.4</code>
  <svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#cfefff"/><circle class="sun six" cx="100" cy="60" r="34"/></svg>
</section>
<section>
  <code>stroke: black; stroke-width: 10px; stroke-opacity: 0.3</code>
  <svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#cfefff"/><circle class="sun seven" cx="100" cy="60" r="34"/></svg>
</section>
<section>
  <code>stroke: white; stroke-width: 12px; paint-order: stroke</code>
  <svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#cfefff"/><circle class="sun eight" cx="100" cy="60" r="34"/></svg>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`fill: tomato\` | the inside is \`tomato\` |
| \`fill: none; stroke: teal; stroke-width: 6px\` | only the line is left: \`teal\`, 6 pixels |
| \`stroke: crimson; stroke-width: 8px; stroke-dasharray: 14 10\` | a \`crimson\` line of 8 pixels in dashes: 14 long, 10 gap |
| \`stroke: navy; stroke-width: 12px; stroke-linejoin: round\` | a \`navy\` line of 12 pixels with round corners |
| \`stroke: orange; stroke-width: 10px; stroke-dasharray: 1 20; stroke-linecap: round\` | the line is made of round \`orange\` dots: 10 pixels thick, 1 long, 20 gap |
| \`fill: gold; fill-opacity: 0.4\` | the inside is \`gold\`, only 0.4 solid |
| \`stroke: black; stroke-width: 10px; stroke-opacity: 0.3\` | a \`black\` line of 10 pixels, only 0.3 solid |
| \`stroke: white; stroke-width: 12px; paint-order: stroke\` | a \`white\` line of 12 pixels lies **behind** the filling |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`fill: tomato\` | andar \`tomato\` |
| \`fill: none; stroke: teal; stroke-width: 6px\` | sirf line bachi: \`teal\`, 6 pixel |
| \`stroke: crimson; stroke-width: 8px; stroke-dasharray: 14 10\` | 8 pixel ki \`crimson\` line, dash 14 lambe, 10 jagah |
| \`stroke: navy; stroke-width: 12px; stroke-linejoin: round\` | 12 pixel ki \`navy\` line, gol kone |
| \`stroke: orange; stroke-width: 10px; stroke-dasharray: 1 20; stroke-linecap: round\` | line gol \`orange\` dots se: 10 pixel moti, 1 lambi, 20 jagah |
| \`fill: gold; fill-opacity: 0.4\` | andar \`gold\`, sirf 0.4 thos |
| \`stroke: black; stroke-width: 10px; stroke-opacity: 0.3\` | 10 pixel ki \`black\` line, sirf 0.3 thos |
| \`stroke: white; stroke-width: 12px; paint-order: stroke\` | 12 pixel ki \`white\` line bharaai ke **peeche** |` },
    { tip: { en: `**New.** These browsers know it:

- \`paint-order\`: Chrome 123+, Firefox 60+, Safari 11+

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`paint-order\`: Chrome 123+, Firefox 60+, Safari 11+

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `fill: gold; fill-opacity: 0.4` do?', hi: '`fill: gold; fill-opacity: 0.4` kya karta hai?' }, options: [{ en: 'Only the line is left: `teal`, 6 pixels', hi: 'Sirf line bachi: `teal`, 6 pixel' }, { en: 'A `navy` line of 12 pixels with round corners', hi: '12 pixel ki `navy` line, gol kone' }, { en: 'The inside is `gold`, only 0.4 solid', hi: 'Andar `gold`, sirf 0.4 thos' }, { en: 'A `white` line of 12 pixels lies behind the filling', hi: '12 pixel ki `white` line bharaai ke peeche' }], answer: 2, why: { en: '`fill: gold; fill-opacity: 0.4`: the inside is `gold`, only 0.4 solid.', hi: '`fill: gold; fill-opacity: 0.4`: andar `gold`, sirf 0.4 thos.' } }, { q: { en: 'Which line do you need for this: a `navy` line of 12 pixels with round corners?', hi: 'Iske liye kaunsi line: 12 pixel ki `navy` line, gol kone?' }, options: ['stroke: white; stroke-width: 12px; paint-order: stroke', 'fill: none; stroke: teal; stroke-width: 6px', 'stroke: navy; stroke-width: 12px; stroke-linejoin: round', 'fill: gold; fill-opacity: 0.4'], answer: 2, why: { en: '`stroke: navy; stroke-width: 12px; stroke-linejoin: round` is the one. A `navy` line of 12 pixels with round corners.', hi: '`stroke: navy; stroke-width: 12px; stroke-linejoin: round` sahi hai. 12 pixel ki `navy` line, gol kone.' } }] },
    { exercise: { task: { en: '**The road** (`.road`): the inside is `tomato`. You need `fill`.', hi: '**Sadak** (`.road`): andar `tomato`. Isme `fill` lagega.' }, html: `<style data-cs>
@layer base {
  .road { fill: none; stroke: #37475c; stroke-width: 8; }
}
</style>
<svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#e8f6ee"/><path class="road" d="M10 100C60 10 140 110 190 20"/></svg>`, starter: '', test: 'return sheet(".road {\\n  fill: tomato;\\n}");', solution: `.road {
  fill: tomato;
}` } },
    { exercise: { task: { en: '**The star** (`.star`): only the line is left: `teal`, 6 pixels. You need `fill`, `stroke`, `stroke-width`.', hi: '**Taara** (`.star`): sirf line bachi: `teal`, 6 pixel. Isme `fill`, `stroke`, `stroke-width` lagega.' }, html: `<style data-cs>
@layer base {
  .star { fill: #ffe9a8; }
}
</style>
<svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#12121d"/><path class="star" d="M100 12l14 34h36l-29 22 11 36-32-22-32 22 11-36-29-22h36z"/></svg>`, starter: '', test: 'return sheet(".star {\\n  fill: none;\\n  stroke: teal;\\n  stroke-width: 6px;\\n}");', solution: `.star {
  fill: none;
  stroke: teal;
  stroke-width: 6px;
}` } },
    { exercise: { task: { en: '**The leaf** (`.leaf`): a `crimson` line of 8 pixels in dashes: 14 long, 10 gap. You need `stroke`, `stroke-width`, `stroke-dasharray`.', hi: '**Patta** (`.leaf`): 8 pixel ki `crimson` line, dash 14 lambe, 10 jagah. Isme `stroke`, `stroke-width`, `stroke-dasharray` lagega.' }, html: `<style data-cs>
@layer base {
  .leaf { fill: #2f8f2f; }
}
</style>
<svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#fff7e0"/><path class="leaf" d="M30 100C40 20 120 10 180 20C170 90 100 120 30 100z"/></svg>`, starter: '', test: 'return sheet(".leaf {\\n  stroke: crimson;\\n  stroke-width: 8px;\\n  stroke-dasharray: 14 10;\\n}");', solution: `.leaf {
  stroke: crimson;
  stroke-width: 8px;
  stroke-dasharray: 14 10;
}` } },
    { exercise: { task: { en: '**The sun** (`.sun`): a `navy` line of 12 pixels with round corners. You need `stroke`, `stroke-width`, `stroke-linejoin`.', hi: '**Sooraj** (`.sun`): 12 pixel ki `navy` line, gol kone. Isme `stroke`, `stroke-width`, `stroke-linejoin` lagega.' }, html: `<style data-cs>
@layer base {
  .sun { fill: #ffb703; }
}
</style>
<svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#cfefff"/><circle class="sun" cx="100" cy="60" r="34"/></svg>`, starter: '', test: 'return sheet(".sun {\\n  stroke: navy;\\n  stroke-width: 12px;\\n  stroke-linejoin: round;\\n}");', solution: `.sun {
  stroke: navy;
  stroke-width: 12px;
  stroke-linejoin: round;
}` } },
    { exercise: { task: { en: '**The road** (`.road`): the line is made of round `orange` dots: 10 pixels thick, 1 long, 20 gap.', hi: '**Sadak** (`.road`): line gol `orange` dots se: 10 pixel moti, 1 lambi, 20 jagah.' }, html: `<style data-cs>
@layer base {
  .road { fill: none; stroke: #37475c; stroke-width: 8; }
}
</style>
<svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#e8f6ee"/><path class="road" d="M10 100C60 10 140 110 190 20"/></svg>`, starter: '', test: 'return sheet(".road {\\n  stroke: orange;\\n  stroke-width: 10px;\\n  stroke-dasharray: 1 20;\\n  stroke-linecap: round;\\n}");', solution: `.road {
  stroke: orange;
  stroke-width: 10px;
  stroke-dasharray: 1 20;
  stroke-linecap: round;
}`, hint: { en: 'You need `stroke`, `stroke-width`, `stroke-dasharray`, `stroke-linecap`.', hi: 'Isme `stroke`, `stroke-width`, `stroke-dasharray`, `stroke-linecap` lagega.' } } },
    { exercise: { task: { en: '**The star** (`.star`): the inside is `gold`, only 0.4 solid.', hi: '**Taara** (`.star`): andar `gold`, sirf 0.4 thos.' }, html: `<style data-cs>
@layer base {
  .star { fill: #ffe9a8; }
}
</style>
<svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#12121d"/><path class="star" d="M100 12l14 34h36l-29 22 11 36-32-22-32 22 11-36-29-22h36z"/></svg>`, starter: '', test: 'return sheet(".star {\\n  fill: gold;\\n  fill-opacity: 0.4;\\n}");', solution: `.star {
  fill: gold;
  fill-opacity: 0.4;
}`, hint: { en: 'You need `fill`, `fill-opacity`.', hi: 'Isme `fill`, `fill-opacity` lagega.' } } },
    { exercise: { task: { en: '**The leaf** (`.leaf`): a `black` line of 10 pixels, only 0.3 solid.', hi: '**Patta** (`.leaf`): 10 pixel ki `black` line, sirf 0.3 thos.' }, html: `<style data-cs>
@layer base {
  .leaf { fill: #2f8f2f; }
}
</style>
<svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#fff7e0"/><path class="leaf" d="M30 100C40 20 120 10 180 20C170 90 100 120 30 100z"/></svg>`, starter: '', test: 'return sheet(".leaf {\\n  stroke: black;\\n  stroke-width: 10px;\\n  stroke-opacity: 0.3;\\n}");', solution: `.leaf {
  stroke: black;
  stroke-width: 10px;
  stroke-opacity: 0.3;
}`, hint: { en: 'You need `stroke`, `stroke-width`, `stroke-opacity`.', hi: 'Isme `stroke`, `stroke-width`, `stroke-opacity` lagega.' } } },
    { exercise: { task: { en: '**The sun** (`.sun`): a `white` line of 12 pixels lies **behind** the filling.', hi: '**Sooraj** (`.sun`): 12 pixel ki `white` line bharaai ke **peeche**.' }, html: `<style data-cs>
@layer base {
  .sun { fill: #ffb703; }
}
</style>
<svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#cfefff"/><circle class="sun" cx="100" cy="60" r="34"/></svg>`, starter: '', test: 'return sheet(".sun {\\n  stroke: white;\\n  stroke-width: 12px;\\n  paint-order: stroke;\\n}");', solution: `.sun {
  stroke: white;
  stroke-width: 12px;
  paint-order: stroke;
}`, hint: { en: 'You need `stroke`, `stroke-width`, `paint-order`.', hi: 'Isme `stroke`, `stroke-width`, `paint-order` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The road** (`.road`): the inside is `gold`, only 0.4 solid.', hi: '**Khaali jagah bharo.** **Sadak** (`.road`): andar `gold`, sirf 0.4 thos.' }, html: `<style data-cs>
@layer base {
  .road { fill: none; stroke: #37475c; stroke-width: 8; }
}
</style>
<svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#e8f6ee"/><path class="road" d="M10 100C60 10 140 110 190 20"/></svg>`, starter: `.road {
  fill: gold;
  ___: 0.4;
}`, test: 'return sheet(".road {\\n  fill: gold;\\n  fill-opacity: 0.4;\\n}");', solution: `.road {
  fill: gold;
  fill-opacity: 0.4;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The leaf** (`.leaf`): only the line is left: `teal`, 6 pixels.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Patta** (`.leaf`): sirf line bachi: `teal`, 6 pixel.' }, html: `<style data-cs>
@layer base {
  .leaf { fill: #2f8f2f; }
}
</style>
<svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#fff7e0"/><path class="leaf" d="M30 100C40 20 120 10 180 20C170 90 100 120 30 100z"/></svg>`, starter: `.leaf {
  fill: none;
  stroke: teal;
  stroke-width 6px;
}`, test: 'return sheet(".leaf {\\n  fill: none;\\n  stroke: teal;\\n  stroke-width: 6px;\\n}");', solution: `.leaf {
  fill: none;
  stroke: teal;
  stroke-width: 6px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The sun (\`.sun\`): the inside is \`gold\`, only 0.4 solid
- The road (\`.road\`): the line is made of round \`orange\` dots: 10 pixels thick, 1 long, 20 gap`, hi: `**Do ek saath.**

- Sooraj (\`.sun\`): andar \`gold\`, sirf 0.4 thos
- Sadak (\`.road\`): line gol \`orange\` dots se: 10 pixel moti, 1 lambi, 20 jagah` }, html: `<style data-cs>
@layer base {
  .sun { fill: #ffb703; }
  .road { fill: none; stroke: #37475c; stroke-width: 8; }
}
</style>
<svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#cfefff"/><circle class="sun" cx="100" cy="60" r="34"/></svg>
<svg viewBox="0 0 200 120" width="240"><rect width="200" height="120" fill="#e8f6ee"/><path class="road" d="M10 100C60 10 140 110 190 20"/></svg>`, starter: '', test: 'return sheet(".sun {\\n  fill: gold;\\n  fill-opacity: 0.4;\\n}\\n.road {\\n  stroke: orange;\\n  stroke-width: 10px;\\n  stroke-dasharray: 1 20;\\n  stroke-linecap: round;\\n}");', solution: `.sun {
  fill: gold;
  fill-opacity: 0.4;
}
.road {
  stroke: orange;
  stroke-width: 10px;
  stroke-dasharray: 1 20;
  stroke-linecap: round;
}` } },
    { exercise: { task: { en: '`.ball` with other geometry, from CSS: middle at `cx: 60px`, `cy: 70px`, radius `r: 45px`.', hi: '`.ball` ki geometry CSS se: beech `cx: 60px`, `cy: 70px`, radius `r: 45px`.' }, html: `<svg viewBox="0 0 220 140" width="260">
  <defs>
    <linearGradient id="g"><stop class="from" offset="0"/><stop class="to" offset="1"/></linearGradient>
    <filter id="f"><feFlood class="flood"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>
  </defs>
  <circle class="ball" cx="50" cy="60" r="30"/>
  <path class="way" d="M100 100C130 20 170 120 200 40" fill="none" stroke="black" stroke-width="4"/>
  <text class="word" x="110" y="130">Hello</text>
  <path class="star" d="M50 5l12 36H100L69 63l12 36-31-22-31 22 12-36L0 41h38z" transform="translate(120 0) scale(.5)"/>
</svg>`, starter: '', test: 'return sheet(".ball {\\n  cx: 60px;\\n  cy: 70px;\\n  r: 45px;\\n}");', solution: `.ball {
  cx: 60px;
  cy: 70px;
  r: 45px;
}` } },
    { exercise: { task: { en: 'The gradient: `.from` with `stop-color: gold`, `.to` with `stop-color: crimson` and `stop-opacity: 0.6`; `.ball` is filled with `url(#g)`.', hi: 'Gradient: `.from` `stop-color: gold`, `.to` `stop-color: crimson`, `stop-opacity: 0.6`; `.ball` `url(#g)` se bhara.' }, html: `<svg viewBox="0 0 220 140" width="260">
  <defs>
    <linearGradient id="g"><stop class="from" offset="0"/><stop class="to" offset="1"/></linearGradient>
    <filter id="f"><feFlood class="flood"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>
  </defs>
  <circle class="ball" cx="50" cy="60" r="30"/>
  <path class="way" d="M100 100C130 20 170 120 200 40" fill="none" stroke="black" stroke-width="4"/>
  <text class="word" x="110" y="130">Hello</text>
  <path class="star" d="M50 5l12 36H100L69 63l12 36-31-22-31 22 12-36L0 41h38z" transform="translate(120 0) scale(.5)"/>
</svg>`, starter: '', test: 'return sheet(".from {\\n  stop-color: gold;\\n}\\n.to {\\n  stop-color: crimson;\\n  stop-opacity: 0.6;\\n}\\n.ball {\\n  fill: url(#g);\\n}");', solution: `.from {
  stop-color: gold;
}
.to {
  stop-color: crimson;
  stop-opacity: 0.6;
}
.ball {
  fill: url(#g);
}` } },
    { exercise: { task: { en: 'The way ends with an arrow: `marker-end: url(#tip)`, and its line stays 4 pixels thick at every zoom: `vector-effect: non-scaling-stroke`.', hi: 'Raaste ke ant mein teer: `marker-end: url(#tip)`, line har zoom par 4 pixel: `vector-effect: non-scaling-stroke`.' }, html: `<svg viewBox="0 0 220 140" width="260">
  <defs>
    <linearGradient id="g"><stop class="from" offset="0"/><stop class="to" offset="1"/></linearGradient>
    <filter id="f"><feFlood class="flood"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>
  </defs>
  <circle class="ball" cx="50" cy="60" r="30"/>
  <path class="way" d="M100 100C130 20 170 120 200 40" fill="none" stroke="black" stroke-width="4"/>
  <text class="word" x="110" y="130">Hello</text>
  <path class="star" d="M50 5l12 36H100L69 63l12 36-31-22-31 22 12-36L0 41h38z" transform="translate(120 0) scale(.5)"/>
</svg>`, starter: '', test: 'return sheet(".way {\\n  marker-end: url(#tip);\\n  vector-effect: non-scaling-stroke;\\n}");', solution: `.way {
  marker-end: url(#tip);
  vector-effect: non-scaling-stroke;
}` } },
    { exercise: { task: { en: 'Arrows at all corners at once: `marker: url(#tip)`; and with single names start `none`: `marker-start: none`, `marker-mid: none`.', hi: 'Saare point par teer: `marker: url(#tip)`; phir shuru aur beech `none`: `marker-start: none`, `marker-mid: none`.' }, html: `<svg viewBox="0 0 220 140" width="260">
  <defs>
    <linearGradient id="g"><stop class="from" offset="0"/><stop class="to" offset="1"/></linearGradient>
    <filter id="f"><feFlood class="flood"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>
  </defs>
  <circle class="ball" cx="50" cy="60" r="30"/>
  <path class="way" d="M100 100C130 20 170 120 200 40" fill="none" stroke="black" stroke-width="4"/>
  <text class="word" x="110" y="130">Hello</text>
  <path class="star" d="M50 5l12 36H100L69 63l12 36-31-22-31 22 12-36L0 41h38z" transform="translate(120 0) scale(.5)"/>
</svg>`, starter: '', test: 'return sheet(".way {\\n  marker: url(#tip);\\n  marker-start: none;\\n  marker-mid: none;\\n}");', solution: `.way {
  marker: url(#tip);
  marker-start: none;
  marker-mid: none;
}` } },
    { exercise: { task: { en: 'The word stands with its **middle** at its point: `text-anchor: middle`, and hangs from the line: `dominant-baseline: hanging`.', hi: 'Shabd ka **beech** uske point par: `text-anchor: middle`, line se latka: `dominant-baseline: hanging`.' }, html: `<svg viewBox="0 0 220 140" width="260">
  <defs>
    <linearGradient id="g"><stop class="from" offset="0"/><stop class="to" offset="1"/></linearGradient>
    <filter id="f"><feFlood class="flood"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>
  </defs>
  <circle class="ball" cx="50" cy="60" r="30"/>
  <path class="way" d="M100 100C130 20 170 120 200 40" fill="none" stroke="black" stroke-width="4"/>
  <text class="word" x="110" y="130">Hello</text>
  <path class="star" d="M50 5l12 36H100L69 63l12 36-31-22-31 22 12-36L0 41h38z" transform="translate(120 0) scale(.5)"/>
</svg>`, starter: '', test: 'return sheet(".word {\\n  text-anchor: middle;\\n  dominant-baseline: hanging;\\n}");', solution: `.word {
  text-anchor: middle;
  dominant-baseline: hanging;
}` } },
    { exercise: { task: { en: 'The word is lifted by 10 pixels with `baseline-shift: 10px` and lines up with `alignment-baseline: middle`.', hi: 'Shabd `baseline-shift: 10px` se 10 pixel upar, `alignment-baseline: middle` se milaya.' }, html: `<svg viewBox="0 0 220 140" width="260">
  <defs>
    <linearGradient id="g"><stop class="from" offset="0"/><stop class="to" offset="1"/></linearGradient>
    <filter id="f"><feFlood class="flood"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>
  </defs>
  <circle class="ball" cx="50" cy="60" r="30"/>
  <path class="way" d="M100 100C130 20 170 120 200 40" fill="none" stroke="black" stroke-width="4"/>
  <text class="word" x="110" y="130">Hello</text>
  <path class="star" d="M50 5l12 36H100L69 63l12 36-31-22-31 22 12-36L0 41h38z" transform="translate(120 0) scale(.5)"/>
</svg>`, starter: '', test: 'return sheet(".word {\\n  baseline-shift: 10px;\\n  alignment-baseline: middle;\\n}");', solution: `.word {
  baseline-shift: 10px;
  alignment-baseline: middle;
}` } },
    { exercise: { task: { en: 'The star keeps a hole where its lines cross: `fill-rule: evenodd`.', hi: 'Taare mein jahan lines kaat-ti hain wahan chhed: `fill-rule: evenodd`.' }, html: `<svg viewBox="0 0 220 140" width="260">
  <defs>
    <linearGradient id="g"><stop class="from" offset="0"/><stop class="to" offset="1"/></linearGradient>
    <filter id="f"><feFlood class="flood"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>
  </defs>
  <circle class="ball" cx="50" cy="60" r="30"/>
  <path class="way" d="M100 100C130 20 170 120 200 40" fill="none" stroke="black" stroke-width="4"/>
  <text class="word" x="110" y="130">Hello</text>
  <path class="star" d="M50 5l12 36H100L69 63l12 36-31-22-31 22 12-36L0 41h38z" transform="translate(120 0) scale(.5)"/>
</svg>`, starter: '', test: 'return sheet(".star {\\n  fill-rule: evenodd;\\n}");', solution: `.star {
  fill-rule: evenodd;
}` } },
    { exercise: { task: { en: 'A completely new way by CSS: `d: path("M100 100L200 40")` for `.way`, dashes moved by 6 (`stroke-dasharray: 12`, `stroke-dashoffset: 6`), sharp corners up to 8 (`stroke-miterlimit: 8`).', hi: 'CSS se bilkul naya raasta: `.way` par `d: path("M100 100L200 40")`, dash 6 khiske (`stroke-dasharray: 12`, `stroke-dashoffset: 6`), nukeele kone 8 tak (`stroke-miterlimit: 8`).' }, html: `<svg viewBox="0 0 220 140" width="260">
  <defs>
    <linearGradient id="g"><stop class="from" offset="0"/><stop class="to" offset="1"/></linearGradient>
    <filter id="f"><feFlood class="flood"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>
  </defs>
  <circle class="ball" cx="50" cy="60" r="30"/>
  <path class="way" d="M100 100C130 20 170 120 200 40" fill="none" stroke="black" stroke-width="4"/>
  <text class="word" x="110" y="130">Hello</text>
  <path class="star" d="M50 5l12 36H100L69 63l12 36-31-22-31 22 12-36L0 41h38z" transform="translate(120 0) scale(.5)"/>
</svg>`, starter: '', test: 'return sheet(".way {\\n  d: path(\\"M100 100L200 40\\");\\n  stroke-dasharray: 12;\\n  stroke-dashoffset: 6;\\n  stroke-miterlimit: 8;\\n}");', solution: `.way {
  d: path("M100 100L200 40");
  stroke-dasharray: 12;
  stroke-dashoffset: 6;
  stroke-miterlimit: 8;
}` } },
    { exercise: { task: { en: 'The colour that a filter pours: `.flood` with `flood-color: teal`, `flood-opacity: 0.5`; and calculate filters in the colours of the screen: `color-interpolation-filters: sRGB`.', hi: 'Filter jo rang daalta hai: `.flood` `flood-color: teal`, `flood-opacity: 0.5`; aur filter screen ke rang mein: `color-interpolation-filters: sRGB`.' }, html: `<svg viewBox="0 0 220 140" width="260">
  <defs>
    <linearGradient id="g"><stop class="from" offset="0"/><stop class="to" offset="1"/></linearGradient>
    <filter id="f"><feFlood class="flood"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>
  </defs>
  <circle class="ball" cx="50" cy="60" r="30"/>
  <path class="way" d="M100 100C130 20 170 120 200 40" fill="none" stroke="black" stroke-width="4"/>
  <text class="word" x="110" y="130">Hello</text>
  <path class="star" d="M50 5l12 36H100L69 63l12 36-31-22-31 22 12-36L0 41h38z" transform="translate(120 0) scale(.5)"/>
</svg>`, starter: '', test: 'return sheet(".flood {\\n  flood-color: teal;\\n  flood-opacity: 0.5;\\n  color-interpolation-filters: sRGB;\\n}");', solution: `.flood {
  flood-color: teal;
  flood-opacity: 0.5;
  color-interpolation-filters: sRGB;
}` } },
    { exercise: { task: { en: 'Sharp edges for pixel drawings: `shape-rendering: crispEdges` for `.star`, and mix its colours in linear light: `color-interpolation: linearRGB`.', hi: 'Pixel drawing ke tez kinare: `.star` par `shape-rendering: crispEdges`, rang linear roshni mein: `color-interpolation: linearRGB`.' }, html: `<svg viewBox="0 0 220 140" width="260">
  <defs>
    <linearGradient id="g"><stop class="from" offset="0"/><stop class="to" offset="1"/></linearGradient>
    <filter id="f"><feFlood class="flood"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>
  </defs>
  <circle class="ball" cx="50" cy="60" r="30"/>
  <path class="way" d="M100 100C130 20 170 120 200 40" fill="none" stroke="black" stroke-width="4"/>
  <text class="word" x="110" y="130">Hello</text>
  <path class="star" d="M50 5l12 36H100L69 63l12 36-31-22-31 22 12-36L0 41h38z" transform="translate(120 0) scale(.5)"/>
</svg>`, starter: '', test: 'return sheet(".star {\\n  shape-rendering: crispEdges;\\n  color-interpolation: linearRGB;\\n}");', solution: `.star {
  shape-rendering: crispEdges;
  color-interpolation: linearRGB;
}` } },
    { en: 'For complete lists: light filters use `lighting-color`, cut paths inside a `clipPath` use `clip-rule`, and rectangles and ellipses take `x`, `y`, `rx`, `ry`, `width`, `height` from CSS.', hi: 'Poori list ke liye: roshni wale filter `lighting-color` lete hain, `clipPath` ke andar ke path `clip-rule`, aur rect, ellipse `x`, `y`, `rx`, `ry`, `width`, `height` CSS se.' },
    { exercise: { task: { en: '`.hole` with `clip-rule: evenodd`: the inner rectangle becomes a hole. `.lamp` shines in `gold` (`lighting-color`).', hi: '`.hole` par `clip-rule: evenodd`: andar ka rectangle chhed bane. `.lamp` `gold` mein chamke (`lighting-color`).' }, html: '<svg viewBox="0 0 200 120" width="240"><defs><clipPath id="c"><path class="hole" d="M20 20H180V100H20zM60 40H140V80H60z"/></clipPath><filter id="l"><feDiffuseLighting class="lamp" surfaceScale="4"><fePointLight x="60" y="20" z="60"/></feDiffuseLighting></filter></defs><rect class="door" width="200" height="120" fill="orange" clip-path="url(#c)"/><rect class="lit" width="60" height="40" filter="url(#l)"/></svg>', starter: '', test: 'return sheet(".hole {\\n  clip-rule: evenodd;\\n}\\n.lamp {\\n  lighting-color: gold;\\n}");', solution: `.hole {
  clip-rule: evenodd;
}
.lamp {
  lighting-color: gold;
}` } },
    { exercise: { task: { en: '`.lit` stands at `x: 120px`, `y: 60px` and has corners `rx: 12px`, `ry: 20px`.', hi: '`.lit` `x: 120px`, `y: 60px` par, kone `rx: 12px`, `ry: 20px`.' }, html: '<svg viewBox="0 0 200 120" width="240"><defs><clipPath id="c"><path class="hole" d="M20 20H180V100H20zM60 40H140V80H60z"/></clipPath><filter id="l"><feDiffuseLighting class="lamp" surfaceScale="4"><fePointLight x="60" y="20" z="60"/></feDiffuseLighting></filter></defs><rect class="door" width="200" height="120" fill="orange" clip-path="url(#c)"/><rect class="lit" width="60" height="40" filter="url(#l)"/></svg>', starter: '', test: 'return sheet(".lit {\\n  x: 120px;\\n  y: 60px;\\n  rx: 12px;\\n  ry: 20px;\\n}");', solution: `.lit {
  x: 120px;
  y: 60px;
  rx: 12px;
  ry: 20px;
}` } },
  ],
};
