export default {
  id: 'lib-screens-3',
  title: { en: 'App screens 3', hi: 'App screens 3' },
  blocks: [
    { en: 'Screens of phone apps, one below the other. Every app is a column of things with the same distance: `display: flex; flex-direction: column; gap`. Learn that one line, and you can build all of them.', hi: 'Phone apps ki screens, ek ke neeche ek. Har app barabar doori wali cheezon ka column hai: `display: flex; flex-direction: column; gap`. Ye ek line seekho, aur sab bana sakte ho.' },
    { h: { en: 'Lock screen', hi: 'Lock screen' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Lock screen.** A screen for a phone. The time, the date, two messages on frosted glass.

- Texts: \`7:42\`, \`Friday, 12 March\`, \`Dadi\`, \`Did you eat?\`, \`Kabir\`, \`I found the shoe\`.
- Files: \`photos/hills-fog.jpg\`.
- These styles must be there: \`section { backdrop-filter: blur(14px) }\`.`, hi: `**Lock screen.** Phone ki ek screen. Samay, tareekh, dhundhle kaanch par do messages.

- Text: \`7:42\`, \`Friday, 12 March\`, \`Dadi\`, \`Did you eat?\`, \`Kabir\`, \`I found the shoe\`.
- Files: \`photos/hills-fog.jpg\`.
- Ye styles zaroor hon: \`section { backdrop-filter: blur(14px) }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"7:42\\")","This text is missing: 7:42","Ye text nahi mila: 7:42"],["js:has(\\"Friday, 12 March\\")","This text is missing: Friday, 12 March","Ye text nahi mila: Friday, 12 March"],["js:has(\\"Dadi\\")","This text is missing: Dadi","Ye text nahi mila: Dadi"],["js:has(\\"Did you eat?\\")","This text is missing: Did you eat?","Ye text nahi mila: Did you eat?"],["js:has(\\"Kabir\\")","This text is missing: Kabir","Ye text nahi mila: Kabir"],["js:has(\\"I found the shoe\\")","This text is missing: I found the shoe","Ye text nahi mila: I found the shoe"],["js:SRC.includes('photos/hills-fog.jpg')","Use photos/hills-fog.jpg","photos/hills-fog.jpg lagao"],"section{backdrop-filter: blur(14px)",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eceaf6; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #12121d; color: #eceaf6; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #8d7bff; color: white; }
  .app { background: linear-gradient(rgb(10 20 40 / 60%), rgb(10 20 40 / 25%)), url(photos/hills-fog.jpg) center / cover; color: white; text-align: center; }
  h1 { font-size: 100px; font-weight: 200; margin-top: 40px; }
  section { text-align: left; padding: 14px 18px; border-radius: 20px; background: rgb(255 255 255 / 22%); backdrop-filter: blur(14px); }
  section:first-of-type { margin-top: auto; }
</style>
<main class="app">
  <h1>7:42</h1>
  <p>Friday, 12 March</p>
  <section><b>Dadi</b><p>Did you eat?</p></section>
  <section><b>Kabir</b><p>I found the shoe</p></section>
</main>` } },
    { h: { en: 'Recipe step', hi: 'Recipe step' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Recipe step.** A screen for a phone. One step at a time, in big letters for a messy kitchen.

- Texts: \`Step 3 of 5\`, \`Fold the butter in, three times\`, \`Back\`, \`Done\`.
- Files: \`photos/croissant.jpg\`.
- These styles must be there: \`button { background-color: #b77900 }\`, \`nav { display: grid }\`.`, hi: `**Recipe step.** Phone ki ek screen. Ek baar mein ek step, gandi kitchen ke liye bade akshar.

- Text: \`Step 3 of 5\`, \`Fold the butter in, three times\`, \`Back\`, \`Done\`.
- Files: \`photos/croissant.jpg\`.
- Ye styles zaroor hon: \`button { background-color: #b77900 }\`, \`nav { display: grid }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Step 3 of 5\\")","This text is missing: Step 3 of 5","Ye text nahi mila: Step 3 of 5"],["js:has(\\"Fold the butter in, three times\\")","This text is missing: Fold the butter in, three times","Ye text nahi mila: Fold the butter in, three times"],["js:has(\\"Back\\")","This text is missing: Back","Ye text nahi mila: Back"],["js:has(\\"Done\\")","This text is missing: Done","Ye text nahi mila: Done"],["js:SRC.includes('photos/croissant.jpg')","Use photos/croissant.jpg","photos/croissant.jpg lagao"],"button{background-color: #b77900","nav{display: grid",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #423000; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #fff7e0; color: #423000; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #b77900; color: white; }
  img { width: 100%; height: 260px; object-fit: cover; border-radius: 26px; }
  h1 { font-size: 38px; }
  nav { display: grid; grid-template-columns: 1fr 2fr; gap: 12px; margin-top: auto; }
</style>
<main class="app">
  <img src="photos/croissant.jpg" alt="Croissant">
  <p>Step 3 of 5</p>
  <h1>Fold the butter in, three times</h1>
  <nav><button>Back</button><button>Done</button></nav>
</main>` } },
    { h: { en: 'Podcast', hi: 'Podcast' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Podcast.** A screen for a phone. A list of parts with their length.

- Texts: \`The Slow Train\`, \`Tickets\`, \`12 min\`, \`The first stop\`, \`31 min\`, \`Tea at midnight\`, \`27 min\`, \`Listen\`.
- Files: \`photos/headphones.jpg\`.
- These styles must be there: \`button { background-color: #3d617d }\`, \`li span { float: right }\`.`, hi: `**Podcast.** Phone ki ek screen. Hisson ki list, lambai ke saath.

- Text: \`The Slow Train\`, \`Tickets\`, \`12 min\`, \`The first stop\`, \`31 min\`, \`Tea at midnight\`, \`27 min\`, \`Listen\`.
- Files: \`photos/headphones.jpg\`.
- Ye styles zaroor hon: \`button { background-color: #3d617d }\`, \`li span { float: right }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"The Slow Train\\")","This text is missing: The Slow Train","Ye text nahi mila: The Slow Train"],["js:has(\\"Tickets\\")","This text is missing: Tickets","Ye text nahi mila: Tickets"],["js:has(\\"12 min\\")","This text is missing: 12 min","Ye text nahi mila: 12 min"],["js:has(\\"The first stop\\")","This text is missing: The first stop","Ye text nahi mila: The first stop"],["js:has(\\"31 min\\")","This text is missing: 31 min","Ye text nahi mila: 31 min"],["js:has(\\"Tea at midnight\\")","This text is missing: Tea at midnight","Ye text nahi mila: Tea at midnight"],["js:has(\\"27 min\\")","This text is missing: 27 min","Ye text nahi mila: 27 min"],["js:has(\\"Listen\\")","This text is missing: Listen","Ye text nahi mila: Listen"],["js:SRC.includes('photos/headphones.jpg')","Use photos/headphones.jpg","photos/headphones.jpg lagao"],"button{background-color: #3d617d","li span{float: right",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #1e2a35; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #eef1f4; color: #1e2a35; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #3d617d; color: white; }
  img { width: 150px; height: 150px; object-fit: cover; border-radius: 26px; }
  ol { margin: 0; padding: 0; list-style-position: inside; }
  li { padding: 16px 0; border-bottom: 1px solid #00000022; }
  li span { float: right; opacity: 0.6; }
  button { margin-top: auto; }
</style>
<main class="app">
  <img src="photos/headphones.jpg" alt="Headphones">
  <h1>The Slow Train</h1>
  <ol><li>Tickets <span>12 min</span></li><li>The first stop <span>31 min</span></li><li>Tea at midnight <span>27 min</span></li></ol>
  <button>Listen</button>
</main>` } },
    { h: { en: 'Boarding pass on the phone', hi: 'Boarding pass on the phone' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Boarding pass on the phone.** A screen for a phone. A ticket with two round holes at the sides.

- Texts: \`Night Train Club\`, \`MAS\`, \`SBC\`, \`9 May, 23:15\`, \`Bed L4, coach B2\`, \`Show at the door\`.
- These styles must be there: \`button { background-color: #7044e0 }\`, \`article { border-radius: 26px }\`.`, hi: `**Boarding pass on the phone.** Phone ki ek screen. Side mein do gol katao wala ticket.

- Text: \`Night Train Club\`, \`MAS\`, \`SBC\`, \`9 May, 23:15\`, \`Bed L4, coach B2\`, \`Show at the door\`.
- Ye styles zaroor hon: \`button { background-color: #7044e0 }\`, \`article { border-radius: 26px }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Night Train Club\\")","This text is missing: Night Train Club","Ye text nahi mila: Night Train Club"],["js:has(\\"MAS\\")","This text is missing: MAS","Ye text nahi mila: MAS"],["js:has(\\"SBC\\")","This text is missing: SBC","Ye text nahi mila: SBC"],["js:has(\\"9 May, 23:15\\")","This text is missing: 9 May, 23:15","Ye text nahi mila: 9 May, 23:15"],["js:has(\\"Bed L4, coach B2\\")","This text is missing: Bed L4, coach B2","Ye text nahi mila: Bed L4, coach B2"],["js:has(\\"Show at the door\\")","This text is missing: Show at the door","Ye text nahi mila: Show at the door"],"button{background-color: #7044e0","article{border-radius: 26px",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #2f1b5c; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #f4effe; color: #2f1b5c; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #7044e0; color: white; }
  article { position: relative; padding: 28px; border-radius: 26px; background: white; mask: radial-gradient(circle 14px at 0 65%, transparent 98%, black) left / 51% 100% no-repeat, radial-gradient(circle 14px at 100% 65%, transparent 98%, black) right / 51% 100% no-repeat; }
  article div { display: flex; justify-content: space-between; font-size: 44px; }
  hr { border: 0; border-top: 3px dashed #7044e0; margin: 26px 0; }
  button { margin-top: auto; }
</style>
<main class="app">
  <h1>Night Train Club</h1>
  <article><div><b>MAS</b><b>SBC</b></div><p>9 May, 23:15</p><hr><p>Bed L4, coach B2</p></article>
  <button>Show at the door</button>
</main>` } },
    { h: { en: 'Sleep', hi: 'Sleep' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Sleep.** A screen for a phone. One big sentence and seven bars for the week.

- Texts: \`7 h 20 min. Not bad.\`, \`Saturday was the best night.\`.
- These styles must be there: \`.bars { align-items: flex-end }\`.`, hi: `**Sleep.** Phone ki ek screen. Ek bada vaakya aur hafte ke saat bar.

- Text: \`7 h 20 min. Not bad.\`, \`Saturday was the best night.\`.
- Ye styles zaroor hon: \`.bars { align-items: flex-end }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"7 h 20 min. Not bad.\\")","This text is missing: 7 h 20 min. Not bad.","Ye text nahi mila: 7 h 20 min. Not bad."],["js:has(\\"Saturday was the best night.\\")","This text is missing: Saturday was the best night.","Ye text nahi mila: Saturday was the best night."],".bars{align-items: flex-end",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eceaf6; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #12121d; color: #eceaf6; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #8d7bff; color: white; }
  .bars { display: flex; align-items: flex-end; gap: 10px; height: 260px; margin-top: auto; }
  .bars i { flex: 1; border-radius: 12px; background: linear-gradient(#8d7bff, #35356a); }
</style>
<main class="app">
  <h1>7 h 20 min. Not bad.</h1>
  <div class="bars"><i style="height: 60%"></i><i style="height: 75%"></i><i style="height: 50%"></i><i style="height: 90%"></i><i style="height: 70%"></i><i style="height: 100%"></i><i style="height: 73%"></i></div>
  <p>Saturday was the best night.</p>
</main>` } },
    { h: { en: 'News', hi: 'News' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**News.** A screen for a phone. One story with a photo, three without.

- Texts: \`Good morning\`, \`Station gets a new window\`, \`Rain at last in the south\`, \`The lift says sorry\`, \`Bread costs less from Monday\`.
- Files: \`photos/spacewalk.jpg\`.
- These styles must be there: \`figcaption { position: absolute }\`.`, hi: `**News.** Phone ki ek screen. Photo wali ek khabar, teen bina photo.

- Text: \`Good morning\`, \`Station gets a new window\`, \`Rain at last in the south\`, \`The lift says sorry\`, \`Bread costs less from Monday\`.
- Files: \`photos/spacewalk.jpg\`.
- Ye styles zaroor hon: \`figcaption { position: absolute }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Good morning\\")","This text is missing: Good morning","Ye text nahi mila: Good morning"],["js:has(\\"Station gets a new window\\")","This text is missing: Station gets a new window","Ye text nahi mila: Station gets a new window"],["js:has(\\"Rain at last in the south\\")","This text is missing: Rain at last in the south","Ye text nahi mila: Rain at last in the south"],["js:has(\\"The lift says sorry\\")","This text is missing: The lift says sorry","Ye text nahi mila: The lift says sorry"],["js:has(\\"Bread costs less from Monday\\")","This text is missing: Bread costs less from Monday","Ye text nahi mila: Bread costs less from Monday"],["js:SRC.includes('photos/spacewalk.jpg')","Use photos/spacewalk.jpg","photos/spacewalk.jpg lagao"],"figcaption{position: absolute",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #1e2a35; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #eef1f4; color: #1e2a35; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #3d617d; color: white; }
  figure { margin: 0; position: relative; }
  figure img { display: block; width: 100%; height: 230px; object-fit: cover; border-radius: 22px; }
  figcaption { position: absolute; inset: auto 0 0 0; padding: 40px 18px 16px; border-radius: 0 0 22px 22px; color: white; font-weight: 700; font-size: 20px; background: linear-gradient(transparent, black); }
  a { color: inherit; text-decoration: none; padding: 14px 0; border-bottom: 1px solid #00000022; }
</style>
<main class="app">
  <h1>Good morning</h1>
  <figure><img src="photos/spacewalk.jpg" alt="Astronaut"><figcaption>Station gets a new window</figcaption></figure>
  <a href="#1">Rain at last in the south</a>
  <a href="#2">The lift says sorry</a>
  <a href="#3">Bread costs less from Monday</a>
</main>` } },
    { h: { en: 'Timer', hi: 'Timer' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Timer.** A screen for a phone. A ring that shows how much is left.

- Texts: \`4:10\`, \`Eggs, medium\`, \`Stop\`.
- These styles must be there: \`button { background-color: #12866a }\`, \`.ring { border-radius: 50% }\`.`, hi: `**Timer.** Phone ki ek screen. Ring jo bacha samay dikhati hai.

- Text: \`4:10\`, \`Eggs, medium\`, \`Stop\`.
- Ye styles zaroor hon: \`button { background-color: #12866a }\`, \`.ring { border-radius: 50% }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"4:10\\")","This text is missing: 4:10","Ye text nahi mila: 4:10"],["js:has(\\"Eggs, medium\\")","This text is missing: Eggs, medium","Ye text nahi mila: Eggs, medium"],["js:has(\\"Stop\\")","This text is missing: Stop","Ye text nahi mila: Stop"],"button{background-color: #12866a",".ring{border-radius: 50%",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0f3d33; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #e9f7f1; color: #0f3d33; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #12866a; color: white; }
  .app { align-items: center; justify-content: center; }
  .ring { width: 260px; height: 260px; border-radius: 50%; display: grid; place-items: center; background: radial-gradient(#e9f7f1 62%, transparent 63%), conic-gradient(#12866a 65%, #00000018 0); }
  .ring b { font-size: 60px; font-weight: 300; }
  button { width: 100%; }
</style>
<main class="app">
  <div class="ring"><b>4:10</b></div>
  <p>Eggs, medium</p>
  <button>Stop</button>
</main>` } },
  ],
};
