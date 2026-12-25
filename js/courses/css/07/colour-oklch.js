export default {
  id: 'colour-oklch',
  title: { en: 'The modern way: oklch and lab', hi: 'Naya tareeka: oklch aur lab' },
  blocks: [
    { en: `\`hsl\` has a weakness: a yellow and a blue with the same lightness look completely different to the eye. \`oklch(lightness chroma hue)\` is made for human eyes: equal lightness **looks** equally light. That makes it the best choice for palettes.

1. **Lightness** 0 to 1 (or percent)
2. **Chroma**: how colourful, 0 is grey, about 0.37 is the most
3. **Hue** in degrees: about 30 red, 90 yellow, 145 green, 260 blue

\`oklab\` is the same with two axes instead of the wheel. \`lch\` and \`lab\` are the older versions.`, hi: `\`hsl\` ki kamzori: same lightness ka peela aur neela aankh ko bilkul alag lagta hai. \`oklch(lightness chroma hue)\` insaani aankh ke liye bana: barabar lightness barabar **dikhti** hai. Isliye palette ke liye sabse achha.

1. **Lightness** 0 se 1 (ya percent)
2. **Chroma**: kitna rangeen, 0 grey, lagbhag 0.37 sabse zyada
3. **Hue** degree mein: lagbhag 30 laal, 90 peela, 145 hara, 260 neela

\`oklab\` wahi, pahiye ki jagah do axis. \`lch\` aur \`lab\` purane roop.` },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { background: oklch(0.7 0.15 30); }
.two { background: oklch(0.7 0.15 260); }
.three { background: oklch(95% 0.03 90); }
.four { background: oklab(0.6 -0.1 0.1); }
.five { background: lch(50% 70 300); }
.six { background: lab(70% 40 60); }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; padding: 40px 22px; }
}
</style>
<main class="show">
<section>
  <code>background: oklch(0.7 0.15 30)</code>
  <div class="ticket one">Seat 14, by the window</div>
</section>
<section>
  <code>background: oklch(0.7 0.15 260)</code>
  <div class="ticket two">Seat 14, by the window</div>
</section>
<section>
  <code>background: oklch(95% 0.03 90)</code>
  <div class="ticket three">Seat 14, by the window</div>
</section>
<section>
  <code>background: oklab(0.6 -0.1 0.1)</code>
  <div class="ticket four">Seat 14, by the window</div>
</section>
<section>
  <code>background: lch(50% 70 300)</code>
  <div class="ticket five">Seat 14, by the window</div>
</section>
<section>
  <code>background: lab(70% 40 60)</code>
  <div class="ticket six">Seat 14, by the window</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`background: oklch(0.7 0.15 30)\` | the ground is a warm red: lightness 0.7, chroma 0.15, hue 30 |
| \`background: oklch(0.7 0.15 260)\` | the ground is a blue that looks just as light: 0.7, 0.15, hue 260 |
| \`background: oklch(95% 0.03 90)\` | the ground is a very light, quiet yellow: 95%, 0.03, 90 |
| \`background: oklab(0.6 -0.1 0.1)\` | the ground is given by two axes: lightness 0.6, −0.1 towards green, 0.1 towards yellow |
| \`background: lch(50% 70 300)\` | the ground is a violet in the older system: 50%, 70, 300 |
| \`background: lab(70% 40 60)\` | the ground is an orange with two axes: 70%, 40 to red, 60 to yellow |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`background: oklch(0.7 0.15 30)\` | zameen garam laal: lightness 0.7, chroma 0.15, hue 30 |
| \`background: oklch(0.7 0.15 260)\` | zameen neeli, utni hi halki dikhne wali: 0.7, 0.15, hue 260 |
| \`background: oklch(95% 0.03 90)\` | zameen bahut halki, shaant peeli: 95%, 0.03, 90 |
| \`background: oklab(0.6 -0.1 0.1)\` | zameen do axis se: lightness 0.6, −0.1 hare ki taraf, 0.1 peele ki taraf |
| \`background: lch(50% 70 300)\` | zameen baingani, purane system mein: 50%, 70, 300 |
| \`background: lab(70% 40 60)\` | zameen orange, do axis: 70%, 40 laal ki taraf, 60 peele ki taraf |` },
    { quiz: [{ q: { en: 'What does `background: oklab(0.6 -0.1 0.1)` do?', hi: '`background: oklab(0.6 -0.1 0.1)` kya karta hai?' }, options: [{ en: 'The ground is an orange with two axes: 70%, 40 to red, 60 to yellow', hi: 'Zameen orange, do axis: 70%, 40 laal ki taraf, 60 peele ki taraf' }, { en: 'The ground is a blue that looks just as light: 0.7, 0.15, hue 260', hi: 'Zameen neeli, utni hi halki dikhne wali: 0.7, 0.15, hue 260' }, { en: 'The ground is a warm red: lightness 0.7, chroma 0.15, hue 30', hi: 'Zameen garam laal: lightness 0.7, chroma 0.15, hue 30' }, { en: 'The ground is given by two axes: lightness 0.6, −0.1 towards green, 0.1 towards yellow', hi: 'Zameen do axis se: lightness 0.6, −0.1 hare ki taraf, 0.1 peele ki taraf' }], answer: 3, why: { en: '`background: oklab(0.6 -0.1 0.1)`: the ground is given by two axes: lightness 0.6, −0.1 towards green, 0.1 towards yellow.', hi: '`background: oklab(0.6 -0.1 0.1)`: zameen do axis se: lightness 0.6, −0.1 hare ki taraf, 0.1 peele ki taraf.' } }, { q: { en: 'Which line do you need for this: the ground is a violet in the older system: 50%, 70, 300?', hi: 'Iske liye kaunsi line: zameen baingani, purane system mein: 50%, 70, 300?' }, options: ['background: oklch(0.7 0.15 30)', 'background: oklch(95% 0.03 90)', 'background: oklch(0.7 0.15 260)', 'background: lch(50% 70 300)'], answer: 3, why: { en: '`background: lch(50% 70 300)` is the one. The ground is a violet in the older system: 50%, 70, 300.', hi: '`background: lch(50% 70 300)` sahi hai. Zameen baingani, purane system mein: 50%, 70, 300.' } }] },
    { exercise: { task: { en: '**The blue tile** (`.tile`): the ground is a warm red: lightness 0.7, chroma 0.15, hue 30. You need `background`.', hi: '**Neeli tile** (`.tile`): zameen garam laal: lightness 0.7, chroma 0.15, hue 30. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  background: oklch(0.7 0.15 30);\\n}");', solution: `.tile {
  background: oklch(0.7 0.15 30);
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the ground is a blue that looks just as light: 0.7, 0.15, hue 260. You need `background`.', hi: '**Dak ticket** (`.stamp`): zameen neeli, utni hi halki dikhne wali: 0.7, 0.15, hue 260. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  background: oklch(0.7 0.15 260);\\n}");', solution: `.stamp {
  background: oklch(0.7 0.15 260);
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): the ground is a very light, quiet yellow: 95%, 0.03, 90. You need `background`.', hi: '**Badge** (`.badge`): zameen bahut halki, shaant peeli: 95%, 0.03, 90. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  background: oklch(95% 0.03 90);\\n}");', solution: `.badge {
  background: oklch(95% 0.03 90);
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): the ground is given by two axes: lightness 0.6, −0.1 towards green, 0.1 towards yellow.', hi: '**Daraaz** (`.drawer`): zameen do axis se: lightness 0.6, −0.1 hare ki taraf, 0.1 peele ki taraf.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  background: oklab(0.6 -0.1 0.1);\\n}");', solution: `.drawer {
  background: oklab(0.6 -0.1 0.1);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): the ground is a violet in the older system: 50%, 70, 300.', hi: '**Postcard** (`.postcard`): zameen baingani, purane system mein: 50%, 70, 300.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  background: lch(50% 70 300);\\n}");', solution: `.postcard {
  background: lch(50% 70 300);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): the ground is an orange with two axes: 70%, 40 to red, 60 to yellow.', hi: '**Tray** (`.tray`): zameen orange, do axis: 70%, 40 laal ki taraf, 60 peele ki taraf.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  background: lab(70% 40 60);\\n}");', solution: `.tray {
  background: lab(70% 40 60);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The window** (`.window`): the ground is an orange with two axes: 70%, 40 to red, 60 to yellow.', hi: '**Khaali jagah bharo.** **Khidki** (`.window`): zameen orange, do axis: 70%, 40 laal ki taraf, 60 peele ki taraf.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: `.window {
  ___: lab(70% 40 60);
}`, test: 'return sheet(".window {\\n  background: lab(70% 40 60);\\n}");', solution: `.window {
  background: lab(70% 40 60);
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The crate** (`.crate`): the ground is a warm red: lightness 0.7, chroma 0.15, hue 30.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Peti** (`.crate`): zameen garam laal: lightness 0.7, chroma 0.15, hue 30.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: `crate {
  background: oklch(0.7 0.15 30);
}`, test: 'return sheet(".crate {\\n  background: oklch(0.7 0.15 30);\\n}");', solution: `.crate {
  background: oklch(0.7 0.15 30);
}` } },
    { exercise: { task: { en: `**Two at once.**

- The poster (\`.poster\`): the ground is a very light, quiet yellow: 95%, 0.03, 90
- The lunch box (\`.lunchbox\`): the ground is a warm red: lightness 0.7, chroma 0.15, hue 30`, hi: `**Do ek saath.**

- Poster (\`.poster\`): zameen bahut halki, shaant peeli: 95%, 0.03, 90
- Tiffin (\`.lunchbox\`): zameen garam laal: lightness 0.7, chroma 0.15, hue 30` }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; padding: 40px 22px; }
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="poster">Swap your old books</div>
<div class="lunchbox">Lemon rice</div>`, starter: '', test: 'return sheet(".poster {\\n  background: oklch(95% 0.03 90);\\n}\\n.lunchbox {\\n  background: oklch(0.7 0.15 30);\\n}");', solution: `.poster {
  background: oklch(95% 0.03 90);
}
.lunchbox {
  background: oklch(0.7 0.15 30);
}` } },
    { en: 'Modern screens can show more colours than `rgb` can name. `color(display-p3 1 0.2 0.1)` reaches them. On older screens the browser takes the nearest colour.', hi: 'Naye screen `rgb` se zyada rang dikhate hain. `color(display-p3 1 0.2 0.1)` wahan pahunchta hai. Purani screen par browser sabse paas ka rang leta hai.' },
    { exercise: { task: { en: '`.gift`: background `color(display-p3 1 0.2 0.1)`, and before it a line with the spare colour `#ff3b1f` for old browsers.', hi: '`.gift`: background `color(display-p3 1 0.2 0.1)`, aur usse pehle purane browser ke liye extra rang `#ff3b1f`.' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".gift {\\n  background: #ff3b1f;\\n  background: color(display-p3 1 0.2 0.1);\\n}") && ck(["loose",["src:/#ff3b1f[\\\\s\\\\S]*display-p3/i","First #ff3b1f, then display-p3","Pehle #ff3b1f, phir display-p3"]]);', solution: `.gift {
  background: #ff3b1f;
  background: color(display-p3 1 0.2 0.1);
}` } },
    { exercise: { task: { en: 'A photo page may use very bright HDR light, but not too much of it: `dynamic-range-limit: constrained` for `.gift`.', hi: 'HDR ki tez roshni, par zyada nahi: `.gift` par `dynamic-range-limit: constrained`.' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".gift {\\n  dynamic-range-limit: constrained;\\n}");', solution: `.gift {
  dynamic-range-limit: constrained;
}` } },
  ],
};
