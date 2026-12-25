export default {
  id: 'project-animated-hero',
  title: { en: 'Project: an opening that lives', hi: 'Project: zinda pehli screen' },
  blocks: [
    { en: 'Sky, moon, waves, letters: everything moves, softly.', hi: 'Aasmaan, chand, lehren, akshar: sab hilta hai, naram se.' },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `.sea`: the anchor (`relative`), at least `420px` high, nothing sticks out, letters `white`, everything in the middle with Grid (`place-content: center`, `text-align: center`), ground from `#0b1033` to `#274690`.', hi: '**Step 1.** `.sea`: anchor (`relative`), kam se kam `420px`, kuch bahar nahi, akshar `white`, Grid se beech (`place-content: center`, `text-align: center`), zameen `#0b1033` se `#274690`.' }, html: '<section class="sea"><div class="moon"></div><h1>Night boats</h1><p>Every evening at nine</p><svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0 60Q75 20 150 60T300 60T450 60T600 60T750 60T900 60T1050 60T1200 60V120H0z"/></svg></section>', starter: '/* Step 1: write here */', test: 'return sheet(".sea {\\n  position: relative;\\n  min-height: 420px;\\n  overflow: hidden;\\n  color: white;\\n  display: grid;\\n  place-content: center;\\n  text-align: center;\\n  background: linear-gradient(#0b1033, #274690);\\n}");', solution: `.sea {
  position: relative;
  min-height: 420px;
  overflow: hidden;
  color: white;
  display: grid;
  place-content: center;
  text-align: center;
  background: linear-gradient(#0b1033, #274690);
}` } },
    { exercise: { task: { en: '**Step 2.** The moon: absolute, `90px` by `90px`, round, ground `#ffe9a8`, 40 from the top, 40 from the right, glow `0 0 60px #ffe9a8`; it breathes: `glow 3s infinite alternate ease-in-out` to `scale: 1.08`.', hi: '**Step 2.** Chand: absolute, `90px` × `90px`, gol, `#ffe9a8`, upar se 40, right se 40, chamak `0 0 60px #ffe9a8`; saans le: `glow 3s infinite alternate ease-in-out`, `scale: 1.08` tak.' }, html: '<section class="sea"><div class="moon"></div><h1>Night boats</h1><p>Every evening at nine</p><svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0 60Q75 20 150 60T300 60T450 60T600 60T750 60T900 60T1050 60T1200 60V120H0z"/></svg></section>', starter: `.sea {
  position: relative;
  min-height: 420px;
  overflow: hidden;
  color: white;
  display: grid;
  place-content: center;
  text-align: center;
  background: linear-gradient(#0b1033, #274690);
}
/* Step 2: write here */`, test: 'return sheet(".sea {\\n  position: relative;\\n  min-height: 420px;\\n  overflow: hidden;\\n  color: white;\\n  display: grid;\\n  place-content: center;\\n  text-align: center;\\n  background: linear-gradient(#0b1033, #274690);\\n}\\n.moon {\\n  position: absolute;\\n  width: 90px;\\n  height: 90px;\\n  border-radius: 50%;\\n  background: #ffe9a8;\\n  top: 40px;\\n  right: 40px;\\n  box-shadow: 0 0 60px #ffe9a8;\\n  animation: glow 3s infinite alternate ease-in-out;\\n}\\n@keyframes glow {\\n  to { scale: 1.08; }\\n}");', solution: `.sea {
  position: relative;
  min-height: 420px;
  overflow: hidden;
  color: white;
  display: grid;
  place-content: center;
  text-align: center;
  background: linear-gradient(#0b1033, #274690);
}
.moon {
  position: absolute;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: #ffe9a8;
  top: 40px;
  right: 40px;
  box-shadow: 0 0 60px #ffe9a8;
  animation: glow 3s infinite alternate ease-in-out;
}
@keyframes glow {
  to { scale: 1.08; }
}` } },
    { exercise: { task: { en: '**Step 3.** The title: no margin, font `900 clamp(44px, 12vw, 96px)/1 system-ui`; title and paragraph rise in `1s`, from `opacity: 0` and `translate: 0 40px` (`rise`), filled on `both` sides; the paragraph waits `0.3s`.', hi: '**Step 3.** Title: bina margin, font `900 clamp(44px, 12vw, 96px)/1 system-ui`; title aur paragraph `1s` mein uthen, `opacity: 0`, `translate: 0 40px` se (`rise`), `both`; paragraph `0.3s` ruke.' }, html: '<section class="sea"><div class="moon"></div><h1>Night boats</h1><p>Every evening at nine</p><svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0 60Q75 20 150 60T300 60T450 60T600 60T750 60T900 60T1050 60T1200 60V120H0z"/></svg></section>', starter: `.sea {
  position: relative;
  min-height: 420px;
  overflow: hidden;
  color: white;
  display: grid;
  place-content: center;
  text-align: center;
  background: linear-gradient(#0b1033, #274690);
}
.moon {
  position: absolute;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: #ffe9a8;
  top: 40px;
  right: 40px;
  box-shadow: 0 0 60px #ffe9a8;
  animation: glow 3s infinite alternate ease-in-out;
}
@keyframes glow {
  to { scale: 1.08; }
}
/* Step 3: write here */`, test: 'return sheet(".sea {\\n  position: relative;\\n  min-height: 420px;\\n  overflow: hidden;\\n  color: white;\\n  display: grid;\\n  place-content: center;\\n  text-align: center;\\n  background: linear-gradient(#0b1033, #274690);\\n}\\n.moon {\\n  position: absolute;\\n  width: 90px;\\n  height: 90px;\\n  border-radius: 50%;\\n  background: #ffe9a8;\\n  top: 40px;\\n  right: 40px;\\n  box-shadow: 0 0 60px #ffe9a8;\\n  animation: glow 3s infinite alternate ease-in-out;\\n}\\n@keyframes glow {\\n  to { scale: 1.08; }\\n}\\nh1 {\\n  margin: 0;\\n  font: 900 clamp(44px, 12vw, 96px)/1 system-ui;\\n}\\nh1, p {\\n  animation: rise 1s both;\\n}\\np {\\n  animation-delay: 0.3s;\\n}\\n@keyframes rise {\\n  from { opacity: 0; translate: 0 40px; }\\n}");', solution: `.sea {
  position: relative;
  min-height: 420px;
  overflow: hidden;
  color: white;
  display: grid;
  place-content: center;
  text-align: center;
  background: linear-gradient(#0b1033, #274690);
}
.moon {
  position: absolute;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: #ffe9a8;
  top: 40px;
  right: 40px;
  box-shadow: 0 0 60px #ffe9a8;
  animation: glow 3s infinite alternate ease-in-out;
}
@keyframes glow {
  to { scale: 1.08; }
}
h1 {
  margin: 0;
  font: 900 clamp(44px, 12vw, 96px)/1 system-ui;
}
h1, p {
  animation: rise 1s both;
}
p {
  animation-delay: 0.3s;
}
@keyframes rise {
  from { opacity: 0; translate: 0 40px; }
}` } },
    { exercise: { task: { en: '**Step 4.** The waves: absolute at the bottom left, `200%` wide, `90px` high, filled with `#0b1033`; they run to the left without end: `sail 8s linear infinite` to `translate: -50% 0`.', hi: '**Step 4.** Lehren: neeche left absolute, `200%` chaudi, `90px` oonchi, `#0b1033`; bina ant left chalen: `sail 8s linear infinite`, `translate: -50% 0` tak.' }, html: '<section class="sea"><div class="moon"></div><h1>Night boats</h1><p>Every evening at nine</p><svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0 60Q75 20 150 60T300 60T450 60T600 60T750 60T900 60T1050 60T1200 60V120H0z"/></svg></section>', starter: `.sea {
  position: relative;
  min-height: 420px;
  overflow: hidden;
  color: white;
  display: grid;
  place-content: center;
  text-align: center;
  background: linear-gradient(#0b1033, #274690);
}
.moon {
  position: absolute;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: #ffe9a8;
  top: 40px;
  right: 40px;
  box-shadow: 0 0 60px #ffe9a8;
  animation: glow 3s infinite alternate ease-in-out;
}
@keyframes glow {
  to { scale: 1.08; }
}
h1 {
  margin: 0;
  font: 900 clamp(44px, 12vw, 96px)/1 system-ui;
}
h1, p {
  animation: rise 1s both;
}
p {
  animation-delay: 0.3s;
}
@keyframes rise {
  from { opacity: 0; translate: 0 40px; }
}
/* Step 4: write here */`, test: 'return sheet(".sea {\\n  position: relative;\\n  min-height: 420px;\\n  overflow: hidden;\\n  color: white;\\n  display: grid;\\n  place-content: center;\\n  text-align: center;\\n  background: linear-gradient(#0b1033, #274690);\\n}\\n.moon {\\n  position: absolute;\\n  width: 90px;\\n  height: 90px;\\n  border-radius: 50%;\\n  background: #ffe9a8;\\n  top: 40px;\\n  right: 40px;\\n  box-shadow: 0 0 60px #ffe9a8;\\n  animation: glow 3s infinite alternate ease-in-out;\\n}\\n@keyframes glow {\\n  to { scale: 1.08; }\\n}\\nh1 {\\n  margin: 0;\\n  font: 900 clamp(44px, 12vw, 96px)/1 system-ui;\\n}\\nh1, p {\\n  animation: rise 1s both;\\n}\\np {\\n  animation-delay: 0.3s;\\n}\\n@keyframes rise {\\n  from { opacity: 0; translate: 0 40px; }\\n}\\nsvg {\\n  position: absolute;\\n  left: 0;\\n  bottom: 0;\\n  width: 200%;\\n  height: 90px;\\n  fill: #0b1033;\\n  animation: sail 8s linear infinite;\\n}\\n@keyframes sail {\\n  to { translate: -50% 0; }\\n}");', solution: `.sea {
  position: relative;
  min-height: 420px;
  overflow: hidden;
  color: white;
  display: grid;
  place-content: center;
  text-align: center;
  background: linear-gradient(#0b1033, #274690);
}
.moon {
  position: absolute;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: #ffe9a8;
  top: 40px;
  right: 40px;
  box-shadow: 0 0 60px #ffe9a8;
  animation: glow 3s infinite alternate ease-in-out;
}
@keyframes glow {
  to { scale: 1.08; }
}
h1 {
  margin: 0;
  font: 900 clamp(44px, 12vw, 96px)/1 system-ui;
}
h1, p {
  animation: rise 1s both;
}
p {
  animation-delay: 0.3s;
}
@keyframes rise {
  from { opacity: 0; translate: 0 40px; }
}
svg {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 200%;
  height: 90px;
  fill: #0b1033;
  animation: sail 8s linear infinite;
}
@keyframes sail {
  to { translate: -50% 0; }
}` } },
    { exercise: { task: { en: '**Step 5.** For people who do not like movement (`prefers-reduced-motion: reduce`): `*` with `animation: none`.', hi: '**Step 5.** Jinhe harkat pasand nahi (`prefers-reduced-motion: reduce`): `*` par `animation: none`.' }, html: '<section class="sea"><div class="moon"></div><h1>Night boats</h1><p>Every evening at nine</p><svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0 60Q75 20 150 60T300 60T450 60T600 60T750 60T900 60T1050 60T1200 60V120H0z"/></svg></section>', starter: `.sea {
  position: relative;
  min-height: 420px;
  overflow: hidden;
  color: white;
  display: grid;
  place-content: center;
  text-align: center;
  background: linear-gradient(#0b1033, #274690);
}
.moon {
  position: absolute;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: #ffe9a8;
  top: 40px;
  right: 40px;
  box-shadow: 0 0 60px #ffe9a8;
  animation: glow 3s infinite alternate ease-in-out;
}
@keyframes glow {
  to { scale: 1.08; }
}
h1 {
  margin: 0;
  font: 900 clamp(44px, 12vw, 96px)/1 system-ui;
}
h1, p {
  animation: rise 1s both;
}
p {
  animation-delay: 0.3s;
}
@keyframes rise {
  from { opacity: 0; translate: 0 40px; }
}
svg {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 200%;
  height: 90px;
  fill: #0b1033;
  animation: sail 8s linear infinite;
}
@keyframes sail {
  to { translate: -50% 0; }
}
/* Step 5: write here */`, test: 'return sheet(".sea {\\n  position: relative;\\n  min-height: 420px;\\n  overflow: hidden;\\n  color: white;\\n  display: grid;\\n  place-content: center;\\n  text-align: center;\\n  background: linear-gradient(#0b1033, #274690);\\n}\\n.moon {\\n  position: absolute;\\n  width: 90px;\\n  height: 90px;\\n  border-radius: 50%;\\n  background: #ffe9a8;\\n  top: 40px;\\n  right: 40px;\\n  box-shadow: 0 0 60px #ffe9a8;\\n  animation: glow 3s infinite alternate ease-in-out;\\n}\\n@keyframes glow {\\n  to { scale: 1.08; }\\n}\\nh1 {\\n  margin: 0;\\n  font: 900 clamp(44px, 12vw, 96px)/1 system-ui;\\n}\\nh1, p {\\n  animation: rise 1s both;\\n}\\np {\\n  animation-delay: 0.3s;\\n}\\n@keyframes rise {\\n  from { opacity: 0; translate: 0 40px; }\\n}\\nsvg {\\n  position: absolute;\\n  left: 0;\\n  bottom: 0;\\n  width: 200%;\\n  height: 90px;\\n  fill: #0b1033;\\n  animation: sail 8s linear infinite;\\n}\\n@keyframes sail {\\n  to { translate: -50% 0; }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  * {\\n    animation: none;\\n  }\\n}");', solution: `.sea {
  position: relative;
  min-height: 420px;
  overflow: hidden;
  color: white;
  display: grid;
  place-content: center;
  text-align: center;
  background: linear-gradient(#0b1033, #274690);
}
.moon {
  position: absolute;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: #ffe9a8;
  top: 40px;
  right: 40px;
  box-shadow: 0 0 60px #ffe9a8;
  animation: glow 3s infinite alternate ease-in-out;
}
@keyframes glow {
  to { scale: 1.08; }
}
h1 {
  margin: 0;
  font: 900 clamp(44px, 12vw, 96px)/1 system-ui;
}
h1, p {
  animation: rise 1s both;
}
p {
  animation-delay: 0.3s;
}
@keyframes rise {
  from { opacity: 0; translate: 0 40px; }
}
svg {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 200%;
  height: 90px;
  fill: #0b1033;
  animation: sail 8s linear infinite;
}
@keyframes sail {
  to { translate: -50% 0; }
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none;
  }
}` } },
  ],
};
