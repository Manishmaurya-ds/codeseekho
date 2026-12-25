export default {
  id: 'css-reset',
  title: { en: 'A clean start: reset', hi: 'Saaf shuruaat: reset' },
  blocks: [
    { en: 'Browsers bring their own margins and fonts. Professionals begin with a small **reset**. Not a huge one from the internet: a dozen lines that you understand.', hi: 'Browser apne margin aur font laate hain. Professional chhote **reset** se shuru karte hain. Internet ka bada nahi: ek darjan lines jo samajh aayen.' },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Padding and border count into the width, everywhere: `*, *::before, *::after` with `box-sizing: border-box`; and all margins are gone: `* { margin: 0; }`.', hi: '**Step 1.** Padding aur border har jagah chaudai mein: `*, *::before, *::after` par `box-sizing: border-box`; saare margin gayab: `* { margin: 0; }`.' }, html: '<h1>Lamp and Moth</h1><p>Lamps from one hand.</p><img src="photos/cup.jpg" alt="Cup"><ul role="list"><li>Brass</li><li>Paper</li></ul><input value="Search"><button>Go</button>', starter: '/* Step 1: write here */', test: 'return sheet("*, *::before, *::after {\\n  box-sizing: border-box;\\n}\\n* {\\n  margin: 0;\\n}");', solution: `*, *::before, *::after {
  box-sizing: border-box;
}
* {
  margin: 0;
}` } },
    { exercise: { task: { en: '**Step 2.** `body`: `line-height: 1.5`, at least as high as the screen (`100dvh`). Letters on phones are not blown up when it is turned: `html` with `text-size-adjust: none` and `-webkit-text-size-adjust: none`.', hi: '**Step 2.** `body`: `line-height: 1.5`, kam se kam screen jitna (`100dvh`). Phone ghumane par akshar na phoolen: `html` par `text-size-adjust: none`, `-webkit-text-size-adjust: none`.' }, html: '<h1>Lamp and Moth</h1><p>Lamps from one hand.</p><img src="photos/cup.jpg" alt="Cup"><ul role="list"><li>Brass</li><li>Paper</li></ul><input value="Search"><button>Go</button>', starter: `*, *::before, *::after {
  box-sizing: border-box;
}
* {
  margin: 0;
}
/* Step 2: write here */`, test: 'return sheet("*, *::before, *::after {\\n  box-sizing: border-box;\\n}\\n* {\\n  margin: 0;\\n}\\nhtml {\\n  -webkit-text-size-adjust: none;\\n  text-size-adjust: none;\\n}\\nbody {\\n  line-height: 1.5;\\n  min-height: 100dvh;\\n}");', solution: `*, *::before, *::after {
  box-sizing: border-box;
}
* {
  margin: 0;
}
html {
  -webkit-text-size-adjust: none;
  text-size-adjust: none;
}
body {
  line-height: 1.5;
  min-height: 100dvh;
}` } },
    { exercise: { task: { en: '**Step 3.** Pictures are blocks and never wider than their place: `img, picture, video, svg`. Fields use the font of the page: `input, button, textarea, select`.', hi: '**Step 3.** Pictures block hain, apni jagah se chaudi nahi: `img, picture, video, svg`. Fields page ka font lein: `input, button, textarea, select`.' }, html: '<h1>Lamp and Moth</h1><p>Lamps from one hand.</p><img src="photos/cup.jpg" alt="Cup"><ul role="list"><li>Brass</li><li>Paper</li></ul><input value="Search"><button>Go</button>', starter: `*, *::before, *::after {
  box-sizing: border-box;
}
* {
  margin: 0;
}
html {
  -webkit-text-size-adjust: none;
  text-size-adjust: none;
}
body {
  line-height: 1.5;
  min-height: 100dvh;
}
/* Step 3: write here */`, test: 'return sheet("*, *::before, *::after {\\n  box-sizing: border-box;\\n}\\n* {\\n  margin: 0;\\n}\\nhtml {\\n  -webkit-text-size-adjust: none;\\n  text-size-adjust: none;\\n}\\nbody {\\n  line-height: 1.5;\\n  min-height: 100dvh;\\n}\\nimg, picture, video, svg {\\n  display: block;\\n  max-width: 100%;\\n}\\ninput, button, textarea, select {\\n  font: inherit;\\n}");', solution: `*, *::before, *::after {
  box-sizing: border-box;
}
* {
  margin: 0;
}
html {
  -webkit-text-size-adjust: none;
  text-size-adjust: none;
}
body {
  line-height: 1.5;
  min-height: 100dvh;
}
img, picture, video, svg {
  display: block;
  max-width: 100%;
}
input, button, textarea, select {
  font: inherit;
}` } },
    { exercise: { task: { en: '**Step 4.** Titles break into even lines, texts leave no word alone: `h1, h2, h3` with `text-wrap: balance`, `p` with `text-wrap: pretty`, both `overflow-wrap: break-word`. Lists with `role="list"` have no points: `ul[role="list"]`.', hi: '**Step 4.** Title barabar lines mein, text mein akela shabd nahi: `h1, h2, h3` par `text-wrap: balance`, `p` par `text-wrap: pretty`, dono `overflow-wrap: break-word`. `role="list"` wali list bina point: `ul[role="list"]`.' }, html: '<h1>Lamp and Moth</h1><p>Lamps from one hand.</p><img src="photos/cup.jpg" alt="Cup"><ul role="list"><li>Brass</li><li>Paper</li></ul><input value="Search"><button>Go</button>', starter: `*, *::before, *::after {
  box-sizing: border-box;
}
* {
  margin: 0;
}
html {
  -webkit-text-size-adjust: none;
  text-size-adjust: none;
}
body {
  line-height: 1.5;
  min-height: 100dvh;
}
img, picture, video, svg {
  display: block;
  max-width: 100%;
}
input, button, textarea, select {
  font: inherit;
}
/* Step 4: write here */`, test: 'return sheet("*, *::before, *::after {\\n  box-sizing: border-box;\\n}\\n* {\\n  margin: 0;\\n}\\nhtml {\\n  -webkit-text-size-adjust: none;\\n  text-size-adjust: none;\\n}\\nbody {\\n  line-height: 1.5;\\n  min-height: 100dvh;\\n}\\nimg, picture, video, svg {\\n  display: block;\\n  max-width: 100%;\\n}\\ninput, button, textarea, select {\\n  font: inherit;\\n}\\nh1, h2, h3 {\\n  text-wrap: balance;\\n  overflow-wrap: break-word;\\n}\\np {\\n  text-wrap: pretty;\\n  overflow-wrap: break-word;\\n}\\nul[role=\\"list\\"] {\\n  list-style: none;\\n}");', solution: `*, *::before, *::after {
  box-sizing: border-box;
}
* {
  margin: 0;
}
html {
  -webkit-text-size-adjust: none;
  text-size-adjust: none;
}
body {
  line-height: 1.5;
  min-height: 100dvh;
}
img, picture, video, svg {
  display: block;
  max-width: 100%;
}
input, button, textarea, select {
  font: inherit;
}
h1, h2, h3 {
  text-wrap: balance;
  overflow-wrap: break-word;
}
p {
  text-wrap: pretty;
  overflow-wrap: break-word;
}
ul[role="list"] {
  list-style: none;
}` } },
    { quiz: [{ q: { en: 'What is the difference between a **reset** and a **normalize**?', hi: '**Reset** aur **normalize** mein farak?' }, options: [{ en: `A reset takes the browser's looks away, a normalize only makes all browsers alike`, hi: 'Reset browser ka look hatata hai, normalize sirf sab browser ko ek jaisa karta hai' }, { en: 'They are two names for one thing', hi: 'Ek hi cheez ke do naam' }, { en: 'Normalize is for JavaScript', hi: 'Normalize JavaScript ke liye' }], answer: 0, why: { en: 'Today browsers are nearly alike, so a small reset is enough.', hi: 'Aaj browser lagbhag ek jaise hain, chhota reset kaafi hai.' } }] },
  ],
};
