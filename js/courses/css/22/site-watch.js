export default {
  id: 'site-watch',
  title: { en: 'A watch brand, dark and quiet', hi: 'Ghadi ka brand, gehra aur shaant' },
  blocks: [
    { en: 'Luxury means: much empty room, few words, one photo that is allowed to be large.', hi: 'Luxury yaani: bahut khaali jagah, kam shabd, ek photo jise bada hone ki izaazat hai.' },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** **Night.** `body`: no margin, ground `#0d0d10`, letters `#ece7dc`, font `18px/1.6 Georgia, serif`. `.bar`: flex, `space-between`, padding `22px 7vw`, `letter-spacing: 0.08em`, a line below `1px solid #2a2a30`. Its link: `#c9a35c`, no line.', hi: '**Step 1.** **Raat.** `body`: bina margin, zameen `#0d0d10`, akshar `#ece7dc`, font `18px/1.6 Georgia, serif`. `.bar`: flex, `space-between`, padding `22px 7vw`, `letter-spacing: 0.08em`, neeche line `1px solid #2a2a30`. Link: `#c9a35c`, bina line.' }, html: `<header class="bar">Meridian<a href="#order">Order</a></header>
<section class="stage"><h1>Forty hours in one winding</h1><img src="photos/watch.jpg" alt="Watch with a black face"></section>
<section class="facts"><p><b>11.2 mm</b>thin as three coins</p><p><b>40 h</b>from Friday to Sunday</p><p><b>5 bar</b>for the pool, not for the wreck</p></section>
<section class="quote"><blockquote>I wind it every morning. It is the only quiet minute I own.</blockquote><cite>Ira Sen, pilot</cite></section>
<section class="order" id="order"><h2>Two hundred a year</h2><p>₹1,84,000, with the strap you choose.</p><button>Reserve number 118</button></section>`, starter: '/* Step 1: write here */', test: 'return sheet("body {\\n  margin: 0;\\n  background: #0d0d10;\\n  color: #ece7dc;\\n  font: 18px/1.6 Georgia, serif;\\n}\\n.bar {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 22px 7vw;\\n  letter-spacing: 0.08em;\\n  border-bottom: 1px solid #2a2a30;\\n}\\n.bar a {\\n  color: #c9a35c;\\n  text-decoration: none;\\n}");', solution: `body {
  margin: 0;
  background: #0d0d10;
  color: #ece7dc;
  font: 18px/1.6 Georgia, serif;
}
.bar {
  display: flex;
  justify-content: space-between;
  padding: 22px 7vw;
  letter-spacing: 0.08em;
  border-bottom: 1px solid #2a2a30;
}
.bar a {
  color: #c9a35c;
  text-decoration: none;
}` } },
    { exercise: { task: { en: '**Step 2.** **The stage.** `.stage`: grid, one column, `30px` apart, padding `9vh 7vw`. `h1`: no margin, `clamp(44px, 10vw, 110px)`, line height `0.98`, weight 400, `text-wrap: balance`. The photo: `width: 100%`, `aspect-ratio: 4 / 3`, `object-fit: cover`. From `900px` two columns `1fr 1.2fr`, both in the middle (`align-items: center`).', hi: '**Step 2.** **Stage.** `.stage`: grid, ek column, `30px` doori, padding `9vh 7vw`. `h1`: bina margin, `clamp(44px, 10vw, 110px)`, line height `0.98`, motai 400, `text-wrap: balance`. Photo: `width: 100%`, `aspect-ratio: 4 / 3`, `object-fit: cover`. `900px` se do column `1fr 1.2fr`, beech mein (`align-items: center`).' }, html: `<header class="bar">Meridian<a href="#order">Order</a></header>
<section class="stage"><h1>Forty hours in one winding</h1><img src="photos/watch.jpg" alt="Watch with a black face"></section>
<section class="facts"><p><b>11.2 mm</b>thin as three coins</p><p><b>40 h</b>from Friday to Sunday</p><p><b>5 bar</b>for the pool, not for the wreck</p></section>
<section class="quote"><blockquote>I wind it every morning. It is the only quiet minute I own.</blockquote><cite>Ira Sen, pilot</cite></section>
<section class="order" id="order"><h2>Two hundred a year</h2><p>₹1,84,000, with the strap you choose.</p><button>Reserve number 118</button></section>`, starter: `body {
  margin: 0;
  background: #0d0d10;
  color: #ece7dc;
  font: 18px/1.6 Georgia, serif;
}
.bar {
  display: flex;
  justify-content: space-between;
  padding: 22px 7vw;
  letter-spacing: 0.08em;
  border-bottom: 1px solid #2a2a30;
}
.bar a {
  color: #c9a35c;
  text-decoration: none;
}
/* Step 2: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #0d0d10;\\n  color: #ece7dc;\\n  font: 18px/1.6 Georgia, serif;\\n}\\n.bar {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 22px 7vw;\\n  letter-spacing: 0.08em;\\n  border-bottom: 1px solid #2a2a30;\\n}\\n.bar a {\\n  color: #c9a35c;\\n  text-decoration: none;\\n}\\n.stage {\\n  display: grid;\\n  gap: 30px;\\n  padding: 9vh 7vw;\\n}\\n.stage h1 {\\n  margin: 0;\\n  font-size: clamp(44px, 10vw, 110px);\\n  line-height: 0.98;\\n  font-weight: 400;\\n  text-wrap: balance;\\n}\\n.stage img {\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: cover;\\n}\\n@media (min-width: 900px) {\\n  .stage {\\n    grid-template-columns: 1fr 1.2fr;\\n    align-items: center;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #0d0d10;
  color: #ece7dc;
  font: 18px/1.6 Georgia, serif;
}
.bar {
  display: flex;
  justify-content: space-between;
  padding: 22px 7vw;
  letter-spacing: 0.08em;
  border-bottom: 1px solid #2a2a30;
}
.bar a {
  color: #c9a35c;
  text-decoration: none;
}
.stage {
  display: grid;
  gap: 30px;
  padding: 9vh 7vw;
}
.stage h1 {
  margin: 0;
  font-size: clamp(44px, 10vw, 110px);
  line-height: 0.98;
  font-weight: 400;
  text-wrap: balance;
}
.stage img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
@media (min-width: 900px) {
  .stage {
    grid-template-columns: 1fr 1.2fr;
    align-items: center;
  }
}` } },
    { exercise: { task: { en: '**Step 3.** **Facts.** `.facts`: grid, `repeat(auto-fit, minmax(200px, 1fr))`, lines between by a trick: `gap: 1px` on the ground `#2a2a30`, and each `p` has the ground of the page `#0d0d10`, no margin, padding `34px 7vw`. `b`: block, `34px`, weight 400, `#c9a35c`.', hi: '**Step 3.** **Facts.** `.facts`: grid, `repeat(auto-fit, minmax(200px, 1fr))`, beech ki lines trick se: `gap: 1px`, zameen `#2a2a30`, har `p` page ki zameen `#0d0d10`, bina margin, padding `34px 7vw`. `b`: block, `34px`, motai 400, `#c9a35c`.' }, html: `<header class="bar">Meridian<a href="#order">Order</a></header>
<section class="stage"><h1>Forty hours in one winding</h1><img src="photos/watch.jpg" alt="Watch with a black face"></section>
<section class="facts"><p><b>11.2 mm</b>thin as three coins</p><p><b>40 h</b>from Friday to Sunday</p><p><b>5 bar</b>for the pool, not for the wreck</p></section>
<section class="quote"><blockquote>I wind it every morning. It is the only quiet minute I own.</blockquote><cite>Ira Sen, pilot</cite></section>
<section class="order" id="order"><h2>Two hundred a year</h2><p>₹1,84,000, with the strap you choose.</p><button>Reserve number 118</button></section>`, starter: `body {
  margin: 0;
  background: #0d0d10;
  color: #ece7dc;
  font: 18px/1.6 Georgia, serif;
}
.bar {
  display: flex;
  justify-content: space-between;
  padding: 22px 7vw;
  letter-spacing: 0.08em;
  border-bottom: 1px solid #2a2a30;
}
.bar a {
  color: #c9a35c;
  text-decoration: none;
}
.stage {
  display: grid;
  gap: 30px;
  padding: 9vh 7vw;
}
.stage h1 {
  margin: 0;
  font-size: clamp(44px, 10vw, 110px);
  line-height: 0.98;
  font-weight: 400;
  text-wrap: balance;
}
.stage img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
@media (min-width: 900px) {
  .stage {
    grid-template-columns: 1fr 1.2fr;
    align-items: center;
  }
}
/* Step 3: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #0d0d10;\\n  color: #ece7dc;\\n  font: 18px/1.6 Georgia, serif;\\n}\\n.bar {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 22px 7vw;\\n  letter-spacing: 0.08em;\\n  border-bottom: 1px solid #2a2a30;\\n}\\n.bar a {\\n  color: #c9a35c;\\n  text-decoration: none;\\n}\\n.stage {\\n  display: grid;\\n  gap: 30px;\\n  padding: 9vh 7vw;\\n}\\n.stage h1 {\\n  margin: 0;\\n  font-size: clamp(44px, 10vw, 110px);\\n  line-height: 0.98;\\n  font-weight: 400;\\n  text-wrap: balance;\\n}\\n.stage img {\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: cover;\\n}\\n@media (min-width: 900px) {\\n  .stage {\\n    grid-template-columns: 1fr 1.2fr;\\n    align-items: center;\\n  }\\n}\\n.facts {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\\n  gap: 1px;\\n  background: #2a2a30;\\n}\\n.facts p {\\n  background: #0d0d10;\\n  margin: 0;\\n  padding: 34px 7vw;\\n}\\n.facts b {\\n  display: block;\\n  font-size: 34px;\\n  font-weight: 400;\\n  color: #c9a35c;\\n}");', solution: `body {
  margin: 0;
  background: #0d0d10;
  color: #ece7dc;
  font: 18px/1.6 Georgia, serif;
}
.bar {
  display: flex;
  justify-content: space-between;
  padding: 22px 7vw;
  letter-spacing: 0.08em;
  border-bottom: 1px solid #2a2a30;
}
.bar a {
  color: #c9a35c;
  text-decoration: none;
}
.stage {
  display: grid;
  gap: 30px;
  padding: 9vh 7vw;
}
.stage h1 {
  margin: 0;
  font-size: clamp(44px, 10vw, 110px);
  line-height: 0.98;
  font-weight: 400;
  text-wrap: balance;
}
.stage img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
@media (min-width: 900px) {
  .stage {
    grid-template-columns: 1fr 1.2fr;
    align-items: center;
  }
}
.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1px;
  background: #2a2a30;
}
.facts p {
  background: #0d0d10;
  margin: 0;
  padding: 34px 7vw;
}
.facts b {
  display: block;
  font-size: 34px;
  font-weight: 400;
  color: #c9a35c;
}` } },
    { exercise: { task: { en: '**Step 4.** **A voice.** `.quote`: padding `16vh 7vw`, `text-align: center`. `blockquote`: `margin: 0 auto 20px`, at most `22ch`, `clamp(28px, 5vw, 48px)`, line height `1.2`, italic. `cite`: not italic, `#8c877c`.', hi: '**Step 4.** **Ek awaaz.** `.quote`: padding `16vh 7vw`, `text-align: center`. `blockquote`: `margin: 0 auto 20px`, zyada se zyada `22ch`, `clamp(28px, 5vw, 48px)`, line height `1.2`, italic. `cite`: italic nahi, `#8c877c`.' }, html: `<header class="bar">Meridian<a href="#order">Order</a></header>
<section class="stage"><h1>Forty hours in one winding</h1><img src="photos/watch.jpg" alt="Watch with a black face"></section>
<section class="facts"><p><b>11.2 mm</b>thin as three coins</p><p><b>40 h</b>from Friday to Sunday</p><p><b>5 bar</b>for the pool, not for the wreck</p></section>
<section class="quote"><blockquote>I wind it every morning. It is the only quiet minute I own.</blockquote><cite>Ira Sen, pilot</cite></section>
<section class="order" id="order"><h2>Two hundred a year</h2><p>₹1,84,000, with the strap you choose.</p><button>Reserve number 118</button></section>`, starter: `body {
  margin: 0;
  background: #0d0d10;
  color: #ece7dc;
  font: 18px/1.6 Georgia, serif;
}
.bar {
  display: flex;
  justify-content: space-between;
  padding: 22px 7vw;
  letter-spacing: 0.08em;
  border-bottom: 1px solid #2a2a30;
}
.bar a {
  color: #c9a35c;
  text-decoration: none;
}
.stage {
  display: grid;
  gap: 30px;
  padding: 9vh 7vw;
}
.stage h1 {
  margin: 0;
  font-size: clamp(44px, 10vw, 110px);
  line-height: 0.98;
  font-weight: 400;
  text-wrap: balance;
}
.stage img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
@media (min-width: 900px) {
  .stage {
    grid-template-columns: 1fr 1.2fr;
    align-items: center;
  }
}
.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1px;
  background: #2a2a30;
}
.facts p {
  background: #0d0d10;
  margin: 0;
  padding: 34px 7vw;
}
.facts b {
  display: block;
  font-size: 34px;
  font-weight: 400;
  color: #c9a35c;
}
/* Step 4: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #0d0d10;\\n  color: #ece7dc;\\n  font: 18px/1.6 Georgia, serif;\\n}\\n.bar {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 22px 7vw;\\n  letter-spacing: 0.08em;\\n  border-bottom: 1px solid #2a2a30;\\n}\\n.bar a {\\n  color: #c9a35c;\\n  text-decoration: none;\\n}\\n.stage {\\n  display: grid;\\n  gap: 30px;\\n  padding: 9vh 7vw;\\n}\\n.stage h1 {\\n  margin: 0;\\n  font-size: clamp(44px, 10vw, 110px);\\n  line-height: 0.98;\\n  font-weight: 400;\\n  text-wrap: balance;\\n}\\n.stage img {\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: cover;\\n}\\n@media (min-width: 900px) {\\n  .stage {\\n    grid-template-columns: 1fr 1.2fr;\\n    align-items: center;\\n  }\\n}\\n.facts {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\\n  gap: 1px;\\n  background: #2a2a30;\\n}\\n.facts p {\\n  background: #0d0d10;\\n  margin: 0;\\n  padding: 34px 7vw;\\n}\\n.facts b {\\n  display: block;\\n  font-size: 34px;\\n  font-weight: 400;\\n  color: #c9a35c;\\n}\\n.quote {\\n  padding: 16vh 7vw;\\n  text-align: center;\\n}\\n.quote blockquote {\\n  margin: 0 auto 20px;\\n  max-width: 22ch;\\n  font-size: clamp(28px, 5vw, 48px);\\n  line-height: 1.2;\\n  font-style: italic;\\n}\\n.quote cite {\\n  font-style: normal;\\n  color: #8c877c;\\n}");', solution: `body {
  margin: 0;
  background: #0d0d10;
  color: #ece7dc;
  font: 18px/1.6 Georgia, serif;
}
.bar {
  display: flex;
  justify-content: space-between;
  padding: 22px 7vw;
  letter-spacing: 0.08em;
  border-bottom: 1px solid #2a2a30;
}
.bar a {
  color: #c9a35c;
  text-decoration: none;
}
.stage {
  display: grid;
  gap: 30px;
  padding: 9vh 7vw;
}
.stage h1 {
  margin: 0;
  font-size: clamp(44px, 10vw, 110px);
  line-height: 0.98;
  font-weight: 400;
  text-wrap: balance;
}
.stage img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
@media (min-width: 900px) {
  .stage {
    grid-template-columns: 1fr 1.2fr;
    align-items: center;
  }
}
.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1px;
  background: #2a2a30;
}
.facts p {
  background: #0d0d10;
  margin: 0;
  padding: 34px 7vw;
}
.facts b {
  display: block;
  font-size: 34px;
  font-weight: 400;
  color: #c9a35c;
}
.quote {
  padding: 16vh 7vw;
  text-align: center;
}
.quote blockquote {
  margin: 0 auto 20px;
  max-width: 22ch;
  font-size: clamp(28px, 5vw, 48px);
  line-height: 1.2;
  font-style: italic;
}
.quote cite {
  font-style: normal;
  color: #8c877c;
}` } },
    { exercise: { task: { en: '**Step 5.** **The order.** `.order`: ground `#c9a35c`, letters `#0d0d10`, padding `12vh 7vw`. `h2`: no margin, `clamp(34px, 6vw, 64px)`, line height 1, weight 400. The button: see-through, border `1px solid #0d0d10`, padding `16px 28px`, font `inherit`; on hover the colours change places: ground `#0d0d10`, letters `#c9a35c`.', hi: '**Step 5.** **Order.** `.order`: zameen `#c9a35c`, akshar `#0d0d10`, padding `12vh 7vw`. `h2`: bina margin, `clamp(34px, 6vw, 64px)`, line height 1, motai 400. Button: paardarshi, border `1px solid #0d0d10`, padding `16px 28px`, font `inherit`; hover par rang jagah badlen: zameen `#0d0d10`, akshar `#c9a35c`.' }, html: `<header class="bar">Meridian<a href="#order">Order</a></header>
<section class="stage"><h1>Forty hours in one winding</h1><img src="photos/watch.jpg" alt="Watch with a black face"></section>
<section class="facts"><p><b>11.2 mm</b>thin as three coins</p><p><b>40 h</b>from Friday to Sunday</p><p><b>5 bar</b>for the pool, not for the wreck</p></section>
<section class="quote"><blockquote>I wind it every morning. It is the only quiet minute I own.</blockquote><cite>Ira Sen, pilot</cite></section>
<section class="order" id="order"><h2>Two hundred a year</h2><p>₹1,84,000, with the strap you choose.</p><button>Reserve number 118</button></section>`, starter: `body {
  margin: 0;
  background: #0d0d10;
  color: #ece7dc;
  font: 18px/1.6 Georgia, serif;
}
.bar {
  display: flex;
  justify-content: space-between;
  padding: 22px 7vw;
  letter-spacing: 0.08em;
  border-bottom: 1px solid #2a2a30;
}
.bar a {
  color: #c9a35c;
  text-decoration: none;
}
.stage {
  display: grid;
  gap: 30px;
  padding: 9vh 7vw;
}
.stage h1 {
  margin: 0;
  font-size: clamp(44px, 10vw, 110px);
  line-height: 0.98;
  font-weight: 400;
  text-wrap: balance;
}
.stage img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
@media (min-width: 900px) {
  .stage {
    grid-template-columns: 1fr 1.2fr;
    align-items: center;
  }
}
.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1px;
  background: #2a2a30;
}
.facts p {
  background: #0d0d10;
  margin: 0;
  padding: 34px 7vw;
}
.facts b {
  display: block;
  font-size: 34px;
  font-weight: 400;
  color: #c9a35c;
}
.quote {
  padding: 16vh 7vw;
  text-align: center;
}
.quote blockquote {
  margin: 0 auto 20px;
  max-width: 22ch;
  font-size: clamp(28px, 5vw, 48px);
  line-height: 1.2;
  font-style: italic;
}
.quote cite {
  font-style: normal;
  color: #8c877c;
}
/* Step 5: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #0d0d10;\\n  color: #ece7dc;\\n  font: 18px/1.6 Georgia, serif;\\n}\\n.bar {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 22px 7vw;\\n  letter-spacing: 0.08em;\\n  border-bottom: 1px solid #2a2a30;\\n}\\n.bar a {\\n  color: #c9a35c;\\n  text-decoration: none;\\n}\\n.stage {\\n  display: grid;\\n  gap: 30px;\\n  padding: 9vh 7vw;\\n}\\n.stage h1 {\\n  margin: 0;\\n  font-size: clamp(44px, 10vw, 110px);\\n  line-height: 0.98;\\n  font-weight: 400;\\n  text-wrap: balance;\\n}\\n.stage img {\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: cover;\\n}\\n@media (min-width: 900px) {\\n  .stage {\\n    grid-template-columns: 1fr 1.2fr;\\n    align-items: center;\\n  }\\n}\\n.facts {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\\n  gap: 1px;\\n  background: #2a2a30;\\n}\\n.facts p {\\n  background: #0d0d10;\\n  margin: 0;\\n  padding: 34px 7vw;\\n}\\n.facts b {\\n  display: block;\\n  font-size: 34px;\\n  font-weight: 400;\\n  color: #c9a35c;\\n}\\n.quote {\\n  padding: 16vh 7vw;\\n  text-align: center;\\n}\\n.quote blockquote {\\n  margin: 0 auto 20px;\\n  max-width: 22ch;\\n  font-size: clamp(28px, 5vw, 48px);\\n  line-height: 1.2;\\n  font-style: italic;\\n}\\n.quote cite {\\n  font-style: normal;\\n  color: #8c877c;\\n}\\n.order {\\n  background: #c9a35c;\\n  color: #0d0d10;\\n  padding: 12vh 7vw;\\n}\\n.order h2 {\\n  margin: 0;\\n  font-size: clamp(34px, 6vw, 64px);\\n  line-height: 1;\\n  font-weight: 400;\\n}\\n.order button {\\n  background: transparent;\\n  border: 1px solid #0d0d10;\\n  padding: 16px 28px;\\n  font: inherit;\\n}\\n.order button:hover {\\n  background: #0d0d10;\\n  color: #c9a35c;\\n}");', solution: `body {
  margin: 0;
  background: #0d0d10;
  color: #ece7dc;
  font: 18px/1.6 Georgia, serif;
}
.bar {
  display: flex;
  justify-content: space-between;
  padding: 22px 7vw;
  letter-spacing: 0.08em;
  border-bottom: 1px solid #2a2a30;
}
.bar a {
  color: #c9a35c;
  text-decoration: none;
}
.stage {
  display: grid;
  gap: 30px;
  padding: 9vh 7vw;
}
.stage h1 {
  margin: 0;
  font-size: clamp(44px, 10vw, 110px);
  line-height: 0.98;
  font-weight: 400;
  text-wrap: balance;
}
.stage img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
@media (min-width: 900px) {
  .stage {
    grid-template-columns: 1fr 1.2fr;
    align-items: center;
  }
}
.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1px;
  background: #2a2a30;
}
.facts p {
  background: #0d0d10;
  margin: 0;
  padding: 34px 7vw;
}
.facts b {
  display: block;
  font-size: 34px;
  font-weight: 400;
  color: #c9a35c;
}
.quote {
  padding: 16vh 7vw;
  text-align: center;
}
.quote blockquote {
  margin: 0 auto 20px;
  max-width: 22ch;
  font-size: clamp(28px, 5vw, 48px);
  line-height: 1.2;
  font-style: italic;
}
.quote cite {
  font-style: normal;
  color: #8c877c;
}
.order {
  background: #c9a35c;
  color: #0d0d10;
  padding: 12vh 7vw;
}
.order h2 {
  margin: 0;
  font-size: clamp(34px, 6vw, 64px);
  line-height: 1;
  font-weight: 400;
}
.order button {
  background: transparent;
  border: 1px solid #0d0d10;
  padding: 16px 28px;
  font: inherit;
}
.order button:hover {
  background: #0d0d10;
  color: #c9a35c;
}` } },
  ],
};
