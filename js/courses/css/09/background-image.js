export default {
  id: 'background-image',
  title: { en: 'A picture as the ground', hi: 'Picture zameen par' },
  blocks: [
    { en: '`background-image: url("…")` puts a picture behind the content. It repeats like tiles until the box is full. Three more properties tame it: `background-size`, `background-position`, `background-repeat`.', hi: '`background-image: url("…")` content ke peeche picture rakhta hai. Wo tiles ki tarah dohraati hai jab tak box bhar na jaaye. Teen property use kaabu karti hain: `background-size`, `background-position`, `background-repeat`.' },
    { title: { en: 'The big photo, and the small tile', hi: 'Badi photo, aur chhoti tile' }, code: `.hero {
  background-image: url("photos/peaks.jpg");
  background-size: cover;
  background-position: center;
  color: white;
}
.paper {
  background-image: url("pics/pattern.svg");
}`, html: `<style data-cs>
@layer base {
  .hero { min-height: 240px; }
  .hero h1 { margin: 0; padding: 30px; }
  .paper { padding: 30px; }
}
</style>
<div class="hero"><h1>Above the clouds</h1></div>
<div class="paper"><p>Small tiles, endless paper.</p></div>` },
    { how: { en: `1. \`cover\` makes the photo as large as needed to fill the box, whatever is too much is cut off.
2. \`center\`: if something is cut, then on all sides equally.
3. The pattern has no size, so it simply repeats.`, hi: `1. \`cover\` photo ko itna bada karta hai ki box bhar jaaye, zyada hissa kat-ta hai.
2. \`center\`: kate to sab taraf barabar.
3. Pattern ka size nahi diya, isliye dohraata hai.` } },
    { exercise: { task: { en: '`.hero` gets `photos/hills.jpg`, filling the box, in the middle.', hi: '`.hero` par `photos/hills.jpg`, box bhare, beech mein.' }, html: `<style data-cs>
@layer base {
  .hero { min-height: 240px; }
  .hero h1 { margin: 0; padding: 30px; }
  .paper { padding: 30px; }
}
</style>
<div class="hero"><h1>Above the clouds</h1></div>
<div class="paper"><p>Small tiles, endless paper.</p></div>`, starter: '', test: 'return sheet(".hero {\\n  background-image: url(\\"photos/hills.jpg\\");\\n  background-size: cover;\\n  background-position: center;\\n}");', solution: `.hero {
  background-image: url("photos/hills.jpg");
  background-size: cover;
  background-position: center;
}` } },
    { exercise: { task: { en: '`.paper`: the pattern only from left to right (`background-repeat: repeat-x`).', hi: '`.paper`: pattern sirf left se right (`background-repeat: repeat-x`).' }, html: `<style data-cs>
@layer base {
  .hero { min-height: 240px; }
  .hero h1 { margin: 0; padding: 30px; }
  .paper { padding: 30px; }
}
</style>
<div class="hero"><h1>Above the clouds</h1></div>
<div class="paper"><p>Small tiles, endless paper.</p></div>`, starter: '', test: 'return sheet(".paper {\\n  background-image: url(\\"pics/pattern.svg\\");\\n  background-repeat: repeat-x;\\n}");', solution: `.paper {
  background-image: url("pics/pattern.svg");
  background-repeat: repeat-x;
}` } },
    { exercise: { task: { en: '`.paper`: one single sun `pics/chai.svg`, `60px` big, in the corner on the right at the bottom, not repeated.', hi: '`.paper`: ek hi `pics/chai.svg`, `60px`, right neeche kone mein, dohraaye nahi.' }, html: `<style data-cs>
@layer base {
  .hero { min-height: 240px; }
  .hero h1 { margin: 0; padding: 30px; }
  .paper { padding: 30px; }
}
</style>
<div class="hero"><h1>Above the clouds</h1></div>
<div class="paper"><p>Small tiles, endless paper.</p></div>`, starter: '', test: 'return sheet(".paper {\\n  background-image: url(\\"pics/chai.svg\\");\\n  background-size: 60px;\\n  background-position: right bottom;\\n  background-repeat: no-repeat;\\n}");', solution: `.paper {
  background-image: url("pics/chai.svg");
  background-size: 60px;
  background-position: right bottom;
  background-repeat: no-repeat;
}` } },
    { warn: { en: 'A picture that belongs to the **content** (a product, a face) goes into the HTML as `<img>` with `alt`. A background is only decoration, blind visitors never hear about it.', hi: 'Jo picture **content** hai (product, chehra) wo HTML mein `<img>` aur `alt` ke saath. Background sirf sajawat hai, blind visitors ko pata nahi chalta.' } },
  ],
};
