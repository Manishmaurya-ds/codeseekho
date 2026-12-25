export default {
  id: 'gradients',
  title: { en: 'Gradients', hi: 'Gradients' },
  blocks: [
    { en: `A **gradient** is a smooth change from one colour to the next. It is a background image, so you use \`background\`.

- \`linear-gradient(to right, orange, crimson)\` in one direction. \`to right\`, \`to bottom\`, or an angle such as \`135deg\`.
- \`radial-gradient(circle, white, navy)\` from the middle to the outside.
- \`conic-gradient(red, yellow, green, red)\` around a point, like a wheel.

Each colour can have a place: \`linear-gradient(#111 0%, #111 60%, gold 60%)\` changes suddenly at 60%.`, hi: `**Gradient** ek rang se doosre mein dheere-dheere badlaav hai. Ye background image hai, isliye \`background\` use karo.

- \`linear-gradient(to right, orange, crimson)\` ek disha mein. \`to right\`, \`to bottom\`, ya angle jaise \`135deg\`.
- \`radial-gradient(circle, white, navy)\` beech se bahar.
- \`conic-gradient(red, yellow, green, red)\` ek point ke aas-paas, pahiye jaisa.

Har rang ki jagah ho sakti hai: \`linear-gradient(#111 0%, #111 60%, gold 60%)\` 60% par achanak badalta hai.` },
    { title: { en: 'Four gradients', hi: 'Chaar gradients' }, code: `<style>
  div { height: 90px; margin-bottom: 12px; border-radius: 14px; }
  .sunset { background: linear-gradient(to right, #ff9a44, #fc6076); }
  .night  { background: linear-gradient(135deg, #0f2027, #203a43, #2c5364); }
  .lamp   { background: radial-gradient(circle, #ffe9b0, #7a4b12); }
  .wheel  { background: conic-gradient(#e4572e, #ffc914, #2e933c, #1d5fa8, #e4572e); width: 90px; border-radius: 50%; }
</style>
<div class="sunset"></div>
<div class="night"></div>
<div class="lamp"></div>
<div class="wheel"></div>` },
    { how: { en: `1. \`.sunset\`: two related colours from left to right.
2. \`.night\`: three dark colours from corner to corner.
3. \`.lamp\`: light in the middle.
4. \`.wheel\`: first and last colour are the same, so you see no edge.`, hi: `1. \`.sunset\`: do milte-julte rang left se right.
2. \`.night\`: teen dark rang kone se kone.
3. \`.lamp\`: beech mein roshni.
4. \`.wheel\`: pehla aur aakhri rang same, isliye jod nahi dikhta.` } },
    { title: { en: 'Gold text and a shade over a photo', hi: 'Sunehra text aur photo par chhaya' }, code: `<style>
  .hero {
    background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 75%)), url(photos/perfume.jpg) center / cover;
    padding: 110px 20px 40px;
    text-align: center;
  }
  .hero h1 {
    font: 400 46px Georgia, serif;
    margin: 0;
    background: linear-gradient(90deg, #b8860b, #ffe9a8, #b8860b);
    background-clip: text;
    color: transparent;
  }
  .hero p { color: #eee; }
</style>
<div class="hero">
  <h1>Amber No. 7</h1>
  <p>A warm evening in a bottle</p>
</div>` },
    { how: { en: `1. \`background\` has two layers with a comma between them: the shade lies on top of the photo.
2. The shade goes from light to dark, so the text at the bottom is easy to read.
3. Gold text: the gradient is cut to the shape of the letters (\`background-clip: text\`), and the letters themselves are see-through.`, hi: `1. \`background\` mein comma se do parat hain: chhaya photo ke upar hai.
2. Chhaya halke se dark hoti hai, isliye neeche ka text aasaani se padha jaata hai.
3. Sunehra text: gradient aksharon ke aakaar mein kata hai (\`background-clip: text\`), aur akshar khud aar-paar hain.` } },
    { quiz: [{ q: { en: '? Which one runs from top to bottom?', hi: 'Upar se neeche kaunsa chalta hai?' }, options: ['`linear-gradient(to right, red, blue)`', '`linear-gradient(to bottom, red, blue)`', '`radial-gradient(red, blue)`', '`conic-gradient(red, blue)`'], answer: 1, why: { en: '`to bottom` is also what you get without a direction.', hi: 'Bina disha ke bhi `to bottom` hi hota hai.' } }, { q: { en: '? Which property takes a gradient?', hi: 'Gradient kaunsi property mein jaata hai?' }, options: ['`color`', '`background-color`', '`background`', '`border-radius`'], answer: 2, why: { en: 'A gradient is an image, so `background` or `background-image`.', hi: 'Gradient image hai, isliye `background` ya `background-image`.' } }, { q: { en: '? How do you darken a photo behind text?', hi: 'Text ke peeche photo ko dark kaise karte ho?' }, options: [{ en: 'Make the text bigger', hi: 'Text bada karke' }, { en: 'Put a half-black gradient layer over it', hi: 'Upar aadhi-kaali gradient parat lagakar' }, { en: 'Use `alt`', hi: '`alt` se' }, { en: 'Use a smaller photo', hi: 'Chhoti photo se' }], answer: 1, why: { en: 'Several background layers, separated by commas.', hi: 'Kai background parat, comma se alag.' } }] },
    { exercise: { task: { en: 'Give `.bar` a gradient to the right from `orange` to `red`.', hi: '`.bar` ko right ki taraf `orange` se `red` gradient do.' }, starter: `<style>
  .bar { height: 80px; }
</style>
<div class="bar"></div>`, test: 'return same("\\u003cstyle>\\n  .bar { height: 80px; background: linear-gradient(to right, orange, red); }\\n\\u003c/style>\\n\\u003cdiv class=\\"bar\\">\\u003c/div>");', solution: `<style>
  .bar { height: 80px; background: linear-gradient(to right, orange, red); }
</style>
<div class="bar"></div>` } },
    { exercise: { task: { en: 'Give the page (`body`) a gradient of 135 degrees from `#141e30` to `#243b55` and `white` text.', hi: 'Page (`body`) ko 135 degree ka gradient `#141e30` se `#243b55` aur `white` text do.' }, starter: `<style>
  body { min-height: 200px; }
</style>
<h1>Planetarium</h1>`, test: 'return same("\\u003cstyle>\\n  body { min-height: 200px; background: linear-gradient(135deg, #141e30, #243b55); color: white; }\\n\\u003c/style>\\n\\u003ch1>Planetarium\\u003c/h1>");', solution: `<style>
  body { min-height: 200px; background: linear-gradient(135deg, #141e30, #243b55); color: white; }
</style>
<h1>Planetarium</h1>` } },
    { exercise: { task: { en: 'Draw a sun: `.sun` is 150 pixels wide and high, a circle (`50%`), with a radial gradient (`circle`) from `yellow` to `orange`.', hi: 'Suraj banao: `.sun` 150 pixel chauda aur lamba, gol (`50%`), radial gradient (`circle`) `yellow` se `orange`.' }, starter: `<style>

</style>
<div class="sun"></div>`, test: 'return same("\\u003cstyle>\\n  .sun { width: 150px; height: 150px; border-radius: 50%; background: radial-gradient(circle, yellow, orange); }\\n\\u003c/style>\\n\\u003cdiv class=\\"sun\\">\\u003c/div>");', solution: `<style>
  .sun { width: 150px; height: 150px; border-radius: 50%; background: radial-gradient(circle, yellow, orange); }
</style>
<div class="sun"></div>` } },
    { exercise: { task: { en: 'Three colours: give `.flag` a gradient to the bottom from `#ff9933` over `white` to `#138808`.', hi: 'Teen rang: `.flag` ko neeche ki taraf `#ff9933` se `white` hote hue `#138808` ka gradient do.' }, starter: `<style>
  .flag { height: 150px; }
</style>
<div class="flag"></div>`, test: 'return same("\\u003cstyle>\\n  .flag { height: 150px; background: linear-gradient(to bottom, #ff9933, white, #138808); }\\n\\u003c/style>\\n\\u003cdiv class=\\"flag\\">\\u003c/div>");', solution: `<style>
  .flag { height: 150px; background: linear-gradient(to bottom, #ff9933, white, #138808); }
</style>
<div class="flag"></div>` } },
    { exercise: { task: { en: 'Hard stripes: the left half `navy`, the right half `gold`, with no soft change (both change at 50%).', hi: 'Saaf pattiyan: left aadha `navy`, right aadha `gold`, bina naram badlaav (dono 50% par badlein).' }, starter: `<style>
  .half { height: 100px; }
</style>
<div class="half"></div>`, test: 'return same("\\u003cstyle>\\n  .half { height: 100px; background: linear-gradient(to right, navy 50%, gold 50%); }\\n\\u003c/style>\\n\\u003cdiv class=\\"half\\">\\u003c/div>");', solution: `<style>
  .half { height: 100px; background: linear-gradient(to right, navy 50%, gold 50%); }
</style>
<div class="half"></div>` } },
    { exercise: { task: { en: 'Put a shade over the photo: a gradient from `rgb(0 0 0 / 10%)` to `rgb(0 0 0 / 80%)` as the first layer.', hi: 'Photo par chhaya lagao: pehli parat `rgb(0 0 0 / 10%)` se `rgb(0 0 0 / 80%)` ka gradient.' }, starter: `<style>
  .top { background: url(photos/room.jpg) center / cover; color: white; padding: 120px 20px 20px; }
</style>
<div class="top"><h1>Sea suite</h1></div>`, test: `return ck(["tidy",["js:/linear-gradient\\\\(rgba\\\\(0, 0, 0, 0\\\\.1\\\\), rgba\\\\(0, 0, 0, 0\\\\.8\\\\)\\\\), url/.test(getComputedStyle($('.top')).backgroundImage)","The gradient must be the first layer, then a comma, then the photo.","Gradient pehli parat ho, phir comma, phir photo."],".top{color:white; padding-top:120px}"]);`, solution: `<style>
  .top { background: linear-gradient(rgb(0 0 0 / 10%), rgb(0 0 0 / 80%)), url(photos/room.jpg) center / cover; color: white; padding: 120px 20px 20px; }
</style>
<div class="top"><h1>Sea suite</h1></div>` } },
    { exercise: { task: { en: 'Gold text: give `h1` the gradient `90deg, #b8860b, #ffe9a8, #b8860b`, cut it to the letters and make the letters `transparent`.', hi: 'Sunehra text: `h1` ko gradient `90deg, #b8860b, #ffe9a8, #b8860b` do, use aksharon ke aakaar mein kaato aur akshar `transparent` karo.' }, starter: `<style>
  body { background: #111; }
  h1 { font-size: 50px; }
</style>
<h1>Maharaja</h1>`, test: 'return same("\\u003cstyle>\\n  body { background: #111; }\\n  h1 { font-size: 50px; background: linear-gradient(90deg, #b8860b, #ffe9a8, #b8860b); background-clip: text; color: transparent; }\\n\\u003c/style>\\n\\u003ch1>Maharaja\\u003c/h1>");', solution: `<style>
  body { background: #111; }
  h1 { font-size: 50px; background: linear-gradient(90deg, #b8860b, #ffe9a8, #b8860b); background-clip: text; color: transparent; }
</style>
<h1>Maharaja</h1>` } },
    { exercise: { task: { en: 'Make a pie chart of 70%: `.pie` is a circle of 140 pixels with a conic gradient: `teal` up to 70%, then `lightgray` from 70%.', hi: '70% ka pie chart banao: `.pie` 140 pixel ka gola, conic gradient: 70% tak `teal`, phir 70% se `lightgray`.' }, starter: `<style>

</style>
<div class="pie"></div>`, test: 'return same("\\u003cstyle>\\n  .pie { width: 140px; height: 140px; border-radius: 50%; background: conic-gradient(teal 70%, lightgray 70%); }\\n\\u003c/style>\\n\\u003cdiv class=\\"pie\\">\\u003c/div>");', solution: `<style>
  .pie { width: 140px; height: 140px; border-radius: 50%; background: conic-gradient(teal 70%, lightgray 70%); }
</style>
<div class="pie"></div>` } },
  ],
};
