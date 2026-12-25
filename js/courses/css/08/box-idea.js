export default {
  id: 'box-idea',
  title: { en: 'Everything is a box', hi: 'Sab kuch box hai' },
  blocks: [
    { en: `Every element is a rectangle with four layers, from inside to outside:

1. **content**: text or picture
2. **padding**: air inside, it has the colour of the ground
3. **border**: the edge
4. **margin**: air outside, always see-through

\`width\` normally means only the content! A box with \`width: 200px; padding: 20px; border: 5px solid\` is 200 + 40 + 10 = **250** pixels wide. Because nobody likes to count like that, almost all websites begin with one line: \`* { box-sizing: border-box; }\`. Then \`width\` is the whole box with padding and border.`, hi: `Har element ek rectangle hai, chaar parat, andar se bahar:

1. **content**: text ya picture
2. **padding**: andar ki hawa, zameen ka rang
3. **border**: kinara
4. **margin**: bahar ki hawa, hamesha paardarshi

\`width\` normally sirf content! \`width: 200px; padding: 20px; border: 5px solid\` wala box 200 + 40 + 10 = **250** pixel chauda. Aise ginna kisi ko pasand nahi, isliye lagbhag har website ek line se shuru hoti hai: \`* { box-sizing: border-box; }\`. Tab \`width\` poora box, padding aur border ke saath.` },
    { title: { en: 'The same numbers, two sizes', hi: 'Wahi number, do size' }, code: `div {
  width: 200px;
  padding: 20px;
  border: 5px solid teal;
  margin-bottom: 12px;
  background: #e0f5f2;
}
.b { box-sizing: border-box; }`, html: `<div class="a">200 wide, plus air and edge</div>
<div class="b">200 wide, all together</div>` },
    { how: { en: '`.a` is 250 pixels wide on the screen, `.b` exactly 200.', hi: '`.a` screen par 250 pixel, `.b` bilkul 200.' } },
    { exercise: { task: { en: 'Make both boxes count padding and border in.', hi: 'Dono box padding aur border gin kar chalen.' }, html: `<div class="a">200 wide, plus air and edge</div>
<div class="b">200 wide, all together</div>`, starter: '', test: 'return sheet("div {\\n  box-sizing: border-box;\\n}");', solution: `div {
  box-sizing: border-box;
}` } },
    { exercise: { task: { en: 'The famous line for the whole page: `*` with `border-box`; then `.a` is `50%` wide with `30px` padding.', hi: 'Poore page ki mashhoor line: `*` par `border-box`; phir `.a` `50%` chauda, `30px` padding.' }, html: `<div class="a">200 wide, plus air and edge</div>
<div class="b">200 wide, all together</div>`, starter: '', test: 'return sheet("* {\\n  box-sizing: border-box;\\n}\\n.a {\\n  width: 50%;\\n  padding: 30px;\\n}");', solution: `* {
  box-sizing: border-box;
}
.a {
  width: 50%;
  padding: 30px;
}` } },
    { quiz: [{ q: { en: '`width: 300px; padding: 10px; border: 2px solid` without `border-box`. How wide is the box?', hi: '`width: 300px; padding: 10px; border: 2px solid`, bina `border-box`. Box kitna chauda?' }, options: ['300', '312', '324'], answer: 2, why: { en: '300 + 2 × 10 + 2 × 2.', hi: '300 + 2 × 10 + 2 × 2.' } }, { q: { en: 'And with `border-box`?', hi: 'Aur `border-box` ke saath?' }, options: ['300', '324', '276'], answer: 0, why: { en: 'Now `width` is everything. The content gets the remaining 276.', hi: 'Ab `width` sab kuch hai. Content ko bache 276 milte hain.' } }, { q: { en: 'Which layer shows the colour of `background`?', hi: '`background` ka rang kaunsi parat dikhati hai?' }, options: [{ en: 'content only', hi: 'sirf content' }, { en: 'content and padding (and under the border)', hi: 'content aur padding (aur border ke neeche)' }, { en: 'everything, also the margin', hi: 'sab, margin bhi' }], answer: 1, why: { en: 'The margin is always see-through.', hi: 'Margin hamesha paardarshi.' } }] },
  ],
};
