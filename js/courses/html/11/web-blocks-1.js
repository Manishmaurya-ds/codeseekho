export default {
  id: 'web-blocks-1',
  title: { en: 'Premium building blocks, part 1', hi: 'Premium building blocks, hissa 1' },
  blocks: [
    { en: `Expensive looking pages are made of a few well-made blocks. Here you build the most important ones, each in some lines of CSS. Keep them in a file of your own: you will use them in every project.

**What makes a block look premium?** Enough space inside, one accent colour, one shadow that is large and soft instead of small and dark, and letters that differ clearly in size.`, hi: `Mehenge dikhne wale pages kuch achhe blocks se bante hain. Yahan sabse zaroori banaoge, har ek CSS ki kuch lines mein. Apni file mein rakho: har project mein kaam aayenge.

**Block premium kyun lagta hai?** Andar kaafi jagah, ek accent rang, chhoti-kaali ki jagah badi-naram shadow, aur akshar jinke size mein saaf farq ho.` },
    { title: { en: 'A price card, step by step', hi: 'Price card, step by step' }, code: `<style>
  body { background: #eef1ee; font-family: system-ui, sans-serif; display: grid; place-items: center; padding: 30px 12px; }
  .plan { width: 270px; background: white; border-radius: 24px; padding: 32px; box-shadow: 0 30px 60px rgb(20 40 30 / 12%); position: relative; }
  .plan::before { content: "Most loved"; position: absolute; top: -14px; left: 32px; background: #143d33; color: white; font-size: 13px; padding: 6px 14px; border-radius: 999px; }
  .plan h3 { margin: 0; font-weight: 500; color: #5b6b63; }
  .plan p { font-size: 46px; letter-spacing: -0.03em; margin: 10px 0 20px; }
  .plan small { font-size: 16px; color: #5b6b63; letter-spacing: 0; }
  .plan li { list-style: "✓  "; padding: 6px 0; }
  .plan ul { padding-left: 20px; }
  .plan a { display: block; text-align: center; padding: 14px; border-radius: 14px; background: #143d33; color: white; text-decoration: none; margin-top: 22px; }
</style>
<article class="plan">
  <h3>Family</h3>
  <p>₹299 <small>a month</small></p>
  <ul><li>Six people</li><li>Offline films</li><li>Stop any time</li></ul>
  <a href="#go">Try for a week</a>
</article>` },
    { how: { en: `1. The label stands half outside: \`position: absolute\` with \`top: -14px\`.
2. The price is three times as big as the text around it. That is what the eye should find first.
3. The shadow is 60 pixels wide, but only 12% dark.`, hi: `1. Label aadha bahar hai: \`position: absolute\`, \`top: -14px\`.
2. Daam aas-paas ke text se teen guna bada. Aankh ko sabse pehle wahi mile.
3. Shadow 60 pixel chaudi, par sirf 12% dark.` } },
    { exercise: { task: { en: 'A switch: `.sw` is 56 × 32 pixels, `appearance: none`, corners 999 pixels, `#c9ced6`, `position: relative`, `transition: background 0.2s`; `.sw:checked` is `seagreen`.', hi: 'Switch: `.sw` 56 × 32 pixel, `appearance: none`, kone 999 pixel, `#c9ced6`, `position: relative`, `transition: background 0.2s`; `.sw:checked` `seagreen`.' }, starter: `<style>

</style>
<input class="sw" type="checkbox" aria-label="Dark mode">`, test: 'return same("\\u003cstyle>\\n  .sw { width: 56px; height: 32px; appearance: none; border-radius: 999px; background: #c9ced6; position: relative; transition: background 0.2s; }\\n  .sw:checked { background: seagreen; }\\n\\u003c/style>\\n\\u003cinput class=\\"sw\\" type=\\"checkbox\\" aria-label=\\"Dark mode\\">");', solution: `<style>
  .sw { width: 56px; height: 32px; appearance: none; border-radius: 999px; background: #c9ced6; position: relative; transition: background 0.2s; }
  .sw:checked { background: seagreen; }
</style>
<input class="sw" type="checkbox" aria-label="Dark mode">` } },
    { exercise: { task: { en: 'The knob of the switch: `.sw::before` with the content `""`, `position: absolute`, 4 pixels from top and left, 24 × 24, `white`, a circle, `transition: left 0.2s`; `.sw:checked::before` has `left: 28px`.', hi: 'Switch ka gola: `.sw::before`, content `""`, `position: absolute`, upar aur left 4 pixel, 24 × 24, `white`, gola, `transition: left 0.2s`; `.sw:checked::before` `left: 28px`.' }, starter: `<style>
  .sw { width: 56px; height: 32px; appearance: none; border-radius: 999px; background: #c9ced6; position: relative; }
  .sw:checked { background: seagreen; }

</style>
<input class="sw" type="checkbox" aria-label="Sound" checked>`, test: 'return same("\\u003cstyle>\\n  .sw { width: 56px; height: 32px; appearance: none; border-radius: 999px; background: #c9ced6; position: relative; }\\n  .sw:checked { background: seagreen; }\\n  .sw::before { content: \\"\\"; position: absolute; top: 4px; left: 4px; width: 24px; height: 24px; background: white; border-radius: 50%; transition: left 0.2s; }\\n  .sw:checked::before { left: 28px; }\\n\\u003c/style>\\n\\u003cinput class=\\"sw\\" type=\\"checkbox\\" aria-label=\\"Sound\\" checked>");', solution: `<style>
  .sw { width: 56px; height: 32px; appearance: none; border-radius: 999px; background: #c9ced6; position: relative; }
  .sw:checked { background: seagreen; }
  .sw::before { content: ""; position: absolute; top: 4px; left: 4px; width: 24px; height: 24px; background: white; border-radius: 50%; transition: left 0.2s; }
  .sw:checked::before { left: 28px; }
</style>
<input class="sw" type="checkbox" aria-label="Sound" checked>` } },
    { exercise: { task: { en: 'Faces of a team that overlap: `.team` is a flex box; its `img` are 56 × 56, circles, with a border `3px solid white`; every one after another (`img + img`) has `margin-left: -16px`.', hi: 'Team ke chehre ek-doosre par: `.team` flex box; `img` 56 × 56, gole, border `3px solid white`; `img + img` `margin-left: -16px`.' }, starter: `<style>

</style>
<div class="team"><img src="pics/asha.svg" alt="Asha"><img src="pics/ravi.svg" alt="Ravi"><img src="pics/asha.svg" alt="Mina"></div>`, test: 'return same("\\u003cstyle>\\n  .team { display: flex; }\\n  .team img { width: 56px; height: 56px; border-radius: 50%; border: 3px solid white; }\\n  .team img + img { margin-left: -16px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"team\\">\\u003cimg src=\\"pics/asha.svg\\" alt=\\"Asha\\">\\u003cimg src=\\"pics/ravi.svg\\" alt=\\"Ravi\\">\\u003cimg src=\\"pics/asha.svg\\" alt=\\"Mina\\">\\u003c/div>");', solution: `<style>
  .team { display: flex; }
  .team img { width: 56px; height: 56px; border-radius: 50%; border: 3px solid white; }
  .team img + img { margin-left: -16px; }
</style>
<div class="team"><img src="pics/asha.svg" alt="Asha"><img src="pics/ravi.svg" alt="Ravi"><img src="pics/asha.svg" alt="Mina"></div>` } },
    { exercise: { task: { en: 'A loading placeholder: `.sk` 18 pixels high, corners 8 pixels, background `linear-gradient(90deg, #eceff3 25%, #f8f9fb 50%, #eceff3 75%)` with `background-size: 200% 100%` and the animation `shine 1.4s linear infinite`; `@keyframes shine` goes `to` `background-position: -200% 0`.', hi: 'Loading placeholder: `.sk` 18 pixel lamba, kone 8 pixel, background `linear-gradient(90deg, #eceff3 25%, #f8f9fb 50%, #eceff3 75%)`, `background-size: 200% 100%`, animation `shine 1.4s linear infinite`; `@keyframes shine` `to` `background-position: -200% 0`.' }, starter: `<style>

</style>
<div class="sk"></div>`, test: 'return same("\\u003cstyle>\\n  .sk { height: 18px; border-radius: 8px; background: linear-gradient(90deg, #eceff3 25%, #f8f9fb 50%, #eceff3 75%); background-size: 200% 100%; animation: shine 1.4s linear infinite; }\\n  @keyframes shine { to { background-position: -200% 0; } }\\n\\u003c/style>\\n\\u003cdiv class=\\"sk\\">\\u003c/div>");', solution: `<style>
  .sk { height: 18px; border-radius: 8px; background: linear-gradient(90deg, #eceff3 25%, #f8f9fb 50%, #eceff3 75%); background-size: 200% 100%; animation: shine 1.4s linear infinite; }
  @keyframes shine { to { background-position: -200% 0; } }
</style>
<div class="sk"></div>` } },
    { exercise: { task: { en: 'A border made of a gradient: `.gb` has 3 pixels of padding, corners 20 pixels and the gradient `135deg, #ff9a44, #b5179e`; the box inside (`.gb > div`) is `white` with corners of 17 pixels and 20 pixels of padding.', hi: 'Gradient ka border: `.gb` padding 3, kone 20 pixel, gradient `135deg, #ff9a44, #b5179e`; andar ka dabba (`.gb > div`) `white`, kone 17, padding 20 pixel.' }, starter: `<style>

</style>
<div class="gb"><div>Limited edition</div></div>`, test: 'return same("\\u003cstyle>\\n  .gb { padding: 3px; border-radius: 20px; background: linear-gradient(135deg, #ff9a44, #b5179e); }\\n  .gb > div { background: white; border-radius: 17px; padding: 20px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"gb\\">\\u003cdiv>Limited edition\\u003c/div>\\u003c/div>");', solution: `<style>
  .gb { padding: 3px; border-radius: 20px; background: linear-gradient(135deg, #ff9a44, #b5179e); }
  .gb > div { background: white; border-radius: 17px; padding: 20px; }
</style>
<div class="gb"><div>Limited edition</div></div>` } },
    { exercise: { task: { en: 'A tooltip by CSS: `.tip` is relative; `.tip::after` shows its `data-text` (`attr(data-text)`), `position: absolute`, `bottom: 100%`, `left: 0`, `#1c1917` with `white` text, 8 pixels of padding, opacity 0; on `.tip:hover::after` opacity 1.', hi: 'CSS tooltip: `.tip` relative; `.tip::after` uska `data-text` (`attr(data-text)`) dikhaye, `position: absolute`, `bottom: 100%`, `left: 0`, `#1c1917` par `white`, padding 8 pixel, opacity 0; `.tip:hover::after` opacity 1.' }, starter: `<style>
  body { padding: 60px; }

</style>
<span class="tip" data-text="Hand-woven in Bhuj">Fabric</span>`, test: 'return same("\\u003cstyle>\\n  body { padding: 60px; }\\n  .tip { position: relative; }\\n  .tip::after { content: attr(data-text); position: absolute; bottom: 100%; left: 0; background: #1c1917; color: white; padding: 8px; opacity: 0; }\\n  .tip:hover::after { opacity: 1; }\\n\\u003c/style>\\n\\u003cspan class=\\"tip\\" data-text=\\"Hand-woven in Bhuj\\">Fabric\\u003c/span>");', solution: `<style>
  body { padding: 60px; }
  .tip { position: relative; }
  .tip::after { content: attr(data-text); position: absolute; bottom: 100%; left: 0; background: #1c1917; color: white; padding: 8px; opacity: 0; }
  .tip:hover::after { opacity: 1; }
</style>
<span class="tip" data-text="Hand-woven in Bhuj">Fabric</span>` } },
    { exercise: { task: { en: 'A timeline: `.tl` has a line on the left (`2px solid #d9b46a`) and 24 pixels of padding on the left; every `li` is relative without bullets (`list-style: none`); `li::before` is a dot: content `""`, absolute, `left: -31px`, `top: 6px`, 12 × 12, circle, `#d9b46a`.', hi: 'Timeline: `.tl` left line (`2px solid #d9b46a`), left padding 24 pixel; har `li` relative, bina bullet (`list-style: none`); `li::before` dot: content `""`, absolute, `left: -31px`, `top: 6px`, 12 × 12, gola, `#d9b46a`.' }, starter: `<style>

</style>
<ul class="tl"><li>1962: the house is built</li><li>1998: the first guests</li><li>2026: the new pool</li></ul>`, test: 'return same("\\u003cstyle>\\n  .tl { border-left: 2px solid #d9b46a; padding-left: 24px; }\\n  .tl li { position: relative; list-style: none; }\\n  .tl li::before { content: \\"\\"; position: absolute; left: -31px; top: 6px; width: 12px; height: 12px; border-radius: 50%; background: #d9b46a; }\\n\\u003c/style>\\n\\u003cul class=\\"tl\\">\\u003cli>1962: the house is built\\u003c/li>\\u003cli>1998: the first guests\\u003c/li>\\u003cli>2026: the new pool\\u003c/li>\\u003c/ul>");', solution: `<style>
  .tl { border-left: 2px solid #d9b46a; padding-left: 24px; }
  .tl li { position: relative; list-style: none; }
  .tl li::before { content: ""; position: absolute; left: -31px; top: 6px; width: 12px; height: 12px; border-radius: 50%; background: #d9b46a; }
</style>
<ul class="tl"><li>1962: the house is built</li><li>1998: the first guests</li><li>2026: the new pool</li></ul>` } },
    { exercise: { task: { en: 'Big numbers: `.stats` is a grid with columns that fit by themselves (at least 120 pixels), centred text; `.stats b` is a block with 48 pixels, weight 300 and line height 1.', hi: 'Bade numbers: `.stats` khud fit columns ka grid (kam se kam 120 pixel), text beech; `.stats b` block, 48 pixel, weight 300, line height 1.' }, starter: `<style>

</style>
<div class="stats"><div><b>64</b>years</div><div><b>9</b>rooms</div><div><b>1</b>sea</div></div>`, test: 'return same("\\u003cstyle>\\n  .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); text-align: center; }\\n  .stats b { display: block; font-size: 48px; font-weight: 300; line-height: 1; }\\n\\u003c/style>\\n\\u003cdiv class=\\"stats\\">\\u003cdiv>\\u003cb>64\\u003c/b>years\\u003c/div>\\u003cdiv>\\u003cb>9\\u003c/b>rooms\\u003c/div>\\u003cdiv>\\u003cb>1\\u003c/b>sea\\u003c/div>\\u003c/div>");', solution: `<style>
  .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); text-align: center; }
  .stats b { display: block; font-size: 48px; font-weight: 300; line-height: 1; }
</style>
<div class="stats"><div><b>64</b>years</div><div><b>9</b>rooms</div><div><b>1</b>sea</div></div>` } },
    { exercise: { task: { en: 'A voice of a guest: `figure` with a `blockquote` (paragraph `We came for two nights and stayed a week.`) and the `figcaption` `Irfan, Lucknow`. The quote is `italic 28px/1.35 Georgia, serif` (`font`), margin 0.', hi: 'Guest ki baat: `figure` mein `blockquote` (paragraph `We came for two nights and stayed a week.`) aur `figcaption` `Irfan, Lucknow`. Quote `italic 28px/1.35 Georgia, serif` (`font`), margin 0.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  blockquote { font: italic 28px/1.35 Georgia, serif; margin: 0; }\\n\\u003c/style>\\n\\u003cfigure>\\n  \\u003cblockquote>\\u003cp>We came for two nights and stayed a week.\\u003c/p>\\u003c/blockquote>\\n  \\u003cfigcaption>Irfan, Lucknow\\u003c/figcaption>\\n\\u003c/figure>");', solution: `<style>
  blockquote { font: italic 28px/1.35 Georgia, serif; margin: 0; }
</style>
<figure>
  <blockquote><p>We came for two nights and stayed a week.</p></blockquote>
  <figcaption>Irfan, Lucknow</figcaption>
</figure>` } },
    { exercise: { task: { en: 'A gallery that clicks into place: `.snap` flex, gap 12 pixels, `overflow-x: auto`, `scroll-snap-type: x mandatory`; its `img` `flex: 0 0 85%`, `scroll-snap-align: center`, corners 18 pixels, 220 pixels high, `object-fit: cover`, `min-width: 0`.', hi: 'Jagah par rukne wali gallery: `.snap` flex, gap 12, `overflow-x: auto`, `scroll-snap-type: x mandatory`; `img` `flex: 0 0 85%`, `scroll-snap-align: center`, kone 18, 220 pixel, `object-fit: cover`, `min-width: 0`.' }, starter: `<style>

</style>
<div class="snap"><img src="photos/villa.jpg" alt="House"><img src="photos/room.jpg" alt="Room"><img src="photos/sea.jpg" alt="Sea"></div>`, test: 'return same("\\u003cstyle>\\n  .snap { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; }\\n  .snap img { flex: 0 0 85%; scroll-snap-align: center; border-radius: 18px; height: 220px; object-fit: cover; min-width: 0; }\\n\\u003c/style>\\n\\u003cdiv class=\\"snap\\">\\u003cimg src=\\"photos/villa.jpg\\" alt=\\"House\\">\\u003cimg src=\\"photos/room.jpg\\" alt=\\"Room\\">\\u003cimg src=\\"photos/sea.jpg\\" alt=\\"Sea\\">\\u003c/div>");', solution: `<style>
  .snap { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; }
  .snap img { flex: 0 0 85%; scroll-snap-align: center; border-radius: 18px; height: 220px; object-fit: cover; min-width: 0; }
</style>
<div class="snap"><img src="photos/villa.jpg" alt="House"><img src="photos/room.jpg" alt="Room"><img src="photos/sea.jpg" alt="Sea"></div>` } },
    { exercise: { task: { en: 'A split hero: `.split` is a grid with the two columns `1fr 1fr` from 760 pixels on, `align-items: center`, gap 32 pixels; below that only the gap and the alignment.', hi: 'Split hero: `.split` 760 pixel se do columns `1fr 1fr`, `align-items: center`, gap 32; usse chhoti par sirf gap aur alignment.' }, starter: `<style>
  .split img { width: 100%; border-radius: 24px; }

</style>
<section class="split"><h1>Amber No. 7</h1><img src="photos/perfume.jpg" alt="Perfume bottle"></section>`, test: 'return same("\\u003cstyle>\\n  .split img { width: 100%; border-radius: 24px; }\\n  .split { display: grid; align-items: center; gap: 32px; }\\n  @media (min-width: 760px) {\\n    .split { grid-template-columns: 1fr 1fr; }\\n  }\\n\\u003c/style>\\n\\u003csection class=\\"split\\">\\u003ch1>Amber No. 7\\u003c/h1>\\u003cimg src=\\"photos/perfume.jpg\\" alt=\\"Perfume bottle\\">\\u003c/section>");', solution: `<style>
  .split img { width: 100%; border-radius: 24px; }
  .split { display: grid; align-items: center; gap: 32px; }
  @media (min-width: 760px) {
    .split { grid-template-columns: 1fr 1fr; }
  }
</style>
<section class="split"><h1>Amber No. 7</h1><img src="photos/perfume.jpg" alt="Perfume bottle"></section>` } },
    { exercise: { task: { en: 'A floating glass menu: `.menu` fixed, `bottom: 20px`, `left: 50%`, `transform: translateX(-50%)`, flex with 24 pixels of gap, 14 and 28 pixels of padding, corners 999 pixels, `rgb(255 255 255 / 65%)` with a blur of 18 pixels behind.', hi: 'Tairta kaanch ka menu: `.menu` fixed, `bottom: 20px`, `left: 50%`, `transform: translateX(-50%)`, flex, gap 24, padding 14 aur 28 pixel, kone 999 pixel, `rgb(255 255 255 / 65%)`, peeche 18 pixel blur.' }, starter: `<style>
  body { background: url(photos/villa.jpg) center / cover; min-height: 300px; }

</style>
<nav class="menu"><a href="#1">Rooms</a><a href="#2">Food</a><a href="#3">Book</a></nav>`, test: 'return same("\\u003cstyle>\\n  body { background: url(photos/villa.jpg) center / cover; min-height: 300px; }\\n  .menu { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); display: flex; gap: 24px; padding: 14px 28px; border-radius: 999px; background: rgb(255 255 255 / 65%); backdrop-filter: blur(18px); }\\n\\u003c/style>\\n\\u003cnav class=\\"menu\\">\\u003ca href=\\"#1\\">Rooms\\u003c/a>\\u003ca href=\\"#2\\">Food\\u003c/a>\\u003ca href=\\"#3\\">Book\\u003c/a>\\u003c/nav>");', solution: `<style>
  body { background: url(photos/villa.jpg) center / cover; min-height: 300px; }
  .menu { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); display: flex; gap: 24px; padding: 14px 28px; border-radius: 999px; background: rgb(255 255 255 / 65%); backdrop-filter: blur(18px); }
</style>
<nav class="menu"><a href="#1">Rooms</a><a href="#2">Food</a><a href="#3">Book</a></nav>` } },
    { exercise: { task: { en: 'A light that follows the mouse: the script writes the pointer position into the variables `--x` and `--y` of `s`; you write the background: `radial-gradient(circle at var(--x) var(--y), #4c3a80, #12101c 60%)`.', hi: 'Mouse ke peeche chalti roshni: script pointer ki jagah `s` ke variables `--x`, `--y` mein likhti hai; tum background likho: `radial-gradient(circle at var(--x) var(--y), #4c3a80, #12101c 60%)`.' }, starter: `<style>
  #s { --x: 50%; --y: 50%; height: 260px; border-radius: 24px; color: white; padding: 24px; }

</style>
<div id="s">Move over me</div>
<script>
  s.onpointermove = (e) => { s.style.setProperty('--x', e.offsetX + 'px'); s.style.setProperty('--y', e.offsetY + 'px'); };
</script>`, test: `return same("\\u003cstyle>\\n  #s { --x: 50%; --y: 50%; height: 260px; border-radius: 24px; color: white; padding: 24px; }\\n  #s { background: radial-gradient(circle at var(--x) var(--y), #4c3a80, #12101c 60%); }\\n\\u003c/style>\\n\\u003cdiv id=\\"s\\">Move over me\\u003c/div>\\n\\u003cscript>\\n  s.onpointermove = (e) => { s.style.setProperty('--x', e.offsetX + 'px'); s.style.setProperty('--y', e.offsetY + 'px'); };\\n\\u003c/script>");`, solution: `<style>
  #s { --x: 50%; --y: 50%; height: 260px; border-radius: 24px; color: white; padding: 24px; }
  #s { background: radial-gradient(circle at var(--x) var(--y), #4c3a80, #12101c 60%); }
</style>
<div id="s">Move over me</div>
<script>
  s.onpointermove = (e) => { s.style.setProperty('--x', e.offsetX + 'px'); s.style.setProperty('--y', e.offsetY + 'px'); };
</script>` } },
  ],
};
