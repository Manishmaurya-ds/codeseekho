export default {
  id: 'scroll-driven',
  title: { en: 'Animations driven by scrolling', hi: 'Scroll se chalti animation' },
  blocks: [
    { en: `An animation normally runs with the clock. With \`animation-timeline\` it runs with the **scrolling**: at the top 0%, at the end 100%.

- \`scroll()\`: how far is the page scrolled? For progress bars.
- \`view()\`: how far has **this element** come into the window? For things that appear.
- \`animation-range: entry 0% cover 40%\` picks a part of the way.

Write \`animation-timeline\` **after** \`animation\`, because the short form resets it.`, hi: `Animation normally ghadi se chalti hai. \`animation-timeline\` se **scroll** se: upar 0%, ant mein 100%.

- \`scroll()\`: page kitna scroll hua? Progress bar ke liye.
- \`view()\`: **ye element** window mein kitna aaya? Aane wali cheezon ke liye.
- \`animation-range: entry 0% cover 40%\` raaste ka hissa chunta hai.

\`animation-timeline\` ko \`animation\` ke **baad** likho, kyunki chhota roop use reset karta hai.` },
    { title: { en: 'A reading bar, and pictures that come in (scroll the preview)', hi: 'Padhne ki bar, aur aati pictures (preview scroll karo)' }, code: `.bar {
  background: crimson;
  transform-origin: left;
  animation: grow linear;
  animation-timeline: scroll();
}
img {
  animation: come linear both;
  animation-timeline: view();
  animation-range: entry 0% cover 40%;
}`, html: `<style data-cs>
@layer base {
  .bar { position: fixed; left: 0; top: 0; height: 6px; width: 100%; background: #dbe3f0; } p { margin: 260px 0; } img { width: 100%; }
  @keyframes grow { from { scale: 0 1; } } @keyframes come { from { opacity: 0; scale: 0.7; } }
}
</style>
<div class="bar"></div><h1>A long story</h1><p>It begins with rain.</p><img src="photos/hills.jpg" alt="Hills"><p>It goes on with tea.</p><img src="photos/cup.jpg" alt="Cup"><p>It ends with a nap.</p>` },
    { how: { en: `1. No seconds: the scrollbar is the clock.
2. \`view()\` watches each picture: it begins when the picture enters and is finished at 40% of its way.`, hi: `1. Second nahi: scrollbar hi ghadi hai.
2. \`view()\` har picture ko dekhta hai: andar aate hi shuru, 40% raaste par khatam.` } },
    { en: 'The stories `grow` and `come` are on the page.', hi: 'Kahaniyan `grow` aur `come` page par hain.' },
    { exercise: { task: { en: 'The bar: `teal`, origin left, `animation: grow linear`, `animation-timeline: scroll()`.', hi: 'Bar: `teal`, origin left, `animation: grow linear`, `animation-timeline: scroll()`.' }, html: `<style data-cs>
@layer base {
  .bar { position: fixed; left: 0; top: 0; height: 6px; width: 100%; background: #dbe3f0; } p { margin: 260px 0; } img { width: 100%; }
  @keyframes grow { from { scale: 0 1; } } @keyframes come { from { opacity: 0; scale: 0.7; } }
}
</style>
<div class="bar"></div><h1>A long story</h1><p>It begins with rain.</p><img src="photos/hills.jpg" alt="Hills"><p>It goes on with tea.</p><img src="photos/cup.jpg" alt="Cup"><p>It ends with a nap.</p>`, starter: '', test: 'return sheet(".bar {\\n  background: teal;\\n  transform-origin: left;\\n  animation: grow linear;\\n  animation-timeline: scroll();\\n}");', solution: `.bar {
  background: teal;
  transform-origin: left;
  animation: grow linear;
  animation-timeline: scroll();
}` } },
    { exercise: { task: { en: 'The pictures: `come linear both` with `view()`, only while they come in: `animation-range: entry`.', hi: 'Pictures: `come linear both`, `view()`, sirf aate waqt: `animation-range: entry`.' }, html: `<style data-cs>
@layer base {
  .bar { position: fixed; left: 0; top: 0; height: 6px; width: 100%; background: #dbe3f0; } p { margin: 260px 0; } img { width: 100%; }
  @keyframes grow { from { scale: 0 1; } } @keyframes come { from { opacity: 0; scale: 0.7; } }
}
</style>
<div class="bar"></div><h1>A long story</h1><p>It begins with rain.</p><img src="photos/hills.jpg" alt="Hills"><p>It goes on with tea.</p><img src="photos/cup.jpg" alt="Cup"><p>It ends with a nap.</p>`, starter: '', test: 'return sheet("img {\\n  animation: come linear both;\\n  animation-timeline: view();\\n  animation-range: entry;\\n}");', solution: `img {
  animation: come linear both;
  animation-timeline: view();
  animation-range: entry;
}` } },
    { exercise: { task: { en: 'The range in two lines: `animation-range-start: entry 20%`, `animation-range-end: cover 50%`; the rest as before.', hi: 'Range do line mein: `animation-range-start: entry 20%`, `animation-range-end: cover 50%`; baaki pehle jaisa.' }, html: `<style data-cs>
@layer base {
  .bar { position: fixed; left: 0; top: 0; height: 6px; width: 100%; background: #dbe3f0; } p { margin: 260px 0; } img { width: 100%; }
  @keyframes grow { from { scale: 0 1; } } @keyframes come { from { opacity: 0; scale: 0.7; } }
}
</style>
<div class="bar"></div><h1>A long story</h1><p>It begins with rain.</p><img src="photos/hills.jpg" alt="Hills"><p>It goes on with tea.</p><img src="photos/cup.jpg" alt="Cup"><p>It ends with a nap.</p>`, starter: '', test: 'return sheet("img {\\n  animation: come linear both;\\n  animation-timeline: view();\\n  animation-range-start: entry 20%;\\n  animation-range-end: cover 50%;\\n}");', solution: `img {
  animation: come linear both;
  animation-timeline: view();
  animation-range-start: entry 20%;
  animation-range-end: cover 50%;
}` } },
    { exercise: { task: { en: 'The page itself (`html`) is a named clock: `scroll-timeline: --page block`. The bar uses it: `grow linear`, `animation-timeline: --page`.', hi: 'Page khud (`html`) naam wali ghadi: `scroll-timeline: --page block`. Bar use kare: `grow linear`, `animation-timeline: --page`.' }, html: `<style data-cs>
@layer base {
  .bar { position: fixed; left: 0; top: 0; height: 6px; width: 100%; background: #dbe3f0; } p { margin: 260px 0; } img { width: 100%; }
  @keyframes grow { from { scale: 0 1; } } @keyframes come { from { opacity: 0; scale: 0.7; } }
}
</style>
<div class="bar"></div><h1>A long story</h1><p>It begins with rain.</p><img src="photos/hills.jpg" alt="Hills"><p>It goes on with tea.</p><img src="photos/cup.jpg" alt="Cup"><p>It ends with a nap.</p>`, starter: '', test: 'return sheet("html {\\n  scroll-timeline: --page block;\\n}\\n.bar {\\n  animation: grow linear;\\n  animation-timeline: --page;\\n}");', solution: `html {
  scroll-timeline: --page block;
}
.bar {
  animation: grow linear;
  animation-timeline: --page;
}` } },
    { exercise: { task: { en: 'Named with single properties: `html` with `scroll-timeline-name: --way` and `scroll-timeline-axis: y`.', hi: 'Alag property se: `html` par `scroll-timeline-name: --way`, `scroll-timeline-axis: y`.' }, html: `<style data-cs>
@layer base {
  .bar { position: fixed; left: 0; top: 0; height: 6px; width: 100%; background: #dbe3f0; } p { margin: 260px 0; } img { width: 100%; }
  @keyframes grow { from { scale: 0 1; } } @keyframes come { from { opacity: 0; scale: 0.7; } }
}
</style>
<div class="bar"></div><h1>A long story</h1><p>It begins with rain.</p><img src="photos/hills.jpg" alt="Hills"><p>It goes on with tea.</p><img src="photos/cup.jpg" alt="Cup"><p>It ends with a nap.</p>`, starter: '', test: 'return sheet("html {\\n  scroll-timeline-name: --way;\\n  scroll-timeline-axis: y;\\n}");', solution: `html {
  scroll-timeline-name: --way;
  scroll-timeline-axis: y;
}` } },
    { exercise: { task: { en: 'Each picture as a named clock of its own: `view-timeline: --pic block`, `view-timeline-inset: 20%`, and it plays `come linear both` on `--pic`.', hi: 'Har picture apni naam wali ghadi: `view-timeline: --pic block`, `view-timeline-inset: 20%`, aur `--pic` par `come linear both`.' }, html: `<style data-cs>
@layer base {
  .bar { position: fixed; left: 0; top: 0; height: 6px; width: 100%; background: #dbe3f0; } p { margin: 260px 0; } img { width: 100%; }
  @keyframes grow { from { scale: 0 1; } } @keyframes come { from { opacity: 0; scale: 0.7; } }
}
</style>
<div class="bar"></div><h1>A long story</h1><p>It begins with rain.</p><img src="photos/hills.jpg" alt="Hills"><p>It goes on with tea.</p><img src="photos/cup.jpg" alt="Cup"><p>It ends with a nap.</p>`, starter: '', test: 'return sheet("img {\\n  view-timeline: --pic block;\\n  view-timeline-inset: 20%;\\n  animation: come linear both;\\n  animation-timeline: --pic;\\n}");', solution: `img {
  view-timeline: --pic block;
  view-timeline-inset: 20%;
  animation: come linear both;
  animation-timeline: --pic;
}` } },
    { exercise: { task: { en: 'In single names: `view-timeline-name: --img`, `view-timeline-axis: block`. So that elements outside can see the clock, `body` gets `timeline-scope: --img`.', hi: 'Alag naam: `view-timeline-name: --img`, `view-timeline-axis: block`. Bahar ke elements ghadi dekh saken: `body` par `timeline-scope: --img`.' }, html: `<style data-cs>
@layer base {
  .bar { position: fixed; left: 0; top: 0; height: 6px; width: 100%; background: #dbe3f0; } p { margin: 260px 0; } img { width: 100%; }
  @keyframes grow { from { scale: 0 1; } } @keyframes come { from { opacity: 0; scale: 0.7; } }
}
</style>
<div class="bar"></div><h1>A long story</h1><p>It begins with rain.</p><img src="photos/hills.jpg" alt="Hills"><p>It goes on with tea.</p><img src="photos/cup.jpg" alt="Cup"><p>It ends with a nap.</p>`, starter: '', test: 'return sheet("img {\\n  view-timeline-name: --img;\\n  view-timeline-axis: block;\\n}\\nbody {\\n  timeline-scope: --img;\\n}");', solution: `img {
  view-timeline-name: --img;
  view-timeline-axis: block;
}
body {
  timeline-scope: --img;
}` } },
    { quiz: [{ q: { en: 'Why does `animation-timeline` stand after `animation`?', hi: '`animation-timeline` `animation` ke baad kyun?' }, options: [{ en: 'It looks nicer', hi: 'Achha dikhta hai' }, { en: 'The short form `animation` sets the timeline back', hi: 'Chhota roop `animation` timeline ko reset karta hai' }, { en: 'It does not matter', hi: 'Fark nahi padta' }], answer: 1, why: { en: 'Every short form also sets the parts you do not mention.', hi: 'Har chhota roop un hisson ko bhi lagata hai jo likhe nahi.' } }] },
  ],
};
