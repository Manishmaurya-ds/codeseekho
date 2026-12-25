export default {
  id: 'challenge-games',
  title: { en: 'Four CSS puzzles', hi: 'Chaar CSS paheliyan' },
  blocks: [
    { en: 'No numbers from the designer now. Read, think, test.', hi: 'Ab designer ke number nahi. Padho, socho, aazmao.' },
    { exercise: { task: { en: '**Frogs 1.** All three frogs sit side by side in the exact middle of the pond.', hi: '**Mendhak 1.** Teeno mendhak taalaab ke theek beech mein saath-saath.' }, html: `<style data-cs>
@layer base {
  .pond { height: 260px; background: #9fd8c4; border-radius: 20px; padding: 10px; } .frog { font-size: 36px; line-height: 1; }
}
</style>
<div class="pond"><b class="frog one">🐸</b><b class="frog two">🐸</b><b class="frog three">🐸</b></div>`, starter: '', test: `return ck(["loose",["js:(() => { const p = $('.pond').getBoundingClientRect(), f = $$('.frog').map((x) => x.getBoundingClientRect()); const mx = (f[0].left + f[2].right) / 2, my = (f[0].top + f[0].bottom) / 2; return Math.abs(mx - (p.left + p.right) / 2) \\u003c 3 && Math.abs(my - (p.top + p.bottom) / 2) \\u003c 3 && f[0].top === f[1].top && f[1].left >= f[0].right - 1; })()","The three together, side by side, in the middle both ways","Teeno saath, dono taraf se beech mein"]]);`, solution: `.pond {
  display: flex;
  justify-content: center;
  align-items: center;
}` } },
    { exercise: { task: { en: '**Frogs 2.** The first sits top left, the second in the middle, the third bottom right.', hi: '**Mendhak 2.** Pehla upar left, doosra beech, teesra neeche right.' }, html: `<style data-cs>
@layer base {
  .pond { height: 260px; background: #9fd8c4; border-radius: 20px; padding: 10px; } .frog { font-size: 36px; line-height: 1; }
}
</style>
<div class="pond"><b class="frog one">🐸</b><b class="frog two">🐸</b><b class="frog three">🐸</b></div>`, starter: '', test: `return ck(["loose",["js:(() => { const p = $('.pond').getBoundingClientRect(), [a, b, c] = $$('.frog').map((x) => x.getBoundingClientRect()); return a.left - p.left \\u003c 16 && a.top - p.top \\u003c 16 && p.right - c.right \\u003c 16 && p.bottom - c.bottom \\u003c 16 && Math.abs((b.left + b.right) / 2 - (p.left + p.right) / 2) \\u003c 12 && Math.abs((b.top + b.bottom) / 2 - (p.top + p.bottom) / 2) \\u003c 12; })()","Top left, middle, bottom right","Upar left, beech, neeche right"]]);`, solution: `.pond {
  display: flex;
  justify-content: space-between;
}
.two {
  align-self: center;
}
.three {
  align-self: flex-end;
}` } },
    { exercise: { task: { en: '**Frogs 3.** They sit in one row at the bottom, in the order three, two, one.', hi: '**Mendhak 3.** Neeche ek row mein, kram teen, do, ek.' }, html: `<style data-cs>
@layer base {
  .pond { height: 260px; background: #9fd8c4; border-radius: 20px; padding: 10px; } .frog { font-size: 36px; line-height: 1; }
}
</style>
<div class="pond"><b class="frog one">🐸</b><b class="frog two">🐸</b><b class="frog three">🐸</b></div>`, starter: '', test: `return ck(["loose",["js:(() => { const p = $('.pond').getBoundingClientRect(), [a, b, c] = $$('.frog').map((x) => x.getBoundingClientRect()); return c.left \\u003c b.left && b.left \\u003c a.left && [a, b, c].every((x) => p.bottom - x.bottom \\u003c 16); })()","Three, two, one from left to right, all at the bottom","Left se right teen, do, ek, sab neeche"]]);`, solution: `.pond {
  display: flex;
  flex-direction: row-reverse;
  justify-content: flex-end;
  align-items: flex-end;
}` } },
    { exercise: { task: { en: '**Frogs 4.** All three sit on top of each other on the same place, only the second is visible on top.', hi: '**Mendhak 4.** Teeno ek hi jagah ek doosre par, sabse upar doosra.' }, html: `<style data-cs>
@layer base {
  .pond { height: 260px; background: #9fd8c4; border-radius: 20px; padding: 10px; } .frog { font-size: 36px; line-height: 1; }
}
</style>
<div class="pond"><b class="frog one">🐸</b><b class="frog two">🐸</b><b class="frog three">🐸</b></div>`, starter: '', test: `return ck(["loose",["js:(() => { const [a, b, c] = $$('.frog').map((x) => x.getBoundingClientRect()); const same = (x, y) => Math.abs(x.left - y.left) \\u003c 2 && Math.abs(x.top - y.top) \\u003c 2; const e = document.elementFromPoint((a.left + a.right) / 2, (a.top + a.bottom) / 2); return same(a, b) && same(b, c) && e === $('.two'); })()","All on one place, .two on top","Sab ek jagah, .two sabse upar"]]);`, solution: `.pond {
  display: grid;
  place-items: center;
}
.frog {
  grid-area: 1 / 1;
}
.two {
  z-index: 1;
}` } },
  ],
};
