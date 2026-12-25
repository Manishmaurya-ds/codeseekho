export default {
  id: 'project-responsive-page',
  title: { en: 'Project: one page, three screens', hi: 'Project: ek page, teen screen' },
  blocks: [
    { en: 'A small shop that looks right on a phone, a tablet and a computer.', hi: 'Chhoti dukaan jo phone, tablet aur computer par sahi dikhe.' },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `body`: no margin, font `17px/1.5 system-ui`, ground `#fbf5ec`, letters `#3a2418`. Pictures: block, `100%` wide, shape `4 / 3`, `cover`.', hi: '**Step 1.** `body`: bina margin, font `17px/1.5 system-ui`, zameen `#fbf5ec`, akshar `#3a2418`. Pictures: block, `100%` chaudi, shape `4 / 3`, `cover`.' }, html: `<header class="top"><b>Kiln Street</b><nav><a href="#cups">Cups</a><a href="#course">Course</a><a href="#way">Way</a></nav></header>
<section class="hero"><h1>Cups that fit your hand</h1><p>Thrown, fired twice, a little crooked.</p></section>
<section class="shelf" id="cups">
  <article><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3><p>₹350</p></article>
  <article><img src="photos/coffee.jpg" alt="Cups"><h3>Eight for friends</h3><p>₹2,400</p></article>
  <article><img src="photos/cafe.jpg" alt="Café"><h3>Café set</h3><p>₹5,900</p></article>
</section>`, starter: '/* Step 1: write here */', test: 'return sheet("body {\\n  margin: 0;\\n  font: 17px/1.5 system-ui;\\n  background: #fbf5ec;\\n  color: #3a2418;\\n}\\nimg {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: cover;\\n}");', solution: `body {
  margin: 0;
  font: 17px/1.5 system-ui;
  background: #fbf5ec;
  color: #3a2418;
}
img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}` } },
    { exercise: { task: { en: '**Step 2.** `.top`: flex, wraps, `space-between`, gap `8px 20px`, padding `16px 20px`. The `nav` is flex with `16px`; its links take the colour of the text.', hi: '**Step 2.** `.top`: flex, wrap, `space-between`, gap `8px 20px`, padding `16px 20px`. `nav` flex, `16px`; links text ka rang lein.' }, html: `<header class="top"><b>Kiln Street</b><nav><a href="#cups">Cups</a><a href="#course">Course</a><a href="#way">Way</a></nav></header>
<section class="hero"><h1>Cups that fit your hand</h1><p>Thrown, fired twice, a little crooked.</p></section>
<section class="shelf" id="cups">
  <article><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3><p>₹350</p></article>
  <article><img src="photos/coffee.jpg" alt="Cups"><h3>Eight for friends</h3><p>₹2,400</p></article>
  <article><img src="photos/cafe.jpg" alt="Café"><h3>Café set</h3><p>₹5,900</p></article>
</section>`, starter: `body {
  margin: 0;
  font: 17px/1.5 system-ui;
  background: #fbf5ec;
  color: #3a2418;
}
img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
/* Step 2: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  font: 17px/1.5 system-ui;\\n  background: #fbf5ec;\\n  color: #3a2418;\\n}\\nimg {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: cover;\\n}\\n.top {\\n  display: flex;\\n  flex-wrap: wrap;\\n  justify-content: space-between;\\n  gap: 8px 20px;\\n  padding: 16px 20px;\\n}\\n.top nav {\\n  display: flex;\\n  gap: 16px;\\n}\\n.top a {\\n  color: inherit;\\n}");', solution: `body {
  margin: 0;
  font: 17px/1.5 system-ui;
  background: #fbf5ec;
  color: #3a2418;
}
img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
.top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 20px;
  padding: 16px 20px;
}
.top nav {
  display: flex;
  gap: 16px;
}
.top a {
  color: inherit;
}` } },
    { exercise: { task: { en: '**Step 3.** `.hero`: air `clamp(40px, 12vw, 140px) 20px`, ground from `#b5542a` to `#7a2f12` (160deg), letters `#fff1e2`; its `h1`: no margin, `clamp(34px, 9vw, 88px)`, line height 1.', hi: '**Step 3.** `.hero`: hawa `clamp(40px, 12vw, 140px) 20px`, zameen `#b5542a` se `#7a2f12` (160deg), akshar `#fff1e2`; `h1`: bina margin, `clamp(34px, 9vw, 88px)`, line height 1.' }, html: `<header class="top"><b>Kiln Street</b><nav><a href="#cups">Cups</a><a href="#course">Course</a><a href="#way">Way</a></nav></header>
<section class="hero"><h1>Cups that fit your hand</h1><p>Thrown, fired twice, a little crooked.</p></section>
<section class="shelf" id="cups">
  <article><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3><p>₹350</p></article>
  <article><img src="photos/coffee.jpg" alt="Cups"><h3>Eight for friends</h3><p>₹2,400</p></article>
  <article><img src="photos/cafe.jpg" alt="Café"><h3>Café set</h3><p>₹5,900</p></article>
</section>`, starter: `body {
  margin: 0;
  font: 17px/1.5 system-ui;
  background: #fbf5ec;
  color: #3a2418;
}
img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
.top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 20px;
  padding: 16px 20px;
}
.top nav {
  display: flex;
  gap: 16px;
}
.top a {
  color: inherit;
}
/* Step 3: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  font: 17px/1.5 system-ui;\\n  background: #fbf5ec;\\n  color: #3a2418;\\n}\\nimg {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: cover;\\n}\\n.top {\\n  display: flex;\\n  flex-wrap: wrap;\\n  justify-content: space-between;\\n  gap: 8px 20px;\\n  padding: 16px 20px;\\n}\\n.top nav {\\n  display: flex;\\n  gap: 16px;\\n}\\n.top a {\\n  color: inherit;\\n}\\n.hero {\\n  padding: clamp(40px, 12vw, 140px) 20px;\\n  background: linear-gradient(160deg, #b5542a, #7a2f12);\\n  color: #fff1e2;\\n}\\n.hero h1 {\\n  margin: 0;\\n  font-size: clamp(34px, 9vw, 88px);\\n  line-height: 1;\\n}");', solution: `body {
  margin: 0;
  font: 17px/1.5 system-ui;
  background: #fbf5ec;
  color: #3a2418;
}
img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
.top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 20px;
  padding: 16px 20px;
}
.top nav {
  display: flex;
  gap: 16px;
}
.top a {
  color: inherit;
}
.hero {
  padding: clamp(40px, 12vw, 140px) 20px;
  background: linear-gradient(160deg, #b5542a, #7a2f12);
  color: #fff1e2;
}
.hero h1 {
  margin: 0;
  font-size: clamp(34px, 9vw, 88px);
  line-height: 1;
}` } },
    { exercise: { task: { en: '**Step 4.** `.shelf`: grid, columns of at least `240px` (`auto-fit`, `min(100%, 240px)`), gap `20px`, padding `28px 20px`; each `article` is `white`, corners `20px`, nothing sticks out; `h3` and `p` in it: margin `12px 18px`.', hi: '**Step 4.** `.shelf`: grid, kam se kam `240px` ke column (`auto-fit`, `min(100%, 240px)`), gap `20px`, padding `28px 20px`; har `article` `white`, kone `20px`, kuch bahar nahi; `h3`, `p`: margin `12px 18px`.' }, html: `<header class="top"><b>Kiln Street</b><nav><a href="#cups">Cups</a><a href="#course">Course</a><a href="#way">Way</a></nav></header>
<section class="hero"><h1>Cups that fit your hand</h1><p>Thrown, fired twice, a little crooked.</p></section>
<section class="shelf" id="cups">
  <article><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3><p>₹350</p></article>
  <article><img src="photos/coffee.jpg" alt="Cups"><h3>Eight for friends</h3><p>₹2,400</p></article>
  <article><img src="photos/cafe.jpg" alt="Café"><h3>Café set</h3><p>₹5,900</p></article>
</section>`, starter: `body {
  margin: 0;
  font: 17px/1.5 system-ui;
  background: #fbf5ec;
  color: #3a2418;
}
img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
.top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 20px;
  padding: 16px 20px;
}
.top nav {
  display: flex;
  gap: 16px;
}
.top a {
  color: inherit;
}
.hero {
  padding: clamp(40px, 12vw, 140px) 20px;
  background: linear-gradient(160deg, #b5542a, #7a2f12);
  color: #fff1e2;
}
.hero h1 {
  margin: 0;
  font-size: clamp(34px, 9vw, 88px);
  line-height: 1;
}
/* Step 4: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  font: 17px/1.5 system-ui;\\n  background: #fbf5ec;\\n  color: #3a2418;\\n}\\nimg {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: cover;\\n}\\n.top {\\n  display: flex;\\n  flex-wrap: wrap;\\n  justify-content: space-between;\\n  gap: 8px 20px;\\n  padding: 16px 20px;\\n}\\n.top nav {\\n  display: flex;\\n  gap: 16px;\\n}\\n.top a {\\n  color: inherit;\\n}\\n.hero {\\n  padding: clamp(40px, 12vw, 140px) 20px;\\n  background: linear-gradient(160deg, #b5542a, #7a2f12);\\n  color: #fff1e2;\\n}\\n.hero h1 {\\n  margin: 0;\\n  font-size: clamp(34px, 9vw, 88px);\\n  line-height: 1;\\n}\\n.shelf {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));\\n  gap: 20px;\\n  padding: 28px 20px;\\n}\\narticle {\\n  background: white;\\n  border-radius: 20px;\\n  overflow: hidden;\\n}\\narticle h3, article p {\\n  margin: 12px 18px;\\n}");', solution: `body {
  margin: 0;
  font: 17px/1.5 system-ui;
  background: #fbf5ec;
  color: #3a2418;
}
img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
.top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 20px;
  padding: 16px 20px;
}
.top nav {
  display: flex;
  gap: 16px;
}
.top a {
  color: inherit;
}
.hero {
  padding: clamp(40px, 12vw, 140px) 20px;
  background: linear-gradient(160deg, #b5542a, #7a2f12);
  color: #fff1e2;
}
.hero h1 {
  margin: 0;
  font-size: clamp(34px, 9vw, 88px);
  line-height: 1;
}
.shelf {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 20px;
  padding: 28px 20px;
}
article {
  background: white;
  border-radius: 20px;
  overflow: hidden;
}
article h3, article p {
  margin: 12px 18px;
}` } },
    { exercise: { task: { en: '**Step 5.** From `1000px`: `.top`, `.hero` and `.shelf` get `80px` air at the sides (`padding-inline`), and the bar sticks at the top on a ground of `#fbf5ec`.', hi: '**Step 5.** `1000px` se: `.top`, `.hero`, `.shelf` ko side mein `80px` hawa (`padding-inline`), aur bar upar chipki, zameen `#fbf5ec`.' }, html: `<header class="top"><b>Kiln Street</b><nav><a href="#cups">Cups</a><a href="#course">Course</a><a href="#way">Way</a></nav></header>
<section class="hero"><h1>Cups that fit your hand</h1><p>Thrown, fired twice, a little crooked.</p></section>
<section class="shelf" id="cups">
  <article><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3><p>₹350</p></article>
  <article><img src="photos/coffee.jpg" alt="Cups"><h3>Eight for friends</h3><p>₹2,400</p></article>
  <article><img src="photos/cafe.jpg" alt="Café"><h3>Café set</h3><p>₹5,900</p></article>
</section>`, starter: `body {
  margin: 0;
  font: 17px/1.5 system-ui;
  background: #fbf5ec;
  color: #3a2418;
}
img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
.top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 20px;
  padding: 16px 20px;
}
.top nav {
  display: flex;
  gap: 16px;
}
.top a {
  color: inherit;
}
.hero {
  padding: clamp(40px, 12vw, 140px) 20px;
  background: linear-gradient(160deg, #b5542a, #7a2f12);
  color: #fff1e2;
}
.hero h1 {
  margin: 0;
  font-size: clamp(34px, 9vw, 88px);
  line-height: 1;
}
.shelf {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 20px;
  padding: 28px 20px;
}
article {
  background: white;
  border-radius: 20px;
  overflow: hidden;
}
article h3, article p {
  margin: 12px 18px;
}
/* Step 5: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  font: 17px/1.5 system-ui;\\n  background: #fbf5ec;\\n  color: #3a2418;\\n}\\nimg {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: cover;\\n}\\n.top {\\n  display: flex;\\n  flex-wrap: wrap;\\n  justify-content: space-between;\\n  gap: 8px 20px;\\n  padding: 16px 20px;\\n}\\n.top nav {\\n  display: flex;\\n  gap: 16px;\\n}\\n.top a {\\n  color: inherit;\\n}\\n.hero {\\n  padding: clamp(40px, 12vw, 140px) 20px;\\n  background: linear-gradient(160deg, #b5542a, #7a2f12);\\n  color: #fff1e2;\\n}\\n.hero h1 {\\n  margin: 0;\\n  font-size: clamp(34px, 9vw, 88px);\\n  line-height: 1;\\n}\\n.shelf {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));\\n  gap: 20px;\\n  padding: 28px 20px;\\n}\\narticle {\\n  background: white;\\n  border-radius: 20px;\\n  overflow: hidden;\\n}\\narticle h3, article p {\\n  margin: 12px 18px;\\n}\\n@media (min-width: 1000px) {\\n  .top, .hero, .shelf {\\n    padding-inline: 80px;\\n  }\\n  .top {\\n    position: sticky;\\n    top: 0;\\n    background: #fbf5ec;\\n  }\\n}");', solution: `body {
  margin: 0;
  font: 17px/1.5 system-ui;
  background: #fbf5ec;
  color: #3a2418;
}
img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
.top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 20px;
  padding: 16px 20px;
}
.top nav {
  display: flex;
  gap: 16px;
}
.top a {
  color: inherit;
}
.hero {
  padding: clamp(40px, 12vw, 140px) 20px;
  background: linear-gradient(160deg, #b5542a, #7a2f12);
  color: #fff1e2;
}
.hero h1 {
  margin: 0;
  font-size: clamp(34px, 9vw, 88px);
  line-height: 1;
}
.shelf {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 20px;
  padding: 28px 20px;
}
article {
  background: white;
  border-radius: 20px;
  overflow: hidden;
}
article h3, article p {
  margin: 12px 18px;
}
@media (min-width: 1000px) {
  .top, .hero, .shelf {
    padding-inline: 80px;
  }
  .top {
    position: sticky;
    top: 0;
    background: #fbf5ec;
  }
}` } },
  ],
};
