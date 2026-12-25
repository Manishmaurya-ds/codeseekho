export default {
  id: 'project-scroll-story',
  title: { en: 'Project: a story you scroll', hi: 'Project: scroll wali kahani' },
  blocks: [
    { en: 'Full screens, snapping, pictures that grow while you scroll.', hi: 'Poori screen, snap, scroll ke saath badhti pictures.' },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `.tale`: `480px` high, scrolls up and down, snaps strictly (`y mandatory`), ground `black`.', hi: '**Step 1.** `.tale`: `480px` ooncha, upar-neeche scroll, sakht snap (`y mandatory`), zameen `black`.' }, html: `<main class="tale">
  <section><img src="photos/rocket.jpg" alt="Rocket"><h2>It waits</h2></section>
  <section><img src="photos/stars.jpg" alt="Stars"><h2>It flies</h2></section>
  <section><img src="photos/moon.jpg" alt="Moon"><h2>It lands</h2></section>
</main>`, starter: '/* Step 1: write here */', test: 'return sheet(".tale {\\n  height: 480px;\\n  overflow-y: auto;\\n  scroll-snap-type: y mandatory;\\n  background: black;\\n}");', solution: `.tale {
  height: 480px;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  background: black;
}` } },
    { exercise: { task: { en: '**Step 2.** Each `section`: as high as the box (`100%`), stops at its `start`, is the anchor, nothing sticks out.', hi: '**Step 2.** Har `section`: box jitna ooncha (`100%`), `start` par ruke, anchor, kuch bahar nahi.' }, html: `<main class="tale">
  <section><img src="photos/rocket.jpg" alt="Rocket"><h2>It waits</h2></section>
  <section><img src="photos/stars.jpg" alt="Stars"><h2>It flies</h2></section>
  <section><img src="photos/moon.jpg" alt="Moon"><h2>It lands</h2></section>
</main>`, starter: `.tale {
  height: 480px;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  background: black;
}
/* Step 2: write here */`, test: 'return sheet(".tale {\\n  height: 480px;\\n  overflow-y: auto;\\n  scroll-snap-type: y mandatory;\\n  background: black;\\n}\\nsection {\\n  height: 100%;\\n  scroll-snap-align: start;\\n  position: relative;\\n  overflow: hidden;\\n}");', solution: `.tale {
  height: 480px;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  background: black;
}
section {
  height: 100%;
  scroll-snap-align: start;
  position: relative;
  overflow: hidden;
}` } },
    { exercise: { task: { en: '**Step 3.** The pictures fill everything (`100%`, `100%`, `cover`) and grow while they pass: `grow linear both` with `view()`, from `scale: 1.4` to `scale: 1`.', hi: '**Step 3.** Pictures sab bharen (`100%`, `100%`, `cover`), guzarte hue badlein: `grow linear both`, `view()`, `scale: 1.4` se `scale: 1`.' }, html: `<main class="tale">
  <section><img src="photos/rocket.jpg" alt="Rocket"><h2>It waits</h2></section>
  <section><img src="photos/stars.jpg" alt="Stars"><h2>It flies</h2></section>
  <section><img src="photos/moon.jpg" alt="Moon"><h2>It lands</h2></section>
</main>`, starter: `.tale {
  height: 480px;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  background: black;
}
section {
  height: 100%;
  scroll-snap-align: start;
  position: relative;
  overflow: hidden;
}
/* Step 3: write here */`, test: 'return sheet(".tale {\\n  height: 480px;\\n  overflow-y: auto;\\n  scroll-snap-type: y mandatory;\\n  background: black;\\n}\\nsection {\\n  height: 100%;\\n  scroll-snap-align: start;\\n  position: relative;\\n  overflow: hidden;\\n}\\nimg {\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n  animation: grow linear both;\\n  animation-timeline: view();\\n}\\n@keyframes grow {\\n  from { scale: 1.4; }\\n  to { scale: 1; }\\n}");', solution: `.tale {
  height: 480px;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  background: black;
}
section {
  height: 100%;
  scroll-snap-align: start;
  position: relative;
  overflow: hidden;
}
img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: grow linear both;
  animation-timeline: view();
}
@keyframes grow {
  from { scale: 1.4; }
  to { scale: 1; }
}` } },
    { exercise: { task: { en: '**Step 4.** The words: absolute, 30 from left and bottom, no margin, font `900 52px/1 system-ui`, `white`.', hi: '**Step 4.** Shabd: absolute, left aur neeche se 30, bina margin, font `900 52px/1 system-ui`, `white`.' }, html: `<main class="tale">
  <section><img src="photos/rocket.jpg" alt="Rocket"><h2>It waits</h2></section>
  <section><img src="photos/stars.jpg" alt="Stars"><h2>It flies</h2></section>
  <section><img src="photos/moon.jpg" alt="Moon"><h2>It lands</h2></section>
</main>`, starter: `.tale {
  height: 480px;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  background: black;
}
section {
  height: 100%;
  scroll-snap-align: start;
  position: relative;
  overflow: hidden;
}
img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: grow linear both;
  animation-timeline: view();
}
@keyframes grow {
  from { scale: 1.4; }
  to { scale: 1; }
}
/* Step 4: write here */`, test: 'return sheet(".tale {\\n  height: 480px;\\n  overflow-y: auto;\\n  scroll-snap-type: y mandatory;\\n  background: black;\\n}\\nsection {\\n  height: 100%;\\n  scroll-snap-align: start;\\n  position: relative;\\n  overflow: hidden;\\n}\\nimg {\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n  animation: grow linear both;\\n  animation-timeline: view();\\n}\\n@keyframes grow {\\n  from { scale: 1.4; }\\n  to { scale: 1; }\\n}\\nh2 {\\n  position: absolute;\\n  left: 30px;\\n  bottom: 30px;\\n  margin: 0;\\n  font: 900 52px/1 system-ui;\\n  color: white;\\n}");', solution: `.tale {
  height: 480px;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  background: black;
}
section {
  height: 100%;
  scroll-snap-align: start;
  position: relative;
  overflow: hidden;
}
img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: grow linear both;
  animation-timeline: view();
}
@keyframes grow {
  from { scale: 1.4; }
  to { scale: 1; }
}
h2 {
  position: absolute;
  left: 30px;
  bottom: 30px;
  margin: 0;
  font: 900 52px/1 system-ui;
  color: white;
}` } },
  ],
};
