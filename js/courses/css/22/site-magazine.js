export default {
  id: 'site-magazine',
  title: { en: 'A story like in a printed magazine', hi: 'Chhapi magazine jaisi kahani' },
  blocks: [
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** **Paper.** `body`: no margin, ground `#fdfcf9`, letters `#1d1b18`, font `20px/1.65 Georgia, serif`. `.story`: `padding-bottom: 80px`, a grid with three columns `minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr)`; all its children stand in the second one (`.story > *` with `grid-column: 2`).', hi: '**Step 1.** **Kaagaz.** `body`: bina margin, zameen `#fdfcf9`, akshar `#1d1b18`, font `20px/1.65 Georgia, serif`. `.story`: `padding-bottom: 80px`, teen column wala grid `minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr)`; saare bachche doosre mein (`.story > *`, `grid-column: 2`).' }, html: '<article class="story"><header><p class="kicker">The night train</p><h1>Nineteen hours, four strangers, one thermos</h1><p class="by">Text and tea: Leela Nair</p></header><img class="full" src="photos/hills-fog.jpg" alt="Hills in the morning fog"><p>The train leaves at ten past nine and nobody believes it. We sit under a yellow lamp and pretend to read. Then somebody opens a thermos, and the compartment becomes a kitchen.</p><p>By midnight we know the names of three daughters and one goat. The window shows our own faces and, now and then, a village.</p><blockquote>A thermos is the smallest house in the world.</blockquote><p>In the morning the hills stand there as if they had waited. We fold the blankets of people we will never meet again, very carefully.</p></article>', starter: '/* Step 1: write here */', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fdfcf9;\\n  color: #1d1b18;\\n  font: 20px/1.65 Georgia, serif;\\n}\\n.story {\\n  padding-bottom: 80px;\\n  display: grid;\\n  grid-template-columns: minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr);\\n}\\n.story > * {\\n  grid-column: 2;\\n}");', solution: `body {
  margin: 0;
  background: #fdfcf9;
  color: #1d1b18;
  font: 20px/1.65 Georgia, serif;
}
.story {
  padding-bottom: 80px;
  display: grid;
  grid-template-columns: minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr);
}
.story > * {
  grid-column: 2;
}` } },
    { exercise: { task: { en: '**Step 2.** **The opening.** `header`: padding `12vh 0 40px`. `h1`: `margin: 0 0 16px`, `clamp(38px, 7vw, 68px)`, line height `1.05`, weight 400, `text-wrap: balance`. `.kicker` and `.by`: no margin, `16px`, font `system-ui`; `.kicker` `#b3392b`.', hi: '**Step 2.** **Shuruaat.** `header`: padding `12vh 0 40px`. `h1`: `margin: 0 0 16px`, `clamp(38px, 7vw, 68px)`, line height `1.05`, motai 400, `text-wrap: balance`. `.kicker` aur `.by`: bina margin, `16px`, font `system-ui`; `.kicker` `#b3392b`.' }, html: '<article class="story"><header><p class="kicker">The night train</p><h1>Nineteen hours, four strangers, one thermos</h1><p class="by">Text and tea: Leela Nair</p></header><img class="full" src="photos/hills-fog.jpg" alt="Hills in the morning fog"><p>The train leaves at ten past nine and nobody believes it. We sit under a yellow lamp and pretend to read. Then somebody opens a thermos, and the compartment becomes a kitchen.</p><p>By midnight we know the names of three daughters and one goat. The window shows our own faces and, now and then, a village.</p><blockquote>A thermos is the smallest house in the world.</blockquote><p>In the morning the hills stand there as if they had waited. We fold the blankets of people we will never meet again, very carefully.</p></article>', starter: `body {
  margin: 0;
  background: #fdfcf9;
  color: #1d1b18;
  font: 20px/1.65 Georgia, serif;
}
.story {
  padding-bottom: 80px;
  display: grid;
  grid-template-columns: minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr);
}
.story > * {
  grid-column: 2;
}
/* Step 2: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #fdfcf9;\\n  color: #1d1b18;\\n  font: 20px/1.65 Georgia, serif;\\n}\\n.story {\\n  padding-bottom: 80px;\\n  display: grid;\\n  grid-template-columns: minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr);\\n}\\n.story > * {\\n  grid-column: 2;\\n}\\n.story header {\\n  padding: 12vh 0 40px;\\n}\\n.story h1 {\\n  margin: 0 0 16px;\\n  font-size: clamp(38px, 7vw, 68px);\\n  line-height: 1.05;\\n  font-weight: 400;\\n  text-wrap: balance;\\n}\\n.kicker, .by {\\n  margin: 0;\\n  font-size: 16px;\\n  font-family: system-ui;\\n}\\n.kicker {\\n  color: #b3392b;\\n}");', solution: `body {
  margin: 0;
  background: #fdfcf9;
  color: #1d1b18;
  font: 20px/1.65 Georgia, serif;
}
.story {
  padding-bottom: 80px;
  display: grid;
  grid-template-columns: minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr);
}
.story > * {
  grid-column: 2;
}
.story header {
  padding: 12vh 0 40px;
}
.story h1 {
  margin: 0 0 16px;
  font-size: clamp(38px, 7vw, 68px);
  line-height: 1.05;
  font-weight: 400;
  text-wrap: balance;
}
.kicker, .by {
  margin: 0;
  font-size: 16px;
  font-family: system-ui;
}
.kicker {
  color: #b3392b;
}` } },
    { exercise: { task: { en: '**Step 3.** **Full width.** The picture `.full` breaks out: `grid-column: 1 / -1`, `width: 100%`, `height: 60vh`, `cover`, block, `margin-bottom: 40px`.', hi: '**Step 3.** **Poori chaudai.** Picture `.full` bahar nikle: `grid-column: 1 / -1`, `width: 100%`, `height: 60vh`, `cover`, block, `margin-bottom: 40px`.' }, html: '<article class="story"><header><p class="kicker">The night train</p><h1>Nineteen hours, four strangers, one thermos</h1><p class="by">Text and tea: Leela Nair</p></header><img class="full" src="photos/hills-fog.jpg" alt="Hills in the morning fog"><p>The train leaves at ten past nine and nobody believes it. We sit under a yellow lamp and pretend to read. Then somebody opens a thermos, and the compartment becomes a kitchen.</p><p>By midnight we know the names of three daughters and one goat. The window shows our own faces and, now and then, a village.</p><blockquote>A thermos is the smallest house in the world.</blockquote><p>In the morning the hills stand there as if they had waited. We fold the blankets of people we will never meet again, very carefully.</p></article>', starter: `body {
  margin: 0;
  background: #fdfcf9;
  color: #1d1b18;
  font: 20px/1.65 Georgia, serif;
}
.story {
  padding-bottom: 80px;
  display: grid;
  grid-template-columns: minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr);
}
.story > * {
  grid-column: 2;
}
.story header {
  padding: 12vh 0 40px;
}
.story h1 {
  margin: 0 0 16px;
  font-size: clamp(38px, 7vw, 68px);
  line-height: 1.05;
  font-weight: 400;
  text-wrap: balance;
}
.kicker, .by {
  margin: 0;
  font-size: 16px;
  font-family: system-ui;
}
.kicker {
  color: #b3392b;
}
/* Step 3: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #fdfcf9;\\n  color: #1d1b18;\\n  font: 20px/1.65 Georgia, serif;\\n}\\n.story {\\n  padding-bottom: 80px;\\n  display: grid;\\n  grid-template-columns: minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr);\\n}\\n.story > * {\\n  grid-column: 2;\\n}\\n.story header {\\n  padding: 12vh 0 40px;\\n}\\n.story h1 {\\n  margin: 0 0 16px;\\n  font-size: clamp(38px, 7vw, 68px);\\n  line-height: 1.05;\\n  font-weight: 400;\\n  text-wrap: balance;\\n}\\n.kicker, .by {\\n  margin: 0;\\n  font-size: 16px;\\n  font-family: system-ui;\\n}\\n.kicker {\\n  color: #b3392b;\\n}\\n.story .full {\\n  grid-column: 1 / -1;\\n  width: 100%;\\n  height: 60vh;\\n  object-fit: cover;\\n  display: block;\\n  margin-bottom: 40px;\\n}");', solution: `body {
  margin: 0;
  background: #fdfcf9;
  color: #1d1b18;
  font: 20px/1.65 Georgia, serif;
}
.story {
  padding-bottom: 80px;
  display: grid;
  grid-template-columns: minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr);
}
.story > * {
  grid-column: 2;
}
.story header {
  padding: 12vh 0 40px;
}
.story h1 {
  margin: 0 0 16px;
  font-size: clamp(38px, 7vw, 68px);
  line-height: 1.05;
  font-weight: 400;
  text-wrap: balance;
}
.kicker, .by {
  margin: 0;
  font-size: 16px;
  font-family: system-ui;
}
.kicker {
  color: #b3392b;
}
.story .full {
  grid-column: 1 / -1;
  width: 100%;
  height: 60vh;
  object-fit: cover;
  display: block;
  margin-bottom: 40px;
}` } },
    { exercise: { task: { en: '**Step 4.** **Reading.** Paragraphs that follow a paragraph (`.story > p + p`) begin like in a book: `text-indent: 1.4em`, `margin-top: 0`. All direct `p`: `margin-bottom: 0`, `hyphens: auto`, `text-wrap: pretty`. The first letter of the first `p` after the picture (`.full + p::first-letter`): `initial-letter: 3`, `#b3392b`, `margin-right: 8px`.', hi: '**Step 4.** **Padhna.** Paragraph ke baad ka paragraph (`.story > p + p`) kitaab jaisa: `text-indent: 1.4em`, `margin-top: 0`. Saare seedhe `p`: `margin-bottom: 0`, `hyphens: auto`, `text-wrap: pretty`. Picture ke baad ke pehle `p` ka pehla akshar (`.full + p::first-letter`): `initial-letter: 3`, `#b3392b`, `margin-right: 8px`.' }, html: '<article class="story"><header><p class="kicker">The night train</p><h1>Nineteen hours, four strangers, one thermos</h1><p class="by">Text and tea: Leela Nair</p></header><img class="full" src="photos/hills-fog.jpg" alt="Hills in the morning fog"><p>The train leaves at ten past nine and nobody believes it. We sit under a yellow lamp and pretend to read. Then somebody opens a thermos, and the compartment becomes a kitchen.</p><p>By midnight we know the names of three daughters and one goat. The window shows our own faces and, now and then, a village.</p><blockquote>A thermos is the smallest house in the world.</blockquote><p>In the morning the hills stand there as if they had waited. We fold the blankets of people we will never meet again, very carefully.</p></article>', starter: `body {
  margin: 0;
  background: #fdfcf9;
  color: #1d1b18;
  font: 20px/1.65 Georgia, serif;
}
.story {
  padding-bottom: 80px;
  display: grid;
  grid-template-columns: minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr);
}
.story > * {
  grid-column: 2;
}
.story header {
  padding: 12vh 0 40px;
}
.story h1 {
  margin: 0 0 16px;
  font-size: clamp(38px, 7vw, 68px);
  line-height: 1.05;
  font-weight: 400;
  text-wrap: balance;
}
.kicker, .by {
  margin: 0;
  font-size: 16px;
  font-family: system-ui;
}
.kicker {
  color: #b3392b;
}
.story .full {
  grid-column: 1 / -1;
  width: 100%;
  height: 60vh;
  object-fit: cover;
  display: block;
  margin-bottom: 40px;
}
/* Step 4: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #fdfcf9;\\n  color: #1d1b18;\\n  font: 20px/1.65 Georgia, serif;\\n}\\n.story {\\n  padding-bottom: 80px;\\n  display: grid;\\n  grid-template-columns: minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr);\\n}\\n.story > * {\\n  grid-column: 2;\\n}\\n.story header {\\n  padding: 12vh 0 40px;\\n}\\n.story h1 {\\n  margin: 0 0 16px;\\n  font-size: clamp(38px, 7vw, 68px);\\n  line-height: 1.05;\\n  font-weight: 400;\\n  text-wrap: balance;\\n}\\n.kicker, .by {\\n  margin: 0;\\n  font-size: 16px;\\n  font-family: system-ui;\\n}\\n.kicker {\\n  color: #b3392b;\\n}\\n.story .full {\\n  grid-column: 1 / -1;\\n  width: 100%;\\n  height: 60vh;\\n  object-fit: cover;\\n  display: block;\\n  margin-bottom: 40px;\\n}\\n.story > p {\\n  margin-bottom: 0;\\n  hyphens: auto;\\n  text-wrap: pretty;\\n}\\n.story > p + p {\\n  text-indent: 1.4em;\\n  margin-top: 0;\\n}\\n.full + p::first-letter {\\n  initial-letter: 3;\\n  color: #b3392b;\\n  margin-right: 8px;\\n}");', solution: `body {
  margin: 0;
  background: #fdfcf9;
  color: #1d1b18;
  font: 20px/1.65 Georgia, serif;
}
.story {
  padding-bottom: 80px;
  display: grid;
  grid-template-columns: minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr);
}
.story > * {
  grid-column: 2;
}
.story header {
  padding: 12vh 0 40px;
}
.story h1 {
  margin: 0 0 16px;
  font-size: clamp(38px, 7vw, 68px);
  line-height: 1.05;
  font-weight: 400;
  text-wrap: balance;
}
.kicker, .by {
  margin: 0;
  font-size: 16px;
  font-family: system-ui;
}
.kicker {
  color: #b3392b;
}
.story .full {
  grid-column: 1 / -1;
  width: 100%;
  height: 60vh;
  object-fit: cover;
  display: block;
  margin-bottom: 40px;
}
.story > p {
  margin-bottom: 0;
  hyphens: auto;
  text-wrap: pretty;
}
.story > p + p {
  text-indent: 1.4em;
  margin-top: 0;
}
.full + p::first-letter {
  initial-letter: 3;
  color: #b3392b;
  margin-right: 8px;
}` } },
    { exercise: { task: { en: '**Step 5.** **The large sentence.** `blockquote`: margin `50px 0`, padding `30px 0`, lines above and below `1px solid #1d1b18`, `clamp(28px, 5vw, 42px)`, line height `1.2`, italic, `text-align: center`.', hi: '**Step 5.** **Badi line.** `blockquote`: margin `50px 0`, padding `30px 0`, upar neeche line `1px solid #1d1b18`, `clamp(28px, 5vw, 42px)`, line height `1.2`, italic, `text-align: center`.' }, html: '<article class="story"><header><p class="kicker">The night train</p><h1>Nineteen hours, four strangers, one thermos</h1><p class="by">Text and tea: Leela Nair</p></header><img class="full" src="photos/hills-fog.jpg" alt="Hills in the morning fog"><p>The train leaves at ten past nine and nobody believes it. We sit under a yellow lamp and pretend to read. Then somebody opens a thermos, and the compartment becomes a kitchen.</p><p>By midnight we know the names of three daughters and one goat. The window shows our own faces and, now and then, a village.</p><blockquote>A thermos is the smallest house in the world.</blockquote><p>In the morning the hills stand there as if they had waited. We fold the blankets of people we will never meet again, very carefully.</p></article>', starter: `body {
  margin: 0;
  background: #fdfcf9;
  color: #1d1b18;
  font: 20px/1.65 Georgia, serif;
}
.story {
  padding-bottom: 80px;
  display: grid;
  grid-template-columns: minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr);
}
.story > * {
  grid-column: 2;
}
.story header {
  padding: 12vh 0 40px;
}
.story h1 {
  margin: 0 0 16px;
  font-size: clamp(38px, 7vw, 68px);
  line-height: 1.05;
  font-weight: 400;
  text-wrap: balance;
}
.kicker, .by {
  margin: 0;
  font-size: 16px;
  font-family: system-ui;
}
.kicker {
  color: #b3392b;
}
.story .full {
  grid-column: 1 / -1;
  width: 100%;
  height: 60vh;
  object-fit: cover;
  display: block;
  margin-bottom: 40px;
}
.story > p {
  margin-bottom: 0;
  hyphens: auto;
  text-wrap: pretty;
}
.story > p + p {
  text-indent: 1.4em;
  margin-top: 0;
}
.full + p::first-letter {
  initial-letter: 3;
  color: #b3392b;
  margin-right: 8px;
}
/* Step 5: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #fdfcf9;\\n  color: #1d1b18;\\n  font: 20px/1.65 Georgia, serif;\\n}\\n.story {\\n  padding-bottom: 80px;\\n  display: grid;\\n  grid-template-columns: minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr);\\n}\\n.story > * {\\n  grid-column: 2;\\n}\\n.story header {\\n  padding: 12vh 0 40px;\\n}\\n.story h1 {\\n  margin: 0 0 16px;\\n  font-size: clamp(38px, 7vw, 68px);\\n  line-height: 1.05;\\n  font-weight: 400;\\n  text-wrap: balance;\\n}\\n.kicker, .by {\\n  margin: 0;\\n  font-size: 16px;\\n  font-family: system-ui;\\n}\\n.kicker {\\n  color: #b3392b;\\n}\\n.story .full {\\n  grid-column: 1 / -1;\\n  width: 100%;\\n  height: 60vh;\\n  object-fit: cover;\\n  display: block;\\n  margin-bottom: 40px;\\n}\\n.story > p {\\n  margin-bottom: 0;\\n  hyphens: auto;\\n  text-wrap: pretty;\\n}\\n.story > p + p {\\n  text-indent: 1.4em;\\n  margin-top: 0;\\n}\\n.full + p::first-letter {\\n  initial-letter: 3;\\n  color: #b3392b;\\n  margin-right: 8px;\\n}\\n.story blockquote {\\n  margin: 50px 0;\\n  padding: 30px 0;\\n  border-block: 1px solid #1d1b18;\\n  font-size: clamp(28px, 5vw, 42px);\\n  line-height: 1.2;\\n  font-style: italic;\\n  text-align: center;\\n}");', solution: `body {
  margin: 0;
  background: #fdfcf9;
  color: #1d1b18;
  font: 20px/1.65 Georgia, serif;
}
.story {
  padding-bottom: 80px;
  display: grid;
  grid-template-columns: minmax(20px, 1fr) minmax(0, 34em) minmax(20px, 1fr);
}
.story > * {
  grid-column: 2;
}
.story header {
  padding: 12vh 0 40px;
}
.story h1 {
  margin: 0 0 16px;
  font-size: clamp(38px, 7vw, 68px);
  line-height: 1.05;
  font-weight: 400;
  text-wrap: balance;
}
.kicker, .by {
  margin: 0;
  font-size: 16px;
  font-family: system-ui;
}
.kicker {
  color: #b3392b;
}
.story .full {
  grid-column: 1 / -1;
  width: 100%;
  height: 60vh;
  object-fit: cover;
  display: block;
  margin-bottom: 40px;
}
.story > p {
  margin-bottom: 0;
  hyphens: auto;
  text-wrap: pretty;
}
.story > p + p {
  text-indent: 1.4em;
  margin-top: 0;
}
.full + p::first-letter {
  initial-letter: 3;
  color: #b3392b;
  margin-right: 8px;
}
.story blockquote {
  margin: 50px 0;
  padding: 30px 0;
  border-block: 1px solid #1d1b18;
  font-size: clamp(28px, 5vw, 42px);
  line-height: 1.2;
  font-style: italic;
  text-align: center;
}` } },
  ],
};
