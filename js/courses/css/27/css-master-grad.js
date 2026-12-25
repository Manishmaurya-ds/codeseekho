export default {
  id: 'css-master-grad',
  title: { en: 'Master: Gradients', hi: 'Master: Gradients' },
  blocks: [
    { en: '`linear-gradient(90deg, a, b)` runs in a direction, `radial-gradient(circle, a, b)` from the middle, `conic-gradient(a, b)` round like a clock. Two colours at the same place give a hard edge.', hi: '`linear-gradient(90deg, a, b)` disha mein, `radial-gradient(circle, a, b)` beech se, `conic-gradient(a, b)` ghadi ki tarah. Ek jagah do rang to tez kinara.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.g {
  color: white;
  background: radial-gradient(circle at 83% 30%, #e8b04b, #15202b 81%);
}
.g::after {
  content: "";
  display: block;
  height: 7px;
  margin-top: 20px;
  background: linear-gradient(to right, #24262d, transparent);
}`, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Second</div>` },
    { how: { en: `- **\`.g\`**: letters \`white\`, ground \`radial-gradient(circle at 83% 30%, #e8b04b, #15202b 81%)\`
- **\`.g::after\`**: content \`""\`, a line of its own (block), \`7px\` high, \`20px\` distance above, ground \`linear-gradient(to right, #24262d, transparent)\``, hi: `- **\`.g\`**: akshar \`white\`, zameen \`radial-gradient(circle at 83% 30%, #e8b04b, #15202b 81%)\`
- **\`.g::after\`**: content \`""\`, apni alag line (block), \`7px\` ooncha, upar \`20px\` doori, zameen \`linear-gradient(to right, #24262d, transparent)\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.g\`**: letters \`white\`, ground \`linear-gradient(30deg, #2459d6, #1b1740)\`
- **\`.g::after\`**: content \`""\`, a line of its own (block), \`6px\` high, \`20px\` distance above, ground \`linear-gradient(to right, #d5e3ff, transparent)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.g\`**: akshar \`white\`, zameen \`linear-gradient(30deg, #2459d6, #1b1740)\`
- **\`.g::after\`**: content \`""\`, apni alag line (block), \`6px\` ooncha, upar \`20px\` doori, zameen \`linear-gradient(to right, #d5e3ff, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Lift-off</div>`, starter: `.g {
  color: white;
  ___: linear-gradient(30deg, #2459d6, #1b1740);
}
.g::after {
  content: "";
  display: ___;
  height: 6px;
  ___: 20px;
  background: linear-gradient(to right, #d5e3ff, transparent);
}`, test: 'return sheet(".g {\\n  color: white;\\n  background: linear-gradient(30deg, #2459d6, #1b1740);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 6px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #d5e3ff, transparent);\\n}");', solution: `.g {
  color: white;
  background: linear-gradient(30deg, #2459d6, #1b1740);
}
.g::after {
  content: "";
  display: block;
  height: 6px;
  margin-top: 20px;
  background: linear-gradient(to right, #d5e3ff, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.g\`**: letters \`white\`, ground \`radial-gradient(circle at 23% 30%, #b34a25, #15202b 61%)\`
- **\`.g::after\`**: content \`""\`, a line of its own (block), \`7px\` high, \`20px\` distance above, ground \`linear-gradient(to right, #f2d8ca, transparent)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.g\`**: akshar \`white\`, zameen \`radial-gradient(circle at 23% 30%, #b34a25, #15202b 61%)\`
- **\`.g::after\`**: content \`""\`, apni alag line (block), \`7px\` ooncha, upar \`20px\` doori, zameen \`linear-gradient(to right, #f2d8ca, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Red Market</div>`, starter: `.g {
  color: ___;
  background: radial-gradient(circle at 23% 30%, #b34a25, #15202b 61%);
}
.g::after {
  content: "";
  display: ___;
  height: 7px;
  ___: 20px;
  background: linear-gradient(to right, #f2d8ca, transparent);
}`, test: 'return sheet(".g {\\n  color: white;\\n  background: radial-gradient(circle at 23% 30%, #b34a25, #15202b 61%);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 7px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #f2d8ca, transparent);\\n}");', solution: `.g {
  color: white;
  background: radial-gradient(circle at 23% 30%, #b34a25, #15202b 61%);
}
.g::after {
  content: "";
  display: block;
  height: 7px;
  margin-top: 20px;
  background: linear-gradient(to right, #f2d8ca, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.g\`**: letters \`white\`, ground \`conic-gradient(from 36deg, #1e293b, #8a35a8, #1e293b)\`
- **\`.g::after\`**: content \`""\`, a line of its own (block), \`8px\` high, \`20px\` distance above, ground \`linear-gradient(to right, #e8d6f0, transparent)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.g\`**: akshar \`white\`, zameen \`conic-gradient(from 36deg, #1e293b, #8a35a8, #1e293b)\`
- **\`.g::after\`**: content \`""\`, apni alag line (block), \`8px\` ooncha, upar \`20px\` doori, zameen \`linear-gradient(to right, #e8d6f0, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Paper and Lead</div>`, starter: `.g {
  color: ___;
  background: conic-gradient(from 36deg, #1e293b, #8a35a8, #1e293b);
}
.g::after {
  ___: "";
  display: block;
  height: 8px;
  ___: 20px;
  background: linear-gradient(to right, #e8d6f0, transparent);
}`, test: 'return sheet(".g {\\n  color: white;\\n  background: conic-gradient(from 36deg, #1e293b, #8a35a8, #1e293b);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 8px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #e8d6f0, transparent);\\n}");', solution: `.g {
  color: white;
  background: conic-gradient(from 36deg, #1e293b, #8a35a8, #1e293b);
}
.g::after {
  content: "";
  display: block;
  height: 8px;
  margin-top: 20px;
  background: linear-gradient(to right, #e8d6f0, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.g\`**: letters \`#3b2a1a\`, ground \`linear-gradient(90deg, #f0e0c8 33%, #fbf5ea 0 63%, #f0e0c8 0)\`
- **\`.g::after\`**: content \`""\`, a line of its own (block), \`9px\` high, \`20px\` distance above, ground \`linear-gradient(to right, #f0e0c8, transparent)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.g\`**: akshar \`#3b2a1a\`, zameen \`linear-gradient(90deg, #f0e0c8 33%, #fbf5ea 0 63%, #f0e0c8 0)\`
- **\`.g::after\`**: content \`""\`, apni alag line (block), \`9px\` ooncha, upar \`20px\` doori, zameen \`linear-gradient(to right, #f0e0c8, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Butterfield</div>`, starter: `.g {
  color: ___;
  background: linear-gradient(90deg, #f0e0c8 33%, #fbf5ea 0 63%, #f0e0c8 0);
}
.g::after {
  ___: "";
  display: block;
  height: ___;
  margin-top: 20px;
  background: linear-gradient(to right, #f0e0c8, transparent);
}`, test: 'return sheet(".g {\\n  color: #3b2a1a;\\n  background: linear-gradient(90deg, #f0e0c8 33%, #fbf5ea 0 63%, #f0e0c8 0);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 9px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #f0e0c8, transparent);\\n}");', solution: `.g {
  color: #3b2a1a;
  background: linear-gradient(90deg, #f0e0c8 33%, #fbf5ea 0 63%, #f0e0c8 0);
}
.g::after {
  content: "";
  display: block;
  height: 9px;
  margin-top: 20px;
  background: linear-gradient(to right, #f0e0c8, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.g\`**: ground \`linear-gradient(90deg, #0f7f69, #1b1740)\`
- **\`.g::after\`**: a line of its own (block), \`20px\` distance above`, hi: `Ye lines abhi baaki hain:

- **\`.g\`**: zameen \`linear-gradient(90deg, #0f7f69, #1b1740)\`
- **\`.g::after\`**: apni alag line (block), upar \`20px\` doori` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Leaf and Water</div>`, starter: `.g {
  color: white;
}
.g::after {
  content: "";
  height: 10px;
  background: linear-gradient(to right, #cdeee2, transparent);
}`, test: 'return sheet(".g {\\n  color: white;\\n  background: linear-gradient(90deg, #0f7f69, #1b1740);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 10px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #cdeee2, transparent);\\n}");', solution: `.g {
  color: white;
  background: linear-gradient(90deg, #0f7f69, #1b1740);
}
.g::after {
  content: "";
  display: block;
  height: 10px;
  margin-top: 20px;
  background: linear-gradient(to right, #cdeee2, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.g\`**: letters \`white\`
- **\`.g::after\`**: content \`""\`, \`6px\` high, ground \`linear-gradient(to right, #1f2450, transparent)\``, hi: `Ye lines abhi baaki hain:

- **\`.g\`**: akshar \`white\`
- **\`.g::after\`**: content \`""\`, \`6px\` ooncha, zameen \`linear-gradient(to right, #1f2450, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Dark Valley</div>`, starter: `.g {
  background: radial-gradient(circle at 35% 30%, #8ea2ff, #15202b 65%);
}
.g::after {
  display: block;
  margin-top: 20px;
}`, test: 'return sheet(".g {\\n  color: white;\\n  background: radial-gradient(circle at 35% 30%, #8ea2ff, #15202b 65%);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 6px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #1f2450, transparent);\\n}");', solution: `.g {
  color: white;
  background: radial-gradient(circle at 35% 30%, #8ea2ff, #15202b 65%);
}
.g::after {
  content: "";
  display: block;
  height: 6px;
  margin-top: 20px;
  background: linear-gradient(to right, #1f2450, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.g\`**: ground \`conic-gradient(from 108deg, #1e293b, #a8501f, #1e293b)\`
- **\`.g::after\`**: a line of its own (block), \`20px\` distance above`, hi: `Ye lines abhi baaki hain:

- **\`.g\`**: zameen \`conic-gradient(from 108deg, #1e293b, #a8501f, #1e293b)\`
- **\`.g::after\`**: apni alag line (block), upar \`20px\` doori` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">The Table, issue 9</div>`, starter: `.g {
  color: white;
}
.g::after {
  content: "";
  height: 7px;
  background: linear-gradient(to right, #f0e0c8, transparent);
}`, test: 'return sheet(".g {\\n  color: white;\\n  background: conic-gradient(from 108deg, #1e293b, #a8501f, #1e293b);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 7px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #f0e0c8, transparent);\\n}");', solution: `.g {
  color: white;
  background: conic-gradient(from 108deg, #1e293b, #a8501f, #1e293b);
}
.g::after {
  content: "";
  display: block;
  height: 7px;
  margin-top: 20px;
  background: linear-gradient(to right, #f0e0c8, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.g\`**: letters \`#0b3954\`
- **\`.g::after\`**: content \`""\`, \`8px\` high, ground \`linear-gradient(to right, #cfe7f2, transparent)\``, hi: `Ye lines abhi baaki hain:

- **\`.g\`**: akshar \`#0b3954\`
- **\`.g::after\`**: content \`""\`, \`8px\` ooncha, zameen \`linear-gradient(to right, #cfe7f2, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Salt Diary</div>`, starter: `.g {
  background: linear-gradient(90deg, #cfe7f2 37%, #eef7fb 0 67%, #cfe7f2 0);
}
.g::after {
  display: block;
  margin-top: 20px;
}`, test: 'return sheet(".g {\\n  color: #0b3954;\\n  background: linear-gradient(90deg, #cfe7f2 37%, #eef7fb 0 67%, #cfe7f2 0);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 8px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #cfe7f2, transparent);\\n}");', solution: `.g {
  color: #0b3954;
  background: linear-gradient(90deg, #cfe7f2 37%, #eef7fb 0 67%, #cfe7f2 0);
}
.g::after {
  content: "";
  display: block;
  height: 8px;
  margin-top: 20px;
  background: linear-gradient(to right, #cfe7f2, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.g\`**: letters \`white\`, ground \`linear-gradient(150deg, #e8b04b, #1b1740)\`
- **\`.g::after\`**: content \`""\`, a line of its own (block), \`9px\` high, \`20px\` distance above, ground \`linear-gradient(to right, #24262d, transparent)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.g\`**: akshar \`white\`, zameen \`linear-gradient(150deg, #e8b04b, #1b1740)\`
- **\`.g::after\`**: content \`""\`, apni alag line (block), \`9px\` ooncha, upar \`20px\` doori, zameen \`linear-gradient(to right, #24262d, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Tin Roof</div>`, starter: `.g {
  color: white;
  background linear-gradient(150deg, #e8b04b, #1b1740);
}
.g::after {
  content: "";
  display: block;
  heights: 9px;
  margin-top: 20px;
  background: linear-gradient(to right, #24262d, transparent);
}`, test: 'return sheet(".g {\\n  color: white;\\n  background: linear-gradient(150deg, #e8b04b, #1b1740);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 9px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #24262d, transparent);\\n}");', solution: `.g {
  color: white;
  background: linear-gradient(150deg, #e8b04b, #1b1740);
}
.g::after {
  content: "";
  display: block;
  height: 9px;
  margin-top: 20px;
  background: linear-gradient(to right, #24262d, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.g\`**: letters \`white\`, ground \`radial-gradient(circle at 47% 30%, #b34a25, #15202b 69%)\`
- **\`.g::after\`**: content \`""\`, a line of its own (block), \`10px\` high, \`20px\` distance above, ground \`linear-gradient(to right, #f2d8ca, transparent)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.g\`**: akshar \`white\`, zameen \`radial-gradient(circle at 47% 30%, #b34a25, #15202b 69%)\`
- **\`.g::after\`**: content \`""\`, apni alag line (block), \`10px\` ooncha, upar \`20px\` doori, zameen \`linear-gradient(to right, #f2d8ca, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Fixit</div>`, starter: `.g {
  color: white;
  background: radial-gradient(circle at 47% 30%, #b34a25, #15202b 69%);
}
.g::after {
  content = "";
  display: block;
  height: 10px;
  margin-top: "20px";
  background: linear-gradient(to right, #f2d8ca, transparent);
}`, test: 'return sheet(".g {\\n  color: white;\\n  background: radial-gradient(circle at 47% 30%, #b34a25, #15202b 69%);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 10px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #f2d8ca, transparent);\\n}");', solution: `.g {
  color: white;
  background: radial-gradient(circle at 47% 30%, #b34a25, #15202b 69%);
}
.g::after {
  content: "";
  display: block;
  height: 10px;
  margin-top: 20px;
  background: linear-gradient(to right, #f2d8ca, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.g\`**: letters \`white\`, ground \`conic-gradient(from 180deg, #1e293b, #f2c200, #1e293b)\`
- **\`.g::after\`**: content \`""\`, a line of its own (block), \`6px\` high, \`20px\` distance above, ground \`linear-gradient(to right, #fbefad, transparent)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.g\`**: akshar \`white\`, zameen \`conic-gradient(from 180deg, #1e293b, #f2c200, #1e293b)\`
- **\`.g::after\`**: content \`""\`, apni alag line (block), \`6px\` ooncha, upar \`20px\` doori, zameen \`linear-gradient(to right, #fbefad, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">PENCIL BANK</div>`, starter: `.g {
  color: white;
  background: conic-gradient(from 180deg, #1e293b, #f2c200, #1e293b);
}
.g::after {
  content: "";
  dislay: block;
  height: 6px;
  margin-top: 20px;
  background linear-gradient(to right, #fbefad, transparent);
}`, test: 'return sheet(".g {\\n  color: white;\\n  background: conic-gradient(from 180deg, #1e293b, #f2c200, #1e293b);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 6px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #fbefad, transparent);\\n}");', solution: `.g {
  color: white;
  background: conic-gradient(from 180deg, #1e293b, #f2c200, #1e293b);
}
.g::after {
  content: "";
  display: block;
  height: 6px;
  margin-top: 20px;
  background: linear-gradient(to right, #fbefad, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.g\`**: letters \`#e4f3ec\`, ground \`linear-gradient(90deg, #163530 41%, #0c1f1a 0 71%, #163530 0)\`
- **\`.g::after\`**: content \`""\`, a line of its own (block), \`7px\` high, \`20px\` distance above, ground \`linear-gradient(to right, #163530, transparent)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.g\`**: akshar \`#e4f3ec\`, zameen \`linear-gradient(90deg, #163530 41%, #0c1f1a 0 71%, #163530 0)\`
- **\`.g::after\`**: content \`""\`, apni alag line (block), \`7px\` ooncha, upar \`20px\` doori, zameen \`linear-gradient(to right, #163530, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Breathe</div>`, starter: `.g {
  color = #e4f3ec;
  background: linear-gradient(90deg, #163530 41%, #0c1f1a 0 71%, #163530 0);
}
.g::after {
  content: "";
  display: block;
  height: "7px";
  margin-top: 20px;
  background: linear-gradient(to right, #163530, transparent);
}`, test: 'return sheet(".g {\\n  color: #e4f3ec;\\n  background: linear-gradient(90deg, #163530 41%, #0c1f1a 0 71%, #163530 0);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 7px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #163530, transparent);\\n}");', solution: `.g {
  color: #e4f3ec;
  background: linear-gradient(90deg, #163530 41%, #0c1f1a 0 71%, #163530 0);
}
.g::after {
  content: "";
  display: block;
  height: 7px;
  margin-top: 20px;
  background: linear-gradient(to right, #163530, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.g\`**: letters \`white\`, ground \`linear-gradient(210deg, #e8b04b, #1b1740)\`
- **\`.g::after\`**: content \`""\`, a line of its own (block), \`8px\` high, \`20px\` distance above, ground \`linear-gradient(to right, #24262d, transparent)\``, hi: `Sab likho:

- **\`.g\`**: akshar \`white\`, zameen \`linear-gradient(210deg, #e8b04b, #1b1740)\`
- **\`.g::after\`**: content \`""\`, apni alag line (block), \`8px\` ooncha, upar \`20px\` doori, zameen \`linear-gradient(to right, #24262d, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Second</div>`, starter: '', test: 'return sheet(".g {\\n  color: white;\\n  background: linear-gradient(210deg, #e8b04b, #1b1740);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 8px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #24262d, transparent);\\n}");', solution: `.g {
  color: white;
  background: linear-gradient(210deg, #e8b04b, #1b1740);
}
.g::after {
  content: "";
  display: block;
  height: 8px;
  margin-top: 20px;
  background: linear-gradient(to right, #24262d, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.g\`**: letters \`white\`, ground \`radial-gradient(circle at 59% 30%, #3c7a45, #15202b 73%)\`
- **\`.g::after\`**: content \`""\`, a line of its own (block), \`9px\` high, \`20px\` distance above, ground \`linear-gradient(to right, #d9e6d2, transparent)\``, hi: `Sab likho:

- **\`.g\`**: akshar \`white\`, zameen \`radial-gradient(circle at 59% 30%, #3c7a45, #15202b 73%)\`
- **\`.g::after\`**: content \`""\`, apni alag line (block), \`9px\` ooncha, upar \`20px\` doori, zameen \`linear-gradient(to right, #d9e6d2, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Workshop 12</div>`, starter: '', test: 'return sheet(".g {\\n  color: white;\\n  background: radial-gradient(circle at 59% 30%, #3c7a45, #15202b 73%);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 9px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #d9e6d2, transparent);\\n}");', solution: `.g {
  color: white;
  background: radial-gradient(circle at 59% 30%, #3c7a45, #15202b 73%);
}
.g::after {
  content: "";
  display: block;
  height: 9px;
  margin-top: 20px;
  background: linear-gradient(to right, #d9e6d2, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.g\`**: letters \`white\`, ground \`conic-gradient(from 252deg, #1e293b, #f2c200, #1e293b)\`
- **\`.g::after\`**: content \`""\`, a line of its own (block), \`10px\` high, \`20px\` distance above, ground \`linear-gradient(to right, #fbefad, transparent)\``, hi: `Sab likho:

- **\`.g\`**: akshar \`white\`, zameen \`conic-gradient(from 252deg, #1e293b, #f2c200, #1e293b)\`
- **\`.g::after\`**: content \`""\`, apni alag line (block), \`10px\` ooncha, upar \`20px\` doori, zameen \`linear-gradient(to right, #fbefad, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Monsoon Loud</div>`, starter: '', test: 'return sheet(".g {\\n  color: white;\\n  background: conic-gradient(from 252deg, #1e293b, #f2c200, #1e293b);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 10px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #fbefad, transparent);\\n}");', solution: `.g {
  color: white;
  background: conic-gradient(from 252deg, #1e293b, #f2c200, #1e293b);
}
.g::after {
  content: "";
  display: block;
  height: 10px;
  margin-top: 20px;
  background: linear-gradient(to right, #fbefad, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.g\`**: letters \`#371645\`, ground \`linear-gradient(90deg, #e8d6f0 45%, #f7f1fa 0 75%, #e8d6f0 0)\`
- **\`.g::after\`**: content \`""\`, a line of its own (block), \`6px\` high, \`20px\` distance above, ground \`linear-gradient(to right, #e8d6f0, transparent)\``, hi: `Sab likho:

- **\`.g\`**: akshar \`#371645\`, zameen \`linear-gradient(90deg, #e8d6f0 45%, #f7f1fa 0 75%, #e8d6f0 0)\`
- **\`.g::after\`**: content \`""\`, apni alag line (block), \`6px\` ooncha, upar \`20px\` doori, zameen \`linear-gradient(to right, #e8d6f0, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Whisker Fest</div>`, starter: '', test: 'return sheet(".g {\\n  color: #371645;\\n  background: linear-gradient(90deg, #e8d6f0 45%, #f7f1fa 0 75%, #e8d6f0 0);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 6px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #e8d6f0, transparent);\\n}");', solution: `.g {
  color: #371645;
  background: linear-gradient(90deg, #e8d6f0 45%, #f7f1fa 0 75%, #e8d6f0 0);
}
.g::after {
  content: "";
  display: block;
  height: 6px;
  margin-top: 20px;
  background: linear-gradient(to right, #e8d6f0, transparent);
}`, hint: { en: 'Properties: `color`, `background`, `content`, `display`, `height`, `margin-top`', hi: 'Ye properties lagengi: `color`, `background`, `content`, `display`, `height`, `margin-top`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.g\`, \`.g::after\`

The numbers and colours, not in order: \`20px\`, \`7px\`, \`linear-gradient(270deg, #c92a5f, #1b1740)\`, \`linear-gradient(to right, #ffd6df, transparent)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.g\`, \`.g::after\`

Number aur rang, bina kram ke: \`20px\`, \`7px\`, \`linear-gradient(270deg, #c92a5f, #1b1740)\`, \`linear-gradient(to right, #ffd6df, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Petal</div>`, starter: '', test: 'return sheet(".g {\\n  color: white;\\n  background: linear-gradient(270deg, #c92a5f, #1b1740);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 7px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #ffd6df, transparent);\\n}");', solution: `.g {
  color: white;
  background: linear-gradient(270deg, #c92a5f, #1b1740);
}
.g::after {
  content: "";
  display: block;
  height: 7px;
  margin-top: 20px;
  background: linear-gradient(to right, #ffd6df, transparent);
}`, hint: { en: 'First step: **`.g`**: letters `white`, ground `linear-gradient(270deg, #c92a5f, #1b1740)`', hi: 'Pehla kadam: **`.g`**: akshar `white`, zameen `linear-gradient(270deg, #c92a5f, #1b1740)`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.g\`, \`.g::after\`

The numbers and colours, not in order: \`20px\`, \`8px\`, \`linear-gradient(to right, #24262d, transparent)\`, \`radial-gradient(circle at 71% 30%, #e8b04b, #15202b 77%)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.g\`, \`.g::after\`

Number aur rang, bina kram ke: \`20px\`, \`8px\`, \`linear-gradient(to right, #24262d, transparent)\`, \`radial-gradient(circle at 71% 30%, #e8b04b, #15202b 77%)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Loud and Clear</div>`, starter: '', test: 'return sheet(".g {\\n  color: white;\\n  background: radial-gradient(circle at 71% 30%, #e8b04b, #15202b 77%);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 8px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #24262d, transparent);\\n}");', solution: `.g {
  color: white;
  background: radial-gradient(circle at 71% 30%, #e8b04b, #15202b 77%);
}
.g::after {
  content: "";
  display: block;
  height: 8px;
  margin-top: 20px;
  background: linear-gradient(to right, #24262d, transparent);
}`, hint: { en: 'First step: **`.g`**: letters `white`, ground `radial-gradient(circle at 71% 30%, #e8b04b, #15202b 77%)`', hi: 'Pehla kadam: **`.g`**: akshar `white`, zameen `radial-gradient(circle at 71% 30%, #e8b04b, #15202b 77%)`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.g\`, \`.g::after\`

The numbers and colours, not in order: \`20px\`, \`9px\`, \`conic-gradient(from 324deg, #1e293b, #2459d6, #1e293b)\`, \`linear-gradient(to right, #d5e3ff, transparent)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.g\`, \`.g::after\`

Number aur rang, bina kram ke: \`20px\`, \`9px\`, \`conic-gradient(from 324deg, #1e293b, #2459d6, #1e293b)\`, \`linear-gradient(to right, #d5e3ff, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Paperplane</div>`, starter: '', test: 'return sheet(".g {\\n  color: white;\\n  background: conic-gradient(from 324deg, #1e293b, #2459d6, #1e293b);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 9px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #d5e3ff, transparent);\\n}");', solution: `.g {
  color: white;
  background: conic-gradient(from 324deg, #1e293b, #2459d6, #1e293b);
}
.g::after {
  content: "";
  display: block;
  height: 9px;
  margin-top: 20px;
  background: linear-gradient(to right, #d5e3ff, transparent);
}`, hint: { en: 'First step: **`.g`**: letters `white`, ground `conic-gradient(from 324deg, #1e293b, #2459d6, #1e293b)`', hi: 'Pehla kadam: **`.g`**: akshar `white`, zameen `conic-gradient(from 324deg, #1e293b, #2459d6, #1e293b)`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.g\`, \`.g::after\`

The numbers and colours, not in order: \`#1f3324\`, \`10px\`, \`20px\`, \`linear-gradient(90deg, #d9e6d2 49%, #f1f5ec 0 79%, #d9e6d2 0)\`, \`linear-gradient(to right, #d9e6d2, transparent)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.g\`, \`.g::after\`

Number aur rang, bina kram ke: \`#1f3324\`, \`10px\`, \`20px\`, \`linear-gradient(90deg, #d9e6d2 49%, #f1f5ec 0 79%, #d9e6d2 0)\`, \`linear-gradient(to right, #d9e6d2, transparent)\`` }, html: `<style data-cs>
@layer base {
  .g {
    padding: 60px 24px;
    border-radius: 20px;
    font: 800 26px system-ui, sans-serif;
  }
}
</style>
<div class="g">Two Passes</div>`, starter: '', test: 'return sheet(".g {\\n  color: #1f3324;\\n  background: linear-gradient(90deg, #d9e6d2 49%, #f1f5ec 0 79%, #d9e6d2 0);\\n}\\n.g::after {\\n  content: \\"\\";\\n  display: block;\\n  height: 10px;\\n  margin-top: 20px;\\n  background: linear-gradient(to right, #d9e6d2, transparent);\\n}");', solution: `.g {
  color: #1f3324;
  background: linear-gradient(90deg, #d9e6d2 49%, #f1f5ec 0 79%, #d9e6d2 0);
}
.g::after {
  content: "";
  display: block;
  height: 10px;
  margin-top: 20px;
  background: linear-gradient(to right, #d9e6d2, transparent);
}`, hint: { en: 'First step: **`.g`**: letters `#1f3324`, ground `linear-gradient(90deg, #d9e6d2 49%, #f1f5ec 0 79%, #d9e6d2 0)`', hi: 'Pehla kadam: **`.g`**: akshar `#1f3324`, zameen `linear-gradient(90deg, #d9e6d2 49%, #f1f5ec 0 79%, #d9e6d2 0)`' } } },
  ],
};
