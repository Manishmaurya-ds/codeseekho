export default {
  id: 'css-photo-1',
  title: { en: 'Photo effects 1', hi: 'Photo effects 1' },
  blocks: [
    { en: 'Real photos and what CSS can do with them: zoom, mask, mix, tilt. No picture program needed.', hi: 'Asli photos aur CSS unke saath kya kar sakti hai: zoom, mask, mix, tilt. Picture program nahi chahiye.' },
    { h: { en: 'Slow zoom inside of a frame', hi: 'Frame ke andar dheere zoom' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: no margin, at most \`340px\` wide, what sticks out is cut off, corners \`22px\`
- **\`.f img\`**: a line of its own (block), \`100%\` wide, shape \`4 / 3\` (width to height), the picture fills its place without being squeezed, \`scale\` changes in \`0.8s\`
- **\`.f:hover img\`**: size times \`1.12\``, hi: `Design sheet:

- **\`.f\`**: bina margin, zyada se zyada \`340px\` chauda, jo bahar nikle wo kata, kone \`22px\`
- **\`.f img\`**: apni alag line (block), \`100%\` chauda, shape \`4 / 3\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, \`scale\` \`0.8s\` mein badle
- **\`.f:hover img\`**: size \`1.12\` guna` }, html: `<figure class="f">
  <img src="photos/peaks.jpg" alt="Snowy mountains">
</figure>`, starter: `.f {

}
.f img {

}
.f:hover img {

}`, test: 'return sheet(".f {\\n  margin: 0;\\n  max-width: 340px;\\n  overflow: hidden;\\n  border-radius: 22px;\\n}\\n.f img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: cover;\\n  transition: scale 0.8s;\\n}\\n.f:hover img {\\n  scale: 1.12;\\n}");', solution: `.f {
  margin: 0;
  max-width: 340px;
  overflow: hidden;
  border-radius: 22px;
}
.f img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  transition: scale 0.8s;
}
.f:hover img {
  scale: 1.12;
}`, hint: { en: 'Properties you need: `margin`, `max-width`, `overflow`, `border-radius`, `display`, `width`, `aspect-ratio`, `object-fit`, `transition`, `scale`', hi: 'Ye properties lagengi: `margin`, `max-width`, `overflow`, `border-radius`, `display`, `width`, `aspect-ratio`, `object-fit`, `transition`, `scale`' } } },
    { h: { en: 'Caption climbs up', hi: 'Caption upar chadhe' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: the reference for what lies on it, no margin, at most \`340px\` wide, what sticks out is cut off, corners \`18px\`
- **\`.f img\`**: a line of its own (block), \`100%\` wide, \`240px\` high, the picture fills its place without being squeezed
- **\`.f figcaption\`**: lies freely on its parent, distance to the edges \`auto 0 0\`, \`18px\` air inside, ground \`rgb(20 12 6 / 75%)\`, letters \`white\`, font \`600 17px system-ui\`, moved by \`0 100%\`, \`translate\` changes in \`0.35s\`
- **\`.f:hover figcaption\`**: moved by \`0 0\``, hi: `Design sheet:

- **\`.f\`**: uske upar wali cheezon ka sandarbh, bina margin, zyada se zyada \`340px\` chauda, jo bahar nikle wo kata, kone \`18px\`
- **\`.f img\`**: apni alag line (block), \`100%\` chauda, \`240px\` ooncha, picture bina dabe apni jagah bhare
- **\`.f figcaption\`**: parent par aazaad, kinaron se \`auto 0 0\`, andar \`18px\` hawa, zameen \`rgb(20 12 6 / 75%)\`, akshar \`white\`, font \`600 17px system-ui\`, \`0 100%\` khiska, \`translate\` \`0.35s\` mein badle
- **\`.f:hover figcaption\`**: \`0 0\` khiska` }, html: `<figure class="f">
  <img src="photos/coffee.jpg" alt="Coffee">
  <figcaption>Slow coffee, on Sundays only</figcaption>
</figure>`, starter: '', test: 'return sheet(".f {\\n  position: relative;\\n  margin: 0;\\n  max-width: 340px;\\n  overflow: hidden;\\n  border-radius: 18px;\\n}\\n.f img {\\n  display: block;\\n  width: 100%;\\n  height: 240px;\\n  object-fit: cover;\\n}\\n.f figcaption {\\n  position: absolute;\\n  inset: auto 0 0;\\n  padding: 18px;\\n  background: rgb(20 12 6 / 75%);\\n  color: white;\\n  font: 600 17px system-ui;\\n  translate: 0 100%;\\n  transition: translate 0.35s;\\n}\\n.f:hover figcaption {\\n  translate: 0 0;\\n}");', solution: `.f {
  position: relative;
  margin: 0;
  max-width: 340px;
  overflow: hidden;
  border-radius: 18px;
}
.f img {
  display: block;
  width: 100%;
  height: 240px;
  object-fit: cover;
}
.f figcaption {
  position: absolute;
  inset: auto 0 0;
  padding: 18px;
  background: rgb(20 12 6 / 75%);
  color: white;
  font: 600 17px system-ui;
  translate: 0 100%;
  transition: translate 0.35s;
}
.f:hover figcaption {
  translate: 0 0;
}`, hint: { en: 'Properties you need: `position`, `margin`, `max-width`, `overflow`, `border-radius`, `display`, `width`, `height`, `object-fit`, `inset`, `padding`, `background`, `color`, `font`, `translate`, `transition`', hi: 'Ye properties lagengi: `position`, `margin`, `max-width`, `overflow`, `border-radius`, `display`, `width`, `height`, `object-fit`, `inset`, `padding`, `background`, `color`, `font`, `translate`, `transition`' } } },
    { h: { en: 'Black and white until you come', hi: 'Tum aao tab tak black and white' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: \`100%\` wide, at most \`340px\` wide, \`230px\` high, the picture fills its place without being squeezed, corners \`14px\`, filter \`grayscale(1) contrast(1.1)\`, \`filter\` changes in \`0.5s\`
- **\`.f:hover\`**: filter \`grayscale(0) contrast(1)\``, hi: `Design sheet:

- **\`.f\`**: \`100%\` chauda, zyada se zyada \`340px\` chauda, \`230px\` ooncha, picture bina dabe apni jagah bhare, kone \`14px\`, filter \`grayscale(1) contrast(1.1)\`, \`filter\` \`0.5s\` mein badle
- **\`.f:hover\`**: filter \`grayscale(0) contrast(1)\`` }, html: '<img class="f" src="photos/city.jpg" alt="Crossing from above">', starter: '', test: 'return sheet(".f {\\n  width: 100%;\\n  max-width: 340px;\\n  height: 230px;\\n  object-fit: cover;\\n  border-radius: 14px;\\n  filter: grayscale(1) contrast(1.1);\\n  transition: filter 0.5s;\\n}\\n.f:hover {\\n  filter: grayscale(0) contrast(1);\\n}");', solution: `.f {
  width: 100%;
  max-width: 340px;
  height: 230px;
  object-fit: cover;
  border-radius: 14px;
  filter: grayscale(1) contrast(1.1);
  transition: filter 0.5s;
}
.f:hover {
  filter: grayscale(0) contrast(1);
}`, hint: { en: 'Properties you need: `width`, `max-width`, `height`, `object-fit`, `border-radius`, `filter`, `transition`', hi: 'Ye properties lagengi: `width`, `max-width`, `height`, `object-fit`, `border-radius`, `filter`, `transition`' } } },
    { h: { en: 'Two colours, like a poster', hi: 'Do rang, poster jaisa' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: no margin, at most \`340px\` wide, ground \`#ff3d7f\`, \`isolation: isolate\`
- **\`.f img\`**: a line of its own (block), \`100%\` wide, \`260px\` high, the picture fills its place without being squeezed, filter \`grayscale(1) contrast(1.3) brightness(1.2)\`, mixes with the ground: \`multiply\`
- **\`.f::after\`**: content \`""\`, a line of its own (block), \`-260px\` distance above, \`260px\` high, the reference for what lies on it, ground \`#1b1464\`, mixes with the ground: \`lighten\``, hi: `Design sheet:

- **\`.f\`**: bina margin, zyada se zyada \`340px\` chauda, zameen \`#ff3d7f\`, \`isolation: isolate\`
- **\`.f img\`**: apni alag line (block), \`100%\` chauda, \`260px\` ooncha, picture bina dabe apni jagah bhare, filter \`grayscale(1) contrast(1.3) brightness(1.2)\`, zameen se mile: \`multiply\`
- **\`.f::after\`**: content \`""\`, apni alag line (block), upar \`-260px\` doori, \`260px\` ooncha, uske upar wali cheezon ka sandarbh, zameen \`#1b1464\`, zameen se mile: \`lighten\`` }, html: `<figure class="f">
  <img src="photos/guitar.jpg" alt="Guitar player">
</figure>`, starter: `.f {

}
.f img {

}
.f::after {

}`, test: 'return sheet(".f {\\n  margin: 0;\\n  max-width: 340px;\\n  background: #ff3d7f;\\n  isolation: isolate;\\n}\\n.f img {\\n  display: block;\\n  width: 100%;\\n  height: 260px;\\n  object-fit: cover;\\n  filter: grayscale(1) contrast(1.3) brightness(1.2);\\n  mix-blend-mode: multiply;\\n}\\n.f::after {\\n  content: \\"\\";\\n  display: block;\\n  margin-top: -260px;\\n  height: 260px;\\n  position: relative;\\n  background: #1b1464;\\n  mix-blend-mode: lighten;\\n}");', solution: `.f {
  margin: 0;
  max-width: 340px;
  background: #ff3d7f;
  isolation: isolate;
}
.f img {
  display: block;
  width: 100%;
  height: 260px;
  object-fit: cover;
  filter: grayscale(1) contrast(1.3) brightness(1.2);
  mix-blend-mode: multiply;
}
.f::after {
  content: "";
  display: block;
  margin-top: -260px;
  height: 260px;
  position: relative;
  background: #1b1464;
  mix-blend-mode: lighten;
}`, hint: { en: 'Properties you need: `margin`, `max-width`, `background`, `isolation`, `display`, `width`, `height`, `object-fit`, `filter`, `mix-blend-mode`, `content`, `margin-top`, `position`', hi: 'Ye properties lagengi: `margin`, `max-width`, `background`, `isolation`, `display`, `width`, `height`, `object-fit`, `filter`, `mix-blend-mode`, `content`, `margin-top`, `position`' } } },
    { h: { en: 'Polaroid with tape', hi: 'Tape wala polaroid' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: the reference for what lies on it, \`220px\` wide, outer distance \`30px\`, \`12px 12px 0\` air inside, ground \`white\`, shadow \`0 14px 34px rgb(0 0 0 / 25%)\`, turned by \`-4deg\`
- **\`.f img\`**: a line of its own (block), \`100%\` wide, \`210px\` high, the picture fills its place without being squeezed
- **\`.f figcaption\`**: \`12px 0 16px\` air inside, text in the middle, font \`20px 'Segoe Print', 'Bradley Hand', cursive\`
- **\`.f::before\`**: content \`""\`, lies freely on its parent, \`-14px\` from the top, \`50%\` from the left, \`90px\` wide, \`28px\` high, moved by \`-50% 0\`, turned by \`3deg\`, ground \`rgb(255 236 150 / 75%)\``, hi: `Design sheet:

- **\`.f\`**: uske upar wali cheezon ka sandarbh, \`220px\` chauda, bahar \`30px\` doori, andar \`12px 12px 0\` hawa, zameen \`white\`, shadow \`0 14px 34px rgb(0 0 0 / 25%)\`, \`-4deg\` ghooma
- **\`.f img\`**: apni alag line (block), \`100%\` chauda, \`210px\` ooncha, picture bina dabe apni jagah bhare
- **\`.f figcaption\`**: andar \`12px 0 16px\` hawa, text beech mein, font \`20px 'Segoe Print', 'Bradley Hand', cursive\`
- **\`.f::before\`**: content \`""\`, parent par aazaad, upar se \`-14px\`, left se \`50%\`, \`90px\` chauda, \`28px\` ooncha, \`-50% 0\` khiska, \`3deg\` ghooma, zameen \`rgb(255 236 150 / 75%)\`` }, html: `<figure class="f">
  <img src="photos/cat.jpg" alt="Cat">
  <figcaption>the boss, May</figcaption>
</figure>`, starter: '', test: `return sheet(".f {\\n  position: relative;\\n  width: 220px;\\n  margin: 30px;\\n  padding: 12px 12px 0;\\n  background: white;\\n  box-shadow: 0 14px 34px rgb(0 0 0 / 25%);\\n  rotate: -4deg;\\n}\\n.f img {\\n  display: block;\\n  width: 100%;\\n  height: 210px;\\n  object-fit: cover;\\n}\\n.f figcaption {\\n  padding: 12px 0 16px;\\n  text-align: center;\\n  font: 20px 'Segoe Print', 'Bradley Hand', cursive;\\n}\\n.f::before {\\n  content: \\"\\";\\n  position: absolute;\\n  top: -14px;\\n  left: 50%;\\n  width: 90px;\\n  height: 28px;\\n  translate: -50% 0;\\n  rotate: 3deg;\\n  background: rgb(255 236 150 / 75%);\\n}");`, solution: `.f {
  position: relative;
  width: 220px;
  margin: 30px;
  padding: 12px 12px 0;
  background: white;
  box-shadow: 0 14px 34px rgb(0 0 0 / 25%);
  rotate: -4deg;
}
.f img {
  display: block;
  width: 100%;
  height: 210px;
  object-fit: cover;
}
.f figcaption {
  padding: 12px 0 16px;
  text-align: center;
  font: 20px 'Segoe Print', 'Bradley Hand', cursive;
}
.f::before {
  content: "";
  position: absolute;
  top: -14px;
  left: 50%;
  width: 90px;
  height: 28px;
  translate: -50% 0;
  rotate: 3deg;
  background: rgb(255 236 150 / 75%);
}`, hint: { en: 'Properties you need: `position`, `width`, `margin`, `padding`, `background`, `box-shadow`, `rotate`, `display`, `height`, `object-fit`, `text-align`, `font`, `content`, `top`, `left`, `translate`', hi: 'Ye properties lagengi: `position`, `width`, `margin`, `padding`, `background`, `box-shadow`, `rotate`, `display`, `height`, `object-fit`, `text-align`, `font`, `content`, `top`, `left`, `translate`' } } },
    { h: { en: 'Photo inside of an arch', hi: 'Arch ke andar photo' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: \`240px\` wide, \`320px\` high, the picture fills its place without being squeezed, corners \`120px 120px 0 0\`, \`outline: 2px solid #b45309\`, \`outline-offset: 8px\`, outer distance \`12px\``, hi: `Design sheet:

- **\`.f\`**: \`240px\` chauda, \`320px\` ooncha, picture bina dabe apni jagah bhare, kone \`120px 120px 0 0\`, \`outline: 2px solid #b45309\`, \`outline-offset: 8px\`, bahar \`12px\` doori` }, html: '<img class="f" src="photos/larch.jpg" alt="Yellow trees">', starter: '', test: 'return sheet(".f {\\n  width: 240px;\\n  height: 320px;\\n  object-fit: cover;\\n  border-radius: 120px 120px 0 0;\\n  outline: 2px solid #b45309;\\n  outline-offset: 8px;\\n  margin: 12px;\\n}");', solution: `.f {
  width: 240px;
  height: 320px;
  object-fit: cover;
  border-radius: 120px 120px 0 0;
  outline: 2px solid #b45309;
  outline-offset: 8px;
  margin: 12px;
}`, hint: { en: 'Properties you need: `width`, `height`, `object-fit`, `border-radius`, `outline`, `outline-offset`, `margin`', hi: 'Ye properties lagengi: `width`, `height`, `object-fit`, `border-radius`, `outline`, `outline-offset`, `margin`' } } },
    { h: { en: 'Edges like a biscuit', hi: 'Biscuit jaise kinare' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: \`320px\` wide, \`200px\` high, the picture fills its place without being squeezed, \`10px\` air inside, padding and border count into the width, ground \`#f59e0b\`, mask \`linear-gradient(black, black) content-box no-repeat, radial-gradient(circle 9px, black 97%, transparent) 0 0 / 20px 20px round\``, hi: `Design sheet:

- **\`.f\`**: \`320px\` chauda, \`200px\` ooncha, picture bina dabe apni jagah bhare, andar \`10px\` hawa, padding aur border chaudai mein gine, zameen \`#f59e0b\`, mask \`linear-gradient(black, black) content-box no-repeat, radial-gradient(circle 9px, black 97%, transparent) 0 0 / 20px 20px round\`` }, html: '<img class="f" src="photos/sea.jpg" alt="Sea">', starter: `.f {

}`, test: 'return sheet(".f {\\n  width: 320px;\\n  height: 200px;\\n  object-fit: cover;\\n  padding: 10px;\\n  box-sizing: border-box;\\n  background: #f59e0b;\\n  mask: linear-gradient(black, black) content-box no-repeat, radial-gradient(circle 9px, black 97%, transparent) 0 0 / 20px 20px round;\\n}");', solution: `.f {
  width: 320px;
  height: 200px;
  object-fit: cover;
  padding: 10px;
  box-sizing: border-box;
  background: #f59e0b;
  mask: linear-gradient(black, black) content-box no-repeat, radial-gradient(circle 9px, black 97%, transparent) 0 0 / 20px 20px round;
}`, hint: { en: 'Properties you need: `width`, `height`, `object-fit`, `padding`, `box-sizing`, `background`, `mask`', hi: 'Ye properties lagengi: `width`, `height`, `object-fit`, `padding`, `box-sizing`, `background`, `mask`' } } },
    { h: { en: 'Blob that breathes', hi: 'Saans leta blob' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: \`260px\` wide, \`260px\` high, ground \`url(photos/forest.jpg) center / cover\`, corners \`42% 58% 63% 37% / 45% 44% 56% 55%\`, animation \`a 7s ease-in-out infinite alternate\`
- \`@keyframes a\`: \`to\` corners \`60% 40% 35% 65% / 58% 62% 38% 42%\``, hi: `Design sheet:

- **\`.f\`**: \`260px\` chauda, \`260px\` ooncha, zameen \`url(photos/forest.jpg) center / cover\`, kone \`42% 58% 63% 37% / 45% 44% 56% 55%\`, animation \`a 7s ease-in-out infinite alternate\`
- \`@keyframes a\`: \`to\` kone \`60% 40% 35% 65% / 58% 62% 38% 42%\`` }, html: `<div class="f">
</div>`, starter: '', test: 'return sheet(".f {\\n  width: 260px;\\n  height: 260px;\\n  background: url(photos/forest.jpg) center / cover;\\n  border-radius: 42% 58% 63% 37% / 45% 44% 56% 55%;\\n  animation: a 7s ease-in-out infinite alternate;\\n}\\n@keyframes a {\\n  to {\\n    border-radius: 60% 40% 35% 65% / 58% 62% 38% 42%;\\n  }\\n}");', solution: `.f {
  width: 260px;
  height: 260px;
  background: url(photos/forest.jpg) center / cover;
  border-radius: 42% 58% 63% 37% / 45% 44% 56% 55%;
  animation: a 7s ease-in-out infinite alternate;
}
@keyframes a {
  to {
    border-radius: 60% 40% 35% 65% / 58% 62% 38% 42%;
  }
}`, hint: { en: 'Properties you need: `width`, `height`, `background`, `border-radius`, `animation`', hi: 'Ye properties lagengi: `width`, `height`, `background`, `border-radius`, `animation`' } } },
    { h: { en: 'Curtain in five strips', hi: 'Paanch patti ka parda' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: a grid, five equal columns, \`320px\` wide, \`210px\` high, ground \`url(photos/hills.jpg) center / cover\`
- **\`.f i\`**: ground \`#1c2536\`, the nail for turning at \`top\`, \`scale\` changes in \`0.6s\`
- **\`.f i:nth-child(2)\`**: \`transition-delay: 0.08s\`
- **\`.f i:nth-child(3)\`**: \`transition-delay: 0.16s\`
- **\`.f i:nth-child(4)\`**: \`transition-delay: 0.24s\`
- **\`.f i:nth-child(5)\`**: \`transition-delay: 0.32s\`
- **\`.f:hover i\`**: size times \`1 0\``, hi: `Design sheet:

- **\`.f\`**: ek grid, paanch barabar column, \`320px\` chauda, \`210px\` ooncha, zameen \`url(photos/hills.jpg) center / cover\`
- **\`.f i\`**: zameen \`#1c2536\`, ghoomne ki keel \`top\` par, \`scale\` \`0.6s\` mein badle
- **\`.f i:nth-child(2)\`**: \`transition-delay: 0.08s\`
- **\`.f i:nth-child(3)\`**: \`transition-delay: 0.16s\`
- **\`.f i:nth-child(4)\`**: \`transition-delay: 0.24s\`
- **\`.f i:nth-child(5)\`**: \`transition-delay: 0.32s\`
- **\`.f:hover i\`**: size \`1 0\` guna` }, html: `<div class="f">
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
</div>`, starter: '', test: 'return sheet(".f {\\n  display: grid;\\n  grid-template-columns: repeat(5, 1fr);\\n  width: 320px;\\n  height: 210px;\\n  background: url(photos/hills.jpg) center / cover;\\n}\\n.f i {\\n  background: #1c2536;\\n  transform-origin: top;\\n  transition: scale 0.6s;\\n}\\n.f i:nth-child(2) {\\n  transition-delay: 0.08s;\\n}\\n.f i:nth-child(3) {\\n  transition-delay: 0.16s;\\n}\\n.f i:nth-child(4) {\\n  transition-delay: 0.24s;\\n}\\n.f i:nth-child(5) {\\n  transition-delay: 0.32s;\\n}\\n.f:hover i {\\n  scale: 1 0;\\n}");', solution: `.f {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  width: 320px;
  height: 210px;
  background: url(photos/hills.jpg) center / cover;
}
.f i {
  background: #1c2536;
  transform-origin: top;
  transition: scale 0.6s;
}
.f i:nth-child(2) {
  transition-delay: 0.08s;
}
.f i:nth-child(3) {
  transition-delay: 0.16s;
}
.f i:nth-child(4) {
  transition-delay: 0.24s;
}
.f i:nth-child(5) {
  transition-delay: 0.32s;
}
.f:hover i {
  scale: 1 0;
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `width`, `height`, `background`, `transform-origin`, `transition`, `transition-delay`, `scale`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `width`, `height`, `background`, `transform-origin`, `transition`, `transition-delay`, `scale`' } } },
    { h: { en: 'Three photos like cards in a hand', hi: 'Haath ke patton jaisi teen photo' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`.f\`**: a grid, everything in the middle of its cell, both ways, \`320px\` wide, \`260px\` high
- **\`.f img\`**: its place in the grid \`1 / 1\`, \`150px\` wide, \`200px\` high, the picture fills its place without being squeezed, border \`6px solid white\`, corners \`14px\`, shadow \`0 10px 26px rgb(0 0 0 / 25%)\`, the nail for turning at \`50% 120%\`, \`rotate\` changes in \`0.4s\`
- **\`.f img:nth-child(1)\`**: turned by \`-6deg\`
- **\`.f img:nth-child(3)\`**: turned by \`6deg\`
- **\`.f:hover img:nth-child(1)\`**: turned by \`-18deg\`
- **\`.f:hover img:nth-child(3)\`**: turned by \`18deg\``, hi: `Design sheet:

- **\`.f\`**: ek grid, sab apne cell ke beech, dono taraf se, \`320px\` chauda, \`260px\` ooncha
- **\`.f img\`**: grid mein jagah \`1 / 1\`, \`150px\` chauda, \`200px\` ooncha, picture bina dabe apni jagah bhare, border \`6px solid white\`, kone \`14px\`, shadow \`0 10px 26px rgb(0 0 0 / 25%)\`, ghoomne ki keel \`50% 120%\` par, \`rotate\` \`0.4s\` mein badle
- **\`.f img:nth-child(1)\`**: \`-6deg\` ghooma
- **\`.f img:nth-child(3)\`**: \`6deg\` ghooma
- **\`.f:hover img:nth-child(1)\`**: \`-18deg\` ghooma
- **\`.f:hover img:nth-child(3)\`**: \`18deg\` ghooma` }, html: `<div class="f">
  <img src="photos/cup.jpg" alt="Cup">
  <img src="photos/cookbook.jpg" alt="Book">
  <img src="photos/strawberry.jpg" alt="Strawberries">
</div>`, starter: `.f {

}
.f img {

}
.f img:nth-child(1) {

}
.f img:nth-child(3) {

}
.f:hover img:nth-child(1) {

}
.f:hover img:nth-child(3) {

}`, test: 'return sheet(".f {\\n  display: grid;\\n  place-items: center;\\n  width: 320px;\\n  height: 260px;\\n}\\n.f img {\\n  grid-area: 1 / 1;\\n  width: 150px;\\n  height: 200px;\\n  object-fit: cover;\\n  border: 6px solid white;\\n  border-radius: 14px;\\n  box-shadow: 0 10px 26px rgb(0 0 0 / 25%);\\n  transform-origin: 50% 120%;\\n  transition: rotate 0.4s;\\n}\\n.f img:nth-child(1) {\\n  rotate: -6deg;\\n}\\n.f img:nth-child(3) {\\n  rotate: 6deg;\\n}\\n.f:hover img:nth-child(1) {\\n  rotate: -18deg;\\n}\\n.f:hover img:nth-child(3) {\\n  rotate: 18deg;\\n}");', solution: `.f {
  display: grid;
  place-items: center;
  width: 320px;
  height: 260px;
}
.f img {
  grid-area: 1 / 1;
  width: 150px;
  height: 200px;
  object-fit: cover;
  border: 6px solid white;
  border-radius: 14px;
  box-shadow: 0 10px 26px rgb(0 0 0 / 25%);
  transform-origin: 50% 120%;
  transition: rotate 0.4s;
}
.f img:nth-child(1) {
  rotate: -6deg;
}
.f img:nth-child(3) {
  rotate: 6deg;
}
.f:hover img:nth-child(1) {
  rotate: -18deg;
}
.f:hover img:nth-child(3) {
  rotate: 18deg;
}`, hint: { en: 'Properties you need: `display`, `place-items`, `width`, `height`, `grid-area`, `object-fit`, `border`, `border-radius`, `box-shadow`, `transform-origin`, `transition`, `rotate`', hi: 'Ye properties lagengi: `display`, `place-items`, `width`, `height`, `grid-area`, `object-fit`, `border`, `border-radius`, `box-shadow`, `transform-origin`, `transition`, `rotate`' } } },
  ],
};
