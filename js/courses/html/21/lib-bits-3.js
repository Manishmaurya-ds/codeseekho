export default {
  id: 'lib-bits-3',
  title: { en: 'Buttons, loaders, effects, art 3', hi: 'Buttons, loaders, effects, art 3' },
  blocks: [
    { en: 'Small things that make people smile: buttons, loaders, moving letters, pictures without a picture file. Look at the finished one, move the mouse over it, then build it.', hi: 'Chhoti cheezein jo muskurahat laati hain: buttons, loaders, chalte akshar, bina picture file ki pictures. Taiyaar wali dekho, uspar mouse le jao, phir banao.' },
    { h: { en: 'Notebook', hi: 'Notebook' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Notebook.** Paper with lines and a red margin.

- Texts: \`Milk, matches, a birthday card for Leela, and do not forget the cat.\`.
- These styles must be there: \`.note { line-height: 32px }\`.`, hi: `**Notebook.** Lines aur laal margin wala kaagaz.

- Text: \`Milk, matches, a birthday card for Leela, and do not forget the cat.\`.
- Ye styles zaroor hon: \`.note { line-height: 32px }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Milk, matches, a birthday card for Leela, and do not forget the cat.\\")","This text is missing: Milk, matches, a birthday card for Leela, and do not forget the cat.","Ye text nahi mila: Milk, matches, a birthday card for Leela, and do not forget the cat."],".note{line-height: 32px"]);`, solution: `<style>
  .note { max-width: 320px; padding: 32px 20px 32px 56px; font: 20px/32px "Segoe Print", "Bradley Hand", cursive; background: linear-gradient(90deg, transparent 40px, #f3a5a5 40px 42px, transparent 42px), repeating-linear-gradient(white 0 31px, #b9d4ee 31px 32px); box-shadow: 0 6px 20px rgb(0 0 0 / 15%); }
</style>
<p class="note">Milk, matches, a birthday card for Leela, and do not forget the cat.</p>` } },
    { h: { en: 'Moving waves', hi: 'Moving waves' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Moving waves.** Two waves of SVG that run against each other.

- These styles must be there: \`#w1 { animation-iteration-count: infinite }\`.`, hi: `**Moving waves.** SVG ki do waves, ulti disha mein.

- Ye styles zaroor hon: \`#w1 { animation-iteration-count: infinite }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck(["#w1{animation-iteration-count: infinite",["path*2","There should be two paths.","Do path hone chahiye."]]);`, solution: `<style>
  svg { width: 100%; background: linear-gradient(#cfefff, #ffffff); }
  #w1 { fill: #3aa6dd; opacity: 0.6; animation: sea 6s linear infinite; }
  #w2 { fill: #0f6fa8; animation: sea 9s linear infinite reverse; }
  @keyframes sea { to { transform: translateX(-400px) }; }
</style>
<svg viewBox="0 0 800 200"><path id="w1" d="M0 100Q100 50 200 100T400 100T600 100T800 100T1000 100T1200 100V200H0z"/><path id="w2" d="M0 120Q100 80 200 120T400 120T600 120T800 120T1000 120T1200 120V200H0z"/></svg>` } },
    { h: { en: 'Night sky', hi: 'Night sky' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Night sky.** A moon and stars, only with gradients and shadows.

- These styles must be there: \`.sky { position: relative }\`, \`.sky i { border-radius: 50% }\`.`, hi: `**Night sky.** Chand aur taare, sirf gradient aur shadow se.

- Ye styles zaroor hon: \`.sky { position: relative }\`, \`.sky i { border-radius: 50% }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([".sky{position: relative",".sky i{border-radius: 50%"]);`, solution: `<style>
  .sky { height: 340px; background: radial-gradient(circle at 20% 30%, white 1px, transparent 2px), radial-gradient(circle at 60% 20%, white 1.5px, transparent 2.5px), radial-gradient(circle at 80% 60%, white 1px, transparent 2px), radial-gradient(circle at 40% 70%, white 1px, transparent 2px), linear-gradient(#0b1033, #3a2a6a); position: relative; }
  .sky i { position: absolute; right: 60px; top: 50px; width: 100px; height: 100px; border-radius: 50%; box-shadow: -26px 14px 0 0 #ffe9a8; }
</style>
<div class="sky"><i></i></div>` } },
    { h: { en: 'Sunset', hi: 'Sunset' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Sunset.** A sun that sinks behind the sea.

- These styles must be there: \`.view { position: relative }\`, \`.view i { animation-name: sink }\`.`, hi: `**Sunset.** Samundar ke peeche doobta sooraj.

- Ye styles zaroor hon: \`.view { position: relative }\`, \`.view i { animation-name: sink }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([".view{position: relative",".view i{animation-name: sink"]);`, solution: `<style>
  .view { height: 340px; position: relative; overflow: hidden; background: linear-gradient(#ff7e5f, #feb47b); }
  .view i { position: absolute; left: 50%; top: 20%; width: 130px; height: 130px; translate: -50% 0; border-radius: 50%; background: #fff3b0; box-shadow: 0 0 80px #fff3b0; animation: sink 8s ease-in infinite alternate; }
  .view b { position: absolute; inset: 60% 0 0 0; background: linear-gradient(#c8553d, #3d1f4d); }
  @keyframes sink { to { top: 62% }; }
</style>
<div class="view"><i></i><b></b></div>` } },
    { h: { en: 'Rain on glass', hi: 'Rain on glass' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Rain on glass.** Falling lines, made with one gradient.

- These styles must be there: \`.rain { overflow-x: hidden }\`, \`.rain i { animation-iteration-count: infinite }\`.`, hi: `**Rain on glass.** Girti lines, ek gradient se.

- Ye styles zaroor hon: \`.rain { overflow-x: hidden }\`, \`.rain i { animation-iteration-count: infinite }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([".rain{overflow-x: hidden",".rain i{animation-iteration-count: infinite"]);`, solution: `<style>
  .rain { height: 340px; position: relative; overflow: hidden; background: linear-gradient(#33475b, #16202c); }
  .rain i { position: absolute; inset: -110px 0 0; background: repeating-linear-gradient(100deg, transparent 0 18px, rgb(255 255 255 / 35%) 18px 19px); animation: fall 0.5s linear infinite; }
  @keyframes fall { to { translate: 0 109.4px }; }
</style>
<div class="rain"><i></i></div>` } },
    { h: { en: 'Coffee cup', hi: 'Coffee cup' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Coffee cup.** A cup with steam, drawn with boxes.

- These styles must be there: \`.cup { position: relative }\`, \`.cup i { position: absolute }\`.`, hi: `**Coffee cup.** Bhaap wala cup, box se bana.

- Ye styles zaroor hon: \`.cup { position: relative }\`, \`.cup i { position: absolute }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([".cup{position: relative",".cup i{position: absolute"]);`, solution: `<style>
  .cup { position: relative; width: 150px; height: 110px; margin: 100px 40px 20px; background: #c0533a; border-radius: 8px 8px 60px 60px; }
  .cup::after { content: ""; position: absolute; right: -42px; top: 16px; width: 46px; height: 46px; border: 12px solid #c0533a; border-radius: 50%; box-sizing: border-box; }
  .cup i { position: absolute; left: 45px; top: -60px; width: 10px; height: 46px; border-radius: 5px; background: #b9b2aa; animation: steam 1.6s ease-in-out infinite alternate; }
  .cup i:last-child { left: 85px; animation-delay: -0.8s; }
  @keyframes steam { to { transform: translateY(-14px) scaleY(1.3); opacity: 0.2 }; }
</style>
<div class="cup"><i></i><i></i></div>` } },
    { h: { en: 'Chess board', hi: 'Chess board' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Chess board.** Sixty-four fields with one gradient.

- These styles must be there: \`.board { background-size: 80px 80px }\`, \`.board { width: 320px }\`.`, hi: `**Chess board.** Ek gradient se chausath khaane.

- Ye styles zaroor hon: \`.board { background-size: 80px 80px }\`, \`.board { width: 320px }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([".board{background-size: 80px 80px",".board{width: 320px"]);`, solution: `<style>
  .board { width: 320px; height: 320px; background: conic-gradient(#3b2a20 25%, #f0dcc0 0 50%, #3b2a20 0 75%, #f0dcc0 0) 0 0 / 80px 80px; border: 10px solid #5a4030; }
</style>
<div class="board"></div>` } },
    { h: { en: 'Calendar leaf', hi: 'Calendar leaf' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Calendar leaf.** A small calendar page with red top.

- Texts: \`AUG\`, \`15\`.
- These styles must be there: \`time { border-radius: 18px }\`, \`time b { background-color: #d3372b }\`.`, hi: `**Calendar leaf.** Laal upar wala chhota calendar page.

- Text: \`AUG\`, \`15\`.
- Ye styles zaroor hon: \`time { border-radius: 18px }\`, \`time b { background-color: #d3372b }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"AUG\\")","This text is missing: AUG","Ye text nahi mila: AUG"],["js:has(\\"15\\")","This text is missing: 15","Ye text nahi mila: 15"],"time{border-radius: 18px","time b{background-color: #d3372b"]);`, solution: `<style>
  time { display: inline-block; width: 130px; text-align: center; font: 700 64px/1.4 system-ui; border-radius: 18px; overflow: hidden; box-shadow: 0 12px 30px rgb(0 0 0 / 20%); background: white; }
  time b { display: block; font-size: 18px; padding: 6px; color: white; background: #d3372b; }
</style>
<time datetime="2027-08-15"><b>AUG</b>15</time>` } },
    { h: { en: 'Progress steps', hi: 'Progress steps' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Progress steps.** Four steps, two are done.

- Texts: \`Bag\`, \`Address\`, \`Gift paper\`, \`Done\`.
- These styles must be there: \`.way { display: flex }\`, \`.way li { position: relative }\`.`, hi: `**Progress steps.** Chaar kadam, do poore.

- Text: \`Bag\`, \`Address\`, \`Gift paper\`, \`Done\`.
- Ye styles zaroor hon: \`.way { display: flex }\`, \`.way li { position: relative }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Bag\\")","This text is missing: Bag","Ye text nahi mila: Bag"],["js:has(\\"Address\\")","This text is missing: Address","Ye text nahi mila: Address"],["js:has(\\"Gift paper\\")","This text is missing: Gift paper","Ye text nahi mila: Gift paper"],["js:has(\\"Done\\")","This text is missing: Done","Ye text nahi mila: Done"],".way{display: flex",".way li{position: relative"]);`, solution: `<style>
  .way { display: flex; list-style: none; padding: 0; font: 14px system-ui; }
  .way li { flex: 1; text-align: center; padding-top: 14px; border-top: 5px solid #d8dee8; position: relative; }
  .way li::before { content: ""; position: absolute; left: 50%; top: -14px; translate: -50% 0; width: 22px; height: 22px; border-radius: 50%; background: #d8dee8; }
  .way .done, .way .done::before { border-color: #22b07d; }
  .way .done::before { background: #22b07d; }
</style>
<ol class="way"><li class="done">Bag</li><li class="done">Address</li><li>Gift paper</li><li>Done</li></ol>` } },
    { h: { en: 'Photo stack', hi: 'Photo stack' } },
    { result: 9, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Photo stack.** Three photos that lie on each other and open on hover.

- Files: \`photos/sea.jpg\`, \`photos/hills.jpg\`, \`photos/cat.jpg\`.
- These styles must be there: \`.pile { position: relative }\`, \`.pile img { position: absolute }\`.`, hi: `**Photo stack.** Ek doosre par rakhi teen photo, hover par khulti hain.

- Files: \`photos/sea.jpg\`, \`photos/hills.jpg\`, \`photos/cat.jpg\`.
- Ye styles zaroor hon: \`.pile { position: relative }\`, \`.pile img { position: absolute }\`.` }, starter: `<style>

</style>
`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:SRC.includes('photos/sea.jpg')","Use photos/sea.jpg","photos/sea.jpg lagao"],["js:SRC.includes('photos/hills.jpg')","Use photos/hills.jpg","photos/hills.jpg lagao"],["js:SRC.includes('photos/cat.jpg')","Use photos/cat.jpg","photos/cat.jpg lagao"],".pile{position: relative",".pile img{position: absolute"]);`, solution: `<style>
  .pile { position: relative; width: 240px; height: 180px; margin: 60px; }
  .pile img { position: absolute; width: 100%; height: 100%; object-fit: cover; border: 8px solid white; box-shadow: 0 8px 24px rgb(0 0 0 / 30%); box-sizing: border-box; transition: 0.4s; }
  .pile img:nth-child(1) { rotate: -6deg; }
  .pile img:nth-child(3) { rotate: 5deg; }
  .pile:hover img:nth-child(1) { rotate: -14deg; translate: -60px 0; }
  .pile:hover img:nth-child(3) { rotate: 14deg; translate: 60px 0; }
</style>
<div class="pile"><img src="photos/sea.jpg" alt=""><img src="photos/hills.jpg" alt=""><img src="photos/cat.jpg" alt=""></div>` } },
  ],
};
