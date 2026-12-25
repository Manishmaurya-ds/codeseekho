export default {
  id: 'project-music-page',
  title: { en: 'Project: page of a band', hi: 'Project: band ka page' },
  blocks: [
    { en: 'Everything from this chapter on one page: a film, sound, an accordion, a dialog and a drawn logo.', hi: 'Is chapter ka sab kuch ek page par: film, awaaz, accordion, dialog aur khud ka logo.' },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Put the photo `photos/guitar.jpg` (`Guitar player in red light`) and the `h1` `Neon Raga` into the header.', hi: '**Step 1.** Header mein photo `photos/guitar.jpg` (`Guitar player in red light`) aur `h1` `Neon Raga` daalo.' }, starter: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
</style>
<header class="hero">
  <!-- Step 1: write here -->
</header>
<section>
</section>`, test: 'return same("\\u003cstyle>\\n  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }\\n  section { padding: 28px 20px; max-width: 640px; margin: auto; }\\n\\u003c/style>\\n\\u003cheader class=\\"hero\\">\\n  \\u003cimg src=\\"photos/guitar.jpg\\" alt=\\"Guitar player in red light\\">\\n  \\u003ch1>Neon Raga\\u003c/h1>\\n\\u003c/header>\\n\\u003csection>\\n\\u003c/section>");', solution: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
</style>
<header class="hero">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <h1>Neon Raga</h1>
</header>
<section>
</section>` } },
    { exercise: { task: { en: '**Step 2.** `.hero` gets `position: relative`. Its `img` is 100% wide, 320 pixels high, `object-fit: cover` and a block. Its `h1` is `position: absolute`, 20 pixels from the left, 10 from the bottom, 56 pixels big.', hi: '**Step 2.** `.hero` ko `position: relative`. Uski `img` 100% chaudi, 320 pixel lambi, `object-fit: cover`, block. Uska `h1` `position: absolute`, left 20, neeche 10 pixel, size 56 pixel.' }, starter: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
  /* Step 2: write here */
</style>
<header class="hero">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <h1>Neon Raga</h1>
</header>
<section>
</section>`, test: 'return same("\\u003cstyle>\\n  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }\\n  section { padding: 28px 20px; max-width: 640px; margin: auto; }\\n  .hero { position: relative; }\\n  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }\\n  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }\\n\\u003c/style>\\n\\u003cheader class=\\"hero\\">\\n  \\u003cimg src=\\"photos/guitar.jpg\\" alt=\\"Guitar player in red light\\">\\n  \\u003ch1>Neon Raga\\u003c/h1>\\n\\u003c/header>\\n\\u003csection>\\n\\u003c/section>");', solution: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
  .hero { position: relative; }
  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }
  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }
</style>
<header class="hero">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <h1>Neon Raga</h1>
</header>
<section>
</section>` } },
    { exercise: { task: { en: '**Step 3.** Write the `h2` `Listen` and an audio player with controls and two sources: `media/tune.ogg` (`audio/ogg`) and `media/tune.mp3` (`audio/mpeg`).', hi: '**Step 3.** `h2` `Listen` aur controls wala audio player, do sources: `media/tune.ogg` (`audio/ogg`) aur `media/tune.mp3` (`audio/mpeg`).' }, starter: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
  .hero { position: relative; }
  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }
  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }
</style>
<header class="hero">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <h1>Neon Raga</h1>
</header>
<section>
  <!-- Step 3: write here -->
</section>`, test: 'return same("\\u003cstyle>\\n  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }\\n  section { padding: 28px 20px; max-width: 640px; margin: auto; }\\n  .hero { position: relative; }\\n  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }\\n  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }\\n\\u003c/style>\\n\\u003cheader class=\\"hero\\">\\n  \\u003cimg src=\\"photos/guitar.jpg\\" alt=\\"Guitar player in red light\\">\\n  \\u003ch1>Neon Raga\\u003c/h1>\\n\\u003c/header>\\n\\u003csection>\\n  \\u003ch2>Listen\\u003c/h2>\\n  \\u003caudio controls>\\n    \\u003csource src=\\"media/tune.ogg\\" type=\\"audio/ogg\\">\\n    \\u003csource src=\\"media/tune.mp3\\" type=\\"audio/mpeg\\">\\n  \\u003c/audio>\\n\\u003c/section>");', solution: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
  .hero { position: relative; }
  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }
  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }
</style>
<header class="hero">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <h1>Neon Raga</h1>
</header>
<section>
  <h2>Listen</h2>
  <audio controls>
    <source src="media/tune.ogg" type="audio/ogg">
    <source src="media/tune.mp3" type="audio/mpeg">
  </audio>
</section>` } },
    { exercise: { task: { en: '**Step 4.** `audio` and `video` are 100% wide. `h2` has the colour `#ff4d8d`.', hi: '**Step 4.** `audio` aur `video` 100% chaude. `h2` ka rang `#ff4d8d`.' }, starter: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
  .hero { position: relative; }
  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }
  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }
  /* Step 4: write here */
</style>
<header class="hero">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <h1>Neon Raga</h1>
</header>
<section>
  <h2>Listen</h2>
  <audio controls>
    <source src="media/tune.ogg" type="audio/ogg">
    <source src="media/tune.mp3" type="audio/mpeg">
  </audio>
</section>`, test: 'return same("\\u003cstyle>\\n  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }\\n  section { padding: 28px 20px; max-width: 640px; margin: auto; }\\n  .hero { position: relative; }\\n  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }\\n  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }\\n  audio, video { width: 100%; }\\n  h2 { color: #ff4d8d; }\\n\\u003c/style>\\n\\u003cheader class=\\"hero\\">\\n  \\u003cimg src=\\"photos/guitar.jpg\\" alt=\\"Guitar player in red light\\">\\n  \\u003ch1>Neon Raga\\u003c/h1>\\n\\u003c/header>\\n\\u003csection>\\n  \\u003ch2>Listen\\u003c/h2>\\n  \\u003caudio controls>\\n    \\u003csource src=\\"media/tune.ogg\\" type=\\"audio/ogg\\">\\n    \\u003csource src=\\"media/tune.mp3\\" type=\\"audio/mpeg\\">\\n  \\u003c/audio>\\n\\u003c/section>");', solution: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
  .hero { position: relative; }
  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }
  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }
  audio, video { width: 100%; }
  h2 { color: #ff4d8d; }
</style>
<header class="hero">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <h1>Neon Raga</h1>
</header>
<section>
  <h2>Listen</h2>
  <audio controls>
    <source src="media/tune.ogg" type="audio/ogg">
    <source src="media/tune.mp3" type="audio/mpeg">
  </audio>
</section>` } },
    { exercise: { task: { en: '**Step 5.** Write the `h2` `Watch` and a video player for `media/walk.mp4` with controls, the poster `photos/hills-fog.jpg` and the English subtitles `media/walk-en.vtt` (language `en`, label `English`).', hi: '**Step 5.** `h2` `Watch` aur `media/walk.mp4` ka video player: controls, poster `photos/hills-fog.jpg`, English subtitles `media/walk-en.vtt` (language `en`, label `English`).' }, starter: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
  .hero { position: relative; }
  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }
  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }
  audio, video { width: 100%; }
  h2 { color: #ff4d8d; }
</style>
<header class="hero">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <h1>Neon Raga</h1>
</header>
<section>
  <h2>Listen</h2>
  <audio controls>
    <source src="media/tune.ogg" type="audio/ogg">
    <source src="media/tune.mp3" type="audio/mpeg">
  </audio>
  <!-- Step 5: write here -->
</section>`, test: 'return same("\\u003cstyle>\\n  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }\\n  section { padding: 28px 20px; max-width: 640px; margin: auto; }\\n  .hero { position: relative; }\\n  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }\\n  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }\\n  audio, video { width: 100%; }\\n  h2 { color: #ff4d8d; }\\n\\u003c/style>\\n\\u003cheader class=\\"hero\\">\\n  \\u003cimg src=\\"photos/guitar.jpg\\" alt=\\"Guitar player in red light\\">\\n  \\u003ch1>Neon Raga\\u003c/h1>\\n\\u003c/header>\\n\\u003csection>\\n  \\u003ch2>Listen\\u003c/h2>\\n  \\u003caudio controls>\\n    \\u003csource src=\\"media/tune.ogg\\" type=\\"audio/ogg\\">\\n    \\u003csource src=\\"media/tune.mp3\\" type=\\"audio/mpeg\\">\\n  \\u003c/audio>\\n  \\u003ch2>Watch\\u003c/h2>\\n  \\u003cvideo src=\\"media/walk.mp4\\" controls poster=\\"photos/hills-fog.jpg\\">\\n    \\u003ctrack kind=\\"subtitles\\" src=\\"media/walk-en.vtt\\" srclang=\\"en\\" label=\\"English\\">\\n  \\u003c/video>\\n\\u003c/section>");', solution: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
  .hero { position: relative; }
  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }
  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }
  audio, video { width: 100%; }
  h2 { color: #ff4d8d; }
</style>
<header class="hero">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <h1>Neon Raga</h1>
</header>
<section>
  <h2>Listen</h2>
  <audio controls>
    <source src="media/tune.ogg" type="audio/ogg">
    <source src="media/tune.mp3" type="audio/mpeg">
  </audio>
  <h2>Watch</h2>
  <video src="media/walk.mp4" controls poster="photos/hills-fog.jpg">
    <track kind="subtitles" src="media/walk-en.vtt" srclang="en" label="English">
  </video>
</section>` } },
    { exercise: { task: { en: '**Step 6.** Write the `h2` `Tour` and two `details` with the common name `tour`: summary `Delhi` with the paragraph `4 March, Siri Fort`, summary `Kolkata` with `9 March, Nazrul Mancha`.', hi: '**Step 6.** `h2` `Tour` aur common name `tour` ke do `details`: summary `Delhi`, paragraph `4 March, Siri Fort`; summary `Kolkata`, paragraph `9 March, Nazrul Mancha`.' }, starter: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
  .hero { position: relative; }
  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }
  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }
  audio, video { width: 100%; }
  h2 { color: #ff4d8d; }
</style>
<header class="hero">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <h1>Neon Raga</h1>
</header>
<section>
  <h2>Listen</h2>
  <audio controls>
    <source src="media/tune.ogg" type="audio/ogg">
    <source src="media/tune.mp3" type="audio/mpeg">
  </audio>
  <h2>Watch</h2>
  <video src="media/walk.mp4" controls poster="photos/hills-fog.jpg">
    <track kind="subtitles" src="media/walk-en.vtt" srclang="en" label="English">
  </video>
  <!-- Step 6: write here -->
</section>`, test: 'return same("\\u003cstyle>\\n  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }\\n  section { padding: 28px 20px; max-width: 640px; margin: auto; }\\n  .hero { position: relative; }\\n  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }\\n  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }\\n  audio, video { width: 100%; }\\n  h2 { color: #ff4d8d; }\\n\\u003c/style>\\n\\u003cheader class=\\"hero\\">\\n  \\u003cimg src=\\"photos/guitar.jpg\\" alt=\\"Guitar player in red light\\">\\n  \\u003ch1>Neon Raga\\u003c/h1>\\n\\u003c/header>\\n\\u003csection>\\n  \\u003ch2>Listen\\u003c/h2>\\n  \\u003caudio controls>\\n    \\u003csource src=\\"media/tune.ogg\\" type=\\"audio/ogg\\">\\n    \\u003csource src=\\"media/tune.mp3\\" type=\\"audio/mpeg\\">\\n  \\u003c/audio>\\n  \\u003ch2>Watch\\u003c/h2>\\n  \\u003cvideo src=\\"media/walk.mp4\\" controls poster=\\"photos/hills-fog.jpg\\">\\n    \\u003ctrack kind=\\"subtitles\\" src=\\"media/walk-en.vtt\\" srclang=\\"en\\" label=\\"English\\">\\n  \\u003c/video>\\n  \\u003ch2>Tour\\u003c/h2>\\n  \\u003cdetails name=\\"tour\\">\\u003csummary>Delhi\\u003c/summary>\\u003cp>4 March, Siri Fort\\u003c/p>\\u003c/details>\\n  \\u003cdetails name=\\"tour\\">\\u003csummary>Kolkata\\u003c/summary>\\u003cp>9 March, Nazrul Mancha\\u003c/p>\\u003c/details>\\n\\u003c/section>");', solution: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
  .hero { position: relative; }
  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }
  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }
  audio, video { width: 100%; }
  h2 { color: #ff4d8d; }
</style>
<header class="hero">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <h1>Neon Raga</h1>
</header>
<section>
  <h2>Listen</h2>
  <audio controls>
    <source src="media/tune.ogg" type="audio/ogg">
    <source src="media/tune.mp3" type="audio/mpeg">
  </audio>
  <h2>Watch</h2>
  <video src="media/walk.mp4" controls poster="photos/hills-fog.jpg">
    <track kind="subtitles" src="media/walk-en.vtt" srclang="en" label="English">
  </video>
  <h2>Tour</h2>
  <details name="tour"><summary>Delhi</summary><p>4 March, Siri Fort</p></details>
  <details name="tour"><summary>Kolkata</summary><p>9 March, Nazrul Mancha</p></details>
</section>` } },
    { exercise: { task: { en: '**Step 7.** `details` has a line below (`1px solid #3a2f4d`) and 14 pixels of padding above and below, none at the sides. `summary` gets `cursor: pointer`.', hi: '**Step 7.** `details` ke neeche line (`1px solid #3a2f4d`), padding upar-neeche 14 pixel, side 0. `summary` ko `cursor: pointer`.' }, starter: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
  .hero { position: relative; }
  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }
  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }
  audio, video { width: 100%; }
  h2 { color: #ff4d8d; }
  /* Step 7: write here */
</style>
<header class="hero">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <h1>Neon Raga</h1>
</header>
<section>
  <h2>Listen</h2>
  <audio controls>
    <source src="media/tune.ogg" type="audio/ogg">
    <source src="media/tune.mp3" type="audio/mpeg">
  </audio>
  <h2>Watch</h2>
  <video src="media/walk.mp4" controls poster="photos/hills-fog.jpg">
    <track kind="subtitles" src="media/walk-en.vtt" srclang="en" label="English">
  </video>
  <h2>Tour</h2>
  <details name="tour"><summary>Delhi</summary><p>4 March, Siri Fort</p></details>
  <details name="tour"><summary>Kolkata</summary><p>9 March, Nazrul Mancha</p></details>
</section>`, test: 'return same("\\u003cstyle>\\n  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }\\n  section { padding: 28px 20px; max-width: 640px; margin: auto; }\\n  .hero { position: relative; }\\n  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }\\n  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }\\n  audio, video { width: 100%; }\\n  h2 { color: #ff4d8d; }\\n  details { border-bottom: 1px solid #3a2f4d; padding: 14px 0; }\\n  summary { cursor: pointer; }\\n\\u003c/style>\\n\\u003cheader class=\\"hero\\">\\n  \\u003cimg src=\\"photos/guitar.jpg\\" alt=\\"Guitar player in red light\\">\\n  \\u003ch1>Neon Raga\\u003c/h1>\\n\\u003c/header>\\n\\u003csection>\\n  \\u003ch2>Listen\\u003c/h2>\\n  \\u003caudio controls>\\n    \\u003csource src=\\"media/tune.ogg\\" type=\\"audio/ogg\\">\\n    \\u003csource src=\\"media/tune.mp3\\" type=\\"audio/mpeg\\">\\n  \\u003c/audio>\\n  \\u003ch2>Watch\\u003c/h2>\\n  \\u003cvideo src=\\"media/walk.mp4\\" controls poster=\\"photos/hills-fog.jpg\\">\\n    \\u003ctrack kind=\\"subtitles\\" src=\\"media/walk-en.vtt\\" srclang=\\"en\\" label=\\"English\\">\\n  \\u003c/video>\\n  \\u003ch2>Tour\\u003c/h2>\\n  \\u003cdetails name=\\"tour\\">\\u003csummary>Delhi\\u003c/summary>\\u003cp>4 March, Siri Fort\\u003c/p>\\u003c/details>\\n  \\u003cdetails name=\\"tour\\">\\u003csummary>Kolkata\\u003c/summary>\\u003cp>9 March, Nazrul Mancha\\u003c/p>\\u003c/details>\\n\\u003c/section>");', solution: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
  .hero { position: relative; }
  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }
  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }
  audio, video { width: 100%; }
  h2 { color: #ff4d8d; }
  details { border-bottom: 1px solid #3a2f4d; padding: 14px 0; }
  summary { cursor: pointer; }
</style>
<header class="hero">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <h1>Neon Raga</h1>
</header>
<section>
  <h2>Listen</h2>
  <audio controls>
    <source src="media/tune.ogg" type="audio/ogg">
    <source src="media/tune.mp3" type="audio/mpeg">
  </audio>
  <h2>Watch</h2>
  <video src="media/walk.mp4" controls poster="photos/hills-fog.jpg">
    <track kind="subtitles" src="media/walk-en.vtt" srclang="en" label="English">
  </video>
  <h2>Tour</h2>
  <details name="tour"><summary>Delhi</summary><p>4 March, Siri Fort</p></details>
  <details name="tour"><summary>Kolkata</summary><p>9 March, Nazrul Mancha</p></details>
</section>` } },
    { exercise: { task: { en: '**Step 8.** At the end a button `Tickets` that opens the popover `div` with the id `buy` and the text `Tickets open on Friday at noon.`', hi: '**Step 8.** Aakhir mein button `Tickets` jo id `buy` ka popover `div` khole, text `Tickets open on Friday at noon.`' }, starter: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
  .hero { position: relative; }
  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }
  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }
  audio, video { width: 100%; }
  h2 { color: #ff4d8d; }
  details { border-bottom: 1px solid #3a2f4d; padding: 14px 0; }
  summary { cursor: pointer; }
</style>
<header class="hero">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <h1>Neon Raga</h1>
</header>
<section>
  <h2>Listen</h2>
  <audio controls>
    <source src="media/tune.ogg" type="audio/ogg">
    <source src="media/tune.mp3" type="audio/mpeg">
  </audio>
  <h2>Watch</h2>
  <video src="media/walk.mp4" controls poster="photos/hills-fog.jpg">
    <track kind="subtitles" src="media/walk-en.vtt" srclang="en" label="English">
  </video>
  <h2>Tour</h2>
  <details name="tour"><summary>Delhi</summary><p>4 March, Siri Fort</p></details>
  <details name="tour"><summary>Kolkata</summary><p>9 March, Nazrul Mancha</p></details>
</section>
<!-- Step 8: write here -->`, test: 'return same("\\u003cstyle>\\n  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }\\n  section { padding: 28px 20px; max-width: 640px; margin: auto; }\\n  .hero { position: relative; }\\n  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }\\n  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }\\n  audio, video { width: 100%; }\\n  h2 { color: #ff4d8d; }\\n  details { border-bottom: 1px solid #3a2f4d; padding: 14px 0; }\\n  summary { cursor: pointer; }\\n\\u003c/style>\\n\\u003cheader class=\\"hero\\">\\n  \\u003cimg src=\\"photos/guitar.jpg\\" alt=\\"Guitar player in red light\\">\\n  \\u003ch1>Neon Raga\\u003c/h1>\\n\\u003c/header>\\n\\u003csection>\\n  \\u003ch2>Listen\\u003c/h2>\\n  \\u003caudio controls>\\n    \\u003csource src=\\"media/tune.ogg\\" type=\\"audio/ogg\\">\\n    \\u003csource src=\\"media/tune.mp3\\" type=\\"audio/mpeg\\">\\n  \\u003c/audio>\\n  \\u003ch2>Watch\\u003c/h2>\\n  \\u003cvideo src=\\"media/walk.mp4\\" controls poster=\\"photos/hills-fog.jpg\\">\\n    \\u003ctrack kind=\\"subtitles\\" src=\\"media/walk-en.vtt\\" srclang=\\"en\\" label=\\"English\\">\\n  \\u003c/video>\\n  \\u003ch2>Tour\\u003c/h2>\\n  \\u003cdetails name=\\"tour\\">\\u003csummary>Delhi\\u003c/summary>\\u003cp>4 March, Siri Fort\\u003c/p>\\u003c/details>\\n  \\u003cdetails name=\\"tour\\">\\u003csummary>Kolkata\\u003c/summary>\\u003cp>9 March, Nazrul Mancha\\u003c/p>\\u003c/details>\\n\\u003c/section>\\n\\u003cbutton popovertarget=\\"buy\\">Tickets\\u003c/button>\\n\\u003cdiv id=\\"buy\\" popover>Tickets open on Friday at noon.\\u003c/div>");', solution: `<style>
  body { margin: 0; background: #0e0b14; color: #f3ecff; font-family: system-ui, sans-serif; }
  section { padding: 28px 20px; max-width: 640px; margin: auto; }
  .hero { position: relative; }
  .hero img { width: 100%; height: 320px; object-fit: cover; display: block; }
  .hero h1 { position: absolute; left: 20px; bottom: 10px; font-size: 56px; }
  audio, video { width: 100%; }
  h2 { color: #ff4d8d; }
  details { border-bottom: 1px solid #3a2f4d; padding: 14px 0; }
  summary { cursor: pointer; }
</style>
<header class="hero">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <h1>Neon Raga</h1>
</header>
<section>
  <h2>Listen</h2>
  <audio controls>
    <source src="media/tune.ogg" type="audio/ogg">
    <source src="media/tune.mp3" type="audio/mpeg">
  </audio>
  <h2>Watch</h2>
  <video src="media/walk.mp4" controls poster="photos/hills-fog.jpg">
    <track kind="subtitles" src="media/walk-en.vtt" srclang="en" label="English">
  </video>
  <h2>Tour</h2>
  <details name="tour"><summary>Delhi</summary><p>4 March, Siri Fort</p></details>
  <details name="tour"><summary>Kolkata</summary><p>9 March, Nazrul Mancha</p></details>
</section>
<button popovertarget="buy">Tickets</button>
<div id="buy" popover>Tickets open on Friday at noon.</div>` } },
    { exercise: { task: { en: 'Draw your own logo as SVG: `viewBox`, `role="img"`, an `aria-label`, at least three shapes, at least two colours, and a gradient in `defs`.', hi: 'Apna logo SVG mein banao: `viewBox`, `role="img"`, `aria-label`, kam se kam teen shapes, kam se kam do rang, aur `defs` mein gradient.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["svg[viewBox][role=\\"img\\"][aria-label]","svg defs linearGradient, svg defs radialGradient",["js:doc.querySelectorAll('svg :is(rect, circle, ellipse, line, polygon, polyline, path, text)').length >= 3","Draw at least three shapes.","Kam se kam teen shapes banao."],["js:/url\\\\(#/.test(SRC)","Use the gradient: fill=\\"url(#id)\\".","Gradient use karo: fill=\\"url(#id)\\"."]]);`, solution: `<svg viewBox="0 0 100 100" width="160" role="img" aria-label="Logo of Moon Cafe">
  <defs>
    <linearGradient id="g"><stop offset="0" stop-color="#3a1c71" /><stop offset="1" stop-color="#ffaf7b" /></linearGradient>
  </defs>
  <rect width="100" height="100" rx="24" fill="url(#g)" />
  <circle cx="45" cy="45" r="24" fill="white" />
  <circle cx="55" cy="38" r="22" fill="#a4607b" />
</svg>` } },
  ],
};
