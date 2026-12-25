export default {
  id: 'css-master-pseudo',
  title: { en: 'Master: Things that are not in the HTML', hi: 'Master: Cheezein jo HTML mein nahi' },
  blocks: [
    { en: '`::before` and `::after` make a box in front of or behind the content. They need `content`, even an empty one: `content: ""`.', hi: '`::before` aur `::after` content se pehle ya baad mein box banate hain. `content` zaroori hai, khaali bhi: `content: ""`.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.t::before {
  content: " ★";
  color: #0f7f69;
}
.q::before {
  content: "“";
  color: #0f7f69;
  font-size: 57px;
  line-height: 0;
}
.q::after {
  content: " (!)";
}`, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: Georgia, serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Leaf and Water</h2>
<p class="q">If you cannot pronounce it, it is not in the bottle.</p>` },
    { how: { en: `- **\`.t::before\`**: content \`" ★"\`, letters \`#0f7f69\`
- **\`.q::before\`**: content \`"“"\`, letters \`#0f7f69\`, letters \`57px\` big, line height \`0\`
- **\`.q::after\`**: content \`" (!)"\``, hi: `- **\`.t::before\`**: content \`" ★"\`, akshar \`#0f7f69\`
- **\`.q::before\`**: content \`"“"\`, akshar \`#0f7f69\`, akshar \`57px\` bade, line height \`0\`
- **\`.q::after\`**: content \`" (!)"\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.t::after\`**: content \`""\`, a line of its own (block), \`50px\` wide, \`3px\` high, \`8px\` distance above, ground \`#3c7a45\`
- **\`.q::before\`**: content \`"“"\`, letters \`#3c7a45\`, letters \`36px\` big, line height \`0\`
- **\`.q::after\`**: content \`"”"\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.t::after\`**: content \`""\`, apni alag line (block), \`50px\` chauda, \`3px\` ooncha, upar \`8px\` doori, zameen \`#3c7a45\`
- **\`.q::before\`**: content \`"“"\`, akshar \`#3c7a45\`, akshar \`36px\` bade, line height \`0\`
- **\`.q::after\`**: content \`"”"\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: system-ui, sans-serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Green Letters</h2>
<p class="q">A botanist and a postman made a list. The postman knew more.</p>`, starter: `.t::after {
  content: "";
  ___: block;
  width: 50px;
  height: 3px;
  margin-top: ___;
  background: #3c7a45;
}
.q::before {
  content: "“";
  color: #3c7a45;
  ___: 36px;
  line-height: 0;
}
.q::after {
  content: "”";
}`, test: 'return sheet(".t::after {\\n  content: \\"\\";\\n  display: block;\\n  width: 50px;\\n  height: 3px;\\n  margin-top: 8px;\\n  background: #3c7a45;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #3c7a45;\\n  font-size: 36px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\"”\\";\\n}");', solution: `.t::after {
  content: "";
  display: block;
  width: 50px;
  height: 3px;
  margin-top: 8px;
  background: #3c7a45;
}
.q::before {
  content: "“";
  color: #3c7a45;
  font-size: 36px;
  line-height: 0;
}
.q::after {
  content: "”";
}`, hint: { en: 'Properties: `content`, `display`, `width`, `height`, `margin-top`, `background`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `display`, `width`, `height`, `margin-top`, `background`, `color`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.t::before\`**: content \`" ★"\`, letters \`#b34a25\`
- **\`.q::before\`**: content \`"“"\`, letters \`#b34a25\`, letters \`37px\` big, line height \`0\`
- **\`.q::after\`**: content \`" (!)"\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.t::before\`**: content \`" ★"\`, akshar \`#b34a25\`
- **\`.q::before\`**: content \`"“"\`, akshar \`#b34a25\`, akshar \`37px\` bade, line height \`0\`
- **\`.q::after\`**: content \`" (!)"\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: Georgia, serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Good Hands</h2>
<p class="q">A workshop with four hundred tools and one rule: put it back.</p>`, starter: `.t::before {
  content: ___;
  color: #b34a25;
}
.q::before {
  content: "“";
  color: ___;
  font-size: 37px;
  ___: 0;
}
.q::after {
  content: " (!)";
}`, test: 'return sheet(".t::before {\\n  content: \\" ★\\";\\n  color: #b34a25;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #b34a25;\\n  font-size: 37px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\" (!)\\";\\n}");', solution: `.t::before {
  content: " ★";
  color: #b34a25;
}
.q::before {
  content: "“";
  color: #b34a25;
  font-size: 37px;
  line-height: 0;
}
.q::after {
  content: " (!)";
}`, hint: { en: 'Properties: `content`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `color`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.t::after\`**: content \`""\`, a line of its own (block), \`44px\` wide, \`44px\` high, round as a circle, ground \`#8a35a8\`
- **\`.q::before\`**: content \`"“"\`, letters \`#8a35a8\`, letters \`38px\` big, line height \`0\`
- **\`.q::after\`**: content \`" ♥"\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.t::after\`**: content \`""\`, apni alag line (block), \`44px\` chauda, \`44px\` ooncha, gol, circle jaisa, zameen \`#8a35a8\`
- **\`.q::before\`**: content \`"“"\`, akshar \`#8a35a8\`, akshar \`38px\` bade, line height \`0\`
- **\`.q::after\`**: content \`" ♥"\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: system-ui, sans-serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Letterbox</h2>
<p class="q">One letter a month, a real stamp, and nobody can see if you are online.</p>`, starter: `.t::after {
  content: "";
  ___: block;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  ___: #8a35a8;
}
.q::before {
  content: "“";
  color: #8a35a8;
  font-size: ___;
  line-height: 0;
}
.q::after {
  content: " ♥";
}`, test: 'return sheet(".t::after {\\n  content: \\"\\";\\n  display: block;\\n  width: 44px;\\n  height: 44px;\\n  border-radius: 50%;\\n  background: #8a35a8;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #8a35a8;\\n  font-size: 38px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\" ♥\\";\\n}");', solution: `.t::after {
  content: "";
  display: block;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #8a35a8;
}
.q::before {
  content: "“";
  color: #8a35a8;
  font-size: 38px;
  line-height: 0;
}
.q::after {
  content: " ♥";
}`, hint: { en: 'Properties: `content`, `display`, `width`, `height`, `border-radius`, `background`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `display`, `width`, `height`, `border-radius`, `background`, `color`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.t::before\`**: content \`"→ "\`, letters \`#2459d6\`, letters \`23px\` big
- **\`.q::before\`**: content \`"“"\`, letters \`#2459d6\`, letters \`39px\` big, line height \`0\`
- **\`.q::after\`**: content \`"”"\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.t::before\`**: content \`"→ "\`, akshar \`#2459d6\`, akshar \`23px\` bade
- **\`.q::before\`**: content \`"“"\`, akshar \`#2459d6\`, akshar \`39px\` bade, line height \`0\`
- **\`.q::after\`**: content \`"”"\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: Georgia, serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">WALK WALK WALK</h2>
<p class="q">One Sunday a month without cars. Bring chairs.</p>`, starter: `.t::before {
  content: "→ ";
  ___: #2459d6;
  font-size: 23px;
}
.q::before {
  content: "“";
  color: ___;
  font-size: 39px;
  line-height: 0;
}
.q::after {
  content: ___;
}`, test: 'return sheet(".t::before {\\n  content: \\"→ \\";\\n  color: #2459d6;\\n  font-size: 23px;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #2459d6;\\n  font-size: 39px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\"”\\";\\n}");', solution: `.t::before {
  content: "→ ";
  color: #2459d6;
  font-size: 23px;
}
.q::before {
  content: "“";
  color: #2459d6;
  font-size: 39px;
  line-height: 0;
}
.q::after {
  content: "”";
}`, hint: { en: 'Properties: `content`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `color`, `font-size`, `line-height`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.t::after\`**: a line of its own (block), \`3px\` high, ground \`#c92a5f\`
- **\`.q::before\`**: letters \`#c92a5f\`, line height \`0\``, hi: `Ye lines abhi baaki hain:

- **\`.t::after\`**: apni alag line (block), \`3px\` ooncha, zameen \`#c92a5f\`
- **\`.q::before\`**: akshar \`#c92a5f\`, line height \`0\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: system-ui, sans-serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">CAT COURT</h2>
<p class="q">Bring the case, bring the cat, bring the vase in pieces.</p>`, starter: `.t::after {
  content: "";
  width: 62px;
  margin-top: 8px;
}
.q::before {
  content: "“";
  font-size: 40px;
}
.q::after {
  content: "”";
}`, test: 'return sheet(".t::after {\\n  content: \\"\\";\\n  display: block;\\n  width: 62px;\\n  height: 3px;\\n  margin-top: 8px;\\n  background: #c92a5f;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #c92a5f;\\n  font-size: 40px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\"”\\";\\n}");', solution: `.t::after {
  content: "";
  display: block;
  width: 62px;
  height: 3px;
  margin-top: 8px;
  background: #c92a5f;
}
.q::before {
  content: "“";
  color: #c92a5f;
  font-size: 40px;
  line-height: 0;
}
.q::after {
  content: "”";
}`, hint: { en: 'Properties: `content`, `display`, `width`, `height`, `margin-top`, `background`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `display`, `width`, `height`, `margin-top`, `background`, `color`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.t::before\`**: content \`" ★"\`
- **\`.q::before\`**: content \`"“"\`, letters \`41px\` big
- **\`.q::after\`**: content \`" (!)"\``, hi: `Ye lines abhi baaki hain:

- **\`.t::before\`**: content \`" ★"\`
- **\`.q::before\`**: content \`"“"\`, akshar \`41px\` bade
- **\`.q::after\`**: content \`" (!)"\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: Georgia, serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Pulse</h2>
<p class="q">Buses, bridges, air and water on one map.</p>`, starter: `.t::before {
  color: #2459d6;
}
.q::before {
  color: #2459d6;
  line-height: 0;
}
.q::after {
}`, test: 'return sheet(".t::before {\\n  content: \\" ★\\";\\n  color: #2459d6;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #2459d6;\\n  font-size: 41px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\" (!)\\";\\n}");', solution: `.t::before {
  content: " ★";
  color: #2459d6;
}
.q::before {
  content: "“";
  color: #2459d6;
  font-size: 41px;
  line-height: 0;
}
.q::after {
  content: " (!)";
}`, hint: { en: 'Properties: `content`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `color`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.t::after\`**: a line of its own (block), \`52px\` high, ground \`#a8501f\`
- **\`.q::before\`**: letters \`#a8501f\`, line height \`0\``, hi: `Ye lines abhi baaki hain:

- **\`.t::after\`**: apni alag line (block), \`52px\` ooncha, zameen \`#a8501f\`
- **\`.q::before\`**: akshar \`#a8501f\`, line height \`0\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: system-ui, sans-serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Kitchen Table</h2>
<p class="q">Everything is made from what the market had at five in the morning.</p>`, starter: `.t::after {
  content: "";
  width: 52px;
  border-radius: 50%;
}
.q::before {
  content: "“";
  font-size: 42px;
}
.q::after {
  content: " ♥";
}`, test: 'return sheet(".t::after {\\n  content: \\"\\";\\n  display: block;\\n  width: 52px;\\n  height: 52px;\\n  border-radius: 50%;\\n  background: #a8501f;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #a8501f;\\n  font-size: 42px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\" ♥\\";\\n}");', solution: `.t::after {
  content: "";
  display: block;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #a8501f;
}
.q::before {
  content: "“";
  color: #a8501f;
  font-size: 42px;
  line-height: 0;
}
.q::after {
  content: " ♥";
}`, hint: { en: 'Properties: `content`, `display`, `width`, `height`, `border-radius`, `background`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `display`, `width`, `height`, `border-radius`, `background`, `color`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.t::before\`**: content \`"→ "\`, letters \`27px\` big
- **\`.q::before\`**: letters \`#8a35a8\`, line height \`0\``, hi: `Ye lines abhi baaki hain:

- **\`.t::before\`**: content \`"→ "\`, akshar \`27px\` bade
- **\`.q::before\`**: akshar \`#8a35a8\`, line height \`0\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: Georgia, serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Drawing Room</h2>
<p class="q">Paper and pencils are here. Bring old clothes.</p>`, starter: `.t::before {
  color: #8a35a8;
}
.q::before {
  content: "“";
  font-size: 43px;
}
.q::after {
  content: "”";
}`, test: 'return sheet(".t::before {\\n  content: \\"→ \\";\\n  color: #8a35a8;\\n  font-size: 27px;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #8a35a8;\\n  font-size: 43px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\"”\\";\\n}");', solution: `.t::before {
  content: "→ ";
  color: #8a35a8;
  font-size: 27px;
}
.q::before {
  content: "“";
  color: #8a35a8;
  font-size: 43px;
  line-height: 0;
}
.q::after {
  content: "”";
}`, hint: { en: 'Properties: `content`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `color`, `font-size`, `line-height`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.t::after\`**: content \`""\`, a line of its own (block), \`74px\` wide, \`3px\` high, \`8px\` distance above, ground \`#2459d6\`
- **\`.q::before\`**: content \`"“"\`, letters \`#2459d6\`, letters \`44px\` big, line height \`0\`
- **\`.q::after\`**: content \`"”"\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.t::after\`**: content \`""\`, apni alag line (block), \`74px\` chauda, \`3px\` ooncha, upar \`8px\` doori, zameen \`#2459d6\`
- **\`.q::before\`**: content \`"“"\`, akshar \`#2459d6\`, akshar \`44px\` bade, line height \`0\`
- **\`.q::after\`**: content \`"”"\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: system-ui, sans-serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Lift-off</h2>
<p class="q">the hill opens at four</p>`, starter: `.t::after {
  content: "";
  display: block;
  widths: 74px;
  height: 3px;
  margin-top: 8px;
  background: #2459d6;
}
.q::before {
  content: "“";
  color: #2459d6;
  font-size 44px;
  line-height: 0;
}
.q::after {
  content: "”";
}`, test: 'return sheet(".t::after {\\n  content: \\"\\";\\n  display: block;\\n  width: 74px;\\n  height: 3px;\\n  margin-top: 8px;\\n  background: #2459d6;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #2459d6;\\n  font-size: 44px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\"”\\";\\n}");', solution: `.t::after {
  content: "";
  display: block;
  width: 74px;
  height: 3px;
  margin-top: 8px;
  background: #2459d6;
}
.q::before {
  content: "“";
  color: #2459d6;
  font-size: 44px;
  line-height: 0;
}
.q::after {
  content: "”";
}`, hint: { en: 'Properties: `content`, `display`, `width`, `height`, `margin-top`, `background`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `display`, `width`, `height`, `margin-top`, `background`, `color`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.t::before\`**: content \`" ★"\`, letters \`#b34a25\`
- **\`.q::before\`**: content \`"“"\`, letters \`#b34a25\`, letters \`45px\` big, line height \`0\`
- **\`.q::after\`**: content \`" (!)"\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.t::before\`**: content \`" ★"\`, akshar \`#b34a25\`
- **\`.q::before\`**: content \`"“"\`, akshar \`#b34a25\`, akshar \`45px\` bade, line height \`0\`
- **\`.q::after\`**: content \`" (!)"\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: Georgia, serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Red Market</h2>
<p class="q">one street, sixty baskets, no plastic</p>`, starter: `.t::before {
  content: " ★";
  color: #b34a25;
}
.q::before {
  content = "“";
  color: #b34a25;
  font-size: 45px;
  line-height: "0";
}
.q::after {
  content: " (!)";
}`, test: 'return sheet(".t::before {\\n  content: \\" ★\\";\\n  color: #b34a25;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #b34a25;\\n  font-size: 45px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\" (!)\\";\\n}");', solution: `.t::before {
  content: " ★";
  color: #b34a25;
}
.q::before {
  content: "“";
  color: #b34a25;
  font-size: 45px;
  line-height: 0;
}
.q::after {
  content: " (!)";
}`, hint: { en: 'Properties: `content`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `color`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.t::after\`**: content \`""\`, a line of its own (block), \`60px\` wide, \`60px\` high, round as a circle, ground \`#8a35a8\`
- **\`.q::before\`**: content \`"“"\`, letters \`#8a35a8\`, letters \`46px\` big, line height \`0\`
- **\`.q::after\`**: content \`" ♥"\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.t::after\`**: content \`""\`, apni alag line (block), \`60px\` chauda, \`60px\` ooncha, gol, circle jaisa, zameen \`#8a35a8\`
- **\`.q::before\`**: content \`"“"\`, akshar \`#8a35a8\`, akshar \`46px\` bade, line height \`0\`
- **\`.q::after\`**: content \`" ♥"\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: system-ui, sans-serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Paper and Lead</h2>
<p class="q">Pencils, sharpened by hand. Yes, we have a machine. No, we do not use it.</p>`, starter: `.t::after {
  content: "";
  display: block;
  width: 60px;
  height: 60px;
  border-radius 50%;
  background: #8a35a8;
}
.q::before {
  content: "“";
  color: #8a35a8;
  font-size: 46px;
  line-height: 0;
}
.q::after {
  conent: " ♥";
}`, test: 'return sheet(".t::after {\\n  content: \\"\\";\\n  display: block;\\n  width: 60px;\\n  height: 60px;\\n  border-radius: 50%;\\n  background: #8a35a8;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #8a35a8;\\n  font-size: 46px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\" ♥\\";\\n}");', solution: `.t::after {
  content: "";
  display: block;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #8a35a8;
}
.q::before {
  content: "“";
  color: #8a35a8;
  font-size: 46px;
  line-height: 0;
}
.q::after {
  content: " ♥";
}`, hint: { en: 'Properties: `content`, `display`, `width`, `height`, `border-radius`, `background`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `display`, `width`, `height`, `border-radius`, `background`, `color`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.t::before\`**: content \`"→ "\`, letters \`#a8501f\`, letters \`31px\` big
- **\`.q::before\`**: content \`"“"\`, letters \`#a8501f\`, letters \`47px\` big, line height \`0\`
- **\`.q::after\`**: content \`"”"\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.t::before\`**: content \`"→ "\`, akshar \`#a8501f\`, akshar \`31px\` bade
- **\`.q::before\`**: content \`"“"\`, akshar \`#a8501f\`, akshar \`47px\` bade, line height \`0\`
- **\`.q::after\`**: content \`"”"\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: Georgia, serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Butterfield</h2>
<p class="q">We fold the dough at two in the night so that you can break it at seven.</p>`, starter: `.t::before {
  content: "→ ";
  color: #a8501f;
  font-size: 31px;
}
.q::before {
  content "“";
  color: #a8501f;
  font-size: 47px;
  line-height: 0;
}
.q::after {
  conent: "”";
}`, test: 'return sheet(".t::before {\\n  content: \\"→ \\";\\n  color: #a8501f;\\n  font-size: 31px;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #a8501f;\\n  font-size: 47px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\"”\\";\\n}");', solution: `.t::before {
  content: "→ ";
  color: #a8501f;
  font-size: 31px;
}
.q::before {
  content: "“";
  color: #a8501f;
  font-size: 47px;
  line-height: 0;
}
.q::after {
  content: "”";
}`, hint: { en: 'Properties: `content`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `color`, `font-size`, `line-height`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.t::after\`**: content \`""\`, a line of its own (block), \`86px\` wide, \`3px\` high, \`8px\` distance above, ground \`#0f7f69\`
- **\`.q::before\`**: content \`"“"\`, letters \`#0f7f69\`, letters \`48px\` big, line height \`0\`
- **\`.q::after\`**: content \`"”"\``, hi: `Sab likho:

- **\`.t::after\`**: content \`""\`, apni alag line (block), \`86px\` chauda, \`3px\` ooncha, upar \`8px\` doori, zameen \`#0f7f69\`
- **\`.q::before\`**: content \`"“"\`, akshar \`#0f7f69\`, akshar \`48px\` bade, line height \`0\`
- **\`.q::after\`**: content \`"”"\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: system-ui, sans-serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Leaf and Water</h2>
<p class="q">If you cannot pronounce it, it is not in the bottle.</p>`, starter: '', test: 'return sheet(".t::after {\\n  content: \\"\\";\\n  display: block;\\n  width: 86px;\\n  height: 3px;\\n  margin-top: 8px;\\n  background: #0f7f69;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #0f7f69;\\n  font-size: 48px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\"”\\";\\n}");', solution: `.t::after {
  content: "";
  display: block;
  width: 86px;
  height: 3px;
  margin-top: 8px;
  background: #0f7f69;
}
.q::before {
  content: "“";
  color: #0f7f69;
  font-size: 48px;
  line-height: 0;
}
.q::after {
  content: "”";
}`, hint: { en: 'Properties: `content`, `display`, `width`, `height`, `margin-top`, `background`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `display`, `width`, `height`, `margin-top`, `background`, `color`, `font-size`, `line-height`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.t::before\`**: content \`" ★"\`, letters \`#8ea2ff\`
- **\`.q::before\`**: content \`"“"\`, letters \`#8ea2ff\`, letters \`49px\` big, line height \`0\`
- **\`.q::after\`**: content \`" (!)"\``, hi: `Sab likho:

- **\`.t::before\`**: content \`" ★"\`, akshar \`#8ea2ff\`
- **\`.q::before\`**: content \`"“"\`, akshar \`#8ea2ff\`, akshar \`49px\` bade, line height \`0\`
- **\`.q::after\`**: content \`" (!)"\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: Georgia, serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Dark Valley</h2>
<p class="q">No lamp for thirty kilometres. We bring blankets and a telescope.</p>`, starter: '', test: 'return sheet(".t::before {\\n  content: \\" ★\\";\\n  color: #8ea2ff;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #8ea2ff;\\n  font-size: 49px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\" (!)\\";\\n}");', solution: `.t::before {
  content: " ★";
  color: #8ea2ff;
}
.q::before {
  content: "“";
  color: #8ea2ff;
  font-size: 49px;
  line-height: 0;
}
.q::after {
  content: " (!)";
}`, hint: { en: 'Properties: `content`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `color`, `font-size`, `line-height`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.t::after\`**: content \`""\`, a line of its own (block), \`68px\` wide, \`68px\` high, round as a circle, ground \`#a8501f\`
- **\`.q::before\`**: content \`"“"\`, letters \`#a8501f\`, letters \`50px\` big, line height \`0\`
- **\`.q::after\`**: content \`" ♥"\``, hi: `Sab likho:

- **\`.t::after\`**: content \`""\`, apni alag line (block), \`68px\` chauda, \`68px\` ooncha, gol, circle jaisa, zameen \`#a8501f\`
- **\`.q::before\`**: content \`"“"\`, akshar \`#a8501f\`, akshar \`50px\` bade, line height \`0\`
- **\`.q::after\`**: content \`" ♥"\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: system-ui, sans-serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">The Table, issue 9</h2>
<p class="q">Nobody spoke for the first ten minutes. It was the best meeting of the year.</p>`, starter: '', test: 'return sheet(".t::after {\\n  content: \\"\\";\\n  display: block;\\n  width: 68px;\\n  height: 68px;\\n  border-radius: 50%;\\n  background: #a8501f;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #a8501f;\\n  font-size: 50px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\" ♥\\";\\n}");', solution: `.t::after {
  content: "";
  display: block;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: #a8501f;
}
.q::before {
  content: "“";
  color: #a8501f;
  font-size: 50px;
  line-height: 0;
}
.q::after {
  content: " ♥";
}`, hint: { en: 'Properties: `content`, `display`, `width`, `height`, `border-radius`, `background`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `display`, `width`, `height`, `border-radius`, `background`, `color`, `font-size`, `line-height`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.t::before\`**: content \`"→ "\`, letters \`#0f7ea8\`, letters \`35px\` big
- **\`.q::before\`**: content \`"“"\`, letters \`#0f7ea8\`, letters \`51px\` big, line height \`0\`
- **\`.q::after\`**: content \`"”"\``, hi: `Sab likho:

- **\`.t::before\`**: content \`"→ "\`, akshar \`#0f7ea8\`, akshar \`35px\` bade
- **\`.q::before\`**: content \`"“"\`, akshar \`#0f7ea8\`, akshar \`51px\` bade, line height \`0\`
- **\`.q::after\`**: content \`"”"\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: Georgia, serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Salt Diary</h2>
<p class="q">Day one was fear, day two was soup, and from day three on we were at home.</p>`, starter: '', test: 'return sheet(".t::before {\\n  content: \\"→ \\";\\n  color: #0f7ea8;\\n  font-size: 35px;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #0f7ea8;\\n  font-size: 51px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\"”\\";\\n}");', solution: `.t::before {
  content: "→ ";
  color: #0f7ea8;
  font-size: 35px;
}
.q::before {
  content: "“";
  color: #0f7ea8;
  font-size: 51px;
  line-height: 0;
}
.q::after {
  content: "”";
}`, hint: { en: 'Properties: `content`, `color`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `content`, `color`, `font-size`, `line-height`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.t::after\`, \`.q::before\`, \`.q::after\`

The numbers and colours, not in order: \`#e8b04b\`, \`0\`, \`3px\`, \`52px\`, \`8px\`, \`98px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.t::after\`, \`.q::before\`, \`.q::after\`

Number aur rang, bina kram ke: \`#e8b04b\`, \`0\`, \`3px\`, \`52px\`, \`8px\`, \`98px\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: system-ui, sans-serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Tin Roof</h2>
<p class="q">Bands from ten kilometres around you, every Friday as one list.</p>`, starter: '', test: 'return sheet(".t::after {\\n  content: \\"\\";\\n  display: block;\\n  width: 98px;\\n  height: 3px;\\n  margin-top: 8px;\\n  background: #e8b04b;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #e8b04b;\\n  font-size: 52px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\"”\\";\\n}");', solution: `.t::after {
  content: "";
  display: block;
  width: 98px;
  height: 3px;
  margin-top: 8px;
  background: #e8b04b;
}
.q::before {
  content: "“";
  color: #e8b04b;
  font-size: 52px;
  line-height: 0;
}
.q::after {
  content: "”";
}`, hint: { en: 'First step: **`.t::after`**: content `""`, a line of its own (block), `98px` wide, `3px` high, `8px` distance above, ground `#e8b04b`', hi: 'Pehla kadam: **`.t::after`**: content `""`, apni alag line (block), `98px` chauda, `3px` ooncha, upar `8px` doori, zameen `#e8b04b`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.t::before\`, \`.q::before\`, \`.q::after\`

The numbers and colours, not in order: \`" (!)"\`, \`#b34a25\`, \`0\`, \`53px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.t::before\`, \`.q::before\`, \`.q::after\`

Number aur rang, bina kram ke: \`" (!)"\`, \`#b34a25\`, \`0\`, \`53px\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: Georgia, serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Fixit</h2>
<p class="q">Something is broken, somebody near you knows how. Coffee is the currency.</p>`, starter: '', test: 'return sheet(".t::before {\\n  content: \\" ★\\";\\n  color: #b34a25;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #b34a25;\\n  font-size: 53px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\" (!)\\";\\n}");', solution: `.t::before {
  content: " ★";
  color: #b34a25;
}
.q::before {
  content: "“";
  color: #b34a25;
  font-size: 53px;
  line-height: 0;
}
.q::after {
  content: " (!)";
}`, hint: { en: 'First step: **`.t::before`**: content `" ★"`, letters `#b34a25`', hi: 'Pehla kadam: **`.t::before`**: content `" ★"`, akshar `#b34a25`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.t::after\`, \`.q::before\`, \`.q::after\`

The numbers and colours, not in order: \`#f2c200\`, \`0\`, \`50%\`, \`54px\`, \`76px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.t::after\`, \`.q::before\`, \`.q::after\`

Number aur rang, bina kram ke: \`#f2c200\`, \`0\`, \`50%\`, \`54px\`, \`76px\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: system-ui, sans-serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">PENCIL BANK</h2>
<p class="q">You leave a pencil, somebody writes with it, you get what they wrote.</p>`, starter: '', test: 'return sheet(".t::after {\\n  content: \\"\\";\\n  display: block;\\n  width: 76px;\\n  height: 76px;\\n  border-radius: 50%;\\n  background: #f2c200;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #f2c200;\\n  font-size: 54px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\" ♥\\";\\n}");', solution: `.t::after {
  content: "";
  display: block;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: #f2c200;
}
.q::before {
  content: "“";
  color: #f2c200;
  font-size: 54px;
  line-height: 0;
}
.q::after {
  content: " ♥";
}`, hint: { en: 'First step: **`.t::after`**: content `""`, a line of its own (block), `76px` wide, `76px` high, round as a circle, ground `#f2c200`', hi: 'Pehla kadam: **`.t::after`**: content `""`, apni alag line (block), `76px` chauda, `76px` ooncha, gol, circle jaisa, zameen `#f2c200`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.t::before\`, \`.q::before\`, \`.q::after\`

The numbers and colours, not in order: \`#5fd3a2\`, \`0\`, \`39px\`, \`55px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.t::before\`, \`.q::before\`, \`.q::after\`

Number aur rang, bina kram ke: \`#5fd3a2\`, \`0\`, \`39px\`, \`55px\`` }, html: `<style data-cs>
@layer base {
  .t, .q {
    font-family: Georgia, serif;
    color: #1f2937;
  }
  .t {
    margin: 0;
  }
}
</style>
<h2 class="t">Breathe</h2>
<p class="q">Sounds from one real place, recorded before sunrise.</p>`, starter: '', test: 'return sheet(".t::before {\\n  content: \\"→ \\";\\n  color: #5fd3a2;\\n  font-size: 39px;\\n}\\n.q::before {\\n  content: \\"“\\";\\n  color: #5fd3a2;\\n  font-size: 55px;\\n  line-height: 0;\\n}\\n.q::after {\\n  content: \\"”\\";\\n}");', solution: `.t::before {
  content: "→ ";
  color: #5fd3a2;
  font-size: 39px;
}
.q::before {
  content: "“";
  color: #5fd3a2;
  font-size: 55px;
  line-height: 0;
}
.q::after {
  content: "”";
}`, hint: { en: 'First step: **`.t::before`**: content `"→ "`, letters `#5fd3a2`, letters `39px` big', hi: 'Pehla kadam: **`.t::before`**: content `"→ "`, akshar `#5fd3a2`, akshar `39px` bade' } } },
  ],
};
