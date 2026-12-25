export default {
  id: 'grid-names',
  title: { en: 'Draw the page with words: areas', hi: 'Page shabdon se banao: areas' },
  blocks: [
    { en: 'The nicest way to a page layout: you draw it with names. Every row is a text in quotes, a dot is an empty field.', hi: 'Page layout ka sabse pyaara tareeka: naam se drawing. Har row quotes mein ek text, dot yaani khaali khaana.' },
    { title: { en: 'You can see the page in the code', hi: 'Code mein page dikhta hai' }, code: `.app {
  display: grid;
  gap: 8px;
  grid-template-columns: 90px 1fr;
  grid-template-areas:
    "head head"
    "menu main"
    "foot foot";
}
header { grid-area: head; }
nav { grid-area: menu; }
main { grid-area: main; }
aside { display: none; }
footer { grid-area: foot; }`, html: `<style data-cs>
@layer base {
  .app > * { padding: 14px; background: #dbe8fb; }
  .app main { min-height: 90px; background: #fff0c2; }
}
</style>
<div class="app"><header>Head</header><nav>Menu</nav><main>Main</main><aside>More</aside><footer>Foot</footer></div>` },
    { how: { en: `1. Two columns, three rows, and every field has a name.
2. A name that appears twice is a wide field.
3. Each element says which name it takes.`, hi: `1. Do column, teen row, har khaane ka naam.
2. Do baar aaya naam yaani chauda khaana.
3. Har element batata hai kaunsa naam lega.` } },
    { exercise: { task: { en: 'Three columns `70px 1fr 70px`: first row `head` over all, then `menu main more`, then `foot` over all. The areas are called `head`, `menu`, `main`, `more`, `foot`; gap `6px`.', hi: 'Teen column `70px 1fr 70px`: pehli row `head` sab par, phir `menu main more`, phir `foot` sab par. Areas: `head`, `menu`, `main`, `more`, `foot`; gap `6px`.' }, html: `<style data-cs>
@layer base {
  .app > * { padding: 14px; background: #dbe8fb; }
  .app main { min-height: 90px; background: #fff0c2; }
}
</style>
<div class="app"><header>Head</header><nav>Menu</nav><main>Main</main><aside>More</aside><footer>Foot</footer></div>`, starter: '', test: 'return sheet(".app {\\n  display: grid;\\n  gap: 6px;\\n  grid-template-columns: 70px 1fr 70px;\\n  grid-template-areas:\\n    \\"head head head\\"\\n    \\"menu main more\\"\\n    \\"foot foot foot\\";\\n}\\nheader { grid-area: head; }\\nnav { grid-area: menu; }\\nmain { grid-area: main; }\\naside { grid-area: more; }\\nfooter { grid-area: foot; }");', solution: `.app {
  display: grid;
  gap: 6px;
  grid-template-columns: 70px 1fr 70px;
  grid-template-areas:
    "head head head"
    "menu main more"
    "foot foot foot";
}
header { grid-area: head; }
nav { grid-area: menu; }
main { grid-area: main; }
aside { grid-area: more; }
footer { grid-area: foot; }` } },
    { exercise: { task: { en: 'For a phone: one column, in the order `head`, `main`, `menu`, `more`, `foot`; gap `6px`.', hi: 'Phone ke liye: ek column, order `head`, `main`, `menu`, `more`, `foot`; gap `6px`.' }, html: `<style data-cs>
@layer base {
  .app > * { padding: 14px; background: #dbe8fb; }
  .app main { min-height: 90px; background: #fff0c2; }
}
</style>
<div class="app"><header>Head</header><nav>Menu</nav><main>Main</main><aside>More</aside><footer>Foot</footer></div>`, starter: '', test: 'return sheet(".app {\\n  display: grid;\\n  gap: 6px;\\n  grid-template-areas:\\n    \\"head\\"\\n    \\"main\\"\\n    \\"menu\\"\\n    \\"more\\"\\n    \\"foot\\";\\n}\\nheader { grid-area: head; }\\nnav { grid-area: menu; }\\nmain { grid-area: main; }\\naside { grid-area: more; }\\nfooter { grid-area: foot; }");', solution: `.app {
  display: grid;
  gap: 6px;
  grid-template-areas:
    "head"
    "main"
    "menu"
    "more"
    "foot";
}
header { grid-area: head; }
nav { grid-area: menu; }
main { grid-area: main; }
aside { grid-area: more; }
footer { grid-area: foot; }` } },
    { exercise: { task: { en: 'Lines can have names, too: `grid-template-columns: [side] 80px [text] 1fr [end]`. Then `main` goes from `text` to `end`, `header` from `side` to `end`.', hi: 'Lines ke bhi naam: `grid-template-columns: [side] 80px [text] 1fr [end]`. Phir `main` `text` se `end`, `header` `side` se `end`.' }, html: `<style data-cs>
@layer base {
  .app > * { padding: 14px; background: #dbe8fb; }
  .app main { min-height: 90px; background: #fff0c2; }
}
</style>
<div class="app"><header>Head</header><nav>Menu</nav><main>Main</main><aside>More</aside><footer>Foot</footer></div>`, starter: '', test: 'return sheet(".app {\\n  display: grid;\\n  grid-template-columns: [side] 80px [text] 1fr [end];\\n}\\nmain {\\n  grid-column: text / end;\\n}\\nheader {\\n  grid-column: side / end;\\n}");', solution: `.app {
  display: grid;
  grid-template-columns: [side] 80px [text] 1fr [end];
}
main {
  grid-column: text / end;
}
header {
  grid-column: side / end;
}` } },
    { exercise: { task: { en: 'All in one: `grid-template: "head head" 50px "menu main" 1fr / 90px 1fr`, with `grid-area` for `header`, `nav`, `main`.', hi: 'Sab ek mein: `grid-template: "head head" 50px "menu main" 1fr / 90px 1fr`, `header`, `nav`, `main` ka `grid-area`.' }, html: `<style data-cs>
@layer base {
  .app > * { padding: 14px; background: #dbe8fb; }
  .app main { min-height: 90px; background: #fff0c2; }
}
</style>
<div class="app"><header>Head</header><nav>Menu</nav><main>Main</main><aside>More</aside><footer>Foot</footer></div>`, starter: '', test: 'return sheet(".app {\\n  display: grid;\\n  grid-template: \\"head head\\" 50px \\"menu main\\" 1fr / 90px 1fr;\\n}\\nheader { grid-area: head; }\\nnav { grid-area: menu; }\\nmain { grid-area: main; }");', solution: `.app {
  display: grid;
  grid-template: "head head" 50px "menu main" 1fr / 90px 1fr;
}
header { grid-area: head; }
nav { grid-area: menu; }
main { grid-area: main; }` } },
    { exercise: { task: { en: 'The shortest form `grid`: rows as needed, each `60px`, and three equal columns: `grid: auto-flow 60px / repeat(3, 1fr)`.', hi: 'Sabse chhota roop `grid`: row zaroorat jitni, har ek `60px`, teen barabar column: `grid: auto-flow 60px / repeat(3, 1fr)`.' }, html: `<style data-cs>
@layer base {
  .app > * { padding: 14px; background: #dbe8fb; }
  .app main { min-height: 90px; background: #fff0c2; }
}
</style>
<div class="app"><header>Head</header><nav>Menu</nav><main>Main</main><aside>More</aside><footer>Foot</footer></div>`, starter: '', test: 'return sheet(".app {\\n  display: grid;\\n  grid: auto-flow 60px / repeat(3, 1fr);\\n}");', solution: `.app {
  display: grid;
  grid: auto-flow 60px / repeat(3, 1fr);
}` } },
  ],
};
