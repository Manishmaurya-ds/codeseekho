export default {
  id: 'device-abilities',
  title: { en: 'What can the device do?', hi: 'Device kya kar sakta hai?' },
  blocks: [
    { en: `Not only the width counts. You can ask about abilities and wishes:

| Question | Meaning |
|---|---|
| \`(hover: hover)\` | there is a mouse that can hover |
| \`(pointer: coarse)\` | fingers, so buttons must be big |
| \`(any-hover: hover)\`, \`(any-pointer: fine)\` | at least **one** of the devices can |
| \`(prefers-reduced-motion: reduce)\` | please no movement |
| \`(prefers-color-scheme: dark)\` | dark, please |
| \`(prefers-contrast: more)\` | stronger contrast, please |
| \`(prefers-reduced-transparency: reduce)\` | please no see-through things |
| \`(prefers-reduced-data: reduce)\` | save data |
| \`(display-mode: standalone)\` | started as an app |
| \`(update: slow)\`, \`(scripting: none)\` | e-paper; no JavaScript |
| \`(resolution >= 2dppx)\` | sharp screen |
| \`(color-gamut: p3)\`, \`(dynamic-range: high)\` | more colours, more light |
| \`(inverted-colors: inverted)\`, \`(forced-colors: active)\` | colours are replaced |`, hi: `Sirf chaudai nahi. Kaabiliyat aur ichchha bhi poochh sakte ho:

| Sawaal | Matlab |
|---|---|
| \`(hover: hover)\` | mouse hai jo hover kar sakta hai |
| \`(pointer: coarse)\` | ungliyan, yaani button bade chahiye |
| \`(any-hover: hover)\`, \`(any-pointer: fine)\` | kam se kam **ek** device kar sakta hai |
| \`(prefers-reduced-motion: reduce)\` | harkat mat karo |
| \`(prefers-color-scheme: dark)\` | gehra chahiye |
| \`(prefers-contrast: more)\` | tez contrast chahiye |
| \`(prefers-reduced-transparency: reduce)\` | paardarshi cheezein nahi |
| \`(prefers-reduced-data: reduce)\` | data bachao |
| \`(display-mode: standalone)\` | app ki tarah khula |
| \`(update: slow)\`, \`(scripting: none)\` | e-paper; JavaScript nahi |
| \`(resolution >= 2dppx)\` | tez screen |
| \`(color-gamut: p3)\`, \`(dynamic-range: high)\` | zyada rang, zyada roshni |
| \`(inverted-colors: inverted)\`, \`(forced-colors: active)\` | rang badle hue |` },
    { exercise: { task: { en: 'With fingers (`pointer: coarse`) the button is at least `48px` high.', hi: 'Ungliyon par (`pointer: coarse`) button kam se kam `48px` ooncha.' }, html: `<style data-cs>
@layer base {
  .card { display: block; width: 220px; } .hint { display: block; } .go { padding: 8px 14px; }
}
</style>
<a class="card" href="#x"><img src="photos/room.jpg" alt="Room" width="220"><span class="hint">Tap to open</span></a>
<button class="go">Book</button>`, starter: '', test: 'return sheet("@media (pointer: coarse) {\\n  .go {\\n    min-height: 48px;\\n  }\\n}");', solution: `@media (pointer: coarse) {
  .go {
    min-height: 48px;
  }
}` } },
    { exercise: { task: { en: 'Only where hovering is possible: under the mouse the card is a bit larger (`scale: 1.04`). Phones do not get stuck in it.', hi: 'Sirf jahan hover ho sakta hai: mouse par card thoda bada (`scale: 1.04`). Phone isme nahi atakta.' }, html: `<style data-cs>
@layer base {
  .card { display: block; width: 220px; } .hint { display: block; } .go { padding: 8px 14px; }
}
</style>
<a class="card" href="#x"><img src="photos/room.jpg" alt="Room" width="220"><span class="hint">Tap to open</span></a>
<button class="go">Book</button>`, starter: '', test: 'return sheet("@media (hover: hover) {\\n  .card:hover {\\n    scale: 1.04;\\n  }\\n}");', solution: `@media (hover: hover) {
  .card:hover {
    scale: 1.04;
  }
}` } },
    { exercise: { task: { en: 'Who does not want movement gets none: `*` with `animation: none !important` and `transition: none !important`.', hi: 'Jise harkat nahi chahiye use mat do: `*` par `animation: none !important` aur `transition: none !important`.' }, html: `<style data-cs>
@layer base {
  .card { display: block; width: 220px; } .hint { display: block; } .go { padding: 8px 14px; }
}
</style>
<a class="card" href="#x"><img src="photos/room.jpg" alt="Room" width="220"><span class="hint">Tap to open</span></a>
<button class="go">Book</button>`, starter: '', test: 'return sheet("@media (prefers-reduced-motion: reduce) {\\n  * {\\n    animation: none !important;\\n    transition: none !important;\\n  }\\n}");', solution: `@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}` } },
    { exercise: { task: { en: 'Saving data: no picture (`prefers-reduced-data: reduce`, `img` with `display: none`).', hi: 'Data bachao: picture nahi (`prefers-reduced-data: reduce`, `img` par `display: none`).' }, html: `<style data-cs>
@layer base {
  .card { display: block; width: 220px; } .hint { display: block; } .go { padding: 8px 14px; }
}
</style>
<a class="card" href="#x"><img src="photos/room.jpg" alt="Room" width="220"><span class="hint">Tap to open</span></a>
<button class="go">Book</button>`, starter: '', test: 'return sheet("@media (prefers-reduced-data: reduce) {\\n  img {\\n    display: none;\\n  }\\n}");', solution: `@media (prefers-reduced-data: reduce) {
  img {
    display: none;
  }
}` } },
    { exercise: { task: { en: 'Started as an app from the home screen (`display-mode: standalone`): the hint is gone.', hi: 'Home screen se app ki tarah khula (`display-mode: standalone`): hint gayab.' }, html: `<style data-cs>
@layer base {
  .card { display: block; width: 220px; } .hint { display: block; } .go { padding: 8px 14px; }
}
</style>
<a class="card" href="#x"><img src="photos/room.jpg" alt="Room" width="220"><span class="hint">Tap to open</span></a>
<button class="go">Book</button>`, starter: '', test: 'return sheet("@media (display-mode: standalone) {\\n  .hint {\\n    display: none;\\n  }\\n}");', solution: `@media (display-mode: standalone) {
  .hint {
    display: none;
  }
}` } },
    { exercise: { task: { en: 'Without JavaScript (`scripting: none`) the button is hidden, because it would do nothing.', hi: 'JavaScript ke bina (`scripting: none`) button chhupao, kyunki kuch nahi karega.' }, html: `<style data-cs>
@layer base {
  .card { display: block; width: 220px; } .hint { display: block; } .go { padding: 8px 14px; }
}
</style>
<a class="card" href="#x"><img src="photos/room.jpg" alt="Room" width="220"><span class="hint">Tap to open</span></a>
<button class="go">Book</button>`, starter: '', test: 'return sheet("@media (scripting: none) {\\n  .go {\\n    display: none;\\n  }\\n}");', solution: `@media (scripting: none) {
  .go {
    display: none;
  }
}` } },
    { exercise: { task: { en: 'Sharp screens (`min-resolution: 2dppx`) get thinner lines: `.card` with `border: 0.5px solid gray`.', hi: 'Tez screen (`min-resolution: 2dppx`) par patli line: `.card` par `border: 0.5px solid gray`.' }, html: `<style data-cs>
@layer base {
  .card { display: block; width: 220px; } .hint { display: block; } .go { padding: 8px 14px; }
}
</style>
<a class="card" href="#x"><img src="photos/room.jpg" alt="Room" width="220"><span class="hint">Tap to open</span></a>
<button class="go">Book</button>`, starter: '', test: 'return sheet("@media (min-resolution: 2dppx) {\\n  .card {\\n    border: 0.5px solid gray;\\n  }\\n}");', solution: `@media (min-resolution: 2dppx) {
  .card {
    border: 0.5px solid gray;
  }
}` } },
    { exercise: { task: { en: 'Screens with more colours (`color-gamut: p3`): the button has `color(display-p3 1 0.3 0.1)`.', hi: 'Zyada rang wali screen (`color-gamut: p3`): button `color(display-p3 1 0.3 0.1)`.' }, html: `<style data-cs>
@layer base {
  .card { display: block; width: 220px; } .hint { display: block; } .go { padding: 8px 14px; }
}
</style>
<a class="card" href="#x"><img src="photos/room.jpg" alt="Room" width="220"><span class="hint">Tap to open</span></a>
<button class="go">Book</button>`, starter: '', test: 'return sheet("@media (color-gamut: p3) {\\n  .go {\\n    background: color(display-p3 1 0.3 0.1);\\n  }\\n}");', solution: `@media (color-gamut: p3) {
  .go {
    background: color(display-p3 1 0.3 0.1);
  }
}` } },
    { exercise: { task: { en: 'Less transparency, please (`prefers-reduced-transparency: reduce`): the hint gets a solid `white` ground.', hi: 'Paardarshita kam (`prefers-reduced-transparency: reduce`): hint ki zameen thos `white`.' }, html: `<style data-cs>
@layer base {
  .card { display: block; width: 220px; } .hint { display: block; } .go { padding: 8px 14px; }
}
</style>
<a class="card" href="#x"><img src="photos/room.jpg" alt="Room" width="220"><span class="hint">Tap to open</span></a>
<button class="go">Book</button>`, starter: '', test: 'return sheet("@media (prefers-reduced-transparency: reduce) {\\n  .hint {\\n    background: white;\\n  }\\n}");', solution: `@media (prefers-reduced-transparency: reduce) {
  .hint {
    background: white;
  }
}` } },
  ],
};
