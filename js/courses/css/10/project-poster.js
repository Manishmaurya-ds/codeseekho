export default {
  id: 'project-poster',
  title: { en: 'Project: a film poster from one photo', hi: 'Project: ek photo se film poster' },
  blocks: [
    { en: 'Photo, filter, gradient, mask, blend mode: the whole chapter in one poster.', hi: 'Photo, filter, gradient, mask, blend mode: poora chapter ek poster mein.' },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `.poster`: no margin, at most `380px`, shape `2 / 3`, `position: relative`, nothing sticks out, ground `#ff3d2e`.', hi: '**Step 1.** `.poster`: bina margin, zyada se zyada `380px`, shape `2 / 3`, `position: relative`, kuch bahar nahi, zameen `#ff3d2e`.' }, html: `<figure class="poster">
  <img src="photos/city.jpg" alt="Crossing from above">
  <figcaption><h1>Nobody<br>waits</h1><p>A film about red lights</p></figcaption>
</figure>`, starter: '/* Step 1: write here */', test: 'return sheet(".poster {\\n  margin: 0;\\n  max-width: 380px;\\n  aspect-ratio: 2 / 3;\\n  position: relative;\\n  overflow: hidden;\\n  background: #ff3d2e;\\n}");', solution: `.poster {
  margin: 0;
  max-width: 380px;
  aspect-ratio: 2 / 3;
  position: relative;
  overflow: hidden;
  background: #ff3d2e;
}` } },
    { exercise: { task: { en: '**Step 2.** The photo fills everything (`100%`, `100%`, `cover`, `display: block`), black and white with 1.4 contrast, and takes the red of the ground: `mix-blend-mode: multiply`.', hi: '**Step 2.** Photo sab bhare (`100%`, `100%`, `cover`, `display: block`), black and white, contrast 1.4, aur zameen ka laal le: `mix-blend-mode: multiply`.' }, html: `<figure class="poster">
  <img src="photos/city.jpg" alt="Crossing from above">
  <figcaption><h1>Nobody<br>waits</h1><p>A film about red lights</p></figcaption>
</figure>`, starter: `.poster {
  margin: 0;
  max-width: 380px;
  aspect-ratio: 2 / 3;
  position: relative;
  overflow: hidden;
  background: #ff3d2e;
}
/* Step 2: write here */`, test: 'return sheet(".poster {\\n  margin: 0;\\n  max-width: 380px;\\n  aspect-ratio: 2 / 3;\\n  position: relative;\\n  overflow: hidden;\\n  background: #ff3d2e;\\n}\\n.poster img {\\n  display: block;\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n  filter: grayscale(1) contrast(1.4);\\n  mix-blend-mode: multiply;\\n}");', solution: `.poster {
  margin: 0;
  max-width: 380px;
  aspect-ratio: 2 / 3;
  position: relative;
  overflow: hidden;
  background: #ff3d2e;
}
.poster img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.4);
  mix-blend-mode: multiply;
}` } },
    { exercise: { task: { en: '**Step 3.** It fades out towards the top: `mask-image: linear-gradient(transparent, black 45%)`.', hi: '**Step 3.** Upar ki taraf gayab: `mask-image: linear-gradient(transparent, black 45%)`.' }, html: `<figure class="poster">
  <img src="photos/city.jpg" alt="Crossing from above">
  <figcaption><h1>Nobody<br>waits</h1><p>A film about red lights</p></figcaption>
</figure>`, starter: `.poster {
  margin: 0;
  max-width: 380px;
  aspect-ratio: 2 / 3;
  position: relative;
  overflow: hidden;
  background: #ff3d2e;
}
.poster img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.4);
  mix-blend-mode: multiply;
}
/* Step 3: write here */`, test: 'return sheet(".poster {\\n  margin: 0;\\n  max-width: 380px;\\n  aspect-ratio: 2 / 3;\\n  position: relative;\\n  overflow: hidden;\\n  background: #ff3d2e;\\n}\\n.poster img {\\n  display: block;\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n  filter: grayscale(1) contrast(1.4);\\n  mix-blend-mode: multiply;\\n}\\n.poster img {\\n  mask-image: linear-gradient(transparent, black 45%);\\n}");', solution: `.poster {
  margin: 0;
  max-width: 380px;
  aspect-ratio: 2 / 3;
  position: relative;
  overflow: hidden;
  background: #ff3d2e;
}
.poster img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.4);
  mix-blend-mode: multiply;
}
.poster img {
  mask-image: linear-gradient(transparent, black 45%);
}` } },
    { exercise: { task: { en: '**Step 4.** The caption lies on top: `position: absolute`, `inset: 0`, padding `28px`, letters `#fff3e6`.', hi: '**Step 4.** Caption upar: `position: absolute`, `inset: 0`, padding `28px`, akshar `#fff3e6`.' }, html: `<figure class="poster">
  <img src="photos/city.jpg" alt="Crossing from above">
  <figcaption><h1>Nobody<br>waits</h1><p>A film about red lights</p></figcaption>
</figure>`, starter: `.poster {
  margin: 0;
  max-width: 380px;
  aspect-ratio: 2 / 3;
  position: relative;
  overflow: hidden;
  background: #ff3d2e;
}
.poster img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.4);
  mix-blend-mode: multiply;
}
.poster img {
  mask-image: linear-gradient(transparent, black 45%);
}
/* Step 4: write here */`, test: 'return sheet(".poster {\\n  margin: 0;\\n  max-width: 380px;\\n  aspect-ratio: 2 / 3;\\n  position: relative;\\n  overflow: hidden;\\n  background: #ff3d2e;\\n}\\n.poster img {\\n  display: block;\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n  filter: grayscale(1) contrast(1.4);\\n  mix-blend-mode: multiply;\\n}\\n.poster img {\\n  mask-image: linear-gradient(transparent, black 45%);\\n}\\n.poster figcaption {\\n  position: absolute;\\n  inset: 0;\\n  padding: 28px;\\n  color: #fff3e6;\\n}");', solution: `.poster {
  margin: 0;
  max-width: 380px;
  aspect-ratio: 2 / 3;
  position: relative;
  overflow: hidden;
  background: #ff3d2e;
}
.poster img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.4);
  mix-blend-mode: multiply;
}
.poster img {
  mask-image: linear-gradient(transparent, black 45%);
}
.poster figcaption {
  position: absolute;
  inset: 0;
  padding: 28px;
  color: #fff3e6;
}` } },
    { exercise: { task: { en: '**Step 5.** `h1`: no margin, font `900 72px/0.9 system-ui`, `letter-spacing: -4px`. The `p`: `18px`, slanted.', hi: '**Step 5.** `h1`: bina margin, font `900 72px/0.9 system-ui`, `letter-spacing: -4px`. `p`: `18px`, tirchha.' }, html: `<figure class="poster">
  <img src="photos/city.jpg" alt="Crossing from above">
  <figcaption><h1>Nobody<br>waits</h1><p>A film about red lights</p></figcaption>
</figure>`, starter: `.poster {
  margin: 0;
  max-width: 380px;
  aspect-ratio: 2 / 3;
  position: relative;
  overflow: hidden;
  background: #ff3d2e;
}
.poster img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.4);
  mix-blend-mode: multiply;
}
.poster img {
  mask-image: linear-gradient(transparent, black 45%);
}
.poster figcaption {
  position: absolute;
  inset: 0;
  padding: 28px;
  color: #fff3e6;
}
/* Step 5: write here */`, test: 'return sheet(".poster {\\n  margin: 0;\\n  max-width: 380px;\\n  aspect-ratio: 2 / 3;\\n  position: relative;\\n  overflow: hidden;\\n  background: #ff3d2e;\\n}\\n.poster img {\\n  display: block;\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n  filter: grayscale(1) contrast(1.4);\\n  mix-blend-mode: multiply;\\n}\\n.poster img {\\n  mask-image: linear-gradient(transparent, black 45%);\\n}\\n.poster figcaption {\\n  position: absolute;\\n  inset: 0;\\n  padding: 28px;\\n  color: #fff3e6;\\n}\\nh1 {\\n  margin: 0;\\n  font: 900 72px/0.9 system-ui;\\n  letter-spacing: -4px;\\n}\\nfigcaption p {\\n  font-size: 18px;\\n  font-style: italic;\\n}");', solution: `.poster {
  margin: 0;
  max-width: 380px;
  aspect-ratio: 2 / 3;
  position: relative;
  overflow: hidden;
  background: #ff3d2e;
}
.poster img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.4);
  mix-blend-mode: multiply;
}
.poster img {
  mask-image: linear-gradient(transparent, black 45%);
}
.poster figcaption {
  position: absolute;
  inset: 0;
  padding: 28px;
  color: #fff3e6;
}
h1 {
  margin: 0;
  font: 900 72px/0.9 system-ui;
  letter-spacing: -4px;
}
figcaption p {
  font-size: 18px;
  font-style: italic;
}` } },
  ],
};
