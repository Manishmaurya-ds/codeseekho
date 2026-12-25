export default {
  id: 'css-master-badge',
  title: { en: 'Master: One thing on another', hi: 'Master: Ek cheez doosri par' },
  blocks: [
    { en: 'The parent gets `position: relative`, the badge `position: absolute` and its place: `top: 12px; right: 12px`. `inset: 0` covers everything.', hi: 'Parent ko `position: relative`, badge ko `position: absolute` aur jagah: `top: 12px; right: 12px`. `inset: 0` sab dhak deta hai.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  bottom: 19px;
  left: 1px;
  padding: 7px 14px;
  border-radius: 0px;
  background: #0f7ea8;
  color: #ffffff;
  rotate: 25deg;
}`, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/sea.jpg" alt="Calm sea">
  <b>Rowing boat, two hours</b>
</div>` },
    { how: { en: `- **\`.shot\`**: the reference for what lies on it, \`fit-content\` wide
- **\`.shot b\`**: lies freely on its parent, \`19px\` from the bottom, \`1px\` from the left, \`7px 14px\` air inside, corners \`0px\`, ground \`#0f7ea8\`, letters \`#ffffff\`, turned by \`25deg\``, hi: `- **\`.shot\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda
- **\`.shot b\`**: parent par aazaad, neeche se \`19px\`, left se \`1px\`, andar \`7px 14px\` hawa, kone \`0px\`, zameen \`#0f7ea8\`, akshar \`#ffffff\`, \`25deg\` ghooma` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.shot\`**: the reference for what lies on it, \`fit-content\` wide
- **\`.shot b\`**: lies freely on its parent, \`12px\` from the top, \`12px\` from the right, \`6px 12px\` air inside, ends round like a pill (\`99px\`), ground \`#a8501f\`, letters \`#ffffff\`, turned by \`4deg\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.shot\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda
- **\`.shot b\`**: parent par aazaad, upar se \`12px\`, right se \`12px\`, andar \`6px 12px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#a8501f\`, akshar \`#ffffff\`, \`4deg\` ghooma` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/cup.jpg" alt="Cup of tea">
  <b>Morning cup</b>
</div>`, starter: `.shot {
  position: relative;
  ___: fit-content;
}
.shot b {
  position: absolute;
  top: 12px;
  right: ___;
  padding: 6px 12px;
  border-radius: 99px;
  ___: #a8501f;
  color: #ffffff;
  rotate: 4deg;
}`, test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  top: 12px;\\n  right: 12px;\\n  padding: 6px 12px;\\n  border-radius: 99px;\\n  background: #a8501f;\\n  color: #ffffff;\\n  rotate: 4deg;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 6px 12px;
  border-radius: 99px;
  background: #a8501f;
  color: #ffffff;
  rotate: 4deg;
}`, hint: { en: 'Properties: `position`, `width`, `top`, `right`, `padding`, `border-radius`, `background`, `color`, `rotate`', hi: 'Ye properties lagengi: `position`, `width`, `top`, `right`, `padding`, `border-radius`, `background`, `color`, `rotate`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.shot\`**: the reference for what lies on it, \`fit-content\` wide
- **\`.shot b\`**: lies freely on its parent, \`19px\` from the bottom, \`1px\` from the left, \`7px 14px\` air inside, corners \`0px\`, ground \`#3c7a45\`, letters \`#ffffff\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.shot\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda
- **\`.shot b\`**: parent par aazaad, neeche se \`19px\`, left se \`1px\`, andar \`7px 14px\` hawa, kone \`0px\`, zameen \`#3c7a45\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/sacks.jpg" alt="Sacks">
  <b>Rice, 5 kg</b>
</div>`, starter: `.shot {
  position: ___;
  width: fit-content;
}
.shot b {
  position: absolute;
  bottom: ___;
  left: 1px;
  padding: 7px 14px;
  ___: 0px;
  background: #3c7a45;
  color: #ffffff;
}`, test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  bottom: 19px;\\n  left: 1px;\\n  padding: 7px 14px;\\n  border-radius: 0px;\\n  background: #3c7a45;\\n  color: #ffffff;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  bottom: 19px;
  left: 1px;
  padding: 7px 14px;
  border-radius: 0px;
  background: #3c7a45;
  color: #ffffff;
}`, hint: { en: 'Properties: `position`, `width`, `bottom`, `left`, `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `position`, `width`, `bottom`, `left`, `padding`, `border-radius`, `background`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.shot\`**: the reference for what lies on it, \`fit-content\` wide
- **\`.shot b\`**: lies freely on its parent, \`-8px\` from the top, \`18px\` from the left, \`8px 16px\` air inside, corners \`10px\`, ground \`#3c7a45\`, letters \`#ffffff\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.shot\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda
- **\`.shot b\`**: parent par aazaad, upar se \`-8px\`, left se \`18px\`, andar \`8px 16px\` hawa, kone \`10px\`, zameen \`#3c7a45\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/larch.jpg" alt="Yellow trees">
  <b>Easy</b>
</div>`, starter: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  ___: absolute;
  top: -8px;
  left: 18px;
  ___: 8px 16px;
  border-radius: 10px;
  background: #3c7a45;
  color: ___;
}`, test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  top: -8px;\\n  left: 18px;\\n  padding: 8px 16px;\\n  border-radius: 10px;\\n  background: #3c7a45;\\n  color: #ffffff;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  top: -8px;
  left: 18px;
  padding: 8px 16px;
  border-radius: 10px;
  background: #3c7a45;
  color: #ffffff;
}`, hint: { en: 'Properties: `position`, `width`, `top`, `left`, `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `position`, `width`, `top`, `left`, `padding`, `border-radius`, `background`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.shot\`**: the reference for what lies on it, \`fit-content\` wide
- **\`.shot b\`**: lies freely on its parent, \`3px\` from the bottom, \`-5px\` from the right, \`9px 18px\` air inside, corners \`6px\`, ground \`#e8b04b\`, letters \`#1a1303\`, turned by \`7deg\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.shot\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda
- **\`.shot b\`**: parent par aazaad, neeche se \`3px\`, right se \`-5px\`, andar \`9px 18px\` hawa, kone \`6px\`, zameen \`#e8b04b\`, akshar \`#1a1303\`, \`7deg\` ghooma` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/headphones.jpg" alt="Headphones">
  <b>40 h</b>
</div>`, starter: `.shot {
  ___: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  bottom: ___;
  right: -5px;
  padding: 9px 18px;
  border-radius: 6px;
  background: ___;
  color: #1a1303;
  rotate: 7deg;
}`, test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  bottom: 3px;\\n  right: -5px;\\n  padding: 9px 18px;\\n  border-radius: 6px;\\n  background: #e8b04b;\\n  color: #1a1303;\\n  rotate: 7deg;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  bottom: 3px;
  right: -5px;
  padding: 9px 18px;
  border-radius: 6px;
  background: #e8b04b;
  color: #1a1303;
  rotate: 7deg;
}`, hint: { en: 'Properties: `position`, `width`, `bottom`, `right`, `padding`, `border-radius`, `background`, `color`, `rotate`', hi: 'Ye properties lagengi: `position`, `width`, `bottom`, `right`, `padding`, `border-radius`, `background`, `color`, `rotate`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.shot\`**: \`fit-content\` wide
- **\`.shot b\`**: \`16px\` from the top, \`6px 20px\` air inside, ground \`#b34a25\``, hi: `Ye lines abhi baaki hain:

- **\`.shot\`**: \`fit-content\` chauda
- **\`.shot b\`**: upar se \`16px\`, andar \`6px 20px\` hawa, zameen \`#b34a25\`` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/cafe.jpg" alt="Small cafe">
  <b>Filter</b>
</div>`, starter: `.shot {
  position: relative;
}
.shot b {
  position: absolute;
  right: 12px;
  border-radius: 99px;
  color: #ffffff;
}`, test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  top: 16px;\\n  right: 12px;\\n  padding: 6px 20px;\\n  border-radius: 99px;\\n  background: #b34a25;\\n  color: #ffffff;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  top: 16px;
  right: 12px;
  padding: 6px 20px;
  border-radius: 99px;
  background: #b34a25;
  color: #ffffff;
}`, hint: { en: 'Properties: `position`, `width`, `top`, `right`, `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `position`, `width`, `top`, `right`, `padding`, `border-radius`, `background`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.shot\`**: the reference for what lies on it
- **\`.shot b\`**: lies freely on its parent, \`1px\` from the left, corners \`0px\`, letters \`#ffffff\``, hi: `Ye lines abhi baaki hain:

- **\`.shot\`**: uske upar wali cheezon ka sandarbh
- **\`.shot b\`**: parent par aazaad, left se \`1px\`, kone \`0px\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/car.jpg" alt="Red car in the dark">
  <b>The engine started at the first try</b>
</div>`, starter: `.shot {
  width: fit-content;
}
.shot b {
  bottom: 18px;
  padding: 7px 12px;
  background: #d7261b;
}`, test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  bottom: 18px;\\n  left: 1px;\\n  padding: 7px 12px;\\n  border-radius: 0px;\\n  background: #d7261b;\\n  color: #ffffff;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  bottom: 18px;
  left: 1px;
  padding: 7px 12px;
  border-radius: 0px;
  background: #d7261b;
  color: #ffffff;
}`, hint: { en: 'Properties: `position`, `width`, `bottom`, `left`, `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `position`, `width`, `bottom`, `left`, `padding`, `border-radius`, `background`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.shot\`**: \`fit-content\` wide
- **\`.shot b\`**: \`-9px\` from the top, \`8px 14px\` air inside, ground \`#8a35a8\`, turned by \`10deg\``, hi: `Ye lines abhi baaki hain:

- **\`.shot\`**: \`fit-content\` chauda
- **\`.shot b\`**: upar se \`-9px\`, andar \`8px 14px\` hawa, zameen \`#8a35a8\`, \`10deg\` ghooma` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/cameras.jpg" alt="Old cameras">
  <b>The smallest one belonged to a doctor</b>
</div>`, starter: `.shot {
  position: relative;
}
.shot b {
  position: absolute;
  left: 18px;
  border-radius: 10px;
  color: #ffffff;
}`, test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  top: -9px;\\n  left: 18px;\\n  padding: 8px 14px;\\n  border-radius: 10px;\\n  background: #8a35a8;\\n  color: #ffffff;\\n  rotate: 10deg;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  top: -9px;
  left: 18px;
  padding: 8px 14px;
  border-radius: 10px;
  background: #8a35a8;
  color: #ffffff;
  rotate: 10deg;
}`, hint: { en: 'Properties: `position`, `width`, `top`, `left`, `padding`, `border-radius`, `background`, `color`, `rotate`', hi: 'Ye properties lagengi: `position`, `width`, `top`, `left`, `padding`, `border-radius`, `background`, `color`, `rotate`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.shot\`**: the reference for what lies on it
- **\`.shot b\`**: lies freely on its parent, \`-5px\` from the right, corners \`6px\`, letters \`#ffffff\``, hi: `Ye lines abhi baaki hain:

- **\`.shot\`**: uske upar wali cheezon ka sandarbh
- **\`.shot b\`**: parent par aazaad, right se \`-5px\`, kone \`6px\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/croissant.jpg" alt="Croissant on a board">
  <b>06:10</b>
</div>`, starter: `.shot {
  width: fit-content;
}
.shot b {
  bottom: 2px;
  padding: 9px 16px;
  background: #d9531e;
}`, test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  bottom: 2px;\\n  right: -5px;\\n  padding: 9px 16px;\\n  border-radius: 6px;\\n  background: #d9531e;\\n  color: #ffffff;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  bottom: 2px;
  right: -5px;
  padding: 9px 16px;
  border-radius: 6px;
  background: #d9531e;
  color: #ffffff;
}`, hint: { en: 'Properties: `position`, `width`, `bottom`, `right`, `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `position`, `width`, `bottom`, `right`, `padding`, `border-radius`, `background`, `color`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.shot\`**: the reference for what lies on it, \`fit-content\` wide
- **\`.shot b\`**: lies freely on its parent, \`15px\` from the top, \`12px\` from the right, \`6px 18px\` air inside, ends round like a pill (\`99px\`), ground \`#f2c200\`, letters \`#2a2300\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.shot\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda
- **\`.shot b\`**: parent par aazaad, upar se \`15px\`, right se \`12px\`, andar \`6px 18px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#f2c200\`, akshar \`#2a2300\`` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/shapes.jpg" alt="Shapes">
  <b>Monday</b>
</div>`, starter: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  tops: 15px;
  right: 12px;
  padding: 6px 18px;
  border-radius: 99px;
  background: #f2c200;
  color #2a2300;
}`, test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  top: 15px;\\n  right: 12px;\\n  padding: 6px 18px;\\n  border-radius: 99px;\\n  background: #f2c200;\\n  color: #2a2300;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  top: 15px;
  right: 12px;
  padding: 6px 18px;
  border-radius: 99px;
  background: #f2c200;
  color: #2a2300;
}`, hint: { en: 'Properties: `position`, `width`, `top`, `right`, `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `position`, `width`, `top`, `right`, `padding`, `border-radius`, `background`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.shot\`**: the reference for what lies on it, \`fit-content\` wide
- **\`.shot b\`**: lies freely on its parent, \`22px\` from the bottom, \`1px\` from the left, \`7px 20px\` air inside, corners \`0px\`, ground \`#2459d6\`, letters \`#ffffff\`, turned by \`13deg\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.shot\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda
- **\`.shot b\`**: parent par aazaad, neeche se \`22px\`, left se \`1px\`, andar \`7px 20px\` hawa, kone \`0px\`, zameen \`#2459d6\`, akshar \`#ffffff\`, \`13deg\` ghooma` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/code.jpg" alt="Code on a screen">
  <b>Rule 1</b>
</div>`, starter: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  bottom: 22px;
  left: "1px";
  padding: 7px 20px;
  border-radius: 0px;
  background: #2459d6;
  color: #ffffff;
  rotate = 13deg;
}`, test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  bottom: 22px;\\n  left: 1px;\\n  padding: 7px 20px;\\n  border-radius: 0px;\\n  background: #2459d6;\\n  color: #ffffff;\\n  rotate: 13deg;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  bottom: 22px;
  left: 1px;
  padding: 7px 20px;
  border-radius: 0px;
  background: #2459d6;
  color: #ffffff;
  rotate: 13deg;
}`, hint: { en: 'Properties: `position`, `width`, `bottom`, `left`, `padding`, `border-radius`, `background`, `color`, `rotate`', hi: 'Ye properties lagengi: `position`, `width`, `bottom`, `left`, `padding`, `border-radius`, `background`, `color`, `rotate`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.shot\`**: the reference for what lies on it, \`fit-content\` wide
- **\`.shot b\`**: lies freely on its parent, \`-10px\` from the top, \`18px\` from the left, \`8px 12px\` air inside, corners \`10px\`, ground \`#e8b04b\`, letters \`#1a1303\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.shot\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda
- **\`.shot b\`**: parent par aazaad, upar se \`-10px\`, left se \`18px\`, andar \`8px 12px\` hawa, kone \`10px\`, zameen \`#e8b04b\`, akshar \`#1a1303\`` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/villa.jpg" alt="House with a pool">
  <b>Light</b>
</div>`, starter: `.shot {
  position: relative;
  widths: fit-content;
}
.shot b {
  position: absolute;
  top: -10px;
  left: 18px;
  padding 8px 12px;
  border-radius: 10px;
  background: #e8b04b;
  color: #1a1303;
}`, test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  top: -10px;\\n  left: 18px;\\n  padding: 8px 12px;\\n  border-radius: 10px;\\n  background: #e8b04b;\\n  color: #1a1303;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  top: -10px;
  left: 18px;
  padding: 8px 12px;
  border-radius: 10px;
  background: #e8b04b;
  color: #1a1303;
}`, hint: { en: 'Properties: `position`, `width`, `top`, `left`, `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `position`, `width`, `top`, `left`, `padding`, `border-radius`, `background`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.shot\`**: the reference for what lies on it, \`fit-content\` wide
- **\`.shot b\`**: lies freely on its parent, \`1px\` from the bottom, \`-5px\` from the right, \`9px 14px\` air inside, corners \`6px\`, ground \`#2459d6\`, letters \`#ffffff\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.shot\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda
- **\`.shot b\`**: parent par aazaad, neeche se \`1px\`, right se \`-5px\`, andar \`9px 14px\` hawa, kone \`6px\`, zameen \`#2459d6\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/spacewalk.jpg" alt="Astronaut">
  <b>Live</b>
</div>`, starter: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: "absolute";
  bottom: 1px;
  right: -5px;
  padding: 9px 14px;
  border-radius = 6px;
  background: #2459d6;
  color: #ffffff;
}`, test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  bottom: 1px;\\n  right: -5px;\\n  padding: 9px 14px;\\n  border-radius: 6px;\\n  background: #2459d6;\\n  color: #ffffff;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  bottom: 1px;
  right: -5px;
  padding: 9px 14px;
  border-radius: 6px;
  background: #2459d6;
  color: #ffffff;
}`, hint: { en: 'Properties: `position`, `width`, `bottom`, `right`, `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `position`, `width`, `bottom`, `right`, `padding`, `border-radius`, `background`, `color`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.shot\`**: the reference for what lies on it, \`fit-content\` wide
- **\`.shot b\`**: lies freely on its parent, \`14px\` from the top, \`12px\` from the right, \`6px 16px\` air inside, ends round like a pill (\`99px\`), ground \`#0f7ea8\`, letters \`#ffffff\`, turned by \`16deg\``, hi: `Sab likho:

- **\`.shot\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda
- **\`.shot b\`**: parent par aazaad, upar se \`14px\`, right se \`12px\`, andar \`6px 16px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#0f7ea8\`, akshar \`#ffffff\`, \`16deg\` ghooma` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/sea.jpg" alt="Calm sea">
  <b>Rowing boat, two hours</b>
</div>`, starter: '', test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  top: 14px;\\n  right: 12px;\\n  padding: 6px 16px;\\n  border-radius: 99px;\\n  background: #0f7ea8;\\n  color: #ffffff;\\n  rotate: 16deg;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  top: 14px;
  right: 12px;
  padding: 6px 16px;
  border-radius: 99px;
  background: #0f7ea8;
  color: #ffffff;
  rotate: 16deg;
}`, hint: { en: 'Properties: `position`, `width`, `top`, `right`, `padding`, `border-radius`, `background`, `color`, `rotate`', hi: 'Ye properties lagengi: `position`, `width`, `top`, `right`, `padding`, `border-radius`, `background`, `color`, `rotate`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.shot\`**: the reference for what lies on it, \`fit-content\` wide
- **\`.shot b\`**: lies freely on its parent, \`21px\` from the bottom, \`1px\` from the left, \`7px 18px\` air inside, corners \`0px\`, ground \`#c92a5f\`, letters \`#ffffff\``, hi: `Sab likho:

- **\`.shot\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda
- **\`.shot b\`**: parent par aazaad, neeche se \`21px\`, left se \`1px\`, andar \`7px 18px\` hawa, kone \`0px\`, zameen \`#c92a5f\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/guitar.jpg" alt="Guitar player">
  <b>Fri</b>
</div>`, starter: '', test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  bottom: 21px;\\n  left: 1px;\\n  padding: 7px 18px;\\n  border-radius: 0px;\\n  background: #c92a5f;\\n  color: #ffffff;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  bottom: 21px;
  left: 1px;
  padding: 7px 18px;
  border-radius: 0px;
  background: #c92a5f;
  color: #ffffff;
}`, hint: { en: 'Properties: `position`, `width`, `bottom`, `left`, `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `position`, `width`, `bottom`, `left`, `padding`, `border-radius`, `background`, `color`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.shot\`**: the reference for what lies on it, \`fit-content\` wide
- **\`.shot b\`**: lies freely on its parent, \`-6px\` from the top, \`18px\` from the left, \`8px 20px\` air inside, corners \`10px\`, ground \`#d7261b\`, letters \`#ffffff\``, hi: `Sab likho:

- **\`.shot\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda
- **\`.shot b\`**: parent par aazaad, upar se \`-6px\`, left se \`18px\`, andar \`8px 20px\` hawa, kone \`10px\`, zameen \`#d7261b\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/city.jpg" alt="Crossing from above">
  <b>21:00</b>
</div>`, starter: '', test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  top: -6px;\\n  left: 18px;\\n  padding: 8px 20px;\\n  border-radius: 10px;\\n  background: #d7261b;\\n  color: #ffffff;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  top: -6px;
  left: 18px;
  padding: 8px 20px;
  border-radius: 10px;
  background: #d7261b;
  color: #ffffff;
}`, hint: { en: 'Properties: `position`, `width`, `top`, `left`, `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `position`, `width`, `top`, `left`, `padding`, `border-radius`, `background`, `color`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.shot\`**: the reference for what lies on it, \`fit-content\` wide
- **\`.shot b\`**: lies freely on its parent, \`0px\` from the bottom, \`-5px\` from the right, \`9px 12px\` air inside, corners \`6px\`, ground \`#2459d6\`, letters \`#ffffff\`, turned by \`19deg\``, hi: `Sab likho:

- **\`.shot\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda
- **\`.shot b\`**: parent par aazaad, neeche se \`0px\`, right se \`-5px\`, andar \`9px 12px\` hawa, kone \`6px\`, zameen \`#2459d6\`, akshar \`#ffffff\`, \`19deg\` ghooma` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/headphones.jpg" alt="Headphones">
  <b>Headphones</b>
</div>`, starter: '', test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  bottom: 0px;\\n  right: -5px;\\n  padding: 9px 12px;\\n  border-radius: 6px;\\n  background: #2459d6;\\n  color: #ffffff;\\n  rotate: 19deg;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  bottom: 0px;
  right: -5px;
  padding: 9px 12px;
  border-radius: 6px;
  background: #2459d6;
  color: #ffffff;
  rotate: 19deg;
}`, hint: { en: 'Properties: `position`, `width`, `bottom`, `right`, `padding`, `border-radius`, `background`, `color`, `rotate`', hi: 'Ye properties lagengi: `position`, `width`, `bottom`, `right`, `padding`, `border-radius`, `background`, `color`, `rotate`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.shot\`, \`.shot b\`

The numbers and colours, not in order: \`#0f7ea8\`, \`#ffffff\`, \`12px\`, \`13px\`, \`6px 14px\`, \`99px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.shot\`, \`.shot b\`

Number aur rang, bina kram ke: \`#0f7ea8\`, \`#ffffff\`, \`12px\`, \`13px\`, \`6px 14px\`, \`99px\`` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/sea.jpg" alt="Calm sea">
  <b>Warm</b>
</div>`, starter: '', test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  top: 13px;\\n  right: 12px;\\n  padding: 6px 14px;\\n  border-radius: 99px;\\n  background: #0f7ea8;\\n  color: #ffffff;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  top: 13px;
  right: 12px;
  padding: 6px 14px;
  border-radius: 99px;
  background: #0f7ea8;
  color: #ffffff;
}`, hint: { en: 'First step: **`.shot`**: the reference for what lies on it, `fit-content` wide', hi: 'Pehla kadam: **`.shot`**: uske upar wali cheezon ka sandarbh, `fit-content` chauda' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.shot\`, \`.shot b\`

The numbers and colours, not in order: \`#b34a25\`, \`#ffffff\`, \`0px\`, \`1px\`, \`20px\`, \`7px 16px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.shot\`, \`.shot b\`

Number aur rang, bina kram ke: \`#b34a25\`, \`#ffffff\`, \`0px\`, \`1px\`, \`20px\`, \`7px 16px\`` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/cookbook.jpg" alt="Cookbook on a dark table">
  <b>Week 1</b>
</div>`, starter: '', test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  bottom: 20px;\\n  left: 1px;\\n  padding: 7px 16px;\\n  border-radius: 0px;\\n  background: #b34a25;\\n  color: #ffffff;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  bottom: 20px;
  left: 1px;
  padding: 7px 16px;
  border-radius: 0px;
  background: #b34a25;
  color: #ffffff;
}`, hint: { en: 'First step: **`.shot`**: the reference for what lies on it, `fit-content` wide', hi: 'Pehla kadam: **`.shot`**: uske upar wali cheezon ka sandarbh, `fit-content` chauda' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.shot\`, \`.shot b\`

The numbers and colours, not in order: \`#d7261b\`, \`#ffffff\`, \`-7px\`, \`10px\`, \`18px\`, \`22deg\`, \`8px 18px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.shot\`, \`.shot b\`

Number aur rang, bina kram ke: \`#d7261b\`, \`#ffffff\`, \`-7px\`, \`10px\`, \`18px\`, \`22deg\`, \`8px 18px\`` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/city.jpg" alt="Crossing from above">
  <b>Roofs</b>
</div>`, starter: '', test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  top: -7px;\\n  left: 18px;\\n  padding: 8px 18px;\\n  border-radius: 10px;\\n  background: #d7261b;\\n  color: #ffffff;\\n  rotate: 22deg;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  top: -7px;
  left: 18px;
  padding: 8px 18px;
  border-radius: 10px;
  background: #d7261b;
  color: #ffffff;
  rotate: 22deg;
}`, hint: { en: 'First step: **`.shot`**: the reference for what lies on it, `fit-content` wide', hi: 'Pehla kadam: **`.shot`**: uske upar wali cheezon ka sandarbh, `fit-content` chauda' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.shot\`, \`.shot b\`

The numbers and colours, not in order: \`#4a5f7d\`, \`#ffffff\`, \`-5px\`, \`4px\`, \`6px\`, \`9px 20px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.shot\`, \`.shot b\`

Number aur rang, bina kram ke: \`#4a5f7d\`, \`#ffffff\`, \`-5px\`, \`4px\`, \`6px\`, \`9px 20px\`` }, html: `<style data-cs>
@layer base {
  .shot {
    margin: 20px;
    font: 16px/1.3 system-ui, sans-serif;
  }
  .shot img {
    display: block;
    width: 260px;
    height: 190px;
    object-fit: cover;
  }
}
</style>
<div class="shot">
  <img src="photos/hills-fog.jpg" alt="Hills in the fog">
  <b>Since 1931</b>
</div>`, starter: '', test: 'return sheet(".shot {\\n  position: relative;\\n  width: fit-content;\\n}\\n.shot b {\\n  position: absolute;\\n  bottom: 4px;\\n  right: -5px;\\n  padding: 9px 20px;\\n  border-radius: 6px;\\n  background: #4a5f7d;\\n  color: #ffffff;\\n}");', solution: `.shot {
  position: relative;
  width: fit-content;
}
.shot b {
  position: absolute;
  bottom: 4px;
  right: -5px;
  padding: 9px 20px;
  border-radius: 6px;
  background: #4a5f7d;
  color: #ffffff;
}`, hint: { en: 'First step: **`.shot`**: the reference for what lies on it, `fit-content` wide', hi: 'Pehla kadam: **`.shot`**: uske upar wali cheezon ka sandarbh, `fit-content` chauda' } } },
  ],
};
