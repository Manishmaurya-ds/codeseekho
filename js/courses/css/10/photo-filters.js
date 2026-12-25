export default {
  id: 'photo-filters',
  title: { en: 'Photo filters', hi: 'Photo filter' },
  blocks: [
    { en: '`filter` works on the finished element like the filters in a photo app. Several filters stand one after the other **without** commas, and the order matters.', hi: '`filter` taiyaar element par photo app ke filter jaisa kaam karta hai. Kai filter **bina** comma ek ke baad ek, aur order matter karta hai.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { filter: grayscale(1); }
.two { filter: sepia(0.8); }
.three { filter: blur(4px); }
.four { filter: brightness(1.4); }
.five { filter: contrast(1.8); }
.six { filter: saturate(3); }
.seven { filter: hue-rotate(180deg); }
.eight { filter: invert(1); }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
}
</style>
<main class="show">
<section>
  <code>filter: grayscale(1)</code>
  <img class="hill-photo one" src="photos/hills.jpg" alt="Hills in the fog" width="260">
</section>
<section>
  <code>filter: sepia(0.8)</code>
  <img class="hill-photo two" src="photos/hills.jpg" alt="Hills in the fog" width="260">
</section>
<section>
  <code>filter: blur(4px)</code>
  <img class="hill-photo three" src="photos/hills.jpg" alt="Hills in the fog" width="260">
</section>
<section>
  <code>filter: brightness(1.4)</code>
  <img class="hill-photo four" src="photos/hills.jpg" alt="Hills in the fog" width="260">
</section>
<section>
  <code>filter: contrast(1.8)</code>
  <img class="hill-photo five" src="photos/hills.jpg" alt="Hills in the fog" width="260">
</section>
<section>
  <code>filter: saturate(3)</code>
  <img class="hill-photo six" src="photos/hills.jpg" alt="Hills in the fog" width="260">
</section>
<section>
  <code>filter: hue-rotate(180deg)</code>
  <img class="hill-photo seven" src="photos/hills.jpg" alt="Hills in the fog" width="260">
</section>
<section>
  <code>filter: invert(1)</code>
  <img class="hill-photo eight" src="photos/hills.jpg" alt="Hills in the fog" width="260">
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`filter: grayscale(1)\` | the photo is black and white |
| \`filter: sepia(0.8)\` | the photo is old and brown (0.8) |
| \`filter: blur(4px)\` | the photo is blurred by 4 pixels |
| \`filter: brightness(1.4)\` | the photo is 1.4 times as bright |
| \`filter: contrast(1.8)\` | light and dark differ 1.8 times as much |
| \`filter: saturate(3)\` | the colours are 3 times as strong |
| \`filter: hue-rotate(180deg)\` | all colours are turned by 180 degrees on the wheel |
| \`filter: invert(1)\` | the photo is a negative |
| \`filter: opacity(0.4)\` | the photo is 40 percent solid (0.4) |
| \`filter: drop-shadow(0 12px 14px rgb(0 0 0 / 50%))\` | a shadow follows the shape: 12 down, 14 soft, black 50% |
| \`filter: grayscale(1) contrast(1.5) brightness(1.1)\` | first black and white, then 1.5 contrast, then 1.1 bright |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`filter: grayscale(1)\` | photo black and white |
| \`filter: sepia(0.8)\` | photo purani, bhoori (0.8) |
| \`filter: blur(4px)\` | photo 4 pixel dhundhli |
| \`filter: brightness(1.4)\` | photo 1.4 guna chamakdaar |
| \`filter: contrast(1.8)\` | halke aur gehre ka fark 1.8 guna |
| \`filter: saturate(3)\` | rang 3 guna tez |
| \`filter: hue-rotate(180deg)\` | saare rang pahiye par 180 degree ghoome |
| \`filter: invert(1)\` | photo negative |
| \`filter: opacity(0.4)\` | photo 40 percent thos (0.4) |
| \`filter: drop-shadow(0 12px 14px rgb(0 0 0 / 50%))\` | shadow shape ke saath: 12 neeche, 14 naram, kaala 50% |
| \`filter: grayscale(1) contrast(1.5) brightness(1.1)\` | pehle black and white, phir contrast 1.5, phir brightness 1.1 |` },
    { quiz: [{ q: { en: 'What does `filter: brightness(1.4)` do?', hi: '`filter: brightness(1.4)` kya karta hai?' }, options: [{ en: 'All colours are turned by 180 degrees on the wheel', hi: 'Saare rang pahiye par 180 degree ghoome' }, { en: 'The photo is 1.4 times as bright', hi: 'Photo 1.4 guna chamakdaar' }, { en: 'Light and dark differ 1.8 times as much', hi: 'Halke aur gehre ka fark 1.8 guna' }, { en: 'The colours are 3 times as strong', hi: 'Rang 3 guna tez' }], answer: 1, why: { en: '`filter: brightness(1.4)`: the photo is 1.4 times as bright.', hi: '`filter: brightness(1.4)`: photo 1.4 guna chamakdaar.' } }, { q: { en: 'Which line do you need for this: a shadow follows the shape: 12 down, 14 soft, black 50%?', hi: 'Iske liye kaunsi line: shadow shape ke saath: 12 neeche, 14 naram, kaala 50%?' }, options: ['filter: sepia(0.8)', 'filter: drop-shadow(0 12px 14px rgb(0 0 0 / 50%))', 'filter: grayscale(1) contrast(1.5) brightness(1.1)', 'filter: grayscale(1)'], answer: 1, why: { en: '`filter: drop-shadow(0 12px 14px rgb(0 0 0 / 50%))` is the one. A shadow follows the shape: 12 down, 14 soft, black 50%.', hi: '`filter: drop-shadow(0 12px 14px rgb(0 0 0 / 50%))` sahi hai. Shadow shape ke saath: 12 neeche, 14 naram, kaala 50%.' } }] },
    { exercise: { task: { en: '**The photo of the cup** (`.cup-photo`): the photo is black and white. You need `filter`.', hi: '**Cup ki photo** (`.cup-photo`): photo black and white. Isme `filter` lagega.' }, html: '<img class="cup-photo" src="photos/cup.jpg" alt="Cup of tea" width="240">', starter: '', test: 'return sheet(".cup-photo {\\n  filter: grayscale(1);\\n}");', solution: `.cup-photo {
  filter: grayscale(1);
}` } },
    { exercise: { task: { en: '**The photo of the city** (`.city-photo`): the photo is old and brown (0.8). You need `filter`.', hi: '**City ki photo** (`.city-photo`): photo purani, bhoori (0.8). Isme `filter` lagega.' }, html: '<img class="city-photo" src="photos/city.jpg" alt="Crossing from above" width="260">', starter: '', test: 'return sheet(".city-photo {\\n  filter: sepia(0.8);\\n}");', solution: `.city-photo {
  filter: sepia(0.8);
}` } },
    { exercise: { task: { en: '**The photo of the strawberries** (`.fruit-photo`): the photo is blurred by 4 pixels. You need `filter`.', hi: '**Strawberry ki photo** (`.fruit-photo`): photo 4 pixel dhundhli. Isme `filter` lagega.' }, html: '<img class="fruit-photo" src="photos/strawberry.jpg" alt="Bowl of strawberries" width="260">', starter: '', test: 'return sheet(".fruit-photo {\\n  filter: blur(4px);\\n}");', solution: `.fruit-photo {
  filter: blur(4px);
}` } },
    { exercise: { task: { en: '**The photo of the watch** (`.watch-photo`): the photo is 1.4 times as bright. You need `filter`.', hi: '**Ghadi ki photo** (`.watch-photo`): photo 1.4 guna chamakdaar. Isme `filter` lagega.' }, html: '<img class="watch-photo" src="photos/watch.jpg" alt="Watch" width="240">', starter: '', test: 'return sheet(".watch-photo {\\n  filter: brightness(1.4);\\n}");', solution: `.watch-photo {
  filter: brightness(1.4);
}` } },
    { exercise: { task: { en: '**The photo of the guitar** (`.guitar-photo`): light and dark differ 1.8 times as much. You need `filter`.', hi: '**Guitar ki photo** (`.guitar-photo`): halke aur gehre ka fark 1.8 guna. Isme `filter` lagega.' }, html: '<img class="guitar-photo" src="photos/guitar.jpg" alt="Guitar player" width="260">', starter: '', test: 'return sheet(".guitar-photo {\\n  filter: contrast(1.8);\\n}");', solution: `.guitar-photo {
  filter: contrast(1.8);
}` } },
    { exercise: { task: { en: '**The photo of the trees** (`.tree-photo`): the colours are 3 times as strong. You need `filter`.', hi: '**Pedon ki photo** (`.tree-photo`): rang 3 guna tez. Isme `filter` lagega.' }, html: '<img class="tree-photo" src="photos/larch.jpg" alt="Yellow trees" width="260">', starter: '', test: 'return sheet(".tree-photo {\\n  filter: saturate(3);\\n}");', solution: `.tree-photo {
  filter: saturate(3);
}` } },
    { exercise: { task: { en: '**The photo of the desk** (`.desk-photo`): all colours are turned by 180 degrees on the wheel.', hi: '**Desk ki photo** (`.desk-photo`): saare rang pahiye par 180 degree ghoome.' }, html: '<img class="desk-photo" src="photos/desk.jpg" alt="Desk" width="260">', starter: '', test: 'return sheet(".desk-photo {\\n  filter: hue-rotate(180deg);\\n}");', solution: `.desk-photo {
  filter: hue-rotate(180deg);
}`, hint: { en: 'You need `filter`.', hi: 'Isme `filter` lagega.' } } },
    { exercise: { task: { en: '**The photo of the sea** (`.sea-photo`): the photo is a negative.', hi: '**Samundar ki photo** (`.sea-photo`): photo negative.' }, html: '<img class="sea-photo" src="photos/sea.jpg" alt="Calm grey sea" width="260">', starter: '', test: 'return sheet(".sea-photo {\\n  filter: invert(1);\\n}");', solution: `.sea-photo {
  filter: invert(1);
}`, hint: { en: 'You need `filter`.', hi: 'Isme `filter` lagega.' } } },
    { exercise: { task: { en: '**The photo of the cat** (`.cat-photo`): the photo is 40 percent solid (0.4).', hi: '**Cat ki photo** (`.cat-photo`): photo 40 percent thos (0.4).' }, html: '<img class="cat-photo" src="photos/cat.jpg" alt="Cat with green eyes" width="240">', starter: '', test: 'return sheet(".cat-photo {\\n  filter: opacity(0.4);\\n}");', solution: `.cat-photo {
  filter: opacity(0.4);
}`, hint: { en: 'You need `filter`.', hi: 'Isme `filter` lagega.' } } },
    { exercise: { task: { en: '**The photo of the hills** (`.hill-photo`): a shadow follows the shape: 12 down, 14 soft, black 50%.', hi: '**Pahadon ki photo** (`.hill-photo`): shadow shape ke saath: 12 neeche, 14 naram, kaala 50%.' }, html: '<img class="hill-photo" src="photos/hills.jpg" alt="Hills in the fog" width="260">', starter: '', test: 'return sheet(".hill-photo {\\n  filter: drop-shadow(0 12px 14px rgb(0 0 0 / 50%));\\n}");', solution: `.hill-photo {
  filter: drop-shadow(0 12px 14px rgb(0 0 0 / 50%));
}`, hint: { en: 'You need `filter`.', hi: 'Isme `filter` lagega.' } } },
    { exercise: { task: { en: '**The photo of the cup** (`.cup-photo`): first black and white, then 1.5 contrast, then 1.1 bright.', hi: '**Cup ki photo** (`.cup-photo`): pehle black and white, phir contrast 1.5, phir brightness 1.1.' }, html: '<img class="cup-photo" src="photos/cup.jpg" alt="Cup of tea" width="240">', starter: '', test: 'return sheet(".cup-photo {\\n  filter: grayscale(1) contrast(1.5) brightness(1.1);\\n}");', solution: `.cup-photo {
  filter: grayscale(1) contrast(1.5) brightness(1.1);
}`, hint: { en: 'You need `filter`.', hi: 'Isme `filter` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The photo of the city** (`.city-photo`): a shadow follows the shape: 12 down, 14 soft, black 50%.', hi: '**Khaali jagah bharo.** **City ki photo** (`.city-photo`): shadow shape ke saath: 12 neeche, 14 naram, kaala 50%.' }, html: '<img class="city-photo" src="photos/city.jpg" alt="Crossing from above" width="260">', starter: `.city-photo {
  filter: ___;
}`, test: 'return sheet(".city-photo {\\n  filter: drop-shadow(0 12px 14px rgb(0 0 0 / 50%));\\n}");', solution: `.city-photo {
  filter: drop-shadow(0 12px 14px rgb(0 0 0 / 50%));
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The photo of the strawberries** (`.fruit-photo`): the photo is old and brown (0.8).', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Strawberry ki photo** (`.fruit-photo`): photo purani, bhoori (0.8).' }, html: '<img class="fruit-photo" src="photos/strawberry.jpg" alt="Bowl of strawberries" width="260">', starter: `.fruit-photo {
  filter sepia(0.8);
}`, test: 'return sheet(".fruit-photo {\\n  filter: sepia(0.8);\\n}");', solution: `.fruit-photo {
  filter: sepia(0.8);
}` } },
    { exercise: { task: { en: `**Two at once.**

- The photo of the watch (\`.watch-photo\`): the photo is a negative
- The photo of the guitar (\`.guitar-photo\`): the colours are 3 times as strong`, hi: `**Do ek saath.**

- Ghadi ki photo (\`.watch-photo\`): photo negative
- Guitar ki photo (\`.guitar-photo\`): rang 3 guna tez` }, html: `<img class="watch-photo" src="photos/watch.jpg" alt="Watch" width="240">
<img class="guitar-photo" src="photos/guitar.jpg" alt="Guitar player" width="260">`, starter: '', test: 'return sheet(".watch-photo {\\n  filter: invert(1);\\n}\\n.guitar-photo {\\n  filter: saturate(3);\\n}");', solution: `.watch-photo {
  filter: invert(1);
}
.guitar-photo {
  filter: saturate(3);
}` } },
    { tip: { en: '`drop-shadow` follows the **shape** of a picture with a see-through ground, `box-shadow` always draws a rectangle.', hi: '`drop-shadow` paardarshi picture ki **shape** ke saath chalta hai, `box-shadow` hamesha rectangle.' } },
    { exercise: { task: { en: 'A filter of your own, written in SVG with the id `wavy`: `filter: url(#wavy)`.', hi: 'SVG mein likha apna filter, id `wavy`: `filter: url(#wavy)`.' }, html: `<svg width="0" height="0"><filter id="wavy"><feTurbulence baseFrequency="0.03" numOctaves="2"/><feDisplacementMap in="SourceGraphic" scale="18"/></filter></svg>
<img class="film" src="photos/guitar.jpg" alt="Guitar" width="240">`, starter: '', test: 'return sheet(".film {\\n  filter: url(#wavy);\\n}");', solution: `.film {
  filter: url(#wavy);
}` } },
    { exercise: { task: { en: 'Colour comes back under the mouse: `.film` is `grayscale(1)`, on hover `grayscale(0)`, and the change takes `0.5s` (`transition: filter 0.5s`).', hi: 'Mouse aane par rang wapas: `.film` `grayscale(1)`, hover par `grayscale(0)`, badlaav `0.5s` (`transition: filter 0.5s`).' }, html: `<svg width="0" height="0"><filter id="wavy"><feTurbulence baseFrequency="0.03" numOctaves="2"/><feDisplacementMap in="SourceGraphic" scale="18"/></filter></svg>
<img class="film" src="photos/guitar.jpg" alt="Guitar" width="240">`, starter: '', test: 'return sheet(".film {\\n  filter: grayscale(1);\\n  transition: filter 0.5s;\\n}\\n.film:hover {\\n  filter: grayscale(0);\\n}");', solution: `.film {
  filter: grayscale(1);
  transition: filter 0.5s;
}
.film:hover {
  filter: grayscale(0);
}` } },
  ],
};
