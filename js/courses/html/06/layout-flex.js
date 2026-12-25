export default {
  id: 'layout-flex',
  title: { en: 'Layout with flexbox', hi: 'Flexbox se layout' },
  blocks: [
    { en: `**Flexbox** puts the children of a box into a row or a column.

| On the parent | Effect |
|---|---|
| \`display: flex\` | children stand in a row |
| \`gap: 16px\` | space between them |
| \`justify-content\` | along the row: \`center\`, \`space-between\`, \`flex-end\` |
| \`align-items\` | across: \`center\`, \`flex-start\`, \`stretch\` |
| \`flex-wrap: wrap\` | go to the next line if there is no room |
| \`flex-direction: column\` | from top to bottom |

On a child: \`flex: 1\` takes the free space, \`flex: 2\` twice as much.

Before flexbox people used \`float: left\`. Today \`float\` is only for a picture with text around it.`, hi: `**Flexbox** dabbe ke bachchon ko row ya column mein rakhta hai.

| Parent par | Asar |
|---|---|
| \`display: flex\` | bachche ek row mein |
| \`gap: 16px\` | beech ki jagah |
| \`justify-content\` | row ki disha mein: \`center\`, \`space-between\`, \`flex-end\` |
| \`align-items\` | upar-neeche: \`center\`, \`flex-start\`, \`stretch\` |
| \`flex-wrap: wrap\` | jagah na ho toh agli line |
| \`flex-direction: column\` | upar se neeche |

Bachche par: \`flex: 1\` khaali jagah leta hai, \`flex: 2\` do guna.

Flexbox se pehle log \`float: left\` use karte the. Aaj \`float\` sirf picture ke aas-paas text ke liye hai.` },
    { title: { en: 'A top bar like on every website', hi: 'Har website jaisi top bar' }, code: `<style>
  .bar { display: flex; justify-content: space-between; align-items: center; padding: 14px 20px; background: #101418; color: white; }
  .bar nav { display: flex; gap: 18px; }
  .bar a { color: white; text-decoration: none; }
</style>
<div class="bar">
  <strong>Nova</strong>
  <nav><a href="#1">Shop</a><a href="#2">Story</a><a href="#3">Bag</a></nav>
</div>` },
    { how: { en: `1. \`.bar\` has two children: the name and the menu. \`space-between\` pushes them to the edges.
2. \`align-items: center\` puts both at the same height.
3. \`nav\` is a flex box itself: its links stand in a row with a gap.`, hi: `1. \`.bar\` ke do bachche hain: naam aur menu. \`space-between\` unhe kinaaron par bhejta hai.
2. \`align-items: center\` dono ko ek height par laata hai.
3. \`nav\` khud flex box hai: uske links gap ke saath row mein.` } },
    { title: { en: 'Cards that wrap, and perfect centring', hi: 'Wrap hone wale cards, aur bilkul beech mein' }, code: `<style>
  .cards { display: flex; flex-wrap: wrap; gap: 14px; }
  .cards div { flex: 1 1 140px; background: #f1ece3; padding: 20px; border-radius: 14px; }
  .stage { display: flex; justify-content: center; align-items: center; height: 160px; background: #20303c; color: white; margin-top: 14px; }
</style>
<div class="cards"><div>One</div><div>Two</div><div>Three</div></div>
<div class="stage"><h2>Exactly in the middle</h2></div>` },
    { how: { en: `1. \`flex: 1 1 140px\`: grow, shrink, start with 140 pixels. On a phone two fit into a row, on a computer all three.
2. \`justify-content\` and \`align-items\`, both \`center\`: the famous three-line centring.`, hi: `1. \`flex: 1 1 140px\`: badho, ghato, 140 pixel se shuru. Phone par do ek row mein, computer par teeno.
2. \`justify-content\` aur \`align-items\` dono \`center\`: mashhoor teen line wala centre.` } },
    { quiz: [{ q: { en: '? Where do you write `display: flex`?', hi: '`display: flex` kahan likhte hain?' }, options: [{ en: 'On each child', hi: 'Har bachche par' }, { en: 'On the parent', hi: 'Parent par' }, { en: 'On `body` only', hi: 'Sirf `body` par' }, { en: 'In the head', hi: 'Head mein' }], answer: 1, why: { en: 'The parent arranges its children.', hi: 'Parent apne bachchon ko sajata hai.' } }, { q: { en: '? Logo left, menu right: which value?', hi: 'Logo left, menu right: kaunsi value?' }, options: ['`justify-content: center`', '`justify-content: space-between`', '`align-items: stretch`', '`flex-wrap: wrap`'], answer: 1, why: { en: 'All free space goes between the two.', hi: 'Saari khaali jagah dono ke beech jaati hai.' } }, { q: { en: '? What does `flex: 1` on all three children do?', hi: 'Teeno bachchon par `flex: 1` kya karta hai?' }, options: [{ en: 'All get the same width', hi: 'Sab barabar chaude' }, { en: 'Only the first is visible', hi: 'Sirf pehla dikhta hai' }, { en: 'They stand below each other', hi: 'Neeche-neeche aate hain' }, { en: 'They are 1 pixel wide', hi: '1 pixel chaude' }], answer: 0, why: { en: 'The free space is shared in equal parts.', hi: 'Khaali jagah barabar bantti hai.' } }] },
    { exercise: { task: { en: 'Put the three boxes into a row with a gap of 10 pixels.', hi: 'Teen dabbe ek row mein 10 pixel gap ke saath rakho.' }, starter: `<style>
  .row div { background: gold; padding: 16px; }
</style>
<div class="row"><div>A</div><div>B</div><div>C</div></div>`, test: 'return same("\\u003cstyle>\\n  .row { display: flex; gap: 10px; }\\n  .row div { background: gold; padding: 16px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"row\\">\\u003cdiv>A\\u003c/div>\\u003cdiv>B\\u003c/div>\\u003cdiv>C\\u003c/div>\\u003c/div>");', solution: `<style>
  .row { display: flex; gap: 10px; }
  .row div { background: gold; padding: 16px; }
</style>
<div class="row"><div>A</div><div>B</div><div>C</div></div>` } },
    { exercise: { task: { en: 'Name on the left, price on the right: use flexbox on `.line`.', hi: 'Naam left, daam right: `.line` par flexbox use karo.' }, starter: `<style>

</style>
<div class="line"><span>Filter coffee</span><span>₹50</span></div>`, test: 'return same("\\u003cstyle>\\n  .line { display: flex; justify-content: space-between; }\\n\\u003c/style>\\n\\u003cdiv class=\\"line\\">\\u003cspan>Filter coffee\\u003c/span>\\u003cspan>₹50\\u003c/span>\\u003c/div>");', solution: `<style>
  .line { display: flex; justify-content: space-between; }
</style>
<div class="line"><span>Filter coffee</span><span>₹50</span></div>` } },
    { exercise: { task: { en: 'Put the word exactly in the middle of the box, in both directions.', hi: 'Shabd ko dabbe ke bilkul beech mein rakho, dono disha mein.' }, starter: `<style>
  .box { height: 200px; background: black; color: white; }
</style>
<div class="box"><h2>Silence</h2></div>`, test: 'return same("\\u003cstyle>\\n  .box { height: 200px; background: black; color: white; display: flex; justify-content: center; align-items: center; }\\n\\u003c/style>\\n\\u003cdiv class=\\"box\\">\\u003ch2>Silence\\u003c/h2>\\u003c/div>");', solution: `<style>
  .box { height: 200px; background: black; color: white; display: flex; justify-content: center; align-items: center; }
</style>
<div class="box"><h2>Silence</h2></div>` } },
    { exercise: { task: { en: 'Let the boxes wrap to the next line when there is no room. The gap is 12 pixels.', hi: 'Jagah na ho toh dabbe agli line mein jaayein. Gap 12 pixel.' }, starter: `<style>
  .tags { display: flex; }
  .tags span { padding: 8px 40px; background: #dcebff; }
</style>
<div class="tags"><span>Red</span><span>Green</span><span>Blue</span><span>Yellow</span><span>Black</span></div>`, test: 'return same("\\u003cstyle>\\n  .tags { display: flex; flex-wrap: wrap; gap: 12px; }\\n  .tags span { padding: 8px 40px; background: #dcebff; }\\n\\u003c/style>\\n\\u003cdiv class=\\"tags\\">\\u003cspan>Red\\u003c/span>\\u003cspan>Green\\u003c/span>\\u003cspan>Blue\\u003c/span>\\u003cspan>Yellow\\u003c/span>\\u003cspan>Black\\u003c/span>\\u003c/div>");', solution: `<style>
  .tags { display: flex; flex-wrap: wrap; gap: 12px; }
  .tags span { padding: 8px 40px; background: #dcebff; }
</style>
<div class="tags"><span>Red</span><span>Green</span><span>Blue</span><span>Yellow</span><span>Black</span></div>` } },
    { exercise: { task: { en: 'The content should take all free space, the side only its own width: give `main` the value `flex: 1`.', hi: 'Content saari khaali jagah le, side sirf apni chaudai: `main` ko `flex: 1` do.' }, starter: `<style>
  .page { display: flex; gap: 16px; }
  aside { background: #ffe9c7; padding: 12px; }
  main { background: #e6f2e6; padding: 12px; }
</style>
<div class="page"><aside>Menu</aside><main>Story</main></div>`, test: 'return same("\\u003cstyle>\\n  .page { display: flex; gap: 16px; }\\n  aside { background: #ffe9c7; padding: 12px; }\\n  main { background: #e6f2e6; padding: 12px; flex: 1; }\\n\\u003c/style>\\n\\u003cdiv class=\\"page\\">\\u003caside>Menu\\u003c/aside>\\u003cmain>Story\\u003c/main>\\u003c/div>");', solution: `<style>
  .page { display: flex; gap: 16px; }
  aside { background: #ffe9c7; padding: 12px; }
  main { background: #e6f2e6; padding: 12px; flex: 1; }
</style>
<div class="page"><aside>Menu</aside><main>Story</main></div>` } },
    { exercise: { task: { en: 'Three equal columns: each `div` in `.cols` takes the same share. The gap is 8 pixels.', hi: 'Teen barabar columns: `.cols` ka har `div` barabar hissa le. Gap 8 pixel.' }, starter: `<style>
  .cols div { background: #f3d9fa; padding: 14px; }
</style>
<div class="cols"><div>Long text here</div><div>Hi</div><div>Yes</div></div>`, test: 'return same("\\u003cstyle>\\n  .cols { display: flex; gap: 8px; }\\n  .cols div { background: #f3d9fa; padding: 14px; flex: 1; }\\n\\u003c/style>\\n\\u003cdiv class=\\"cols\\">\\u003cdiv>Long text here\\u003c/div>\\u003cdiv>Hi\\u003c/div>\\u003cdiv>Yes\\u003c/div>\\u003c/div>");', solution: `<style>
  .cols { display: flex; gap: 8px; }
  .cols div { background: #f3d9fa; padding: 14px; flex: 1; }
</style>
<div class="cols"><div>Long text here</div><div>Hi</div><div>Yes</div></div>` } },
    { exercise: { task: { en: 'Build a top bar: `.top` is a flex box with both parts at the edges and at the same height, padding 16 pixels, background `navy`, text `white`.', hi: 'Top bar banao: `.top` flex box, dono hisse kinaaron par aur ek height par, padding 16 pixel, background `navy`, text `white`.' }, starter: `<style>

</style>
<header class="top"><h1>Radio 9</h1><p>Live now</p></header>`, test: 'return same("\\u003cstyle>\\n  .top { display: flex; justify-content: space-between; align-items: center; padding: 16px; background: navy; color: white; }\\n\\u003c/style>\\n\\u003cheader class=\\"top\\">\\u003ch1>Radio 9\\u003c/h1>\\u003cp>Live now\\u003c/p>\\u003c/header>");', solution: `<style>
  .top { display: flex; justify-content: space-between; align-items: center; padding: 16px; background: navy; color: white; }
</style>
<header class="top"><h1>Radio 9</h1><p>Live now</p></header>` } },
    { exercise: { task: { en: 'Turn the row into a column from top to bottom with a gap of 6 pixels.', hi: 'Row ko upar se neeche column banao, gap 6 pixel.' }, starter: `<style>
  .list { display: flex; }
  .list a { background: #eee; padding: 10px; }
</style>
<div class="list"><a href="#1">One</a><a href="#2">Two</a></div>`, test: 'return same("\\u003cstyle>\\n  .list { display: flex; flex-direction: column; gap: 6px; }\\n  .list a { background: #eee; padding: 10px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"list\\">\\u003ca href=\\"#1\\">One\\u003c/a>\\u003ca href=\\"#2\\">Two\\u003c/a>\\u003c/div>");', solution: `<style>
  .list { display: flex; flex-direction: column; gap: 6px; }
  .list a { background: #eee; padding: 10px; }
</style>
<div class="list"><a href="#1">One</a><a href="#2">Two</a></div>` } },
  ],
};
