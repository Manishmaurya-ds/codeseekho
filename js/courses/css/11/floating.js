export default {
  id: 'floating',
  title: { en: 'Text that flows around: float, clear, shape-outside', hi: 'Text jo charon taraf bahe: float, clear, shape-outside' },
  blocks: [
    { en: 'Today layouts are made with Flex and Grid. But `float` can still do one thing nobody else can: a text flows **around** a picture. `clear` says: start below all floats. `shape-outside` lets the text follow a curve.', hi: 'Aaj layout Flex aur Grid se. Par `float` ek cheez ab bhi akela karta hai: text picture ke **charon taraf** behta hai. `clear`: saare float ke neeche shuru. `shape-outside`: text curve ke saath chale.' },
    { title: { en: 'Text along a circle', hi: 'Gole ke saath text' }, code: `img {
  float: left;
  margin-right: 14px;
  border-radius: 50%;
  shape-outside: circle(50%);
  shape-margin: 12px;
}`, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; }
}
</style>
<article class="story"><img src="photos/moon.jpg" alt="Moon" width="110" height="110"><p>That night it was closer than ever. People stood on the roofs with cups in their hands and spoke quietly, as if it could hear them. Somebody had brought a ladder.</p><h3 class="next">The next morning</h3></article>` },
    { how: { en: '`border-radius` makes the picture round, `shape-outside` tells the text about it. `shape-margin` keeps a distance.', hi: '`border-radius` picture gol karta hai, `shape-outside` text ko batata hai. `shape-margin` doori rakhta hai.' } },
    { exercise: { task: { en: 'The picture stands on the right, the text flows on its left; `16px` margin on the left of the picture.', hi: 'Picture right mein, text left mein bahe; picture ke left `16px` margin.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; }
}
</style>
<article class="story"><img src="photos/moon.jpg" alt="Moon" width="110" height="110"><p>That night it was closer than ever. People stood on the roofs with cups in their hands and spoke quietly, as if it could hear them. Somebody had brought a ladder.</p><h3 class="next">The next morning</h3></article>`, starter: '', test: 'return sheet("img {\\n  float: right;\\n  margin-left: 16px;\\n}");', solution: `img {
  float: right;
  margin-left: 16px;
}` } },
    { exercise: { task: { en: 'The picture on the left, and `.next` starts below it.', hi: 'Picture left mein, `.next` uske neeche se shuru.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; }
}
</style>
<article class="story"><img src="photos/moon.jpg" alt="Moon" width="110" height="110"><p>That night it was closer than ever. People stood on the roofs with cups in their hands and spoke quietly, as if it could hear them. Somebody had brought a ladder.</p><h3 class="next">The next morning</h3></article>`, starter: '', test: 'return sheet("img {\\n  float: left;\\n}\\n.next {\\n  clear: both;\\n}");', solution: `img {
  float: left;
}
.next {
  clear: both;
}` } },
    { exercise: { task: { en: 'The text follows a slanted line: `float: left`, `shape-outside: polygon(0 0, 100% 0, 40% 100%, 0 100%)` and the same `clip-path`.', hi: 'Text tirchhi line ke saath: `float: left`, `shape-outside: polygon(0 0, 100% 0, 40% 100%, 0 100%)`, wahi `clip-path`.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; }
}
</style>
<article class="story"><img src="photos/moon.jpg" alt="Moon" width="110" height="110"><p>That night it was closer than ever. People stood on the roofs with cups in their hands and spoke quietly, as if it could hear them. Somebody had brought a ladder.</p><h3 class="next">The next morning</h3></article>`, starter: '', test: 'return sheet("img {\\n  float: left;\\n  shape-outside: polygon(0 0, 100% 0, 40% 100%, 0 100%);\\n  clip-path: polygon(0 0, 100% 0, 40% 100%, 0 100%);\\n}");', solution: `img {
  float: left;
  shape-outside: polygon(0 0, 100% 0, 40% 100%, 0 100%);
  clip-path: polygon(0 0, 100% 0, 40% 100%, 0 100%);
}` } },
    { exercise: { task: { en: 'The shape comes out of a picture: `float: left`, `shape-outside: url(pics/cat.svg)`, taken from 0.5 solid (`shape-image-threshold: 0.5`).', hi: 'Shape picture se: `float: left`, `shape-outside: url(pics/cat.svg)`, 0.5 thos se (`shape-image-threshold: 0.5`).' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; }
}
</style>
<article class="story"><img src="photos/moon.jpg" alt="Moon" width="110" height="110"><p>That night it was closer than ever. People stood on the roofs with cups in their hands and spoke quietly, as if it could hear them. Somebody had brought a ladder.</p><h3 class="next">The next morning</h3></article>`, starter: '', test: 'return sheet("img {\\n  float: left;\\n  shape-outside: url(pics/cat.svg);\\n  shape-image-threshold: 0.5;\\n}");', solution: `img {
  float: left;
  shape-outside: url(pics/cat.svg);
  shape-image-threshold: 0.5;
}` } },
  ],
};
