export default {
  id: 'practice-colours',
  title: { en: 'Practice: colours, text and boxes', hi: 'Practice: rang, text aur box' },
  blocks: [
    { en: `A solved task: "Give \`.tag\` a dark green background from \`rgb\`, white text and round ends."

1. Dark green: a little green light, no red, no blue: \`rgb(0, 80, 40)\`.
2. White text: \`color: white\`.
3. Round ends: a very large radius: \`border-radius: 999px\`.
4. A box needs air: \`padding\`.`, hi: `Solve kiya task: "\`.tag\` ko \`rgb\` se dark green background, safed text aur gol kinaare do."

1. Dark green: thodi hari roshni, laal nahi, neela nahi: \`rgb(0, 80, 40)\`.
2. Safed text: \`color: white\`.
3. Gol kinaare: bahut bada radius: \`border-radius: 999px\`.
4. Box ko hawa: \`padding\`.` },
    { title: { en: 'The solved task', hi: 'Solve kiya task' }, code: `<style>
  .tag { background: rgb(0, 80, 40); color: white; border-radius: 999px; padding: 6px 16px; }
</style>
<span class="tag">Fresh</span>` },
    { h: { en: 'With the style attribute', hi: 'style attribute se' } },
    { exercise: { task: { en: 'Paragraph `Rose` in the colour `deeppink`.', hi: 'Paragraph `Rose` rang `deeppink` mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"color: deeppink\\">Rose\\u003c/p>");', solution: '<p style="color: deeppink">Rose</p>' } },
    { exercise: { task: { en: 'Paragraph `Night` in `white` on `#101820`.', hi: 'Paragraph `Night` `#101820` par `white`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"color: white; background-color: #101820\\">Night\\u003c/p>");', solution: '<p style="color: white; background-color: #101820">Night</p>' } },
    { exercise: { task: { en: 'Heading `h2` `Sale` centred, 50 pixels.', hi: '`h2` `Sale` beech mein, 50 pixel.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch2 style=\\"text-align: center; font-size: 50px\\">Sale\\u003c/h2>");', solution: '<h2 style="text-align: center; font-size: 50px">Sale</h2>' } },
    { exercise: { task: { en: 'Paragraph `Handle with care` with a border of 2 pixels, `dashed`, `orange`, and 12 pixels of padding.', hi: 'Paragraph `Handle with care`: border 2 pixel `dashed` `orange`, 12 pixel padding.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"border: 2px dashed orange; padding: 12px\\">Handle with care\\u003c/p>");', solution: '<p style="border: 2px dashed orange; padding: 12px">Handle with care</p>' } },
    { exercise: { task: { en: 'Paragraph `Loose letters` with 6 pixels between the letters.', hi: 'Paragraph `Loose letters`, aksharon ke beech 6 pixel.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"letter-spacing: 6px\\">Loose letters\\u003c/p>");', solution: '<p style="letter-spacing: 6px">Loose letters</p>' } },
    { exercise: { task: { en: 'Paragraph `Two lines with much air` with the line height 2.2.', hi: 'Paragraph `Two lines with much air`, line height 2.2.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"line-height: 2.2\\">Two lines with much air\\u003c/p>");', solution: '<p style="line-height: 2.2">Two lines with much air</p>' } },
    { exercise: { task: { en: 'Paragraph `Thin` with weight 200, 34 pixels.', hi: 'Paragraph `Thin`, weight 200, 34 pixel.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"font-weight: 200; font-size: 34px\\">Thin\\u003c/p>");', solution: '<p style="font-weight: 200; font-size: 34px">Thin</p>' } },
    { exercise: { task: { en: 'Paragraph `Neon` in `rgb` with full green and full blue light.', hi: 'Paragraph `Neon`, `rgb` mein poori hari aur neeli roshni.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"color: rgb(0, 255, 255)\\">Neon\\u003c/p>");', solution: '<p style="color: rgb(0, 255, 255)">Neon</p>' } },
    { exercise: { task: { en: 'Paragraph `Shadow play` with the text shadow `2px 2px 6px gray`.', hi: 'Paragraph `Shadow play`, text shadow `2px 2px 6px gray`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"text-shadow: 2px 2px 6px gray\\">Shadow play\\u003c/p>");', solution: '<p style="text-shadow: 2px 2px 6px gray">Shadow play</p>' } },
    { exercise: { task: { en: 'Paragraph `Old price` crossed out by CSS (`text-decoration`).', hi: 'Paragraph `Old price` CSS se kata hua (`text-decoration`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"text-decoration: line-through\\">Old price\\u003c/p>");', solution: '<p style="text-decoration: line-through">Old price</p>' } },
    { exercise: { task: { en: 'A `div` without text: 100 × 100 pixels, `crimson`, a circle.', hi: 'Bina text ka `div`: 100 × 100 pixel, `crimson`, gola.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdiv style=\\"width: 100px; height: 100px; background-color: crimson; border-radius: 50%\\">\\u003c/div>");', solution: '<div style="width: 100px; height: 100px; background-color: crimson; border-radius: 50%"></div>' } },
    { exercise: { task: { en: 'Turn the word: a `span` `Hello` as `inline-block`, rotated by 10 degrees.', hi: 'Shabd ghumao: `span` `Hello`, `inline-block`, 10 degree ghuma.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cspan style=\\"display: inline-block; transform: rotate(10deg)\\">Hello\\u003c/span>");', solution: '<span style="display: inline-block; transform: rotate(10deg)">Hello</span>' } },
    { h: { en: 'Read and change colours', hi: 'Rang padho aur badlo' } },
    { exercise: { task: { en: 'Same colour in HEX: `rgb(255, 255, 0)`.', hi: 'Wahi rang HEX mein: `rgb(255, 255, 0)`.' }, starter: '<p style="background-color: rgb(255, 255, 0)">Sun</p>', test: 'return same("\\u003cp style=\\"background-color: #ffff00\\">Sun\\u003c/p>") && ck([["src:/#(ffff00|ff0)\\\\b/i","Write it as HEX.","HEX mein likho."]]);', solution: '<p style="background-color: #ffff00">Sun</p>' } },
    { exercise: { task: { en: 'Same colour in `rgb`: `#0000ff`.', hi: 'Wahi rang `rgb` mein: `#0000ff`.' }, starter: '<p style="color: #0000ff">Ink</p>', test: 'return same("\\u003cp style=\\"color: rgb(0, 0, 255)\\">Ink\\u003c/p>") && ck([["src:/rgb\\\\(/","Write it with rgb().","rgb() se likho."]]);', solution: '<p style="color: rgb(0, 0, 255)">Ink</p>' } },
    { exercise: { task: { en: 'Same colour in HEX: `rgb(16, 32, 48)`. Hint: 16 is `10`.', hi: 'Wahi rang HEX mein: `rgb(16, 32, 48)`. Hint: 16 `10` hai.' }, starter: '<p style="background-color: rgb(16, 32, 48); color: white">Deep</p>', test: 'return same("\\u003cp style=\\"background-color: #102030; color: white\\">Deep\\u003c/p>") && ck([["src:/#102030/","16 = 10, 32 = 20, 48 = 30","16 = 10, 32 = 20, 48 = 30"]]);', solution: '<p style="background-color: #102030; color: white">Deep</p>' } },
    { exercise: { task: { en: 'Same colour in HSL: pure red.', hi: 'Wahi rang HSL mein: shuddh laal.' }, starter: '<p style="color: #ff0000">Chilli</p>', test: 'return same("\\u003cp style=\\"color: hsl(0, 100%, 50%)\\">Chilli\\u003c/p>") && ck([["src:/hsl\\\\(/","Write it with hsl().","hsl() se likho."]]);', solution: '<p style="color: hsl(0, 100%, 50%)">Chilli</p>' } },
    { exercise: { task: { en: 'Make the background half see-through, not the text: `rgb(0 128 0 / 50%)`.', hi: 'Background aadha aar-paar, text nahi: `rgb(0 128 0 / 50%)`.' }, starter: '<p style="background-color: green; opacity: 0.5">Garden</p>', test: 'return same("\\u003cp style=\\"background-color: rgb(0 128 0 / 50%)\\">Garden\\u003c/p>");', solution: '<p style="background-color: rgb(0 128 0 / 50%)">Garden</p>' } },
    { exercise: { task: { en: `The text can't be read: yellow on white. Change the text to \`#1c1917\` and make the background \`#ffe066\`.`, hi: 'Text padha nahi jaata: safed par peela. Text `#1c1917`, background `#ffe066` karo.' }, starter: '<p style="color: yellow; background-color: white">Free entry</p>', test: 'return same("\\u003cp style=\\"color: #1c1917; background-color: #ffe066\\">Free entry\\u003c/p>");', solution: '<p style="color: #1c1917; background-color: #ffe066">Free entry</p>' } },
    { h: { en: 'With rules', hi: 'Rules se' } },
    { exercise: { task: { en: 'All `h3` are `steelblue` and in capitals (by CSS).', hi: 'Saare `h3` `steelblue` aur capitals mein (CSS se).' }, starter: `<style>

</style>
<h3>monday</h3>
<h3>tuesday</h3>`, test: 'return same("\\u003cstyle>\\n  h3 { color: steelblue; text-transform: uppercase; }\\n\\u003c/style>\\n\\u003ch3>monday\\u003c/h3>\\n\\u003ch3>tuesday\\u003c/h3>");', solution: `<style>
  h3 { color: steelblue; text-transform: uppercase; }
</style>
<h3>monday</h3>
<h3>tuesday</h3>` } },
    { exercise: { task: { en: '`.price` is `crimson`, bold (700) and has 20 pixels of margin on the left.', hi: '`.price` `crimson`, bold (700), left margin 20 pixel.' }, starter: `<style>

</style>
<p>Kurta <span class="price">₹799</span></p>`, test: 'return same("\\u003cstyle>\\n  .price { color: crimson; font-weight: 700; margin-left: 20px; }\\n\\u003c/style>\\n\\u003cp>Kurta \\u003cspan class=\\"price\\">₹799\\u003c/span>\\u003c/p>");', solution: `<style>
  .price { color: crimson; font-weight: 700; margin-left: 20px; }
</style>
<p>Kurta <span class="price">₹799</span></p>` } },
    { exercise: { task: { en: '`.card` is a white card: 24 pixels of padding, corners 18 pixels, shadow `0 6px 20px rgb(0 0 0 / 15%)`; the page is `#eef1f5`.', hi: '`.card` safed card: padding 24, kone 18 pixel, shadow `0 6px 20px rgb(0 0 0 / 15%)`; page `#eef1f5`.' }, starter: `<style>

</style>
<div class="card">Your parcel arrives today.</div>`, test: 'return same("\\u003cstyle>\\n  body { background: #eef1f5; }\\n  .card { background: white; padding: 24px; border-radius: 18px; box-shadow: 0 6px 20px rgb(0 0 0 / 15%); }\\n\\u003c/style>\\n\\u003cdiv class=\\"card\\">Your parcel arrives today.\\u003c/div>");', solution: `<style>
  body { background: #eef1f5; }
  .card { background: white; padding: 24px; border-radius: 18px; box-shadow: 0 6px 20px rgb(0 0 0 / 15%); }
</style>
<div class="card">Your parcel arrives today.</div>` } },
    { exercise: { task: { en: '`.stripe` gets a gradient of 90 degrees over `gold`, `tomato`, `purple`, 60 pixels high.', hi: '`.stripe` ko 90 degree gradient `gold`, `tomato`, `purple`, 60 pixel lamba.' }, starter: `<style>

</style>
<div class="stripe"></div>`, test: 'return same("\\u003cstyle>\\n  .stripe { height: 60px; background: linear-gradient(90deg, gold, tomato, purple); }\\n\\u003c/style>\\n\\u003cdiv class=\\"stripe\\">\\u003c/div>");', solution: `<style>
  .stripe { height: 60px; background: linear-gradient(90deg, gold, tomato, purple); }
</style>
<div class="stripe"></div>` } },
    { exercise: { task: { en: 'The first line of `p` is bold (`p::first-line`).', hi: '`p` ki pehli line bold (`p::first-line`).' }, starter: `<style>

</style>
<p style="width: 200px">The night train left the station without lights, and nobody asked why.</p>`, test: 'return same("\\u003cstyle>\\n  p::first-line { font-weight: bold; }\\n\\u003c/style>\\n\\u003cp style=\\"width: 200px\\">The night train left the station without lights, and nobody asked why.\\u003c/p>");', solution: `<style>
  p::first-line { font-weight: bold; }
</style>
<p style="width: 200px">The night train left the station without lights, and nobody asked why.</p>` } },
    { exercise: { task: { en: 'Marked text (`::selection`) has the background `gold` and the colour `black`.', hi: 'Select kiya text (`::selection`) background `gold`, rang `black`.' }, starter: `<style>

</style>
<p>Mark me with the mouse or your finger.</p>`, test: 'return same("\\u003cstyle>\\n  ::selection { background: gold; color: black; }\\n\\u003c/style>\\n\\u003cp>Mark me with the mouse or your finger.\\u003c/p>");', solution: `<style>
  ::selection { background: gold; color: black; }
</style>
<p>Mark me with the mouse or your finger.</p>` } },
    { exercise: { task: { en: 'Put a quotation sign before every `blockquote`: `blockquote::before` with the content `"“"`, 60 pixels, `silver`.', hi: 'Har `blockquote` se pehle quote nishaan: `blockquote::before`, content `"“"`, 60 pixel, `silver`.' }, starter: `<style>

</style>
<blockquote>Every map is a promise.</blockquote>`, test: 'return same("\\u003cstyle>\\n  blockquote::before { content: \\"“\\"; font-size: 60px; color: silver; }\\n\\u003c/style>\\n\\u003cblockquote>Every map is a promise.\\u003c/blockquote>");', solution: `<style>
  blockquote::before { content: "“"; font-size: 60px; color: silver; }
</style>
<blockquote>Every map is a promise.</blockquote>` } },
    { exercise: { task: { en: 'A button that sinks when pressed: `button:active` gets `transform: translateY(2px)`.', hi: 'Dabane par dhasne wala button: `button:active` ko `transform: translateY(2px)`.' }, starter: `<style>

</style>
<button>Press me</button>`, test: 'return same("\\u003cstyle>\\n  button:active { transform: translateY(2px); }\\n\\u003c/style>\\n\\u003cbutton>Press me\\u003c/button>");', solution: `<style>
  button:active { transform: translateY(2px); }
</style>
<button>Press me</button>` } },
    { exercise: { task: { en: 'Only the paragraph right after the `h2` is big: `h2 + p` gets 22 pixels.', hi: 'Sirf `h2` ke turant baad wala paragraph bada: `h2 + p` 22 pixel.' }, starter: `<style>

</style>
<h2>Weather</h2>
<p>Storm on the coast</p>
<p>Dry in the north</p>`, test: `return same("\\u003cstyle>\\n  h2 + p { font-size: 22px; }\\n\\u003c/style>\\n\\u003ch2>Weather\\u003c/h2>\\n\\u003cp>Storm on the coast\\u003c/p>\\n\\u003cp>Dry in the north\\u003c/p>") && ck([["js:getComputedStyle($$('p')[1]).fontSize === '16px'","The second paragraph stays normal.","Doosra paragraph normal rahe."]]);`, solution: `<style>
  h2 + p { font-size: 22px; }
</style>
<h2>Weather</h2>
<p>Storm on the coast</p>
<p>Dry in the north</p>` } },
    { exercise: { task: { en: 'Which rule wins? Both rules hit the same paragraph. Take away the needless rule that never has an effect.', hi: 'Kaunsa rule jeetta hai? Dono rules usi paragraph par hain. Woh bekaar rule hatao jiska kabhi asar nahi.' }, starter: `<style>
  #main { color: green; }
  p { color: red; }
</style>
<p id="main">Which colour am I?</p>`, test: 'return same("\\u003cstyle>\\n  #main { color: green; }\\n\\u003c/style>\\n\\u003cp id=\\"main\\">Which colour am I?\\u003c/p>") && ck([["!src:/color:\\\\s*red/","The rule with red never wins: take it away.","Red wala rule kabhi nahi jeetta: hatao."]]);', solution: `<style>
  #main { color: green; }
</style>
<p id="main">Which colour am I?</p>` } },
    { exercise: { task: { en: 'A design with three variables: `--main: teal`, `--soft: #e0f2f1`, `--round: 14px` on `:root`; `.box` uses soft as background, main for `border: 2px solid`, round for the corners, and 16 pixels of padding.', hi: 'Teen variables: `:root` par `--main: teal`, `--soft: #e0f2f1`, `--round: 14px`; `.box` background soft, `border: 2px solid` main, kone round, padding 16 pixel.' }, starter: `<style>

</style>
<div class="box">One place for every colour</div>`, test: 'return same("\\u003cstyle>\\n  :root { --main: teal; --soft: #e0f2f1; --round: 14px; }\\n  .box { background: var(--soft); border: 2px solid var(--main); border-radius: var(--round); padding: 16px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"box\\">One place for every colour\\u003c/div>");', solution: `<style>
  :root { --main: teal; --soft: #e0f2f1; --round: 14px; }
  .box { background: var(--soft); border: 2px solid var(--main); border-radius: var(--round); padding: 16px; }
</style>
<div class="box">One place for every colour</div>` } },
  ],
};
