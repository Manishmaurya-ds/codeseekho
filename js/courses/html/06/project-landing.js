export default {
  id: 'project-landing',
  title: { en: 'Project: a landing page', hi: 'Project: landing page' },
  blocks: [
    { en: 'A landing page has one goal: the visitor should do one thing, for example book a place. The usual order: top bar, big headline with a button, three reasons, a voice from a customer, a last button, footer.', hi: 'Landing page ka ek hi maqsad hota hai: visitor ek kaam kare, jaise booking. Aam order: top bar, button wali badi headline, teen wajah, customer ki baat, aakhri button, footer.' },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Write the top bar: a `header` with the class `top`, in it a `strong` `Kite Coding` and a `nav` with the links `Courses` (`#why`) and `Join` (`#join`).', hi: '**Step 1.** Top bar likho: class `top` wala `header`, usme `strong` `Kite Coding` aur `nav` mein links `Courses` (`#why`) aur `Join` (`#join`).' }, starter: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
</style>
<!-- Step 1: write here -->`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; }\\n  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }\\n\\u003c/style>\\n\\u003cheader class=\\"top\\">\\n  \\u003cstrong>Kite Coding\\u003c/strong>\\n  \\u003cnav>\\u003ca href=\\"#why\\">Courses\\u003c/a> \\u003ca href=\\"#join\\">Join\\u003c/a>\\u003c/nav>\\n\\u003c/header>");', solution: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
</style>
<header class="top">
  <strong>Kite Coding</strong>
  <nav><a href="#why">Courses</a> <a href="#join">Join</a></nav>
</header>` } },
    { exercise: { task: { en: '**Step 2.** `.top` is a flex box: parts at the edges, same height, 18 pixels of padding.', hi: '**Step 2.** `.top` flex box: hisse kinaaron par, ek height, 18 pixel padding.' }, starter: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
  /* Step 2: write here */
</style>
<header class="top">
  <strong>Kite Coding</strong>
  <nav><a href="#why">Courses</a> <a href="#join">Join</a></nav>
</header>`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; }\\n  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }\\n  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }\\n\\u003c/style>\\n\\u003cheader class=\\"top\\">\\n  \\u003cstrong>Kite Coding\\u003c/strong>\\n  \\u003cnav>\\u003ca href=\\"#why\\">Courses\\u003c/a> \\u003ca href=\\"#join\\">Join\\u003c/a>\\u003c/nav>\\n\\u003c/header>");', solution: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }
</style>
<header class="top">
  <strong>Kite Coding</strong>
  <nav><a href="#why">Courses</a> <a href="#join">Join</a></nav>
</header>` } },
    { exercise: { task: { en: '**Step 3.** Write the hero: a `section` with the class `hero`, the `h1` `Learn to code in your own language`, the paragraph `Thirty minutes a day are enough.` and the link `Start free` to `#join` with the class `btn`.', hi: '**Step 3.** Hero likho: class `hero` wala `section`, `h1` `Learn to code in your own language`, paragraph `Thirty minutes a day are enough.` aur `#join` ka link `Start free`, class `btn`.' }, starter: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }
</style>
<header class="top">
  <strong>Kite Coding</strong>
  <nav><a href="#why">Courses</a> <a href="#join">Join</a></nav>
</header>
<!-- Step 3: write here -->`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; }\\n  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }\\n  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }\\n\\u003c/style>\\n\\u003cheader class=\\"top\\">\\n  \\u003cstrong>Kite Coding\\u003c/strong>\\n  \\u003cnav>\\u003ca href=\\"#why\\">Courses\\u003c/a> \\u003ca href=\\"#join\\">Join\\u003c/a>\\u003c/nav>\\n\\u003c/header>\\n\\u003csection class=\\"hero\\">\\n  \\u003ch1>Learn to code in your own language\\u003c/h1>\\n  \\u003cp>Thirty minutes a day are enough.\\u003c/p>\\n  \\u003ca class=\\"btn\\" href=\\"#join\\">Start free\\u003c/a>\\n\\u003c/section>");', solution: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }
</style>
<header class="top">
  <strong>Kite Coding</strong>
  <nav><a href="#why">Courses</a> <a href="#join">Join</a></nav>
</header>
<section class="hero">
  <h1>Learn to code in your own language</h1>
  <p>Thirty minutes a day are enough.</p>
  <a class="btn" href="#join">Start free</a>
</section>` } },
    { exercise: { task: { en: '**Step 4.** `.hero`: centred text, 90 pixels of padding above and below, 20 at the sides, background `linear-gradient(135deg, #0f2027, #2c5364)`, text `white`. `.hero h1`: size `clamp(32px, 7vw, 64px)`, margin 0. `.btn`: `inline-block`, padding 16 and 34 pixels, background `#ffc14d`, text `#1d2a2f`, corners 999 pixels, no underline.', hi: '**Step 4.** `.hero`: text beech mein, upar-neeche 90 aur side 20 pixel padding, background `linear-gradient(135deg, #0f2027, #2c5364)`, text `white`. `.hero h1`: size `clamp(32px, 7vw, 64px)`, margin 0. `.btn`: `inline-block`, padding 16 aur 34 pixel, background `#ffc14d`, text `#1d2a2f`, kone 999 pixel, underline nahi.' }, starter: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }
  /* Step 4: write here */
</style>
<header class="top">
  <strong>Kite Coding</strong>
  <nav><a href="#why">Courses</a> <a href="#join">Join</a></nav>
</header>
<section class="hero">
  <h1>Learn to code in your own language</h1>
  <p>Thirty minutes a day are enough.</p>
  <a class="btn" href="#join">Start free</a>
</section>`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; }\\n  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }\\n  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }\\n  .hero { text-align: center; padding: 90px 20px; background: linear-gradient(135deg, #0f2027, #2c5364); color: white; }\\n  .hero h1 { font-size: clamp(32px, 7vw, 64px); margin: 0; }\\n  .btn { display: inline-block; padding: 16px 34px; background: #ffc14d; color: #1d2a2f; border-radius: 999px; text-decoration: none; }\\n\\u003c/style>\\n\\u003cheader class=\\"top\\">\\n  \\u003cstrong>Kite Coding\\u003c/strong>\\n  \\u003cnav>\\u003ca href=\\"#why\\">Courses\\u003c/a> \\u003ca href=\\"#join\\">Join\\u003c/a>\\u003c/nav>\\n\\u003c/header>\\n\\u003csection class=\\"hero\\">\\n  \\u003ch1>Learn to code in your own language\\u003c/h1>\\n  \\u003cp>Thirty minutes a day are enough.\\u003c/p>\\n  \\u003ca class=\\"btn\\" href=\\"#join\\">Start free\\u003c/a>\\n\\u003c/section>");', solution: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }
  .hero { text-align: center; padding: 90px 20px; background: linear-gradient(135deg, #0f2027, #2c5364); color: white; }
  .hero h1 { font-size: clamp(32px, 7vw, 64px); margin: 0; }
  .btn { display: inline-block; padding: 16px 34px; background: #ffc14d; color: #1d2a2f; border-radius: 999px; text-decoration: none; }
</style>
<header class="top">
  <strong>Kite Coding</strong>
  <nav><a href="#why">Courses</a> <a href="#join">Join</a></nav>
</header>
<section class="hero">
  <h1>Learn to code in your own language</h1>
  <p>Thirty minutes a day are enough.</p>
  <a class="btn" href="#join">Start free</a>
</section>` } },
    { exercise: { task: { en: '**Step 5.** Write three reasons: a `section` with the id `why`, inside it three `article`, each with an `h2` and a paragraph: `Simple` / `One small idea at a time.`, `Useful` / `You build real pages.`, `Free` / `No card, no trick.`', hi: '**Step 5.** Teen wajah likho: id `why` wala `section`, usme teen `article`, har ek mein `h2` aur paragraph: `Simple` / `One small idea at a time.`, `Useful` / `You build real pages.`, `Free` / `No card, no trick.`' }, starter: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }
  .hero { text-align: center; padding: 90px 20px; background: linear-gradient(135deg, #0f2027, #2c5364); color: white; }
  .hero h1 { font-size: clamp(32px, 7vw, 64px); margin: 0; }
  .btn { display: inline-block; padding: 16px 34px; background: #ffc14d; color: #1d2a2f; border-radius: 999px; text-decoration: none; }
</style>
<header class="top">
  <strong>Kite Coding</strong>
  <nav><a href="#why">Courses</a> <a href="#join">Join</a></nav>
</header>
<section class="hero">
  <h1>Learn to code in your own language</h1>
  <p>Thirty minutes a day are enough.</p>
  <a class="btn" href="#join">Start free</a>
</section>
<!-- Step 5: write here -->`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; }\\n  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }\\n  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }\\n  .hero { text-align: center; padding: 90px 20px; background: linear-gradient(135deg, #0f2027, #2c5364); color: white; }\\n  .hero h1 { font-size: clamp(32px, 7vw, 64px); margin: 0; }\\n  .btn { display: inline-block; padding: 16px 34px; background: #ffc14d; color: #1d2a2f; border-radius: 999px; text-decoration: none; }\\n\\u003c/style>\\n\\u003cheader class=\\"top\\">\\n  \\u003cstrong>Kite Coding\\u003c/strong>\\n  \\u003cnav>\\u003ca href=\\"#why\\">Courses\\u003c/a> \\u003ca href=\\"#join\\">Join\\u003c/a>\\u003c/nav>\\n\\u003c/header>\\n\\u003csection class=\\"hero\\">\\n  \\u003ch1>Learn to code in your own language\\u003c/h1>\\n  \\u003cp>Thirty minutes a day are enough.\\u003c/p>\\n  \\u003ca class=\\"btn\\" href=\\"#join\\">Start free\\u003c/a>\\n\\u003c/section>\\n\\u003csection id=\\"why\\">\\n  \\u003carticle>\\u003ch2>Simple\\u003c/h2>\\u003cp>One small idea at a time.\\u003c/p>\\u003c/article>\\n  \\u003carticle>\\u003ch2>Useful\\u003c/h2>\\u003cp>You build real pages.\\u003c/p>\\u003c/article>\\n  \\u003carticle>\\u003ch2>Free\\u003c/h2>\\u003cp>No card, no trick.\\u003c/p>\\u003c/article>\\n\\u003c/section>");', solution: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }
  .hero { text-align: center; padding: 90px 20px; background: linear-gradient(135deg, #0f2027, #2c5364); color: white; }
  .hero h1 { font-size: clamp(32px, 7vw, 64px); margin: 0; }
  .btn { display: inline-block; padding: 16px 34px; background: #ffc14d; color: #1d2a2f; border-radius: 999px; text-decoration: none; }
</style>
<header class="top">
  <strong>Kite Coding</strong>
  <nav><a href="#why">Courses</a> <a href="#join">Join</a></nav>
</header>
<section class="hero">
  <h1>Learn to code in your own language</h1>
  <p>Thirty minutes a day are enough.</p>
  <a class="btn" href="#join">Start free</a>
</section>
<section id="why">
  <article><h2>Simple</h2><p>One small idea at a time.</p></article>
  <article><h2>Useful</h2><p>You build real pages.</p></article>
  <article><h2>Free</h2><p>No card, no trick.</p></article>
</section>` } },
    { exercise: { task: { en: '**Step 6.** `#why` is a grid with columns that fit by themselves (at least 200 pixels each), gap 16 pixels, padding 40 and 20 pixels. Each `article` in it: background `#f2f6f7`, padding 24 pixels, corners 18 pixels.', hi: '**Step 6.** `#why` grid hai jiske columns khud fit hon (har ek kam se kam 200 pixel), gap 16 pixel, padding 40 aur 20 pixel. Har `article`: background `#f2f6f7`, padding 24 pixel, kone 18 pixel.' }, starter: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }
  .hero { text-align: center; padding: 90px 20px; background: linear-gradient(135deg, #0f2027, #2c5364); color: white; }
  .hero h1 { font-size: clamp(32px, 7vw, 64px); margin: 0; }
  .btn { display: inline-block; padding: 16px 34px; background: #ffc14d; color: #1d2a2f; border-radius: 999px; text-decoration: none; }
  /* Step 6: write here */
</style>
<header class="top">
  <strong>Kite Coding</strong>
  <nav><a href="#why">Courses</a> <a href="#join">Join</a></nav>
</header>
<section class="hero">
  <h1>Learn to code in your own language</h1>
  <p>Thirty minutes a day are enough.</p>
  <a class="btn" href="#join">Start free</a>
</section>
<section id="why">
  <article><h2>Simple</h2><p>One small idea at a time.</p></article>
  <article><h2>Useful</h2><p>You build real pages.</p></article>
  <article><h2>Free</h2><p>No card, no trick.</p></article>
</section>`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; }\\n  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }\\n  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }\\n  .hero { text-align: center; padding: 90px 20px; background: linear-gradient(135deg, #0f2027, #2c5364); color: white; }\\n  .hero h1 { font-size: clamp(32px, 7vw, 64px); margin: 0; }\\n  .btn { display: inline-block; padding: 16px 34px; background: #ffc14d; color: #1d2a2f; border-radius: 999px; text-decoration: none; }\\n  #why { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; padding: 40px 20px; }\\n  #why article { background: #f2f6f7; padding: 24px; border-radius: 18px; }\\n\\u003c/style>\\n\\u003cheader class=\\"top\\">\\n  \\u003cstrong>Kite Coding\\u003c/strong>\\n  \\u003cnav>\\u003ca href=\\"#why\\">Courses\\u003c/a> \\u003ca href=\\"#join\\">Join\\u003c/a>\\u003c/nav>\\n\\u003c/header>\\n\\u003csection class=\\"hero\\">\\n  \\u003ch1>Learn to code in your own language\\u003c/h1>\\n  \\u003cp>Thirty minutes a day are enough.\\u003c/p>\\n  \\u003ca class=\\"btn\\" href=\\"#join\\">Start free\\u003c/a>\\n\\u003c/section>\\n\\u003csection id=\\"why\\">\\n  \\u003carticle>\\u003ch2>Simple\\u003c/h2>\\u003cp>One small idea at a time.\\u003c/p>\\u003c/article>\\n  \\u003carticle>\\u003ch2>Useful\\u003c/h2>\\u003cp>You build real pages.\\u003c/p>\\u003c/article>\\n  \\u003carticle>\\u003ch2>Free\\u003c/h2>\\u003cp>No card, no trick.\\u003c/p>\\u003c/article>\\n\\u003c/section>");', solution: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }
  .hero { text-align: center; padding: 90px 20px; background: linear-gradient(135deg, #0f2027, #2c5364); color: white; }
  .hero h1 { font-size: clamp(32px, 7vw, 64px); margin: 0; }
  .btn { display: inline-block; padding: 16px 34px; background: #ffc14d; color: #1d2a2f; border-radius: 999px; text-decoration: none; }
  #why { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; padding: 40px 20px; }
  #why article { background: #f2f6f7; padding: 24px; border-radius: 18px; }
</style>
<header class="top">
  <strong>Kite Coding</strong>
  <nav><a href="#why">Courses</a> <a href="#join">Join</a></nav>
</header>
<section class="hero">
  <h1>Learn to code in your own language</h1>
  <p>Thirty minutes a day are enough.</p>
  <a class="btn" href="#join">Start free</a>
</section>
<section id="why">
  <article><h2>Simple</h2><p>One small idea at a time.</p></article>
  <article><h2>Useful</h2><p>You build real pages.</p></article>
  <article><h2>Free</h2><p>No card, no trick.</p></article>
</section>` } },
    { exercise: { task: { en: '**Step 7.** Write the last part: a `section` with the id `join`, the `h2` `Ready?` and a link `Join today` to `mailto:hello@example.com` with the class `btn`. Below the section a `footer` with the paragraph `© 2026 Kite Coding`.', hi: '**Step 7.** Aakhri hissa: id `join` wala `section`, `h2` `Ready?` aur `mailto:hello@example.com` ka link `Join today`, class `btn`. Section ke neeche `footer` mein paragraph `© 2026 Kite Coding`.' }, starter: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }
  .hero { text-align: center; padding: 90px 20px; background: linear-gradient(135deg, #0f2027, #2c5364); color: white; }
  .hero h1 { font-size: clamp(32px, 7vw, 64px); margin: 0; }
  .btn { display: inline-block; padding: 16px 34px; background: #ffc14d; color: #1d2a2f; border-radius: 999px; text-decoration: none; }
  #why { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; padding: 40px 20px; }
  #why article { background: #f2f6f7; padding: 24px; border-radius: 18px; }
</style>
<header class="top">
  <strong>Kite Coding</strong>
  <nav><a href="#why">Courses</a> <a href="#join">Join</a></nav>
</header>
<section class="hero">
  <h1>Learn to code in your own language</h1>
  <p>Thirty minutes a day are enough.</p>
  <a class="btn" href="#join">Start free</a>
</section>
<section id="why">
  <article><h2>Simple</h2><p>One small idea at a time.</p></article>
  <article><h2>Useful</h2><p>You build real pages.</p></article>
  <article><h2>Free</h2><p>No card, no trick.</p></article>
</section>
<!-- Step 7: write here -->`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; }\\n  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }\\n  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }\\n  .hero { text-align: center; padding: 90px 20px; background: linear-gradient(135deg, #0f2027, #2c5364); color: white; }\\n  .hero h1 { font-size: clamp(32px, 7vw, 64px); margin: 0; }\\n  .btn { display: inline-block; padding: 16px 34px; background: #ffc14d; color: #1d2a2f; border-radius: 999px; text-decoration: none; }\\n  #why { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; padding: 40px 20px; }\\n  #why article { background: #f2f6f7; padding: 24px; border-radius: 18px; }\\n\\u003c/style>\\n\\u003cheader class=\\"top\\">\\n  \\u003cstrong>Kite Coding\\u003c/strong>\\n  \\u003cnav>\\u003ca href=\\"#why\\">Courses\\u003c/a> \\u003ca href=\\"#join\\">Join\\u003c/a>\\u003c/nav>\\n\\u003c/header>\\n\\u003csection class=\\"hero\\">\\n  \\u003ch1>Learn to code in your own language\\u003c/h1>\\n  \\u003cp>Thirty minutes a day are enough.\\u003c/p>\\n  \\u003ca class=\\"btn\\" href=\\"#join\\">Start free\\u003c/a>\\n\\u003c/section>\\n\\u003csection id=\\"why\\">\\n  \\u003carticle>\\u003ch2>Simple\\u003c/h2>\\u003cp>One small idea at a time.\\u003c/p>\\u003c/article>\\n  \\u003carticle>\\u003ch2>Useful\\u003c/h2>\\u003cp>You build real pages.\\u003c/p>\\u003c/article>\\n  \\u003carticle>\\u003ch2>Free\\u003c/h2>\\u003cp>No card, no trick.\\u003c/p>\\u003c/article>\\n\\u003c/section>\\n\\u003csection id=\\"join\\">\\n  \\u003ch2>Ready?\\u003c/h2>\\n  \\u003ca class=\\"btn\\" href=\\"mailto:hello@example.com\\">Join today\\u003c/a>\\n\\u003c/section>\\n\\u003cfooter>\\u003cp>© 2026 Kite Coding\\u003c/p>\\u003c/footer>");', solution: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }
  .hero { text-align: center; padding: 90px 20px; background: linear-gradient(135deg, #0f2027, #2c5364); color: white; }
  .hero h1 { font-size: clamp(32px, 7vw, 64px); margin: 0; }
  .btn { display: inline-block; padding: 16px 34px; background: #ffc14d; color: #1d2a2f; border-radius: 999px; text-decoration: none; }
  #why { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; padding: 40px 20px; }
  #why article { background: #f2f6f7; padding: 24px; border-radius: 18px; }
</style>
<header class="top">
  <strong>Kite Coding</strong>
  <nav><a href="#why">Courses</a> <a href="#join">Join</a></nav>
</header>
<section class="hero">
  <h1>Learn to code in your own language</h1>
  <p>Thirty minutes a day are enough.</p>
  <a class="btn" href="#join">Start free</a>
</section>
<section id="why">
  <article><h2>Simple</h2><p>One small idea at a time.</p></article>
  <article><h2>Useful</h2><p>You build real pages.</p></article>
  <article><h2>Free</h2><p>No card, no trick.</p></article>
</section>
<section id="join">
  <h2>Ready?</h2>
  <a class="btn" href="mailto:hello@example.com">Join today</a>
</section>
<footer><p>© 2026 Kite Coding</p></footer>` } },
    { exercise: { task: { en: '**Step 8.** `#join` and `footer` get centred text and 40 pixels of padding, in one rule.', hi: '**Step 8.** `#join` aur `footer` ko ek rule mein beech ka text aur 40 pixel padding.' }, starter: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }
  .hero { text-align: center; padding: 90px 20px; background: linear-gradient(135deg, #0f2027, #2c5364); color: white; }
  .hero h1 { font-size: clamp(32px, 7vw, 64px); margin: 0; }
  .btn { display: inline-block; padding: 16px 34px; background: #ffc14d; color: #1d2a2f; border-radius: 999px; text-decoration: none; }
  #why { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; padding: 40px 20px; }
  #why article { background: #f2f6f7; padding: 24px; border-radius: 18px; }
  /* Step 8: write here */
</style>
<header class="top">
  <strong>Kite Coding</strong>
  <nav><a href="#why">Courses</a> <a href="#join">Join</a></nav>
</header>
<section class="hero">
  <h1>Learn to code in your own language</h1>
  <p>Thirty minutes a day are enough.</p>
  <a class="btn" href="#join">Start free</a>
</section>
<section id="why">
  <article><h2>Simple</h2><p>One small idea at a time.</p></article>
  <article><h2>Useful</h2><p>You build real pages.</p></article>
  <article><h2>Free</h2><p>No card, no trick.</p></article>
</section>
<section id="join">
  <h2>Ready?</h2>
  <a class="btn" href="mailto:hello@example.com">Join today</a>
</section>
<footer><p>© 2026 Kite Coding</p></footer>`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; }\\n  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }\\n  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }\\n  .hero { text-align: center; padding: 90px 20px; background: linear-gradient(135deg, #0f2027, #2c5364); color: white; }\\n  .hero h1 { font-size: clamp(32px, 7vw, 64px); margin: 0; }\\n  .btn { display: inline-block; padding: 16px 34px; background: #ffc14d; color: #1d2a2f; border-radius: 999px; text-decoration: none; }\\n  #why { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; padding: 40px 20px; }\\n  #why article { background: #f2f6f7; padding: 24px; border-radius: 18px; }\\n  #join, footer { text-align: center; padding: 40px; }\\n\\u003c/style>\\n\\u003cheader class=\\"top\\">\\n  \\u003cstrong>Kite Coding\\u003c/strong>\\n  \\u003cnav>\\u003ca href=\\"#why\\">Courses\\u003c/a> \\u003ca href=\\"#join\\">Join\\u003c/a>\\u003c/nav>\\n\\u003c/header>\\n\\u003csection class=\\"hero\\">\\n  \\u003ch1>Learn to code in your own language\\u003c/h1>\\n  \\u003cp>Thirty minutes a day are enough.\\u003c/p>\\n  \\u003ca class=\\"btn\\" href=\\"#join\\">Start free\\u003c/a>\\n\\u003c/section>\\n\\u003csection id=\\"why\\">\\n  \\u003carticle>\\u003ch2>Simple\\u003c/h2>\\u003cp>One small idea at a time.\\u003c/p>\\u003c/article>\\n  \\u003carticle>\\u003ch2>Useful\\u003c/h2>\\u003cp>You build real pages.\\u003c/p>\\u003c/article>\\n  \\u003carticle>\\u003ch2>Free\\u003c/h2>\\u003cp>No card, no trick.\\u003c/p>\\u003c/article>\\n\\u003c/section>\\n\\u003csection id=\\"join\\">\\n  \\u003ch2>Ready?\\u003c/h2>\\n  \\u003ca class=\\"btn\\" href=\\"mailto:hello@example.com\\">Join today\\u003c/a>\\n\\u003c/section>\\n\\u003cfooter>\\u003cp>© 2026 Kite Coding\\u003c/p>\\u003c/footer>");', solution: `<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1d2a2f; }
  .top { display: flex; justify-content: space-between; align-items: center; padding: 18px; }
  .hero { text-align: center; padding: 90px 20px; background: linear-gradient(135deg, #0f2027, #2c5364); color: white; }
  .hero h1 { font-size: clamp(32px, 7vw, 64px); margin: 0; }
  .btn { display: inline-block; padding: 16px 34px; background: #ffc14d; color: #1d2a2f; border-radius: 999px; text-decoration: none; }
  #why { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; padding: 40px 20px; }
  #why article { background: #f2f6f7; padding: 24px; border-radius: 18px; }
  #join, footer { text-align: center; padding: 40px; }
</style>
<header class="top">
  <strong>Kite Coding</strong>
  <nav><a href="#why">Courses</a> <a href="#join">Join</a></nav>
</header>
<section class="hero">
  <h1>Learn to code in your own language</h1>
  <p>Thirty minutes a day are enough.</p>
  <a class="btn" href="#join">Start free</a>
</section>
<section id="why">
  <article><h2>Simple</h2><p>One small idea at a time.</p></article>
  <article><h2>Useful</h2><p>You build real pages.</p></article>
  <article><h2>Free</h2><p>No card, no trick.</p></article>
</section>
<section id="join">
  <h2>Ready?</h2>
  <a class="btn" href="mailto:hello@example.com">Join today</a>
</section>
<footer><p>© 2026 Kite Coding</p></footer>` } },
    { exercise: { task: { en: 'Your own landing page for a small business, from nothing: `header` with `nav`, a hero with `h1` and a link of the class `btn`, a section with at least three `article`, a `blockquote` from a customer, a `footer`, a `<style>` with `display: flex`, `display: grid`, `clamp(` or a media query, and `.btn`.', hi: 'Chhote business ka apna landing page shuru se: `nav` wala `header`, `h1` aur class `btn` ke link wala hero, kam se kam teen `article` wala section, customer ka `blockquote`, `footer`, aur `<style>` jisme `display: flex`, `display: grid`, `clamp(` ya media query, aur `.btn` ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["header nav a[href]","h1*1","a.btn[href]","section article*3+","blockquote","footer",["src:/display\\\\s*:\\\\s*flex/","Use display: flex somewhere.","Kahin display: flex use karo."],["src:/display\\\\s*:\\\\s*grid/","Use display: grid somewhere.","Kahin display: grid use karo."],["src:/clamp\\\\(|@media/","Use clamp( or a media query.","clamp( ya media query use karo."],["src:/\\\\.btn\\\\s*[{:.,]/","Style .btn in the CSS.","CSS mein .btn ko style do."]]);', solution: `<style>
  body { margin: 0; font-family: system-ui; }
  header { display: flex; justify-content: space-between; padding: 16px; }
  .hero { padding: 80px 20px; text-align: center; background: #143d33; color: white; }
  h1 { font-size: clamp(30px, 7vw, 60px); }
  .btn { display: inline-block; padding: 14px 28px; background: #ffd27a; color: #143d33; }
  .list { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; padding: 20px; }
</style>
<header><strong>Leaf Spa</strong><nav><a href="#list">Offers</a></nav></header>
<section class="hero"><h1>One hour for yourself</h1><a class="btn" href="tel:+911234567890">Call us</a></section>
<section class="list" id="list">
  <article><h2>Head massage</h2><p>₹600</p></article>
  <article><h2>Steam bath</h2><p>₹450</p></article>
  <article><h2>Full day</h2><p>₹2,400</p></article>
</section>
<blockquote><p>I slept like a child.</p></blockquote>
<footer>© 2026 Leaf Spa</footer>` } },
  ],
};
