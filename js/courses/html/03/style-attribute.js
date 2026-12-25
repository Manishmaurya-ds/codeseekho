export default {
  id: 'style-attribute',
  title: { en: 'The style attribute', hi: 'style attribute' },
  blocks: [
    { en: `So far every page was black on white. With **CSS** you change the look. The quickest way is the \`style\` attribute:

\`<p style="color: green; font-size: 20px">\`

Each piece is a **property**, a colon, a **value** and a semicolon. You can write as many as you like.

| Property | What it does | Example |
|---|---|---|
| \`color\` | text colour | \`color: tomato\` |
| \`background-color\` | colour behind | \`background-color: gold\` |
| \`font-size\` | size of the letters | \`font-size: 24px\` |
| \`font-family\` | kind of letters | \`font-family: Georgia, serif\` |
| \`text-align\` | left, center, right | \`text-align: center\` |`, hi: `Ab tak har page safed par kaala tha. **CSS** se roop badalta hai. Sabse tez tareeka \`style\` attribute hai:

\`<p style="color: green; font-size: 20px">\`

Har tukde mein **property**, colon, **value** aur semicolon hota hai. Jitne chaaho likho.

| Property | Kya karta hai | Example |
|---|---|---|
| \`color\` | text ka rang | \`color: tomato\` |
| \`background-color\` | peeche ka rang | \`background-color: gold\` |
| \`font-size\` | akshar ka size | \`font-size: 24px\` |
| \`font-family\` | akshar ki kism | \`font-family: Georgia, serif\` |
| \`text-align\` | left, center, right | \`text-align: center\` |` },
    { title: { en: 'A colourful invitation', hi: 'Rangeen invitation' }, code: `<h1 style="color: crimson; text-align: center">Holi party</h1>
<p style="background-color: gold; font-size: 22px; text-align: center">Saturday at four</p>
<p style="font-family: Georgia, serif">Bring old clothes and new friends.</p>` },
    { how: { en: `1. The heading has red text in the middle.
2. The yellow colour fills the whole line, because a paragraph is as wide as the page.
3. \`Georgia, serif\` means: use Georgia, and if the device does not have it, any font with small feet.`, hi: `1. Heading beech mein aur laal hai.
2. Peela rang poori line bharta hai, kyunki paragraph page jitna chauda hota hai.
3. \`Georgia, serif\` ka matlab: Georgia use karo, na ho toh koi bhi serif font.` } },
    { title: { en: 'Colour the whole page', hi: 'Poore page ka rang' }, code: `<body style="background-color: midnightblue; color: white">
  <h1>Night sky</h1>
  <p>Every text on this page is white, because the body says so.</p>
</body>` },
    { how: { en: `1. A style on \`body\` reaches the whole page.
2. \`color\` is **inherited**: the heading and the paragraph take it from their parent.`, hi: `1. \`body\` ka style poore page par lagta hai.
2. \`color\` **inherit** hota hai: heading aur paragraph ise parent se lete hain.` } },
    { warn: { en: 'Three typical mistakes: `=` instead of `:`, a comma instead of `;`, and British spelling. CSS says `color`, never `colour`, and `center`, never `centre`.', hi: 'Teen aam galtiyan: `:` ki jagah `=`, `;` ki jagah comma, aur British spelling. CSS mein `color` hota hai, `colour` nahi, aur `center`, `centre` nahi.' } },
    { quiz: [{ q: { en: '? Which one makes the text blue?', hi: 'Text neela kaunsa karta hai?' }, options: ['`<p color="blue">`', '`<p style="color = blue">`', '`<p style="color: blue">`', '`<p style="text: blue">`'], answer: 2, why: { en: 'Property, colon, value.', hi: 'Property, colon, value.' } }, { q: { en: '? What separates two properties?', hi: 'Do properties ke beech kya aata hai?' }, options: [{ en: 'A comma', hi: 'Comma' }, { en: 'A semicolon', hi: 'Semicolon' }, { en: 'A space', hi: 'Space' }, { en: 'A new line', hi: 'Nayi line' }], answer: 1, why: { en: '`color: red; font-size: 20px`', hi: '`color: red; font-size: 20px`' } }, { q: { en: '? You set `color: white` on `body`. What colour has a paragraph inside?', hi: '`body` par `color: white` lagaya. Andar ke paragraph ka rang?' }, options: [{ en: 'White', hi: 'Safed' }, { en: 'Black', hi: 'Kaala' }, { en: 'It has none', hi: 'Koi nahi' }, { en: 'The browser asks', hi: 'Browser poochta hai' }], answer: 0, why: { en: 'Text colour passes from parent to child.', hi: 'Text ka rang parent se child tak jaata hai.' } }] },
    { exercise: { task: { en: 'Write the paragraph `Go!` in green (`green`).', hi: 'Paragraph `Go!` hare rang (`green`) mein likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"color: green\\">Go!\\u003c/p>");', solution: '<p style="color: green">Go!</p>' } },
    { exercise: { task: { en: 'Write the `h1` `Lassi bar` in the centre.', hi: '`h1` `Lassi bar` beech mein likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1 style=\\"text-align: center\\">Lassi bar\\u003c/h1>");', solution: '<h1 style="text-align: center">Lassi bar</h1>' } },
    { exercise: { task: { en: 'Write the paragraph `Big news` with letters of 40 pixels.', hi: 'Paragraph `Big news` 40 pixel ke aksharon mein likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"font-size: 40px\\">Big news\\u003c/p>");', solution: '<p style="font-size: 40px">Big news</p>' } },
    { exercise: { task: { en: 'Give the paragraph `Warning` a `yellow` background and `red` text.', hi: 'Paragraph `Warning` ko `yellow` background aur `red` text do.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"background-color: yellow; color: red\\">Warning\\u003c/p>");', solution: '<p style="background-color: yellow; color: red">Warning</p>' } },
    { exercise: { task: { en: 'Three mistakes hide in this style. The text should be blue, 24 pixels big and in the centre.', hi: 'Is style mein teen galtiyan hain. Text neela, 24 pixel aur beech mein hona chahiye.' }, starter: '<p style="colour: blue, font-size = 24px, text-align: centre">Blue Cafe</p>', test: 'return same("\\u003cp style=\\"color: blue; font-size: 24px; text-align: center\\">Blue Cafe\\u003c/p>");', solution: '<p style="color: blue; font-size: 24px; text-align: center">Blue Cafe</p>' } },
    { exercise: { task: { en: 'Write the paragraph `Once upon a time` in the font family `Georgia, serif`.', hi: 'Paragraph `Once upon a time` font family `Georgia, serif` mein likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"font-family: Georgia, serif\\">Once upon a time\\u003c/p>");', solution: '<p style="font-family: Georgia, serif">Once upon a time</p>' } },
    { exercise: { task: { en: 'Make the whole page `lavender` with `indigo` text, by styling only `body`.', hi: 'Sirf `body` ko style dekar poora page `lavender` aur text `indigo` karo.' }, starter: `<body>
  <h1>Flower shop</h1>
  <p>Roses, lilies, marigolds</p>
</body>`, test: 'return same("\\u003cbody style=\\"background-color: lavender; color: indigo\\">\\n  \\u003ch1>Flower shop\\u003c/h1>\\n  \\u003cp>Roses, lilies, marigolds\\u003c/p>\\n\\u003c/body>");', solution: `<body style="background-color: lavender; color: indigo">
  <h1>Flower shop</h1>
  <p>Roses, lilies, marigolds</p>
</body>` } },
    { exercise: { task: { en: 'Only the word `green` should be green. Put it into a `span` with a style. The paragraph is `Cross the road at green light.`', hi: 'Sirf `green` shabd hara ho. Use style wale `span` mein daalo. Paragraph `Cross the road at green light.` hai.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Cross the road at \\u003cspan style=\\"color: green\\">green\\u003c/span> light.\\u003c/p>");', solution: '<p>Cross the road at <span style="color: green">green</span> light.</p>' } },
    { exercise: { task: { en: 'Write the paragraph `₹99 only` on the right side, in `white` on `black`.', hi: 'Paragraph `₹99 only` right side mein likho, `black` par `white`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"text-align: right; color: white; background-color: black\\">₹99 only\\u003c/p>");', solution: '<p style="text-align: right; color: white; background-color: black">₹99 only</p>' } },
    { exercise: { task: { en: 'Paint the flag of India with three paragraphs: `Courage` on `orange`, `Peace` on `white`, `Growth` on `green`, all centred.', hi: 'India ka jhanda teen paragraph se banao: `Courage` `orange` par, `Peace` `white` par, `Growth` `green` par, sab beech mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"background-color: orange; text-align: center\\">Courage\\u003c/p>\\n\\u003cp style=\\"background-color: white; text-align: center\\">Peace\\u003c/p>\\n\\u003cp style=\\"background-color: green; text-align: center\\">Growth\\u003c/p>");', solution: `<p style="background-color: orange; text-align: center">Courage</p>
<p style="background-color: white; text-align: center">Peace</p>
<p style="background-color: green; text-align: center">Growth</p>` } },
    { exercise: { task: { en: 'Old HTML used attributes such as `align` and `<font>`. They are gone. Write the same with `style`: centred, `red`.', hi: 'Purane HTML mein `align` aur `<font>` jaise attributes the. Ab nahi hain. Wahi `style` se likho: beech mein, `red`.' }, starter: '<p align="center"><font color="red">Closed today</font></p>', test: 'return same("\\u003cp style=\\"text-align: center; color: red\\">Closed today\\u003c/p>");', solution: '<p style="text-align: center; color: red">Closed today</p>' } },
  ],
};
