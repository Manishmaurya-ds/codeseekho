export default {
  id: 'site-app',
  title: { en: 'The page of an app: bento boxes', hi: 'App ka page: bento boxes' },
  blocks: [
    { en: 'Many app pages show their strengths in boxes of different sizes, like a lunch box. It is one grid and a few `span`.', hi: 'Bahut app page apni khoobiyan alag size ke boxes mein dikhate hain, tiffin jaise. Ye ek grid aur kuch `span` hai.' },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** **The base.** `body`: no margin, ground `#f4f5f9`, letters `#12142b`, font `17px/1.5 system-ui`. `.head`: middle (`text-align`), padding `80px 6vw 50px`. `h1`: `margin: 0 auto`, at most `14ch`, `clamp(40px, 8vw, 80px)`, line height `1.02`, weight 800, `letter-spacing: -0.03em`.', hi: '**Step 1.** **Buniyaad.** `body`: bina margin, zameen `#f4f5f9`, akshar `#12142b`, font `17px/1.5 system-ui`. `.head`: beech (`text-align`), padding `80px 6vw 50px`. `h1`: `margin: 0 auto`, zyada se zyada `14ch`, `clamp(40px, 8vw, 80px)`, line height `1.02`, motai 800, `letter-spacing: -0.03em`.' }, html: `<header class="head"><h1>Your money, on one quiet page</h1><p>Split the rent, find the leak, sleep better.</p><a class="cta" href="#get">Get the app</a></header>
<main class="bento"><section class="big"><h2>₹18,240 left</h2><p>until the first of the month</p><div class="line"></div></section><section class="mint"><h2>3 friends</h2><p>owe you a dinner</p></section><section class="photo"><img src="photos/telephone.jpg" alt="Old telephone"></section><section class="wide"><h2>Every Sunday a letter</h2><p>Five lines about your week, written so that you read them.</p></section></main>`, starter: '/* Step 1: write here */', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f4f5f9;\\n  color: #12142b;\\n  font: 17px/1.5 system-ui;\\n}\\n.head {\\n  text-align: center;\\n  padding: 80px 6vw 50px;\\n}\\n.head h1 {\\n  margin: 0 auto;\\n  max-width: 14ch;\\n  font-size: clamp(40px, 8vw, 80px);\\n  line-height: 1.02;\\n  font-weight: 800;\\n  letter-spacing: -0.03em;\\n}");', solution: `body {
  margin: 0;
  background: #f4f5f9;
  color: #12142b;
  font: 17px/1.5 system-ui;
}
.head {
  text-align: center;
  padding: 80px 6vw 50px;
}
.head h1 {
  margin: 0 auto;
  max-width: 14ch;
  font-size: clamp(40px, 8vw, 80px);
  line-height: 1.02;
  font-weight: 800;
  letter-spacing: -0.03em;
}` } },
    { exercise: { task: { en: '**Step 2.** **The button.** `.cta`: `inline-block`, padding `16px 30px`, corners `99px`, ground `#4a3aff`, `white`, no line, weight 700, shadow `0 14px 30px rgb(74 58 255 / 35%)`. On hover it rises: `translate: 0 -3px`; `translate` takes `0.2s`.', hi: '**Step 2.** **Button.** `.cta`: `inline-block`, padding `16px 30px`, kone `99px`, zameen `#4a3aff`, `white`, bina line, motai 700, shadow `0 14px 30px rgb(74 58 255 / 35%)`. Hover par uthe: `translate: 0 -3px`; `translate` `0.2s`.' }, html: `<header class="head"><h1>Your money, on one quiet page</h1><p>Split the rent, find the leak, sleep better.</p><a class="cta" href="#get">Get the app</a></header>
<main class="bento"><section class="big"><h2>₹18,240 left</h2><p>until the first of the month</p><div class="line"></div></section><section class="mint"><h2>3 friends</h2><p>owe you a dinner</p></section><section class="photo"><img src="photos/telephone.jpg" alt="Old telephone"></section><section class="wide"><h2>Every Sunday a letter</h2><p>Five lines about your week, written so that you read them.</p></section></main>`, starter: `body {
  margin: 0;
  background: #f4f5f9;
  color: #12142b;
  font: 17px/1.5 system-ui;
}
.head {
  text-align: center;
  padding: 80px 6vw 50px;
}
.head h1 {
  margin: 0 auto;
  max-width: 14ch;
  font-size: clamp(40px, 8vw, 80px);
  line-height: 1.02;
  font-weight: 800;
  letter-spacing: -0.03em;
}
/* Step 2: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #f4f5f9;\\n  color: #12142b;\\n  font: 17px/1.5 system-ui;\\n}\\n.head {\\n  text-align: center;\\n  padding: 80px 6vw 50px;\\n}\\n.head h1 {\\n  margin: 0 auto;\\n  max-width: 14ch;\\n  font-size: clamp(40px, 8vw, 80px);\\n  line-height: 1.02;\\n  font-weight: 800;\\n  letter-spacing: -0.03em;\\n}\\n.cta {\\n  display: inline-block;\\n  padding: 16px 30px;\\n  border-radius: 99px;\\n  background: #4a3aff;\\n  color: white;\\n  text-decoration: none;\\n  font-weight: 700;\\n  box-shadow: 0 14px 30px rgb(74 58 255 / 35%);\\n  transition: translate 0.2s;\\n}\\n.cta:hover {\\n  translate: 0 -3px;\\n}");', solution: `body {
  margin: 0;
  background: #f4f5f9;
  color: #12142b;
  font: 17px/1.5 system-ui;
}
.head {
  text-align: center;
  padding: 80px 6vw 50px;
}
.head h1 {
  margin: 0 auto;
  max-width: 14ch;
  font-size: clamp(40px, 8vw, 80px);
  line-height: 1.02;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.cta {
  display: inline-block;
  padding: 16px 30px;
  border-radius: 99px;
  background: #4a3aff;
  color: white;
  text-decoration: none;
  font-weight: 700;
  box-shadow: 0 14px 30px rgb(74 58 255 / 35%);
  transition: translate 0.2s;
}
.cta:hover {
  translate: 0 -3px;
}` } },
    { exercise: { task: { en: '**Step 3.** **The lunch box.** `.bento`: grid, 2 equal columns, `16px` apart, rows at least `170px` (`grid-auto-rows: minmax(170px, auto)`), padding `0 4vw 80px`, at most `1000px` wide, `margin: 0 auto`. Every `section`: padding `24px`, corners `28px`, `white`, `overflow: hidden`.', hi: '**Step 3.** **Tiffin.** `.bento`: grid, 2 barabar column, `16px` doori, row kam se kam `170px` (`grid-auto-rows: minmax(170px, auto)`), padding `0 4vw 80px`, zyada se zyada `1000px`, `margin: 0 auto`. Har `section`: padding `24px`, kone `28px`, `white`, `overflow: hidden`.' }, html: `<header class="head"><h1>Your money, on one quiet page</h1><p>Split the rent, find the leak, sleep better.</p><a class="cta" href="#get">Get the app</a></header>
<main class="bento"><section class="big"><h2>₹18,240 left</h2><p>until the first of the month</p><div class="line"></div></section><section class="mint"><h2>3 friends</h2><p>owe you a dinner</p></section><section class="photo"><img src="photos/telephone.jpg" alt="Old telephone"></section><section class="wide"><h2>Every Sunday a letter</h2><p>Five lines about your week, written so that you read them.</p></section></main>`, starter: `body {
  margin: 0;
  background: #f4f5f9;
  color: #12142b;
  font: 17px/1.5 system-ui;
}
.head {
  text-align: center;
  padding: 80px 6vw 50px;
}
.head h1 {
  margin: 0 auto;
  max-width: 14ch;
  font-size: clamp(40px, 8vw, 80px);
  line-height: 1.02;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.cta {
  display: inline-block;
  padding: 16px 30px;
  border-radius: 99px;
  background: #4a3aff;
  color: white;
  text-decoration: none;
  font-weight: 700;
  box-shadow: 0 14px 30px rgb(74 58 255 / 35%);
  transition: translate 0.2s;
}
.cta:hover {
  translate: 0 -3px;
}
/* Step 3: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #f4f5f9;\\n  color: #12142b;\\n  font: 17px/1.5 system-ui;\\n}\\n.head {\\n  text-align: center;\\n  padding: 80px 6vw 50px;\\n}\\n.head h1 {\\n  margin: 0 auto;\\n  max-width: 14ch;\\n  font-size: clamp(40px, 8vw, 80px);\\n  line-height: 1.02;\\n  font-weight: 800;\\n  letter-spacing: -0.03em;\\n}\\n.cta {\\n  display: inline-block;\\n  padding: 16px 30px;\\n  border-radius: 99px;\\n  background: #4a3aff;\\n  color: white;\\n  text-decoration: none;\\n  font-weight: 700;\\n  box-shadow: 0 14px 30px rgb(74 58 255 / 35%);\\n  transition: translate 0.2s;\\n}\\n.cta:hover {\\n  translate: 0 -3px;\\n}\\n.bento {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  gap: 16px;\\n  grid-auto-rows: minmax(170px, auto);\\n  padding: 0 4vw 80px;\\n  max-width: 1000px;\\n  margin: 0 auto;\\n}\\n.bento section {\\n  padding: 24px;\\n  border-radius: 28px;\\n  background: white;\\n  overflow: hidden;\\n}");', solution: `body {
  margin: 0;
  background: #f4f5f9;
  color: #12142b;
  font: 17px/1.5 system-ui;
}
.head {
  text-align: center;
  padding: 80px 6vw 50px;
}
.head h1 {
  margin: 0 auto;
  max-width: 14ch;
  font-size: clamp(40px, 8vw, 80px);
  line-height: 1.02;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.cta {
  display: inline-block;
  padding: 16px 30px;
  border-radius: 99px;
  background: #4a3aff;
  color: white;
  text-decoration: none;
  font-weight: 700;
  box-shadow: 0 14px 30px rgb(74 58 255 / 35%);
  transition: translate 0.2s;
}
.cta:hover {
  translate: 0 -3px;
}
.bento {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  grid-auto-rows: minmax(170px, auto);
  padding: 0 4vw 80px;
  max-width: 1000px;
  margin: 0 auto;
}
.bento section {
  padding: 24px;
  border-radius: 28px;
  background: white;
  overflow: hidden;
}` } },
    { exercise: { task: { en: '**Step 4.** **Sizes and colours.** `.big` and `.wide` take both columns (`grid-column: span 2`). `.big`: ground `#12142b`, `white`. `.mint`: ground `#c9f2df`. The photo box has no padding, its picture `100%` wide and high, `cover`, block. `h2`: no margin, `28px`, line height `1.1`.', hi: '**Step 4.** **Size aur rang.** `.big` aur `.wide` dono column lein (`grid-column: span 2`). `.big`: zameen `#12142b`, `white`. `.mint`: zameen `#c9f2df`. Photo box bina padding, picture `100%` chaudi aur oonchi, `cover`, block. `h2`: bina margin, `28px`, line height `1.1`.' }, html: `<header class="head"><h1>Your money, on one quiet page</h1><p>Split the rent, find the leak, sleep better.</p><a class="cta" href="#get">Get the app</a></header>
<main class="bento"><section class="big"><h2>₹18,240 left</h2><p>until the first of the month</p><div class="line"></div></section><section class="mint"><h2>3 friends</h2><p>owe you a dinner</p></section><section class="photo"><img src="photos/telephone.jpg" alt="Old telephone"></section><section class="wide"><h2>Every Sunday a letter</h2><p>Five lines about your week, written so that you read them.</p></section></main>`, starter: `body {
  margin: 0;
  background: #f4f5f9;
  color: #12142b;
  font: 17px/1.5 system-ui;
}
.head {
  text-align: center;
  padding: 80px 6vw 50px;
}
.head h1 {
  margin: 0 auto;
  max-width: 14ch;
  font-size: clamp(40px, 8vw, 80px);
  line-height: 1.02;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.cta {
  display: inline-block;
  padding: 16px 30px;
  border-radius: 99px;
  background: #4a3aff;
  color: white;
  text-decoration: none;
  font-weight: 700;
  box-shadow: 0 14px 30px rgb(74 58 255 / 35%);
  transition: translate 0.2s;
}
.cta:hover {
  translate: 0 -3px;
}
.bento {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  grid-auto-rows: minmax(170px, auto);
  padding: 0 4vw 80px;
  max-width: 1000px;
  margin: 0 auto;
}
.bento section {
  padding: 24px;
  border-radius: 28px;
  background: white;
  overflow: hidden;
}
/* Step 4: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #f4f5f9;\\n  color: #12142b;\\n  font: 17px/1.5 system-ui;\\n}\\n.head {\\n  text-align: center;\\n  padding: 80px 6vw 50px;\\n}\\n.head h1 {\\n  margin: 0 auto;\\n  max-width: 14ch;\\n  font-size: clamp(40px, 8vw, 80px);\\n  line-height: 1.02;\\n  font-weight: 800;\\n  letter-spacing: -0.03em;\\n}\\n.cta {\\n  display: inline-block;\\n  padding: 16px 30px;\\n  border-radius: 99px;\\n  background: #4a3aff;\\n  color: white;\\n  text-decoration: none;\\n  font-weight: 700;\\n  box-shadow: 0 14px 30px rgb(74 58 255 / 35%);\\n  transition: translate 0.2s;\\n}\\n.cta:hover {\\n  translate: 0 -3px;\\n}\\n.bento {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  gap: 16px;\\n  grid-auto-rows: minmax(170px, auto);\\n  padding: 0 4vw 80px;\\n  max-width: 1000px;\\n  margin: 0 auto;\\n}\\n.bento section {\\n  padding: 24px;\\n  border-radius: 28px;\\n  background: white;\\n  overflow: hidden;\\n}\\n.bento .big, .bento .wide {\\n  grid-column: span 2;\\n}\\n.bento .big {\\n  background: #12142b;\\n  color: white;\\n}\\n.bento .mint {\\n  background: #c9f2df;\\n}\\n.bento .photo {\\n  padding: 0;\\n}\\n.bento img {\\n  display: block;\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n}\\n.bento h2 {\\n  margin: 0;\\n  font-size: 28px;\\n  line-height: 1.1;\\n}");', solution: `body {
  margin: 0;
  background: #f4f5f9;
  color: #12142b;
  font: 17px/1.5 system-ui;
}
.head {
  text-align: center;
  padding: 80px 6vw 50px;
}
.head h1 {
  margin: 0 auto;
  max-width: 14ch;
  font-size: clamp(40px, 8vw, 80px);
  line-height: 1.02;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.cta {
  display: inline-block;
  padding: 16px 30px;
  border-radius: 99px;
  background: #4a3aff;
  color: white;
  text-decoration: none;
  font-weight: 700;
  box-shadow: 0 14px 30px rgb(74 58 255 / 35%);
  transition: translate 0.2s;
}
.cta:hover {
  translate: 0 -3px;
}
.bento {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  grid-auto-rows: minmax(170px, auto);
  padding: 0 4vw 80px;
  max-width: 1000px;
  margin: 0 auto;
}
.bento section {
  padding: 24px;
  border-radius: 28px;
  background: white;
  overflow: hidden;
}
.bento .big, .bento .wide {
  grid-column: span 2;
}
.bento .big {
  background: #12142b;
  color: white;
}
.bento .mint {
  background: #c9f2df;
}
.bento .photo {
  padding: 0;
}
.bento img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.bento h2 {
  margin: 0;
  font-size: 28px;
  line-height: 1.1;
}` } },
    { exercise: { task: { en: '**Step 5.** **Life and large screens.** `.line`: `12px` high, corners `6px`, ground `linear-gradient(90deg, #7c6bff 62%, #33365c 0)`. From `800px` four columns, `.big` is 2 wide and 2 high (`grid-row: span 2`).', hi: '**Step 5.** **Jaan aur badi screen.** `.line`: `12px` oonchi, kone `6px`, zameen `linear-gradient(90deg, #7c6bff 62%, #33365c 0)`. `800px` se chaar column, `.big` 2 chauda aur 2 ooncha (`grid-row: span 2`).' }, html: `<header class="head"><h1>Your money, on one quiet page</h1><p>Split the rent, find the leak, sleep better.</p><a class="cta" href="#get">Get the app</a></header>
<main class="bento"><section class="big"><h2>₹18,240 left</h2><p>until the first of the month</p><div class="line"></div></section><section class="mint"><h2>3 friends</h2><p>owe you a dinner</p></section><section class="photo"><img src="photos/telephone.jpg" alt="Old telephone"></section><section class="wide"><h2>Every Sunday a letter</h2><p>Five lines about your week, written so that you read them.</p></section></main>`, starter: `body {
  margin: 0;
  background: #f4f5f9;
  color: #12142b;
  font: 17px/1.5 system-ui;
}
.head {
  text-align: center;
  padding: 80px 6vw 50px;
}
.head h1 {
  margin: 0 auto;
  max-width: 14ch;
  font-size: clamp(40px, 8vw, 80px);
  line-height: 1.02;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.cta {
  display: inline-block;
  padding: 16px 30px;
  border-radius: 99px;
  background: #4a3aff;
  color: white;
  text-decoration: none;
  font-weight: 700;
  box-shadow: 0 14px 30px rgb(74 58 255 / 35%);
  transition: translate 0.2s;
}
.cta:hover {
  translate: 0 -3px;
}
.bento {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  grid-auto-rows: minmax(170px, auto);
  padding: 0 4vw 80px;
  max-width: 1000px;
  margin: 0 auto;
}
.bento section {
  padding: 24px;
  border-radius: 28px;
  background: white;
  overflow: hidden;
}
.bento .big, .bento .wide {
  grid-column: span 2;
}
.bento .big {
  background: #12142b;
  color: white;
}
.bento .mint {
  background: #c9f2df;
}
.bento .photo {
  padding: 0;
}
.bento img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.bento h2 {
  margin: 0;
  font-size: 28px;
  line-height: 1.1;
}
/* Step 5: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #f4f5f9;\\n  color: #12142b;\\n  font: 17px/1.5 system-ui;\\n}\\n.head {\\n  text-align: center;\\n  padding: 80px 6vw 50px;\\n}\\n.head h1 {\\n  margin: 0 auto;\\n  max-width: 14ch;\\n  font-size: clamp(40px, 8vw, 80px);\\n  line-height: 1.02;\\n  font-weight: 800;\\n  letter-spacing: -0.03em;\\n}\\n.cta {\\n  display: inline-block;\\n  padding: 16px 30px;\\n  border-radius: 99px;\\n  background: #4a3aff;\\n  color: white;\\n  text-decoration: none;\\n  font-weight: 700;\\n  box-shadow: 0 14px 30px rgb(74 58 255 / 35%);\\n  transition: translate 0.2s;\\n}\\n.cta:hover {\\n  translate: 0 -3px;\\n}\\n.bento {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  gap: 16px;\\n  grid-auto-rows: minmax(170px, auto);\\n  padding: 0 4vw 80px;\\n  max-width: 1000px;\\n  margin: 0 auto;\\n}\\n.bento section {\\n  padding: 24px;\\n  border-radius: 28px;\\n  background: white;\\n  overflow: hidden;\\n}\\n.bento .big, .bento .wide {\\n  grid-column: span 2;\\n}\\n.bento .big {\\n  background: #12142b;\\n  color: white;\\n}\\n.bento .mint {\\n  background: #c9f2df;\\n}\\n.bento .photo {\\n  padding: 0;\\n}\\n.bento img {\\n  display: block;\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n}\\n.bento h2 {\\n  margin: 0;\\n  font-size: 28px;\\n  line-height: 1.1;\\n}\\n.line {\\n  height: 12px;\\n  border-radius: 6px;\\n  background: linear-gradient(90deg, #7c6bff 62%, #33365c 0);\\n}\\n@media (min-width: 800px) {\\n  .bento {\\n    grid-template-columns: repeat(4, 1fr);\\n  }\\n  .bento .big {\\n    grid-row: span 2;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #f4f5f9;
  color: #12142b;
  font: 17px/1.5 system-ui;
}
.head {
  text-align: center;
  padding: 80px 6vw 50px;
}
.head h1 {
  margin: 0 auto;
  max-width: 14ch;
  font-size: clamp(40px, 8vw, 80px);
  line-height: 1.02;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.cta {
  display: inline-block;
  padding: 16px 30px;
  border-radius: 99px;
  background: #4a3aff;
  color: white;
  text-decoration: none;
  font-weight: 700;
  box-shadow: 0 14px 30px rgb(74 58 255 / 35%);
  transition: translate 0.2s;
}
.cta:hover {
  translate: 0 -3px;
}
.bento {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  grid-auto-rows: minmax(170px, auto);
  padding: 0 4vw 80px;
  max-width: 1000px;
  margin: 0 auto;
}
.bento section {
  padding: 24px;
  border-radius: 28px;
  background: white;
  overflow: hidden;
}
.bento .big, .bento .wide {
  grid-column: span 2;
}
.bento .big {
  background: #12142b;
  color: white;
}
.bento .mint {
  background: #c9f2df;
}
.bento .photo {
  padding: 0;
}
.bento img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.bento h2 {
  margin: 0;
  font-size: 28px;
  line-height: 1.1;
}
.line {
  height: 12px;
  border-radius: 6px;
  background: linear-gradient(90deg, #7c6bff 62%, #33365c 0);
}
@media (min-width: 800px) {
  .bento {
    grid-template-columns: repeat(4, 1fr);
  }
  .bento .big {
    grid-row: span 2;
  }
}` } },
  ],
};
