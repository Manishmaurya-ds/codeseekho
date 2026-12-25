export default {
  id: 'grid-idea',
  title: { en: 'Grid: draw the lines first', hi: 'Grid: pehle lines kheencho' },
  blocks: [
    { en: `Flex arranges things in **one** direction, Grid in **two**. For the parent you say which columns exist, and the children fill the fields one after the other.

\`grid-template-columns: 200px 1fr\` means: the first column 200 pixels, the second takes the rest. \`fr\` is "one share of the free room". \`repeat(3, 1fr)\` saves you from writing \`1fr\` three times.`, hi: `Flex cheezon ko **ek** disha mein sajata hai, Grid **do** mein. Parent par batao kaunse column hain, bachche ek ke baad ek khaane bharte hain.

\`grid-template-columns: 200px 1fr\` yaani pehla column 200 pixel, doosra baaki sab. \`fr\` yaani "khaali jagah ka ek hissa". \`repeat(3, 1fr)\` se \`1fr\` teen baar nahi likhna padta.` },
    { title: { en: 'A photo wall in three lines', hi: 'Teen lines mein photo wall' }, code: `.wall {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}`, html: `<style data-cs>
@layer base {
  .wall img { width: 100%; height: 100%; aspect-ratio: 1; object-fit: cover; display: block; }
}
</style>
<div class="wall"><img src="photos/sea.jpg" alt=""><img src="photos/cat.jpg" alt=""><img src="photos/hills.jpg" alt=""><img src="photos/cup.jpg" alt=""><img src="photos/city.jpg" alt=""><img src="photos/larch.jpg" alt=""></div>` },
    { how: { en: 'Six pictures, three columns: Grid makes two rows by itself. `gap` lies between the fields, never at the outer edge.', hi: 'Chhe pictures, teen column: Grid do row khud banata hai. `gap` khaanon ke beech, bahari kinare par nahi.' } },
    { exercise: { task: { en: 'Two equal columns with `16px` between them.', hi: 'Do barabar column, beech mein `16px`.' }, html: `<style data-cs>
@layer base {
  .wall img { width: 100%; height: 100%; aspect-ratio: 1; object-fit: cover; display: block; }
}
</style>
<div class="wall"><img src="photos/sea.jpg" alt=""><img src="photos/cat.jpg" alt=""><img src="photos/hills.jpg" alt=""><img src="photos/cup.jpg" alt=""><img src="photos/city.jpg" alt=""><img src="photos/larch.jpg" alt=""></div>`, starter: '', test: 'return sheet(".wall {\\n  display: grid;\\n  grid-template-columns: 1fr 1fr;\\n  gap: 16px;\\n}");', solution: `.wall {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}` } },
    { exercise: { task: { en: 'Four equal columns without any gap: use `repeat`.', hi: 'Chaar barabar column, bina gap: `repeat` use karo.' }, html: `<style data-cs>
@layer base {
  .wall img { width: 100%; height: 100%; aspect-ratio: 1; object-fit: cover; display: block; }
}
</style>
<div class="wall"><img src="photos/sea.jpg" alt=""><img src="photos/cat.jpg" alt=""><img src="photos/hills.jpg" alt=""><img src="photos/cup.jpg" alt=""><img src="photos/city.jpg" alt=""><img src="photos/larch.jpg" alt=""></div>`, starter: '', test: 'return sheet(".wall {\\n  display: grid;\\n  grid-template-columns: repeat(4, 1fr);\\n}");', solution: `.wall {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}` } },
    { exercise: { task: { en: 'The first column is twice as wide as the other two, `6px` gap.', hi: 'Pehla column baaki do se dugna, `6px` gap.' }, html: `<style data-cs>
@layer base {
  .wall img { width: 100%; height: 100%; aspect-ratio: 1; object-fit: cover; display: block; }
}
</style>
<div class="wall"><img src="photos/sea.jpg" alt=""><img src="photos/cat.jpg" alt=""><img src="photos/hills.jpg" alt=""><img src="photos/cup.jpg" alt=""><img src="photos/city.jpg" alt=""><img src="photos/larch.jpg" alt=""></div>`, starter: '', test: 'return sheet(".wall {\\n  display: grid;\\n  grid-template-columns: 2fr 1fr 1fr;\\n  gap: 6px;\\n}");', solution: `.wall {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 6px;
}` } },
    { exercise: { task: { en: 'As many columns of at least `100px` as fit, all equally wide: `repeat(auto-fill, minmax(100px, 1fr))`, `8px` gap.', hi: 'Kam se kam `100px` ke jitne column aayen, sab barabar: `repeat(auto-fill, minmax(100px, 1fr))`, `8px` gap.' }, html: `<style data-cs>
@layer base {
  .wall img { width: 100%; height: 100%; aspect-ratio: 1; object-fit: cover; display: block; }
}
</style>
<div class="wall"><img src="photos/sea.jpg" alt=""><img src="photos/cat.jpg" alt=""><img src="photos/hills.jpg" alt=""><img src="photos/cup.jpg" alt=""><img src="photos/city.jpg" alt=""><img src="photos/larch.jpg" alt=""></div>`, starter: '', test: 'return sheet(".wall {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));\\n  gap: 8px;\\n}");', solution: `.wall {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 8px;
}` } },
    { quiz: [{ q: { en: 'What does `1fr` mean?', hi: '`1fr` ka matlab?' }, options: [{ en: 'One pixel', hi: 'Ek pixel' }, { en: 'One share of the free room', hi: 'Khaali jagah ka ek hissa' }, { en: 'One frame', hi: 'Ek frame' }], answer: 1, why: { en: '`1fr 2fr` cuts the room into three shares: one and two.', hi: '`1fr 2fr` jagah ke teen hisse: ek aur do.' } }, { q: { en: 'Flex or Grid? You build a menu bar with five links.', hi: 'Flex ya Grid? Paanch links ki menu bar.' }, options: ['Flex', 'Grid'], answer: 0, why: { en: 'One direction is enough. For photo walls, dashboards and whole pages take Grid.', hi: 'Ek disha kaafi. Photo wall, dashboard, poora page ho to Grid.' } }] },
  ],
};
