export default {
  id: 'masks',
  title: { en: 'Soft scissors: mask', hi: 'Naram kainchi: mask' },
  blocks: [
    { en: '`clip-path` cuts hard. A **mask** is softer: it is a picture or gradient; where it is solid you see the element, where it is see-through the element disappears, and everything between is half visible. The properties are the same as for backgrounds: `mask-image`, `-size`, `-position`, `-repeat`, `-origin`, `-clip`.', hi: '`clip-path` sakht kaat-ta hai. **Mask** naram: ye picture ya gradient hai; jahan thos wahan element dikhe, jahan paardarshi wahan gayab, beech mein aadha. Property background jaisi: `mask-image`, `-size`, `-position`, `-repeat`, `-origin`, `-clip`.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { mask-image: linear-gradient(black, transparent); }
.two {
  mask-image: linear-gradient(90deg, transparent, black 30%, black 70%, transparent);
}
.three {
  mask-image: radial-gradient(circle, black 50%, transparent 70%);
}
.four {
  mask: url(pics/cat.svg) center / 120px no-repeat;
}
.five { mask: url(pics/cat.svg) 0 0 / 60px; }
.six {
  mask: repeating-linear-gradient(90deg, black 0 14px, transparent 14px 20px);
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
}
</style>
<main class="show">
<section>
  <code>mask-image: linear-gradient(black, transparent)</code>
  <img class="cup-photo one" src="photos/cup.jpg" alt="Cup of tea" width="240">
</section>
<section>
  <code>mask-image: linear-gradient(90deg, transparent, black 30%, black 70%, transparent)</code>
  <img class="cup-photo two" src="photos/cup.jpg" alt="Cup of tea" width="240">
</section>
<section>
  <code>mask-image: radial-gradient(circle, black 50%, transparent 70%)</code>
  <img class="cup-photo three" src="photos/cup.jpg" alt="Cup of tea" width="240">
</section>
<section>
  <code>mask: url(pics/cat.svg) center / 120px no-repeat</code>
  <img class="cup-photo four" src="photos/cup.jpg" alt="Cup of tea" width="240">
</section>
<section>
  <code>mask: url(pics/cat.svg) 0 0 / 60px</code>
  <img class="cup-photo five" src="photos/cup.jpg" alt="Cup of tea" width="240">
</section>
<section>
  <code>mask: repeating-linear-gradient(90deg, black 0 14px, transparent 14px 20px)</code>
  <img class="cup-photo six" src="photos/cup.jpg" alt="Cup of tea" width="240">
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`mask-image: linear-gradient(black, transparent)\` | the photo fades out towards the bottom |
| \`mask-image: linear-gradient(90deg, transparent, black 30%, black 70%, transparent)\` | the photo fades at the left and right edge (30% and 70%, 90deg) |
| \`mask-image: radial-gradient(circle, black 50%, transparent 70%)\` | a soft spot of light: solid until 50%, gone at 70% (circle) |
| \`mask: url(pics/cat.svg) center / 120px no-repeat\` | the photo is only visible in the shape of \`pics/cat.svg\`: middle, 120 pixels, once |
| \`mask: url(pics/cat.svg) 0 0 / 60px\` | many small cats of 60 pixels, from the top left |
| \`mask: repeating-linear-gradient(90deg, black 0 14px, transparent 14px 20px)\` | the photo looks through a fence: 14 pixels visible, then a gap until 20 (90deg) |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`mask-image: linear-gradient(black, transparent)\` | photo neeche ki taraf gayab |
| \`mask-image: linear-gradient(90deg, transparent, black 30%, black 70%, transparent)\` | photo left aur right kinare par gayab (30% aur 70%, 90deg) |
| \`mask-image: radial-gradient(circle, black 50%, transparent 70%)\` | roshni ka naram gola: 50% tak thos, 70% par gayab (circle) |
| \`mask: url(pics/cat.svg) center / 120px no-repeat\` | photo sirf \`pics/cat.svg\` ki shape mein: beech, 120 pixel, ek baar |
| \`mask: url(pics/cat.svg) 0 0 / 60px\` | top left se 60 pixel ki kai chhoti cats |
| \`mask: repeating-linear-gradient(90deg, black 0 14px, transparent 14px 20px)\` | photo baad ke peeche se: 14 pixel dikhe, phir 20 tak jagah (90deg) |` },
    { tip: { en: `**New.** These browsers know it:

- \`mask-image\`, \`mask\`: Chrome 120+, Firefox 53+, Safari 15.4+

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`mask-image\`, \`mask\`: Chrome 120+, Firefox 53+, Safari 15.4+

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `mask-image: radial-gradient(circle, black 50%, transparent 70%)` do?', hi: '`mask-image: radial-gradient(circle, black 50%, transparent 70%)` kya karta hai?' }, options: [{ en: 'The photo is only visible in the shape of `pics/cat.svg`: middle, 120 pixels, once', hi: 'Photo sirf `pics/cat.svg` ki shape mein: beech, 120 pixel, ek baar' }, { en: 'Many small cats of 60 pixels, from the top left', hi: 'Top left se 60 pixel ki kai chhoti cats' }, { en: 'The photo looks through a fence: 14 pixels visible, then a gap until 20 (90deg)', hi: 'Photo baad ke peeche se: 14 pixel dikhe, phir 20 tak jagah (90deg)' }, { en: 'A soft spot of light: solid until 50%, gone at 70% (circle)', hi: 'Roshni ka naram gola: 50% tak thos, 70% par gayab (circle)' }], answer: 3, why: { en: '`mask-image: radial-gradient(circle, black 50%, transparent 70%)`: a soft spot of light: solid until 50%, gone at 70% (circle).', hi: '`mask-image: radial-gradient(circle, black 50%, transparent 70%)`: roshni ka naram gola: 50% tak thos, 70% par gayab (circle).' } }, { q: { en: 'Which line do you need for this: the photo looks through a fence: 14 pixels visible, then a gap until 20 (90deg)?', hi: 'Iske liye kaunsi line: photo baad ke peeche se: 14 pixel dikhe, phir 20 tak jagah (90deg)?' }, options: ['mask-image: linear-gradient(black, transparent)', 'mask-image: linear-gradient(90deg, transparent, black 30%, black 70%, transparent)', 'mask-image: radial-gradient(circle, black 50%, transparent 70%)', 'mask: repeating-linear-gradient(90deg, black 0 14px, transparent 14px 20px)'], answer: 3, why: { en: '`mask: repeating-linear-gradient(90deg, black 0 14px, transparent 14px 20px)` is the one. The photo looks through a fence: 14 pixels visible, then a gap until 20 (90deg).', hi: '`mask: repeating-linear-gradient(90deg, black 0 14px, transparent 14px 20px)` sahi hai. Photo baad ke peeche se: 14 pixel dikhe, phir 20 tak jagah (90deg).' } }] },
    { exercise: { task: { en: '**The photo of the city** (`.city-photo`): the photo fades out towards the bottom. You need `mask-image`.', hi: '**City ki photo** (`.city-photo`): photo neeche ki taraf gayab. Isme `mask-image` lagega.' }, html: '<img class="city-photo" src="photos/city.jpg" alt="Crossing from above" width="260">', starter: '', test: 'return sheet(".city-photo {\\n  mask-image: linear-gradient(black, transparent);\\n}");', solution: `.city-photo {
  mask-image: linear-gradient(black, transparent);
}` } },
    { exercise: { task: { en: '**The photo of the strawberries** (`.fruit-photo`): the photo fades at the left and right edge (30% and 70%, 90deg). You need `mask-image`.', hi: '**Strawberry ki photo** (`.fruit-photo`): photo left aur right kinare par gayab (30% aur 70%, 90deg). Isme `mask-image` lagega.' }, html: '<img class="fruit-photo" src="photos/strawberry.jpg" alt="Bowl of strawberries" width="260">', starter: '', test: 'return sheet(".fruit-photo {\\n  mask-image: linear-gradient(90deg, transparent, black 30%, black 70%, transparent);\\n}");', solution: `.fruit-photo {
  mask-image: linear-gradient(90deg, transparent, black 30%, black 70%, transparent);
}` } },
    { exercise: { task: { en: '**The photo of the watch** (`.watch-photo`): a soft spot of light: solid until 50%, gone at 70% (circle). You need `mask-image`.', hi: '**Ghadi ki photo** (`.watch-photo`): roshni ka naram gola: 50% tak thos, 70% par gayab (circle). Isme `mask-image` lagega.' }, html: '<img class="watch-photo" src="photos/watch.jpg" alt="Watch" width="240">', starter: '', test: 'return sheet(".watch-photo {\\n  mask-image: radial-gradient(circle, black 50%, transparent 70%);\\n}");', solution: `.watch-photo {
  mask-image: radial-gradient(circle, black 50%, transparent 70%);
}` } },
    { exercise: { task: { en: '**The photo of the guitar** (`.guitar-photo`): the photo is only visible in the shape of `pics/cat.svg`: middle, 120 pixels, once.', hi: '**Guitar ki photo** (`.guitar-photo`): photo sirf `pics/cat.svg` ki shape mein: beech, 120 pixel, ek baar.' }, html: '<img class="guitar-photo" src="photos/guitar.jpg" alt="Guitar player" width="260">', starter: '', test: 'return sheet(".guitar-photo {\\n  mask: url(pics/cat.svg) center / 120px no-repeat;\\n}");', solution: `.guitar-photo {
  mask: url(pics/cat.svg) center / 120px no-repeat;
}`, hint: { en: 'You need `mask`.', hi: 'Isme `mask` lagega.' } } },
    { exercise: { task: { en: '**The photo of the trees** (`.tree-photo`): many small cats of 60 pixels, from the top left.', hi: '**Pedon ki photo** (`.tree-photo`): top left se 60 pixel ki kai chhoti cats.' }, html: '<img class="tree-photo" src="photos/larch.jpg" alt="Yellow trees" width="260">', starter: '', test: 'return sheet(".tree-photo {\\n  mask: url(pics/cat.svg) 0 0 / 60px;\\n}");', solution: `.tree-photo {
  mask: url(pics/cat.svg) 0 0 / 60px;
}`, hint: { en: 'You need `mask`.', hi: 'Isme `mask` lagega.' } } },
    { exercise: { task: { en: '**The photo of the desk** (`.desk-photo`): the photo looks through a fence: 14 pixels visible, then a gap until 20 (90deg).', hi: '**Desk ki photo** (`.desk-photo`): photo baad ke peeche se: 14 pixel dikhe, phir 20 tak jagah (90deg).' }, html: '<img class="desk-photo" src="photos/desk.jpg" alt="Desk" width="260">', starter: '', test: 'return sheet(".desk-photo {\\n  mask: repeating-linear-gradient(90deg, black 0 14px, transparent 14px 20px);\\n}");', solution: `.desk-photo {
  mask: repeating-linear-gradient(90deg, black 0 14px, transparent 14px 20px);
}`, hint: { en: 'You need `mask`.', hi: 'Isme `mask` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The photo of the sea** (`.sea-photo`): the photo is only visible in the shape of `pics/cat.svg`: middle, 120 pixels, once.', hi: '**Khaali jagah bharo.** **Samundar ki photo** (`.sea-photo`): photo sirf `pics/cat.svg` ki shape mein: beech, 120 pixel, ek baar.' }, html: '<img class="sea-photo" src="photos/sea.jpg" alt="Calm grey sea" width="260">', starter: `.sea-photo {
  mask: ___;
}`, test: 'return sheet(".sea-photo {\\n  mask: url(pics/cat.svg) center / 120px no-repeat;\\n}");', solution: `.sea-photo {
  mask: url(pics/cat.svg) center / 120px no-repeat;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The photo of the cat** (`.cat-photo`): many small cats of 60 pixels, from the top left.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Cat ki photo** (`.cat-photo`): top left se 60 pixel ki kai chhoti cats.' }, html: '<img class="cat-photo" src="photos/cat.jpg" alt="Cat with green eyes" width="240">', starter: `.cat-photo {
  masks: url(pics/cat.svg) 0 0 / 60px;
}`, test: 'return sheet(".cat-photo {\\n  mask: url(pics/cat.svg) 0 0 / 60px;\\n}");', solution: `.cat-photo {
  mask: url(pics/cat.svg) 0 0 / 60px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The photo of the hills (\`.hill-photo\`): the photo fades out towards the bottom
- The photo of the cup (\`.cup-photo\`): many small cats of 60 pixels, from the top left`, hi: `**Do ek saath.**

- Pahadon ki photo (\`.hill-photo\`): photo neeche ki taraf gayab
- Cup ki photo (\`.cup-photo\`): top left se 60 pixel ki kai chhoti cats` }, html: `<img class="hill-photo" src="photos/hills.jpg" alt="Hills in the fog" width="260">
<img class="cup-photo" src="photos/cup.jpg" alt="Cup of tea" width="240">`, starter: '', test: 'return sheet(".hill-photo {\\n  mask-image: linear-gradient(black, transparent);\\n}\\n.cup-photo {\\n  mask: url(pics/cat.svg) 0 0 / 60px;\\n}");', solution: `.hill-photo {
  mask-image: linear-gradient(black, transparent);
}
.cup-photo {
  mask: url(pics/cat.svg) 0 0 / 60px;
}` } },
    { exercise: { task: { en: 'A ring: two masks of black, one for the content, one for everything, and the smaller is taken out: `mask: linear-gradient(black 0 0) content-box, linear-gradient(black 0 0)`, `mask-composite: exclude`.', hi: 'Ring: kaale ke do mask, ek content ka, ek poora, chhota nikaal do: `mask: linear-gradient(black 0 0) content-box, linear-gradient(black 0 0)`, `mask-composite: exclude`.' }, html: `<style data-cs>
@layer base {
  .ring { width: 160px; height: 160px; padding: 14px; box-sizing: border-box; border-radius: 50%; background: conic-gradient(crimson, gold, teal, crimson); }
}
</style>
<div class="ring"></div>
<img class="two" src="photos/sea.jpg" alt="Sea" width="240">
<svg viewBox="0 0 200 120" width="200"><defs><mask id="m" class="lens"><rect width="200" height="120" fill="white"/><circle cx="100" cy="60" r="35" fill="black"/></mask></defs><rect width="200" height="120" fill="teal" mask="url(#m)"/></svg>`, starter: '', test: 'return sheet(".ring {\\n  mask: linear-gradient(black 0 0) content-box, linear-gradient(black 0 0);\\n  mask-composite: exclude;\\n}");', solution: `.ring {
  mask: linear-gradient(black 0 0) content-box, linear-gradient(black 0 0);
  mask-composite: exclude;
}` } },
    { exercise: { task: { en: 'In longhand: `.two` with `mask-image: url(pics/cat.svg)`, `mask-size: 100px`, `mask-repeat: no-repeat`, `mask-position: right bottom`.', hi: 'Alag-alag line: `.two` par `mask-image: url(pics/cat.svg)`, `mask-size: 100px`, `mask-repeat: no-repeat`, `mask-position: right bottom`.' }, html: `<style data-cs>
@layer base {
  .ring { width: 160px; height: 160px; padding: 14px; box-sizing: border-box; border-radius: 50%; background: conic-gradient(crimson, gold, teal, crimson); }
}
</style>
<div class="ring"></div>
<img class="two" src="photos/sea.jpg" alt="Sea" width="240">
<svg viewBox="0 0 200 120" width="200"><defs><mask id="m" class="lens"><rect width="200" height="120" fill="white"/><circle cx="100" cy="60" r="35" fill="black"/></mask></defs><rect width="200" height="120" fill="teal" mask="url(#m)"/></svg>`, starter: '', test: 'return sheet(".two {\\n  mask-image: url(pics/cat.svg);\\n  mask-size: 100px;\\n  mask-repeat: no-repeat;\\n  mask-position: right bottom;\\n}");', solution: `.two {
  mask-image: url(pics/cat.svg);
  mask-size: 100px;
  mask-repeat: no-repeat;
  mask-position: right bottom;
}` } },
    { exercise: { task: { en: 'Take the **brightness** of the mask instead of its transparency: `mask-image: linear-gradient(white, black)` with `mask-mode: luminance` for `.two`.', hi: 'Mask ki paardarshita ki jagah uski **roshni**: `.two` par `mask-image: linear-gradient(white, black)`, `mask-mode: luminance`.' }, html: `<style data-cs>
@layer base {
  .ring { width: 160px; height: 160px; padding: 14px; box-sizing: border-box; border-radius: 50%; background: conic-gradient(crimson, gold, teal, crimson); }
}
</style>
<div class="ring"></div>
<img class="two" src="photos/sea.jpg" alt="Sea" width="240">
<svg viewBox="0 0 200 120" width="200"><defs><mask id="m" class="lens"><rect width="200" height="120" fill="white"/><circle cx="100" cy="60" r="35" fill="black"/></mask></defs><rect width="200" height="120" fill="teal" mask="url(#m)"/></svg>`, starter: '', test: 'return sheet(".two {\\n  mask-image: linear-gradient(white, black);\\n  mask-mode: luminance;\\n}");', solution: `.two {
  mask-image: linear-gradient(white, black);
  mask-mode: luminance;
}` } },
    { exercise: { task: { en: 'Where the mask is measured and where it ends: `mask-image: radial-gradient(black 60%, transparent 62%)`, `mask-origin: content-box`, `mask-clip: content-box` for `.ring`.', hi: 'Mask kahan se naapa aur kahan khatam: `.ring` par `mask-image: radial-gradient(black 60%, transparent 62%)`, `mask-origin: content-box`, `mask-clip: content-box`.' }, html: `<style data-cs>
@layer base {
  .ring { width: 160px; height: 160px; padding: 14px; box-sizing: border-box; border-radius: 50%; background: conic-gradient(crimson, gold, teal, crimson); }
}
</style>
<div class="ring"></div>
<img class="two" src="photos/sea.jpg" alt="Sea" width="240">
<svg viewBox="0 0 200 120" width="200"><defs><mask id="m" class="lens"><rect width="200" height="120" fill="white"/><circle cx="100" cy="60" r="35" fill="black"/></mask></defs><rect width="200" height="120" fill="teal" mask="url(#m)"/></svg>`, starter: '', test: 'return sheet(".ring {\\n  mask-image: radial-gradient(black 60%, transparent 62%);\\n  mask-origin: content-box;\\n  mask-clip: content-box;\\n}");', solution: `.ring {
  mask-image: radial-gradient(black 60%, transparent 62%);
  mask-origin: content-box;
  mask-clip: content-box;
}` } },
    { exercise: { task: { en: 'The mask **inside the SVG** (`.lens`) should use its transparency: `mask-type: alpha`.', hi: '**SVG ke andar** ka mask (`.lens`) apni paardarshita use kare: `mask-type: alpha`.' }, html: `<style data-cs>
@layer base {
  .ring { width: 160px; height: 160px; padding: 14px; box-sizing: border-box; border-radius: 50%; background: conic-gradient(crimson, gold, teal, crimson); }
}
</style>
<div class="ring"></div>
<img class="two" src="photos/sea.jpg" alt="Sea" width="240">
<svg viewBox="0 0 200 120" width="200"><defs><mask id="m" class="lens"><rect width="200" height="120" fill="white"/><circle cx="100" cy="60" r="35" fill="black"/></mask></defs><rect width="200" height="120" fill="teal" mask="url(#m)"/></svg>`, starter: '', test: 'return sheet(".lens {\\n  mask-type: alpha;\\n}");', solution: `.lens {
  mask-type: alpha;
}` } },
  ],
};
