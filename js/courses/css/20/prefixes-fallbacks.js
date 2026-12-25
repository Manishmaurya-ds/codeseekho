export default {
  id: 'prefixes-fallbacks',
  title: { en: 'Old browsers: prefixes and plan B', hi: 'Purane browser: prefix aur plan B' },
  blocks: [
    { en: 'Browsers skip what they do not understand. That is the whole trick: first the old way, then the new one. Prefixes (`-webkit-`, `-moz-`, `-ms-`) were tests of single browsers. A few are still needed today, mostly `-webkit-` for iPhones. A tool named **autoprefixer** writes them for you.', hi: 'Browser jo na samjhe use chhod deta hai. Yahi poora trick: pehle purana, phir naya. Prefix (`-webkit-`, `-moz-`, `-ms-`) kisi ek browser ke test the. Kuch aaj bhi chahiye, zyada `-webkit-` iPhone ke liye. **Autoprefixer** naam ka tool khud likh deta hai.' },
    { exercise: { task: { en: 'Height for all: first `100vh`, then `100dvh`.', hi: 'Height sabke liye: pehle `100vh`, phir `100dvh`.' }, html: '<section class="hero"><h1 class="t">Sea</h1><p class="long">A long text that ends after two lines on every phone, no matter how long it goes on, and it goes on for quite a while.</p><p class="copy">No marking</p><input type="search" class="find" value="Tea"></section>', starter: '', test: 'return sheet(".hero {\\n  min-height: 100vh;\\n  min-height: 100dvh;\\n}") && ck(["loose",["src:/100vh[\\\\s\\\\S]*100dvh/","First the old unit, then the new one","Pehle purani unit, phir nayi"]]);', solution: `.hero {
  min-height: 100vh;
  min-height: 100dvh;
}` } },
    { exercise: { task: { en: 'Colour for all: first `#0a7d5c`, then `oklch(0.52 0.12 165)`.', hi: 'Rang sabke liye: pehle `#0a7d5c`, phir `oklch(0.52 0.12 165)`.' }, html: '<section class="hero"><h1 class="t">Sea</h1><p class="long">A long text that ends after two lines on every phone, no matter how long it goes on, and it goes on for quite a while.</p><p class="copy">No marking</p><input type="search" class="find" value="Tea"></section>', starter: '', test: 'return sheet(".hero {\\n  background: #0a7d5c;\\n  background: oklch(0.52 0.12 165);\\n}") && ck(["loose",["src:/#0a7d5c[\\\\s\\\\S]*oklch/i","First the old colour, then oklch","Pehle purana rang, phir oklch"]]);', solution: `.hero {
  background: #0a7d5c;
  background: oklch(0.52 0.12 165);
}` } },
    { exercise: { task: { en: 'Text that is a photo, for all: `-webkit-background-clip: text`, `background-clip: text`, `color: transparent`, photo `photos/sea.jpg`.', hi: 'Text jo photo ho, sabke liye: `-webkit-background-clip: text`, `background-clip: text`, `color: transparent`, photo `photos/sea.jpg`.' }, html: '<section class="hero"><h1 class="t">Sea</h1><p class="long">A long text that ends after two lines on every phone, no matter how long it goes on, and it goes on for quite a while.</p><p class="copy">No marking</p><input type="search" class="find" value="Tea"></section>', starter: '', test: 'return sheet(".t {\\n  background-image: url(photos/sea.jpg);\\n  -webkit-background-clip: text;\\n  background-clip: text;\\n  color: transparent;\\n}");', solution: `.t {
  background-image: url(photos/sea.jpg);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}` } },
    { exercise: { task: { en: 'Two lines and then dots, works in all browsers today: `display: -webkit-box`, `-webkit-box-orient: vertical`, `-webkit-line-clamp: 2`, `overflow: hidden`.', hi: 'Do lines phir dots, aaj sab browser mein: `display: -webkit-box`, `-webkit-box-orient: vertical`, `-webkit-line-clamp: 2`, `overflow: hidden`.' }, html: '<section class="hero"><h1 class="t">Sea</h1><p class="long">A long text that ends after two lines on every phone, no matter how long it goes on, and it goes on for quite a while.</p><p class="copy">No marking</p><input type="search" class="find" value="Tea"></section>', starter: '', test: 'return sheet(".long {\\n  display: -webkit-box;\\n  -webkit-box-orient: vertical;\\n  -webkit-line-clamp: 2;\\n  overflow: hidden;\\n}");', solution: `.long {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}` } },
    { exercise: { task: { en: 'No marking, also on iPhones: `-webkit-user-select: none` and `user-select: none`.', hi: 'Select nahi, iPhone par bhi: `-webkit-user-select: none` aur `user-select: none`.' }, html: '<section class="hero"><h1 class="t">Sea</h1><p class="long">A long text that ends after two lines on every phone, no matter how long it goes on, and it goes on for quite a while.</p><p class="copy">No marking</p><input type="search" class="find" value="Tea"></section>', starter: '', test: 'return sheet(".copy {\\n  -webkit-user-select: none;\\n  user-select: none;\\n}");', solution: `.copy {
  -webkit-user-select: none;
  user-select: none;
}` } },
    { exercise: { task: { en: 'The field gets rid of its look: `-webkit-appearance: none`, `-moz-appearance: none`, `appearance: none`.', hi: 'Field apna look chhode: `-webkit-appearance: none`, `-moz-appearance: none`, `appearance: none`.' }, html: '<section class="hero"><h1 class="t">Sea</h1><p class="long">A long text that ends after two lines on every phone, no matter how long it goes on, and it goes on for quite a while.</p><p class="copy">No marking</p><input type="search" class="find" value="Tea"></section>', starter: '', test: 'return sheet(".find {\\n  -webkit-appearance: none;\\n  -moz-appearance: none;\\n  appearance: none;\\n}");', solution: `.find {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
}` } },
    { exercise: { task: { en: 'A soft edge for all: `-webkit-mask: linear-gradient(black, transparent)` and the same with `mask`.', hi: 'Naram kinara sabke liye: `-webkit-mask: linear-gradient(black, transparent)` aur wahi `mask` se.' }, html: '<section class="hero"><h1 class="t">Sea</h1><p class="long">A long text that ends after two lines on every phone, no matter how long it goes on, and it goes on for quite a while.</p><p class="copy">No marking</p><input type="search" class="find" value="Tea"></section>', starter: '', test: 'return sheet(".hero {\\n  -webkit-mask: linear-gradient(black, transparent);\\n  mask: linear-gradient(black, transparent);\\n}");', solution: `.hero {
  -webkit-mask: linear-gradient(black, transparent);
  mask: linear-gradient(black, transparent);
}` } },
    { exercise: { task: { en: 'Glass where it is possible: ground `white`, only in `@supports (backdrop-filter: blur(1px))` ground `rgb(255 255 255 / 60%)` and `backdrop-filter: blur(12px)`.', hi: 'Kaanch jahan ho sake: zameen `white`, sirf `@supports (backdrop-filter: blur(1px))` mein `rgb(255 255 255 / 60%)` aur `backdrop-filter: blur(12px)`.' }, html: '<section class="hero"><h1 class="t">Sea</h1><p class="long">A long text that ends after two lines on every phone, no matter how long it goes on, and it goes on for quite a while.</p><p class="copy">No marking</p><input type="search" class="find" value="Tea"></section>', starter: '', test: 'return sheet(".hero {\\n  background: white;\\n}\\n@supports (backdrop-filter: blur(1px)) {\\n  .hero {\\n    background: rgb(255 255 255 / 60%);\\n    backdrop-filter: blur(12px);\\n  }\\n}");', solution: `.hero {
  background: white;
}
@supports (backdrop-filter: blur(1px)) {
  .hero {
    background: rgb(255 255 255 / 60%);
    backdrop-filter: blur(12px);
  }
}` } },
    { quiz: [{ q: { en: 'What does **Baseline: widely available** mean?', hi: '**Baseline: widely available** ka matlab?' }, options: [{ en: 'All large browsers have had it for at least two and a half years', hi: 'Saare bade browser mein kam se kam dhaai saal se hai' }, { en: 'Only Chrome has it', hi: 'Sirf Chrome mein' }, { en: 'It is an old property that will be removed', hi: 'Purani property jo hatayi jaayegi' }], answer: 0, why: { en: '"Newly available" means: in all large browsers, but only for a short time.', hi: '"Newly available": sab bade browser mein, par thode samay se.' } }] },
  ],
};
