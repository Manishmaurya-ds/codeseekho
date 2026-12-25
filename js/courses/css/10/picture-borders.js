export default {
  id: 'picture-borders',
  title: { en: 'A picture as the border', hi: 'Picture ka border' },
  blocks: [
    { en: '`border-image` cuts a picture into nine pieces: four corners stay, four sides are stretched or repeated, the middle is left out. It also works with a gradient: the short way to a colourful edge.', hi: '`border-image` picture ko nau tukdon mein kaat-ta hai: chaar kone waise hi, chaar side khinchti ya dohraati hain, beech chhoda jaata hai. Gradient se bhi chalta hai: rangeen kinare ka chhota raasta.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one {
  border: 8px solid;
  border-image: linear-gradient(90deg, crimson, gold) 1;
}
.two {
  border: 10px solid;
  border-image: repeating-linear-gradient(45deg, red 0 10px, white 10px 20px, navy 20px 30px, white 30px 40px) 10;
}
.three {
  border-bottom: 6px solid;
  border-image: linear-gradient(to right, teal, transparent) 1;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; padding: 48px 22px; }
}
</style>
<main class="show">
<section>
  <code>border: 8px solid; border-image: linear-gradient(90deg, crimson, gold) 1</code>
  <div class="tile one">Rain at four</div>
</section>
<section>
  <code>border: 10px solid; border-image: repeating-linear-gradient(45deg, red 0 10px, white 10px 20px, navy 20px 30px, white 30px 40px) 10</code>
  <div class="tile two">Rain at four</div>
</section>
<section>
  <code>border-bottom: 6px solid; border-image: linear-gradient(to right, teal, transparent) 1</code>
  <div class="tile three">Rain at four</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`border: 8px solid; border-image: linear-gradient(90deg, crimson, gold) 1\` | the edge of 8 pixels runs from \`crimson\` to \`gold\` (90deg) |
| \`border: 10px solid; border-image: repeating-linear-gradient(45deg, red 0 10px, white 10px 20px, navy 20px 30px, white 30px 40px) 10\` | an air mail edge: \`red\`, \`white\`, \`navy\`, \`white\` stripes of 10 pixels at 45 degrees, slice 10 |
| \`border-bottom: 6px solid; border-image: linear-gradient(to right, teal, transparent) 1\` | below a line of 6 pixels that fades from \`teal\` to nothing (\`to right\`) |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`border: 8px solid; border-image: linear-gradient(90deg, crimson, gold) 1\` | 8 pixel ka kinara \`crimson\` se \`gold\` (90deg) |
| \`border: 10px solid; border-image: repeating-linear-gradient(45deg, red 0 10px, white 10px 20px, navy 20px 30px, white 30px 40px) 10\` | hawai daak ka kinara: 45 degree par 10 pixel ki \`red\`, \`white\`, \`navy\`, \`white\` dhaariyan, slice 10 |
| \`border-bottom: 6px solid; border-image: linear-gradient(to right, teal, transparent) 1\` | neeche 6 pixel ki line jo \`teal\` se gayab hoti hai (\`to right\`) |` },
    { quiz: [{ q: { en: 'What does `border: 8px solid; border-image: linear-gradient(90deg, crimson, gold) 1` do?', hi: '`border: 8px solid; border-image: linear-gradient(90deg, crimson, gold) 1` kya karta hai?' }, options: [{ en: 'The edge of 8 pixels runs from `crimson` to `gold` (90deg)', hi: '8 pixel ka kinara `crimson` se `gold` (90deg)' }, { en: 'An air mail edge: `red`, `white`, `navy`, `white` stripes of 10 pixels at 45 degrees, slice 10', hi: 'Hawai daak ka kinara: 45 degree par 10 pixel ki `red`, `white`, `navy`, `white` dhaariyan, slice 10' }, { en: 'Below a line of 6 pixels that fades from `teal` to nothing (`to right`)', hi: 'Neeche 6 pixel ki line jo `teal` se gayab hoti hai (`to right`)' }], answer: 0, why: { en: '`border: 8px solid; border-image: linear-gradient(90deg, crimson, gold) 1`: the edge of 8 pixels runs from `crimson` to `gold` (90deg).', hi: '`border: 8px solid; border-image: linear-gradient(90deg, crimson, gold) 1`: 8 pixel ka kinara `crimson` se `gold` (90deg).' } }, { q: { en: 'Which line do you need for this: below a line of 6 pixels that fades from `teal` to nothing (`to right`)?', hi: 'Iske liye kaunsi line: neeche 6 pixel ki line jo `teal` se gayab hoti hai (`to right`)?' }, options: ['border-bottom: 6px solid; border-image: linear-gradient(to right, teal, transparent) 1', 'border: 8px solid; border-image: linear-gradient(90deg, crimson, gold) 1', 'border: 10px solid; border-image: repeating-linear-gradient(45deg, red 0 10px, white 10px 20px, navy 20px 30px, white 30px 40px) 10'], answer: 0, why: { en: '`border-bottom: 6px solid; border-image: linear-gradient(to right, teal, transparent) 1` is the one. Below a line of 6 pixels that fades from `teal` to nothing (`to right`).', hi: '`border-bottom: 6px solid; border-image: linear-gradient(to right, teal, transparent) 1` sahi hai. Neeche 6 pixel ki line jo `teal` se gayab hoti hai (`to right`).' } }] },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the edge of 8 pixels runs from `crimson` to `gold` (90deg). You need `border`, `border-image`.', hi: '**Dak ticket** (`.stamp`): 8 pixel ka kinara `crimson` se `gold` (90deg). Isme `border`, `border-image` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  border: 8px solid;\\n  border-image: linear-gradient(90deg, crimson, gold) 1;\\n}");', solution: `.stamp {
  border: 8px solid;
  border-image: linear-gradient(90deg, crimson, gold) 1;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): an air mail edge: `red`, `white`, `navy`, `white` stripes of 10 pixels at 45 degrees, slice 10. You need `border`, `border-image`.', hi: '**Badge** (`.badge`): hawai daak ka kinara: 45 degree par 10 pixel ki `red`, `white`, `navy`, `white` dhaariyan, slice 10. Isme `border`, `border-image` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  border: 10px solid;\\n  border-image: repeating-linear-gradient(45deg, red 0 10px, white 10px 20px, navy 20px 30px, white 30px 40px) 10;\\n}");', solution: `.badge {
  border: 10px solid;
  border-image: repeating-linear-gradient(45deg, red 0 10px, white 10px 20px, navy 20px 30px, white 30px 40px) 10;
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): below a line of 6 pixels that fades from `teal` to nothing (`to right`).', hi: '**Daraaz** (`.drawer`): neeche 6 pixel ki line jo `teal` se gayab hoti hai (`to right`).' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  border-bottom: 6px solid;\\n  border-image: linear-gradient(to right, teal, transparent) 1;\\n}");', solution: `.drawer {
  border-bottom: 6px solid;
  border-image: linear-gradient(to right, teal, transparent) 1;
}`, hint: { en: 'You need `border-bottom`, `border-image`.', hi: 'Isme `border-bottom`, `border-image` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The postcard** (`.postcard`): the edge of 8 pixels runs from `crimson` to `gold` (90deg).', hi: '**Khaali jagah bharo.** **Postcard** (`.postcard`): 8 pixel ka kinara `crimson` se `gold` (90deg).' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: `.postcard {
  border: 8px solid;
  ___: linear-gradient(90deg, crimson, gold) 1;
}`, test: 'return sheet(".postcard {\\n  border: 8px solid;\\n  border-image: linear-gradient(90deg, crimson, gold) 1;\\n}");', solution: `.postcard {
  border: 8px solid;
  border-image: linear-gradient(90deg, crimson, gold) 1;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The tray** (`.tray`): an air mail edge: `red`, `white`, `navy`, `white` stripes of 10 pixels at 45 degrees, slice 10.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Tray** (`.tray`): hawai daak ka kinara: 45 degree par 10 pixel ki `red`, `white`, `navy`, `white` dhaariyan, slice 10.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tray">Tea for two</div>`, starter: `.tray {
  border: 10px solid;
  border-image: "repeating-linear-gradient(45deg, red 0 10px, white 10px 20px, navy 20px 30px, white 30px 40px) 10";
}`, test: 'return sheet(".tray {\\n  border: 10px solid;\\n  border-image: repeating-linear-gradient(45deg, red 0 10px, white 10px 20px, navy 20px 30px, white 30px 40px) 10;\\n}");', solution: `.tray {
  border: 10px solid;
  border-image: repeating-linear-gradient(45deg, red 0 10px, white 10px 20px, navy 20px 30px, white 30px 40px) 10;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The window (\`.window\`): an air mail edge: \`red\`, \`white\`, \`navy\`, \`white\` stripes of 10 pixels at 45 degrees, slice 10
- The crate (\`.crate\`): the edge of 8 pixels runs from \`crimson\` to \`gold\` (90deg)`, hi: `**Do ek saath.**

- Khidki (\`.window\`): hawai daak ka kinara: 45 degree par 10 pixel ki \`red\`, \`white\`, \`navy\`, \`white\` dhaariyan, slice 10
- Peti (\`.crate\`): 8 pixel ka kinara \`crimson\` se \`gold\` (90deg)` }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; padding: 40px 22px; }
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="window">Moon, almost full</div>
<div class="crate">Forty mangoes</div>`, starter: '', test: 'return sheet(".window {\\n  border: 10px solid;\\n  border-image: repeating-linear-gradient(45deg, red 0 10px, white 10px 20px, navy 20px 30px, white 30px 40px) 10;\\n}\\n.crate {\\n  border: 8px solid;\\n  border-image: linear-gradient(90deg, crimson, gold) 1;\\n}");', solution: `.window {
  border: 10px solid;
  border-image: repeating-linear-gradient(45deg, red 0 10px, white 10px 20px, navy 20px 30px, white 30px 40px) 10;
}
.crate {
  border: 8px solid;
  border-image: linear-gradient(90deg, crimson, gold) 1;
}` } },
    { exercise: { task: { en: 'All parts one by one: border `20px solid`, `border-image-source: url(pics/pattern.svg)`, `border-image-slice: 10`, `border-image-width: 20px`, `border-image-repeat: round`, `border-image-outset: 4px`.', hi: 'Saare hisse ek-ek: border `20px solid`, `border-image-source: url(pics/pattern.svg)`, `border-image-slice: 10`, `border-image-width: 20px`, `border-image-repeat: round`, `border-image-outset: 4px`.' }, html: `<style data-cs>
@layer base {
  .frame { width: 220px; padding: 20px; }
}
</style>
<div class="frame">Nine pieces</div>`, starter: '', test: 'return sheet(".frame {\\n  border: 20px solid;\\n  border-image-source: url(pics/pattern.svg);\\n  border-image-slice: 10;\\n  border-image-width: 20px;\\n  border-image-repeat: round;\\n  border-image-outset: 4px;\\n}");', solution: `.frame {
  border: 20px solid;
  border-image-source: url(pics/pattern.svg);
  border-image-slice: 10;
  border-image-width: 20px;
  border-image-repeat: round;
  border-image-outset: 4px;
}` } },
    { exercise: { task: { en: 'The same nine pieces as a **mask** for the edge (Safari only so far): `mask-border: url(pics/pattern.svg) 10 / 20px round`, before it the old name `-webkit-mask-box-image: url(pics/pattern.svg) 10 / 20px round`.', hi: 'Wahi nau tukde kinare ke **mask** mein (abhi sirf Safari): `mask-border: url(pics/pattern.svg) 10 / 20px round`, pehle purana naam `-webkit-mask-box-image: url(pics/pattern.svg) 10 / 20px round`.' }, html: `<style data-cs>
@layer base {
  .frame { width: 220px; padding: 20px; }
}
</style>
<div class="frame">Nine pieces</div>`, starter: '', test: 'return sheet(".frame {\\n  -webkit-mask-box-image: url(pics/pattern.svg) 10 / 20px round;\\n  mask-border: url(pics/pattern.svg) 10 / 20px round;\\n}");', solution: `.frame {
  -webkit-mask-box-image: url(pics/pattern.svg) 10 / 20px round;
  mask-border: url(pics/pattern.svg) 10 / 20px round;
}` } },
    { exercise: { task: { en: '`mask-border` in single lines: `-source: url(pics/pattern.svg)`, `-slice: 10`, `-width: 20px`, `-outset: 2px`, `-repeat: round`, `-mode: alpha`.', hi: '`mask-border` alag-alag: `-source: url(pics/pattern.svg)`, `-slice: 10`, `-width: 20px`, `-outset: 2px`, `-repeat: round`, `-mode: alpha`.' }, html: `<style data-cs>
@layer base {
  .frame { width: 220px; padding: 20px; }
}
</style>
<div class="frame">Nine pieces</div>`, starter: '', test: 'return sheet(".frame {\\n  mask-border-source: url(pics/pattern.svg);\\n  mask-border-slice: 10;\\n  mask-border-width: 20px;\\n  mask-border-outset: 2px;\\n  mask-border-repeat: round;\\n  mask-border-mode: alpha;\\n}");', solution: `.frame {
  mask-border-source: url(pics/pattern.svg);
  mask-border-slice: 10;
  mask-border-width: 20px;
  mask-border-outset: 2px;
  mask-border-repeat: round;
  mask-border-mode: alpha;
}` } },
  ],
};
