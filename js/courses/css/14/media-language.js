export default {
  id: 'media-language',
  title: { en: 'How to ask: and, or, not, between', hi: 'Kaise poochhein: and, or, not, beech mein' },
  blocks: [
    { en: `Conditions can be combined:

| You write | It means |
|---|---|
| \`(min-width: 600px) and (max-width: 900px)\` | both |
| \`(600px <= width <= 900px)\` | the same, shorter |
| \`(width < 500px), (orientation: portrait)\` | one of them (comma = or) |
| \`not (hover)\` | the opposite |
| \`print\`, \`screen\` | on paper, on the screen |`, hi: `Shartein jod sakte ho:

| Likhte ho | Matlab |
|---|---|
| \`(min-width: 600px) and (max-width: 900px)\` | dono |
| \`(600px <= width <= 900px)\` | wahi, chhota |
| \`(width < 500px), (orientation: portrait)\` | koi ek (comma = ya) |
| \`not (hover)\` | ulta |
| \`print\`, \`screen\` | kaagaz par, screen par |` },
    { exercise: { task: { en: 'Between `500px` and `900px` (both with `and`) the box is `gold`.', hi: '`500px` aur `900px` ke beech (dono `and` se) box `gold`.' }, html: `<style data-cs>
@layer base {
  .box { padding: 30px; background: #eeeeee; }
}
</style>
<div class="box">Watch my colour</div>`, starter: '', test: 'return sheet("@media (min-width: 500px) and (max-width: 900px) {\\n  .box {\\n    background: gold;\\n  }\\n}");', solution: `@media (min-width: 500px) and (max-width: 900px) {
  .box {
    background: gold;
  }
}` } },
    { exercise: { task: { en: 'The same in the new form, `teal`: `(500px <= width <= 900px)`.', hi: 'Wahi naye roop mein, `teal`: `(500px <= width <= 900px)`.' }, html: `<style data-cs>
@layer base {
  .box { padding: 30px; background: #eeeeee; }
}
</style>
<div class="box">Watch my colour</div>`, starter: '', test: 'return sheet("@media (500px \\u003c= width \\u003c= 900px) {\\n  .box {\\n    background: teal;\\n  }\\n}");', solution: `@media (500px <= width <= 900px) {
  .box {
    background: teal;
  }
}` } },
    { exercise: { task: { en: 'When the device is held upright (`orientation: portrait`), the box is `pink`; in `landscape` it is `skyblue`.', hi: 'Device khada ho (`orientation: portrait`) to box `pink`; `landscape` mein `skyblue`.' }, html: `<style data-cs>
@layer base {
  .box { padding: 30px; background: #eeeeee; }
}
</style>
<div class="box">Watch my colour</div>`, starter: '', test: 'return sheet("@media (orientation: portrait) {\\n  .box {\\n    background: pink;\\n  }\\n}\\n@media (orientation: landscape) {\\n  .box {\\n    background: skyblue;\\n  }\\n}");', solution: `@media (orientation: portrait) {
  .box {
    background: pink;
  }
}
@media (orientation: landscape) {
  .box {
    background: skyblue;
  }
}` } },
    { exercise: { task: { en: 'Low windows, for example a phone on its side: `(max-height: 420px)`: padding only `8px`.', hi: 'Neechi window, jaise leta hua phone: `(max-height: 420px)`: padding sirf `8px`.' }, html: `<style data-cs>
@layer base {
  .box { padding: 30px; background: #eeeeee; }
}
</style>
<div class="box">Watch my colour</div>`, starter: '', test: 'return sheet("@media (max-height: 420px) {\\n  .box {\\n    padding: 8px;\\n  }\\n}");', solution: `@media (max-height: 420px) {
  .box {
    padding: 8px;
  }
}` } },
    { exercise: { task: { en: 'Very wide screens: `(min-aspect-ratio: 16/9)`: the box is `60%` wide.', hi: 'Bahut chaudi screen: `(min-aspect-ratio: 16/9)`: box `60%` chauda.' }, html: `<style data-cs>
@layer base {
  .box { padding: 30px; background: #eeeeee; }
}
</style>
<div class="box">Watch my colour</div>`, starter: '', test: 'return sheet("@media (min-aspect-ratio: 16/9) {\\n  .box {\\n    width: 60%;\\n  }\\n}");', solution: `@media (min-aspect-ratio: 16/9) {
  .box {
    width: 60%;
  }
}` } },
    { exercise: { task: { en: 'Only on the screen, not on paper: `screen and (min-width: 800px)`: letters `24px`.', hi: 'Sirf screen par, kaagaz par nahi: `screen and (min-width: 800px)`: akshar `24px`.' }, html: `<style data-cs>
@layer base {
  .box { padding: 30px; background: #eeeeee; }
}
</style>
<div class="box">Watch my colour</div>`, starter: '', test: 'return sheet("@media screen and (min-width: 800px) {\\n  .box {\\n    font-size: 24px;\\n  }\\n}");', solution: `@media screen and (min-width: 800px) {
  .box {
    font-size: 24px;
  }
}` } },
  ],
};
