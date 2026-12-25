export default {
  id: 'kit-waiting',
  title: { en: 'Waiting well: spinner, skeleton, progress, empty', hi: 'Achha intezaar: spinner, skeleton, progress, khaali' },
  blocks: [
    { exercise: { task: { en: '**Spinner.** `44px` by `44px`, round, `conic-gradient(#3a49d8, transparent)`, a hole by a mask: `radial-gradient(farthest-side, transparent 70%, black 72%)`, animation `turn 0.9s linear infinite` to `rotate: 1turn`.', hi: '**Spinner.** `44px` × `44px`, gol, `conic-gradient(#3a49d8, transparent)`, mask se chhed: `radial-gradient(farthest-side, transparent 70%, black 72%)`, animation `turn 0.9s linear infinite`, `rotate: 1turn`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } .bones { width: 260px; }
}
</style>
<div class="spinner" role="status" aria-label="Loading"></div><div class="dots"><i></i><i></i><i></i></div><article class="bones"><div class="pic"></div><p></p><p></p></article><progress class="meter" value="60" max="100"></progress><section class="empty"><span>🫙</span><h3>No jars yet</h3><p>Your first order will stand here.</p><button>To the shop</button></section>`, starter: '', test: 'return sheet(".spinner {\\n  width: 44px;\\n  height: 44px;\\n  border-radius: 50%;\\n  background: conic-gradient(#3a49d8, transparent);\\n  mask: radial-gradient(farthest-side, transparent 70%, black 72%);\\n  animation: turn 0.9s linear infinite;\\n}\\n@keyframes turn {\\n  to {\\n    rotate: 1turn;\\n  }\\n}");', solution: `.spinner {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: conic-gradient(#3a49d8, transparent);
  mask: radial-gradient(farthest-side, transparent 70%, black 72%);
  animation: turn 0.9s linear infinite;
}
@keyframes turn {
  to {
    rotate: 1turn;
  }
}` } },
    { exercise: { task: { en: '**Three dots.** `.dots`: flex, `8px`. Each `i`: `12px` by `12px`, round, `#3a49d8`, animation `hop 0.9s ease-in-out infinite` with `50%` at `translate: 0 -10px`. The second waits `0.15s`, the third `0.3s`.', hi: '**Teen dots.** `.dots`: flex, `8px`. Har `i`: `12px` × `12px`, gol, `#3a49d8`, animation `hop 0.9s ease-in-out infinite`, `50%` par `translate: 0 -10px`. Doosra `0.15s`, teesra `0.3s` ruke.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } .bones { width: 260px; }
}
</style>
<div class="spinner" role="status" aria-label="Loading"></div><div class="dots"><i></i><i></i><i></i></div><article class="bones"><div class="pic"></div><p></p><p></p></article><progress class="meter" value="60" max="100"></progress><section class="empty"><span>🫙</span><h3>No jars yet</h3><p>Your first order will stand here.</p><button>To the shop</button></section>`, starter: '', test: 'return sheet(".dots {\\n  display: flex;\\n  gap: 8px;\\n}\\n.dots i {\\n  width: 12px;\\n  height: 12px;\\n  border-radius: 50%;\\n  background: #3a49d8;\\n  animation: hop 0.9s ease-in-out infinite;\\n}\\n.dots i:nth-child(2) {\\n  animation-delay: 0.15s;\\n}\\n.dots i:nth-child(3) {\\n  animation-delay: 0.3s;\\n}\\n@keyframes hop {\\n  50% {\\n    translate: 0 -10px;\\n  }\\n}");', solution: `.dots {
  display: flex;
  gap: 8px;
}
.dots i {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #3a49d8;
  animation: hop 0.9s ease-in-out infinite;
}
.dots i:nth-child(2) {
  animation-delay: 0.15s;
}
.dots i:nth-child(3) {
  animation-delay: 0.3s;
}
@keyframes hop {
  50% {
    translate: 0 -10px;
  }
}` } },
    { exercise: { task: { en: '**Skeleton.** `.pic` and `p` of `.bones`: corners `10px`, ground `linear-gradient(90deg, #e6e9f0 25%, #f5f6fa 50%, #e6e9f0 75%)`, `background-size: 300% 100%`, animation `shine 1.4s linear infinite`, `from` `background-position: 100% 0`, `to` `0 0`. `.pic` `140px` high, `p` `14px` high, the last `p` `60%` wide.', hi: '**Skeleton.** `.bones` ke `.pic` aur `p`: kone `10px`, zameen `linear-gradient(90deg, #e6e9f0 25%, #f5f6fa 50%, #e6e9f0 75%)`, `background-size: 300% 100%`, animation `shine 1.4s linear infinite`, `from` `background-position: 100% 0`, `to` `0 0`. `.pic` `140px` ooncha, `p` `14px`, aakhri `p` `60%` chauda.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } .bones { width: 260px; }
}
</style>
<div class="spinner" role="status" aria-label="Loading"></div><div class="dots"><i></i><i></i><i></i></div><article class="bones"><div class="pic"></div><p></p><p></p></article><progress class="meter" value="60" max="100"></progress><section class="empty"><span>🫙</span><h3>No jars yet</h3><p>Your first order will stand here.</p><button>To the shop</button></section>`, starter: '', test: 'return sheet(".bones .pic, .bones p {\\n  border-radius: 10px;\\n  background: linear-gradient(90deg, #e6e9f0 25%, #f5f6fa 50%, #e6e9f0 75%);\\n  background-size: 300% 100%;\\n  animation: shine 1.4s linear infinite;\\n}\\n.bones .pic {\\n  height: 140px;\\n}\\n.bones p {\\n  height: 14px;\\n}\\n.bones p:last-child {\\n  width: 60%;\\n}\\n@keyframes shine {\\n  from {\\n    background-position: 100% 0;\\n  }\\n  to {\\n    background-position: 0 0;\\n  }\\n}");', solution: `.bones .pic, .bones p {
  border-radius: 10px;
  background: linear-gradient(90deg, #e6e9f0 25%, #f5f6fa 50%, #e6e9f0 75%);
  background-size: 300% 100%;
  animation: shine 1.4s linear infinite;
}
.bones .pic {
  height: 140px;
}
.bones p {
  height: 14px;
}
.bones p:last-child {
  width: 60%;
}
@keyframes shine {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0 0;
  }
}` } },
    { exercise: { task: { en: '**Progress bar.** `.meter`: no browser look, `100%` wide, `12px` high, `overflow: hidden`, corners `6px`. `::-webkit-progress-bar` `#e1e5ee`, `::-webkit-progress-value` `#0f7b4f`. In their own rule for Firefox: `::-moz-progress-bar` `#0f7b4f`.', hi: '**Progress bar.** `.meter`: browser look nahi, `100%` chauda, `12px` ooncha, `overflow: hidden`, kone `6px`. `::-webkit-progress-bar` `#e1e5ee`, `::-webkit-progress-value` `#0f7b4f`. Firefox ke liye alag rule: `::-moz-progress-bar` `#0f7b4f`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } .bones { width: 260px; }
}
</style>
<div class="spinner" role="status" aria-label="Loading"></div><div class="dots"><i></i><i></i><i></i></div><article class="bones"><div class="pic"></div><p></p><p></p></article><progress class="meter" value="60" max="100"></progress><section class="empty"><span>🫙</span><h3>No jars yet</h3><p>Your first order will stand here.</p><button>To the shop</button></section>`, starter: '', test: 'return sheet(".meter {\\n  appearance: none;\\n  width: 100%;\\n  height: 12px;\\n  overflow: hidden;\\n  border-radius: 6px;\\n}\\n.meter::-webkit-progress-bar {\\n  background: #e1e5ee;\\n}\\n.meter::-webkit-progress-value {\\n  background: #0f7b4f;\\n}\\n.meter::-moz-progress-bar {\\n  background: #0f7b4f;\\n}");', solution: `.meter {
  appearance: none;
  width: 100%;
  height: 12px;
  overflow: hidden;
  border-radius: 6px;
}
.meter::-webkit-progress-bar {
  background: #e1e5ee;
}
.meter::-webkit-progress-value {
  background: #0f7b4f;
}
.meter::-moz-progress-bar {
  background: #0f7b4f;
}` } },
    { exercise: { task: { en: '**Empty state.** `.empty`: grid, everything in the middle (`justify-items`), `8px` apart, padding `40px 20px`, border `2px dashed #cfd5e3`, corners `24px`, `text-align: center`. `span`: `54px`. `h3`, `p`: no margin; `p` `#5d6b7c`.', hi: '**Khaali haalat.** `.empty`: grid, sab beech (`justify-items`), `8px` doori, padding `40px 20px`, border `2px dashed #cfd5e3`, kone `24px`, `text-align: center`. `span`: `54px`. `h3`, `p`: bina margin; `p` `#5d6b7c`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } .bones { width: 260px; }
}
</style>
<div class="spinner" role="status" aria-label="Loading"></div><div class="dots"><i></i><i></i><i></i></div><article class="bones"><div class="pic"></div><p></p><p></p></article><progress class="meter" value="60" max="100"></progress><section class="empty"><span>🫙</span><h3>No jars yet</h3><p>Your first order will stand here.</p><button>To the shop</button></section>`, starter: '', test: 'return sheet(".empty {\\n  display: grid;\\n  justify-items: center;\\n  gap: 8px;\\n  padding: 40px 20px;\\n  border: 2px dashed #cfd5e3;\\n  border-radius: 24px;\\n  text-align: center;\\n}\\n.empty span {\\n  font-size: 54px;\\n}\\n.empty h3, .empty p {\\n  margin: 0;\\n}\\n.empty p {\\n  color: #5d6b7c;\\n}");', solution: `.empty {
  display: grid;
  justify-items: center;
  gap: 8px;
  padding: 40px 20px;
  border: 2px dashed #cfd5e3;
  border-radius: 24px;
  text-align: center;
}
.empty span {
  font-size: 54px;
}
.empty h3, .empty p {
  margin: 0;
}
.empty p {
  color: #5d6b7c;
}` } },
  ],
};
