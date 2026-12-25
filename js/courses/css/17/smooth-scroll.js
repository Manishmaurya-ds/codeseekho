export default {
  id: 'smooth-scroll',
  title: { en: 'Soft jumps to a place', hi: 'Jagah par naram jump' },
  blocks: [
    { en: 'A click on `<a href="#prices">` jumps. With `scroll-behavior: smooth` for the page it glides. If there is a sticky bar on top, it covers the target: `scroll-margin-top` at the target or `scroll-padding-top` at the page keeps a distance.', hi: '`<a href="#prices">` par click jump karta hai. Page par `scroll-behavior: smooth` se phisalta hai. Upar sticky bar ho to target dhak jaata hai: target par `scroll-margin-top` ya page par `scroll-padding-top` doori rakhta hai.' },
    { exercise: { task: { en: 'The whole page glides: `scroll-behavior: smooth` for `html`.', hi: 'Poora page phisle: `html` par `scroll-behavior: smooth`.' }, html: `<style data-cs>
@layer base {
  .bar { position: sticky; top: 0; padding: 14px; background: #1b2a49; } .bar a { color: white; } section { height: 320px; background: #eef4ff; margin: 8px 0; }
}
</style>
<nav class="bar"><a href="#tea">Tea</a> <a href="#rain">Rain</a> <a href="#end">End</a></nav>
<section id="tea"><h2>Tea</h2></section><section id="rain"><h2>Rain</h2></section><section id="end"><h2>End</h2></section>`, starter: '', test: 'return sheet("html {\\n  scroll-behavior: smooth;\\n}");', solution: `html {
  scroll-behavior: smooth;
}` } },
    { exercise: { task: { en: 'Every section stops 60 pixels below the edge: `scroll-margin-top: 60px`.', hi: 'Har section kinare se 60 pixel neeche ruke: `scroll-margin-top: 60px`.' }, html: `<style data-cs>
@layer base {
  .bar { position: sticky; top: 0; padding: 14px; background: #1b2a49; } .bar a { color: white; } section { height: 320px; background: #eef4ff; margin: 8px 0; }
}
</style>
<nav class="bar"><a href="#tea">Tea</a> <a href="#rain">Rain</a> <a href="#end">End</a></nav>
<section id="tea"><h2>Tea</h2></section><section id="rain"><h2>Rain</h2></section><section id="end"><h2>End</h2></section>`, starter: '', test: 'return sheet("section {\\n  scroll-margin-top: 60px;\\n}");', solution: `section {
  scroll-margin-top: 60px;
}` } },
    { exercise: { task: { en: 'The same, written once for the page: `html` with `scroll-padding-top: 60px`.', hi: 'Wahi, page par ek baar: `html` par `scroll-padding-top: 60px`.' }, html: `<style data-cs>
@layer base {
  .bar { position: sticky; top: 0; padding: 14px; background: #1b2a49; } .bar a { color: white; } section { height: 320px; background: #eef4ff; margin: 8px 0; }
}
</style>
<nav class="bar"><a href="#tea">Tea</a> <a href="#rain">Rain</a> <a href="#end">End</a></nav>
<section id="tea"><h2>Tea</h2></section><section id="rain"><h2>Rain</h2></section><section id="end"><h2>End</h2></section>`, starter: '', test: 'return sheet("html {\\n  scroll-padding-top: 60px;\\n}");', solution: `html {
  scroll-padding-top: 60px;
}` } },
    { exercise: { task: { en: 'Gliding only for people who like movement: put `scroll-behavior: smooth` into `@media (prefers-reduced-motion: no-preference)`.', hi: 'Phisalna sirf unke liye jinhe harkat pasand: `scroll-behavior: smooth` ko `@media (prefers-reduced-motion: no-preference)` mein.' }, html: `<style data-cs>
@layer base {
  .bar { position: sticky; top: 0; padding: 14px; background: #1b2a49; } .bar a { color: white; } section { height: 320px; background: #eef4ff; margin: 8px 0; }
}
</style>
<nav class="bar"><a href="#tea">Tea</a> <a href="#rain">Rain</a> <a href="#end">End</a></nav>
<section id="tea"><h2>Tea</h2></section><section id="rain"><h2>Rain</h2></section><section id="end"><h2>End</h2></section>`, starter: '', test: 'return sheet("@media (prefers-reduced-motion: no-preference) {\\n  html {\\n    scroll-behavior: smooth;\\n  }\\n}");', solution: `@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}` } },
    { exercise: { task: { en: 'When pictures load late, the page should not jump under the reader. That is on by itself; for a chat that you control yourself switch it off: `section` with `overflow-anchor: none`.', hi: 'Pictures der se aayen to page na uchhle. Ye khud chalu hai; jis chat ko khud sambhalte ho wahan band: `section` par `overflow-anchor: none`.' }, html: `<style data-cs>
@layer base {
  .bar { position: sticky; top: 0; padding: 14px; background: #1b2a49; } .bar a { color: white; } section { height: 320px; background: #eef4ff; margin: 8px 0; }
}
</style>
<nav class="bar"><a href="#tea">Tea</a> <a href="#rain">Rain</a> <a href="#end">End</a></nav>
<section id="tea"><h2>Tea</h2></section><section id="rain"><h2>Rain</h2></section><section id="end"><h2>End</h2></section>`, starter: '', test: 'return sheet("section {\\n  overflow-anchor: none;\\n}");', solution: `section {
  overflow-anchor: none;
}` } },
  ],
};
