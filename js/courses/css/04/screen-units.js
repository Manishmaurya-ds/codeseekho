export default {
  id: 'screen-units',
  title: { en: 'As big as the screen: vw, vh and their family', hi: 'Screen jitna: vw, vh aur unka parivaar' },
  blocks: [
    { en: `\`1vw\` is a hundredth of the window's **width**, \`1vh\` a hundredth of its **height**. \`vmin\` takes the smaller side, \`vmax\` the larger one.

On a phone the address bar comes and goes. So there are three more kinds: \`svh\` (small: bar visible), \`lvh\` (large: bar gone) and \`dvh\` (dynamic: follows). For a first screen that fits exactly take \`100svh\` or \`100dvh\`.`, hi: `\`1vw\` window ki **chaudai** ka sauwan hissa, \`1vh\` **oonchai** ka. \`vmin\` chhoti side leta hai, \`vmax\` badi.

Phone par address bar aata-jaata hai. Isliye teen aur: \`svh\` (small: bar dikh raha), \`lvh\` (large: bar gayab), \`dvh\` (dynamic: saath chalta). Bilkul fit pehli screen ke liye \`100svh\` ya \`100dvh\`.` },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { width: 50vw; }
.two { min-height: 100vh; }
.three { min-height: 100svh; }
.four { min-height: 100dvh; }
.five { min-height: 60lvh; }
.six { width: 60vmin; }
.seven { width: 40vmax; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<main class="show">
<section>
  <code>width: 50vw</code>
  <div class="window one">Moon, almost full</div>
</section>
<section>
  <code>min-height: 100vh</code>
  <div class="window two">Moon, almost full</div>
</section>
<section>
  <code>min-height: 100svh</code>
  <div class="window three">Moon, almost full</div>
</section>
<section>
  <code>min-height: 100dvh</code>
  <div class="window four">Moon, almost full</div>
</section>
<section>
  <code>min-height: 60lvh</code>
  <div class="window five">Moon, almost full</div>
</section>
<section>
  <code>width: 60vmin</code>
  <div class="window six">Moon, almost full</div>
</section>
<section>
  <code>width: 40vmax</code>
  <div class="window seven">Moon, almost full</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`width: 50vw\` | the box is half as wide as the window |
| \`min-height: 100vh\` | the box is at least as high as the window |
| \`min-height: 100svh\` | the box fits a phone screen even while the address bar is visible |
| \`min-height: 100dvh\` | the box follows when the address bar comes and goes |
| \`min-height: 60lvh\` | the box is 60 hundredths of the largest possible screen height |
| \`width: 60vmin\` | the box is 60 hundredths of the **shorter** side of the window |
| \`width: 40vmax\` | the box is 40 hundredths of the **longer** side of the window |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`width: 50vw\` | box window se aadha chauda |
| \`min-height: 100vh\` | box kam se kam window jitna ooncha |
| \`min-height: 100svh\` | box phone screen mein fit, address bar dikhte hue bhi |
| \`min-height: 100dvh\` | address bar aane-jaane par box saath badle |
| \`min-height: 60lvh\` | box sabse badi screen height ke 60 sauwe |
| \`width: 60vmin\` | box window ki **chhoti** side ke 60 sauwe |
| \`width: 40vmax\` | box window ki **lambi** side ke 40 sauwe |` },
    { quiz: [{ q: { en: 'What does `min-height: 100svh` do?', hi: '`min-height: 100svh` kya karta hai?' }, options: [{ en: 'The box is 60 hundredths of the largest possible screen height', hi: 'Box sabse badi screen height ke 60 sauwe' }, { en: 'The box is 40 hundredths of the longer side of the window', hi: 'Box window ki lambi side ke 40 sauwe' }, { en: 'The box is at least as high as the window', hi: 'Box kam se kam window jitna ooncha' }, { en: 'The box fits a phone screen even while the address bar is visible', hi: 'Box phone screen mein fit, address bar dikhte hue bhi' }], answer: 3, why: { en: '`min-height: 100svh`: the box fits a phone screen even while the address bar is visible.', hi: '`min-height: 100svh`: box phone screen mein fit, address bar dikhte hue bhi.' } }, { q: { en: 'Which line do you need for this: the box is at least as high as the window?', hi: 'Iske liye kaunsi line: box kam se kam window jitna ooncha?' }, options: ['min-height: 100dvh', 'width: 60vmin', 'width: 50vw', 'min-height: 100vh'], answer: 3, why: { en: '`min-height: 100vh` is the one. The box is at least as high as the window.', hi: '`min-height: 100vh` sahi hai. Box kam se kam window jitna ooncha.' } }] },
    { exercise: { task: { en: '**The crate** (`.crate`): the box is half as wide as the window. You need `width`.', hi: '**Peti** (`.crate`): box window se aadha chauda. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: '', test: 'return sheet(".crate {\\n  width: 50vw;\\n}");', solution: `.crate {
  width: 50vw;
}` } },
    { exercise: { task: { en: '**The poster** (`.poster`): the box is at least as high as the window. You need `min-height`.', hi: '**Poster** (`.poster`): box kam se kam window jitna ooncha. Isme `min-height` lagega.' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: '', test: 'return sheet(".poster {\\n  min-height: 100vh;\\n}");', solution: `.poster {
  min-height: 100vh;
}` } },
    { exercise: { task: { en: '**The lunch box** (`.lunchbox`): the box fits a phone screen even while the address bar is visible. You need `min-height`.', hi: '**Tiffin** (`.lunchbox`): box phone screen mein fit, address bar dikhte hue bhi. Isme `min-height` lagega.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: '', test: 'return sheet(".lunchbox {\\n  min-height: 100svh;\\n}");', solution: `.lunchbox {
  min-height: 100svh;
}` } },
    { exercise: { task: { en: '**The gift box** (`.gift`): the box follows when the address bar comes and goes. You need `min-height`.', hi: '**Gift box** (`.gift`): address bar aane-jaane par box saath badle. Isme `min-height` lagega.' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".gift {\\n  min-height: 100dvh;\\n}");', solution: `.gift {
  min-height: 100dvh;
}` } },
    { exercise: { task: { en: '**The ticket** (`.ticket`): the box is 60 hundredths of the largest possible screen height.', hi: '**Ticket** (`.ticket`): box sabse badi screen height ke 60 sauwe.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  min-height: 60lvh;\\n}");', solution: `.ticket {
  min-height: 60lvh;
}`, hint: { en: 'You need `min-height`.', hi: 'Isme `min-height` lagega.' } } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): the box is 60 hundredths of the **shorter** side of the window.', hi: '**Neeli tile** (`.tile`): box window ki **chhoti** side ke 60 sauwe.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  width: 60vmin;\\n}");', solution: `.tile {
  width: 60vmin;
}`, hint: { en: 'You need `width`.', hi: 'Isme `width` lagega.' } } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the box is 40 hundredths of the **longer** side of the window.', hi: '**Dak ticket** (`.stamp`): box window ki **lambi** side ke 40 sauwe.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  width: 40vmax;\\n}");', solution: `.stamp {
  width: 40vmax;
}`, hint: { en: 'You need `width`.', hi: 'Isme `width` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The badge** (`.badge`): the box fits a phone screen even while the address bar is visible.', hi: '**Khaali jagah bharo.** **Badge** (`.badge`): box phone screen mein fit, address bar dikhte hue bhi.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: `.badge {
  ___: 100svh;
}`, test: 'return sheet(".badge {\\n  min-height: 100svh;\\n}");', solution: `.badge {
  min-height: 100svh;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The drawer** (`.drawer`): the box is 40 hundredths of the **longer** side of the window.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Daraaz** (`.drawer`): box window ki **lambi** side ke 40 sauwe.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: `drawer {
  width: 40vmax;
}`, test: 'return sheet(".drawer {\\n  width: 40vmax;\\n}");', solution: `.drawer {
  width: 40vmax;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The postcard (\`.postcard\`): the box is 60 hundredths of the **shorter** side of the window
- The tray (\`.tray\`): the box is 60 hundredths of the largest possible screen height`, hi: `**Do ek saath.**

- Postcard (\`.postcard\`): box window ki **chhoti** side ke 60 sauwe
- Tray (\`.tray\`): box sabse badi screen height ke 60 sauwe` }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".postcard {\\n  width: 60vmin;\\n}\\n.tray {\\n  min-height: 60lvh;\\n}");', solution: `.postcard {
  width: 60vmin;
}
.tray {
  min-height: 60lvh;
}` } },
    { en: '`vi` and `vb` are the same as `vw` and `vh`, but along the reading direction (inline) and across it (block).', hi: '`vi` aur `vb` wahi `vw` aur `vh`, par padhne ki disha mein (inline) aur uske aar-paar (block).' },
    { en: `| You write | What happens |
|---|---|
| \`width: 50vi\` | the box takes half of the window in reading direction |
| \`min-height: 30vb\` | the box takes 30 hundredths of the window across the reading direction |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`width: 50vi\` | box padhne ki disha mein window ka aadha |
| \`min-height: 30vb\` | box padhne ki disha ke aar-paar window ke 30 sauwe |` },
    { exercise: { task: { en: '**The window** (`.window`): the box takes half of the window in reading direction. You need `width`.', hi: '**Khidki** (`.window`): box padhne ki disha mein window ka aadha. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  width: 50vi;\\n}");', solution: `.window {
  width: 50vi;
}` } },
    { exercise: { task: { en: '**The crate** (`.crate`): the box takes 30 hundredths of the window across the reading direction.', hi: '**Peti** (`.crate`): box padhne ki disha ke aar-paar window ke 30 sauwe.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: '', test: 'return sheet(".crate {\\n  min-height: 30vb;\\n}");', solution: `.crate {
  min-height: 30vb;
}`, hint: { en: 'You need `min-height`.', hi: 'Isme `min-height` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The poster** (`.poster`): the box takes 30 hundredths of the window across the reading direction.', hi: '**Khaali jagah bharo.** **Poster** (`.poster`): box padhne ki disha ke aar-paar window ke 30 sauwe.' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: `.poster {
  min-height: ___;
}`, test: 'return sheet(".poster {\\n  min-height: 30vb;\\n}");', solution: `.poster {
  min-height: 30vb;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The lunch box** (`.lunchbox`): the box takes 30 hundredths of the window across the reading direction.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Tiffin** (`.lunchbox`): box padhne ki disha ke aar-paar window ke 30 sauwe.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: `lunchbox {
  min-height: 30vb;
}`, test: 'return sheet(".lunchbox {\\n  min-height: 30vb;\\n}");', solution: `.lunchbox {
  min-height: 30vb;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The gift box (\`.gift\`): the box takes half of the window in reading direction
- The ticket (\`.ticket\`): the box takes 30 hundredths of the window across the reading direction`, hi: `**Do ek saath.**

- Gift box (\`.gift\`): box padhne ki disha mein window ka aadha
- Ticket (\`.ticket\`): box padhne ki disha ke aar-paar window ke 30 sauwe` }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<div class="gift">Open me</div>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".gift {\\n  width: 50vi;\\n}\\n.ticket {\\n  min-height: 30vb;\\n}");', solution: `.gift {
  width: 50vi;
}
.ticket {
  min-height: 30vb;
}` } },
    { warn: { en: '`width: 100vw` is often a bit too wide on computers, because it counts the scrollbar, too: a horizontal scrollbar appears. Take `width: 100%`.', hi: '`width: 100vw` computer par aksar thoda zyada chauda, kyunki scrollbar bhi ginta hai: neeche scrollbar aa jaata hai. `width: 100%` lo.' } },
  ],
};
