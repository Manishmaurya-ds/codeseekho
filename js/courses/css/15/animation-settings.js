export default {
  id: 'animation-settings',
  title: { en: 'How often, there and back, wait', hi: 'Kitni baar, aana-jaana, rukna' },
  blocks: [
    { en: 'Eight properties belong to the player. In the short form they may stand in any order, only two times are fixed: first the length, second the waiting.', hi: 'Player ki aath property. Chhote roop mein koi bhi order, sirf do samay pakke: pehla lambai, doosra intezaar.' },
    { en: 'The stories `swing`, `glide` and `fade` are already on the page. You only write the player.', hi: 'Kahaniyan `swing`, `glide`, `fade` page par pehle se hain. Tum sirf player likho.' },
    { exercise: { task: { en: '`.bell` plays `swing` in `0.6s`, without end, there and back (`alternate`), softly (`ease-in-out`).', hi: '`.bell` `swing` `0.6s` mein, bina ant, aana-jaana (`alternate`), naram (`ease-in-out`).' }, html: `<style data-cs>
@layer base {
  @keyframes swing { from { rotate: -14deg; } to { rotate: 14deg; } }
  @keyframes glide { from { translate: 0 0; } to { translate: 120px 0; } }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .bell { font-size: 60px; width: fit-content; } .car { width: 60px; padding: 10px; background: teal; color: white; }
}
</style>
<div class="bell">🔔</div><div class="car">Car</div><p class="line">I come later.</p>`, starter: '', test: 'return sheet(".bell {\\n  animation: swing 0.6s infinite alternate ease-in-out;\\n}");', solution: `.bell {
  animation: swing 0.6s infinite alternate ease-in-out;
}` } },
    { exercise: { task: { en: '`.car` plays `glide` in `2s`, exactly 3 times.', hi: '`.car` `glide` `2s` mein, bilkul 3 baar.' }, html: `<style data-cs>
@layer base {
  @keyframes swing { from { rotate: -14deg; } to { rotate: 14deg; } }
  @keyframes glide { from { translate: 0 0; } to { translate: 120px 0; } }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .bell { font-size: 60px; width: fit-content; } .car { width: 60px; padding: 10px; background: teal; color: white; }
}
</style>
<div class="bell">🔔</div><div class="car">Car</div><p class="line">I come later.</p>`, starter: '', test: 'return sheet(".car {\\n  animation: glide 2s 3;\\n}");', solution: `.car {
  animation: glide 2s 3;
}` } },
    { exercise: { task: { en: '`.line` waits `1s`, then plays `fade` in `0.8s`; before that it is already invisible (`backwards`).', hi: '`.line` `1s` ruke, phir `fade` `0.8s`; usse pehle se gayab (`backwards`).' }, html: `<style data-cs>
@layer base {
  @keyframes swing { from { rotate: -14deg; } to { rotate: 14deg; } }
  @keyframes glide { from { translate: 0 0; } to { translate: 120px 0; } }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .bell { font-size: 60px; width: fit-content; } .car { width: 60px; padding: 10px; background: teal; color: white; }
}
</style>
<div class="bell">🔔</div><div class="car">Car</div><p class="line">I come later.</p>`, starter: '', test: 'return sheet(".line {\\n  animation: fade 0.8s 1s backwards;\\n}");', solution: `.line {
  animation: fade 0.8s 1s backwards;
}` } },
    { exercise: { task: { en: '`.car` drives once in `1.5s` and **stays** at the end (`forwards`).', hi: '`.car` ek baar `1.5s` mein chale aur ant par **ruke** (`forwards`).' }, html: `<style data-cs>
@layer base {
  @keyframes swing { from { rotate: -14deg; } to { rotate: 14deg; } }
  @keyframes glide { from { translate: 0 0; } to { translate: 120px 0; } }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .bell { font-size: 60px; width: fit-content; } .car { width: 60px; padding: 10px; background: teal; color: white; }
}
</style>
<div class="bell">🔔</div><div class="car">Car</div><p class="line">I come later.</p>`, starter: '', test: 'return sheet(".car {\\n  animation: glide 1.5s forwards;\\n}");', solution: `.car {
  animation: glide 1.5s forwards;
}` } },
    { exercise: { task: { en: '`.car` plays `glide` backwards from the start: `animation-direction: reverse`, name and `2s` as single lines.', hi: '`.car` `glide` ulta: `animation-direction: reverse`, naam aur `2s` alag lines.' }, html: `<style data-cs>
@layer base {
  @keyframes swing { from { rotate: -14deg; } to { rotate: 14deg; } }
  @keyframes glide { from { translate: 0 0; } to { translate: 120px 0; } }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .bell { font-size: 60px; width: fit-content; } .car { width: 60px; padding: 10px; background: teal; color: white; }
}
</style>
<div class="bell">🔔</div><div class="car">Car</div><p class="line">I come later.</p>`, starter: '', test: 'return sheet(".car {\\n  animation-name: glide;\\n  animation-duration: 2s;\\n  animation-direction: reverse;\\n}");', solution: `.car {
  animation-name: glide;
  animation-duration: 2s;
  animation-direction: reverse;
}` } },
    { exercise: { task: { en: 'The bell rings (`swing 0.4s infinite alternate`), but it stops while the mouse is on it: `animation-play-state: paused`.', hi: 'Ghanti baje (`swing 0.4s infinite alternate`), mouse upar ho to ruke: `animation-play-state: paused`.' }, html: `<style data-cs>
@layer base {
  @keyframes swing { from { rotate: -14deg; } to { rotate: 14deg; } }
  @keyframes glide { from { translate: 0 0; } to { translate: 120px 0; } }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .bell { font-size: 60px; width: fit-content; } .car { width: 60px; padding: 10px; background: teal; color: white; }
}
</style>
<div class="bell">🔔</div><div class="car">Car</div><p class="line">I come later.</p>`, starter: '', test: 'return sheet(".bell {\\n  animation: swing 0.4s infinite alternate;\\n}\\n.bell:hover {\\n  animation-play-state: paused;\\n}");', solution: `.bell {
  animation: swing 0.4s infinite alternate;
}
.bell:hover {
  animation-play-state: paused;
}` } },
    { exercise: { task: { en: 'Two stories at once for `.car`: `glide 2s infinite alternate` and `fade 1s`.', hi: '`.car` par do kahani: `glide 2s infinite alternate` aur `fade 1s`.' }, html: `<style data-cs>
@layer base {
  @keyframes swing { from { rotate: -14deg; } to { rotate: 14deg; } }
  @keyframes glide { from { translate: 0 0; } to { translate: 120px 0; } }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .bell { font-size: 60px; width: fit-content; } .car { width: 60px; padding: 10px; background: teal; color: white; }
}
</style>
<div class="bell">🔔</div><div class="car">Car</div><p class="line">I come later.</p>`, starter: '', test: 'return sheet(".car {\\n  animation: glide 2s infinite alternate, fade 1s;\\n}");', solution: `.car {
  animation: glide 2s infinite alternate, fade 1s;
}` } },
    { exercise: { task: { en: 'All as single lines for `.bell`: `swing`, `1s`, `ease-in-out`, wait `0.5s`, `4` times, `alternate`, filled on `both` sides.', hi: '`.bell` sab alag lines: `swing`, `1s`, `ease-in-out`, `0.5s` ruko, `4` baar, `alternate`, dono taraf bhara (`both`).' }, html: `<style data-cs>
@layer base {
  @keyframes swing { from { rotate: -14deg; } to { rotate: 14deg; } }
  @keyframes glide { from { translate: 0 0; } to { translate: 120px 0; } }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .bell { font-size: 60px; width: fit-content; } .car { width: 60px; padding: 10px; background: teal; color: white; }
}
</style>
<div class="bell">🔔</div><div class="car">Car</div><p class="line">I come later.</p>`, starter: '', test: 'return sheet(".bell {\\n  animation-name: swing;\\n  animation-duration: 1s;\\n  animation-timing-function: ease-in-out;\\n  animation-delay: 0.5s;\\n  animation-iteration-count: 4;\\n  animation-direction: alternate;\\n  animation-fill-mode: both;\\n}");', solution: `.bell {
  animation-name: swing;
  animation-duration: 1s;
  animation-timing-function: ease-in-out;
  animation-delay: 0.5s;
  animation-iteration-count: 4;
  animation-direction: alternate;
  animation-fill-mode: both;
}` } },
    { exercise: { task: { en: 'The car is turned already (`rotate: 10deg`) and swings **on top of** that: `animation: swing 1s infinite alternate` with `animation-composition: add`.', hi: 'Car pehle se ghoomi (`rotate: 10deg`), uske **upar** jhoole: `animation: swing 1s infinite alternate`, `animation-composition: add`.' }, html: `<style data-cs>
@layer base {
  @keyframes swing { from { rotate: -14deg; } to { rotate: 14deg; } }
  @keyframes glide { from { translate: 0 0; } to { translate: 120px 0; } }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .bell { font-size: 60px; width: fit-content; } .car { width: 60px; padding: 10px; background: teal; color: white; }
}
</style>
<div class="bell">🔔</div><div class="car">Car</div><p class="line">I come later.</p>`, starter: '', test: 'return sheet(".car {\\n  rotate: 10deg;\\n  animation: swing 1s infinite alternate;\\n  animation-composition: add;\\n}");', solution: `.car {
  rotate: 10deg;
  animation: swing 1s infinite alternate;
  animation-composition: add;
}` } },
    { quiz: [{ q: { en: 'An element jumps back to the start when the animation is over. What do you add?', hi: 'Animation khatam hote hi element shuru par wapas. Kya jodoge?' }, options: ['`infinite`', '`forwards`', '`alternate`'], answer: 1, why: { en: '`forwards` keeps the last picture.', hi: '`forwards` aakhri tasveer rakhta hai.' } }] },
  ],
};
