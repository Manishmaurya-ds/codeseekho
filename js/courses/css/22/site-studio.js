export default {
  id: 'site-studio',
  title: { en: 'A portfolio that moves with you', hi: 'Portfolio jo tumhare saath chale' },
  blocks: [
    { en: 'The last site of this chapter uses what is new: animation by scrolling, a name that grows into the page, a cursor-like light. Browsers without it show a calm page.', hi: 'Is chapter ki aakhri site naya sab use karti hai: scroll se animation, page mein badhta naam, roshni. Jo browser nahi jaante wo shaant page dikhate hain.' },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** **Large and calm.** `body`: no margin, ground `#ebe9e4`, letters `#191817`, font `18px/1.5 system-ui`. `.me`: `min-height: 90svh`, grid, everything at the bottom (`align-content: end`), padding `5vw`. `h1`: no margin, `clamp(70px, 22vw, 300px)`, line height `0.85`, `letter-spacing: -0.06em`, weight 500.', hi: '**Step 1.** **Bada aur shaant.** `body`: bina margin, zameen `#ebe9e4`, akshar `#191817`, font `18px/1.5 system-ui`. `.me`: `min-height: 90svh`, grid, sab neeche (`align-content: end`), padding `5vw`. `h1`: bina margin, `clamp(70px, 22vw, 300px)`, line height `0.85`, `letter-spacing: -0.06em`, motai 500.' }, html: '<header class="me"><h1>Zoya Ali</h1><p>I photograph kitchens, engines and people who are late.</p></header><main class="works"><figure><img src="photos/cookbook.jpg" alt="Open cookbook"><figcaption>Kitchens</figcaption></figure><figure><img src="photos/car.jpg" alt="Old car"><figcaption>Engines</figcaption></figure><figure><img src="photos/city.jpg" alt="Crossing from above"><figcaption>Late people</figcaption></figure></main><footer class="end"><a href="mailto:zoya@example.com">Write to me</a></footer>', starter: '/* Step 1: write here */', test: 'return sheet("body {\\n  margin: 0;\\n  background: #ebe9e4;\\n  color: #191817;\\n  font: 18px/1.5 system-ui;\\n}\\n.me {\\n  min-height: 90svh;\\n  display: grid;\\n  align-content: end;\\n  padding: 5vw;\\n}\\n.me h1 {\\n  margin: 0;\\n  font-size: clamp(70px, 22vw, 300px);\\n  line-height: 0.85;\\n  letter-spacing: -0.06em;\\n  font-weight: 500;\\n}");', solution: `body {
  margin: 0;
  background: #ebe9e4;
  color: #191817;
  font: 18px/1.5 system-ui;
}
.me {
  min-height: 90svh;
  display: grid;
  align-content: end;
  padding: 5vw;
}
.me h1 {
  margin: 0;
  font-size: clamp(70px, 22vw, 300px);
  line-height: 0.85;
  letter-spacing: -0.06em;
  font-weight: 500;
}` } },
    { exercise: { task: { en: '**Step 2.** **The works.** `.works`: grid, `12vh` apart, padding `5vw`. `figure`: no margin, `width: min(100%, 720px)`; every even one goes to the right (`justify-self: end`). Pictures: block, `100%`, `aspect-ratio: 3 / 2`, `cover`. `figcaption`: `padding-top: 10px`, `24px`.', hi: '**Step 2.** **Kaam.** `.works`: grid, `12vh` doori, padding `5vw`. `figure`: bina margin, `width: min(100%, 720px)`; har doosra right (`justify-self: end`). Pictures: block, `100%`, `aspect-ratio: 3 / 2`, `cover`. `figcaption`: `padding-top: 10px`, `24px`.' }, html: '<header class="me"><h1>Zoya Ali</h1><p>I photograph kitchens, engines and people who are late.</p></header><main class="works"><figure><img src="photos/cookbook.jpg" alt="Open cookbook"><figcaption>Kitchens</figcaption></figure><figure><img src="photos/car.jpg" alt="Old car"><figcaption>Engines</figcaption></figure><figure><img src="photos/city.jpg" alt="Crossing from above"><figcaption>Late people</figcaption></figure></main><footer class="end"><a href="mailto:zoya@example.com">Write to me</a></footer>', starter: `body {
  margin: 0;
  background: #ebe9e4;
  color: #191817;
  font: 18px/1.5 system-ui;
}
.me {
  min-height: 90svh;
  display: grid;
  align-content: end;
  padding: 5vw;
}
.me h1 {
  margin: 0;
  font-size: clamp(70px, 22vw, 300px);
  line-height: 0.85;
  letter-spacing: -0.06em;
  font-weight: 500;
}
/* Step 2: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #ebe9e4;\\n  color: #191817;\\n  font: 18px/1.5 system-ui;\\n}\\n.me {\\n  min-height: 90svh;\\n  display: grid;\\n  align-content: end;\\n  padding: 5vw;\\n}\\n.me h1 {\\n  margin: 0;\\n  font-size: clamp(70px, 22vw, 300px);\\n  line-height: 0.85;\\n  letter-spacing: -0.06em;\\n  font-weight: 500;\\n}\\n.works {\\n  display: grid;\\n  gap: 12vh;\\n  padding: 5vw;\\n}\\n.works figure {\\n  margin: 0;\\n  width: min(100%, 720px);\\n}\\n.works figure:nth-child(even) {\\n  justify-self: end;\\n}\\n.works img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 3 / 2;\\n  object-fit: cover;\\n}\\n.works figcaption {\\n  padding-top: 10px;\\n  font-size: 24px;\\n}");', solution: `body {
  margin: 0;
  background: #ebe9e4;
  color: #191817;
  font: 18px/1.5 system-ui;
}
.me {
  min-height: 90svh;
  display: grid;
  align-content: end;
  padding: 5vw;
}
.me h1 {
  margin: 0;
  font-size: clamp(70px, 22vw, 300px);
  line-height: 0.85;
  letter-spacing: -0.06em;
  font-weight: 500;
}
.works {
  display: grid;
  gap: 12vh;
  padding: 5vw;
}
.works figure {
  margin: 0;
  width: min(100%, 720px);
}
.works figure:nth-child(even) {
  justify-self: end;
}
.works img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
}
.works figcaption {
  padding-top: 10px;
  font-size: 24px;
}` } },
    { exercise: { task: { en: '**Step 3.** **Opening like a curtain.** Only for people who like movement (`prefers-reduced-motion: no-preference`): the pictures run the animation `open linear both` along their own way through the screen: `animation-timeline: view()`, `animation-range: entry 10% cover 40%`. `open` starts `from` `clip-path: inset(0 50%)`.', hi: '**Step 3.** **Parde jaisa khulna.** Sirf jinhe hilna pasand (`prefers-reduced-motion: no-preference`): pictures par animation `open linear both`, screen par apne raste ke saath: `animation-timeline: view()`, `animation-range: entry 10% cover 40%`. `open` `from` `clip-path: inset(0 50%)`.' }, html: '<header class="me"><h1>Zoya Ali</h1><p>I photograph kitchens, engines and people who are late.</p></header><main class="works"><figure><img src="photos/cookbook.jpg" alt="Open cookbook"><figcaption>Kitchens</figcaption></figure><figure><img src="photos/car.jpg" alt="Old car"><figcaption>Engines</figcaption></figure><figure><img src="photos/city.jpg" alt="Crossing from above"><figcaption>Late people</figcaption></figure></main><footer class="end"><a href="mailto:zoya@example.com">Write to me</a></footer>', starter: `body {
  margin: 0;
  background: #ebe9e4;
  color: #191817;
  font: 18px/1.5 system-ui;
}
.me {
  min-height: 90svh;
  display: grid;
  align-content: end;
  padding: 5vw;
}
.me h1 {
  margin: 0;
  font-size: clamp(70px, 22vw, 300px);
  line-height: 0.85;
  letter-spacing: -0.06em;
  font-weight: 500;
}
.works {
  display: grid;
  gap: 12vh;
  padding: 5vw;
}
.works figure {
  margin: 0;
  width: min(100%, 720px);
}
.works figure:nth-child(even) {
  justify-self: end;
}
.works img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
}
.works figcaption {
  padding-top: 10px;
  font-size: 24px;
}
/* Step 3: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #ebe9e4;\\n  color: #191817;\\n  font: 18px/1.5 system-ui;\\n}\\n.me {\\n  min-height: 90svh;\\n  display: grid;\\n  align-content: end;\\n  padding: 5vw;\\n}\\n.me h1 {\\n  margin: 0;\\n  font-size: clamp(70px, 22vw, 300px);\\n  line-height: 0.85;\\n  letter-spacing: -0.06em;\\n  font-weight: 500;\\n}\\n.works {\\n  display: grid;\\n  gap: 12vh;\\n  padding: 5vw;\\n}\\n.works figure {\\n  margin: 0;\\n  width: min(100%, 720px);\\n}\\n.works figure:nth-child(even) {\\n  justify-self: end;\\n}\\n.works img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 3 / 2;\\n  object-fit: cover;\\n}\\n.works figcaption {\\n  padding-top: 10px;\\n  font-size: 24px;\\n}\\n@media (prefers-reduced-motion: no-preference) {\\n  .works img {\\n    animation: open linear both;\\n    animation-timeline: view();\\n    animation-range: entry 10% cover 40%;\\n  }\\n}\\n@keyframes open {\\n  from {\\n    clip-path: inset(0 50%);\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #ebe9e4;
  color: #191817;
  font: 18px/1.5 system-ui;
}
.me {
  min-height: 90svh;
  display: grid;
  align-content: end;
  padding: 5vw;
}
.me h1 {
  margin: 0;
  font-size: clamp(70px, 22vw, 300px);
  line-height: 0.85;
  letter-spacing: -0.06em;
  font-weight: 500;
}
.works {
  display: grid;
  gap: 12vh;
  padding: 5vw;
}
.works figure {
  margin: 0;
  width: min(100%, 720px);
}
.works figure:nth-child(even) {
  justify-self: end;
}
.works img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
}
.works figcaption {
  padding-top: 10px;
  font-size: 24px;
}
@media (prefers-reduced-motion: no-preference) {
  .works img {
    animation: open linear both;
    animation-timeline: view();
    animation-range: entry 10% cover 40%;
  }
}
@keyframes open {
  from {
    clip-path: inset(0 50%);
  }
}` } },
    { exercise: { task: { en: '**Step 4.** **The end.** `.end`: padding `20vh 5vw`, ground `#191817`. Its link: `clamp(36px, 9vw, 110px)`, `#ebe9e4`, no line; below it a line that grows from the left on hover: `background: linear-gradient(currentcolor, currentcolor) 0 100% / 0 3px no-repeat`, on hover `background-size: 100% 3px`, `transition: background-size 0.4s`.', hi: '**Step 4.** **Ant.** `.end`: padding `20vh 5vw`, zameen `#191817`. Link: `clamp(36px, 9vw, 110px)`, `#ebe9e4`, bina line; neeche line hover par left se badhe: `background: linear-gradient(currentcolor, currentcolor) 0 100% / 0 3px no-repeat`, hover par `background-size: 100% 3px`, `transition: background-size 0.4s`.' }, html: '<header class="me"><h1>Zoya Ali</h1><p>I photograph kitchens, engines and people who are late.</p></header><main class="works"><figure><img src="photos/cookbook.jpg" alt="Open cookbook"><figcaption>Kitchens</figcaption></figure><figure><img src="photos/car.jpg" alt="Old car"><figcaption>Engines</figcaption></figure><figure><img src="photos/city.jpg" alt="Crossing from above"><figcaption>Late people</figcaption></figure></main><footer class="end"><a href="mailto:zoya@example.com">Write to me</a></footer>', starter: `body {
  margin: 0;
  background: #ebe9e4;
  color: #191817;
  font: 18px/1.5 system-ui;
}
.me {
  min-height: 90svh;
  display: grid;
  align-content: end;
  padding: 5vw;
}
.me h1 {
  margin: 0;
  font-size: clamp(70px, 22vw, 300px);
  line-height: 0.85;
  letter-spacing: -0.06em;
  font-weight: 500;
}
.works {
  display: grid;
  gap: 12vh;
  padding: 5vw;
}
.works figure {
  margin: 0;
  width: min(100%, 720px);
}
.works figure:nth-child(even) {
  justify-self: end;
}
.works img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
}
.works figcaption {
  padding-top: 10px;
  font-size: 24px;
}
@media (prefers-reduced-motion: no-preference) {
  .works img {
    animation: open linear both;
    animation-timeline: view();
    animation-range: entry 10% cover 40%;
  }
}
@keyframes open {
  from {
    clip-path: inset(0 50%);
  }
}
/* Step 4: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #ebe9e4;\\n  color: #191817;\\n  font: 18px/1.5 system-ui;\\n}\\n.me {\\n  min-height: 90svh;\\n  display: grid;\\n  align-content: end;\\n  padding: 5vw;\\n}\\n.me h1 {\\n  margin: 0;\\n  font-size: clamp(70px, 22vw, 300px);\\n  line-height: 0.85;\\n  letter-spacing: -0.06em;\\n  font-weight: 500;\\n}\\n.works {\\n  display: grid;\\n  gap: 12vh;\\n  padding: 5vw;\\n}\\n.works figure {\\n  margin: 0;\\n  width: min(100%, 720px);\\n}\\n.works figure:nth-child(even) {\\n  justify-self: end;\\n}\\n.works img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 3 / 2;\\n  object-fit: cover;\\n}\\n.works figcaption {\\n  padding-top: 10px;\\n  font-size: 24px;\\n}\\n@media (prefers-reduced-motion: no-preference) {\\n  .works img {\\n    animation: open linear both;\\n    animation-timeline: view();\\n    animation-range: entry 10% cover 40%;\\n  }\\n}\\n@keyframes open {\\n  from {\\n    clip-path: inset(0 50%);\\n  }\\n}\\n.end {\\n  padding: 20vh 5vw;\\n  background: #191817;\\n}\\n.end a {\\n  font-size: clamp(36px, 9vw, 110px);\\n  color: #ebe9e4;\\n  text-decoration: none;\\n  background: linear-gradient(currentcolor, currentcolor) 0 100% / 0 3px no-repeat;\\n  transition: background-size 0.4s;\\n}\\n.end a:hover {\\n  background-size: 100% 3px;\\n}");', solution: `body {
  margin: 0;
  background: #ebe9e4;
  color: #191817;
  font: 18px/1.5 system-ui;
}
.me {
  min-height: 90svh;
  display: grid;
  align-content: end;
  padding: 5vw;
}
.me h1 {
  margin: 0;
  font-size: clamp(70px, 22vw, 300px);
  line-height: 0.85;
  letter-spacing: -0.06em;
  font-weight: 500;
}
.works {
  display: grid;
  gap: 12vh;
  padding: 5vw;
}
.works figure {
  margin: 0;
  width: min(100%, 720px);
}
.works figure:nth-child(even) {
  justify-self: end;
}
.works img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
}
.works figcaption {
  padding-top: 10px;
  font-size: 24px;
}
@media (prefers-reduced-motion: no-preference) {
  .works img {
    animation: open linear both;
    animation-timeline: view();
    animation-range: entry 10% cover 40%;
  }
}
@keyframes open {
  from {
    clip-path: inset(0 50%);
  }
}
.end {
  padding: 20vh 5vw;
  background: #191817;
}
.end a {
  font-size: clamp(36px, 9vw, 110px);
  color: #ebe9e4;
  text-decoration: none;
  background: linear-gradient(currentcolor, currentcolor) 0 100% / 0 3px no-repeat;
  transition: background-size 0.4s;
}
.end a:hover {
  background-size: 100% 3px;
}` } },
  ],
};
