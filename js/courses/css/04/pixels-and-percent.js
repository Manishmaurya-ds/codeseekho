export default {
  id: 'pixels-and-percent',
  title: { en: 'Pixels and percent', hi: 'Pixel aur percent' },
  blocks: [
    { en: 'A length is a number with a unit, without a space: `20px`. **Pixels** are always the same size. **Percent** depend on the parent: `width: 50%` is half of the box around it. When the parent grows, the child grows, too.', hi: 'Lambai yaani number aur unit, beech mein space nahi: `20px`. **Pixel** hamesha same size. **Percent** parent par: `width: 50%` bahar wale box ka aadha. Parent badhe to bachcha bhi.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { width: 200px; }
.two { width: 50%; }
.three { width: 75%; }
.four { padding: 20px; }
.five { padding: 5%; }
.six { margin-left: 25%; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<main class="show">
<section>
  <code>width: 200px</code>
  <div class="gift one">Open me</div>
</section>
<section>
  <code>width: 50%</code>
  <div class="gift two">Open me</div>
</section>
<section>
  <code>width: 75%</code>
  <div class="gift three">Open me</div>
</section>
<section>
  <code>padding: 20px</code>
  <div class="gift four">Open me</div>
</section>
<section>
  <code>padding: 5%</code>
  <div class="gift five">Open me</div>
</section>
<section>
  <code>margin-left: 25%</code>
  <div class="gift six">Open me</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`width: 200px\` | the box is 200 pixels wide, on every screen |
| \`width: 50%\` | the box is half as wide as its parent |
| \`width: 75%\` | the box takes three quarters of its parent |
| \`padding: 20px\` | there are 20 pixels of air inside, on all sides |
| \`padding: 5%\` | the air inside is a twentieth of the parent's **width**, also above and below |
| \`margin-left: 25%\` | the box starts at a quarter of the parent's width |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`width: 200px\` | box 200 pixel chauda, har screen par |
| \`width: 50%\` | box parent se aadha chauda |
| \`width: 75%\` | box parent ka teen chauthai |
| \`padding: 20px\` | andar charon taraf 20 pixel hawa |
| \`padding: 5%\` | andar ki hawa parent ki **chaudai** ka beeswan hissa, upar-neeche bhi |
| \`margin-left: 25%\` | box parent ki chaudai ke chauthai se shuru |` },
    { quiz: [{ q: { en: 'What does `width: 75%` do?', hi: '`width: 75%` kya karta hai?' }, options: [{ en: 'There are 20 pixels of air inside, on all sides', hi: 'Andar charon taraf 20 pixel hawa' }, { en: `The air inside is a twentieth of the parent's width, also above and below`, hi: 'Andar ki hawa parent ki chaudai ka beeswan hissa, upar-neeche bhi' }, { en: `The box starts at a quarter of the parent's width`, hi: 'Box parent ki chaudai ke chauthai se shuru' }, { en: 'The box takes three quarters of its parent', hi: 'Box parent ka teen chauthai' }], answer: 3, why: { en: '`width: 75%`: the box takes three quarters of its parent.', hi: '`width: 75%`: box parent ka teen chauthai.' } }, { q: { en: 'Which line do you need for this: the box is half as wide as its parent?', hi: 'Iske liye kaunsi line: box parent se aadha chauda?' }, options: ['width: 75%', 'padding: 20px', 'padding: 5%', 'width: 50%'], answer: 3, why: { en: '`width: 50%` is the one. The box is half as wide as its parent.', hi: '`width: 50%` sahi hai. Box parent se aadha chauda.' } }] },
    { exercise: { task: { en: '**The ticket** (`.ticket`): the box is 200 pixels wide, on every screen. You need `width`.', hi: '**Ticket** (`.ticket`): box 200 pixel chauda, har screen par. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  width: 200px;\\n}");', solution: `.ticket {
  width: 200px;
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): the box is half as wide as its parent. You need `width`.', hi: '**Neeli tile** (`.tile`): box parent se aadha chauda. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  width: 50%;\\n}");', solution: `.tile {
  width: 50%;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the box takes three quarters of its parent. You need `width`.', hi: '**Dak ticket** (`.stamp`): box parent ka teen chauthai. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  width: 75%;\\n}");', solution: `.stamp {
  width: 75%;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): there are 20 pixels of air inside, on all sides.', hi: '**Badge** (`.badge`): andar charon taraf 20 pixel hawa.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  padding: 20px;\\n}");', solution: `.badge {
  padding: 20px;
}`, hint: { en: 'You need `padding`.', hi: 'Isme `padding` lagega.' } } },
    { exercise: { task: { en: `**The drawer** (\`.drawer\`): the air inside is a twentieth of the parent's **width**, also above and below.`, hi: '**Daraaz** (`.drawer`): andar ki hawa parent ki **chaudai** ka beeswan hissa, upar-neeche bhi.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  padding: 5%;\\n}");', solution: `.drawer {
  padding: 5%;
}`, hint: { en: 'You need `padding`.', hi: 'Isme `padding` lagega.' } } },
    { exercise: { task: { en: `**The postcard** (\`.postcard\`): the box starts at a quarter of the parent's width.`, hi: '**Postcard** (`.postcard`): box parent ki chaudai ke chauthai se shuru.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  margin-left: 25%;\\n}");', solution: `.postcard {
  margin-left: 25%;
}`, hint: { en: 'You need `margin-left`.', hi: 'Isme `margin-left` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The tray** (`.tray`): the box is 200 pixels wide, on every screen.', hi: '**Khaali jagah bharo.** **Tray** (`.tray`): box 200 pixel chauda, har screen par.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="tray">Tea for two</div>`, starter: `.tray {
  width: ___;
}`, test: 'return sheet(".tray {\\n  width: 200px;\\n}");', solution: `.tray {
  width: 200px;
}` } },
    { exercise: { task: { en: `**One mistake is hiding in this code. Find it.** **The window** (\`.window\`): the box starts at a quarter of the parent's width.`, hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Khidki** (`.window`): box parent ki chaudai ke chauthai se shuru.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: `.window {
  margin-left: "25%";
}`, test: 'return sheet(".window {\\n  margin-left: 25%;\\n}");', solution: `.window {
  margin-left: 25%;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The crate (\`.crate\`): the air inside is a twentieth of the parent's **width**, also above and below
- The poster (\`.poster\`): the box takes three quarters of its parent`, hi: `**Do ek saath.**

- Peti (\`.crate\`): andar ki hawa parent ki **chaudai** ka beeswan hissa, upar-neeche bhi
- Poster (\`.poster\`): box parent ka teen chauthai` }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>
<div class="poster">Swap your old books</div>`, starter: '', test: 'return sheet(".crate {\\n  padding: 5%;\\n}\\n.poster {\\n  width: 75%;\\n}");', solution: `.crate {
  padding: 5%;
}
.poster {
  width: 75%;
}` } },
    { warn: { en: '`height: 50%` often does nothing: percent of what? The parent has no fixed height, it grows with its content. Use `vh` or Flex and Grid instead.', hi: '`height: 50%` aksar kuch nahi karta: kiska percent? Parent ki height fix nahi, content se badhti hai. `vh` ya Flex, Grid lo.' } },
    { quiz: [{ q: { en: 'The parent is 400 pixels wide. How wide is a child with `width: 25%`?', hi: 'Parent 400 pixel. `width: 25%` wala bachcha kitna chauda?' }, options: [{ en: '25 pixels', hi: '25 pixel' }, { en: '100 pixels', hi: '100 pixel' }, { en: '400 pixels', hi: '400 pixel' }], answer: 1, why: { en: 'A quarter of 400.', hi: '400 ka chauthai.' } }] },
  ],
};
