export default {
  id: 'loading-fonts',
  title: { en: 'Bring your own font: @font-face', hi: 'Apna font lao: @font-face' },
  blocks: [
    { en: 'A font that is not on the device must be loaded. `@font-face` gives it a name and an address. Then you use the name like every other font. One file normally holds one weight; for bold you describe a second file with the same name.', hi: 'Jo font device mein nahi, use load karna padta hai. `@font-face` use naam aur address deta hai. Phir naam normal font ki tarah lagao. Ek file mein aam taur par ek motai; bold ke liye same naam se doosri file.' },
    { title: { en: 'The font of this website, loaded by hand', hi: 'Is website ka font, haath se load kiya' }, code: `@font-face {
  font-family: "Site Font";
  src: url("fonts/interd-800.woff") format("woff");
  font-weight: 800;
  font-display: swap;
}

h1 {
  font-family: "Site Font", sans-serif;
  font-weight: 800;
}`, html: `<h1>Slow boats to Kochi</h1>
<p>Four mornings on the river, with tea.</p>` },
    { how: { en: `1. \`font-family\` is the name you choose.
2. \`src\` is the file, \`format\` its kind. For your own site take WOFF2, it is the smallest.
3. \`font-weight: 800\` says which weight is in this file. A **variable** font holds all of them; then you write \`100 900\`.
4. \`font-display: swap\`: show the text at once in another font and swap as soon as the file is here.`, hi: `1. \`font-family\` tumhara chuna naam.
2. \`src\` file, \`format\` uski kism. Apni site ke liye WOFF2 lo, sabse chhoti.
3. \`font-weight: 800\`: is file mein kaunsi motai hai. **Variable** font mein saari hoti hain; tab \`100 900\` likho.
4. \`font-display: swap\`: text turant doosre font mein dikhao, file aate hi badlo.` } },
    { exercise: { task: { en: 'Load `fonts/book.woff2` under the name `Book Hand`, and use it for the `p`, with `serif` as spare.', hi: '`fonts/book.woff2` ko `Book Hand` naam se load karo, `p` par lagao, extra `serif`.' }, html: `<h1>Slow boats to Kochi</h1>
<p>Four mornings on the river, with tea.</p>`, starter: '', test: 'return sheet("@font-face {\\n  font-family: \\"Book Hand\\";\\n  src: url(\\"fonts/book.woff2\\") format(\\"woff2\\");\\n}\\np {\\n  font-family: \\"Book Hand\\", serif;\\n}");', solution: `@font-face {
  font-family: "Book Hand";
  src: url("fonts/book.woff2") format("woff2");
}
p {
  font-family: "Book Hand", serif;
}` } },
    { exercise: { task: { en: 'A bold file for the same family: name `Book Hand`, file `fonts/book-bold.woff2`, `font-weight: 700`, and `font-display: swap`.', hi: 'Same family ki bold file: naam `Book Hand`, file `fonts/book-bold.woff2`, `font-weight: 700`, aur `font-display: swap`.' }, html: `<h1>Slow boats to Kochi</h1>
<p>Four mornings on the river, with tea.</p>`, starter: '', test: 'return sheet("@font-face {\\n  font-family: \\"Book Hand\\";\\n  src: url(\\"fonts/book-bold.woff2\\") format(\\"woff2\\");\\n  font-weight: 700;\\n  font-display: swap;\\n}");', solution: `@font-face {
  font-family: "Book Hand";
  src: url("fonts/book-bold.woff2") format("woff2");
  font-weight: 700;
  font-display: swap;
}` } },
    { exercise: { task: { en: 'First look whether the font is on the device (`local("Avenir Next")`), then load `fonts/avenir.woff2`. The family is called `Title`.', hi: 'Pehle dekho font device mein hai (`local("Avenir Next")`), phir `fonts/avenir.woff2` load karo. Family ka naam `Title`.' }, html: `<h1>Slow boats to Kochi</h1>
<p>Four mornings on the river, with tea.</p>`, starter: '', test: 'return sheet("@font-face {\\n  font-family: \\"Title\\";\\n  src: local(\\"Avenir Next\\"), url(\\"fonts/avenir.woff2\\") format(\\"woff2\\");\\n}");', solution: `@font-face {
  font-family: "Title";
  src: local("Avenir Next"), url("fonts/avenir.woff2") format("woff2");
}` } },
    { exercise: { task: { en: 'Load the Hindi letters only if the page needs them: name `Site Hindi`, file `fonts/hindi.woff2`, `unicode-range: U+0900-097F`.', hi: 'Hindi akshar tabhi load karo jab page ko chahiye: naam `Site Hindi`, file `fonts/hindi.woff2`, `unicode-range: U+0900-097F`.' }, html: `<h1>Slow boats to Kochi</h1>
<p>Four mornings on the river, with tea.</p>`, starter: '', test: 'return sheet("@font-face {\\n  font-family: \\"Site Hindi\\";\\n  src: url(\\"fonts/hindi.woff2\\") format(\\"woff2\\");\\n  unicode-range: U+0900-097F;\\n}");', solution: `@font-face {
  font-family: "Site Hindi";
  src: url("fonts/hindi.woff2") format("woff2");
  unicode-range: U+0900-097F;
}` } },
    { exercise: { task: { en: 'The page must not jump when the font arrives. Describe a spare font that is as wide as yours: name `Spare`, `src: local("Arial")`, `size-adjust: 107%`, `ascent-override: 90%`, `descent-override: 22%`, `line-gap-override: 0%`.', hi: 'Font aane par page na uchhle. Extra font banao jo tumhare jitna chauda ho: naam `Spare`, `src: local("Arial")`, `size-adjust: 107%`, `ascent-override: 90%`, `descent-override: 22%`, `line-gap-override: 0%`.' }, html: `<h1>Slow boats to Kochi</h1>
<p>Four mornings on the river, with tea.</p>`, starter: '', test: 'return sheet("@font-face {\\n  font-family: \\"Spare\\";\\n  src: local(\\"Arial\\");\\n  size-adjust: 107%;\\n  ascent-override: 90%;\\n  descent-override: 22%;\\n  line-gap-override: 0%;\\n}");', solution: `@font-face {
  font-family: "Spare";
  src: local("Arial");
  size-adjust: 107%;
  ascent-override: 90%;
  descent-override: 22%;
  line-gap-override: 0%;
}` } },
    { en: `\`font-display\` knows five words:

| Value | While the font is loading |
|---|---|
| \`block\` | invisible text for up to 3 seconds, then the spare font |
| \`swap\` | the spare font at once, changed whenever the file arrives |
| \`fallback\` | very short invisible, then the spare font; changed only within 3 seconds |
| \`optional\` | very short invisible; if the file is not there, the spare font stays |
| \`auto\` | the browser decides |`, hi: `\`font-display\` ke paanch shabd:

| Value | Font load hote waqt |
|---|---|
| \`block\` | 3 second tak text gayab, phir extra font |
| \`swap\` | turant extra font, file aate hi badlo |
| \`fallback\` | bahut thodi der gayab, phir extra; badlaav sirf 3 second ke andar |
| \`optional\` | bahut thodi der gayab; file na aaye to extra hi rahe |
| \`auto\` | browser tay kare |` },
    { quiz: [{ q: { en: 'Your text should be readable at once, whatever happens. Which value?', hi: 'Text turant padha jaaye, kuch bhi ho. Kaunsi value?' }, options: ['`block`', '`swap`', '`auto`'], answer: 1, why: { en: '`swap` shows the spare font from the first moment.', hi: '`swap` pehle pal se extra font dikhata hai.' } }] },
  ],
};
