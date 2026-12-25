export default {
  id: 'grid-recipes',
  title: { en: 'Seven layouts for every day', hi: 'Roz ke saat layout' },
  blocks: [
    { exercise: { task: { en: '**Text in the middle, picture to the edges**: `.text` has the columns `1fr min(60ch, 90%) 1fr`; all children stand in column 2, the `img` from `1` to `-1`.', hi: '**Text beech mein, picture kinaron tak**: `.text` ke column `1fr min(60ch, 90%) 1fr`; saare bachche column 2 mein, `img` `1` se `-1`.' }, html: `<style data-cs>
@layer base {
  .text img { width: 100%; height: 100px; object-fit: cover; } .tiles article { background: #ffcf5c; padding: 16px; } .stack img { width: 100%; height: 160px; object-fit: cover; } .stack h3 { color: white; margin: 0; }
}
</style>
<main class="text"><h2>Title</h2><p>A text with a good width for reading, and a picture that may be wider.</p><img src="photos/sea.jpg" alt="Sea"></main>
<div class="tiles"><article>1</article><article>2</article><article>3</article><article>4</article><article>5</article></div>
<form class="form"><label>Name</label><input><label>Town</label><input></form>
<div class="stack"><img src="photos/hills.jpg" alt=""><h3>On the photo</h3></div>`, starter: '', test: 'return sheet(".text {\\n  display: grid;\\n  grid-template-columns: 1fr min(60ch, 90%) 1fr;\\n}\\n.text > * {\\n  grid-column: 2;\\n}\\n.text > img {\\n  grid-column: 1 / -1;\\n}");', solution: `.text {
  display: grid;
  grid-template-columns: 1fr min(60ch, 90%) 1fr;
}
.text > * {
  grid-column: 2;
}
.text > img {
  grid-column: 1 / -1;
}` } },
    { exercise: { task: { en: '**Tiles for every screen without a media query**: `repeat(auto-fit, minmax(min(100%, 160px), 1fr))`, gap `12px`.', hi: '**Bina media query har screen ke tiles**: `repeat(auto-fit, minmax(min(100%, 160px), 1fr))`, gap `12px`.' }, html: `<style data-cs>
@layer base {
  .text img { width: 100%; height: 100px; object-fit: cover; } .tiles article { background: #ffcf5c; padding: 16px; } .stack img { width: 100%; height: 160px; object-fit: cover; } .stack h3 { color: white; margin: 0; }
}
</style>
<main class="text"><h2>Title</h2><p>A text with a good width for reading, and a picture that may be wider.</p><img src="photos/sea.jpg" alt="Sea"></main>
<div class="tiles"><article>1</article><article>2</article><article>3</article><article>4</article><article>5</article></div>
<form class="form"><label>Name</label><input><label>Town</label><input></form>
<div class="stack"><img src="photos/hills.jpg" alt=""><h3>On the photo</h3></div>`, starter: '', test: 'return sheet(".tiles {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr));\\n  gap: 12px;\\n}");', solution: `.tiles {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr));
  gap: 12px;
}` } },
    { exercise: { task: { en: '**Bento**: four equal columns, gap `10px`, rows of `70px`; the first tile 2 by 2, the last one 2 wide.', hi: '**Bento**: chaar barabar column, gap `10px`, `70px` ki row; pehli tile 2 × 2, aakhri 2 chaudi.' }, html: `<style data-cs>
@layer base {
  .text img { width: 100%; height: 100px; object-fit: cover; } .tiles article { background: #ffcf5c; padding: 16px; } .stack img { width: 100%; height: 160px; object-fit: cover; } .stack h3 { color: white; margin: 0; }
}
</style>
<main class="text"><h2>Title</h2><p>A text with a good width for reading, and a picture that may be wider.</p><img src="photos/sea.jpg" alt="Sea"></main>
<div class="tiles"><article>1</article><article>2</article><article>3</article><article>4</article><article>5</article></div>
<form class="form"><label>Name</label><input><label>Town</label><input></form>
<div class="stack"><img src="photos/hills.jpg" alt=""><h3>On the photo</h3></div>`, starter: '', test: 'return sheet(".tiles {\\n  display: grid;\\n  grid-template-columns: repeat(4, 1fr);\\n  grid-auto-rows: 70px;\\n  gap: 10px;\\n}\\n.tiles article:first-child {\\n  grid-column: span 2;\\n  grid-row: span 2;\\n}\\n.tiles article:last-child {\\n  grid-column: span 2;\\n}");', solution: `.tiles {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 70px;
  gap: 10px;
}
.tiles article:first-child {
  grid-column: span 2;
  grid-row: span 2;
}
.tiles article:last-child {
  grid-column: span 2;
}` } },
    { exercise: { task: { en: '**Form**: words left as wide as needed, fields take the rest (`auto 1fr`), gap `10px 14px`, words and fields on one height.', hi: '**Form**: shabd left mein zaroorat jitne, field baaki (`auto 1fr`), gap `10px 14px`, shabd aur field ek height par.' }, html: `<style data-cs>
@layer base {
  .text img { width: 100%; height: 100px; object-fit: cover; } .tiles article { background: #ffcf5c; padding: 16px; } .stack img { width: 100%; height: 160px; object-fit: cover; } .stack h3 { color: white; margin: 0; }
}
</style>
<main class="text"><h2>Title</h2><p>A text with a good width for reading, and a picture that may be wider.</p><img src="photos/sea.jpg" alt="Sea"></main>
<div class="tiles"><article>1</article><article>2</article><article>3</article><article>4</article><article>5</article></div>
<form class="form"><label>Name</label><input><label>Town</label><input></form>
<div class="stack"><img src="photos/hills.jpg" alt=""><h3>On the photo</h3></div>`, starter: '', test: 'return sheet(".form {\\n  display: grid;\\n  grid-template-columns: auto 1fr;\\n  gap: 10px 14px;\\n  align-items: center;\\n}");', solution: `.form {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 10px 14px;
  align-items: center;
}` } },
    { exercise: { task: { en: '**Things on top of each other**, without `position`: `.stack` is a grid, both children in `grid-area: 1 / 1`, the title in the middle (`place-self`).', hi: '**Ek doosre ke upar**, bina `position`: `.stack` grid, dono bachche `grid-area: 1 / 1`, title beech mein (`place-self`).' }, html: `<style data-cs>
@layer base {
  .text img { width: 100%; height: 100px; object-fit: cover; } .tiles article { background: #ffcf5c; padding: 16px; } .stack img { width: 100%; height: 160px; object-fit: cover; } .stack h3 { color: white; margin: 0; }
}
</style>
<main class="text"><h2>Title</h2><p>A text with a good width for reading, and a picture that may be wider.</p><img src="photos/sea.jpg" alt="Sea"></main>
<div class="tiles"><article>1</article><article>2</article><article>3</article><article>4</article><article>5</article></div>
<form class="form"><label>Name</label><input><label>Town</label><input></form>
<div class="stack"><img src="photos/hills.jpg" alt=""><h3>On the photo</h3></div>`, starter: '', test: 'return sheet(".stack {\\n  display: grid;\\n}\\n.stack > * {\\n  grid-area: 1 / 1;\\n}\\n.stack h3 {\\n  place-self: center;\\n}");', solution: `.stack {
  display: grid;
}
.stack > * {
  grid-area: 1 / 1;
}
.stack h3 {
  place-self: center;
}` } },
    { exercise: { task: { en: '**Everything in one row, equally wide**, however many there are: `grid-auto-flow: column`, `grid-auto-columns: 1fr`, gap `8px` for `.tiles`.', hi: '**Sab ek row mein, barabar chaude**, kitne bhi hon: `.tiles` par `grid-auto-flow: column`, `grid-auto-columns: 1fr`, gap `8px`.' }, html: `<style data-cs>
@layer base {
  .text img { width: 100%; height: 100px; object-fit: cover; } .tiles article { background: #ffcf5c; padding: 16px; } .stack img { width: 100%; height: 160px; object-fit: cover; } .stack h3 { color: white; margin: 0; }
}
</style>
<main class="text"><h2>Title</h2><p>A text with a good width for reading, and a picture that may be wider.</p><img src="photos/sea.jpg" alt="Sea"></main>
<div class="tiles"><article>1</article><article>2</article><article>3</article><article>4</article><article>5</article></div>
<form class="form"><label>Name</label><input><label>Town</label><input></form>
<div class="stack"><img src="photos/hills.jpg" alt=""><h3>On the photo</h3></div>`, starter: '', test: 'return sheet(".tiles {\\n  display: grid;\\n  grid-auto-flow: column;\\n  grid-auto-columns: 1fr;\\n  gap: 8px;\\n}");', solution: `.tiles {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 8px;
}` } },
  ],
};
