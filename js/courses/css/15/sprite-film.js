export default {
  id: 'sprite-film',
  title: { en: 'A film from one picture: steps', hi: 'Ek picture se film: steps' },
  blocks: [
    { en: 'A **sprite** is one long picture with many small ones side by side. If you show only one window of it and jump from picture to picture, you get a film. `steps(24)` makes 24 jumps without anything between.', hi: '**Sprite** ek lambi picture jisme kai chhoti saath-saath. Ek khidki dikhao aur picture se picture kudo to film. `steps(24)` yaani 24 jhatke, beech mein kuch nahi.' },
    { title: { en: '24 pictures of headphones, seen through one window', hi: 'Headphones ki 24 pictures, ek khidki se' }, code: `.turn {
  width: 280px;
  aspect-ratio: 4 / 3;
  background: url("photos/spin.jpg") 0 0 / 2400% 100%;
  animation: spin 3s steps(24) infinite;
}
@keyframes spin { to { background-position-x: -6720px; } }`, html: '<div class="turn" role="img" aria-label="Headphones turning"></div>' },
    { how: { en: 'The picture is 24 times as wide as the window: 24 × 280 = 6720 pixels. In 24 jumps it moves once completely to the left.', hi: 'Picture khidki se 24 guna chaudi: 24 × 280 = 6720 pixel. 24 jhatkon mein ek baar poori left.' } },
    { exercise: { task: { en: 'The same film twice as fast (`1.5s`) and backwards (`reverse`), window `200px` wide, shape `4 / 3`, so `-4800px`.', hi: 'Wahi film dugni tez (`1.5s`), ulti (`reverse`), khidki `200px`, shape `4 / 3`, yaani `-4800px`.' }, html: '<div class="turn" role="img" aria-label="Headphones turning"></div>', starter: '', test: 'return sheet(".turn {\\n  width: 200px;\\n  aspect-ratio: 4 / 3;\\n  background: url(\\"photos/spin.jpg\\") 0 0 / 2400% 100%;\\n  animation: spin 1.5s steps(24) infinite reverse;\\n}\\n@keyframes spin {\\n  to { background-position-x: -4800px; }\\n}");', solution: `.turn {
  width: 200px;
  aspect-ratio: 4 / 3;
  background: url("photos/spin.jpg") 0 0 / 2400% 100%;
  animation: spin 1.5s steps(24) infinite reverse;
}
@keyframes spin {
  to { background-position-x: -4800px; }
}` } },
    { exercise: { task: { en: 'It turns only while the mouse is on it: `paused` normally, `running` on hover; window `280px`, `3s`.', hi: 'Sirf mouse upar ho to ghoome: normally `paused`, hover par `running`; khidki `280px`, `3s`.' }, html: '<div class="turn" role="img" aria-label="Headphones turning"></div>', starter: '', test: 'return sheet(".turn {\\n  width: 280px;\\n  aspect-ratio: 4 / 3;\\n  background: url(\\"photos/spin.jpg\\") 0 0 / 2400% 100%;\\n  animation: spin 3s steps(24) infinite paused;\\n}\\n.turn:hover {\\n  animation-play-state: running;\\n}\\n@keyframes spin {\\n  to { background-position-x: -6720px; }\\n}");', solution: `.turn {
  width: 280px;
  aspect-ratio: 4 / 3;
  background: url("photos/spin.jpg") 0 0 / 2400% 100%;
  animation: spin 3s steps(24) infinite paused;
}
.turn:hover {
  animation-play-state: running;
}
@keyframes spin {
  to { background-position-x: -6720px; }
}` } },
  ],
};
