export default {
  id: 'colours-hsl',
  title: { en: 'HSL and transparent colours', hi: 'HSL aur transparent rang' },
  blocks: [
    { en: `**HSL** describes a colour the way people think:

- **Hue**: the place on the colour wheel, 0 to 360. 0 red, 60 yellow, 120 green, 180 cyan, 240 blue, 300 magenta.
- **Saturation**: 0% is grey, 100% is full colour.
- **Lightness**: 0% is black, 50% normal, 100% white.

\`hsl(25, 90%, 55%)\` is a strong orange. For a lighter one you only change the last number. That makes HSL the best way to build a family of shades.`, hi: `**HSL** rang ko waise batata hai jaise log sochte hain:

- **Hue**: colour wheel par jagah, 0 se 360. 0 laal, 60 peela, 120 hara, 180 cyan, 240 neela, 300 magenta.
- **Saturation**: 0% grey, 100% poora rang.
- **Lightness**: 0% kaala, 50% normal, 100% safed.

\`hsl(25, 90%, 55%)\` tez orange hai. Halke ke liye sirf aakhri number badlo. Isliye shades ka parivaar banane ke liye HSL sabse achha hai.` },
    { title: { en: 'A family of shades', hi: 'Shades ka parivaar' }, code: `<style> p { margin: 0; padding: 12px; } </style>
<p style="background: hsl(210, 70%, 20%); color: white">20%</p>
<p style="background: hsl(210, 70%, 40%); color: white">40%</p>
<p style="background: hsl(210, 70%, 60%)">60%</p>
<p style="background: hsl(210, 70%, 80%)">80%</p>
<p style="background: hsl(210, 70%, 95%)">95%</p>` },
    { how: { en: 'Hue 210 (blue) and saturation stay the same, only the lightness grows. All five fit together.', hi: 'Hue 210 (neela) aur saturation same, sirf lightness badhti hai. Paancho saath mein jachte hain.' } },
    { h: { en: 'See-through colours', hi: 'Aar-paar dikhne wale rang' } },
    { en: `A fourth number after a slash is the **alpha**: how solid the colour is. 0 is invisible, 1 is solid.

\`rgb(0 0 0 / 50%)\` is half black. In older code you see \`rgba(0, 0, 0, 0.5)\` and \`hsla(…)\`, and HEX has a fourth pair: \`#00000080\`.

\`opacity: 0.5\` is different: it makes the whole element with its text see-through.`, hi: `Slash ke baad chautha number **alpha** hai: rang kitna thos hai. 0 gayab, 1 thos.

\`rgb(0 0 0 / 50%)\` aadha kaala. Purane code mein \`rgba(0, 0, 0, 0.5)\` aur \`hsla(…)\` dikhta hai, aur HEX mein chauthi jodi: \`#00000080\`.

\`opacity: 0.5\` alag hai: woh poore element ko text samet aar-paar banata hai.` },
    { title: { en: 'Text on a photo', hi: 'Photo par text' }, code: `<style>
  .hero { background: url(photos/villa.jpg) center / cover; padding: 90px 20px; text-align: center; }
  .hero h1 { background: rgb(0 0 0 / 55%); color: white; padding: 14px; }
</style>
<div class="hero">
  <h1>Your evening by the pool</h1>
</div>` },
    { how: { en: `1. The photo fills the box.
2. Without the half-black background you could hardly read white text on bright parts of the photo.
3. The photo still shines through: 55% black, 45% photo.`, hi: `1. Photo box ko bhar deti hai.
2. Aadhe-kaale background ke bina photo ke chamakte hisson par safed text mushkil se padha jaata.
3. Photo phir bhi dikhti hai: 55% kaala, 45% photo.` } },
    { quiz: [{ q: { en: '? Which HSL colour is green?', hi: 'Hara kaunsa HSL hai?' }, options: ['`hsl(0, 80%, 50%)`', '`hsl(120, 80%, 50%)`', '`hsl(240, 80%, 50%)`', '`hsl(60, 80%, 50%)`'], answer: 1, why: { en: '0 red, 120 green, 240 blue.', hi: '0 laal, 120 hara, 240 neela.' } }, { q: { en: '? You want a lighter version of `hsl(20, 60%, 40%)`. What do you change?', hi: '`hsl(20, 60%, 40%)` ka halka roop chahiye. Kya badloge?' }, options: ['20', '60%', '40%', { en: 'Nothing', hi: 'Kuch nahi' }], answer: 2, why: { en: 'The last number is the lightness.', hi: 'Aakhri number lightness hai.' } }, { q: { en: '? What does `rgb(0 0 0 / 0%)` look like?', hi: '`rgb(0 0 0 / 0%)` kaisa dikhta hai?' }, options: [{ en: 'Black', hi: 'Kaala' }, { en: 'White', hi: 'Safed' }, { en: 'Invisible', hi: 'Dikhta nahi' }, { en: 'Grey', hi: 'Grey' }], answer: 2, why: { en: 'Alpha 0% is fully see-through.', hi: 'Alpha 0% poora aar-paar hai.' } }] },
    { exercise: { task: { en: 'Give the paragraph `Ocean` the background hue 200, saturation 80%, lightness 45%.', hi: 'Paragraph `Ocean` ko background hue 200, saturation 80%, lightness 45% do.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"background-color: hsl(200, 80%, 45%)\\">Ocean\\u003c/p>");', solution: '<p style="background-color: hsl(200, 80%, 45%)">Ocean</p>' } },
    { exercise: { task: { en: 'Make a lighter version: same colour, but 90% lightness.', hi: 'Halka roop banao: wahi rang, par 90% lightness.' }, starter: '<p style="background-color: hsl(340, 70%, 40%)">Rose</p>', test: 'return same("\\u003cp style=\\"background-color: hsl(340, 70%, 90%)\\">Rose\\u003c/p>");', solution: '<p style="background-color: hsl(340, 70%, 90%)">Rose</p>' } },
    { exercise: { task: { en: 'Take all colour out of this heading: saturation 0%.', hi: 'Is heading se saara rang nikaalo: saturation 0%.' }, starter: '<h2 style="color: hsl(30, 90%, 40%)">Old photo</h2>', test: 'return same("\\u003ch2 style=\\"color: hsl(30, 0%, 40%)\\">Old photo\\u003c/h2>");', solution: '<h2 style="color: hsl(30, 0%, 40%)">Old photo</h2>' } },
    { exercise: { task: { en: 'Write three paragraphs `Red`, `Green`, `Blue` with HSL text colours of hue 0, 120 and 240, saturation 100%, lightness 35%.', hi: 'Teen paragraph `Red`, `Green`, `Blue` likho, HSL text rang hue 0, 120, 240, saturation 100%, lightness 35%.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"color: hsl(0, 100%, 35%)\\">Red\\u003c/p>\\n\\u003cp style=\\"color: hsl(120, 100%, 35%)\\">Green\\u003c/p>\\n\\u003cp style=\\"color: hsl(240, 100%, 35%)\\">Blue\\u003c/p>");', solution: `<p style="color: hsl(0, 100%, 35%)">Red</p>
<p style="color: hsl(120, 100%, 35%)">Green</p>
<p style="color: hsl(240, 100%, 35%)">Blue</p>` } },
    { exercise: { task: { en: 'Give the heading in the photo box a background of 60% black, so that it can be read.', hi: 'Photo box ki heading ko 60% kaala background do, taaki padhi jaaye.' }, starter: `<style>
  div { background: url(photos/sea.jpg) center / cover; padding: 60px 20px; }
  h1 { color: white; }
</style>
<div><h1>Sail with us</h1></div>`, test: 'return same("\\u003cstyle>\\n  div { background: url(photos/sea.jpg) center / cover; padding: 60px 20px; }\\n  h1 { color: white; background-color: rgb(0 0 0 / 60%); }\\n\\u003c/style>\\n\\u003cdiv>\\u003ch1>Sail with us\\u003c/h1>\\u003c/div>");', solution: `<style>
  div { background: url(photos/sea.jpg) center / cover; padding: 60px 20px; }
  h1 { color: white; background-color: rgb(0 0 0 / 60%); }
</style>
<div><h1>Sail with us</h1></div>` } },
    { exercise: { task: { en: 'Make the picture `photos/watch.jpg` (alternative text `Wrist watch`, width `260`) half see-through with `opacity`.', hi: 'Picture `photos/watch.jpg` (alternative text `Wrist watch`, width `260`) ko `opacity` se aadha aar-paar karo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"photos/watch.jpg\\" alt=\\"Wrist watch\\" width=\\"260\\" style=\\"opacity: 0.5\\">");', solution: '<img src="photos/watch.jpg" alt="Wrist watch" width="260" style="opacity: 0.5">' } },
    { exercise: { task: { en: 'Build a set of buttons shades: `.a`, `.b`, `.c` with backgrounds of hue 260, saturation 60% and lightness 30%, 50%, 85%. `.a` and `.b` have `white` text.', hi: 'Shades ka set banao: `.a`, `.b`, `.c` ke background hue 260, saturation 60% aur lightness 30%, 50%, 85%. `.a` aur `.b` ka text `white`.' }, starter: `<style>

</style>
<p class="a">Dark</p>
<p class="b">Main</p>
<p class="c">Light</p>`, test: 'return same("\\u003cstyle>\\n  .a { background-color: hsl(260, 60%, 30%); color: white; }\\n  .b { background-color: hsl(260, 60%, 50%); color: white; }\\n  .c { background-color: hsl(260, 60%, 85%); }\\n\\u003c/style>\\n\\u003cp class=\\"a\\">Dark\\u003c/p>\\n\\u003cp class=\\"b\\">Main\\u003c/p>\\n\\u003cp class=\\"c\\">Light\\u003c/p>");', solution: `<style>
  .a { background-color: hsl(260, 60%, 30%); color: white; }
  .b { background-color: hsl(260, 60%, 50%); color: white; }
  .c { background-color: hsl(260, 60%, 85%); }
</style>
<p class="a">Dark</p>
<p class="b">Main</p>
<p class="c">Light</p>` } },
    { exercise: { task: { en: 'Here `opacity` made the text pale too. Take it away and make only the `gold` background half see-through: `rgb(255 215 0 / 50%)`.', hi: 'Yahan `opacity` ne text bhi halka kar diya. Hatao aur sirf `gold` background aadha aar-paar karo: `rgb(255 215 0 / 50%)`.' }, starter: '<p style="background-color: gold; opacity: 0.5">Winner</p>', test: 'return same("\\u003cp style=\\"background-color: rgb(255 215 0 / 50%)\\">Winner\\u003c/p>");', solution: '<p style="background-color: rgb(255 215 0 / 50%)">Winner</p>' } },
  ],
};
