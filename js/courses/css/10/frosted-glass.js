export default {
  id: 'frosted-glass',
  title: { en: 'Frosted glass: backdrop-filter', hi: 'Dhundhla kaanch: backdrop-filter' },
  blocks: [
    { en: '`backdrop-filter` works on what is **behind** the element. With a little blur and a half see-through ground you get frosted glass. The ground must be see-through, otherwise nothing can be seen.', hi: '`backdrop-filter` element ke **peeche** ki cheez par kaam karta hai. Thoda blur aur aadhi paardarshi zameen se dhundhla kaanch. Zameen paardarshi honi chahiye, warna kuch nahi dikhega.' },
    { title: { en: 'The recipe', hi: 'Recipe' }, code: `.glass {
  background: rgb(255 255 255 / 18%);
  backdrop-filter: blur(14px) saturate(1.4);
  border: 1px solid rgb(255 255 255 / 45%);
}`, html: `<style data-cs>
@layer base {
  .stage { padding: 40px 30px; background: url(photos/shapes.jpg) center / cover; }
  .glass { padding: 20px 24px; border-radius: 22px; color: white; }
  .glass > * { margin: 6px 0; }
}
</style>
<div class="stage"><div class="glass"><h3>Tonight</h3><p>Live music on the roof.</p></div></div>` },
    { how: { en: `1. A white ground, only 18% solid.
2. Everything behind is blurred by 14 pixels, and its colours get a bit stronger.
3. A thin light edge, like the edge of real glass.`, hi: `1. Safed zameen, sirf 18% thos.
2. Peeche ka sab 14 pixel dhundhla, rang thode tez.
3. Patla halka kinara, asli kaanch jaisa.` } },
    { exercise: { task: { en: 'Dark glass: ground `rgb(10 15 35 / 45%)`, blur `20px`.', hi: 'Gehra kaanch: zameen `rgb(10 15 35 / 45%)`, blur `20px`.' }, html: `<style data-cs>
@layer base {
  .stage { padding: 40px 30px; background: url(photos/shapes.jpg) center / cover; }
  .glass { padding: 20px 24px; border-radius: 22px; color: white; }
  .glass > * { margin: 6px 0; }
}
</style>
<div class="stage"><div class="glass"><h3>Tonight</h3><p>Live music on the roof.</p></div></div>`, starter: '', test: 'return sheet(".glass {\\n  background: rgb(10 15 35 / 45%);\\n  backdrop-filter: blur(20px);\\n}");', solution: `.glass {
  background: rgb(10 15 35 / 45%);
  backdrop-filter: blur(20px);
}` } },
    { exercise: { task: { en: 'A window that turns the world grey: `backdrop-filter: grayscale(1)`, border `3px solid white`.', hi: 'Khidki jo duniya ko grey karti hai: `backdrop-filter: grayscale(1)`, border `3px solid white`.' }, html: `<style data-cs>
@layer base {
  .stage { padding: 40px 30px; background: url(photos/shapes.jpg) center / cover; }
  .glass { padding: 20px 24px; border-radius: 22px; color: white; }
  .glass > * { margin: 6px 0; }
}
</style>
<div class="stage"><div class="glass"><h3>Tonight</h3><p>Live music on the roof.</p></div></div>`, starter: '', test: 'return sheet(".glass {\\n  backdrop-filter: grayscale(1);\\n  border: 3px solid white;\\n}");', solution: `.glass {
  backdrop-filter: grayscale(1);
  border: 3px solid white;
}` } },
    { exercise: { task: { en: 'An inverted window: `backdrop-filter: invert(1)`.', hi: 'Ulte rang ki khidki: `backdrop-filter: invert(1)`.' }, html: `<style data-cs>
@layer base {
  .stage { padding: 40px 30px; background: url(photos/shapes.jpg) center / cover; }
  .glass { padding: 20px 24px; border-radius: 22px; color: white; }
  .glass > * { margin: 6px 0; }
}
</style>
<div class="stage"><div class="glass"><h3>Tonight</h3><p>Live music on the roof.</p></div></div>`, starter: '', test: 'return sheet(".glass {\\n  backdrop-filter: invert(1);\\n}");', solution: `.glass {
  backdrop-filter: invert(1);
}` } },
  ],
};
