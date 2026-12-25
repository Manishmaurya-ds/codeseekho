export default {
  id: 'site-festival',
  title: { en: 'A festival, loud on purpose', hi: 'Festival, jaan-boojh kar shor' },
  blocks: [
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** **The poster.** `body`: no margin, ground `#ffd400`, letters `#111111`, font `18px/1.4 system-ui`, nothing sticks out sideways (`overflow-x: clip`). `.poster`: grid. `h1`: no margin, padding `20px`, `clamp(60px, 19vw, 230px)`, line height `0.82`, weight 900, `letter-spacing: -0.05em`. Its `span`: block; the second one `margin-left: 0.6em`.', hi: '**Step 1.** **Poster.** `body`: bina margin, zameen `#ffd400`, akshar `#111111`, font `18px/1.4 system-ui`, side mein kuch bahar nahi (`overflow-x: clip`). `.poster`: grid. `h1`: bina margin, padding `20px`, `clamp(60px, 19vw, 230px)`, line height `0.82`, motai 900, `letter-spacing: -0.05em`. `span`: block; doosra `margin-left: 0.6em`.' }, html: `<section class="poster"><h1><span>Monsoon</span><span>Loud</span><span>2027</span></h1><img src="photos/headphones.jpg" alt="Black headphones"></section>
<div class="tape"><p>Rain plays drums · Bring boots · Rain plays drums · Bring boots · </p><p aria-hidden="true">Rain plays drums · Bring boots · Rain plays drums · Bring boots · </p></div>
<ol class="acts"><li><time>18:00</time>Tin Roof Trio</li><li><time>19:30</time>Farida and the Lifts</li><li><time>21:00</time>DJ Umbrella</li></ol>`, starter: '/* Step 1: write here */', test: 'return sheet("body {\\n  margin: 0;\\n  background: #ffd400;\\n  color: #111111;\\n  font: 18px/1.4 system-ui;\\n  overflow-x: clip;\\n}\\n.poster {\\n  display: grid;\\n}\\n.poster h1 {\\n  margin: 0;\\n  padding: 20px;\\n  font-size: clamp(60px, 19vw, 230px);\\n  line-height: 0.82;\\n  font-weight: 900;\\n  letter-spacing: -0.05em;\\n}\\n.poster span {\\n  display: block;\\n}\\n.poster span:nth-child(2) {\\n  margin-left: 0.6em;\\n}");', solution: `body {
  margin: 0;
  background: #ffd400;
  color: #111111;
  font: 18px/1.4 system-ui;
  overflow-x: clip;
}
.poster {
  display: grid;
}
.poster h1 {
  margin: 0;
  padding: 20px;
  font-size: clamp(60px, 19vw, 230px);
  line-height: 0.82;
  font-weight: 900;
  letter-spacing: -0.05em;
}
.poster span {
  display: block;
}
.poster span:nth-child(2) {
  margin-left: 0.6em;
}` } },
    { exercise: { task: { en: '**Step 2.** **The photo** mixes with the yellow: `width: 100%`, `height: 340px`, `cover`, block, `mix-blend-mode: multiply`, black and white (`grayscale(1)`) with `contrast(1.3)`.', hi: '**Step 2.** **Photo** peele mein ghule: `width: 100%`, `height: 340px`, `cover`, block, `mix-blend-mode: multiply`, black and white (`grayscale(1)`), `contrast(1.3)`.' }, html: `<section class="poster"><h1><span>Monsoon</span><span>Loud</span><span>2027</span></h1><img src="photos/headphones.jpg" alt="Black headphones"></section>
<div class="tape"><p>Rain plays drums · Bring boots · Rain plays drums · Bring boots · </p><p aria-hidden="true">Rain plays drums · Bring boots · Rain plays drums · Bring boots · </p></div>
<ol class="acts"><li><time>18:00</time>Tin Roof Trio</li><li><time>19:30</time>Farida and the Lifts</li><li><time>21:00</time>DJ Umbrella</li></ol>`, starter: `body {
  margin: 0;
  background: #ffd400;
  color: #111111;
  font: 18px/1.4 system-ui;
  overflow-x: clip;
}
.poster {
  display: grid;
}
.poster h1 {
  margin: 0;
  padding: 20px;
  font-size: clamp(60px, 19vw, 230px);
  line-height: 0.82;
  font-weight: 900;
  letter-spacing: -0.05em;
}
.poster span {
  display: block;
}
.poster span:nth-child(2) {
  margin-left: 0.6em;
}
/* Step 2: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #ffd400;\\n  color: #111111;\\n  font: 18px/1.4 system-ui;\\n  overflow-x: clip;\\n}\\n.poster {\\n  display: grid;\\n}\\n.poster h1 {\\n  margin: 0;\\n  padding: 20px;\\n  font-size: clamp(60px, 19vw, 230px);\\n  line-height: 0.82;\\n  font-weight: 900;\\n  letter-spacing: -0.05em;\\n}\\n.poster span {\\n  display: block;\\n}\\n.poster span:nth-child(2) {\\n  margin-left: 0.6em;\\n}\\n.poster img {\\n  width: 100%;\\n  height: 340px;\\n  object-fit: cover;\\n  display: block;\\n  mix-blend-mode: multiply;\\n  filter: grayscale(1) contrast(1.3);\\n}");', solution: `body {
  margin: 0;
  background: #ffd400;
  color: #111111;
  font: 18px/1.4 system-ui;
  overflow-x: clip;
}
.poster {
  display: grid;
}
.poster h1 {
  margin: 0;
  padding: 20px;
  font-size: clamp(60px, 19vw, 230px);
  line-height: 0.82;
  font-weight: 900;
  letter-spacing: -0.05em;
}
.poster span {
  display: block;
}
.poster span:nth-child(2) {
  margin-left: 0.6em;
}
.poster img {
  width: 100%;
  height: 340px;
  object-fit: cover;
  display: block;
  mix-blend-mode: multiply;
  filter: grayscale(1) contrast(1.3);
}` } },
    { exercise: { task: { en: '**Step 3.** **The tape.** `.tape`: flex, ground `#111111`, letters `#ffd400`, weight 800, `24px`, turned by `-2deg`, `margin: 0 -10px`, what is too long is cut off (`overflow: clip`). Its `p`: no margin, padding `12px 0`, never breaks (`nowrap`), does not shrink (`flex: none`), animation `run 18s linear infinite` to `translate: -100%`. Who does not like movement: no animation.', hi: '**Step 3.** **Tape.** `.tape`: flex, zameen `#111111`, akshar `#ffd400`, motai 800, `24px`, `-2deg` ghoomi, `margin: 0 -10px`, jo lamba ho wo kata (`overflow: clip`). `p`: bina margin, padding `12px 0`, line na toote (`nowrap`), na sikude (`flex: none`), animation `run 18s linear infinite`, `translate: -100%` tak. Jise hilna pasand nahi: animation nahi.' }, html: `<section class="poster"><h1><span>Monsoon</span><span>Loud</span><span>2027</span></h1><img src="photos/headphones.jpg" alt="Black headphones"></section>
<div class="tape"><p>Rain plays drums · Bring boots · Rain plays drums · Bring boots · </p><p aria-hidden="true">Rain plays drums · Bring boots · Rain plays drums · Bring boots · </p></div>
<ol class="acts"><li><time>18:00</time>Tin Roof Trio</li><li><time>19:30</time>Farida and the Lifts</li><li><time>21:00</time>DJ Umbrella</li></ol>`, starter: `body {
  margin: 0;
  background: #ffd400;
  color: #111111;
  font: 18px/1.4 system-ui;
  overflow-x: clip;
}
.poster {
  display: grid;
}
.poster h1 {
  margin: 0;
  padding: 20px;
  font-size: clamp(60px, 19vw, 230px);
  line-height: 0.82;
  font-weight: 900;
  letter-spacing: -0.05em;
}
.poster span {
  display: block;
}
.poster span:nth-child(2) {
  margin-left: 0.6em;
}
.poster img {
  width: 100%;
  height: 340px;
  object-fit: cover;
  display: block;
  mix-blend-mode: multiply;
  filter: grayscale(1) contrast(1.3);
}
/* Step 3: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #ffd400;\\n  color: #111111;\\n  font: 18px/1.4 system-ui;\\n  overflow-x: clip;\\n}\\n.poster {\\n  display: grid;\\n}\\n.poster h1 {\\n  margin: 0;\\n  padding: 20px;\\n  font-size: clamp(60px, 19vw, 230px);\\n  line-height: 0.82;\\n  font-weight: 900;\\n  letter-spacing: -0.05em;\\n}\\n.poster span {\\n  display: block;\\n}\\n.poster span:nth-child(2) {\\n  margin-left: 0.6em;\\n}\\n.poster img {\\n  width: 100%;\\n  height: 340px;\\n  object-fit: cover;\\n  display: block;\\n  mix-blend-mode: multiply;\\n  filter: grayscale(1) contrast(1.3);\\n}\\n.tape {\\n  display: flex;\\n  background: #111111;\\n  color: #ffd400;\\n  font-weight: 800;\\n  font-size: 24px;\\n  rotate: -2deg;\\n  margin: 0 -10px;\\n  overflow: clip;\\n}\\n.tape p {\\n  margin: 0;\\n  padding: 12px 0;\\n  white-space: nowrap;\\n  flex: none;\\n  animation: run 18s linear infinite;\\n}\\n@keyframes run {\\n  to {\\n    translate: -100%;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .tape p {\\n    animation: none;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #ffd400;
  color: #111111;
  font: 18px/1.4 system-ui;
  overflow-x: clip;
}
.poster {
  display: grid;
}
.poster h1 {
  margin: 0;
  padding: 20px;
  font-size: clamp(60px, 19vw, 230px);
  line-height: 0.82;
  font-weight: 900;
  letter-spacing: -0.05em;
}
.poster span {
  display: block;
}
.poster span:nth-child(2) {
  margin-left: 0.6em;
}
.poster img {
  width: 100%;
  height: 340px;
  object-fit: cover;
  display: block;
  mix-blend-mode: multiply;
  filter: grayscale(1) contrast(1.3);
}
.tape {
  display: flex;
  background: #111111;
  color: #ffd400;
  font-weight: 800;
  font-size: 24px;
  rotate: -2deg;
  margin: 0 -10px;
  overflow: clip;
}
.tape p {
  margin: 0;
  padding: 12px 0;
  white-space: nowrap;
  flex: none;
  animation: run 18s linear infinite;
}
@keyframes run {
  to {
    translate: -100%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .tape p {
    animation: none;
  }
}` } },
    { exercise: { task: { en: '**Step 4.** **The acts.** `.acts`: no points, padding `50px 20px`, no margin. `li`: flex, `20px` apart, on one baseline, line below `3px solid #111111`, padding `14px 0`, `clamp(24px, 6vw, 54px)`, weight 800. `time`: `16px`, `width: 60px`. On hover the line `li` turns `#111111` with `#ffd400` letters and `padding-left: 16px`.', hi: '**Step 4.** **Kalakaar.** `.acts`: bina point, padding `50px 20px`, bina margin. `li`: flex, `20px` doori, ek baseline par, neeche line `3px solid #111111`, padding `14px 0`, `clamp(24px, 6vw, 54px)`, motai 800. `time`: `16px`, `width: 60px`. Hover par `li` `#111111`, akshar `#ffd400`, `padding-left: 16px`.' }, html: `<section class="poster"><h1><span>Monsoon</span><span>Loud</span><span>2027</span></h1><img src="photos/headphones.jpg" alt="Black headphones"></section>
<div class="tape"><p>Rain plays drums · Bring boots · Rain plays drums · Bring boots · </p><p aria-hidden="true">Rain plays drums · Bring boots · Rain plays drums · Bring boots · </p></div>
<ol class="acts"><li><time>18:00</time>Tin Roof Trio</li><li><time>19:30</time>Farida and the Lifts</li><li><time>21:00</time>DJ Umbrella</li></ol>`, starter: `body {
  margin: 0;
  background: #ffd400;
  color: #111111;
  font: 18px/1.4 system-ui;
  overflow-x: clip;
}
.poster {
  display: grid;
}
.poster h1 {
  margin: 0;
  padding: 20px;
  font-size: clamp(60px, 19vw, 230px);
  line-height: 0.82;
  font-weight: 900;
  letter-spacing: -0.05em;
}
.poster span {
  display: block;
}
.poster span:nth-child(2) {
  margin-left: 0.6em;
}
.poster img {
  width: 100%;
  height: 340px;
  object-fit: cover;
  display: block;
  mix-blend-mode: multiply;
  filter: grayscale(1) contrast(1.3);
}
.tape {
  display: flex;
  background: #111111;
  color: #ffd400;
  font-weight: 800;
  font-size: 24px;
  rotate: -2deg;
  margin: 0 -10px;
  overflow: clip;
}
.tape p {
  margin: 0;
  padding: 12px 0;
  white-space: nowrap;
  flex: none;
  animation: run 18s linear infinite;
}
@keyframes run {
  to {
    translate: -100%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .tape p {
    animation: none;
  }
}
/* Step 4: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #ffd400;\\n  color: #111111;\\n  font: 18px/1.4 system-ui;\\n  overflow-x: clip;\\n}\\n.poster {\\n  display: grid;\\n}\\n.poster h1 {\\n  margin: 0;\\n  padding: 20px;\\n  font-size: clamp(60px, 19vw, 230px);\\n  line-height: 0.82;\\n  font-weight: 900;\\n  letter-spacing: -0.05em;\\n}\\n.poster span {\\n  display: block;\\n}\\n.poster span:nth-child(2) {\\n  margin-left: 0.6em;\\n}\\n.poster img {\\n  width: 100%;\\n  height: 340px;\\n  object-fit: cover;\\n  display: block;\\n  mix-blend-mode: multiply;\\n  filter: grayscale(1) contrast(1.3);\\n}\\n.tape {\\n  display: flex;\\n  background: #111111;\\n  color: #ffd400;\\n  font-weight: 800;\\n  font-size: 24px;\\n  rotate: -2deg;\\n  margin: 0 -10px;\\n  overflow: clip;\\n}\\n.tape p {\\n  margin: 0;\\n  padding: 12px 0;\\n  white-space: nowrap;\\n  flex: none;\\n  animation: run 18s linear infinite;\\n}\\n@keyframes run {\\n  to {\\n    translate: -100%;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .tape p {\\n    animation: none;\\n  }\\n}\\n.acts {\\n  list-style: none;\\n  padding: 50px 20px;\\n  margin: 0;\\n}\\n.acts li {\\n  display: flex;\\n  gap: 20px;\\n  align-items: baseline;\\n  border-bottom: 3px solid #111111;\\n  padding: 14px 0;\\n  font-size: clamp(24px, 6vw, 54px);\\n  font-weight: 800;\\n}\\n.acts time {\\n  font-size: 16px;\\n  width: 60px;\\n}\\n.acts li:hover {\\n  background: #111111;\\n  color: #ffd400;\\n  padding-left: 16px;\\n}");', solution: `body {
  margin: 0;
  background: #ffd400;
  color: #111111;
  font: 18px/1.4 system-ui;
  overflow-x: clip;
}
.poster {
  display: grid;
}
.poster h1 {
  margin: 0;
  padding: 20px;
  font-size: clamp(60px, 19vw, 230px);
  line-height: 0.82;
  font-weight: 900;
  letter-spacing: -0.05em;
}
.poster span {
  display: block;
}
.poster span:nth-child(2) {
  margin-left: 0.6em;
}
.poster img {
  width: 100%;
  height: 340px;
  object-fit: cover;
  display: block;
  mix-blend-mode: multiply;
  filter: grayscale(1) contrast(1.3);
}
.tape {
  display: flex;
  background: #111111;
  color: #ffd400;
  font-weight: 800;
  font-size: 24px;
  rotate: -2deg;
  margin: 0 -10px;
  overflow: clip;
}
.tape p {
  margin: 0;
  padding: 12px 0;
  white-space: nowrap;
  flex: none;
  animation: run 18s linear infinite;
}
@keyframes run {
  to {
    translate: -100%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .tape p {
    animation: none;
  }
}
.acts {
  list-style: none;
  padding: 50px 20px;
  margin: 0;
}
.acts li {
  display: flex;
  gap: 20px;
  align-items: baseline;
  border-bottom: 3px solid #111111;
  padding: 14px 0;
  font-size: clamp(24px, 6vw, 54px);
  font-weight: 800;
}
.acts time {
  font-size: 16px;
  width: 60px;
}
.acts li:hover {
  background: #111111;
  color: #ffd400;
  padding-left: 16px;
}` } },
  ],
};
