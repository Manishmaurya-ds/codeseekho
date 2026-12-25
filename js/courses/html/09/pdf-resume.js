export default {
  id: 'pdf-resume',
  title: { en: 'Project: a resume', hi: 'Project: resume' },
  blocks: [
    { en: 'A resume in two columns: dark side with contact and skills, white side with experience. A4, one page. Employers like clean pages: one accent colour, two font sizes, much space.', hi: 'Do column ka resume: dark side mein contact aur skills, safed side mein anubhav. A4, ek page. Employer ko saaf page pasand hai: ek accent rang, do font size, bahut jagah.' },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** `.sheet` is a grid with the columns `70mm 1fr`, 210mm wide and 296.8mm high.', hi: '**Step 1.** `.sheet` grid: columns `70mm 1fr`, 210mm chaudi, 296.8mm lambi.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  /* Step 1: write here */
</style>
<div class="sheet">
  <aside>
  </aside>
  <main>
  </main>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003caside>\\n  \\u003c/aside>\\n  \\u003cmain>\\n  \\u003c/main>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }
</style>
<div class="sheet">
  <aside>
  </aside>
  <main>
  </main>
</div>` } },
    { exercise: { task: { en: '**Step 2.** In the side: the picture `pics/ravi.svg` (`Portrait of Ravi Das`), an `h2` `Contact` and a paragraph with three lines: `98300 00000`, `ravi@example.com`, `Kolkata`.', hi: '**Step 2.** Side mein: picture `pics/ravi.svg` (`Portrait of Ravi Das`), `h2` `Contact` aur teen lines ka paragraph: `98300 00000`, `ravi@example.com`, `Kolkata`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }
</style>
<div class="sheet">
  <aside>
    <!-- Step 2: write here -->
  </aside>
  <main>
  </main>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003caside>\\n    \\u003cimg src=\\"pics/ravi.svg\\" alt=\\"Portrait of Ravi Das\\">\\n    \\u003ch2>Contact\\u003c/h2>\\n    \\u003cp>98300 00000\\u003cbr>ravi@example.com\\u003cbr>Kolkata\\u003c/p>\\n  \\u003c/aside>\\n  \\u003cmain>\\n  \\u003c/main>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }
</style>
<div class="sheet">
  <aside>
    <img src="pics/ravi.svg" alt="Portrait of Ravi Das">
    <h2>Contact</h2>
    <p>98300 00000<br>ravi@example.com<br>Kolkata</p>
  </aside>
  <main>
  </main>
</div>` } },
    { exercise: { task: { en: '**Step 3.** `aside`: background `#1f2a37`, text `white`, 12mm of padding. `aside img`: 40mm wide, a circle. `h2`: 13pt, colour `#f0b45a`.', hi: '**Step 3.** `aside`: background `#1f2a37`, text `white`, 12mm padding. `aside img`: 40mm chaudi, gol. `h2`: 13pt, rang `#f0b45a`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }
  /* Step 3: write here */
</style>
<div class="sheet">
  <aside>
    <img src="pics/ravi.svg" alt="Portrait of Ravi Das">
    <h2>Contact</h2>
    <p>98300 00000<br>ravi@example.com<br>Kolkata</p>
  </aside>
  <main>
  </main>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }\\n  aside { background: #1f2a37; color: white; padding: 12mm; }\\n  aside img { width: 40mm; border-radius: 50%; }\\n  h2 { font-size: 13pt; color: #f0b45a; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003caside>\\n    \\u003cimg src=\\"pics/ravi.svg\\" alt=\\"Portrait of Ravi Das\\">\\n    \\u003ch2>Contact\\u003c/h2>\\n    \\u003cp>98300 00000\\u003cbr>ravi@example.com\\u003cbr>Kolkata\\u003c/p>\\n  \\u003c/aside>\\n  \\u003cmain>\\n  \\u003c/main>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }
  aside { background: #1f2a37; color: white; padding: 12mm; }
  aside img { width: 40mm; border-radius: 50%; }
  h2 { font-size: 13pt; color: #f0b45a; }
</style>
<div class="sheet">
  <aside>
    <img src="pics/ravi.svg" alt="Portrait of Ravi Das">
    <h2>Contact</h2>
    <p>98300 00000<br>ravi@example.com<br>Kolkata</p>
  </aside>
  <main>
  </main>
</div>` } },
    { exercise: { task: { en: '**Step 4.** Add the `h2` `Skills` and two `meter`, each in its own paragraph with a text before it: `HTML ` with 90 of 100 and `Python ` with 70 of 100 (`min` 0, `max` 100, text inside `90%`, `70%`).', hi: '**Step 4.** `h2` `Skills` aur do `meter` jodo, har ek apne paragraph mein pehle text ke saath: `HTML ` 100 mein 90 aur `Python ` 100 mein 70 (`min` 0, `max` 100, andar text `90%`, `70%`).' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }
  aside { background: #1f2a37; color: white; padding: 12mm; }
  aside img { width: 40mm; border-radius: 50%; }
  h2 { font-size: 13pt; color: #f0b45a; }
</style>
<div class="sheet">
  <aside>
    <img src="pics/ravi.svg" alt="Portrait of Ravi Das">
    <h2>Contact</h2>
    <p>98300 00000<br>ravi@example.com<br>Kolkata</p>
    <!-- Step 4: write here -->
  </aside>
  <main>
  </main>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }\\n  aside { background: #1f2a37; color: white; padding: 12mm; }\\n  aside img { width: 40mm; border-radius: 50%; }\\n  h2 { font-size: 13pt; color: #f0b45a; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003caside>\\n    \\u003cimg src=\\"pics/ravi.svg\\" alt=\\"Portrait of Ravi Das\\">\\n    \\u003ch2>Contact\\u003c/h2>\\n    \\u003cp>98300 00000\\u003cbr>ravi@example.com\\u003cbr>Kolkata\\u003c/p>\\n    \\u003ch2>Skills\\u003c/h2>\\n    \\u003cp>HTML \\u003cmeter min=\\"0\\" max=\\"100\\" value=\\"90\\">90%\\u003c/meter>\\u003c/p>\\n    \\u003cp>Python \\u003cmeter min=\\"0\\" max=\\"100\\" value=\\"70\\">70%\\u003c/meter>\\u003c/p>\\n  \\u003c/aside>\\n  \\u003cmain>\\n  \\u003c/main>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }
  aside { background: #1f2a37; color: white; padding: 12mm; }
  aside img { width: 40mm; border-radius: 50%; }
  h2 { font-size: 13pt; color: #f0b45a; }
</style>
<div class="sheet">
  <aside>
    <img src="pics/ravi.svg" alt="Portrait of Ravi Das">
    <h2>Contact</h2>
    <p>98300 00000<br>ravi@example.com<br>Kolkata</p>
    <h2>Skills</h2>
    <p>HTML <meter min="0" max="100" value="90">90%</meter></p>
    <p>Python <meter min="0" max="100" value="70">70%</meter></p>
  </aside>
  <main>
  </main>
</div>` } },
    { exercise: { task: { en: '**Step 5.** `main` has 16mm of padding. `h1` is 32pt with weight 400 and no margin. `meter` is 100% wide.', hi: '**Step 5.** `main` 16mm padding. `h1` 32pt, weight 400, margin 0. `meter` 100% chauda.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }
  aside { background: #1f2a37; color: white; padding: 12mm; }
  aside img { width: 40mm; border-radius: 50%; }
  h2 { font-size: 13pt; color: #f0b45a; }
  /* Step 5: write here */
</style>
<div class="sheet">
  <aside>
    <img src="pics/ravi.svg" alt="Portrait of Ravi Das">
    <h2>Contact</h2>
    <p>98300 00000<br>ravi@example.com<br>Kolkata</p>
    <h2>Skills</h2>
    <p>HTML <meter min="0" max="100" value="90">90%</meter></p>
    <p>Python <meter min="0" max="100" value="70">70%</meter></p>
  </aside>
  <main>
  </main>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }\\n  aside { background: #1f2a37; color: white; padding: 12mm; }\\n  aside img { width: 40mm; border-radius: 50%; }\\n  h2 { font-size: 13pt; color: #f0b45a; }\\n  main { padding: 16mm; }\\n  h1 { font-size: 32pt; font-weight: 400; margin: 0; }\\n  meter { width: 100%; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003caside>\\n    \\u003cimg src=\\"pics/ravi.svg\\" alt=\\"Portrait of Ravi Das\\">\\n    \\u003ch2>Contact\\u003c/h2>\\n    \\u003cp>98300 00000\\u003cbr>ravi@example.com\\u003cbr>Kolkata\\u003c/p>\\n    \\u003ch2>Skills\\u003c/h2>\\n    \\u003cp>HTML \\u003cmeter min=\\"0\\" max=\\"100\\" value=\\"90\\">90%\\u003c/meter>\\u003c/p>\\n    \\u003cp>Python \\u003cmeter min=\\"0\\" max=\\"100\\" value=\\"70\\">70%\\u003c/meter>\\u003c/p>\\n  \\u003c/aside>\\n  \\u003cmain>\\n  \\u003c/main>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }
  aside { background: #1f2a37; color: white; padding: 12mm; }
  aside img { width: 40mm; border-radius: 50%; }
  h2 { font-size: 13pt; color: #f0b45a; }
  main { padding: 16mm; }
  h1 { font-size: 32pt; font-weight: 400; margin: 0; }
  meter { width: 100%; }
</style>
<div class="sheet">
  <aside>
    <img src="pics/ravi.svg" alt="Portrait of Ravi Das">
    <h2>Contact</h2>
    <p>98300 00000<br>ravi@example.com<br>Kolkata</p>
    <h2>Skills</h2>
    <p>HTML <meter min="0" max="100" value="90">90%</meter></p>
    <p>Python <meter min="0" max="100" value="70">70%</meter></p>
  </aside>
  <main>
  </main>
</div>` } },
    { exercise: { task: { en: '**Step 6.** In `main`: `h1` `Ravi Das`, the paragraph `Web developer`, an `h2` `Experience` and an `article` with the `h3` `Junior developer, Blue Kite`, the paragraph `2024 to today` and a list with `Built 14 shop pages` and `Made the site twice as fast`.', hi: '**Step 6.** `main` mein: `h1` `Ravi Das`, paragraph `Web developer`, `h2` `Experience` aur `article`: `h3` `Junior developer, Blue Kite`, paragraph `2024 to today`, list `Built 14 shop pages` aur `Made the site twice as fast`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }
  aside { background: #1f2a37; color: white; padding: 12mm; }
  aside img { width: 40mm; border-radius: 50%; }
  h2 { font-size: 13pt; color: #f0b45a; }
  main { padding: 16mm; }
  h1 { font-size: 32pt; font-weight: 400; margin: 0; }
  meter { width: 100%; }
</style>
<div class="sheet">
  <aside>
    <img src="pics/ravi.svg" alt="Portrait of Ravi Das">
    <h2>Contact</h2>
    <p>98300 00000<br>ravi@example.com<br>Kolkata</p>
    <h2>Skills</h2>
    <p>HTML <meter min="0" max="100" value="90">90%</meter></p>
    <p>Python <meter min="0" max="100" value="70">70%</meter></p>
  </aside>
  <main>
    <!-- Step 6: write here -->
  </main>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }\\n  aside { background: #1f2a37; color: white; padding: 12mm; }\\n  aside img { width: 40mm; border-radius: 50%; }\\n  h2 { font-size: 13pt; color: #f0b45a; }\\n  main { padding: 16mm; }\\n  h1 { font-size: 32pt; font-weight: 400; margin: 0; }\\n  meter { width: 100%; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003caside>\\n    \\u003cimg src=\\"pics/ravi.svg\\" alt=\\"Portrait of Ravi Das\\">\\n    \\u003ch2>Contact\\u003c/h2>\\n    \\u003cp>98300 00000\\u003cbr>ravi@example.com\\u003cbr>Kolkata\\u003c/p>\\n    \\u003ch2>Skills\\u003c/h2>\\n    \\u003cp>HTML \\u003cmeter min=\\"0\\" max=\\"100\\" value=\\"90\\">90%\\u003c/meter>\\u003c/p>\\n    \\u003cp>Python \\u003cmeter min=\\"0\\" max=\\"100\\" value=\\"70\\">70%\\u003c/meter>\\u003c/p>\\n  \\u003c/aside>\\n  \\u003cmain>\\n    \\u003ch1>Ravi Das\\u003c/h1>\\n    \\u003cp>Web developer\\u003c/p>\\n    \\u003ch2>Experience\\u003c/h2>\\n    \\u003carticle>\\n      \\u003ch3>Junior developer, Blue Kite\\u003c/h3>\\n      \\u003cp>2024 to today\\u003c/p>\\n      \\u003cul>\\n        \\u003cli>Built 14 shop pages\\u003c/li>\\n        \\u003cli>Made the site twice as fast\\u003c/li>\\n      \\u003c/ul>\\n    \\u003c/article>\\n  \\u003c/main>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }
  aside { background: #1f2a37; color: white; padding: 12mm; }
  aside img { width: 40mm; border-radius: 50%; }
  h2 { font-size: 13pt; color: #f0b45a; }
  main { padding: 16mm; }
  h1 { font-size: 32pt; font-weight: 400; margin: 0; }
  meter { width: 100%; }
</style>
<div class="sheet">
  <aside>
    <img src="pics/ravi.svg" alt="Portrait of Ravi Das">
    <h2>Contact</h2>
    <p>98300 00000<br>ravi@example.com<br>Kolkata</p>
    <h2>Skills</h2>
    <p>HTML <meter min="0" max="100" value="90">90%</meter></p>
    <p>Python <meter min="0" max="100" value="70">70%</meter></p>
  </aside>
  <main>
    <h1>Ravi Das</h1>
    <p>Web developer</p>
    <h2>Experience</h2>
    <article>
      <h3>Junior developer, Blue Kite</h3>
      <p>2024 to today</p>
      <ul>
        <li>Built 14 shop pages</li>
        <li>Made the site twice as fast</li>
      </ul>
    </article>
  </main>
</div>` } },
    { exercise: { task: { en: '**Step 7.** `article` has a line on the left (`2px solid #f0b45a`), 6mm of padding on the left and is never cut in two. `h3` has no margin (`0`).', hi: '**Step 7.** `article` ke left line (`2px solid #f0b45a`), left 6mm padding, kabhi do mein na kate. `h3` margin `0`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }
  aside { background: #1f2a37; color: white; padding: 12mm; }
  aside img { width: 40mm; border-radius: 50%; }
  h2 { font-size: 13pt; color: #f0b45a; }
  main { padding: 16mm; }
  h1 { font-size: 32pt; font-weight: 400; margin: 0; }
  meter { width: 100%; }
  /* Step 7: write here */
</style>
<div class="sheet">
  <aside>
    <img src="pics/ravi.svg" alt="Portrait of Ravi Das">
    <h2>Contact</h2>
    <p>98300 00000<br>ravi@example.com<br>Kolkata</p>
    <h2>Skills</h2>
    <p>HTML <meter min="0" max="100" value="90">90%</meter></p>
    <p>Python <meter min="0" max="100" value="70">70%</meter></p>
  </aside>
  <main>
    <h1>Ravi Das</h1>
    <p>Web developer</p>
    <h2>Experience</h2>
    <article>
      <h3>Junior developer, Blue Kite</h3>
      <p>2024 to today</p>
      <ul>
        <li>Built 14 shop pages</li>
        <li>Made the site twice as fast</li>
      </ul>
    </article>
  </main>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }\\n  aside { background: #1f2a37; color: white; padding: 12mm; }\\n  aside img { width: 40mm; border-radius: 50%; }\\n  h2 { font-size: 13pt; color: #f0b45a; }\\n  main { padding: 16mm; }\\n  h1 { font-size: 32pt; font-weight: 400; margin: 0; }\\n  meter { width: 100%; }\\n  article { border-left: 2px solid #f0b45a; padding-left: 6mm; break-inside: avoid; }\\n  h3 { margin: 0; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003caside>\\n    \\u003cimg src=\\"pics/ravi.svg\\" alt=\\"Portrait of Ravi Das\\">\\n    \\u003ch2>Contact\\u003c/h2>\\n    \\u003cp>98300 00000\\u003cbr>ravi@example.com\\u003cbr>Kolkata\\u003c/p>\\n    \\u003ch2>Skills\\u003c/h2>\\n    \\u003cp>HTML \\u003cmeter min=\\"0\\" max=\\"100\\" value=\\"90\\">90%\\u003c/meter>\\u003c/p>\\n    \\u003cp>Python \\u003cmeter min=\\"0\\" max=\\"100\\" value=\\"70\\">70%\\u003c/meter>\\u003c/p>\\n  \\u003c/aside>\\n  \\u003cmain>\\n    \\u003ch1>Ravi Das\\u003c/h1>\\n    \\u003cp>Web developer\\u003c/p>\\n    \\u003ch2>Experience\\u003c/h2>\\n    \\u003carticle>\\n      \\u003ch3>Junior developer, Blue Kite\\u003c/h3>\\n      \\u003cp>2024 to today\\u003c/p>\\n      \\u003cul>\\n        \\u003cli>Built 14 shop pages\\u003c/li>\\n        \\u003cli>Made the site twice as fast\\u003c/li>\\n      \\u003c/ul>\\n    \\u003c/article>\\n  \\u003c/main>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }
  aside { background: #1f2a37; color: white; padding: 12mm; }
  aside img { width: 40mm; border-radius: 50%; }
  h2 { font-size: 13pt; color: #f0b45a; }
  main { padding: 16mm; }
  h1 { font-size: 32pt; font-weight: 400; margin: 0; }
  meter { width: 100%; }
  article { border-left: 2px solid #f0b45a; padding-left: 6mm; break-inside: avoid; }
  h3 { margin: 0; }
</style>
<div class="sheet">
  <aside>
    <img src="pics/ravi.svg" alt="Portrait of Ravi Das">
    <h2>Contact</h2>
    <p>98300 00000<br>ravi@example.com<br>Kolkata</p>
    <h2>Skills</h2>
    <p>HTML <meter min="0" max="100" value="90">90%</meter></p>
    <p>Python <meter min="0" max="100" value="70">70%</meter></p>
  </aside>
  <main>
    <h1>Ravi Das</h1>
    <p>Web developer</p>
    <h2>Experience</h2>
    <article>
      <h3>Junior developer, Blue Kite</h3>
      <p>2024 to today</p>
      <ul>
        <li>Built 14 shop pages</li>
        <li>Made the site twice as fast</li>
      </ul>
    </article>
  </main>
</div>` } },
    { exercise: { task: { en: '**Step 8.** Add the `h2` `Education` and an `article` with the `h3` `BSc Computer Science` and the paragraph `Calcutta University, 2021 to 2024`.', hi: '**Step 8.** `h2` `Education` aur `article` jodo: `h3` `BSc Computer Science`, paragraph `Calcutta University, 2021 to 2024`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }
  aside { background: #1f2a37; color: white; padding: 12mm; }
  aside img { width: 40mm; border-radius: 50%; }
  h2 { font-size: 13pt; color: #f0b45a; }
  main { padding: 16mm; }
  h1 { font-size: 32pt; font-weight: 400; margin: 0; }
  meter { width: 100%; }
  article { border-left: 2px solid #f0b45a; padding-left: 6mm; break-inside: avoid; }
  h3 { margin: 0; }
</style>
<div class="sheet">
  <aside>
    <img src="pics/ravi.svg" alt="Portrait of Ravi Das">
    <h2>Contact</h2>
    <p>98300 00000<br>ravi@example.com<br>Kolkata</p>
    <h2>Skills</h2>
    <p>HTML <meter min="0" max="100" value="90">90%</meter></p>
    <p>Python <meter min="0" max="100" value="70">70%</meter></p>
  </aside>
  <main>
    <h1>Ravi Das</h1>
    <p>Web developer</p>
    <h2>Experience</h2>
    <article>
      <h3>Junior developer, Blue Kite</h3>
      <p>2024 to today</p>
      <ul>
        <li>Built 14 shop pages</li>
        <li>Made the site twice as fast</li>
      </ul>
    </article>
    <!-- Step 8: write here -->
  </main>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }\\n  aside { background: #1f2a37; color: white; padding: 12mm; }\\n  aside img { width: 40mm; border-radius: 50%; }\\n  h2 { font-size: 13pt; color: #f0b45a; }\\n  main { padding: 16mm; }\\n  h1 { font-size: 32pt; font-weight: 400; margin: 0; }\\n  meter { width: 100%; }\\n  article { border-left: 2px solid #f0b45a; padding-left: 6mm; break-inside: avoid; }\\n  h3 { margin: 0; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003caside>\\n    \\u003cimg src=\\"pics/ravi.svg\\" alt=\\"Portrait of Ravi Das\\">\\n    \\u003ch2>Contact\\u003c/h2>\\n    \\u003cp>98300 00000\\u003cbr>ravi@example.com\\u003cbr>Kolkata\\u003c/p>\\n    \\u003ch2>Skills\\u003c/h2>\\n    \\u003cp>HTML \\u003cmeter min=\\"0\\" max=\\"100\\" value=\\"90\\">90%\\u003c/meter>\\u003c/p>\\n    \\u003cp>Python \\u003cmeter min=\\"0\\" max=\\"100\\" value=\\"70\\">70%\\u003c/meter>\\u003c/p>\\n  \\u003c/aside>\\n  \\u003cmain>\\n    \\u003ch1>Ravi Das\\u003c/h1>\\n    \\u003cp>Web developer\\u003c/p>\\n    \\u003ch2>Experience\\u003c/h2>\\n    \\u003carticle>\\n      \\u003ch3>Junior developer, Blue Kite\\u003c/h3>\\n      \\u003cp>2024 to today\\u003c/p>\\n      \\u003cul>\\n        \\u003cli>Built 14 shop pages\\u003c/li>\\n        \\u003cli>Made the site twice as fast\\u003c/li>\\n      \\u003c/ul>\\n    \\u003c/article>\\n    \\u003ch2>Education\\u003c/h2>\\n    \\u003carticle>\\n      \\u003ch3>BSc Computer Science\\u003c/h3>\\n      \\u003cp>Calcutta University, 2021 to 2024\\u003c/p>\\n    \\u003c/article>\\n  \\u003c/main>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.55 system-ui, sans-serif; }
  @media screen { .sheet { zoom: 0.43; } }
  .sheet { display: grid; grid-template-columns: 70mm 1fr; width: 210mm; height: 296.8mm; }
  aside { background: #1f2a37; color: white; padding: 12mm; }
  aside img { width: 40mm; border-radius: 50%; }
  h2 { font-size: 13pt; color: #f0b45a; }
  main { padding: 16mm; }
  h1 { font-size: 32pt; font-weight: 400; margin: 0; }
  meter { width: 100%; }
  article { border-left: 2px solid #f0b45a; padding-left: 6mm; break-inside: avoid; }
  h3 { margin: 0; }
</style>
<div class="sheet">
  <aside>
    <img src="pics/ravi.svg" alt="Portrait of Ravi Das">
    <h2>Contact</h2>
    <p>98300 00000<br>ravi@example.com<br>Kolkata</p>
    <h2>Skills</h2>
    <p>HTML <meter min="0" max="100" value="90">90%</meter></p>
    <p>Python <meter min="0" max="100" value="70">70%</meter></p>
  </aside>
  <main>
    <h1>Ravi Das</h1>
    <p>Web developer</p>
    <h2>Experience</h2>
    <article>
      <h3>Junior developer, Blue Kite</h3>
      <p>2024 to today</p>
      <ul>
        <li>Built 14 shop pages</li>
        <li>Made the site twice as fast</li>
      </ul>
    </article>
    <h2>Education</h2>
    <article>
      <h3>BSc Computer Science</h3>
      <p>Calcutta University, 2021 to 2024</p>
    </article>
  </main>
</div>` } },
    { tip: { en: 'Many companies read resumes with a program first. Such a program reads real text, so never put your name or skills into a picture. The PDF from the browser contains real text: you can select and search it.', hi: 'Bahut companies pehle program se resume padhti hain. Aisa program asli text padhta hai, isliye naam ya skills picture mein mat daalo. Browser ka PDF asli text rakhta hai: select aur search ho sakta hai.' } },
    { exercise: { task: { en: 'Your own resume on one A4 page: `@page` A4, a `.sheet` with two columns (`grid` or `flex`), `h1` with your name, at least three `h2`, a list with at least three skills, mail and phone as links, at least two `article` that are never cut.', hi: 'Ek A4 page par apna resume: `@page` A4, do column wali `.sheet` (`grid` ya `flex`), `h1` mein naam, kam se kam teen `h2`, kam se kam teen skills ki list, mail aur phone links, kam se kam do `article` jo kabhi na katein.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck([["src:/@page\\\\s*\\\\{[^}]*A4/i","@page needs size: A4.","@page mein size: A4 chahiye."],".sheet h1*1","h2*3+","li*3+","article*2+","a[href^=\\"mailto:\\"]","a[href^=\\"tel:\\"]",["src:/break-inside\\\\s*:\\\\s*avoid/","Use break-inside: avoid for the articles.","Articles ke liye break-inside: avoid use karo."],["js:/grid|flex/.test(getComputedStyle($('.sheet')).display)",".sheet should be a grid or a flex box.",".sheet grid ya flex box ho."]]);`, solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 Georgia, serif; }
  .sheet { display: grid; grid-template-columns: 1fr 65mm; width: 210mm; height: 296.8mm; }
  main, aside { padding: 15mm; }
  aside { background: #f1ece3; }
  article { break-inside: avoid; }
  @media screen { .sheet { zoom: 0.43; } }
</style>
<div class="sheet">
  <main>
    <h1>Meher Khan</h1>
    <h2>Work</h2>
    <article><h3>Illustrator</h3><p>Children's books since 2022</p></article>
    <h2>School</h2>
    <article><h3>Diploma in Design</h3><p>Pune, 2021</p></article>
  </main>
  <aside>
    <h2>Skills</h2>
    <ul><li>Drawing</li><li>Layout</li><li>HTML</li></ul>
    <p><a href="mailto:meher@example.com">meher@example.com</a></p>
    <p><a href="tel:+919800000001">98000 00001</a></p>
  </aside>
</div>` } },
  ],
};
