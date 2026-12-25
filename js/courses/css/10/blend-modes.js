export default {
  id: 'blend-modes',
  title: { en: 'Mix with what is behind: blend modes', hi: 'Peeche wale se milao: blend modes' },
  blocks: [
    { en: '`mix-blend-mode` mixes the colours of an element with everything below it, like in a photo program. The useful ones: `multiply` (white disappears), `screen` (black disappears), `overlay` (stronger), `difference` (always readable), `luminosity`, `color`. `isolation: isolate` on the parent stops the mixing there.', hi: '`mix-blend-mode` element ke rang neeche ki har cheez se milata hai, photo program jaisa. Kaam ke: `multiply` (safed gayab), `screen` (kaala gayab), `overlay` (tez), `difference` (hamesha padhne layak), `luminosity`, `color`. Parent par `isolation: isolate` milna wahin rokta hai.' },
    { exercise: { task: { en: 'The title reads on light and dark parts: `mix-blend-mode: difference`.', hi: 'Title halke aur gehre dono hisson par padha jaaye: `mix-blend-mode: difference`.' }, html: `<style data-cs>
@layer base {
  .scene { position: relative; width: 300px; background: orange; }
  .scene img { display: block; }
  .scene h2 { position: absolute; inset: 0; margin: 0; display: grid; place-items: center; font: 900 80px system-ui; color: white; }
}
</style>
<div class="scene"><img src="photos/hills.jpg" alt="Hills" width="300"><h2>SLOW</h2></div>`, starter: '', test: 'return sheet(".scene h2 {\\n  mix-blend-mode: difference;\\n}");', solution: `.scene h2 {
  mix-blend-mode: difference;
}` } },
    { exercise: { task: { en: 'The photo takes the orange of its box: `mix-blend-mode: multiply` for the `img`.', hi: 'Photo apne box ka orange le: `img` par `mix-blend-mode: multiply`.' }, html: `<style data-cs>
@layer base {
  .scene { position: relative; width: 300px; background: orange; }
  .scene img { display: block; }
  .scene h2 { position: absolute; inset: 0; margin: 0; display: grid; place-items: center; font: 900 80px system-ui; color: white; }
}
</style>
<div class="scene"><img src="photos/hills.jpg" alt="Hills" width="300"><h2>SLOW</h2></div>`, starter: '', test: 'return sheet(".scene img {\\n  mix-blend-mode: multiply;\\n}");', solution: `.scene img {
  mix-blend-mode: multiply;
}` } },
    { exercise: { task: { en: 'Only the light of the photo, all colour from the box: `luminosity`.', hi: 'Photo ki sirf roshni, rang box ka: `luminosity`.' }, html: `<style data-cs>
@layer base {
  .scene { position: relative; width: 300px; background: orange; }
  .scene img { display: block; }
  .scene h2 { position: absolute; inset: 0; margin: 0; display: grid; place-items: center; font: 900 80px system-ui; color: white; }
}
</style>
<div class="scene"><img src="photos/hills.jpg" alt="Hills" width="300"><h2>SLOW</h2></div>`, starter: '', test: 'return sheet(".scene img {\\n  mix-blend-mode: luminosity;\\n}");', solution: `.scene img {
  mix-blend-mode: luminosity;
}` } },
    { exercise: { task: { en: '`overlay` for the title.', hi: 'Title par `overlay`.' }, html: `<style data-cs>
@layer base {
  .scene { position: relative; width: 300px; background: orange; }
  .scene img { display: block; }
  .scene h2 { position: absolute; inset: 0; margin: 0; display: grid; place-items: center; font: 900 80px system-ui; color: white; }
}
</style>
<div class="scene"><img src="photos/hills.jpg" alt="Hills" width="300"><h2>SLOW</h2></div>`, starter: '', test: 'return sheet(".scene h2 {\\n  mix-blend-mode: overlay;\\n}");', solution: `.scene h2 {
  mix-blend-mode: overlay;
}` } },
    { exercise: { task: { en: '`screen` for the photo, and the box keeps the mixing to itself: `isolation: isolate`.', hi: 'Photo par `screen`, aur box milna apne tak rakhe: `isolation: isolate`.' }, html: `<style data-cs>
@layer base {
  .scene { position: relative; width: 300px; background: orange; }
  .scene img { display: block; }
  .scene h2 { position: absolute; inset: 0; margin: 0; display: grid; place-items: center; font: 900 80px system-ui; color: white; }
}
</style>
<div class="scene"><img src="photos/hills.jpg" alt="Hills" width="300"><h2>SLOW</h2></div>`, starter: '', test: 'return sheet(".scene img {\\n  mix-blend-mode: screen;\\n}\\n.scene {\\n  isolation: isolate;\\n}");', solution: `.scene img {
  mix-blend-mode: screen;
}
.scene {
  isolation: isolate;
}` } },
    { quiz: [{ q: { en: 'A logo is black on a white ground, and the page is yellow. Which mode makes the white disappear?', hi: 'Logo safed zameen par kaala, page peela. Kaunsa mode safed gayab karega?' }, options: ['`multiply`', '`screen`', '`normal`'], answer: 0, why: { en: 'White times a colour is the colour, black stays black.', hi: 'Safed guna rang yaani rang, kaala kaala rehta hai.' } }] },
  ],
};
