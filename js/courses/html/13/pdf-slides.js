export default {
  id: 'pdf-slides',
  title: { en: 'Slides: a presentation that is also a PDF', hi: 'Slides: presentation jo PDF bhi hai' },
  blocks: [
    { en: 'A presentation is a PDF with wide pages. In HTML you get both from one file: on the screen the slides snap from one to the next, in print every slide is a page of 16 to 9. No program to buy, and the text is still text.', hi: 'Presentation chaude page wala PDF hai. HTML mein ek hi file se dono milte hain: screen par slides ek ke baad ek chipakti hain, print mein har slide 16:9 ka page. Koi program khareedna nahi, aur text text hi rehta hai.' },
    { result: 6 },
    { exercise: { task: { en: '**Step 1.** The paper of a slide: `@page` with the size `1280px 720px` and no margin.', hi: '**Step 1.** Slide ka kaagaz: `@page` size `1280px 720px`, margin 0.' }, starter: `<style>
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }
  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }
  /* Step 1: write here */
</style>`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }\\n  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }\\n  @page { size: 1280px 720px; margin: 0; }\\n\\u003c/style>");', solution: `<style>
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }
  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }
  @page { size: 1280px 720px; margin: 0; }
</style>` } },
    { exercise: { task: { en: '**Step 2.** `.slide`: 100% wide, shape 16 to 9, 7% of padding, a grid with `align-content: center` and a gap of 24 pixels, hides what sticks out, starts a new page after itself.', hi: '**Step 2.** `.slide`: 100% chauda, aakaar 16 se 9, padding 7%, grid, `align-content: center`, gap 24 pixel, bahar ka hissa chhupaye, apne baad naya page.' }, starter: `<style>
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }
  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }
  @page { size: 1280px 720px; margin: 0; }
  /* Step 2: write here */
</style>`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }\\n  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }\\n  @page { size: 1280px 720px; margin: 0; }\\n  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }\\n\\u003c/style>");', solution: `<style>
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }
  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }
  @page { size: 1280px 720px; margin: 0; }
  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }
</style>` } },
    { exercise: { task: { en: '**Step 3.** Slide 1: a `section` with the classes `slide` and `title`, the `h1` `Water for Wadgaon` and the paragraph `A plan in six slides`.', hi: '**Step 3.** Slide 1: `slide` aur `title` classes ka `section`, `h1` `Water for Wadgaon`, paragraph `A plan in six slides`.' }, starter: `<style>
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }
  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }
  @page { size: 1280px 720px; margin: 0; }
  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }
</style>
<!-- Step 3: write here -->`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }\\n  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }\\n  @page { size: 1280px 720px; margin: 0; }\\n  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }\\n\\u003c/style>\\n\\u003csection class=\\"slide title\\">\\n  \\u003ch1>Water for Wadgaon\\u003c/h1>\\n  \\u003cp>A plan in six slides\\u003c/p>\\n\\u003c/section>");', solution: `<style>
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }
  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }
  @page { size: 1280px 720px; margin: 0; }
  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }
</style>
<section class="slide title">
  <h1>Water for Wadgaon</h1>
  <p>A plan in six slides</p>
</section>` } },
    { exercise: { task: { en: '**Step 4.** `.title`: text `white`, background: the shade `linear-gradient(90deg, #06283d, transparent)` over `photos/sea.jpg`, centred, `cover`. `h1` has the size `9vw`, `h2` `5vw`.', hi: '**Step 4.** `.title`: text `white`, background: chhaya `linear-gradient(90deg, #06283d, transparent)`, neeche `photos/sea.jpg`, beech, `cover`. `h1` size `9vw`, `h2` `5vw`.' }, starter: `<style>
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }
  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }
  @page { size: 1280px 720px; margin: 0; }
  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }
  /* Step 4: write here */
</style>
<section class="slide title">
  <h1>Water for Wadgaon</h1>
  <p>A plan in six slides</p>
</section>`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }\\n  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }\\n  @page { size: 1280px 720px; margin: 0; }\\n  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }\\n  .title { color: white; background: linear-gradient(90deg, #06283d, transparent), url(photos/sea.jpg) center / cover; }\\n  h1 { font-size: 9vw; }\\n  h2 { font-size: 5vw; }\\n\\u003c/style>\\n\\u003csection class=\\"slide title\\">\\n  \\u003ch1>Water for Wadgaon\\u003c/h1>\\n  \\u003cp>A plan in six slides\\u003c/p>\\n\\u003c/section>");', solution: `<style>
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }
  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }
  @page { size: 1280px 720px; margin: 0; }
  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }
  .title { color: white; background: linear-gradient(90deg, #06283d, transparent), url(photos/sea.jpg) center / cover; }
  h1 { font-size: 9vw; }
  h2 { font-size: 5vw; }
</style>
<section class="slide title">
  <h1>Water for Wadgaon</h1>
  <p>A plan in six slides</p>
</section>` } },
    { exercise: { task: { en: '**Step 5.** Slide 2, one number: a `section` with the classes `slide` and `number`, a `strong` `3 km` and the paragraph `is the way to the next well`.', hi: '**Step 5.** Slide 2, ek number: `slide` aur `number` classes ka `section`, `strong` `3 km`, paragraph `is the way to the next well`.' }, starter: `<style>
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }
  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }
  @page { size: 1280px 720px; margin: 0; }
  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }
  .title { color: white; background: linear-gradient(90deg, #06283d, transparent), url(photos/sea.jpg) center / cover; }
  h1 { font-size: 9vw; }
  h2 { font-size: 5vw; }
</style>
<section class="slide title">
  <h1>Water for Wadgaon</h1>
  <p>A plan in six slides</p>
</section>
<!-- Step 5: write here -->`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }\\n  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }\\n  @page { size: 1280px 720px; margin: 0; }\\n  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }\\n  .title { color: white; background: linear-gradient(90deg, #06283d, transparent), url(photos/sea.jpg) center / cover; }\\n  h1 { font-size: 9vw; }\\n  h2 { font-size: 5vw; }\\n\\u003c/style>\\n\\u003csection class=\\"slide title\\">\\n  \\u003ch1>Water for Wadgaon\\u003c/h1>\\n  \\u003cp>A plan in six slides\\u003c/p>\\n\\u003c/section>\\n\\u003csection class=\\"slide number\\">\\n  \\u003cstrong>3 km\\u003c/strong>\\n  \\u003cp>is the way to the next well\\u003c/p>\\n\\u003c/section>");', solution: `<style>
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }
  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }
  @page { size: 1280px 720px; margin: 0; }
  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }
  .title { color: white; background: linear-gradient(90deg, #06283d, transparent), url(photos/sea.jpg) center / cover; }
  h1 { font-size: 9vw; }
  h2 { font-size: 5vw; }
</style>
<section class="slide title">
  <h1>Water for Wadgaon</h1>
  <p>A plan in six slides</p>
</section>
<section class="slide number">
  <strong>3 km</strong>
  <p>is the way to the next well</p>
</section>` } },
    { exercise: { task: { en: '**Step 6.** `.number`: background `#ffd166`, text `#06283d`, centred text. `.number strong`: size `20vw`, line height 1.', hi: '**Step 6.** `.number`: background `#ffd166`, text `#06283d`, text beech. `.number strong`: size `20vw`, line height 1.' }, starter: `<style>
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }
  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }
  @page { size: 1280px 720px; margin: 0; }
  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }
  .title { color: white; background: linear-gradient(90deg, #06283d, transparent), url(photos/sea.jpg) center / cover; }
  h1 { font-size: 9vw; }
  h2 { font-size: 5vw; }
  /* Step 6: write here */
</style>
<section class="slide title">
  <h1>Water for Wadgaon</h1>
  <p>A plan in six slides</p>
</section>
<section class="slide number">
  <strong>3 km</strong>
  <p>is the way to the next well</p>
</section>`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }\\n  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }\\n  @page { size: 1280px 720px; margin: 0; }\\n  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }\\n  .title { color: white; background: linear-gradient(90deg, #06283d, transparent), url(photos/sea.jpg) center / cover; }\\n  h1 { font-size: 9vw; }\\n  h2 { font-size: 5vw; }\\n  .number { background: #ffd166; color: #06283d; text-align: center; }\\n  .number strong { font-size: 20vw; line-height: 1; }\\n\\u003c/style>\\n\\u003csection class=\\"slide title\\">\\n  \\u003ch1>Water for Wadgaon\\u003c/h1>\\n  \\u003cp>A plan in six slides\\u003c/p>\\n\\u003c/section>\\n\\u003csection class=\\"slide number\\">\\n  \\u003cstrong>3 km\\u003c/strong>\\n  \\u003cp>is the way to the next well\\u003c/p>\\n\\u003c/section>");', solution: `<style>
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }
  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }
  @page { size: 1280px 720px; margin: 0; }
  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }
  .title { color: white; background: linear-gradient(90deg, #06283d, transparent), url(photos/sea.jpg) center / cover; }
  h1 { font-size: 9vw; }
  h2 { font-size: 5vw; }
  .number { background: #ffd166; color: #06283d; text-align: center; }
  .number strong { font-size: 20vw; line-height: 1; }
</style>
<section class="slide title">
  <h1>Water for Wadgaon</h1>
  <p>A plan in six slides</p>
</section>
<section class="slide number">
  <strong>3 km</strong>
  <p>is the way to the next well</p>
</section>` } },
    { exercise: { task: { en: '**Step 7.** Slide 3, the plan: a `section` with the class `slide`, the `h2` `The plan` and an `ol` with `Dig in March`, `Pump in April`, `Clean water in May`.', hi: '**Step 7.** Slide 3, plan: class `slide` ka `section`, `h2` `The plan`, `ol` mein `Dig in March`, `Pump in April`, `Clean water in May`.' }, starter: `<style>
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }
  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }
  @page { size: 1280px 720px; margin: 0; }
  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }
  .title { color: white; background: linear-gradient(90deg, #06283d, transparent), url(photos/sea.jpg) center / cover; }
  h1 { font-size: 9vw; }
  h2 { font-size: 5vw; }
  .number { background: #ffd166; color: #06283d; text-align: center; }
  .number strong { font-size: 20vw; line-height: 1; }
</style>
<section class="slide title">
  <h1>Water for Wadgaon</h1>
  <p>A plan in six slides</p>
</section>
<section class="slide number">
  <strong>3 km</strong>
  <p>is the way to the next well</p>
</section>
<!-- Step 7: write here -->`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }\\n  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }\\n  @page { size: 1280px 720px; margin: 0; }\\n  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }\\n  .title { color: white; background: linear-gradient(90deg, #06283d, transparent), url(photos/sea.jpg) center / cover; }\\n  h1 { font-size: 9vw; }\\n  h2 { font-size: 5vw; }\\n  .number { background: #ffd166; color: #06283d; text-align: center; }\\n  .number strong { font-size: 20vw; line-height: 1; }\\n\\u003c/style>\\n\\u003csection class=\\"slide title\\">\\n  \\u003ch1>Water for Wadgaon\\u003c/h1>\\n  \\u003cp>A plan in six slides\\u003c/p>\\n\\u003c/section>\\n\\u003csection class=\\"slide number\\">\\n  \\u003cstrong>3 km\\u003c/strong>\\n  \\u003cp>is the way to the next well\\u003c/p>\\n\\u003c/section>\\n\\u003csection class=\\"slide\\">\\n  \\u003ch2>The plan\\u003c/h2>\\n  \\u003col>\\n    \\u003cli>Dig in March\\u003c/li>\\n    \\u003cli>Pump in April\\u003c/li>\\n    \\u003cli>Clean water in May\\u003c/li>\\n  \\u003c/ol>\\n\\u003c/section>");', solution: `<style>
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 22px/1.5 system-ui, sans-serif; }
  h1, h2 { margin: 0; line-height: 1.05; letter-spacing: -0.02em; }
  @page { size: 1280px 720px; margin: 0; }
  .slide { width: 100%; aspect-ratio: 16 / 9; padding: 7%; display: grid; align-content: center; gap: 24px; overflow: hidden; break-after: page; }
  .title { color: white; background: linear-gradient(90deg, #06283d, transparent), url(photos/sea.jpg) center / cover; }
  h1 { font-size: 9vw; }
  h2 { font-size: 5vw; }
  .number { background: #ffd166; color: #06283d; text-align: center; }
  .number strong { font-size: 20vw; line-height: 1; }
</style>
<section class="slide title">
  <h1>Water for Wadgaon</h1>
  <p>A plan in six slides</p>
</section>
<section class="slide number">
  <strong>3 km</strong>
  <p>is the way to the next well</p>
</section>
<section class="slide">
  <h2>The plan</h2>
  <ol>
    <li>Dig in March</li>
    <li>Pump in April</li>
    <li>Clean water in May</li>
  </ol>
</section>` } },
    { exercise: { task: { en: 'On the screen the slides should snap: in `@media screen`, `html` gets `scroll-snap-type: y mandatory` and `.slide` gets `scroll-snap-align: start`.', hi: 'Screen par slides chipkein: `@media screen` mein `html` ko `scroll-snap-type: y mandatory`, `.slide` ko `scroll-snap-align: start`.' }, starter: `<section class="slide">One</section>
<section class="slide">Two</section>`, test: 'return same("\\u003cstyle>\\n  @media screen {\\n    html { scroll-snap-type: y mandatory; }\\n    .slide { scroll-snap-align: start; }\\n  }\\n\\u003c/style>\\n\\u003csection class=\\"slide\\">One\\u003c/section>\\n\\u003csection class=\\"slide\\">Two\\u003c/section>");', solution: `<style>
  @media screen {
    html { scroll-snap-type: y mandatory; }
    .slide { scroll-snap-align: start; }
  }
</style>
<section class="slide">One</section>
<section class="slide">Two</section>` } },
    { exercise: { task: { en: 'The arrow keys: `ArrowRight` shows the next slide, `ArrowLeft` the one before, never beyond the first or last. `show()` already shows slide number `at`.', hi: 'Arrow keys: `ArrowRight` agli slide, `ArrowLeft` pichhli, pehli aur aakhri se aage kabhi nahi. `show()` number `at` wali slide pehle se dikhata hai.' }, starter: `<p class="slide">One</p>
<p class="slide">Two</p>
<p class="slide">Three</p>
<script>
  const slides = document.querySelectorAll('.slide');
  let at = 0;
  function show() { slides.forEach((s, i) => { s.hidden = i !== at; }); }
  show();

</script>`, test: `return ck([["js:(() => { const k = (key) => document.body.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true })); k('ArrowRight'); return !$$('.slide')[1].hidden && $$('.slide')[0].hidden; })()","ArrowRight should show slide Two.","ArrowRight se slide Two dikhe."],["js:(() => { const k = (key) => document.body.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true })); k('ArrowRight'); k('ArrowRight'); k('ArrowRight'); return !$$('.slide')[2].hidden; })()","At the last slide ArrowRight does nothing.","Aakhri slide par ArrowRight kuch na kare."],["js:(() => { const k = (key) => document.body.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true })); k('ArrowLeft'); k('ArrowLeft'); k('ArrowLeft'); k('ArrowLeft'); return !$$('.slide')[0].hidden; })()","ArrowLeft goes back to slide One and stops there.","ArrowLeft slide One tak wapas aaye aur wahin ruke."]]);`, solution: `<p class="slide">One</p>
<p class="slide">Two</p>
<p class="slide">Three</p>
<script>
  const slides = document.querySelectorAll('.slide');
  let at = 0;
  function show() { slides.forEach((s, i) => { s.hidden = i !== at; }); }
  show();
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && at < slides.length - 1) at++;
    if (e.key === 'ArrowLeft' && at > 0) at--;
    show();
  });
</script>` } },
    { exercise: { task: { en: 'Notes for the speaker: an `aside` with the class `note` and the text `Ask who has walked for water.` It is shown on the screen, but never printed.', hi: 'Bolne wale ke notes: class `note` ka `aside`, text `Ask who has walked for water.` Screen par dikhe, print mein kabhi nahi.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  @media print { .note { display: none; } }\\n\\u003c/style>\\n\\u003caside class=\\"note\\">Ask who has walked for water.\\u003c/aside>");', solution: `<style>
  @media print { .note { display: none; } }
</style>
<aside class="note">Ask who has walked for water.</aside>` } },
  ],
};
