export default {
  id: 'challenge-details',
  title: { en: 'Twelve details that impress', hi: 'Baarah baareekiyan jo prabhavit karein' },
  blocks: [
    { exercise: { task: { en: '**The whole card is a link**, although only the title is one: the link gets an `::after` that covers the card.', hi: '**Poora card link**, jabki link sirf title: link ka `::after` poora card dhake.' }, html: `<style data-cs>
@layer base {
  .card { position: relative; max-width: 340px; padding: 18px; background: #f4efe6; font: 16px/1.5 system-ui; } .photo img { display: block; width: 100%; }
}
</style>
<nav class="tabs"><a href="#a" class="on">Rooms</a><a href="#b">Food</a></nav><article class="card"><a class="cover" href="#x">House Tidewater</a><p class="long">Eleven rooms and one very long table, at which people who came for one night stay for a week, and nobody asks why.</p><input class="mail" type="email" value="asha@" required><div class="photo"><img src="photos/villa.jpg" alt="House"></div></article>`, starter: '', test: `return ck(["loose",["js:(() => { const r = $('.card').getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + 90 > innerHeight ? r.top + 40 : r.top + 90); return e === $('.cover'); })()","A click anywhere on the card should hit the link: ::after with content, absolute, inset 0","Card par kahin bhi click link ko lage: ::after, content, absolute, inset 0"]]);`, solution: `.cover::after {
  content: "";
  position: absolute;
  inset: 0;
}` } },
    { exercise: { task: { en: '**Exactly three lines**, then dots: `.long`.', hi: '**Bilkul teen lines**, phir dots: `.long`.' }, html: `<style data-cs>
@layer base {
  .card { position: relative; max-width: 340px; padding: 18px; background: #f4efe6; font: 16px/1.5 system-ui; } .photo img { display: block; width: 100%; }
}
</style>
<nav class="tabs"><a href="#a" class="on">Rooms</a><a href="#b">Food</a></nav><article class="card"><a class="cover" href="#x">House Tidewater</a><p class="long">Eleven rooms and one very long table, at which people who came for one night stay for a week, and nobody asks why.</p><input class="mail" type="email" value="asha@" required><div class="photo"><img src="photos/villa.jpg" alt="House"></div></article>`, starter: '', test: `return ck(["loose",["js:(() => { const c = getComputedStyle($('.long')); return Math.abs($('.long').clientHeight - 3 * parseFloat(c.lineHeight)) \\u003c 2 && c.webkitLineClamp === '3'; })()",".long should be exactly three lines high, with line-clamp 3",".long bilkul teen lines ooncha, line-clamp 3"]]);`, solution: `.long {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}` } },
    { exercise: { task: { en: '**A line that slides under the tab**: every link has a line `::after` (`3px`, `#b4511d`) at its foot that is `0` wide (`scale: 0 1`), and full for `.on` and on hover; the change takes `0.25s`.', hi: '**Tab ke neeche khisakti line**: har link ke neeche `::after` (`3px`, `#b4511d`) jo `0` chaudi (`scale: 0 1`), `.on` aur hover par poori; badlav `0.25s`.' }, html: `<style data-cs>
@layer base {
  .card { position: relative; max-width: 340px; padding: 18px; background: #f4efe6; font: 16px/1.5 system-ui; } .photo img { display: block; width: 100%; }
}
</style>
<nav class="tabs"><a href="#a" class="on">Rooms</a><a href="#b">Food</a></nav><article class="card"><a class="cover" href="#x">House Tidewater</a><p class="long">Eleven rooms and one very long table, at which people who came for one night stay for a week, and nobody asks why.</p><input class="mail" type="email" value="asha@" required><div class="photo"><img src="photos/villa.jpg" alt="House"></div></article>`, starter: '', test: 'return sheet(".tabs a {\\n  position: relative;\\n}\\n.tabs a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  inset: auto 0 0;\\n  height: 3px;\\n  background: #b4511d;\\n  scale: 0 1;\\n  transition: scale 0.25s;\\n}\\n.tabs .on::after, .tabs a:hover::after {\\n  scale: 1;\\n}");', solution: `.tabs a {
  position: relative;
}
.tabs a::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: 3px;
  background: #b4511d;
  scale: 0 1;
  transition: scale 0.25s;
}
.tabs .on::after, .tabs a:hover::after {
  scale: 1;
}` } },
    { exercise: { task: { en: '**Zoom without growing**: the photo grows to `1.08` when the mouse is over `.photo`, but its frame keeps the size and cuts; `0.6s`.', hi: '**Bina badhe zoom**: mouse `.photo` par ho to photo `1.08`, par frame wahi size, baahar kata; `0.6s`.' }, html: `<style data-cs>
@layer base {
  .card { position: relative; max-width: 340px; padding: 18px; background: #f4efe6; font: 16px/1.5 system-ui; } .photo img { display: block; width: 100%; }
}
</style>
<nav class="tabs"><a href="#a" class="on">Rooms</a><a href="#b">Food</a></nav><article class="card"><a class="cover" href="#x">House Tidewater</a><p class="long">Eleven rooms and one very long table, at which people who came for one night stay for a week, and nobody asks why.</p><input class="mail" type="email" value="asha@" required><div class="photo"><img src="photos/villa.jpg" alt="House"></div></article>`, starter: '', test: 'return sheet(".photo {\\n  overflow: hidden;\\n}\\n.photo img {\\n  transition: scale 0.6s;\\n}\\n.photo:hover img {\\n  scale: 1.08;\\n}");', solution: `.photo {
  overflow: hidden;
}
.photo img {
  transition: scale 0.6s;
}
.photo:hover img {
  scale: 1.08;
}` } },
    { exercise: { task: { en: '**Red only after a mistake**: `.mail` gets a border `2px solid #b3261e` only when the visitor has left it with a wrong text (`:user-invalid`).', hi: '**Galti ke baad hi laal**: `.mail` par `2px solid #b3261e` tabhi jab visitor galat text chhod kar gaya (`:user-invalid`).' }, html: `<style data-cs>
@layer base {
  .card { position: relative; max-width: 340px; padding: 18px; background: #f4efe6; font: 16px/1.5 system-ui; } .photo img { display: block; width: 100%; }
}
</style>
<nav class="tabs"><a href="#a" class="on">Rooms</a><a href="#b">Food</a></nav><article class="card"><a class="cover" href="#x">House Tidewater</a><p class="long">Eleven rooms and one very long table, at which people who came for one night stay for a week, and nobody asks why.</p><input class="mail" type="email" value="asha@" required><div class="photo"><img src="photos/villa.jpg" alt="House"></div></article>`, starter: '', test: 'return sheet(".mail:user-invalid {\\n  border: 2px solid #b3261e;\\n}");', solution: `.mail:user-invalid {
  border: 2px solid #b3261e;
}` } },
    { exercise: { task: { en: '**A soft veil at the end of the text**: `.long` fades out below with a mask: `linear-gradient(black 60%, transparent)`.', hi: '**Text ke ant mein naram parda**: `.long` neeche mask se ghule: `linear-gradient(black 60%, transparent)`.' }, html: `<style data-cs>
@layer base {
  .card { position: relative; max-width: 340px; padding: 18px; background: #f4efe6; font: 16px/1.5 system-ui; } .photo img { display: block; width: 100%; }
}
</style>
<nav class="tabs"><a href="#a" class="on">Rooms</a><a href="#b">Food</a></nav><article class="card"><a class="cover" href="#x">House Tidewater</a><p class="long">Eleven rooms and one very long table, at which people who came for one night stay for a week, and nobody asks why.</p><input class="mail" type="email" value="asha@" required><div class="photo"><img src="photos/villa.jpg" alt="House"></div></article>`, starter: '', test: 'return sheet(".long {\\n  mask: linear-gradient(black 60%, transparent);\\n}");', solution: `.long {
  mask: linear-gradient(black 60%, transparent);
}` } },
    { exercise: { task: { en: '**The jump to `#x` stops below the bar**: every element with an id leaves `80px` room above (`[id]`, `scroll-margin-top`), and the page glides (`html`, `scroll-behavior: smooth`).', hi: '**`#x` par jump bar ke neeche ruke**: har id wala element upar `80px` chhode (`[id]`, `scroll-margin-top`), page phisle (`html`, `scroll-behavior: smooth`).' }, html: `<style data-cs>
@layer base {
  .card { position: relative; max-width: 340px; padding: 18px; background: #f4efe6; font: 16px/1.5 system-ui; } .photo img { display: block; width: 100%; }
}
</style>
<nav class="tabs"><a href="#a" class="on">Rooms</a><a href="#b">Food</a></nav><article class="card"><a class="cover" href="#x">House Tidewater</a><p class="long">Eleven rooms and one very long table, at which people who came for one night stay for a week, and nobody asks why.</p><input class="mail" type="email" value="asha@" required><div class="photo"><img src="photos/villa.jpg" alt="House"></div></article>`, starter: '', test: 'return sheet("html {\\n  scroll-behavior: smooth;\\n}\\n[id] {\\n  scroll-margin-top: 80px;\\n}");', solution: `html {
  scroll-behavior: smooth;
}
[id] {
  scroll-margin-top: 80px;
}` } },
    { exercise: { task: { en: '**Colours of the brand for marked text**: ground `#b4511d`, letters `white`.', hi: '**Select kiye text ke brand rang**: zameen `#b4511d`, akshar `white`.' }, html: `<style data-cs>
@layer base {
  .card { position: relative; max-width: 340px; padding: 18px; background: #f4efe6; font: 16px/1.5 system-ui; } .photo img { display: block; width: 100%; }
}
</style>
<nav class="tabs"><a href="#a" class="on">Rooms</a><a href="#b">Food</a></nav><article class="card"><a class="cover" href="#x">House Tidewater</a><p class="long">Eleven rooms and one very long table, at which people who came for one night stay for a week, and nobody asks why.</p><input class="mail" type="email" value="asha@" required><div class="photo"><img src="photos/villa.jpg" alt="House"></div></article>`, starter: '', test: 'return sheet("::selection {\\n  background: #b4511d;\\n  color: white;\\n}");', solution: `::selection {
  background: #b4511d;
  color: white;
}` } },
    { exercise: { task: { en: '**Letters that never touch the photo**: `.cover` in `white` on every ground with `mix-blend-mode: difference`.', hi: '**Har zameen par dikhte akshar**: `.cover` `white`, `mix-blend-mode: difference`.' }, html: `<style data-cs>
@layer base {
  .card { position: relative; max-width: 340px; padding: 18px; background: #f4efe6; font: 16px/1.5 system-ui; } .photo img { display: block; width: 100%; }
}
</style>
<nav class="tabs"><a href="#a" class="on">Rooms</a><a href="#b">Food</a></nav><article class="card"><a class="cover" href="#x">House Tidewater</a><p class="long">Eleven rooms and one very long table, at which people who came for one night stay for a week, and nobody asks why.</p><input class="mail" type="email" value="asha@" required><div class="photo"><img src="photos/villa.jpg" alt="House"></div></article>`, starter: '', test: 'return sheet(".cover {\\n  color: white;\\n  mix-blend-mode: difference;\\n}");', solution: `.cover {
  color: white;
  mix-blend-mode: difference;
}` } },
    { exercise: { task: { en: '**A border that turns**: `.card` has `border: 4px solid transparent` and the ground `linear-gradient(#f4efe6, #f4efe6) padding-box, conic-gradient(from var(--w), #b4511d, #f6c453, #b4511d) border-box`; `--w` is a registered `<angle>` (`initial-value: 0deg`, `inherits: false`) and the animation `spin 4s linear infinite` moves it to `360deg`.', hi: '**Ghoomta border**: `.card` par `border: 4px solid transparent`, zameen `linear-gradient(#f4efe6, #f4efe6) padding-box, conic-gradient(from var(--w), #b4511d, #f6c453, #b4511d) border-box`; `--w` registered `<angle>` (`initial-value: 0deg`, `inherits: false`), animation `spin 4s linear infinite` use `360deg` tak le jaaye.' }, html: `<style data-cs>
@layer base {
  .card { position: relative; max-width: 340px; padding: 18px; background: #f4efe6; font: 16px/1.5 system-ui; } .photo img { display: block; width: 100%; }
}
</style>
<nav class="tabs"><a href="#a" class="on">Rooms</a><a href="#b">Food</a></nav><article class="card"><a class="cover" href="#x">House Tidewater</a><p class="long">Eleven rooms and one very long table, at which people who came for one night stay for a week, and nobody asks why.</p><input class="mail" type="email" value="asha@" required><div class="photo"><img src="photos/villa.jpg" alt="House"></div></article>`, starter: '', test: 'return sheet("@property --w {\\n  syntax: \\"\\u003cangle>\\";\\n  inherits: false;\\n  initial-value: 0deg;\\n}\\n.card {\\n  border: 4px solid transparent;\\n  background: linear-gradient(#f4efe6, #f4efe6) padding-box, conic-gradient(from var(--w), #b4511d, #f6c453, #b4511d) border-box;\\n  animation: spin 4s linear infinite;\\n}\\n@keyframes spin {\\n  to {\\n    --w: 360deg;\\n  }\\n}");', solution: `@property --w {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.card {
  border: 4px solid transparent;
  background: linear-gradient(#f4efe6, #f4efe6) padding-box, conic-gradient(from var(--w), #b4511d, #f6c453, #b4511d) border-box;
  animation: spin 4s linear infinite;
}
@keyframes spin {
  to {
    --w: 360deg;
  }
}` } },
    { exercise: { task: { en: '**Cards that arrive while scrolling**, without a script: `.photo` runs `rise linear both` along `view()`, range `entry 0% entry 80%`, from `opacity: 0` and `translate: 0 60px`.', hi: '**Scroll par aate cards**, bina script: `.photo` par `rise linear both`, `view()`, range `entry 0% entry 80%`, `opacity: 0` aur `translate: 0 60px` se.' }, html: `<style data-cs>
@layer base {
  .card { position: relative; max-width: 340px; padding: 18px; background: #f4efe6; font: 16px/1.5 system-ui; } .photo img { display: block; width: 100%; }
}
</style>
<nav class="tabs"><a href="#a" class="on">Rooms</a><a href="#b">Food</a></nav><article class="card"><a class="cover" href="#x">House Tidewater</a><p class="long">Eleven rooms and one very long table, at which people who came for one night stay for a week, and nobody asks why.</p><input class="mail" type="email" value="asha@" required><div class="photo"><img src="photos/villa.jpg" alt="House"></div></article>`, starter: '', test: 'return sheet(".photo {\\n  animation: rise linear both;\\n  animation-timeline: view();\\n  animation-range: entry 0% entry 80%;\\n}\\n@keyframes rise {\\n  from {\\n    opacity: 0;\\n    translate: 0 60px;\\n  }\\n}");', solution: `.photo {
  animation: rise linear both;
  animation-timeline: view();
  animation-range: entry 0% entry 80%;
}
@keyframes rise {
  from {
    opacity: 0;
    translate: 0 60px;
  }
}` } },
    { exercise: { task: { en: '**Works in the dark by itself**: `.card` `light-dark(#f4efe6, #1c1916)` with letters `light-dark(#2b2118, #efe6da)`; `:root` allows both.', hi: '**Andhere mein khud chale**: `.card` `light-dark(#f4efe6, #1c1916)`, akshar `light-dark(#2b2118, #efe6da)`; `:root` dono ki izaazat de.' }, html: `<style data-cs>
@layer base {
  .card { position: relative; max-width: 340px; padding: 18px; background: #f4efe6; font: 16px/1.5 system-ui; } .photo img { display: block; width: 100%; }
}
</style>
<nav class="tabs"><a href="#a" class="on">Rooms</a><a href="#b">Food</a></nav><article class="card"><a class="cover" href="#x">House Tidewater</a><p class="long">Eleven rooms and one very long table, at which people who came for one night stay for a week, and nobody asks why.</p><input class="mail" type="email" value="asha@" required><div class="photo"><img src="photos/villa.jpg" alt="House"></div></article>`, starter: '', test: 'return sheet(":root {\\n  color-scheme: light dark;\\n}\\n.card {\\n  background: light-dark(#f4efe6, #1c1916);\\n  color: light-dark(#2b2118, #efe6da);\\n}");', solution: `:root {
  color-scheme: light dark;
}
.card {
  background: light-dark(#f4efe6, #1c1916);
  color: light-dark(#2b2118, #efe6da);
}` } },
  ],
};
