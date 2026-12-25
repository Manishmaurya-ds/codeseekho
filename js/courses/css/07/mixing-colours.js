export default {
  id: 'mixing-colours',
  title: { en: 'Mix and change colours', hi: 'Rang milao aur badlo' },
  blocks: [
    { en: `\`color-mix(in oklab, red, blue 30%)\` mixes two colours: 30% blue, the rest red. "in oklab" says in which system, \`oklab\` gives the cleanest result.

You can also **start from** a colour and change single parts: \`oklch(from teal calc(l - 0.2) c h)\` is teal, but darker. The letters \`l\`, \`c\`, \`h\` are the parts of the old colour.`, hi: `\`color-mix(in oklab, red, blue 30%)\` do rang milata hai: 30% neela, baaki laal. "in oklab" kaunse system mein; \`oklab\` sabse saaf nateeja deta hai.

Kisi rang **se shuru** karke uske hisse bhi badal sakte ho: \`oklch(from teal calc(l - 0.2) c h)\` teal, par gehra. \`l\`, \`c\`, \`h\` purane rang ke hisse hain.` },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { background: color-mix(in oklab, tomato, white); }
.two {
  background: color-mix(in oklab, teal, black 30%);
}
.three {
  background: color-mix(in srgb, royalblue 20%, transparent);
}
.four { background: oklch(from teal calc(l + 0.2) c h); }
.five {
  background: hsl(from crimson calc(h + 180) s l);
}
.six { background: rgb(from orange r g b / 40%); }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .hero-title { margin: 0; padding: 24px; font: 800 38px/1.1 system-ui; background: #dff1f7; color: #0b3c4d; border-radius: 18px; }
}
</style>
<main class="show">
<section>
  <code>background: color-mix(in oklab, tomato, white)</code>
  <h1 class="hero-title one">Slow boats to Kochi</h1>
</section>
<section>
  <code>background: color-mix(in oklab, teal, black 30%)</code>
  <h1 class="hero-title two">Slow boats to Kochi</h1>
</section>
<section>
  <code>background: color-mix(in srgb, royalblue 20%, transparent)</code>
  <h1 class="hero-title three">Slow boats to Kochi</h1>
</section>
<section>
  <code>background: oklch(from teal calc(l + 0.2) c h)</code>
  <h1 class="hero-title four">Slow boats to Kochi</h1>
</section>
<section>
  <code>background: hsl(from crimson calc(h + 180) s l)</code>
  <h1 class="hero-title five">Slow boats to Kochi</h1>
</section>
<section>
  <code>background: rgb(from orange r g b / 40%)</code>
  <h1 class="hero-title six">Slow boats to Kochi</h1>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`background: color-mix(in oklab, tomato, white)\` | the ground is half \`tomato\`, half white, mixed in oklab |
| \`background: color-mix(in oklab, teal, black 30%)\` | the ground is \`teal\` with 30% black, mixed in oklab |
| \`background: color-mix(in srgb, royalblue 20%, transparent)\` | the ground is 20% \`royalblue\`, the rest see-through, mixed in srgb |
| \`background: oklch(from teal calc(l + 0.2) c h)\` | the ground is made from \`teal\`, 0.2 lighter (oklch) |
| \`background: hsl(from crimson calc(h + 180) s l)\` | the ground is the opposite of \`crimson\` on the wheel: hue plus 180 (hsl) |
| \`background: rgb(from orange r g b / 40%)\` | the ground is \`orange\`, but only 40% solid (rgb) |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`background: color-mix(in oklab, tomato, white)\` | zameen aadhi \`tomato\`, aadhi safed, oklab mein mili |
| \`background: color-mix(in oklab, teal, black 30%)\` | zameen \`teal\` aur 30% kaala, oklab mein |
| \`background: color-mix(in srgb, royalblue 20%, transparent)\` | zameen 20% \`royalblue\`, baaki paardarshi, srgb mein |
| \`background: oklch(from teal calc(l + 0.2) c h)\` | zameen \`teal\` se bani, 0.2 halki (oklch) |
| \`background: hsl(from crimson calc(h + 180) s l)\` | zameen pahiye par \`crimson\` ke saamne wala rang: hue plus 180 (hsl) |
| \`background: rgb(from orange r g b / 40%)\` | zameen \`orange\`, par sirf 40% thos (rgb) |` },
    { quiz: [{ q: { en: 'What does `background: rgb(from orange r g b / 40%)` do?', hi: '`background: rgb(from orange r g b / 40%)` kya karta hai?' }, options: [{ en: 'The ground is `teal` with 30% black, mixed in oklab', hi: 'Zameen `teal` aur 30% kaala, oklab mein' }, { en: 'The ground is made from `teal`, 0.2 lighter (oklch)', hi: 'Zameen `teal` se bani, 0.2 halki (oklch)' }, { en: 'The ground is half `tomato`, half white, mixed in oklab', hi: 'Zameen aadhi `tomato`, aadhi safed, oklab mein mili' }, { en: 'The ground is `orange`, but only 40% solid (rgb)', hi: 'Zameen `orange`, par sirf 40% thos (rgb)' }], answer: 3, why: { en: '`background: rgb(from orange r g b / 40%)`: the ground is `orange`, but only 40% solid (rgb).', hi: '`background: rgb(from orange r g b / 40%)`: zameen `orange`, par sirf 40% thos (rgb).' } }, { q: { en: 'Which line do you need for this: the ground is made from `teal`, 0.2 lighter (oklch)?', hi: 'Iske liye kaunsi line: zameen `teal` se bani, 0.2 halki (oklch)?' }, options: ['background: rgb(from orange r g b / 40%)', 'background: color-mix(in oklab, teal, black 30%)', 'background: color-mix(in oklab, tomato, white)', 'background: oklch(from teal calc(l + 0.2) c h)'], answer: 3, why: { en: '`background: oklch(from teal calc(l + 0.2) c h)` is the one. The ground is made from `teal`, 0.2 lighter (oklch).', hi: '`background: oklch(from teal calc(l + 0.2) c h)` sahi hai. Zameen `teal` se bani, 0.2 halki (oklch).' } }] },
    { exercise: { task: { en: '**The name of the shop** (`.shop-title`): the ground is half `tomato`, half white, mixed in oklab. You need `background`.', hi: '**Dukaan ka naam** (`.shop-title`): zameen aadhi `tomato`, aadhi safed, oklab mein mili. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .shop-title { margin: 0; padding: 26px; font: 700 34px/1.1 Georgia, serif; background: #201a2b; color: #ffe2a8; }
}
</style>
<h1 class="shop-title">Lamp and Moth</h1>`, starter: '', test: 'return sheet(".shop-title {\\n  background: color-mix(in oklab, tomato, white);\\n}");', solution: `.shop-title {
  background: color-mix(in oklab, tomato, white);
}` } },
    { exercise: { task: { en: '**The title of the evening** (`.event-title`): the ground is `teal` with 30% black, mixed in oklab. You need `background`.', hi: '**Shaam ka title** (`.event-title`): zameen `teal` aur 30% kaala, oklab mein. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .event-title { margin: 0; padding: 24px; font: 900 36px/1.05 system-ui; background: #ffe0ea; color: #7a1039; border-radius: 6px; }
}
</style>
<h1 class="event-title">Night of the paper boats</h1>`, starter: '', test: 'return sheet(".event-title {\\n  background: color-mix(in oklab, teal, black 30%);\\n}");', solution: `.event-title {
  background: color-mix(in oklab, teal, black 30%);
}` } },
    { exercise: { task: { en: '**The title of the book** (`.book-title`): the ground is 20% `royalblue`, the rest see-through, mixed in srgb. You need `background`.', hi: '**Book ka title** (`.book-title`): zameen 20% `royalblue`, baaki paardarshi, srgb mein. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .book-title { margin: 0; padding: 30px 24px; font: 600 34px/1.15 Georgia, serif; background: #f0ead9; color: #38290b; }
}
</style>
<h1 class="book-title">The lift that only went up</h1>`, starter: '', test: 'return sheet(".book-title {\\n  background: color-mix(in srgb, royalblue 20%, transparent);\\n}");', solution: `.book-title {
  background: color-mix(in srgb, royalblue 20%, transparent);
}` } },
    { exercise: { task: { en: '**The name of the club** (`.club-title`): the ground is made from `teal`, 0.2 lighter (oklch).', hi: '**Club ka naam** (`.club-title`): zameen `teal` se bani, 0.2 halki (oklch).' }, html: `<style data-cs>
@layer base {
  .club-title { margin: 0; padding: 22px; font: 800 32px/1.1 system-ui; background: #1d6fd1; color: white; border-radius: 14px; }
}
</style>
<h2 class="club-title">Early Swimmers</h2>`, starter: '', test: 'return sheet(".club-title {\\n  background: oklch(from teal calc(l + 0.2) c h);\\n}");', solution: `.club-title {
  background: oklch(from teal calc(l + 0.2) c h);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The title of the film** (`.film-title`): the ground is the opposite of `crimson` on the wheel: hue plus 180 (hsl).', hi: '**Film ka title** (`.film-title`): zameen pahiye par `crimson` ke saamne wala rang: hue plus 180 (hsl).' }, html: `<style data-cs>
@layer base {
  .film-title { margin: 0; padding: 30px; font: 900 46px/1 system-ui; background: #160709; color: #ff5c5c; }
}
</style>
<h1 class="film-title">Red Thread</h1>`, starter: '', test: 'return sheet(".film-title {\\n  background: hsl(from crimson calc(h + 180) s l);\\n}");', solution: `.film-title {
  background: hsl(from crimson calc(h + 180) s l);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The heading of the menu** (`.menu-title`): the ground is `orange`, but only 40% solid (rgb).', hi: '**Menu ki heading** (`.menu-title`): zameen `orange`, par sirf 40% thos (rgb).' }, html: `<style data-cs>
@layer base {
  .menu-title { margin: 0; padding: 20px; font: 700 30px/1.2 system-ui; background: #fff1dc; color: #6b3500; border-radius: 12px; }
}
</style>
<h2 class="menu-title">Hot, cold, sweet</h2>`, starter: '', test: 'return sheet(".menu-title {\\n  background: rgb(from orange r g b / 40%);\\n}");', solution: `.menu-title {
  background: rgb(from orange r g b / 40%);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The sale sign** (`.sale-title`): the ground is the opposite of `crimson` on the wheel: hue plus 180 (hsl).', hi: '**Khaali jagah bharo.** **Sale ka board** (`.sale-title`): zameen pahiye par `crimson` ke saamne wala rang: hue plus 180 (hsl).' }, html: `<style data-cs>
@layer base {
  .sale-title { margin: 0; padding: 24px; font: 900 40px/1 system-ui; background: #ffd400; color: #1a1a1a; }
}
</style>
<h1 class="sale-title">Everything must dance</h1>`, starter: `.sale-title {
  ___: hsl(from crimson calc(h + 180) s l);
}`, test: 'return sheet(".sale-title {\\n  background: hsl(from crimson calc(h + 180) s l);\\n}");', solution: `.sale-title {
  background: hsl(from crimson calc(h + 180) s l);
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The gift box** (`.gift`): the ground is 20% `royalblue`, the rest see-through, mixed in srgb.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Gift box** (`.gift`): zameen 20% `royalblue`, baaki paardarshi, srgb mein.' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="gift">Open me</div>`, starter: `gift {
  background: color-mix(in srgb, royalblue 20%, transparent);
}`, test: 'return sheet(".gift {\\n  background: color-mix(in srgb, royalblue 20%, transparent);\\n}");', solution: `.gift {
  background: color-mix(in srgb, royalblue 20%, transparent);
}` } },
    { exercise: { task: { en: `**Two at once.**

- The ticket (\`.ticket\`): the ground is 20% \`royalblue\`, the rest see-through, mixed in srgb
- The blue tile (\`.tile\`): the ground is made from \`teal\`, 0.2 lighter (oklch)`, hi: `**Do ek saath.**

- Ticket (\`.ticket\`): zameen 20% \`royalblue\`, baaki paardarshi, srgb mein
- Neeli tile (\`.tile\`): zameen \`teal\` se bani, 0.2 halki (oklch)` }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; padding: 40px 22px; }
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="ticket">Seat 14, by the window</div>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".ticket {\\n  background: color-mix(in srgb, royalblue 20%, transparent);\\n}\\n.tile {\\n  background: oklch(from teal calc(l + 0.2) c h);\\n}");', solution: `.ticket {
  background: color-mix(in srgb, royalblue 20%, transparent);
}
.tile {
  background: oklch(from teal calc(l + 0.2) c h);
}` } },
    { exercise: { task: { en: 'One colour, everything else calculated: `--c: #0e7fa8` in `:root`. The button has it as background, `white` letters; under the mouse it is mixed with 25% black (`color-mix(in oklab, var(--c), black 25%)`).', hi: 'Ek rang, baaki hisaab se: `:root` mein `--c: #0e7fa8`. Button ka background wahi, akshar `white`; mouse par 25% kaala mila (`color-mix(in oklab, var(--c), black 25%)`).' }, html: `<style data-cs>
@layer base {
  button { font: 700 18px system-ui; padding: 14px 28px; border: 0; border-radius: 12px; }
}
</style>
<button class="main">Save my seat</button>`, starter: '', test: 'return sheet(":root {\\n  --c: #0e7fa8;\\n}\\nbutton {\\n  background: var(--c);\\n  color: white;\\n}\\nbutton:hover {\\n  background: color-mix(in oklab, var(--c), black 25%);\\n}");', solution: `:root {
  --c: #0e7fa8;
}
button {
  background: var(--c);
  color: white;
}
button:hover {
  background: color-mix(in oklab, var(--c), black 25%);
}` } },
    { exercise: { task: { en: 'New: the browser chooses black or white letters by itself, whatever can be read better: `color: contrast-color(var(--c))`.', hi: 'Naya: browser khud kaale ya safed akshar chune, jo behtar padha jaaye: `color: contrast-color(var(--c))`.' }, html: `<style data-cs>
@layer base {
  button { font: 700 18px system-ui; padding: 14px 28px; border: 0; border-radius: 12px; }
}
</style>
<button class="main">Save my seat</button>`, starter: '', test: 'return sheet("button {\\n  --c: gold;\\n  background: var(--c);\\n  color: contrast-color(var(--c));\\n}");', solution: `button {
  --c: gold;
  background: var(--c);
  color: contrast-color(var(--c));
}` } },
  ],
};
