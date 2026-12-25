export default {
  id: 'css-master-paint',
  title: { en: 'Master: Colours and grounds', hi: 'Master: Rang aur zameen' },
  blocks: [
    { en: '`color` paints the letters, `background` the ground. Hex, `rgb()`, `hsl()` and `oklch()` say the same in different languages. `rgb(0 0 0 / 20%)` is see-through.', hi: '`color` akshar rangta hai, `background` zameen. Hex, `rgb()`, `hsl()`, `oklch()` wahi baat alag bhasha mein. `rgb(0 0 0 / 20%)` paardarshi.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.box {
  padding: 24px;
  background: hsl(378 60% 90%);
  color: hsl(378 60% 18%);
}
.box b {
  color: hsl(378 70% 30%);
}
.box small {
  opacity: 0.7;
}`, html: `<article class="box">
  <b>Butterfield</b>
  <p>We fold the dough at two in the night so that you can break it at seven.</p>
  <small>See what is left</small>
</article>` },
    { how: { en: `- **\`.box\`**: \`24px\` air inside, ground \`hsl(378 60% 90%)\`, letters \`hsl(378 60% 18%)\`
- **\`.box b\`**: letters \`hsl(378 70% 30%)\`
- **\`.box small\`**: opacity \`0.7\``, hi: `- **\`.box\`**: andar \`24px\` hawa, zameen \`hsl(378 60% 90%)\`, akshar \`hsl(378 60% 18%)\`
- **\`.box b\`**: akshar \`hsl(378 70% 30%)\`
- **\`.box small\`**: opacity \`0.7\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.box\`**: \`24px\` air inside, ground \`#163530\`, letters \`#e4f3ec\`
- **\`.box b\`**: letters \`#9a1c3c\`
- **\`.box small\`**: opacity \`0.7\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.box\`**: andar \`24px\` hawa, zameen \`#163530\`, akshar \`#e4f3ec\`
- **\`.box b\`**: akshar \`#9a1c3c\`
- **\`.box small\`**: opacity \`0.7\`` }, html: `<article class="box">
  <b>Moss and Fern</b>
  <p>Six cabins between old trees. The wifi is at the gate and stays there.</p>
  <small>Two nights at least, dogs welcome.</small>
</article>`, starter: `.box {
  padding: 24px;
  ___: #163530;
  color: ___;
}
.box b {
  color: #9a1c3c;
}
.box small {
  ___: 0.7;
}`, test: 'return sheet(".box {\\n  padding: 24px;\\n  background: #163530;\\n  color: #e4f3ec;\\n}\\n.box b {\\n  color: #9a1c3c;\\n}\\n.box small {\\n  opacity: 0.7;\\n}");', solution: `.box {
  padding: 24px;
  background: #163530;
  color: #e4f3ec;
}
.box b {
  color: #9a1c3c;
}
.box small {
  opacity: 0.7;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.box\`**: \`24px\` air inside, ground \`hsl(18 60% 90%)\`, letters \`hsl(18 60% 18%)\`
- **\`.box b\`**: letters \`hsl(18 70% 30%)\`
- **\`.box small\`**: opacity \`0.75\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.box\`**: andar \`24px\` hawa, zameen \`hsl(18 60% 90%)\`, akshar \`hsl(18 60% 18%)\`
- **\`.box b\`**: akshar \`hsl(18 70% 30%)\`
- **\`.box small\`**: opacity \`0.75\`` }, html: `<article class="box">
  <b>Green Letters</b>
  <p>A botanist and a postman made a list. The postman knew more.</p>
  <small>Trees are slow news.</small>
</article>`, starter: `.box {
  padding: 24px;
  background: ___;
  color: hsl(18 60% 18%);
}
.box b {
  color: ___;
}
.box small {
  ___: 0.75;
}`, test: 'return sheet(".box {\\n  padding: 24px;\\n  background: hsl(18 60% 90%);\\n  color: hsl(18 60% 18%);\\n}\\n.box b {\\n  color: hsl(18 70% 30%);\\n}\\n.box small {\\n  opacity: 0.75;\\n}");', solution: `.box {
  padding: 24px;
  background: hsl(18 60% 90%);
  color: hsl(18 60% 18%);
}
.box b {
  color: hsl(18 70% 30%);
}
.box small {
  opacity: 0.75;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.box\`**: \`24px\` air inside, ground \`oklch(0.93 0.05 34)\`, letters \`oklch(0.3 0.08 34)\`
- **\`.box b\`**: letters \`oklch(0.42 0.14 34)\`
- **\`.box small\`**: opacity \`0.8\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.box\`**: andar \`24px\` hawa, zameen \`oklch(0.93 0.05 34)\`, akshar \`oklch(0.3 0.08 34)\`
- **\`.box b\`**: akshar \`oklch(0.42 0.14 34)\`
- **\`.box small\`**: opacity \`0.8\`` }, html: `<article class="box">
  <b>Good Hands</b>
  <p>A workshop with four hundred tools and one rule: put it back.</p>
  <small>A tool is a sentence that somebody finished before you.</small>
</article>`, starter: `.box {
  ___: 24px;
  background: ___;
  color: oklch(0.3 0.08 34);
}
.box b {
  ___: oklch(0.42 0.14 34);
}
.box small {
  opacity: 0.8;
}`, test: 'return sheet(".box {\\n  padding: 24px;\\n  background: oklch(0.93 0.05 34);\\n  color: oklch(0.3 0.08 34);\\n}\\n.box b {\\n  color: oklch(0.42 0.14 34);\\n}\\n.box small {\\n  opacity: 0.8;\\n}");', solution: `.box {
  padding: 24px;
  background: oklch(0.93 0.05 34);
  color: oklch(0.3 0.08 34);
}
.box b {
  color: oklch(0.42 0.14 34);
}
.box small {
  opacity: 0.8;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.box\`**: \`24px\` air inside, ground \`rgb(227 230 241)\`, letters \`#12202e\`
- **\`.box b\`**: letters \`#1d4e89\`
- **\`.box small\`**: opacity \`0.7\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.box\`**: andar \`24px\` hawa, zameen \`rgb(227 230 241)\`, akshar \`#12202e\`
- **\`.box b\`**: akshar \`#1d4e89\`
- **\`.box small\`**: opacity \`0.7\`` }, html: `<article class="box">
  <b>Letterbox</b>
  <p>One letter a month, a real stamp, and nobody can see if you are online.</p>
  <small>Find a pen friend</small>
</article>`, starter: `.box {
  padding: ___;
  background: rgb(227 230 241);
  color: ___;
}
.box b {
  ___: #1d4e89;
}
.box small {
  opacity: 0.7;
}`, test: 'return sheet(".box {\\n  padding: 24px;\\n  background: rgb(227 230 241);\\n  color: #12202e;\\n}\\n.box b {\\n  color: #1d4e89;\\n}\\n.box small {\\n  opacity: 0.7;\\n}");', solution: `.box {
  padding: 24px;
  background: rgb(227 230 241);
  color: #12202e;
}
.box b {
  color: #1d4e89;
}
.box small {
  opacity: 0.7;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.box\`**: ground \`#d5e3ff\`
- **\`.box b\`**: letters \`#9a1c3c\``, hi: `Ye lines abhi baaki hain:

- **\`.box\`**: zameen \`#d5e3ff\`
- **\`.box b\`**: akshar \`#9a1c3c\`` }, html: `<article class="box">
  <b>WALK WALK WALK</b>
  <p>One Sunday a month without cars. Bring chairs.</p>
  <small>Bring a chair</small>
</article>`, starter: `.box {
  padding: 24px;
  color: #10264f;
}
.box b {
}
.box small {
  opacity: 0.75;
}`, test: 'return sheet(".box {\\n  padding: 24px;\\n  background: #d5e3ff;\\n  color: #10264f;\\n}\\n.box b {\\n  color: #9a1c3c;\\n}\\n.box small {\\n  opacity: 0.75;\\n}");', solution: `.box {
  padding: 24px;
  background: #d5e3ff;
  color: #10264f;
}
.box b {
  color: #9a1c3c;
}
.box small {
  opacity: 0.75;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.box\`**: \`24px\` air inside, letters \`hsl(90 60% 18%)\`
- **\`.box small\`**: opacity \`0.8\``, hi: `Ye lines abhi baaki hain:

- **\`.box\`**: andar \`24px\` hawa, akshar \`hsl(90 60% 18%)\`
- **\`.box small\`**: opacity \`0.8\`` }, html: `<article class="box">
  <b>CAT COURT</b>
  <p>Bring the case, bring the cat, bring the vase in pieces.</p>
  <small>File a case</small>
</article>`, starter: `.box {
  background: hsl(90 60% 90%);
}
.box b {
  color: hsl(90 70% 30%);
}
.box small {
}`, test: 'return sheet(".box {\\n  padding: 24px;\\n  background: hsl(90 60% 90%);\\n  color: hsl(90 60% 18%);\\n}\\n.box b {\\n  color: hsl(90 70% 30%);\\n}\\n.box small {\\n  opacity: 0.8;\\n}");', solution: `.box {
  padding: 24px;
  background: hsl(90 60% 90%);
  color: hsl(90 60% 18%);
}
.box b {
  color: hsl(90 70% 30%);
}
.box small {
  opacity: 0.8;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.box\`**: ground \`oklch(0.93 0.05 102)\`
- **\`.box b\`**: letters \`oklch(0.42 0.14 102)\``, hi: `Ye lines abhi baaki hain:

- **\`.box\`**: zameen \`oklch(0.93 0.05 102)\`
- **\`.box b\`**: akshar \`oklch(0.42 0.14 102)\`` }, html: `<article class="box">
  <b>Pulse</b>
  <p>Buses, bridges, air and water on one map.</p>
  <small>Open the map</small>
</article>`, starter: `.box {
  padding: 24px;
  color: oklch(0.3 0.08 102);
}
.box b {
}
.box small {
  opacity: 0.7;
}`, test: 'return sheet(".box {\\n  padding: 24px;\\n  background: oklch(0.93 0.05 102);\\n  color: oklch(0.3 0.08 102);\\n}\\n.box b {\\n  color: oklch(0.42 0.14 102);\\n}\\n.box small {\\n  opacity: 0.7;\\n}");', solution: `.box {
  padding: 24px;
  background: oklch(0.93 0.05 102);
  color: oklch(0.3 0.08 102);
}
.box b {
  color: oklch(0.42 0.14 102);
}
.box small {
  opacity: 0.7;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.box\`**: \`24px\` air inside, letters \`#12202e\`
- **\`.box small\`**: opacity \`0.75\``, hi: `Ye lines abhi baaki hain:

- **\`.box\`**: andar \`24px\` hawa, akshar \`#12202e\`
- **\`.box small\`**: opacity \`0.75\`` }, html: `<article class="box">
  <b>Kitchen Table</b>
  <p>Everything is made from what the market had at five in the morning.</p>
  <small>Keep a chair for me</small>
</article>`, starter: `.box {
  background: rgb(223 222 237);
}
.box b {
  color: #1d4e89;
}
.box small {
}`, test: 'return sheet(".box {\\n  padding: 24px;\\n  background: rgb(223 222 237);\\n  color: #12202e;\\n}\\n.box b {\\n  color: #1d4e89;\\n}\\n.box small {\\n  opacity: 0.75;\\n}");', solution: `.box {
  padding: 24px;
  background: rgb(223 222 237);
  color: #12202e;
}
.box b {
  color: #1d4e89;
}
.box small {
  opacity: 0.75;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.box\`**: \`24px\` air inside, ground \`#e8d6f0\`, letters \`#371645\`
- **\`.box b\`**: letters \`#9a1c3c\`
- **\`.box small\`**: opacity \`0.8\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.box\`**: andar \`24px\` hawa, zameen \`#e8d6f0\`, akshar \`#371645\`
- **\`.box b\`**: akshar \`#9a1c3c\`
- **\`.box small\`**: opacity \`0.8\`` }, html: `<article class="box">
  <b>Drawing Room</b>
  <p>Paper and pencils are here. Bring old clothes.</p>
  <small>Sign up</small>
</article>`, starter: `.box {
  pading: 24px;
  background: #e8d6f0;
  color: #371645;
}
.box b {
  color #9a1c3c;
}
.box small {
  opacity: 0.8;
}`, test: 'return sheet(".box {\\n  padding: 24px;\\n  background: #e8d6f0;\\n  color: #371645;\\n}\\n.box b {\\n  color: #9a1c3c;\\n}\\n.box small {\\n  opacity: 0.8;\\n}");', solution: `.box {
  padding: 24px;
  background: #e8d6f0;
  color: #371645;
}
.box b {
  color: #9a1c3c;
}
.box small {
  opacity: 0.8;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.box\`**: \`24px\` air inside, ground \`hsl(162 60% 90%)\`, letters \`hsl(162 60% 18%)\`
- **\`.box b\`**: letters \`hsl(162 70% 30%)\`
- **\`.box small\`**: opacity \`0.7\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.box\`**: andar \`24px\` hawa, zameen \`hsl(162 60% 90%)\`, akshar \`hsl(162 60% 18%)\`
- **\`.box b\`**: akshar \`hsl(162 70% 30%)\`
- **\`.box small\`**: opacity \`0.7\`` }, html: `<article class="box">
  <b>Lift-off</b>
  <p>the hill opens at four</p>
  <small>Stand on the hill</small>
</article>`, starter: `.box {
  padding: 24px;
  background: "hsl(162 60% 90%)";
  color: hsl(162 60% 18%);
}
.box b {
  color: hsl(162 70% 30%);
}
.box small {
  opacity = 0.7;
}`, test: 'return sheet(".box {\\n  padding: 24px;\\n  background: hsl(162 60% 90%);\\n  color: hsl(162 60% 18%);\\n}\\n.box b {\\n  color: hsl(162 70% 30%);\\n}\\n.box small {\\n  opacity: 0.7;\\n}");', solution: `.box {
  padding: 24px;
  background: hsl(162 60% 90%);
  color: hsl(162 60% 18%);
}
.box b {
  color: hsl(162 70% 30%);
}
.box small {
  opacity: 0.7;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.box\`**: \`24px\` air inside, ground \`oklch(0.93 0.05 170)\`, letters \`oklch(0.3 0.08 170)\`
- **\`.box b\`**: letters \`oklch(0.42 0.14 170)\`
- **\`.box small\`**: opacity \`0.75\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.box\`**: andar \`24px\` hawa, zameen \`oklch(0.93 0.05 170)\`, akshar \`oklch(0.3 0.08 170)\`
- **\`.box b\`**: akshar \`oklch(0.42 0.14 170)\`
- **\`.box small\`**: opacity \`0.75\`` }, html: `<article class="box">
  <b>Red Market</b>
  <p>one street, sixty baskets, no plastic</p>
  <small>Bring a basket</small>
</article>`, starter: `.box {
  pading: 24px;
  background: oklch(0.93 0.05 170);
  color oklch(0.3 0.08 170);
}
.box b {
  color: oklch(0.42 0.14 170);
}
.box small {
  opacity: 0.75;
}`, test: 'return sheet(".box {\\n  padding: 24px;\\n  background: oklch(0.93 0.05 170);\\n  color: oklch(0.3 0.08 170);\\n}\\n.box b {\\n  color: oklch(0.42 0.14 170);\\n}\\n.box small {\\n  opacity: 0.75;\\n}");', solution: `.box {
  padding: 24px;
  background: oklch(0.93 0.05 170);
  color: oklch(0.3 0.08 170);
}
.box b {
  color: oklch(0.42 0.14 170);
}
.box small {
  opacity: 0.75;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.box\`**: \`24px\` air inside, ground \`rgb(219 214 233)\`, letters \`#12202e\`
- **\`.box b\`**: letters \`#1d4e89\`
- **\`.box small\`**: opacity \`0.8\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.box\`**: andar \`24px\` hawa, zameen \`rgb(219 214 233)\`, akshar \`#12202e\`
- **\`.box b\`**: akshar \`#1d4e89\`
- **\`.box small\`**: opacity \`0.8\`` }, html: `<article class="box">
  <b>Paper and Lead</b>
  <p>Pencils, sharpened by hand. Yes, we have a machine. No, we do not use it.</p>
  <small>Bag (5)</small>
</article>`, starter: `.box {
  padding: 24px;
  background: "rgb(219 214 233)";
  color: #12202e;
}
.box b {
  color = #1d4e89;
}
.box small {
  opacity: 0.8;
}`, test: 'return sheet(".box {\\n  padding: 24px;\\n  background: rgb(219 214 233);\\n  color: #12202e;\\n}\\n.box b {\\n  color: #1d4e89;\\n}\\n.box small {\\n  opacity: 0.8;\\n}");', solution: `.box {
  padding: 24px;
  background: rgb(219 214 233);
  color: #12202e;
}
.box b {
  color: #1d4e89;
}
.box small {
  opacity: 0.8;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.box\`**: \`24px\` air inside, ground \`#f0e0c8\`, letters \`#3b2a1a\`
- **\`.box b\`**: letters \`#9a1c3c\`
- **\`.box small\`**: opacity \`0.7\``, hi: `Sab likho:

- **\`.box\`**: andar \`24px\` hawa, zameen \`#f0e0c8\`, akshar \`#3b2a1a\`
- **\`.box b\`**: akshar \`#9a1c3c\`
- **\`.box small\`**: opacity \`0.7\`` }, html: `<article class="box">
  <b>Butterfield</b>
  <p>We fold the dough at two in the night so that you can break it at seven.</p>
  <small>See what is left</small>
</article>`, starter: '', test: 'return sheet(".box {\\n  padding: 24px;\\n  background: #f0e0c8;\\n  color: #3b2a1a;\\n}\\n.box b {\\n  color: #9a1c3c;\\n}\\n.box small {\\n  opacity: 0.7;\\n}");', solution: `.box {
  padding: 24px;
  background: #f0e0c8;
  color: #3b2a1a;
}
.box b {
  color: #9a1c3c;
}
.box small {
  opacity: 0.7;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.box\`**: \`24px\` air inside, ground \`hsl(234 60% 90%)\`, letters \`hsl(234 60% 18%)\`
- **\`.box b\`**: letters \`hsl(234 70% 30%)\`
- **\`.box small\`**: opacity \`0.75\``, hi: `Sab likho:

- **\`.box\`**: andar \`24px\` hawa, zameen \`hsl(234 60% 90%)\`, akshar \`hsl(234 60% 18%)\`
- **\`.box b\`**: akshar \`hsl(234 70% 30%)\`
- **\`.box small\`**: opacity \`0.75\`` }, html: `<article class="box">
  <b>Leaf and Water</b>
  <p>If you cannot pronounce it, it is not in the bottle.</p>
  <small>Read the label</small>
</article>`, starter: '', test: 'return sheet(".box {\\n  padding: 24px;\\n  background: hsl(234 60% 90%);\\n  color: hsl(234 60% 18%);\\n}\\n.box b {\\n  color: hsl(234 70% 30%);\\n}\\n.box small {\\n  opacity: 0.75;\\n}");', solution: `.box {
  padding: 24px;
  background: hsl(234 60% 90%);
  color: hsl(234 60% 18%);
}
.box b {
  color: hsl(234 70% 30%);
}
.box small {
  opacity: 0.75;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.box\`**: \`24px\` air inside, ground \`oklch(0.93 0.05 238)\`, letters \`oklch(0.3 0.08 238)\`
- **\`.box b\`**: letters \`oklch(0.42 0.14 238)\`
- **\`.box small\`**: opacity \`0.8\``, hi: `Sab likho:

- **\`.box\`**: andar \`24px\` hawa, zameen \`oklch(0.93 0.05 238)\`, akshar \`oklch(0.3 0.08 238)\`
- **\`.box b\`**: akshar \`oklch(0.42 0.14 238)\`
- **\`.box small\`**: opacity \`0.8\`` }, html: `<article class="box">
  <b>Dark Valley</b>
  <p>No lamp for thirty kilometres. We bring blankets and a telescope.</p>
  <small>New moon nights only.</small>
</article>`, starter: '', test: 'return sheet(".box {\\n  padding: 24px;\\n  background: oklch(0.93 0.05 238);\\n  color: oklch(0.3 0.08 238);\\n}\\n.box b {\\n  color: oklch(0.42 0.14 238);\\n}\\n.box small {\\n  opacity: 0.8;\\n}");', solution: `.box {
  padding: 24px;
  background: oklch(0.93 0.05 238);
  color: oklch(0.3 0.08 238);
}
.box b {
  color: oklch(0.42 0.14 238);
}
.box small {
  opacity: 0.8;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.box\`**: \`24px\` air inside, ground \`rgb(215 206 229)\`, letters \`#12202e\`
- **\`.box b\`**: letters \`#1d4e89\`
- **\`.box small\`**: opacity \`0.7\``, hi: `Sab likho:

- **\`.box\`**: andar \`24px\` hawa, zameen \`rgb(215 206 229)\`, akshar \`#12202e\`
- **\`.box b\`**: akshar \`#1d4e89\`
- **\`.box small\`**: opacity \`0.7\`` }, html: `<article class="box">
  <b>The Table, issue 9</b>
  <p>Nobody spoke for the first ten minutes. It was the best meeting of the year.</p>
  <small>Whoever pours the tea leads the meeting.</small>
</article>`, starter: '', test: 'return sheet(".box {\\n  padding: 24px;\\n  background: rgb(215 206 229);\\n  color: #12202e;\\n}\\n.box b {\\n  color: #1d4e89;\\n}\\n.box small {\\n  opacity: 0.7;\\n}");', solution: `.box {
  padding: 24px;
  background: rgb(215 206 229);
  color: #12202e;
}
.box b {
  color: #1d4e89;
}
.box small {
  opacity: 0.7;
}`, hint: { en: 'Properties: `padding`, `background`, `color`, `opacity`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `opacity`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.box\`, \`.box b\`, \`.box small\`

The numbers and colours, not in order: \`#0b3954\`, \`#9a1c3c\`, \`#cfe7f2\`, \`0.75\`, \`24px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.box\`, \`.box b\`, \`.box small\`

Number aur rang, bina kram ke: \`#0b3954\`, \`#9a1c3c\`, \`#cfe7f2\`, \`0.75\`, \`24px\`` }, html: `<article class="box">
  <b>Salt Diary</b>
  <p>Day one was fear, day two was soup, and from day three on we were at home.</p>
  <small>The sea does not care about your plans.</small>
</article>`, starter: '', test: 'return sheet(".box {\\n  padding: 24px;\\n  background: #cfe7f2;\\n  color: #0b3954;\\n}\\n.box b {\\n  color: #9a1c3c;\\n}\\n.box small {\\n  opacity: 0.75;\\n}");', solution: `.box {
  padding: 24px;
  background: #cfe7f2;
  color: #0b3954;
}
.box b {
  color: #9a1c3c;
}
.box small {
  opacity: 0.75;
}`, hint: { en: 'First step: **`.box`**: `24px` air inside, ground `#cfe7f2`, letters `#0b3954`', hi: 'Pehla kadam: **`.box`**: andar `24px` hawa, zameen `#cfe7f2`, akshar `#0b3954`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.box\`, \`.box b\`, \`.box small\`

The numbers and colours, not in order: \`0.8\`, \`24px\`, \`hsl(306 60% 18%)\`, \`hsl(306 60% 90%)\`, \`hsl(306 70% 30%)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.box\`, \`.box b\`, \`.box small\`

Number aur rang, bina kram ke: \`0.8\`, \`24px\`, \`hsl(306 60% 18%)\`, \`hsl(306 60% 90%)\`, \`hsl(306 70% 30%)\`` }, html: `<article class="box">
  <b>Tin Roof</b>
  <p>Bands from ten kilometres around you, every Friday as one list.</p>
  <small>Listen now</small>
</article>`, starter: '', test: 'return sheet(".box {\\n  padding: 24px;\\n  background: hsl(306 60% 90%);\\n  color: hsl(306 60% 18%);\\n}\\n.box b {\\n  color: hsl(306 70% 30%);\\n}\\n.box small {\\n  opacity: 0.8;\\n}");', solution: `.box {
  padding: 24px;
  background: hsl(306 60% 90%);
  color: hsl(306 60% 18%);
}
.box b {
  color: hsl(306 70% 30%);
}
.box small {
  opacity: 0.8;
}`, hint: { en: 'First step: **`.box`**: `24px` air inside, ground `hsl(306 60% 90%)`, letters `hsl(306 60% 18%)`', hi: 'Pehla kadam: **`.box`**: andar `24px` hawa, zameen `hsl(306 60% 90%)`, akshar `hsl(306 60% 18%)`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.box\`, \`.box b\`, \`.box small\`

The numbers and colours, not in order: \`0.7\`, \`24px\`, \`oklch(0.3 0.08 306)\`, \`oklch(0.42 0.14 306)\`, \`oklch(0.93 0.05 306)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.box\`, \`.box b\`, \`.box small\`

Number aur rang, bina kram ke: \`0.7\`, \`24px\`, \`oklch(0.3 0.08 306)\`, \`oklch(0.42 0.14 306)\`, \`oklch(0.93 0.05 306)\`` }, html: `<article class="box">
  <b>Fixit</b>
  <p>Something is broken, somebody near you knows how. Coffee is the currency.</p>
  <small>Ask for help</small>
</article>`, starter: '', test: 'return sheet(".box {\\n  padding: 24px;\\n  background: oklch(0.93 0.05 306);\\n  color: oklch(0.3 0.08 306);\\n}\\n.box b {\\n  color: oklch(0.42 0.14 306);\\n}\\n.box small {\\n  opacity: 0.7;\\n}");', solution: `.box {
  padding: 24px;
  background: oklch(0.93 0.05 306);
  color: oklch(0.3 0.08 306);
}
.box b {
  color: oklch(0.42 0.14 306);
}
.box small {
  opacity: 0.7;
}`, hint: { en: 'First step: **`.box`**: `24px` air inside, ground `oklch(0.93 0.05 306)`, letters `oklch(0.3 0.08 306)`', hi: 'Pehla kadam: **`.box`**: andar `24px` hawa, zameen `oklch(0.93 0.05 306)`, akshar `oklch(0.3 0.08 306)`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.box\`, \`.box b\`, \`.box small\`

The numbers and colours, not in order: \`#12202e\`, \`#1d4e89\`, \`0.75\`, \`24px\`, \`rgb(211 198 225)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.box\`, \`.box b\`, \`.box small\`

Number aur rang, bina kram ke: \`#12202e\`, \`#1d4e89\`, \`0.75\`, \`24px\`, \`rgb(211 198 225)\`` }, html: `<article class="box">
  <b>PENCIL BANK</b>
  <p>You leave a pencil, somebody writes with it, you get what they wrote.</p>
  <small>Open an account</small>
</article>`, starter: '', test: 'return sheet(".box {\\n  padding: 24px;\\n  background: rgb(211 198 225);\\n  color: #12202e;\\n}\\n.box b {\\n  color: #1d4e89;\\n}\\n.box small {\\n  opacity: 0.75;\\n}");', solution: `.box {
  padding: 24px;
  background: rgb(211 198 225);
  color: #12202e;
}
.box b {
  color: #1d4e89;
}
.box small {
  opacity: 0.75;
}`, hint: { en: 'First step: **`.box`**: `24px` air inside, ground `rgb(211 198 225)`, letters `#12202e`', hi: 'Pehla kadam: **`.box`**: andar `24px` hawa, zameen `rgb(211 198 225)`, akshar `#12202e`' } } },
  ],
};
