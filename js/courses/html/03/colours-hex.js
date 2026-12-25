export default {
  id: 'colours-hex',
  title: { en: 'HEX colours', hi: 'HEX rang' },
  blocks: [
    { en: `Designers write most colours as **HEX**: \`#ff9933\`. It is the same as \`rgb\`, only shorter: two characters for red, two for green, two for blue.

\`#ff9933\` → red \`ff\`, green \`99\`, blue \`33\`

HEX counts with 16 digits: \`0 1 2 3 4 5 6 7 8 9 a b c d e f\`. So \`a\` is 10 and \`f\` is 15.

\`99\` in hex is 9 × 16 + 9 = 153. \`ff\` is 15 × 16 + 15 = 255, the maximum. \`00\` is 0.

If both characters of every pair are the same, you may shorten: \`#ff9933\` = \`#f93\`.`, hi: `Designer zyadatar rang **HEX** mein likhte hain: \`#ff9933\`. Ye \`rgb\` hi hai, bas chhota: do akshar red ke, do green ke, do blue ke.

\`#ff9933\` → red \`ff\`, green \`99\`, blue \`33\`

HEX 16 digits se ginta hai: \`0 1 2 3 4 5 6 7 8 9 a b c d e f\`. Toh \`a\` 10 hai aur \`f\` 15.

Hex mein \`99\` = 9 × 16 + 9 = 153. \`ff\` = 15 × 16 + 15 = 255, sabse zyada. \`00\` = 0.

Agar har jodi ke dono akshar same hain, toh chhota kar sakte ho: \`#ff9933\` = \`#f93\`.` },
    { title: { en: 'The same colour three ways', hi: 'Ek hi rang teen tareeke se' }, code: `<p style="background: rgb(255, 153, 51)">rgb(255, 153, 51)</p>
<p style="background: #ff9933">#ff9933</p>
<p style="background: #f93">#f93</p>
<p style="background: #000; color: #fff">#000 black, #fff white</p>
<p style="background: #0f62d6; color: #fff">#0f62d6</p>` },
    { how: { en: `1. The first three lines have exactly the same colour.
2. \`#000\` is black and \`#fff\` is white.
3. \`#0f62d6\` can't be shortened, because \`0f\` is not a pair of equal characters.`, hi: `1. Pehli teen lines ka rang bilkul same hai.
2. \`#000\` kaala aur \`#fff\` safed.
3. \`#0f62d6\` chhota nahi ho sakta, kyunki \`0f\` mein dono akshar same nahi.` } },
    { title: { en: 'Palettes that look expensive', hi: 'Palette jo mehenge lagte hain' }, code: `<style>
  .set { display: flex; margin-bottom: 14px; }
  .set b { flex: 1; padding: 26px 4px; text-align: center; font: 13px sans-serif; }
</style>
<div class="set">
  <b style="background: #12100e; color: #fff">#12100e</b>
  <b style="background: #c9a227">#c9a227</b>
  <b style="background: #f4efe6">#f4efe6</b>
</div>
<div class="set">
  <b style="background: #0b1f3a; color: #fff">#0b1f3a</b>
  <b style="background: #e8c39e">#e8c39e</b>
  <b style="background: #ffffff">#ffffff</b>
</div>
<div class="set">
  <b style="background: #143d33; color: #fff">#143d33</b>
  <b style="background: #d9b8a0">#d9b8a0</b>
  <b style="background: #f7f3ee">#f7f3ee</b>
</div>` },
    { how: { en: 'Three sets for a watch shop, a hotel and a spa. Each has one very dark colour, one warm accent and one very light one. Few colours with strong contrast look calm and expensive.', hi: 'Teen set: watch shop, hotel aur spa ke liye. Har ek mein ek bahut dark, ek garam accent aur ek bahut halka rang. Kam rang aur tez contrast shaant aur mehenga lagta hai.' } },
    { quiz: [{ q: { en: '? Which pair in `#1a2b3c` is green?', hi: '`#1a2b3c` mein green ki jodi kaunsi hai?' }, options: ['`1a`', '`2b`', '`3c`', '`#1`'], answer: 1, why: { en: 'Red, green, blue, two characters each.', hi: 'Red, green, blue, do-do akshar.' } }, { q: { en: '? What is `#ffffff`?', hi: '`#ffffff` kya hai?' }, options: [{ en: 'Black', hi: 'Kaala' }, { en: 'White', hi: 'Safed' }, { en: 'Grey', hi: 'Grey' }, { en: 'Red', hi: 'Laal' }], answer: 1, why: { en: 'All three lamps at full power.', hi: 'Teeno batti poori.' } }, { q: { en: '? Which is the short form of `#cc0066`?', hi: '`#cc0066` ka short form?' }, options: ['`#c06c`', '`#c06`', '`#066`', '`#cc06`'], answer: 1, why: { en: 'Take one character of each equal pair.', hi: 'Har same jodi se ek akshar lo.' } }, { q: { en: '? How much is hex `10`?', hi: 'Hex `10` kitna hai?' }, options: ['10', '16', '1', '100'], answer: 1, why: { en: '1 × 16 + 0.', hi: '1 × 16 + 0.' } }] },
    { exercise: { task: { en: 'Write the paragraph `Snow` in white on black with the short HEX forms.', hi: 'Paragraph `Snow` kaale par safed likho, chhote HEX forms se.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"color: #fff; background-color: #000\\">Snow\\u003c/p>") && ck([["src:/#fff\\\\b/i","Use #fff","#fff use karo"],["src:/#000\\\\b/i","Use #000","#000 use karo"]]);', solution: '<p style="color: #fff; background-color: #000">Snow</p>' } },
    { exercise: { task: { en: 'Write the heading `Royal Palace` (`h1`) in the colour `#c9a227`.', hi: 'Heading `Royal Palace` (`h1`) `#c9a227` rang mein likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1 style=\\"color: #c9a227\\">Royal Palace\\u003c/h1>");', solution: '<h1 style="color: #c9a227">Royal Palace</h1>' } },
    { exercise: { task: { en: 'Change `rgb(255, 0, 128)` to HEX. Hint: 128 is `80`.', hi: '`rgb(255, 0, 128)` ko HEX mein badlo. Hint: 128 `80` hai.' }, starter: '<p style="background-color: rgb(255, 0, 128)">Gulal</p>', test: 'return same("\\u003cp style=\\"background-color: #ff0080\\">Gulal\\u003c/p>") && ck([["src:/#ff0080/i","Write it as HEX: # and six characters.","HEX mein likho: # aur chhah akshar."]]);', solution: '<p style="background-color: #ff0080">Gulal</p>' } },
    { exercise: { task: { en: 'Shorten both colours without changing them.', hi: 'Dono rang bina badle chhote karo.' }, starter: '<p style="color: #ffffff; background-color: #336699">Ocean</p>', test: 'return same("\\u003cp style=\\"color: #fff; background-color: #369\\">Ocean\\u003c/p>") && ck([["src:/#fff\\\\b/i","Shorten the white.","Safed ko chhota karo."],["src:/#369\\\\b/","Shorten the blue.","Neele ko chhota karo."]]);', solution: '<p style="color: #fff; background-color: #369">Ocean</p>' } },
    { exercise: { task: { en: 'The HEX colours are broken: one has no `#`, one has a letter that hex does not know (`g` should be `f`).', hi: 'HEX rang toote hain: ek mein `#` nahi, ek mein aisa akshar jo hex mein nahi (`g` ki jagah `f`).' }, starter: `<p style="color: 8b0000">Deep red</p>
<p style="color: #00g000">Green</p>`, test: 'return same("\\u003cp style=\\"color: #8b0000\\">Deep red\\u003c/p>\\n\\u003cp style=\\"color: #00f000\\">Green\\u003c/p>");', solution: `<p style="color: #8b0000">Deep red</p>
<p style="color: #00f000">Green</p>` } },
    { exercise: { task: { en: 'Build a hotel theme with a `<style>`: `body` background `#0b1f3a` and text `#ffffff`, `h1` colour `#e8c39e`.', hi: '`<style>` se hotel theme banao: `body` background `#0b1f3a` aur text `#ffffff`, `h1` rang `#e8c39e`.' }, starter: `<style>

</style>
<h1>Hotel Sagar</h1>
<p>Rooms with a view of the sea</p>`, test: 'return same("\\u003cstyle>\\n  body { background-color: #0b1f3a; color: #ffffff; }\\n  h1 { color: #e8c39e; }\\n\\u003c/style>\\n\\u003ch1>Hotel Sagar\\u003c/h1>\\n\\u003cp>Rooms with a view of the sea\\u003c/p>");', solution: `<style>
  body { background-color: #0b1f3a; color: #ffffff; }
  h1 { color: #e8c39e; }
</style>
<h1>Hotel Sagar</h1>
<p>Rooms with a view of the sea</p>` } },
    { exercise: { task: { en: 'Make a grey with HEX where every pair is `ee`, as the background of the paragraph `Soft`.', hi: 'HEX se grey banao jisme har jodi `ee` ho, paragraph `Soft` ka background.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"background-color: #eeeeee\\">Soft\\u003c/p>");', solution: '<p style="background-color: #eeeeee">Soft</p>' } },
    { exercise: { task: { en: 'Darken the colour: the button-like paragraph should have half of each lamp: `#8040c0` becomes `#402060`. Text stays `#fff`.', hi: 'Rang dark karo: paragraph mein har batti aadhi ho: `#8040c0` se `#402060`. Text `#fff` rahe.' }, starter: '<p style="background-color: #8040c0; color: #fff">Buy ticket</p>', test: 'return same("\\u003cp style=\\"background-color: #402060; color: #fff\\">Buy ticket\\u003c/p>");', solution: '<p style="background-color: #402060; color: #fff">Buy ticket</p>' } },
  ],
};
