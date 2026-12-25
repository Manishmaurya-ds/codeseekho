export default {
  id: 'background-boxes',
  title: { en: 'How far does the ground reach?', hi: 'Zameen kahan tak?' },
  blocks: [
    { en: 'The ground normally reaches under the border. `background-clip` says where it ends: `border-box`, `padding-box`, `content-box`, or even `text`: then only the letters show it! `background-origin` says from where the picture is measured. `background-attachment: fixed` nails it to the window.', hi: 'Zameen normally border ke neeche tak jaati hai. `background-clip` batata hai kahan khatam: `border-box`, `padding-box`, `content-box`, ya `text`: tab sirf akshar use dikhate hain! `background-origin`: picture kahan se naapi jaaye. `background-attachment: fixed` use window par keel deta hai.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one {
  background: linear-gradient(90deg, crimson, orange);
  background-clip: text;
  color: transparent;
}
.two {
  border: 10px dashed teal;
  background-clip: padding-box;
}
.three { padding: 20px; background-clip: content-box; }
.four {
  background: url(photos/sea.jpg) center / cover;
  background-clip: text;
  color: transparent;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .event-title { margin: 0; padding: 24px; font: 900 36px/1.05 system-ui; background: #ffe0ea; color: #7a1039; border-radius: 6px; }
}
</style>
<main class="show">
<section>
  <code>background: linear-gradient(90deg, crimson, orange); background-clip: text; color: transparent</code>
  <h1 class="event-title one">Night of the paper boats</h1>
</section>
<section>
  <code>border: 10px dashed teal; background-clip: padding-box</code>
  <h1 class="event-title two">Night of the paper boats</h1>
</section>
<section>
  <code>padding: 20px; background-clip: content-box</code>
  <h1 class="event-title three">Night of the paper boats</h1>
</section>
<section>
  <code>background: url(photos/sea.jpg) center / cover; background-clip: text; color: transparent</code>
  <h1 class="event-title four">Night of the paper boats</h1>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`background: linear-gradient(90deg, crimson, orange); background-clip: text; color: transparent\` | the letters themselves show a gradient from \`crimson\` to \`orange\`, from left to right (90deg) |
| \`border: 10px dashed teal; background-clip: padding-box\` | a dashed \`teal\` border of 10 pixels, and the ground ends before it |
| \`padding: 20px; background-clip: content-box\` | 20 pixels of air, and the ground is only behind the text |
| \`background: url(photos/sea.jpg) center / cover; background-clip: text; color: transparent\` | the letters are windows to the photo of the sea (\`photos/sea.jpg\`, middle, cover) |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`background: linear-gradient(90deg, crimson, orange); background-clip: text; color: transparent\` | akshar khud gradient dikhate hain, \`crimson\` se \`orange\`, left se right (90deg) |
| \`border: 10px dashed teal; background-clip: padding-box\` | 10 pixel ka dashed \`teal\` border, zameen uske pehle khatam |
| \`padding: 20px; background-clip: content-box\` | 20 pixel hawa, zameen sirf text ke peeche |
| \`background: url(photos/sea.jpg) center / cover; background-clip: text; color: transparent\` | akshar samundar ki photo ki khidki (\`photos/sea.jpg\`, beech, cover) |` },
    { quiz: [{ q: { en: 'What does `background: url(photos/sea.jpg) center / cover; background-clip: text; color: transparent` do?', hi: '`background: url(photos/sea.jpg) center / cover; background-clip: text; color: transparent` kya karta hai?' }, options: [{ en: 'The letters are windows to the photo of the sea (`photos/sea.jpg`, middle, cover)', hi: 'Akshar samundar ki photo ki khidki (`photos/sea.jpg`, beech, cover)' }, { en: 'The letters themselves show a gradient from `crimson` to `orange`, from left to right (90deg)', hi: 'Akshar khud gradient dikhate hain, `crimson` se `orange`, left se right (90deg)' }, { en: 'A dashed `teal` border of 10 pixels, and the ground ends before it', hi: '10 pixel ka dashed `teal` border, zameen uske pehle khatam' }, { en: '20 pixels of air, and the ground is only behind the text', hi: '20 pixel hawa, zameen sirf text ke peeche' }], answer: 0, why: { en: '`background: url(photos/sea.jpg) center / cover; background-clip: text; color: transparent`: the letters are windows to the photo of the sea (`photos/sea.jpg`, middle, cover).', hi: '`background: url(photos/sea.jpg) center / cover; background-clip: text; color: transparent`: akshar samundar ki photo ki khidki (`photos/sea.jpg`, beech, cover).' } }, { q: { en: 'Which line do you need for this: the letters themselves show a gradient from `crimson` to `orange`, from left to right (90deg)?', hi: 'Iske liye kaunsi line: akshar khud gradient dikhate hain, `crimson` se `orange`, left se right (90deg)?' }, options: ['background: linear-gradient(90deg, crimson, orange); background-clip: text; color: transparent', 'border: 10px dashed teal; background-clip: padding-box', 'padding: 20px; background-clip: content-box', 'background: url(photos/sea.jpg) center / cover; background-clip: text; color: transparent'], answer: 0, why: { en: '`background: linear-gradient(90deg, crimson, orange); background-clip: text; color: transparent` is the one. The letters themselves show a gradient from `crimson` to `orange`, from left to right (90deg).', hi: '`background: linear-gradient(90deg, crimson, orange); background-clip: text; color: transparent` sahi hai. Akshar khud gradient dikhate hain, `crimson` se `orange`, left se right (90deg).' } }] },
    { exercise: { task: { en: '**The title of the book** (`.book-title`): the letters themselves show a gradient from `crimson` to `orange`, from left to right (90deg). You need `background`, `background-clip`, `color`.', hi: '**Book ka title** (`.book-title`): akshar khud gradient dikhate hain, `crimson` se `orange`, left se right (90deg). Isme `background`, `background-clip`, `color` lagega.' }, html: `<style data-cs>
@layer base {
  .book-title { margin: 0; padding: 30px 24px; font: 600 34px/1.15 Georgia, serif; background: #f0ead9; color: #38290b; }
}
</style>
<h1 class="book-title">The lift that only went up</h1>`, starter: '', test: 'return sheet(".book-title {\\n  background: linear-gradient(90deg, crimson, orange);\\n  background-clip: text;\\n  color: transparent;\\n}");', solution: `.book-title {
  background: linear-gradient(90deg, crimson, orange);
  background-clip: text;
  color: transparent;
}` } },
    { exercise: { task: { en: '**The name of the club** (`.club-title`): a dashed `teal` border of 10 pixels, and the ground ends before it. You need `border`, `background-clip`.', hi: '**Club ka naam** (`.club-title`): 10 pixel ka dashed `teal` border, zameen uske pehle khatam. Isme `border`, `background-clip` lagega.' }, html: `<style data-cs>
@layer base {
  .club-title { margin: 0; padding: 22px; font: 800 32px/1.1 system-ui; background: #1d6fd1; color: white; border-radius: 14px; }
}
</style>
<h2 class="club-title">Early Swimmers</h2>`, starter: '', test: 'return sheet(".club-title {\\n  border: 10px dashed teal;\\n  background-clip: padding-box;\\n}");', solution: `.club-title {
  border: 10px dashed teal;
  background-clip: padding-box;
}` } },
    { exercise: { task: { en: '**The title of the film** (`.film-title`): 20 pixels of air, and the ground is only behind the text.', hi: '**Film ka title** (`.film-title`): 20 pixel hawa, zameen sirf text ke peeche.' }, html: `<style data-cs>
@layer base {
  .film-title { margin: 0; padding: 30px; font: 900 46px/1 system-ui; background: #160709; color: #ff5c5c; }
}
</style>
<h1 class="film-title">Red Thread</h1>`, starter: '', test: 'return sheet(".film-title {\\n  padding: 20px;\\n  background-clip: content-box;\\n}");', solution: `.film-title {
  padding: 20px;
  background-clip: content-box;
}`, hint: { en: 'You need `padding`, `background-clip`.', hi: 'Isme `padding`, `background-clip` lagega.' } } },
    { exercise: { task: { en: '**The heading of the menu** (`.menu-title`): the letters are windows to the photo of the sea (`photos/sea.jpg`, middle, cover).', hi: '**Menu ki heading** (`.menu-title`): akshar samundar ki photo ki khidki (`photos/sea.jpg`, beech, cover).' }, html: `<style data-cs>
@layer base {
  .menu-title { margin: 0; padding: 20px; font: 700 30px/1.2 system-ui; background: #fff1dc; color: #6b3500; border-radius: 12px; }
}
</style>
<h2 class="menu-title">Hot, cold, sweet</h2>`, starter: '', test: 'return sheet(".menu-title {\\n  background: url(photos/sea.jpg) center / cover;\\n  background-clip: text;\\n  color: transparent;\\n}");', solution: `.menu-title {
  background: url(photos/sea.jpg) center / cover;
  background-clip: text;
  color: transparent;
}`, hint: { en: 'You need `background`, `background-clip`, `color`.', hi: 'Isme `background`, `background-clip`, `color` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The sale sign** (`.sale-title`): the letters themselves show a gradient from `crimson` to `orange`, from left to right (90deg).', hi: '**Khaali jagah bharo.** **Sale ka board** (`.sale-title`): akshar khud gradient dikhate hain, `crimson` se `orange`, left se right (90deg).' }, html: `<style data-cs>
@layer base {
  .sale-title { margin: 0; padding: 24px; font: 900 40px/1 system-ui; background: #ffd400; color: #1a1a1a; }
}
</style>
<h1 class="sale-title">Everything must dance</h1>`, starter: `.sale-title {
  background: linear-gradient(90deg, crimson, orange);
  background-clip: text;
  ___: transparent;
}`, test: 'return sheet(".sale-title {\\n  background: linear-gradient(90deg, crimson, orange);\\n  background-clip: text;\\n  color: transparent;\\n}");', solution: `.sale-title {
  background: linear-gradient(90deg, crimson, orange);
  background-clip: text;
  color: transparent;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The big title** (`.hero-title`): the letters are windows to the photo of the sea (`photos/sea.jpg`, middle, cover).', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Bada title** (`.hero-title`): akshar samundar ki photo ki khidki (`photos/sea.jpg`, beech, cover).' }, html: `<style data-cs>
@layer base {
  .hero-title { margin: 0; padding: 24px; font: 800 38px/1.1 system-ui; background: #dff1f7; color: #0b3c4d; border-radius: 18px; }
}
</style>
<h1 class="hero-title">Slow boats to Kochi</h1>`, starter: `.hero-title {
  background: url(photos/sea.jpg) center / cover;
  background-clip: text;
  color = transparent;
}`, test: 'return sheet(".hero-title {\\n  background: url(photos/sea.jpg) center / cover;\\n  background-clip: text;\\n  color: transparent;\\n}");', solution: `.hero-title {
  background: url(photos/sea.jpg) center / cover;
  background-clip: text;
  color: transparent;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The name of the shop (\`.shop-title\`): 20 pixels of air, and the ground is only behind the text
- The title of the evening (\`.event-title\`): the letters are windows to the photo of the sea (\`photos/sea.jpg\`, middle, cover)`, hi: `**Do ek saath.**

- Dukaan ka naam (\`.shop-title\`): 20 pixel hawa, zameen sirf text ke peeche
- Shaam ka title (\`.event-title\`): akshar samundar ki photo ki khidki (\`photos/sea.jpg\`, beech, cover)` }, html: `<style data-cs>
@layer base {
  .shop-title { margin: 0; padding: 26px; font: 700 34px/1.1 Georgia, serif; background: #201a2b; color: #ffe2a8; }
  .event-title { margin: 0; padding: 24px; font: 900 36px/1.05 system-ui; background: #ffe0ea; color: #7a1039; border-radius: 6px; }
}
</style>
<h1 class="shop-title">Lamp and Moth</h1>
<h1 class="event-title">Night of the paper boats</h1>`, starter: '', test: 'return sheet(".shop-title {\\n  padding: 20px;\\n  background-clip: content-box;\\n}\\n.event-title {\\n  background: url(photos/sea.jpg) center / cover;\\n  background-clip: text;\\n  color: transparent;\\n}");', solution: `.shop-title {
  padding: 20px;
  background-clip: content-box;
}
.event-title {
  background: url(photos/sea.jpg) center / cover;
  background-clip: text;
  color: transparent;
}` } },
    { exercise: { task: { en: '`.deep`: photo `photos/stars.jpg`, and while you scroll inside, the photo stays still in the window (`fixed`).', hi: '`.deep`: photo `photos/stars.jpg`, andar scroll karo to photo window mein ruki rahe (`fixed`).' }, html: `<style data-cs>
@layer base {
  .deep { height: 170px; overflow: auto; padding: 20px; color: white; }
  .tag { padding: 24px; border: 12px solid rgb(0 0 0 / 25%); }
}
</style>
<section class="deep"><h2>Scroll in me</h2><p>One</p><p>Two</p><p>Three</p><p>Four</p></section>
<div class="tag">Framed</div>`, starter: '', test: 'return sheet(".deep {\\n  background-image: url(\\"photos/stars.jpg\\");\\n  background-attachment: fixed;\\n}");', solution: `.deep {
  background-image: url("photos/stars.jpg");
  background-attachment: fixed;
}` } },
    { exercise: { task: { en: 'Now the photo should scroll **with the text** of the box: `local`.', hi: 'Ab photo box ke **text ke saath** scroll ho: `local`.' }, html: `<style data-cs>
@layer base {
  .deep { height: 170px; overflow: auto; padding: 20px; color: white; }
  .tag { padding: 24px; border: 12px solid rgb(0 0 0 / 25%); }
}
</style>
<section class="deep"><h2>Scroll in me</h2><p>One</p><p>Two</p><p>Three</p><p>Four</p></section>
<div class="tag">Framed</div>`, starter: '', test: 'return sheet(".deep {\\n  background-image: url(\\"photos/stars.jpg\\");\\n  background-attachment: local;\\n}");', solution: `.deep {
  background-image: url("photos/stars.jpg");
  background-attachment: local;
}` } },
    { exercise: { task: { en: '`.tag`: photo `photos/larch.jpg`, not repeated, measured from the outer edge of the border: `background-origin: border-box`, and `background-size: cover`.', hi: '`.tag`: photo `photos/larch.jpg`, dohraaye nahi, border ke bahari kinare se naapi: `background-origin: border-box`, `background-size: cover`.' }, html: `<style data-cs>
@layer base {
  .deep { height: 170px; overflow: auto; padding: 20px; color: white; }
  .tag { padding: 24px; border: 12px solid rgb(0 0 0 / 25%); }
}
</style>
<section class="deep"><h2>Scroll in me</h2><p>One</p><p>Two</p><p>Three</p><p>Four</p></section>
<div class="tag">Framed</div>`, starter: '', test: 'return sheet(".tag {\\n  background-image: url(\\"photos/larch.jpg\\");\\n  background-repeat: no-repeat;\\n  background-origin: border-box;\\n  background-size: cover;\\n}");', solution: `.tag {
  background-image: url("photos/larch.jpg");
  background-repeat: no-repeat;
  background-origin: border-box;
  background-size: cover;
}` } },
  ],
};
