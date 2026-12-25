export default {
  id: 'project-tilt-gallery',
  title: { en: 'Project: a gallery that opens like a book', hi: 'Project: kitaab jaisi khulti gallery' },
  blocks: [
    { en: 'Five photos stand like books in a shelf; the one under the mouse turns to you.', hi: 'Paanch photos shelf ki kitaabon jaisi; mouse wali tumhari taraf ghoomti hai.' },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `.shelf`: flex, middle (`justify-content`), `perspective: 900px`, padding `40px 10px`, ground `#14121f`.', hi: '**Step 1.** `.shelf`: flex, beech (`justify-content`), `perspective: 900px`, padding `40px 10px`, zameen `#14121f`.' }, html: '<div class="shelf"><img src="photos/sea.jpg" alt="Sea"><img src="photos/peaks.jpg" alt="Mountains"><img src="photos/larch.jpg" alt="Trees"><img src="photos/city.jpg" alt="City"><img src="photos/moon.jpg" alt="Moon"></div>', starter: '/* Step 1: write here */', test: 'return sheet(".shelf {\\n  display: flex;\\n  justify-content: center;\\n  perspective: 900px;\\n  padding: 40px 10px;\\n  background: #14121f;\\n}");', solution: `.shelf {
  display: flex;
  justify-content: center;
  perspective: 900px;
  padding: 40px 10px;
  background: #14121f;
}` } },
    { exercise: { task: { en: '**Step 2.** Each photo: `70px` wide, `220px` high, `cover`, corners `10px`, turned (`rotate: y 45deg`).', hi: '**Step 2.** Har photo: `70px` chaudi, `220px` oonchi, `cover`, kone `10px`, ghoomi (`rotate: y 45deg`).' }, html: '<div class="shelf"><img src="photos/sea.jpg" alt="Sea"><img src="photos/peaks.jpg" alt="Mountains"><img src="photos/larch.jpg" alt="Trees"><img src="photos/city.jpg" alt="City"><img src="photos/moon.jpg" alt="Moon"></div>', starter: `.shelf {
  display: flex;
  justify-content: center;
  perspective: 900px;
  padding: 40px 10px;
  background: #14121f;
}
/* Step 2: write here */`, test: 'return sheet(".shelf {\\n  display: flex;\\n  justify-content: center;\\n  perspective: 900px;\\n  padding: 40px 10px;\\n  background: #14121f;\\n}\\n.shelf img {\\n  width: 70px;\\n  height: 220px;\\n  object-fit: cover;\\n  border-radius: 10px;\\n  rotate: y 45deg;\\n}");', solution: `.shelf {
  display: flex;
  justify-content: center;
  perspective: 900px;
  padding: 40px 10px;
  background: #14121f;
}
.shelf img {
  width: 70px;
  height: 220px;
  object-fit: cover;
  border-radius: 10px;
  rotate: y 45deg;
}` } },
    { exercise: { task: { en: '**Step 3.** Everything changes in `0.5s`; on hover the photo is `180px` wide and stands straight (`rotate: y 0deg`).', hi: '**Step 3.** Sab `0.5s` mein badle; hover par photo `180px` chaudi aur seedhi (`rotate: y 0deg`).' }, html: '<div class="shelf"><img src="photos/sea.jpg" alt="Sea"><img src="photos/peaks.jpg" alt="Mountains"><img src="photos/larch.jpg" alt="Trees"><img src="photos/city.jpg" alt="City"><img src="photos/moon.jpg" alt="Moon"></div>', starter: `.shelf {
  display: flex;
  justify-content: center;
  perspective: 900px;
  padding: 40px 10px;
  background: #14121f;
}
.shelf img {
  width: 70px;
  height: 220px;
  object-fit: cover;
  border-radius: 10px;
  rotate: y 45deg;
}
/* Step 3: write here */`, test: 'return sheet(".shelf {\\n  display: flex;\\n  justify-content: center;\\n  perspective: 900px;\\n  padding: 40px 10px;\\n  background: #14121f;\\n}\\n.shelf img {\\n  width: 70px;\\n  height: 220px;\\n  object-fit: cover;\\n  border-radius: 10px;\\n  rotate: y 45deg;\\n}\\n.shelf img {\\n  transition: all 0.5s;\\n}\\n.shelf img:hover {\\n  width: 180px;\\n  rotate: y 0deg;\\n}");', solution: `.shelf {
  display: flex;
  justify-content: center;
  perspective: 900px;
  padding: 40px 10px;
  background: #14121f;
}
.shelf img {
  width: 70px;
  height: 220px;
  object-fit: cover;
  border-radius: 10px;
  rotate: y 45deg;
}
.shelf img {
  transition: all 0.5s;
}
.shelf img:hover {
  width: 180px;
  rotate: y 0deg;
}` } },
    { exercise: { task: { en: '**Step 4.** The photo right after the hovered one goes a bit darker and further away: `img:hover + img` with `filter: brightness(0.6)` and `translate: 0 0 -60px`.', hi: '**Step 4.** Hover wali ke theek baad wali thodi gehri aur door: `img:hover + img` par `filter: brightness(0.6)`, `translate: 0 0 -60px`.' }, html: '<div class="shelf"><img src="photos/sea.jpg" alt="Sea"><img src="photos/peaks.jpg" alt="Mountains"><img src="photos/larch.jpg" alt="Trees"><img src="photos/city.jpg" alt="City"><img src="photos/moon.jpg" alt="Moon"></div>', starter: `.shelf {
  display: flex;
  justify-content: center;
  perspective: 900px;
  padding: 40px 10px;
  background: #14121f;
}
.shelf img {
  width: 70px;
  height: 220px;
  object-fit: cover;
  border-radius: 10px;
  rotate: y 45deg;
}
.shelf img {
  transition: all 0.5s;
}
.shelf img:hover {
  width: 180px;
  rotate: y 0deg;
}
/* Step 4: write here */`, test: 'return sheet(".shelf {\\n  display: flex;\\n  justify-content: center;\\n  perspective: 900px;\\n  padding: 40px 10px;\\n  background: #14121f;\\n}\\n.shelf img {\\n  width: 70px;\\n  height: 220px;\\n  object-fit: cover;\\n  border-radius: 10px;\\n  rotate: y 45deg;\\n}\\n.shelf img {\\n  transition: all 0.5s;\\n}\\n.shelf img:hover {\\n  width: 180px;\\n  rotate: y 0deg;\\n}\\n.shelf img:hover + img {\\n  filter: brightness(0.6);\\n  translate: 0 0 -60px;\\n}");', solution: `.shelf {
  display: flex;
  justify-content: center;
  perspective: 900px;
  padding: 40px 10px;
  background: #14121f;
}
.shelf img {
  width: 70px;
  height: 220px;
  object-fit: cover;
  border-radius: 10px;
  rotate: y 45deg;
}
.shelf img {
  transition: all 0.5s;
}
.shelf img:hover {
  width: 180px;
  rotate: y 0deg;
}
.shelf img:hover + img {
  filter: brightness(0.6);
  translate: 0 0 -60px;
}` } },
  ],
};
