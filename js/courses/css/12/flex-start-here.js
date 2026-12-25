export default {
  id: 'flex-start-here',
  title: { en: 'Flex: the idea', hi: 'Flex: idea' },
  blocks: [
    { en: `Write \`display: flex\` for a **parent**, and its children stand next to each other. Two words are important:

- the **main axis**: the direction in which the children stand (normally from left to right)
- the **cross axis**: the other direction

\`justify-content\` moves the children along the main axis, \`align-items\` across it, \`gap\` is the distance. With these four lines you can build 90% of all bars, rows and buttons.`, hi: `**Parent** par \`display: flex\` likho, bachche saath-saath khade. Do shabd zaroori:

- **main axis**: bachche jis disha mein khade (normally left se right)
- **cross axis**: doosri disha

\`justify-content\` bachchon ko main axis par, \`align-items\` aar-paar khiskata hai, \`gap\` doori. In chaar lines se 90% bar, row aur button ban jaate hain.` },
    { title: { en: 'A menu bar in four lines', hi: 'Chaar lines mein menu bar' }, code: `.bar {
  display: flex;
  align-items: center;
  gap: 18px;
}
.bar b { margin-right: auto; }`, html: `<style data-cs>
@layer base {
  .bar { padding: 14px 18px; background: #1b2a49; color: white; }
  .bar a { color: white; }
}
</style>
<nav class="bar"><b>Fort Books</b><a href="#n">New</a><a href="#u">Used</a><a href="#w">Way</a></nav>` },
    { how: { en: `1. All children stand in a row, with 18 pixels between them, on the same height.
2. The trick: \`margin-right: auto\` for the name eats all free room. So the links are pushed to the right.`, hi: `1. Saare bachche ek line mein, beech mein 18 pixel, same height par.
2. Trick: naam par \`margin-right: auto\` saari khaali jagah kha jaata hai. Isliye links right mein.` } },
    { exercise: { task: { en: 'Everything in the bar stands at the right end, with `24px` between.', hi: 'Bar mein sab right mein, beech mein `24px`.' }, html: `<style data-cs>
@layer base {
  .bar { padding: 14px 18px; background: #1b2a49; color: white; }
  .bar a { color: white; }
}
</style>
<nav class="bar"><b>Fort Books</b><a href="#n">New</a><a href="#u">Used</a><a href="#w">Way</a></nav>`, starter: '', test: 'return sheet(".bar {\\n  display: flex;\\n  justify-content: flex-end;\\n  gap: 24px;\\n}");', solution: `.bar {
  display: flex;
  justify-content: flex-end;
  gap: 24px;
}` } },
    { exercise: { task: { en: 'The first and the last child touch the edges, the rest is shared equally between them.', hi: 'Pehla aur aakhri bachcha kinare par, baaki jagah barabar beech mein.' }, html: `<style data-cs>
@layer base {
  .bar { padding: 14px 18px; background: #1b2a49; color: white; }
  .bar a { color: white; }
}
</style>
<nav class="bar"><b>Fort Books</b><a href="#n">New</a><a href="#u">Used</a><a href="#w">Way</a></nav>`, starter: '', test: 'return sheet(".bar {\\n  display: flex;\\n  justify-content: space-between;\\n}");', solution: `.bar {
  display: flex;
  justify-content: space-between;
}` } },
    { exercise: { task: { en: 'The bar is `120px` high, and all children stand in its middle, in both directions, with `16px` between them.', hi: 'Bar `120px` oonchi, saare bachche dono disha mein beech, beech mein `16px`.' }, html: `<style data-cs>
@layer base {
  .bar { padding: 14px 18px; background: #1b2a49; color: white; }
  .bar a { color: white; }
}
</style>
<nav class="bar"><b>Fort Books</b><a href="#n">New</a><a href="#u">Used</a><a href="#w">Way</a></nav>`, starter: '', test: 'return sheet(".bar {\\n  display: flex;\\n  height: 120px;\\n  justify-content: center;\\n  align-items: center;\\n  gap: 16px;\\n}");', solution: `.bar {
  display: flex;
  height: 120px;
  justify-content: center;
  align-items: center;
  gap: 16px;
}` } },
    { quiz: [{ q: { en: '`display: flex` belongs to …', hi: '`display: flex` kis par?' }, options: [{ en: 'each child', hi: 'har bachche par' }, { en: 'the parent of the things you want to arrange', hi: 'un cheezon ke parent par jinhe sajana hai' }, { en: 'the whole page', hi: 'poore page par' }], answer: 1, why: { en: 'The parent arranges its **direct** children, not the grandchildren.', hi: 'Parent apne **seedhe** bachchon ko sajata hai, pote-poti ko nahi.' } }] },
  ],
};
