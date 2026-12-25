export default {
  id: 'css-master-size',
  title: { en: 'Master: Sizes that behave', hi: 'Master: Size jo tameez se rahen' },
  blocks: [
    { en: '`max-width` keeps a line short, `min-height` lets boxes grow, `aspect-ratio` keeps the shape, `object-fit: cover` crops a photo instead of squeezing it.', hi: '`max-width` line chhoti rakhta hai, `min-height` box ko badhne deta hai, `aspect-ratio` shape bachata hai, `object-fit: cover` photo dabane ki jagah kaat-ta hai.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.page {
  width: 100%;
  max-width: 820px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: 50% 0;
}
.page p {
  max-width: 49ch;
  min-height: 185px;
}`, html: `<style data-cs>
@layer base {
  .page {
    background: #ffd6df;
    color: #571430;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/serum.jpg" alt="Bottle of serum">
  <p>Five ingredients at most. We counted. Serum, ₹890. Dusk, ₹3,200. Berry balm, ₹260.</p>
</main>` },
    { how: { en: `- **\`.page\`**: \`100%\` wide, at most \`820px\` wide, in the middle of the page (automatic margin left and right)
- **\`.page img\`**: a line of its own (block), \`100%\` wide, shape \`1\` (width to height), the picture fills its place without being squeezed, \`object-position: 50% 0\`
- **\`.page p\`**: at most \`49ch\` wide, at least \`185px\` high`, hi: `- **\`.page\`**: \`100%\` chauda, zyada se zyada \`820px\` chauda, page ke beech (left-right automatic margin)
- **\`.page img\`**: apni alag line (block), \`100%\` chauda, shape \`1\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, \`object-position: 50% 0\`
- **\`.page p\`**: zyada se zyada \`49ch\` chauda, kam se kam \`185px\` ooncha` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.page\`**: \`100%\` wide, at most \`400px\` wide, in the middle of the page (automatic margin left and right)
- **\`.page img\`**: a line of its own (block), \`100%\` wide, shape \`16 / 9\` (width to height), the picture fills its place without being squeezed, \`object-position: 50% 50%\`
- **\`.page p\`**: at most \`28ch\` wide, at least \`80px\` high`, hi: `Teen khaali jagah bharo. Plan:

- **\`.page\`**: \`100%\` chauda, zyada se zyada \`400px\` chauda, page ke beech (left-right automatic margin)
- **\`.page img\`**: apni alag line (block), \`100%\` chauda, shape \`16 / 9\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, \`object-position: 50% 50%\`
- **\`.page p\`**: zyada se zyada \`28ch\` chauda, kam se kam \`80px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    background: #cdeee2;
    color: #0f3d36;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/serum.jpg" alt="Bottle of serum">
  <p>If you cannot pronounce it, it is not in the bottle. Aloe, from our garden. Oil, cold pressed. Nothing, no perfume, no colour.</p>
</main>`, starter: `.page {
  width: 100%;
  ___: 400px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: ___;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  ___: 50% 50%;
}
.page p {
  max-width: 28ch;
  min-height: 80px;
}`, test: 'return sheet(".page {\\n  width: 100%;\\n  max-width: 400px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 16 / 9;\\n  object-fit: cover;\\n  object-position: 50% 50%;\\n}\\n.page p {\\n  max-width: 28ch;\\n  min-height: 80px;\\n}");', solution: `.page {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: 50% 50%;
}
.page p {
  max-width: 28ch;
  min-height: 80px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.page\`**: \`min(100%, 420px)\` wide, at most \`420px\` wide, in the middle of the page (automatic margin left and right)
- **\`.page img\`**: a line of its own (block), \`100%\` wide, shape \`1\` (width to height), the picture fills its place without being squeezed, \`object-position: 50% 0\`
- **\`.page p\`**: at most \`29ch\` wide, at least \`85px\` high`, hi: `Teen khaali jagah bharo. Plan:

- **\`.page\`**: \`min(100%, 420px)\` chauda, zyada se zyada \`420px\` chauda, page ke beech (left-right automatic margin)
- **\`.page img\`**: apni alag line (block), \`100%\` chauda, shape \`1\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, \`object-position: 50% 0\`
- **\`.page p\`**: zyada se zyada \`29ch\` chauda, kam se kam \`85px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    background: #1f2450;
    color: #e9ebff;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/stars.jpg" alt="Galaxies">
  <p>No lamp for thirty kilometres. We bring blankets and a telescope. May, Jupiter, high and bright. August, falling stars, make a list. December, Orion, and hot soup.</p>
</main>`, starter: `.page {
  width: min(100%, 420px);
  max-width: 420px;
  margin: 0 auto;
}
.page img {
  display: ___;
  width: 100%;
  aspect-ratio: 1;
  ___: cover;
  object-position: 50% 0;
}
.page p {
  max-width: 29ch;
  min-height: ___;
}`, test: 'return sheet(".page {\\n  width: min(100%, 420px);\\n  max-width: 420px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 1;\\n  object-fit: cover;\\n  object-position: 50% 0;\\n}\\n.page p {\\n  max-width: 29ch;\\n  min-height: 85px;\\n}");', solution: `.page {
  width: min(100%, 420px);
  max-width: 420px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: 50% 0;
}
.page p {
  max-width: 29ch;
  min-height: 85px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.page\`**: \`92%\` wide, at most \`440px\` wide, in the middle of the page (automatic margin left and right)
- **\`.page img\`**: a line of its own (block), \`100%\` wide, shape \`4 / 3\` (width to height), the whole picture is visible, \`object-position: 100% 50%\`
- **\`.page p\`**: at most \`30ch\` wide, at least \`90px\` high`, hi: `Teen khaali jagah bharo. Plan:

- **\`.page\`**: \`92%\` chauda, zyada se zyada \`440px\` chauda, page ke beech (left-right automatic margin)
- **\`.page img\`**: apni alag line (block), \`100%\` chauda, shape \`4 / 3\` (chaudai aur oonchai), poori picture dikhe, \`object-position: 100% 50%\`
- **\`.page p\`**: zyada se zyada \`30ch\` chauda, kam se kam \`90px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    background: #f0e0c8;
    color: #3b2a1a;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/coffee.jpg" alt="Eight cups of coffee">
  <p>Nobody spoke for the first ten minutes. It was the best meeting of the year. The table is from an old boat, you can still see the holes. The cups do not match, that is the point. We asked eight people for one story, we got eleven.</p>
</main>`, starter: `.page {
  width: 92%;
  ___: 440px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  ___: 4 / 3;
  object-fit: contain;
  object-position: 100% 50%;
}
.page p {
  max-width: ___;
  min-height: 90px;
}`, test: 'return sheet(".page {\\n  width: 92%;\\n  max-width: 440px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: contain;\\n  object-position: 100% 50%;\\n}\\n.page p {\\n  max-width: 30ch;\\n  min-height: 90px;\\n}");', solution: `.page {
  width: 92%;
  max-width: 440px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: contain;
  object-position: 100% 50%;
}
.page p {
  max-width: 30ch;
  min-height: 90px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.page\`**: \`100%\` wide, at most \`460px\` wide, in the middle of the page (automatic margin left and right)
- **\`.page img\`**: a line of its own (block), \`100%\` wide, shape \`3 / 4\` (width to height), the picture fills its place without being squeezed, \`object-position: 0 100%\`
- **\`.page p\`**: at most \`31ch\` wide, at least \`95px\` high`, hi: `Teen khaali jagah bharo. Plan:

- **\`.page\`**: \`100%\` chauda, zyada se zyada \`460px\` chauda, page ke beech (left-right automatic margin)
- **\`.page img\`**: apni alag line (block), \`100%\` chauda, shape \`3 / 4\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, \`object-position: 0 100%\`
- **\`.page p\`**: zyada se zyada \`31ch\` chauda, kam se kam \`95px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    background: #cfe7f2;
    color: #0b3954;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/sea.jpg" alt="Calm sea">
  <p>Day one was fear, day two was soup, and from day three on we were at home. Water is for drinking, you wash with salt. Sleep comes in small pieces, four of them. Land smells first, then you see it.</p>
</main>`, starter: `.page {
  ___: 100%;
  max-width: 460px;
  margin: 0 auto;
}
.page img {
  display: ___;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  object-position: ___;
}
.page p {
  max-width: 31ch;
  min-height: 95px;
}`, test: 'return sheet(".page {\\n  width: 100%;\\n  max-width: 460px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 3 / 4;\\n  object-fit: cover;\\n  object-position: 0 100%;\\n}\\n.page p {\\n  max-width: 31ch;\\n  min-height: 95px;\\n}");', solution: `.page {
  width: 100%;
  max-width: 460px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  object-position: 0 100%;
}
.page p {
  max-width: 31ch;
  min-height: 95px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.page\`**: at most \`480px\` wide
- **\`.page img\`**: a line of its own (block), shape \`2 / 1\` (width to height), \`object-position: 50% 50%\`
- **\`.page p\`**: at least \`100px\` high`, hi: `Ye lines abhi baaki hain:

- **\`.page\`**: zyada se zyada \`480px\` chauda
- **\`.page img\`**: apni alag line (block), shape \`2 / 1\` (chaudai aur oonchai), \`object-position: 50% 50%\`
- **\`.page p\`**: kam se kam \`100px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    background: #24262d;
    color: #f1efe9;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/headphones.jpg" alt="Headphones">
  <p>Bands from ten kilometres around you, every Friday as one list. 212 bands, you have never heard of. Friday, is the new list. Offline, for the train.</p>
</main>`, starter: `.page {
  width: min(100%, 420px);
  margin: 0 auto;
}
.page img {
  width: 100%;
  object-fit: cover;
}
.page p {
  max-width: 32ch;
}`, test: 'return sheet(".page {\\n  width: min(100%, 420px);\\n  max-width: 480px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 2 / 1;\\n  object-fit: cover;\\n  object-position: 50% 50%;\\n}\\n.page p {\\n  max-width: 32ch;\\n  min-height: 100px;\\n}");', solution: `.page {
  width: min(100%, 420px);
  max-width: 480px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 2 / 1;
  object-fit: cover;
  object-position: 50% 50%;
}
.page p {
  max-width: 32ch;
  min-height: 100px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.page\`**: \`92%\` wide, in the middle of the page (automatic margin left and right)
- **\`.page img\`**: \`100%\` wide, the whole picture is visible
- **\`.page p\`**: at most \`33ch\` wide`, hi: `Ye lines abhi baaki hain:

- **\`.page\`**: \`92%\` chauda, page ke beech (left-right automatic margin)
- **\`.page img\`**: \`100%\` chauda, poori picture dikhe
- **\`.page p\`**: zyada se zyada \`33ch\` chauda` }, html: `<style data-cs>
@layer base {
  .page {
    background: #f2d8ca;
    color: #4a2415;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/tools.jpg" alt="Tools on a wall">
  <p>Something is broken, somebody near you knows how. Coffee is the currency. 3,400, things saved. 12 min, until the first answer. 1 rule, put it back.</p>
</main>`, starter: `.page {
  max-width: 500px;
}
.page img {
  display: block;
  aspect-ratio: 16 / 9;
  object-position: 50% 0;
}
.page p {
  min-height: 105px;
}`, test: 'return sheet(".page {\\n  width: 92%;\\n  max-width: 500px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 16 / 9;\\n  object-fit: contain;\\n  object-position: 50% 0;\\n}\\n.page p {\\n  max-width: 33ch;\\n  min-height: 105px;\\n}");', solution: `.page {
  width: 92%;
  max-width: 500px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: contain;
  object-position: 50% 0;
}
.page p {
  max-width: 33ch;
  min-height: 105px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.page\`**: at most \`520px\` wide
- **\`.page img\`**: a line of its own (block), shape \`1\` (width to height), \`object-position: 100% 50%\`
- **\`.page p\`**: at least \`110px\` high`, hi: `Ye lines abhi baaki hain:

- **\`.page\`**: zyada se zyada \`520px\` chauda
- **\`.page img\`**: apni alag line (block), shape \`1\` (chaudai aur oonchai), \`object-position: 100% 50%\`
- **\`.page p\`**: kam se kam \`110px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    background: #fbefad;
    color: #3a3204;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/pencils.jpg" alt="Pencils">
  <p>You leave a pencil, somebody writes with it, you get what they wrote. Saved, 8,112 pencils. Returned, 3. Poems, 940, two of them good.</p>
</main>`, starter: `.page {
  width: 100%;
  margin: 0 auto;
}
.page img {
  width: 100%;
  object-fit: cover;
}
.page p {
  max-width: 34ch;
}`, test: 'return sheet(".page {\\n  width: 100%;\\n  max-width: 520px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 1;\\n  object-fit: cover;\\n  object-position: 100% 50%;\\n}\\n.page p {\\n  max-width: 34ch;\\n  min-height: 110px;\\n}");', solution: `.page {
  width: 100%;
  max-width: 520px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: 100% 50%;
}
.page p {
  max-width: 34ch;
  min-height: 110px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.page\`**: \`min(100%, 420px)\` wide, in the middle of the page (automatic margin left and right)
- **\`.page img\`**: \`100%\` wide, the picture fills its place without being squeezed
- **\`.page p\`**: at most \`35ch\` wide`, hi: `Ye lines abhi baaki hain:

- **\`.page\`**: \`min(100%, 420px)\` chauda, page ke beech (left-right automatic margin)
- **\`.page img\`**: \`100%\` chauda, picture bina dabe apni jagah bhare
- **\`.page p\`**: zyada se zyada \`35ch\` chauda` }, html: `<style data-cs>
@layer base {
  .page {
    background: #163530;
    color: #e4f3ec;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/forest.jpg" alt="Forest in the fog">
  <p>Sounds from one real place, recorded before sunrise. Rain, on leaves, not on a roof. Birds, eleven kinds. Nobody, talks.</p>
</main>`, starter: `.page {
  max-width: 540px;
}
.page img {
  display: block;
  aspect-ratio: 4 / 3;
  object-position: 0 100%;
}
.page p {
  min-height: 115px;
}`, test: 'return sheet(".page {\\n  width: min(100%, 420px);\\n  max-width: 540px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: cover;\\n  object-position: 0 100%;\\n}\\n.page p {\\n  max-width: 35ch;\\n  min-height: 115px;\\n}");', solution: `.page {
  width: min(100%, 420px);
  max-width: 540px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: 0 100%;
}
.page p {
  max-width: 35ch;
  min-height: 115px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.page\`**: \`92%\` wide, at most \`560px\` wide, in the middle of the page (automatic margin left and right)
- **\`.page img\`**: a line of its own (block), \`100%\` wide, shape \`3 / 4\` (width to height), the whole picture is visible, \`object-position: 50% 50%\`
- **\`.page p\`**: at most \`36ch\` wide, at least \`120px\` high`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.page\`**: \`92%\` chauda, zyada se zyada \`560px\` chauda, page ke beech (left-right automatic margin)
- **\`.page img\`**: apni alag line (block), \`100%\` chauda, shape \`3 / 4\` (chaudai aur oonchai), poori picture dikhe, \`object-position: 50% 50%\`
- **\`.page p\`**: zyada se zyada \`36ch\` chauda, kam se kam \`120px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    background: #24262d;
    color: #f1efe9;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/watch.jpg" alt="Watch">
  <p>One hand, one circle, no numbers that shout. One hand, shows the hour. Colour, shows the light outside. Nothing, rings.</p>
</main>`, starter: `.page {
  width: 92%;
  max-width: 560px;
  margin: 0 auto;
}
.page img {
  dislay: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: contain;
  object-position: 50% 50%;
}
.page p {
  max-width 36ch;
  min-height: 120px;
}`, test: 'return sheet(".page {\\n  width: 92%;\\n  max-width: 560px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 3 / 4;\\n  object-fit: contain;\\n  object-position: 50% 50%;\\n}\\n.page p {\\n  max-width: 36ch;\\n  min-height: 120px;\\n}");', solution: `.page {
  width: 92%;
  max-width: 560px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: contain;
  object-position: 50% 50%;
}
.page p {
  max-width: 36ch;
  min-height: 120px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.page\`**: \`100%\` wide, at most \`580px\` wide, in the middle of the page (automatic margin left and right)
- **\`.page img\`**: a line of its own (block), \`100%\` wide, shape \`2 / 1\` (width to height), the picture fills its place without being squeezed, \`object-position: 50% 0\`
- **\`.page p\`**: at most \`37ch\` wide, at least \`125px\` high`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.page\`**: \`100%\` chauda, zyada se zyada \`580px\` chauda, page ke beech (left-right automatic margin)
- **\`.page img\`**: apni alag line (block), \`100%\` chauda, shape \`2 / 1\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, \`object-position: 50% 0\`
- **\`.page p\`**: zyada se zyada \`37ch\` chauda, kam se kam \`125px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    background: #d9e6d2;
    color: #1f3324;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/tools.jpg" alt="Tools on a wall">
  <p>We tell you the price before we open it. Sometimes it only needs dust off. Lamp, new cable, ₹250. Radio, sound is back, ₹700. Chair, stops talking, ₹400.</p>
</main>`, starter: `.page {
  width: 100%;
  max-width: 580px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: "100%";
  aspect-ratio: 2 / 1;
  object-fit: cover;
  object-position: 50% 0;
}
.page p {
  max-width: 37ch;
  min-height = 125px;
}`, test: 'return sheet(".page {\\n  width: 100%;\\n  max-width: 580px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 2 / 1;\\n  object-fit: cover;\\n  object-position: 50% 0;\\n}\\n.page p {\\n  max-width: 37ch;\\n  min-height: 125px;\\n}");', solution: `.page {
  width: 100%;
  max-width: 580px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 2 / 1;
  object-fit: cover;
  object-position: 50% 0;
}
.page p {
  max-width: 37ch;
  min-height: 125px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.page\`**: \`min(100%, 420px)\` wide, at most \`600px\` wide, in the middle of the page (automatic margin left and right)
- **\`.page img\`**: a line of its own (block), \`100%\` wide, shape \`16 / 9\` (width to height), the picture fills its place without being squeezed, \`object-position: 100% 50%\`
- **\`.page p\`**: at most \`38ch\` wide, at least \`130px\` high`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.page\`**: \`min(100%, 420px)\` chauda, zyada se zyada \`600px\` chauda, page ke beech (left-right automatic margin)
- **\`.page img\`**: apni alag line (block), \`100%\` chauda, shape \`16 / 9\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, \`object-position: 100% 50%\`
- **\`.page p\`**: zyada se zyada \`38ch\` chauda, kam se kam \`130px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    background: #fbefad;
    color: #3a3204;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/shapes.jpg" alt="Shapes">
  <p>bring boots 18:00, Tin Roof Trio. 19:30, Farida and the Lifts. 21:00, DJ Umbrella.</p>
</main>`, starter: `.page {
  widths: min(100%, 420px);
  max-width: 600px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio 16 / 9;
  object-fit: cover;
  object-position: 100% 50%;
}
.page p {
  max-width: 38ch;
  min-height: 130px;
}`, test: 'return sheet(".page {\\n  width: min(100%, 420px);\\n  max-width: 600px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 16 / 9;\\n  object-fit: cover;\\n  object-position: 100% 50%;\\n}\\n.page p {\\n  max-width: 38ch;\\n  min-height: 130px;\\n}");', solution: `.page {
  width: min(100%, 420px);
  max-width: 600px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: 100% 50%;
}
.page p {
  max-width: 38ch;
  min-height: 130px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.page\`**: \`92%\` wide, at most \`620px\` wide, in the middle of the page (automatic margin left and right)
- **\`.page img\`**: a line of its own (block), \`100%\` wide, shape \`1\` (width to height), the whole picture is visible, \`object-position: 0 100%\`
- **\`.page p\`**: at most \`39ch\` wide, at least \`135px\` high`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.page\`**: \`92%\` chauda, zyada se zyada \`620px\` chauda, page ke beech (left-right automatic margin)
- **\`.page img\`**: apni alag line (block), \`100%\` chauda, shape \`1\` (chaudai aur oonchai), poori picture dikhe, \`object-position: 0 100%\`
- **\`.page p\`**: zyada se zyada \`39ch\` chauda, kam se kam \`135px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    background: #e8d6f0;
    color: #371645;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/cat.jpg" alt="Cat">
  <p>and thousands watch 14:00, Sleeping. 15:00, Looking. 16:00, Leaving.</p>
</main>`, starter: `.page {
  width: 92%;
  max-width: "620px";
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit = contain;
  object-position: 0 100%;
}
.page p {
  max-width: 39ch;
  min-height: 135px;
}`, test: 'return sheet(".page {\\n  width: 92%;\\n  max-width: 620px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 1;\\n  object-fit: contain;\\n  object-position: 0 100%;\\n}\\n.page p {\\n  max-width: 39ch;\\n  min-height: 135px;\\n}");', solution: `.page {
  width: 92%;
  max-width: 620px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: contain;
  object-position: 0 100%;
}
.page p {
  max-width: 39ch;
  min-height: 135px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.page\`**: \`100%\` wide, at most \`640px\` wide, in the middle of the page (automatic margin left and right)
- **\`.page img\`**: a line of its own (block), \`100%\` wide, shape \`4 / 3\` (width to height), the picture fills its place without being squeezed, \`object-position: 50% 50%\`
- **\`.page p\`**: at most \`40ch\` wide, at least \`140px\` high`, hi: `Sab likho:

- **\`.page\`**: \`100%\` chauda, zyada se zyada \`640px\` chauda, page ke beech (left-right automatic margin)
- **\`.page img\`**: apni alag line (block), \`100%\` chauda, shape \`4 / 3\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, \`object-position: 50% 50%\`
- **\`.page p\`**: zyada se zyada \`40ch\` chauda, kam se kam \`140px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    background: #ffd6df;
    color: #571430;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/serum.jpg" alt="Bottle of serum">
  <p>Five ingredients at most. We counted. Serum, ₹890. Dusk, ₹3,200. Berry balm, ₹260.</p>
</main>`, starter: '', test: 'return sheet(".page {\\n  width: 100%;\\n  max-width: 640px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: cover;\\n  object-position: 50% 50%;\\n}\\n.page p {\\n  max-width: 40ch;\\n  min-height: 140px;\\n}");', solution: `.page {
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: 50% 50%;
}
.page p {
  max-width: 40ch;
  min-height: 140px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.page\`**: \`min(100%, 420px)\` wide, at most \`660px\` wide, in the middle of the page (automatic margin left and right)
- **\`.page img\`**: a line of its own (block), \`100%\` wide, shape \`3 / 4\` (width to height), the picture fills its place without being squeezed, \`object-position: 50% 0\`
- **\`.page p\`**: at most \`41ch\` wide, at least \`145px\` high`, hi: `Sab likho:

- **\`.page\`**: \`min(100%, 420px)\` chauda, zyada se zyada \`660px\` chauda, page ke beech (left-right automatic margin)
- **\`.page img\`**: apni alag line (block), \`100%\` chauda, shape \`3 / 4\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, \`object-position: 50% 0\`
- **\`.page p\`**: zyada se zyada \`41ch\` chauda, kam se kam \`145px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    background: #24262d;
    color: #f1efe9;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/guitar.jpg" alt="Guitar player">
  <p>Played, repaired, played again. Red guitar, ₹31,000. Studio ears, ₹8,900. Telephone, rings, ₹2,700.</p>
</main>`, starter: '', test: 'return sheet(".page {\\n  width: min(100%, 420px);\\n  max-width: 660px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 3 / 4;\\n  object-fit: cover;\\n  object-position: 50% 0;\\n}\\n.page p {\\n  max-width: 41ch;\\n  min-height: 145px;\\n}");', solution: `.page {
  width: min(100%, 420px);
  max-width: 660px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  object-position: 50% 0;
}
.page p {
  max-width: 41ch;
  min-height: 145px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.page\`**: \`92%\` wide, at most \`680px\` wide, in the middle of the page (automatic margin left and right)
- **\`.page img\`**: a line of its own (block), \`100%\` wide, shape \`2 / 1\` (width to height), the whole picture is visible, \`object-position: 100% 50%\`
- **\`.page p\`**: at most \`42ch\` wide, at least \`150px\` high`, hi: `Sab likho:

- **\`.page\`**: \`92%\` chauda, zyada se zyada \`680px\` chauda, page ke beech (left-right automatic margin)
- **\`.page img\`**: apni alag line (block), \`100%\` chauda, shape \`2 / 1\` (chaudai aur oonchai), poori picture dikhe, \`object-position: 100% 50%\`
- **\`.page p\`**: zyada se zyada \`42ch\` chauda, kam se kam \`150px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    background: #d5e3ff;
    color: #10264f;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/laptop.jpg" alt="Laptop">
  <p>We read them, sort them, and remind you before it costs extra. Reads, photos and mails. Sorts, by house and month. Warns, three days before.</p>
</main>`, starter: '', test: 'return sheet(".page {\\n  width: 92%;\\n  max-width: 680px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 2 / 1;\\n  object-fit: contain;\\n  object-position: 100% 50%;\\n}\\n.page p {\\n  max-width: 42ch;\\n  min-height: 150px;\\n}");', solution: `.page {
  width: 92%;
  max-width: 680px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 2 / 1;
  object-fit: contain;
  object-position: 100% 50%;
}
.page p {
  max-width: 42ch;
  min-height: 150px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.page\`**: \`100%\` wide, at most \`700px\` wide, in the middle of the page (automatic margin left and right)
- **\`.page img\`**: a line of its own (block), \`100%\` wide, shape \`16 / 9\` (width to height), the picture fills its place without being squeezed, \`object-position: 0 100%\`
- **\`.page p\`**: at most \`43ch\` wide, at least \`155px\` high`, hi: `Sab likho:

- **\`.page\`**: \`100%\` chauda, zyada se zyada \`700px\` chauda, page ke beech (left-right automatic margin)
- **\`.page img\`**: apni alag line (block), \`100%\` chauda, shape \`16 / 9\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, \`object-position: 0 100%\`
- **\`.page p\`**: zyada se zyada \`43ch\` chauda, kam se kam \`155px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    background: #d9e6d2;
    color: #1f3324;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/peaks.jpg" alt="Mountains">
  <p>A walk through the valleys that have no road yet. Nights, five in houses, one in a tent. Weight, your bag travels by mule. Food, more than you can eat.</p>
</main>`, starter: '', test: 'return sheet(".page {\\n  width: 100%;\\n  max-width: 700px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 16 / 9;\\n  object-fit: cover;\\n  object-position: 0 100%;\\n}\\n.page p {\\n  max-width: 43ch;\\n  min-height: 155px;\\n}");', solution: `.page {
  width: 100%;
  max-width: 700px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: 0 100%;
}
.page p {
  max-width: 43ch;
  min-height: 155px;
}`, hint: { en: 'Properties: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`', hi: 'Ye properties lagengi: `width`, `max-width`, `margin`, `display`, `aspect-ratio`, `object-fit`, `object-position`, `min-height`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.page\`, \`.page img\`, \`.page p\`

The numbers and colours, not in order: \`0 auto\`, \`1\`, \`100%\`, \`160px\`, \`44ch\`, \`50% 50%\`, \`720px\`, \`min(100%, 420px)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.page\`, \`.page img\`, \`.page p\`

Number aur rang, bina kram ke: \`0 auto\`, \`1\`, \`100%\`, \`160px\`, \`44ch\`, \`50% 50%\`, \`720px\`, \`min(100%, 420px)\`` }, html: `<style data-cs>
@layer base {
  .page {
    background: #38151f;
    color: #f8e9ee;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/guitar.jpg" alt="Guitar player">
  <p>Live music in a cellar for eighty people. Tue, open stage, be kind. Fri, blues with a lot of rain. Sat, whoever is in town.</p>
</main>`, starter: '', test: 'return sheet(".page {\\n  width: min(100%, 420px);\\n  max-width: 720px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 1;\\n  object-fit: cover;\\n  object-position: 50% 50%;\\n}\\n.page p {\\n  max-width: 44ch;\\n  min-height: 160px;\\n}");', solution: `.page {
  width: min(100%, 420px);
  max-width: 720px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: 50% 50%;
}
.page p {
  max-width: 44ch;
  min-height: 160px;
}`, hint: { en: 'First step: **`.page`**: `min(100%, 420px)` wide, at most `720px` wide, in the middle of the page (automatic margin left and right)', hi: 'Pehla kadam: **`.page`**: `min(100%, 420px)` chauda, zyada se zyada `720px` chauda, page ke beech (left-right automatic margin)' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.page\`, \`.page img\`, \`.page p\`

The numbers and colours, not in order: \`0 auto\`, \`100%\`, \`165px\`, \`4 / 3\`, \`45ch\`, \`50% 0\`, \`740px\`, \`92%\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.page\`, \`.page img\`, \`.page p\`

Number aur rang, bina kram ke: \`0 auto\`, \`100%\`, \`165px\`, \`4 / 3\`, \`45ch\`, \`50% 0\`, \`740px\`, \`92%\`` }, html: `<style data-cs>
@layer base {
  .page {
    background: #ffd6df;
    color: #571430;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/strawberry.jpg" alt="Strawberries">
  <p>This year the berries came late and left early, and we ate standing. Pick them before nine, the sun takes the sugar. Do not stack them, they remember it. Eat the ugly ones first, they are the best.</p>
</main>`, starter: '', test: 'return sheet(".page {\\n  width: 92%;\\n  max-width: 740px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: contain;\\n  object-position: 50% 0;\\n}\\n.page p {\\n  max-width: 45ch;\\n  min-height: 165px;\\n}");', solution: `.page {
  width: 92%;
  max-width: 740px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: contain;
  object-position: 50% 0;
}
.page p {
  max-width: 45ch;
  min-height: 165px;
}`, hint: { en: 'First step: **`.page`**: `92%` wide, at most `740px` wide, in the middle of the page (automatic margin left and right)', hi: 'Pehla kadam: **`.page`**: `92%` chauda, zyada se zyada `740px` chauda, page ke beech (left-right automatic margin)' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.page\`, \`.page img\`, \`.page p\`

The numbers and colours, not in order: \`0 auto\`, \`100%\`, \`100% 50%\`, \`170px\`, \`3 / 4\`, \`46ch\`, \`760px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.page\`, \`.page img\`, \`.page p\`

Number aur rang, bina kram ke: \`0 auto\`, \`100%\`, \`100% 50%\`, \`170px\`, \`3 / 4\`, \`46ch\`, \`760px\`` }, html: `<style data-cs>
@layer base {
  .page {
    background: #d5e3ff;
    color: #10264f;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/code.jpg" alt="Code on a screen">
  <p>Kite puts mails, dates and things to do into one list and hides the rest. 14, things done this week. 2 h, saved each day. 0, messages at night.</p>
</main>`, starter: '', test: 'return sheet(".page {\\n  width: 100%;\\n  max-width: 760px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 3 / 4;\\n  object-fit: cover;\\n  object-position: 100% 50%;\\n}\\n.page p {\\n  max-width: 46ch;\\n  min-height: 170px;\\n}");', solution: `.page {
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  object-position: 100% 50%;
}
.page p {
  max-width: 46ch;
  min-height: 170px;
}`, hint: { en: 'First step: **`.page`**: `100%` wide, at most `760px` wide, in the middle of the page (automatic margin left and right)', hi: 'Pehla kadam: **`.page`**: `100%` chauda, zyada se zyada `760px` chauda, page ke beech (left-right automatic margin)' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.page\`, \`.page img\`, \`.page p\`

The numbers and colours, not in order: \`0 100%\`, \`0 auto\`, \`100%\`, \`175px\`, \`2 / 1\`, \`47ch\`, \`780px\`, \`min(100%, 420px)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.page\`, \`.page img\`, \`.page p\`

Number aur rang, bina kram ke: \`0 100%\`, \`0 auto\`, \`100%\`, \`175px\`, \`2 / 1\`, \`47ch\`, \`780px\`, \`min(100%, 420px)\`` }, html: `<style data-cs>
@layer base {
  .page {
    background: #d9e6d2;
    color: #1f3324;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="page">
  <img src="photos/paper.jpg" alt="Paper">
  <p>Every note can have children. After a year you own a tree. Search, finds half a word. Print, gives you a book. Yours, stays on your phone.</p>
</main>`, starter: '', test: 'return sheet(".page {\\n  width: min(100%, 420px);\\n  max-width: 780px;\\n  margin: 0 auto;\\n}\\n.page img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 2 / 1;\\n  object-fit: cover;\\n  object-position: 0 100%;\\n}\\n.page p {\\n  max-width: 47ch;\\n  min-height: 175px;\\n}");', solution: `.page {
  width: min(100%, 420px);
  max-width: 780px;
  margin: 0 auto;
}
.page img {
  display: block;
  width: 100%;
  aspect-ratio: 2 / 1;
  object-fit: cover;
  object-position: 0 100%;
}
.page p {
  max-width: 47ch;
  min-height: 175px;
}`, hint: { en: 'First step: **`.page`**: `min(100%, 420px)` wide, at most `780px` wide, in the middle of the page (automatic margin left and right)', hi: 'Pehla kadam: **`.page`**: `min(100%, 420px)` chauda, zyada se zyada `780px` chauda, page ke beech (left-right automatic margin)' } } },
  ],
};
