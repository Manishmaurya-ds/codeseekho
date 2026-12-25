export default {
  id: 'lib-screens-1',
  title: { en: 'App screens 1', hi: 'App screens 1' },
  blocks: [
    { en: 'Screens of phone apps, one below the other. Every app is a column of things with the same distance: `display: flex; flex-direction: column; gap`. Learn that one line, and you can build all of them.', hi: 'Phone apps ki screens, ek ke neeche ek. Har app barabar doori wali cheezon ka column hai: `display: flex; flex-direction: column; gap`. Ye ek line seekho, aur sab bana sakte ho.' },
    { h: { en: 'Log in', hi: 'Log in' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Log in.** A screen for a phone. Two fields and one big button.

- Texts: \`Good to see you\`, \`Mail\`, \`Password\`, \`Log in\`, \`I am new here\`.
- These styles must be there: \`button { background-color: #7044e0 }\`, \`button { border-radius: 16px }\`.`, hi: `**Log in.** Phone ki ek screen. Do field aur ek bada button.

- Text: \`Good to see you\`, \`Mail\`, \`Password\`, \`Log in\`, \`I am new here\`.
- Ye styles zaroor hon: \`button { background-color: #7044e0 }\`, \`button { border-radius: 16px }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Good to see you\\")","This text is missing: Good to see you","Ye text nahi mila: Good to see you"],["js:has(\\"Mail\\")","This text is missing: Mail","Ye text nahi mila: Mail"],["js:has(\\"Password\\")","This text is missing: Password","Ye text nahi mila: Password"],["js:has(\\"Log in\\")","This text is missing: Log in","Ye text nahi mila: Log in"],["js:has(\\"I am new here\\")","This text is missing: I am new here","Ye text nahi mila: I am new here"],"button{background-color: #7044e0","button{border-radius: 16px",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #2f1b5c; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #f4effe; color: #2f1b5c; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #7044e0; color: white; }
  label { display: grid; gap: 6px; }
  input { font: inherit; padding: 16px; border: 0; border-radius: 16px; }
  a { color: inherit; text-align: center; }
  h1 { margin-top: auto; }
</style>
<main class="app">
  <h1>Good to see you</h1>
  <label>Mail <input type="email"></label>
  <label>Password <input type="password"></label>
  <button>Log in</button>
  <a href="#new">I am new here</a>
</main>` } },
    { h: { en: 'Welcome screen', hi: 'Welcome screen' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Welcome screen.** A screen for a phone. A picture, a promise, a button, three dots.

- Texts: \`Ride more, worry less\`, \`We tell you when the rain comes and where the hills are.\`, \`Show me\`.
- Files: \`pics/bike.svg\`.
- These styles must be there: \`button { background-color: #e2512f }\`, \`.dots { display: flex }\`.`, hi: `**Welcome screen.** Phone ki ek screen. Picture, vaada, button, teen dots.

- Text: \`Ride more, worry less\`, \`We tell you when the rain comes and where the hills are.\`, \`Show me\`.
- Files: \`pics/bike.svg\`.
- Ye styles zaroor hon: \`button { background-color: #e2512f }\`, \`.dots { display: flex }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Ride more, worry less\\")","This text is missing: Ride more, worry less","Ye text nahi mila: Ride more, worry less"],["js:has(\\"We tell you when the rain comes and where the hills are.\\")","This text is missing: We tell you when the rain comes and where the hills are.","Ye text nahi mila: We tell you when the rain comes and where the hills are."],["js:has(\\"Show me\\")","This text is missing: Show me","Ye text nahi mila: Show me"],["js:SRC.includes('pics/bike.svg')","Use pics/bike.svg","pics/bike.svg lagao"],"button{background-color: #e2512f",".dots{display: flex",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #4c1f15; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #fff0ec; color: #4c1f15; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #e2512f; color: white; }
  img { width: 100%; border-radius: 26px; }
  .dots { display: flex; gap: 8px; justify-content: center; margin-top: auto; }
  .dots i { width: 10px; height: 10px; border-radius: 5px; background: #e2512f55; }
  .dots .on { width: 28px; background: #e2512f; }
</style>
<main class="app">
  <img src="pics/bike.svg" alt="">
  <h1>Ride more, worry less</h1>
  <p>We tell you when the rain comes and where the hills are.</p>
  <div class="dots"><i class="on"></i><i></i><i></i></div>
  <button>Show me</button>
</main>` } },
    { h: { en: 'Profile', hi: 'Profile' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Profile.** A screen for a phone. A round picture, three numbers, a list.

- Texts: \`Asha Verma\`, \`48\`, \`posts\`, \`1,204\`, \`friends\`, \`17\`, \`cities\`, \`Write to Asha\`.
- Files: \`pics/asha.svg\`.
- These styles must be there: \`button { background-color: #1d6fd1 }\`, \`img { border-radius: 50% }\`.`, hi: `**Profile.** Phone ki ek screen. Gol picture, teen number, list.

- Text: \`Asha Verma\`, \`48\`, \`posts\`, \`1,204\`, \`friends\`, \`17\`, \`cities\`, \`Write to Asha\`.
- Files: \`pics/asha.svg\`.
- Ye styles zaroor hon: \`button { background-color: #1d6fd1 }\`, \`img { border-radius: 50% }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Asha Verma\\")","This text is missing: Asha Verma","Ye text nahi mila: Asha Verma"],["js:has(\\"48\\")","This text is missing: 48","Ye text nahi mila: 48"],["js:has(\\"posts\\")","This text is missing: posts","Ye text nahi mila: posts"],["js:has(\\"1,204\\")","This text is missing: 1,204","Ye text nahi mila: 1,204"],["js:has(\\"friends\\")","This text is missing: friends","Ye text nahi mila: friends"],["js:has(\\"17\\")","This text is missing: 17","Ye text nahi mila: 17"],["js:has(\\"cities\\")","This text is missing: cities","Ye text nahi mila: cities"],["js:has(\\"Write to Asha\\")","This text is missing: Write to Asha","Ye text nahi mila: Write to Asha"],["js:SRC.includes('pics/asha.svg')","Use pics/asha.svg","pics/asha.svg lagao"],"button{background-color: #1d6fd1","img{border-radius: 50%",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #10304f; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #eaf3fd; color: #10304f; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #1d6fd1; color: white; }
  .app { text-align: center; }
  img { width: 130px; border-radius: 50%; margin: 20px auto 0; }
  dl { display: flex; justify-content: space-between; margin: 10px 0; }
  dt { font-size: 26px; font-weight: 800; color: #1d6fd1; }
  dd { margin: 0; }
</style>
<main class="app">
  <img src="pics/asha.svg" alt="Asha">
  <h1>Asha Verma</h1>
  <dl><div><dt>48</dt><dd>posts</dd></div><div><dt>1,204</dt><dd>friends</dd></div><div><dt>17</dt><dd>cities</dd></div></dl>
  <button>Write to Asha</button>
</main>` } },
    { h: { en: 'Chat', hi: 'Chat' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Chat.** A screen for a phone. Messages on the left and on the right.

- Texts: \`Omar\`, \`Did you feed the cat?\`, \`Which cat?\`, \`The one on your laptop.\`, \`Ah. That cat.\`, \`Send\`.
- These styles must be there: \`button { background-color: #12866a }\`, \`.in { align-self: flex-start }\`, \`.out { align-self: flex-end }\`.`, hi: `**Chat.** Phone ki ek screen. Left aur right mein messages.

- Text: \`Omar\`, \`Did you feed the cat?\`, \`Which cat?\`, \`The one on your laptop.\`, \`Ah. That cat.\`, \`Send\`.
- Ye styles zaroor hon: \`button { background-color: #12866a }\`, \`.in { align-self: flex-start }\`, \`.out { align-self: flex-end }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Omar\\")","This text is missing: Omar","Ye text nahi mila: Omar"],["js:has(\\"Did you feed the cat?\\")","This text is missing: Did you feed the cat?","Ye text nahi mila: Did you feed the cat?"],["js:has(\\"Which cat?\\")","This text is missing: Which cat?","Ye text nahi mila: Which cat?"],["js:has(\\"The one on your laptop.\\")","This text is missing: The one on your laptop.","Ye text nahi mila: The one on your laptop."],["js:has(\\"Ah. That cat.\\")","This text is missing: Ah. That cat.","Ye text nahi mila: Ah. That cat."],["js:has(\\"Send\\")","This text is missing: Send","Ye text nahi mila: Send"],"button{background-color: #12866a",".in{align-self: flex-start",".out{align-self: flex-end",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0f3d33; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #e9f7f1; color: #0f3d33; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #12866a; color: white; }
  .in, .out { padding: 12px 18px; border-radius: 20px; max-width: 75%; }
  .in { align-self: flex-start; background: white; }
  .out { align-self: flex-end; background: #12866a; color: white; }
  form { display: flex; gap: 8px; margin-top: auto; }
  input { flex: 1; min-width: 0; border: 0; border-radius: 16px; padding: 14px; font: inherit; }
</style>
<main class="app">
  <h1>Omar</h1>
  <p class="in">Did you feed the cat?</p>
  <p class="out">Which cat?</p>
  <p class="in">The one on your laptop.</p>
  <p class="out">Ah. That cat.</p>
  <form><input aria-label="Message"><button>Send</button></form>
</main>` } },
    { h: { en: 'Music player', hi: 'Music player' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Music player.** A screen for a phone. Big cover, title, a line for the time, three buttons.

- Texts: \`Songs for lifts\`, \`Neon Raga\`.
- Files: \`photos/guitar.jpg\`.
- These styles must be there: \`button { background-color: #8d7bff }\`, \`img { aspect-ratio: 1 }\`, \`nav button { border-radius: 50% }\`.`, hi: `**Music player.** Phone ki ek screen. Bada cover, title, samay ki line, teen button.

- Text: \`Songs for lifts\`, \`Neon Raga\`.
- Files: \`photos/guitar.jpg\`.
- Ye styles zaroor hon: \`button { background-color: #8d7bff }\`, \`img { aspect-ratio: 1 }\`, \`nav button { border-radius: 50% }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Songs for lifts\\")","This text is missing: Songs for lifts","Ye text nahi mila: Songs for lifts"],["js:has(\\"Neon Raga\\")","This text is missing: Neon Raga","Ye text nahi mila: Neon Raga"],["js:SRC.includes('photos/guitar.jpg')","Use photos/guitar.jpg","photos/guitar.jpg lagao"],"button{background-color: #8d7bff","img{aspect-ratio: 1","nav button{border-radius: 50%",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eceaf6; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #12121d; color: #eceaf6; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #8d7bff; color: white; }
  img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 26px; }
  progress { width: 100%; accent-color: #8d7bff; }
  nav { display: flex; justify-content: center; align-items: center; gap: 16px; }
  nav button { border-radius: 50%; width: 58px; height: 58px; padding: 0; }
  nav .big { width: 80px; height: 80px; font-size: 28px; }
</style>
<main class="app">
  <img src="photos/guitar.jpg" alt="Guitar player">
  <h1>Songs for lifts</h1>
  <p>Neon Raga</p>
  <progress max="100" value="38" aria-label="Time"></progress>
  <nav><button aria-label="Back">⏮</button><button class="big" aria-label="Play">▶</button><button aria-label="Next">⏭</button></nav>
</main>` } },
    { h: { en: 'Weather', hi: 'Weather' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Weather.** A screen for a phone. One very big number, then the hours in a row that scrolls.

- Texts: \`Shillong\`, \`19°\`, \`Rain until four, then a rainbow, perhaps\`, \`13\`, \`14\`, \`18°\`, \`15\`, \`16\`, \`20°\`, \`17\`, \`21°\`, \`18\`.
- These styles must be there: \`.hours { overflow-x: auto }\`.`, hi: `**Weather.** Phone ki ek screen. Ek bahut bada number, phir ghanton ki scroll hoti line.

- Text: \`Shillong\`, \`19°\`, \`Rain until four, then a rainbow, perhaps\`, \`13\`, \`14\`, \`18°\`, \`15\`, \`16\`, \`20°\`, \`17\`, \`21°\`, \`18\`.
- Ye styles zaroor hon: \`.hours { overflow-x: auto }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Shillong\\")","This text is missing: Shillong","Ye text nahi mila: Shillong"],["js:has(\\"19°\\")","This text is missing: 19°","Ye text nahi mila: 19°"],["js:has(\\"Rain until four, then a rainbow, perhaps\\")","This text is missing: Rain until four, then a rainbow, perhaps","Ye text nahi mila: Rain until four, then a rainbow, perhaps"],["js:has(\\"13\\")","This text is missing: 13","Ye text nahi mila: 13"],["js:has(\\"14\\")","This text is missing: 14","Ye text nahi mila: 14"],["js:has(\\"18°\\")","This text is missing: 18°","Ye text nahi mila: 18°"],["js:has(\\"15\\")","This text is missing: 15","Ye text nahi mila: 15"],["js:has(\\"16\\")","This text is missing: 16","Ye text nahi mila: 16"],["js:has(\\"20°\\")","This text is missing: 20°","Ye text nahi mila: 20°"],["js:has(\\"17\\")","This text is missing: 17","Ye text nahi mila: 17"],["js:has(\\"21°\\")","This text is missing: 21°","Ye text nahi mila: 21°"],["js:has(\\"18\\")","This text is missing: 18","Ye text nahi mila: 18"],".hours{overflow-x: auto",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #10304f; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #eaf3fd; color: #10304f; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #1d6fd1; color: white; }
  .app { background: linear-gradient(#1d6fd1, #9fc6ee); color: white; }
  h1 { font-size: 130px; font-weight: 200; }
  .hours { display: flex; gap: 10px; overflow-x: auto; margin-top: auto; }
  .hours div { flex: none; width: 64px; padding: 14px 0; text-align: center; border-radius: 18px; background: rgb(255 255 255 / 25%); }
  .hours b { display: block; font-size: 20px; }
</style>
<main class="app">
  <p>Shillong</p>
  <h1>19°</h1>
  <p>Rain until four, then a rainbow, perhaps</p>
  <div class="hours"><div>13<b>19°</b></div><div>14<b>18°</b></div><div>15<b>18°</b></div><div>16<b>20°</b></div><div>17<b>21°</b></div><div>18<b>19°</b></div></div>
</main>` } },
    { h: { en: 'Alarm', hi: 'Alarm' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Alarm.** A screen for a phone. Times with switches.

- Texts: \`Alarms\`, \`5:40\`, \`6:15\`, \`7:30\`, \`New alarm\`.
- These styles must be there: \`button { background-color: #8d7bff }\`, \`input { appearance: none }\`.`, hi: `**Alarm.** Phone ki ek screen. Samay, switch ke saath.

- Text: \`Alarms\`, \`5:40\`, \`6:15\`, \`7:30\`, \`New alarm\`.
- Ye styles zaroor hon: \`button { background-color: #8d7bff }\`, \`input { appearance: none }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Alarms\\")","This text is missing: Alarms","Ye text nahi mila: Alarms"],["js:has(\\"5:40\\")","This text is missing: 5:40","Ye text nahi mila: 5:40"],["js:has(\\"6:15\\")","This text is missing: 6:15","Ye text nahi mila: 6:15"],["js:has(\\"7:30\\")","This text is missing: 7:30","Ye text nahi mila: 7:30"],["js:has(\\"New alarm\\")","This text is missing: New alarm","Ye text nahi mila: New alarm"],"button{background-color: #8d7bff","input{appearance: none",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eceaf6; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #12121d; color: #eceaf6; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #8d7bff; color: white; }
  label { display: flex; justify-content: space-between; align-items: center; font-size: 40px; font-weight: 300; padding: 12px 0; border-bottom: 1px solid #333344; }
  input { appearance: none; width: 58px; height: 34px; border-radius: 17px; background: #333344; position: relative; transition: background 0.3s; }
  input::before { content: ""; position: absolute; left: 4px; top: 4px; width: 26px; height: 26px; border-radius: 50%; background: white; transition: translate 0.3s; }
  input:checked { background: #8d7bff; }
  input:checked::before { translate: 24px 0; }
  button { margin-top: auto; }
</style>
<main class="app">
  <h1>Alarms</h1>
  <label>5:40 <input type="checkbox" checked></label>
  <label>6:15 <input type="checkbox"></label>
  <label>7:30 <input type="checkbox" checked></label>
  <button>New alarm</button>
</main>` } },
    { h: { en: 'Fitness rings', hi: 'Fitness rings' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Fitness rings.** A screen for a phone. Three rings made with SVG.

- Texts: \`Today\`, \`8,200 steps\`, \`36 minutes of sweat\`, \`4 of 12 hours standing\`.
- These styles must be there: \`svg { fill: none }\`, \`svg { stroke-linecap: round }\`.`, hi: `**Fitness rings.** Phone ki ek screen. SVG se teen ring.

- Text: \`Today\`, \`8,200 steps\`, \`36 minutes of sweat\`, \`4 of 12 hours standing\`.
- Ye styles zaroor hon: \`svg { fill: none }\`, \`svg { stroke-linecap: round }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Today\\")","This text is missing: Today","Ye text nahi mila: Today"],["js:has(\\"8,200 steps\\")","This text is missing: 8,200 steps","Ye text nahi mila: 8,200 steps"],["js:has(\\"36 minutes of sweat\\")","This text is missing: 36 minutes of sweat","Ye text nahi mila: 36 minutes of sweat"],["js:has(\\"4 of 12 hours standing\\")","This text is missing: 4 of 12 hours standing","Ye text nahi mila: 4 of 12 hours standing"],"svg{fill: none","svg{stroke-linecap: round",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #4c1f15; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #fff0ec; color: #4c1f15; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #e2512f; color: white; }
  svg { transform: rotate(-90deg); fill: none; stroke-width: 10; stroke-linecap: round; }
  circle { stroke: #e2512f; }
  circle:nth-child(2) { stroke: #18a078; }
  circle:nth-child(3) { stroke: #3f6df0; }
  p { font-size: 20px; }
</style>
<main class="app">
  <h1>Today</h1>
  <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="82 100"/><circle cx="60" cy="60" r="37" pathLength="100" stroke-dasharray="60 100"/><circle cx="60" cy="60" r="24" pathLength="100" stroke-dasharray="35 100"/></svg>
  <p>8,200 steps</p>
  <p>36 minutes of sweat</p>
  <p>4 of 12 hours standing</p>
</main>` } },
    { h: { en: 'Shopping bag', hi: 'Shopping bag' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Shopping bag.** A screen for a phone. Things with a picture, a name, a price. The sum at the foot.

- Texts: \`Your bag\`, \`Morning cup\`, \`₹350\`, \`Rose serum\`, \`₹900\`, \`Together\`, \`₹1,250\`, \`Order now\`.
- Files: \`photos/cup.jpg\`, \`photos/serum.jpg\`.
- These styles must be there: \`button { background-color: #b77900 }\`, \`article { display: grid }\`, \`.sum { justify-content: space-between }\`.`, hi: `**Shopping bag.** Phone ki ek screen. Picture, naam, daam wali cheezein. Neeche jod.

- Text: \`Your bag\`, \`Morning cup\`, \`₹350\`, \`Rose serum\`, \`₹900\`, \`Together\`, \`₹1,250\`, \`Order now\`.
- Files: \`photos/cup.jpg\`, \`photos/serum.jpg\`.
- Ye styles zaroor hon: \`button { background-color: #b77900 }\`, \`article { display: grid }\`, \`.sum { justify-content: space-between }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Your bag\\")","This text is missing: Your bag","Ye text nahi mila: Your bag"],["js:has(\\"Morning cup\\")","This text is missing: Morning cup","Ye text nahi mila: Morning cup"],["js:has(\\"₹350\\")","This text is missing: ₹350","Ye text nahi mila: ₹350"],["js:has(\\"Rose serum\\")","This text is missing: Rose serum","Ye text nahi mila: Rose serum"],["js:has(\\"₹900\\")","This text is missing: ₹900","Ye text nahi mila: ₹900"],["js:has(\\"Together\\")","This text is missing: Together","Ye text nahi mila: Together"],["js:has(\\"₹1,250\\")","This text is missing: ₹1,250","Ye text nahi mila: ₹1,250"],["js:has(\\"Order now\\")","This text is missing: Order now","Ye text nahi mila: Order now"],["js:SRC.includes('photos/cup.jpg')","Use photos/cup.jpg","photos/cup.jpg lagao"],["js:SRC.includes('photos/serum.jpg')","Use photos/serum.jpg","photos/serum.jpg lagao"],"button{background-color: #b77900","article{display: grid",".sum{justify-content: space-between",["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen.","Kuch screen se chauda hai."]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #423000; font-family: system-ui, sans-serif; }
  .app { box-sizing: border-box; width: min(100%, 380px); min-height: 660px; padding: 26px 22px; border-radius: 38px; background: #fff7e0; color: #423000; overflow: hidden; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 28px; line-height: 1.1; }
  p { margin: 0; }
  button { font: inherit; font-weight: 700; padding: 16px; border: 0; border-radius: 16px; background: #b77900; color: white; }
  article { display: grid; grid-template-columns: 76px 1fr auto; gap: 14px; align-items: center; padding: 10px; border-radius: 20px; background: white; }
  article img { width: 76px; height: 76px; object-fit: cover; border-radius: 14px; }
  .sum { display: flex; justify-content: space-between; margin-top: auto; font-size: 20px; }
</style>
<main class="app">
  <h1>Your bag</h1>
  <article><img src="photos/cup.jpg" alt=""><b>Morning cup</b><span>₹350</span></article>
  <article><img src="photos/serum.jpg" alt=""><b>Rose serum</b><span>₹900</span></article>
  <p class="sum">Together <b>₹1,250</b></p>
  <button>Order now</button>
</main>` } },
  ],
};
