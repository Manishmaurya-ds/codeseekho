export default {
  id: 'supports-questions',
  title: { en: 'Does the browser know it? @supports', hi: 'Browser jaanta hai? @supports' },
  blocks: [
    { en: 'New CSS is not in every browser. Mostly you need nothing special: unknown lines are skipped, so write the old line first, the new one after it. If whole blocks belong together, ask with `@supports (display: grid)`. For selectors: `@supports selector(:has(a))`.', hi: 'Naya CSS har browser mein nahi. Zyadatar kuch khaas nahi chahiye: anjaan line chhod di jaati hai, isliye pehle purani, phir nayi likho. Poore block saath ke hon to `@supports (display: grid)` se poochho. Selector ke liye: `@supports selector(:has(a))`.' },
    { exercise: { task: { en: 'If the browser knows `backdrop-filter: blur(1px)`, `.glass` gets the ground `rgb(255 255 255 / 30%)` and `backdrop-filter: blur(12px)`.', hi: 'Browser `backdrop-filter: blur(1px)` jaanta ho to `.glass` ki zameen `rgb(255 255 255 / 30%)`, `backdrop-filter: blur(12px)`.' }, html: `<style data-cs>
@layer base {
  .glass { padding: 20px; background: #dfe7f5; }
}
</style>
<div class="glass">Glass</div><label class="row"><input type="checkbox"> Yes</label>`, starter: '', test: 'return sheet("@supports (backdrop-filter: blur(1px)) {\\n  .glass {\\n    background: rgb(255 255 255 / 30%);\\n    backdrop-filter: blur(12px);\\n  }\\n}");', solution: `@supports (backdrop-filter: blur(1px)) {
  .glass {
    background: rgb(255 255 255 / 30%);
    backdrop-filter: blur(12px);
  }
}` } },
    { exercise: { task: { en: 'If it **does not** know `display: grid-lanes`: `.glass` with `border: 2px dashed gray`.', hi: '**Na** jaanta ho `display: grid-lanes`: `.glass` par `border: 2px dashed gray`.' }, html: `<style data-cs>
@layer base {
  .glass { padding: 20px; background: #dfe7f5; }
}
</style>
<div class="glass">Glass</div><label class="row"><input type="checkbox"> Yes</label>`, starter: '', test: 'return sheet("@supports not (display: grid-lanes) {\\n  .glass {\\n    border: 2px dashed gray;\\n  }\\n}");', solution: `@supports not (display: grid-lanes) {
  .glass {
    border: 2px dashed gray;
  }
}` } },
    { exercise: { task: { en: 'If it knows the selector `:has(a)`: a row with a ticked box is `palegreen`.', hi: 'Selector `:has(a)` jaanta ho: tick wali row `palegreen`.' }, html: `<style data-cs>
@layer base {
  .glass { padding: 20px; background: #dfe7f5; }
}
</style>
<div class="glass">Glass</div><label class="row"><input type="checkbox"> Yes</label>`, starter: '', test: 'return sheet("@supports selector(:has(a)) {\\n  .row:has(:checked) {\\n    background: palegreen;\\n  }\\n}");', solution: `@supports selector(:has(a)) {
  .row:has(:checked) {
    background: palegreen;
  }
}` } },
    { exercise: { task: { en: 'Two conditions: `(display: grid) and (gap: 1px)`: `.glass` is a grid with `10px` gap.', hi: 'Do shartein: `(display: grid) and (gap: 1px)`: `.glass` grid, `10px` gap.' }, html: `<style data-cs>
@layer base {
  .glass { padding: 20px; background: #dfe7f5; }
}
</style>
<div class="glass">Glass</div><label class="row"><input type="checkbox"> Yes</label>`, starter: '', test: 'return sheet("@supports (display: grid) and (gap: 1px) {\\n  .glass {\\n    display: grid;\\n    gap: 10px;\\n  }\\n}");', solution: `@supports (display: grid) and (gap: 1px) {
  .glass {
    display: grid;
    gap: 10px;
  }
}` } },
    { exercise: { task: { en: 'A height for phones: first `min-height: 100vh`, then the better `min-height: 100dvh` for browsers that know it. No `@supports` needed.', hi: 'Phone ki height: pehle `min-height: 100vh`, phir behtar `min-height: 100dvh` jo browser jaante hain. `@supports` nahi chahiye.' }, html: `<style data-cs>
@layer base {
  .glass { padding: 20px; background: #dfe7f5; }
}
</style>
<div class="glass">Glass</div><label class="row"><input type="checkbox"> Yes</label>`, starter: '', test: 'return sheet(".glass {\\n  min-height: 100vh;\\n  min-height: 100dvh;\\n}") && ck(["loose",["src:/100vh[\\\\s\\\\S]*100dvh/","First 100vh, then 100dvh","Pehle 100vh, phir 100dvh"]]);', solution: `.glass {
  min-height: 100vh;
  min-height: 100dvh;
}` } },
  ],
};
