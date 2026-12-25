export default {
  id: 'css-cards-2',
  title: { en: 'Cards 2', hi: 'Cards 2' },
  blocks: [
    { en: 'Half of the web is cards. These are the ones you will need in every job.', hi: 'Aadha web cards hai. Ye wo hain jo har kaam mein lagenge.' },
    { h: { en: 'Glass card with a photo behind', hi: 'Peeche photo, aage kaanch' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: a grid, all stand at the bottom, at most \`340px\` wide, \`320px\` high, \`16px\` air inside, padding and border count into the width, corners \`26px\`, ground \`url(photos/villa.jpg) center / cover\`
- **\`.c\`**: \`20px\` air inside, border \`1px solid rgb(255 255 255 / 45%)\`, corners \`18px\`, ground \`rgb(255 255 255 / 22%)\`, what lies behind it gets \`blur(14px)\`, letters \`white\``, hi: `Design sheet:

- **\`.s\`**: ek grid, sab neeche khade, zyada se zyada \`340px\` chauda, \`320px\` ooncha, andar \`16px\` hawa, padding aur border chaudai mein gine, kone \`26px\`, zameen \`url(photos/villa.jpg) center / cover\`
- **\`.c\`**: andar \`20px\` hawa, border \`1px solid rgb(255 255 255 / 45%)\`, kone \`18px\`, zameen \`rgb(255 255 255 / 22%)\`, peeche wali cheez par \`blur(14px)\`, akshar \`white\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.45 system-ui;
  }
  h3, p {
    margin: 0;
  }
}
</style>
<div class="s">
  <article class="c">
    <h3>Evening swim</h3>
    <p>Water 27 degrees, wind asleep.</p>
  </article>
</div>`, starter: `.s {

}
.c {

}`, test: 'return sheet(".s {\\n  display: grid;\\n  align-items: end;\\n  max-width: 340px;\\n  height: 320px;\\n  padding: 16px;\\n  box-sizing: border-box;\\n  border-radius: 26px;\\n  background: url(photos/villa.jpg) center / cover;\\n}\\n.c {\\n  padding: 20px;\\n  border: 1px solid rgb(255 255 255 / 45%);\\n  border-radius: 18px;\\n  background: rgb(255 255 255 / 22%);\\n  backdrop-filter: blur(14px);\\n  color: white;\\n}");', solution: `.s {
  display: grid;
  align-items: end;
  max-width: 340px;
  height: 320px;
  padding: 16px;
  box-sizing: border-box;
  border-radius: 26px;
  background: url(photos/villa.jpg) center / cover;
}
.c {
  padding: 20px;
  border: 1px solid rgb(255 255 255 / 45%);
  border-radius: 18px;
  background: rgb(255 255 255 / 22%);
  backdrop-filter: blur(14px);
  color: white;
}`, hint: { en: 'Properties you need: `display`, `align-items`, `max-width`, `height`, `padding`, `box-sizing`, `border-radius`, `background`, `border`, `backdrop-filter`, `color`', hi: 'Ye properties lagengi: `display`, `align-items`, `max-width`, `height`, `padding`, `box-sizing`, `border-radius`, `background`, `border`, `backdrop-filter`, `color`' } } },
    { h: { en: 'Coupon to cut out', hi: 'Kaatne wala coupon' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.c\`**: a grid, columns \`auto 1fr\`, middle from top to bottom, \`18px\` between them, at most \`340px\` wide, \`20px\` air inside, border \`3px dashed #be123c\`, corners \`16px\`, ground \`#fff1f2\`, letters \`#881337\`
- **\`.c strong\`**: \`18px\` air on the right, line on the right \`3px dashed #be123c\`, letters \`42px\` big, line height \`1.3\``, hi: `Design sheet:

- **\`.c\`**: ek grid, column \`auto 1fr\`, upar-neeche se beech mein, beech mein \`18px\`, zyada se zyada \`340px\` chauda, andar \`20px\` hawa, border \`3px dashed #be123c\`, kone \`16px\`, zameen \`#fff1f2\`, akshar \`#881337\`
- **\`.c strong\`**: right mein \`18px\` hawa, right mein line \`3px dashed #be123c\`, akshar \`42px\` bade, line height \`1.3\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.45 system-ui;
  }
  h3, p {
    margin: 0;
  }
}
</style>
<article class="c">
  <strong>-20%</strong>
  <p>on every cup that has a small mistake</p>
</article>`, starter: '', test: 'return sheet(".c {\\n  display: grid;\\n  grid-template-columns: auto 1fr;\\n  align-items: center;\\n  gap: 18px;\\n  max-width: 340px;\\n  padding: 20px;\\n  border: 3px dashed #be123c;\\n  border-radius: 16px;\\n  background: #fff1f2;\\n  color: #881337;\\n}\\n.c strong {\\n  padding-right: 18px;\\n  border-right: 3px dashed #be123c;\\n  font-size: 42px;\\n  line-height: 1.3;\\n}");', solution: `.c {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 18px;
  max-width: 340px;
  padding: 20px;
  border: 3px dashed #be123c;
  border-radius: 16px;
  background: #fff1f2;
  color: #881337;
}
.c strong {
  padding-right: 18px;
  border-right: 3px dashed #be123c;
  font-size: 42px;
  line-height: 1.3;
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `align-items`, `gap`, `max-width`, `padding`, `border`, `border-radius`, `background`, `color`, `padding-right`, `border-right`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `align-items`, `gap`, `max-width`, `padding`, `border`, `border-radius`, `background`, `color`, `padding-right`, `border-right`, `font-size`, `line-height`' } } },
    { h: { en: 'Stack of papers', hi: 'Kaagazon ka dher' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.c\`**: the reference for what lies on it, \`240px\` wide, outer distance \`16px\`, \`26px\` air inside, ground \`#fffef5\`, shadow \`0 1px 4px rgb(0 0 0 / 30%)\`
- **\`.c::before, .c::after\`**: content \`""\`, lies freely on its parent, layer \`-1\`, covers everything from edge to edge, ground \`#f3efdc\`, shadow \`0 1px 4px rgb(0 0 0 / 25%)\`
- **\`.c::before\`**: turned by \`-3deg\`
- **\`.c::after\`**: turned by \`2.5deg\``, hi: `Design sheet:

- **\`.c\`**: uske upar wali cheezon ka sandarbh, \`240px\` chauda, bahar \`16px\` doori, andar \`26px\` hawa, zameen \`#fffef5\`, shadow \`0 1px 4px rgb(0 0 0 / 30%)\`
- **\`.c::before, .c::after\`**: content \`""\`, parent par aazaad, layer \`-1\`, kinare se kinare tak sab dhake, zameen \`#f3efdc\`, shadow \`0 1px 4px rgb(0 0 0 / 25%)\`
- **\`.c::before\`**: \`-3deg\` ghooma
- **\`.c::after\`**: \`2.5deg\` ghooma` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.45 system-ui;
  }
  h3, p {
    margin: 0;
  }
}
</style>
<article class="c">
  <h3>Notes, week 12</h3>
  <p>Three ideas, one of them good.</p>
</article>`, starter: '', test: 'return sheet(".c {\\n  position: relative;\\n  width: 240px;\\n  margin: 16px;\\n  padding: 26px;\\n  background: #fffef5;\\n  box-shadow: 0 1px 4px rgb(0 0 0 / 30%);\\n}\\n.c::before, .c::after {\\n  content: \\"\\";\\n  position: absolute;\\n  z-index: -1;\\n  inset: 0;\\n  background: #f3efdc;\\n  box-shadow: 0 1px 4px rgb(0 0 0 / 25%);\\n}\\n.c::before {\\n  rotate: -3deg;\\n}\\n.c::after {\\n  rotate: 2.5deg;\\n}");', solution: `.c {
  position: relative;
  width: 240px;
  margin: 16px;
  padding: 26px;
  background: #fffef5;
  box-shadow: 0 1px 4px rgb(0 0 0 / 30%);
}
.c::before, .c::after {
  content: "";
  position: absolute;
  z-index: -1;
  inset: 0;
  background: #f3efdc;
  box-shadow: 0 1px 4px rgb(0 0 0 / 25%);
}
.c::before {
  rotate: -3deg;
}
.c::after {
  rotate: 2.5deg;
}`, hint: { en: 'Properties you need: `position`, `width`, `margin`, `padding`, `background`, `box-shadow`, `content`, `z-index`, `inset`, `rotate`', hi: 'Ye properties lagengi: `position`, `width`, `margin`, `padding`, `background`, `box-shadow`, `content`, `z-index`, `inset`, `rotate`' } } },
    { h: { en: 'House for sale', hi: 'Bikau ghar' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.c\`**: the reference for what lies on it, at most \`320px\` wide, \`12px 12px 18px\` air inside, border \`1px solid #e5e7eb\`, corners \`24px\`
- **\`.c img\`**: a line of its own (block), \`100%\` wide, \`200px\` high, corners \`16px\`, the picture fills its place without being squeezed
- **\`.c span\`**: lies freely on its parent, \`24px\` from the top, \`24px\` from the left, \`6px 14px\` air inside, ends round like a pill (\`99px\`), ground \`#facc15\`, letters \`#422006\`, weight \`700\`, letters \`14px\` big
- **\`.c h3\`**: outer distance \`14px 6px 10px\`, letters \`21px\` big
- **\`.c footer\`**: its children side by side, \`8px\` between them, \`0 6px\` air inside
- **\`.c footer b\`**: \`6px 12px\` air inside, corners \`10px\`, ground \`#f3f4f6\`, letters \`14px\` big`, hi: `Design sheet:

- **\`.c\`**: uske upar wali cheezon ka sandarbh, zyada se zyada \`320px\` chauda, andar \`12px 12px 18px\` hawa, border \`1px solid #e5e7eb\`, kone \`24px\`
- **\`.c img\`**: apni alag line (block), \`100%\` chauda, \`200px\` ooncha, kone \`16px\`, picture bina dabe apni jagah bhare
- **\`.c span\`**: parent par aazaad, upar se \`24px\`, left se \`24px\`, andar \`6px 14px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#facc15\`, akshar \`#422006\`, motai \`700\`, akshar \`14px\` bade
- **\`.c h3\`**: bahar \`14px 6px 10px\` doori, akshar \`21px\` bade
- **\`.c footer\`**: bachche saath-saath, beech mein \`8px\`, andar \`0 6px\` hawa
- **\`.c footer b\`**: andar \`6px 12px\` hawa, kone \`10px\`, zameen \`#f3f4f6\`, akshar \`14px\` bade` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.45 system-ui;
  }
  h3, p {
    margin: 0;
  }
}
</style>
<article class="c">
  <img src="photos/villa.jpg" alt="White house">
  <span>For sale</span>
  <h3>House with a lazy pool</h3>
  <footer>
    <b>4 rooms</b>
    <b>210 m²</b>
  </footer>
</article>`, starter: `.c {

}
.c img {

}
.c span {

}
.c h3 {

}
.c footer {

}
.c footer b {

}`, test: 'return sheet(".c {\\n  position: relative;\\n  max-width: 320px;\\n  padding: 12px 12px 18px;\\n  border: 1px solid #e5e7eb;\\n  border-radius: 24px;\\n}\\n.c img {\\n  display: block;\\n  width: 100%;\\n  height: 200px;\\n  border-radius: 16px;\\n  object-fit: cover;\\n}\\n.c span {\\n  position: absolute;\\n  top: 24px;\\n  left: 24px;\\n  padding: 6px 14px;\\n  border-radius: 99px;\\n  background: #facc15;\\n  color: #422006;\\n  font-weight: 700;\\n  font-size: 14px;\\n}\\n.c h3 {\\n  margin: 14px 6px 10px;\\n  font-size: 21px;\\n}\\n.c footer {\\n  display: flex;\\n  gap: 8px;\\n  padding: 0 6px;\\n}\\n.c footer b {\\n  padding: 6px 12px;\\n  border-radius: 10px;\\n  background: #f3f4f6;\\n  font-size: 14px;\\n}");', solution: `.c {
  position: relative;
  max-width: 320px;
  padding: 12px 12px 18px;
  border: 1px solid #e5e7eb;
  border-radius: 24px;
}
.c img {
  display: block;
  width: 100%;
  height: 200px;
  border-radius: 16px;
  object-fit: cover;
}
.c span {
  position: absolute;
  top: 24px;
  left: 24px;
  padding: 6px 14px;
  border-radius: 99px;
  background: #facc15;
  color: #422006;
  font-weight: 700;
  font-size: 14px;
}
.c h3 {
  margin: 14px 6px 10px;
  font-size: 21px;
}
.c footer {
  display: flex;
  gap: 8px;
  padding: 0 6px;
}
.c footer b {
  padding: 6px 12px;
  border-radius: 10px;
  background: #f3f4f6;
  font-size: 14px;
}`, hint: { en: 'Properties you need: `position`, `max-width`, `padding`, `border`, `border-radius`, `display`, `width`, `height`, `object-fit`, `top`, `left`, `background`, `color`, `font-weight`, `font-size`, `margin`, `gap`', hi: 'Ye properties lagengi: `position`, `max-width`, `padding`, `border`, `border-radius`, `display`, `width`, `height`, `object-fit`, `top`, `left`, `background`, `color`, `font-weight`, `font-size`, `margin`, `gap`' } } },
    { h: { en: 'Voices of guests', hi: 'Mehmaanon ki awaaz' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.c\`**: the reference for what lies on it, at most \`320px\` wide, outer distance \`0 0 30px\`, \`26px\` air inside, corners \`24px\`, ground \`#ecfdf5\`, letters \`#064e3b\`, letters \`20px\` big
- **\`.c::after\`**: content \`""\`, lies freely on its parent, \`40px\` from the left, \`-18px\` from the bottom, border \`solid transparent\`, border width \`18px 18px 0 0\`, colour of the upper line \`#ecfdf5\`
- **\`.c cite\`**: a line of its own (block), \`14px\` distance above, letters \`15px\` big, not italic, opacity \`0.7\``, hi: `Design sheet:

- **\`.c\`**: uske upar wali cheezon ka sandarbh, zyada se zyada \`320px\` chauda, bahar \`0 0 30px\` doori, andar \`26px\` hawa, kone \`24px\`, zameen \`#ecfdf5\`, akshar \`#064e3b\`, akshar \`20px\` bade
- **\`.c::after\`**: content \`""\`, parent par aazaad, left se \`40px\`, neeche se \`-18px\`, border \`solid transparent\`, border ki motai \`18px 18px 0 0\`, upar ki line ka rang \`#ecfdf5\`
- **\`.c cite\`**: apni alag line (block), upar \`14px\` doori, akshar \`15px\` bade, tirchha nahi, opacity \`0.7\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.45 system-ui;
  }
  h3, p {
    margin: 0;
  }
}
</style>
<blockquote class="c">
  <p>I came for one night. That was in 2019.</p>
  <cite>Zoya, room 7</cite>
</blockquote>`, starter: '', test: 'return sheet(".c {\\n  position: relative;\\n  max-width: 320px;\\n  margin: 0 0 30px;\\n  padding: 26px;\\n  border-radius: 24px;\\n  background: #ecfdf5;\\n  color: #064e3b;\\n  font-size: 20px;\\n}\\n.c::after {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 40px;\\n  bottom: -18px;\\n  border: solid transparent;\\n  border-width: 18px 18px 0 0;\\n  border-top-color: #ecfdf5;\\n}\\n.c cite {\\n  display: block;\\n  margin-top: 14px;\\n  font-size: 15px;\\n  font-style: normal;\\n  opacity: 0.7;\\n}");', solution: `.c {
  position: relative;
  max-width: 320px;
  margin: 0 0 30px;
  padding: 26px;
  border-radius: 24px;
  background: #ecfdf5;
  color: #064e3b;
  font-size: 20px;
}
.c::after {
  content: "";
  position: absolute;
  left: 40px;
  bottom: -18px;
  border: solid transparent;
  border-width: 18px 18px 0 0;
  border-top-color: #ecfdf5;
}
.c cite {
  display: block;
  margin-top: 14px;
  font-size: 15px;
  font-style: normal;
  opacity: 0.7;
}`, hint: { en: 'Properties you need: `position`, `max-width`, `margin`, `padding`, `border-radius`, `background`, `color`, `font-size`, `content`, `left`, `bottom`, `border`, `border-width`, `border-top-color`, `display`, `margin-top`, `font-style`, `opacity`', hi: 'Ye properties lagengi: `position`, `max-width`, `margin`, `padding`, `border-radius`, `background`, `color`, `font-size`, `content`, `left`, `bottom`, `border`, `border-width`, `border-top-color`, `display`, `margin-top`, `font-style`, `opacity`' } } },
    { h: { en: 'Event with a tear-off date', hi: 'Date wala event' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.c\`**: its children side by side, middle from top to bottom, \`18px\` between them, at most \`380px\` wide, \`14px\` air inside, corners \`20px\`, ground \`white\`, shadow \`0 8px 28px rgb(15 23 42 / 12%)\`
- **\`.c time\`**: flex \`none\`, what sticks out is cut off, \`72px\` wide, corners \`14px\`, ground \`#f1f5f9\`, text in the middle, letters \`14px\` big, line height \`2\`
- **\`.c b\`**: a line of its own (block), ground \`#dc2626\`, letters \`white\`, letters \`32px\` big, line height \`1.5\``, hi: `Design sheet:

- **\`.c\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`18px\`, zyada se zyada \`380px\` chauda, andar \`14px\` hawa, kone \`20px\`, zameen \`white\`, shadow \`0 8px 28px rgb(15 23 42 / 12%)\`
- **\`.c time\`**: flex \`none\`, jo bahar nikle wo kata, \`72px\` chauda, kone \`14px\`, zameen \`#f1f5f9\`, text beech mein, akshar \`14px\` bade, line height \`2\`
- **\`.c b\`**: apni alag line (block), zameen \`#dc2626\`, akshar \`white\`, akshar \`32px\` bade, line height \`1.5\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.45 system-ui;
  }
  h3, p {
    margin: 0;
  }
}
</style>
<article class="c">
  <time>
    <b>21</b>June</time>
  <div>
    <h3>Night of the paper boats</h3>
    <p>At the old pier, eight o'clock</p>
  </div>
</article>`, starter: '', test: 'return sheet(".c {\\n  display: flex;\\n  align-items: center;\\n  gap: 18px;\\n  max-width: 380px;\\n  padding: 14px;\\n  border-radius: 20px;\\n  background: white;\\n  box-shadow: 0 8px 28px rgb(15 23 42 / 12%);\\n}\\n.c time {\\n  flex: none;\\n  overflow: hidden;\\n  width: 72px;\\n  border-radius: 14px;\\n  background: #f1f5f9;\\n  text-align: center;\\n  font-size: 14px;\\n  line-height: 2;\\n}\\n.c b {\\n  display: block;\\n  background: #dc2626;\\n  color: white;\\n  font-size: 32px;\\n  line-height: 1.5;\\n}");', solution: `.c {
  display: flex;
  align-items: center;
  gap: 18px;
  max-width: 380px;
  padding: 14px;
  border-radius: 20px;
  background: white;
  box-shadow: 0 8px 28px rgb(15 23 42 / 12%);
}
.c time {
  flex: none;
  overflow: hidden;
  width: 72px;
  border-radius: 14px;
  background: #f1f5f9;
  text-align: center;
  font-size: 14px;
  line-height: 2;
}
.c b {
  display: block;
  background: #dc2626;
  color: white;
  font-size: 32px;
  line-height: 1.5;
}`, hint: { en: 'Properties you need: `display`, `align-items`, `gap`, `max-width`, `padding`, `border-radius`, `background`, `box-shadow`, `flex`, `overflow`, `width`, `text-align`, `font-size`, `line-height`, `color`', hi: 'Ye properties lagengi: `display`, `align-items`, `gap`, `max-width`, `padding`, `border-radius`, `background`, `box-shadow`, `flex`, `overflow`, `width`, `text-align`, `font-size`, `line-height`, `color`' } } },
    { h: { en: 'Progress of a reader', hi: 'Padhne wale ki progress' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.c\`**: at most \`320px\` wide, \`24px\` air inside, corners \`22px\`, ground \`#1c1917\`, letters \`#fafaf9\`
- **\`.c .m\`**: \`12px\` high, outer distance \`14px 0\`, corners \`6px\`, ground \`linear-gradient(90deg, #f97316, #facc15) 0 0 / var(--v) 100% no-repeat, #44403c\`
- **\`.c p\`**: letters \`#a8a29e\``, hi: `Design sheet:

- **\`.c\`**: zyada se zyada \`320px\` chauda, andar \`24px\` hawa, kone \`22px\`, zameen \`#1c1917\`, akshar \`#fafaf9\`
- **\`.c .m\`**: \`12px\` ooncha, bahar \`14px 0\` doori, kone \`6px\`, zameen \`linear-gradient(90deg, #f97316, #facc15) 0 0 / var(--v) 100% no-repeat, #44403c\`
- **\`.c p\`**: akshar \`#a8a29e\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.45 system-ui;
  }
  h3, p {
    margin: 0;
  }
}
</style>
<article class="c">
  <h3>Chapter 7 of 12</h3>
  <div class="m" style="--v: 58%">
  </div>
  <p>Good place to stop. Or not.</p>
</article>`, starter: `.c {

}
.c .m {

}
.c p {

}`, test: 'return sheet(".c {\\n  max-width: 320px;\\n  padding: 24px;\\n  border-radius: 22px;\\n  background: #1c1917;\\n  color: #fafaf9;\\n}\\n.c .m {\\n  height: 12px;\\n  margin: 14px 0;\\n  border-radius: 6px;\\n  background: linear-gradient(90deg, #f97316, #facc15) 0 0 / var(--v) 100% no-repeat, #44403c;\\n}\\n.c p {\\n  color: #a8a29e;\\n}");', solution: `.c {
  max-width: 320px;
  padding: 24px;
  border-radius: 22px;
  background: #1c1917;
  color: #fafaf9;
}
.c .m {
  height: 12px;
  margin: 14px 0;
  border-radius: 6px;
  background: linear-gradient(90deg, #f97316, #facc15) 0 0 / var(--v) 100% no-repeat, #44403c;
}
.c p {
  color: #a8a29e;
}`, hint: { en: 'Properties you need: `max-width`, `padding`, `border-radius`, `background`, `color`, `height`, `margin`', hi: 'Ye properties lagengi: `max-width`, `padding`, `border-radius`, `background`, `color`, `height`, `margin`' } } },
  ],
};
