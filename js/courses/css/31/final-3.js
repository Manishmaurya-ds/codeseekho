export default {
  id: 'final-3',
  title: { en: 'Test 3: the professional', hi: 'Test 3: professional' },
  blocks: [
    { en: 'The last test: repair, plan, explain. Who passes it can work in a team.', hi: 'Aakhri test: theek karo, plan banao, samjhao. Jo paas kare wo team mein kaam kar sakta hai.' },
    { quiz: [{ q: { en: 'In which order do these win (last one wins): `@layer a, b;`, a rule in `a` with an id, a rule in `b` with a class, a rule without a layer with a tag?', hi: 'Ye kis kram mein jeet-te hain (aakhri jeet-ta hai): `@layer a, b;`, `a` mein id wala, `b` mein class wala, bina layer ka tag wala?' }, options: [{ en: 'class, tag, id', hi: 'class, tag, id' }, { en: 'id in `a`, class in `b`, tag without a layer', hi: '`a` ki id, `b` ki class, bina layer ka tag' }, { en: 'tag, class, id', hi: 'tag, class, id' }], answer: 1, why: { en: 'Layers count before weight, and no layer is stronger than all layers.', hi: 'Layer wazan se pehle, aur bina layer sabse taakatwar.' } }, { q: { en: 'A colleague writes `.card { margin-bottom: 24px; }` into the component. What do you say?', hi: 'Saathi component mein `.card { margin-bottom: 24px; }` likhta hai. Kya kahoge?' }, options: [{ en: 'Perfect', hi: 'Badhiya' }, { en: 'Let the parent decide with `gap`: the last card and other places do not want this margin', hi: 'Parent `gap` se tay kare: aakhri card aur doosri jagah ye margin nahi chahti' }, { en: 'Better `padding-bottom`', hi: 'Behtar `padding-bottom`' }], answer: 1, why: { en: 'Components without outer margins can live everywhere.', hi: 'Bina bahar ke margin wale components kahin bhi reh sakte hain.' } }, { q: { en: 'The page jumps when the photos arrive. The best repair?', hi: 'Photos aane par page uchhalta hai. Sabse achha upaay?' }, options: [{ en: 'Load the photos first', hi: 'Pehle photos load karo' }, { en: '`width` and `height` in the HTML, or `aspect-ratio` in the CSS: the place is reserved', hi: 'HTML mein `width` aur `height`, ya CSS mein `aspect-ratio`: jagah pehle se' }, { en: '`display: none` until they are there', hi: 'Aane tak `display: none`' }], answer: 1, why: { en: 'This is called layout shift.', hi: 'Ise layout shift kehte hain.' } }, { q: { en: 'Which line tells old browsers and new ones the right thing?', hi: 'Kaunsi line purane aur naye browser dono ko sahi batati hai?' }, options: ['`height: 100dvh; height: 100vh;`', '`height: 100vh; height: 100dvh;`'], answer: 1, why: { en: 'Old ones skip the second line, new ones take the last one that they know.', hi: 'Purane doosri line chhod dete hain, naye aakhri samajh aane wali lete hain.' } }] },
    { exercise: { task: { en: '**Tokens.** `.app`: `--ground: #f7f3ea`, `--ink: #2a1d10`, `--main: #a8501f`, ground and letters from them. With `data-theme="dark"`: `#17120c`, `#f3ead9`, `#f0a35e`.', hi: '**Tokens.** `.app`: `--ground: #f7f3ea`, `--ink: #2a1d10`, `--main: #a8501f`, zameen aur akshar unse. `data-theme="dark"` par: `#17120c`, `#f3ead9`, `#f0a35e`.' }, html: `<style data-cs>
@layer base {
  .app { padding: 20px; font: 16px/1.5 system-ui; }
}
</style>
<div class="app" data-theme="dark"><h1>Harbour</h1><button class="btn">Book</button><button class="btn btn--quiet">Later</button><section class="slot"><article class="ticket"><b>Seat 14</b><p>By the window</p></article></section></div>`, starter: '', test: `return ck(["loose",["js:(() => { const a = $('.app'), c = () => [getComputedStyle(a).backgroundColor, getComputedStyle(a).color, getComputedStyle(a).getPropertyValue('--main').trim().toLowerCase()].join(); const d = c(); a.removeAttribute('data-theme'); const l = c(); a.dataset.theme = 'dark'; return d === 'rgb(23, 18, 12),rgb(243, 234, 217),#f0a35e' && l === 'rgb(247, 243, 234),rgb(42, 29, 16),#a8501f'; })()","Light: #f7f3ea, #2a1d10, #a8501f. Dark: #17120c, #f3ead9, #f0a35e","Halka: #f7f3ea, #2a1d10, #a8501f. Gehra: #17120c, #f3ead9, #f0a35e"]]);`, solution: `.app {
  --ground: #f7f3ea;
  --ink: #2a1d10;
  --main: #a8501f;
  background: var(--ground);
  color: var(--ink);
}
.app[data-theme="dark"] {
  --ground: #17120c;
  --ink: #f3ead9;
  --main: #f0a35e;
}` } },
    { exercise: { task: { en: '**Component.** `.btn`: padding `12px 20px`, border `2px solid transparent`, corners `10px`, ground `teal`, `white`, font `inherit`. `.btn--quiet`: see-through, letters and border `teal`. Every selector is one class.', hi: '**Component.** `.btn`: padding `12px 20px`, border `2px solid transparent`, kone `10px`, zameen `teal`, `white`, font `inherit`. `.btn--quiet`: paardarshi, akshar aur border `teal`. Har selector ek class.' }, html: `<style data-cs>
@layer base {
  .app { padding: 20px; font: 16px/1.5 system-ui; }
}
</style>
<div class="app" data-theme="dark"><h1>Harbour</h1><button class="btn">Book</button><button class="btn btn--quiet">Later</button><section class="slot"><article class="ticket"><b>Seat 14</b><p>By the window</p></article></section></div>`, starter: '', test: 'return sheet(".btn {\\n  padding: 12px 20px;\\n  border: 2px solid transparent;\\n  border-radius: 10px;\\n  background: teal;\\n  color: white;\\n  font: inherit;\\n}\\n.btn--quiet {\\n  background: transparent;\\n  color: teal;\\n  border-color: teal;\\n}") && ck(["loose",["!src:/\\\\.btn\\\\.btn|button|\\\\.app/","One class for each selector","Har selector ek class"]]);', solution: `.btn {
  padding: 12px 20px;
  border: 2px solid transparent;
  border-radius: 10px;
  background: teal;
  color: white;
  font: inherit;
}
.btn--quiet {
  background: transparent;
  color: teal;
  border-color: teal;
}` } },
    { exercise: { task: { en: '**Container.** `.slot` is a container; from `300px` width of the slot on `.ticket` stands in one row (`flex`, `space-between`).', hi: '**Container.** `.slot` container hai; slot ki `300px` chaudai se `.ticket` ek row mein (`flex`, `space-between`).' }, html: `<style data-cs>
@layer base {
  .app { padding: 20px; font: 16px/1.5 system-ui; }
}
</style>
<div class="app" data-theme="dark"><h1>Harbour</h1><button class="btn">Book</button><button class="btn btn--quiet">Later</button><section class="slot"><article class="ticket"><b>Seat 14</b><p>By the window</p></article></section></div>`, starter: '', test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n@container (min-width: 300px) {\\n  .ticket {\\n    display: flex;\\n    justify-content: space-between;\\n  }\\n}");', solution: `.slot {
  container-type: inline-size;
}
@container (min-width: 300px) {
  .ticket {
    display: flex;
    justify-content: space-between;
  }
}` } },
    { exercise: { task: { en: '**Refactor.** Repair this without `!important` and with less weight: all three rules, one class each (`h1` for the title). The page stays the same: title `28px`, buttons with corners `10px`, ticket with ground `#eee3cf`.', hi: '**Refactor.** Bina `!important`, kam wazan se: teeno rules, ek-ek class (title ke liye `h1`). Page wahi: title `28px`, button kone `10px`, ticket zameen `#eee3cf`.' }, html: `<style data-cs>
@layer base {
  .app { padding: 20px; font: 16px/1.5 system-ui; }
}
</style>
<div class="app" data-theme="dark"><h1>Harbour</h1><button class="btn">Book</button><button class="btn btn--quiet">Later</button><section class="slot"><article class="ticket"><b>Seat 14</b><p>By the window</p></article></section></div>`, starter: `div.app h1 {
  font-size: 28px !important;
}
div.app button.btn.btn {
  border-radius: 10px !important;
}
body div.app section.slot article.ticket {
  background: #eee3cf !important;
}`, test: 'return sheet("h1 {\\n  font-size: 28px;\\n}\\n.btn {\\n  border-radius: 10px;\\n}\\n.ticket {\\n  background: #eee3cf;\\n}") && ck(["loose",["!src:/important|div|body|section|article/","Short selectors, no !important","Chhote selector, !important nahi"]]);', solution: `h1 {
  font-size: 28px;
}
.btn {
  border-radius: 10px;
}
.ticket {
  background: #eee3cf;
}` } },
    { exercise: { task: { en: '**Paper.** `@page` A5, margin `15mm`; printed: no buttons, `.app` `white` with `black` letters, `.ticket` with `0.5mm dashed black`, never cut.', hi: '**Kaagaz.** `@page` A5, margin `15mm`; print mein: button nahi, `.app` `white`, akshar `black`, `.ticket` `0.5mm dashed black`, kabhi na kate.' }, html: `<style data-cs>
@layer base {
  .app { padding: 20px; font: 16px/1.5 system-ui; }
}
</style>
<div class="app" data-theme="dark"><h1>Harbour</h1><button class="btn">Book</button><button class="btn btn--quiet">Later</button><section class="slot"><article class="ticket"><b>Seat 14</b><p>By the window</p></article></section></div>`, starter: '', test: 'return sheet("@page {\\n  size: A5;\\n  margin: 15mm;\\n}\\n@media print {\\n  .btn {\\n    display: none;\\n  }\\n  .app {\\n    background: white;\\n    color: black;\\n  }\\n  .ticket {\\n    border: 0.5mm dashed black;\\n    break-inside: avoid;\\n  }\\n}");', solution: `@page {
  size: A5;
  margin: 15mm;
}
@media print {
  .btn {
    display: none;
  }
  .app {
    background: white;
    color: black;
  }
  .ticket {
    border: 0.5mm dashed black;
    break-inside: avoid;
  }
}` } },
    { exercise: { task: { en: '**Layers.** Order `reset, parts, tools`. In `reset`: `* { margin: 0; }`. In `parts`: `.btn { margin: 8px; }`. In `tools`: the short class `.btn--quiet { margin: 0; }` wins without tricks.', hi: '**Layers.** Kram `reset, parts, tools`. `reset` mein: `* { margin: 0; }`. `parts` mein: `.btn { margin: 8px; }`. `tools` mein: chhoti class `.btn--quiet { margin: 0; }` bina trick jeete.' }, html: `<style data-cs>
@layer base {
  .app { padding: 20px; font: 16px/1.5 system-ui; }
}
</style>
<div class="app" data-theme="dark"><h1>Harbour</h1><button class="btn">Book</button><button class="btn btn--quiet">Later</button><section class="slot"><article class="ticket"><b>Seat 14</b><p>By the window</p></article></section></div>`, starter: '', test: 'return sheet("@layer reset, parts, tools;\\n@layer reset {\\n  * {\\n    margin: 0;\\n  }\\n}\\n@layer parts {\\n  .btn {\\n    margin: 8px;\\n  }\\n}\\n@layer tools {\\n  .btn--quiet {\\n    margin: 0;\\n  }\\n}");', solution: `@layer reset, parts, tools;
@layer reset {
  * {
    margin: 0;
  }
}
@layer parts {
  .btn {
    margin: 8px;
  }
}
@layer tools {
  .btn--quiet {
    margin: 0;
  }
}` } },
  ],
};
