export default {
  id: 'palettes',
  title: { en: 'Build a palette that fits together', hi: 'Palette banao jo saath jache' },
  blocks: [
    { en: 'A calm rule for beginners: **60, 30, 10**. 60% of the page is a quiet ground, 30% a second colour (letters, bars), 10% an accent for what should be clicked. And check that people can read it: the contrast between letters and ground should be at least **4.5 to 1**, for large titles 3 to 1. In the developer tools the browser shows it.', hi: 'Beginner ke liye shaant niyam: **60, 30, 10**. 60% page shaant zameen, 30% doosra rang (akshar, bar), 10% accent jahan click karna hai. Aur dekho ki padha jaaye: akshar aur zameen ka contrast kam se kam **4.5 : 1**, bade title 3 : 1. Developer tools mein browser dikhata hai.' },
    { title: { en: 'Three colours, one mood', hi: 'Teen rang, ek mood' }, code: `.offer { background: #f3ecdf; color: #22333b; }
.offer h2 { color: #22333b; }
.go { background: #c8553d; color: white; }`, html: `<style data-cs>
@layer base {
  .offer { padding: 28px; font: 17px/1.5 system-ui; }
  .go { display: inline-block; padding: 12px 24px; border-radius: 99px; text-decoration: none; }
}
</style>
<section class="offer"><h2>Three nights by the sea</h2><p>Breakfast on the roof, boat to the island.</p><a class="go" href="#x">See the rooms</a></section>` },
    { how: { en: 'Sand, ink and a warm accent. The eye finds the button at once, because the accent appears only there.', hi: 'Ret, syahi aur garam accent. Aankh button turant dhoondhti hai, kyunki accent sirf wahan hai.' } },
    { exercise: { task: { en: 'Night: ground `#10151f`, letters `#dfe6f3`, title `#ffffff`, button `#ffcf5c` with `#10151f` letters.', hi: 'Raat: zameen `#10151f`, akshar `#dfe6f3`, title `#ffffff`, button `#ffcf5c`, akshar `#10151f`.' }, html: `<style data-cs>
@layer base {
  .offer { padding: 28px; font: 17px/1.5 system-ui; }
  .go { display: inline-block; padding: 12px 24px; border-radius: 99px; text-decoration: none; }
}
</style>
<section class="offer"><h2>Three nights by the sea</h2><p>Breakfast on the roof, boat to the island.</p><a class="go" href="#x">See the rooms</a></section>`, starter: '', test: 'return sheet(".offer {\\n  background: #10151f;\\n  color: #dfe6f3;\\n}\\n.offer h2 {\\n  color: #ffffff;\\n}\\n.go {\\n  background: #ffcf5c;\\n  color: #10151f;\\n}");', solution: `.offer {
  background: #10151f;
  color: #dfe6f3;
}
.offer h2 {
  color: #ffffff;
}
.go {
  background: #ffcf5c;
  color: #10151f;
}` } },
    { exercise: { task: { en: 'Forest: ground `#e4ecdf`, letters `#1f3327`, button `#2f6b46` with `white` letters.', hi: 'Jungle: zameen `#e4ecdf`, akshar `#1f3327`, button `#2f6b46`, akshar `white`.' }, html: `<style data-cs>
@layer base {
  .offer { padding: 28px; font: 17px/1.5 system-ui; }
  .go { display: inline-block; padding: 12px 24px; border-radius: 99px; text-decoration: none; }
}
</style>
<section class="offer"><h2>Three nights by the sea</h2><p>Breakfast on the roof, boat to the island.</p><a class="go" href="#x">See the rooms</a></section>`, starter: '', test: 'return sheet(".offer {\\n  background: #e4ecdf;\\n  color: #1f3327;\\n}\\n.go {\\n  background: #2f6b46;\\n  color: white;\\n}");', solution: `.offer {
  background: #e4ecdf;
  color: #1f3327;
}
.go {
  background: #2f6b46;
  color: white;
}` } },
    { exercise: { task: { en: 'One hue, three lightnesses: `--h: 285` in `.offer`; ground `oklch(0.96 0.03 var(--h))`, letters `oklch(0.3 0.1 var(--h))`, button ground `oklch(0.55 0.2 var(--h))` with `white` letters. Then you change the mood with one number.', hi: 'Ek hue, teen lightness: `.offer` mein `--h: 285`; zameen `oklch(0.96 0.03 var(--h))`, akshar `oklch(0.3 0.1 var(--h))`, button `oklch(0.55 0.2 var(--h))`, akshar `white`. Phir ek number se mood badlo.' }, html: `<style data-cs>
@layer base {
  .offer { padding: 28px; font: 17px/1.5 system-ui; }
  .go { display: inline-block; padding: 12px 24px; border-radius: 99px; text-decoration: none; }
}
</style>
<section class="offer"><h2>Three nights by the sea</h2><p>Breakfast on the roof, boat to the island.</p><a class="go" href="#x">See the rooms</a></section>`, starter: '', test: 'return sheet(".offer {\\n  --h: 285;\\n  background: oklch(0.96 0.03 var(--h));\\n  color: oklch(0.3 0.1 var(--h));\\n}\\n.go {\\n  background: oklch(0.55 0.2 var(--h));\\n  color: white;\\n}");', solution: `.offer {
  --h: 285;
  background: oklch(0.96 0.03 var(--h));
  color: oklch(0.3 0.1 var(--h));
}
.go {
  background: oklch(0.55 0.2 var(--h));
  color: white;
}` } },
    { quiz: [{ q: { en: 'Light grey letters (`#bbb`) on white look elegant. What is the problem?', hi: 'Safed par halke grey akshar (`#bbb`) sundar lagte hain. Dikkat?' }, options: [{ en: 'They load slowly', hi: 'Dheere load hote hain' }, { en: 'Many people cannot read them: the contrast is too low', hi: 'Kai log padh nahi paate: contrast kam hai' }, { en: 'Grey is not allowed', hi: 'Grey mana hai' }], answer: 1, why: { en: 'The contrast is only about 1.9 to 1. 4.5 to 1 is needed.', hi: 'Contrast sirf lagbhag 1.9 : 1. 4.5 : 1 chahiye.' } }] },
  ],
};
