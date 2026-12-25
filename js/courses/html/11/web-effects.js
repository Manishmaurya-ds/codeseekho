export default {
  id: 'web-effects',
  title: { en: 'Effects people love', hi: 'Effects jo log pasand karte hain' },
  blocks: [
    { en: 'Small movements make a page feel alive. Use one or two of them, not all at once. And always respect visitors who want calm: `prefers-reduced-motion`.', hi: 'Chhoti movements se page zinda lagta hai. Ek ya do use karo, sab ek saath nahi. Aur jo shaanti chahte hain unka dhyaan rakho: `prefers-reduced-motion`.' },
    { title: { en: 'Appear while scrolling', hi: 'Scroll karte waqt aana' }, code: `<style>
  .up { opacity: 0; transform: translateY(40px); transition: opacity .8s, transform .8s; }
  .up.in { opacity: 1; transform: none; }
  section { min-height: 260px; display: grid; place-items: center; font: 36px Georgia, serif; }
  @media (prefers-reduced-motion: reduce) { .up { opacity: 1; transform: none; transition: none; } }
</style>
<section>Scroll down</section>
<section class="up">First I hide</section>
<section class="up">then I rise</section>
<script>
  const watch = new IntersectionObserver((list) => {
    for (const e of list) if (e.isIntersecting) e.target.classList.add('in');
  }, { threshold: 0.3 });
  document.querySelectorAll('.up').forEach((el) => watch.observe(el));
</script>` },
    { how: { en: `1. \`.up\` starts invisible and 40 pixels lower.
2. The \`IntersectionObserver\` reports when an element comes into view, here when 30% of it is visible.
3. Then it gets the class \`in\`, and the transition does the rest.`, hi: `1. \`.up\` shuru mein gayab aur 40 pixel neeche.
2. \`IntersectionObserver\` batata hai element kab dikhne laga, yahan 30% dikhne par.
3. Tab use class \`in\` milti hai, baaki transition karta hai.` } },
    { title: { en: 'Endless ribbon, shine and a magnetic card', hi: 'Kabhi na rukne wali patti, chamak aur jhukne wala card' }, code: `<style>
  body { background: #101418; color: white; font-family: system-ui; }
  .ribbon { overflow: hidden; white-space: nowrap; border-block: 1px solid #444; padding: 12px 0; }
  .ribbon div { display: inline-block; animation: slide 14s linear infinite; }
  @keyframes slide { to { transform: translateX(-50%); } }
  .shine { font-size: 40px; font-weight: 800; background: linear-gradient(100deg, #777 40%, #fff 50%, #777 60%) 0 / 250% 100%; background-clip: text; color: transparent; animation: glow 3s linear infinite; }
  @keyframes glow { from { background-position: 100% 0; } to { background-position: -50% 0; } }
  .tilt { width: 220px; height: 140px; margin: 20px auto; border-radius: 18px; background: linear-gradient(135deg, #7c3aed, #ec4899); display: grid; place-items: center; transition: transform .15s; }
</style>
<div class="ribbon"><div>New collection · Free delivery · Made in India · New collection · Free delivery · Made in India · </div></div>
<h2 class="shine">Chrome dreams</h2>
<div class="tilt" id="card">Move over me</div>
<script>
  card.onpointermove = (e) => {
    const x = e.offsetX / 220 - 0.5, y = e.offsetY / 140 - 0.5;
    card.style.transform = \`perspective(500px) rotateY(\${x * 30}deg) rotateX(\${-y * 30}deg)\`;
  };
  card.onpointerleave = () => { card.style.transform = ''; };
</script>` },
    { how: { en: `1. The ribbon holds the text twice and moves by half of its width. Then it starts again, and nobody sees the jump.
2. The shine is a light stripe in a gradient that wanders through the letters.
3. The card leans towards the pointer: the position from -0.5 to 0.5 becomes an angle.`, hi: `1. Patti mein text do baar hai aur woh aadhi chaudai chalti hai. Phir se shuru, jod dikhta nahi.
2. Chamak gradient ki ek halki patti hai jo aksharon mein ghoomti hai.
3. Card pointer ki taraf jhukta hai: jagah -0.5 se 0.5 angle banti hai.` } },
    { title: { en: 'Loaders and a glow', hi: 'Loaders aur glow' }, code: `<style>
  body { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; place-items: center; min-height: 180px; background: #0f1020; }
  .spin { width: 44px; height: 44px; border: 4px solid #333a66; border-top-color: #8b9cff; border-radius: 50%; animation: r 1s linear infinite; }
  @keyframes r { to { transform: rotate(1turn); } }
  .dots i { display: inline-block; width: 10px; height: 10px; margin: 3px; border-radius: 50%; background: #ff7ab6; animation: b .6s ease-in-out infinite alternate; }
  .dots i:nth-child(2) { animation-delay: .2s; } .dots i:nth-child(3) { animation-delay: .4s; }
  @keyframes b { to { transform: translateY(-12px); } }
  .glow { padding: 14px 24px; border: 0; border-radius: 999px; background: #5b5bf0; color: white; animation: p 1.6s ease-in-out infinite alternate; }
  @keyframes p { to { box-shadow: 0 0 34px #7d7dff; } }
</style>
<div class="spin" role="status" aria-label="Loading"></div>
<div class="dots" aria-hidden="true"><i></i><i></i><i></i></div>
<button class="glow">Join now</button>` },
    { how: { en: `1. The spinner is a circle with one border side in another colour.
2. All three dots have the same animation, only \`animation-delay\` differs.
3. The glow is an animated \`box-shadow\`.`, hi: `1. Spinner ek gola hai jiski ek side ka border alag rang ka.
2. Teeno dots ki same animation, sirf \`animation-delay\` alag.
3. Glow animated \`box-shadow\` hai.` } },
    { quiz: [{ q: { en: '? Which class of tools tells you that an element comes into view?', hi: 'Element dikhne laga, ye kaun batata hai?' }, options: ['`setInterval`', '`IntersectionObserver`', '`localStorage`', '`alert`'], answer: 1, why: { en: 'It costs almost no power, unlike listening to every scroll.', hi: 'Har scroll sunne ke mukable lagbhag koi taakat nahi leta.' } }, { q: { en: '? The ribbon text stands there twice. Why?', hi: 'Patti mein text do baar kyun?' }, options: [{ en: 'For screen readers', hi: 'Screen reader ke liye' }, { en: 'So that the end meets the start without a gap', hi: 'Taaki ant aur shuru bina gap mile' }, { en: 'It is a mistake', hi: 'Galti hai' }, { en: 'For colour', hi: 'Rang ke liye' }], answer: 1, why: { en: 'After moving 50% the picture looks exactly like the start.', hi: '50% chalne ke baad bilkul shuru jaisa dikhta hai.' } }] },
    { exercise: { task: { en: 'Write a spinner: `.spin` is 50 by 50 pixels, a circle, border `5px solid #dddddd`, the top border in `#e4572e`, animation `turn 1s linear infinite`. `@keyframes turn` goes `to` `rotate(360deg)`.', hi: 'Spinner likho: `.spin` 50 × 50 pixel, gola, border `5px solid #dddddd`, upar ka border `#e4572e`, animation `turn 1s linear infinite`. `@keyframes turn` `to` `rotate(360deg)`.' }, starter: `<style>

</style>
<div class="spin"></div>`, test: 'return same("\\u003cstyle>\\n  .spin { width: 50px; height: 50px; border-radius: 50%; border: 5px solid #dddddd; border-top-color: #e4572e; animation: turn 1s linear infinite; }\\n  @keyframes turn { to { transform: rotate(360deg); } }\\n\\u003c/style>\\n\\u003cdiv class=\\"spin\\">\\u003c/div>");', solution: `<style>
  .spin { width: 50px; height: 50px; border-radius: 50%; border: 5px solid #dddddd; border-top-color: #e4572e; animation: turn 1s linear infinite; }
  @keyframes turn { to { transform: rotate(360deg); } }
</style>
<div class="spin"></div>` } },
    { exercise: { task: { en: 'A line grows under the link on hover: `a::after` is 0 wide, 2 pixels high, `navy`, a block with the content `""` and `transition: width 0.3s`. On `a:hover::after` the width is 100%.', hi: 'Hover par link ke neeche line badhe: `a::after` width 0, 2 pixel, `navy`, block, content `""`, `transition: width 0.3s`. `a:hover::after` par width 100%.' }, starter: `<style>
  a { display: inline-block; text-decoration: none; }
</style>
<a href="#1">Collection</a>`, test: 'return same("\\u003cstyle>\\n  a { display: inline-block; text-decoration: none; }\\n  a::after { content: \\"\\"; display: block; width: 0; height: 2px; background: navy; transition: width 0.3s; }\\n  a:hover::after { width: 100%; }\\n\\u003c/style>\\n\\u003ca href=\\"#1\\">Collection\\u003c/a>");', solution: `<style>
  a { display: inline-block; text-decoration: none; }
  a::after { content: ""; display: block; width: 0; height: 2px; background: navy; transition: width 0.3s; }
  a:hover::after { width: 100%; }
</style>
<a href="#1">Collection</a>` } },
    { exercise: { task: { en: 'Finish the script: every `.up` that comes into view gets the class `in`.', hi: 'Script poora karo: har `.up` jo dikhne lage use class `in` mile.' }, starter: `<style> .up { opacity: 0; transition: opacity .5s; } .up.in { opacity: 1; } </style>
<p class="up">Hello</p>
<script>
  const watch = new IntersectionObserver((list) => {

  });
  document.querySelectorAll('.up').forEach((el) => watch.observe(el));
</script>`, test: `return ck([["js:$('.up').classList.contains('in')","The visible paragraph should have the class in.","Dikhne wale paragraph ko class in milni chahiye."]]);`, solution: `<style> .up { opacity: 0; transition: opacity .5s; } .up.in { opacity: 1; } </style>
<p class="up">Hello</p>
<script>
  const watch = new IntersectionObserver((list) => {
    for (const e of list) if (e.isIntersecting) e.target.classList.add('in');
  });
  document.querySelectorAll('.up').forEach((el) => watch.observe(el));
</script>` } },
    { exercise: { task: { en: 'A progress line for reading: write the CSS that connects `#bar` with scrolling: `position: fixed`, `top: 0`, `left: 0`, 5 pixels high, `crimson`. The script sets its width in percent.', hi: 'Padhne ki progress line: `#bar` ka CSS likho: `position: fixed`, `top: 0`, `left: 0`, 5 pixel, `crimson`. Script width percent mein deti hai.' }, starter: `<style>

</style>
<div id="bar"></div>
<p style="height: 1500px">A very long story</p>
<script>
  onscroll = () => { bar.style.width = 100 * scrollY / (document.documentElement.scrollHeight - innerHeight) + '%'; };
</script>`, test: `return same("\\u003cstyle>\\n  #bar { position: fixed; top: 0; left: 0; height: 5px; background: crimson; }\\n\\u003c/style>\\n\\u003cdiv id=\\"bar\\">\\u003c/div>\\n\\u003cp style=\\"height: 1500px\\">A very long story\\u003c/p>\\n\\u003cscript>\\n  onscroll = () => { bar.style.width = 100 * scrollY / (document.documentElement.scrollHeight - innerHeight) + '%'; };\\n\\u003c/script>");`, solution: `<style>
  #bar { position: fixed; top: 0; left: 0; height: 5px; background: crimson; }
</style>
<div id="bar"></div>
<p style="height: 1500px">A very long story</p>
<script>
  onscroll = () => { bar.style.width = 100 * scrollY / (document.documentElement.scrollHeight - innerHeight) + '%'; };
</script>` } },
    { exercise: { task: { en: 'Three dots that jump one after the other: `i:nth-child(2)` waits 0.2 seconds, `i:nth-child(3)` 0.4 seconds (`animation-delay`).', hi: 'Teen dots ek ke baad ek: `i:nth-child(2)` 0.2 second ruke, `i:nth-child(3)` 0.4 second (`animation-delay`).' }, starter: `<style>
  i { display: inline-block; width: 14px; height: 14px; border-radius: 50%; background: teal; animation: hop .6s infinite alternate; }
  @keyframes hop { to { transform: translateY(-14px); } }
</style>
<p style="padding: 30px"><i></i> <i></i> <i></i></p>`, test: 'return same("\\u003cstyle>\\n  i { display: inline-block; width: 14px; height: 14px; border-radius: 50%; background: teal; animation: hop .6s infinite alternate; }\\n  @keyframes hop { to { transform: translateY(-14px); } }\\n  i:nth-child(2) { animation-delay: 0.2s; }\\n  i:nth-child(3) { animation-delay: 0.4s; }\\n\\u003c/style>\\n\\u003cp style=\\"padding: 30px\\">\\u003ci>\\u003c/i> \\u003ci>\\u003c/i> \\u003ci>\\u003c/i>\\u003c/p>");', solution: `<style>
  i { display: inline-block; width: 14px; height: 14px; border-radius: 50%; background: teal; animation: hop .6s infinite alternate; }
  @keyframes hop { to { transform: translateY(-14px); } }
  i:nth-child(2) { animation-delay: 0.2s; }
  i:nth-child(3) { animation-delay: 0.4s; }
</style>
<p style="padding: 30px"><i></i> <i></i> <i></i></p>` } },
  ],
};
