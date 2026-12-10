// CSS, part 1: foundations and the box. Original lessons; code is written with String.raw so it reads naturally.
const c = String.raw;

export const foundations = {
  title: { en: 'CSS foundations', hi: 'CSS ki neev' },
  lessons: [
    {
      id: 'rule-structure',
      title: { en: 'Anatomy of CSS: rules, comments and where CSS lives', hi: 'CSS ki banawat: rules, comments aur CSS kahan likhte hain' },
      blocks: [
        { en: `A CSS **rule** has two parts: a **selector** that picks elements, and a **declaration block** in curly braces. Each declaration is \`property: value;\`. Spaces and new lines don't matter to the browser, so format rules so they are easy to read.

- **Comments** go between \`/*\` and \`*/\`. They can span lines. There is no \`//\` comment in CSS.
- **Grouping**: \`h2, h3 { … }\` applies one block to several selectors.
- **Shorthands** set many properties at once: \`margin: 8px 0\` sets all four margins, and \`font: italic 18px/1.5 serif\` sets style, size, line height and family.`,
          hi: `CSS **rule** ke do hisse hote hain: ek **selector** jo elements chunta hai, aur curly braces mein **declaration block**. Har declaration \`property: value;\` hota hai. Browser ke liye spaces aur nayi lines matter nahi karti, isliye rules aise likho ki padhne mein aasaan ho.

- **Comments** \`/*\` aur \`*/\` ke beech likhte hain. Ye kai lines ke ho sakte hain. CSS mein \`//\` wala comment nahi hota.
- **Grouping**: \`h2, h3 { … }\` ek block ko kai selectors par lagata hai.
- **Shorthands** ek saath kai properties set karte hain: \`margin: 8px 0\` chaaron margins set karta hai, aur \`font: italic 18px/1.5 serif\` style, size, line height aur family.` },
        { code: c`/* The browser skips comments like this one. */
h1 {
  color: #3B6FB6;          /* property: value; */
  font-size: 28px;
}

/* One block, two selectors */
h2, h3 {
  font-family: Georgia, serif;
  color: #444;
}

/* Shorthands */
p {
  margin: 8px 0;                     /* top+bottom 8px, left+right 0 */
  font: italic 18px/1.5 system-ui;   /* style size/line-height family */
}`, html: '<h1>Main title</h1>\n<h2>A section</h2>\n<h3>A smaller heading</h3>\n<p>A paragraph styled by the stylesheet.</p>\n<p style="color: crimson">This one also has an inline style. Inline styles beat the stylesheet.</p>' },
        { en: `There are three places CSS can live:

| Where | How | Use it for |
|---|---|---|
| External file | \`<link rel="stylesheet" href="style.css">\` in \`<head>\` | real websites: one file styles every page and the browser caches it |
| Internal | \`<style> … </style>\` in \`<head>\` | one-page demos, emails |
| Inline | \`style="color: red"\` on an element | quick tests, values set by JavaScript |

You can also pull one stylesheet into another with \`@import url("base.css");\` at the very top, but a \`<link>\` loads faster.`,
          hi: `CSS teen jagah reh sakta hai:

| Kahan | Kaise | Kab use karo |
|---|---|---|
| Alag file | \`<head>\` mein \`<link rel="stylesheet" href="style.css">\` | asli websites: ek file har page ko style karti hai aur browser use cache kar leta hai |
| Internal | \`<head>\` mein \`<style> … </style>\` | ek page ke demo, emails |
| Inline | element par \`style="color: red"\` | jaldi test, JavaScript se set hui values |

Ek stylesheet mein doosri ko sabse upar \`@import url("base.css");\` se bhi la sakte ho, lekin \`<link>\` jaldi load hota hai.` },
        { lang: 'html', code: c`<!DOCTYPE html>
<html>
<head>
  <!-- On a real site: <link rel="stylesheet" href="style.css"> -->
  <style>
    body { font-family: system-ui; }
    .tag { background: #FFE58A; padding: 2px 8px; border-radius: 6px; }
  </style>
</head>
<body>
  <p>Internal CSS styles this <span class="tag">tag</span>.</p>
  <p style="font-weight: bold; color: teal">Inline CSS styles only this paragraph.</p>
</body>
</html>` },
        {
          exercise: {
            task: { en: 'Write **one** rule that makes both `h2` and `h3` teal (`color: teal`). Add a comment above it saying what it does.', hi: '**Ek hi** rule likho jo `h2` aur `h3` dono ko teal (`color: teal`) kar de. Uske upar ek comment likho ki rule kya karta hai.' },
            html: '<h2>Chapter</h2><h3>Section</h3><p>Body text stays black.</p>',
            starter: '/* style h2 and h3 together */\n',
            test: "const t = (s) => getComputedStyle(document.querySelector(s)).color; return t('h2') === 'rgb(0, 128, 128)' && t('h3') === 'rgb(0, 128, 128)' && t('p') !== 'rgb(0, 128, 128)';",
            solution: '/* Headings two and three share one colour */\nh2, h3 {\n  color: teal;\n}',
          },
        },
      ],
    },
    {
      id: 'selectors-advanced',
      title: { en: 'Selectors in depth: combinators, attributes, pseudo-classes', hi: 'Selectors gehraai se: combinators, attributes, pseudo-classes' },
      blocks: [
        { en: `**Combinators** describe how elements relate:

| Selector | Picks |
|---|---|
| \`nav a\` | every \`a\` anywhere inside \`nav\` (descendant) |
| \`ul > li\` | \`li\` that are direct children of \`ul\` |
| \`h2 + p\` | the first \`p\` right after an \`h2\` |
| \`h2 ~ p\` | every \`p\` after an \`h2\` with the same parent |
| \`*\` | everything |

**Attribute selectors** match HTML attributes: \`[disabled]\` (has it), \`[type="email"]\` (equals), \`[href^="https"]\` (starts with), \`[href$=".pdf"]\` (ends with), \`[class*="btn"]\` (contains). Add \` i\` before \`]\` to ignore case.`,
          hi: `**Combinators** batate hain ki elements aapas mein kaise jude hain:

| Selector | Kise chunta hai |
|---|---|
| \`nav a\` | \`nav\` ke andar kahin bhi har \`a\` (descendant) |
| \`ul > li\` | sirf wo \`li\` jo \`ul\` ke seedhe bachche hain |
| \`h2 + p\` | \`h2\` ke theek baad wala pehla \`p\` |
| \`h2 ~ p\` | same parent mein \`h2\` ke baad wale saare \`p\` |
| \`*\` | sab kuch |

**Attribute selectors** HTML attributes se match karte hain: \`[disabled]\` (attribute hai), \`[type="email"]\` (barabar), \`[href^="https"]\` (isse shuru), \`[href$=".pdf"]\` (is par khatam), \`[class*="btn"]\` (andar kahin). Case ignore karna ho to \`]\` se pehle \` i\` lagao.` },
        { code: c`nav > a {                    /* only links directly inside nav */
  margin-right: 12px;
  color: #3B6FB6;
}
a[href^="https"]::after {    /* external links get an arrow */
  content: " ↗";
}
a[href$=".pdf"] {
  color: crimson;
}
h2 + p {                     /* the intro paragraph */
  font-size: 1.15em;
  font-weight: 600;
}
input[type="email"] {
  border: 2px solid teal;
}`, html: '<nav><a href="/home">Home</a><a href="https://example.com">Docs</a><a href="notes.pdf">Notes</a></nav>\n<h2>Welcome</h2>\n<p>This intro paragraph comes right after the h2.</p>\n<p>A normal paragraph.</p>\n<input type="email" placeholder="you@mail.com"> <input type="text" placeholder="name">' },
        { en: `**Pseudo-classes** pick elements by state or position:

- State: \`:hover\`, \`:focus\`, \`:focus-visible\` (keyboard focus), \`:active\`, \`:visited\`, \`:checked\`, \`:disabled\`, \`:required\`, \`:invalid\`, \`:target\` (the element named in the URL \`#hash\`).
- Position: \`:first-child\`, \`:last-child\`, \`:only-child\`, \`:nth-child(2)\`, \`:nth-child(odd)\`, \`:nth-child(3n+1)\`, \`:nth-last-child(2)\`, \`:first-of-type\`, \`:nth-of-type(2)\`, \`:empty\`, \`:root\` (the \`<html>\` element).
- Logic: \`:not(.done)\`, \`:is(h1, h2, h3)\`, \`:where(...)\` (like \`:is\` but adds no specificity), and \`:has(...)\`, the "parent selector": \`li:has(input:checked)\` picks list items that contain a ticked box.`,
          hi: `**Pseudo-classes** elements ko unki state ya position se chunte hain:

- State: \`:hover\`, \`:focus\`, \`:focus-visible\` (keyboard focus), \`:active\`, \`:visited\`, \`:checked\`, \`:disabled\`, \`:required\`, \`:invalid\`, \`:target\` (URL ke \`#hash\` wala element).
- Position: \`:first-child\`, \`:last-child\`, \`:only-child\`, \`:nth-child(2)\`, \`:nth-child(odd)\`, \`:nth-child(3n+1)\`, \`:nth-last-child(2)\`, \`:first-of-type\`, \`:nth-of-type(2)\`, \`:empty\`, \`:root\` (\`<html>\` element).
- Logic: \`:not(.done)\`, \`:is(h1, h2, h3)\`, \`:where(...)\` (\`:is\` jaisa lekin specificity nahi badhata), aur \`:has(...)\`, yaani "parent selector": \`li:has(input:checked)\` un list items ko chunta hai jinke andar tick kiya hua box ho.` },
        { code: c`li:nth-child(odd) { background: #F2F4F8; }   /* zebra stripes */
li:first-child   { font-weight: bold; }
li:has(input:checked) {                       /* the parent of a ticked box */
  text-decoration: line-through;
  color: #888;
}
li:not(:has(input:checked)) input + span::before {
  content: "⏳ ";
}
button:hover        { background: gold; }
button:focus-visible { outline: 3px solid #3B6FB6; }
p:empty { display: none; }`, html: '<ul style="list-style:none;padding:0">\n  <li><label><input type="checkbox" checked> <span>Buy milk</span></label></li>\n  <li><label><input type="checkbox"> <span>Revise loops</span></label></li>\n  <li><label><input type="checkbox"> <span>Call Nani</span></label></li>\n  <li><label><input type="checkbox" checked> <span>Water plants</span></label></li>\n</ul>\n<p></p>\n<button>Hover or Tab to me</button>' },
        { tip: { en: 'Tick and untick the boxes in the result above: `:has()` restyles the whole row with no JavaScript.', hi: 'Upar result mein boxes tick/untick karke dekho: `:has()` bina JavaScript ke poori row ka style badal deta hai.' } },
        {
          exercise: {
            task: { en: 'Make only the links whose address **ends with `.pdf`** red (`color: red`). The other link must not turn red.', hi: 'Sirf un links ko red (`color: red`) karo jinka address **`.pdf` par khatam** hota hai. Doosra link red nahi hona chahiye.' },
            html: '<p><a href="syllabus.pdf">Syllabus</a> · <a href="timetable.pdf">Timetable</a> · <a href="/contact">Contact</a></p>',
            starter: '/* attribute selector here */\n',
            test: "const a = [...document.querySelectorAll('a')].map((x) => getComputedStyle(x).color); return a[0] === 'rgb(255, 0, 0)' && a[1] === 'rgb(255, 0, 0)' && a[2] !== 'rgb(255, 0, 0)';",
            solution: 'a[href$=".pdf"] {\n  color: red;\n}',
          },
        },
      ],
    },
    {
      id: 'cascade-specificity',
      title: { en: 'The cascade, specificity and inheritance', hi: 'Cascade, specificity aur inheritance' },
      blocks: [
        { en: `When two rules set the same property on the same element, the browser picks a winner in this order:

1. **Importance**: a declaration marked \`!important\` beats normal ones.
2. **Specificity**: the more specific selector wins.
3. **Order**: if they tie, the rule written **later** wins.

Specificity is counted as three numbers **(ids, classes, elements)**. Compare left to right:

| Selector | Score |
|---|---|
| \`p\` | 0,0,1 |
| \`.note\`, \`[type="text"]\`, \`:hover\` | 0,1,0 |
| \`p.note\` | 0,1,1 |
| \`#intro\` | 1,0,0 |
| \`#intro .note a\` | 1,1,1 |
| \`style="..."\` attribute | beats all selectors |

\`*\` and \`:where()\` count as zero. \`:is()\` and \`:not()\` count as their most specific argument.`,
          hi: `Jab do rules ek hi element ki ek hi property set karte hain, browser is order mein jeetne wala chunta hai:

1. **Importance**: \`!important\` wali declaration normal ko hara deti hai.
2. **Specificity**: zyada specific selector jeetta hai.
3. **Order**: barabari ho to **baad mein** likha rule jeetta hai.

Specificity teen numbers **(ids, classes, elements)** mein ginte hain. Baayein se daayein compare karo:

| Selector | Score |
|---|---|
| \`p\` | 0,0,1 |
| \`.note\`, \`[type="text"]\`, \`:hover\` | 0,1,0 |
| \`p.note\` | 0,1,1 |
| \`#intro\` | 1,0,0 |
| \`#intro .note a\` | 1,1,1 |
| \`style="..."\` attribute | saare selectors se upar |

\`*\` aur \`:where()\` zero gine jaate hain. \`:is()\` aur \`:not()\` apne sabse specific argument jitne gine jaate hain.` },
        { code: c`/* All four rules target the same paragraph. Which colour wins? */
p           { color: gray; }      /* 0,0,1 */
.lead       { color: orange; }    /* 0,1,0  beats p */
p.lead      { color: green; }     /* 0,1,1  beats .lead */
#first      { color: purple; }    /* 1,0,0  wins! */

/* Same specificity: the later rule wins */
.box { background: lightblue; }
.box { background: lightyellow; }

/* :where() adds nothing, so even a plain element selector can override it */
:where(.card) h3 { color: crimson; }
h3 { color: navy; }`, html: '<p id="first" class="lead">Which colour am I?</p>\n<div class="box">Two rules, same specificity.</div>\n<div class="card"><h3>Card title</h3></div>' },
        { en: `**Inheritance**: some properties flow from parent to children automatically: \`color\`, \`font-*\`, \`line-height\`, \`text-align\`, \`visibility\`, \`cursor\`, \`list-style\`. Box properties like \`margin\`, \`padding\`, \`border\`, \`background\`, \`width\` do **not** inherit.

Four keywords work on any property:

- \`inherit\`: take the parent's value.
- \`initial\`: the property's default from the CSS spec.
- \`unset\`: \`inherit\` for inherited properties, \`initial\` for the rest.
- \`revert\`: back to the browser's own style. \`all: unset\` wipes every property at once, handy for styling a \`<button>\` from scratch.

Avoid \`!important\`: it makes the next override harder. Fix the selector instead.`,
          hi: `**Inheritance**: kuch properties parent se bachchon mein apne aap aati hain: \`color\`, \`font-*\`, \`line-height\`, \`text-align\`, \`visibility\`, \`cursor\`, \`list-style\`. Box wali properties jaise \`margin\`, \`padding\`, \`border\`, \`background\`, \`width\` inherit **nahi** hoti.

Chaar keywords kisi bhi property par chalte hain:

- \`inherit\`: parent ki value lo.
- \`initial\`: CSS spec wali default value.
- \`unset\`: inherit hone wali property ke liye \`inherit\`, baaki ke liye \`initial\`.
- \`revert\`: browser ka apna style wapas. \`all: unset\` ek saath saari properties mita deta hai, \`<button>\` ko shuru se style karne mein kaam aata hai.

\`!important\` se bacho: isse agla override aur mushkil ho jaata hai. Selector theek karo.` },
        { code: c`.panel {
  color: #3B6FB6;          /* inherited by everything inside */
  font-family: Georgia, serif;
  border: 2px solid #3B6FB6;  /* NOT inherited */
  padding: 10px;
}
.panel .child {
  border: inherit;          /* ask for the parent's border explicitly */
  padding: 6px;
}
.plain {
  all: unset;               /* a button with no browser styling at all */
  cursor: pointer;
  color: white;
  background: #7B4FE0;
  padding: 6px 14px;
  border-radius: 8px;
}`, html: '<div class="panel">Parent text\n  <p class="child">Child text: same colour and font (inherited), border only because of inherit.</p>\n  <button class="plain">all: unset button</button>\n</div>' },
        {
          exercise: {
            task: { en: 'The paragraph is blue because of `#intro`. **Without** `!important` and without deleting the first rule, add a rule **below** it that makes the paragraph green.', hi: '`#intro` ki wajah se paragraph blue hai. `!important` ke **bina** aur pehla rule hataye bina, uske **neeche** ek rule likho jo paragraph ko green kar de.' },
            html: '<p id="intro" class="note">Make me green.</p>',
            starter: '#intro { color: blue; }\n.note { color: green; }   /* loses: a class is weaker than an id */\n',
            test: "return getComputedStyle(document.querySelector('p')).color === 'rgb(0, 128, 0)' && ![...document.querySelectorAll('style')].some((x) => x.textContent.includes('!important'));",
            solution: '#intro { color: blue; }\n.note { color: green; }   /* loses: a class is weaker than an id */\n#intro.note { color: green; }   /* 1,1,0 beats 1,0,0 */',
          },
        },
      ],
    },
    {
      id: 'units-functions',
      title: { en: 'Units and functions: px, rem, %, vw, calc(), clamp()', hi: 'Units aur functions: px, rem, %, vw, calc(), clamp()' },
      blocks: [
        { en: `| Unit | Relative to | Good for |
|---|---|---|
| \`px\` | nothing (a fixed CSS pixel) | borders, shadows, small fixed details |
| \`rem\` | the root (\`<html>\`) font size, usually 16px | font sizes, spacing: respects the user's text-size setting |
| \`em\` | the element's own font size (for \`font-size\`: the parent's) | padding that should grow with the text |
| \`%\` | the parent (width, padding) or parent font size | fluid widths |
| \`vw\` / \`vh\` | 1% of the viewport width / height | full-screen sections |
| \`dvh\` | 1% of the visible height on phones (excludes the browser bars) | mobile full-height |
| \`ch\` | width of the "0" character | readable line lengths: \`max-width: 65ch\` |

\`line-height\` works best **without a unit** (\`1.5\`), so it scales with each element's font size. Zero needs no unit: \`margin: 0\`.`,
          hi: `| Unit | Kiske hisaab se | Kab use karo |
|---|---|---|
| \`px\` | kisi ke nahi (fixed CSS pixel) | borders, shadows, chhoti fixed cheezein |
| \`rem\` | root (\`<html>\`) ka font size, aam taur par 16px | font size, spacing: user ki text-size setting maanta hai |
| \`em\` | element ka apna font size (\`font-size\` ke liye: parent ka) | padding jo text ke saath badhe |
| \`%\` | parent (width, padding) ya parent ka font size | fluid widths |
| \`vw\` / \`vh\` | viewport ki width / height ka 1% | full-screen sections |
| \`dvh\` | phone par dikhne wali height ka 1% (browser bars ke bina) | mobile full-height |
| \`ch\` | "0" character ki width | padhne layak line length: \`max-width: 65ch\` |

\`line-height\` **bina unit** (\`1.5\`) sabse accha chalta hai, taaki har element ke font size ke saath scale ho. Zero ko unit nahi chahiye: \`margin: 0\`.` },
        { code: c`.a { width: 120px; }
.b { width: 50%; }              /* half of the parent */
.c { width: 20rem; max-width: 100%; }
.d { width: calc(100% - 60px); }  /* mix units with calc() */
.e { font-size: 1.25rem; padding: 0.5em 1em; }  /* em padding grows with the text */

h1 {
  /* at least 1.5rem, ideally 6% of the screen width, at most 3rem */
  font-size: clamp(1.5rem, 6vw, 3rem);
}
.bar { width: min(100%, 300px); }   /* the smaller of the two */
.bar2 { width: max(40%, 150px); }   /* the larger of the two */

div { background: #E8EEFA; margin: 6px 0; padding: 4px; border-radius: 6px; }`, html: '<h1>clamp() heading</h1><div class="a">120px</div><div class="b">50%</div><div class="c">20rem</div><div class="d">calc(100% - 60px)</div><div class="e">1.25rem text, em padding</div><div class="bar">min(100%, 300px)</div><div class="bar2">max(40%, 150px)</div>' },
        { en: `Other functions you'll meet: \`var(--x)\` (variables, next lesson), \`url("pic.png")\`, colour functions \`rgb()\` \`hsl()\`, \`attr(data-label)\` inside \`content\`, transform functions like \`rotate(10deg)\`, and \`repeat()\` / \`minmax()\` / \`fit-content()\` in Grid.

\`calc()\` needs spaces around \`+\` and \`-\`: \`calc(100% - 20px)\` works, \`calc(100%-20px)\` doesn't.`,
          hi: `Aur functions jo milenge: \`var(--x)\` (variables, agla lesson), \`url("pic.png")\`, colour functions \`rgb()\` \`hsl()\`, \`content\` ke andar \`attr(data-label)\`, transform functions jaise \`rotate(10deg)\`, aur Grid mein \`repeat()\` / \`minmax()\` / \`fit-content()\`.

\`calc()\` mein \`+\` aur \`-\` ke dono taraf space zaroori hai: \`calc(100% - 20px)\` chalega, \`calc(100%-20px)\` nahi.` },
        {
          exercise: {
            task: { en: 'The wrapper is 300px wide. Make `.box` exactly `calc(100% - 40px)` wide with `1rem` padding (it already uses `box-sizing: border-box`).', hi: 'Wrapper 300px chauda hai. `.box` ko bilkul `calc(100% - 40px)` chauda karo aur `1rem` padding do (`box-sizing: border-box` pehle se laga hai).' },
            html: '<div style="width:300px;background:#eee"><div class="box">Box</div></div>',
            starter: '.box {\n  box-sizing: border-box;\n  background: gold;\n}\n',
            test: "const b = document.querySelector('.box'); return Math.round(b.getBoundingClientRect().width) === 260 && getComputedStyle(b).paddingTop === '16px';",
            solution: '.box {\n  box-sizing: border-box;\n  background: gold;\n  width: calc(100% - 40px);\n  padding: 1rem;\n}',
          },
        },
      ],
    },
    {
      id: 'custom-properties',
      title: { en: 'CSS variables (custom properties) and themes', hi: 'CSS variables (custom properties) aur themes' },
      blocks: [
        { en: `A **custom property** starts with two dashes: \`--brand: #3B6FB6;\`. Read it with \`var(--brand)\`. Give a fallback for when it isn't set: \`var(--brand, black)\`.

Custom properties follow the cascade and **inherit**, so you can define them once on \`:root\` and override them inside any part of the page. That makes themes (light/dark, per-section colours) a few lines of CSS. Unlike variables in Sass, they are live: change one in the browser and everything using it updates.`,
          hi: `**Custom property** do dash se shuru hoti hai: \`--brand: #3B6FB6;\`. Ise \`var(--brand)\` se padho. Set na ho to fallback do: \`var(--brand, black)\`.

Custom properties cascade follow karti hain aur **inherit** hoti hain, isliye inhe ek baar \`:root\` par define karo aur page ke kisi bhi hisse mein override karo. Isse themes (light/dark, har section ka rang) bas kuch lines ki CSS ban jaati hain. Sass ke variables ke ulat ye live hoti hain: browser mein ek badlo aur jo bhi use kar raha hai sab update ho jaata hai.` },
        { code: c`:root {
  --brand: #3B6FB6;
  --surface: #ffffff;
  --text: #1f2330;
  --radius: 12px;
  --gap: 12px;
}
.dark {                     /* override inside one part of the page */
  --surface: #1f2330;
  --text: #f2f2f7;
  --brand: #8AB4FF;
}
.card {
  background: var(--surface);
  color: var(--text);
  border: 2px solid var(--brand);
  border-radius: var(--radius);
  padding: calc(var(--gap) * 1.5);      /* maths with variables */
  margin-bottom: var(--gap);
}
.card b { color: var(--brand); }
.card small { color: var(--muted, gray); }  /* --muted is not set: fallback */`, html: '<div class="card"><b>Light card</b><p>Same CSS rule…</p><small>fallback colour</small></div>\n<div class="dark" style="padding:10px;background:#111;border-radius:14px"><div class="card"><b>Dark card</b><p>…different variables.</p><small>fallback colour</small></div></div>' },
        { en: `JavaScript can read and change custom properties, which is how theme switchers and sliders are built:

- \`el.style.setProperty('--hue', 200)\` sets it.
- \`getComputedStyle(el).getPropertyValue('--hue')\` reads it.`,
          hi: `JavaScript custom properties padh aur badal sakti hai. Theme switchers aur sliders aise hi bante hain:

- \`el.style.setProperty('--hue', 200)\` set karta hai.
- \`getComputedStyle(el).getPropertyValue('--hue')\` padhta hai.` },
        { lang: 'js', html: '<style>:root{--hue:220} .swatch{height:70px;border-radius:14px;background:hsl(var(--hue) 70% 55%);transition:background .3s} label{display:block;margin-top:10px}</style>\n<div class="swatch"></div>\n<label>Hue <input type="range" min="0" max="360" value="220"></label>', code: c`const slider = document.querySelector('input');
const root = document.documentElement;

slider.addEventListener('input', () => {
  root.style.setProperty('--hue', slider.value);
});

console.log('Starting hue:', getComputedStyle(root).getPropertyValue('--hue'));
// Drag the slider: one variable recolours the box.` },
        {
          exercise: {
            task: { en: 'Define `--brand: rebeccapurple` on `:root`, then use it as the background of `.btn` (text white).', hi: '`:root` par `--brand: rebeccapurple` define karo, phir use `.btn` ke background mein lagao (text white).' },
            html: '<button class="btn">Join now</button>',
            starter: ':root {\n\n}\n.btn {\n  padding: 8px 16px;\n}\n',
            test: "const r = getComputedStyle(document.documentElement).getPropertyValue('--brand').trim(); const s = getComputedStyle(document.querySelector('.btn')); return r === 'rebeccapurple' && s.backgroundColor === 'rgb(102, 51, 153)' && s.color === 'rgb(255, 255, 255)' && [...document.querySelectorAll('style')].some((x) => x.textContent.includes('var(--brand'));",
            solution: ':root {\n  --brand: rebeccapurple;\n}\n.btn {\n  padding: 8px 16px;\n  background: var(--brand);\n  color: white;\n}',
          },
        },
      ],
    },
    {
      id: 'colors-deep',
      title: { en: 'Colours in depth: hex, rgb, hsl, alpha and opacity', hi: 'Colours gehraai se: hex, rgb, hsl, alpha aur opacity' },
      blocks: [
        { en: `Ways to write a colour:

- **Names**: \`tomato\`, \`teal\`, \`rebeccapurple\` (about 140 of them) plus \`transparent\` and \`currentColor\` (the element's text colour).
- **Hex**: \`#RRGGBB\` with two hex digits (00 to FF) per channel, short \`#RGB\`, or \`#RRGGBBAA\` with alpha.
- **rgb()**: \`rgb(255 99 71)\` or with transparency \`rgb(255 99 71 / 50%)\`. The older comma form \`rgba(255, 99, 71, .5)\` still works.
- **hsl()**: hue (0 to 360 on the colour wheel), saturation, lightness: \`hsl(210 70% 50%)\`. Easiest for shades: keep the hue, change the lightness.
- **color-mix()**: \`color-mix(in srgb, teal 40%, white)\` blends two colours.

Keep text readable: aim for a contrast ratio of at least **4.5 : 1** between text and background.`,
          hi: `Colour likhne ke tareeke:

- **Naam**: \`tomato\`, \`teal\`, \`rebeccapurple\` (lagbhag 140), aur \`transparent\` va \`currentColor\` (element ke text ka rang).
- **Hex**: \`#RRGGBB\`, har channel ke do hex digits (00 se FF), chhota \`#RGB\`, ya alpha ke saath \`#RRGGBBAA\`.
- **rgb()**: \`rgb(255 99 71)\` ya transparency ke saath \`rgb(255 99 71 / 50%)\`. Purana comma wala \`rgba(255, 99, 71, .5)\` bhi chalta hai.
- **hsl()**: hue (colour wheel par 0 se 360), saturation, lightness: \`hsl(210 70% 50%)\`. Shades banane ke liye sabse aasaan: hue same rakho, lightness badlo.
- **color-mix()**: \`color-mix(in srgb, teal 40%, white)\` do rang milata hai.

Text padhne layak rakho: text aur background ke beech kam se kam **4.5 : 1** contrast ratio rakho.` },
        { code: c`.row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
.row div { width: 70px; height: 50px; border-radius: 10px; color: white; font: 12px system-ui; display: grid; place-items: center; }

.n  { background: tomato; }
.h  { background: #2E86DE; }
.h4 { background: #2E86DE80; }            /* 80 = 50% alpha */
.r  { background: rgb(39 174 96); }
.hs1 { background: hsl(270 60% 35%); }    /* same hue, three lightness values */
.hs2 { background: hsl(270 60% 50%); }
.hs3 { background: hsl(270 60% 70%); }
.mix { background: color-mix(in srgb, crimson 50%, gold); }

/* opacity fades the whole element, children too */
.fade  { opacity: 0.4; background: navy; color: white; padding: 8px; }
/* an alpha colour fades only the background */
.alpha { background: rgb(0 0 128 / 40%); color: navy; padding: 8px; margin-top: 6px; }
.icon { color: crimson; border: 2px solid currentColor; padding: 4px 8px; }`, html: '<div class="row"><div class="n">name</div><div class="h">hex</div><div class="h4">hex+alpha</div><div class="r">rgb</div><div class="hs1">hsl 35%</div><div class="hs2">hsl 50%</div><div class="hs3">hsl 70%</div><div class="mix">mix</div></div>\n<div class="fade">opacity: 0.4 (text fades too)</div>\n<div class="alpha">rgb alpha (text stays solid)</div>\n<p><span class="icon">currentColor border</span></p>' },
        { warn: { en: '`opacity` affects the element **and everything inside it**, and you can\'t undo it on a child. To fade only a background, use a colour with alpha instead.', hi: '`opacity` element **aur uske andar sab kuch** ko fade karta hai, aur child par ise wapas nahi kar sakte. Sirf background fade karna ho to alpha wala colour use karo.' } },
        {
          exercise: {
            task: { en: 'Give `.badge` the background `hsl(140 60% 40%)` and white text.', hi: '`.badge` ko background `hsl(140 60% 40%)` aur white text do.' },
            html: '<span class="badge" style="padding:4px 10px;border-radius:99px">Passed</span>',
            starter: '.badge {\n\n}\n',
            test: "const s = getComputedStyle(document.querySelector('.badge')); const m = s.backgroundColor.match(/[\\d.]+/g).map(Number); return Math.abs(m[0]-41) <= 1 && Math.abs(m[1]-163) <= 1 && Math.abs(m[2]-82) <= 1 && s.color === 'rgb(255, 255, 255)';",
            solution: '.badge {\n  background: hsl(140 60% 40%);\n  color: white;\n}',
          },
        },
      ],
    },
  ],
};

export const boxes = {
  title: { en: 'Boxes and spacing', hi: 'Boxes aur spacing' },
  lessons: [
    {
      id: 'margins-padding',
      title: { en: 'Margin and padding in depth', hi: 'Margin aur padding gehraai se' },
      blocks: [
        { en: `**Padding** is space inside the border; **margin** is space outside it. The shorthand takes 1 to 4 values, going clockwise from the top:

| Shorthand | Means |
|---|---|
| \`margin: 10px\` | all four sides |
| \`margin: 10px 20px\` | top/bottom 10, left/right 20 |
| \`margin: 10px 20px 5px\` | top 10, left/right 20, bottom 5 |
| \`margin: 1px 2px 3px 4px\` | top, right, bottom, left |

**Logical** versions follow the writing direction: \`margin-inline\` (left and right in English), \`margin-block\` (top and bottom), \`padding-inline-start\`.

\`margin: 0 auto\` centres a block that has a width. In Flexbox, \`margin-left: auto\` pushes an item to the far right. Margins can be **negative** (pull things closer); padding can't.`,
          hi: `**Padding** border ke andar ki jagah hai; **margin** border ke bahar ki. Shorthand 1 se 4 values leta hai, upar se clockwise:

| Shorthand | Matlab |
|---|---|
| \`margin: 10px\` | chaaron taraf |
| \`margin: 10px 20px\` | upar/neeche 10, left/right 20 |
| \`margin: 10px 20px 5px\` | upar 10, left/right 20, neeche 5 |
| \`margin: 1px 2px 3px 4px\` | upar, right, neeche, left |

**Logical** versions likhne ki disha follow karte hain: \`margin-inline\` (English mein left aur right), \`margin-block\` (upar aur neeche), \`padding-inline-start\`.

\`margin: 0 auto\` width wale block ko beech mein laata hai. Flexbox mein \`margin-left: auto\` item ko ekdum right dhakel deta hai. Margin **negative** ho sakta hai (cheezein paas kheenchta hai); padding nahi.` },
        { code: c`.box { background: #E8EEFA; border: 2px solid #3B6FB6; }
.p1 { padding: 10px; }
.p2 { padding: 4px 30px; }
.center { width: 220px; margin: 12px auto; padding: 8px; text-align: center; }

.toolbar { display: flex; gap: 8px; background: #F4F4F6; padding: 8px; border-radius: 10px; }
.toolbar .push { margin-left: auto; }     /* pushes itself and what follows to the right */

.overlap { margin-top: -14px; margin-left: 20px; background: gold; display: inline-block; padding: 2px 10px; }`, html: '<div class="box p1">padding: 10px</div><br>\n<div class="box p2">padding: 4px 30px</div>\n<div class="box center">width + margin: auto = centred</div>\n<div class="toolbar"><button>Home</button><button>Learn</button><button class="push">Log in</button></div>\n<div class="box p1" style="margin-top:20px">A box</div><div class="overlap">negative margin pulls me up</div>' },
        { en: `**Margin collapsing** surprises everyone once: when two vertical margins of blocks touch, they don't add up. The bigger one wins. A \`24px\` bottom margin above a \`16px\` top margin leaves **24px** of space, not 40.

It also happens between a parent and its first or last child when nothing (padding, border) separates them. It does **not** happen with horizontal margins, inside Flexbox or Grid, or when the parent has \`display: flow-root\`.`,
          hi: `**Margin collapsing** sabko ek baar hairaan karta hai: jab do blocks ke vertical margins milte hain, wo jud-te nahi. Bada wala jeetta hai. \`24px\` bottom margin ke neeche \`16px\` top margin ho to beech mein **24px** jagah bachti hai, 40 nahi.

Ye parent aur uske pehle ya aakhri child ke beech bhi hota hai jab unke beech kuch (padding, border) na ho. Horizontal margins mein, Flexbox ya Grid ke andar, ya parent par \`display: flow-root\` ho to ye **nahi** hota.` },
        { code: c`.a { margin-bottom: 24px; background: #FFE58A; }
.b { margin-top: 16px; background: #B8E6C9; }   /* gap is 24px, not 40px */

.stack { display: flex; flex-direction: column; }
.stack .a, .stack .b { margin: 0; }
.stack .a { margin-bottom: 24px; }
.stack .b { margin-top: 16px; }                  /* in flex: 24 + 16 = 40px */

p { padding: 6px; }`, html: '<b>Normal flow (collapses to 24px)</b>\n<p class="a">margin-bottom: 24px</p><p class="b">margin-top: 16px</p>\n<b>Inside flex (adds to 40px)</b>\n<div class="stack"><p class="a">margin-bottom: 24px</p><p class="b">margin-top: 16px</p></div>' },
        {
          exercise: {
            task: { en: 'Style `.card`: width `200px`, padding `12px` top/bottom and `20px` left/right in **one** `padding` shorthand, and centre it with `margin: 0 auto`.', hi: '`.card` ko style karo: width `200px`, **ek hi** `padding` shorthand mein upar/neeche `12px` aur left/right `20px`, aur `margin: 0 auto` se beech mein lao.' },
            html: '<div style="width:400px;background:#eee"><div class="card" style="background:white">Card</div></div>',
            starter: '.card {\n\n}\n',
            test: "const c = document.querySelector('.card'); const s = getComputedStyle(c); const r = c.getBoundingClientRect(); const p = c.parentElement.getBoundingClientRect(); return s.paddingTop === '12px' && s.paddingBottom === '12px' && s.paddingLeft === '20px' && s.width === '200px' && Math.abs((r.left - p.left) - (p.right - r.right)) < 1;",
            solution: '.card {\n  width: 200px;\n  padding: 12px 20px;\n  margin: 0 auto;\n}',
          },
        },
      ],
    },
    {
      id: 'borders-shadows',
      title: { en: 'Borders, outlines, rounded corners and shadows', hi: 'Borders, outlines, gol kone aur shadows' },
      blocks: [
        { en: `**border** shorthand: \`border: 2px solid #ccc\` (width, style, colour). Styles: \`solid\`, \`dashed\`, \`dotted\`, \`double\`, \`groove\`, \`ridge\`, \`inset\`, \`outset\`, \`none\`. Each side can differ: \`border-bottom: 3px solid gold\`.

**border-radius** rounds corners: \`8px\` for a soft card, \`50%\` on a square for a circle, \`999px\` for a pill. Give two values per corner for ellipses: \`border-radius: 50% / 30%\`.

**outline** draws outside the border and **takes no space**, so it never shifts the layout. Browsers use it for keyboard focus. Never remove it with \`outline: none\` unless you add a clear replacement; keyboard users need it. \`outline-offset\` moves it away from the edge.`,
          hi: `**border** shorthand: \`border: 2px solid #ccc\` (width, style, colour). Styles: \`solid\`, \`dashed\`, \`dotted\`, \`double\`, \`groove\`, \`ridge\`, \`inset\`, \`outset\`, \`none\`. Har side alag ho sakti hai: \`border-bottom: 3px solid gold\`.

**border-radius** kone gol karta hai: soft card ke liye \`8px\`, square par \`50%\` se circle, \`999px\` se pill. Ellipse ke liye do values: \`border-radius: 50% / 30%\`.

**outline** border ke bahar banta hai aur **jagah nahi leta**, isliye layout kabhi nahi khiskta. Browser ise keyboard focus dikhane ke liye use karta hai. \`outline: none\` se ise kabhi mat hatao jab tak koi saaf replacement na do; keyboard users ko iski zaroorat hoti hai. \`outline-offset\` ise kinaare se door karta hai.` },
        { code: c`.row { display: flex; flex-wrap: wrap; gap: 14px; align-items: center; }
.b1 { border: 3px solid #3B6FB6; padding: 10px; }
.b2 { border: 3px dashed crimson; padding: 10px; border-radius: 10px; }
.b3 { border: 6px double teal; padding: 10px; }
.b4 { border-bottom: 4px solid gold; padding: 10px 0; }
.circle { width: 60px; height: 60px; border-radius: 50%; background: #7B4FE0; }
.pill { padding: 8px 18px; border-radius: 999px; background: #E8EEFA; }
.egg { width: 60px; height: 80px; border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; background: #FFE58A; }

button { font: inherit; padding: 8px 16px; border: 0; border-radius: 10px; background: #1f2330; color: white; }
button:focus-visible { outline: 3px solid #FF9F0A; outline-offset: 3px; }`, html: '<div class="row"><div class="b1">solid</div><div class="b2">dashed + radius</div><div class="b3">double</div><div class="b4">bottom only</div><div class="circle"></div><div class="pill">pill</div><div class="egg"></div></div>\n<p><button>Press Tab to focus me</button></p>' },
        { en: `**box-shadow**: \`x-offset y-offset blur spread colour\`. Add \`inset\` for an inner shadow. Separate several shadows with commas; the first is drawn on top. Soft, layered shadows look the most natural.`,
          hi: `**box-shadow**: \`x-offset y-offset blur spread colour\`. Andar ki shadow ke liye \`inset\` jodo. Kai shadows comma se alag karo; pehli wali sabse upar banti hai. Halki, layered shadows sabse natural dikhti hain.` },
        { code: c`.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 22px; padding: 10px; }
.grid div { height: 80px; border-radius: 14px; background: white; display: grid; place-items: center; font: 13px system-ui; }

.s1 { box-shadow: 0 2px 6px rgb(0 0 0 / 15%); }
.s2 { box-shadow: 0 1px 2px rgb(0 0 0 / 8%), 0 12px 28px -6px rgb(0 0 0 / 25%); }   /* layered */
.s3 { box-shadow: inset 0 2px 8px rgb(0 0 0 / 25%); }
.s4 { box-shadow: 0 0 0 4px #7B4FE0; }                 /* spread only: a "border" that takes no space */
.s5 { box-shadow: 0 10px 30px -8px #FF4F8B; }          /* coloured glow */`, html: '<div class="grid"><div class="s1">soft</div><div class="s2">layered</div><div class="s3">inset</div><div class="s4">spread ring</div><div class="s5">glow</div></div>' },
        {
          exercise: {
            task: { en: 'Turn `.avatar` into a circle: `80px` by `80px`, `border-radius: 50%`, and a `3px solid gold` border.', hi: '`.avatar` ko circle banao: `80px` x `80px`, `border-radius: 50%`, aur `3px solid gold` border.' },
            html: '<div class="avatar" style="background:#3B6FB6"></div>',
            starter: '.avatar {\n\n}\n',
            test: "const s = getComputedStyle(document.querySelector('.avatar')); return s.width === '80px' && s.height === '80px' && s.borderTopLeftRadius === '50%' && s.borderTopWidth === '3px' && s.borderTopStyle === 'solid' && s.borderTopColor === 'rgb(255, 215, 0)';",
            solution: '.avatar {\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  border: 3px solid gold;\n}',
          },
        },
      ],
    },
    {
      id: 'backgrounds',
      title: { en: 'Backgrounds and gradients', hi: 'Backgrounds aur gradients' },
      blocks: [
        { en: `Background properties:

- \`background-color\`, \`background-image: url("photo.jpg")\`
- \`background-repeat\`: \`repeat\`, \`no-repeat\`, \`repeat-x\`, \`space\`, \`round\`
- \`background-position\`: \`center\`, \`top right\`, \`20px 50%\`
- \`background-size\`: \`cover\` (fill the box, may crop), \`contain\` (show it all, may leave gaps), \`200px auto\`
- \`background-attachment: fixed\` keeps the image still while the page scrolls
- \`background-clip\` and \`background-origin\` choose which box (border, padding, content) it paints under. \`background-clip: text\` paints only inside the letters.

The \`background\` shorthand combines them: \`background: #222 url(bg.png) no-repeat center / cover;\` (size comes after position, separated by \`/\`). You can stack **several backgrounds** separated by commas; the first one is on top.`,
          hi: `Background properties:

- \`background-color\`, \`background-image: url("photo.jpg")\`
- \`background-repeat\`: \`repeat\`, \`no-repeat\`, \`repeat-x\`, \`space\`, \`round\`
- \`background-position\`: \`center\`, \`top right\`, \`20px 50%\`
- \`background-size\`: \`cover\` (box bhar do, kat sakta hai), \`contain\` (poora dikhao, khali jagah bach sakti hai), \`200px auto\`
- \`background-attachment: fixed\` page scroll hone par image ko ruka rakhta hai
- \`background-clip\` aur \`background-origin\` chunte hain ki kaunse box (border, padding, content) ke neeche paint ho. \`background-clip: text\` sirf letters ke andar paint karta hai.

\`background\` shorthand sab milata hai: \`background: #222 url(bg.png) no-repeat center / cover;\` (size position ke baad \`/\` lagakar). **Kai backgrounds** comma se alag karke ek ke upar ek laga sakte ho; pehla sabse upar hota hai.` },
        { en: `**Gradients** are images made by CSS, so they go in \`background-image\` (or \`background\`):

- \`linear-gradient(to right, gold, crimson)\`, or with an angle \`135deg\` and stop positions \`gold 0%, crimson 70%\`
- \`radial-gradient(circle at 30% 30%, white, navy)\`
- \`conic-gradient(red 0 40%, gold 0 70%, teal 0)\` sweeps around a centre: pie charts!
- \`repeating-linear-gradient(45deg, #eee 0 10px, #fff 0 20px)\` for stripes. Two stops at the same position make a **hard edge**.`,
          hi: `**Gradients** CSS se bani images hain, isliye ye \`background-image\` (ya \`background\`) mein jaate hain:

- \`linear-gradient(to right, gold, crimson)\`, ya angle \`135deg\` aur stop positions ke saath \`gold 0%, crimson 70%\`
- \`radial-gradient(circle at 30% 30%, white, navy)\`
- \`conic-gradient(red 0 40%, gold 0 70%, teal 0)\` centre ke charon taraf ghoomta hai: pie charts!
- Stripes ke liye \`repeating-linear-gradient(45deg, #eee 0 10px, #fff 0 20px)\`. Ek hi position par do stops se **seedha kinaara** banta hai.` },
        { code: c`.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 12px; }
.grid div { height: 90px; border-radius: 14px; display: grid; place-items: center; color: white; font: 600 13px system-ui; }

.sunset { background: linear-gradient(135deg, #FFB347, #FF5E62 60%, #8E2DE2); }
.spot   { background: radial-gradient(circle at 30% 30%, #fff 0 8%, #6BB6FF 30%, #12355B); }
.pie    { background: conic-gradient(#FF5E62 0 40%, #FFB347 0 70%, #2E86DE 0); border-radius: 50%; }
.stripe { background: repeating-linear-gradient(45deg, #2E86DE 0 12px, #5DA9F0 0 24px); }
.flag   { background: linear-gradient(#FF9933 0 33.3%, #fff 0 66.6%, #138808 0); color: #000080; }
.layers {
  background:
    radial-gradient(circle at 80% 20%, rgb(255 255 255 / 60%) 0 18%, transparent 19%),
    linear-gradient(160deg, #0f2027, #2c5364);
}
.text {
  background: linear-gradient(90deg, #2E86DE, #8E2DE2, #FF5E62);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  font: 800 34px system-ui;
}`, html: '<div class="grid"><div class="sunset">linear</div><div class="spot">radial</div><div class="pie">conic</div><div class="stripe">stripes</div><div class="flag">hard stops</div><div class="layers">2 layers</div></div>\n<p class="text">Gradient text</p>' },
        {
          exercise: {
            task: { en: 'Give `.banner` a linear gradient **to the right** from `orange` to `crimson`.', hi: '`.banner` ko `orange` se `crimson` tak **right ki taraf** linear gradient do.' },
            html: '<div class="banner" style="height:80px;border-radius:12px"></div>',
            starter: '.banner {\n\n}\n',
            test: "const b = getComputedStyle(document.querySelector('.banner')).backgroundImage; return b.includes('linear-gradient') && b.includes('to right') && b.includes('rgb(255, 165, 0)') && b.includes('rgb(220, 20, 60)');",
            solution: '.banner {\n  background: linear-gradient(to right, orange, crimson);\n}',
          },
        },
      ],
    },
    {
      id: 'overflow-display',
      title: { en: 'Display, visibility and overflow', hi: 'Display, visibility aur overflow' },
      blocks: [
        { en: `The \`display\` property decides how a box takes part in layout:

| Value | Behaviour |
|---|---|
| \`block\` | starts on a new line and fills the width (\`div\`, \`p\`, \`h1\`) |
| \`inline\` | flows inside text; \`width\`, \`height\` and vertical margins are ignored (\`span\`, \`a\`) |
| \`inline-block\` | flows like text **but** accepts width, height and padding: good for buttons and badges in a row |
| \`flex\` / \`grid\` | turns on Flexbox or Grid for the children |
| \`none\` | removed completely, takes no space |
| \`contents\` | the box disappears but its children stay |

Hiding things: \`display: none\` removes it; \`visibility: hidden\` hides it but **keeps its space**; \`opacity: 0\` makes it invisible but it can still be clicked.`,
          hi: `\`display\` property tay karti hai ki box layout mein kaise hissa leta hai:

| Value | Kaisa chalta hai |
|---|---|
| \`block\` | nayi line se shuru, poori width leta hai (\`div\`, \`p\`, \`h1\`) |
| \`inline\` | text ke andar behta hai; \`width\`, \`height\` aur upar-neeche ke margins ignore (\`span\`, \`a\`) |
| \`inline-block\` | text ki tarah behta hai **lekin** width, height aur padding maanta hai: ek line mein buttons aur badges ke liye accha |
| \`flex\` / \`grid\` | bachchon ke liye Flexbox ya Grid chalu |
| \`none\` | poori tarah hata do, koi jagah nahi |
| \`contents\` | box gayab ho jaata hai lekin bachche rehte hain |

Chhupana: \`display: none\` hata deta hai; \`visibility: hidden\` chhupata hai lekin **jagah rakhta hai**; \`opacity: 0\` dikhta nahi lekin click ho sakta hai.` },
        { code: c`span { background: #FFE58A; padding: 4px; }
.inline   { display: inline; width: 200px; }        /* width ignored */
.ib       { display: inline-block; width: 110px; text-align: center; background: #B8E6C9; }
.block    { display: block; background: #E8EEFA; }

.gone     { display: none; }
.hidden   { visibility: hidden; }
.ghost    { opacity: 0; }
.slot     { border: 1px dashed #aaa; padding: 4px; margin: 4px 0; }`, html: '<p>Text with <span class="inline">inline</span> and <span class="ib">inline-block</span> and <span class="block">block</span> after.</p>\n<div class="slot">A <b class="gone">display:none</b> (no space)</div>\n<div class="slot">B <b class="hidden">visibility:hidden</b> (space kept)</div>\n<div class="slot">C <b class="ghost">opacity:0</b> (space kept)</div>' },
        { en: `**overflow** decides what happens when content is bigger than its box: \`visible\` (spills out, the default), \`hidden\` (clipped), \`scroll\` (always shows scrollbars), \`auto\` (scrollbars only when needed). Use \`overflow-x\` / \`overflow-y\` for one direction.

Cutting text neatly:

- One line with "…": \`white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\`
- Several lines: \`display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;\`
- A very long word or link that breaks the layout: \`overflow-wrap: anywhere;\``,
          hi: `**overflow** tay karta hai ki content box se bada ho to kya ho: \`visible\` (bahar nikal jaata hai, default), \`hidden\` (kat jaata hai), \`scroll\` (scrollbars hamesha), \`auto\` (zaroorat ho tabhi scrollbars). Ek disha ke liye \`overflow-x\` / \`overflow-y\`.

Text ko saaf kaatna:

- Ek line "…" ke saath: \`white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\`
- Kai lines: \`display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;\`
- Bahut lamba word ya link jo layout tod de: \`overflow-wrap: anywhere;\`` },
        { code: c`.box { width: 220px; height: 70px; border: 2px solid #3B6FB6; margin-bottom: 10px; padding: 4px; }
.v { overflow: visible; }
.h { overflow: hidden; }
.a { overflow: auto; }

.one { width: 220px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; background: #F4F4F6; padding: 6px; }
.two { width: 220px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; background: #F4F4F6; padding: 6px; margin-top: 8px; }
.url { width: 220px; overflow-wrap: anywhere; background: #FFF4D6; padding: 6px; margin-top: 8px; }`, html: '<div class="box a">overflow: auto. This text is longer than the box can hold, so a scrollbar appears only because it is needed here.</div>\n<div class="box h">overflow: hidden. This text is longer than the box can hold, so the bottom is cut off.</div>\n<p class="one">A very long product title that does not fit on one line</p>\n<p class="two">Two lines maximum: this description keeps going and going, far beyond two lines, so the rest gets clipped with an ellipsis at the end.</p>\n<p class="url">https://example.com/a/very/long/link/without/any/spaces/that/would/break</p>' },
        {
          exercise: {
            task: { en: 'Make `.title` stay on **one line** and end with "…" when it is too long.', hi: '`.title` ko **ek line** mein rakho aur lamba ho to "…" par khatam karo.' },
            html: '<h3 class="title" style="width:200px">Learn Python, SQL and JavaScript for free</h3>',
            starter: '.title {\n\n}\n',
            test: "const s = getComputedStyle(document.querySelector('.title')); return s.whiteSpace === 'nowrap' && s.overflow === 'hidden' && s.textOverflow === 'ellipsis';",
            solution: '.title {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}',
          },
        },
      ],
    },
  ],
};
