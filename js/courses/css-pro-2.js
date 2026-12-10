// CSS, part 2: text, lists, pseudo-elements, tables, and layout in depth. Original lessons.
const c = String.raw;
const styles = "[...document.querySelectorAll('style')].map((x) => x.textContent).join(' ')";

export const text = {
  title: { en: 'Text, lists and tables', hi: 'Text, lists aur tables' },
  lessons: [
    {
      id: 'typography',
      title: { en: 'Typography: fonts, spacing and text effects', hi: 'Typography: fonts, spacing aur text effects' },
      blocks: [
        { en: `**Fonts**
- \`font-family: "Inter", Arial, sans-serif;\` is a list: the browser uses the first one it has. Always end with a generic family: \`serif\`, \`sans-serif\`, \`monospace\`, \`system-ui\`.
- Web fonts load with \`@font-face { font-family: "MyFont"; src: url(myfont.woff2) format("woff2"); font-display: swap; }\` or a \`<link>\` from a font service.
- \`font-size\`, \`font-weight\` (100 to 900, \`bold\` = 700), \`font-style: italic\`, and the shorthand \`font: italic 600 1.1rem/1.5 Georgia, serif\` (style weight size/line-height family, size and family required).

**Spacing and alignment**
- \`line-height: 1.5\` (unitless) for body text; \`letter-spacing\`, \`word-spacing\`, \`text-indent\`.
- \`text-align: left | center | right | justify\`.
- Lines of **45 to 75 characters** are easiest to read: \`max-width: 65ch\`.`,
          hi: `**Fonts**
- \`font-family: "Inter", Arial, sans-serif;\` ek list hai: browser jo pehla font uske paas hai wahi use karta hai. Aakhir mein hamesha generic family likho: \`serif\`, \`sans-serif\`, \`monospace\`, \`system-ui\`.
- Web fonts \`@font-face { font-family: "MyFont"; src: url(myfont.woff2) format("woff2"); font-display: swap; }\` se ya kisi font service ke \`<link>\` se load hote hain.
- \`font-size\`, \`font-weight\` (100 se 900, \`bold\` = 700), \`font-style: italic\`, aur shorthand \`font: italic 600 1.1rem/1.5 Georgia, serif\` (style weight size/line-height family; size aur family zaroori).

**Spacing aur alignment**
- Body text ke liye \`line-height: 1.5\` (bina unit); \`letter-spacing\`, \`word-spacing\`, \`text-indent\`.
- \`text-align: left | center | right | justify\`.
- **45 se 75 characters** ki line padhne mein sabse aasaan: \`max-width: 65ch\`.` },
        { code: c`article {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.05rem;
  line-height: 1.6;
  max-width: 48ch;
  color: #2b2b2b;
}
h2 {
  font: 800 1.6rem/1.1 system-ui, sans-serif;
  letter-spacing: -0.02em;              /* tighter for big headings */
}
.kicker {
  font: 600 0.75rem system-ui;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #7B4FE0;
}
p:first-of-type { text-indent: 1.5em; }
.price { font-variant-numeric: tabular-nums; font-family: system-ui; }
a {
  color: #3B6FB6;
  text-decoration: underline wavy #FF9F0A;
  text-underline-offset: 4px;
}`, html: '<article>\n  <p class="kicker">Science</p>\n  <h2>Why the sky is blue</h2>\n  <p>Sunlight looks white but holds every colour. Air scatters blue light far more than red, so blue reaches our eyes from every direction of the sky.</p>\n  <p>At sunset the light travels through more air, the blue is scattered away, and we see <a href="#">orange and red</a>.</p>\n  <p class="price">₹1,299.00<br>₹  899.00</p>\n</article>' },
        { en: `**Text effects and control**
- \`text-transform: uppercase | lowercase | capitalize\`
- \`text-decoration: underline dotted red\`, \`line-through\`, \`none\` (removes link underlines), with \`text-underline-offset\` and \`text-decoration-thickness\`.
- \`text-shadow: 0 2px 4px rgb(0 0 0 / 30%)\`; several shadows can make glows and outlines.
- \`white-space\`: \`nowrap\` (never wrap), \`pre\` (keep spaces and line breaks like code), \`pre-wrap\` (keep them but still wrap).
- \`word-break: break-all\`, \`hyphens: auto\` (needs a \`lang\` attribute), \`font-variant-numeric: tabular-nums\` so digits line up in tables.`,
          hi: `**Text effects aur control**
- \`text-transform: uppercase | lowercase | capitalize\`
- \`text-decoration: underline dotted red\`, \`line-through\`, \`none\` (links ki underline hatata hai), saath mein \`text-underline-offset\` aur \`text-decoration-thickness\`.
- \`text-shadow: 0 2px 4px rgb(0 0 0 / 30%)\`; kai shadows se glow aur outline bante hain.
- \`white-space\`: \`nowrap\` (kabhi wrap nahi), \`pre\` (code ki tarah spaces aur line breaks rakho), \`pre-wrap\` (rakho lekin wrap bhi karo).
- \`word-break: break-all\`, \`hyphens: auto\` (\`lang\` attribute chahiye), \`font-variant-numeric: tabular-nums\` taaki tables mein digits seedhe line mein aayein.` },
        { code: c`.glow { font: 800 2rem system-ui; color: white; background: #111; padding: 10px;
  text-shadow: 0 0 6px #6BDFFF, 0 0 18px #2E86DE; }
.outline { font: 800 2rem system-ui; color: white;
  text-shadow: -1px -1px 0 #333, 1px -1px 0 #333, -1px 1px 0 #333, 1px 1px 0 #333; }
.cap  { text-transform: capitalize; }
.done { text-decoration: line-through 2px crimson; color: #888; }
.code { white-space: pre; font-family: monospace; background: #F4F4F6; padding: 6px; }`, html: '<p class="glow">NEON</p>\n<p class="outline">Outlined</p>\n<p class="cap">every word gets a capital</p>\n<p class="done">Finished task</p>\n<p class="code">keeps    spaces\n  and line breaks</p>' },
        {
          exercise: {
            task: { en: 'Style `.headline`: uppercase, `letter-spacing: 2px`, and a text shadow `0 2px 4px rgba(0, 0, 0, 0.3)`.', hi: '`.headline` ko style karo: uppercase, `letter-spacing: 2px`, aur text shadow `0 2px 4px rgba(0, 0, 0, 0.3)`.' },
            html: '<h1 class="headline">Breaking news</h1>',
            starter: '.headline {\n\n}\n',
            test: "const s = getComputedStyle(document.querySelector('.headline')); return s.textTransform === 'uppercase' && s.letterSpacing === '2px' && s.textShadow !== 'none';",
            solution: '.headline {\n  text-transform: uppercase;\n  letter-spacing: 2px;\n  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);\n}',
          },
        },
      ],
    },
    {
      id: 'lists-counters',
      title: { en: 'List styles, ::marker and CSS counters', hi: 'List styles, ::marker aur CSS counters' },
      blocks: [
        { en: `- \`list-style-type\`: \`disc\`, \`circle\`, \`square\`, \`decimal\`, \`decimal-leading-zero\`, \`lower-alpha\`, \`upper-roman\`, \`devanagari\`, \`none\`, or any text in quotes like \`"✅ "\`.
- \`list-style-position: inside\` puts the marker inside the text block.
- \`::marker\` styles the bullet or number itself: colour, size, even \`content\`.
- Navigation menus are lists with the bullets removed: \`list-style: none; padding: 0; margin: 0;\`.`,
          hi: `- \`list-style-type\`: \`disc\`, \`circle\`, \`square\`, \`decimal\`, \`decimal-leading-zero\`, \`lower-alpha\`, \`upper-roman\`, \`devanagari\`, \`none\`, ya quotes mein koi bhi text jaise \`"✅ "\`.
- \`list-style-position: inside\` marker ko text block ke andar rakhta hai.
- \`::marker\` bullet ya number ko hi style karta hai: rang, size, \`content\` bhi.
- Navigation menus bas lists hain jinke bullets hata diye: \`list-style: none; padding: 0; margin: 0;\`.` },
        { code: c`.square  { list-style-type: square; }
.roman   { list-style-type: upper-roman; }
.hindi   { list-style-type: devanagari; }
.check   { list-style-type: "✅ "; }
.inside  { list-style-position: inside; background: #F4F4F6; }
.fancy li::marker { color: #FF4F8B; font-weight: bold; font-size: 1.2em; }

nav ul { list-style: none; padding: 0; margin: 0; display: flex; gap: 14px; }
nav a  { text-decoration: none; color: #3B6FB6; }`, html: '<ul class="square"><li>square</li><li>bullets</li></ul>\n<ol class="roman"><li>Roman</li><li>numerals</li></ol>\n<ol class="hindi"><li>ek</li><li>do</li><li>teen</li></ol>\n<ul class="check"><li>custom text marker</li><li>done</li></ul>\n<ul class="inside"><li>marker inside the box</li></ul>\n<ol class="fancy"><li>styled ::marker</li><li>pink numbers</li></ol>\n<nav><ul><li><a href="#">Home</a></li><li><a href="#">Courses</a></li><li><a href="#">About</a></li></ul></nav>' },
        { en: `**CSS counters** number anything, not just lists:

1. \`counter-reset: step;\` on the parent creates a counter at 0.
2. \`counter-increment: step;\` on each item adds 1.
3. Show it with \`content: counter(step)\` in \`::before\`. For nested numbering like 2.1, 2.2 use \`counters(step, ".")\`.

Counters are perfect for steps in a tutorial, figure numbers, or section numbering in long documents.`,
          hi: `**CSS counters** sirf lists nahi, kuch bhi number kar sakte hain:

1. Parent par \`counter-reset: step;\` 0 se counter banata hai.
2. Har item par \`counter-increment: step;\` 1 jodta hai.
3. \`::before\` mein \`content: counter(step)\` se dikhao. 2.1, 2.2 jaisi nested numbering ke liye \`counters(step, ".")\`.

Counters tutorial ke steps, figure numbers ya lambe documents ke section numbers ke liye perfect hain.` },
        { code: c`.steps { counter-reset: step; }
.steps div { counter-increment: step; display: flex; gap: 10px; align-items: center; margin: 8px 0; }
.steps div::before {
  content: counter(step);
  display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%;
  background: #7B4FE0; color: white; font: 700 14px system-ui;
}

ol.toc { counter-reset: item; list-style: none; padding-left: 0; }
ol.toc ol { counter-reset: item; list-style: none; padding-left: 22px; }
ol.toc li { counter-increment: item; }
ol.toc li::before { content: counters(item, ".") ". "; color: #3B6FB6; font-weight: 600; }`, html: '<div class="steps"><div>Install nothing</div><div>Open CodeSeekho</div><div>Press Run</div></div>\n<ol class="toc"><li>Basics<ol><li>Variables</li><li>Types</li></ol></li><li>Loops<ol><li>for</li><li>while<ol><li>break</li></ol></li></ol></li></ol>' },
        {
          exercise: {
            task: { en: 'Number `ol.steps` with Roman capitals (`upper-roman`) and make its markers `crimson` using `::marker`.', hi: '`ol.steps` ko Roman capitals (`upper-roman`) se number karo aur `::marker` se markers `crimson` karo.' },
            html: '<ol class="steps"><li>Plan</li><li>Build</li><li>Test</li></ol>',
            starter: '/* list style and marker colour */\n',
            test: `const li = document.querySelector('li'); return getComputedStyle(li).listStyleType === 'upper-roman' && getComputedStyle(li, '::marker').color === 'rgb(220, 20, 60)';`,
            solution: 'ol.steps {\n  list-style-type: upper-roman;\n}\nol.steps li::marker {\n  color: crimson;\n}',
          },
        },
      ],
    },
    {
      id: 'pseudo-elements',
      title: { en: 'Pseudo-elements: ::before, ::after and friends', hi: 'Pseudo-elements: ::before, ::after aur saathi' },
      blocks: [
        { en: `A **pseudo-element** styles a part of an element, or adds an extra box, without changing the HTML. Two colons \`::\` mark pseudo-elements; one colon \`:\` marks pseudo-classes (states).

- \`::before\` / \`::after\` insert a box at the start / end of the element's content. They **need** a \`content\` property, even an empty one \`content: ""\`. They are inline by default.
- \`content\` can be text \`"→ "\`, an \`attr(data-tip)\` value, a \`counter()\`, an image \`url()\`, or quotes \`open-quote\`.
- \`::first-letter\` (drop caps), \`::first-line\`, \`::selection\` (highlighted text), \`::placeholder\` (input hint text), \`::marker\` (list bullets), \`::file-selector-button\`.

Use them for decoration only: screen readers may skip or misread generated text, so keep important words in the HTML.`,
          hi: `**Pseudo-element** HTML badle bina element ke kisi hisse ko style karta hai ya ek extra box jodta hai. Do colon \`::\` pseudo-element ka nishaan hai; ek colon \`:\` pseudo-class (state) ka.

- \`::before\` / \`::after\` element ke content ke shuru / end mein ek box daalte hain. Inhe \`content\` property **chahiye**, khaali bhi chalega \`content: ""\`. Default inline hote hain.
- \`content\` mein text \`"→ "\`, \`attr(data-tip)\` value, \`counter()\`, image \`url()\`, ya quotes \`open-quote\` ho sakte hain.
- \`::first-letter\` (drop caps), \`::first-line\`, \`::selection\` (highlight kiya text), \`::placeholder\` (input ka hint text), \`::marker\` (list bullets), \`::file-selector-button\`.

Inhe sirf sajawat ke liye use karo: screen readers generated text chhod ya galat padh sakte hain, isliye zaroori shabd HTML mein hi rakho.` },
        { code: c`blockquote { position: relative; padding: 10px 10px 10px 44px; font-style: italic; }
blockquote::before {
  content: "“";
  position: absolute; left: 4px; top: -10px;
  font: 72px Georgia, serif; color: #7B4FE0; opacity: .5;
}
label.req::after { content: " *"; color: crimson; }

.tip { position: relative; border-bottom: 1px dotted; cursor: help; }
.tip:hover::after {
  content: attr(data-tip);           /* text taken from the HTML attribute */
  position: absolute; left: 0; top: 1.6em; white-space: nowrap;
  background: #1f2330; color: white; padding: 4px 8px; border-radius: 6px; font-size: 13px;
}
.story::first-letter { float: left; font: 700 3em/0.9 Georgia, serif; color: #3B6FB6; margin-right: 6px; }
.story::first-line { font-variant: small-caps; }
::selection { background: #FFE58A; }
input::placeholder { color: #9aa; font-style: italic; }`, html: '<blockquote>Practice a little every day.</blockquote>\n<label class="req">Email</label> <input placeholder="you@example.com">\n<p>Hover over <span class="tip" data-tip="HyperText Markup Language">HTML</span> for a tooltip.</p>\n<p class="story">Once upon a time a student opened a laptop, wrote one line of Python, pressed Run, and smiled. Select some of this text to see the custom selection colour.</p>' },
        {
          exercise: {
            task: { en: 'Add a gold `"★ "` before every `.fav` item using `::before`.', hi: 'Har `.fav` item se pehle `::before` se golden `"★ "` lagao.' },
            html: '<ul><li class="fav">Python</li><li>SQL</li><li class="fav">CSS</li></ul>',
            starter: '.fav::before {\n\n}\n',
            test: "const b = getComputedStyle(document.querySelector('.fav'), '::before'); const n = getComputedStyle(document.querySelectorAll('li')[1], '::before'); return b.content === '\"★ \"' && b.color === 'rgb(255, 215, 0)' && n.content === 'none';",
            solution: '.fav::before {\n  content: "★ ";\n  color: gold;\n}',
          },
        },
      ],
    },
    {
      id: 'tables-css',
      title: { en: 'Styling tables', hi: 'Tables ko style karna' },
      blocks: [
        { en: `Good-looking data tables in a few rules:

- \`border-collapse: collapse\` merges neighbouring cell borders into one line. (With \`separate\`, \`border-spacing\` sets the gap between cells.)
- Padding on \`th, td\` gives the data room. Align numbers to the **right** so digits line up, and use \`font-variant-numeric: tabular-nums\`.
- **Zebra stripes**: \`tbody tr:nth-child(even) { background: … }\`. A hover colour helps people follow a row.
- \`caption-side: bottom\` moves the \`<caption>\`. \`table-layout: fixed\` with a \`width\` makes columns equal and renders faster.
- Wide tables on phones: wrap them in a \`div\` with \`overflow-x: auto\`. Make the header stick with \`position: sticky; top: 0\` inside a scrolling box.`,
          hi: `Kuch rules mein sundar data tables:

- \`border-collapse: collapse\` paas-paas ke cells ke borders ko ek line bana deta hai. (\`separate\` mein \`border-spacing\` cells ke beech ka gap set karta hai.)
- \`th, td\` par padding data ko jagah deti hai. Numbers ko **right** align karo taaki digits seedhe aayein, aur \`font-variant-numeric: tabular-nums\` lagao.
- **Zebra stripes**: \`tbody tr:nth-child(even) { background: … }\`. Hover colour se row follow karna aasaan hota hai.
- \`caption-side: bottom\` \`<caption>\` ko neeche le jaata hai. \`width\` ke saath \`table-layout: fixed\` columns barabar karta hai aur jaldi render hota hai.
- Phone par chaudi tables: unhe \`overflow-x: auto\` wale \`div\` mein rakho. Scroll hone wale box mein header ko \`position: sticky; top: 0\` se chipkao.` },
        { code: c`.wrap { max-height: 170px; overflow: auto; border-radius: 12px; border: 1px solid #ddd; }
table { border-collapse: collapse; width: 100%; font: 14px system-ui; }
caption { caption-side: bottom; padding: 6px; color: #777; font-size: 12px; }
th, td { padding: 8px 12px; text-align: left; border-bottom: 1px solid #e6e6ea; }
th { position: sticky; top: 0; background: #3B6FB6; color: white; }
td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; }
tbody tr:nth-child(even) { background: #F6F7FB; }
tbody tr:hover { background: #FFF4D6; }`, html: '<div class="wrap"><table>\n<caption>Scroll inside the box: the header stays put.</caption>\n<thead><tr><th>Name</th><th>City</th><th class="num">Marks</th></tr></thead>\n<tbody>\n<tr><td>Ananya</td><td>Chennai</td><td class="num">95</td></tr>\n<tr><td>Diya</td><td>Ahmedabad</td><td class="num">92</td></tr>\n<tr><td>Priya</td><td>Varanasi</td><td class="num">91</td></tr>\n<tr><td>Vihaan</td><td>Pune</td><td class="num">89</td></tr>\n<tr><td>Aarav</td><td>Delhi</td><td class="num">88</td></tr>\n<tr><td>Meera</td><td>Kochi</td><td class="num">81</td></tr>\n</tbody></table></div>' },
        {
          exercise: {
            task: { en: 'Collapse the table borders and give every **even** body row the background `#f2f2f2`.', hi: 'Table ke borders collapse karo aur body ki har **even** row ko background `#f2f2f2` do.' },
            html: '<table><tbody><tr><td>1</td><td>Asha</td></tr><tr><td>2</td><td>Ravi</td></tr><tr><td>3</td><td>Zoya</td></tr><tr><td>4</td><td>Neel</td></tr></tbody></table>',
            starter: 'td { border: 1px solid #ccc; padding: 6px; }\n',
            test: "const r = document.querySelectorAll('tr'); const bg = (i) => getComputedStyle(r[i]).backgroundColor; return getComputedStyle(document.querySelector('table')).borderCollapse === 'collapse' && bg(1) === 'rgb(242, 242, 242)' && bg(3) === 'rgb(242, 242, 242)' && bg(0) !== 'rgb(242, 242, 242)';",
            solution: 'td { border: 1px solid #ccc; padding: 6px; }\ntable { border-collapse: collapse; }\ntbody tr:nth-child(even) { background: #f2f2f2; }',
          },
        },
      ],
    },
  ],
};

export const layoutDeep = {
  title: { en: 'Layout in depth', hi: 'Layout gehraai se' },
  lessons: [
    {
      id: 'positioning',
      title: { en: 'Positioning: relative, absolute, fixed, sticky', hi: 'Positioning: relative, absolute, fixed, sticky' },
      blocks: [
        { en: `| \`position\` | What it does |
|---|---|
| \`static\` | the default: normal flow, \`top\`/\`left\` do nothing |
| \`relative\` | shifts from its normal spot but **keeps** its space; also becomes the reference box for absolute children |
| \`absolute\` | leaves the flow (takes no space) and is placed relative to the nearest **positioned** ancestor (anything not \`static\`) |
| \`fixed\` | placed relative to the screen; stays put when you scroll |
| \`sticky\` | normal until you scroll past a threshold like \`top: 0\`, then sticks inside its parent |

Place them with \`top\`, \`right\`, \`bottom\`, \`left\`, or the shorthand \`inset: 0\` (all four). The classic pattern: parent \`position: relative\`, child \`position: absolute\`.`,
          hi: `| \`position\` | Kya karta hai |
|---|---|
| \`static\` | default: normal flow, \`top\`/\`left\` kuch nahi karte |
| \`relative\` | apni normal jagah se khisakta hai lekin apni jagah **rakhta** hai; absolute bachchon ke liye reference box bhi banta hai |
| \`absolute\` | flow se bahar (jagah nahi leta), sabse paas ke **positioned** ancestor (jo \`static\` nahi) ke hisaab se rakha jaata hai |
| \`fixed\` | screen ke hisaab se; scroll karne par bhi wahin rehta hai |
| \`sticky\` | \`top: 0\` jaisi seema tak scroll hone tak normal, phir apne parent ke andar chipak jaata hai |

\`top\`, \`right\`, \`bottom\`, \`left\` ya shorthand \`inset: 0\` (chaaron) se rakho. Classic pattern: parent \`position: relative\`, child \`position: absolute\`.` },
        { code: c`.card { position: relative; width: 220px; padding: 16px; border-radius: 14px; background: #E8EEFA; }
.badge {
  position: absolute; top: -8px; right: -8px;
  background: crimson; color: white; font: 700 12px system-ui;
  padding: 4px 8px; border-radius: 99px;
}
.nudge { position: relative; left: 20px; background: #FFE58A; }   /* moved, space kept */
.overlay {
  position: absolute; inset: 0;                       /* cover the whole card */
  background: rgb(0 0 0 / 45%); color: white; border-radius: inherit;
  display: grid; place-items: center; opacity: 0; transition: opacity .2s;
}
.card:hover .overlay { opacity: 1; }

.scroller { height: 120px; overflow: auto; border: 1px solid #ccc; margin-top: 16px; }
.scroller h4 { position: sticky; top: 0; margin: 0; padding: 6px; background: #7B4FE0; color: white; }`, html: '<div class="card"><span class="badge">NEW</span><b>Python course</b><p class="nudge">relative: shifted 20px</p><div class="overlay">Hovered!</div></div>\n<div class="scroller"><h4>Sticky heading</h4><p>Scroll this box.</p><p>The heading sticks to the top.</p><p>Line 3</p><p>Line 4</p><p>Line 5</p><p>Line 6</p></div>' },
        { tip: { en: 'If an absolute element flies off to a strange place, its parent is probably missing `position: relative`, so it was positioned against the whole page.', hi: 'Agar absolute element kahin ajeeb jagah ud jaaye, to shayad parent par `position: relative` nahi hai, isliye wo poore page ke hisaab se rakha gaya.' } },
        {
          exercise: {
            task: { en: 'Pin `.badge` to the **top-right corner** of `.card` (badge top and right edges touch the card\'s).', hi: '`.badge` ko `.card` ke **top-right kone** par lagao (badge ke top aur right kinaare card ke kinaaron se milein).' },
            html: '<div class="card" style="width:220px;height:100px;background:#E8EEFA;margin:20px"><span class="badge" style="background:crimson;color:#fff;padding:2px 8px">3</span>Inbox</div>',
            starter: '.card {\n\n}\n.badge {\n\n}\n',
            test: "const c = document.querySelector('.card').getBoundingClientRect(); const b = document.querySelector('.badge').getBoundingClientRect(); return Math.abs(c.top - b.top) < 1 && Math.abs(c.right - b.right) < 1;",
            solution: '.card {\n  position: relative;\n}\n.badge {\n  position: absolute;\n  top: 0;\n  right: 0;\n}',
          },
        },
      ],
    },
    {
      id: 'stacking-bfc',
      title: { en: 'z-index, stacking contexts and formatting contexts', hi: 'z-index, stacking contexts aur formatting contexts' },
      blocks: [
        { en: `\`z-index\` decides which overlapping box is in front. Higher numbers come forward. It only works on **positioned** elements (\`relative\`, \`absolute\`, \`fixed\`, \`sticky\`) and on flex or grid children.

The catch is the **stacking context**. Some properties turn an element into a sealed layer: \`position\` with a \`z-index\`, \`opacity\` below 1, \`transform\`, \`filter\`, \`isolation: isolate\`, \`position: fixed\`. Children are stacked **inside** their parent's layer and can never come in front of something the parent is behind, even with \`z-index: 9999\`. When a z-index "doesn't work", look for a parent that created a context.`,
          hi: `\`z-index\` tay karta hai ki ek doosre ke upar aane wale boxes mein kaun aage dikhe. Bada number aage aata hai. Ye sirf **positioned** elements (\`relative\`, \`absolute\`, \`fixed\`, \`sticky\`) aur flex ya grid ke bachchon par chalta hai.

Pench hai **stacking context**. Kuch properties element ko ek band layer bana deti hain: \`z-index\` ke saath \`position\`, 1 se kam \`opacity\`, \`transform\`, \`filter\`, \`isolation: isolate\`, \`position: fixed\`. Bachche apne parent ki layer ke **andar** stack hote hain aur us cheez se kabhi aage nahi aa sakte jiske peeche parent hai, \`z-index: 9999\` ke saath bhi. Jab z-index "kaam na kare", to aisa parent dhundo jisne context banaya ho.` },
        { code: c`.box { position: absolute; width: 150px; height: 90px; padding: 8px; color: white; font: 13px system-ui; border-radius: 10px; }
.stage { position: relative; height: 200px; }

.parentA { position: relative; z-index: 1; }        /* layer 1 */
.a1 { background: #3B6FB6; top: 0; left: 0; }
.a2 { background: #7B4FE0; top: 40px; left: 60px; z-index: 9999; }  /* trapped in layer 1 */

.parentB { position: relative; z-index: 2; }        /* layer 2 is above all of layer 1 */
.b1 { background: crimson; top: 70px; left: 120px; }`, html: '<div class="stage">\n  <div class="parentA"><div class="box a1">A1</div><div class="box a2">A2 has z-index 9999 but its parent is layer 1</div></div>\n  <div class="parentB"><div class="box b1">B1 (no z-index) still wins: parent is layer 2</div></div>\n</div>' },
        { en: `A **block formatting context** (BFC) is a self-contained area for normal flow. It keeps floats inside (the box grows to wrap them) and stops margins collapsing through it.

The cleanest way to make one is \`display: flow-root\`. \`overflow: hidden\`, floats, absolute positioning, \`display: inline-block\`, and flex or grid items also create one.`,
          hi: `**Block formatting context** (BFC) normal flow ka ek band hissa hai. Ye floats ko andar rakhta hai (box unhe gherne ke liye badhta hai) aur margins ko iske aar-paar collapse hone se rokta hai.

Banane ka sabse saaf tareeka \`display: flow-root\` hai. \`overflow: hidden\`, floats, absolute positioning, \`display: inline-block\`, aur flex ya grid items bhi ise banate hain.` },
        { code: c`.float { float: left; width: 60px; height: 60px; margin-right: 10px; background: #FF9F0A; border-radius: 8px; }
.bad  { border: 2px dashed crimson; margin-bottom: 30px; }       /* collapses: float sticks out */
.good { border: 2px dashed green; display: flow-root; }          /* wraps the float */`, html: '<div class="bad"><div class="float"></div>Without a BFC the border ignores the float.</div>\n<div class="good"><div class="float"></div>With display: flow-root the box contains it.</div>' },
        {
          exercise: {
            task: { en: 'The modal is hidden behind the header. Change **only** the modal\'s `z-index` so it shows in front.', hi: 'Modal header ke peeche chhup gaya hai. **Sirf** modal ka `z-index` badlo taaki wo aage dikhe.' },
            html: '<div class="header" style="position:relative;height:60px;background:#3B6FB6;color:#fff">Header</div>\n<div class="modal" style="position:absolute;top:30px;left:30px;width:180px;height:100px;background:#FFE58A">Modal</div>',
            starter: '.header { z-index: 10; }\n.modal  { z-index: 5; }\n',
            test: "const m = document.querySelector('.modal').getBoundingClientRect(); const el = document.elementFromPoint(m.left + 20, m.top + 10); return !!el && el.classList.contains('modal');",
            solution: '.header { z-index: 10; }\n.modal  { z-index: 20; }',
          },
        },
      ],
    },
    {
      id: 'floats-columns',
      title: { en: 'Floats, shapes and multi-column text', hi: 'Floats, shapes aur multi-column text' },
      blocks: [
        { en: `\`float: left\` or \`right\` pushes a box to one side and lets text **wrap around** it, like a photo in a magazine. \`clear: both\` makes an element start below any floats. A parent doesn't grow to contain its floats unless it is a BFC (\`display: flow-root\`) or uses the old **clearfix** trick:

\`.clearfix::after { content: ""; display: table; clear: both; }\`

Floats were once used for whole page layouts; today use Flexbox and Grid for layout and floats only for wrapping text.

\`shape-outside\` lets text wrap along a shape instead of a rectangle: \`shape-outside: circle(50%)\` on a floated round image.`,
          hi: `\`float: left\` ya \`right\` box ko ek taraf dhakelta hai aur text ko uske **charon taraf behne** deta hai, magazine ki photo ki tarah. \`clear: both\` element ko saare floats ke neeche se shuru karta hai. Parent apne floats ko gherne ke liye tab tak nahi badhta jab tak wo BFC (\`display: flow-root\`) na ho ya purana **clearfix** trick na lage:

\`.clearfix::after { content: ""; display: table; clear: both; }\`

Pehle poore page ka layout floats se banta tha; aaj layout ke liye Flexbox aur Grid use karo aur floats sirf text wrap ke liye.

\`shape-outside\` text ko rectangle ki jagah kisi shape ke saath behne deta hai: gol floated image par \`shape-outside: circle(50%)\`.` },
        { code: c`.round {
  float: left; width: 110px; height: 110px; margin: 0 14px 6px 0;
  border-radius: 50%; background: radial-gradient(circle at 35% 35%, #FFE58A, #FF9F0A);
  shape-outside: circle(50%);          /* text hugs the circle */
}
.right { float: right; width: 80px; height: 60px; margin-left: 10px; background: #B8E6C9; border-radius: 8px; }
.clearfix::after { content: ""; display: table; clear: both; }
p { font: 15px/1.5 Georgia, serif; }`, html: '<div class="clearfix"><div class="round"></div><div class="right"></div><p>The orange circle floats left with shape-outside: circle(), so each line of this paragraph starts a little further in near the middle of the circle and comes back out towards the bottom. The green box floats right. Text fills the space between them and wraps around both, just like a magazine page.</p></div>\n<p style="background:#F4F4F6">This paragraph starts below because the clearfix contained both floats.</p>' },
        { en: `**Multi-column layout** flows text into newspaper columns:

- \`column-count: 3\` or \`column-width: 200px\` (as many as fit), or both with \`columns: 3 200px\`.
- \`column-gap\` and \`column-rule: 1px solid #ccc\` (a line between columns).
- \`column-span: all\` lets a heading stretch across every column.
- \`break-inside: avoid\` keeps a card or figure from splitting across two columns. The same \`break-before\`/\`break-after\` properties control page breaks when printing.`,
          hi: `**Multi-column layout** text ko akhbaar jaise columns mein bahata hai:

- \`column-count: 3\` ya \`column-width: 200px\` (jitne fit hon), ya dono \`columns: 3 200px\`.
- \`column-gap\` aur \`column-rule: 1px solid #ccc\` (columns ke beech line).
- \`column-span: all\` heading ko saare columns ke aar-paar faila deta hai.
- \`break-inside: avoid\` card ya figure ko do columns mein bantne se rokta hai. Print karte waqt yahi \`break-before\`/\`break-after\` properties page breaks control karti hain.` },
        { code: c`.paper { columns: 3 140px; column-gap: 24px; column-rule: 1px solid #ddd; font: 14px/1.5 Georgia, serif; }
.paper h3 { column-span: all; margin: 0 0 8px; font-family: system-ui; }
.paper .box { break-inside: avoid; background: #FFF4D6; padding: 8px; border-radius: 8px; margin: 0 0 10px; }`, html: '<div class="paper"><h3>The Daily Coder</h3><p>Students across the country are learning to code on their phones. Short lessons and a Run button make practice possible on a bus or between classes.</p><div class="box">A boxed note that never splits between columns.</div><p>Teachers say the biggest change is confidence: once code runs, curiosity takes over and students try their own ideas.</p><p>Columns flow from left to right, filling one before moving to the next, like a newspaper.</p></div>' },
        {
          exercise: {
            task: { en: 'Show `.article` in **3 columns** with a `20px` gap and a `1px solid #ccc` line between columns.', hi: '`.article` ko `20px` gap aur columns ke beech `1px solid #ccc` line ke saath **3 columns** mein dikhao.' },
            html: '<div class="article">Lorem ipsum style filler is boring, so here is real text about learning. Practice every day. Read code written by others. Build small projects. Ask questions. Teach a friend what you learnt today, because explaining is the best way to learn.</div>',
            starter: '.article {\n\n}\n',
            test: "const s = getComputedStyle(document.querySelector('.article')); return s.columnCount === '3' && s.columnGap === '20px' && s.columnRuleStyle === 'solid' && s.columnRuleWidth === '1px';",
            solution: '.article {\n  column-count: 3;\n  column-gap: 20px;\n  column-rule: 1px solid #ccc;\n}',
          },
        },
      ],
    },
    {
      id: 'centering',
      title: { en: 'Every way to centre things', hi: 'Cheezon ko beech mein laane ke saare tareeke' },
      blocks: [
        { en: `"How do I centre a div?" has one right answer per situation:

| Situation | Use |
|---|---|
| Text or inline items in a box | \`text-align: center\` |
| A block with a known width, horizontally | \`margin-inline: auto\` |
| Anything, both ways, one child | parent \`display: grid; place-items: center\` |
| Several items in a row, both ways | parent \`display: flex; justify-content: center; align-items: center\` |
| On top of other content (modal, badge) | \`position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%)\` |
| A fixed-size box over its parent | \`position: absolute; inset: 0; margin: auto\` |
| One line of text vertically | \`line-height\` equal to the box height |
| Inline image next to text | \`vertical-align: middle\` |`,
          hi: `"Div ko centre kaise karein?" ka har situation mein ek sahi jawab hai:

| Situation | Kya use karo |
|---|---|
| Box mein text ya inline items | \`text-align: center\` |
| Fixed width wala block, horizontally | \`margin-inline: auto\` |
| Kuch bhi, dono taraf, ek child | parent \`display: grid; place-items: center\` |
| Ek row mein kai items, dono taraf | parent \`display: flex; justify-content: center; align-items: center\` |
| Doosre content ke upar (modal, badge) | \`position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%)\` |
| Parent ke upar fixed size box | \`position: absolute; inset: 0; margin: auto\` |
| Text ki ek line vertically | box ki height jitni \`line-height\` |
| Text ke saath inline image | \`vertical-align: middle\` |` },
        { code: c`.demo { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
.box { position: relative; height: 110px; background: #E8EEFA; border-radius: 12px; font: 12px system-ui; }
.dot { width: 40px; height: 40px; border-radius: 50%; background: #7B4FE0; }

.t   { text-align: center; padding-top: 8px; }
.m .dot { margin: 35px auto 0; }
.g   { display: grid; place-items: center; }
.f   { display: flex; justify-content: center; align-items: center; gap: 6px; }
.a .dot { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); }
.i .dot { position: absolute; inset: 0; margin: auto; }
.l   { height: 110px; line-height: 110px; text-align: center; }`, html: '<div class="demo">\n<div class="box t">text-align<br><b>centred text</b></div>\n<div class="box m"><div class="dot"></div></div>\n<div class="box g"><div class="dot"></div></div>\n<div class="box f"><div class="dot"></div><div class="dot"></div></div>\n<div class="box a"><div class="dot"></div></div>\n<div class="box i"><div class="dot"></div></div>\n<div class="box l">one line via line-height</div>\n</div>' },
        {
          exercise: {
            task: { en: 'Centre `.dot` inside `.stage` both horizontally and vertically. Style only `.stage`.', hi: '`.dot` ko `.stage` ke andar horizontally aur vertically dono taraf beech mein lao. Sirf `.stage` ko style karo.' },
            html: '<div class="stage" style="width:300px;height:180px;background:#E8EEFA"><div class="dot" style="width:40px;height:40px;border-radius:50%;background:crimson"></div></div>',
            starter: '.stage {\n\n}\n',
            test: "const s = document.querySelector('.stage').getBoundingClientRect(); const d = document.querySelector('.dot').getBoundingClientRect(); return Math.abs((s.left + s.width / 2) - (d.left + d.width / 2)) < 1 && Math.abs((s.top + s.height / 2) - (d.top + d.height / 2)) < 1;",
            solution: '.stage {\n  display: grid;\n  place-items: center;\n}',
          },
        },
      ],
    },
    {
      id: 'flexbox-deep',
      title: { en: 'Flexbox in depth: grow, shrink, wrap and real layouts', hi: 'Flexbox gehraai se: grow, shrink, wrap aur asli layouts' },
      blocks: [
        { en: `Flexbox lays items along a **main axis** (the \`flex-direction\`: \`row\`, \`column\`, \`row-reverse\`, \`column-reverse\`) and a **cross axis** at right angles.

| On the container | Does |
|---|---|
| \`justify-content\` | spacing on the main axis: \`flex-start\`, \`center\`, \`space-between\`, \`space-around\`, \`space-evenly\` |
| \`align-items\` | cross axis: \`stretch\` (default), \`center\`, \`flex-start\`, \`baseline\` |
| \`flex-wrap: wrap\` | allows new lines; \`align-content\` then spaces the lines |
| \`gap\` | space between items |

| On an item | Does |
|---|---|
| \`flex-grow\` | share of **extra** space it takes (0 = none) |
| \`flex-shrink\` | how much it gives up when space is short (0 = never shrink) |
| \`flex-basis\` | starting size before growing or shrinking |
| \`flex\` | shorthand: \`flex: 1\` means grow 1, shrink 1, basis 0, so equal shares |
| \`align-self\`, \`order\` | override alignment or visual order for one item |`,
          hi: `Flexbox items ko ek **main axis** (\`flex-direction\`: \`row\`, \`column\`, \`row-reverse\`, \`column-reverse\`) aur uske seedhe kone par **cross axis** par rakhta hai.

| Container par | Kya karta hai |
|---|---|
| \`justify-content\` | main axis par spacing: \`flex-start\`, \`center\`, \`space-between\`, \`space-around\`, \`space-evenly\` |
| \`align-items\` | cross axis: \`stretch\` (default), \`center\`, \`flex-start\`, \`baseline\` |
| \`flex-wrap: wrap\` | nayi lines ki ijaazat; phir \`align-content\` lines ke beech spacing deta hai |
| \`gap\` | items ke beech jagah |

| Item par | Kya karta hai |
|---|---|
| \`flex-grow\` | **extra** jagah mein kitna hissa le (0 = kuch nahi) |
| \`flex-shrink\` | jagah kam ho to kitna chhota ho (0 = kabhi nahi) |
| \`flex-basis\` | badhne ya ghatne se pehle ka size |
| \`flex\` | shorthand: \`flex: 1\` yaani grow 1, shrink 1, basis 0, isliye barabar hisse |
| \`align-self\`, \`order\` | ek item ka alignment ya dikhne ka order badalna |` },
        { code: c`.row { display: flex; gap: 8px; margin-bottom: 10px; background: #F4F4F6; padding: 8px; border-radius: 10px; }
.row div { background: #3B6FB6; color: white; padding: 8px; border-radius: 6px; font: 13px system-ui; }

.g1 { flex: 1; }                 /* 1 share */
.g2 { flex: 2; }                 /* 2 shares: twice as wide as g1 */
.fixed { flex: 0 0 90px; }       /* never grows or shrinks */

.wrap { flex-wrap: wrap; }
.wrap div { flex: 1 1 120px; }   /* at least ~120px, wrap when they don't fit */

.order .last  { order: -1; background: crimson; }   /* shown first */
.order .tall  { align-self: flex-end; }`, html: '<div class="row"><div class="fixed">fixed 90px</div><div class="g1">flex: 1</div><div class="g2">flex: 2</div></div>\n<div class="row wrap"><div>A</div><div>B</div><div>C</div><div>D</div><div>E</div></div>\n<div class="row order" style="height:80px"><div>1</div><div class="tall">align-self: flex-end</div><div class="last">order: -1</div></div>' },
        { en: `Three layouts you'll build again and again:

- **Navbar**: logo on the left, links on the right: \`display: flex; align-items: center;\` and \`margin-left: auto\` on the links.
- **Sticky footer**: \`body { min-height: 100vh; display: flex; flex-direction: column }\` and \`main { flex: 1 }\` so the footer stays at the bottom on short pages.
- **Media object**: image on the left, text on the right that fills the rest: the image \`flex: none\`, the text \`flex: 1; min-width: 0\`.

\`min-width: 0\` matters: flex items refuse to shrink smaller than their longest word or line unless you allow it, which is why long text sometimes breaks a flex layout.`,
          hi: `Teen layouts jo baar-baar banaoge:

- **Navbar**: left mein logo, right mein links: \`display: flex; align-items: center;\` aur links par \`margin-left: auto\`.
- **Sticky footer**: \`body { min-height: 100vh; display: flex; flex-direction: column }\` aur \`main { flex: 1 }\`, taaki chhote pages par footer neeche hi rahe.
- **Media object**: left mein image, right mein text jo baaki jagah bhare: image \`flex: none\`, text \`flex: 1; min-width: 0\`.

\`min-width: 0\` zaroori hai: flex items apne sabse lambe word ya line se chhote nahi hote jab tak ijaazat na do, isiliye kabhi-kabhi lamba text flex layout tod deta hai.` },
        { code: c`.page { min-height: 230px; display: flex; flex-direction: column; border: 1px solid #ddd; border-radius: 12px; overflow: hidden; font: 14px system-ui; }
nav { display: flex; align-items: center; gap: 12px; padding: 10px; background: #1f2330; color: white; }
nav .links { margin-left: auto; display: flex; gap: 12px; }
main { flex: 1; padding: 10px; }
footer { padding: 8px 10px; background: #F4F4F6; }

.media { display: flex; gap: 10px; align-items: flex-start; }
.media .pic { flex: none; width: 48px; height: 48px; border-radius: 50%; background: #FF9F0A; }
.media .body { flex: 1; min-width: 0; }
.media .body p { margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }`, html: '<div class="page"><nav><b>CodeSeekho</b><div class="links"><span>Learn</span><span>Practice</span></div></nav>\n<main><div class="media"><div class="pic"></div><div class="body"><b>Priya Maurya</b><p>A very long status message that would push the layout wider without min-width: 0</p></div></div></main>\n<footer>Footer stays at the bottom</footer></div>' },
        {
          exercise: {
            task: { en: 'In `.row` (400px wide, no gap), make `.side` exactly `100px` that never grows or shrinks, and `.main` take **all the remaining** width.', hi: '`.row` (400px chauda, gap nahi) mein `.side` ko bilkul `100px` karo jo kabhi na badhe na ghate, aur `.main` **baaki saari** width le.' },
            html: '<div class="row" style="display:flex;width:400px"><div class="side" style="background:#FFE58A">Side</div><div class="main" style="background:#B8E6C9">Main</div></div>',
            starter: '.side {\n\n}\n.main {\n\n}\n',
            test: "const w = (s) => document.querySelector(s).getBoundingClientRect().width; return Math.round(w('.side')) === 100 && Math.round(w('.main')) === 300;",
            solution: '.side {\n  flex: 0 0 100px;\n}\n.main {\n  flex: 1;\n}',
          },
        },
      ],
    },
    {
      id: 'grid-deep',
      title: { en: 'Grid in depth: areas, auto-fill and spanning', hi: 'Grid gehraai se: areas, auto-fill aur spanning' },
      blocks: [
        { en: `**Sizing tracks**
- \`fr\` shares the free space: \`grid-template-columns: 1fr 2fr\`.
- \`repeat(4, 1fr)\` saves typing. \`minmax(200px, 1fr)\` means "at least 200px, otherwise share".
- **Responsive with no media queries**: \`repeat(auto-fill, minmax(160px, 1fr))\` makes as many columns as fit. \`auto-fit\` does the same but stretches the items when there are fewer of them than columns.
- \`grid-auto-rows: 120px\` sizes rows created automatically.

**Placing items**
- By line numbers: \`grid-column: 1 / 3\` (from line 1 to 3), \`1 / -1\` (full width), \`span 2\` (two tracks wide).
- By name: give areas names with \`grid-template-areas\` and put items there with \`grid-area: sidebar\`.
- \`grid-auto-flow: dense\` back-fills holes left by big items.

**Aligning**: \`justify-items\`/\`align-items\` (inside each cell), \`place-items: center\`, \`place-self\` for one item, and \`justify-content\` for the whole grid.`,
          hi: `**Tracks ka size**
- \`fr\` khaali jagah baant-ta hai: \`grid-template-columns: 1fr 2fr\`.
- \`repeat(4, 1fr)\` typing bachata hai. \`minmax(200px, 1fr)\` matlab "kam se kam 200px, warna baant lo".
- **Bina media queries ke responsive**: \`repeat(auto-fill, minmax(160px, 1fr))\` jitne fit hon utne columns banata hai. \`auto-fit\` bhi yahi karta hai lekin items columns se kam hon to unhe faila deta hai.
- \`grid-auto-rows: 120px\` apne aap bani rows ka size deta hai.

**Items rakhna**
- Line numbers se: \`grid-column: 1 / 3\` (line 1 se 3), \`1 / -1\` (poori width), \`span 2\` (do tracks chauda).
- Naam se: \`grid-template-areas\` se areas ke naam do aur items ko \`grid-area: sidebar\` se wahan rakho.
- \`grid-auto-flow: dense\` bade items se bache gaddhe bhar deta hai.

**Align karna**: \`justify-items\`/\`align-items\` (har cell ke andar), \`place-items: center\`, ek item ke liye \`place-self\`, aur poori grid ke liye \`justify-content\`.` },
        { code: c`.layout {
  display: grid;
  grid-template-columns: 120px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "head head"
    "side main"
    "foot foot";
  gap: 8px; height: 220px; font: 13px system-ui;
}
.layout > * { padding: 8px; border-radius: 8px; background: #E8EEFA; }
header { grid-area: head; background: #3B6FB6; color: white; }
aside  { grid-area: side; }
main   { grid-area: main; background: #FFF4D6; }
footer { grid-area: foot; }

@media (max-width: 420px) {           /* rearrange for narrow screens: just rewrite the map */
  .layout { grid-template-columns: 1fr; grid-template-areas: "head" "main" "side" "foot"; height: auto; }
}`, html: '<div class="layout"><header>Header</header><aside>Sidebar</aside><main>Main content</main><footer>Footer</footer></div>' },
        { code: c`.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
  grid-auto-rows: 70px;
  grid-auto-flow: dense;           /* fill gaps */
  gap: 8px;
}
.gallery div { border-radius: 10px; background: hsl(calc(var(--i) * 40) 70% 60%); display: grid; place-items: center; color: white; font: 700 14px system-ui; }
.wide { grid-column: span 2; }
.tall { grid-row: span 2; }
.big  { grid-column: span 2; grid-row: span 2; }
.full { grid-column: 1 / -1; }`, html: '<div class="gallery"><div style="--i:0">1</div><div class="big" style="--i:1">big</div><div style="--i:2">3</div><div class="tall" style="--i:3">tall</div><div style="--i:4">5</div><div class="wide" style="--i:5">wide</div><div style="--i:6">7</div><div style="--i:7">8</div><div class="full" style="--i:8">1 / -1</div></div>' },
        {
          exercise: {
            task: { en: 'Make `.gallery` a grid with as many columns as fit: `repeat(auto-fill, minmax(100px, 1fr))` and a `10px` gap. In the 400px box that gives 3 columns.', hi: '`.gallery` ko grid banao jisme jitne fit hon utne columns hon: `repeat(auto-fill, minmax(100px, 1fr))` aur `10px` gap. 400px box mein 3 columns banenge.' },
            html: '<div class="gallery" style="width:400px"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div></div>',
            starter: '.gallery div { background: #B8E6C9; padding: 20px; }\n.gallery {\n\n}\n',
            test: `const s = getComputedStyle(document.querySelector('.gallery')); return s.display === 'grid' && s.gridTemplateColumns.trim().split(/\\s+/).length === 3 && s.columnGap === '10px' && ${styles}.includes('auto-fill');`,
            solution: '.gallery div { background: #B8E6C9; padding: 20px; }\n.gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));\n  gap: 10px;\n}',
          },
        },
      ],
    },
    {
      id: 'responsive-deep',
      title: { en: 'Responsive design: media, container and feature queries', hi: 'Responsive design: media, container aur feature queries' },
      blocks: [
        { en: `1. Every responsive page needs \`<meta name="viewport" content="width=device-width, initial-scale=1">\` in its head, or phones pretend to be 980px wide.
2. Write **mobile-first**: base styles for small screens, then add \`@media (min-width: 700px) { … }\` for bigger ones. Pick breakpoints where your design breaks, not per device.
3. Modern range syntax: \`@media (width >= 700px)\`.

Useful media features:

| Query | Matches |
|---|---|
| \`(orientation: landscape)\` | wider than tall |
| \`(hover: hover)\` / \`(pointer: coarse)\` | mouse vs touch screens |
| \`(prefers-color-scheme: dark)\` | the user chose dark mode |
| \`(prefers-reduced-motion: reduce)\` | the user wants less animation |
| \`print\` | printing |

**Feature queries** test what the browser supports: \`@supports (display: grid) { … }\` or \`@supports not (aspect-ratio: 1) { … }\`.`,
          hi: `1. Har responsive page ke head mein \`<meta name="viewport" content="width=device-width, initial-scale=1">\` chahiye, warna phone 980px chauda hone ka naatak karta hai.
2. **Mobile-first** likho: chhoti screen ke base styles, phir badi ke liye \`@media (min-width: 700px) { … }\` jodo. Breakpoints wahan rakho jahan design toote, har device ke liye nahi.
3. Naya range syntax: \`@media (width >= 700px)\`.

Kaam ke media features:

| Query | Kab match hota hai |
|---|---|
| \`(orientation: landscape)\` | lambai se zyada chaudai |
| \`(hover: hover)\` / \`(pointer: coarse)\` | mouse vs touch screen |
| \`(prefers-color-scheme: dark)\` | user ne dark mode chuna |
| \`(prefers-reduced-motion: reduce)\` | user kam animation chahta hai |
| \`print\` | print karte waqt |

**Feature queries** browser ka support check karti hain: \`@supports (display: grid) { … }\` ya \`@supports not (aspect-ratio: 1) { … }\`.` },
        { en: `**Container queries** react to the size of a component's box instead of the whole screen, so the same card can be compact in a sidebar and wide in the main area:

1. Mark the parent: \`container-type: inline-size;\`
2. Query it: \`@container (min-width: 380px) { .card { … } }\`

**Responsive images**: \`img { max-width: 100%; height: auto; }\` stops images overflowing. To fill a fixed box without stretching, use \`object-fit: cover\` (crop) or \`contain\` (letterbox) with \`object-position\` to choose the focus. \`aspect-ratio: 16 / 9\` reserves the right height before the image loads.`,
          hi: `**Container queries** poori screen ki jagah component ke box ke size par react karti hain, taaki ek hi card sidebar mein chhota aur main area mein chauda dikhe:

1. Parent ko mark karo: \`container-type: inline-size;\`
2. Query karo: \`@container (min-width: 380px) { .card { … } }\`

**Responsive images**: \`img { max-width: 100%; height: auto; }\` images ko bahar nikalne se rokta hai. Fixed box ko bina khinche bharne ke liye \`object-fit: cover\` (kaat do) ya \`contain\` (poora dikhao), aur focus chunne ke liye \`object-position\`. \`aspect-ratio: 16 / 9\` image load hone se pehle sahi height rakh leta hai.` },
        { code: c`.wrap { container-type: inline-size; border: 1px dashed #bbb; padding: 8px; margin-bottom: 10px; border-radius: 10px; }
.card { display: grid; gap: 8px; font: 14px system-ui; }
.card .pic { aspect-ratio: 16 / 9; border-radius: 10px; background: linear-gradient(135deg, #2E86DE, #8E2DE2); }

@container (min-width: 380px) {          /* the wide container gets a side-by-side card */
  .card { grid-template-columns: 140px 1fr; align-items: center; }
  .card .pic { aspect-ratio: 1; }
}
img.cover   { width: 120px; height: 120px; object-fit: cover; border-radius: 12px; }
img.contain { width: 120px; height: 120px; object-fit: contain; background: #F4F4F6; border-radius: 12px; }

@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }`, html: '<div class="wrap" style="width:240px"><div class="card"><div class="pic"></div><b>Narrow container</b></div></div>\n<div class="wrap" style="width:460px"><div class="card"><div class="pic"></div><b>Same card, wide container</b></div></div>\n<img class="cover" alt="" src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22150%22%3E%3Crect width=%22300%22 height=%22150%22 fill=%22%23FFB347%22/%3E%3Ccircle cx=%22150%22 cy=%2275%22 r=%2250%22 fill=%22%238E2DE2%22/%3E%3C/svg%3E"> <img class="contain" alt="" src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22150%22%3E%3Crect width=%22300%22 height=%22150%22 fill=%22%23FFB347%22/%3E%3Ccircle cx=%22150%22 cy=%2275%22 r=%2250%22 fill=%22%238E2DE2%22/%3E%3C/svg%3E">' },
        {
          exercise: {
            task: { en: 'Make `.card` use `display: flex` **only** when its container is at least `400px` wide. Use a container query on `.wrap`.', hi: '`.card` ko `display: flex` **sirf** tab do jab uska container kam se kam `400px` chauda ho. `.wrap` par container query use karo.' },
            html: '<div class="wrap" style="width:300px"><div class="card"><span>A</span><span>B</span></div></div>\n<div class="wrap" style="width:500px"><div class="card"><span>A</span><span>B</span></div></div>',
            starter: '.wrap {\n\n}\n',
            test: "const c = document.querySelectorAll('.card'); return getComputedStyle(c[0]).display !== 'flex' && getComputedStyle(c[1]).display === 'flex';",
            solution: '.wrap {\n  container-type: inline-size;\n}\n@container (min-width: 400px) {\n  .card { display: flex; }\n}',
          },
        },
      ],
    },
  ],
};
