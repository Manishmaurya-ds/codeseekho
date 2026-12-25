export default {
  id: 'maths-functions',
  title: { en: 'Rounding, remainders, roots and waves', hi: 'Round, bacha hua, root aur waves' },
  blocks: [
    { en: `CSS can do real maths, even without JavaScript:

| Function | Result |
|---|---|
| \`round(x, step)\` | to the nearest step; also \`round(up, …)\`, \`round(down, …)\`, \`round(to-zero, …)\` |
| \`mod(a, b)\`, \`rem(a, b)\` | what is left after dividing |
| \`abs(x)\`, \`sign(x)\` | without the minus; only the sign (−1, 0, 1) |
| \`pow(a, b)\`, \`sqrt(x)\`, \`hypot(a, b)\` | power, root, long side of a triangle |
| \`exp(x)\`, \`log(x, base)\` | the exponential function and its opposite |
| \`sin()\`, \`cos()\`, \`tan()\`, \`asin()\`, \`acos()\`, \`atan()\`, \`atan2()\` | circles and waves |

And the constants \`pi\`, \`e\`, \`infinity\`.`, hi: `CSS asli maths karta hai, JavaScript ke bina:

| Function | Nateeja |
|---|---|
| \`round(x, step)\` | sabse paas ke step par; \`round(up, …)\`, \`round(down, …)\`, \`round(to-zero, …)\` bhi |
| \`mod(a, b)\`, \`rem(a, b)\` | bhaag ke baad jo bacha |
| \`abs(x)\`, \`sign(x)\` | bina minus; sirf nishaan (−1, 0, 1) |
| \`pow(a, b)\`, \`sqrt(x)\`, \`hypot(a, b)\` | power, root, trikon ki lambi side |
| \`exp(x)\`, \`log(x, base)\` | exponential function aur uska ulta |
| \`sin()\`, \`cos()\`, \`tan()\`, \`asin()\`, \`acos()\`, \`atan()\`, \`atan2()\` | gole aur waves |

Aur constants \`pi\`, \`e\`, \`infinity\`.` },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { width: round(down, 100%, 50px); }
.two { width: round(up, 163px, 20px); }
.three { width: calc(100px + mod(47px, 10px)); }
.four { width: calc(100px + rem(47px, 10px) * 10); }
.five { width: abs(-180px); }
.six { width: calc(50px * sqrt(16)); }
.seven { width: calc(1px * pow(2, 7)); }
.eight { width: hypot(120px, 160px); }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
}
</style>
<main class="show">
<section>
  <code>width: round(down, 100%, 50px)</code>
  <div class="lunchbox one">Lemon rice</div>
</section>
<section>
  <code>width: round(up, 163px, 20px)</code>
  <div class="lunchbox two">Lemon rice</div>
</section>
<section>
  <code>width: calc(100px + mod(47px, 10px))</code>
  <div class="lunchbox three">Lemon rice</div>
</section>
<section>
  <code>width: calc(100px + rem(47px, 10px) * 10)</code>
  <div class="lunchbox four">Lemon rice</div>
</section>
<section>
  <code>width: abs(-180px)</code>
  <div class="lunchbox five">Lemon rice</div>
</section>
<section>
  <code>width: calc(50px * sqrt(16))</code>
  <div class="lunchbox six">Lemon rice</div>
</section>
<section>
  <code>width: calc(1px * pow(2, 7))</code>
  <div class="lunchbox seven">Lemon rice</div>
</section>
<section>
  <code>width: hypot(120px, 160px)</code>
  <div class="lunchbox eight">Lemon rice</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`width: round(down, 100%, 50px)\` | the width is the full one, rounded down to steps of 50 pixels |
| \`width: round(up, 163px, 20px)\` | 163 pixels, rounded up to a multiple of 20 |
| \`width: calc(100px + mod(47px, 10px))\` | 100 pixels plus what is left of 47 when tens are taken away |
| \`width: calc(100px + rem(47px, 10px) * 10)\` | 100 pixels plus ten times the remainder of 47 by 10 |
| \`width: abs(-180px)\` | 180 pixels, the minus is taken away |
| \`width: calc(50px * sqrt(16))\` | 50 pixels times the root of 16 |
| \`width: calc(1px * pow(2, 7))\` | 2 to the power of 7 pixels, that is 128 |
| \`width: hypot(120px, 160px)\` | the long side of a triangle with 120 and 160 pixels: 200 |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`width: round(down, 100%, 50px)\` | chaudai poori, 50 pixel ke step par neeche round |
| \`width: round(up, 163px, 20px)\` | 163 pixel, 20 ke multiple par upar round |
| \`width: calc(100px + mod(47px, 10px))\` | 100 pixel aur 47 mein se das-das hatakar jo bacha |
| \`width: calc(100px + rem(47px, 10px) * 10)\` | 100 pixel aur 47 ÷ 10 ke bache ka das guna |
| \`width: abs(-180px)\` | 180 pixel, minus hata diya |
| \`width: calc(50px * sqrt(16))\` | 50 pixel guna 16 ka root |
| \`width: calc(1px * pow(2, 7))\` | 2 ki power 7 pixel, yaani 128 |
| \`width: hypot(120px, 160px)\` | 120 aur 160 pixel wale trikon ki lambi side: 200 |` },
    { quiz: [{ q: { en: 'What does `width: calc(1px * pow(2, 7))` do?', hi: '`width: calc(1px * pow(2, 7))` kya karta hai?' }, options: [{ en: '2 to the power of 7 pixels, that is 128', hi: '2 ki power 7 pixel, yaani 128' }, { en: 'The long side of a triangle with 120 and 160 pixels: 200', hi: '120 aur 160 pixel wale trikon ki lambi side: 200' }, { en: 'The width is the full one, rounded down to steps of 50 pixels', hi: 'Chaudai poori, 50 pixel ke step par neeche round' }, { en: '163 pixels, rounded up to a multiple of 20', hi: '163 pixel, 20 ke multiple par upar round' }], answer: 0, why: { en: '`width: calc(1px * pow(2, 7))`: 2 to the power of 7 pixels, that is 128.', hi: '`width: calc(1px * pow(2, 7))`: 2 ki power 7 pixel, yaani 128.' } }, { q: { en: 'Which line do you need for this: 163 pixels, rounded up to a multiple of 20?', hi: 'Iske liye kaunsi line: 163 pixel, 20 ke multiple par upar round?' }, options: ['width: round(up, 163px, 20px)', 'width: calc(100px + mod(47px, 10px))', 'width: calc(100px + rem(47px, 10px) * 10)', 'width: abs(-180px)'], answer: 0, why: { en: '`width: round(up, 163px, 20px)` is the one. 163 pixels, rounded up to a multiple of 20.', hi: '`width: round(up, 163px, 20px)` sahi hai. 163 pixel, 20 ke multiple par upar round.' } }] },
    { exercise: { task: { en: '**The gift box** (`.gift`): the width is the full one, rounded down to steps of 50 pixels. You need `width`.', hi: '**Gift box** (`.gift`): chaudai poori, 50 pixel ke step par neeche round. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".gift {\\n  width: round(down, 100%, 50px);\\n}");', solution: `.gift {
  width: round(down, 100%, 50px);
}` } },
    { exercise: { task: { en: '**The ticket** (`.ticket`): 163 pixels, rounded up to a multiple of 20. You need `width`.', hi: '**Ticket** (`.ticket`): 163 pixel, 20 ke multiple par upar round. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  width: round(up, 163px, 20px);\\n}");', solution: `.ticket {
  width: round(up, 163px, 20px);
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): 100 pixels plus what is left of 47 when tens are taken away. You need `width`.', hi: '**Neeli tile** (`.tile`): 100 pixel aur 47 mein se das-das hatakar jo bacha. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  width: calc(100px + mod(47px, 10px));\\n}");', solution: `.tile {
  width: calc(100px + mod(47px, 10px));
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): 100 pixels plus ten times the remainder of 47 by 10. You need `width`.', hi: '**Dak ticket** (`.stamp`): 100 pixel aur 47 ÷ 10 ke bache ka das guna. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  width: calc(100px + rem(47px, 10px) * 10);\\n}");', solution: `.stamp {
  width: calc(100px + rem(47px, 10px) * 10);
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): 180 pixels, the minus is taken away.', hi: '**Badge** (`.badge`): 180 pixel, minus hata diya.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  width: abs(-180px);\\n}");', solution: `.badge {
  width: abs(-180px);
}`, hint: { en: 'You need `width`.', hi: 'Isme `width` lagega.' } } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): 50 pixels times the root of 16.', hi: '**Daraaz** (`.drawer`): 50 pixel guna 16 ka root.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  width: calc(50px * sqrt(16));\\n}");', solution: `.drawer {
  width: calc(50px * sqrt(16));
}`, hint: { en: 'You need `width`.', hi: 'Isme `width` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): 2 to the power of 7 pixels, that is 128.', hi: '**Postcard** (`.postcard`): 2 ki power 7 pixel, yaani 128.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  width: calc(1px * pow(2, 7));\\n}");', solution: `.postcard {
  width: calc(1px * pow(2, 7));
}`, hint: { en: 'You need `width`.', hi: 'Isme `width` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): the long side of a triangle with 120 and 160 pixels: 200.', hi: '**Tray** (`.tray`): 120 aur 160 pixel wale trikon ki lambi side: 200.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  width: hypot(120px, 160px);\\n}");', solution: `.tray {
  width: hypot(120px, 160px);
}`, hint: { en: 'You need `width`.', hi: 'Isme `width` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The window** (`.window`): 163 pixels, rounded up to a multiple of 20.', hi: '**Khaali jagah bharo.** **Khidki** (`.window`): 163 pixel, 20 ke multiple par upar round.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: `.window {
  width: ___;
}`, test: 'return sheet(".window {\\n  width: round(up, 163px, 20px);\\n}");', solution: `.window {
  width: round(up, 163px, 20px);
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The crate** (`.crate`): 50 pixels times the root of 16.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Peti** (`.crate`): 50 pixel guna 16 ka root.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: `crate {
  width: calc(50px * sqrt(16));
}`, test: 'return sheet(".crate {\\n  width: calc(50px * sqrt(16));\\n}");', solution: `.crate {
  width: calc(50px * sqrt(16));
}` } },
    { exercise: { task: { en: `**Two at once.**

- The poster (\`.poster\`): 2 to the power of 7 pixels, that is 128
- The lunch box (\`.lunchbox\`): the long side of a triangle with 120 and 160 pixels: 200`, hi: `**Do ek saath.**

- Poster (\`.poster\`): 2 ki power 7 pixel, yaani 128
- Tiffin (\`.lunchbox\`): 120 aur 160 pixel wale trikon ki lambi side: 200` }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
}
</style>
<div class="poster">Swap your old books</div>
<div class="lunchbox">Lemon rice</div>`, starter: '', test: 'return sheet(".poster {\\n  width: calc(1px * pow(2, 7));\\n}\\n.lunchbox {\\n  width: hypot(120px, 160px);\\n}");', solution: `.poster {
  width: calc(1px * pow(2, 7));
}
.lunchbox {
  width: hypot(120px, 160px);
}` } },
    { title: { en: 'Eight dots on a circle, placed with sine and cosine', hi: 'Gole par aath dots, sine aur cosine se rakhe' }, code: `<style>
  .clock { position: relative; width: 240px; height: 240px; margin: 20px auto; }
  .clock i {
    --angle: calc(var(--n) * 45deg);
    position: absolute;
    left: calc(110px + cos(var(--angle)) * 100px);
    top: calc(110px + sin(var(--angle)) * 100px);
    width: 20px; height: 20px;
    border-radius: 50%;
    background: hsl(var(--angle) 80% 55%);
  }
</style>
<div class="clock">
  <i style="--n: 0"></i><i style="--n: 1"></i><i style="--n: 2"></i><i style="--n: 3"></i>
  <i style="--n: 4"></i><i style="--n: 5"></i><i style="--n: 6"></i><i style="--n: 7"></i>
</div>`, lang: 'html' },
    { how: { en: `1. Every dot has its number \`--n\`. Times 45 degrees gives its angle on the circle.
2. \`cos\` says how far to the right, \`sin\` how far down; \`100px\` is the radius of the circle.
3. The same angle also gives the colour.`, hi: `1. Har dot ka number \`--n\`. 45 degree se guna karo to gole par kon.
2. \`cos\` batata hai kitna right, \`sin\` kitna neeche; \`100px\` gole ka radius.
3. Wahi kon rang bhi deta hai.` } },
    { en: `| You write | What happens |
|---|---|
| \`rotate: atan2(40px, 80px)\` | the box leans exactly like a hill that rises 40 pixels on 80 |
| \`translate: calc(sin(90deg) * 60px)\` | the box moves to the right by the sine of 90 degrees times 60 pixels |
| \`rotate: asin(0.5)\` | the box is turned by the angle whose sine is 0.5 (30 degrees) |
| \`rotate: acos(0.5)\` | the box is turned by the angle whose cosine is 0.5 (60 degrees) |
| \`rotate: atan(1)\` | the box is turned by the angle whose tangent is 1 (45 degrees) |
| \`width: calc(100px * tan(60deg))\` | 100 pixels times the tangent of 60 degrees |
| \`width: calc(60px * exp(1))\` | 60 pixels times e, about 163 |
| \`width: calc(50px * log(8, 2))\` | 50 pixels times "2 to the power of what is 8", that is 3 |
| \`translate: calc(sign(-7) * 30px)\` | the box moves by 30 pixels in the direction of the sign of −7, to the left |
| \`width: calc(20px * pi * 2)\` | the box is as long as a circle with a radius of 20 pixels is round |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`rotate: atan2(40px, 80px)\` | box us pahaadi jitna jhuka jo 80 par 40 pixel chadhti hai |
| \`translate: calc(sin(90deg) * 60px)\` | box 90 degree ke sine guna 60 pixel right khiske |
| \`rotate: asin(0.5)\` | box us kon par ghooma jiska sine 0.5 hai (30 degree) |
| \`rotate: acos(0.5)\` | box us kon par ghooma jiska cosine 0.5 hai (60 degree) |
| \`rotate: atan(1)\` | box us kon par ghooma jiska tangent 1 hai (45 degree) |
| \`width: calc(100px * tan(60deg))\` | 100 pixel guna 60 degree ka tangent |
| \`width: calc(60px * exp(1))\` | 60 pixel guna e, lagbhag 163 |
| \`width: calc(50px * log(8, 2))\` | 50 pixel guna "2 ki kaunsi power 8 hai", yaani 3 |
| \`translate: calc(sign(-7) * 30px)\` | box −7 ke nishaan ki disha mein 30 pixel, yaani left |
| \`width: calc(20px * pi * 2)\` | box itna lamba jitna 20 pixel radius wale gole ka ghera |` },
    { exercise: { task: { en: '**The gift box** (`.gift`): the box leans exactly like a hill that rises 40 pixels on 80. You need `rotate`.', hi: '**Gift box** (`.gift`): box us pahaadi jitna jhuka jo 80 par 40 pixel chadhti hai. Isme `rotate` lagega.' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".gift {\\n  rotate: atan2(40px, 80px);\\n}");', solution: `.gift {
  rotate: atan2(40px, 80px);
}` } },
    { exercise: { task: { en: '**The ticket** (`.ticket`): the box moves to the right by the sine of 90 degrees times 60 pixels. You need `translate`.', hi: '**Ticket** (`.ticket`): box 90 degree ke sine guna 60 pixel right khiske. Isme `translate` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  translate: calc(sin(90deg) * 60px);\\n}");', solution: `.ticket {
  translate: calc(sin(90deg) * 60px);
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): the box is turned by the angle whose sine is 0.5 (30 degrees). You need `rotate`.', hi: '**Neeli tile** (`.tile`): box us kon par ghooma jiska sine 0.5 hai (30 degree). Isme `rotate` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  rotate: asin(0.5);\\n}");', solution: `.tile {
  rotate: asin(0.5);
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the box is turned by the angle whose cosine is 0.5 (60 degrees). You need `rotate`.', hi: '**Dak ticket** (`.stamp`): box us kon par ghooma jiska cosine 0.5 hai (60 degree). Isme `rotate` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  rotate: acos(0.5);\\n}");', solution: `.stamp {
  rotate: acos(0.5);
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): the box is turned by the angle whose tangent is 1 (45 degrees). You need `rotate`.', hi: '**Badge** (`.badge`): box us kon par ghooma jiska tangent 1 hai (45 degree). Isme `rotate` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  rotate: atan(1);\\n}");', solution: `.badge {
  rotate: atan(1);
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): 100 pixels times the tangent of 60 degrees.', hi: '**Daraaz** (`.drawer`): 100 pixel guna 60 degree ka tangent.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  width: calc(100px * tan(60deg));\\n}");', solution: `.drawer {
  width: calc(100px * tan(60deg));
}`, hint: { en: 'You need `width`.', hi: 'Isme `width` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): 60 pixels times e, about 163.', hi: '**Postcard** (`.postcard`): 60 pixel guna e, lagbhag 163.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  width: calc(60px * exp(1));\\n}");', solution: `.postcard {
  width: calc(60px * exp(1));
}`, hint: { en: 'You need `width`.', hi: 'Isme `width` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): 50 pixels times "2 to the power of what is 8", that is 3.', hi: '**Tray** (`.tray`): 50 pixel guna "2 ki kaunsi power 8 hai", yaani 3.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  width: calc(50px * log(8, 2));\\n}");', solution: `.tray {
  width: calc(50px * log(8, 2));
}`, hint: { en: 'You need `width`.', hi: 'Isme `width` lagega.' } } },
    { exercise: { task: { en: '**The window** (`.window`): the box moves by 30 pixels in the direction of the sign of −7, to the left.', hi: '**Khidki** (`.window`): box −7 ke nishaan ki disha mein 30 pixel, yaani left.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  translate: calc(sign(-7) * 30px);\\n}");', solution: `.window {
  translate: calc(sign(-7) * 30px);
}`, hint: { en: 'You need `translate`.', hi: 'Isme `translate` lagega.' } } },
    { exercise: { task: { en: '**The crate** (`.crate`): the box is as long as a circle with a radius of 20 pixels is round.', hi: '**Peti** (`.crate`): box itna lamba jitna 20 pixel radius wale gole ka ghera.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: '', test: 'return sheet(".crate {\\n  width: calc(20px * pi * 2);\\n}");', solution: `.crate {
  width: calc(20px * pi * 2);
}`, hint: { en: 'You need `width`.', hi: 'Isme `width` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The poster** (`.poster`): the box is turned by the angle whose sine is 0.5 (30 degrees).', hi: '**Khaali jagah bharo.** **Poster** (`.poster`): box us kon par ghooma jiska sine 0.5 hai (30 degree).' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: `.poster {
  rotate: ___;
}`, test: 'return sheet(".poster {\\n  rotate: asin(0.5);\\n}");', solution: `.poster {
  rotate: asin(0.5);
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The lunch box** (`.lunchbox`): 50 pixels times "2 to the power of what is 8", that is 3.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Tiffin** (`.lunchbox`): 50 pixel guna "2 ki kaunsi power 8 hai", yaani 3.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: `.lunchbox {
  width calc(50px * log(8, 2));
}`, test: 'return sheet(".lunchbox {\\n  width: calc(50px * log(8, 2));\\n}");', solution: `.lunchbox {
  width: calc(50px * log(8, 2));
}` } },
    { exercise: { task: { en: `**Two at once.**

- The gift box (\`.gift\`): the box leans exactly like a hill that rises 40 pixels on 80
- The ticket (\`.ticket\`): the box is as long as a circle with a radius of 20 pixels is round`, hi: `**Do ek saath.**

- Gift box (\`.gift\`): box us pahaadi jitna jhuka jo 80 par 40 pixel chadhti hai
- Ticket (\`.ticket\`): box itna lamba jitna 20 pixel radius wale gole ka ghera` }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<div class="gift">Open me</div>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".gift {\\n  rotate: atan2(40px, 80px);\\n}\\n.ticket {\\n  width: calc(20px * pi * 2);\\n}");', solution: `.gift {
  rotate: atan2(40px, 80px);
}
.ticket {
  width: calc(20px * pi * 2);
}` } },
  ],
};
