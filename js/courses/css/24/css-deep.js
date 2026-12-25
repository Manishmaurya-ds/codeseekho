export default {
  id: 'css-deep',
  title: { en: 'Three dimensions', hi: 'Teen dimension' },
  blocks: [
    { en: 'The stage has `perspective`, the thing has `transform-style: preserve-3d`, the faces are turned first and then pushed out.', hi: 'Stage par `perspective`, cheez par `transform-style: preserve-3d`, chehre pehle ghumao phir bahar dhakelo.' },
    { h: { en: 'Cube of glass', hi: 'Kaanch ka cube' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: a grid, everything in the middle of its cell, both ways, \`260px\` high, the eye \`700px\` away, ground \`#0f172a\`
- **\`.c\`**: the reference for what lies on it, \`110px\` wide, \`110px\` high, its children keep their own depth (3D), animation \`t 10s linear infinite\`
- **\`.c i\`**: lies freely on its parent, covers everything from edge to edge, border \`2px solid #67e8f9\`, ground \`rgb(103 232 249 / 18%)\`, transform \`translateZ(55px)\`
- **\`.c i:nth-child(2)\`**: transform \`rotateY(90deg) translateZ(55px)\`
- **\`.c i:nth-child(3)\`**: transform \`rotateY(180deg) translateZ(55px)\`
- **\`.c i:nth-child(4)\`**: transform \`rotateY(-90deg) translateZ(55px)\`
- **\`.c i:nth-child(5)\`**: transform \`rotateX(90deg) translateZ(55px)\`
- **\`.c i:nth-child(6)\`**: transform \`rotateX(-90deg) translateZ(55px)\`
- \`@keyframes t\`: \`to\` transform \`rotateX(360deg) rotateY(720deg)\``, hi: `Design sheet:

- **\`.s\`**: ek grid, sab apne cell ke beech, dono taraf se, \`260px\` ooncha, aankh \`700px\` door, zameen \`#0f172a\`
- **\`.c\`**: uske upar wali cheezon ka sandarbh, \`110px\` chauda, \`110px\` ooncha, bachche apni gehraai rakhen (3D), animation \`t 10s linear infinite\`
- **\`.c i\`**: parent par aazaad, kinare se kinare tak sab dhake, border \`2px solid #67e8f9\`, zameen \`rgb(103 232 249 / 18%)\`, transform \`translateZ(55px)\`
- **\`.c i:nth-child(2)\`**: transform \`rotateY(90deg) translateZ(55px)\`
- **\`.c i:nth-child(3)\`**: transform \`rotateY(180deg) translateZ(55px)\`
- **\`.c i:nth-child(4)\`**: transform \`rotateY(-90deg) translateZ(55px)\`
- **\`.c i:nth-child(5)\`**: transform \`rotateX(90deg) translateZ(55px)\`
- **\`.c i:nth-child(6)\`**: transform \`rotateX(-90deg) translateZ(55px)\`
- \`@keyframes t\`: \`to\` transform \`rotateX(360deg) rotateY(720deg)\`` }, html: `<div class="s">
  <div class="c">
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
    <i>
    </i>
  </div>
</div>`, starter: `.s {

}
.c {

}
.c i {

}
.c i:nth-child(2) {

}
.c i:nth-child(3) {

}
.c i:nth-child(4) {

}
.c i:nth-child(5) {

}
.c i:nth-child(6) {

}
@keyframes t {
  to {

  }
}`, test: 'return sheet(".s {\\n  display: grid;\\n  place-items: center;\\n  height: 260px;\\n  perspective: 700px;\\n  background: #0f172a;\\n}\\n.c {\\n  position: relative;\\n  width: 110px;\\n  height: 110px;\\n  transform-style: preserve-3d;\\n  animation: t 10s linear infinite;\\n}\\n.c i {\\n  position: absolute;\\n  inset: 0;\\n  border: 2px solid #67e8f9;\\n  background: rgb(103 232 249 / 18%);\\n  transform: translateZ(55px);\\n}\\n.c i:nth-child(2) {\\n  transform: rotateY(90deg) translateZ(55px);\\n}\\n.c i:nth-child(3) {\\n  transform: rotateY(180deg) translateZ(55px);\\n}\\n.c i:nth-child(4) {\\n  transform: rotateY(-90deg) translateZ(55px);\\n}\\n.c i:nth-child(5) {\\n  transform: rotateX(90deg) translateZ(55px);\\n}\\n.c i:nth-child(6) {\\n  transform: rotateX(-90deg) translateZ(55px);\\n}\\n@keyframes t {\\n  to {\\n    transform: rotateX(360deg) rotateY(720deg);\\n  }\\n}");', solution: `.s {
  display: grid;
  place-items: center;
  height: 260px;
  perspective: 700px;
  background: #0f172a;
}
.c {
  position: relative;
  width: 110px;
  height: 110px;
  transform-style: preserve-3d;
  animation: t 10s linear infinite;
}
.c i {
  position: absolute;
  inset: 0;
  border: 2px solid #67e8f9;
  background: rgb(103 232 249 / 18%);
  transform: translateZ(55px);
}
.c i:nth-child(2) {
  transform: rotateY(90deg) translateZ(55px);
}
.c i:nth-child(3) {
  transform: rotateY(180deg) translateZ(55px);
}
.c i:nth-child(4) {
  transform: rotateY(-90deg) translateZ(55px);
}
.c i:nth-child(5) {
  transform: rotateX(90deg) translateZ(55px);
}
.c i:nth-child(6) {
  transform: rotateX(-90deg) translateZ(55px);
}
@keyframes t {
  to {
    transform: rotateX(360deg) rotateY(720deg);
  }
}`, hint: { en: 'Properties you need: `display`, `place-items`, `height`, `perspective`, `background`, `position`, `width`, `transform-style`, `animation`, `inset`, `border`, `transform`', hi: 'Ye properties lagengi: `display`, `place-items`, `height`, `perspective`, `background`, `position`, `width`, `transform-style`, `animation`, `inset`, `border`, `transform`' } } },
    { h: { en: 'Dice that shows a five', hi: 'Paanch dikhata paasa' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: the eye \`600px\` away, \`50px\` air inside
- **\`.c\`**: \`110px\` wide, \`110px\` high, corners \`20px\`, ground \`radial-gradient(circle at 25% 25%, #111827 0 9px, transparent 10px), radial-gradient(circle at 75% 25%, #111827 0 9px, transparent 10px), radial-gradient(circle at 50% 50%, #111827 0 9px, transparent 10px), radial-gradient(circle at 25% 75%, #111827 0 9px, transparent 10px), radial-gradient(circle at 75% 75%, #111827 0 9px, transparent 10px), linear-gradient(145deg, #ffffff, #d6d9e0)\`, shadow \`16px 22px 30px rgb(0 0 0 / 30%)\`, transform \`rotateX(28deg) rotateY(-32deg)\``, hi: `Design sheet:

- **\`.s\`**: aankh \`600px\` door, andar \`50px\` hawa
- **\`.c\`**: \`110px\` chauda, \`110px\` ooncha, kone \`20px\`, zameen \`radial-gradient(circle at 25% 25%, #111827 0 9px, transparent 10px), radial-gradient(circle at 75% 25%, #111827 0 9px, transparent 10px), radial-gradient(circle at 50% 50%, #111827 0 9px, transparent 10px), radial-gradient(circle at 25% 75%, #111827 0 9px, transparent 10px), radial-gradient(circle at 75% 75%, #111827 0 9px, transparent 10px), linear-gradient(145deg, #ffffff, #d6d9e0)\`, shadow \`16px 22px 30px rgb(0 0 0 / 30%)\`, transform \`rotateX(28deg) rotateY(-32deg)\`` }, html: `<div class="s">
  <div class="c">
  </div>
</div>`, starter: '', test: 'return sheet(".s {\\n  perspective: 600px;\\n  padding: 50px;\\n}\\n.c {\\n  width: 110px;\\n  height: 110px;\\n  border-radius: 20px;\\n  background: radial-gradient(circle at 25% 25%, #111827 0 9px, transparent 10px), radial-gradient(circle at 75% 25%, #111827 0 9px, transparent 10px), radial-gradient(circle at 50% 50%, #111827 0 9px, transparent 10px), radial-gradient(circle at 25% 75%, #111827 0 9px, transparent 10px), radial-gradient(circle at 75% 75%, #111827 0 9px, transparent 10px), linear-gradient(145deg, #ffffff, #d6d9e0);\\n  box-shadow: 16px 22px 30px rgb(0 0 0 / 30%);\\n  transform: rotateX(28deg) rotateY(-32deg);\\n}");', solution: `.s {
  perspective: 600px;
  padding: 50px;
}
.c {
  width: 110px;
  height: 110px;
  border-radius: 20px;
  background: radial-gradient(circle at 25% 25%, #111827 0 9px, transparent 10px), radial-gradient(circle at 75% 25%, #111827 0 9px, transparent 10px), radial-gradient(circle at 50% 50%, #111827 0 9px, transparent 10px), radial-gradient(circle at 25% 75%, #111827 0 9px, transparent 10px), radial-gradient(circle at 75% 75%, #111827 0 9px, transparent 10px), linear-gradient(145deg, #ffffff, #d6d9e0);
  box-shadow: 16px 22px 30px rgb(0 0 0 / 30%);
  transform: rotateX(28deg) rotateY(-32deg);
}`, hint: { en: 'Properties you need: `perspective`, `padding`, `width`, `height`, `border-radius`, `background`, `box-shadow`, `transform`', hi: 'Ye properties lagengi: `perspective`, `padding`, `width`, `height`, `border-radius`, `background`, `box-shadow`, `transform`' } } },
    { h: { en: 'Book that opens', hi: 'Khulti kitaab' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: \`30px 30px 30px 90px\` air inside, the eye \`1000px\` away
- **\`.b\`**: the reference for what lies on it, \`170px\` wide, \`230px\` high, ground \`#fffbeb\`, shadow \`0 14px 30px rgb(0 0 0 / 25%)\`
- **\`.b p\`**: no margin, \`60px 20px\` air inside, font \`19px/1.5 Georgia, serif\`
- **\`.b i\`**: lies freely on its parent, covers everything from edge to edge, a grid, everything in the middle of its cell, both ways, corners \`0 8px 8px 0\`, ground \`linear-gradient(90deg, #5f1d10 8px, #8c2f1a 8px)\`, letters \`#ffe3c2\`, font \`600 24px Georgia, serif\`, the nail for turning at \`left\`, \`rotate\` changes in \`0.9s\`
- **\`.s:hover i\`**: turned by \`y -120deg\``, hi: `Design sheet:

- **\`.s\`**: andar \`30px 30px 30px 90px\` hawa, aankh \`1000px\` door
- **\`.b\`**: uske upar wali cheezon ka sandarbh, \`170px\` chauda, \`230px\` ooncha, zameen \`#fffbeb\`, shadow \`0 14px 30px rgb(0 0 0 / 25%)\`
- **\`.b p\`**: bina margin, andar \`60px 20px\` hawa, font \`19px/1.5 Georgia, serif\`
- **\`.b i\`**: parent par aazaad, kinare se kinare tak sab dhake, ek grid, sab apne cell ke beech, dono taraf se, kone \`0 8px 8px 0\`, zameen \`linear-gradient(90deg, #5f1d10 8px, #8c2f1a 8px)\`, akshar \`#ffe3c2\`, font \`600 24px Georgia, serif\`, ghoomne ki keel \`left\` par, \`rotate\` \`0.9s\` mein badle
- **\`.s:hover i\`**: \`y -120deg\` ghooma` }, html: `<div class="s">
  <div class="b">
    <p>Inside: only rain.</p>
    <i>The lift</i>
  </div>
</div>`, starter: '', test: 'return sheet(".s {\\n  padding: 30px 30px 30px 90px;\\n  perspective: 1000px;\\n}\\n.b {\\n  position: relative;\\n  width: 170px;\\n  height: 230px;\\n  background: #fffbeb;\\n  box-shadow: 0 14px 30px rgb(0 0 0 / 25%);\\n}\\n.b p {\\n  margin: 0;\\n  padding: 60px 20px;\\n  font: 19px/1.5 Georgia, serif;\\n}\\n.b i {\\n  position: absolute;\\n  inset: 0;\\n  display: grid;\\n  place-items: center;\\n  border-radius: 0 8px 8px 0;\\n  background: linear-gradient(90deg, #5f1d10 8px, #8c2f1a 8px);\\n  color: #ffe3c2;\\n  font: 600 24px Georgia, serif;\\n  transform-origin: left;\\n  transition: rotate 0.9s;\\n}\\n.s:hover i {\\n  rotate: y -120deg;\\n}");', solution: `.s {
  padding: 30px 30px 30px 90px;
  perspective: 1000px;
}
.b {
  position: relative;
  width: 170px;
  height: 230px;
  background: #fffbeb;
  box-shadow: 0 14px 30px rgb(0 0 0 / 25%);
}
.b p {
  margin: 0;
  padding: 60px 20px;
  font: 19px/1.5 Georgia, serif;
}
.b i {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: 0 8px 8px 0;
  background: linear-gradient(90deg, #5f1d10 8px, #8c2f1a 8px);
  color: #ffe3c2;
  font: 600 24px Georgia, serif;
  transform-origin: left;
  transition: rotate 0.9s;
}
.s:hover i {
  rotate: y -120deg;
}`, hint: { en: 'Properties you need: `padding`, `perspective`, `position`, `width`, `height`, `background`, `box-shadow`, `margin`, `font`, `inset`, `display`, `place-items`, `border-radius`, `color`, `transform-origin`, `transition`, `rotate`', hi: 'Ye properties lagengi: `padding`, `perspective`, `position`, `width`, `height`, `background`, `box-shadow`, `margin`, `font`, `inset`, `display`, `place-items`, `border-radius`, `color`, `transform-origin`, `transition`, `rotate`' } } },
    { h: { en: 'Photo ring', hi: 'Photo ka ghera' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: a grid, everything in the middle of its cell, both ways, \`240px\` high, what sticks out is cut off, the eye \`800px\` away
- **\`.c\`**: the reference for what lies on it, \`130px\` wide, \`90px\` high, its children keep their own depth (3D), animation \`t 16s linear infinite\`
- **\`.c img\`**: lies freely on its parent, covers everything from edge to edge, \`130px\` wide, \`90px\` high, the picture fills its place without being squeezed, corners \`10px\`, transform \`translateZ(120px)\`
- **\`.c img:nth-child(2)\`**: transform \`rotateY(72deg) translateZ(120px)\`
- **\`.c img:nth-child(3)\`**: transform \`rotateY(144deg) translateZ(120px)\`
- **\`.c img:nth-child(4)\`**: transform \`rotateY(216deg) translateZ(120px)\`
- **\`.c img:nth-child(5)\`**: transform \`rotateY(288deg) translateZ(120px)\`
- \`@keyframes t\`: \`to\` transform \`rotateY(1turn)\``, hi: `Design sheet:

- **\`.s\`**: ek grid, sab apne cell ke beech, dono taraf se, \`240px\` ooncha, jo bahar nikle wo kata, aankh \`800px\` door
- **\`.c\`**: uske upar wali cheezon ka sandarbh, \`130px\` chauda, \`90px\` ooncha, bachche apni gehraai rakhen (3D), animation \`t 16s linear infinite\`
- **\`.c img\`**: parent par aazaad, kinare se kinare tak sab dhake, \`130px\` chauda, \`90px\` ooncha, picture bina dabe apni jagah bhare, kone \`10px\`, transform \`translateZ(120px)\`
- **\`.c img:nth-child(2)\`**: transform \`rotateY(72deg) translateZ(120px)\`
- **\`.c img:nth-child(3)\`**: transform \`rotateY(144deg) translateZ(120px)\`
- **\`.c img:nth-child(4)\`**: transform \`rotateY(216deg) translateZ(120px)\`
- **\`.c img:nth-child(5)\`**: transform \`rotateY(288deg) translateZ(120px)\`
- \`@keyframes t\`: \`to\` transform \`rotateY(1turn)\`` }, html: `<div class="s">
  <div class="c">
    <img src="photos/sea.jpg" alt="Sea">
    <img src="photos/hills.jpg" alt="Hills">
    <img src="photos/city.jpg" alt="City">
    <img src="photos/forest.jpg" alt="Forest">
    <img src="photos/moon.jpg" alt="Moon">
  </div>
</div>`, starter: `.s {

}
.c {

}
.c img {

}
.c img:nth-child(2) {

}
.c img:nth-child(3) {

}
.c img:nth-child(4) {

}
.c img:nth-child(5) {

}
@keyframes t {
  to {

  }
}`, test: 'return sheet(".s {\\n  display: grid;\\n  place-items: center;\\n  height: 240px;\\n  overflow: hidden;\\n  perspective: 800px;\\n}\\n.c {\\n  position: relative;\\n  width: 130px;\\n  height: 90px;\\n  transform-style: preserve-3d;\\n  animation: t 16s linear infinite;\\n}\\n.c img {\\n  position: absolute;\\n  inset: 0;\\n  width: 130px;\\n  height: 90px;\\n  object-fit: cover;\\n  border-radius: 10px;\\n  transform: translateZ(120px);\\n}\\n.c img:nth-child(2) {\\n  transform: rotateY(72deg) translateZ(120px);\\n}\\n.c img:nth-child(3) {\\n  transform: rotateY(144deg) translateZ(120px);\\n}\\n.c img:nth-child(4) {\\n  transform: rotateY(216deg) translateZ(120px);\\n}\\n.c img:nth-child(5) {\\n  transform: rotateY(288deg) translateZ(120px);\\n}\\n@keyframes t {\\n  to {\\n    transform: rotateY(1turn);\\n  }\\n}");', solution: `.s {
  display: grid;
  place-items: center;
  height: 240px;
  overflow: hidden;
  perspective: 800px;
}
.c {
  position: relative;
  width: 130px;
  height: 90px;
  transform-style: preserve-3d;
  animation: t 16s linear infinite;
}
.c img {
  position: absolute;
  inset: 0;
  width: 130px;
  height: 90px;
  object-fit: cover;
  border-radius: 10px;
  transform: translateZ(120px);
}
.c img:nth-child(2) {
  transform: rotateY(72deg) translateZ(120px);
}
.c img:nth-child(3) {
  transform: rotateY(144deg) translateZ(120px);
}
.c img:nth-child(4) {
  transform: rotateY(216deg) translateZ(120px);
}
.c img:nth-child(5) {
  transform: rotateY(288deg) translateZ(120px);
}
@keyframes t {
  to {
    transform: rotateY(1turn);
  }
}`, hint: { en: 'Properties you need: `display`, `place-items`, `height`, `overflow`, `perspective`, `position`, `width`, `transform-style`, `animation`, `inset`, `object-fit`, `border-radius`, `transform`', hi: 'Ye properties lagengi: `display`, `place-items`, `height`, `overflow`, `perspective`, `position`, `width`, `transform-style`, `animation`, `inset`, `object-fit`, `border-radius`, `transform`' } } },
    { h: { en: 'Card that leans to you', hi: 'Tumhari taraf jhukta card' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: the eye \`700px\` away, \`30px\` air inside
- **\`.c\`**: a grid, everything in the middle of its cell, both ways, \`240px\` wide, \`150px\` high, corners \`22px\`, ground \`linear-gradient(135deg, #f0abfc, #818cf8)\`, letters \`white\`, font \`800 26px system-ui\`, shadow \`0 20px 40px rgb(99 102 241 / 40%)\`, \`transform\` changes in \`0.4s\`, \`box-shadow\` changes in \`0.4s\`
- **\`.c:hover\`**: transform \`rotateX(14deg) rotateY(-16deg) translateZ(20px)\`, shadow \`20px 34px 50px rgb(99 102 241 / 45%)\``, hi: `Design sheet:

- **\`.s\`**: aankh \`700px\` door, andar \`30px\` hawa
- **\`.c\`**: ek grid, sab apne cell ke beech, dono taraf se, \`240px\` chauda, \`150px\` ooncha, kone \`22px\`, zameen \`linear-gradient(135deg, #f0abfc, #818cf8)\`, akshar \`white\`, font \`800 26px system-ui\`, shadow \`0 20px 40px rgb(99 102 241 / 40%)\`, \`transform\` \`0.4s\` mein badle, \`box-shadow\` \`0.4s\` mein badle
- **\`.c:hover\`**: transform \`rotateX(14deg) rotateY(-16deg) translateZ(20px)\`, shadow \`20px 34px 50px rgb(99 102 241 / 45%)\`` }, html: `<div class="s">
  <article class="c">Lean in</article>
</div>`, starter: '', test: 'return sheet(".s {\\n  perspective: 700px;\\n  padding: 30px;\\n}\\n.c {\\n  display: grid;\\n  place-items: center;\\n  width: 240px;\\n  height: 150px;\\n  border-radius: 22px;\\n  background: linear-gradient(135deg, #f0abfc, #818cf8);\\n  color: white;\\n  font: 800 26px system-ui;\\n  box-shadow: 0 20px 40px rgb(99 102 241 / 40%);\\n  transition: transform 0.4s, box-shadow 0.4s;\\n}\\n.c:hover {\\n  transform: rotateX(14deg) rotateY(-16deg) translateZ(20px);\\n  box-shadow: 20px 34px 50px rgb(99 102 241 / 45%);\\n}");', solution: `.s {
  perspective: 700px;
  padding: 30px;
}
.c {
  display: grid;
  place-items: center;
  width: 240px;
  height: 150px;
  border-radius: 22px;
  background: linear-gradient(135deg, #f0abfc, #818cf8);
  color: white;
  font: 800 26px system-ui;
  box-shadow: 0 20px 40px rgb(99 102 241 / 40%);
  transition: transform 0.4s, box-shadow 0.4s;
}
.c:hover {
  transform: rotateX(14deg) rotateY(-16deg) translateZ(20px);
  box-shadow: 20px 34px 50px rgb(99 102 241 / 45%);
}`, hint: { en: 'Properties you need: `perspective`, `padding`, `display`, `place-items`, `width`, `height`, `border-radius`, `background`, `color`, `font`, `box-shadow`, `transition`, `transform`', hi: 'Ye properties lagengi: `perspective`, `padding`, `display`, `place-items`, `width`, `height`, `border-radius`, `background`, `color`, `font`, `box-shadow`, `transition`, `transform`' } } },
    { h: { en: 'Letters with depth', hi: 'Gehre akshar' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: \`20px 40px\` air inside, the eye \`500px\` away
- **\`.c\`**: \`fit-content\` wide, no margin, letters \`#f8fafc\`, font \`900 78px/1 system-ui\`, transform \`rotateX(20deg) rotateY(-24deg)\`, shadow of the letters \`1px 1px 0 #64748b, 2px 2px 0 #64748b, 3px 3px 0 #64748b, 4px 4px 0 #64748b, 5px 5px 0 #64748b, 6px 6px 0 #64748b, 7px 7px 0 #64748b, 8px 8px 0 #64748b, 18px 22px 18px rgb(0 0 0 / 35%)\``, hi: `Design sheet:

- **\`.s\`**: andar \`20px 40px\` hawa, aankh \`500px\` door
- **\`.c\`**: \`fit-content\` chauda, bina margin, akshar \`#f8fafc\`, font \`900 78px/1 system-ui\`, transform \`rotateX(20deg) rotateY(-24deg)\`, aksharon ki shadow \`1px 1px 0 #64748b, 2px 2px 0 #64748b, 3px 3px 0 #64748b, 4px 4px 0 #64748b, 5px 5px 0 #64748b, 6px 6px 0 #64748b, 7px 7px 0 #64748b, 8px 8px 0 #64748b, 18px 22px 18px rgb(0 0 0 / 35%)\`` }, html: `<div class="s">
  <h1 class="c">DEEP</h1>
</div>`, starter: '', test: 'return sheet(".s {\\n  padding: 20px 40px;\\n  perspective: 500px;\\n}\\n.c {\\n  width: fit-content;\\n  margin: 0;\\n  color: #f8fafc;\\n  font: 900 78px/1 system-ui;\\n  transform: rotateX(20deg) rotateY(-24deg);\\n  text-shadow: 1px 1px 0 #64748b, 2px 2px 0 #64748b, 3px 3px 0 #64748b, 4px 4px 0 #64748b, 5px 5px 0 #64748b, 6px 6px 0 #64748b, 7px 7px 0 #64748b, 8px 8px 0 #64748b, 18px 22px 18px rgb(0 0 0 / 35%);\\n}");', solution: `.s {
  padding: 20px 40px;
  perspective: 500px;
}
.c {
  width: fit-content;
  margin: 0;
  color: #f8fafc;
  font: 900 78px/1 system-ui;
  transform: rotateX(20deg) rotateY(-24deg);
  text-shadow: 1px 1px 0 #64748b, 2px 2px 0 #64748b, 3px 3px 0 #64748b, 4px 4px 0 #64748b, 5px 5px 0 #64748b, 6px 6px 0 #64748b, 7px 7px 0 #64748b, 8px 8px 0 #64748b, 18px 22px 18px rgb(0 0 0 / 35%);
}`, hint: { en: 'Properties you need: `padding`, `perspective`, `width`, `margin`, `color`, `font`, `transform`, `text-shadow`', hi: 'Ye properties lagengi: `padding`, `perspective`, `width`, `margin`, `color`, `font`, `transform`, `text-shadow`' } } },
    { h: { en: 'Floor that runs to the sky', hi: 'Aasman tak jaati zameen' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: what sticks out is cut off, \`240px\` high, the eye \`200px\` away, ground \`linear-gradient(#1b0b3b 30%, #ff5fa2 60%)\`
- **\`.c\`**: \`400px\` high, outer distance \`90px -120% 0\`, ground \`linear-gradient(#35e0ff 3px, transparent 3px) 0 0 / 60px 60px, linear-gradient(90deg, #35e0ff 3px, transparent 3px) 0 0 / 60px 60px, #1b0b3b\`, transform \`rotateX(70deg)\`, the nail for turning at \`top\`, animation \`m 1.2s linear infinite\`
- \`@keyframes m\`: \`to\` the pattern starts at \`0 60px, 0 0, 0 0\``, hi: `Design sheet:

- **\`.s\`**: jo bahar nikle wo kata, \`240px\` ooncha, aankh \`200px\` door, zameen \`linear-gradient(#1b0b3b 30%, #ff5fa2 60%)\`
- **\`.c\`**: \`400px\` ooncha, bahar \`90px -120% 0\` doori, zameen \`linear-gradient(#35e0ff 3px, transparent 3px) 0 0 / 60px 60px, linear-gradient(90deg, #35e0ff 3px, transparent 3px) 0 0 / 60px 60px, #1b0b3b\`, transform \`rotateX(70deg)\`, ghoomne ki keel \`top\` par, animation \`m 1.2s linear infinite\`
- \`@keyframes m\`: \`to\` pattern \`0 60px, 0 0, 0 0\` se shuru` }, html: `<div class="s">
  <div class="c">
  </div>
</div>`, starter: `.s {

}
.c {

}
@keyframes m {
  to {

  }
}`, test: 'return sheet(".s {\\n  overflow: hidden;\\n  height: 240px;\\n  perspective: 200px;\\n  background: linear-gradient(#1b0b3b 30%, #ff5fa2 60%);\\n}\\n.c {\\n  height: 400px;\\n  margin: 90px -120% 0;\\n  background: linear-gradient(#35e0ff 3px, transparent 3px) 0 0 / 60px 60px, linear-gradient(90deg, #35e0ff 3px, transparent 3px) 0 0 / 60px 60px, #1b0b3b;\\n  transform: rotateX(70deg);\\n  transform-origin: top;\\n  animation: m 1.2s linear infinite;\\n}\\n@keyframes m {\\n  to {\\n    background-position: 0 60px, 0 0, 0 0;\\n  }\\n}");', solution: `.s {
  overflow: hidden;
  height: 240px;
  perspective: 200px;
  background: linear-gradient(#1b0b3b 30%, #ff5fa2 60%);
}
.c {
  height: 400px;
  margin: 90px -120% 0;
  background: linear-gradient(#35e0ff 3px, transparent 3px) 0 0 / 60px 60px, linear-gradient(90deg, #35e0ff 3px, transparent 3px) 0 0 / 60px 60px, #1b0b3b;
  transform: rotateX(70deg);
  transform-origin: top;
  animation: m 1.2s linear infinite;
}
@keyframes m {
  to {
    background-position: 0 60px, 0 0, 0 0;
  }
}`, hint: { en: 'Properties you need: `overflow`, `height`, `perspective`, `background`, `margin`, `transform`, `transform-origin`, `animation`, `background-position`', hi: 'Ye properties lagengi: `overflow`, `height`, `perspective`, `background`, `margin`, `transform`, `transform-origin`, `animation`, `background-position`' } } },
    { h: { en: 'Three layers of a sandwich', hi: 'Sandwich ki teen layers' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: the reference for what lies on it, \`180px\` wide, \`180px\` high, outer distance \`60px 40px 70px\`, transform \`rotateX(55deg) rotateZ(45deg)\`, its children keep their own depth (3D)
- **\`.s i\`**: lies freely on its parent, covers everything from edge to edge, corners \`20px\`, ground \`#2563eb\`, shadow \`0 0 0 2px white\`, \`transform\` changes in \`0.4s\`
- **\`.s i:nth-child(2)\`**: ground \`#38bdf8\`, transform \`translateZ(35px)\`
- **\`.s i:nth-child(3)\`**: ground \`#bae6fd\`, transform \`translateZ(70px)\`
- **\`.s:hover i:nth-child(2)\`**: transform \`translateZ(60px)\`
- **\`.s:hover i:nth-child(3)\`**: transform \`translateZ(120px)\``, hi: `Design sheet:

- **\`.s\`**: uske upar wali cheezon ka sandarbh, \`180px\` chauda, \`180px\` ooncha, bahar \`60px 40px 70px\` doori, transform \`rotateX(55deg) rotateZ(45deg)\`, bachche apni gehraai rakhen (3D)
- **\`.s i\`**: parent par aazaad, kinare se kinare tak sab dhake, kone \`20px\`, zameen \`#2563eb\`, shadow \`0 0 0 2px white\`, \`transform\` \`0.4s\` mein badle
- **\`.s i:nth-child(2)\`**: zameen \`#38bdf8\`, transform \`translateZ(35px)\`
- **\`.s i:nth-child(3)\`**: zameen \`#bae6fd\`, transform \`translateZ(70px)\`
- **\`.s:hover i:nth-child(2)\`**: transform \`translateZ(60px)\`
- **\`.s:hover i:nth-child(3)\`**: transform \`translateZ(120px)\`` }, html: `<div class="s">
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
</div>`, starter: '', test: 'return sheet(".s {\\n  position: relative;\\n  width: 180px;\\n  height: 180px;\\n  margin: 60px 40px 70px;\\n  transform: rotateX(55deg) rotateZ(45deg);\\n  transform-style: preserve-3d;\\n}\\n.s i {\\n  position: absolute;\\n  inset: 0;\\n  border-radius: 20px;\\n  background: #2563eb;\\n  box-shadow: 0 0 0 2px white;\\n  transition: transform 0.4s;\\n}\\n.s i:nth-child(2) {\\n  background: #38bdf8;\\n  transform: translateZ(35px);\\n}\\n.s i:nth-child(3) {\\n  background: #bae6fd;\\n  transform: translateZ(70px);\\n}\\n.s:hover i:nth-child(2) {\\n  transform: translateZ(60px);\\n}\\n.s:hover i:nth-child(3) {\\n  transform: translateZ(120px);\\n}");', solution: `.s {
  position: relative;
  width: 180px;
  height: 180px;
  margin: 60px 40px 70px;
  transform: rotateX(55deg) rotateZ(45deg);
  transform-style: preserve-3d;
}
.s i {
  position: absolute;
  inset: 0;
  border-radius: 20px;
  background: #2563eb;
  box-shadow: 0 0 0 2px white;
  transition: transform 0.4s;
}
.s i:nth-child(2) {
  background: #38bdf8;
  transform: translateZ(35px);
}
.s i:nth-child(3) {
  background: #bae6fd;
  transform: translateZ(70px);
}
.s:hover i:nth-child(2) {
  transform: translateZ(60px);
}
.s:hover i:nth-child(3) {
  transform: translateZ(120px);
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `margin`, `transform`, `transform-style`, `inset`, `border-radius`, `background`, `box-shadow`, `transition`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `margin`, `transform`, `transform-style`, `inset`, `border-radius`, `background`, `box-shadow`, `transition`' } } },
  ],
};
