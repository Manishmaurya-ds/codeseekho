export default {
  id: 'site-perfume',
  title: { en: 'A perfume, soft as silk', hi: 'Perfume, resham jaisa naram' },
  blocks: [
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** **Silk.** `body`: no margin, letters `#3d2336`, font `18px/1.6 Georgia, serif`, ground `linear-gradient(160deg, #fbeef0, #f3dfe8 50%, #e6d6ec)`. `.intro`: grid, `30px` apart, padding `6vw`, middle (`align-items`). Its picture: `100%`, `aspect-ratio: 3 / 4`, `cover`, and an arch like a window: corners `50vw 50vw 20px 20px`.', hi: '**Step 1.** **Resham.** `body`: bina margin, akshar `#3d2336`, font `18px/1.6 Georgia, serif`, zameen `linear-gradient(160deg, #fbeef0, #f3dfe8 50%, #e6d6ec)`. `.intro`: grid, `30px` doori, padding `6vw`, beech (`align-items`). Picture: `100%`, `aspect-ratio: 3 / 4`, `cover`, khidki jaisa arch: kone `50vw 50vw 20px 20px`.' }, html: `<section class="intro"><img src="photos/perfume.jpg" alt="Bottle of perfume between petals"><div><h1>Night Jasmine</h1><p>It opens at dusk, like the flower.</p></div></section>
<section class="notes"><article><h3>First</h3><p>Green stem, cold water</p></article><article><h3>Then</h3><p>Jasmine, a lot of it</p></article><article><h3>At four in the morning</h3><p>Cedar and warm skin</p></article></section>
<section class="buy"><p>50 ml</p><p>₹6,400</p><button>Send me a sample first</button></section>`, starter: '/* Step 1: write here */', test: 'return sheet("body {\\n  margin: 0;\\n  color: #3d2336;\\n  font: 18px/1.6 Georgia, serif;\\n  background: linear-gradient(160deg, #fbeef0, #f3dfe8 50%, #e6d6ec);\\n}\\n.intro {\\n  display: grid;\\n  gap: 30px;\\n  padding: 6vw;\\n  align-items: center;\\n}\\n.intro img {\\n  width: 100%;\\n  aspect-ratio: 3 / 4;\\n  object-fit: cover;\\n  border-radius: 50vw 50vw 20px 20px;\\n}");', solution: `body {
  margin: 0;
  color: #3d2336;
  font: 18px/1.6 Georgia, serif;
  background: linear-gradient(160deg, #fbeef0, #f3dfe8 50%, #e6d6ec);
}
.intro {
  display: grid;
  gap: 30px;
  padding: 6vw;
  align-items: center;
}
.intro img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 50vw 50vw 20px 20px;
}` } },
    { exercise: { task: { en: '**Step 2.** **The name.** `h1`: `margin: 0`, `padding-bottom: 0.15em` (so that the foot of the g is painted too), `clamp(48px, 12vw, 120px)`, line height `0.95`, weight 400, italic, letters filled with `linear-gradient(90deg, #7b2f63, #c97b9b)` (`background-clip: text`, `color: transparent`). From `800px` `.intro` has two equal columns.', hi: '**Step 2.** **Naam.** `h1`: `margin: 0`, `padding-bottom: 0.15em` (taaki g ka pair bhi range), `clamp(48px, 12vw, 120px)`, line height `0.95`, motai 400, italic, akshar `linear-gradient(90deg, #7b2f63, #c97b9b)` se bhare (`background-clip: text`, `color: transparent`). `800px` se `.intro` do barabar column.' }, html: `<section class="intro"><img src="photos/perfume.jpg" alt="Bottle of perfume between petals"><div><h1>Night Jasmine</h1><p>It opens at dusk, like the flower.</p></div></section>
<section class="notes"><article><h3>First</h3><p>Green stem, cold water</p></article><article><h3>Then</h3><p>Jasmine, a lot of it</p></article><article><h3>At four in the morning</h3><p>Cedar and warm skin</p></article></section>
<section class="buy"><p>50 ml</p><p>₹6,400</p><button>Send me a sample first</button></section>`, starter: `body {
  margin: 0;
  color: #3d2336;
  font: 18px/1.6 Georgia, serif;
  background: linear-gradient(160deg, #fbeef0, #f3dfe8 50%, #e6d6ec);
}
.intro {
  display: grid;
  gap: 30px;
  padding: 6vw;
  align-items: center;
}
.intro img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 50vw 50vw 20px 20px;
}
/* Step 2: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  color: #3d2336;\\n  font: 18px/1.6 Georgia, serif;\\n  background: linear-gradient(160deg, #fbeef0, #f3dfe8 50%, #e6d6ec);\\n}\\n.intro {\\n  display: grid;\\n  gap: 30px;\\n  padding: 6vw;\\n  align-items: center;\\n}\\n.intro img {\\n  width: 100%;\\n  aspect-ratio: 3 / 4;\\n  object-fit: cover;\\n  border-radius: 50vw 50vw 20px 20px;\\n}\\n.intro h1 {\\n  margin: 0;\\n  padding-bottom: 0.15em;\\n  font-size: clamp(48px, 12vw, 120px);\\n  line-height: 0.95;\\n  font-weight: 400;\\n  font-style: italic;\\n  background: linear-gradient(90deg, #7b2f63, #c97b9b);\\n  background-clip: text;\\n  color: transparent;\\n}\\n@media (min-width: 800px) {\\n  .intro {\\n    grid-template-columns: 1fr 1fr;\\n  }\\n}");', solution: `body {
  margin: 0;
  color: #3d2336;
  font: 18px/1.6 Georgia, serif;
  background: linear-gradient(160deg, #fbeef0, #f3dfe8 50%, #e6d6ec);
}
.intro {
  display: grid;
  gap: 30px;
  padding: 6vw;
  align-items: center;
}
.intro img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 50vw 50vw 20px 20px;
}
.intro h1 {
  margin: 0;
  padding-bottom: 0.15em;
  font-size: clamp(48px, 12vw, 120px);
  line-height: 0.95;
  font-weight: 400;
  font-style: italic;
  background: linear-gradient(90deg, #7b2f63, #c97b9b);
  background-clip: text;
  color: transparent;
}
@media (min-width: 800px) {
  .intro {
    grid-template-columns: 1fr 1fr;
  }
}` } },
    { exercise: { task: { en: '**Step 3.** **Three notes on glass.** `.notes`: grid `repeat(auto-fit, minmax(220px, 1fr))`, `18px` apart, padding `6vw`. `article`: ground `rgb(255 255 255 / 45%)`, `backdrop-filter: blur(14px)`, border `1px solid rgb(255 255 255 / 70%)`, corners `24px`, padding `26px`. `h3`: no margin, italic, weight 400, `24px`.', hi: '**Step 3.** **Kaanch par teen notes.** `.notes`: grid `repeat(auto-fit, minmax(220px, 1fr))`, `18px` doori, padding `6vw`. `article`: zameen `rgb(255 255 255 / 45%)`, `backdrop-filter: blur(14px)`, border `1px solid rgb(255 255 255 / 70%)`, kone `24px`, padding `26px`. `h3`: bina margin, italic, motai 400, `24px`.' }, html: `<section class="intro"><img src="photos/perfume.jpg" alt="Bottle of perfume between petals"><div><h1>Night Jasmine</h1><p>It opens at dusk, like the flower.</p></div></section>
<section class="notes"><article><h3>First</h3><p>Green stem, cold water</p></article><article><h3>Then</h3><p>Jasmine, a lot of it</p></article><article><h3>At four in the morning</h3><p>Cedar and warm skin</p></article></section>
<section class="buy"><p>50 ml</p><p>₹6,400</p><button>Send me a sample first</button></section>`, starter: `body {
  margin: 0;
  color: #3d2336;
  font: 18px/1.6 Georgia, serif;
  background: linear-gradient(160deg, #fbeef0, #f3dfe8 50%, #e6d6ec);
}
.intro {
  display: grid;
  gap: 30px;
  padding: 6vw;
  align-items: center;
}
.intro img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 50vw 50vw 20px 20px;
}
.intro h1 {
  margin: 0;
  padding-bottom: 0.15em;
  font-size: clamp(48px, 12vw, 120px);
  line-height: 0.95;
  font-weight: 400;
  font-style: italic;
  background: linear-gradient(90deg, #7b2f63, #c97b9b);
  background-clip: text;
  color: transparent;
}
@media (min-width: 800px) {
  .intro {
    grid-template-columns: 1fr 1fr;
  }
}
/* Step 3: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  color: #3d2336;\\n  font: 18px/1.6 Georgia, serif;\\n  background: linear-gradient(160deg, #fbeef0, #f3dfe8 50%, #e6d6ec);\\n}\\n.intro {\\n  display: grid;\\n  gap: 30px;\\n  padding: 6vw;\\n  align-items: center;\\n}\\n.intro img {\\n  width: 100%;\\n  aspect-ratio: 3 / 4;\\n  object-fit: cover;\\n  border-radius: 50vw 50vw 20px 20px;\\n}\\n.intro h1 {\\n  margin: 0;\\n  padding-bottom: 0.15em;\\n  font-size: clamp(48px, 12vw, 120px);\\n  line-height: 0.95;\\n  font-weight: 400;\\n  font-style: italic;\\n  background: linear-gradient(90deg, #7b2f63, #c97b9b);\\n  background-clip: text;\\n  color: transparent;\\n}\\n@media (min-width: 800px) {\\n  .intro {\\n    grid-template-columns: 1fr 1fr;\\n  }\\n}\\n.notes {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\\n  gap: 18px;\\n  padding: 6vw;\\n}\\n.notes article {\\n  background: rgb(255 255 255 / 45%);\\n  backdrop-filter: blur(14px);\\n  border: 1px solid rgb(255 255 255 / 70%);\\n  border-radius: 24px;\\n  padding: 26px;\\n}\\n.notes h3 {\\n  margin: 0;\\n  font-style: italic;\\n  font-weight: 400;\\n  font-size: 24px;\\n}");', solution: `body {
  margin: 0;
  color: #3d2336;
  font: 18px/1.6 Georgia, serif;
  background: linear-gradient(160deg, #fbeef0, #f3dfe8 50%, #e6d6ec);
}
.intro {
  display: grid;
  gap: 30px;
  padding: 6vw;
  align-items: center;
}
.intro img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 50vw 50vw 20px 20px;
}
.intro h1 {
  margin: 0;
  padding-bottom: 0.15em;
  font-size: clamp(48px, 12vw, 120px);
  line-height: 0.95;
  font-weight: 400;
  font-style: italic;
  background: linear-gradient(90deg, #7b2f63, #c97b9b);
  background-clip: text;
  color: transparent;
}
@media (min-width: 800px) {
  .intro {
    grid-template-columns: 1fr 1fr;
  }
}
.notes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
  padding: 6vw;
}
.notes article {
  background: rgb(255 255 255 / 45%);
  backdrop-filter: blur(14px);
  border: 1px solid rgb(255 255 255 / 70%);
  border-radius: 24px;
  padding: 26px;
}
.notes h3 {
  margin: 0;
  font-style: italic;
  font-weight: 400;
  font-size: 24px;
}` } },
    { exercise: { task: { en: '**Step 4.** **Buy.** `.buy`: flex, wraps, middle, `24px` apart, padding `6vw`, line above `1px solid rgb(61 35 54 / 20%)`. The price (`p:nth-child(2)`) `30px`. The button goes to the far right (`margin-left: auto`), padding `16px 28px`, no border, corners `99px`, ground `#3d2336`, letters `#fbeef0`, font `inherit`.', hi: '**Step 4.** **Kharido.** `.buy`: flex, wrap, beech, `24px` doori, padding `6vw`, upar line `1px solid rgb(61 35 54 / 20%)`. Price (`p:nth-child(2)`) `30px`. Button sabse right (`margin-left: auto`), padding `16px 28px`, bina border, kone `99px`, zameen `#3d2336`, akshar `#fbeef0`, font `inherit`.' }, html: `<section class="intro"><img src="photos/perfume.jpg" alt="Bottle of perfume between petals"><div><h1>Night Jasmine</h1><p>It opens at dusk, like the flower.</p></div></section>
<section class="notes"><article><h3>First</h3><p>Green stem, cold water</p></article><article><h3>Then</h3><p>Jasmine, a lot of it</p></article><article><h3>At four in the morning</h3><p>Cedar and warm skin</p></article></section>
<section class="buy"><p>50 ml</p><p>₹6,400</p><button>Send me a sample first</button></section>`, starter: `body {
  margin: 0;
  color: #3d2336;
  font: 18px/1.6 Georgia, serif;
  background: linear-gradient(160deg, #fbeef0, #f3dfe8 50%, #e6d6ec);
}
.intro {
  display: grid;
  gap: 30px;
  padding: 6vw;
  align-items: center;
}
.intro img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 50vw 50vw 20px 20px;
}
.intro h1 {
  margin: 0;
  padding-bottom: 0.15em;
  font-size: clamp(48px, 12vw, 120px);
  line-height: 0.95;
  font-weight: 400;
  font-style: italic;
  background: linear-gradient(90deg, #7b2f63, #c97b9b);
  background-clip: text;
  color: transparent;
}
@media (min-width: 800px) {
  .intro {
    grid-template-columns: 1fr 1fr;
  }
}
.notes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
  padding: 6vw;
}
.notes article {
  background: rgb(255 255 255 / 45%);
  backdrop-filter: blur(14px);
  border: 1px solid rgb(255 255 255 / 70%);
  border-radius: 24px;
  padding: 26px;
}
.notes h3 {
  margin: 0;
  font-style: italic;
  font-weight: 400;
  font-size: 24px;
}
/* Step 4: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  color: #3d2336;\\n  font: 18px/1.6 Georgia, serif;\\n  background: linear-gradient(160deg, #fbeef0, #f3dfe8 50%, #e6d6ec);\\n}\\n.intro {\\n  display: grid;\\n  gap: 30px;\\n  padding: 6vw;\\n  align-items: center;\\n}\\n.intro img {\\n  width: 100%;\\n  aspect-ratio: 3 / 4;\\n  object-fit: cover;\\n  border-radius: 50vw 50vw 20px 20px;\\n}\\n.intro h1 {\\n  margin: 0;\\n  padding-bottom: 0.15em;\\n  font-size: clamp(48px, 12vw, 120px);\\n  line-height: 0.95;\\n  font-weight: 400;\\n  font-style: italic;\\n  background: linear-gradient(90deg, #7b2f63, #c97b9b);\\n  background-clip: text;\\n  color: transparent;\\n}\\n@media (min-width: 800px) {\\n  .intro {\\n    grid-template-columns: 1fr 1fr;\\n  }\\n}\\n.notes {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\\n  gap: 18px;\\n  padding: 6vw;\\n}\\n.notes article {\\n  background: rgb(255 255 255 / 45%);\\n  backdrop-filter: blur(14px);\\n  border: 1px solid rgb(255 255 255 / 70%);\\n  border-radius: 24px;\\n  padding: 26px;\\n}\\n.notes h3 {\\n  margin: 0;\\n  font-style: italic;\\n  font-weight: 400;\\n  font-size: 24px;\\n}\\n.buy {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: center;\\n  gap: 24px;\\n  padding: 6vw;\\n  border-top: 1px solid rgb(61 35 54 / 20%);\\n}\\n.buy p:nth-child(2) {\\n  font-size: 30px;\\n}\\n.buy button {\\n  margin-left: auto;\\n  padding: 16px 28px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #3d2336;\\n  color: #fbeef0;\\n  font: inherit;\\n}");', solution: `body {
  margin: 0;
  color: #3d2336;
  font: 18px/1.6 Georgia, serif;
  background: linear-gradient(160deg, #fbeef0, #f3dfe8 50%, #e6d6ec);
}
.intro {
  display: grid;
  gap: 30px;
  padding: 6vw;
  align-items: center;
}
.intro img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 50vw 50vw 20px 20px;
}
.intro h1 {
  margin: 0;
  padding-bottom: 0.15em;
  font-size: clamp(48px, 12vw, 120px);
  line-height: 0.95;
  font-weight: 400;
  font-style: italic;
  background: linear-gradient(90deg, #7b2f63, #c97b9b);
  background-clip: text;
  color: transparent;
}
@media (min-width: 800px) {
  .intro {
    grid-template-columns: 1fr 1fr;
  }
}
.notes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
  padding: 6vw;
}
.notes article {
  background: rgb(255 255 255 / 45%);
  backdrop-filter: blur(14px);
  border: 1px solid rgb(255 255 255 / 70%);
  border-radius: 24px;
  padding: 26px;
}
.notes h3 {
  margin: 0;
  font-style: italic;
  font-weight: 400;
  font-size: 24px;
}
.buy {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  padding: 6vw;
  border-top: 1px solid rgb(61 35 54 / 20%);
}
.buy p:nth-child(2) {
  font-size: 30px;
}
.buy button {
  margin-left: auto;
  padding: 16px 28px;
  border: 0;
  border-radius: 99px;
  background: #3d2336;
  color: #fbeef0;
  font: inherit;
}` } },
  ],
};
