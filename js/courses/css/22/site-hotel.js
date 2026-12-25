export default {
  id: 'site-hotel',
  title: { en: 'A hotel by the sea', hi: 'Samundar kinare hotel' },
  blocks: [
    { en: 'The HTML is finished, as in a real team. Your job: the look. Each step says what the designer wants, with numbers. The code of the earlier steps is already there. First the finished page:', hi: 'HTML bana hua hai, asli team jaisa. Tumhara kaam: look. Har step designer ki ichchha batata hai, number ke saath. Pichhle steps ka code pehle se hai. Pehle bana hua page:' },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** **The base.** Two variables in `:root`: `--sea: #0b3c4d`, `--sand: #f6efe4`. `body`: no margin, ground sand, letters sea, font `17px/1.55 system-ui`. All pictures: block, width 100 %, `object-fit: cover`.', hi: '**Step 1.** **Buniyaad.** `:root` mein `--sea: #0b3c4d`, `--sand: #f6efe4`. `body`: bina margin, zameen sand, akshar sea, font `17px/1.55 system-ui`. Saari pictures: block, width 100 %, `object-fit: cover`.' }, html: `<header class="top"><b>Tidewater</b><nav><a href="#rooms">Rooms</a> <a href="#food">Kitchen</a> <a href="#way">Way</a></nav></header>
<section class="hero"><img src="photos/villa.jpg" alt="White villa with a pool"><h1>Eleven rooms, one long beach</h1></section>
<form class="book"><label>Come <input type="date" value="2027-01-14"></label><label>Leave <input type="date" value="2027-01-17"></label><button>See free rooms</button></form>
<section class="rooms" id="rooms"><article><img src="photos/room.jpg" alt="Room with a wide bed"><h3>Lotus</h3><p>Sea on two sides</p></article><article><img src="photos/workspace.jpg" alt="Desk at a window"><h3>Jasmine</h3><p>For writers and late sleepers</p></article><article><img src="photos/blueberry.jpg" alt="Breakfast with berries"><h3>Breakfast</h3><p>Until noon, no questions</p></article></section>
<footer class="foot">Tidewater, Fort Kochi. The last house before the lighthouse.</footer>`, starter: '/* Step 1: write here */', test: 'return sheet(":root {\\n  --sea: #0b3c4d;\\n  --sand: #f6efe4;\\n}\\nbody {\\n  margin: 0;\\n  background: var(--sand);\\n  color: var(--sea);\\n  font: 17px/1.55 system-ui;\\n}\\nimg {\\n  display: block;\\n  width: 100%;\\n  object-fit: cover;\\n}");', solution: `:root {
  --sea: #0b3c4d;
  --sand: #f6efe4;
}
body {
  margin: 0;
  background: var(--sand);
  color: var(--sea);
  font: 17px/1.55 system-ui;
}
img {
  display: block;
  width: 100%;
  object-fit: cover;
}` } },
    { exercise: { task: { en: '**Step 2.** **The head.** `.top`: flex, `space-between`, middle, padding `18px 6vw`. The name (`.top b`): `24px`, Georgia with `serif` behind it. Links: letters like the text (`inherit`), no line, `margin-left: 22px`.', hi: '**Step 2.** **Head.** `.top`: flex, `space-between`, beech, padding `18px 6vw`. Naam (`.top b`): `24px`, Georgia, peeche `serif`. Links: akshar text jaise (`inherit`), bina line, `margin-left: 22px`.' }, html: `<header class="top"><b>Tidewater</b><nav><a href="#rooms">Rooms</a> <a href="#food">Kitchen</a> <a href="#way">Way</a></nav></header>
<section class="hero"><img src="photos/villa.jpg" alt="White villa with a pool"><h1>Eleven rooms, one long beach</h1></section>
<form class="book"><label>Come <input type="date" value="2027-01-14"></label><label>Leave <input type="date" value="2027-01-17"></label><button>See free rooms</button></form>
<section class="rooms" id="rooms"><article><img src="photos/room.jpg" alt="Room with a wide bed"><h3>Lotus</h3><p>Sea on two sides</p></article><article><img src="photos/workspace.jpg" alt="Desk at a window"><h3>Jasmine</h3><p>For writers and late sleepers</p></article><article><img src="photos/blueberry.jpg" alt="Breakfast with berries"><h3>Breakfast</h3><p>Until noon, no questions</p></article></section>
<footer class="foot">Tidewater, Fort Kochi. The last house before the lighthouse.</footer>`, starter: `:root {
  --sea: #0b3c4d;
  --sand: #f6efe4;
}
body {
  margin: 0;
  background: var(--sand);
  color: var(--sea);
  font: 17px/1.55 system-ui;
}
img {
  display: block;
  width: 100%;
  object-fit: cover;
}
/* Step 2: write here */`, test: 'return sheet(":root {\\n  --sea: #0b3c4d;\\n  --sand: #f6efe4;\\n}\\nbody {\\n  margin: 0;\\n  background: var(--sand);\\n  color: var(--sea);\\n  font: 17px/1.55 system-ui;\\n}\\nimg {\\n  display: block;\\n  width: 100%;\\n  object-fit: cover;\\n}\\n.top {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 18px 6vw;\\n}\\n.top b {\\n  font-size: 24px;\\n  font-family: Georgia, serif;\\n}\\n.top a {\\n  color: inherit;\\n  text-decoration: none;\\n  margin-left: 22px;\\n}");', solution: `:root {
  --sea: #0b3c4d;
  --sand: #f6efe4;
}
body {
  margin: 0;
  background: var(--sand);
  color: var(--sea);
  font: 17px/1.55 system-ui;
}
img {
  display: block;
  width: 100%;
  object-fit: cover;
}
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 6vw;
}
.top b {
  font-size: 24px;
  font-family: Georgia, serif;
}
.top a {
  color: inherit;
  text-decoration: none;
  margin-left: 22px;
}` } },
    { exercise: { task: { en: '**Step 3.** **The big picture.** `.hero` is a grid with one cell for both: `img` and `h1` get `grid-area: 1 / 1`. The picture is `70svh` high. The title sits at the bottom (`align-self: end`), no margin, padding `6vw 6vw 64px`, `white`, `clamp(38px, 9vw, 88px)`, line height 1, Georgia, `max-width: 11ch`, shadow `0 2px 30px rgb(0 0 0 / 45%)`.', hi: '**Step 3.** **Badi tasveer.** `.hero` grid, dono ek cell mein: `img` aur `h1` par `grid-area: 1 / 1`. Tasveer `70svh` oonchi. Title neeche (`align-self: end`), bina margin, padding `6vw 6vw 64px`, `white`, `clamp(38px, 9vw, 88px)`, line height 1, Georgia, `max-width: 11ch`, shadow `0 2px 30px rgb(0 0 0 / 45%)`.' }, html: `<header class="top"><b>Tidewater</b><nav><a href="#rooms">Rooms</a> <a href="#food">Kitchen</a> <a href="#way">Way</a></nav></header>
<section class="hero"><img src="photos/villa.jpg" alt="White villa with a pool"><h1>Eleven rooms, one long beach</h1></section>
<form class="book"><label>Come <input type="date" value="2027-01-14"></label><label>Leave <input type="date" value="2027-01-17"></label><button>See free rooms</button></form>
<section class="rooms" id="rooms"><article><img src="photos/room.jpg" alt="Room with a wide bed"><h3>Lotus</h3><p>Sea on two sides</p></article><article><img src="photos/workspace.jpg" alt="Desk at a window"><h3>Jasmine</h3><p>For writers and late sleepers</p></article><article><img src="photos/blueberry.jpg" alt="Breakfast with berries"><h3>Breakfast</h3><p>Until noon, no questions</p></article></section>
<footer class="foot">Tidewater, Fort Kochi. The last house before the lighthouse.</footer>`, starter: `:root {
  --sea: #0b3c4d;
  --sand: #f6efe4;
}
body {
  margin: 0;
  background: var(--sand);
  color: var(--sea);
  font: 17px/1.55 system-ui;
}
img {
  display: block;
  width: 100%;
  object-fit: cover;
}
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 6vw;
}
.top b {
  font-size: 24px;
  font-family: Georgia, serif;
}
.top a {
  color: inherit;
  text-decoration: none;
  margin-left: 22px;
}
/* Step 3: write here */`, test: 'return sheet(":root {\\n  --sea: #0b3c4d;\\n  --sand: #f6efe4;\\n}\\nbody {\\n  margin: 0;\\n  background: var(--sand);\\n  color: var(--sea);\\n  font: 17px/1.55 system-ui;\\n}\\nimg {\\n  display: block;\\n  width: 100%;\\n  object-fit: cover;\\n}\\n.top {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 18px 6vw;\\n}\\n.top b {\\n  font-size: 24px;\\n  font-family: Georgia, serif;\\n}\\n.top a {\\n  color: inherit;\\n  text-decoration: none;\\n  margin-left: 22px;\\n}\\n.hero {\\n  display: grid;\\n}\\n.hero img, .hero h1 {\\n  grid-area: 1 / 1;\\n}\\n.hero img {\\n  height: 70svh;\\n}\\n.hero h1 {\\n  align-self: end;\\n  margin: 0;\\n  padding: 6vw 6vw 64px;\\n  color: white;\\n  font-size: clamp(38px, 9vw, 88px);\\n  line-height: 1;\\n  font-family: Georgia, serif;\\n  max-width: 11ch;\\n  text-shadow: 0 2px 30px rgb(0 0 0 / 45%);\\n}");', solution: `:root {
  --sea: #0b3c4d;
  --sand: #f6efe4;
}
body {
  margin: 0;
  background: var(--sand);
  color: var(--sea);
  font: 17px/1.55 system-ui;
}
img {
  display: block;
  width: 100%;
  object-fit: cover;
}
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 6vw;
}
.top b {
  font-size: 24px;
  font-family: Georgia, serif;
}
.top a {
  color: inherit;
  text-decoration: none;
  margin-left: 22px;
}
.hero {
  display: grid;
}
.hero img, .hero h1 {
  grid-area: 1 / 1;
}
.hero img {
  height: 70svh;
}
.hero h1 {
  align-self: end;
  margin: 0;
  padding: 6vw 6vw 64px;
  color: white;
  font-size: clamp(38px, 9vw, 88px);
  line-height: 1;
  font-family: Georgia, serif;
  max-width: 11ch;
  text-shadow: 0 2px 30px rgb(0 0 0 / 45%);
}` } },
    { exercise: { task: { en: '**Step 4.** **The booking bar** hangs over the edge of the picture. `.book`: flex, wraps, `gap: 14px`, `margin: -34px 6vw 0`, padding `20px`, `white`, corners `18px`, shadow `0 18px 50px rgb(11 60 77 / 22%)`, `position: relative`. Labels: `flex: 1 1 130px`, `14px`. Fields: font `inherit`, `width: 100%`, `border-box`.', hi: '**Step 4.** **Booking bar** tasveer ke kinare par latki. `.book`: flex, wrap, `gap: 14px`, `margin: -34px 6vw 0`, padding `20px`, `white`, kone `18px`, shadow `0 18px 50px rgb(11 60 77 / 22%)`, `position: relative`. Labels: `flex: 1 1 130px`, `14px`. Fields: font `inherit`, `width: 100%`, `border-box`.' }, html: `<header class="top"><b>Tidewater</b><nav><a href="#rooms">Rooms</a> <a href="#food">Kitchen</a> <a href="#way">Way</a></nav></header>
<section class="hero"><img src="photos/villa.jpg" alt="White villa with a pool"><h1>Eleven rooms, one long beach</h1></section>
<form class="book"><label>Come <input type="date" value="2027-01-14"></label><label>Leave <input type="date" value="2027-01-17"></label><button>See free rooms</button></form>
<section class="rooms" id="rooms"><article><img src="photos/room.jpg" alt="Room with a wide bed"><h3>Lotus</h3><p>Sea on two sides</p></article><article><img src="photos/workspace.jpg" alt="Desk at a window"><h3>Jasmine</h3><p>For writers and late sleepers</p></article><article><img src="photos/blueberry.jpg" alt="Breakfast with berries"><h3>Breakfast</h3><p>Until noon, no questions</p></article></section>
<footer class="foot">Tidewater, Fort Kochi. The last house before the lighthouse.</footer>`, starter: `:root {
  --sea: #0b3c4d;
  --sand: #f6efe4;
}
body {
  margin: 0;
  background: var(--sand);
  color: var(--sea);
  font: 17px/1.55 system-ui;
}
img {
  display: block;
  width: 100%;
  object-fit: cover;
}
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 6vw;
}
.top b {
  font-size: 24px;
  font-family: Georgia, serif;
}
.top a {
  color: inherit;
  text-decoration: none;
  margin-left: 22px;
}
.hero {
  display: grid;
}
.hero img, .hero h1 {
  grid-area: 1 / 1;
}
.hero img {
  height: 70svh;
}
.hero h1 {
  align-self: end;
  margin: 0;
  padding: 6vw 6vw 64px;
  color: white;
  font-size: clamp(38px, 9vw, 88px);
  line-height: 1;
  font-family: Georgia, serif;
  max-width: 11ch;
  text-shadow: 0 2px 30px rgb(0 0 0 / 45%);
}
/* Step 4: write here */`, test: 'return sheet(":root {\\n  --sea: #0b3c4d;\\n  --sand: #f6efe4;\\n}\\nbody {\\n  margin: 0;\\n  background: var(--sand);\\n  color: var(--sea);\\n  font: 17px/1.55 system-ui;\\n}\\nimg {\\n  display: block;\\n  width: 100%;\\n  object-fit: cover;\\n}\\n.top {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 18px 6vw;\\n}\\n.top b {\\n  font-size: 24px;\\n  font-family: Georgia, serif;\\n}\\n.top a {\\n  color: inherit;\\n  text-decoration: none;\\n  margin-left: 22px;\\n}\\n.hero {\\n  display: grid;\\n}\\n.hero img, .hero h1 {\\n  grid-area: 1 / 1;\\n}\\n.hero img {\\n  height: 70svh;\\n}\\n.hero h1 {\\n  align-self: end;\\n  margin: 0;\\n  padding: 6vw 6vw 64px;\\n  color: white;\\n  font-size: clamp(38px, 9vw, 88px);\\n  line-height: 1;\\n  font-family: Georgia, serif;\\n  max-width: 11ch;\\n  text-shadow: 0 2px 30px rgb(0 0 0 / 45%);\\n}\\n.book {\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 14px;\\n  margin: -34px 6vw 0;\\n  padding: 20px;\\n  background: white;\\n  border-radius: 18px;\\n  box-shadow: 0 18px 50px rgb(11 60 77 / 22%);\\n  position: relative;\\n}\\n.book label {\\n  flex: 1 1 130px;\\n  font-size: 14px;\\n}\\n.book input {\\n  font: inherit;\\n  width: 100%;\\n  box-sizing: border-box;\\n}");', solution: `:root {
  --sea: #0b3c4d;
  --sand: #f6efe4;
}
body {
  margin: 0;
  background: var(--sand);
  color: var(--sea);
  font: 17px/1.55 system-ui;
}
img {
  display: block;
  width: 100%;
  object-fit: cover;
}
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 6vw;
}
.top b {
  font-size: 24px;
  font-family: Georgia, serif;
}
.top a {
  color: inherit;
  text-decoration: none;
  margin-left: 22px;
}
.hero {
  display: grid;
}
.hero img, .hero h1 {
  grid-area: 1 / 1;
}
.hero img {
  height: 70svh;
}
.hero h1 {
  align-self: end;
  margin: 0;
  padding: 6vw 6vw 64px;
  color: white;
  font-size: clamp(38px, 9vw, 88px);
  line-height: 1;
  font-family: Georgia, serif;
  max-width: 11ch;
  text-shadow: 0 2px 30px rgb(0 0 0 / 45%);
}
.book {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin: -34px 6vw 0;
  padding: 20px;
  background: white;
  border-radius: 18px;
  box-shadow: 0 18px 50px rgb(11 60 77 / 22%);
  position: relative;
}
.book label {
  flex: 1 1 130px;
  font-size: 14px;
}
.book input {
  font: inherit;
  width: 100%;
  box-sizing: border-box;
}` } },
    { exercise: { task: { en: '**Step 5.** **The button** `.book button`: `flex: 1 1 160px`, padding `14px`, no border, corners `12px`, ground sea, `white`, weight 700, font size `16px`. On hover `#c4703a`; the change takes `0.25s` (`background-color`).', hi: '**Step 5.** **Button** `.book button`: `flex: 1 1 160px`, padding `14px`, bina border, kone `12px`, zameen sea, `white`, motai 700, `16px`. Hover par `#c4703a`; badlav `0.25s` (`background-color`).' }, html: `<header class="top"><b>Tidewater</b><nav><a href="#rooms">Rooms</a> <a href="#food">Kitchen</a> <a href="#way">Way</a></nav></header>
<section class="hero"><img src="photos/villa.jpg" alt="White villa with a pool"><h1>Eleven rooms, one long beach</h1></section>
<form class="book"><label>Come <input type="date" value="2027-01-14"></label><label>Leave <input type="date" value="2027-01-17"></label><button>See free rooms</button></form>
<section class="rooms" id="rooms"><article><img src="photos/room.jpg" alt="Room with a wide bed"><h3>Lotus</h3><p>Sea on two sides</p></article><article><img src="photos/workspace.jpg" alt="Desk at a window"><h3>Jasmine</h3><p>For writers and late sleepers</p></article><article><img src="photos/blueberry.jpg" alt="Breakfast with berries"><h3>Breakfast</h3><p>Until noon, no questions</p></article></section>
<footer class="foot">Tidewater, Fort Kochi. The last house before the lighthouse.</footer>`, starter: `:root {
  --sea: #0b3c4d;
  --sand: #f6efe4;
}
body {
  margin: 0;
  background: var(--sand);
  color: var(--sea);
  font: 17px/1.55 system-ui;
}
img {
  display: block;
  width: 100%;
  object-fit: cover;
}
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 6vw;
}
.top b {
  font-size: 24px;
  font-family: Georgia, serif;
}
.top a {
  color: inherit;
  text-decoration: none;
  margin-left: 22px;
}
.hero {
  display: grid;
}
.hero img, .hero h1 {
  grid-area: 1 / 1;
}
.hero img {
  height: 70svh;
}
.hero h1 {
  align-self: end;
  margin: 0;
  padding: 6vw 6vw 64px;
  color: white;
  font-size: clamp(38px, 9vw, 88px);
  line-height: 1;
  font-family: Georgia, serif;
  max-width: 11ch;
  text-shadow: 0 2px 30px rgb(0 0 0 / 45%);
}
.book {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin: -34px 6vw 0;
  padding: 20px;
  background: white;
  border-radius: 18px;
  box-shadow: 0 18px 50px rgb(11 60 77 / 22%);
  position: relative;
}
.book label {
  flex: 1 1 130px;
  font-size: 14px;
}
.book input {
  font: inherit;
  width: 100%;
  box-sizing: border-box;
}
/* Step 5: write here */`, test: 'return sheet(":root {\\n  --sea: #0b3c4d;\\n  --sand: #f6efe4;\\n}\\nbody {\\n  margin: 0;\\n  background: var(--sand);\\n  color: var(--sea);\\n  font: 17px/1.55 system-ui;\\n}\\nimg {\\n  display: block;\\n  width: 100%;\\n  object-fit: cover;\\n}\\n.top {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 18px 6vw;\\n}\\n.top b {\\n  font-size: 24px;\\n  font-family: Georgia, serif;\\n}\\n.top a {\\n  color: inherit;\\n  text-decoration: none;\\n  margin-left: 22px;\\n}\\n.hero {\\n  display: grid;\\n}\\n.hero img, .hero h1 {\\n  grid-area: 1 / 1;\\n}\\n.hero img {\\n  height: 70svh;\\n}\\n.hero h1 {\\n  align-self: end;\\n  margin: 0;\\n  padding: 6vw 6vw 64px;\\n  color: white;\\n  font-size: clamp(38px, 9vw, 88px);\\n  line-height: 1;\\n  font-family: Georgia, serif;\\n  max-width: 11ch;\\n  text-shadow: 0 2px 30px rgb(0 0 0 / 45%);\\n}\\n.book {\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 14px;\\n  margin: -34px 6vw 0;\\n  padding: 20px;\\n  background: white;\\n  border-radius: 18px;\\n  box-shadow: 0 18px 50px rgb(11 60 77 / 22%);\\n  position: relative;\\n}\\n.book label {\\n  flex: 1 1 130px;\\n  font-size: 14px;\\n}\\n.book input {\\n  font: inherit;\\n  width: 100%;\\n  box-sizing: border-box;\\n}\\n.book button {\\n  flex: 1 1 160px;\\n  padding: 14px;\\n  border: 0;\\n  border-radius: 12px;\\n  background: var(--sea);\\n  color: white;\\n  font-weight: 700;\\n  font-size: 16px;\\n  transition: background-color 0.25s;\\n}\\n.book button:hover {\\n  background: #c4703a;\\n}");', solution: `:root {
  --sea: #0b3c4d;
  --sand: #f6efe4;
}
body {
  margin: 0;
  background: var(--sand);
  color: var(--sea);
  font: 17px/1.55 system-ui;
}
img {
  display: block;
  width: 100%;
  object-fit: cover;
}
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 6vw;
}
.top b {
  font-size: 24px;
  font-family: Georgia, serif;
}
.top a {
  color: inherit;
  text-decoration: none;
  margin-left: 22px;
}
.hero {
  display: grid;
}
.hero img, .hero h1 {
  grid-area: 1 / 1;
}
.hero img {
  height: 70svh;
}
.hero h1 {
  align-self: end;
  margin: 0;
  padding: 6vw 6vw 64px;
  color: white;
  font-size: clamp(38px, 9vw, 88px);
  line-height: 1;
  font-family: Georgia, serif;
  max-width: 11ch;
  text-shadow: 0 2px 30px rgb(0 0 0 / 45%);
}
.book {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin: -34px 6vw 0;
  padding: 20px;
  background: white;
  border-radius: 18px;
  box-shadow: 0 18px 50px rgb(11 60 77 / 22%);
  position: relative;
}
.book label {
  flex: 1 1 130px;
  font-size: 14px;
}
.book input {
  font: inherit;
  width: 100%;
  box-sizing: border-box;
}
.book button {
  flex: 1 1 160px;
  padding: 14px;
  border: 0;
  border-radius: 12px;
  background: var(--sea);
  color: white;
  font-weight: 700;
  font-size: 16px;
  transition: background-color 0.25s;
}
.book button:hover {
  background: #c4703a;
}` } },
    { exercise: { task: { en: '**Step 6.** **Rooms and foot.** `.rooms`: grid, as many columns as fit, at least `240px` (`repeat(auto-fit, minmax(240px, 1fr))`), `28px` apart, padding `70px 6vw`. Its pictures `260px` high, corners `18px`. `h3`: margin `14px 0 0`, `24px`, Georgia. `p` without margin. `.foot`: ground sea, letters sand, padding `50px 6vw`.', hi: '**Step 6.** **Rooms aur foot.** `.rooms`: grid, jitne column aayen, kam se kam `240px` (`repeat(auto-fit, minmax(240px, 1fr))`), `28px` doori, padding `70px 6vw`. Pictures `260px` oonchi, kone `18px`. `h3`: margin `14px 0 0`, `24px`, Georgia. `p` bina margin. `.foot`: zameen sea, akshar sand, padding `50px 6vw`.' }, html: `<header class="top"><b>Tidewater</b><nav><a href="#rooms">Rooms</a> <a href="#food">Kitchen</a> <a href="#way">Way</a></nav></header>
<section class="hero"><img src="photos/villa.jpg" alt="White villa with a pool"><h1>Eleven rooms, one long beach</h1></section>
<form class="book"><label>Come <input type="date" value="2027-01-14"></label><label>Leave <input type="date" value="2027-01-17"></label><button>See free rooms</button></form>
<section class="rooms" id="rooms"><article><img src="photos/room.jpg" alt="Room with a wide bed"><h3>Lotus</h3><p>Sea on two sides</p></article><article><img src="photos/workspace.jpg" alt="Desk at a window"><h3>Jasmine</h3><p>For writers and late sleepers</p></article><article><img src="photos/blueberry.jpg" alt="Breakfast with berries"><h3>Breakfast</h3><p>Until noon, no questions</p></article></section>
<footer class="foot">Tidewater, Fort Kochi. The last house before the lighthouse.</footer>`, starter: `:root {
  --sea: #0b3c4d;
  --sand: #f6efe4;
}
body {
  margin: 0;
  background: var(--sand);
  color: var(--sea);
  font: 17px/1.55 system-ui;
}
img {
  display: block;
  width: 100%;
  object-fit: cover;
}
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 6vw;
}
.top b {
  font-size: 24px;
  font-family: Georgia, serif;
}
.top a {
  color: inherit;
  text-decoration: none;
  margin-left: 22px;
}
.hero {
  display: grid;
}
.hero img, .hero h1 {
  grid-area: 1 / 1;
}
.hero img {
  height: 70svh;
}
.hero h1 {
  align-self: end;
  margin: 0;
  padding: 6vw 6vw 64px;
  color: white;
  font-size: clamp(38px, 9vw, 88px);
  line-height: 1;
  font-family: Georgia, serif;
  max-width: 11ch;
  text-shadow: 0 2px 30px rgb(0 0 0 / 45%);
}
.book {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin: -34px 6vw 0;
  padding: 20px;
  background: white;
  border-radius: 18px;
  box-shadow: 0 18px 50px rgb(11 60 77 / 22%);
  position: relative;
}
.book label {
  flex: 1 1 130px;
  font-size: 14px;
}
.book input {
  font: inherit;
  width: 100%;
  box-sizing: border-box;
}
.book button {
  flex: 1 1 160px;
  padding: 14px;
  border: 0;
  border-radius: 12px;
  background: var(--sea);
  color: white;
  font-weight: 700;
  font-size: 16px;
  transition: background-color 0.25s;
}
.book button:hover {
  background: #c4703a;
}
/* Step 6: write here */`, test: 'return sheet(":root {\\n  --sea: #0b3c4d;\\n  --sand: #f6efe4;\\n}\\nbody {\\n  margin: 0;\\n  background: var(--sand);\\n  color: var(--sea);\\n  font: 17px/1.55 system-ui;\\n}\\nimg {\\n  display: block;\\n  width: 100%;\\n  object-fit: cover;\\n}\\n.top {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 18px 6vw;\\n}\\n.top b {\\n  font-size: 24px;\\n  font-family: Georgia, serif;\\n}\\n.top a {\\n  color: inherit;\\n  text-decoration: none;\\n  margin-left: 22px;\\n}\\n.hero {\\n  display: grid;\\n}\\n.hero img, .hero h1 {\\n  grid-area: 1 / 1;\\n}\\n.hero img {\\n  height: 70svh;\\n}\\n.hero h1 {\\n  align-self: end;\\n  margin: 0;\\n  padding: 6vw 6vw 64px;\\n  color: white;\\n  font-size: clamp(38px, 9vw, 88px);\\n  line-height: 1;\\n  font-family: Georgia, serif;\\n  max-width: 11ch;\\n  text-shadow: 0 2px 30px rgb(0 0 0 / 45%);\\n}\\n.book {\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 14px;\\n  margin: -34px 6vw 0;\\n  padding: 20px;\\n  background: white;\\n  border-radius: 18px;\\n  box-shadow: 0 18px 50px rgb(11 60 77 / 22%);\\n  position: relative;\\n}\\n.book label {\\n  flex: 1 1 130px;\\n  font-size: 14px;\\n}\\n.book input {\\n  font: inherit;\\n  width: 100%;\\n  box-sizing: border-box;\\n}\\n.book button {\\n  flex: 1 1 160px;\\n  padding: 14px;\\n  border: 0;\\n  border-radius: 12px;\\n  background: var(--sea);\\n  color: white;\\n  font-weight: 700;\\n  font-size: 16px;\\n  transition: background-color 0.25s;\\n}\\n.book button:hover {\\n  background: #c4703a;\\n}\\n.rooms {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\\n  gap: 28px;\\n  padding: 70px 6vw;\\n}\\n.rooms img {\\n  height: 260px;\\n  border-radius: 18px;\\n}\\n.rooms h3 {\\n  margin: 14px 0 0;\\n  font-size: 24px;\\n  font-family: Georgia, serif;\\n}\\n.rooms p {\\n  margin: 0;\\n}\\n.foot {\\n  background: var(--sea);\\n  color: var(--sand);\\n  padding: 50px 6vw;\\n}");', solution: `:root {
  --sea: #0b3c4d;
  --sand: #f6efe4;
}
body {
  margin: 0;
  background: var(--sand);
  color: var(--sea);
  font: 17px/1.55 system-ui;
}
img {
  display: block;
  width: 100%;
  object-fit: cover;
}
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 6vw;
}
.top b {
  font-size: 24px;
  font-family: Georgia, serif;
}
.top a {
  color: inherit;
  text-decoration: none;
  margin-left: 22px;
}
.hero {
  display: grid;
}
.hero img, .hero h1 {
  grid-area: 1 / 1;
}
.hero img {
  height: 70svh;
}
.hero h1 {
  align-self: end;
  margin: 0;
  padding: 6vw 6vw 64px;
  color: white;
  font-size: clamp(38px, 9vw, 88px);
  line-height: 1;
  font-family: Georgia, serif;
  max-width: 11ch;
  text-shadow: 0 2px 30px rgb(0 0 0 / 45%);
}
.book {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin: -34px 6vw 0;
  padding: 20px;
  background: white;
  border-radius: 18px;
  box-shadow: 0 18px 50px rgb(11 60 77 / 22%);
  position: relative;
}
.book label {
  flex: 1 1 130px;
  font-size: 14px;
}
.book input {
  font: inherit;
  width: 100%;
  box-sizing: border-box;
}
.book button {
  flex: 1 1 160px;
  padding: 14px;
  border: 0;
  border-radius: 12px;
  background: var(--sea);
  color: white;
  font-weight: 700;
  font-size: 16px;
  transition: background-color 0.25s;
}
.book button:hover {
  background: #c4703a;
}
.rooms {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 28px;
  padding: 70px 6vw;
}
.rooms img {
  height: 260px;
  border-radius: 18px;
}
.rooms h3 {
  margin: 14px 0 0;
  font-size: 24px;
  font-family: Georgia, serif;
}
.rooms p {
  margin: 0;
}
.foot {
  background: var(--sea);
  color: var(--sand);
  padding: 50px 6vw;
}` } },
  ],
};
