export default {
  id: 'fonts',
  title: { en: 'Fonts and good text', hi: 'Fonts aur achha text' },
  blocks: [
    { en: `Good text makes half of a premium look. These properties matter most:

| Property | Example | Tip |
|---|---|---|
| \`font-family\` | \`Georgia, serif\` | always end with a general family |
| \`font-size\` | \`18px\`, \`1.2rem\` | body text 16 to 19 pixels |
| \`font-weight\` | \`400\`, \`700\` | 400 normal, 700 bold |
| \`line-height\` | \`1.6\` | space between lines, no unit |
| \`letter-spacing\` | \`2px\` | only for capitals and big headings |
| \`text-transform\` | \`uppercase\` | don't type capitals |
| \`max-width\` | \`65ch\` | 65 letters per line read best |

General families: \`serif\` (with small feet, elegant), \`sans-serif\` (clean), \`monospace\` (code), \`cursive\` (handwriting), \`system-ui\` (the font of the device).`, hi: `Achha text premium look ka aadha hissa hai. Ye properties sabse zaroori hain:

| Property | Example | Tip |
|---|---|---|
| \`font-family\` | \`Georgia, serif\` | aakhir mein general family |
| \`font-size\` | \`18px\`, \`1.2rem\` | normal text 16 se 19 pixel |
| \`font-weight\` | \`400\`, \`700\` | 400 normal, 700 bold |
| \`line-height\` | \`1.6\` | lines ke beech jagah, unit nahi |
| \`letter-spacing\` | \`2px\` | sirf capitals aur badi headings |
| \`text-transform\` | \`uppercase\` | khud capitals mat likho |
| \`max-width\` | \`65ch\` | ek line mein 65 akshar best |

General families: \`serif\` (chhote pair wale, elegant), \`sans-serif\` (saaf), \`monospace\` (code), \`cursive\` (haath ki likhai), \`system-ui\` (device ka font).` },
    { title: { en: 'The same text, plain and premium', hi: 'Wahi text, saada aur premium' }, code: `<style>
  .plain { font-family: Arial, sans-serif; }
  .fine h2 { font-family: Didot, "Bodoni MT", "Playfair Display", Georgia, serif; font-size: 44px; font-weight: 400; line-height: 1.1; margin: 0 0 12px; }
  .fine p { font-family: Georgia, serif; font-size: 18px; line-height: 1.7; max-width: 46ch; color: #4a453e; }
  .fine { background: #f7f3ee; padding: 32px 24px; }
</style>
<div class="plain">
  <h2>Hand-made watches</h2>
  <p>Each watch takes ninety days and passes through eleven hands.</p>
</div>
<div class="fine">
  <h2>Hand-made watches</h2>
  <p>Each watch takes ninety days and passes through eleven hands.</p>
</div>` },
    { how: { en: `1. The second version uses a big, thin heading instead of a small, bold one.
2. The browser goes through the font list from left to right and takes the first one the device has. Names with spaces stand in quotes.
3. \`line-height: 1.7\` gives the lines air, \`max-width\` keeps them short.
4. The text is dark brown, not pure black. That looks softer.`, hi: `1. Doosre mein chhoti bold ki jagah badi patli heading hai.
2. Browser font list left se right dekhta hai aur device par jo pehla mile woh leta hai. Space wale naam quotes mein.
3. \`line-height: 1.7\` lines ko hawa deta hai, \`max-width\` chhoti rakhta hai.
4. Text dark brown hai, poora kaala nahi. Ye naram lagta hai.` } },
    { title: { en: 'Fonts from the internet', hi: 'Internet se fonts' }, code: `<head>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Poppins&display=swap">
  <style>
    h1 { font-family: "Playfair Display", serif; }
    body { font-family: Poppins, sans-serif; }
  </style>
</head>`, run: false },
    { how: { en: `1. Google Fonts has more than a thousand free fonts, also for Hindi (Mukta, Hind, Tiro Devanagari).
2. The \`link\` loads the fonts, then you use their names in \`font-family\`.
3. \`display=swap\` shows the text at once in another font until the new one is there.
4. Two families are enough. Each extra font makes the page slower.`, hi: `1. Google Fonts mein hazaar se zyada free fonts hain, Hindi ke liye bhi (Mukta, Hind, Tiro Devanagari).
2. \`link\` fonts laata hai, phir unke naam \`font-family\` mein use karo.
3. \`display=swap\` naya font aane tak text doosre font mein turant dikhata hai.
4. Do families kaafi hain. Har extra font page ko slow karta hai.` } },
    { quiz: [{ q: { en: '? Why does a font list end with `serif` or `sans-serif`?', hi: 'Font list `serif` ya `sans-serif` par kyun khatam hoti hai?' }, options: [{ en: 'It looks nice', hi: 'Achha lagta hai' }, { en: 'If no named font is there, the browser still knows the kind', hi: 'Koi naam wala font na mile toh bhi browser kism jaanta hai' }, { en: 'It is needed for bold', hi: 'Bold ke liye' }, { en: 'It loads faster', hi: 'Jaldi load hota hai' }], answer: 1, why: { en: 'It is the safety net.', hi: 'Ye safety net hai.' } }, { q: { en: '? Which `line-height` is good for long texts?', hi: 'Lambe text ke liye kaunsi `line-height` achhi hai?' }, options: ['`0.8`', '`1`', '`1.6`', '`4`'], answer: 2, why: { en: 'About one and a half times the letter size.', hi: 'Akshar size ka lagbhag dedh guna.' } }, { q: { en: '? How do you show a heading in capitals?', hi: 'Heading capitals mein kaise dikhate hain?' }, options: [{ en: 'Type it in capitals', hi: 'Capitals mein type karo' }, '`text-transform: uppercase`', '`font-weight: capital`', '`<big>`'], answer: 1, why: { en: 'The text stays normal in the code, for screen readers and copies.', hi: 'Code mein text normal rehta hai, screen reader aur copy ke liye.' } }] },
    { exercise: { task: { en: 'Set the page font to `Verdana, sans-serif` with a rule for `body`.', hi: '`body` ke rule se page ka font `Verdana, sans-serif` karo.' }, starter: `<style>

</style>
<p>Clean and wide letters</p>`, test: 'return same("\\u003cstyle>\\n  body { font-family: Verdana, sans-serif; }\\n\\u003c/style>\\n\\u003cp>Clean and wide letters\\u003c/p>");', solution: `<style>
  body { font-family: Verdana, sans-serif; }
</style>
<p>Clean and wide letters</p>` } },
    { exercise: { task: { en: 'The font name has a space but no quotes, and the general family is missing. Write `"Times New Roman"` and end with `serif`.', hi: 'Font naam mein space hai par quotes nahi, aur general family nahi hai. `"Times New Roman"` likho aur `serif` par khatam karo.' }, starter: `<style>
  h1 { font-family: Times New Roman; }
</style>
<h1>The Daily Post</h1>`, test: `return same("\\u003cstyle>\\n  h1 { font-family: \\"Times New Roman\\", serif; }\\n\\u003c/style>\\n\\u003ch1>The Daily Post\\u003c/h1>") && ck([["src:/[\\"']Times New Roman[\\"']\\\\s*,\\\\s*serif/i","Write \\"Times New Roman\\", serif","\\"Times New Roman\\", serif likho"]]);`, solution: `<style>
  h1 { font-family: "Times New Roman", serif; }
</style>
<h1>The Daily Post</h1>` } },
    { exercise: { task: { en: 'Make long text easy to read: for `p` letters of 18 pixels, line height 1.6 and at most `60ch` wide.', hi: 'Lamba text aasaan banao: `p` ke liye 18 pixel akshar, line height 1.6 aur zyada se zyada `60ch` chauda.' }, starter: `<style>

</style>
<p>The river comes down from the snow, turns twice around the old fort and then runs slowly through the fields until it meets the sea.</p>`, test: 'return same("\\u003cstyle>\\n  p { font-size: 18px; line-height: 1.6; max-width: 60ch; }\\n\\u003c/style>\\n\\u003cp>The river comes down from the snow, turns twice around the old fort and then runs slowly through the fields until it meets the sea.\\u003c/p>");', solution: `<style>
  p { font-size: 18px; line-height: 1.6; max-width: 60ch; }
</style>
<p>The river comes down from the snow, turns twice around the old fort and then runs slowly through the fields until it meets the sea.</p>` } },
    { exercise: { task: { en: `Show \`new arrivals\` in capitals with 3 pixels between the letters. Don't change the text itself.`, hi: '`new arrivals` capitals mein aur aksharon ke beech 3 pixel ke saath dikhao. Text khud mat badlo.' }, starter: '<p>new arrivals</p>', test: 'return same("\\u003cp style=\\"text-transform: uppercase; letter-spacing: 3px\\">new arrivals\\u003c/p>");', solution: '<p style="text-transform: uppercase; letter-spacing: 3px">new arrivals</p>' } },
    { exercise: { task: { en: 'Make the heading light and huge: `h1` with weight 300, size 56 pixels, line height 1.05.', hi: 'Heading halki aur badi karo: `h1` weight 300, size 56 pixel, line height 1.05.' }, starter: `<style>

</style>
<h1>Silence is a luxury</h1>`, test: 'return same("\\u003cstyle>\\n  h1 { font-weight: 300; font-size: 56px; line-height: 1.05; }\\n\\u003c/style>\\n\\u003ch1>Silence is a luxury\\u003c/h1>");', solution: `<style>
  h1 { font-weight: 300; font-size: 56px; line-height: 1.05; }
</style>
<h1>Silence is a luxury</h1>` } },
    { exercise: { task: { en: 'Take the underline from the link with `text-decoration: none` and make it bold (700).', hi: 'Link se underline `text-decoration: none` se hatao aur bold (700) karo.' }, starter: '<a href="#">See all rooms</a>', test: 'return same("\\u003ca href=\\"#\\" style=\\"text-decoration: none; font-weight: 700\\">See all rooms\\u003c/a>");', solution: '<a href="#" style="text-decoration: none; font-weight: 700">See all rooms</a>' } },
    { exercise: { task: { en: 'Set code in equal letters: give `.code` the family `Consolas, monospace` and 15 pixels.', hi: 'Code ko barabar aksharon mein karo: `.code` ko family `Consolas, monospace` aur 15 pixel do.' }, starter: `<style>

</style>
<p class="code">x = x + 1</p>`, test: 'return same("\\u003cstyle>\\n  .code { font-family: Consolas, monospace; font-size: 15px; }\\n\\u003c/style>\\n\\u003cp class=\\"code\\">x = x + 1\\u003c/p>");', solution: `<style>
  .code { font-family: Consolas, monospace; font-size: 15px; }
</style>
<p class="code">x = x + 1</p>` } },
    { exercise: { task: { en: 'Write a quote in style: a `blockquote` with the text `Less, but better.`, font `Georgia, serif`, 32 pixels, `font-style: italic`, centred.', hi: 'Stylish quote likho: `blockquote` mein `Less, but better.`, font `Georgia, serif`, 32 pixel, `font-style: italic`, beech mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cblockquote style=\\"font-family: Georgia, serif; font-size: 32px; font-style: italic; text-align: center\\">Less, but better.\\u003c/blockquote>");', solution: '<blockquote style="font-family: Georgia, serif; font-size: 32px; font-style: italic; text-align: center">Less, but better.</blockquote>' } },
    { exercise: { task: { en: 'Load the Google font `Poppins`: put a `link` with `rel="stylesheet"` and the address `https://fonts.googleapis.com/css2?family=Poppins&display=swap` first, then a rule: `body` uses `Poppins, sans-serif`.', hi: 'Google font `Poppins` laao: pehle `rel="stylesheet"` aur address `https://fonts.googleapis.com/css2?family=Poppins&display=swap` wala `link`, phir rule: `body` `Poppins, sans-serif` use kare.' }, starter: `<style>

</style>
<h1>Studio North</h1>`, test: 'return ck(["link[rel=\\"stylesheet\\"][href*=\\"fonts.googleapis.com/css2?family=Poppins\\"]","h1=Studio North","rule:body{font-family:Poppins, sans-serif}"]);', solution: `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins&display=swap">
<style>
  body { font-family: Poppins, sans-serif; }
</style>
<h1>Studio North</h1>` } },
  ],
};
