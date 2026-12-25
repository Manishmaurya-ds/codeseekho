export default {
  id: 'css-photo-2',
  title: { en: 'Photo effects 2', hi: 'Photo effects 2' },
  blocks: [
    { en: 'Real photos and what CSS can do with them: zoom, mask, mix, tilt. No picture program needed.', hi: 'Asli photos aur CSS unke saath kya kar sakti hai: zoom, mask, mix, tilt. Picture program nahi chahiye.' },
    { h: { en: 'Spotlight', hi: 'Spotlight' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: \`100%\` wide, at most \`340px\` wide, \`230px\` high, corners \`18px\`, ground \`radial-gradient(circle at 50% 45%,transparent 0 70px,rgb(0 0 0 / 82%) 130px),url(photos/watch.jpg) center / cover\``, hi: `Design sheet:

- **\`.f\`**: \`100%\` chauda, zyada se zyada \`340px\` chauda, \`230px\` ooncha, kone \`18px\`, zameen \`radial-gradient(circle at 50% 45%,transparent 0 70px,rgb(0 0 0 / 82%) 130px),url(photos/watch.jpg) center / cover\`` }, html: `<div class="f">
</div>`, starter: `.f {

}`, test: 'return sheet(".f {\\n  width: 100%;\\n  max-width: 340px;\\n  height: 230px;\\n  border-radius: 18px;\\n  background: radial-gradient(circle at 50% 45%,transparent 0 70px,rgb(0 0 0 / 82%) 130px),url(photos/watch.jpg) center / cover;\\n}");', solution: `.f {
  width: 100%;
  max-width: 340px;
  height: 230px;
  border-radius: 18px;
  background: radial-gradient(circle at 50% 45%,transparent 0 70px,rgb(0 0 0 / 82%) 130px),url(photos/watch.jpg) center / cover;
}`, hint: { en: 'Properties you need: `width`, `max-width`, `height`, `border-radius`, `background`', hi: 'Ye properties lagengi: `width`, `max-width`, `height`, `border-radius`, `background`' } } },
    { h: { en: 'Text over a photo that stays readable', hi: 'Photo par text jo padha jaaye' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: a grid, the content at the bottom, \`4px\` between them, at most \`340px\` wide, \`300px\` high, \`22px\` air inside, padding and border count into the width, corners \`22px\`, ground \`linear-gradient(transparent 35%,rgb(0 0 0 / 80%)),url(photos/peaks.jpg) center / cover\`, letters \`white\`, font \`17px/1.4 system-ui\`
- **\`.f h3, .f p\`**: no margin
- **\`.f h3\`**: letters \`26px\` big`, hi: `Design sheet:

- **\`.f\`**: ek grid, content neeche, beech mein \`4px\`, zyada se zyada \`340px\` chauda, \`300px\` ooncha, andar \`22px\` hawa, padding aur border chaudai mein gine, kone \`22px\`, zameen \`linear-gradient(transparent 35%,rgb(0 0 0 / 80%)),url(photos/peaks.jpg) center / cover\`, akshar \`white\`, font \`17px/1.4 system-ui\`
- **\`.f h3, .f p\`**: bina margin
- **\`.f h3\`**: akshar \`26px\` bade` }, html: `<article class="f">
  <h3>Two passes on foot</h3>
  <p>Seven days, one pair of boots</p>
</article>`, starter: '', test: 'return sheet(".f {\\n  display: grid;\\n  align-content: end;\\n  gap: 4px;\\n  max-width: 340px;\\n  height: 300px;\\n  padding: 22px;\\n  box-sizing: border-box;\\n  border-radius: 22px;\\n  background: linear-gradient(transparent 35%,rgb(0 0 0 / 80%)),url(photos/peaks.jpg) center / cover;\\n  color: white;\\n  font: 17px/1.4 system-ui;\\n}\\n.f h3, .f p {\\n  margin: 0;\\n}\\n.f h3 {\\n  font-size: 26px;\\n}");', solution: `.f {
  display: grid;
  align-content: end;
  gap: 4px;
  max-width: 340px;
  height: 300px;
  padding: 22px;
  box-sizing: border-box;
  border-radius: 22px;
  background: linear-gradient(transparent 35%,rgb(0 0 0 / 80%)),url(photos/peaks.jpg) center / cover;
  color: white;
  font: 17px/1.4 system-ui;
}
.f h3, .f p {
  margin: 0;
}
.f h3 {
  font-size: 26px;
}`, hint: { en: 'Properties you need: `display`, `align-content`, `gap`, `max-width`, `height`, `padding`, `box-sizing`, `border-radius`, `background`, `color`, `font`, `margin`, `font-size`', hi: 'Ye properties lagengi: `display`, `align-content`, `gap`, `max-width`, `height`, `padding`, `box-sizing`, `border-radius`, `background`, `color`, `font`, `margin`, `font-size`' } } },
    { h: { en: 'Photo that casts its own colour', hi: 'Photo apne rang ki chhaya' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: the reference for what lies on it, \`260px\` wide, outer distance \`0 20px 50px\`
- **\`.f img\`**: a line of its own (block), \`100%\` wide, \`240px\` high, the picture fills its place without being squeezed, corners \`24px\`
- **\`.f::after\`**: content \`""\`, lies freely on its parent, layer \`-1\`, distance to the edges \`30px 10px -20px\`, ground \`url(photos/strawberry.jpg) center / cover\`, filter \`blur(24px) saturate(1.4)\`, opacity \`0.8\``, hi: `Design sheet:

- **\`.f\`**: uske upar wali cheezon ka sandarbh, \`260px\` chauda, bahar \`0 20px 50px\` doori
- **\`.f img\`**: apni alag line (block), \`100%\` chauda, \`240px\` ooncha, picture bina dabe apni jagah bhare, kone \`24px\`
- **\`.f::after\`**: content \`""\`, parent par aazaad, layer \`-1\`, kinaron se \`30px 10px -20px\`, zameen \`url(photos/strawberry.jpg) center / cover\`, filter \`blur(24px) saturate(1.4)\`, opacity \`0.8\`` }, html: `<div class="f">
  <img src="photos/strawberry.jpg" alt="Strawberries">
</div>`, starter: '', test: 'return sheet(".f {\\n  position: relative;\\n  width: 260px;\\n  margin: 0 20px 50px;\\n}\\n.f img {\\n  display: block;\\n  width: 100%;\\n  height: 240px;\\n  object-fit: cover;\\n  border-radius: 24px;\\n}\\n.f::after {\\n  content: \\"\\";\\n  position: absolute;\\n  z-index: -1;\\n  inset: 30px 10px -20px;\\n  background: url(photos/strawberry.jpg) center / cover;\\n  filter: blur(24px) saturate(1.4);\\n  opacity: 0.8;\\n}");', solution: `.f {
  position: relative;
  width: 260px;
  margin: 0 20px 50px;
}
.f img {
  display: block;
  width: 100%;
  height: 240px;
  object-fit: cover;
  border-radius: 24px;
}
.f::after {
  content: "";
  position: absolute;
  z-index: -1;
  inset: 30px 10px -20px;
  background: url(photos/strawberry.jpg) center / cover;
  filter: blur(24px) saturate(1.4);
  opacity: 0.8;
}`, hint: { en: 'Properties you need: `position`, `width`, `margin`, `display`, `height`, `object-fit`, `border-radius`, `content`, `z-index`, `inset`, `background`, `filter`, `opacity`', hi: 'Ye properties lagengi: `position`, `width`, `margin`, `display`, `height`, `object-fit`, `border-radius`, `content`, `z-index`, `inset`, `background`, `filter`, `opacity`' } } },
    { h: { en: 'Diagonal cut of two photos', hi: 'Do photo ka tirchha kat' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: a grid, at most \`340px\` wide, \`240px\` high
- **\`.f i\`**: its place in the grid \`1 / 1\`, ground \`url(photos/hills.jpg) center / cover\`
- **\`.f i:last-child\`**: ground picture \`url(photos/city.jpg)\`, cut out with \`polygon(62% 0, 100% 0, 100% 100%, 38% 100%)\``, hi: `Design sheet:

- **\`.f\`**: ek grid, zyada se zyada \`340px\` chauda, \`240px\` ooncha
- **\`.f i\`**: grid mein jagah \`1 / 1\`, zameen \`url(photos/hills.jpg) center / cover\`
- **\`.f i:last-child\`**: zameen ki picture \`url(photos/city.jpg)\`, \`polygon(62% 0, 100% 0, 100% 100%, 38% 100%)\` se kata` }, html: `<div class="f">
  <i>
  </i>
  <i>
  </i>
</div>`, starter: `.f {

}
.f i {

}
.f i:last-child {

}`, test: 'return sheet(".f {\\n  display: grid;\\n  max-width: 340px;\\n  height: 240px;\\n}\\n.f i {\\n  grid-area: 1 / 1;\\n  background: url(photos/hills.jpg) center / cover;\\n}\\n.f i:last-child {\\n  background-image: url(photos/city.jpg);\\n  clip-path: polygon(62% 0, 100% 0, 100% 100%, 38% 100%);\\n}");', solution: `.f {
  display: grid;
  max-width: 340px;
  height: 240px;
}
.f i {
  grid-area: 1 / 1;
  background: url(photos/hills.jpg) center / cover;
}
.f i:last-child {
  background-image: url(photos/city.jpg);
  clip-path: polygon(62% 0, 100% 0, 100% 100%, 38% 100%);
}`, hint: { en: 'Properties you need: `display`, `max-width`, `height`, `grid-area`, `background`, `background-image`, `clip-path`', hi: 'Ye properties lagengi: `display`, `max-width`, `height`, `grid-area`, `background`, `background-image`, `clip-path`' } } },
    { h: { en: 'Old television', hi: 'Purana TV' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: \`320px\` wide, \`220px\` high, border \`14px solid #3a2a1e\`, corners \`30px\`, padding and border count into the width, ground \`repeating-linear-gradient(rgb(0 0 0 / 35%) 0 2px,transparent 2px 5px),url(photos/rocket.jpg) center / cover\`, shadow \`inset 0 0 60px rgb(0 0 0 / 80%)\`, filter \`sepia(0.5) contrast(1.2)\``, hi: `Design sheet:

- **\`.f\`**: \`320px\` chauda, \`220px\` ooncha, border \`14px solid #3a2a1e\`, kone \`30px\`, padding aur border chaudai mein gine, zameen \`repeating-linear-gradient(rgb(0 0 0 / 35%) 0 2px,transparent 2px 5px),url(photos/rocket.jpg) center / cover\`, shadow \`inset 0 0 60px rgb(0 0 0 / 80%)\`, filter \`sepia(0.5) contrast(1.2)\`` }, html: `<div class="f">
</div>`, starter: '', test: 'return sheet(".f {\\n  width: 320px;\\n  height: 220px;\\n  border: 14px solid #3a2a1e;\\n  border-radius: 30px;\\n  box-sizing: border-box;\\n  background: repeating-linear-gradient(rgb(0 0 0 / 35%) 0 2px,transparent 2px 5px),url(photos/rocket.jpg) center / cover;\\n  box-shadow: inset 0 0 60px rgb(0 0 0 / 80%);\\n  filter: sepia(0.5) contrast(1.2);\\n}");', solution: `.f {
  width: 320px;
  height: 220px;
  border: 14px solid #3a2a1e;
  border-radius: 30px;
  box-sizing: border-box;
  background: repeating-linear-gradient(rgb(0 0 0 / 35%) 0 2px,transparent 2px 5px),url(photos/rocket.jpg) center / cover;
  box-shadow: inset 0 0 60px rgb(0 0 0 / 80%);
  filter: sepia(0.5) contrast(1.2);
}`, hint: { en: 'Properties you need: `width`, `height`, `border`, `border-radius`, `box-sizing`, `background`, `box-shadow`, `filter`', hi: 'Ye properties lagengi: `width`, `height`, `border`, `border-radius`, `box-sizing`, `background`, `box-shadow`, `filter`' } } },
    { h: { en: 'A letter as window', hi: 'Khidki jaisa akshar' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: no margin, ground \`url(photos/sea.jpg) center / cover\`, the ground only shows inside the letters, see-through letters, font \`900 150px/1 system-ui\`, distance between the letters \`-0.05em\``, hi: `Design sheet:

- **\`.f\`**: bina margin, zameen \`url(photos/sea.jpg) center / cover\`, zameen sirf aksharon ke andar dikhe, paardarshi akshar, font \`900 150px/1 system-ui\`, aksharon ke beech \`-0.05em\`` }, html: '<h2 class="f">SEA</h2>', starter: '', test: 'return sheet(".f {\\n  margin: 0;\\n  background: url(photos/sea.jpg) center / cover;\\n  background-clip: text;\\n  color: transparent;\\n  font: 900 150px/1 system-ui;\\n  letter-spacing: -0.05em;\\n}");', solution: `.f {
  margin: 0;
  background: url(photos/sea.jpg) center / cover;
  background-clip: text;
  color: transparent;
  font: 900 150px/1 system-ui;
  letter-spacing: -0.05em;
}`, hint: { en: 'Properties you need: `margin`, `background`, `background-clip`, `color`, `font`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `background`, `background-clip`, `color`, `font`, `letter-spacing`' } } },
    { h: { en: 'Bento of four photos', hi: 'Chaar photo ka bento' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: a grid, three equal columns, \`grid-auto-rows: 110px\`, \`8px\` between them, at most \`360px\` wide
- **\`.f img\`**: \`100%\` wide, \`100%\` high, the picture fills its place without being squeezed, corners \`14px\`
- **\`.f img:first-child\`**: two columns wide, two rows high
- **\`.f img:last-child\`**: from the first to the last column`, hi: `Design sheet:

- **\`.f\`**: ek grid, teen barabar column, \`grid-auto-rows: 110px\`, beech mein \`8px\`, zyada se zyada \`360px\` chauda
- **\`.f img\`**: \`100%\` chauda, \`100%\` ooncha, picture bina dabe apni jagah bhare, kone \`14px\`
- **\`.f img:first-child\`**: do column chauda, do row ooncha
- **\`.f img:last-child\`**: pehle se aakhri column tak` }, html: `<div class="f">
  <img src="photos/villa.jpg" alt="Villa">
  <img src="photos/room.jpg" alt="Room">
  <img src="photos/blueberry.jpg" alt="Berries">
  <img src="photos/workspace.jpg" alt="Desk">
</div>`, starter: `.f {

}
.f img {

}
.f img:first-child {

}
.f img:last-child {

}`, test: 'return sheet(".f {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  grid-auto-rows: 110px;\\n  gap: 8px;\\n  max-width: 360px;\\n}\\n.f img {\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n  border-radius: 14px;\\n}\\n.f img:first-child {\\n  grid-column: span 2;\\n  grid-row: span 2;\\n}\\n.f img:last-child {\\n  grid-column: 1 / -1;\\n}");', solution: `.f {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 110px;
  gap: 8px;
  max-width: 360px;
}
.f img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 14px;
}
.f img:first-child {
  grid-column: span 2;
  grid-row: span 2;
}
.f img:last-child {
  grid-column: 1 / -1;
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `max-width`, `width`, `height`, `object-fit`, `border-radius`, `grid-column`, `grid-row`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `max-width`, `width`, `height`, `object-fit`, `border-radius`, `grid-column`, `grid-row`' } } },
    { h: { en: 'Hover shows the price', hi: 'Hover par daam' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: the reference for what lies on it, a line of its own (block), \`260px\` wide, corners \`20px\`, what sticks out is cut off
- **\`.f img\`**: a line of its own (block), \`100%\` wide, \`260px\` high, the picture fills its place without being squeezed, \`filter\` changes in \`0.3s\`
- **\`.f b\`**: lies freely on its parent, \`16px\` from the left, \`16px\` from the bottom, \`8px 16px\` air inside, ends round like a pill (\`99px\`), ground \`white\`, letters \`#111827\`, font \`700 17px system-ui\`, opacity \`0\`, moved by \`0 12px\`, \`opacity\` changes in \`0.3s\`, \`translate\` changes in \`0.3s\`
- **\`.f:hover img\`**: filter \`brightness(0.75)\`
- **\`.f:hover b\`**: opacity \`1\`, moved by \`0 0\``, hi: `Design sheet:

- **\`.f\`**: uske upar wali cheezon ka sandarbh, apni alag line (block), \`260px\` chauda, kone \`20px\`, jo bahar nikle wo kata
- **\`.f img\`**: apni alag line (block), \`100%\` chauda, \`260px\` ooncha, picture bina dabe apni jagah bhare, \`filter\` \`0.3s\` mein badle
- **\`.f b\`**: parent par aazaad, left se \`16px\`, neeche se \`16px\`, andar \`8px 16px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`white\`, akshar \`#111827\`, font \`700 17px system-ui\`, opacity \`0\`, \`0 12px\` khiska, \`opacity\` \`0.3s\` mein badle, \`translate\` \`0.3s\` mein badle
- **\`.f:hover img\`**: filter \`brightness(0.75)\`
- **\`.f:hover b\`**: opacity \`1\`, \`0 0\` khiska` }, html: `<a class="f" href="#x">
  <img src="photos/headphones.jpg" alt="Headphones">
  <b>₹8,900</b>
</a>`, starter: '', test: 'return sheet(".f {\\n  position: relative;\\n  display: block;\\n  width: 260px;\\n  border-radius: 20px;\\n  overflow: hidden;\\n}\\n.f img {\\n  display: block;\\n  width: 100%;\\n  height: 260px;\\n  object-fit: cover;\\n  transition: filter 0.3s;\\n}\\n.f b {\\n  position: absolute;\\n  left: 16px;\\n  bottom: 16px;\\n  padding: 8px 16px;\\n  border-radius: 99px;\\n  background: white;\\n  color: #111827;\\n  font: 700 17px system-ui;\\n  opacity: 0;\\n  translate: 0 12px;\\n  transition: opacity 0.3s, translate 0.3s;\\n}\\n.f:hover img {\\n  filter: brightness(0.75);\\n}\\n.f:hover b {\\n  opacity: 1;\\n  translate: 0 0;\\n}");', solution: `.f {
  position: relative;
  display: block;
  width: 260px;
  border-radius: 20px;
  overflow: hidden;
}
.f img {
  display: block;
  width: 100%;
  height: 260px;
  object-fit: cover;
  transition: filter 0.3s;
}
.f b {
  position: absolute;
  left: 16px;
  bottom: 16px;
  padding: 8px 16px;
  border-radius: 99px;
  background: white;
  color: #111827;
  font: 700 17px system-ui;
  opacity: 0;
  translate: 0 12px;
  transition: opacity 0.3s, translate 0.3s;
}
.f:hover img {
  filter: brightness(0.75);
}
.f:hover b {
  opacity: 1;
  translate: 0 0;
}`, hint: { en: 'Properties you need: `position`, `display`, `width`, `border-radius`, `overflow`, `height`, `object-fit`, `transition`, `left`, `bottom`, `padding`, `background`, `color`, `font`, `opacity`, `translate`, `filter`', hi: 'Ye properties lagengi: `position`, `display`, `width`, `border-radius`, `overflow`, `height`, `object-fit`, `transition`, `left`, `bottom`, `padding`, `background`, `color`, `font`, `opacity`, `translate`, `filter`' } } },
    { h: { en: 'Mirror below', hi: 'Neeche aaina' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: the reference for what lies on it, \`260px\` wide, \`160px\` high, \`110px\` distance below, ground \`url(photos/car.jpg) center / cover\`
- **\`.f::after\`**: content \`""\`, lies freely on its parent, \`calc(100% + 6px)\` from the top, \`inset-inline: 0\`, \`100px\` high, ground \`url(photos/car.jpg) 50% 100% / 260px auto\`, size times \`1 -1\`, mask \`linear-gradient(transparent, rgb(0 0 0 / 50%))\``, hi: `Design sheet:

- **\`.f\`**: uske upar wali cheezon ka sandarbh, \`260px\` chauda, \`160px\` ooncha, neeche \`110px\` doori, zameen \`url(photos/car.jpg) center / cover\`
- **\`.f::after\`**: content \`""\`, parent par aazaad, upar se \`calc(100% + 6px)\`, \`inset-inline: 0\`, \`100px\` ooncha, zameen \`url(photos/car.jpg) 50% 100% / 260px auto\`, size \`1 -1\` guna, mask \`linear-gradient(transparent, rgb(0 0 0 / 50%))\`` }, html: `<div class="f">
</div>`, starter: '', test: 'return sheet(".f {\\n  position: relative;\\n  width: 260px;\\n  height: 160px;\\n  margin-bottom: 110px;\\n  background: url(photos/car.jpg) center / cover;\\n}\\n.f::after {\\n  content: \\"\\";\\n  position: absolute;\\n  top: calc(100% + 6px);\\n  inset-inline: 0;\\n  height: 100px;\\n  background: url(photos/car.jpg) 50% 100% / 260px auto;\\n  scale: 1 -1;\\n  mask: linear-gradient(transparent, rgb(0 0 0 / 50%));\\n}");', solution: `.f {
  position: relative;
  width: 260px;
  height: 160px;
  margin-bottom: 110px;
  background: url(photos/car.jpg) center / cover;
}
.f::after {
  content: "";
  position: absolute;
  top: calc(100% + 6px);
  inset-inline: 0;
  height: 100px;
  background: url(photos/car.jpg) 50% 100% / 260px auto;
  scale: 1 -1;
  mask: linear-gradient(transparent, rgb(0 0 0 / 50%));
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `margin-bottom`, `background`, `content`, `top`, `inset-inline`, `scale`, `mask`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `margin-bottom`, `background`, `content`, `top`, `inset-inline`, `scale`, `mask`' } } },
    { h: { en: 'Soft edges on all sides', hi: 'Charon taraf naram kinare' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: \`320px\` wide, \`230px\` high, the picture fills its place without being squeezed, mask \`radial-gradient(closest-side, black 55%, transparent)\``, hi: `Design sheet:

- **\`.f\`**: \`320px\` chauda, \`230px\` ooncha, picture bina dabe apni jagah bhare, mask \`radial-gradient(closest-side, black 55%, transparent)\`` }, html: '<img class="f" src="photos/hills-fog.jpg" alt="Hills in the fog">', starter: `.f {

}`, test: 'return sheet(".f {\\n  width: 320px;\\n  height: 230px;\\n  object-fit: cover;\\n  mask: radial-gradient(closest-side, black 55%, transparent);\\n}");', solution: `.f {
  width: 320px;
  height: 230px;
  object-fit: cover;
  mask: radial-gradient(closest-side, black 55%, transparent);
}`, hint: { en: 'Properties you need: `width`, `height`, `object-fit`, `mask`', hi: 'Ye properties lagengi: `width`, `height`, `object-fit`, `mask`' } } },
  ],
};
