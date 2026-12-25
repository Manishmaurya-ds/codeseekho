export default {
  id: 'web-styles',
  title: { en: 'Eight design styles and how to build them', hi: 'Aath design styles aur unhe kaise banayein' },
  blocks: [
    { en: `Designers have names for looks. When a customer says "make it brutalist" or "more like glass", you should know what is meant:

| Style | How it looks | How it is made |
|---|---|---|
| Minimal | much space, one colour, thin lines | large \`padding\`, few elements |
| Glass | frosted panes over a picture | \`backdrop-filter: blur()\`, see-through white |
| Soft (neumorphism) | everything pressed out of one plate | two shadows, one light and one dark |
| Clay | puffy, like toys | big corners, inner shadows |
| Brutalist | raw, black borders, hard shadows | \`border: 3px solid\`, shadow without blur |
| Retro 80s | neon, sunset, grid | gradients, \`text-shadow\` that glows |
| Swiss | big letters in a strict grid, red | \`grid\`, one sans serif font |
| Paper | texture, handwriting, tape | rotated cards, warm shadows |

Choose by the subject: glass for music, clay for children, Swiss for an architect, paper for a wedding. One style per site, not three.`, hi: `Designers looks ko naam dete hain. Customer bole "brutalist banao" ya "glass jaisa", to matlab pata hona chahiye:

| Style | Kaisa dikhta hai | Kaise banta hai |
|---|---|---|
| Minimal | bahut jagah, ek rang, patli lines | bada \`padding\`, kam elements |
| Glass | picture par dhundhla kaanch | \`backdrop-filter: blur()\`, aar-paar white |
| Soft (neumorphism) | sab ek hi plate se ubhra hua | do shadow, ek halki ek gehri |
| Clay | phoola hua, khilaune jaisa | bade kone, andar ki shadow |
| Brutalist | kachcha, kaale border, sakht shadow | \`border: 3px solid\`, bina blur shadow |
| Retro 80s | neon, sunset, jaali | gradients, chamakta \`text-shadow\` |
| Swiss | sakht grid mein bade akshar, laal | \`grid\`, ek sans serif font |
| Paper | texture, haath ki likhai, tape | tedhe cards, garam shadows |

Vishay ke hisaab se chuno: music ke liye glass, bachchon ke liye clay, architect ke liye Swiss, shaadi ke liye paper. Ek site par ek style, teen nahi.` },
    { title: { en: 'The same card in five styles', hi: 'Wahi card, paanch styles mein' }, code: `<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  #room { min-height: 380px; display: grid; place-content: center; justify-items: center; gap: 24px; padding: 20px; transition: background 0.4s; }
  .card { width: 260px; padding: 28px; transition: all 0.4s; }
  .glass { background: url(photos/shapes.jpg) center / cover; }
  .glass .card { background: rgb(255 255 255 / 20%); backdrop-filter: blur(16px); border: 1px solid rgb(255 255 255 / 50%); border-radius: 24px; color: white; }
  .soft { background: #e4e8ee; }
  .soft .card { background: #e4e8ee; border-radius: 28px; box-shadow: 12px 12px 24px #c2c8d2, -12px -12px 24px #ffffff; color: #3b4656; }
  .clay { background: #ffd9c7; }
  .clay .card { background: #ff8fab; border-radius: 40px; box-shadow: inset -8px -8px 16px rgb(160 20 70 / 35%), inset 8px 8px 16px rgb(255 255 255 / 50%), 0 20px 30px rgb(160 60 90 / 30%); color: white; }
  .brutal { background: #ffe600; }
  .brutal .card { background: white; border: 4px solid black; box-shadow: 10px 10px 0 black; color: black; }
  .retro { background: linear-gradient(#1a0b3b, #7a1f74 60%, #ff8a4c); }
  .retro .card { border: 2px solid #00f0ff; box-shadow: 0 0 24px #00f0ff; color: #ff6ad5; text-shadow: 0 0 12px #ff2bb5; background: rgb(10 5 30 / 60%); }
</style>
<div id="room" class="glass">
  <div class="card"><h2>Tonight</h2><p>Live music on the roof, eight o'clock.</p></div>
  <select aria-label="Style" onchange="room.className = this.value">
    <option value="glass">Glass</option><option value="soft">Soft</option><option value="clay">Clay</option><option value="brutal">Brutalist</option><option value="retro">Retro</option>
  </select>
</div>` },
    { how: { en: `1. The HTML never changes. Only the class of \`#room\` does, and with it all colours and shadows.
2. Soft needs the same colour for card and room. The two shadows alone make the card visible: light comes from the upper left.
3. Brutalist: a shadow with blur 0 is a hard black copy.
4. Retro: a \`box-shadow\` without a shift (\`0 0\`) glows on all sides.`, hi: `1. HTML kabhi nahi badalta. Sirf \`#room\` ki class badalti hai, aur usse saare rang aur shadow.
2. Soft mein card aur room ka rang ek hota hai. Sirf do shadow card ko dikhati hain: roshni upar left se.
3. Brutalist: blur 0 wali shadow sakht kaali copy hai.
4. Retro: bina khiske (\`0 0\`) \`box-shadow\` chaaron taraf chamakta hai.` } },
    { quiz: [{ q: { en: '? The soft style fails when …', hi: 'Soft style kab bigadta hai?' }, options: [{ en: 'card and background have different colours', hi: 'card aur background ke rang alag hon' }, { en: 'the corners are round', hi: 'kone gol hon' }, { en: 'two shadows are used', hi: 'do shadow hon' }, { en: 'the text is dark', hi: 'text gehra ho' }], answer: 0, why: { en: 'The card must look pressed out of the same plate.', hi: 'Card usi plate se ubhra lagna chahiye.' } }] },
    { exercise: { task: { en: '**Glass button.** The `button` `Play` has the background `rgb(255 255 255 / 18%)`, `backdrop-filter: blur(10px)`, a border `1px solid rgb(255 255 255 / 60%)`, corners 999 pixels, padding 14 and 28 pixels, text `white`.', hi: '**Glass button.** `button` `Play`: background `rgb(255 255 255 / 18%)`, `backdrop-filter: blur(10px)`, border `1px solid rgb(255 255 255 / 60%)`, kone 999 pixel, padding 14 aur 28 pixel, text `white`.' }, starter: `<style>
  body { background: url(photos/shapes.jpg) center / cover; }
</style>
<button>Play</button>`, test: 'return same("\\u003cstyle>\\n  body { background: url(photos/shapes.jpg) center / cover; }\\n  button { background: rgb(255 255 255 / 18%); backdrop-filter: blur(10px); border: 1px solid rgb(255 255 255 / 60%); border-radius: 999px; padding: 14px 28px; color: white; }\\n\\u003c/style>\\n\\u003cbutton>Play\\u003c/button>");', solution: `<style>
  body { background: url(photos/shapes.jpg) center / cover; }
  button { background: rgb(255 255 255 / 18%); backdrop-filter: blur(10px); border: 1px solid rgb(255 255 255 / 60%); border-radius: 999px; padding: 14px 28px; color: white; }
</style>
<button>Play</button>` } },
    { exercise: { task: { en: '**Soft button.** `body` and `button` have the background `#e4e8ee`. `button`: no border, corners 16, padding 18 and 32 pixels, the shadows `6px 6px 12px #c2c8d2` and `-6px -6px 12px white`. While it is pressed (`:active`) both shadows go inside (`inset`).', hi: '**Soft button.** `body` aur `button` background `#e4e8ee`. `button`: border 0, kone 16, padding 18 aur 32 pixel, shadows `6px 6px 12px #c2c8d2` aur `-6px -6px 12px white`. Dabane par (`:active`) dono shadow andar (`inset`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  body { background: #e4e8ee; }\\n  button { background: #e4e8ee; border: 0; border-radius: 16px; padding: 18px 32px; box-shadow: 6px 6px 12px #c2c8d2, -6px -6px 12px white; }\\n  button:active { box-shadow: inset 6px 6px 12px #c2c8d2, inset -6px -6px 12px white; }\\n\\u003c/style>\\n\\u003cbutton>Save\\u003c/button>");', solution: `<style>
  body { background: #e4e8ee; }
  button { background: #e4e8ee; border: 0; border-radius: 16px; padding: 18px 32px; box-shadow: 6px 6px 12px #c2c8d2, -6px -6px 12px white; }
  button:active { box-shadow: inset 6px 6px 12px #c2c8d2, inset -6px -6px 12px white; }
</style>
<button>Save</button>` } },
    { exercise: { task: { en: '**Brutalist button.** Background `#ffe600`, a border of 3 pixels in black, the shadow `6px 6px 0 black`, padding 14 and 26 pixels. When pressed it moves by 6 pixels right and down (`transform: translate(6px, 6px)`) and loses its shadow (`none`).', hi: '**Brutalist button.** Background `#ffe600`, border 3 pixel black, shadow `6px 6px 0 black`, padding 14 aur 26 pixel. Dabane par 6 pixel right aur neeche (`transform: translate(6px, 6px)`), shadow `none`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  button { background: #ffe600; border: 3px solid black; box-shadow: 6px 6px 0 black; padding: 14px 26px; }\\n  button:active { transform: translate(6px, 6px); box-shadow: none; }\\n\\u003c/style>\\n\\u003cbutton>Order\\u003c/button>");', solution: `<style>
  button { background: #ffe600; border: 3px solid black; box-shadow: 6px 6px 0 black; padding: 14px 26px; }
  button:active { transform: translate(6px, 6px); box-shadow: none; }
</style>
<button>Order</button>` } },
    { exercise: { task: { en: '**Clay.** `.toy` is 120 × 120 pixels, background `#7bd3ff`, corners 36, shadows `inset -8px -8px 14px rgb(0 70 120 / 35%)`, `inset 8px 8px 14px rgb(255 255 255 / 60%)`, `0 16px 24px rgb(0 70 120 / 25%)`.', hi: '**Clay.** `.toy` 120 × 120 pixel, background `#7bd3ff`, kone 36, shadows `inset -8px -8px 14px rgb(0 70 120 / 35%)`, `inset 8px 8px 14px rgb(255 255 255 / 60%)`, `0 16px 24px rgb(0 70 120 / 25%)`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .toy { width: 120px; height: 120px; background: #7bd3ff; border-radius: 36px; box-shadow: inset -8px -8px 14px rgb(0 70 120 / 35%), inset 8px 8px 14px rgb(255 255 255 / 60%), 0 16px 24px rgb(0 70 120 / 25%); }\\n\\u003c/style>\\n\\u003cdiv class=\\"toy\\">\\u003c/div>");', solution: `<style>
  .toy { width: 120px; height: 120px; background: #7bd3ff; border-radius: 36px; box-shadow: inset -8px -8px 14px rgb(0 70 120 / 35%), inset 8px 8px 14px rgb(255 255 255 / 60%), 0 16px 24px rgb(0 70 120 / 25%); }
</style>
<div class="toy"></div>` } },
    { exercise: { task: { en: '**Neon sign.** The `h1` `Open late` on a `body` with the background `#0d0221`: colour `white`, three glows in `text-shadow`: `0 0 6px white`, `0 0 18px #ff2bd6`, `0 0 40px #ff2bd6`.', hi: '**Neon sign.** `h1` `Open late`, `body` background `#0d0221`: rang `white`, `text-shadow` mein teen chamak: `0 0 6px white`, `0 0 18px #ff2bd6`, `0 0 40px #ff2bd6`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  body { background: #0d0221; }\\n  h1 { color: white; text-shadow: 0 0 6px white, 0 0 18px #ff2bd6, 0 0 40px #ff2bd6; }\\n\\u003c/style>\\n\\u003ch1>Open late\\u003c/h1>");', solution: `<style>
  body { background: #0d0221; }
  h1 { color: white; text-shadow: 0 0 6px white, 0 0 18px #ff2bd6, 0 0 40px #ff2bd6; }
</style>
<h1>Open late</h1>` } },
    { exercise: { task: { en: '**Swiss poster.** `body` red (`#e30613`), text `white`, font `700 22px Helvetica, Arial, sans-serif`. `main` is a grid with 12 equal columns. The `h1` `Form` starts at column 1 and covers all (`grid-column: 1 / -1`), size `30vw`, line height 0.8, no margin. The paragraph `Zurich, 1958` starts at column 7 (`grid-column: 7 / -1`).', hi: '**Swiss poster.** `body` laal (`#e30613`), text `white`, font `700 22px Helvetica, Arial, sans-serif`. `main` 12 barabar columns ka grid. `h1` `Form` poori chaudai (`grid-column: 1 / -1`), size `30vw`, line height 0.8, margin 0. Paragraph `Zurich, 1958` column 7 se (`grid-column: 7 / -1`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  body { background: #e30613; color: white; font: 700 22px Helvetica, Arial, sans-serif; }\\n  main { display: grid; grid-template-columns: repeat(12, 1fr); }\\n  h1 { grid-column: 1 / -1; font-size: 30vw; line-height: 0.8; margin: 0; }\\n  p { grid-column: 7 / -1; }\\n\\u003c/style>\\n\\u003cmain>\\n  \\u003ch1>Form\\u003c/h1>\\n  \\u003cp>Zurich, 1958\\u003c/p>\\n\\u003c/main>");', solution: `<style>
  body { background: #e30613; color: white; font: 700 22px Helvetica, Arial, sans-serif; }
  main { display: grid; grid-template-columns: repeat(12, 1fr); }
  h1 { grid-column: 1 / -1; font-size: 30vw; line-height: 0.8; margin: 0; }
  p { grid-column: 7 / -1; }
</style>
<main>
  <h1>Form</h1>
  <p>Zurich, 1958</p>
</main>` } },
    { exercise: { task: { en: '**Paper.** A photo stuck with tape: `figure` has the background `white`, padding `12px 12px 40px`, width 260 pixels, is turned by `rotate(-3deg)` and has the shadow `0 8px 20px rgb(80 50 20 / 30%)`. `figure::before` is the tape: empty `content`, a block, 90 × 26 pixels, background `rgb(255 235 150 / 80%)`, margin `-24px auto 8px`. The `img` `photos/hills.jpg` (`Hills in the morning`) is 100% wide.', hi: '**Paper.** Tape se chipki photo: `figure` background `white`, padding `12px 12px 40px`, 260 pixel chauda, `rotate(-3deg)`, shadow `0 8px 20px rgb(80 50 20 / 30%)`. `figure::before` tape hai: khaali `content`, block, 90 × 26 pixel, background `rgb(255 235 150 / 80%)`, margin `-24px auto 8px`. `img` `photos/hills.jpg` (`Hills in the morning`) 100% chaudi.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  figure { width: 260px; padding: 12px 12px 40px; background: white; transform: rotate(-3deg); box-shadow: 0 8px 20px rgb(80 50 20 / 30%); }\\n  figure::before { content: \\"\\"; display: block; width: 90px; height: 26px; background: rgb(255 235 150 / 80%); margin: -24px auto 8px; }\\n  img { width: 100%; }\\n\\u003c/style>\\n\\u003cfigure>\\u003cimg src=\\"photos/hills.jpg\\" alt=\\"Hills in the morning\\">\\u003c/figure>");', solution: `<style>
  figure { width: 260px; padding: 12px 12px 40px; background: white; transform: rotate(-3deg); box-shadow: 0 8px 20px rgb(80 50 20 / 30%); }
  figure::before { content: ""; display: block; width: 90px; height: 26px; background: rgb(255 235 150 / 80%); margin: -24px auto 8px; }
  img { width: 100%; }
</style>
<figure><img src="photos/hills.jpg" alt="Hills in the morning"></figure>` } },
    { exercise: { task: { en: '**Retro floor.** The grid that runs to the horizon: `.floor` is 300 pixels high, has the background `repeating-linear-gradient(90deg, #ff2bd6 0 2px, transparent 2px 50px), repeating-linear-gradient(#ff2bd6 0 2px, #0d0221 2px 50px)` and `transform: perspective(300px) rotateX(60deg)`.', hi: '**Retro floor.** Kshitij tak jaati jaali: `.floor` 300 pixel lamba, background `repeating-linear-gradient(90deg, #ff2bd6 0 2px, transparent 2px 50px), repeating-linear-gradient(#ff2bd6 0 2px, #0d0221 2px 50px)`, `transform: perspective(300px) rotateX(60deg)`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .floor { height: 300px; background: repeating-linear-gradient(90deg, #ff2bd6 0 2px, transparent 2px 50px), repeating-linear-gradient(#ff2bd6 0 2px, #0d0221 2px 50px); transform: perspective(300px) rotateX(60deg); }\\n\\u003c/style>\\n\\u003cdiv class=\\"floor\\">\\u003c/div>");', solution: `<style>
  .floor { height: 300px; background: repeating-linear-gradient(90deg, #ff2bd6 0 2px, transparent 2px 50px), repeating-linear-gradient(#ff2bd6 0 2px, #0d0221 2px 50px); transform: perspective(300px) rotateX(60deg); }
</style>
<div class="floor"></div>` } },
  ],
};
