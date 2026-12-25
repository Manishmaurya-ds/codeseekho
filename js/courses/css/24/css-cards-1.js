export default {
  id: 'css-cards-1',
  title: { en: 'Cards 1', hi: 'Cards 1' },
  blocks: [
    { en: 'Half of the web is cards. These are the ones you will need in every job.', hi: 'Aadha web cards hai. Ye wo hain jo har kaam mein lagenge.' },
    { h: { en: 'Recipe card', hi: 'Recipe card' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.c\`**: at most \`320px\` wide, what sticks out is cut off, corners \`24px\`, ground \`#fff7ed\`, shadow \`0 14px 40px rgb(124 45 18 / 16%)\`
- **\`.c img\`**: a line of its own (block), \`100%\` wide, \`210px\` high, the picture fills its place without being squeezed
- **\`.c div\`**: \`20px 22px 24px\` air inside
- **\`.c h3\`**: letters \`#7c2d12\`, font \`700 24px/1.2 Georgia, serif\``, hi: `Design sheet:

- **\`.c\`**: zyada se zyada \`320px\` chauda, jo bahar nikle wo kata, kone \`24px\`, zameen \`#fff7ed\`, shadow \`0 14px 40px rgb(124 45 18 / 16%)\`
- **\`.c img\`**: apni alag line (block), \`100%\` chauda, \`210px\` ooncha, picture bina dabe apni jagah bhare
- **\`.c div\`**: andar \`20px 22px 24px\` hawa
- **\`.c h3\`**: akshar \`#7c2d12\`, font \`700 24px/1.2 Georgia, serif\`` }, html: `<style data-cs>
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
  <img src="photos/croissant.jpg" alt="Croissant">
  <div>
    <h3>Croissant, the long way</h3>
    <p>Two days, 27 layers</p>
  </div>
</article>`, starter: `.c {

}
.c img {

}
.c div {

}
.c h3 {

}`, test: 'return sheet(".c {\\n  max-width: 320px;\\n  overflow: hidden;\\n  border-radius: 24px;\\n  background: #fff7ed;\\n  box-shadow: 0 14px 40px rgb(124 45 18 / 16%);\\n}\\n.c img {\\n  display: block;\\n  width: 100%;\\n  height: 210px;\\n  object-fit: cover;\\n}\\n.c div {\\n  padding: 20px 22px 24px;\\n}\\n.c h3 {\\n  color: #7c2d12;\\n  font: 700 24px/1.2 Georgia, serif;\\n}");', solution: `.c {
  max-width: 320px;
  overflow: hidden;
  border-radius: 24px;
  background: #fff7ed;
  box-shadow: 0 14px 40px rgb(124 45 18 / 16%);
}
.c img {
  display: block;
  width: 100%;
  height: 210px;
  object-fit: cover;
}
.c div {
  padding: 20px 22px 24px;
}
.c h3 {
  color: #7c2d12;
  font: 700 24px/1.2 Georgia, serif;
}`, hint: { en: 'Properties you need: `max-width`, `overflow`, `border-radius`, `background`, `box-shadow`, `display`, `width`, `height`, `object-fit`, `padding`, `color`, `font`', hi: 'Ye properties lagengi: `max-width`, `overflow`, `border-radius`, `background`, `box-shadow`, `display`, `width`, `height`, `object-fit`, `padding`, `color`, `font`' } } },
    { h: { en: 'Boarding pass', hi: 'Boarding pass' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.c\`**: a grid, columns \`1fr auto 1fr\`, middle from top to bottom, at most \`340px\` wide, \`22px 24px\` air inside, corners \`20px\`, ground \`radial-gradient(circle 12px at 0 66%, transparent 97%, #1e3a8a) 0 0 / 51% 100% no-repeat, radial-gradient(circle 12px at 100% 66%, transparent 97%, #1e3a8a) 100% 0 / 51% 100% no-repeat\`, letters \`white\`
- **\`.c p\`**: letters \`40px\` big, weight \`800\`, line height \`1\`
- **\`.c p:last-of-type\`**: text on the right
- **\`.c small\`**: a line of its own (block), letters \`13px\` big, weight \`400\`, opacity \`0.75\`
- **\`.c footer\`**: from the first to the last column, \`22px\` distance above, \`18px\` air above, line above \`2px dashed rgb(255 255 255 / 40%)\``, hi: `Design sheet:

- **\`.c\`**: ek grid, column \`1fr auto 1fr\`, upar-neeche se beech mein, zyada se zyada \`340px\` chauda, andar \`22px 24px\` hawa, kone \`20px\`, zameen \`radial-gradient(circle 12px at 0 66%, transparent 97%, #1e3a8a) 0 0 / 51% 100% no-repeat, radial-gradient(circle 12px at 100% 66%, transparent 97%, #1e3a8a) 100% 0 / 51% 100% no-repeat\`, akshar \`white\`
- **\`.c p\`**: akshar \`40px\` bade, motai \`800\`, line height \`1\`
- **\`.c p:last-of-type\`**: text right mein
- **\`.c small\`**: apni alag line (block), akshar \`13px\` bade, motai \`400\`, opacity \`0.75\`
- **\`.c footer\`**: pehle se aakhri column tak, upar \`22px\` doori, upar \`18px\` hawa, upar line \`2px dashed rgb(255 255 255 / 40%)\`` }, html: `<style data-cs>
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
  <p>
    <small>From</small>COK</p>
  <b>✈</b>
  <p>
    <small>To</small>BLR</p>
  <footer>Seat 14A, gate 3</footer>
</article>`, starter: '', test: 'return sheet(".c {\\n  display: grid;\\n  grid-template-columns: 1fr auto 1fr;\\n  align-items: center;\\n  max-width: 340px;\\n  padding: 22px 24px;\\n  border-radius: 20px;\\n  background: radial-gradient(circle 12px at 0 66%, transparent 97%, #1e3a8a) 0 0 / 51% 100% no-repeat, radial-gradient(circle 12px at 100% 66%, transparent 97%, #1e3a8a) 100% 0 / 51% 100% no-repeat;\\n  color: white;\\n}\\n.c p {\\n  font-size: 40px;\\n  font-weight: 800;\\n  line-height: 1;\\n}\\n.c p:last-of-type {\\n  text-align: right;\\n}\\n.c small {\\n  display: block;\\n  font-size: 13px;\\n  font-weight: 400;\\n  opacity: 0.75;\\n}\\n.c footer {\\n  grid-column: 1 / -1;\\n  margin-top: 22px;\\n  padding-top: 18px;\\n  border-top: 2px dashed rgb(255 255 255 / 40%);\\n}");', solution: `.c {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  max-width: 340px;
  padding: 22px 24px;
  border-radius: 20px;
  background: radial-gradient(circle 12px at 0 66%, transparent 97%, #1e3a8a) 0 0 / 51% 100% no-repeat, radial-gradient(circle 12px at 100% 66%, transparent 97%, #1e3a8a) 100% 0 / 51% 100% no-repeat;
  color: white;
}
.c p {
  font-size: 40px;
  font-weight: 800;
  line-height: 1;
}
.c p:last-of-type {
  text-align: right;
}
.c small {
  display: block;
  font-size: 13px;
  font-weight: 400;
  opacity: 0.75;
}
.c footer {
  grid-column: 1 / -1;
  margin-top: 22px;
  padding-top: 18px;
  border-top: 2px dashed rgb(255 255 255 / 40%);
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `align-items`, `max-width`, `padding`, `border-radius`, `background`, `color`, `font-size`, `font-weight`, `line-height`, `text-align`, `opacity`, `grid-column`, `margin-top`, `padding-top`, `border-top`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `align-items`, `max-width`, `padding`, `border-radius`, `background`, `color`, `font-size`, `font-weight`, `line-height`, `text-align`, `opacity`, `grid-column`, `margin-top`, `padding-top`, `border-top`' } } },
    { h: { en: 'Profile with a round face', hi: 'Gol chehre wala profile' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.c\`**: a grid, middle from left to right, \`8px\` between them, at most \`280px\` wide, \`0 24px 26px\` air inside, corners \`26px\`, ground \`linear-gradient(#fda4af 90px, white 0)\`, shadow \`0 10px 30px rgb(0 0 0 / 12%)\`
- **\`.c img\`**: \`110px\` wide, \`110px\` high, \`34px\` distance above, border \`5px solid white\`, round as a circle, the picture fills its place without being squeezed
- **\`.c button\`**: \`10px 26px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#9f1239\`, letters \`white\`, font \`600 15px system-ui\``, hi: `Design sheet:

- **\`.c\`**: ek grid, left-right se beech mein, beech mein \`8px\`, zyada se zyada \`280px\` chauda, andar \`0 24px 26px\` hawa, kone \`26px\`, zameen \`linear-gradient(#fda4af 90px, white 0)\`, shadow \`0 10px 30px rgb(0 0 0 / 12%)\`
- **\`.c img\`**: \`110px\` chauda, \`110px\` ooncha, upar \`34px\` doori, border \`5px solid white\`, gol, circle jaisa, picture bina dabe apni jagah bhare
- **\`.c button\`**: andar \`10px 26px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#9f1239\`, akshar \`white\`, font \`600 15px system-ui\`` }, html: `<style data-cs>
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
  <img src="photos/cat.jpg" alt="Mr Whiskers">
  <h3>Mr Whiskers</h3>
  <p>Head of security</p>
  <button>Follow</button>
</article>`, starter: '', test: 'return sheet(".c {\\n  display: grid;\\n  justify-items: center;\\n  gap: 8px;\\n  max-width: 280px;\\n  padding: 0 24px 26px;\\n  border-radius: 26px;\\n  background: linear-gradient(#fda4af 90px, white 0);\\n  box-shadow: 0 10px 30px rgb(0 0 0 / 12%);\\n}\\n.c img {\\n  width: 110px;\\n  height: 110px;\\n  margin-top: 34px;\\n  border: 5px solid white;\\n  border-radius: 50%;\\n  object-fit: cover;\\n}\\n.c button {\\n  padding: 10px 26px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #9f1239;\\n  color: white;\\n  font: 600 15px system-ui;\\n}");', solution: `.c {
  display: grid;
  justify-items: center;
  gap: 8px;
  max-width: 280px;
  padding: 0 24px 26px;
  border-radius: 26px;
  background: linear-gradient(#fda4af 90px, white 0);
  box-shadow: 0 10px 30px rgb(0 0 0 / 12%);
}
.c img {
  width: 110px;
  height: 110px;
  margin-top: 34px;
  border: 5px solid white;
  border-radius: 50%;
  object-fit: cover;
}
.c button {
  padding: 10px 26px;
  border: 0;
  border-radius: 99px;
  background: #9f1239;
  color: white;
  font: 600 15px system-ui;
}`, hint: { en: 'Properties you need: `display`, `justify-items`, `gap`, `max-width`, `padding`, `border-radius`, `background`, `box-shadow`, `width`, `height`, `margin-top`, `border`, `object-fit`, `color`, `font`', hi: 'Ye properties lagengi: `display`, `justify-items`, `gap`, `max-width`, `padding`, `border-radius`, `background`, `box-shadow`, `width`, `height`, `margin-top`, `border`, `object-fit`, `color`, `font`' } } },
    { h: { en: 'Weather today', hi: 'Aaj ka mausam' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.c\`**: at most \`260px\` wide, \`26px\` air inside, corners \`28px\`, ground \`linear-gradient(160deg, #38bdf8, #1d4ed8)\`, letters \`white\`
- **\`.c strong\`**: a line of its own (block), outer distance \`6px 0\`, letters \`88px\` big, weight \`200\`, line height \`1\``, hi: `Design sheet:

- **\`.c\`**: zyada se zyada \`260px\` chauda, andar \`26px\` hawa, kone \`28px\`, zameen \`linear-gradient(160deg, #38bdf8, #1d4ed8)\`, akshar \`white\`
- **\`.c strong\`**: apni alag line (block), bahar \`6px 0\` doori, akshar \`88px\` bade, motai \`200\`, line height \`1\`` }, html: `<style data-cs>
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
  <p>Kochi</p>
  <strong>29°</strong>
  <p>Rain at four, sun at five</p>
</article>`, starter: `.c {

}
.c strong {

}`, test: 'return sheet(".c {\\n  max-width: 260px;\\n  padding: 26px;\\n  border-radius: 28px;\\n  background: linear-gradient(160deg, #38bdf8, #1d4ed8);\\n  color: white;\\n}\\n.c strong {\\n  display: block;\\n  margin: 6px 0;\\n  font-size: 88px;\\n  font-weight: 200;\\n  line-height: 1;\\n}");', solution: `.c {
  max-width: 260px;
  padding: 26px;
  border-radius: 28px;
  background: linear-gradient(160deg, #38bdf8, #1d4ed8);
  color: white;
}
.c strong {
  display: block;
  margin: 6px 0;
  font-size: 88px;
  font-weight: 200;
  line-height: 1;
}`, hint: { en: 'Properties you need: `max-width`, `padding`, `border-radius`, `background`, `color`, `display`, `margin`, `font-size`, `font-weight`, `line-height`', hi: 'Ye properties lagengi: `max-width`, `padding`, `border-radius`, `background`, `color`, `display`, `margin`, `font-size`, `font-weight`, `line-height`' } } },
    { h: { en: 'Song that plays', hi: 'Chalta gaana' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.c\`**: its children side by side, middle from top to bottom, \`16px\` between them, at most \`360px\` wide, \`14px\` air inside, corners \`20px\`, ground \`#18181b\`, letters \`white\`
- **\`.c img\`**: \`84px\` wide, \`84px\` high, corners \`14px\`, the picture fills its place without being squeezed
- **\`.c div\`**: flex \`1\`, at least \`0\` wide
- **\`.c p\`**: letters \`#a1a1aa\`, letters \`14px\` big
- **\`.c i\`**: a line of its own (block), \`5px\` high, \`12px\` distance above, corners \`3px\`, ground \`linear-gradient(90deg, #f472b6 38%, #3f3f46 0)\``, hi: `Design sheet:

- **\`.c\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`16px\`, zyada se zyada \`360px\` chauda, andar \`14px\` hawa, kone \`20px\`, zameen \`#18181b\`, akshar \`white\`
- **\`.c img\`**: \`84px\` chauda, \`84px\` ooncha, kone \`14px\`, picture bina dabe apni jagah bhare
- **\`.c div\`**: flex \`1\`, kam se kam \`0\` chauda
- **\`.c p\`**: akshar \`#a1a1aa\`, akshar \`14px\` bade
- **\`.c i\`**: apni alag line (block), \`5px\` ooncha, upar \`12px\` doori, kone \`3px\`, zameen \`linear-gradient(90deg, #f472b6 38%, #3f3f46 0)\`` }, html: `<style data-cs>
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
  <img src="photos/headphones.jpg" alt="">
  <div>
    <h3>Tin Roof</h3>
    <p>Farida and the Lifts</p>
    <i>
    </i>
  </div>
</article>`, starter: '', test: 'return sheet(".c {\\n  display: flex;\\n  align-items: center;\\n  gap: 16px;\\n  max-width: 360px;\\n  padding: 14px;\\n  border-radius: 20px;\\n  background: #18181b;\\n  color: white;\\n}\\n.c img {\\n  width: 84px;\\n  height: 84px;\\n  border-radius: 14px;\\n  object-fit: cover;\\n}\\n.c div {\\n  flex: 1;\\n  min-width: 0;\\n}\\n.c p {\\n  color: #a1a1aa;\\n  font-size: 14px;\\n}\\n.c i {\\n  display: block;\\n  height: 5px;\\n  margin-top: 12px;\\n  border-radius: 3px;\\n  background: linear-gradient(90deg, #f472b6 38%, #3f3f46 0);\\n}");', solution: `.c {
  display: flex;
  align-items: center;
  gap: 16px;
  max-width: 360px;
  padding: 14px;
  border-radius: 20px;
  background: #18181b;
  color: white;
}
.c img {
  width: 84px;
  height: 84px;
  border-radius: 14px;
  object-fit: cover;
}
.c div {
  flex: 1;
  min-width: 0;
}
.c p {
  color: #a1a1aa;
  font-size: 14px;
}
.c i {
  display: block;
  height: 5px;
  margin-top: 12px;
  border-radius: 3px;
  background: linear-gradient(90deg, #f472b6 38%, #3f3f46 0);
}`, hint: { en: 'Properties you need: `display`, `align-items`, `gap`, `max-width`, `padding`, `border-radius`, `background`, `color`, `width`, `height`, `object-fit`, `flex`, `min-width`, `font-size`, `margin-top`', hi: 'Ye properties lagengi: `display`, `align-items`, `gap`, `max-width`, `padding`, `border-radius`, `background`, `color`, `width`, `height`, `object-fit`, `flex`, `min-width`, `font-size`, `margin-top`' } } },
    { h: { en: 'Price with a crown', hi: 'Taaj wala daam' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.c\`**: the reference for what lies on it, at most \`270px\` wide, \`34px 28px 28px\` air inside, border \`3px solid #6d28d9\`, corners \`26px\`, text in the middle
- **\`.c::before\`**: content \`"Most loved"\`, lies freely on its parent, \`-16px\` from the top, \`50%\` from the left, moved by \`-50% 0\`, \`4px 16px\` air inside, ends round like a pill (\`99px\`), ground \`#6d28d9\`, letters \`white\`, letters \`14px\` big, the text never breaks into a new line
- **\`.c strong\`**: letters \`50px\` big, line height \`1.2\`
- **\`.c ul\`**: outer distance \`12px 0 20px\`, no padding, no points
- **\`.c li\`**: \`8px 0\` air inside, line above \`1px solid #ede9fe\`
- **\`.c button\`**: \`100%\` wide, \`14px\` air inside, no border, corners \`14px\`, ground \`#6d28d9\`, letters \`white\`, font \`700 16px system-ui\``, hi: `Design sheet:

- **\`.c\`**: uske upar wali cheezon ka sandarbh, zyada se zyada \`270px\` chauda, andar \`34px 28px 28px\` hawa, border \`3px solid #6d28d9\`, kone \`26px\`, text beech mein
- **\`.c::before\`**: content \`"Most loved"\`, parent par aazaad, upar se \`-16px\`, left se \`50%\`, \`-50% 0\` khiska, andar \`4px 16px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#6d28d9\`, akshar \`white\`, akshar \`14px\` bade, text kabhi nayi line mein nahi toot-ta
- **\`.c strong\`**: akshar \`50px\` bade, line height \`1.2\`
- **\`.c ul\`**: bahar \`12px 0 20px\` doori, bina padding, bina points
- **\`.c li\`**: andar \`8px 0\` hawa, upar line \`1px solid #ede9fe\`
- **\`.c button\`**: \`100%\` chauda, andar \`14px\` hawa, bina border, kone \`14px\`, zameen \`#6d28d9\`, akshar \`white\`, font \`700 16px system-ui\`` }, html: `<style data-cs>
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
  <h3>Family</h3>
  <strong>₹499</strong>
  <ul>
    <li>Five people</li>
    <li>One bill</li>
    <li>No quarrel</li>
  </ul>
  <button>Take it</button>
</article>`, starter: '', test: 'return sheet(".c {\\n  position: relative;\\n  max-width: 270px;\\n  padding: 34px 28px 28px;\\n  border: 3px solid #6d28d9;\\n  border-radius: 26px;\\n  text-align: center;\\n}\\n.c::before {\\n  content: \\"Most loved\\";\\n  position: absolute;\\n  top: -16px;\\n  left: 50%;\\n  translate: -50% 0;\\n  padding: 4px 16px;\\n  border-radius: 99px;\\n  background: #6d28d9;\\n  color: white;\\n  font-size: 14px;\\n  white-space: nowrap;\\n}\\n.c strong {\\n  font-size: 50px;\\n  line-height: 1.2;\\n}\\n.c ul {\\n  margin: 12px 0 20px;\\n  padding: 0;\\n  list-style: none;\\n}\\n.c li {\\n  padding: 8px 0;\\n  border-top: 1px solid #ede9fe;\\n}\\n.c button {\\n  width: 100%;\\n  padding: 14px;\\n  border: 0;\\n  border-radius: 14px;\\n  background: #6d28d9;\\n  color: white;\\n  font: 700 16px system-ui;\\n}");', solution: `.c {
  position: relative;
  max-width: 270px;
  padding: 34px 28px 28px;
  border: 3px solid #6d28d9;
  border-radius: 26px;
  text-align: center;
}
.c::before {
  content: "Most loved";
  position: absolute;
  top: -16px;
  left: 50%;
  translate: -50% 0;
  padding: 4px 16px;
  border-radius: 99px;
  background: #6d28d9;
  color: white;
  font-size: 14px;
  white-space: nowrap;
}
.c strong {
  font-size: 50px;
  line-height: 1.2;
}
.c ul {
  margin: 12px 0 20px;
  padding: 0;
  list-style: none;
}
.c li {
  padding: 8px 0;
  border-top: 1px solid #ede9fe;
}
.c button {
  width: 100%;
  padding: 14px;
  border: 0;
  border-radius: 14px;
  background: #6d28d9;
  color: white;
  font: 700 16px system-ui;
}`, hint: { en: 'Properties you need: `position`, `max-width`, `padding`, `border`, `border-radius`, `text-align`, `content`, `top`, `left`, `translate`, `background`, `color`, `font-size`, `white-space`, `line-height`, `margin`, `list-style`, `border-top`, `width`, `font`', hi: 'Ye properties lagengi: `position`, `max-width`, `padding`, `border`, `border-radius`, `text-align`, `content`, `top`, `left`, `translate`, `background`, `color`, `font-size`, `white-space`, `line-height`, `margin`, `list-style`, `border-top`, `width`, `font`' } } },
    { h: { en: 'The card that turns', hi: 'Ghoomta card' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: \`260px\` wide, \`170px\` high, the eye \`800px\` away
- **\`.c\`**: the reference for what lies on it, \`100%\` high, its children keep their own depth (3D), \`rotate\` changes in \`0.6s\`
- **\`.c p\`**: lies freely on its parent, covers everything from edge to edge, a grid, everything in the middle of its cell, both ways, \`20px\` air inside, corners \`20px\`, text in the middle, letters \`20px\` big, the back side is not visible
- **\`.f\`**: ground \`#fef3c7\`
- **\`.b\`**: ground \`#065f46\`, letters \`white\`, turned by \`y 180deg\`
- **\`.s:hover .c\`**: turned by \`y 180deg\``, hi: `Design sheet:

- **\`.s\`**: \`260px\` chauda, \`170px\` ooncha, aankh \`800px\` door
- **\`.c\`**: uske upar wali cheezon ka sandarbh, \`100%\` ooncha, bachche apni gehraai rakhen (3D), \`rotate\` \`0.6s\` mein badle
- **\`.c p\`**: parent par aazaad, kinare se kinare tak sab dhake, ek grid, sab apne cell ke beech, dono taraf se, andar \`20px\` hawa, kone \`20px\`, text beech mein, akshar \`20px\` bade, peeche ki taraf nahi dikhti
- **\`.f\`**: zameen \`#fef3c7\`
- **\`.b\`**: zameen \`#065f46\`, akshar \`white\`, \`y 180deg\` ghooma
- **\`.s:hover .c\`**: \`y 180deg\` ghooma` }, html: `<style data-cs>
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
    <p class="f">What is the capital of patience?</p>
    <p class="b">Every railway station.</p>
  </article>
</div>`, starter: `.s {

}
.c {

}
.c p {

}
.f {

}
.b {

}
.s:hover .c {

}`, test: 'return sheet(".s {\\n  width: 260px;\\n  height: 170px;\\n  perspective: 800px;\\n}\\n.c {\\n  position: relative;\\n  height: 100%;\\n  transform-style: preserve-3d;\\n  transition: rotate 0.6s;\\n}\\n.c p {\\n  position: absolute;\\n  inset: 0;\\n  display: grid;\\n  place-items: center;\\n  padding: 20px;\\n  border-radius: 20px;\\n  text-align: center;\\n  font-size: 20px;\\n  backface-visibility: hidden;\\n}\\n.f {\\n  background: #fef3c7;\\n}\\n.b {\\n  background: #065f46;\\n  color: white;\\n  rotate: y 180deg;\\n}\\n.s:hover .c {\\n  rotate: y 180deg;\\n}");', solution: `.s {
  width: 260px;
  height: 170px;
  perspective: 800px;
}
.c {
  position: relative;
  height: 100%;
  transform-style: preserve-3d;
  transition: rotate 0.6s;
}
.c p {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  border-radius: 20px;
  text-align: center;
  font-size: 20px;
  backface-visibility: hidden;
}
.f {
  background: #fef3c7;
}
.b {
  background: #065f46;
  color: white;
  rotate: y 180deg;
}
.s:hover .c {
  rotate: y 180deg;
}`, hint: { en: 'Properties you need: `width`, `height`, `perspective`, `position`, `transform-style`, `transition`, `inset`, `display`, `place-items`, `padding`, `border-radius`, `text-align`, `font-size`, `backface-visibility`, `background`, `color`, `rotate`', hi: 'Ye properties lagengi: `width`, `height`, `perspective`, `position`, `transform-style`, `transition`, `inset`, `display`, `place-items`, `padding`, `border-radius`, `text-align`, `font-size`, `backface-visibility`, `background`, `color`, `rotate`' } } },
    { h: { en: 'News with a number', hi: 'Number wali khabar' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.c\`**: its children side by side, \`18px\` between them, at most \`360px\` wide, \`18px 0\` air inside, line above \`2px solid #111827\`
- **\`.c b\`**: letters \`#dc2626\`, font \`400 60px/0.9 Georgia, serif\`
- **\`.c h3\`**: font \`700 21px/1.2 Georgia, serif\`
- **\`.c p\`**: \`6px\` distance above, letters \`#4b5563\``, hi: `Design sheet:

- **\`.c\`**: bachche saath-saath, beech mein \`18px\`, zyada se zyada \`360px\` chauda, andar \`18px 0\` hawa, upar line \`2px solid #111827\`
- **\`.c b\`**: akshar \`#dc2626\`, font \`400 60px/0.9 Georgia, serif\`
- **\`.c h3\`**: font \`700 21px/1.2 Georgia, serif\`
- **\`.c p\`**: upar \`6px\` doori, akshar \`#4b5563\`` }, html: `<style data-cs>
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
  <b>1</b>
  <div>
    <h3>The bridge opens on Monday</h3>
    <p>If it does not rain. It will rain.</p>
  </div>
</article>`, starter: '', test: 'return sheet(".c {\\n  display: flex;\\n  gap: 18px;\\n  max-width: 360px;\\n  padding: 18px 0;\\n  border-top: 2px solid #111827;\\n}\\n.c b {\\n  color: #dc2626;\\n  font: 400 60px/0.9 Georgia, serif;\\n}\\n.c h3 {\\n  font: 700 21px/1.2 Georgia, serif;\\n}\\n.c p {\\n  margin-top: 6px;\\n  color: #4b5563;\\n}");', solution: `.c {
  display: flex;
  gap: 18px;
  max-width: 360px;
  padding: 18px 0;
  border-top: 2px solid #111827;
}
.c b {
  color: #dc2626;
  font: 400 60px/0.9 Georgia, serif;
}
.c h3 {
  font: 700 21px/1.2 Georgia, serif;
}
.c p {
  margin-top: 6px;
  color: #4b5563;
}`, hint: { en: 'Properties you need: `display`, `gap`, `max-width`, `padding`, `border-top`, `color`, `font`, `margin-top`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `padding`, `border-top`, `color`, `font`, `margin-top`' } } },
  ],
};
