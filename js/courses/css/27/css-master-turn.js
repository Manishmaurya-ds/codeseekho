export default {
  id: 'css-master-turn',
  title: { en: 'Master: Turn, move, grow', hi: 'Master: Ghumao, khiskao, badhao' },
  blocks: [
    { en: '`rotate`, `translate`, `scale` change only the picture of the box, neighbours stay. `transform-origin` is the nail. In `transform: rotate(20deg) translate(40px)` the order counts.', hi: '`rotate`, `translate`, `scale` sirf box ki tasveer badalte hain, padosi wahin. `transform-origin` keel hai. `transform: rotate(20deg) translate(40px)` mein order maayne rakhta hai.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.a {
  translate: 41px 21px;
  transform-origin: bottom right;
}
.b {
  rotate: -25deg;
}`, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #2459d6;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #d5e3ff;
    color: #10264f;
  }
}
</style>
<div class="a">T-3 h</div>
<div class="b">T-1 h</div>` },
    { how: { en: `- **\`.a\`**: moved by \`41px 21px\`, the nail for turning at \`bottom right\`
- **\`.b\`**: turned by \`-25deg\``, hi: `- **\`.a\`**: \`41px 21px\` khiska, ghoomne ki keel \`bottom right\` par
- **\`.b\`**: \`-25deg\` ghooma` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.a\`**: turned by \`5deg\`, the nail for turning at \`top left\`
- **\`.b\`**: transform \`perspective(500px) rotateY(20deg)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.a\`**: \`5deg\` ghooma, ghoomne ki keel \`top left\` par
- **\`.b\`**: transform \`perspective(500px) rotateY(20deg)\`` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #b34a25;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #f2d8ca;
    color: #4a2415;
  }
}
</style>
<div class="a">Croissants</div>
<div class="b">Coffee for two</div>`, starter: `.a {
  ___: 5deg;
  ___: top left;
}
.b {
  transform: ___;
}`, test: 'return sheet(".a {\\n  rotate: 5deg;\\n  transform-origin: top left;\\n}\\n.b {\\n  transform: perspective(500px) rotateY(20deg);\\n}");', solution: `.a {
  rotate: 5deg;
  transform-origin: top left;
}
.b {
  transform: perspective(500px) rotateY(20deg);
}`, hint: { en: 'Properties: `rotate`, `transform-origin`, `transform`', hi: 'Ye properties lagengi: `rotate`, `transform-origin`, `transform`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.a\`**: moved by \`21px 1px\`, the nail for turning at \`bottom right\`
- **\`.b\`**: turned by \`-5deg\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.a\`**: \`21px 1px\` khiska, ghoomne ki keel \`bottom right\` par
- **\`.b\`**: \`-5deg\` ghooma` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #8a35a8;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #e8d6f0;
    color: #371645;
  }
}
</style>
<div class="a">First</div>
<div class="b">Then</div>`, starter: `.a {
  translate: ___;
  ___: bottom right;
}
.b {
  rotate: ___;
}`, test: 'return sheet(".a {\\n  translate: 21px 1px;\\n  transform-origin: bottom right;\\n}\\n.b {\\n  rotate: -5deg;\\n}");', solution: `.a {
  translate: 21px 1px;
  transform-origin: bottom right;
}
.b {
  rotate: -5deg;
}`, hint: { en: 'Properties: `translate`, `transform-origin`, `rotate`', hi: 'Ye properties lagengi: `translate`, `transform-origin`, `rotate`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.a\`**: size times \`0.72\`, the nail for turning at \`0 50%\`
- **\`.b\`**: transform \`skewX(-7deg)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.a\`**: size \`0.72\` guna, ghoomne ki keel \`0 50%\` par
- **\`.b\`**: transform \`skewX(-7deg)\`` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #0f7ea8;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #cfe7f2;
    color: #0b3954;
  }
}
</style>
<div class="a">Rooms</div>
<div class="b">Kitchen</div>`, starter: `.a {
  scale: ___;
  ___: 0 50%;
}
.b {
  ___: skewX(-7deg);
}`, test: 'return sheet(".a {\\n  scale: 0.72;\\n  transform-origin: 0 50%;\\n}\\n.b {\\n  transform: skewX(-7deg);\\n}");', solution: `.a {
  scale: 0.72;
  transform-origin: 0 50%;
}
.b {
  transform: skewX(-7deg);
}`, hint: { en: 'Properties: `scale`, `transform-origin`, `transform`', hi: 'Ye properties lagengi: `scale`, `transform-origin`, `transform`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.a\`**: transform \`rotate(3deg) translate(33px)\`, the nail for turning at \`50% 100%\`
- **\`.b\`**: moved by \`13% -13%\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.a\`**: transform \`rotate(3deg) translate(33px)\`, ghoomne ki keel \`50% 100%\` par
- **\`.b\`**: \`13% -13%\` khiska` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #5fd3a2;
    color: #06231a;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #163530;
    color: #e4f3ec;
  }
}
</style>
<div class="a">Cabin</div>
<div class="b">Walk</div>`, starter: `.a {
  transform: ___;
  transform-origin: ___;
}
.b {
  ___: 13% -13%;
}`, test: 'return sheet(".a {\\n  transform: rotate(3deg) translate(33px);\\n  transform-origin: 50% 100%;\\n}\\n.b {\\n  translate: 13% -13%;\\n}");', solution: `.a {
  transform: rotate(3deg) translate(33px);
  transform-origin: 50% 100%;
}
.b {
  translate: 13% -13%;
}`, hint: { en: 'Properties: `transform`, `transform-origin`, `translate`', hi: 'Ye properties lagengi: `transform`, `transform-origin`, `translate`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.a\`**: the nail for turning at \`top left\``, hi: `Ye lines abhi baaki hain:

- **\`.a\`**: ghoomne ki keel \`top left\` par` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #3c7a45;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #d9e6d2;
    color: #1f3324;
  }
}
</style>
<div class="a">The oldest one stands behind the bank</div>
<div class="b">Two of them bloom at night</div>`, starter: `.a {
  rotate: 9deg;
}
.b {
  transform: perspective(500px) rotateY(24deg);
}`, test: 'return sheet(".a {\\n  rotate: 9deg;\\n  transform-origin: top left;\\n}\\n.b {\\n  transform: perspective(500px) rotateY(24deg);\\n}");', solution: `.a {
  rotate: 9deg;
  transform-origin: top left;
}
.b {
  transform: perspective(500px) rotateY(24deg);
}`, hint: { en: 'Properties: `rotate`, `transform-origin`, `transform`', hi: 'Ye properties lagengi: `rotate`, `transform-origin`, `transform`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.a\`**: moved by \`25px 5px\`
- **\`.b\`**: turned by \`-9deg\``, hi: `Ye lines abhi baaki hain:

- **\`.a\`**: \`25px 5px\` khiska
- **\`.b\`**: \`-9deg\` ghooma` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #b34a25;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #f2d8ca;
    color: #4a2415;
  }
}
</style>
<div class="a">Every nail has a name</div>
<div class="b">Apprentices sweep for a year</div>`, starter: `.a {
  transform-origin: bottom right;
}
.b {
}`, test: 'return sheet(".a {\\n  translate: 25px 5px;\\n  transform-origin: bottom right;\\n}\\n.b {\\n  rotate: -9deg;\\n}");', solution: `.a {
  translate: 25px 5px;
  transform-origin: bottom right;
}
.b {
  rotate: -9deg;
}`, hint: { en: 'Properties: `translate`, `transform-origin`, `rotate`', hi: 'Ye properties lagengi: `translate`, `transform-origin`, `rotate`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.a\`**: the nail for turning at \`0 50%\``, hi: `Ye lines abhi baaki hain:

- **\`.a\`**: ghoomne ki keel \`0 50%\` par` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #8a35a8;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #e8d6f0;
    color: #371645;
  }
}
</style>
<div class="a">10 letters</div>
<div class="b">41 countries</div>`, starter: `.a {
  scale: 0.76;
}
.b {
  transform: skewX(-11deg);
}`, test: 'return sheet(".a {\\n  scale: 0.76;\\n  transform-origin: 0 50%;\\n}\\n.b {\\n  transform: skewX(-11deg);\\n}");', solution: `.a {
  scale: 0.76;
  transform-origin: 0 50%;
}
.b {
  transform: skewX(-11deg);
}`, hint: { en: 'Properties: `scale`, `transform-origin`, `transform`', hi: 'Ye properties lagengi: `scale`, `transform-origin`, `transform`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.a\`**: transform \`rotate(7deg) translate(37px)\`
- **\`.b\`**: moved by \`17% -17%\``, hi: `Ye lines abhi baaki hain:

- **\`.a\`**: transform \`rotate(7deg) translate(37px)\`
- **\`.b\`**: \`17% -17%\` khiska` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #2459d6;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #d5e3ff;
    color: #10264f;
  }
}
</style>
<div class="a">10:00</div>
<div class="b">11:00</div>`, starter: `.a {
  transform-origin: 50% 100%;
}
.b {
}`, test: 'return sheet(".a {\\n  transform: rotate(7deg) translate(37px);\\n  transform-origin: 50% 100%;\\n}\\n.b {\\n  translate: 17% -17%;\\n}");', solution: `.a {
  transform: rotate(7deg) translate(37px);
  transform-origin: 50% 100%;
}
.b {
  translate: 17% -17%;
}`, hint: { en: 'Properties: `transform`, `transform-origin`, `translate`', hi: 'Ye properties lagengi: `transform`, `transform-origin`, `translate`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.a\`**: turned by \`13deg\`, the nail for turning at \`top left\`
- **\`.b\`**: transform \`perspective(500px) rotateY(28deg)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.a\`**: \`13deg\` ghooma, ghoomne ki keel \`top left\` par
- **\`.b\`**: transform \`perspective(500px) rotateY(28deg)\`` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #c92a5f;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #ffd6df;
    color: #571430;
  }
}
</style>
<div class="a">Judge</div>
<div class="b">Appeal</div>`, starter: `.a {
  rotates: 13deg;
  transform-origin: top left;
}
.b {
  transform perspective(500px) rotateY(28deg);
}`, test: 'return sheet(".a {\\n  rotate: 13deg;\\n  transform-origin: top left;\\n}\\n.b {\\n  transform: perspective(500px) rotateY(28deg);\\n}");', solution: `.a {
  rotate: 13deg;
  transform-origin: top left;
}
.b {
  transform: perspective(500px) rotateY(28deg);
}`, hint: { en: 'Properties: `rotate`, `transform-origin`, `transform`', hi: 'Ye properties lagengi: `rotate`, `transform-origin`, `transform`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.a\`**: moved by \`29px 9px\`, the nail for turning at \`bottom right\`
- **\`.b\`**: turned by \`-13deg\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.a\`**: \`29px 9px\` khiska, ghoomne ki keel \`bottom right\` par
- **\`.b\`**: \`-13deg\` ghooma` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #2459d6;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #d5e3ff;
    color: #10264f;
  }
}
</style>
<div class="a">42</div>
<div class="b">Air</div>`, starter: `.a {
  translate = 29px 9px;
  transform-origin: "bottom right";
}
.b {
  rotate: -13deg;
}`, test: 'return sheet(".a {\\n  translate: 29px 9px;\\n  transform-origin: bottom right;\\n}\\n.b {\\n  rotate: -13deg;\\n}");', solution: `.a {
  translate: 29px 9px;
  transform-origin: bottom right;
}
.b {
  rotate: -13deg;
}`, hint: { en: 'Properties: `translate`, `transform-origin`, `rotate`', hi: 'Ye properties lagengi: `translate`, `transform-origin`, `rotate`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.a\`**: size times \`0.80\`, the nail for turning at \`0 50%\`
- **\`.b\`**: transform \`skewX(-15deg)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.a\`**: size \`0.80\` guna, ghoomne ki keel \`0 50%\` par
- **\`.b\`**: transform \`skewX(-15deg)\`` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #a8501f;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #f0e0c8;
    color: #3b2a1a;
  }
}
</style>
<div class="a">Lemon rice</div>
<div class="b">Fish with raw mango</div>`, starter: `.a {
  scale: 0.80;
  trasform-origin: 0 50%;
}
.b {
  transform skewX(-15deg);
}`, test: 'return sheet(".a {\\n  scale: 0.80;\\n  transform-origin: 0 50%;\\n}\\n.b {\\n  transform: skewX(-15deg);\\n}");', solution: `.a {
  scale: 0.80;
  transform-origin: 0 50%;
}
.b {
  transform: skewX(-15deg);
}`, hint: { en: 'Properties: `scale`, `transform-origin`, `transform`', hi: 'Ye properties lagengi: `scale`, `transform-origin`, `transform`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.a\`**: transform \`rotate(11deg) translate(41px)\`, the nail for turning at \`50% 100%\`
- **\`.b\`**: moved by \`21% -21%\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.a\`**: transform \`rotate(11deg) translate(41px)\`, ghoomne ki keel \`50% 100%\` par
- **\`.b\`**: \`21% -21%\` khiska` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #8a35a8;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #e8d6f0;
    color: #371645;
  }
}
</style>
<div class="a">One evening</div>
<div class="b">Ten evenings</div>`, starter: `.a {
  transform = rotate(11deg) translate(41px);
  transform-origin: 50% 100%;
}
.b {
  translate: "21% -21%";
}`, test: 'return sheet(".a {\\n  transform: rotate(11deg) translate(41px);\\n  transform-origin: 50% 100%;\\n}\\n.b {\\n  translate: 21% -21%;\\n}");', solution: `.a {
  transform: rotate(11deg) translate(41px);
  transform-origin: 50% 100%;
}
.b {
  translate: 21% -21%;
}`, hint: { en: 'Properties: `transform`, `transform-origin`, `translate`', hi: 'Ye properties lagengi: `transform`, `transform-origin`, `translate`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.a\`**: turned by \`17deg\`, the nail for turning at \`top left\`
- **\`.b\`**: transform \`perspective(500px) rotateY(32deg)\``, hi: `Sab likho:

- **\`.a\`**: \`17deg\` ghooma, ghoomne ki keel \`top left\` par
- **\`.b\`**: transform \`perspective(500px) rotateY(32deg)\`` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #2459d6;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #d5e3ff;
    color: #10264f;
  }
}
</style>
<div class="a">T-3 h</div>
<div class="b">T-1 h</div>`, starter: '', test: 'return sheet(".a {\\n  rotate: 17deg;\\n  transform-origin: top left;\\n}\\n.b {\\n  transform: perspective(500px) rotateY(32deg);\\n}");', solution: `.a {
  rotate: 17deg;
  transform-origin: top left;
}
.b {
  transform: perspective(500px) rotateY(32deg);
}`, hint: { en: 'Properties: `rotate`, `transform-origin`, `transform`', hi: 'Ye properties lagengi: `rotate`, `transform-origin`, `transform`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.a\`**: moved by \`33px 13px\`, the nail for turning at \`bottom right\`
- **\`.b\`**: turned by \`-17deg\``, hi: `Sab likho:

- **\`.a\`**: \`33px 13px\` khiska, ghoomne ki keel \`bottom right\` par
- **\`.b\`**: \`-17deg\` ghooma` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #b34a25;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #f2d8ca;
    color: #4a2415;
  }
}
</style>
<div class="a">Sat</div>
<div class="b">Sun</div>`, starter: '', test: 'return sheet(".a {\\n  translate: 33px 13px;\\n  transform-origin: bottom right;\\n}\\n.b {\\n  rotate: -17deg;\\n}");', solution: `.a {
  translate: 33px 13px;
  transform-origin: bottom right;
}
.b {
  rotate: -17deg;
}`, hint: { en: 'Properties: `translate`, `transform-origin`, `rotate`', hi: 'Ye properties lagengi: `translate`, `transform-origin`, `rotate`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.a\`**: size times \`0.84\`, the nail for turning at \`0 50%\`
- **\`.b\`**: transform \`skewX(-19deg)\``, hi: `Sab likho:

- **\`.a\`**: size \`0.84\` guna, ghoomne ki keel \`0 50%\` par
- **\`.b\`**: transform \`skewX(-19deg)\`` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #8a35a8;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #e8d6f0;
    color: #371645;
  }
}
</style>
<div class="a">Twelve colours</div>
<div class="b">Letter set</div>`, starter: '', test: 'return sheet(".a {\\n  scale: 0.84;\\n  transform-origin: 0 50%;\\n}\\n.b {\\n  transform: skewX(-19deg);\\n}");', solution: `.a {
  scale: 0.84;
  transform-origin: 0 50%;
}
.b {
  transform: skewX(-19deg);
}`, hint: { en: 'Properties: `scale`, `transform-origin`, `transform`', hi: 'Ye properties lagengi: `scale`, `transform-origin`, `transform`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.a\`**: transform \`rotate(15deg) translate(45px)\`, the nail for turning at \`50% 100%\`
- **\`.b\`**: moved by \`25% -25%\``, hi: `Sab likho:

- **\`.a\`**: transform \`rotate(15deg) translate(45px)\`, ghoomne ki keel \`50% 100%\` par
- **\`.b\`**: \`25% -25%\` khiska` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #a8501f;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #f0e0c8;
    color: #3b2a1a;
  }
}
</style>
<div class="a">Butter</div>
<div class="b">Time</div>`, starter: '', test: 'return sheet(".a {\\n  transform: rotate(15deg) translate(45px);\\n  transform-origin: 50% 100%;\\n}\\n.b {\\n  translate: 25% -25%;\\n}");', solution: `.a {
  transform: rotate(15deg) translate(45px);
  transform-origin: 50% 100%;
}
.b {
  translate: 25% -25%;
}`, hint: { en: 'Properties: `transform`, `transform-origin`, `translate`', hi: 'Ye properties lagengi: `transform`, `transform-origin`, `translate`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.a\`, \`.b\`

The numbers and colours, not in order: \`21deg\`, \`perspective(500px) rotateY(36deg)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.a\`, \`.b\`

Number aur rang, bina kram ke: \`21deg\`, \`perspective(500px) rotateY(36deg)\`` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #0f7f69;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #cdeee2;
    color: #0f3d36;
  }
}
</style>
<div class="a">Aloe</div>
<div class="b">Oil</div>`, starter: '', test: 'return sheet(".a {\\n  rotate: 21deg;\\n  transform-origin: top left;\\n}\\n.b {\\n  transform: perspective(500px) rotateY(36deg);\\n}");', solution: `.a {
  rotate: 21deg;
  transform-origin: top left;
}
.b {
  transform: perspective(500px) rotateY(36deg);
}`, hint: { en: 'First step: **`.a`**: turned by `21deg`, the nail for turning at `top left`', hi: 'Pehla kadam: **`.a`**: `21deg` ghooma, ghoomne ki keel `top left` par' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.a\`, \`.b\`

The numbers and colours, not in order: \`-21deg\`, \`37px 17px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.a\`, \`.b\`

Number aur rang, bina kram ke: \`-21deg\`, \`37px 17px\`` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #8ea2ff;
    color: #0d1030;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #1f2450;
    color: #e9ebff;
  }
}
</style>
<div class="a">May</div>
<div class="b">August</div>`, starter: '', test: 'return sheet(".a {\\n  translate: 37px 17px;\\n  transform-origin: bottom right;\\n}\\n.b {\\n  rotate: -21deg;\\n}");', solution: `.a {
  translate: 37px 17px;
  transform-origin: bottom right;
}
.b {
  rotate: -21deg;
}`, hint: { en: 'First step: **`.a`**: moved by `37px 17px`, the nail for turning at `bottom right`', hi: 'Pehla kadam: **`.a`**: `37px 17px` khiska, ghoomne ki keel `bottom right` par' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.a\`, \`.b\`

The numbers and colours, not in order: \`0 50%\`, \`0.88\`, \`skewX(-23deg)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.a\`, \`.b\`

Number aur rang, bina kram ke: \`0 50%\`, \`0.88\`, \`skewX(-23deg)\`` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #a8501f;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #f0e0c8;
    color: #3b2a1a;
  }
}
</style>
<div class="a">The table is from an old boat</div>
<div class="b">The cups do not match</div>`, starter: '', test: 'return sheet(".a {\\n  scale: 0.88;\\n  transform-origin: 0 50%;\\n}\\n.b {\\n  transform: skewX(-23deg);\\n}");', solution: `.a {
  scale: 0.88;
  transform-origin: 0 50%;
}
.b {
  transform: skewX(-23deg);
}`, hint: { en: 'First step: **`.a`**: size times `0.88`, the nail for turning at `0 50%`', hi: 'Pehla kadam: **`.a`**: size `0.88` guna, ghoomne ki keel `0 50%` par' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.a\`, \`.b\`

The numbers and colours, not in order: \`29% -29%\`, \`50% 100%\`, \`rotate(19deg) translate(49px)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.a\`, \`.b\`

Number aur rang, bina kram ke: \`29% -29%\`, \`50% 100%\`, \`rotate(19deg) translate(49px)\`` }, html: `<style data-cs>
@layer base {
  .a, .b {
    width: 150px;
    margin: 24px;
    padding: 24px;
    border-radius: 14px;
    background: #0f7ea8;
    color: #ffffff;
    font: 700 18px system-ui, sans-serif;
  }
  .b {
    background: #cfe7f2;
    color: #0b3954;
  }
}
</style>
<div class="a">Water is for drinking</div>
<div class="b">Sleep comes in small pieces</div>`, starter: '', test: 'return sheet(".a {\\n  transform: rotate(19deg) translate(49px);\\n  transform-origin: 50% 100%;\\n}\\n.b {\\n  translate: 29% -29%;\\n}");', solution: `.a {
  transform: rotate(19deg) translate(49px);
  transform-origin: 50% 100%;
}
.b {
  translate: 29% -29%;
}`, hint: { en: 'First step: **`.a`**: transform `rotate(19deg) translate(49px)`, the nail for turning at `50% 100%`', hi: 'Pehla kadam: **`.a`**: transform `rotate(19deg) translate(49px)`, ghoomne ki keel `50% 100%` par' } } },
  ],
};
