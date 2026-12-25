export default {
  id: 'logical-sides',
  title: { en: 'Sides that follow the language', hi: 'Bhasha ke saath chalne wali sides' },
  blocks: [
    { en: `Arabic pages are mirrored: what is left becomes right. If you write \`margin-inline-start\` instead of \`margin-left\`, the browser turns it around by itself.

| Direction | Meaning in English | Names |
|---|---|---|
| **inline** | along the line | \`inline-start\` (left), \`inline-end\` (right) |
| **block** | from line to line | \`block-start\` (above), \`block-end\` (below) |

They exist for margin, padding, border, inset, and sizes: \`inline-size\` is the width, \`block-size\` the height.`, hi: `Arabic page ulte hote hain: left right ban jaata hai. \`margin-left\` ki jagah \`margin-inline-start\` likho to browser khud palat deta hai.

| Disha | English mein matlab | Naam |
|---|---|---|
| **inline** | line ke saath | \`inline-start\` (left), \`inline-end\` (right) |
| **block** | line se line | \`block-start\` (upar), \`block-end\` (neeche) |

Ye margin, padding, border, inset aur size ke liye hain: \`inline-size\` chaudai, \`block-size\` oonchai.` },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { padding-inline: 40px; }
.two { padding-block: 30px 10px; }
.three { margin-inline-start: 50px; }
.four { margin-block: 30px; }
.five { border-inline-start: 6px solid crimson; }
.six { border-block-end: 4px dashed teal; }
.seven { inline-size: 180px; block-size: 100px; }
.eight { border-start-start-radius: 40px; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<main class="show">
<section>
  <code>padding-inline: 40px</code>
  <div class="ticket one">Seat 14, by the window</div>
</section>
<section>
  <code>padding-block: 30px 10px</code>
  <div class="ticket two">Seat 14, by the window</div>
</section>
<section>
  <code>margin-inline-start: 50px</code>
  <div class="ticket three">Seat 14, by the window</div>
</section>
<section>
  <code>margin-block: 30px</code>
  <div class="ticket four">Seat 14, by the window</div>
</section>
<section>
  <code>border-inline-start: 6px solid crimson</code>
  <div class="ticket five">Seat 14, by the window</div>
</section>
<section>
  <code>border-block-end: 4px dashed teal</code>
  <div class="ticket six">Seat 14, by the window</div>
</section>
<section>
  <code>inline-size: 180px; block-size: 100px</code>
  <div class="ticket seven">Seat 14, by the window</div>
</section>
<section>
  <code>border-start-start-radius: 40px</code>
  <div class="ticket eight">Seat 14, by the window</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`padding-inline: 40px\` | air of 40 pixels at both ends of the line |
| \`padding-block: 30px 10px\` | air of 30 pixels before and 10 after, in page direction |
| \`margin-inline-start: 50px\` | the box moves away from the start of the line by 50 pixels |
| \`margin-block: 30px\` | 30 pixels of air above and below, in page direction |
| \`border-inline-start: 6px solid crimson\` | a \`crimson\` bar of 6 pixels at the start of the line |
| \`border-block-end: 4px dashed teal\` | a dashed \`teal\` line of 4 pixels after the box, in page direction |
| \`inline-size: 180px; block-size: 100px\` | 180 pixels along the line, 100 across it |
| \`border-start-start-radius: 40px\` | the very first corner is round by 40 pixels |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`padding-inline: 40px\` | line ke dono siron par 40 pixel hawa |
| \`padding-block: 30px 10px\` | page ki disha mein pehle 30, baad mein 10 pixel hawa |
| \`margin-inline-start: 50px\` | box line ki shuruaat se 50 pixel door |
| \`margin-block: 30px\` | page ki disha mein upar-neeche 30 pixel hawa |
| \`border-inline-start: 6px solid crimson\` | line ki shuruaat mein 6 pixel ki \`crimson\` patti |
| \`border-block-end: 4px dashed teal\` | page ki disha mein box ke baad 4 pixel ki dashed \`teal\` line |
| \`inline-size: 180px; block-size: 100px\` | line ke saath 180 pixel, aar-paar 100 |
| \`border-start-start-radius: 40px\` | sabse pehla kona 40 pixel gol |` },
    { quiz: [{ q: { en: 'What does `margin-block: 30px` do?', hi: '`margin-block: 30px` kya karta hai?' }, options: [{ en: 'A dashed `teal` line of 4 pixels after the box, in page direction', hi: 'Page ki disha mein box ke baad 4 pixel ki dashed `teal` line' }, { en: 'The very first corner is round by 40 pixels', hi: 'Sabse pehla kona 40 pixel gol' }, { en: 'Air of 30 pixels before and 10 after, in page direction', hi: 'Page ki disha mein pehle 30, baad mein 10 pixel hawa' }, { en: '30 pixels of air above and below, in page direction', hi: 'Page ki disha mein upar-neeche 30 pixel hawa' }], answer: 3, why: { en: '`margin-block: 30px`: 30 pixels of air above and below, in page direction.', hi: '`margin-block: 30px`: page ki disha mein upar-neeche 30 pixel hawa.' } }, { q: { en: 'Which line do you need for this: air of 40 pixels at both ends of the line?', hi: 'Iske liye kaunsi line: line ke dono siron par 40 pixel hawa?' }, options: ['margin-inline-start: 50px', 'border-inline-start: 6px solid crimson', 'inline-size: 180px; block-size: 100px', 'padding-inline: 40px'], answer: 3, why: { en: '`padding-inline: 40px` is the one. Air of 40 pixels at both ends of the line.', hi: '`padding-inline: 40px` sahi hai. Line ke dono siron par 40 pixel hawa.' } }] },
    { exercise: { task: { en: '**The blue tile** (`.tile`): air of 40 pixels at both ends of the line. You need `padding-inline`.', hi: '**Neeli tile** (`.tile`): line ke dono siron par 40 pixel hawa. Isme `padding-inline` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  padding-inline: 40px;\\n}");', solution: `.tile {
  padding-inline: 40px;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): air of 30 pixels before and 10 after, in page direction. You need `padding-block`.', hi: '**Dak ticket** (`.stamp`): page ki disha mein pehle 30, baad mein 10 pixel hawa. Isme `padding-block` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  padding-block: 30px 10px;\\n}");', solution: `.stamp {
  padding-block: 30px 10px;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): the box moves away from the start of the line by 50 pixels. You need `margin-inline-start`.', hi: '**Badge** (`.badge`): box line ki shuruaat se 50 pixel door. Isme `margin-inline-start` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  margin-inline-start: 50px;\\n}");', solution: `.badge {
  margin-inline-start: 50px;
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): 30 pixels of air above and below, in page direction. You need `margin-block`.', hi: '**Daraaz** (`.drawer`): page ki disha mein upar-neeche 30 pixel hawa. Isme `margin-block` lagega.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  margin-block: 30px;\\n}");', solution: `.drawer {
  margin-block: 30px;
}` } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): a `crimson` bar of 6 pixels at the start of the line.', hi: '**Postcard** (`.postcard`): line ki shuruaat mein 6 pixel ki `crimson` patti.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  border-inline-start: 6px solid crimson;\\n}");', solution: `.postcard {
  border-inline-start: 6px solid crimson;
}`, hint: { en: 'You need `border-inline-start`.', hi: 'Isme `border-inline-start` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): a dashed `teal` line of 4 pixels after the box, in page direction.', hi: '**Tray** (`.tray`): page ki disha mein box ke baad 4 pixel ki dashed `teal` line.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  border-block-end: 4px dashed teal;\\n}");', solution: `.tray {
  border-block-end: 4px dashed teal;
}`, hint: { en: 'You need `border-block-end`.', hi: 'Isme `border-block-end` lagega.' } } },
    { exercise: { task: { en: '**The window** (`.window`): 180 pixels along the line, 100 across it.', hi: '**Khidki** (`.window`): line ke saath 180 pixel, aar-paar 100.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  inline-size: 180px;\\n  block-size: 100px;\\n}");', solution: `.window {
  inline-size: 180px;
  block-size: 100px;
}`, hint: { en: 'You need `inline-size`, `block-size`.', hi: 'Isme `inline-size`, `block-size` lagega.' } } },
    { exercise: { task: { en: '**The crate** (`.crate`): the very first corner is round by 40 pixels.', hi: '**Peti** (`.crate`): sabse pehla kona 40 pixel gol.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: '', test: 'return sheet(".crate {\\n  border-start-start-radius: 40px;\\n}");', solution: `.crate {
  border-start-start-radius: 40px;
}`, hint: { en: 'You need `border-start-start-radius`.', hi: 'Isme `border-start-start-radius` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The poster** (`.poster`): the box moves away from the start of the line by 50 pixels.', hi: '**Khaali jagah bharo.** **Poster** (`.poster`): box line ki shuruaat se 50 pixel door.' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: `.poster {
  ___: 50px;
}`, test: 'return sheet(".poster {\\n  margin-inline-start: 50px;\\n}");', solution: `.poster {
  margin-inline-start: 50px;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The lunch box** (`.lunchbox`): the very first corner is round by 40 pixels.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Tiffin** (`.lunchbox`): sabse pehla kona 40 pixel gol.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: `.lunchbox {
  border-start-start-radius = 40px;
}`, test: 'return sheet(".lunchbox {\\n  border-start-start-radius: 40px;\\n}");', solution: `.lunchbox {
  border-start-start-radius: 40px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The gift box (\`.gift\`): a \`crimson\` bar of 6 pixels at the start of the line
- The ticket (\`.ticket\`): 30 pixels of air above and below, in page direction`, hi: `**Do ek saath.**

- Gift box (\`.gift\`): line ki shuruaat mein 6 pixel ki \`crimson\` patti
- Ticket (\`.ticket\`): page ki disha mein upar-neeche 30 pixel hawa` }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<div class="gift">Open me</div>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".gift {\\n  border-inline-start: 6px solid crimson;\\n}\\n.ticket {\\n  margin-block: 30px;\\n}");', solution: `.gift {
  border-inline-start: 6px solid crimson;
}
.ticket {
  margin-block: 30px;
}` } },
    { en: `| You write | What happens |
|---|---|
| \`min-inline-size: 240px; max-inline-size: 300px\` | along the line at least 240 and at most 300 pixels |
| \`min-block-size: 90px; max-block-size: 200px\` | across the line at least 90 and at most 200 pixels |
| \`padding-inline-start: 50px; padding-inline-end: 10px\` | 50 pixels of air at the start of the line, 10 at its end |
| \`padding-block-start: 24px; padding-block-end: 6px\` | 24 pixels of air before, 6 after, in page direction |
| \`margin-inline-end: 60px\` | 60 pixels of air outside, at the end of the line |
| \`margin-block-start: 20px; margin-block-end: 8px\` | outside 20 pixels before and 8 after |
| \`border-inline: 5px solid gold\` | \`gold\` bars of 5 pixels at both ends of the line |
| \`border-block: 2px solid navy\` | \`navy\` lines of 2 pixels before and after the box |
| \`border-end-end-radius: 36px\` | the very last corner is round by 36 pixels |
| \`border-start-end-radius: 30px; border-end-start-radius: 30px\` | the second and the third corner are round by 30 pixels |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`min-inline-size: 240px; max-inline-size: 300px\` | line ke saath kam se kam 240, zyada se zyada 300 pixel |
| \`min-block-size: 90px; max-block-size: 200px\` | aar-paar kam se kam 90, zyada se zyada 200 pixel |
| \`padding-inline-start: 50px; padding-inline-end: 10px\` | line ki shuruaat mein 50, ant mein 10 pixel hawa |
| \`padding-block-start: 24px; padding-block-end: 6px\` | page ki disha mein pehle 24, baad mein 6 pixel hawa |
| \`margin-inline-end: 60px\` | bahar line ke ant mein 60 pixel hawa |
| \`margin-block-start: 20px; margin-block-end: 8px\` | bahar pehle 20, baad mein 8 pixel |
| \`border-inline: 5px solid gold\` | line ke dono siron par 5 pixel ki \`gold\` patti |
| \`border-block: 2px solid navy\` | box ke pehle aur baad 2 pixel ki \`navy\` line |
| \`border-end-end-radius: 36px\` | sabse aakhri kona 36 pixel gol |
| \`border-start-end-radius: 30px; border-end-start-radius: 30px\` | doosra aur teesra kona 30 pixel gol |` },
    { exercise: { task: { en: '**The blue tile** (`.tile`): along the line at least 240 and at most 300 pixels. You need `min-inline-size`, `max-inline-size`.', hi: '**Neeli tile** (`.tile`): line ke saath kam se kam 240, zyada se zyada 300 pixel. Isme `min-inline-size`, `max-inline-size` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  min-inline-size: 240px;\\n  max-inline-size: 300px;\\n}");', solution: `.tile {
  min-inline-size: 240px;
  max-inline-size: 300px;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): across the line at least 90 and at most 200 pixels. You need `min-block-size`, `max-block-size`.', hi: '**Dak ticket** (`.stamp`): aar-paar kam se kam 90, zyada se zyada 200 pixel. Isme `min-block-size`, `max-block-size` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  min-block-size: 90px;\\n  max-block-size: 200px;\\n}");', solution: `.stamp {
  min-block-size: 90px;
  max-block-size: 200px;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): 50 pixels of air at the start of the line, 10 at its end. You need `padding-inline-start`, `padding-inline-end`.', hi: '**Badge** (`.badge`): line ki shuruaat mein 50, ant mein 10 pixel hawa. Isme `padding-inline-start`, `padding-inline-end` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  padding-inline-start: 50px;\\n  padding-inline-end: 10px;\\n}");', solution: `.badge {
  padding-inline-start: 50px;
  padding-inline-end: 10px;
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): 24 pixels of air before, 6 after, in page direction. You need `padding-block-start`, `padding-block-end`.', hi: '**Daraaz** (`.drawer`): page ki disha mein pehle 24, baad mein 6 pixel hawa. Isme `padding-block-start`, `padding-block-end` lagega.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  padding-block-start: 24px;\\n  padding-block-end: 6px;\\n}");', solution: `.drawer {
  padding-block-start: 24px;
  padding-block-end: 6px;
}` } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): 60 pixels of air outside, at the end of the line. You need `margin-inline-end`.', hi: '**Postcard** (`.postcard`): bahar line ke ant mein 60 pixel hawa. Isme `margin-inline-end` lagega.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  margin-inline-end: 60px;\\n}");', solution: `.postcard {
  margin-inline-end: 60px;
}` } },
    { exercise: { task: { en: '**The tray** (`.tray`): outside 20 pixels before and 8 after.', hi: '**Tray** (`.tray`): bahar pehle 20, baad mein 8 pixel.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  margin-block-start: 20px;\\n  margin-block-end: 8px;\\n}");', solution: `.tray {
  margin-block-start: 20px;
  margin-block-end: 8px;
}`, hint: { en: 'You need `margin-block-start`, `margin-block-end`.', hi: 'Isme `margin-block-start`, `margin-block-end` lagega.' } } },
    { exercise: { task: { en: '**The window** (`.window`): `gold` bars of 5 pixels at both ends of the line.', hi: '**Khidki** (`.window`): line ke dono siron par 5 pixel ki `gold` patti.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  border-inline: 5px solid gold;\\n}");', solution: `.window {
  border-inline: 5px solid gold;
}`, hint: { en: 'You need `border-inline`.', hi: 'Isme `border-inline` lagega.' } } },
    { exercise: { task: { en: '**The crate** (`.crate`): `navy` lines of 2 pixels before and after the box.', hi: '**Peti** (`.crate`): box ke pehle aur baad 2 pixel ki `navy` line.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: '', test: 'return sheet(".crate {\\n  border-block: 2px solid navy;\\n}");', solution: `.crate {
  border-block: 2px solid navy;
}`, hint: { en: 'You need `border-block`.', hi: 'Isme `border-block` lagega.' } } },
    { exercise: { task: { en: '**The poster** (`.poster`): the very last corner is round by 36 pixels.', hi: '**Poster** (`.poster`): sabse aakhri kona 36 pixel gol.' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: '', test: 'return sheet(".poster {\\n  border-end-end-radius: 36px;\\n}");', solution: `.poster {
  border-end-end-radius: 36px;
}`, hint: { en: 'You need `border-end-end-radius`.', hi: 'Isme `border-end-end-radius` lagega.' } } },
    { exercise: { task: { en: '**The lunch box** (`.lunchbox`): the second and the third corner are round by 30 pixels.', hi: '**Tiffin** (`.lunchbox`): doosra aur teesra kona 30 pixel gol.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: '', test: 'return sheet(".lunchbox {\\n  border-start-end-radius: 30px;\\n  border-end-start-radius: 30px;\\n}");', solution: `.lunchbox {
  border-start-end-radius: 30px;
  border-end-start-radius: 30px;
}`, hint: { en: 'You need `border-start-end-radius`, `border-end-start-radius`.', hi: 'Isme `border-start-end-radius`, `border-end-start-radius` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The gift box** (`.gift`): the very last corner is round by 36 pixels.', hi: '**Khaali jagah bharo.** **Gift box** (`.gift`): sabse aakhri kona 36 pixel gol.' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<div class="gift">Open me</div>`, starter: `.gift {
  border-end-end-radius: ___;
}`, test: 'return sheet(".gift {\\n  border-end-end-radius: 36px;\\n}");', solution: `.gift {
  border-end-end-radius: 36px;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The ticket** (`.ticket`): 24 pixels of air before, 6 after, in page direction.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Ticket** (`.ticket`): page ki disha mein pehle 24, baad mein 6 pixel hawa.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: `.ticket {
  padding-block-start: 24px;
  padding-block-end = 6px;
}`, test: 'return sheet(".ticket {\\n  padding-block-start: 24px;\\n  padding-block-end: 6px;\\n}");', solution: `.ticket {
  padding-block-start: 24px;
  padding-block-end: 6px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The blue tile (\`.tile\`): 60 pixels of air outside, at the end of the line
- The stamp (\`.stamp\`): 50 pixels of air at the start of the line, 10 at its end`, hi: `**Do ek saath.**

- Neeli tile (\`.tile\`): bahar line ke ant mein 60 pixel hawa
- Dak ticket (\`.stamp\`): line ki shuruaat mein 50, ant mein 10 pixel hawa` }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".tile {\\n  margin-inline-end: 60px;\\n}\\n.stamp {\\n  padding-inline-start: 50px;\\n  padding-inline-end: 10px;\\n}");', solution: `.tile {
  margin-inline-end: 60px;
}
.stamp {
  padding-inline-start: 50px;
  padding-inline-end: 10px;
}` } },
    { en: 'Every border name can be made longer by the side and by `-width`, `-style` or `-color`: `border-inline-end-color`, `border-block-start-width` and so on.', hi: 'Har border ka naam side aur `-width`, `-style`, `-color` se lamba ho sakta hai: `border-inline-end-color`, `border-block-start-width` waghera.' },
    { exercise: { task: { en: 'One solid border at the end of the line, in three single lines: `border-inline-end-style: solid`, `border-inline-end-width: 6px`, `border-inline-end-color: tomato`.', hi: 'Line ke ant mein ek thos border, teen alag line: `border-inline-end-style: solid`, `border-inline-end-width: 6px`, `border-inline-end-color: tomato`.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  border-inline-end-style: solid;\\n  border-inline-end-width: 6px;\\n  border-inline-end-color: tomato;\\n}");', solution: `.tile {
  border-inline-end-style: solid;
  border-inline-end-width: 6px;
  border-inline-end-color: tomato;
}` } },
    { exercise: { task: { en: 'Before the box a dotted line: `border-block-start-style: dotted`, `-width: 4px`, `-color: seagreen`.', hi: 'Box se pehle dotted line: `border-block-start-style: dotted`, `-width: 4px`, `-color: seagreen`.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  border-block-start-style: dotted;\\n  border-block-start-width: 4px;\\n  border-block-start-color: seagreen;\\n}");', solution: `.tile {
  border-block-start-style: dotted;
  border-block-start-width: 4px;
  border-block-start-color: seagreen;
}` } },
  ],
};
