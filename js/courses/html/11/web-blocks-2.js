export default {
  id: 'web-blocks-2',
  title: { en: 'Premium building blocks, part 2', hi: 'Premium building blocks, hissa 2' },
  blocks: [
    { en: 'More blocks: chat bubbles, steps, a phone frame to present an app, a stack of cards, a countdown, a cookie notice. After the example you build each one yourself.', hi: 'Aur blocks: chat bubbles, steps, app dikhane ke liye phone frame, cards ka dher, countdown, cookie notice. Example ke baad har ek khud banao.' },
    { title: { en: 'A phone frame made of CSS', hi: 'CSS se bana phone frame' }, code: `<style>
  body { background: #e8e4f3; display: grid; place-items: center; padding: 24px; font-family: system-ui; }
  .phone { width: 230px; height: 460px; border: 10px solid #17151f; border-radius: 42px; overflow: hidden; position: relative; background: white; box-shadow: 0 40px 70px rgb(40 30 80 / 30%); }
  .phone::before { content: ""; position: absolute; top: 8px; left: 50%; translate: -50% 0; width: 80px; height: 22px; background: #17151f; border-radius: 999px; z-index: 1; }
  .phone header { background: linear-gradient(160deg, #6d28d9, #db2777); color: white; padding: 48px 18px 24px; }
  .phone p { margin: 14px 18px; padding: 14px; background: #f5f3fb; border-radius: 14px; }
</style>
<div class="phone">
  <header><small>Good morning</small><h2 style="margin: 4px 0 0">₹12,480</h2></header>
  <p>Milk, ₹64</p><p>Bus, ₹30</p><p>Books, ₹410</p>
</div>` },
    { how: { en: `1. The frame is only a thick border with very round corners.
2. \`::before\` draws the camera island.
3. \`overflow: hidden\` cuts the content at the round corners.`, hi: `1. Frame sirf mota border aur bahut gol kone.
2. \`::before\` camera island banata hai.
3. \`overflow: hidden\` content ko gol konon par kaatta hai.` } },
    { exercise: { task: { en: 'Chat bubbles: `.me` and `.you` have 12 and 16 pixels of padding, corners 18 pixels, `width: fit-content` and at most 75% width. `.you` is `#eceff4`; `.me` is `#0b7a5c` with `white` text and `margin-left: auto`.', hi: 'Chat bubbles: `.me` aur `.you` padding 12 aur 16, kone 18 pixel, `width: fit-content`, max 75%. `.you` `#eceff4`; `.me` `#0b7a5c`, text `white`, `margin-left: auto`.' }, starter: `<style>

</style>
<p class="you">Are you coming?</p>
<p class="me">In ten minutes!</p>`, test: 'return same("\\u003cstyle>\\n  .me, .you { padding: 12px 16px; border-radius: 18px; width: fit-content; max-width: 75%; }\\n  .you { background: #eceff4; }\\n  .me { background: #0b7a5c; color: white; margin-left: auto; }\\n\\u003c/style>\\n\\u003cp class=\\"you\\">Are you coming?\\u003c/p>\\n\\u003cp class=\\"me\\">In ten minutes!\\u003c/p>");', solution: `<style>
  .me, .you { padding: 12px 16px; border-radius: 18px; width: fit-content; max-width: 75%; }
  .you { background: #eceff4; }
  .me { background: #0b7a5c; color: white; margin-left: auto; }
</style>
<p class="you">Are you coming?</p>
<p class="me">In ten minutes!</p>` } },
    { exercise: { task: { en: 'The little corner of a bubble: only the lower right corner of `.me` is sharp (`border-bottom-right-radius: 4px`), only the lower left of `.you`.', hi: 'Bubble ka chhota kona: `.me` ka sirf neeche-right kona tez (`border-bottom-right-radius: 4px`), `.you` ka neeche-left.' }, starter: `<style>
  p { background: #dcf8e8; padding: 12px; border-radius: 18px; }

</style>
<p class="you">Hi</p>
<p class="me">Hello</p>`, test: 'return same("\\u003cstyle>\\n  p { background: #dcf8e8; padding: 12px; border-radius: 18px; }\\n  .me { border-bottom-right-radius: 4px; }\\n  .you { border-bottom-left-radius: 4px; }\\n\\u003c/style>\\n\\u003cp class=\\"you\\">Hi\\u003c/p>\\n\\u003cp class=\\"me\\">Hello\\u003c/p>");', solution: `<style>
  p { background: #dcf8e8; padding: 12px; border-radius: 18px; }
  .me { border-bottom-right-radius: 4px; }
  .you { border-bottom-left-radius: 4px; }
</style>
<p class="you">Hi</p>
<p class="me">Hello</p>` } },
    { exercise: { task: { en: 'Steps of an order: `.steps` is a flex box; each `li` takes the same share, is centred, without bullets, with a line on top `4px solid #d9dee6`; `li.done` has the line colour `seagreen` (`border-top-color`).', hi: 'Order ke steps: `.steps` flex box; har `li` barabar hissa, beech, bina bullet, upar line `4px solid #d9dee6`; `li.done` line rang `seagreen` (`border-top-color`).' }, starter: `<style>
  .steps { padding: 0; }

</style>
<ol class="steps"><li class="done">Ordered</li><li class="done">Packed</li><li>On the way</li></ol>`, test: 'return same("\\u003cstyle>\\n  .steps { padding: 0; }\\n  .steps { display: flex; }\\n  .steps li { flex: 1; text-align: center; list-style: none; border-top: 4px solid #d9dee6; }\\n  .steps li.done { border-top-color: seagreen; }\\n\\u003c/style>\\n\\u003col class=\\"steps\\">\\u003cli class=\\"done\\">Ordered\\u003c/li>\\u003cli class=\\"done\\">Packed\\u003c/li>\\u003cli>On the way\\u003c/li>\\u003c/ol>");', solution: `<style>
  .steps { padding: 0; }
  .steps { display: flex; }
  .steps li { flex: 1; text-align: center; list-style: none; border-top: 4px solid #d9dee6; }
  .steps li.done { border-top-color: seagreen; }
</style>
<ol class="steps"><li class="done">Ordered</li><li class="done">Packed</li><li>On the way</li></ol>` } },
    { exercise: { task: { en: 'A stack of cards while scrolling: every `.k` is sticky with `top: 20px`, 180 pixels high, corners 24 pixels, 24 pixels of padding and 16 of margin below.', hi: 'Scroll par cards ka dher: har `.k` sticky, `top: 20px`, 180 pixel, kone 24, padding 24, neeche margin 16 pixel.' }, starter: `<style>

</style>
<div class="k" style="background: #ffd6a5">One</div>
<div class="k" style="background: #caffbf">Two</div>
<div class="k" style="background: #a0c4ff">Three</div>
<div style="height: 500px"></div>`, test: 'return same("\\u003cstyle>\\n  .k { position: sticky; top: 20px; height: 180px; border-radius: 24px; padding: 24px; margin-bottom: 16px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"k\\" style=\\"background: #ffd6a5\\">One\\u003c/div>\\n\\u003cdiv class=\\"k\\" style=\\"background: #caffbf\\">Two\\u003c/div>\\n\\u003cdiv class=\\"k\\" style=\\"background: #a0c4ff\\">Three\\u003c/div>\\n\\u003cdiv style=\\"height: 500px\\">\\u003c/div>");', solution: `<style>
  .k { position: sticky; top: 20px; height: 180px; border-radius: 24px; padding: 24px; margin-bottom: 16px; }
</style>
<div class="k" style="background: #ffd6a5">One</div>
<div class="k" style="background: #caffbf">Two</div>
<div class="k" style="background: #a0c4ff">Three</div>
<div style="height: 500px"></div>` } },
    { exercise: { task: { en: 'A cookie notice: `.ck` fixed, 16 pixels from left, right and bottom, `#1c1917` with `white` text, 18 pixels of padding, corners 16 pixels. A click on `ok` removes it.', hi: 'Cookie notice: `.ck` fixed, left, right, neeche 16 pixel, `#1c1917` par `white`, padding 18, kone 16 pixel. `ok` par click use hataye.' }, starter: `<style>

</style>
<div class="ck">We only count visits. <button id="ok">Fine</button></div>
<script>

</script>`, test: `return css("\\u003cstyle>\\n  .ck { position: fixed; left: 16px; right: 16px; bottom: 16px; background: #1c1917; color: white; padding: 18px; border-radius: 16px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"ck\\">We only count visits. \\u003cbutton id=\\"ok\\">Fine\\u003c/button>\\u003c/div>\\n\\u003cscript>\\n  ok.onclick = () => document.querySelector('.ck').remove();\\n\\u003c/script>") && ck([["js:!!$('.ck')","The notice is there before the click.","Click se pehle notice ho."],["js:($('#ok').click(), !$('.ck') || getComputedStyle($('.ck')).display === 'none')","After the click it should be gone.","Click ke baad gayab ho."]]);`, solution: `<style>
  .ck { position: fixed; left: 16px; right: 16px; bottom: 16px; background: #1c1917; color: white; padding: 18px; border-radius: 16px; }
</style>
<div class="ck">We only count visits. <button id="ok">Fine</button></div>
<script>
  ok.onclick = () => document.querySelector('.ck').remove();
</script>` } },
    { exercise: { task: { en: 'Countdown boxes: `.cd` flex, gap 10 pixels, centred (`justify-content`); each `div` 76 pixels wide, 16 and 0 pixels of padding, corners 16 pixels, `#17151f`, `white`, centred; the `b` in it is a block with 32 pixels.', hi: 'Countdown dabbe: `.cd` flex, gap 10, beech (`justify-content`); har `div` 76 pixel, padding 16 aur 0, kone 16 pixel, `#17151f`, `white`, beech; andar `b` block 32 pixel.' }, starter: `<style>

</style>
<div class="cd"><div><b>12</b>days</div><div><b>07</b>hours</div><div><b>45</b>min</div></div>`, test: 'return same("\\u003cstyle>\\n  .cd { display: flex; gap: 10px; justify-content: center; }\\n  .cd div { width: 76px; padding: 16px 0; border-radius: 16px; background: #17151f; color: white; text-align: center; }\\n  .cd b { display: block; font-size: 32px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"cd\\">\\u003cdiv>\\u003cb>12\\u003c/b>days\\u003c/div>\\u003cdiv>\\u003cb>07\\u003c/b>hours\\u003c/div>\\u003cdiv>\\u003cb>45\\u003c/b>min\\u003c/div>\\u003c/div>");', solution: `<style>
  .cd { display: flex; gap: 10px; justify-content: center; }
  .cd div { width: 76px; padding: 16px 0; border-radius: 16px; background: #17151f; color: white; text-align: center; }
  .cd b { display: block; font-size: 32px; }
</style>
<div class="cd"><div><b>12</b>days</div><div><b>07</b>hours</div><div><b>45</b>min</div></div>` } },
    { exercise: { task: { en: 'The countdown lives: write into `d` and `h` how many full days and remaining hours are in `ms` milliseconds.', hi: 'Countdown zinda: `ms` millisecond mein kitne poore din aur bache ghante, `d` aur `h` mein likho.' }, starter: `<b id="d"></b> days <b id="h"></b> hours
<script>
  const ms = 273600000;

</script>`, test: `return ck([["js:$('#d').textContent.trim() === '3' && $('#h').textContent.trim() === '4'","273600000 ms = 76 hours = 3 days and 4 hours.","273600000 ms = 76 ghante = 3 din 4 ghante."],["src:/ms/","Calculate it from ms.","ms se hisaab karo."]]);`, solution: `<b id="d"></b> days <b id="h"></b> hours
<script>
  const ms = 273600000;
  const hours = Math.floor(ms / 3600000);
  d.textContent = Math.floor(hours / 24);
  h.textContent = hours % 24;
</script>` } },
    { exercise: { task: { en: 'A drop zone: `.dz` `2px dashed #8b95a5`, corners 20 pixels, 48 pixels of padding, centred; when something is dragged over it the script gives the class `over`: `.dz.over` has the border colour `royalblue` and the background `#eef3ff`.', hi: 'Drop zone: `.dz` `2px dashed #8b95a5`, kone 20, padding 48 pixel, beech; upar kuch laane par script class `over` deti hai: `.dz.over` border rang `royalblue`, background `#eef3ff`.' }, starter: `<style>

</style>
<div class="dz">Drop your photos here</div>
<div class="dz over">Now let go!</div>`, test: 'return same("\\u003cstyle>\\n  .dz { border: 2px dashed #8b95a5; border-radius: 20px; padding: 48px; text-align: center; }\\n  .dz.over { border-color: royalblue; background: #eef3ff; }\\n\\u003c/style>\\n\\u003cdiv class=\\"dz\\">Drop your photos here\\u003c/div>\\n\\u003cdiv class=\\"dz over\\">Now let go!\\u003c/div>");', solution: `<style>
  .dz { border: 2px dashed #8b95a5; border-radius: 20px; padding: 48px; text-align: center; }
  .dz.over { border-color: royalblue; background: #eef3ff; }
</style>
<div class="dz">Drop your photos here</div>
<div class="dz over">Now let go!</div>` } },
    { exercise: { task: { en: 'Text that ends after two lines with …: `.two` `display: -webkit-box`, `-webkit-line-clamp: 2`, `-webkit-box-orient: vertical`, `overflow: hidden`, 220 pixels wide.', hi: 'Do line ke baad … par khatam text: `.two` `display: -webkit-box`, `-webkit-line-clamp: 2`, `-webkit-box-orient: vertical`, `overflow: hidden`, 220 pixel.' }, starter: `<style>

</style>
<p class="two">The old lighthouse was built in 1887 and still sends its light over the bay every single night of the year.</p>`, test: 'return same("\\u003cstyle>\\n  .two { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; width: 220px; }\\n\\u003c/style>\\n\\u003cp class=\\"two\\">The old lighthouse was built in 1887 and still sends its light over the bay every single night of the year.\\u003c/p>");', solution: `<style>
  .two { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; width: 220px; }
</style>
<p class="two">The old lighthouse was built in 1887 and still sends its light over the bay every single night of the year.</p>` } },
    { exercise: { task: { en: 'A picture with a slanted edge: `.cut` 100% wide, 220 pixels high, `object-fit: cover`, `clip-path: polygon(0 0, 100% 0, 100% 80%, 0 100%)`.', hi: 'Tirchhe kinaare wali picture: `.cut` 100% chaudi, 220 pixel, `object-fit: cover`, `clip-path: polygon(0 0, 100% 0, 100% 80%, 0 100%)`.' }, starter: `<style>

</style>
<img class="cut" src="photos/workspace.jpg" alt="Desk in warm light">`, test: 'return same("\\u003cstyle>\\n  .cut { width: 100%; height: 220px; object-fit: cover; clip-path: polygon(0 0, 100% 0, 100% 80%, 0 100%); }\\n\\u003c/style>\\n\\u003cimg class=\\"cut\\" src=\\"photos/workspace.jpg\\" alt=\\"Desk in warm light\\">");', solution: `<style>
  .cut { width: 100%; height: 220px; object-fit: cover; clip-path: polygon(0 0, 100% 0, 100% 80%, 0 100%); }
</style>
<img class="cut" src="photos/workspace.jpg" alt="Desk in warm light">` } },
    { exercise: { task: { en: 'An image that fades into the page: `.fade` has `mask-image: linear-gradient(black 60%, transparent)`.', hi: 'Page mein ghulne wali image: `.fade` par `mask-image: linear-gradient(black 60%, transparent)`.' }, starter: `<style>
  .fade { width: 100%; }

</style>
<img class="fade" src="photos/hills-fog.jpg" alt="Hills in the fog">`, test: 'return same("\\u003cstyle>\\n  .fade { width: 100%; }\\n  .fade { mask-image: linear-gradient(black 60%, transparent); }\\n\\u003c/style>\\n\\u003cimg class=\\"fade\\" src=\\"photos/hills-fog.jpg\\" alt=\\"Hills in the fog\\">");', solution: `<style>
  .fade { width: 100%; }
  .fade { mask-image: linear-gradient(black 60%, transparent); }
</style>
<img class="fade" src="photos/hills-fog.jpg" alt="Hills in the fog">` } },
    { exercise: { task: { en: 'Text over a photo that always contrasts: `.mix` `white` with `mix-blend-mode: difference`, 56 pixels, `position: absolute`, `top: 40px`, `left: 20px`.', hi: 'Photo par hamesha dikhne wala text: `.mix` `white`, `mix-blend-mode: difference`, 56 pixel, `position: absolute`, `top: 40px`, `left: 20px`.' }, starter: `<style>
  div { position: relative; } img { width: 100%; }

</style>
<div><img src="photos/telephone.jpg" alt="Black telephone"><h2 class="mix">Call me</h2></div>`, test: 'return same("\\u003cstyle>\\n  div { position: relative; } img { width: 100%; }\\n  .mix { color: white; mix-blend-mode: difference; font-size: 56px; position: absolute; top: 40px; left: 20px; }\\n\\u003c/style>\\n\\u003cdiv>\\u003cimg src=\\"photos/telephone.jpg\\" alt=\\"Black telephone\\">\\u003ch2 class=\\"mix\\">Call me\\u003c/h2>\\u003c/div>");', solution: `<style>
  div { position: relative; } img { width: 100%; }
  .mix { color: white; mix-blend-mode: difference; font-size: 56px; position: absolute; top: 40px; left: 20px; }
</style>
<div><img src="photos/telephone.jpg" alt="Black telephone"><h2 class="mix">Call me</h2></div>` } },
    { exercise: { task: { en: 'A rating by CSS only: `.stars` shows a gradient cut to the text: `linear-gradient(90deg, #f5a623 84%, #ddd 84%)`, transparent letters, 32 pixels, `inline-block`. 84% are 4.2 of 5 stars.', hi: 'Sirf CSS se rating: `.stars` text mein kata gradient `linear-gradient(90deg, #f5a623 84%, #ddd 84%)`, transparent akshar, 32 pixel, `inline-block`. 84% matlab 5 mein 4.2 stars.' }, starter: `<style>

</style>
<span class="stars" role="img" aria-label="4.2 of 5 stars">★★★★★</span>`, test: 'return same("\\u003cstyle>\\n  .stars { display: inline-block; font-size: 32px; background: linear-gradient(90deg, #f5a623 84%, #ddd 84%); background-clip: text; color: transparent; }\\n\\u003c/style>\\n\\u003cspan class=\\"stars\\" role=\\"img\\" aria-label=\\"4.2 of 5 stars\\">★★★★★\\u003c/span>");', solution: `<style>
  .stars { display: inline-block; font-size: 32px; background: linear-gradient(90deg, #f5a623 84%, #ddd 84%); background-clip: text; color: transparent; }
</style>
<span class="stars" role="img" aria-label="4.2 of 5 stars">★★★★★</span>` } },
  ],
};
