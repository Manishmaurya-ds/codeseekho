export default {
  id: 'css-master-stick',
  title: { en: 'Master: Bars that stay', hi: 'Master: Tike rehne wale bar' },
  blocks: [
    { en: '`position: sticky; top: 0` scrolls along and then sticks. `position: fixed` stays on the screen from the beginning. Give both a ground, or the text shines through.', hi: '`position: sticky; top: 0` scroll hokar chipakta hai. `position: fixed` shuru se screen par. Dono ko zameen do, warna text jhalakta hai.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `header {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 15px 16px;
  background: rgb(255 255 255 / 91%);
  backdrop-filter: blur(27px);
  border-bottom: 1px solid #4a5f7d;
}
.call {
  position: fixed;
  right: 35px;
  bottom: 37px;
  padding: 13px 22px;
  border-radius: 99px;
  background: #4a5f7d;
  color: #ffffff;
  text-align: center;
}`, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #1f2937;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Meridian</header>
<main>
  <p>Bought once, repaired often, given to somebody later.</p>
  <p>Watch, black, ₹18,400. Ring, one line, ₹9,200. Night Jasmine, ₹6,400.</p>
</main>
<a class="call" href="#x">Bag (0)</a>` },
    { how: { en: `- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`1\`, \`15px 16px\` air inside, ground \`rgb(255 255 255 / 91%)\`, what lies behind it gets \`blur(27px)\`, line below \`1px solid #4a5f7d\`
- **\`.call\`**: stays on the screen, \`35px\` from the right, \`37px\` from the bottom, \`13px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#4a5f7d\`, letters \`#ffffff\`, text in the middle`, hi: `- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`1\`, andar \`15px 16px\` hawa, zameen \`rgb(255 255 255 / 91%)\`, peeche wali cheez par \`blur(27px)\`, neeche line \`1px solid #4a5f7d\`
- **\`.call\`**: screen par tika, right se \`35px\`, neeche se \`37px\`, andar \`13px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#4a5f7d\`, akshar \`#ffffff\`, text beech mein` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`1\`, \`12px 16px\` air inside, ground \`#fbf1eb\`, line below \`1px solid #b34a25\`
- **\`.call\`**: stays on the screen, \`14px\` from the right, \`16px\` from the bottom, \`12px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#b34a25\`, letters \`#ffffff\`, text in the middle`, hi: `Teen khaali jagah bharo. Plan:

- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`1\`, andar \`12px 16px\` hawa, zameen \`#fbf1eb\`, neeche line \`1px solid #b34a25\`
- **\`.call\`**: screen par tika, right se \`14px\`, neeche se \`16px\`, andar \`12px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#b34a25\`, akshar \`#ffffff\`, text beech mein` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #4a2415;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Slow Kitchen</header>
<main>
  <p>A course with twelve evenings, one pan, and people who also burn onions.</p>
  <p>Week 1, onions, honestly. Week 6, rice without fear. Week 12, guests.</p>
</main>
<a class="call" href="#x">Join on Thursday</a>`, starter: `header {
  position: sticky;
  ___: 0;
  z-index: 1;
  padding: 12px 16px;
  background: #fbf1eb;
  border-bottom: ___;
}
.call {
  position: fixed;
  right: 14px;
  bottom: 16px;
  padding: 12px 22px;
  ___: 99px;
  background: #b34a25;
  color: #ffffff;
  text-align: center;
}`, test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 1;\\n  padding: 12px 16px;\\n  background: #fbf1eb;\\n  border-bottom: 1px solid #b34a25;\\n}\\n.call {\\n  position: fixed;\\n  right: 14px;\\n  bottom: 16px;\\n  padding: 12px 22px;\\n  border-radius: 99px;\\n  background: #b34a25;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 12px 16px;
  background: #fbf1eb;
  border-bottom: 1px solid #b34a25;
}
.call {
  position: fixed;
  right: 14px;
  bottom: 16px;
  padding: 12px 22px;
  border-radius: 99px;
  background: #b34a25;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `right`, `bottom`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `right`, `bottom`, `border-radius`, `color`, `text-align`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`2\`, \`13px 16px\` air inside, ground \`rgb(255 255 255 / 71%)\`, what lies behind it gets \`blur(7px)\`, line below \`2px solid #d7261b\`
- **\`.call\`**: stays on the screen, distance to the edges \`auto 11px 13px\`, \`13px 22px\` air inside, corners \`14px\`, ground \`#d7261b\`, letters \`#ffffff\`, text in the middle`, hi: `Teen khaali jagah bharo. Plan:

- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`2\`, andar \`13px 16px\` hawa, zameen \`rgb(255 255 255 / 71%)\`, peeche wali cheez par \`blur(7px)\`, neeche line \`2px solid #d7261b\`
- **\`.call\`**: screen par tika, kinaron se \`auto 11px 13px\`, andar \`13px 22px\` hawa, kone \`14px\`, zameen \`#d7261b\`, akshar \`#ffffff\`, text beech mein` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #1f2937;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>City on Foot</header>
<main>
  <p>Walks for people who think they know this city.</p>
  <p>Roofs, who lives above the shops. Signs, letters painted by one family. Trees, older than the station.</p>
</main>
<a class="call" href="#x">Every Sunday at eight, at the old post office.</a>`, starter: `header {
  position: sticky;
  top: 0;
  z-index: 2;
  padding: ___;
  background: rgb(255 255 255 / 71%);
  backdrop-filter: blur(7px);
  border-bottom: 2px solid #d7261b;
}
.call {
  ___: fixed;
  inset: auto 11px 13px;
  padding: 13px 22px;
  border-radius: 14px;
  background: #d7261b;
  color: ___;
  text-align: center;
}`, test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 2;\\n  padding: 13px 16px;\\n  background: rgb(255 255 255 / 71%);\\n  backdrop-filter: blur(7px);\\n  border-bottom: 2px solid #d7261b;\\n}\\n.call {\\n  position: fixed;\\n  inset: auto 11px 13px;\\n  padding: 13px 22px;\\n  border-radius: 14px;\\n  background: #d7261b;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 2;
  padding: 13px 16px;
  background: rgb(255 255 255 / 71%);
  backdrop-filter: blur(7px);
  border-bottom: 2px solid #d7261b;
}
.call {
  position: fixed;
  inset: auto 11px 13px;
  padding: 13px 22px;
  border-radius: 14px;
  background: #d7261b;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `inset`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `inset`, `border-radius`, `color`, `text-align`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`3\`, \`14px 16px\` air inside, ground \`#f3f4f6\`, line below \`3px solid #4a5f7d\`
- **\`.call\`**: stays on the screen, \`16px\` from the left, \`18px\` from the bottom, \`14px 22px\` air inside, corners \`0px\`, ground \`#4a5f7d\`, letters \`#ffffff\`, text in the middle`, hi: `Teen khaali jagah bharo. Plan:

- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`3\`, andar \`14px 16px\` hawa, zameen \`#f3f4f6\`, neeche line \`3px solid #4a5f7d\`
- **\`.call\`**: screen par tika, left se \`16px\`, neeche se \`18px\`, andar \`14px 22px\` hawa, kone \`0px\`, zameen \`#4a5f7d\`, akshar \`#ffffff\`, text beech mein` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #1f2733;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Weather House</header>
<main>
  <p>A small station on a hill, and a room for guests who like clouds.</p>
  <p>Since 1931, every day at seven. Instruments, nine, all repaired twice. View, sometimes.</p>
</main>
<a class="call" href="#x">Visitors on Saturdays, if they can find us.</a>`, starter: `header {
  ___: sticky;
  top: 0;
  z-index: 3;
  padding: 14px 16px;
  background: #f3f4f6;
  ___: 3px solid #4a5f7d;
}
.call {
  position: fixed;
  left: 16px;
  bottom: 18px;
  padding: ___;
  border-radius: 0px;
  background: #4a5f7d;
  color: #ffffff;
  text-align: center;
}`, test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 3;\\n  padding: 14px 16px;\\n  background: #f3f4f6;\\n  border-bottom: 3px solid #4a5f7d;\\n}\\n.call {\\n  position: fixed;\\n  left: 16px;\\n  bottom: 18px;\\n  padding: 14px 22px;\\n  border-radius: 0px;\\n  background: #4a5f7d;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 3;
  padding: 14px 16px;
  background: #f3f4f6;
  border-bottom: 3px solid #4a5f7d;
}
.call {
  position: fixed;
  left: 16px;
  bottom: 18px;
  padding: 14px 22px;
  border-radius: 0px;
  background: #4a5f7d;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `left`, `bottom`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `left`, `bottom`, `border-radius`, `color`, `text-align`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`1\`, \`15px 16px\` air inside, ground \`rgb(255 255 255 / 73%)\`, what lies behind it gets \`blur(9px)\`, line below \`1px solid #4a5f7d\`
- **\`.call\`**: stays on the screen, \`17px\` from the right, \`19px\` from the bottom, \`15px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#4a5f7d\`, letters \`#ffffff\`, text in the middle`, hi: `Teen khaali jagah bharo. Plan:

- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`1\`, andar \`15px 16px\` hawa, zameen \`rgb(255 255 255 / 73%)\`, peeche wali cheez par \`blur(9px)\`, neeche line \`1px solid #4a5f7d\`
- **\`.call\`**: screen par tika, right se \`17px\`, neeche se \`19px\`, andar \`15px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#4a5f7d\`, akshar \`#ffffff\`, text beech mein` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #1f2937;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Hold the Line</header>
<main>
  <p>In a hotel by the river stands an old telephone. It rings on Thursdays.</p>
  <p>The number is known by nine people, we called them all. It is never a wrong number, that is the strange part. The bill is paid in cash, since 1974.</p>
</main>
<a class="call" href="#x">Somebody always picks up.</a>`, starter: `header {
  position: sticky;
  top: 0;
  z-index: ___;
  padding: 15px 16px;
  background: rgb(255 255 255 / 73%);
  backdrop-filter: blur(9px);
  border-bottom: 1px solid #4a5f7d;
}
.call {
  position: ___;
  right: 17px;
  bottom: 19px;
  padding: 15px 22px;
  border-radius: 99px;
  ___: #4a5f7d;
  color: #ffffff;
  text-align: center;
}`, test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 1;\\n  padding: 15px 16px;\\n  background: rgb(255 255 255 / 73%);\\n  backdrop-filter: blur(9px);\\n  border-bottom: 1px solid #4a5f7d;\\n}\\n.call {\\n  position: fixed;\\n  right: 17px;\\n  bottom: 19px;\\n  padding: 15px 22px;\\n  border-radius: 99px;\\n  background: #4a5f7d;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 15px 16px;
  background: rgb(255 255 255 / 73%);
  backdrop-filter: blur(9px);
  border-bottom: 1px solid #4a5f7d;
}
.call {
  position: fixed;
  right: 17px;
  bottom: 19px;
  padding: 15px 22px;
  border-radius: 99px;
  background: #4a5f7d;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `right`, `bottom`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `right`, `bottom`, `border-radius`, `color`, `text-align`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`header\`**: \`0\` from the top, \`16px 16px\` air inside, line below \`2px solid #0f7f69\`
- **\`.call\`**: distance to the edges \`auto 14px 16px\`, corners \`14px\`, letters \`#ffffff\``, hi: `Ye lines abhi baaki hain:

- **\`header\`**: upar se \`0\`, andar \`16px 16px\` hawa, neeche line \`2px solid #0f7f69\`
- **\`.call\`**: kinaron se \`auto 14px 16px\`, kone \`14px\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #0f3d36;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Pantry</header>
<main>
  <p>Take a photo of the shelf. Pantry tells you what to cook before it goes bad.</p>
  <p>9 meals, from what you have. 1 list, for the whole family. ₹1,900, not thrown away.</p>
</main>
<a class="call" href="#x">Get the app</a>`, starter: `header {
  position: sticky;
  z-index: 2;
  background: #eefaf5;
}
.call {
  position: fixed;
  padding: 12px 22px;
  background: #0f7f69;
  text-align: center;
}`, test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 2;\\n  padding: 16px 16px;\\n  background: #eefaf5;\\n  border-bottom: 2px solid #0f7f69;\\n}\\n.call {\\n  position: fixed;\\n  inset: auto 14px 16px;\\n  padding: 12px 22px;\\n  border-radius: 14px;\\n  background: #0f7f69;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 2;
  padding: 16px 16px;
  background: #eefaf5;
  border-bottom: 2px solid #0f7f69;
}
.call {
  position: fixed;
  inset: auto 14px 16px;
  padding: 12px 22px;
  border-radius: 14px;
  background: #0f7f69;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `inset`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `inset`, `border-radius`, `color`, `text-align`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`header\`**: sticks while scrolling, layer \`3\`, ground \`rgb(255 255 255 / 75%)\`, line below \`3px solid #8ea2ff\`
- **\`.call\`**: \`19px\` from the left, \`13px 22px\` air inside, ground \`#8ea2ff\`, text in the middle`, hi: `Ye lines abhi baaki hain:

- **\`header\`**: scroll par chipka, layer \`3\`, zameen \`rgb(255 255 255 / 75%)\`, neeche line \`3px solid #8ea2ff\`
- **\`.call\`**: left se \`19px\`, andar \`13px 22px\` hawa, zameen \`#8ea2ff\`, text beech mein` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #1f2937;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Launchpad</header>
<main>
  <p>Countdown, weather and the best hill to stand on.</p>
  <p>T-4 days, until the next one. 80%, chance of clear sky. 3 hills, close to you.</p>
</main>
<a class="call" href="#x">Remind me</a>`, starter: `header {
  top: 0;
  padding: 17px 16px;
  backdrop-filter: blur(11px);
}
.call {
  position: fixed;
  bottom: 21px;
  border-radius: 0px;
  color: #0d1030;
}`, test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 3;\\n  padding: 17px 16px;\\n  background: rgb(255 255 255 / 75%);\\n  backdrop-filter: blur(11px);\\n  border-bottom: 3px solid #8ea2ff;\\n}\\n.call {\\n  position: fixed;\\n  left: 19px;\\n  bottom: 21px;\\n  padding: 13px 22px;\\n  border-radius: 0px;\\n  background: #8ea2ff;\\n  color: #0d1030;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 3;
  padding: 17px 16px;
  background: rgb(255 255 255 / 75%);
  backdrop-filter: blur(11px);
  border-bottom: 3px solid #8ea2ff;
}
.call {
  position: fixed;
  left: 19px;
  bottom: 21px;
  padding: 13px 22px;
  border-radius: 0px;
  background: #8ea2ff;
  color: #0d1030;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `left`, `bottom`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `left`, `bottom`, `border-radius`, `color`, `text-align`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`header\`**: \`0\` from the top, \`12px 16px\` air inside, line below \`1px solid #3c7a45\`
- **\`.call\`**: \`20px\` from the right, \`14px 22px\` air inside, ground \`#3c7a45\`, text in the middle`, hi: `Ye lines abhi baaki hain:

- **\`header\`**: upar se \`0\`, andar \`12px 16px\` hawa, neeche line \`1px solid #3c7a45\`
- **\`.call\`**: right se \`20px\`, andar \`14px 22px\` hawa, zameen \`#3c7a45\`, text beech mein` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #1f3324;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>RICE NOT NICE</header>
<main>
  <p>We spend nothing on the bag. Look at it.</p>
  <p>1 kg, ₹90. 5 kg, ₹430. 25 kg, bring a friend.</p>
</main>
<a class="call" href="#x">Take a bag</a>`, starter: `header {
  position: sticky;
  z-index: 1;
  background: #f1f5ec;
}
.call {
  position: fixed;
  bottom: 22px;
  border-radius: 99px;
  color: #ffffff;
}`, test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 1;\\n  padding: 12px 16px;\\n  background: #f1f5ec;\\n  border-bottom: 1px solid #3c7a45;\\n}\\n.call {\\n  position: fixed;\\n  right: 20px;\\n  bottom: 22px;\\n  padding: 14px 22px;\\n  border-radius: 99px;\\n  background: #3c7a45;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 12px 16px;
  background: #f1f5ec;
  border-bottom: 1px solid #3c7a45;
}
.call {
  position: fixed;
  right: 20px;
  bottom: 22px;
  padding: 14px 22px;
  border-radius: 99px;
  background: #3c7a45;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `right`, `bottom`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `right`, `bottom`, `border-radius`, `color`, `text-align`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`header\`**: sticks while scrolling, layer \`2\`, ground \`rgb(255 255 255 / 77%)\`, line below \`2px solid #8ea2ff\`
- **\`.call\`**: distance to the edges \`auto 17px 19px\`, corners \`14px\`, letters \`#0d1030\``, hi: `Ye lines abhi baaki hain:

- **\`header\`**: scroll par chipka, layer \`2\`, zameen \`rgb(255 255 255 / 77%)\`, neeche line \`2px solid #8ea2ff\`
- **\`.call\`**: kinaron se \`auto 17px 19px\`, kone \`14px\`, akshar \`#0d1030\`` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #1f2937;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Orbit</header>
<main>
  <p>A glass dome in the desert, four beds, one telescope.</p>
  <p>18°, at night. 4,000, stars without a lamp. 1, fox, visits at two.</p>
</main>
<a class="call" href="#x">Look for a free night</a>`, starter: `header {
  top: 0;
  padding: 13px 16px;
  backdrop-filter: blur(13px);
}
.call {
  position: fixed;
  padding: 15px 22px;
  background: #8ea2ff;
  text-align: center;
}`, test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 2;\\n  padding: 13px 16px;\\n  background: rgb(255 255 255 / 77%);\\n  backdrop-filter: blur(13px);\\n  border-bottom: 2px solid #8ea2ff;\\n}\\n.call {\\n  position: fixed;\\n  inset: auto 17px 19px;\\n  padding: 15px 22px;\\n  border-radius: 14px;\\n  background: #8ea2ff;\\n  color: #0d1030;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 2;
  padding: 13px 16px;
  background: rgb(255 255 255 / 77%);
  backdrop-filter: blur(13px);
  border-bottom: 2px solid #8ea2ff;
}
.call {
  position: fixed;
  inset: auto 17px 19px;
  padding: 15px 22px;
  border-radius: 14px;
  background: #8ea2ff;
  color: #0d1030;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `inset`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `inset`, `border-radius`, `color`, `text-align`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`3\`, \`14px 16px\` air inside, ground \`#0c1f1a\`, line below \`3px solid #5fd3a2\`
- **\`.call\`**: stays on the screen, \`22px\` from the left, \`24px\` from the bottom, \`12px 22px\` air inside, corners \`0px\`, ground \`#5fd3a2\`, letters \`#06231a\`, text in the middle`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`3\`, andar \`14px 16px\` hawa, zameen \`#0c1f1a\`, neeche line \`3px solid #5fd3a2\`
- **\`.call\`**: screen par tika, left se \`22px\`, neeche se \`24px\`, andar \`12px 22px\` hawa, kone \`0px\`, zameen \`#5fd3a2\`, akshar \`#06231a\`, text beech mein` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #e4f3ec;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Altitude</header>
<main>
  <p>Weather for each hour and each hundred metres.</p>
  <p>06:00, clear, minus four. 11:00, clouds from the west. 14:00, be down by now.</p>
</main>
<a class="call" href="#x">Check a mountain</a>`, starter: `header {
  position: sticky;
  tops: 0;
  z-index: 3;
  padding: 14px 16px;
  background: #0c1f1a;
  border-bottom: 3px solid #5fd3a2;
}
.call {
  position: fixed;
  left: 22px;
  bottom 24px;
  padding: 12px 22px;
  border-radius: 0px;
  background: #5fd3a2;
  color: #06231a;
  text-align: center;
}`, test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 3;\\n  padding: 14px 16px;\\n  background: #0c1f1a;\\n  border-bottom: 3px solid #5fd3a2;\\n}\\n.call {\\n  position: fixed;\\n  left: 22px;\\n  bottom: 24px;\\n  padding: 12px 22px;\\n  border-radius: 0px;\\n  background: #5fd3a2;\\n  color: #06231a;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 3;
  padding: 14px 16px;
  background: #0c1f1a;
  border-bottom: 3px solid #5fd3a2;
}
.call {
  position: fixed;
  left: 22px;
  bottom: 24px;
  padding: 12px 22px;
  border-radius: 0px;
  background: #5fd3a2;
  color: #06231a;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `left`, `bottom`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `left`, `bottom`, `border-radius`, `color`, `text-align`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`1\`, \`15px 16px\` air inside, ground \`rgb(255 255 255 / 79%)\`, what lies behind it gets \`blur(15px)\`, line below \`1px solid #c92a5f\`
- **\`.call\`**: stays on the screen, \`23px\` from the right, \`25px\` from the bottom, \`13px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#c92a5f\`, letters \`#ffffff\`, text in the middle`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`1\`, andar \`15px 16px\` hawa, zameen \`rgb(255 255 255 / 79%)\`, peeche wali cheez par \`blur(15px)\`, neeche line \`1px solid #c92a5f\`
- **\`.call\`**: screen par tika, right se \`23px\`, neeche se \`25px\`, andar \`13px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#c92a5f\`, akshar \`#ffffff\`, text beech mein` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #1f2937;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Studio Fern</header>
<main>
  <p>One treatment at a time, one person at a time.</p>
  <p>Hands, forty minutes, ₹900. Face, one hour, ₹1,600. Only the chair and tea, ₹300.</p>
</main>
<a class="call" href="#x">Choose an hour</a>`, starter: `header {
  position: sticky;
  top: "0";
  z-index: 1;
  padding: 15px 16px;
  background: rgb(255 255 255 / 79%);
  backdrop-filter: blur(15px);
  border-bottom: 1px solid #c92a5f;
}
.call {
  position: fixed;
  right: 23px;
  bottom = 25px;
  padding: 13px 22px;
  border-radius: 99px;
  background: #c92a5f;
  color: #ffffff;
  text-align: center;
}`, test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 1;\\n  padding: 15px 16px;\\n  background: rgb(255 255 255 / 79%);\\n  backdrop-filter: blur(15px);\\n  border-bottom: 1px solid #c92a5f;\\n}\\n.call {\\n  position: fixed;\\n  right: 23px;\\n  bottom: 25px;\\n  padding: 13px 22px;\\n  border-radius: 99px;\\n  background: #c92a5f;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 15px 16px;
  background: rgb(255 255 255 / 79%);
  backdrop-filter: blur(15px);
  border-bottom: 1px solid #c92a5f;
}
.call {
  position: fixed;
  right: 23px;
  bottom: 25px;
  padding: 13px 22px;
  border-radius: 99px;
  background: #c92a5f;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `right`, `bottom`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `right`, `bottom`, `border-radius`, `color`, `text-align`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`2\`, \`16px 16px\` air inside, ground \`#ffffff\`, line below \`2px solid #d7261b\`
- **\`.call\`**: stays on the screen, distance to the edges \`auto 20px 22px\`, \`14px 22px\` air inside, corners \`14px\`, ground \`#d7261b\`, letters \`#ffffff\`, text in the middle`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`2\`, andar \`16px 16px\` hawa, zameen \`#ffffff\`, neeche line \`2px solid #d7261b\`
- **\`.call\`**: screen par tika, kinaron se \`auto 20px 22px\`, andar \`14px 22px\` hawa, kone \`14px\`, zameen \`#d7261b\`, akshar \`#ffffff\`, text beech mein` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #111111;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Quiet Desk</header>
<main>
  <p>No calls, no music. The rule is on the door and in our faces.</p>
  <p>An hour, ₹80. A day with tea, ₹450. A month, your own lamp, ₹7,900.</p>
</main>
<a class="call" href="#x">Take a table</a>`, starter: `header {
  position: sticky;
  top: 0;
  z-index: 2;
  padding 16px 16px;
  background: #ffffff;
  border-bottom: 2px solid #d7261b;
}
.call {
  position: fixed;
  inset: auto 20px 22px;
  padding: 14px 22px;
  border-radius: 14px;
  bacground: #d7261b;
  color: #ffffff;
  text-align: center;
}`, test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 2;\\n  padding: 16px 16px;\\n  background: #ffffff;\\n  border-bottom: 2px solid #d7261b;\\n}\\n.call {\\n  position: fixed;\\n  inset: auto 20px 22px;\\n  padding: 14px 22px;\\n  border-radius: 14px;\\n  background: #d7261b;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 2;
  padding: 16px 16px;
  background: #ffffff;
  border-bottom: 2px solid #d7261b;
}
.call {
  position: fixed;
  inset: auto 20px 22px;
  padding: 14px 22px;
  border-radius: 14px;
  background: #d7261b;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `inset`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `inset`, `border-radius`, `color`, `text-align`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`3\`, \`17px 16px\` air inside, ground \`rgb(255 255 255 / 81%)\`, what lies behind it gets \`blur(17px)\`, line below \`3px solid #0f7f69\`
- **\`.call\`**: stays on the screen, \`25px\` from the left, \`27px\` from the bottom, \`15px 22px\` air inside, corners \`0px\`, ground \`#0f7f69\`, letters \`#ffffff\`, text in the middle`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`3\`, andar \`17px 16px\` hawa, zameen \`rgb(255 255 255 / 81%)\`, peeche wali cheez par \`blur(17px)\`, neeche line \`3px solid #0f7f69\`
- **\`.call\`**: screen par tika, left se \`25px\`, neeche se \`27px\`, andar \`15px 22px\` hawa, kone \`0px\`, zameen \`#0f7f69\`, akshar \`#ffffff\`, text beech mein` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #1f2937;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Hack the Drain</header>
<main>
  <p>48 hours for the smallest problem of the city</p>
  <p>Sat, Find it. Sun, Fix it. Mon, It still works.</p>
</main>
<a class="call" href="#x">Bring your team</a>`, starter: `header {
  position: sticky;
  top: 0;
  z-index: 3;
  padding = 17px 16px;
  background: rgb(255 255 255 / 81%);
  backdrop-filter: blur(17px);
  border-bottom: 3px solid #0f7f69;
}
.call {
  position: fixed;
  left: 25px;
  bottom: 27px;
  padding: 15px 22px;
  border-radius: "0px";
  background: #0f7f69;
  color: #ffffff;
  text-align: center;
}`, test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 3;\\n  padding: 17px 16px;\\n  background: rgb(255 255 255 / 81%);\\n  backdrop-filter: blur(17px);\\n  border-bottom: 3px solid #0f7f69;\\n}\\n.call {\\n  position: fixed;\\n  left: 25px;\\n  bottom: 27px;\\n  padding: 15px 22px;\\n  border-radius: 0px;\\n  background: #0f7f69;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 3;
  padding: 17px 16px;
  background: rgb(255 255 255 / 81%);
  backdrop-filter: blur(17px);
  border-bottom: 3px solid #0f7f69;
}
.call {
  position: fixed;
  left: 25px;
  bottom: 27px;
  padding: 15px 22px;
  border-radius: 0px;
  background: #0f7f69;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `left`, `bottom`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `left`, `bottom`, `border-radius`, `color`, `text-align`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`1\`, \`12px 16px\` air inside, ground \`#f3f4f6\`, line below \`1px solid #4a5f7d\`
- **\`.call\`**: stays on the screen, \`26px\` from the right, \`28px\` from the bottom, \`12px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#4a5f7d\`, letters \`#ffffff\`, text in the middle`, hi: `Sab likho:

- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`1\`, andar \`12px 16px\` hawa, zameen \`#f3f4f6\`, neeche line \`1px solid #4a5f7d\`
- **\`.call\`**: screen par tika, right se \`26px\`, neeche se \`28px\`, andar \`12px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#4a5f7d\`, akshar \`#ffffff\`, text beech mein` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #1f2733;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Meridian</header>
<main>
  <p>Bought once, repaired often, given to somebody later.</p>
  <p>Watch, black, ₹18,400. Ring, one line, ₹9,200. Night Jasmine, ₹6,400.</p>
</main>
<a class="call" href="#x">Bag (0)</a>`, starter: '', test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 1;\\n  padding: 12px 16px;\\n  background: #f3f4f6;\\n  border-bottom: 1px solid #4a5f7d;\\n}\\n.call {\\n  position: fixed;\\n  right: 26px;\\n  bottom: 28px;\\n  padding: 12px 22px;\\n  border-radius: 99px;\\n  background: #4a5f7d;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 12px 16px;
  background: #f3f4f6;
  border-bottom: 1px solid #4a5f7d;
}
.call {
  position: fixed;
  right: 26px;
  bottom: 28px;
  padding: 12px 22px;
  border-radius: 99px;
  background: #4a5f7d;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `right`, `bottom`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `right`, `bottom`, `border-radius`, `color`, `text-align`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`2\`, \`13px 16px\` air inside, ground \`rgb(255 255 255 / 83%)\`, what lies behind it gets \`blur(19px)\`, line below \`2px solid #b34a25\`
- **\`.call\`**: stays on the screen, distance to the edges \`auto 23px 25px\`, \`13px 22px\` air inside, corners \`14px\`, ground \`#b34a25\`, letters \`#ffffff\`, text in the middle`, hi: `Sab likho:

- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`2\`, andar \`13px 16px\` hawa, zameen \`rgb(255 255 255 / 83%)\`, peeche wali cheez par \`blur(19px)\`, neeche line \`2px solid #b34a25\`
- **\`.call\`**: screen par tika, kinaron se \`auto 23px 25px\`, andar \`13px 22px\` hawa, kone \`14px\`, zameen \`#b34a25\`, akshar \`#ffffff\`, text beech mein` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #1f2937;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Morning Box</header>
<main>
  <p>We hang it on your door at half past six and run away.</p>
  <p>Croissants, ₹260. Coffee for two, ₹180. Everything, ₹560.</p>
</main>
<a class="call" href="#x">Order (1)</a>`, starter: '', test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 2;\\n  padding: 13px 16px;\\n  background: rgb(255 255 255 / 83%);\\n  backdrop-filter: blur(19px);\\n  border-bottom: 2px solid #b34a25;\\n}\\n.call {\\n  position: fixed;\\n  inset: auto 23px 25px;\\n  padding: 13px 22px;\\n  border-radius: 14px;\\n  background: #b34a25;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 2;
  padding: 13px 16px;
  background: rgb(255 255 255 / 83%);
  backdrop-filter: blur(19px);
  border-bottom: 2px solid #b34a25;
}
.call {
  position: fixed;
  inset: auto 23px 25px;
  padding: 13px 22px;
  border-radius: 14px;
  background: #b34a25;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `inset`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `inset`, `border-radius`, `color`, `text-align`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`3\`, \`14px 16px\` air inside, ground \`#f7f1fa\`, line below \`3px solid #8a35a8\`
- **\`.call\`**: stays on the screen, \`28px\` from the left, \`30px\` from the bottom, \`14px 22px\` air inside, corners \`0px\`, ground \`#8a35a8\`, letters \`#ffffff\`, text in the middle`, hi: `Sab likho:

- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`3\`, andar \`14px 16px\` hawa, zameen \`#f7f1fa\`, neeche line \`3px solid #8a35a8\`
- **\`.call\`**: screen par tika, left se \`28px\`, neeche se \`30px\`, andar \`14px 22px\` hawa, kone \`0px\`, zameen \`#8a35a8\`, akshar \`#ffffff\`, text beech mein` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #371645;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Maison Dusk</header>
<main>
  <p>Jasmine, cedar, and the air after a storm.</p>
  <p>First, green stem. Then, a lot of jasmine. Last, warm wood.</p>
</main>
<a class="call" href="#x">Send me a sample</a>`, starter: '', test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 3;\\n  padding: 14px 16px;\\n  background: #f7f1fa;\\n  border-bottom: 3px solid #8a35a8;\\n}\\n.call {\\n  position: fixed;\\n  left: 28px;\\n  bottom: 30px;\\n  padding: 14px 22px;\\n  border-radius: 0px;\\n  background: #8a35a8;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 3;
  padding: 14px 16px;
  background: #f7f1fa;
  border-bottom: 3px solid #8a35a8;
}
.call {
  position: fixed;
  left: 28px;
  bottom: 30px;
  padding: 14px 22px;
  border-radius: 0px;
  background: #8a35a8;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `left`, `bottom`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `border-bottom`, `left`, `bottom`, `border-radius`, `color`, `text-align`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`1\`, \`15px 16px\` air inside, ground \`rgb(255 255 255 / 85%)\`, what lies behind it gets \`blur(21px)\`, line below \`1px solid #0f7ea8\`
- **\`.call\`**: stays on the screen, \`29px\` from the right, \`31px\` from the bottom, \`15px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#0f7ea8\`, letters \`#ffffff\`, text in the middle`, hi: `Sab likho:

- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`1\`, andar \`15px 16px\` hawa, zameen \`rgb(255 255 255 / 85%)\`, peeche wali cheez par \`blur(21px)\`, neeche line \`1px solid #0f7ea8\`
- **\`.call\`**: screen par tika, right se \`29px\`, neeche se \`31px\`, andar \`15px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#0f7ea8\`, akshar \`#ffffff\`, text beech mein` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #1f2937;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>House Tidewater</header>
<main>
  <p>Eleven rooms, one long table, and a beach that nobody has found yet.</p>
  <p>Rooms, all with sea, two with a bathtub. Kitchen, fish until ten, stories until late. Way, forty minutes from the airport by boat.</p>
</main>
<a class="call" href="#x">Write to us, we answer in the evening.</a>`, starter: '', test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 1;\\n  padding: 15px 16px;\\n  background: rgb(255 255 255 / 85%);\\n  backdrop-filter: blur(21px);\\n  border-bottom: 1px solid #0f7ea8;\\n}\\n.call {\\n  position: fixed;\\n  right: 29px;\\n  bottom: 31px;\\n  padding: 15px 22px;\\n  border-radius: 99px;\\n  background: #0f7ea8;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 15px 16px;
  background: rgb(255 255 255 / 85%);
  backdrop-filter: blur(21px);
  border-bottom: 1px solid #0f7ea8;
}
.call {
  position: fixed;
  right: 29px;
  bottom: 31px;
  padding: 15px 22px;
  border-radius: 99px;
  background: #0f7ea8;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'Properties: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `right`, `bottom`, `border-radius`, `color`, `text-align`', hi: 'Ye properties lagengi: `position`, `top`, `z-index`, `padding`, `background`, `backdrop-filter`, `border-bottom`, `right`, `bottom`, `border-radius`, `color`, `text-align`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`header\`, \`.call\`

The numbers and colours, not in order: \`#06231a\`, \`#0c1f1a\`, \`#5fd3a2\`, \`0\`, \`12px 22px\`, \`14px\`, \`16px 16px\`, \`2\`, \`2px solid #5fd3a2\`, \`auto 26px 28px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`header\`, \`.call\`

Number aur rang, bina kram ke: \`#06231a\`, \`#0c1f1a\`, \`#5fd3a2\`, \`0\`, \`12px 22px\`, \`14px\`, \`16px 16px\`, \`2\`, \`2px solid #5fd3a2\`, \`auto 26px 28px\`` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #e4f3ec;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Moss and Fern</header>
<main>
  <p>Six cabins between old trees. The wifi is at the gate and stays there.</p>
  <p>Cabin, stove, bed, silence. Walk, marked with blue stones. Night, you will hear the owl.</p>
</main>
<a class="call" href="#x">Two nights at least, dogs welcome.</a>`, starter: '', test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 2;\\n  padding: 16px 16px;\\n  background: #0c1f1a;\\n  border-bottom: 2px solid #5fd3a2;\\n}\\n.call {\\n  position: fixed;\\n  inset: auto 26px 28px;\\n  padding: 12px 22px;\\n  border-radius: 14px;\\n  background: #5fd3a2;\\n  color: #06231a;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 2;
  padding: 16px 16px;
  background: #0c1f1a;
  border-bottom: 2px solid #5fd3a2;
}
.call {
  position: fixed;
  inset: auto 26px 28px;
  padding: 12px 22px;
  border-radius: 14px;
  background: #5fd3a2;
  color: #06231a;
  text-align: center;
}`, hint: { en: 'First step: **`header`**: sticks while scrolling, `0` from the top, layer `2`, `16px 16px` air inside, ground `#0c1f1a`, line below `2px solid #5fd3a2`', hi: 'Pehla kadam: **`header`**: scroll par chipka, upar se `0`, layer `2`, andar `16px 16px` hawa, zameen `#0c1f1a`, neeche line `2px solid #5fd3a2`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`header\`, \`.call\`

The numbers and colours, not in order: \`#3c7a45\`, \`#ffffff\`, \`0\`, \`0px\`, \`13px 22px\`, \`17px 16px\`, \`3\`, \`31px\`, \`33px\`, \`3px solid #3c7a45\`, \`blur(23px)\`, \`rgb(255 255 255 / 87%)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`header\`, \`.call\`

Number aur rang, bina kram ke: \`#3c7a45\`, \`#ffffff\`, \`0\`, \`0px\`, \`13px 22px\`, \`17px 16px\`, \`3\`, \`31px\`, \`33px\`, \`3px solid #3c7a45\`, \`blur(23px)\`, \`rgb(255 255 255 / 87%)\`` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #1f2937;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Green Letters</header>
<main>
  <p>A botanist and a postman made a list. The postman knew more.</p>
  <p>The oldest one stands behind the bank, nobody watered it. Two of them bloom at night, bring a lamp. One is missing since March, we asked the city why.</p>
</main>
<a class="call" href="#x">Trees are slow news.</a>`, starter: '', test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 3;\\n  padding: 17px 16px;\\n  background: rgb(255 255 255 / 87%);\\n  backdrop-filter: blur(23px);\\n  border-bottom: 3px solid #3c7a45;\\n}\\n.call {\\n  position: fixed;\\n  left: 31px;\\n  bottom: 33px;\\n  padding: 13px 22px;\\n  border-radius: 0px;\\n  background: #3c7a45;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 3;
  padding: 17px 16px;
  background: rgb(255 255 255 / 87%);
  backdrop-filter: blur(23px);
  border-bottom: 3px solid #3c7a45;
}
.call {
  position: fixed;
  left: 31px;
  bottom: 33px;
  padding: 13px 22px;
  border-radius: 0px;
  background: #3c7a45;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'First step: **`header`**: sticks while scrolling, `0` from the top, layer `3`, `17px 16px` air inside, ground `rgb(255 255 255 / 87%)`, what lies behind it gets `blur(23px)`, line below `3px solid #3c7a45`', hi: 'Pehla kadam: **`header`**: scroll par chipka, upar se `0`, layer `3`, andar `17px 16px` hawa, zameen `rgb(255 255 255 / 87%)`, peeche wali cheez par `blur(23px)`, neeche line `3px solid #3c7a45`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`header\`, \`.call\`

The numbers and colours, not in order: \`#b34a25\`, \`#fbf1eb\`, \`#ffffff\`, \`0\`, \`1\`, \`12px 16px\`, \`14px 22px\`, \`1px solid #b34a25\`, \`32px\`, \`34px\`, \`99px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`header\`, \`.call\`

Number aur rang, bina kram ke: \`#b34a25\`, \`#fbf1eb\`, \`#ffffff\`, \`0\`, \`1\`, \`12px 16px\`, \`14px 22px\`, \`1px solid #b34a25\`, \`32px\`, \`34px\`, \`99px\`` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #4a2415;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Good Hands</header>
<main>
  <p>A workshop with four hundred tools and one rule: put it back.</p>
  <p>Every nail has a name, written by three generations. Apprentices sweep for a year, then they understand. The oldest saw is the sharpest, ask why.</p>
</main>
<a class="call" href="#x">A tool is a sentence that somebody finished before you.</a>`, starter: '', test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 1;\\n  padding: 12px 16px;\\n  background: #fbf1eb;\\n  border-bottom: 1px solid #b34a25;\\n}\\n.call {\\n  position: fixed;\\n  right: 32px;\\n  bottom: 34px;\\n  padding: 14px 22px;\\n  border-radius: 99px;\\n  background: #b34a25;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 12px 16px;
  background: #fbf1eb;
  border-bottom: 1px solid #b34a25;
}
.call {
  position: fixed;
  right: 32px;
  bottom: 34px;
  padding: 14px 22px;
  border-radius: 99px;
  background: #b34a25;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'First step: **`header`**: sticks while scrolling, `0` from the top, layer `1`, `12px 16px` air inside, ground `#fbf1eb`, line below `1px solid #b34a25`', hi: 'Pehla kadam: **`header`**: scroll par chipka, upar se `0`, layer `1`, andar `12px 16px` hawa, zameen `#fbf1eb`, neeche line `1px solid #b34a25`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`header\`, \`.call\`

The numbers and colours, not in order: \`#8a35a8\`, \`#ffffff\`, \`0\`, \`13px 16px\`, \`14px\`, \`15px 22px\`, \`2\`, \`2px solid #8a35a8\`, \`auto 29px 31px\`, \`blur(25px)\`, \`rgb(255 255 255 / 89%)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`header\`, \`.call\`

Number aur rang, bina kram ke: \`#8a35a8\`, \`#ffffff\`, \`0\`, \`13px 16px\`, \`14px\`, \`15px 22px\`, \`2\`, \`2px solid #8a35a8\`, \`auto 29px 31px\`, \`blur(25px)\`, \`rgb(255 255 255 / 89%)\`` }, html: `<style data-cs>
@layer base {
  main {
    height: 900px;
    padding: 16px;
  }
  header, main {
    color: #1f2937;
    font: 17px/1.5 system-ui, sans-serif;
  }
  header {
    font-weight: 800;
  }
  .call {
    font: 700 16px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<header>Letterbox</header>
<main>
  <p>One letter a month, a real stamp, and nobody can see if you are online.</p>
  <p>10 letters, a year. 41 countries, one language of paper. Slowly, is fine.</p>
</main>
<a class="call" href="#x">Find a pen friend</a>`, starter: '', test: 'return sheet("header {\\n  position: sticky;\\n  top: 0;\\n  z-index: 2;\\n  padding: 13px 16px;\\n  background: rgb(255 255 255 / 89%);\\n  backdrop-filter: blur(25px);\\n  border-bottom: 2px solid #8a35a8;\\n}\\n.call {\\n  position: fixed;\\n  inset: auto 29px 31px;\\n  padding: 15px 22px;\\n  border-radius: 14px;\\n  background: #8a35a8;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `header {
  position: sticky;
  top: 0;
  z-index: 2;
  padding: 13px 16px;
  background: rgb(255 255 255 / 89%);
  backdrop-filter: blur(25px);
  border-bottom: 2px solid #8a35a8;
}
.call {
  position: fixed;
  inset: auto 29px 31px;
  padding: 15px 22px;
  border-radius: 14px;
  background: #8a35a8;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'First step: **`header`**: sticks while scrolling, `0` from the top, layer `2`, `13px 16px` air inside, ground `rgb(255 255 255 / 89%)`, what lies behind it gets `blur(25px)`, line below `2px solid #8a35a8`', hi: 'Pehla kadam: **`header`**: scroll par chipka, upar se `0`, layer `2`, andar `13px 16px` hawa, zameen `rgb(255 255 255 / 89%)`, peeche wali cheez par `blur(25px)`, neeche line `2px solid #8a35a8`' } } },
  ],
};
