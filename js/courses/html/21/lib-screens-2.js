export default {
  id: 'lib-screens-2',
  title: { en: 'App screens 2', hi: 'App screens 2' },
  blocks: [
    { en: 'Screens of phone apps, one below the other. Every app is a column of things with the same distance: `display: flex; flex-direction: column; gap`. Learn that one line, and you can build all of them.', hi: 'Phone apps ki screens, ek ke neeche ek. Har app barabar doori wali cheezon ka column hai: `display: flex; flex-direction: column; gap`. Ye ek line seekho, aur sab bana sakte ho.' },
    { h: { en: 'Settings', hi: 'Settings' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Settings.** A screen for a phone. Groups of rows, each with a word on the right.

- Texts: \`Settings\`, \`Language\`, \`Hinglish\`, \`Text size\`, \`Large\`, \`Dark mode\`, \`At night\`, \`My data\`, \`Only here\`, \`Help\`, \`Log out\`.
- These styles must be there: \`button { background-color: #3d617d }\`, \`li { display: flex }\`, \`ul { list-style-type: none }\`.`, hi: `**Settings.** Phone ki ek screen. Rows ke group, har ek mein right mein ek shabd.

- Text: \`Settings\`, \`Language\`, \`Hinglish\`, \`Text size\`, \`Large\`, \`Dark mode\`, \`At night\`, \`My data\`, \`Only here\`, \`Help\`, \`Log out\`.
- Ye styles zaroor hon: \`button { background-color: #3d617d }\`, \`li { display: flex }\`, \`ul { list-style-type: none }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Settings\\")","This text is missing: Settings","Ye text nahi mila: Settings"],["js:has(\\"Language\\")","This text is missing: Language","Ye text nahi mila: Language"],["js:has(\\"Hinglish\\")","This text is missing: Hinglish","Ye text nahi mila: Hinglish"],["js:has(\\"Text size\\")","This text is missing: Text size","Ye text nahi mila: Text size"],["js:has(\\"Large\\")","This text is missing: Large","Ye text nahi mila: Large"],["js:has(\\"Dark mode\\")","This text is missing: Dark mode","Ye text nahi mila: Dark mode"],["js:has(\\"At night\\")","This text is missing: At night","Ye text nahi mila: At night"],["js:has(\\"My data\\")","This text is missing: My data","Ye text nahi mila: My data"],["js:has(\\"Only here\\")","This text is missing: Only here","Ye text nahi mila: Only here"],["js:has(\\"Help\\")","This text is missing: Help","Ye text nahi mila: Help"],["js:has(\\"Log out\\")","This text is missing: Log out","Ye text nahi mila: Log out"],"button{background-color: #3d617d","li{display: flex","ul{list-style-type: none",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #1e2a35; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #eef1f4; color: #1e2a35; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #3d617d; color: white; }
  ul { list-style: none; padding: 0; margin: 0; background: white; border-radius: 20px; }
  li { display: flex; justify-content: space-between; padding: 16px 18px; }
  li + li { border-top: 1px solid #e3e8ec; }
  li span { opacity: 0.6; }
  button { margin-top: auto; }
</style>
<main class="app">
  <h1>Settings</h1>
  <ul><li>Language <span>Hinglish</span></li><li>Text size <span>Large</span></li><li>Dark mode <span>At night</span></li></ul>
  <ul><li>My data <span>Only here</span></li><li>Help <span>›</span></li></ul>
  <button>Log out</button>
</main>` } },
    { h: { en: 'Gallery', hi: 'Gallery' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Gallery.** A screen for a phone. Photos in a wall of three columns, one of them big.

- Texts: \`March\`.
- Files: \`photos/sea.jpg\`, \`photos/cat.jpg\`, \`photos/coffee.jpg\`, \`photos/hills.jpg\`, \`photos/strawberry.jpg\`, \`photos/city.jpg\`.
- These styles must be there: \`.wall { display: grid }\`.`, hi: `**Gallery.** Phone ki ek screen. Teen columns mein photos, ek badi.

- Text: \`March\`.
- Files: \`photos/sea.jpg\`, \`photos/cat.jpg\`, \`photos/coffee.jpg\`, \`photos/hills.jpg\`, \`photos/strawberry.jpg\`, \`photos/city.jpg\`.
- Ye styles zaroor hon: \`.wall { display: grid }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"March\\")","This text is missing: March","Ye text nahi mila: March"],["js:SRC.includes('photos/sea.jpg')","Use photos/sea.jpg","photos/sea.jpg lagao"],["js:SRC.includes('photos/cat.jpg')","Use photos/cat.jpg","photos/cat.jpg lagao"],["js:SRC.includes('photos/coffee.jpg')","Use photos/coffee.jpg","photos/coffee.jpg lagao"],["js:SRC.includes('photos/hills.jpg')","Use photos/hills.jpg","photos/hills.jpg lagao"],["js:SRC.includes('photos/strawberry.jpg')","Use photos/strawberry.jpg","photos/strawberry.jpg lagao"],["js:SRC.includes('photos/city.jpg')","Use photos/city.jpg","photos/city.jpg lagao"],".wall{display: grid",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #551631; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #ffeff4; color: #551631; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #d02f66; color: white; }
  .wall { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .wall img { width: 100%; height: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; }
  .wall img:first-child { grid-column: span 2; grid-row: span 2; }
</style>
<main class="app">
  <h1>March</h1>
  <div class="wall"><img src="photos/sea.jpg" alt=""><img src="photos/cat.jpg" alt=""><img src="photos/coffee.jpg" alt=""><img src="photos/hills.jpg" alt=""><img src="photos/strawberry.jpg" alt=""><img src="photos/city.jpg" alt=""></div>
</main>` } },
    { h: { en: 'Smart home', hi: 'Smart home' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Smart home.** A screen for a phone. Four big tiles, the ones that are on glow.

- Texts: \`Home\`, \`Lamp\`, \`Fan\`, \`Door locked\`, \`Music\`, \`Good night\`.
- These styles must be there: \`button { background-color: #8d7bff }\`, \`.tiles { display: grid }\`.`, hi: `**Smart home.** Phone ki ek screen. Chaar badi tiles, chalu wali chamakti hain.

- Text: \`Home\`, \`Lamp\`, \`Fan\`, \`Door locked\`, \`Music\`, \`Good night\`.
- Ye styles zaroor hon: \`button { background-color: #8d7bff }\`, \`.tiles { display: grid }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Home\\")","This text is missing: Home","Ye text nahi mila: Home"],["js:has(\\"Lamp\\")","This text is missing: Lamp","Ye text nahi mila: Lamp"],["js:has(\\"Fan\\")","This text is missing: Fan","Ye text nahi mila: Fan"],["js:has(\\"Door locked\\")","This text is missing: Door locked","Ye text nahi mila: Door locked"],["js:has(\\"Music\\")","This text is missing: Music","Ye text nahi mila: Music"],["js:has(\\"Good night\\")","This text is missing: Good night","Ye text nahi mila: Good night"],"button{background-color: #8d7bff",".tiles{display: grid",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eceaf6; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #12121d; color: #eceaf6; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #8d7bff; color: white; }
  .tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .tiles b { aspect-ratio: 1; display: grid; place-content: end start; padding: 18px; border-radius: 26px; background: #232335; }
  .tiles .on { background: #8d7bff; box-shadow: 0 0 40px #8d7bff88; color: #12121d; }
  button { margin-top: auto; }
</style>
<main class="app">
  <h1>Home</h1>
  <div class="tiles"><b class="on">Lamp</b><b>Fan</b><b class="on">Door locked</b><b>Music</b></div>
  <button>Good night</button>
</main>` } },
    { h: { en: 'Plant care', hi: 'Plant care' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Plant care.** A screen for a phone. Cards with the day of the next water.

- Texts: \`My plants\`, \`Tulsi\`, \`Water today\`, \`Money plant\`, \`Water in 3 days\`, \`Aloe\`, \`Leave it alone\`, \`Add a plant\`.
- These styles must be there: \`button { background-color: #12866a }\`, \`.card { border-radius: 20px }\`.`, hi: `**Plant care.** Phone ki ek screen. Cards, agle paani ke din ke saath.

- Text: \`My plants\`, \`Tulsi\`, \`Water today\`, \`Money plant\`, \`Water in 3 days\`, \`Aloe\`, \`Leave it alone\`, \`Add a plant\`.
- Ye styles zaroor hon: \`button { background-color: #12866a }\`, \`.card { border-radius: 20px }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"My plants\\")","This text is missing: My plants","Ye text nahi mila: My plants"],["js:has(\\"Tulsi\\")","This text is missing: Tulsi","Ye text nahi mila: Tulsi"],["js:has(\\"Water today\\")","This text is missing: Water today","Ye text nahi mila: Water today"],["js:has(\\"Money plant\\")","This text is missing: Money plant","Ye text nahi mila: Money plant"],["js:has(\\"Water in 3 days\\")","This text is missing: Water in 3 days","Ye text nahi mila: Water in 3 days"],["js:has(\\"Aloe\\")","This text is missing: Aloe","Ye text nahi mila: Aloe"],["js:has(\\"Leave it alone\\")","This text is missing: Leave it alone","Ye text nahi mila: Leave it alone"],["js:has(\\"Add a plant\\")","This text is missing: Add a plant","Ye text nahi mila: Add a plant"],"button{background-color: #12866a",".card{border-radius: 20px",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0f3d33; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #e9f7f1; color: #0f3d33; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #12866a; color: white; }
  .card { padding: 16px; border-radius: 20px; background: #0f3d3314; }
  .card b { font-size: 20px; }
  progress { width: 100%; accent-color: #12866a; }
  button { margin-top: auto; }
</style>
<main class="app">
  <h1>My plants</h1>
  <div class="card"><b>Tulsi</b><p>Water today</p><progress max="7" value="7"></progress></div>
  <div class="card"><b>Money plant</b><p>Water in 3 days</p><progress max="7" value="4"></progress></div>
  <div class="card"><b>Aloe</b><p>Leave it alone</p><progress max="7" value="1"></progress></div>
  <button>Add a plant</button>
</main>` } },
    { h: { en: 'Learning a language', hi: 'Learning a language' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Learning a language.** A screen for a phone. One question, four answers, the progress on top.

- Texts: \`What is "rain"?\`, \`सूरज\`, \`आम\`.
- These styles must be there: \`h1 { font-size: 40px }\`.`, hi: `**Learning a language.** Phone ki ek screen. Ek sawaal, chaar jawab, upar progress.

- Text: \`What is "rain"?\`, \`सूरज\`, \`आम\`.
- Ye styles zaroor hon: \`h1 { font-size: 40px }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"What is \\\\\\"rain\\\\\\"?\\")","This text is missing: What is \\"rain\\"?","Ye text nahi mila: What is \\"rain\\"?"],["js:has(\\"सूरज\\")","This text is missing: सूरज","Ye text nahi mila: सूरज"],["js:has(\\"आम\\")","This text is missing: आम","Ye text nahi mila: आम"],"h1{font-size: 40px",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #2f1b5c; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #f4effe; color: #2f1b5c; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #7044e0; color: white; }
  progress { width: 100%; accent-color: #7044e0; }
  h1 { margin: auto 0; font-size: 40px; }
  button { background: white; color: #2f1b5c; box-shadow: 0 4px 0 #7044e0; font-size: 20px; }
</style>
<main class="app">
  <progress max="10" value="6" aria-label="Progress"></progress>
  <h1>What is "rain"?</h1>
  <button>बारिश</button>
  <button>सूरज</button>
  <button>किताब</button>
  <button>आम</button>
</main>` } },
    { h: { en: 'Leaderboard', hi: 'Leaderboard' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Leaderboard.** A screen for a phone. Three on a stage, the others in a list.

- Texts: \`This week\`, \`Omar\`, \`Asha\`, \`Ira\`, \`Kabir\`, \`Joy\`, \`You\`.
- These styles must be there: \`.stage { align-items: flex-end }\`.`, hi: `**Leaderboard.** Phone ki ek screen. Teen stage par, baaki list mein.

- Text: \`This week\`, \`Omar\`, \`Asha\`, \`Ira\`, \`Kabir\`, \`Joy\`, \`You\`.
- Ye styles zaroor hon: \`.stage { align-items: flex-end }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"This week\\")","This text is missing: This week","Ye text nahi mila: This week"],["js:has(\\"Omar\\")","This text is missing: Omar","Ye text nahi mila: Omar"],["js:has(\\"Asha\\")","This text is missing: Asha","Ye text nahi mila: Asha"],["js:has(\\"Ira\\")","This text is missing: Ira","Ye text nahi mila: Ira"],["js:has(\\"Kabir\\")","This text is missing: Kabir","Ye text nahi mila: Kabir"],["js:has(\\"Joy\\")","This text is missing: Joy","Ye text nahi mila: Joy"],["js:has(\\"You\\")","This text is missing: You","Ye text nahi mila: You"],".stage{align-items: flex-end",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #423000; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #fff7e0; color: #423000; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #b77900; color: white; }
  .stage { display: flex; align-items: flex-end; gap: 8px; height: 230px; }
  .stage b { flex: 1; display: grid; align-content: space-between; justify-items: center; padding: 12px; height: 120px; border-radius: 18px 18px 0 0; background: #b77900; color: white; }
  .stage b:nth-child(2) { height: 190px; }
  .stage b:nth-child(3) { height: 90px; }
  .stage i { font-size: 34px; font-style: normal; }
  li { padding: 14px 0; border-bottom: 1px solid #00000022; }
</style>
<main class="app">
  <h1>This week</h1>
  <div class="stage"><b>Omar<i>2</i></b><b>Asha<i>1</i></b><b>Ira<i>3</i></b></div>
  <ol start="4"><li>Kabir</li><li>Joy</li><li>You</li></ol>
</main>` } },
    { h: { en: 'Where is my parcel', hi: 'Where is my parcel' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Where is my parcel.** A screen for a phone. A line with points, the finished ones are filled.

- Texts: \`Almost there\`, \`Between two and four o'clock\`, \`Packed\`, \`On the way\`, \`In your street\`, \`At your door\`, \`Call the driver\`.
- These styles must be there: \`button { background-color: #e2512f }\`, \`li { position: relative }\`.`, hi: `**Where is my parcel.** Phone ki ek screen. Points wali line, poore hue bhare.

- Text: \`Almost there\`, \`Between two and four o'clock\`, \`Packed\`, \`On the way\`, \`In your street\`, \`At your door\`, \`Call the driver\`.
- Ye styles zaroor hon: \`button { background-color: #e2512f }\`, \`li { position: relative }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Almost there\\")","This text is missing: Almost there","Ye text nahi mila: Almost there"],["js:has(\\"Between two and four o'clock\\")","This text is missing: Between two and four o'clock","Ye text nahi mila: Between two and four o'clock"],["js:has(\\"Packed\\")","This text is missing: Packed","Ye text nahi mila: Packed"],["js:has(\\"On the way\\")","This text is missing: On the way","Ye text nahi mila: On the way"],["js:has(\\"In your street\\")","This text is missing: In your street","Ye text nahi mila: In your street"],["js:has(\\"At your door\\")","This text is missing: At your door","Ye text nahi mila: At your door"],["js:has(\\"Call the driver\\")","This text is missing: Call the driver","Ye text nahi mila: Call the driver"],"button{background-color: #e2512f","li{position: relative",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #4c1f15; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #fff0ec; color: #4c1f15; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #e2512f; color: white; }
  ol { list-style: none; margin: 20px 0 0 12px; padding: 0; border-left: 4px solid #e2512f; }
  li { position: relative; padding: 0 0 40px 26px; font-size: 20px; }
  li::before { content: ""; position: absolute; left: -14px; top: 2px; box-sizing: border-box; width: 24px; height: 24px; border-radius: 50%; border: 4px solid #e2512f; background: #fff0ec; }
  .done::before { background: #e2512f; }
  button { margin-top: auto; }
</style>
<main class="app">
  <h1>Almost there</h1>
  <p>Between two and four o'clock</p>
  <ol><li class="done">Packed</li><li class="done">On the way</li><li>In your street</li><li>At your door</li></ol>
  <button>Call the driver</button>
</main>` } },
    { h: { en: 'Doctor, free times', hi: 'Doctor, free times' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Doctor, free times.** A screen for a phone. Days in a row, times as buttons, one is chosen.

- Texts: \`Dr. Leela Menon\`, \`Children's dentist\`, \`Mon 3\`, \`Tue 4\`, \`Wed 5\`, \`9:00\`, \`9:30\`, \`11:00\`, \`16:30\`, \`Take 9:30\`.
- These styles must be there: \`button { background-color: #1d6fd1 }\`, \`.times { display: grid }\`.`, hi: `**Doctor, free times.** Phone ki ek screen. Dino ki line, samay ke button, ek chuna hua.

- Text: \`Dr. Leela Menon\`, \`Children's dentist\`, \`Mon 3\`, \`Tue 4\`, \`Wed 5\`, \`9:00\`, \`9:30\`, \`11:00\`, \`16:30\`, \`Take 9:30\`.
- Ye styles zaroor hon: \`button { background-color: #1d6fd1 }\`, \`.times { display: grid }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Dr. Leela Menon\\")","This text is missing: Dr. Leela Menon","Ye text nahi mila: Dr. Leela Menon"],["js:has(\\"Children's dentist\\")","This text is missing: Children's dentist","Ye text nahi mila: Children's dentist"],["js:has(\\"Mon 3\\")","This text is missing: Mon 3","Ye text nahi mila: Mon 3"],["js:has(\\"Tue 4\\")","This text is missing: Tue 4","Ye text nahi mila: Tue 4"],["js:has(\\"Wed 5\\")","This text is missing: Wed 5","Ye text nahi mila: Wed 5"],["js:has(\\"9:00\\")","This text is missing: 9:00","Ye text nahi mila: 9:00"],["js:has(\\"9:30\\")","This text is missing: 9:30","Ye text nahi mila: 9:30"],["js:has(\\"11:00\\")","This text is missing: 11:00","Ye text nahi mila: 11:00"],["js:has(\\"16:30\\")","This text is missing: 16:30","Ye text nahi mila: 16:30"],["js:has(\\"Take 9:30\\")","This text is missing: Take 9:30","Ye text nahi mila: Take 9:30"],"button{background-color: #1d6fd1",".times{display: grid",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #10304f; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #eaf3fd; color: #10304f; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #1d6fd1; color: white; }
  .days, .times { display: grid; gap: 10px; }
  .days { grid-template-columns: repeat(3, 1fr); }
  .times { grid-template-columns: 1fr 1fr; }
  .days b, .times span { padding: 16px; text-align: center; border-radius: 16px; background: white; }
  .days .on, .times .on { background: #10304f; color: white; }
  button { margin-top: auto; }
</style>
<main class="app">
  <h1>Dr. Leela Menon</h1>
  <p>Children's dentist</p>
  <div class="days"><b>Mon 3</b><b class="on">Tue 4</b><b>Wed 5</b></div>
  <div class="times"><span>9:00</span><span class="on">9:30</span><span>11:00</span><span>16:30</span></div>
  <button>Take 9:30</button>
</main>` } },
    { h: { en: 'Voice memo', hi: 'Voice memo' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Voice memo.** A screen for a phone. A wave of bars and one round red button.

- Texts: \`00:14\`, \`Idea for a song\`.
- These styles must be there: \`button { background-color: #d02f66 }\`, \`.wave i { animation-name: beat }\`, \`button { border-radius: 50% }\`.`, hi: `**Voice memo.** Phone ki ek screen. Bars ki wave aur ek gol laal button.

- Text: \`00:14\`, \`Idea for a song\`.
- Ye styles zaroor hon: \`button { background-color: #d02f66 }\`, \`.wave i { animation-name: beat }\`, \`button { border-radius: 50% }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"00:14\\")","This text is missing: 00:14","Ye text nahi mila: 00:14"],["js:has(\\"Idea for a song\\")","This text is missing: Idea for a song","Ye text nahi mila: Idea for a song"],"button{background-color: #d02f66",".wave i{animation-name: beat","button{border-radius: 50%",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #551631; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #ffeff4; color: #551631; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #d02f66; color: white; }
  .app { align-items: center; justify-content: center; }
  h1 { font-size: 60px; font-weight: 200; }
  .wave { display: flex; align-items: center; gap: 7px; height: 120px; }
  .wave i { width: 7px; height: 100%; border-radius: 4px; background: #d02f66; animation: beat 0.9s ease-in-out infinite alternate; }
  .wave i:nth-child(2n) { animation-delay: -0.5s; }
  .wave i:nth-child(3n) { animation-delay: -0.3s; }
  button { width: 84px; height: 84px; border-radius: 50%; border: 8px solid white; }
  @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); }; }
</style>
<main class="app">
  <h1>00:14</h1>
  <div class="wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <p>Idea for a song</p>
  <button aria-label="Stop"></button>
</main>` } },
  ],
};
