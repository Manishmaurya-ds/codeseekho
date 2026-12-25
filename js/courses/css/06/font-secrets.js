export default {
  id: 'font-secrets',
  title: { en: 'Switches inside of a font', hi: 'Font ke andar ke switch' },
  blocks: [
    { en: 'Modern fonts have switches with four letters. `font-feature-settings` turns single features on: `"liga"`, `"ss01"`, `"zero"`. `font-variation-settings` moves the sliders of a **variable** font: `"wght"` weight, `"wdth"` width, `"slnt"` slant, `"opsz"` optical size. First take the normal properties (`font-weight` …), these two are only for what is left.', hi: 'Naye font mein chaar akshar wale switch. `font-feature-settings` ek-ek feature chalu karta hai: `"liga"`, `"ss01"`, `"zero"`. `font-variation-settings` **variable** font ke slider hilata hai: `"wght"` motai, `"wdth"` chaudai, `"slnt"` jhukaav, `"opsz"` optical size. Pehle normal property lo (`font-weight` …), ye do sirf bachi hui baaton ke liye.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { font-variation-settings: "wght" 650; }
.two { font-variation-settings: "wght" 800, "slnt" -8; }
.three { font-feature-settings: "ss01"; }
.four { font-feature-settings: "tnum", "zero"; }
.five { font-kerning: none; }
.six { font-optical-sizing: none; }
.seven { text-rendering: optimizeLegibility; }
.eight { text-rendering: geometricPrecision; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .film-title { margin: 0; padding: 30px; font: 900 46px/1 system-ui; background: #160709; color: #ff5c5c; }
}
</style>
<main class="show">
<section>
  <code>font-variation-settings: "wght" 650</code>
  <h1 class="film-title one">Red Thread</h1>
</section>
<section>
  <code>font-variation-settings: "wght" 800, "slnt" -8</code>
  <h1 class="film-title two">Red Thread</h1>
</section>
<section>
  <code>font-feature-settings: "ss01"</code>
  <h1 class="film-title three">Red Thread</h1>
</section>
<section>
  <code>font-feature-settings: "tnum", "zero"</code>
  <h1 class="film-title four">Red Thread</h1>
</section>
<section>
  <code>font-kerning: none</code>
  <h1 class="film-title five">Red Thread</h1>
</section>
<section>
  <code>font-optical-sizing: none</code>
  <h1 class="film-title six">Red Thread</h1>
</section>
<section>
  <code>text-rendering: optimizeLegibility</code>
  <h1 class="film-title seven">Red Thread</h1>
</section>
<section>
  <code>text-rendering: geometricPrecision</code>
  <h1 class="film-title eight">Red Thread</h1>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`font-variation-settings: "wght" 650\` | the slider for the weight stands at 650 |
| \`font-variation-settings: "wght" 800, "slnt" -8\` | weight 800, and slanted by 8 to the right (\`"slnt" -8\`) |
| \`font-feature-settings: "ss01"\` | the first set of other letter shapes (\`"ss01"\`) is on |
| \`font-feature-settings: "tnum", "zero"\` | equally wide digits (\`"tnum"\`) and a crossed zero (\`"zero"\`) are on |
| \`font-kerning: none\` | the font may not push letters like A and V together |
| \`font-optical-sizing: none\` | big letters do not get finer lines than small ones |
| \`text-rendering: optimizeLegibility\` | the browser takes trouble for beautiful letters, even if it is slower |
| \`text-rendering: geometricPrecision\` | letters are drawn exactly, without rounding, when they are zoomed |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`font-variation-settings: "wght" 650\` | motai ka slider 650 par |
| \`font-variation-settings: "wght" 800, "slnt" -8\` | motai 800, aur right mein 8 jhuka (\`"slnt" -8\`) |
| \`font-feature-settings: "ss01"\` | doosre akshar-roop ka pehla set (\`"ss01"\`) chalu |
| \`font-feature-settings: "tnum", "zero"\` | barabar digit (\`"tnum"\`) aur kata zero (\`"zero"\`) chalu |
| \`font-kerning: none\` | font A aur V jaise akshar paas na laaye |
| \`font-optical-sizing: none\` | bade akshar ki lines chhote se baareek na hon |
| \`text-rendering: optimizeLegibility\` | browser sundar akshar ke liye mehnat kare, chahe dheere |
| \`text-rendering: geometricPrecision\` | zoom par akshar bilkul sahi, bina round ke |` },
    { quiz: [{ q: { en: 'What does `font-feature-settings: "tnum", "zero"` do?', hi: '`font-feature-settings: "tnum", "zero"` kya karta hai?' }, options: [{ en: 'Weight 800, and slanted by 8 to the right (`"slnt" -8`)', hi: 'Motai 800, aur right mein 8 jhuka (`"slnt" -8`)' }, { en: 'Equally wide digits (`"tnum"`) and a crossed zero (`"zero"`) are on', hi: 'Barabar digit (`"tnum"`) aur kata zero (`"zero"`) chalu' }, { en: 'Big letters do not get finer lines than small ones', hi: 'Bade akshar ki lines chhote se baareek na hon' }, { en: 'Letters are drawn exactly, without rounding, when they are zoomed', hi: 'Zoom par akshar bilkul sahi, bina round ke' }], answer: 1, why: { en: '`font-feature-settings: "tnum", "zero"`: equally wide digits (`"tnum"`) and a crossed zero (`"zero"`) are on.', hi: '`font-feature-settings: "tnum", "zero"`: barabar digit (`"tnum"`) aur kata zero (`"zero"`) chalu.' } }, { q: { en: 'Which line do you need for this: weight 800, and slanted by 8 to the right (`"slnt" -8`)?', hi: 'Iske liye kaunsi line: motai 800, aur right mein 8 jhuka (`"slnt" -8`)?' }, options: ['text-rendering: geometricPrecision', 'font-variation-settings: "wght" 800, "slnt" -8', 'font-feature-settings: "tnum", "zero"', 'font-optical-sizing: none'], answer: 1, why: { en: '`font-variation-settings: "wght" 800, "slnt" -8` is the one. Weight 800, and slanted by 8 to the right (`"slnt" -8`).', hi: '`font-variation-settings: "wght" 800, "slnt" -8` sahi hai. Motai 800, aur right mein 8 jhuka (`"slnt" -8`).' } }] },
    { exercise: { task: { en: '**The heading of the menu** (`.menu-title`): the slider for the weight stands at 650. You need `font-variation-settings`.', hi: '**Menu ki heading** (`.menu-title`): motai ka slider 650 par. Isme `font-variation-settings` lagega.' }, html: `<style data-cs>
@layer base {
  .menu-title { margin: 0; padding: 20px; font: 700 30px/1.2 system-ui; background: #fff1dc; color: #6b3500; border-radius: 12px; }
}
</style>
<h2 class="menu-title">Hot, cold, sweet</h2>`, starter: '', test: 'return sheet(".menu-title {\\n  font-variation-settings: \\"wght\\" 650;\\n}");', solution: `.menu-title {
  font-variation-settings: "wght" 650;
}` } },
    { exercise: { task: { en: '**The sale sign** (`.sale-title`): weight 800, and slanted by 8 to the right (`"slnt" -8`). You need `font-variation-settings`.', hi: '**Sale ka board** (`.sale-title`): motai 800, aur right mein 8 jhuka (`"slnt" -8`). Isme `font-variation-settings` lagega.' }, html: `<style data-cs>
@layer base {
  .sale-title { margin: 0; padding: 24px; font: 900 40px/1 system-ui; background: #ffd400; color: #1a1a1a; }
}
</style>
<h1 class="sale-title">Everything must dance</h1>`, starter: '', test: 'return sheet(".sale-title {\\n  font-variation-settings: \\"wght\\" 800, \\"slnt\\" -8;\\n}");', solution: `.sale-title {
  font-variation-settings: "wght" 800, "slnt" -8;
}` } },
    { exercise: { task: { en: '**The poem** (`.poem`): the first set of other letter shapes (`"ss01"`) is on. You need `font-feature-settings`.', hi: '**Kavita** (`.poem`): doosre akshar-roop ka pehla set (`"ss01"`) chalu. Isme `font-feature-settings` lagega.' }, html: `<style data-cs>
@layer base {
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
}
</style>
<p class="poem">The rain came late, the tea came early, and nobody minded either of them.</p>`, starter: '', test: 'return sheet(".poem {\\n  font-feature-settings: \\"ss01\\";\\n}");', solution: `.poem {
  font-feature-settings: "ss01";
}` } },
    { exercise: { task: { en: '**The notice at the lift** (`.notice`): equally wide digits (`"tnum"`) and a crossed zero (`"zero"`) are on. You need `font-feature-settings`.', hi: '**Lift ka notice** (`.notice`): barabar digit (`"tnum"`) aur kata zero (`"zero"`) chalu. Isme `font-feature-settings` lagega.' }, html: `<style data-cs>
@layer base {
  .notice { max-width: 320px; padding: 20px; background: #fff3d6; border-left: 6px solid #e09b00; color: #3d2c00; }
}
</style>
<p class="notice">This lift is tired. Please take the stairs until Friday, or ask it nicely.</p>`, starter: '', test: 'return sheet(".notice {\\n  font-feature-settings: \\"tnum\\", \\"zero\\";\\n}");', solution: `.notice {
  font-feature-settings: "tnum", "zero";
}` } },
    { exercise: { task: { en: '**The review** (`.review`): the font may not push letters like A and V together.', hi: '**Review** (`.review`): font A aur V jaise akshar paas na laaye.' }, html: `<style data-cs>
@layer base {
  .review { max-width: 320px; padding: 22px; background: #fdeef3; border-radius: 22px; color: #4d1229; }
}
</style>
<p class="review">Best dosa of my life. The queue was long, the talk in the queue was better.</p>`, starter: '', test: 'return sheet(".review {\\n  font-kerning: none;\\n}");', solution: `.review {
  font-kerning: none;
}`, hint: { en: 'You need `font-kerning`.', hi: 'Isme `font-kerning` lagega.' } } },
    { exercise: { task: { en: '**The letter** (`.letter`): big letters do not get finer lines than small ones.', hi: '**Chitthi** (`.letter`): bade akshar ki lines chhote se baareek na hon.' }, html: `<style data-cs>
@layer base {
  .letter { max-width: 340px; padding: 26px; background: #fffdf5; box-shadow: 0 6px 24px #0002; font: 18px/1.6 Georgia, serif; }
}
</style>
<p class="letter">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>`, starter: '', test: 'return sheet(".letter {\\n  font-optical-sizing: none;\\n}");', solution: `.letter {
  font-optical-sizing: none;
}`, hint: { en: 'You need `font-optical-sizing`.', hi: 'Isme `font-optical-sizing` lagega.' } } },
    { exercise: { task: { en: '**The recipe** (`.recipe`): the browser takes trouble for beautiful letters, even if it is slower.', hi: '**Recipe** (`.recipe`): browser sundar akshar ke liye mehnat kare, chahe dheere.' }, html: `<style data-cs>
@layer base {
  .recipe { max-width: 320px; padding: 20px; background: #e8f6ee; border-radius: 14px; color: #123d28; }
}
</style>
<p class="recipe">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>`, starter: '', test: 'return sheet(".recipe {\\n  text-rendering: optimizeLegibility;\\n}");', solution: `.recipe {
  text-rendering: optimizeLegibility;
}`, hint: { en: 'You need `text-rendering`.', hi: 'Isme `text-rendering` lagega.' } } },
    { exercise: { task: { en: '**The diary page** (`.diary`): letters are drawn exactly, without rounding, when they are zoomed.', hi: '**Diary ka page** (`.diary`): zoom par akshar bilkul sahi, bina round ke.' }, html: `<style data-cs>
@layer base {
  .diary { max-width: 320px; padding: 22px; background: #f3effc; border-radius: 4px 28px 4px 28px; color: #2d1c5a; }
}
</style>
<p class="diary">Monday. The cat sat on the keyboard and wrote a better line than I did.</p>`, starter: '', test: 'return sheet(".diary {\\n  text-rendering: geometricPrecision;\\n}");', solution: `.diary {
  text-rendering: geometricPrecision;
}`, hint: { en: 'You need `text-rendering`.', hi: 'Isme `text-rendering` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The news** (`.news`): the browser takes trouble for beautiful letters, even if it is slower.', hi: '**Khaali jagah bharo.** **Khabar** (`.news`): browser sundar akshar ke liye mehnat kare, chahe dheere.' }, html: `<style data-cs>
@layer base {
  .news { max-width: 340px; padding: 18px 0; border-top: 4px solid #101828; border-bottom: 1px solid #101828; }
}
</style>
<p class="news">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>`, starter: `.news {
  ___: optimizeLegibility;
}`, test: 'return sheet(".news {\\n  text-rendering: optimizeLegibility;\\n}");', solution: `.news {
  text-rendering: optimizeLegibility;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The story** (`.story`): equally wide digits (`"tnum"`) and a crossed zero (`"zero"`) are on.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Kahani** (`.story`): barabar digit (`"tnum"`) aur kata zero (`"zero"`) chalu.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; padding: 24px; background: #12202e; color: #e9f1f8; border-radius: 18px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window.</p>`, starter: `story {
  font-feature-settings: "tnum", "zero";
}`, test: 'return sheet(".story {\\n  font-feature-settings: \\"tnum\\", \\"zero\\";\\n}");', solution: `.story {
  font-feature-settings: "tnum", "zero";
}` } },
    { exercise: { task: { en: `**Two at once.**

- The sign at the pool (\`.sign\`): letters are drawn exactly, without rounding, when they are zoomed
- The label on the jar (\`.label\`): big letters do not get finer lines than small ones`, hi: `**Do ek saath.**

- Pool ka board (\`.sign\`): zoom par akshar bilkul sahi, bina round ke
- Jar ka label (\`.label\`): bade akshar ki lines chhote se baareek na hon` }, html: `<style data-cs>
@layer base {
  .sign { max-width: 300px; padding: 22px; background: #0e7fa8; color: white; border-radius: 12px; }
  .label { max-width: 280px; padding: 18px; background: #ffe5d0; border: 2px solid #c4541a; color: #5a2205; }
}
</style>
<p class="sign">Shower first. Jump second. Shout as much as you like.</p>
<p class="label">Orange with pepper. Open slowly, eat quickly, keep the glass.</p>`, starter: '', test: 'return sheet(".sign {\\n  text-rendering: geometricPrecision;\\n}\\n.label {\\n  font-optical-sizing: none;\\n}");', solution: `.sign {
  text-rendering: geometricPrecision;
}
.label {
  font-optical-sizing: none;
}` } },
    { exercise: { task: { en: 'On a Mac, white letters look too fat. The well-known line against it: `-webkit-font-smoothing: antialiased` for `.soft`, and for Firefox `-moz-osx-font-smoothing: grayscale`.', hi: 'Mac par safed akshar bahut mote lagte hain. Iske khilaf mashhoor line: `.soft` par `-webkit-font-smoothing: antialiased`, Firefox ke liye `-moz-osx-font-smoothing: grayscale`.' }, html: `<style data-cs>
@layer base {
  .soft { background: black; color: white; padding: 14px; }
}
</style>
<p class="soft">White letters on black look too fat.</p>
<p class="serbian" lang="sr">б г д п т</p>
<h1 class="paint">Colour font</h1>`, starter: '', test: 'return sheet(".soft {\\n  -webkit-font-smoothing: antialiased;\\n  -moz-osx-font-smoothing: grayscale;\\n}");', solution: `.soft {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}` } },
    { exercise: { task: { en: 'Serbian letters have their own shapes. Ask the font for them: `font-language-override: "SRB"` for `.serbian`.', hi: 'Serbian akshar ke apne roop hote hain. Font se maango: `.serbian` par `font-language-override: "SRB"`.' }, html: `<style data-cs>
@layer base {
  .soft { background: black; color: white; padding: 14px; }
}
</style>
<p class="soft">White letters on black look too fat.</p>
<p class="serbian" lang="sr">б г д п т</p>
<h1 class="paint">Colour font</h1>`, starter: '', test: 'return sheet(".serbian {\\n  font-language-override: \\"SRB\\";\\n}");', solution: `.serbian {
  font-language-override: "SRB";
}` } },
    { exercise: { task: { en: 'A colour font has palettes. Make your own one: `@font-palette-values --sunset` with `font-family: "Paint"`, `base-palette: 1` and `override-colors: 0 orange, 1 crimson`. `.paint` uses it: `font-palette: --sunset`.', hi: 'Colour font mein palette hote hain. Apna banao: `@font-palette-values --sunset`, `font-family: "Paint"`, `base-palette: 1`, `override-colors: 0 orange, 1 crimson`. `.paint` use kare: `font-palette: --sunset`.' }, html: `<style data-cs>
@layer base {
  .soft { background: black; color: white; padding: 14px; }
}
</style>
<p class="soft">White letters on black look too fat.</p>
<p class="serbian" lang="sr">б г д п т</p>
<h1 class="paint">Colour font</h1>`, starter: '', test: 'return sheet("@font-palette-values --sunset {\\n  font-family: \\"Paint\\";\\n  base-palette: 1;\\n  override-colors: 0 orange, 1 crimson;\\n}\\n.paint {\\n  font-palette: --sunset;\\n}");', solution: `@font-palette-values --sunset {
  font-family: "Paint";
  base-palette: 1;
  override-colors: 0 orange, 1 crimson;
}
.paint {
  font-palette: --sunset;
}` } },
    { exercise: { task: { en: 'The ready-made palette for dark pages: `font-palette: dark`.', hi: 'Dark page ke liye taiyaar palette: `font-palette: dark`.' }, html: `<style data-cs>
@layer base {
  .soft { background: black; color: white; padding: 14px; }
}
</style>
<p class="soft">White letters on black look too fat.</p>
<p class="serbian" lang="sr">б г д п т</p>
<h1 class="paint">Colour font</h1>`, starter: '', test: 'return sheet(".paint {\\n  font-palette: dark;\\n}");', solution: `.paint {
  font-palette: dark;
}` } },
  ],
};
