export default {
  id: 'calc-function',
  title: { en: 'Counting in CSS: calc()', hi: 'CSS mein hisaab: calc()' },
  blocks: [
    { en: '`calc()` mixes units: "the whole width without 40 pixels" is `calc(100% - 40px)`. Plus and minus need a **space on both sides**. For `*` one side must be a plain number, for `/` the right one.', hi: '`calc()` unit mila deta hai: "poori chaudai minus 40 pixel" yaani `calc(100% - 40px)`. Plus aur minus ke **dono taraf space** zaroori. `*` mein ek taraf sirf number, `/` mein right side.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { width: calc(100% - 60px); }
.two { width: calc(100% / 3); }
.three { width: calc(50% + 40px); }
.four { padding: calc(1rem + 4px); }
.five { margin-left: calc(50% - 60px); }
.six { width: calc((100% - 20px) / 2); }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<main class="show">
<section>
  <code>width: calc(100% - 60px)</code>
  <div class="gift one">Open me</div>
</section>
<section>
  <code>width: calc(100% / 3)</code>
  <div class="gift two">Open me</div>
</section>
<section>
  <code>width: calc(50% + 40px)</code>
  <div class="gift three">Open me</div>
</section>
<section>
  <code>padding: calc(1rem + 4px)</code>
  <div class="gift four">Open me</div>
</section>
<section>
  <code>margin-left: calc(50% - 60px)</code>
  <div class="gift five">Open me</div>
</section>
<section>
  <code>width: calc((100% - 20px) / 2)</code>
  <div class="gift six">Open me</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`width: calc(100% - 60px)\` | the box is 60 pixels narrower than its parent |
| \`width: calc(100% / 3)\` | the box takes exactly a third of the parent |
| \`width: calc(50% + 40px)\` | the box is half as wide as the parent plus 40 pixels |
| \`padding: calc(1rem + 4px)\` | the air inside is one page letter and 4 pixels |
| \`margin-left: calc(50% - 60px)\` | the box starts 60 pixels before the middle |
| \`width: calc((100% - 20px) / 2)\` | first 20 pixels are taken off, then the rest is halved |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`width: calc(100% - 60px)\` | box parent se 60 pixel patla |
| \`width: calc(100% / 3)\` | box parent ka bilkul teesra hissa |
| \`width: calc(50% + 40px)\` | box parent ka aadha aur 40 pixel |
| \`padding: calc(1rem + 4px)\` | andar ki hawa page ka ek akshar aur 4 pixel |
| \`margin-left: calc(50% - 60px)\` | box beech se 60 pixel pehle shuru |
| \`width: calc((100% - 20px) / 2)\` | pehle 20 pixel hatao, phir baaki aadha |` },
    { quiz: [{ q: { en: 'What does `margin-left: calc(50% - 60px)` do?', hi: '`margin-left: calc(50% - 60px)` kya karta hai?' }, options: [{ en: 'The box starts 60 pixels before the middle', hi: 'Box beech se 60 pixel pehle shuru' }, { en: 'First 20 pixels are taken off, then the rest is halved', hi: 'Pehle 20 pixel hatao, phir baaki aadha' }, { en: 'The box is 60 pixels narrower than its parent', hi: 'Box parent se 60 pixel patla' }, { en: 'The box takes exactly a third of the parent', hi: 'Box parent ka bilkul teesra hissa' }], answer: 0, why: { en: '`margin-left: calc(50% - 60px)`: the box starts 60 pixels before the middle.', hi: '`margin-left: calc(50% - 60px)`: box beech se 60 pixel pehle shuru.' } }, { q: { en: 'Which line do you need for this: the air inside is one page letter and 4 pixels?', hi: 'Iske liye kaunsi line: andar ki hawa page ka ek akshar aur 4 pixel?' }, options: ['padding: calc(1rem + 4px)', 'margin-left: calc(50% - 60px)', 'width: calc((100% - 20px) / 2)', 'width: calc(100% - 60px)'], answer: 0, why: { en: '`padding: calc(1rem + 4px)` is the one. The air inside is one page letter and 4 pixels.', hi: '`padding: calc(1rem + 4px)` sahi hai. Andar ki hawa page ka ek akshar aur 4 pixel.' } }] },
    { exercise: { task: { en: '**The ticket** (`.ticket`): the box is 60 pixels narrower than its parent. You need `width`.', hi: '**Ticket** (`.ticket`): box parent se 60 pixel patla. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  width: calc(100% - 60px);\\n}");', solution: `.ticket {
  width: calc(100% - 60px);
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): the box takes exactly a third of the parent. You need `width`.', hi: '**Neeli tile** (`.tile`): box parent ka bilkul teesra hissa. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  width: calc(100% / 3);\\n}");', solution: `.tile {
  width: calc(100% / 3);
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the box is half as wide as the parent plus 40 pixels. You need `width`.', hi: '**Dak ticket** (`.stamp`): box parent ka aadha aur 40 pixel. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  width: calc(50% + 40px);\\n}");', solution: `.stamp {
  width: calc(50% + 40px);
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): the air inside is one page letter and 4 pixels.', hi: '**Badge** (`.badge`): andar ki hawa page ka ek akshar aur 4 pixel.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  padding: calc(1rem + 4px);\\n}");', solution: `.badge {
  padding: calc(1rem + 4px);
}`, hint: { en: 'You need `padding`.', hi: 'Isme `padding` lagega.' } } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): the box starts 60 pixels before the middle.', hi: '**Daraaz** (`.drawer`): box beech se 60 pixel pehle shuru.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  margin-left: calc(50% - 60px);\\n}");', solution: `.drawer {
  margin-left: calc(50% - 60px);
}`, hint: { en: 'You need `margin-left`.', hi: 'Isme `margin-left` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): first 20 pixels are taken off, then the rest is halved.', hi: '**Postcard** (`.postcard`): pehle 20 pixel hatao, phir baaki aadha.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  width: calc((100% - 20px) / 2);\\n}");', solution: `.postcard {
  width: calc((100% - 20px) / 2);
}`, hint: { en: 'You need `width`.', hi: 'Isme `width` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The tray** (`.tray`): first 20 pixels are taken off, then the rest is halved.', hi: '**Khaali jagah bharo.** **Tray** (`.tray`): pehle 20 pixel hatao, phir baaki aadha.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="tray">Tea for two</div>`, starter: `.tray {
  width: ___;
}`, test: 'return sheet(".tray {\\n  width: calc((100% - 20px) / 2);\\n}");', solution: `.tray {
  width: calc((100% - 20px) / 2);
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The window** (`.window`): the box starts 60 pixels before the middle.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Khidki** (`.window`): box beech se 60 pixel pehle shuru.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: `.window {
  marin-left: calc(50% - 60px);
}`, test: 'return sheet(".window {\\n  margin-left: calc(50% - 60px);\\n}");', solution: `.window {
  margin-left: calc(50% - 60px);
}` } },
    { exercise: { task: { en: `**Two at once.**

- The crate (\`.crate\`): the box starts 60 pixels before the middle
- The poster (\`.poster\`): the air inside is one page letter and 4 pixels`, hi: `**Do ek saath.**

- Peti (\`.crate\`): box beech se 60 pixel pehle shuru
- Poster (\`.poster\`): andar ki hawa page ka ek akshar aur 4 pixel` }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>
<div class="poster">Swap your old books</div>`, starter: '', test: 'return sheet(".crate {\\n  margin-left: calc(50% - 60px);\\n}\\n.poster {\\n  padding: calc(1rem + 4px);\\n}");', solution: `.crate {
  margin-left: calc(50% - 60px);
}
.poster {
  padding: calc(1rem + 4px);
}` } },
    { warn: { en: '`calc(100% -40px)` does not work: without the space, `-40px` is only a negative number.', hi: '`calc(100% -40px)` nahi chalta: space ke bina `-40px` sirf negative number hai.' } },
    { exercise: { task: { en: '`main` starts right next to the menu: a margin of `90px` on the left, and a width of the rest: 100% minus 90 pixels.', hi: '`main` menu ke theek saath shuru: left margin `90px`, chaudai baaki: 100% minus 90 pixel.' }, html: `<style data-cs>
@layer base {
  .page { background: #eef4ff; }
  nav { float: left; width: 90px; background: #1d6fd1; color: white; }
}
</style>
<div class="page"><nav>Menu</nav><main>The page beside the menu</main></div>`, starter: '', test: 'return sheet("main {\\n  margin-left: 90px;\\n  width: calc(100% - 90px);\\n}");', solution: `main {
  margin-left: 90px;
  width: calc(100% - 90px);
}` } },
  ],
};
