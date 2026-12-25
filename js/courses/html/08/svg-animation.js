export default {
  id: 'svg-animation',
  title: { en: 'SVG with CSS: icons, charts and animation', hi: 'CSS ke saath SVG: icon, chart aur animation' },
  blocks: [
    { en: `SVG shapes accept CSS: \`fill\`, \`stroke\`, \`transform\`, \`transition\`, \`:hover\` and \`@keyframes\`. With \`currentColor\` an icon takes the text colour of its parent.

**Ring chart trick**: a circle with a thick line and \`stroke-dasharray="75 100"\` shows 75 of 100 parts, if you add \`pathLength="100"\`.`, hi: `SVG shapes CSS lete hain: \`fill\`, \`stroke\`, \`transform\`, \`transition\`, \`:hover\` aur \`@keyframes\`. \`currentColor\` se icon parent ka text rang leta hai.

**Ring chart trick**: moti line wala circle aur \`stroke-dasharray="75 100"\` 100 mein se 75 hisse dikhata hai, agar \`pathLength="100"\` ho.` },
    { title: { en: 'Icon button, ring chart, moving line', hi: 'Icon button, ring chart, chalti line' }, code: `<style>
  .icon { width: 24px; vertical-align: middle; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  button { font: inherit; padding: 12px 22px; border-radius: 999px; border: 1px solid; background: none; color: crimson; }
  button:hover { background: crimson; color: white; }
  .ring circle { fill: none; stroke-width: 12; }
  .draw { stroke-dasharray: 100; animation: draw 3s ease infinite alternate; }
  @keyframes draw { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }
</style>
<button><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20 C-6 8 6 -2 12 7 C18 -2 30 8 12 20 Z" /></svg> Save</button>
<svg class="ring" viewBox="0 0 100 100" width="120" role="img" aria-label="75 percent">
  <circle cx="50" cy="50" r="40" stroke="#eee" />
  <circle cx="50" cy="50" r="40" stroke="#143d33" pathLength="100" stroke-dasharray="75 100" transform="rotate(-90 50 50)" />
  <text x="50" y="56" text-anchor="middle" font-size="18">75%</text>
</svg>
<svg viewBox="0 0 200 40" width="100%"><path class="draw" pathLength="100" d="M5 30 Q50 -10 100 20 T195 10" fill="none" stroke="#b08d57" stroke-width="4" /></svg>` },
    { how: { en: `1. The heart uses \`currentColor\`: it turns white together with the text.
2. The ring starts at the top because of \`rotate(-90 50 50)\`.
3. The line draws itself: a dash as long as the whole line is moved out of view and back.`, hi: `1. Dil \`currentColor\` use karta hai: text ke saath safed ho jaata hai.
2. \`rotate(-90 50 50)\` se ring upar se shuru hota hai.
3. Line khud banti hai: poori line jitna dash nazar se bahar aur wapas.` } },
    { quiz: [{ q: { en: '? What does `stroke="currentColor"` mean?', hi: '`stroke="currentColor"` ka matlab?' }, options: [{ en: 'Black', hi: 'Kaala' }, { en: 'The text colour of the surrounding element', hi: 'Aas-paas ke element ka text rang' }, { en: 'The last colour', hi: 'Aakhri rang' }, { en: 'See-through', hi: 'Aar-paar' }], answer: 1, why: { en: 'So one icon fits every button.', hi: 'Isliye ek icon har button mein jachta hai.' } }] },
    { exercise: { task: { en: 'Colour the star `gold`, and `orangered` when the mouse is on it. Use CSS for `.star`.', hi: 'Taara `gold` karo, mouse aane par `orangered`. `.star` ke liye CSS.' }, starter: `<style>

</style>
<svg viewBox="0 0 100 100" width="100"><polygon class="star" points="50,5 61,38 97,38 68,59 79,93 50,72 21,93 32,59 3,38 39,38" /></svg>`, test: 'return same("\\u003cstyle>\\n  .star { fill: gold; }\\n  .star:hover { fill: orangered; }\\n\\u003c/style>\\n\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\u003cpolygon class=\\"star\\" points=\\"50,5 61,38 97,38 68,59 79,93 50,72 21,93 32,59 3,38 39,38\\" />\\u003c/svg>");', solution: `<style>
  .star { fill: gold; }
  .star:hover { fill: orangered; }
</style>
<svg viewBox="0 0 100 100" width="100"><polygon class="star" points="50,5 61,38 97,38 68,59 79,93 50,72 21,93 32,59 3,38 39,38" /></svg>` } },
    { exercise: { task: { en: 'Show 40 percent: give the second circle `stroke-dasharray` `40 100`.', hi: '40 percent dikhao: doosre circle ko `stroke-dasharray` `40 100` do.' }, starter: `<svg viewBox="0 0 100 100" width="120">
  <circle cx="50" cy="50" r="40" fill="none" stroke="lightgray" stroke-width="10" />
  <circle cx="50" cy="50" r="40" fill="none" stroke="crimson" stroke-width="10" pathLength="100" />
</svg>`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"120\\">\\n  \\u003ccircle cx=\\"50\\" cy=\\"50\\" r=\\"40\\" fill=\\"none\\" stroke=\\"lightgray\\" stroke-width=\\"10\\" />\\n  \\u003ccircle cx=\\"50\\" cy=\\"50\\" r=\\"40\\" fill=\\"none\\" stroke=\\"crimson\\" stroke-width=\\"10\\" pathLength=\\"100\\" stroke-dasharray=\\"40 100\\" />\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 100" width="120">
  <circle cx="50" cy="50" r="40" fill="none" stroke="lightgray" stroke-width="10" />
  <circle cx="50" cy="50" r="40" fill="none" stroke="crimson" stroke-width="10" pathLength="100" stroke-dasharray="40 100" />
</svg>` } },
    { exercise: { task: { en: 'Draw a bar chart: three `rect` with `x` 10, 40, 70, each 20 wide, standing on y = 100, with the heights 30, 80 and 50, all in a `g` with the fill `#1d5fa8`. `viewBox` `0 0 100 100`, width `200`.', hi: 'Bar chart banao: teen `rect`, `x` 10, 40, 70, har ek 20 chauda, y = 100 par khade, height 30, 80, 50, sab `#1d5fa8` fill wale `g` mein. `viewBox` `0 0 100 100`, width `200`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"200\\">\\n  \\u003cg fill=\\"#1d5fa8\\">\\n    \\u003crect x=\\"10\\" y=\\"70\\" width=\\"20\\" height=\\"30\\" />\\n    \\u003crect x=\\"40\\" y=\\"20\\" width=\\"20\\" height=\\"80\\" />\\n    \\u003crect x=\\"70\\" y=\\"50\\" width=\\"20\\" height=\\"50\\" />\\n  \\u003c/g>\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 100" width="200">
  <g fill="#1d5fa8">
    <rect x="10" y="70" width="20" height="30" />
    <rect x="40" y="20" width="20" height="80" />
    <rect x="70" y="50" width="20" height="50" />
  </g>
</svg>`, hint: { en: 'y is the top of the bar: 100 minus the height.', hi: 'y bar ka upar hai: 100 minus height.' } } },
    { exercise: { task: { en: 'Let the wheel turn: `.wheel` gets the animation `spin 2s linear infinite`, and `@keyframes spin` goes `to` `rotate(360deg)`.', hi: 'Pahiya ghumao: `.wheel` ko animation `spin 2s linear infinite`, aur `@keyframes spin` `to` mein `rotate(360deg)`.' }, starter: `<style>
  .wheel { transform-origin: 50px 50px; }
</style>
<svg viewBox="0 0 100 100" width="100"><g class="wheel"><circle cx="50" cy="50" r="40" fill="none" stroke="black" stroke-width="6" /><line x1="50" y1="10" x2="50" y2="90" stroke="black" stroke-width="4" /></g></svg>`, test: 'return same("\\u003cstyle>\\n  .wheel { transform-origin: 50px 50px; animation: spin 2s linear infinite; }\\n  @keyframes spin { to { transform: rotate(360deg); } }\\n\\u003c/style>\\n\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\u003cg class=\\"wheel\\">\\u003ccircle cx=\\"50\\" cy=\\"50\\" r=\\"40\\" fill=\\"none\\" stroke=\\"black\\" stroke-width=\\"6\\" />\\u003cline x1=\\"50\\" y1=\\"10\\" x2=\\"50\\" y2=\\"90\\" stroke=\\"black\\" stroke-width=\\"4\\" />\\u003c/g>\\u003c/svg>");', solution: `<style>
  .wheel { transform-origin: 50px 50px; animation: spin 2s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
</style>
<svg viewBox="0 0 100 100" width="100"><g class="wheel"><circle cx="50" cy="50" r="40" fill="none" stroke="black" stroke-width="6" /><line x1="50" y1="10" x2="50" y2="90" stroke="black" stroke-width="4" /></g></svg>` } },
    { exercise: { task: { en: 'Fill the circle with a gradient: define `linearGradient` with the id `sea` and two stops (`offset` 0 `navy`, `offset` 1 `aqua`) in `defs`, and use it.', hi: 'Circle ko gradient se bharo: `defs` mein id `sea` ka `linearGradient`, do stops (`offset` 0 `navy`, `offset` 1 `aqua`), aur use karo.' }, starter: `<svg viewBox="0 0 100 100" width="150">
  <circle cx="50" cy="50" r="45" />
</svg>`, test: `return ck(["svg linearGradient#sea stop*2","circle[fill=\\"url(#sea)\\"]",["js:((s) => s[0].getAttribute('offset') === '0' && s[1].getAttribute('offset') === '1' && getComputedStyle(s[0]).stopColor === 'rgb(0, 0, 128)' && getComputedStyle(s[1]).stopColor === 'rgb(0, 255, 255)')($$('stop'))","The stops are 0 navy and 1 aqua.","Stops: 0 navy, 1 aqua."]]);`, solution: `<svg viewBox="0 0 100 100" width="150">
  <defs>
    <linearGradient id="sea">
      <stop offset="0" stop-color="navy" />
      <stop offset="1" stop-color="aqua" />
    </linearGradient>
  </defs>
  <circle cx="50" cy="50" r="45" fill="url(#sea)" />
</svg>` } },
  ],
};
