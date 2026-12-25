export default {
  id: 'box-model',
  title: { en: 'The box: padding, border, margin', hi: 'Box: padding, border, margin' },
  blocks: [
    { en: `Every element is a box. From the inside to the outside:

1. **Content**: the text or picture
2. **Padding**: space inside, between content and border. It has the background colour.
3. **Border**: the line around
4. **Margin**: space outside, to the neighbours. It is always see-through.

\`border: 2px solid teal\` has three parts: thickness, style (\`solid\`, \`dashed\`, \`dotted\`, \`double\`) and colour.`, hi: `Har element ek box hai. Andar se bahar:

1. **Content**: text ya picture
2. **Padding**: andar ki jagah, content aur border ke beech. Isme background rang hota hai.
3. **Border**: aas-paas ki line
4. **Margin**: bahar ki jagah, padosiyon tak. Hamesha aar-paar.

\`border: 2px solid teal\` ke teen hisse: motai, style (\`solid\`, \`dashed\`, \`dotted\`, \`double\`) aur rang.` },
    { title: { en: 'From a plain text to a card', hi: 'Saade text se card tak' }, code: `<style>
  .card {
    background: #ffffff;
    border: 1px solid #e3ddd2;
    border-radius: 16px;
    padding: 24px;
    margin: 20px auto;
    max-width: 320px;
    box-shadow: 0 10px 30px rgb(0 0 0 / 12%);
  }
  body { background: #f6f2ea; }
</style>
<div class="card">
  <h2>Masala chai</h2>
  <p>Fresh ginger, cardamom and strong Assam tea.</p>
</div>` },
    { how: { en: `1. \`padding: 24px\` gives the text air on all sides.
2. \`border-radius\` makes the corners round.
3. \`margin: 20px auto\`: 20 pixels above and below, and \`auto\` left and right puts the box in the middle.
4. \`max-width\` stops the card from getting too wide on a big screen.
5. \`box-shadow: 0 10px 30px …\`: move 0 to the side, 10 down, blur 30. A soft, light shadow looks better than a dark, hard one.`, hi: `1. \`padding: 24px\` text ko har taraf jagah deta hai.
2. \`border-radius\` kone gol karta hai.
3. \`margin: 20px auto\`: upar-neeche 20 pixel, aur left-right \`auto\` box ko beech mein laata hai.
4. \`max-width\` badi screen par card ko bahut chauda hone se rokta hai.
5. \`box-shadow: 0 10px 30px …\`: side mein 0, neeche 10, blur 30. Naram halki shadow kaali tez shadow se achhi lagti hai.` } },
    { en: `Sides can differ:

- \`padding: 10px\` all four sides
- \`padding: 10px 30px\` top and bottom 10, left and right 30
- \`padding: 5px 10px 15px 20px\` top, right, bottom, left (like a clock)
- \`padding-left: 20px\` only one side`, hi: `Har side alag ho sakti hai:

- \`padding: 10px\` chaaron taraf
- \`padding: 10px 30px\` upar-neeche 10, left-right 30
- \`padding: 5px 10px 15px 20px\` upar, right, neeche, left (ghadi ki tarah)
- \`padding-left: 20px\` sirf ek side` },
    { tip: { en: 'By default `width` counts only the content, so padding and border make the box bigger. Almost every professional page starts with `* { box-sizing: border-box; }`: then `width` includes both.', hi: 'Normally `width` sirf content ginta hai, isliye padding aur border box ko bada karte hain. Lagbhag har professional page `* { box-sizing: border-box; }` se shuru hota hai: phir `width` mein dono shaamil hain.' } },
    { quiz: [{ q: { en: '? Which space has the background colour?', hi: 'Kis jagah mein background rang hota hai?' }, options: ['Padding', 'Margin', { en: 'Both', hi: 'Dono' }, { en: 'None', hi: 'Koi nahi' }], answer: 0, why: { en: 'Margin is outside the box.', hi: 'Margin box ke bahar hai.' } }, { q: { en: '? `padding: 10px 40px` means …', hi: '`padding: 10px 40px` ka matlab …' }, options: [{ en: 'left 10, right 40', hi: 'left 10, right 40' }, { en: 'top and bottom 10, left and right 40', hi: 'upar-neeche 10, left-right 40' }, { en: 'top 10, bottom 40', hi: 'upar 10, neeche 40' }, { en: 'only two sides', hi: 'sirf do side' }], answer: 1, why: { en: 'Two values: first up and down, then the sides.', hi: 'Do value: pehle upar-neeche, phir side.' } }, { q: { en: '? How do you put a box with a width in the middle?', hi: 'Width wale box ko beech mein kaise laate hain?' }, options: ['`text-align: middle`', '`padding: auto`', '`margin: 0 auto`', '`border: center`'], answer: 2, why: { en: 'Equal automatic margins on both sides.', hi: 'Dono taraf barabar automatic margin.' } }] },
    { exercise: { task: { en: 'Give the paragraph `Notice` a border: 3 pixels, solid, `red`.', hi: 'Paragraph `Notice` ko border do: 3 pixel, solid, `red`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"border: 3px solid red\\">Notice\\u003c/p>");', solution: '<p style="border: 3px solid red">Notice</p>' } },
    { exercise: { task: { en: 'Give the paragraph `Air` a `lightblue` background and 30 pixels of space inside on all sides.', hi: 'Paragraph `Air` ko `lightblue` background aur andar chaaron taraf 30 pixel jagah do.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"background-color: lightblue; padding: 30px\\">Air\\u003c/p>");', solution: '<p style="background-color: lightblue; padding: 30px">Air</p>' } },
    { exercise: { task: { en: 'Write a rule for `.box`: border 2 pixels `dashed` `green`, padding 20 pixels, round corners of 12 pixels.', hi: '`.box` ka rule likho: border 2 pixel `dashed` `green`, padding 20 pixel, 12 pixel gol kone.' }, starter: `<style>

</style>
<div class="box">Cut along the line</div>`, test: 'return same("\\u003cstyle>\\n  .box { border: 2px dashed green; padding: 20px; border-radius: 12px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"box\\">Cut along the line\\u003c/div>");', solution: `<style>
  .box { border: 2px dashed green; padding: 20px; border-radius: 12px; }
</style>
<div class="box">Cut along the line</div>` } },
    { exercise: { task: { en: 'Put this box of 300 pixels into the middle of the page, with no margin above and below.', hi: '300 pixel ka ye box page ke beech mein laao, upar-neeche margin 0.' }, starter: `<style>
  .ticket { width: 300px; border: 1px solid black; }
</style>
<div class="ticket">Seat 14</div>`, test: 'return same("\\u003cstyle>\\n  .ticket { width: 300px; border: 1px solid black; margin: 0 auto; }\\n\\u003c/style>\\n\\u003cdiv class=\\"ticket\\">Seat 14\\u003c/div>");', solution: `<style>
  .ticket { width: 300px; border: 1px solid black; margin: 0 auto; }
</style>
<div class="ticket">Seat 14</div>` } },
    { exercise: { task: { en: 'Give the box 10 pixels of padding above and below and 40 pixels left and right, in one declaration.', hi: 'Box ko upar-neeche 10 pixel aur left-right 40 pixel padding do, ek hi declaration mein.' }, starter: '<p style="background-color: gold">Subscribe</p>', test: 'return same("\\u003cp style=\\"background-color: gold; padding: 10px 40px\\">Subscribe\\u003c/p>");', solution: '<p style="background-color: gold; padding: 10px 40px">Subscribe</p>' } },
    { exercise: { task: { en: 'Give `h2` only a line below: 4 pixels, solid, `#c9a227` (`border-bottom`).', hi: '`h2` ko sirf neeche line do: 4 pixel, solid, `#c9a227` (`border-bottom`).' }, starter: `<style>

</style>
<h2>Our story</h2>`, test: 'return same("\\u003cstyle>\\n  h2 { border-bottom: 4px solid #c9a227; }\\n\\u003c/style>\\n\\u003ch2>Our story\\u003c/h2>");', solution: `<style>
  h2 { border-bottom: 4px solid #c9a227; }
</style>
<h2>Our story</h2>` } },
    { exercise: { task: { en: 'Make this photo a circle: width and height 160 pixels, `border-radius` 50%, `object-fit: cover`.', hi: 'Is photo ko gol banao: width aur height 160 pixel, `border-radius` 50%, `object-fit: cover`.' }, starter: `<style>
  img { }
</style>
<img src="photos/coffee.jpg" alt="Cups of coffee">`, test: 'return same("\\u003cstyle>\\n  img { width: 160px; height: 160px; border-radius: 50%; object-fit: cover; }\\n\\u003c/style>\\n\\u003cimg src=\\"photos/coffee.jpg\\" alt=\\"Cups of coffee\\">");', solution: `<style>
  img { width: 160px; height: 160px; border-radius: 50%; object-fit: cover; }
</style>
<img src="photos/coffee.jpg" alt="Cups of coffee">` } },
    { exercise: { task: { en: 'Give the card a soft shadow: 0 to the side, 8 pixels down, 24 pixels blur, 15% black.', hi: 'Card ko naram shadow do: side 0, neeche 8 pixel, blur 24 pixel, 15% kaala.' }, starter: `<style>
  .card { background: white; padding: 20px; border-radius: 14px; }
</style>
<div class="card">Silver ring</div>`, test: 'return same("\\u003cstyle>\\n  .card { background: white; padding: 20px; border-radius: 14px; box-shadow: 0 8px 24px rgb(0 0 0 / 15%); }\\n\\u003c/style>\\n\\u003cdiv class=\\"card\\">Silver ring\\u003c/div>");', solution: `<style>
  .card { background: white; padding: 20px; border-radius: 14px; box-shadow: 0 8px 24px rgb(0 0 0 / 15%); }
</style>
<div class="card">Silver ring</div>` } },
    { exercise: { task: { en: 'Let `width` include padding and border for all elements: write the rule with the `*` selector.', hi: 'Saare elements ke `width` mein padding aur border shaamil karo: `*` selector wala rule likho.' }, starter: `<style>
  .half { width: 200px; padding: 20px; border: 5px solid navy; }
</style>
<div class="half">200 wide in total</div>`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; }\\n  .half { width: 200px; padding: 20px; border: 5px solid navy; }\\n\\u003c/style>\\n\\u003cdiv class=\\"half\\">200 wide in total\\u003c/div>");', solution: `<style>
  * { box-sizing: border-box; }
  .half { width: 200px; padding: 20px; border: 5px solid navy; }
</style>
<div class="half">200 wide in total</div>` } },
    { exercise: { task: { en: 'Build a price tag from nothing: a paragraph `₹1,499` with `white` text on `#143d33`, padding 12 and 24 pixels, corners of 999 pixels, `display: inline-block`.', hi: 'Price tag shuru se banao: paragraph `₹1,499`, `#143d33` par `white` text, padding 12 aur 24 pixel, kone 999 pixel, `display: inline-block`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"color: white; background-color: #143d33; padding: 12px 24px; border-radius: 999px; display: inline-block\\">₹1,499\\u003c/p>");', solution: '<p style="color: white; background-color: #143d33; padding: 12px 24px; border-radius: 999px; display: inline-block">₹1,499</p>' } },
  ],
};
