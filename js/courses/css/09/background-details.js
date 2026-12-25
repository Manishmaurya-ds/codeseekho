export default {
  id: 'background-details',
  title: { en: 'Size, place, repeat: all values', hi: 'Size, jagah, dohraana: saari values' },
  blocks: [
    { en: 'Here are all the screws. The box always has the same photo or pattern, only one property changes.', hi: 'Yahan saare pench hain. Box mein hamesha wahi photo ya pattern, sirf ek property badalti hai.' },
    { exercise: { task: { en: 'The whole photo is visible, nothing is cut, even if a part of the box stays empty: `contain`; do not repeat it.', hi: 'Poori photo dikhe, kuch na kate, chahe box khaali rahe: `contain`; dohraao mat.' }, html: `<style data-cs>
@layer base {
  .view { height: 200px; border: 2px solid #7b93b8; background-image: url(photos/sea.jpg); }
}
</style>
<div class="view"></div>`, starter: '', test: 'return sheet(".view {\\n  background-size: contain;\\n  background-repeat: no-repeat;\\n}");', solution: `.view {
  background-size: contain;
  background-repeat: no-repeat;
}` } },
    { exercise: { task: { en: 'The photo fills the box; what is cut off should be cut at the bottom: position `top`.', hi: 'Photo box bhare; kate to neeche se: position `top`.' }, html: `<style data-cs>
@layer base {
  .view { height: 200px; border: 2px solid #7b93b8; background-image: url(photos/sea.jpg); }
}
</style>
<div class="view"></div>`, starter: '', test: 'return sheet(".view {\\n  background-size: cover;\\n  background-position: top;\\n}");', solution: `.view {
  background-size: cover;
  background-position: top;
}` } },
    { exercise: { task: { en: 'Pressed flat: exactly as wide and as high as the box, `100% 100%`.', hi: 'Dabi hui: box jitni chaudi aur oonchi, `100% 100%`.' }, html: `<style data-cs>
@layer base {
  .view { height: 200px; border: 2px solid #7b93b8; background-image: url(photos/sea.jpg); }
}
</style>
<div class="view"></div>`, starter: '', test: 'return sheet(".view {\\n  background-size: 100% 100%;\\n}");', solution: `.view {
  background-size: 100% 100%;
}` } },
    { exercise: { task: { en: 'Tiles, each `80px 60px`, with equal gaps between them: `background-repeat: space`.', hi: 'Tiles, har ek `80px 60px`, beech mein barabar jagah: `background-repeat: space`.' }, html: `<style data-cs>
@layer base {
  .view { height: 200px; border: 2px solid #7b93b8; background-image: url(photos/sea.jpg); }
}
</style>
<div class="view"></div>`, starter: '', test: 'return sheet(".view {\\n  background-size: 80px 60px;\\n  background-repeat: space;\\n}");', solution: `.view {
  background-size: 80px 60px;
  background-repeat: space;
}` } },
    { exercise: { task: { en: 'Tiles `80px 60px`, but slightly stretched so that they fit without gaps: `round`.', hi: 'Tiles `80px 60px`, thodi khinchi taaki bina jagah fit hon: `round`.' }, html: `<style data-cs>
@layer base {
  .view { height: 200px; border: 2px solid #7b93b8; background-image: url(photos/sea.jpg); }
}
</style>
<div class="view"></div>`, starter: '', test: 'return sheet(".view {\\n  background-size: 80px 60px;\\n  background-repeat: round;\\n}");', solution: `.view {
  background-size: 80px 60px;
  background-repeat: round;
}` } },
    { exercise: { task: { en: 'One tile of `90px 60px`, 20 pixels from the left and 30 from the top.', hi: 'Ek tile `90px 60px`, left se 20 aur upar se 30 pixel.' }, html: `<style data-cs>
@layer base {
  .view { height: 200px; border: 2px solid #7b93b8; background-image: url(photos/sea.jpg); }
}
</style>
<div class="view"></div>`, starter: '', test: 'return sheet(".view {\\n  background-size: 90px 60px;\\n  background-repeat: no-repeat;\\n  background-position: 20px 30px;\\n}");', solution: `.view {
  background-size: 90px 60px;
  background-repeat: no-repeat;
  background-position: 20px 30px;
}` } },
    { exercise: { task: { en: 'The same tile, 15 pixels from the **right** and 10 from the **bottom**: `right 15px bottom 10px`.', hi: 'Wahi tile, **right** se 15, **neeche** se 10 pixel: `right 15px bottom 10px`.' }, html: `<style data-cs>
@layer base {
  .view { height: 200px; border: 2px solid #7b93b8; background-image: url(photos/sea.jpg); }
}
</style>
<div class="view"></div>`, starter: '', test: 'return sheet(".view {\\n  background-size: 90px 60px;\\n  background-repeat: no-repeat;\\n  background-position: right 15px bottom 10px;\\n}");', solution: `.view {
  background-size: 90px 60px;
  background-repeat: no-repeat;
  background-position: right 15px bottom 10px;
}` } },
    { exercise: { task: { en: 'Only the place from left to right: `background-position-x: 70%`, and from top to bottom `background-position-y: 40px`, photo `300px` wide.', hi: 'Left-right jagah alag: `background-position-x: 70%`, upar-neeche `background-position-y: 40px`, photo `300px` chaudi.' }, html: `<style data-cs>
@layer base {
  .view { height: 200px; border: 2px solid #7b93b8; background-image: url(photos/sea.jpg); }
}
</style>
<div class="view"></div>`, starter: '', test: 'return sheet(".view {\\n  background-size: 300px;\\n  background-position-x: 70%;\\n  background-position-y: 40px;\\n}");', solution: `.view {
  background-size: 300px;
  background-position-x: 70%;
  background-position-y: 40px;
}` } },
    { quiz: [{ q: { en: 'What is the difference between `cover` and `contain`?', hi: '`cover` aur `contain` mein fark?' }, options: [{ en: '`cover` is faster', hi: '`cover` tez hai' }, { en: '`cover` fills the box and cuts, `contain` shows everything and may leave gaps', hi: '`cover` box bharta hai aur kaat-ta hai, `contain` sab dikhata hai, jagah khaali reh sakti hai' }, { en: '`contain` repeats the picture', hi: '`contain` picture dohraata hai' }], answer: 1, why: { en: 'Cover the table with a cloth: it hangs over. Contain it in a box: there is room left.', hi: 'Table par kapda: latakta hai. Dabbe mein rakha: jagah bachti hai.' } }] },
  ],
};
