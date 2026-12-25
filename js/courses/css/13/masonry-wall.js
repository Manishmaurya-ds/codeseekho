export default {
  id: 'masonry-wall',
  title: { en: 'Walls without holes', hi: 'Bina chhed ki wall' },
  blocks: [
    { en: 'A wall of pictures with different heights, like a stone wall: each new picture goes into the shortest column. For years that needed JavaScript. The two classic ways are text columns, or a Grid with small rows and `span`.', hi: 'Alag oonchai ki pictures ki wall, patthar ki deewar jaisi: har nayi picture sabse chhoti column mein. Saalon tak JavaScript chahiye tha. Do classic tareeke: text column, ya chhoti row wala Grid aur `span`.' },
    { exercise: { task: { en: 'With text columns: `columns: 3`, `8px` between them, and each picture gets `margin-bottom: 8px`.', hi: 'Text column se: `columns: 3`, beech mein `8px`, har picture par `margin-bottom: 8px`.' }, html: `<style data-cs>
@layer base {
  .stones img { width: 100%; display: block; object-fit: cover; }
}
</style>
<div class="stones"><img src="photos/sea.jpg" alt=""><img class="high" src="photos/rocket.jpg" alt=""><img src="photos/cat.jpg" alt=""><img class="high" src="photos/watch.jpg" alt=""><img src="photos/hills.jpg" alt=""><img src="photos/coffee.jpg" alt=""></div>`, starter: '', test: 'return sheet(".stones {\\n  columns: 3;\\n  column-gap: 8px;\\n}\\n.stones img {\\n  margin-bottom: 8px;\\n}");', solution: `.stones {
  columns: 3;
  column-gap: 8px;
}
.stones img {
  margin-bottom: 8px;
}` } },
    { exercise: { task: { en: 'With Grid: three equal columns, rows of `40px`, gap `8px`; a picture is 2 rows high, `.high` 4 rows, and every picture fills its field (`height: 100%`).', hi: 'Grid se: teen barabar column, `40px` ki row, gap `8px`; picture 2 row, `.high` 4 row, har picture khaana bhare (`height: 100%`).' }, html: `<style data-cs>
@layer base {
  .stones img { width: 100%; display: block; object-fit: cover; }
}
</style>
<div class="stones"><img src="photos/sea.jpg" alt=""><img class="high" src="photos/rocket.jpg" alt=""><img src="photos/cat.jpg" alt=""><img class="high" src="photos/watch.jpg" alt=""><img src="photos/hills.jpg" alt=""><img src="photos/coffee.jpg" alt=""></div>`, starter: '', test: 'return sheet(".stones {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  grid-auto-rows: 40px;\\n  gap: 8px;\\n}\\n.stones img {\\n  grid-row: span 2;\\n  height: 100%;\\n}\\n.stones .high {\\n  grid-row: span 4;\\n}");', solution: `.stones {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 40px;
  gap: 8px;
}
.stones img {
  grid-row: span 2;
  height: 100%;
}
.stones .high {
  grid-row: span 4;
}` } },
    { exercise: { task: { en: 'The newest way is one word: `display: grid-lanes` with `repeat(3, 1fr)` and `8px` gap. Write `display: grid` before it for browsers that do not know it.', hi: 'Sabse naya tareeka ek shabd: `display: grid-lanes`, `repeat(3, 1fr)`, `8px` gap. Pehle `display: grid` un browser ke liye jo nahi jaante.' }, html: `<style data-cs>
@layer base {
  .stones img { width: 100%; display: block; object-fit: cover; }
}
</style>
<div class="stones"><img src="photos/sea.jpg" alt=""><img class="high" src="photos/rocket.jpg" alt=""><img src="photos/cat.jpg" alt=""><img class="high" src="photos/watch.jpg" alt=""><img src="photos/hills.jpg" alt=""><img src="photos/coffee.jpg" alt=""></div>`, starter: '', test: 'return sheet(".stones {\\n  display: grid;\\n  display: grid-lanes;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 8px;\\n}") && ck(["loose",["src:/display:\\\\s*grid\\\\s*;[\\\\s\\\\S]*display:\\\\s*grid-lanes/","First display: grid, then display: grid-lanes","Pehle display: grid, phir display: grid-lanes"]]);', solution: `.stones {
  display: grid;
  display: grid-lanes;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}` } },
  ],
};
