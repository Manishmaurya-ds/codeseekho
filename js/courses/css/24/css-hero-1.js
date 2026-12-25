export default {
  id: 'css-hero-1',
  title: { en: 'First screens 1', hi: 'Pehli screens 1' },
  blocks: [
    { en: 'The first screen decides in three seconds whether somebody stays. Twelve ways to say: here you are right.', hi: 'Pehli screen teen second mein tay karti hai ki koi rukega ya nahi. Baarah tareeke kehne ke: tum sahi jagah ho.' },
    { h: { en: 'Words on the left, light on the right', hi: 'Left mein shabd, right mein roshni' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: a grid, the content in the middle from top to bottom, \`justify-items: start\`, \`16px\` between them, at least \`80svh\` high, \`7vw\` air inside, padding and border count into the width, ground \`radial-gradient(circle at 90% 15%, #fde68a, transparent 45%), linear-gradient(#38bdf8, #e0f2fe)\`, letters \`#0c2a45\`
- **\`.h h1, .h p\`**: no margin
- **\`.h h1\`**: at most \`11ch\` wide, letters \`clamp(42px, 10vw, 96px)\` big, line height \`1\`
- **\`.h a\`**: \`16px 28px\` air inside, ends round like a pill (\`99px\`), ground \`#0c2a45\`, letters \`white\`, no underline, weight \`700\``, hi: `Design sheet:

- **\`.h\`**: ek grid, content upar-neeche se beech mein, \`justify-items: start\`, beech mein \`16px\`, kam se kam \`80svh\` ooncha, andar \`7vw\` hawa, padding aur border chaudai mein gine, zameen \`radial-gradient(circle at 90% 15%, #fde68a, transparent 45%), linear-gradient(#38bdf8, #e0f2fe)\`, akshar \`#0c2a45\`
- **\`.h h1, .h p\`**: bina margin
- **\`.h h1\`**: zyada se zyada \`11ch\` chauda, akshar \`clamp(42px, 10vw, 96px)\` bade, line height \`1\`
- **\`.h a\`**: andar \`16px 28px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#0c2a45\`, akshar \`white\`, underline nahi, motai \`700\`` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
    font: 18px/1.5 system-ui;
  }
}
</style>
<section class="h">
  <h1>Read the sky before you pack</h1>
  <p>Weather for people who go outside anyway.</p>
  <a href="#x">Tomorrow, hour by hour</a>
</section>`, starter: `.h {

}
.h h1, .h p {

}
.h h1 {

}
.h a {

}`, test: 'return sheet(".h {\\n  display: grid;\\n  align-content: center;\\n  justify-items: start;\\n  gap: 16px;\\n  min-height: 80svh;\\n  padding: 7vw;\\n  box-sizing: border-box;\\n  background: radial-gradient(circle at 90% 15%, #fde68a, transparent 45%), linear-gradient(#38bdf8, #e0f2fe);\\n  color: #0c2a45;\\n}\\n.h h1, .h p {\\n  margin: 0;\\n}\\n.h h1 {\\n  max-width: 11ch;\\n  font-size: clamp(42px, 10vw, 96px);\\n  line-height: 1;\\n}\\n.h a {\\n  padding: 16px 28px;\\n  border-radius: 99px;\\n  background: #0c2a45;\\n  color: white;\\n  text-decoration: none;\\n  font-weight: 700;\\n}");', solution: `.h {
  display: grid;
  align-content: center;
  justify-items: start;
  gap: 16px;
  min-height: 80svh;
  padding: 7vw;
  box-sizing: border-box;
  background: radial-gradient(circle at 90% 15%, #fde68a, transparent 45%), linear-gradient(#38bdf8, #e0f2fe);
  color: #0c2a45;
}
.h h1, .h p {
  margin: 0;
}
.h h1 {
  max-width: 11ch;
  font-size: clamp(42px, 10vw, 96px);
  line-height: 1;
}
.h a {
  padding: 16px 28px;
  border-radius: 99px;
  background: #0c2a45;
  color: white;
  text-decoration: none;
  font-weight: 700;
}`, hint: { en: 'Properties you need: `display`, `align-content`, `justify-items`, `gap`, `min-height`, `padding`, `box-sizing`, `background`, `color`, `margin`, `max-width`, `font-size`, `line-height`, `border-radius`, `text-decoration`, `font-weight`', hi: 'Ye properties lagengi: `display`, `align-content`, `justify-items`, `gap`, `min-height`, `padding`, `box-sizing`, `background`, `color`, `margin`, `max-width`, `font-size`, `line-height`, `border-radius`, `text-decoration`, `font-weight`' } } },
    { h: { en: 'A question that fills the screen', hi: 'Poori screen ka ek sawaal' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: a grid, the whole content in the middle, both ways, \`30px\` between them, at least \`90svh\` high, \`24px\` air inside, padding and border count into the width, ground \`#fffbeb\`, text in the middle
- **\`.h h1\`**: at most \`14ch\` wide, in the middle of the page (automatic margin left and right), letters \`#78350f\`, font \`400 clamp(40px, 9vw, 84px)/1.05 Georgia, serif\`
- **\`.h form\`**: its children side by side, what does not fit goes to the next line, pushed to the middle, \`10px\` between them
- **\`.h input\`**: \`16px 20px\` air inside, no border, line below \`3px solid #d97706\`, no ground, the font of the page
- **\`.h button\`**: \`16px 26px\` air inside, no border, corners \`12px\`, ground \`#d97706\`, letters \`white\`, font \`700 17px system-ui\``, hi: `Design sheet:

- **\`.h\`**: ek grid, poora content beech mein, dono taraf se, beech mein \`30px\`, kam se kam \`90svh\` ooncha, andar \`24px\` hawa, padding aur border chaudai mein gine, zameen \`#fffbeb\`, text beech mein
- **\`.h h1\`**: zyada se zyada \`14ch\` chauda, page ke beech (left-right automatic margin), akshar \`#78350f\`, font \`400 clamp(40px, 9vw, 84px)/1.05 Georgia, serif\`
- **\`.h form\`**: bachche saath-saath, jo na aaye wo agli line mein, beech mein, beech mein \`10px\`
- **\`.h input\`**: andar \`16px 20px\` hawa, bina border, neeche line \`3px solid #d97706\`, bina zameen, page ka font
- **\`.h button\`**: andar \`16px 26px\` hawa, bina border, kone \`12px\`, zameen \`#d97706\`, akshar \`white\`, font \`700 17px system-ui\`` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
    font: 18px/1.5 system-ui;
  }
}
</style>
<section class="h">
  <h1>What did you learn this week?</h1>
  <form>
    <input placeholder="One sentence is enough" aria-label="Answer">
    <button>Keep it</button>
  </form>
</section>`, starter: '', test: 'return sheet(".h {\\n  display: grid;\\n  place-content: center;\\n  gap: 30px;\\n  min-height: 90svh;\\n  padding: 24px;\\n  box-sizing: border-box;\\n  background: #fffbeb;\\n  text-align: center;\\n}\\n.h h1 {\\n  max-width: 14ch;\\n  margin: 0 auto;\\n  color: #78350f;\\n  font: 400 clamp(40px, 9vw, 84px)/1.05 Georgia, serif;\\n}\\n.h form {\\n  display: flex;\\n  flex-wrap: wrap;\\n  justify-content: center;\\n  gap: 10px;\\n}\\n.h input {\\n  padding: 16px 20px;\\n  border: 0;\\n  border-bottom: 3px solid #d97706;\\n  background: none;\\n  font: inherit;\\n}\\n.h button {\\n  padding: 16px 26px;\\n  border: 0;\\n  border-radius: 12px;\\n  background: #d97706;\\n  color: white;\\n  font: 700 17px system-ui;\\n}");', solution: `.h {
  display: grid;
  place-content: center;
  gap: 30px;
  min-height: 90svh;
  padding: 24px;
  box-sizing: border-box;
  background: #fffbeb;
  text-align: center;
}
.h h1 {
  max-width: 14ch;
  margin: 0 auto;
  color: #78350f;
  font: 400 clamp(40px, 9vw, 84px)/1.05 Georgia, serif;
}
.h form {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}
.h input {
  padding: 16px 20px;
  border: 0;
  border-bottom: 3px solid #d97706;
  background: none;
  font: inherit;
}
.h button {
  padding: 16px 26px;
  border: 0;
  border-radius: 12px;
  background: #d97706;
  color: white;
  font: 700 17px system-ui;
}`, hint: { en: 'Properties you need: `display`, `place-content`, `gap`, `min-height`, `padding`, `box-sizing`, `background`, `text-align`, `max-width`, `margin`, `color`, `font`, `flex-wrap`, `justify-content`, `border`, `border-bottom`, `border-radius`', hi: 'Ye properties lagengi: `display`, `place-content`, `gap`, `min-height`, `padding`, `box-sizing`, `background`, `text-align`, `max-width`, `margin`, `color`, `font`, `flex-wrap`, `justify-content`, `border`, `border-bottom`, `border-radius`' } } },
    { h: { en: 'Photo below, title cuts into it', hi: 'Neeche photo, title usme ghusa' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: \`8vw 5vw\` air inside, ground \`#f1ede4\`
- **\`.h h1\`**: the reference for what lies on it, layer \`1\`, outer distance \`0 0 -0.42em\`, letters \`clamp(52px, 15vw, 180px)\` big, line height \`0.9\`, distance between the letters \`-0.05em\`, letters \`#13303a\`, mixes with the ground: \`multiply\`
- **\`.h img\`**: a line of its own (block), \`100%\` wide, \`56vh\` high, the picture fills its place without being squeezed, corners \`18px\``, hi: `Design sheet:

- **\`.h\`**: andar \`8vw 5vw\` hawa, zameen \`#f1ede4\`
- **\`.h h1\`**: uske upar wali cheezon ka sandarbh, layer \`1\`, bahar \`0 0 -0.42em\` doori, akshar \`clamp(52px, 15vw, 180px)\` bade, line height \`0.9\`, aksharon ke beech \`-0.05em\`, akshar \`#13303a\`, zameen se mile: \`multiply\`
- **\`.h img\`**: apni alag line (block), \`100%\` chauda, \`56vh\` ooncha, picture bina dabe apni jagah bhare, kone \`18px\`` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
    font: 18px/1.5 system-ui;
  }
}
</style>
<section class="h">
  <h1>Boats that wait</h1>
  <img src="photos/sea.jpg" alt="Calm sea">
</section>`, starter: '', test: 'return sheet(".h {\\n  padding: 8vw 5vw;\\n  background: #f1ede4;\\n}\\n.h h1 {\\n  position: relative;\\n  z-index: 1;\\n  margin: 0 0 -0.42em;\\n  font-size: clamp(52px, 15vw, 180px);\\n  line-height: 0.9;\\n  letter-spacing: -0.05em;\\n  color: #13303a;\\n  mix-blend-mode: multiply;\\n}\\n.h img {\\n  display: block;\\n  width: 100%;\\n  height: 56vh;\\n  object-fit: cover;\\n  border-radius: 18px;\\n}");', solution: `.h {
  padding: 8vw 5vw;
  background: #f1ede4;
}
.h h1 {
  position: relative;
  z-index: 1;
  margin: 0 0 -0.42em;
  font-size: clamp(52px, 15vw, 180px);
  line-height: 0.9;
  letter-spacing: -0.05em;
  color: #13303a;
  mix-blend-mode: multiply;
}
.h img {
  display: block;
  width: 100%;
  height: 56vh;
  object-fit: cover;
  border-radius: 18px;
}`, hint: { en: 'Properties you need: `padding`, `background`, `position`, `z-index`, `margin`, `font-size`, `line-height`, `letter-spacing`, `color`, `mix-blend-mode`, `display`, `width`, `height`, `object-fit`, `border-radius`', hi: 'Ye properties lagengi: `padding`, `background`, `position`, `z-index`, `margin`, `font-size`, `line-height`, `letter-spacing`, `color`, `mix-blend-mode`, `display`, `width`, `height`, `object-fit`, `border-radius`' } } },
    { h: { en: 'Three photos that lean on each other', hi: 'Teen photo ek doosre par' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: \`60px 20px\` air inside, ground \`#3b2114\`, letters \`#ffeeda\`, text in the middle, what sticks out is cut off
- **\`.h div\`**: its children side by side, pushed to the middle, \`260px\` high
- **\`.h img\`**: \`170px\` wide, \`230px\` high, the picture fills its place without being squeezed, border \`6px solid #ffeeda\`, corners \`16px\`
- **\`.h img:nth-child(1)\`**: turned by \`-9deg\`, moved by \`30px 12px\`
- **\`.h img:nth-child(2)\`**: the reference for what lies on it, layer \`1\`
- **\`.h img:nth-child(3)\`**: turned by \`9deg\`, moved by \`-30px 12px\`
- **\`.h h1\`**: outer distance \`20px auto 0\`, at most \`12ch\` wide, font \`600 clamp(36px, 8vw, 72px)/1.05 Georgia, serif\``, hi: `Design sheet:

- **\`.h\`**: andar \`60px 20px\` hawa, zameen \`#3b2114\`, akshar \`#ffeeda\`, text beech mein, jo bahar nikle wo kata
- **\`.h div\`**: bachche saath-saath, beech mein, \`260px\` ooncha
- **\`.h img\`**: \`170px\` chauda, \`230px\` ooncha, picture bina dabe apni jagah bhare, border \`6px solid #ffeeda\`, kone \`16px\`
- **\`.h img:nth-child(1)\`**: \`-9deg\` ghooma, \`30px 12px\` khiska
- **\`.h img:nth-child(2)\`**: uske upar wali cheezon ka sandarbh, layer \`1\`
- **\`.h img:nth-child(3)\`**: \`9deg\` ghooma, \`-30px 12px\` khiska
- **\`.h h1\`**: bahar \`20px auto 0\` doori, zyada se zyada \`12ch\` chauda, font \`600 clamp(36px, 8vw, 72px)/1.05 Georgia, serif\`` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
    font: 18px/1.5 system-ui;
  }
}
</style>
<section class="h">
  <div>
    <img src="photos/coffee.jpg" alt="Coffee">
    <img src="photos/croissant.jpg" alt="Croissant">
    <img src="photos/cafe.jpg" alt="Cafe">
  </div>
  <h1>Mornings, taken seriously</h1>
</section>`, starter: `.h {

}
.h div {

}
.h img {

}
.h img:nth-child(1) {

}
.h img:nth-child(2) {

}
.h img:nth-child(3) {

}
.h h1 {

}`, test: 'return sheet(".h {\\n  padding: 60px 20px;\\n  background: #3b2114;\\n  color: #ffeeda;\\n  text-align: center;\\n  overflow: hidden;\\n}\\n.h div {\\n  display: flex;\\n  justify-content: center;\\n  height: 260px;\\n}\\n.h img {\\n  width: 170px;\\n  height: 230px;\\n  object-fit: cover;\\n  border: 6px solid #ffeeda;\\n  border-radius: 16px;\\n}\\n.h img:nth-child(1) {\\n  rotate: -9deg;\\n  translate: 30px 12px;\\n}\\n.h img:nth-child(2) {\\n  position: relative;\\n  z-index: 1;\\n}\\n.h img:nth-child(3) {\\n  rotate: 9deg;\\n  translate: -30px 12px;\\n}\\n.h h1 {\\n  margin: 20px auto 0;\\n  max-width: 12ch;\\n  font: 600 clamp(36px, 8vw, 72px)/1.05 Georgia, serif;\\n}");', solution: `.h {
  padding: 60px 20px;
  background: #3b2114;
  color: #ffeeda;
  text-align: center;
  overflow: hidden;
}
.h div {
  display: flex;
  justify-content: center;
  height: 260px;
}
.h img {
  width: 170px;
  height: 230px;
  object-fit: cover;
  border: 6px solid #ffeeda;
  border-radius: 16px;
}
.h img:nth-child(1) {
  rotate: -9deg;
  translate: 30px 12px;
}
.h img:nth-child(2) {
  position: relative;
  z-index: 1;
}
.h img:nth-child(3) {
  rotate: 9deg;
  translate: -30px 12px;
}
.h h1 {
  margin: 20px auto 0;
  max-width: 12ch;
  font: 600 clamp(36px, 8vw, 72px)/1.05 Georgia, serif;
}`, hint: { en: 'Properties you need: `padding`, `background`, `color`, `text-align`, `overflow`, `display`, `justify-content`, `height`, `width`, `object-fit`, `border`, `border-radius`, `rotate`, `translate`, `position`, `z-index`, `margin`, `max-width`, `font`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `text-align`, `overflow`, `display`, `justify-content`, `height`, `width`, `object-fit`, `border`, `border-radius`, `rotate`, `translate`, `position`, `z-index`, `margin`, `max-width`, `font`' } } },
    { h: { en: 'A phone in the light', hi: 'Roshni mein phone' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: a grid, \`30px\` between them, middle from top to bottom, what sticks out is cut off, \`50px 7vw 0\` air inside, ground \`radial-gradient(circle at 70% 60%, #4f46e5, #1e1b4b 65%)\`, letters \`white\`
- **\`.h h1\`**: no margin, letters \`clamp(38px, 8vw, 76px)\` big, line height \`1.02\`, distance between the letters \`-0.03em\`
- **\`.h p\`**: outer distance \`10px 0 0\`, letters \`#c7d2fe\`
- **\`.h figure\`**: \`min(100%, 250px)\` wide, in the middle of the page (automatic margin left and right), \`12px 12px 0\` air inside, corners \`40px 40px 0 0\`, ground \`#0b0a1d\`, shadow \`0 0 90px rgb(129 140 248 / 60%)\`
- **\`.h img\`**: a line of its own (block), \`100%\` wide, \`320px\` high, the picture fills its place without being squeezed, corners \`28px 28px 0 0\`
- From \`800px\` width on: **\`.h\`**: columns \`1.3fr 1fr\``, hi: `Design sheet:

- **\`.h\`**: ek grid, beech mein \`30px\`, upar-neeche se beech mein, jo bahar nikle wo kata, andar \`50px 7vw 0\` hawa, zameen \`radial-gradient(circle at 70% 60%, #4f46e5, #1e1b4b 65%)\`, akshar \`white\`
- **\`.h h1\`**: bina margin, akshar \`clamp(38px, 8vw, 76px)\` bade, line height \`1.02\`, aksharon ke beech \`-0.03em\`
- **\`.h p\`**: bahar \`10px 0 0\` doori, akshar \`#c7d2fe\`
- **\`.h figure\`**: \`min(100%, 250px)\` chauda, page ke beech (left-right automatic margin), andar \`12px 12px 0\` hawa, kone \`40px 40px 0 0\`, zameen \`#0b0a1d\`, shadow \`0 0 90px rgb(129 140 248 / 60%)\`
- **\`.h img\`**: apni alag line (block), \`100%\` chauda, \`320px\` ooncha, picture bina dabe apni jagah bhare, kone \`28px 28px 0 0\`
- \`800px\` chaudai se: **\`.h\`**: column \`1.3fr 1fr\`` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
    font: 18px/1.5 system-ui;
  }
}
</style>
<section class="h">
  <div>
    <h1>Your bus is two minutes away</h1>
    <p>And it says sorry.</p>
  </div>
  <figure>
    <img src="photos/city.jpg" alt="Map of the city">
  </figure>
</section>`, starter: '', test: 'return sheet(".h {\\n  display: grid;\\n  gap: 30px;\\n  align-items: center;\\n  overflow: hidden;\\n  padding: 50px 7vw 0;\\n  background: radial-gradient(circle at 70% 60%, #4f46e5, #1e1b4b 65%);\\n  color: white;\\n}\\n.h h1 {\\n  margin: 0;\\n  font-size: clamp(38px, 8vw, 76px);\\n  line-height: 1.02;\\n  letter-spacing: -0.03em;\\n}\\n.h p {\\n  margin: 10px 0 0;\\n  color: #c7d2fe;\\n}\\n.h figure {\\n  width: min(100%, 250px);\\n  margin: 0 auto;\\n  padding: 12px 12px 0;\\n  border-radius: 40px 40px 0 0;\\n  background: #0b0a1d;\\n  box-shadow: 0 0 90px rgb(129 140 248 / 60%);\\n}\\n.h img {\\n  display: block;\\n  width: 100%;\\n  height: 320px;\\n  object-fit: cover;\\n  border-radius: 28px 28px 0 0;\\n}\\n@media (min-width: 800px) {\\n  .h {\\n    grid-template-columns: 1.3fr 1fr;\\n  }\\n}");', solution: `.h {
  display: grid;
  gap: 30px;
  align-items: center;
  overflow: hidden;
  padding: 50px 7vw 0;
  background: radial-gradient(circle at 70% 60%, #4f46e5, #1e1b4b 65%);
  color: white;
}
.h h1 {
  margin: 0;
  font-size: clamp(38px, 8vw, 76px);
  line-height: 1.02;
  letter-spacing: -0.03em;
}
.h p {
  margin: 10px 0 0;
  color: #c7d2fe;
}
.h figure {
  width: min(100%, 250px);
  margin: 0 auto;
  padding: 12px 12px 0;
  border-radius: 40px 40px 0 0;
  background: #0b0a1d;
  box-shadow: 0 0 90px rgb(129 140 248 / 60%);
}
.h img {
  display: block;
  width: 100%;
  height: 320px;
  object-fit: cover;
  border-radius: 28px 28px 0 0;
}
@media (min-width: 800px) {
  .h {
    grid-template-columns: 1.3fr 1fr;
  }
}`, hint: { en: 'Properties you need: `display`, `gap`, `align-items`, `overflow`, `padding`, `background`, `color`, `margin`, `font-size`, `line-height`, `letter-spacing`, `width`, `border-radius`, `box-shadow`, `height`, `object-fit`, `grid-template-columns`', hi: 'Ye properties lagengi: `display`, `gap`, `align-items`, `overflow`, `padding`, `background`, `color`, `margin`, `font-size`, `line-height`, `letter-spacing`, `width`, `border-radius`, `box-shadow`, `height`, `object-fit`, `grid-template-columns`' } } },
    { h: { en: 'Only letters and one line', hi: 'Sirf akshar aur ek line' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: its children one below the other (flex), the first at the very left, the last at the very right, at least \`88svh\` high, \`28px 6vw\` air inside, padding and border count into the width, line above \`14px solid #111111\`, ground \`#ffffff\`, letters \`#111111\`
- **\`.h p\`**: no margin
- **\`.h h1\`**: at most \`12ch\` wide, no margin, letters \`clamp(46px, 12vw, 140px)\` big, weight \`500\`, line height \`0.94\`, distance between the letters \`-0.05em\`, lines of nearly the same length`, hi: `Design sheet:

- **\`.h\`**: bachche ek ke neeche ek (flex), pehla bilkul left, aakhri bilkul right, kam se kam \`88svh\` ooncha, andar \`28px 6vw\` hawa, padding aur border chaudai mein gine, upar line \`14px solid #111111\`, zameen \`#ffffff\`, akshar \`#111111\`
- **\`.h p\`**: bina margin
- **\`.h h1\`**: zyada se zyada \`12ch\` chauda, bina margin, akshar \`clamp(46px, 12vw, 140px)\` bade, motai \`500\`, line height \`0.94\`, aksharon ke beech \`-0.05em\`, lagbhag barabar lines` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
    font: 18px/1.5 system-ui;
  }
}
</style>
<section class="h">
  <p>Zoya Ali, illustrator</p>
  <h1>I draw what you describe badly.</h1>
</section>`, starter: '', test: 'return sheet(".h {\\n  display: flex;\\n  flex-direction: column;\\n  justify-content: space-between;\\n  min-height: 88svh;\\n  padding: 28px 6vw;\\n  box-sizing: border-box;\\n  border-top: 14px solid #111111;\\n  background: #ffffff;\\n  color: #111111;\\n}\\n.h p {\\n  margin: 0;\\n}\\n.h h1 {\\n  max-width: 12ch;\\n  margin: 0;\\n  font-size: clamp(46px, 12vw, 140px);\\n  font-weight: 500;\\n  line-height: 0.94;\\n  letter-spacing: -0.05em;\\n  text-wrap: balance;\\n}");', solution: `.h {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 88svh;
  padding: 28px 6vw;
  box-sizing: border-box;
  border-top: 14px solid #111111;
  background: #ffffff;
  color: #111111;
}
.h p {
  margin: 0;
}
.h h1 {
  max-width: 12ch;
  margin: 0;
  font-size: clamp(46px, 12vw, 140px);
  font-weight: 500;
  line-height: 0.94;
  letter-spacing: -0.05em;
  text-wrap: balance;
}`, hint: { en: 'Properties you need: `display`, `flex-direction`, `justify-content`, `min-height`, `padding`, `box-sizing`, `border-top`, `background`, `color`, `margin`, `max-width`, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-wrap`', hi: 'Ye properties lagengi: `display`, `flex-direction`, `justify-content`, `min-height`, `padding`, `box-sizing`, `border-top`, `background`, `color`, `margin`, `max-width`, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-wrap`' } } },
  ],
};
