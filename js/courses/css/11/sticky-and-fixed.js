export default {
  id: 'sticky-and-fixed',
  title: { en: 'Things that stay: sticky and fixed', hi: 'Tikne wali cheezein: sticky aur fixed' },
  blocks: [
    { en: '`position: sticky; top: 0` is the best friend of table heads and bars: normal at first, but it never leaves the edge while its parent is visible. `fixed` is always at the same place of the **window**: for a help button or a bar at the foot of a phone app.', hi: '`position: sticky; top: 0` table head aur bar ka sabse achha dost: pehle normal, par jab tak parent dikhta hai kinara nahi chhodta. `fixed` hamesha **window** ki same jagah: help button ya phone app ki neeche wali bar.' },
    { exercise: { task: { en: 'Each letter (`h3`) sticks at the upper edge of the list while you scroll.', hi: 'Scroll karte waqt har akshar (`h3`) list ke upar chipka rahe.' }, html: `<style data-cs>
@layer base {
  .bar { padding: 14px; background: #1b2a49; color: white; }
  .list { height: 200px; overflow: auto; }
  .list h3 { margin: 0; padding: 6px 12px; background: #ffe08a; }
  .list p { padding: 0 12px; }
  .help { width: 52px; height: 52px; border: 0; border-radius: 50%; background: crimson; color: white; }
}
</style>
<header class="bar">Fort Books</header>
<section class="list">
  <h3>A</h3><p>Asha</p><p>Arjun</p><p>Anand</p>
  <h3>B</h3><p>Bela</p><p>Bose</p><p>Bijli</p>
  <h3>C</h3><p>Chitra</p><p>Chandan</p>
</section>
<button class="help">?</button>`, starter: '', test: 'return sheet(".list h3 {\\n  position: sticky;\\n  top: 0;\\n}");', solution: `.list h3 {
  position: sticky;
  top: 0;
}` } },
    { exercise: { task: { en: 'The bar sticks at the top of the window.', hi: 'Bar window ke upar chipki rahe.' }, html: `<style data-cs>
@layer base {
  .bar { padding: 14px; background: #1b2a49; color: white; }
  .list { height: 200px; overflow: auto; }
  .list h3 { margin: 0; padding: 6px 12px; background: #ffe08a; }
  .list p { padding: 0 12px; }
  .help { width: 52px; height: 52px; border: 0; border-radius: 50%; background: crimson; color: white; }
}
</style>
<header class="bar">Fort Books</header>
<section class="list">
  <h3>A</h3><p>Asha</p><p>Arjun</p><p>Anand</p>
  <h3>B</h3><p>Bela</p><p>Bose</p><p>Bijli</p>
  <h3>C</h3><p>Chitra</p><p>Chandan</p>
</section>
<button class="help">?</button>`, starter: '', test: 'return sheet(".bar {\\n  position: sticky;\\n  top: 0;\\n}");', solution: `.bar {
  position: sticky;
  top: 0;
}` } },
    { exercise: { task: { en: 'The help button is always 20 pixels from the right and the bottom edge of the window.', hi: 'Help button hamesha window ke right aur neeche se 20 pixel.' }, html: `<style data-cs>
@layer base {
  .bar { padding: 14px; background: #1b2a49; color: white; }
  .list { height: 200px; overflow: auto; }
  .list h3 { margin: 0; padding: 6px 12px; background: #ffe08a; }
  .list p { padding: 0 12px; }
  .help { width: 52px; height: 52px; border: 0; border-radius: 50%; background: crimson; color: white; }
}
</style>
<header class="bar">Fort Books</header>
<section class="list">
  <h3>A</h3><p>Asha</p><p>Arjun</p><p>Anand</p>
  <h3>B</h3><p>Bela</p><p>Bose</p><p>Bijli</p>
  <h3>C</h3><p>Chitra</p><p>Chandan</p>
</section>
<button class="help">?</button>`, starter: '', test: 'return sheet(".help {\\n  position: fixed;\\n  right: 20px;\\n  bottom: 20px;\\n}");', solution: `.help {
  position: fixed;
  right: 20px;
  bottom: 20px;
}` } },
    { exercise: { task: { en: 'The letters stick 10 pixels **below** the edge.', hi: 'Akshar kinare se 10 pixel **neeche** chipken.' }, html: `<style data-cs>
@layer base {
  .bar { padding: 14px; background: #1b2a49; color: white; }
  .list { height: 200px; overflow: auto; }
  .list h3 { margin: 0; padding: 6px 12px; background: #ffe08a; }
  .list p { padding: 0 12px; }
  .help { width: 52px; height: 52px; border: 0; border-radius: 50%; background: crimson; color: white; }
}
</style>
<header class="bar">Fort Books</header>
<section class="list">
  <h3>A</h3><p>Asha</p><p>Arjun</p><p>Anand</p>
  <h3>B</h3><p>Bela</p><p>Bose</p><p>Bijli</p>
  <h3>C</h3><p>Chitra</p><p>Chandan</p>
</section>
<button class="help">?</button>`, starter: '', test: 'return sheet(".list h3 {\\n  position: sticky;\\n  top: 10px;\\n}");', solution: `.list h3 {
  position: sticky;
  top: 10px;
}` } },
    { exercise: { task: { en: 'A bar at the foot of the phone: `.bar` fixed, over the whole width (`inset: auto 0 0 0`).', hi: 'Phone ke neeche bar: `.bar` fixed, poori chaudai (`inset: auto 0 0 0`).' }, html: `<style data-cs>
@layer base {
  .bar { padding: 14px; background: #1b2a49; color: white; }
  .list { height: 200px; overflow: auto; }
  .list h3 { margin: 0; padding: 6px 12px; background: #ffe08a; }
  .list p { padding: 0 12px; }
  .help { width: 52px; height: 52px; border: 0; border-radius: 50%; background: crimson; color: white; }
}
</style>
<header class="bar">Fort Books</header>
<section class="list">
  <h3>A</h3><p>Asha</p><p>Arjun</p><p>Anand</p>
  <h3>B</h3><p>Bela</p><p>Bose</p><p>Bijli</p>
  <h3>C</h3><p>Chitra</p><p>Chandan</p>
</section>
<button class="help">?</button>`, starter: '', test: 'return sheet(".bar {\\n  position: fixed;\\n  inset: auto 0 0 0;\\n}");', solution: `.bar {
  position: fixed;
  inset: auto 0 0 0;
}` } },
    { warn: { en: '`sticky` does not work? Three usual reasons: `top` is missing; a parent has `overflow: hidden`; the parent is not higher than the sticky box itself.', hi: '`sticky` nahi chalta? Teen aam wajah: `top` nahi hai; kisi parent par `overflow: hidden`; parent sticky box se ooncha nahi.' } },
  ],
};
