export default {
  id: 'layers-above',
  title: { en: 'Who lies on top: z-index', hi: 'Upar kaun: z-index' },
  blocks: [
    { en: `Later boxes lie over earlier ones. \`z-index\` changes that: higher numbers are nearer to you. It works for boxes with a \`position\` (not \`static\`) and for children of Flex and Grid.

The surprise: some boxes open a **world of their own** (a stacking context): then even \`z-index: 9999\` inside cannot get out of it. That happens with \`z-index\` plus position, \`opacity\` below 1, \`transform\`, \`filter\`, \`isolation: isolate\`.`, hi: `Baad ke box pehle walon ke upar. \`z-index\` ise badalta hai: bada number tumhare paas. \`position\` wale (\`static\` nahi) box aur Flex, Grid ke bachchon par chalta hai.

Hairani: kuch box **apni duniya** kholte hain (stacking context): tab andar ka \`z-index: 9999\` bhi bahar nahi nikalta. Ye hota hai: \`z-index\` aur position, \`opacity\` 1 se kam, \`transform\`, \`filter\`, \`isolation: isolate\`.` },
    { exercise: { task: { en: 'A comes to the front, over B and C.', hi: 'A sabse aage, B aur C ke upar.' }, html: `<style data-cs>
@layer base {
  .desk { position: relative; height: 200px; }
  .sheet { position: absolute; width: 120px; height: 120px; padding: 10px; box-sizing: border-box; font: 800 24px system-ui; color: white; }
  .a { left: 10px; top: 10px; background: crimson; }
  .b { left: 60px; top: 40px; background: teal; }
  .c { left: 110px; top: 70px; background: orange; }
}
</style>
<div class="desk"><div class="sheet a">A</div><div class="sheet b">B</div><div class="sheet c">C</div></div>`, starter: '', test: `return ck(["loose",["js:Number(getComputedStyle($('.a')).zIndex) > (Number(getComputedStyle($('.b')).zIndex) || 0) && Number(getComputedStyle($('.a')).zIndex) > (Number(getComputedStyle($('.c')).zIndex) || 0)","A should lie on top","A sabse upar ho"]]);`, solution: `.a {
  z-index: 1;
}` } },
    { exercise: { task: { en: 'C goes behind both others, with a negative number.', hi: 'C dono ke peeche, negative number se.' }, html: `<style data-cs>
@layer base {
  .desk { position: relative; height: 200px; }
  .sheet { position: absolute; width: 120px; height: 120px; padding: 10px; box-sizing: border-box; font: 800 24px system-ui; color: white; }
  .a { left: 10px; top: 10px; background: crimson; }
  .b { left: 60px; top: 40px; background: teal; }
  .c { left: 110px; top: 70px; background: orange; }
}
</style>
<div class="desk"><div class="sheet a">A</div><div class="sheet b">B</div><div class="sheet c">C</div></div>`, starter: '', test: `return ck(["loose",["js:Number(getComputedStyle($('.c')).zIndex) \\u003c (Number(getComputedStyle($('.a')).zIndex) || 0) && Number(getComputedStyle($('.c')).zIndex) \\u003c (Number(getComputedStyle($('.b')).zIndex) || 0)","C should lie at the back","C sabse peeche ho"]]);`, solution: `.c {
  z-index: -1;
}` } },
    { exercise: { task: { en: 'The order from top to bottom: B, A, C, with the numbers 3, 2, 1.', hi: 'Upar se neeche: B, A, C, number 3, 2, 1.' }, html: `<style data-cs>
@layer base {
  .desk { position: relative; height: 200px; }
  .sheet { position: absolute; width: 120px; height: 120px; padding: 10px; box-sizing: border-box; font: 800 24px system-ui; color: white; }
  .a { left: 10px; top: 10px; background: crimson; }
  .b { left: 60px; top: 40px; background: teal; }
  .c { left: 110px; top: 70px; background: orange; }
}
</style>
<div class="desk"><div class="sheet a">A</div><div class="sheet b">B</div><div class="sheet c">C</div></div>`, starter: '', test: 'return sheet(".b {\\n  z-index: 3;\\n}\\n.a {\\n  z-index: 2;\\n}\\n.c {\\n  z-index: 1;\\n}");', solution: `.b {
  z-index: 3;
}
.a {
  z-index: 2;
}
.c {
  z-index: 1;
}` } },
    { exercise: { task: { en: 'The whole desk keeps its numbers to itself, so that it cannot cover the menu of the page: `isolation: isolate`.', hi: 'Poora desk apne number apne tak rakhe, taaki page ke menu ko na dhake: `isolation: isolate`.' }, html: `<style data-cs>
@layer base {
  .desk { position: relative; height: 200px; }
  .sheet { position: absolute; width: 120px; height: 120px; padding: 10px; box-sizing: border-box; font: 800 24px system-ui; color: white; }
  .a { left: 10px; top: 10px; background: crimson; }
  .b { left: 60px; top: 40px; background: teal; }
  .c { left: 110px; top: 70px; background: orange; }
}
</style>
<div class="desk"><div class="sheet a">A</div><div class="sheet b">B</div><div class="sheet c">C</div></div>`, starter: '', test: 'return sheet(".desk {\\n  isolation: isolate;\\n}");', solution: `.desk {
  isolation: isolate;
}` } },
    { quiz: [{ q: { en: 'A box has `z-index: 9999` and still lies under the menu. Why?', hi: 'Box par `z-index: 9999`, phir bhi menu ke neeche. Kyun?' }, options: [{ en: '10000 is needed', hi: '10000 chahiye' }, { en: 'One of its parents has a world of its own with a low number', hi: 'Uske kisi parent ki apni duniya hai, number kam' }, { en: '`z-index` is out of date', hi: '`z-index` purana ho gaya' }], answer: 1, why: { en: 'Compare the parents, not the children.', hi: 'Parents ko milao, bachchon ko nahi.' } }] },
  ],
};
