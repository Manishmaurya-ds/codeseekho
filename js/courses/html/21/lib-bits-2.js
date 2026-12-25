export default {
  id: 'lib-bits-2',
  title: { en: 'Buttons, loaders, effects, art 2', hi: 'Buttons, loaders, effects, art 2' },
  blocks: [
    { en: 'Small things that make people smile: buttons, loaders, moving letters, pictures without a picture file. Look at the finished one, move the mouse over it, then build it.', hi: 'Chhoti cheezein jo muskurahat laati hain: buttons, loaders, chalte akshar, bina picture file ki pictures. Taiyaar wali dekho, uspar mouse le jao, phir banao.' },
    { h: { en: 'Tabs without a script', hi: 'Tabs without a script' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Tabs without a script.** Three tabs from radio buttons.

- Texts: \`Tea\`, \`Coffee\`, \`Ginger, milk, patience.\`, \`Beans, water, noise.\`.
- These styles must be there: \`.tabs { display: grid }\`.`, hi: `**Tabs without a script.** Radio buttons se teen tabs.

- Text: \`Tea\`, \`Coffee\`, \`Ginger, milk, patience.\`, \`Beans, water, noise.\`.
- Ye styles zaroor hon: \`.tabs { display: grid }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Tea\\")","This text is missing: Tea","Ye text nahi mila: Tea"],["js:has(\\"Coffee\\")","This text is missing: Coffee","Ye text nahi mila: Coffee"],["js:has(\\"Ginger, milk, patience.\\")","This text is missing: Ginger, milk, patience.","Ye text nahi mila: Ginger, milk, patience."],["js:has(\\"Beans, water, noise.\\")","This text is missing: Beans, water, noise.","Ye text nahi mila: Beans, water, noise."],".tabs{display: grid"]);`, solution: `<style>
  .tabs { display: grid; grid-template-columns: 1fr 1fr; max-width: 360px; font: 18px system-ui; }
  label { padding: 14px; text-align: center; border-bottom: 3px solid #dddddd; cursor: pointer; }
  input { position: absolute; opacity: 0; }
  label:has(:checked) { border-color: #e4572e; font-weight: 700; }
  p { grid-column: 1 / -1; display: none; padding: 16px; }
  .tabs:has(label:nth-child(1) :checked) p:nth-of-type(1), .tabs:has(label:nth-child(2) :checked) p:nth-of-type(2) { display: block; }
</style>
<div class="tabs">
  <label><input type="radio" name="t" checked> Tea</label>
  <label><input type="radio" name="t"> Coffee</label>
  <p>Ginger, milk, patience.</p>
  <p>Beans, water, noise.</p>
</div>` } },
    { h: { en: 'Tooltip', hi: 'Tooltip' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Tooltip.** A small box above a word when the mouse is on it.

- Texts: \`We use\`, \`HTML\`, \`every day.\`.
- These styles must be there: \`.tip { position: relative }\`.`, hi: `**Tooltip.** Mouse aane par shabd ke upar chhota box.

- Text: \`We use\`, \`HTML\`, \`every day.\`.
- Ye styles zaroor hon: \`.tip { position: relative }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"We use\\")","This text is missing: We use","Ye text nahi mila: We use"],["js:has(\\"HTML\\")","This text is missing: HTML","Ye text nahi mila: HTML"],["js:has(\\"every day.\\")","This text is missing: every day.","Ye text nahi mila: every day."],".tip{position: relative"]);`, solution: `<style>
  p { padding: 60px 20px; font: 20px system-ui; }
  .tip { position: relative; border-bottom: 2px dotted #3a6df0; }
  .tip::after { content: attr(data-tip); position: absolute; left: 50%; bottom: 130%; translate: -50% 0; padding: 8px 12px; white-space: nowrap; font-size: 14px; color: white; background: #1b2a49; border-radius: 8px; opacity: 0; transition: 0.2s; }
  .tip:hover::after, .tip:focus::after { opacity: 1; }
</style>
<p>We use <span class="tip" data-tip="HyperText Markup Language" tabindex="0">HTML</span> every day.</p>` } },
    { h: { en: 'Typing text', hi: 'Typing text' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Typing text.** Letters that appear one by one, with a blinking line.

- Texts: \`Hello, web\`.
- These styles must be there: \`h1 { white-space: nowrap }\`, \`h1 { overflow-x: hidden }\`.`, hi: `**Typing text.** Akshar ek-ek karke, jhapakti line ke saath.

- Text: \`Hello, web\`.
- Ye styles zaroor hon: \`h1 { white-space: nowrap }\`, \`h1 { overflow-x: hidden }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Hello, web\\")","This text is missing: Hello, web","Ye text nahi mila: Hello, web"],"h1{white-space: nowrap","h1{overflow-x: hidden"]);`, solution: `<style>
  h1 { font-family: monospace; font-size: 34px; width: 10ch; overflow: hidden; white-space: nowrap; border-right: 3px solid #e4572e; animation: type 2s steps(10) both, blink 0.7s step-end infinite; }
  @keyframes type { from { width: 0 }; }
  @keyframes blink { 50% { border-color: transparent }; }
</style>
<h1>Hello, web</h1>` } },
    { h: { en: 'Text with a gradient', hi: 'Text with a gradient' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Text with a gradient.** Letters filled with a sunset.

- Texts: \`Evening in Goa\`.
- These styles must be there: \`h1 { color: transparent }\`, \`h1 { background-clip: text }\`.`, hi: `**Text with a gradient.** Sunset se bhare akshar.

- Text: \`Evening in Goa\`.
- Ye styles zaroor hon: \`h1 { color: transparent }\`, \`h1 { background-clip: text }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Evening in Goa\\")","This text is missing: Evening in Goa","Ye text nahi mila: Evening in Goa"],"h1{color: transparent","h1{background-clip: text"]);`, solution: `<style>
  h1 { font: 900 56px/1.05 system-ui; background: linear-gradient(90deg, #ff512f, #dd2476, #7a2ff7); background-clip: text; color: transparent; }
</style>
<h1>Evening in Goa</h1>` } },
    { h: { en: 'Glitch text', hi: 'Glitch text' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Glitch text.** A headline that shakes in two colours.

- Texts: \`ERROR 404\`.
- These styles must be there: \`h1 { position: relative }\`.`, hi: `**Glitch text.** Do rangon mein kaanpti headline.

- Text: \`ERROR 404\`.
- Ye styles zaroor hon: \`h1 { position: relative }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"ERROR 404\\")","This text is missing: ERROR 404","Ye text nahi mila: ERROR 404"],"h1{position: relative"]);`, solution: `<style>
  body { background: #0a0a14; }
  h1 { position: relative; color: white; font: 900 60px system-ui; margin: 60px 20px; }
  h1::before, h1::after { content: attr(data-t); position: absolute; left: 0; top: 0; mix-blend-mode: screen; animation: shake 0.4s steps(3) infinite alternate; }
  h1::before { color: #ff2a6d; }
  h1::after { color: #05d9e8; animation-delay: -0.2s; }
  @keyframes shake { from { transform: translate(-4px, 2px) } to { transform: translate(4px, -2px) }; }
</style>
<h1 data-t="ERROR 404">ERROR 404</h1>` } },
    { h: { en: 'Endless ribbon', hi: 'Endless ribbon' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Endless ribbon.** A line of words that never stops.

- Texts: \`Fresh bread. Warm tea. Good people.\`.
- These styles must be there: \`.run { overflow-x: hidden }\`, \`.run span { display: inline-block }\`.`, hi: `**Endless ribbon.** Shabdon ki line jo kabhi nahi rukti.

- Text: \`Fresh bread. Warm tea. Good people.\`.
- Ye styles zaroor hon: \`.run { overflow-x: hidden }\`, \`.run span { display: inline-block }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Fresh bread. Warm tea. Good people.\\")","This text is missing: Fresh bread. Warm tea. Good people.","Ye text nahi mila: Fresh bread. Warm tea. Good people."],".run{overflow-x: hidden",".run span{display: inline-block"]);`, solution: `<style>
  .run { overflow: hidden; white-space: nowrap; background: #ffcf5c; padding: 18px 0; font: 800 28px system-ui; }
  .run span { display: inline-block; padding-right: 30px; animation: go 10s linear infinite; }
  @keyframes go { to { transform: translateX(-100%) }; }
</style>
<div class="run"><span>Fresh bread. Warm tea. Good people. </span><span aria-hidden="true">Fresh bread. Warm tea. Good people. </span></div>` } },
    { h: { en: 'Photo that zooms', hi: 'Photo that zooms' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Photo that zooms.** The photo grows inside its frame, the caption comes from below.

- Texts: \`October in the hills\`.
- Files: \`photos/larch.jpg\`.
- These styles must be there: \`figure { overflow-x: hidden }\`, \`figcaption { position: absolute }\`.`, hi: `**Photo that zooms.** Photo frame ke andar badhti hai, caption neeche se aata hai.

- Text: \`October in the hills\`.
- Files: \`photos/larch.jpg\`.
- Ye styles zaroor hon: \`figure { overflow-x: hidden }\`, \`figcaption { position: absolute }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"October in the hills\\")","This text is missing: October in the hills","Ye text nahi mila: October in the hills"],["js:SRC.includes('photos/larch.jpg')","Use photos/larch.jpg","photos/larch.jpg lagao"],"figure{overflow-x: hidden","figcaption{position: absolute"]);`, solution: `<style>
  figure { margin: 0; width: 320px; overflow: hidden; position: relative; border-radius: 20px; }
  img { display: block; width: 100%; transition: scale 0.6s; }
  figure:hover img { scale: 1.12; }
  figcaption { position: absolute; inset: auto 0 0 0; padding: 16px; color: white; background: rgb(0 0 0 / 55%); transition: translate 0.4s; translate: 0 100%; }
  figure:hover figcaption { translate: 0 0; }
</style>
<figure><img src="photos/larch.jpg" alt="Yellow trees"><figcaption>October in the hills</figcaption></figure>` } },
    { h: { en: 'Card that lifts', hi: 'Card that lifts' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Card that lifts.** A card that comes up a little under the mouse.

- Texts: \`Slow bread\`, \`Three days, one loaf.\`.
- These styles must be there: \`article { border-radius: 22px }\`.`, hi: `**Card that lifts.** Card jo mouse ke neeche thoda uthta hai.

- Text: \`Slow bread\`, \`Three days, one loaf.\`.
- Ye styles zaroor hon: \`article { border-radius: 22px }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Slow bread\\")","This text is missing: Slow bread","Ye text nahi mila: Slow bread"],["js:has(\\"Three days, one loaf.\\")","This text is missing: Three days, one loaf.","Ye text nahi mila: Three days, one loaf."],"article{border-radius: 22px"]);`, solution: `<style>
  article { width: 280px; padding: 28px; border-radius: 22px; background: white; box-shadow: 0 4px 14px rgb(0 0 0 / 10%); transition: 0.3s; font-family: system-ui; }
  article:hover { translate: 0 -8px; box-shadow: 0 24px 50px rgb(0 0 0 / 18%); }
</style>
<article><h2>Slow bread</h2><p>Three days, one loaf.</p></article>` } },
    { h: { en: 'Price ribbon', hi: 'Price ribbon' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Price ribbon.** A ribbon over the corner of a card.

- Texts: \`New\`, \`Clay cup\`, \`₹350\`.
- These styles must be there: \`article { position: relative }\`, \`article b { position: absolute }\`.`, hi: `**Price ribbon.** Card ke kone par ribbon.

- Text: \`New\`, \`Clay cup\`, \`₹350\`.
- Ye styles zaroor hon: \`article { position: relative }\`, \`article b { position: absolute }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"New\\")","This text is missing: New","Ye text nahi mila: New"],["js:has(\\"Clay cup\\")","This text is missing: Clay cup","Ye text nahi mila: Clay cup"],["js:has(\\"₹350\\")","This text is missing: ₹350","Ye text nahi mila: ₹350"],"article{position: relative","article b{position: absolute"]);`, solution: `<style>
  article { position: relative; overflow: hidden; width: 260px; padding: 40px 28px; background: #f6f1ea; border-radius: 18px; font-family: system-ui; }
  article b { position: absolute; right: -34px; top: 18px; width: 130px; padding: 6px 0; text-align: center; rotate: 45deg; background: #e4572e; color: white; }
</style>
<article><b>New</b><h2>Clay cup</h2><p>₹350</p></article>` } },
    { h: { en: 'Speech bubble', hi: 'Speech bubble' } },
    { result: 9, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Speech bubble.** A bubble with a small tail.

- Texts: \`Did somebody say tea?\`.
- These styles must be there: \`.say { position: relative }\`.`, hi: `**Speech bubble.** Chhoti poonchh wala bubble.

- Text: \`Did somebody say tea?\`.
- Ye styles zaroor hon: \`.say { position: relative }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Did somebody say tea?\\")","This text is missing: Did somebody say tea?","Ye text nahi mila: Did somebody say tea?"],".say{position: relative"]);`, solution: `<style>
  .say { position: relative; display: inline-block; padding: 18px 24px; font: 20px system-ui; background: #d9f2ff; border-radius: 22px; }
  .say::after { content: ""; position: absolute; left: 30px; bottom: -18px; border: 10px solid transparent; border-top-color: #d9f2ff; }
</style>
<p class="say">Did somebody say tea?</p>` } },
  ],
};
