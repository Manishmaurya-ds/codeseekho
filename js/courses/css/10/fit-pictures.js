export default {
  id: 'fit-pictures',
  title: { en: 'Pictures that never look squeezed', hi: 'Pictures jo kabhi dabi na lagein' },
  blocks: [
    { en: 'An `<img>` with a fixed width **and** height gets pressed or pulled. `object-fit` decides how the picture fills its frame, `object-position` which part you see.', hi: 'Fix width **aur** height wali `<img>` dab ya khinch jaati hai. `object-fit` tay karta hai picture frame ko kaise bhare, `object-position` kaunsa hissa dikhe.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { height: 260px; object-fit: cover; }
.two { height: 260px; object-fit: contain; }
.three { height: 260px; object-fit: fill; }
.four { height: 200px; object-fit: none; }
.five { height: 200px; object-fit: scale-down; }
.six {
  height: 120px;
  object-fit: cover;
  object-position: top;
}
.seven {
  height: 120px;
  object-fit: cover;
  object-position: 20% 80%;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
}
</style>
<main class="show">
<section>
  <code>height: 260px; object-fit: cover</code>
  <img class="sea-photo one" src="photos/sea.jpg" alt="Calm grey sea" width="260">
</section>
<section>
  <code>height: 260px; object-fit: contain</code>
  <img class="sea-photo two" src="photos/sea.jpg" alt="Calm grey sea" width="260">
</section>
<section>
  <code>height: 260px; object-fit: fill</code>
  <img class="sea-photo three" src="photos/sea.jpg" alt="Calm grey sea" width="260">
</section>
<section>
  <code>height: 200px; object-fit: none</code>
  <img class="sea-photo four" src="photos/sea.jpg" alt="Calm grey sea" width="260">
</section>
<section>
  <code>height: 200px; object-fit: scale-down</code>
  <img class="sea-photo five" src="photos/sea.jpg" alt="Calm grey sea" width="260">
</section>
<section>
  <code>height: 120px; object-fit: cover; object-position: top</code>
  <img class="sea-photo six" src="photos/sea.jpg" alt="Calm grey sea" width="260">
</section>
<section>
  <code>height: 120px; object-fit: cover; object-position: 20% 80%</code>
  <img class="sea-photo seven" src="photos/sea.jpg" alt="Calm grey sea" width="260">
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`height: 260px; object-fit: cover\` | the frame is 260 pixels high, the photo fills it and is cut |
| \`height: 260px; object-fit: contain\` | the frame is 260 pixels high, the whole photo is visible |
| \`height: 260px; object-fit: fill\` | the frame is 260 pixels high, the photo is pulled to fit |
| \`height: 200px; object-fit: none\` | the frame is 200 pixels high, the photo keeps its real size and is cut |
| \`height: 200px; object-fit: scale-down\` | the frame is 200 pixels high; whole photo, but never larger than it really is |
| \`height: 120px; object-fit: cover; object-position: top\` | 120 pixels high, filled, and you see the upper part |
| \`height: 120px; object-fit: cover; object-position: 20% 80%\` | 120 pixels high, filled, the point 20% 80% of the photo stays visible |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`height: 260px; object-fit: cover\` | frame 260 pixel ooncha, photo bharti hai aur kat-ti hai |
| \`height: 260px; object-fit: contain\` | frame 260 pixel ooncha, poori photo dikhe |
| \`height: 260px; object-fit: fill\` | frame 260 pixel ooncha, photo kheench kar fit |
| \`height: 200px; object-fit: none\` | frame 200 pixel ooncha, photo asli size mein, kati hui |
| \`height: 200px; object-fit: scale-down\` | frame 200 pixel ooncha; poori photo, par asli se badi nahi |
| \`height: 120px; object-fit: cover; object-position: top\` | 120 pixel ooncha, bhara, upar ka hissa dikhe |
| \`height: 120px; object-fit: cover; object-position: 20% 80%\` | 120 pixel ooncha, bhara, photo ka 20% 80% point dikhe |` },
    { quiz: [{ q: { en: 'What does `height: 200px; object-fit: scale-down` do?', hi: '`height: 200px; object-fit: scale-down` kya karta hai?' }, options: [{ en: 'The frame is 260 pixels high, the photo fills it and is cut', hi: 'Frame 260 pixel ooncha, photo bharti hai aur kat-ti hai' }, { en: 'The frame is 200 pixels high; whole photo, but never larger than it really is', hi: 'Frame 200 pixel ooncha; poori photo, par asli se badi nahi' }, { en: '120 pixels high, filled, and you see the upper part', hi: '120 pixel ooncha, bhara, upar ka hissa dikhe' }, { en: '120 pixels high, filled, the point 20% 80% of the photo stays visible', hi: '120 pixel ooncha, bhara, photo ka 20% 80% point dikhe' }], answer: 1, why: { en: '`height: 200px; object-fit: scale-down`: the frame is 200 pixels high; whole photo, but never larger than it really is.', hi: '`height: 200px; object-fit: scale-down`: frame 200 pixel ooncha; poori photo, par asli se badi nahi.' } }, { q: { en: 'Which line do you need for this: the frame is 260 pixels high, the photo is pulled to fit?', hi: 'Iske liye kaunsi line: frame 260 pixel ooncha, photo kheench kar fit?' }, options: ['height: 120px; object-fit: cover; object-position: top', 'height: 260px; object-fit: fill', 'height: 200px; object-fit: none', 'height: 200px; object-fit: scale-down'], answer: 1, why: { en: '`height: 260px; object-fit: fill` is the one. The frame is 260 pixels high, the photo is pulled to fit.', hi: '`height: 260px; object-fit: fill` sahi hai. Frame 260 pixel ooncha, photo kheench kar fit.' } }] },
    { exercise: { task: { en: '**The photo of the cat** (`.cat-photo`): the frame is 260 pixels high, the photo fills it and is cut. You need `height`, `object-fit`.', hi: '**Cat ki photo** (`.cat-photo`): frame 260 pixel ooncha, photo bharti hai aur kat-ti hai. Isme `height`, `object-fit` lagega.' }, html: '<img class="cat-photo" src="photos/cat.jpg" alt="Cat with green eyes" width="240">', starter: '', test: 'return sheet(".cat-photo {\\n  height: 260px;\\n  object-fit: cover;\\n}");', solution: `.cat-photo {
  height: 260px;
  object-fit: cover;
}` } },
    { exercise: { task: { en: '**The photo of the hills** (`.hill-photo`): the frame is 260 pixels high, the whole photo is visible. You need `height`, `object-fit`.', hi: '**Pahadon ki photo** (`.hill-photo`): frame 260 pixel ooncha, poori photo dikhe. Isme `height`, `object-fit` lagega.' }, html: '<img class="hill-photo" src="photos/hills.jpg" alt="Hills in the fog" width="260">', starter: '', test: 'return sheet(".hill-photo {\\n  height: 260px;\\n  object-fit: contain;\\n}");', solution: `.hill-photo {
  height: 260px;
  object-fit: contain;
}` } },
    { exercise: { task: { en: '**The photo of the cup** (`.cup-photo`): the frame is 260 pixels high, the photo is pulled to fit. You need `height`, `object-fit`.', hi: '**Cup ki photo** (`.cup-photo`): frame 260 pixel ooncha, photo kheench kar fit. Isme `height`, `object-fit` lagega.' }, html: '<img class="cup-photo" src="photos/cup.jpg" alt="Cup of tea" width="240">', starter: '', test: 'return sheet(".cup-photo {\\n  height: 260px;\\n  object-fit: fill;\\n}");', solution: `.cup-photo {
  height: 260px;
  object-fit: fill;
}` } },
    { exercise: { task: { en: '**The photo of the city** (`.city-photo`): the frame is 200 pixels high, the photo keeps its real size and is cut. You need `height`, `object-fit`.', hi: '**City ki photo** (`.city-photo`): frame 200 pixel ooncha, photo asli size mein, kati hui. Isme `height`, `object-fit` lagega.' }, html: '<img class="city-photo" src="photos/city.jpg" alt="Crossing from above" width="260">', starter: '', test: 'return sheet(".city-photo {\\n  height: 200px;\\n  object-fit: none;\\n}");', solution: `.city-photo {
  height: 200px;
  object-fit: none;
}` } },
    { exercise: { task: { en: '**The photo of the strawberries** (`.fruit-photo`): the frame is 200 pixels high; whole photo, but never larger than it really is.', hi: '**Strawberry ki photo** (`.fruit-photo`): frame 200 pixel ooncha; poori photo, par asli se badi nahi.' }, html: '<img class="fruit-photo" src="photos/strawberry.jpg" alt="Bowl of strawberries" width="260">', starter: '', test: 'return sheet(".fruit-photo {\\n  height: 200px;\\n  object-fit: scale-down;\\n}");', solution: `.fruit-photo {
  height: 200px;
  object-fit: scale-down;
}`, hint: { en: 'You need `height`, `object-fit`.', hi: 'Isme `height`, `object-fit` lagega.' } } },
    { exercise: { task: { en: '**The photo of the watch** (`.watch-photo`): 120 pixels high, filled, and you see the upper part.', hi: '**Ghadi ki photo** (`.watch-photo`): 120 pixel ooncha, bhara, upar ka hissa dikhe.' }, html: '<img class="watch-photo" src="photos/watch.jpg" alt="Watch" width="240">', starter: '', test: 'return sheet(".watch-photo {\\n  height: 120px;\\n  object-fit: cover;\\n  object-position: top;\\n}");', solution: `.watch-photo {
  height: 120px;
  object-fit: cover;
  object-position: top;
}`, hint: { en: 'You need `height`, `object-fit`, `object-position`.', hi: 'Isme `height`, `object-fit`, `object-position` lagega.' } } },
    { exercise: { task: { en: '**The photo of the guitar** (`.guitar-photo`): 120 pixels high, filled, the point 20% 80% of the photo stays visible.', hi: '**Guitar ki photo** (`.guitar-photo`): 120 pixel ooncha, bhara, photo ka 20% 80% point dikhe.' }, html: '<img class="guitar-photo" src="photos/guitar.jpg" alt="Guitar player" width="260">', starter: '', test: 'return sheet(".guitar-photo {\\n  height: 120px;\\n  object-fit: cover;\\n  object-position: 20% 80%;\\n}");', solution: `.guitar-photo {
  height: 120px;
  object-fit: cover;
  object-position: 20% 80%;
}`, hint: { en: 'You need `height`, `object-fit`, `object-position`.', hi: 'Isme `height`, `object-fit`, `object-position` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The photo of the trees** (`.tree-photo`): the frame is 260 pixels high, the whole photo is visible.', hi: '**Khaali jagah bharo.** **Pedon ki photo** (`.tree-photo`): frame 260 pixel ooncha, poori photo dikhe.' }, html: '<img class="tree-photo" src="photos/larch.jpg" alt="Yellow trees" width="260">', starter: `.tree-photo {
  height: 260px;
  object-fit: ___;
}`, test: 'return sheet(".tree-photo {\\n  height: 260px;\\n  object-fit: contain;\\n}");', solution: `.tree-photo {
  height: 260px;
  object-fit: contain;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The photo of the desk** (`.desk-photo`): the frame is 260 pixels high, the whole photo is visible.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Desk ki photo** (`.desk-photo`): frame 260 pixel ooncha, poori photo dikhe.' }, html: '<img class="desk-photo" src="photos/desk.jpg" alt="Desk" width="260">', starter: `.desk-photo {
  height: 260px;
  object-fit contain;
}`, test: 'return sheet(".desk-photo {\\n  height: 260px;\\n  object-fit: contain;\\n}");', solution: `.desk-photo {
  height: 260px;
  object-fit: contain;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The photo of the sea (\`.sea-photo\`): 120 pixels high, filled, and you see the upper part
- The photo of the cat (\`.cat-photo\`): the frame is 260 pixels high, the whole photo is visible`, hi: `**Do ek saath.**

- Samundar ki photo (\`.sea-photo\`): 120 pixel ooncha, bhara, upar ka hissa dikhe
- Cat ki photo (\`.cat-photo\`): frame 260 pixel ooncha, poori photo dikhe` }, html: `<img class="sea-photo" src="photos/sea.jpg" alt="Calm grey sea" width="260">
<img class="cat-photo" src="photos/cat.jpg" alt="Cat with green eyes" width="240">`, starter: '', test: 'return sheet(".sea-photo {\\n  height: 120px;\\n  object-fit: cover;\\n  object-position: top;\\n}\\n.cat-photo {\\n  height: 260px;\\n  object-fit: contain;\\n}");', solution: `.sea-photo {
  height: 120px;
  object-fit: cover;
  object-position: top;
}
.cat-photo {
  height: 260px;
  object-fit: contain;
}` } },
    { exercise: { task: { en: 'A small pixel drawing should stay sharp when it is enlarged: `image-rendering: pixelated` for `.tiny`.', hi: 'Chhoti pixel drawing bada karne par saaf rahe: `.tiny` par `image-rendering: pixelated`.' }, html: `<img class="tiny" src="pics/ball.gif" alt="Ball" width="200">
<img class="side" src="photos/cat.jpg" alt="Cat" width="220">`, starter: '', test: 'return sheet(".tiny {\\n  image-rendering: pixelated;\\n}");', solution: `.tiny {
  image-rendering: pixelated;
}` } },
    { exercise: { task: { en: 'Ignore the turning information that phones write into a photo: `image-orientation: none` for `.side`.', hi: 'Phone photo mein ghumaav ki jo jaankari likhta hai use chhodo: `.side` par `image-orientation: none`.' }, html: `<img class="tiny" src="pics/ball.gif" alt="Ball" width="200">
<img class="side" src="photos/cat.jpg" alt="Cat" width="220">`, starter: '', test: 'return sheet(".side {\\n  image-orientation: none;\\n}");', solution: `.side {
  image-orientation: none;
}` } },
    { exercise: { task: { en: 'Show only a part of the picture: `object-view-box: inset(10% 30% 30% 20%)` for `.side`.', hi: 'Picture ka sirf ek hissa: `.side` par `object-view-box: inset(10% 30% 30% 20%)`.' }, html: `<img class="tiny" src="pics/ball.gif" alt="Ball" width="200">
<img class="side" src="photos/cat.jpg" alt="Cat" width="220">`, starter: '', test: 'return sheet(".side {\\n  object-view-box: inset(10% 30% 30% 20%);\\n}");', solution: `.side {
  object-view-box: inset(10% 30% 30% 20%);
}` } },
    { exercise: { task: { en: 'Every picture of the page fits every phone: `img` with `max-width: 100%` and `height: auto`. The most important line about pictures at all!', hi: 'Page ki har picture har phone mein fit: `img` par `max-width: 100%`, `height: auto`. Pictures ki sabse zaroori line!' }, html: `<img class="tiny" src="pics/ball.gif" alt="Ball" width="200">
<img class="side" src="photos/cat.jpg" alt="Cat" width="220">`, starter: '', test: 'return sheet("img {\\n  max-width: 100%;\\n  height: auto;\\n}");', solution: `img {
  max-width: 100%;
  height: auto;
}` } },
    { quiz: [{ q: { en: 'A round portrait: `width: 120px; height: 120px; border-radius: 50%`. The face looks squeezed. What is missing?', hi: 'Gol photo: `width: 120px; height: 120px; border-radius: 50%`. Chehra daba lagta hai. Kya nahi hai?' }, options: ['`object-fit: cover`', '`overflow: hidden`', '`aspect-ratio: 1`'], answer: 0, why: { en: 'The frame is square, the photo is not. `cover` cuts instead of squeezing.', hi: 'Frame chaukor hai, photo nahi. `cover` dabane ki jagah kaat-ta hai.' } }] },
  ],
};
