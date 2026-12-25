export default {
  id: 'lib-bits-1',
  title: { en: 'Buttons, loaders, effects, art 1', hi: 'Buttons, loaders, effects, art 1' },
  blocks: [
    { en: 'Small things that make people smile: buttons, loaders, moving letters, pictures without a picture file. Look at the finished one, move the mouse over it, then build it.', hi: 'Chhoti cheezein jo muskurahat laati hain: buttons, loaders, chalte akshar, bina picture file ki pictures. Taiyaar wali dekho, uspar mouse le jao, phir banao.' },
    { h: { en: 'Gradient button', hi: 'Gradient button' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Gradient button.** A button with a gradient that moves when the mouse comes.

- Texts: \`Start now\`.
- These styles must be there: \`button { border-radius: 99px }\`, \`button { background-size: 200% 100% }\`.`, hi: `**Gradient button.** Button jiska gradient mouse aane par chalta hai.

- Text: \`Start now\`.
- Ye styles zaroor hon: \`button { border-radius: 99px }\`, \`button { background-size: 200% 100% }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Start now\\")","This text is missing: Start now","Ye text nahi mila: Start now"],"button{border-radius: 99px","button{background-size: 200% 100%"]);`, solution: `<style>
  button { padding: 18px 36px; border: 0; border-radius: 99px; font: 700 18px system-ui; color: white; background: linear-gradient(90deg, #ff5f6d, #ffc371, #ff5f6d) 0 0 / 200% 100%; transition: background-position 0.5s; }
  button:hover { background-position: 100% 0; }
</style>
<button>Start now</button>` } },
    { h: { en: 'Border button', hi: 'Border button' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Border button.** Only a border. On hover the colour fills it from the left.

- Texts: \`Read more\`.
- These styles must be there: \`button { border-width: 2px }\`, \`button { background-size: 0 100% }\`.`, hi: `**Border button.** Sirf border. Hover par rang left se bharta hai.

- Text: \`Read more\`.
- Ye styles zaroor hon: \`button { border-width: 2px }\`, \`button { background-size: 0 100% }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Read more\\")","This text is missing: Read more","Ye text nahi mila: Read more"],"button{border-width: 2px","button{background-size: 0 100%"]);`, solution: `<style>
  button { padding: 16px 32px; font: 600 18px system-ui; border: 2px solid #1b2a49; color: #1b2a49; background: linear-gradient(#1b2a49, #1b2a49) no-repeat 0 0 / 0 100%; transition: background-size 0.4s, color 0.4s; }
  button:hover { background-size: 100% 100%; color: white; }
</style>
<button>Read more</button>` } },
    { h: { en: '3D button', hi: '3D button' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**3D button.** A thick button that goes down when it is pressed.

- Texts: \`Press\`.
- These styles must be there: \`button { box-shadow: 0 8px 0 #157a55 }\`.`, hi: `**3D button.** Mota button jo dabane par neeche jaata hai.

- Text: \`Press\`.
- Ye styles zaroor hon: \`button { box-shadow: 0 8px 0 #157a55 }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Press\\")","This text is missing: Press","Ye text nahi mila: Press"],"button{box-shadow: 0 8px 0 #157a55"]);`, solution: `<style>
  button { padding: 18px 40px; border: 0; border-radius: 16px; font: 800 20px system-ui; color: white; background: #22b07d; box-shadow: 0 8px 0 #157a55; transition: transform 0.1s, box-shadow 0.1s; }
  button:active { transform: translateY(6px); box-shadow: 0 2px 0 #157a55; }
</style>
<button>Press</button>` } },
    { h: { en: 'Glowing button', hi: 'Glowing button' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Glowing button.** A neon button for a dark page.

- Texts: \`Enter\`.
- These styles must be there: \`button { color: #39ff88 }\`, \`body { background-color: #0b0b14 }\`.`, hi: `**Glowing button.** Gehre page ke liye neon button.

- Text: \`Enter\`.
- Ye styles zaroor hon: \`button { color: #39ff88 }\`, \`body { background-color: #0b0b14 }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Enter\\")","This text is missing: Enter","Ye text nahi mila: Enter"],"button{color: #39ff88","body{background-color: #0b0b14"]);`, solution: `<style>
  body { background: #0b0b14; }
  button { padding: 18px 40px; background: transparent; border: 2px solid #39ff88; color: #39ff88; font: 700 18px monospace; border-radius: 8px; box-shadow: 0 0 16px #39ff88, inset 0 0 16px #39ff8866; }
</style>
<button>Enter</button>` } },
    { h: { en: 'Button with an arrow', hi: 'Button with an arrow' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Button with an arrow.** The arrow moves to the right on hover.

- Texts: \`All projects\`.
- These styles must be there: \`span { display: inline-block }\`.`, hi: `**Button with an arrow.** Hover par arrow right khisakta hai.

- Text: \`All projects\`.
- Ye styles zaroor hon: \`span { display: inline-block }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"All projects\\")","This text is missing: All projects","Ye text nahi mila: All projects"],"span{display: inline-block"]);`, solution: `<style>
  a { font: 600 22px system-ui; color: #1b2a49; text-decoration: none; }
  span { display: inline-block; transition: translate 0.3s; }
  a:hover span { translate: 10px 0; }
</style>
<a href="#go">All projects <span>→</span></a>` } },
    { h: { en: 'Loading ring', hi: 'Loading ring' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Loading ring.** A ring that turns without end.

- These styles must be there: \`.ring { border-top-color: #3a6df0 }\`, \`.ring { animation-iteration-count: infinite }\`.`, hi: `**Loading ring.** Ring jo hamesha ghoomti hai.

- Ye styles zaroor hon: \`.ring { border-top-color: #3a6df0 }\`, \`.ring { animation-iteration-count: infinite }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([".ring{border-top-color: #3a6df0",".ring{animation-iteration-count: infinite"]);`, solution: `<style>
  .ring { width: 60px; height: 60px; border-radius: 50%; border: 7px solid #dfe6f2; border-top-color: #3a6df0; animation: turn 1s linear infinite; }
  @keyframes turn { to { transform: rotate(360deg) }; }
</style>
<div class="ring" role="status" aria-label="Loading"></div>` } },
    { h: { en: 'Three dots', hi: 'Three dots' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Three dots.** Three dots that jump one after the other.

- These styles must be there: \`i { border-radius: 50% }\`, \`i { animation-direction: alternate }\`.`, hi: `**Three dots.** Teen dots jo ek ke baad ek uchhalte hain.

- Ye styles zaroor hon: \`i { border-radius: 50% }\`, \`i { animation-direction: alternate }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck(["i{border-radius: 50%","i{animation-direction: alternate"]);`, solution: `<style>
  .dots { display: flex; gap: 10px; padding: 40px; }
  i { width: 18px; height: 18px; border-radius: 50%; background: #e4572e; animation: hop 0.6s ease-in-out infinite alternate; }
  i:nth-child(2) { animation-delay: 0.2s; }
  i:nth-child(3) { animation-delay: 0.4s; }
  @keyframes hop { to { transform: translateY(-20px) }; }
</style>
<div class="dots" role="status" aria-label="Loading"><i></i><i></i><i></i></div>` } },
    { h: { en: 'Grey lines while loading', hi: 'Grey lines while loading' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Grey lines while loading.** A card made of grey lines with a light that runs over them.

- These styles must be there: \`i { background-size: 300% 100% }\`.`, hi: `**Grey lines while loading.** Grey lines ka card, uspar chalti roshni.

- Ye styles zaroor hon: \`i { background-size: 300% 100% }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck(["i{background-size: 300% 100%"]);`, solution: `<style>
  .wait { width: 300px; display: grid; gap: 12px; }
  i { height: 20px; border-radius: 10px; background: linear-gradient(90deg, #e3e8ef 30%, #f7f9fc 50%, #e3e8ef 70%) 0 0 / 300% 100%; animation: shine 1.4s linear infinite; }
  i:first-child { height: 140px; }
  @keyframes shine { from { background-position: 100% 0 } to { background-position: -50% 0 }; }
</style>
<div class="wait"><i></i><i></i><i></i></div>` } },
    { h: { en: 'Beating heart', hi: 'Beating heart' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Beating heart.** A heart from one square and two circles.

- These styles must be there: \`.heart { background-color: #e0245e }\`, \`.heart { position: relative }\`.`, hi: `**Beating heart.** Ek chaukor aur do gole se dil.

- Ye styles zaroor hon: \`.heart { background-color: #e0245e }\`, \`.heart { position: relative }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([".heart{background-color: #e0245e",".heart{position: relative"]);`, solution: `<style>
  .heart { width: 90px; height: 90px; margin: 60px; background: #e0245e; position: relative; rotate: -45deg; animation: beat 0.8s infinite alternate; }
  .heart::before, .heart::after { content: ""; position: absolute; width: 90px; height: 90px; border-radius: 50%; background: #e0245e; }
  .heart::before { top: -45px; }
  .heart::after { left: 45px; }
  @keyframes beat { to { scale: 1.15 }; }
</style>
<div class="heart"></div>` } },
    { h: { en: 'Toggle switch', hi: 'Toggle switch' } },
    { result: 9, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Toggle switch.** A checkbox that looks like a switch.

- Texts: \`Dark mode\`.
- These styles must be there: \`input { appearance: none }\`, \`input { border-radius: 18px }\`.`, hi: `**Toggle switch.** Checkbox jo switch jaisa dikhe.

- Text: \`Dark mode\`.
- Ye styles zaroor hon: \`input { appearance: none }\`, \`input { border-radius: 18px }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Dark mode\\")","This text is missing: Dark mode","Ye text nahi mila: Dark mode"],"input{appearance: none","input{border-radius: 18px"]);`, solution: `<style>
  label { display: flex; align-items: center; gap: 12px; font: 18px system-ui; }
  input { appearance: none; width: 64px; height: 36px; border-radius: 18px; background: #c6ccd6; transition: 0.3s; position: relative; }
  input::before { content: ""; position: absolute; inset: 4px auto 4px 4px; width: 28px; border-radius: 50%; background: white; transition: 0.3s; }
  input:checked { background: #22b07d; }
  input:checked::before { translate: 28px 0; }
</style>
<label><input type="checkbox"> Dark mode</label>` } },
  ],
};
