export default {
  id: 'kit-cards',
  title: { en: 'One card, five uses', hi: 'Ek card, paanch kaam' },
  blocks: [
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** **Body.** `.shelf`: grid, `18px`. `.card`: flex column, `white`, border `1px solid #e1e5ee`, corners `20px`, `overflow: hidden`. The picture: `100%`, `180px` high, `cover`. The `div` (`.card > div`): padding `18px`, grid, `6px` apart.', hi: '**Step 1.** **Sharir.** `.shelf`: grid, `18px`. `.card`: flex column, `white`, border `1px solid #e1e5ee`, kone `20px`, `overflow: hidden`. Picture: `100%`, `180px` oonchi, `cover`. `div` (`.card > div`): padding `18px`, grid, `6px` doori.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.45 system-ui; color: #161a2e; } h3, p { margin: 0; }
}
</style>
<div class="shelf"><article class="card"><img src="photos/beans.jpg" alt="Coffee beans"><div><h3>Monsoon beans</h3><p>Roasted on Tuesdays.</p><footer><b>₹640</b><button>Add</button></footer></div></article><article class="card card--row"><img src="photos/cookbook.jpg" alt="Open book"><div><h3>The slow kitchen</h3><p>Forty recipes for people with time.</p></div></article><article class="card card--sold"><img src="photos/cup.jpg" alt="Cup"><div><h3>Blue cup</h3><p>The last one is gone.</p></div></article></div>`, starter: '/* Step 1: write here */', test: 'return sheet(".shelf {\\n  display: grid;\\n  gap: 18px;\\n}\\n.card {\\n  display: flex;\\n  flex-direction: column;\\n  background: white;\\n  border: 1px solid #e1e5ee;\\n  border-radius: 20px;\\n  overflow: hidden;\\n}\\n.card img {\\n  width: 100%;\\n  height: 180px;\\n  object-fit: cover;\\n}\\n.card > div {\\n  padding: 18px;\\n  display: grid;\\n  gap: 6px;\\n}");', solution: `.shelf {
  display: grid;
  gap: 18px;
}
.card {
  display: flex;
  flex-direction: column;
  background: white;
  border: 1px solid #e1e5ee;
  border-radius: 20px;
  overflow: hidden;
}
.card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}
.card > div {
  padding: 18px;
  display: grid;
  gap: 6px;
}` } },
    { exercise: { task: { en: '**Step 2.** **Foot.** `footer`: flex, `space-between`, middle, `margin-top: 8px`. The button: `#161a2e`, `white`, no border, padding `10px 18px`, corners `99px`, font `inherit`.', hi: '**Step 2.** **Pair.** `footer`: flex, `space-between`, beech, `margin-top: 8px`. Button: `#161a2e`, `white`, bina border, padding `10px 18px`, kone `99px`, font `inherit`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.45 system-ui; color: #161a2e; } h3, p { margin: 0; }
}
</style>
<div class="shelf"><article class="card"><img src="photos/beans.jpg" alt="Coffee beans"><div><h3>Monsoon beans</h3><p>Roasted on Tuesdays.</p><footer><b>₹640</b><button>Add</button></footer></div></article><article class="card card--row"><img src="photos/cookbook.jpg" alt="Open book"><div><h3>The slow kitchen</h3><p>Forty recipes for people with time.</p></div></article><article class="card card--sold"><img src="photos/cup.jpg" alt="Cup"><div><h3>Blue cup</h3><p>The last one is gone.</p></div></article></div>`, starter: `.shelf {
  display: grid;
  gap: 18px;
}
.card {
  display: flex;
  flex-direction: column;
  background: white;
  border: 1px solid #e1e5ee;
  border-radius: 20px;
  overflow: hidden;
}
.card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}
.card > div {
  padding: 18px;
  display: grid;
  gap: 6px;
}
/* Step 2: write here */`, test: 'return sheet(".shelf {\\n  display: grid;\\n  gap: 18px;\\n}\\n.card {\\n  display: flex;\\n  flex-direction: column;\\n  background: white;\\n  border: 1px solid #e1e5ee;\\n  border-radius: 20px;\\n  overflow: hidden;\\n}\\n.card img {\\n  width: 100%;\\n  height: 180px;\\n  object-fit: cover;\\n}\\n.card > div {\\n  padding: 18px;\\n  display: grid;\\n  gap: 6px;\\n}\\n.card footer {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  margin-top: 8px;\\n}\\n.card button {\\n  background: #161a2e;\\n  color: white;\\n  border: 0;\\n  padding: 10px 18px;\\n  border-radius: 99px;\\n  font: inherit;\\n}");', solution: `.shelf {
  display: grid;
  gap: 18px;
}
.card {
  display: flex;
  flex-direction: column;
  background: white;
  border: 1px solid #e1e5ee;
  border-radius: 20px;
  overflow: hidden;
}
.card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}
.card > div {
  padding: 18px;
  display: grid;
  gap: 6px;
}
.card footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}
.card button {
  background: #161a2e;
  color: white;
  border: 0;
  padding: 10px 18px;
  border-radius: 99px;
  font: inherit;
}` } },
    { exercise: { task: { en: '**Step 3.** **Lying down.** `.card--row` lies: `flex-direction: row`; its picture is `38%` wide, as high as the card (`height: auto`), and does not shrink (`flex: none`).', hi: '**Step 3.** **Leta hua.** `.card--row` leta hai: `flex-direction: row`; picture `38%` chaudi, card jitni oonchi (`height: auto`), sikude nahi (`flex: none`).' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.45 system-ui; color: #161a2e; } h3, p { margin: 0; }
}
</style>
<div class="shelf"><article class="card"><img src="photos/beans.jpg" alt="Coffee beans"><div><h3>Monsoon beans</h3><p>Roasted on Tuesdays.</p><footer><b>₹640</b><button>Add</button></footer></div></article><article class="card card--row"><img src="photos/cookbook.jpg" alt="Open book"><div><h3>The slow kitchen</h3><p>Forty recipes for people with time.</p></div></article><article class="card card--sold"><img src="photos/cup.jpg" alt="Cup"><div><h3>Blue cup</h3><p>The last one is gone.</p></div></article></div>`, starter: `.shelf {
  display: grid;
  gap: 18px;
}
.card {
  display: flex;
  flex-direction: column;
  background: white;
  border: 1px solid #e1e5ee;
  border-radius: 20px;
  overflow: hidden;
}
.card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}
.card > div {
  padding: 18px;
  display: grid;
  gap: 6px;
}
.card footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}
.card button {
  background: #161a2e;
  color: white;
  border: 0;
  padding: 10px 18px;
  border-radius: 99px;
  font: inherit;
}
/* Step 3: write here */`, test: 'return sheet(".shelf {\\n  display: grid;\\n  gap: 18px;\\n}\\n.card {\\n  display: flex;\\n  flex-direction: column;\\n  background: white;\\n  border: 1px solid #e1e5ee;\\n  border-radius: 20px;\\n  overflow: hidden;\\n}\\n.card img {\\n  width: 100%;\\n  height: 180px;\\n  object-fit: cover;\\n}\\n.card > div {\\n  padding: 18px;\\n  display: grid;\\n  gap: 6px;\\n}\\n.card footer {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  margin-top: 8px;\\n}\\n.card button {\\n  background: #161a2e;\\n  color: white;\\n  border: 0;\\n  padding: 10px 18px;\\n  border-radius: 99px;\\n  font: inherit;\\n}\\n.card--row {\\n  flex-direction: row;\\n}\\n.card--row img {\\n  width: 38%;\\n  height: auto;\\n  flex: none;\\n}");', solution: `.shelf {
  display: grid;
  gap: 18px;
}
.card {
  display: flex;
  flex-direction: column;
  background: white;
  border: 1px solid #e1e5ee;
  border-radius: 20px;
  overflow: hidden;
}
.card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}
.card > div {
  padding: 18px;
  display: grid;
  gap: 6px;
}
.card footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}
.card button {
  background: #161a2e;
  color: white;
  border: 0;
  padding: 10px 18px;
  border-radius: 99px;
  font: inherit;
}
.card--row {
  flex-direction: row;
}
.card--row img {
  width: 38%;
  height: auto;
  flex: none;
}` } },
    { exercise: { task: { en: '**Step 4.** **Sold.** `.card--sold`: its picture grey (`grayscale(1)`) and `opacity: 0.6`; in the corner a sign: `.card--sold` `position: relative`, `::after` with `"Sold out"`, absolute, `14px` from top and right, padding `6px 12px`, `#161a2e`, `white`, corners `99px`, `14px`.', hi: '**Step 4.** **Bika hua.** `.card--sold`: picture grey (`grayscale(1)`), `opacity: 0.6`; kone mein nishaan: `.card--sold` `position: relative`, `::after`, `"Sold out"`, absolute, upar aur right `14px`, padding `6px 12px`, `#161a2e`, `white`, kone `99px`, `14px`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.45 system-ui; color: #161a2e; } h3, p { margin: 0; }
}
</style>
<div class="shelf"><article class="card"><img src="photos/beans.jpg" alt="Coffee beans"><div><h3>Monsoon beans</h3><p>Roasted on Tuesdays.</p><footer><b>₹640</b><button>Add</button></footer></div></article><article class="card card--row"><img src="photos/cookbook.jpg" alt="Open book"><div><h3>The slow kitchen</h3><p>Forty recipes for people with time.</p></div></article><article class="card card--sold"><img src="photos/cup.jpg" alt="Cup"><div><h3>Blue cup</h3><p>The last one is gone.</p></div></article></div>`, starter: `.shelf {
  display: grid;
  gap: 18px;
}
.card {
  display: flex;
  flex-direction: column;
  background: white;
  border: 1px solid #e1e5ee;
  border-radius: 20px;
  overflow: hidden;
}
.card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}
.card > div {
  padding: 18px;
  display: grid;
  gap: 6px;
}
.card footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}
.card button {
  background: #161a2e;
  color: white;
  border: 0;
  padding: 10px 18px;
  border-radius: 99px;
  font: inherit;
}
.card--row {
  flex-direction: row;
}
.card--row img {
  width: 38%;
  height: auto;
  flex: none;
}
/* Step 4: write here */`, test: 'return sheet(".shelf {\\n  display: grid;\\n  gap: 18px;\\n}\\n.card {\\n  display: flex;\\n  flex-direction: column;\\n  background: white;\\n  border: 1px solid #e1e5ee;\\n  border-radius: 20px;\\n  overflow: hidden;\\n}\\n.card img {\\n  width: 100%;\\n  height: 180px;\\n  object-fit: cover;\\n}\\n.card > div {\\n  padding: 18px;\\n  display: grid;\\n  gap: 6px;\\n}\\n.card footer {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  margin-top: 8px;\\n}\\n.card button {\\n  background: #161a2e;\\n  color: white;\\n  border: 0;\\n  padding: 10px 18px;\\n  border-radius: 99px;\\n  font: inherit;\\n}\\n.card--row {\\n  flex-direction: row;\\n}\\n.card--row img {\\n  width: 38%;\\n  height: auto;\\n  flex: none;\\n}\\n.card--sold {\\n  position: relative;\\n}\\n.card--sold img {\\n  filter: grayscale(1);\\n  opacity: 0.6;\\n}\\n.card--sold::after {\\n  content: \\"Sold out\\";\\n  position: absolute;\\n  top: 14px;\\n  right: 14px;\\n  padding: 6px 12px;\\n  background: #161a2e;\\n  color: white;\\n  border-radius: 99px;\\n  font-size: 14px;\\n}");', solution: `.shelf {
  display: grid;
  gap: 18px;
}
.card {
  display: flex;
  flex-direction: column;
  background: white;
  border: 1px solid #e1e5ee;
  border-radius: 20px;
  overflow: hidden;
}
.card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}
.card > div {
  padding: 18px;
  display: grid;
  gap: 6px;
}
.card footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}
.card button {
  background: #161a2e;
  color: white;
  border: 0;
  padding: 10px 18px;
  border-radius: 99px;
  font: inherit;
}
.card--row {
  flex-direction: row;
}
.card--row img {
  width: 38%;
  height: auto;
  flex: none;
}
.card--sold {
  position: relative;
}
.card--sold img {
  filter: grayscale(1);
  opacity: 0.6;
}
.card--sold::after {
  content: "Sold out";
  position: absolute;
  top: 14px;
  right: 14px;
  padding: 6px 12px;
  background: #161a2e;
  color: white;
  border-radius: 99px;
  font-size: 14px;
}` } },
  ],
};
