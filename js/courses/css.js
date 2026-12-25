// CSS course. Each example has its own small HTML page (the `html` field) that the CSS styles.
import { cssSections } from './css/index.js';
import { foundations, boxes } from './css-pro-1.js';
import { text, layoutDeep } from './css-pro-2.js';
import { effects, proCss } from './css-pro-3.js';

const CARD = '<div class="card"><h2>Diya Patel</h2><p>Web developer from Ahmedabad</p><button>Follow</button></div>';

const course = {
  id: 'css',
  name: 'CSS',
  icon: 'brand-css3',
  color: '#7B4FE0',
  color2: '#5B33C4',
  runner: 'css',
  blurb: { en: 'From your first colour to a professional level: every property of CSS, 521 projects (premium websites, PDFs, app screens, effects, drawings), 600 master tasks, CSS alone and with HTML, JavaScript, Python and SQL. 3,064 coding problems.', hi: 'Pehle rang se professional level tak: CSS ki har property, 521 projects (premium websites, PDFs, app screens, effects, drawings), 600 master tasks, CSS akele aur HTML, JavaScript, Python, SQL ke saath. 3,064 coding problems.' },
  sections: [
    {
      title: { en: 'Styling basics', hi: 'Styling ki basics' },
      lessons: [
        {
          id: 'selectors',
          title: { en: 'How CSS works: rules and selectors', hi: 'CSS kaise kaam karta hai: rules aur selectors' },
          blocks: [
            { en: `**CSS** (Cascading Style Sheets) decides how HTML looks. A CSS **rule** has a **selector** (which elements) and **declarations** (\`property: value;\`) inside braces.

In these lessons, the CSS you write styles a small ready-made page. Change a value and press Run.`,
              hi: `**CSS** (Cascading Style Sheets) tay karta hai ki HTML kaisa dikhe. CSS **rule** mein ek **selector** (kaunse elements) aur braces ke andar **declarations** (\`property: value;\`) hote hain.

In lessons mein aapka CSS ek chhote bane-banaye page ko style karta hai. Koi value badlo aur Run dabao.` },
            { code: 'h1 {\n  color: crimson;\n  font-size: 32px;\n}\n\n.highlight {           /* class selector: starts with a dot */\n  background: gold;\n}\n\n#special {             /* id selector: starts with # */\n  border: 2px dashed teal;\n  padding: 8px;\n}\n\nul li:first-child {    /* li inside ul, only the first one */\n  font-weight: bold;\n}', html: '<h1>Selectors</h1>\n<p>A normal paragraph.</p>\n<p class="highlight">This one has class="highlight".</p>\n<p id="special">This one has id="special".</p>\n<ul><li>First item</li><li>Second item</li></ul>' },
            { en: `| Selector | Selects |
|---|---|
| \`p\` | every \`<p>\` |
| \`.note\` | elements with \`class="note"\` |
| \`#menu\` | the element with \`id="menu"\` |
| \`nav a\` | \`<a>\` inside \`<nav>\` |
| \`a:hover\` | a link while the mouse is over it |
| \`h1, h2\` | both |

There are three ways to add CSS to a page: a \`<link>\` to a \`.css\` file (best for real sites), a \`<style>\` block in the head, or a \`style="..."\` attribute on one element.`,
              hi: `| Selector | Kise chunta hai |
|---|---|
| \`p\` | har \`<p>\` |
| \`.note\` | jinki \`class="note"\` ho |
| \`#menu\` | jiski \`id="menu"\` ho |
| \`nav a\` | \`<nav>\` ke andar ke \`<a>\` |
| \`a:hover\` | jab mouse link ke upar ho |
| \`h1, h2\` | dono |

Page mein CSS jodne ke teen tareeke: \`.css\` file ka \`<link>\` (asli sites ke liye best), head mein \`<style>\` block, ya kisi ek element par \`style="..."\` attribute.` },
            {
              exercise: {
                task: { en: 'Make every element with the class `price` green (`color: green`) and bold.', hi: '`price` class wale har element ko green (`color: green`) aur bold banao.' },
                html: '<p>Notebook <span class="price">₹60</span></p><p>Pen <span class="price">₹10</span></p>',
                starter: '/* your CSS */\n',
                test: "const s = getComputedStyle(document.querySelector('.price')); return s.color === 'rgb(0, 128, 0)' && Number(s.fontWeight) >= 700;",
                solution: '.price {\n  color: green;\n  font-weight: bold;\n}',
              },
            },
          ],
        },
        {
          id: 'colors-text',
          title: { en: 'Colours, backgrounds and text', hi: 'Colours, backgrounds aur text' },
          blocks: [
            { en: `Colours can be names (\`tomato\`), hex codes (\`#1E2A78\`), \`rgb(30, 42, 120)\` or \`hsl(230, 60%, 30%)\`. Backgrounds can be colours, gradients or images. Text has many properties: \`font-family\`, \`font-size\`, \`font-weight\`, \`line-height\`, \`text-align\`, \`letter-spacing\`, \`text-transform\`.`, hi: `Colours naam (\`tomato\`), hex code (\`#1E2A78\`), \`rgb(30, 42, 120)\` ya \`hsl(230, 60%, 30%)\` ho sakte hain. Background colour, gradient ya image ho sakta hai. Text ki kai properties hain: \`font-family\`, \`font-size\`, \`font-weight\`, \`line-height\`, \`text-align\`, \`letter-spacing\`, \`text-transform\`.` },
            { code: 'body {\n  font-family: Georgia, serif;\n  background: linear-gradient(135deg, #fff3e0, #ffe0e6);\n}\nh1 {\n  color: #b3261e;\n  text-align: center;\n  letter-spacing: 2px;\n  text-transform: uppercase;\n}\np {\n  font-size: 18px;\n  line-height: 1.7;\n  color: rgb(60, 60, 80);\n}\n.tag {\n  background: hsl(230, 60%, 30%);\n  color: white;\n  padding: 2px 8px;\n  border-radius: 999px;\n  font-family: system-ui, sans-serif;\n  font-size: 14px;\n}', html: '<h1>Diwali Sale</h1>\n<p>Lights, sweets and gifts. Everything up to <span class="tag">40% off</span> this week only.</p>' },
            {
              exercise: {
                task: { en: 'Give the `body` a background colour of `#1E2A78` and make the paragraph text `white`.', hi: '`body` ka background colour `#1E2A78` karo aur paragraph ka text `white`.' },
                html: '<p>Night mode is easy with CSS.</p>',
                starter: '',
                test: "return getComputedStyle(document.body).backgroundColor === 'rgb(30, 42, 120)' && getComputedStyle(document.querySelector('p')).color === 'rgb(255, 255, 255)';",
                solution: 'body {\n  background: #1E2A78;\n}\np {\n  color: white;\n}',
              },
            },
          ],
        },
        {
          id: 'box-model',
          title: { en: 'The box model: margin, border, padding', hi: 'Box model: margin, border, padding' },
          blocks: [
            { en: `Every element is a box made of four layers, from inside out:

1. **content** (the text or image)
2. **padding**: space inside the border
3. **border**
4. **margin**: space outside, pushing other boxes away

Add \`box-sizing: border-box\` so \`width\` includes padding and border, which makes sizes much easier to reason about.`,
              hi: `Har element ek box hai jisme andar se bahar chaar layers hoti hain:

1. **content** (text ya image)
2. **padding**: border ke andar ki jagah
3. **border**
4. **margin**: bahar ki jagah, jo doosre boxes ko door rakhti hai

\`box-sizing: border-box\` lagao, taaki \`width\` mein padding aur border shaamil ho. Isse size samajhna bahut aasaan ho jaata hai.` },
            { code: '* { box-sizing: border-box; }\n\n.card {\n  width: 260px;\n  padding: 20px;               /* inside */\n  border: 3px solid #7B4FE0;\n  border-radius: 16px;\n  margin: 24px auto;           /* outside; auto centres it */\n  box-shadow: 0 10px 24px rgba(0, 0, 0, .15);\n  font-family: system-ui, sans-serif;\n}\n.card h2 { margin: 0 0 4px; }\n.card button {\n  margin-top: 12px;\n  padding: 8px 18px;\n  border: 0;\n  border-radius: 8px;\n  background: #7B4FE0;\n  color: white;\n}', html: CARD },
            { tip: { en: 'Shorthand: `padding: 10px 20px` means 10px top and bottom, 20px left and right. Four values go clockwise: top, right, bottom, left.', hi: 'Shorthand: `padding: 10px 20px` matlab upar-neeche 10px, left-right 20px. Chaar values clockwise chalti hain: top, right, bottom, left.' } },
            {
              exercise: {
                task: { en: 'Give `.box` a padding of `20px`, a `2px solid black` border and rounded corners of `12px`.', hi: '`.box` ko `20px` padding, `2px solid black` border aur `12px` ke gol kone do.' },
                html: '<div class="box">I am a box</div>',
                starter: '.box {\n\n}\n',
                test: "const s = getComputedStyle(document.querySelector('.box')); return s.paddingTop === '20px' && s.paddingLeft === '20px' && s.borderTopWidth === '2px' && s.borderTopStyle === 'solid' && s.borderTopLeftRadius === '12px';",
                solution: '.box {\n  padding: 20px;\n  border: 2px solid black;\n  border-radius: 12px;\n}',
              },
            },
          ],
        },
      ],
    },
    {
      title: { en: 'Layout', hi: 'Layout' },
      lessons: [
        {
          id: 'flexbox',
          title: { en: 'Flexbox', hi: 'Flexbox' },
          blocks: [
            { en: `**Flexbox** lines up items in a row or a column. Put \`display: flex\` on the parent, then control the children:

- \`justify-content\` spaces items along the row (\`center\`, \`space-between\`, \`space-around\`)
- \`align-items\` lines them up across (\`center\`, \`stretch\`)
- \`gap\` adds space between them
- \`flex-wrap: wrap\` lets them move to a new line
- \`flex: 1\` on a child makes it take the free space`,
              hi: `**Flexbox** items ko row ya column mein line se lagata hai. Parent par \`display: flex\` lagao, phir children ko control karo:

- \`justify-content\` row mein spacing (\`center\`, \`space-between\`, \`space-around\`)
- \`align-items\` doosri disha mein alignment (\`center\`, \`stretch\`)
- \`gap\` beech mein jagah
- \`flex-wrap: wrap\` jagah kam ho to nayi line mein bhejta hai
- child par \`flex: 1\` khaali jagah le leta hai` },
            { code: 'nav {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 16px;\n  background: #1E2A78;\n  color: white;\n  border-radius: 12px;\n  font-family: system-ui, sans-serif;\n}\nnav ul {\n  display: flex;\n  gap: 16px;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.row {\n  display: flex;\n  gap: 10px;\n  margin-top: 14px;\n}\n.row div {\n  flex: 1;\n  padding: 16px;\n  background: #EDE7FF;\n  border-radius: 10px;\n  text-align: center;\n}', html: '<nav><b>CodeSeekho</b><ul><li>Home</li><li>Learn</li><li>Practice</li></ul></nav>\n<div class="row"><div>One</div><div>Two</div><div>Three</div></div>' },
            {
              exercise: {
                task: { en: 'Centre the `.inner` box both horizontally and vertically inside `.outer` using Flexbox.', hi: 'Flexbox se `.inner` box ko `.outer` ke andar horizontally aur vertically dono taraf se beech mein lao.' },
                html: '<div class="outer" style="height:200px;background:#eee"><div class="inner" style="width:80px;height:80px;background:#7B4FE0"></div></div>',
                starter: '.outer {\n\n}\n',
                test: "const o = document.querySelector('.outer').getBoundingClientRect(); const i = document.querySelector('.inner').getBoundingClientRect(); return Math.abs((o.left + o.width / 2) - (i.left + i.width / 2)) < 2 && Math.abs((o.top + o.height / 2) - (i.top + i.height / 2)) < 2;",
                hint: { en: '`display: flex; justify-content: center; align-items: center;`', hi: '`display: flex; justify-content: center; align-items: center;`' },
                solution: '.outer {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}',
              },
            },
          ],
        },
        {
          id: 'grid',
          title: { en: 'CSS Grid', hi: 'CSS Grid' },
          blocks: [
            { en: `**Grid** lays things out in rows **and** columns at once. \`grid-template-columns\` sets the columns; \`fr\` means "a share of the free space". \`repeat(auto-fit, minmax(140px, 1fr))\` makes as many columns as fit, which is perfect for phones and laptops.`, hi: `**Grid** cheezon ko ek saath rows **aur** columns mein lagata hai. \`grid-template-columns\` columns tay karta hai; \`fr\` matlab "khaali jagah ka hissa". \`repeat(auto-fit, minmax(140px, 1fr))\` jitne columns fit hon utne bana deta hai, jo phone aur laptop dono ke liye perfect hai.` },
            { code: '.gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));\n  gap: 10px;\n  font-family: system-ui, sans-serif;\n}\n.gallery div {\n  padding: 30px 10px;\n  border-radius: 12px;\n  text-align: center;\n  color: white;\n  background: #7B4FE0;\n}\n.gallery .wide {\n  grid-column: span 2;     /* takes two columns */\n  background: #E4572E;\n}', html: '<div class="gallery"><div class="wide">Featured</div><div>Delhi</div><div>Mumbai</div><div>Chennai</div><div>Kolkata</div><div>Jaipur</div></div>' },
            {
              exercise: {
                task: { en: 'Make `.grid` a grid with **3 equal columns** and a `gap` of `8px`.', hi: '`.grid` ko **3 barabar columns** aur `8px` gap wala grid banao.' },
                html: '<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>',
                starter: '.grid {\n\n}\n',
                test: "const s = getComputedStyle(document.querySelector('.grid')); const cols = s.gridTemplateColumns.split(' ').map(parseFloat); return s.display === 'grid' && cols.length === 3 && Math.max(...cols) - Math.min(...cols) < 1 && s.columnGap === '8px';",
                solution: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 8px;\n}',
              },
            },
          ],
        },
        {
          id: 'responsive-animation',
          title: { en: 'Responsive design and animation', hi: 'Responsive design aur animation' },
          blocks: [
            { en: `A **responsive** page fits every screen. Two tools do most of the work:

- Flexible sizes like \`%\`, \`fr\`, \`max-width\` and \`clamp()\`
- **Media queries**, which apply CSS only when the screen is wide or narrow enough

Start with the phone layout, then add rules for bigger screens with \`@media (min-width: 700px) { ... }\`.`,
              hi: `**Responsive** page har screen par fit hota hai. Do cheezein zyada kaam karti hain:

- Flexible sizes jaise \`%\`, \`fr\`, \`max-width\` aur \`clamp()\`
- **Media queries**, jo CSS sirf tab lagati hain jab screen kaafi chaudi ya patli ho

Pehle phone ka layout banao, phir badi screens ke liye \`@media (min-width: 700px) { ... }\` se rules jodo.` },
            { code: '.layout {\n  display: grid;\n  gap: 10px;\n  font-family: system-ui, sans-serif;\n}\n.layout > * { padding: 16px; border-radius: 10px; background: #EDE7FF; }\n\n/* On wider screens, put the sidebar next to the content */\n@media (min-width: 500px) {\n  .layout { grid-template-columns: 2fr 1fr; }\n}\n\nh1 { font-size: clamp(22px, 6vw, 40px); }   /* grows with the screen */', html: '<h1>Resize me</h1><div class="layout"><main>Main content. On a phone, the sidebar goes below. On a wider screen, it sits on the right.</main><aside>Sidebar</aside></div>' },
            { en: `**Transitions** animate a change smoothly; **keyframe animations** run on their own. Tap or hover the button:`, hi: `**Transitions** badlav ko smooth banate hain; **keyframe animations** apne aap chalti hain. Button par tap ya hover karo:` },
            { code: 'button {\n  padding: 12px 22px;\n  border: 0;\n  border-radius: 12px;\n  background: #7B4FE0;\n  color: white;\n  font: 600 16px system-ui;\n  transition: transform .2s, background .2s;\n}\nbutton:hover, button:active {\n  transform: scale(1.08);\n  background: #E4572E;\n}\n\n.dot {\n  width: 20px; height: 20px; margin: 20px;\n  border-radius: 50%;\n  background: #E4572E;\n  animation: bounce 0.8s ease-in-out infinite alternate;\n}\n@keyframes bounce {\n  to { transform: translateY(40px); background: #7B4FE0; }\n}', html: '<button>Hover or tap me</button><div class="dot"></div>' },
            {
              exercise: {
                task: { en: 'Make `.title` red only on screens **narrower than 600px** using a media query with `max-width: 600px`.', hi: 'Media query (`max-width: 600px`) se `.title` ko sirf **600px se patli** screens par red karo.' },
                html: '<h1 class="title">Hello</h1>',
                starter: '',
                test: "const css = [...document.styleSheets].flatMap(s => [...s.cssRules]); return css.some(r => r.media && /max-width:\\s*600px/.test(r.media.mediaText) && [...r.cssRules].some(x => x.selectorText === '.title' && /red|rgb\\(255, 0, 0\\)/.test(x.style.color)));",
                solution: '@media (max-width: 600px) {\n  .title {\n    color: red;\n  }\n}',
              },
            },
          ],
        },
      ],
    },
  ],
};

// The full course, then the short first version of it as revision.
const [basics, layout] = course.sections;
const again = (s) => ({ ...s, title: { en: `Revision: ${s.title.en}`, hi: `Revision: ${s.title.hi}` } });
course.sections = [...cssSections, ...[basics, foundations, boxes, text, layout, layoutDeep, effects, proCss].map(again)];

export default course;
