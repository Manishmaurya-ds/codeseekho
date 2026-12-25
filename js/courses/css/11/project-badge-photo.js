export default {
  id: 'project-badge-photo',
  title: { en: 'Project: a photo card with badge, heart and caption', hi: 'Project: badge, dil aur caption wala photo card' },
  blocks: [
    { en: 'Shops use this card a thousand times: things lying on a photo.', hi: 'Dukaanein ye card hazaar baar use karti hain: photo par rakhi cheezein.' },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `.item`: at most `340px`, the anchor for everything (`relative`), nothing sticks out, corners `26px`.', hi: '**Step 1.** `.item`: zyada se zyada `340px`, sabka anchor (`relative`), kuch bahar nahi, kone `26px`.' }, html: `<article class="item">
  <img src="photos/headphones.jpg" alt="Black headphones">
  <span class="badge">−30 %</span>
  <button class="heart" aria-label="Remember">♥</button>
  <div class="info"><h3>Quiet cans</h3><p>₹6,500</p></div>
</article>`, starter: '/* Step 1: write here */', test: 'return sheet(".item {\\n  max-width: 340px;\\n  position: relative;\\n  overflow: hidden;\\n  border-radius: 26px;\\n}");', solution: `.item {
  max-width: 340px;
  position: relative;
  overflow: hidden;
  border-radius: 26px;
}` } },
    { exercise: { task: { en: '**Step 2.** The photo: block, full width, shape `4 / 5`, `cover`.', hi: '**Step 2.** Photo: block, poori chaudai, shape `4 / 5`, `cover`.' }, html: `<article class="item">
  <img src="photos/headphones.jpg" alt="Black headphones">
  <span class="badge">−30 %</span>
  <button class="heart" aria-label="Remember">♥</button>
  <div class="info"><h3>Quiet cans</h3><p>₹6,500</p></div>
</article>`, starter: `.item {
  max-width: 340px;
  position: relative;
  overflow: hidden;
  border-radius: 26px;
}
/* Step 2: write here */`, test: 'return sheet(".item {\\n  max-width: 340px;\\n  position: relative;\\n  overflow: hidden;\\n  border-radius: 26px;\\n}\\n.item img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 5;\\n  object-fit: cover;\\n}");', solution: `.item {
  max-width: 340px;
  position: relative;
  overflow: hidden;
  border-radius: 26px;
}
.item img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}` } },
    { exercise: { task: { en: '**Step 3.** The badge: absolute, 16 from top and left, padding `6px 14px`, ground `#ff4d3d`, letters `white`, corners `99px`, bold (700).', hi: '**Step 3.** Badge: absolute, upar aur left se 16, padding `6px 14px`, zameen `#ff4d3d`, akshar `white`, kone `99px`, bold (700).' }, html: `<article class="item">
  <img src="photos/headphones.jpg" alt="Black headphones">
  <span class="badge">−30 %</span>
  <button class="heart" aria-label="Remember">♥</button>
  <div class="info"><h3>Quiet cans</h3><p>₹6,500</p></div>
</article>`, starter: `.item {
  max-width: 340px;
  position: relative;
  overflow: hidden;
  border-radius: 26px;
}
.item img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}
/* Step 3: write here */`, test: 'return sheet(".item {\\n  max-width: 340px;\\n  position: relative;\\n  overflow: hidden;\\n  border-radius: 26px;\\n}\\n.item img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 5;\\n  object-fit: cover;\\n}\\n.badge {\\n  position: absolute;\\n  top: 16px;\\n  left: 16px;\\n  padding: 6px 14px;\\n  background: #ff4d3d;\\n  color: white;\\n  border-radius: 99px;\\n  font-weight: 700;\\n}");', solution: `.item {
  max-width: 340px;
  position: relative;
  overflow: hidden;
  border-radius: 26px;
}
.item img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}
.badge {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 6px 14px;
  background: #ff4d3d;
  color: white;
  border-radius: 99px;
  font-weight: 700;
}` } },
    { exercise: { task: { en: '**Step 4.** The heart: absolute, 12 from top and right, `44px` by `44px`, round, no border, ground `rgb(255 255 255 / 85%)`, letters `#c0265b`, `20px`.', hi: '**Step 4.** Dil: absolute, upar aur right se 12, `44px` × `44px`, gol, bina border, zameen `rgb(255 255 255 / 85%)`, akshar `#c0265b`, `20px`.' }, html: `<article class="item">
  <img src="photos/headphones.jpg" alt="Black headphones">
  <span class="badge">−30 %</span>
  <button class="heart" aria-label="Remember">♥</button>
  <div class="info"><h3>Quiet cans</h3><p>₹6,500</p></div>
</article>`, starter: `.item {
  max-width: 340px;
  position: relative;
  overflow: hidden;
  border-radius: 26px;
}
.item img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}
.badge {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 6px 14px;
  background: #ff4d3d;
  color: white;
  border-radius: 99px;
  font-weight: 700;
}
/* Step 4: write here */`, test: 'return sheet(".item {\\n  max-width: 340px;\\n  position: relative;\\n  overflow: hidden;\\n  border-radius: 26px;\\n}\\n.item img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 5;\\n  object-fit: cover;\\n}\\n.badge {\\n  position: absolute;\\n  top: 16px;\\n  left: 16px;\\n  padding: 6px 14px;\\n  background: #ff4d3d;\\n  color: white;\\n  border-radius: 99px;\\n  font-weight: 700;\\n}\\n.heart {\\n  position: absolute;\\n  top: 12px;\\n  right: 12px;\\n  width: 44px;\\n  height: 44px;\\n  border-radius: 50%;\\n  border: 0;\\n  background: rgb(255 255 255 / 85%);\\n  color: #c0265b;\\n  font-size: 20px;\\n}");', solution: `.item {
  max-width: 340px;
  position: relative;
  overflow: hidden;
  border-radius: 26px;
}
.item img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}
.badge {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 6px 14px;
  background: #ff4d3d;
  color: white;
  border-radius: 99px;
  font-weight: 700;
}
.heart {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 0;
  background: rgb(255 255 255 / 85%);
  color: #c0265b;
  font-size: 20px;
}` } },
    { exercise: { task: { en: '**Step 5.** The info: absolute at the foot (`inset: auto 0 0 0`), padding `60px 20px 18px`, letters `white`, ground from `transparent` to `rgb(0 0 0 / 80%)`; `h3` and `p` in it with margin `4px 0`.', hi: '**Step 5.** Info: neeche absolute (`inset: auto 0 0 0`), padding `60px 20px 18px`, akshar `white`, zameen `transparent` se `rgb(0 0 0 / 80%)`; andar `h3` aur `p` par margin `4px 0`.' }, html: `<article class="item">
  <img src="photos/headphones.jpg" alt="Black headphones">
  <span class="badge">−30 %</span>
  <button class="heart" aria-label="Remember">♥</button>
  <div class="info"><h3>Quiet cans</h3><p>₹6,500</p></div>
</article>`, starter: `.item {
  max-width: 340px;
  position: relative;
  overflow: hidden;
  border-radius: 26px;
}
.item img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}
.badge {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 6px 14px;
  background: #ff4d3d;
  color: white;
  border-radius: 99px;
  font-weight: 700;
}
.heart {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 0;
  background: rgb(255 255 255 / 85%);
  color: #c0265b;
  font-size: 20px;
}
/* Step 5: write here */`, test: 'return sheet(".item {\\n  max-width: 340px;\\n  position: relative;\\n  overflow: hidden;\\n  border-radius: 26px;\\n}\\n.item img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 5;\\n  object-fit: cover;\\n}\\n.badge {\\n  position: absolute;\\n  top: 16px;\\n  left: 16px;\\n  padding: 6px 14px;\\n  background: #ff4d3d;\\n  color: white;\\n  border-radius: 99px;\\n  font-weight: 700;\\n}\\n.heart {\\n  position: absolute;\\n  top: 12px;\\n  right: 12px;\\n  width: 44px;\\n  height: 44px;\\n  border-radius: 50%;\\n  border: 0;\\n  background: rgb(255 255 255 / 85%);\\n  color: #c0265b;\\n  font-size: 20px;\\n}\\n.info {\\n  position: absolute;\\n  inset: auto 0 0 0;\\n  padding: 60px 20px 18px;\\n  color: white;\\n  background: linear-gradient(transparent, rgb(0 0 0 / 80%));\\n}\\n.info h3, .info p {\\n  margin: 4px 0;\\n}");', solution: `.item {
  max-width: 340px;
  position: relative;
  overflow: hidden;
  border-radius: 26px;
}
.item img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}
.badge {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 6px 14px;
  background: #ff4d3d;
  color: white;
  border-radius: 99px;
  font-weight: 700;
}
.heart {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 0;
  background: rgb(255 255 255 / 85%);
  color: #c0265b;
  font-size: 20px;
}
.info {
  position: absolute;
  inset: auto 0 0 0;
  padding: 60px 20px 18px;
  color: white;
  background: linear-gradient(transparent, rgb(0 0 0 / 80%));
}
.info h3, .info p {
  margin: 4px 0;
}` } },
  ],
};
