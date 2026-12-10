// CSS, part 3: motion, effects, shapes and professional practice. Original lessons.
const c = String.raw;
const styles = "[...document.querySelectorAll('style')].map((x) => x.textContent).join(' ')";

export const effects = {
  title: { en: 'Motion and effects', hi: 'Motion aur effects' },
  lessons: [
    {
      id: 'transitions',
      title: { en: 'Transitions: smooth changes between states', hi: 'Transitions: states ke beech smooth badlaav' },
      blocks: [
        { en: `A **transition** animates a property when its value changes, for example on \`:hover\`, \`:focus\`, or when JavaScript adds a class.

\`transition: background-color 0.3s ease 0s;\` is property, duration, timing function, delay. List several with commas: \`transition: transform .3s, opacity .2s;\`. \`transition: all .3s\` is easy but animates things you didn't mean to, so name the properties.

**Timing functions** shape the speed: \`linear\`, \`ease\` (default), \`ease-in\` (starts slow), \`ease-out\` (ends slow, feels responsive), \`ease-in-out\`, \`cubic-bezier(.2,.8,.2,1.4)\` (custom, can overshoot), \`steps(4)\` (jumps).

Only values in between can be animated: colours, lengths, opacity, transforms. \`display\` and \`font-family\` just switch. For smooth, cheap motion prefer **\`transform\`** and **\`opacity\`**.`,
          hi: `**Transition** kisi property ki value badalne par use animate karta hai, jaise \`:hover\`, \`:focus\` par, ya jab JavaScript class jode.

\`transition: background-color 0.3s ease 0s;\` matlab property, duration, timing function, delay. Comma se kai likho: \`transition: transform .3s, opacity .2s;\`. \`transition: all .3s\` aasaan hai lekin wo cheezein bhi animate karta hai jo aap nahi chahte, isliye properties ka naam likho.

**Timing functions** speed ko shape dete hain: \`linear\`, \`ease\` (default), \`ease-in\` (dheere shuru), \`ease-out\` (dheere khatam, responsive lagta hai), \`ease-in-out\`, \`cubic-bezier(.2,.8,.2,1.4)\` (custom, aage nikal kar wapas aa sakta hai), \`steps(4)\` (jhatke se).

Sirf wahi animate hota hai jiske beech ki values hon: colours, lengths, opacity, transforms. \`display\` aur \`font-family\` bas badal jaate hain. Smooth aur sasti motion ke liye **\`transform\`** aur **\`opacity\`** chuno.` },
        { code: c`.track { background: #F4F4F6; border-radius: 10px; padding: 6px; margin-bottom: 6px; }
.runner {
  width: 70px; padding: 4px; border-radius: 8px; color: white; font: 12px system-ui; text-align: center;
  background: #3B6FB6; transition: transform 1.2s;
}
.race:hover .runner { transform: translateX(220px); }     /* hover the area to start the race */
.r1 { transition-timing-function: linear; }
.r2 { transition-timing-function: ease-in; }
.r3 { transition-timing-function: ease-out; }
.r4 { transition-timing-function: cubic-bezier(.2, .8, .2, 1.5); }   /* overshoots */
.r5 { transition-timing-function: steps(5); }

.btn {
  padding: 10px 18px; border: 0; border-radius: 10px; font: 600 15px system-ui; color: white; background: #7B4FE0;
  transition: background-color .25s ease, transform .15s ease, box-shadow .25s ease;
}
.btn:hover  { background: #5B33C4; box-shadow: 0 8px 18px -6px #7B4FE0; }
.btn:active { transform: scale(.95); }`, html: '<div class="race"><p style="margin:0 0 6px;font:13px system-ui">Hover here to start</p><div class="track"><div class="runner r1">linear</div></div><div class="track"><div class="runner r2">ease-in</div></div><div class="track"><div class="runner r3">ease-out</div></div><div class="track"><div class="runner r4">bezier</div></div><div class="track"><div class="runner r5">steps(5)</div></div></div>\n<button class="btn">Hover and press me</button>' },
        { tip: { en: 'Respect users who turn motion off: wrap big movements in `@media (prefers-reduced-motion: no-preference) { … }`.', hi: 'Jo users motion band rakhte hain unka khayal rakho: badi movements ko `@media (prefers-reduced-motion: no-preference) { … }` ke andar likho.' } },
        {
          exercise: {
            task: { en: 'Give `.btn` a `background-color` transition of `0.3s` with `ease`, and a darker background on hover.', hi: '`.btn` ko `0.3s` aur `ease` wala `background-color` transition do, aur hover par gehra background.' },
            html: '<button class="btn" style="padding:8px 16px;border:0;color:#fff">Save</button>',
            starter: '.btn {\n  background: teal;\n}\n',
            test: `const s = getComputedStyle(document.querySelector('.btn')); return s.transitionProperty.includes('background-color') && s.transitionDuration.startsWith('0.3s') && ${styles}.includes(':hover');`,
            solution: '.btn {\n  background: teal;\n  transition: background-color 0.3s ease;\n}\n.btn:hover {\n  background: darkslategray;\n}',
          },
        },
      ],
    },
    {
      id: 'keyframes',
      title: { en: 'Keyframe animations', hi: 'Keyframe animations' },
      blocks: [
        { en: `Transitions go from A to B when something changes. **Animations** can run on their own, loop, and pass through many steps.

1. Describe the steps: \`@keyframes bounce { 0% { … } 50% { … } 100% { … } }\` (\`from\` = 0%, \`to\` = 100%).
2. Attach it: \`animation: bounce 1s ease-in-out infinite alternate;\`

| Longhand | Values |
|---|---|
| \`animation-name\` | the @keyframes name |
| \`animation-duration\` / \`-delay\` | \`1s\`, \`300ms\` |
| \`animation-timing-function\` | like transitions; \`steps(n)\` for frame-by-frame |
| \`animation-iteration-count\` | \`3\`, \`infinite\` |
| \`animation-direction\` | \`normal\`, \`reverse\`, \`alternate\` (back and forth) |
| \`animation-fill-mode\` | \`forwards\` keeps the last frame, \`both\` applies the first frame during the delay |
| \`animation-play-state\` | \`paused\` / \`running\` |`,
          hi: `Transitions kuch badalne par A se B jaate hain. **Animations** apne aap chal sakti hain, loop kar sakti hain, aur kai steps se guzar sakti hain.

1. Steps likho: \`@keyframes bounce { 0% { … } 50% { … } 100% { … } }\` (\`from\` = 0%, \`to\` = 100%).
2. Lagao: \`animation: bounce 1s ease-in-out infinite alternate;\`

| Longhand | Values |
|---|---|
| \`animation-name\` | @keyframes ka naam |
| \`animation-duration\` / \`-delay\` | \`1s\`, \`300ms\` |
| \`animation-timing-function\` | transitions jaisa; frame-by-frame ke liye \`steps(n)\` |
| \`animation-iteration-count\` | \`3\`, \`infinite\` |
| \`animation-direction\` | \`normal\`, \`reverse\`, \`alternate\` (aage-peeche) |
| \`animation-fill-mode\` | \`forwards\` aakhri frame rakhta hai, \`both\` delay ke dauran pehla frame lagata hai |
| \`animation-play-state\` | \`paused\` / \`running\` |` },
        { code: c`.row { display: flex; gap: 26px; align-items: center; padding: 16px; }

@keyframes spin { to { transform: rotate(360deg); } }
.spinner { width: 36px; height: 36px; border-radius: 50%; border: 4px solid #ddd; border-top-color: #7B4FE0; animation: spin .8s linear infinite; }

@keyframes pulse { from { transform: scale(1); opacity: 1; } to { transform: scale(1.4); opacity: .4; } }
.pulse { width: 20px; height: 20px; border-radius: 50%; background: crimson; animation: pulse .9s ease-in-out infinite alternate; }

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  40%      { transform: translateY(-28px); }
  60%      { transform: translateY(-20px); }
}
.ball { width: 28px; height: 28px; border-radius: 50%; background: #FF9F0A; animation: bounce 1.2s ease-in-out infinite; }
.ball:hover { animation-play-state: paused; }

@keyframes typing { from { width: 0; } }
@keyframes caret { 50% { border-color: transparent; } }
.typed {
  font: 18px monospace; white-space: nowrap; overflow: hidden; width: 17ch;
  border-right: 2px solid; animation: typing 2s steps(17) both, caret .6s step-end infinite;
}`, html: '<div class="row"><div class="spinner"></div><div class="pulse"></div><div class="ball" title="hover to pause"></div></div>\n<p class="typed">Namaste, duniya!!</p>' },
        {
          exercise: {
            task: { en: 'Create `@keyframes pulse` (from `scale(1)` to `scale(1.3)`) and run it on `.dot` for `1s`, `infinite`, `alternate`.', hi: '`@keyframes pulse` banao (`scale(1)` se `scale(1.3)` tak) aur `.dot` par `1s`, `infinite`, `alternate` chalao.' },
            html: '<div class="dot" style="width:30px;height:30px;border-radius:50%;background:crimson;margin:20px"></div>',
            starter: '/* keyframes first, then the animation */\n',
            test: `const s = getComputedStyle(document.querySelector('.dot')); return s.animationName === 'pulse' && s.animationIterationCount === 'infinite' && s.animationDirection === 'alternate' && s.animationDuration === '1s' && /@keyframes\\s+pulse/.test(${styles});`,
            solution: '@keyframes pulse {\n  from { transform: scale(1); }\n  to   { transform: scale(1.3); }\n}\n.dot {\n  animation: pulse 1s infinite alternate;\n}',
          },
        },
      ],
    },
    {
      id: 'transforms',
      title: { en: '2D and 3D transforms', hi: '2D aur 3D transforms' },
      blocks: [
        { en: `\`transform\` moves, turns, resizes or slants an element **without affecting the layout**: neighbours don't move.

- \`translate(20px, -10px)\`, \`translateX(50%)\` (percent of the element's own size)
- \`rotate(45deg)\`, \`scale(1.5)\`, \`scale(1, .5)\`, \`skew(10deg)\`
- \`transform-origin: top left\` sets the pivot point (default: centre)
- Combine with spaces: \`transform: translateX(40px) rotate(20deg)\`. **Order matters**: the functions apply from right to left, so rotate-then-move is different from move-then-rotate.
- Newer individual properties \`translate\`, \`rotate\` and \`scale\` can be set and animated separately.`,
          hi: `\`transform\` element ko **layout par asar daale bina** khisakata, ghumata, size badalta ya tircha karta hai: padosi nahi hilte.

- \`translate(20px, -10px)\`, \`translateX(50%)\` (element ke apne size ka percent)
- \`rotate(45deg)\`, \`scale(1.5)\`, \`scale(1, .5)\`, \`skew(10deg)\`
- \`transform-origin: top left\` ghoomne ka point set karta hai (default: centre)
- Space se jodo: \`transform: translateX(40px) rotate(20deg)\`. **Order matter karta hai**: functions right se left lagte hain, isliye pehle ghuma kar khisakana aur pehle khisaka kar ghumana alag hai.
- Naye alag properties \`translate\`, \`rotate\` aur \`scale\` alag-alag set aur animate ho sakti hain.` },
        { code: c`.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 26px; padding: 20px; }
.slot { height: 70px; border: 2px dashed #ccc; border-radius: 10px; }   /* where the box would be */
.box { height: 70px; border-radius: 10px; background: #3B6FB6; color: white; font: 12px system-ui; display: grid; place-items: center; }

.t  { transform: translate(14px, -10px); }
.r  { transform: rotate(20deg); }
.s  { transform: scale(.7); }
.k  { transform: skew(-15deg); }
.o  { transform: rotate(20deg); transform-origin: top left; }
.m  { transform: translateX(30px) rotate(45deg); }
.m2 { transform: rotate(45deg) translateX(30px); }    /* different result! */`, html: '<div class="grid"><div class="slot"><div class="box t">translate</div></div><div class="slot"><div class="box r">rotate</div></div><div class="slot"><div class="box s">scale</div></div><div class="slot"><div class="box k">skew</div></div><div class="slot"><div class="box o">origin: top left</div></div><div class="slot"><div class="box m">move, then turn</div></div><div class="slot"><div class="box m2">turn, then move</div></div></div>' },
        { en: `**3D**: give the parent \`perspective: 800px\` (how far the viewer is: smaller = stronger effect). Then use \`rotateX\`, \`rotateY\`, \`translateZ\`. \`transform-style: preserve-3d\` keeps children in 3D space, and \`backface-visibility: hidden\` hides the back of a flipped element. Together they make the classic flip card.`,
          hi: `**3D**: parent ko \`perspective: 800px\` do (dekhne wala kitni door hai: chhota = tez effect). Phir \`rotateX\`, \`rotateY\`, \`translateZ\` use karo. \`transform-style: preserve-3d\` bachchon ko 3D space mein rakhta hai, aur \`backface-visibility: hidden\` palte hue element ka peechha chhupata hai. Dono milkar classic flip card banate hain.` },
        { code: c`.scene { perspective: 700px; width: 200px; height: 130px; margin: 10px auto; }
.card {
  position: relative; width: 100%; height: 100%;
  transform-style: preserve-3d; transition: transform .7s cubic-bezier(.3, .7, .3, 1);
}
.scene:hover .card { transform: rotateY(180deg); }
.face {
  position: absolute; inset: 0; border-radius: 14px; display: grid; place-items: center;
  font: 700 18px system-ui; color: white; backface-visibility: hidden;
}
.front { background: linear-gradient(135deg, #2E86DE, #8E2DE2); }
.back  { background: linear-gradient(135deg, #FF5E62, #FF9F0A); transform: rotateY(180deg); }

.tilt { margin: 20px auto; width: 160px; height: 90px; background: #B8E6C9; border-radius: 12px; transform: perspective(400px) rotateX(35deg); display: grid; place-items: center; }`, html: '<div class="scene"><div class="card"><div class="face front">Hover to flip</div><div class="face back">Back side!</div></div></div>\n<div class="tilt">rotateX(35deg)</div>' },
        {
          exercise: {
            task: { en: 'Rotate `.card` by `45deg` and scale it to `1.2`.', hi: '`.card` ko `45deg` ghumao aur `1.2` scale karo.' },
            html: '<div class="card" style="width:80px;height:80px;background:#7B4FE0;margin:40px"></div>',
            starter: '.card {\n\n}\n',
            test: "const s = getComputedStyle(document.querySelector('.card')); if (s.transform && s.transform !== 'none') { const m = new DOMMatrix(s.transform); return Math.abs(m.a - 0.8485) < 0.01 && Math.abs(m.b - 0.8485) < 0.01; } return s.rotate === '45deg' && s.scale === '1.2';",
            solution: '.card {\n  transform: rotate(45deg) scale(1.2);\n}',
          },
        },
      ],
    },
    {
      id: 'filters-clip-mask',
      title: { en: 'Filters, blend modes, clipping and masking', hi: 'Filters, blend modes, clipping aur masking' },
      blocks: [
        { en: `**filter** applies photo effects to an element and everything in it: \`blur(4px)\`, \`brightness(1.2)\`, \`contrast(1.3)\`, \`grayscale(100%)\`, \`sepia(80%)\`, \`saturate(2)\`, \`hue-rotate(90deg)\`, \`invert(1)\`, \`opacity(.5)\`, and \`drop-shadow(0 6px 8px #0006)\`, a shadow that follows the real shape (transparent PNG or SVG) instead of the rectangle. Chain them: \`filter: grayscale(1) contrast(1.2)\`.

**backdrop-filter** blurs what is *behind* a semi-transparent element: the frosted-glass look of iOS.

**mix-blend-mode** blends an element with what's under it like layers in a photo editor: \`multiply\`, \`screen\`, \`overlay\`, \`difference\`.`,
          hi: `**filter** element aur uske andar sab par photo jaise effects lagata hai: \`blur(4px)\`, \`brightness(1.2)\`, \`contrast(1.3)\`, \`grayscale(100%)\`, \`sepia(80%)\`, \`saturate(2)\`, \`hue-rotate(90deg)\`, \`invert(1)\`, \`opacity(.5)\`, aur \`drop-shadow(0 6px 8px #0006)\`, jo rectangle ki jagah asli shape (transparent PNG ya SVG) ki shadow banata hai. Jodo: \`filter: grayscale(1) contrast(1.2)\`.

**backdrop-filter** semi-transparent element ke *peeche* wali cheez ko blur karta hai: iOS jaisa frosted glass.

**mix-blend-mode** element ko neeche wali cheez ke saath photo editor ki layers ki tarah milata hai: \`multiply\`, \`screen\`, \`overlay\`, \`difference\`.` },
        { code: c`.row { display: flex; flex-wrap: wrap; gap: 10px; }
.row figure { margin: 0; text-align: center; font: 12px system-ui; }
.pic { width: 100px; height: 70px; border-radius: 10px;
  background: linear-gradient(135deg, #FFB347, #FF5E62 50%, #2E86DE); }
.f1 { filter: blur(3px); }
.f2 { filter: grayscale(100%); }
.f3 { filter: sepia(90%); }
.f4 { filter: hue-rotate(120deg) saturate(1.5); }
.f5 { filter: brightness(1.3) contrast(1.4); }
.f6 { filter: invert(1); }

.stage { position: relative; height: 120px; margin-top: 14px; border-radius: 14px; overflow: hidden;
  background: repeating-linear-gradient(45deg, #2E86DE 0 16px, #FFB347 0 32px); }
.glass { position: absolute; inset: 20px 40px; border-radius: 14px; display: grid; place-items: center;
  background: rgb(255 255 255 / 30%); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  font: 700 16px system-ui; color: #1f2330; }`, html: '<div class="row"><figure><div class="pic"></div>none</figure><figure><div class="pic f1"></div>blur</figure><figure><div class="pic f2"></div>grayscale</figure><figure><div class="pic f3"></div>sepia</figure><figure><div class="pic f4"></div>hue-rotate</figure><figure><div class="pic f5"></div>bright+contrast</figure><figure><div class="pic f6"></div>invert</figure></div>\n<div class="stage"><div class="glass">backdrop-filter: blur()</div></div>' },
        { en: `**clip-path** cuts an element to a shape; everything outside is invisible and unclickable: \`circle(40%)\`, \`ellipse(50% 35%)\`, \`inset(10px round 20px)\`, \`polygon(50% 0, 100% 100%, 0 100%)\` (a list of x y points). Clip paths with the same number of points can be animated into each other.

**mask-image** uses an image or gradient as a stencil: where the mask is opaque the element shows, where it's transparent it fades. \`mask-image: linear-gradient(black 60%, transparent)\` fades the bottom of a long text out.`,
          hi: `**clip-path** element ko kisi shape mein kaat deta hai; bahar ka sab gayab aur click nahi hota: \`circle(40%)\`, \`ellipse(50% 35%)\`, \`inset(10px round 20px)\`, \`polygon(50% 0, 100% 100%, 0 100%)\` (x y points ki list). Barabar points wale clip paths ek doosre mein animate ho sakte hain.

**mask-image** kisi image ya gradient ko stencil ki tarah use karta hai: jahan mask opaque hai element dikhta hai, jahan transparent hai wahan fade ho jaata hai. \`mask-image: linear-gradient(black 60%, transparent)\` lambe text ka neeche wala hissa fade kar deta hai.` },
        { code: c`.row { display: flex; flex-wrap: wrap; gap: 14px; }
.shape { width: 100px; height: 100px; background: linear-gradient(135deg, #8E2DE2, #FF5E62); transition: clip-path .5s; }
.c1 { clip-path: circle(45%); }
.c2 { clip-path: inset(12px round 24px); }
.c3 { clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.c4 { clip-path: polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%); }
.c5 { clip-path: polygon(20% 0, 80% 0, 100% 100%, 0 100%); }
.c5:hover { clip-path: polygon(0 0, 100% 0, 80% 100%, 20% 100%); }   /* animates */

.fade {
  max-width: 320px; font: 15px/1.5 Georgia, serif; margin-top: 12px;
  -webkit-mask-image: linear-gradient(black 50%, transparent); mask-image: linear-gradient(black 50%, transparent);
}`, html: '<div class="row"><div class="shape c1"></div><div class="shape c2"></div><div class="shape c3"></div><div class="shape c4"></div><div class="shape c5" title="hover me"></div></div>\n<p class="fade">This paragraph fades out at the bottom because of a gradient mask. It is a common way to hint that there is more to read, together with a "Read more" button below it. The words simply disappear.</p>' },
        {
          exercise: {
            task: { en: 'Show `.photo` in black and white (`grayscale(100%)`) and in full colour (`grayscale(0)`) on hover.', hi: '`.photo` ko black and white (`grayscale(100%)`) dikhao aur hover par poore rang mein (`grayscale(0)`).' },
            html: '<div class="photo" style="width:160px;height:100px;border-radius:12px;background:linear-gradient(135deg,#FFB347,#2E86DE)"></div>',
            starter: '.photo {\n\n}\n',
            test: `const f = getComputedStyle(document.querySelector('.photo')).filter; return /grayscale\\((1|100%)\\)/.test(f) && /:hover/.test(${styles});`,
            solution: '.photo {\n  filter: grayscale(100%);\n  transition: filter .3s;\n}\n.photo:hover {\n  filter: grayscale(0);\n}',
          },
        },
      ],
    },
    {
      id: 'css-shapes',
      title: { en: 'Drawing shapes with one element', hi: 'Ek element se shapes banana' },
      blocks: [
        { en: `With borders, radii, pseudo-elements and clip-path, a single \`<div>\` can become many shapes, with no image files:

- **Circle / oval**: \`border-radius: 50%\`.
- **Triangle**: a box with **zero** width and height and thick borders. Each border is a wedge pointing to the centre; make three of them \`transparent\` and one coloured. For an upward triangle: \`border-left\` and \`border-right\` transparent, \`border-bottom\` coloured.
- **Speech bubble**: a rounded box plus a small triangle made by \`::after\`.
- **Heart**: a rotated square plus two circles from \`::before\` and \`::after\`.
- **Star, hexagon, arrow**: \`clip-path: polygon(...)\`.
- **Ring**: a circle with a thick border and transparent background.`,
          hi: `Borders, radius, pseudo-elements aur clip-path se ek hi \`<div>\` kai shapes ban sakta hai, bina kisi image file ke:

- **Circle / oval**: \`border-radius: 50%\`.
- **Triangle**: **zero** width aur height wala box aur mote borders. Har border centre ki taraf ek tukda hota hai; teen ko \`transparent\` karo aur ek ko rangeen. Upar ki taraf triangle: \`border-left\` aur \`border-right\` transparent, \`border-bottom\` rangeen.
- **Speech bubble**: gol kono wala box aur \`::after\` se bana chhota triangle.
- **Dil (heart)**: ghuma hua square aur \`::before\` va \`::after\` ke do circles.
- **Star, hexagon, arrow**: \`clip-path: polygon(...)\`.
- **Ring**: mote border aur transparent background wala circle.` },
        { code: c`.row { display: flex; flex-wrap: wrap; gap: 30px; align-items: center; padding: 20px; }
.circle { width: 60px; height: 60px; border-radius: 50%; background: #2E86DE; }
.ring   { width: 46px; height: 46px; border-radius: 50%; border: 8px solid #FF9F0A; }
.tri-up { width: 0; height: 0; border-left: 30px solid transparent; border-right: 30px solid transparent; border-bottom: 50px solid #27AE60; }
.tri-right { width: 0; height: 0; border-top: 25px solid transparent; border-bottom: 25px solid transparent; border-left: 40px solid #8E2DE2; }

.bubble { position: relative; background: #1f2330; color: white; padding: 10px 14px; border-radius: 14px; font: 14px system-ui; }
.bubble::after {
  content: ""; position: absolute; left: 18px; bottom: -10px;
  border-left: 10px solid transparent; border-right: 10px solid transparent; border-top: 10px solid #1f2330;
}

.heart { position: relative; width: 50px; height: 50px; background: crimson; transform: rotate(-45deg); margin: 10px; }
.heart::before, .heart::after { content: ""; position: absolute; width: 50px; height: 50px; border-radius: 50%; background: crimson; }
.heart::before { top: -25px; left: 0; }
.heart::after  { left: 25px; top: 0; }

.star { width: 64px; height: 64px; background: gold; clip-path: polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%); }
.hex  { width: 64px; height: 56px; background: #16A085; clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%); }
.arrow { width: 80px; height: 40px; background: #FF5E62; clip-path: polygon(0 30%, 60% 30%, 60% 0, 100% 50%, 60% 100%, 60% 70%, 0 70%); }`, html: '<div class="row"><div class="circle"></div><div class="ring"></div><div class="tri-up"></div><div class="tri-right"></div><div class="bubble">Speech bubble</div><div class="heart"></div><div class="star"></div><div class="hex"></div><div class="arrow"></div></div>' },
        {
          exercise: {
            task: { en: 'Turn `.tri` into a crimson triangle pointing **up**: zero size, `30px` transparent left and right borders, `50px` crimson bottom border.', hi: '`.tri` ko **upar** ki taraf crimson triangle banao: zero size, `30px` transparent left aur right borders, `50px` crimson bottom border.' },
            html: '<div class="tri" style="margin:20px"></div>',
            starter: '.tri {\n\n}\n',
            test: "const s = getComputedStyle(document.querySelector('.tri')); return s.width === '0px' && s.height === '0px' && s.borderBottomWidth === '50px' && s.borderBottomColor === 'rgb(220, 20, 60)' && s.borderLeftWidth === '30px' && s.borderLeftColor === 'rgba(0, 0, 0, 0)' && s.borderRightColor === 'rgba(0, 0, 0, 0)';",
            solution: '.tri {\n  width: 0;\n  height: 0;\n  border-left: 30px solid transparent;\n  border-right: 30px solid transparent;\n  border-bottom: 50px solid crimson;\n}',
          },
        },
      ],
    },
    {
      id: 'ui-cursor-scroll',
      title: { en: 'Cursors, form controls and smooth scrolling', hi: 'Cursors, form controls aur smooth scrolling' },
      blocks: [
        { en: `**Pointer and selection**
- \`cursor\`: \`pointer\` (clickable), \`not-allowed\`, \`grab\` / \`grabbing\`, \`text\`, \`help\`, \`wait\`, \`progress\`, \`zoom-in\`, \`move\`, \`crosshair\`, or your own: \`cursor: url(pen.png) 4 4, auto\`.
- \`pointer-events: none\` lets clicks pass through an element (handy for decorative overlays).
- \`user-select: none\` stops text selection; \`user-select: all\` selects the whole thing in one click (great for codes).

**Form controls**
- \`accent-color: #7B4FE0\` recolours checkboxes, radios, range sliders and progress bars in one line.
- \`caret-color\` colours the text cursor; \`appearance: none\` removes native styling so you can draw your own.
- \`resize: vertical\` on a textarea limits how users can resize it.`,
          hi: `**Pointer aur selection**
- \`cursor\`: \`pointer\` (click ho sakta hai), \`not-allowed\`, \`grab\` / \`grabbing\`, \`text\`, \`help\`, \`wait\`, \`progress\`, \`zoom-in\`, \`move\`, \`crosshair\`, ya apna: \`cursor: url(pen.png) 4 4, auto\`.
- \`pointer-events: none\` clicks ko element ke aar-paar jaane deta hai (sajawati overlays ke liye kaam ka).
- \`user-select: none\` text select hone se rokta hai; \`user-select: all\` ek click mein poora select karta hai (codes ke liye badhiya).

**Form controls**
- \`accent-color: #7B4FE0\` ek line mein checkboxes, radios, range sliders aur progress bars ka rang badalta hai.
- \`caret-color\` text cursor ka rang; \`appearance: none\` native styling hatata hai taaki apna design bana sako.
- Textarea par \`resize: vertical\` user ke resize karne ko seemit karta hai.` },
        { code: c`.cursors { display: flex; flex-wrap: wrap; gap: 8px; }
.cursors span { padding: 8px 10px; background: #F4F4F6; border-radius: 8px; font: 13px system-ui; }
form { accent-color: #7B4FE0; display: grid; gap: 8px; margin-top: 12px; font: 14px system-ui; }
input[type="text"] { caret-color: crimson; padding: 6px; }
.code { user-select: all; font: 600 18px monospace; background: #FFF4D6; padding: 4px 10px; border-radius: 6px; }
textarea { resize: vertical; }`, html: '<div class="cursors"><span style="cursor:pointer">pointer</span><span style="cursor:not-allowed">not-allowed</span><span style="cursor:grab">grab</span><span style="cursor:help">help</span><span style="cursor:wait">wait</span><span style="cursor:zoom-in">zoom-in</span><span style="cursor:crosshair">crosshair</span><span style="cursor:move">move</span></div>\n<form><label><input type="checkbox" checked> accent-color checkbox</label><label><input type="radio" checked> radio</label><input type="range"><progress value="60" max="100"></progress><input type="text" placeholder="red caret"><textarea rows="2">resize: vertical only</textarea></form>\n<p>Coupon: <span class="code">LEARN2026</span> (one click selects it all)</p>' },
        { en: `**Scrolling**
- \`html { scroll-behavior: smooth; }\` makes in-page \`#links\` glide instead of jump.
- **Scroll snap** builds carousels with no JavaScript: the scrolling parent gets \`scroll-snap-type: x mandatory\` and each slide \`scroll-snap-align: start\` (or \`center\`).
- \`overscroll-behavior: contain\` stops a scrolling panel from scrolling the page behind it when it reaches the end.
- \`scrollbar-gutter: stable\` reserves room for the scrollbar so content doesn't jump when it appears.`,
          hi: `**Scrolling**
- \`html { scroll-behavior: smooth; }\` page ke andar ke \`#links\` ko jhatke ki jagah phisalte hue le jaata hai.
- **Scroll snap** bina JavaScript ke carousel banata hai: scroll hone wale parent ko \`scroll-snap-type: x mandatory\` aur har slide ko \`scroll-snap-align: start\` (ya \`center\`).
- \`overscroll-behavior: contain\` scroll panel ke end par pahunchne par peeche wale page ko scroll hone se rokta hai.
- \`scrollbar-gutter: stable\` scrollbar ke liye jagah rakhta hai taaki uske aane par content na uchhle.` },
        { code: c`.carousel {
  display: flex; gap: 12px; overflow-x: auto; padding: 6px;
  scroll-snap-type: x mandatory;
  overscroll-behavior-x: contain;
}
.slide {
  flex: 0 0 80%; height: 120px; border-radius: 16px; scroll-snap-align: center;
  display: grid; place-items: center; color: white; font: 700 22px system-ui;
}
.slide:nth-child(1) { background: #2E86DE; }
.slide:nth-child(2) { background: #8E2DE2; }
.slide:nth-child(3) { background: #FF5E62; }
.slide:nth-child(4) { background: #27AE60; }`, html: '<p style="font:13px system-ui">Swipe or scroll sideways: each slide snaps to the centre.</p>\n<div class="carousel"><div class="slide">1</div><div class="slide">2</div><div class="slide">3</div><div class="slide">4</div></div>' },
        {
          exercise: {
            task: { en: 'Make `.carousel` snap horizontally (`x mandatory`) and each `.slide` snap to its `start`.', hi: '`.carousel` ko horizontally snap karao (`x mandatory`) aur har `.slide` ko uske `start` par.' },
            html: '<div class="carousel" style="display:flex;overflow-x:auto;width:300px;gap:10px"><div class="slide" style="flex:0 0 240px;height:80px;background:#2E86DE"></div><div class="slide" style="flex:0 0 240px;height:80px;background:#FF5E62"></div></div>',
            starter: '.carousel {\n\n}\n.slide {\n\n}\n',
            test: "const c = getComputedStyle(document.querySelector('.carousel')); const s = getComputedStyle(document.querySelector('.slide')); return c.scrollSnapType === 'x mandatory' && s.scrollSnapAlign === 'start';",
            solution: '.carousel {\n  scroll-snap-type: x mandatory;\n}\n.slide {\n  scroll-snap-align: start;\n}',
          },
        },
      ],
    },
  ],
};

export const proCss = {
  title: { en: 'Professional CSS', hi: 'Professional CSS' },
  lessons: [
    {
      id: 'architecture',
      title: { en: 'Organising CSS: resets, naming (BEM), prefixes', hi: 'CSS ko organise karna: resets, naming (BEM), prefixes' },
      blocks: [
        { en: `**Start with a small reset.** Browsers add their own margins and sizes, and they differ a little. Most projects begin with something like the code below. \`box-sizing: border-box\` is the most important line: \`width\` then includes padding and border, so maths is predictable.

**Keep specificity low and flat.** Style with **classes**, avoid ids and long chains like \`#nav ul li a\`, and almost never use \`!important\`. Then any rule can be overridden by a later one.

**Name things consistently.** **BEM** (Block, Element, Modifier) is a popular convention:
- Block: \`.card\`
- Element (a part of it): \`.card__title\`, \`.card__button\`
- Modifier (a version): \`.card--featured\`, \`.card__button--disabled\`

Other approaches: **utility classes** (\`.mt-2\`, \`.text-center\`, the idea behind Tailwind) and **OOCSS** (separate structure from skin). Pick one and stick to it.`,
          hi: `**Chhote reset se shuru karo.** Browsers apne margins aur sizes jodte hain, aur thode alag hote hain. Zyaadatar projects neeche jaise code se shuru hote hain. \`box-sizing: border-box\` sabse zaroori line hai: tab \`width\` mein padding aur border shaamil hote hain, isliye hisaab seedha rehta hai.

**Specificity kam aur barabar rakho.** **Classes** se style karo, ids aur \`#nav ul li a\` jaisi lambi chains se bacho, aur \`!important\` lagbhag kabhi mat lagao. Tab baad ka koi bhi rule override kar sakta hai.

**Naam ek jaise rakho.** **BEM** (Block, Element, Modifier) popular tareeka hai:
- Block: \`.card\`
- Element (uska hissa): \`.card__title\`, \`.card__button\`
- Modifier (ek version): \`.card--featured\`, \`.card__button--disabled\`

Aur tareeke: **utility classes** (\`.mt-2\`, \`.text-center\`, Tailwind ka idea) aur **OOCSS** (structure aur skin alag). Ek chuno aur usi par tike raho.` },
        { code: c`/* A modern minimal reset */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; line-height: 1.5; -webkit-font-smoothing: antialiased; font-family: system-ui, sans-serif; }
img, svg, video { display: block; max-width: 100%; }
input, button, textarea, select { font: inherit; }
h1, h2, h3, p { margin: 0 0 .5em; overflow-wrap: break-word; }

/* A BEM component */
.card { padding: 16px; border-radius: 14px; background: white; box-shadow: 0 4px 14px rgb(0 0 0 / 10%); max-width: 260px; margin: 12px; }
.card__title { font-size: 1.1rem; }
.card__text { color: #555; }
.card__button { border: 0; padding: 8px 14px; border-radius: 8px; background: #3B6FB6; color: white; }
.card--featured { outline: 3px solid gold; }
.card__button--ghost { background: transparent; color: #3B6FB6; box-shadow: inset 0 0 0 2px currentColor; }`, html: '<div class="card"><h3 class="card__title">Python</h3><p class="card__text">36 lessons</p><button class="card__button">Start</button></div>\n<div class="card card--featured"><h3 class="card__title">DSA</h3><p class="card__text">Featured version</p><button class="card__button card__button--ghost">Preview</button></div>' },
        { en: `**Cascade layers** give whole groups of CSS a fixed priority, whatever their specificity: \`@layer reset, base, components, utilities;\` and then \`@layer components { … }\`. Later layers win.

**Vendor prefixes** like \`-webkit-\` and \`-moz-\` were how browsers shipped experimental features. You still meet a few (\`-webkit-background-clip: text\`, \`-webkit-line-clamp\`). Real projects add the rest automatically with a tool called **Autoprefixer**; check support on caniuse.com. Old Internet Explorer hacks belong to history.

**Image sprites** (many icons in one image, shown with \`background-position\`) were used to save downloads. Today SVG icons, inline or in a sprite sheet with \`<use>\`, are better: sharp at any size and colourable with \`currentColor\`.`,
          hi: `**Cascade layers** CSS ke poore group ko specificity se hatkar ek fixed priority dete hain: \`@layer reset, base, components, utilities;\` aur phir \`@layer components { … }\`. Baad wali layer jeetti hai.

**Vendor prefixes** jaise \`-webkit-\` aur \`-moz-\` se browsers experimental features dete the. Kuch abhi bhi milte hain (\`-webkit-background-clip: text\`, \`-webkit-line-clamp\`). Asli projects baaki ko **Autoprefixer** naam ke tool se apne aap jodte hain; support caniuse.com par dekho. Purane Internet Explorer ke hacks ab itihaas hain.

**Image sprites** (ek image mein kai icons, \`background-position\` se dikhaye) downloads bachane ke liye use hote the. Aaj SVG icons, inline ya \`<use>\` wali sprite sheet mein, behtar hain: har size par saaf aur \`currentColor\` se rang badal sakte hain.` },
        {
          exercise: {
            task: { en: 'Using the BEM classes, make `.card__title` bold (`font-weight: 700`) and give `.card--featured` a `3px solid gold` border.', hi: 'BEM classes use karke `.card__title` ko bold (`font-weight: 700`) karo aur `.card--featured` ko `3px solid gold` border do.' },
            html: '<div class="card card--featured"><span class="card__title">Featured course</span></div>',
            starter: '/* style the element and the modifier */\n',
            test: "const t = getComputedStyle(document.querySelector('.card__title')); const c = getComputedStyle(document.querySelector('.card')); return Number(t.fontWeight) >= 700 && c.borderTopWidth === '3px' && c.borderTopStyle === 'solid' && c.borderTopColor === 'rgb(255, 215, 0)';",
            solution: '.card__title {\n  font-weight: 700;\n}\n.card--featured {\n  border: 3px solid gold;\n}',
          },
        },
      ],
    },
    {
      id: 'performance-cssom',
      title: { en: 'Performance and controlling CSS from JavaScript', hi: 'Performance aur JavaScript se CSS control karna' },
      blocks: [
        { en: `To draw a page the browser works in steps: **style** (which rules apply) → **layout** (sizes and positions) → **paint** (pixels) → **composite** (stack the layers on the GPU). Changing a property redoes its step and everything after it:

| Change | Cost |
|---|---|
| \`transform\`, \`opacity\` | composite only: cheapest, smooth at 60fps |
| \`color\`, \`background\`, \`box-shadow\` | paint + composite |
| \`width\`, \`height\`, \`top\`, \`margin\`, \`font-size\` | layout + paint + composite: most expensive |

Tips:
- Animate \`transform\` instead of \`left\`/\`top\`, and \`opacity\` instead of \`visibility\` tricks.
- \`will-change: transform\` warns the browser about an upcoming animation. Use it sparingly; every layer costs memory.
- \`content-visibility: auto\` skips rendering of long sections that are off screen; \`contain: content\` isolates a widget.
- Load CSS with \`<link>\` (not chains of \`@import\`), keep it small, and use \`font-display: swap\` for web fonts.`,
          hi: `Page banane ke liye browser steps mein kaam karta hai: **style** (kaunse rules lagte hain) → **layout** (size aur position) → **paint** (pixels) → **composite** (GPU par layers jodna). Koi property badalne se uska step aur uske baad ke saare dobara hote hain:

| Badlaav | Kharcha |
|---|---|
| \`transform\`, \`opacity\` | sirf composite: sabse sasta, 60fps par smooth |
| \`color\`, \`background\`, \`box-shadow\` | paint + composite |
| \`width\`, \`height\`, \`top\`, \`margin\`, \`font-size\` | layout + paint + composite: sabse mehenga |

Tips:
- \`left\`/\`top\` ki jagah \`transform\` animate karo, aur \`visibility\` ke jugaad ki jagah \`opacity\`.
- \`will-change: transform\` browser ko aane wali animation ke baare mein bata deta hai. Kam use karo; har layer memory leti hai.
- \`content-visibility: auto\` screen se bahar ke lambe sections ka rendering chhod deta hai; \`contain: content\` ek widget ko alag kar deta hai.
- CSS \`<link>\` se load karo (\`@import\` ki chain se nahi), chhota rakho, aur web fonts ke liye \`font-display: swap\` lagao.` },
        { en: `The **CSS Object Model (CSSOM)** is CSS as JavaScript objects:

- \`el.style.color = "red"\` sets an **inline** style (and reads only inline styles).
- \`getComputedStyle(el).color\` reads the **final** value after the whole cascade.
- \`el.classList.add / remove / toggle("dark")\` is usually the best way: keep styles in CSS, switch classes from JS.
- \`document.styleSheets\` lists stylesheets; \`sheet.insertRule(".x { color: red }")\` adds a rule.
- \`CSS.supports("display", "grid")\` is \`@supports\` from JavaScript.`,
          hi: `**CSS Object Model (CSSOM)** CSS ko JavaScript objects ki tarah dikhata hai:

- \`el.style.color = "red"\` **inline** style set karta hai (aur sirf inline styles padhta hai).
- \`getComputedStyle(el).color\` poore cascade ke baad ki **aakhri** value padhta hai.
- \`el.classList.add / remove / toggle("dark")\` aam taur par sabse accha: styles CSS mein rakho, JS se classes badlo.
- \`document.styleSheets\` stylesheets ki list deta hai; \`sheet.insertRule(".x { color: red }")\` rule jodta hai.
- \`CSS.supports("display", "grid")\` JavaScript wala \`@supports\` hai.` },
        { lang: 'js', html: '<style id="theme">.box { padding: 10px; border-radius: 10px; background: #E8EEFA; transition: background .3s; } .box.dark { background: #1f2330; color: white; }</style>\n<div class="box">I am a box</div>\n<button>Toggle .dark</button>', code: c`const box = document.querySelector('.box');

console.log('inline style:', JSON.stringify(box.style.padding));      // "" (set in a stylesheet, not inline)
console.log('computed:', getComputedStyle(box).padding);               // 10px

box.style.borderLeft = '6px solid #7B4FE0';                            // inline style from JS
const sheet = document.getElementById('theme').sheet;
sheet.insertRule('.box { font-weight: 600 }', sheet.cssRules.length);   // add a rule
console.log('rules in sheet:', sheet.cssRules.length);

console.log('grid supported?', CSS.supports('display', 'grid'));
console.log('has() supported?', CSS.supports('selector(:has(a))'));

document.querySelector('button').addEventListener('click', () => {
  box.classList.toggle('dark');                                        // best: switch classes
  console.log('dark now?', box.classList.contains('dark'));
});` },
        {
          exercise: {
            task: { en: 'Using JavaScript, add the rule `.note { color: green; }` to the stylesheet with id `s` (use `insertRule`).', hi: 'JavaScript se id `s` wali stylesheet mein `.note { color: green; }` rule jodo (`insertRule` use karo).' },
            lang: 'js',
            html: '<style id="s"></style><p class="note">Turn me green</p>',
            starter: '// get the sheet, then insertRule\n',
            test: "return getComputedStyle(document.querySelector('.note')).color === 'rgb(0, 128, 0)' && document.getElementById('s').sheet.cssRules.length > 0;",
            solution: "const sheet = document.getElementById('s').sheet;\nsheet.insertRule('.note { color: green; }');",
          },
        },
      ],
    },
    {
      id: 'css-interview',
      title: { en: 'CSS interview questions, answered', hi: 'CSS interview questions, jawab ke saath' },
      blocks: [
        { en: `Short answers to the questions interviewers ask most. Each one links back to something you practised in this course.

| Question | Answer in one or two lines |
|---|---|
| What does "cascading" mean? | When rules conflict, the browser picks one by importance, then specificity, then source order. |
| Three ways to add CSS? | External \`<link>\`, internal \`<style>\`, inline \`style=""\`. External is best for real sites. |
| Class vs id? | A class can be reused on many elements; an id must be unique. Ids are far more specific, so prefer classes for styling. |
| Explain the box model. | Content + padding + border + margin. With \`box-sizing: border-box\`, \`width\` includes padding and border. |
| \`em\` vs \`rem\`? | \`em\` is relative to the element's (or parent's) font size and compounds when nested; \`rem\` is always relative to the root. |
| \`display: none\` vs \`visibility: hidden\`? | \`none\` removes the box and its space; \`hidden\` hides it but keeps the space. |
| \`inline\` vs \`inline-block\`? | Both sit in a line of text; only \`inline-block\` accepts width, height and vertical margins. |
| \`position: relative\` vs \`absolute\`? | Relative shifts from its normal place and keeps its space; absolute leaves the flow and is placed against the nearest positioned ancestor. |
| What is a pseudo-class vs a pseudo-element? | \`:hover\` selects a state; \`::before\` creates or targets a part of an element. |
| How do you centre a div? | \`display: grid; place-items: center\` on the parent, or Flexbox with \`justify-content\` and \`align-items: center\`. |
| Flexbox vs Grid? | Flexbox is one-dimensional (a row or a column); Grid is two-dimensional (rows and columns together). |
| \`auto-fill\` vs \`auto-fit\`? | Both create as many columns as fit; \`auto-fit\` collapses empty tracks so items stretch. |
| What is margin collapsing? | Adjacent vertical margins of blocks merge into the larger one. |
| Why doesn't my \`z-index\` work? | The element isn't positioned, or it is trapped in a parent's stacking context. |
| Transition vs animation? | A transition runs between two states when a value changes; an animation runs from \`@keyframes\`, can loop and has many steps. |
| Which properties are cheapest to animate? | \`transform\` and \`opacity\`: they skip layout and paint. |
| What is a media query? Mobile-first? | CSS applied only when conditions match (\`min-width\`, \`orientation\`…). Mobile-first writes phone styles first and adds \`min-width\` queries. |
| What are CSS variables? | Custom properties (\`--x\`) read with \`var(--x)\`; they cascade, inherit and can change at runtime. |
| How do you make a responsive image? | \`max-width: 100%; height: auto\`, plus \`object-fit\` for fixed boxes and \`srcset\` for different files. |
| What is \`!important\` and why avoid it? | It beats normal declarations regardless of specificity, which makes later overrides painful. |`,
          hi: `Interview mein sabse zyada pooche jaane wale sawaalon ke chhote jawab. Har ek is course mein practice ki gayi kisi cheez se juda hai.

| Sawaal | Ek-do line mein jawab |
|---|---|
| "Cascading" ka matlab? | Rules takraayein to browser importance, phir specificity, phir likhne ke order se ek chunta hai. |
| CSS jodne ke teen tareeke? | External \`<link>\`, internal \`<style>\`, inline \`style=""\`. Asli sites ke liye external best. |
| Class vs id? | Class kai elements par lag sakti hai; id unique honi chahiye. Ids bahut zyada specific hain, isliye styling ke liye classes chuno. |
| Box model samjhao. | Content + padding + border + margin. \`box-sizing: border-box\` se \`width\` mein padding aur border shaamil. |
| \`em\` vs \`rem\`? | \`em\` element (ya parent) ke font size par chalta hai aur nesting mein badhta jaata hai; \`rem\` hamesha root par. |
| \`display: none\` vs \`visibility: hidden\`? | \`none\` box aur jagah dono hata deta hai; \`hidden\` chhupata hai lekin jagah rakhta hai. |
| \`inline\` vs \`inline-block\`? | Dono text ki line mein rehte hain; sirf \`inline-block\` width, height aur upar-neeche ke margins maanta hai. |
| \`position: relative\` vs \`absolute\`? | Relative apni jagah se khisakta hai aur jagah rakhta hai; absolute flow se bahar hokar sabse paas ke positioned ancestor ke hisaab se rakha jaata hai. |
| Pseudo-class vs pseudo-element? | \`:hover\` ek state chunta hai; \`::before\` element ka ek hissa banata ya chunta hai. |
| Div ko centre kaise karein? | Parent par \`display: grid; place-items: center\`, ya Flexbox mein \`justify-content\` aur \`align-items: center\`. |
| Flexbox vs Grid? | Flexbox ek dimension (row ya column); Grid do dimension (rows aur columns saath). |
| \`auto-fill\` vs \`auto-fit\`? | Dono jitne fit hon utne columns banate hain; \`auto-fit\` khaali tracks hata deta hai taaki items fail jaayein. |
| Margin collapsing kya hai? | Blocks ke paas-paas ke vertical margins milkar bade wale jitne ho jaate hain. |
| Mera \`z-index\` kyun nahi chal raha? | Element positioned nahi hai, ya kisi parent ke stacking context mein phansa hai. |
| Transition vs animation? | Transition value badalne par do states ke beech chalta hai; animation \`@keyframes\` se chalti hai, loop kar sakti hai aur kai steps hote hain. |
| Animate karne ke liye sabse sasti properties? | \`transform\` aur \`opacity\`: ye layout aur paint chhod dete hain. |
| Media query kya hai? Mobile-first? | Sirf shart poori hone par lagne wali CSS (\`min-width\`, \`orientation\`…). Mobile-first pehle phone styles likhta hai, phir \`min-width\` queries jodta hai. |
| CSS variables kya hain? | Custom properties (\`--x\`) jo \`var(--x)\` se padhi jaati hain; cascade aur inherit hoti hain aur runtime par badal sakti hain. |
| Responsive image kaise? | \`max-width: 100%; height: auto\`, fixed box ke liye \`object-fit\`, aur alag files ke liye \`srcset\`. |
| \`!important\` kya hai, kyun bachein? | Specificity ki parwah kiye bina normal declarations ko harata hai, jisse baad ke overrides mushkil ho jaate hain. |` },
        { en: `**Final challenge.** Interviews often end with "build this". Combine what you know: a pill-shaped button with a gradient, a soft shadow, and a lift on hover.`,
          hi: `**Aakhri challenge.** Interview aksar "ye bana ke dikhao" se khatam hote hain. Jo seekha use jodo: gradient wala pill-shaped button, halki shadow, aur hover par upar uthna.` },
        {
          exercise: {
            task: { en: 'Style `.cta`: `border-radius: 999px`, a `linear-gradient` background, white text, a `box-shadow`, a `transform` transition, and `transform: translateY(-2px)` on `:hover`.', hi: '`.cta` ko style karo: `border-radius: 999px`, `linear-gradient` background, white text, `box-shadow`, `transform` ka transition, aur `:hover` par `transform: translateY(-2px)`.' },
            html: '<button class="cta" style="border:0;padding:12px 22px;font:600 16px system-ui">Start learning</button>',
            starter: '.cta {\n\n}\n.cta:hover {\n\n}\n',
            test: `const s = getComputedStyle(document.querySelector('.cta')); const css = ${styles}; return s.borderTopLeftRadius === '999px' && s.backgroundImage.includes('linear-gradient') && s.color === 'rgb(255, 255, 255)' && s.boxShadow !== 'none' && (s.transitionProperty.includes('transform') || s.transitionProperty === 'all') && /:hover\\s*{[^}]*translateY\\(-2px\\)/.test(css);`,
            solution: '.cta {\n  border-radius: 999px;\n  background: linear-gradient(90deg, #2E86DE, #8E2DE2);\n  color: white;\n  box-shadow: 0 8px 20px -8px #8E2DE2;\n  transition: transform .2s ease;\n}\n.cta:hover {\n  transform: translateY(-2px);\n}',
          },
        },
      ],
    },
  ],
};
