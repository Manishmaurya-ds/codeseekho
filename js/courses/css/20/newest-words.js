export default {
  id: 'newest-words',
  title: { en: 'The newest words of CSS', hi: 'CSS ke sabse naye shabd' },
  blocks: [
    { en: 'Some are only in Chrome, some only on paper. Browsers that do not know them skip the line. So you may use them today for beauty, never for something important.', hi: 'Kuch sirf Chrome mein, kuch sirf kaagaz par. Jo browser nahi jaante wo line chhod dete hain. Isliye aaj sajawat ke liye use kar sakte ho, zaroori cheez ke liye kabhi nahi.' },
    { en: `| Word | What it does |
|---|---|
| \`column-rule-inset\`, \`row-rule-inset\`, \`rule-inset\` | the lines in the gaps become shorter (or, with a minus, longer) |
| \`…-inset-cap\` | only the ends at the edge of the box |
| \`…-inset-junction\` | only the ends at the crossings |
| \`…-inset-start\`, \`…-inset-end\`, \`…-cap-start\`, \`…-junction-end\` | only one of the two ends |
| \`column-rule-visibility-items\`, \`row-rule-visibility-items\` | \`between\`: a line only where things stand on both sides; \`around\`: on one side at least |
| \`rule-break\`, \`column-rule-break\`, \`row-rule-break\` | are the lines cut at the crossings? |
| \`::column\` | each column of a text, for example for snapping |
| \`::search-text\` | the words found with the search of the browser |
| \`::view-transition-group-children()\` | keeps the children of a moving group together |
| \`view-transition-scope: all\` | the names inside of this element are not seen outside |
| \`::interest-button\` | the small button that shows a hint (\`interestfor\`) |
| \`alpha(from red / 50%)\` | the same colour, only more see-through |
| \`image(red)\` | a colour as a picture, for \`background-image\` |
| \`palette-mix()\` | mixes two colour palettes of a font |
| \`matrix3d()\` | all 3D movements in 16 numbers, written by programs |
| \`scaleZ()\` | grows into the depth |
| \`:heading\`, \`:heading(2, 3)\` | all titles, or only some levels |
| \`:has-slotted\` | a slot that got something |
| \`:navigation-source\` | the link that started the change of the page |
| \`border-top-radius\`, \`border-bottom-radius\`, \`border-left-radius\`, \`border-right-radius\`, \`border-block-start-radius\`, \`border-block-end-radius\`, \`border-inline-end-radius\` | two corners in one word |
| \`corner-top-left\`, \`corner-top-right\`, \`corner-bottom-left\`, \`corner-bottom-right\`, \`corner-start-start\`, \`corner-start-end\`, \`corner-end-start\`, \`corner-end-end\` | size and shape of one corner |
| \`corner-top\`, \`corner-right\`, \`corner-bottom\`, \`corner-left\`, \`corner-block-start\`, \`corner-block-end\`, \`corner-inline-start\`, \`corner-inline-end\` | size and shape of two corners |
| \`min-size\`, \`max-size\` | width and height at once |
| \`white-space-trim\`, \`wrap-inside\`, \`hyphenate-limit-lines\`, \`text-decoration-skip-spaces\`, \`text-autospace-size\`, \`fit-tolerance\` | fine points of long texts |
| \`stroke-color\`, \`path-length\`, \`color-rendering\`, \`buffered-rendering\` | for SVG drawings |
| \`::field-content\` | the part of a field that holds the text |
| \`:overscroll-open\`, \`::overscroll-backdrop\`, \`overscroll-container-type\` | menus that are pulled in with the finger |
| \`target-counters()\` | page numbers like 2.1 in tables of contents |
| \`@contents\`, \`@private\` | planned, together with \`@mixin\` |`, hi: `| Shabd | Kya karta hai |
|---|---|
| \`column-rule-inset\`, \`row-rule-inset\`, \`rule-inset\` | gap ki lines chhoti (minus ke saath lambi) |
| \`…-inset-cap\` | sirf box ke kinare wale sire |
| \`…-inset-junction\` | sirf crossing wale sire |
| \`…-inset-start\`, \`…-inset-end\`, \`…-cap-start\`, \`…-junction-end\` | do mein se ek sira |
| \`column-rule-visibility-items\`, \`row-rule-visibility-items\` | \`between\`: line sirf jahan dono taraf cheez ho; \`around\`: kam se kam ek taraf |
| \`rule-break\`, \`column-rule-break\`, \`row-rule-break\` | crossing par lines katengi? |
| \`::column\` | text ka har column, jaise snap ke liye |
| \`::search-text\` | browser ki search se mile shabd |
| \`::view-transition-group-children()\` | chalte group ke bachche saath rakhta hai |
| \`view-transition-scope: all\` | element ke andar ke naam bahar nahi dikhte |
| \`::interest-button\` | hint dikhane wala chhota button (\`interestfor\`) |
| \`alpha(from red / 50%)\` | wahi rang, bas zyada paardarshi |
| \`image(red)\` | rang picture ki tarah, \`background-image\` ke liye |
| \`palette-mix()\` | font ki do palette milata hai |
| \`matrix3d()\` | saari 3D harkat 16 number mein, program likhte hain |
| \`scaleZ()\` | gehraai mein badhta hai |
| \`:heading\`, \`:heading(2, 3)\` | saare title, ya kuch level |
| \`:has-slotted\` | slot jise kuch mila |
| \`:navigation-source\` | jis link se page badla |
| \`border-top-radius\`, \`border-bottom-radius\`, \`border-left-radius\`, \`border-right-radius\`, \`border-block-start-radius\`, \`border-block-end-radius\`, \`border-inline-end-radius\` | ek shabd mein do kone |
| \`corner-top-left\`, \`corner-top-right\`, \`corner-bottom-left\`, \`corner-bottom-right\`, \`corner-start-start\`, \`corner-start-end\`, \`corner-end-start\`, \`corner-end-end\` | ek kone ka size aur shape |
| \`corner-top\`, \`corner-right\`, \`corner-bottom\`, \`corner-left\`, \`corner-block-start\`, \`corner-block-end\`, \`corner-inline-start\`, \`corner-inline-end\` | do kone ka size aur shape |
| \`min-size\`, \`max-size\` | chaudai aur oonchai ek saath |
| \`white-space-trim\`, \`wrap-inside\`, \`hyphenate-limit-lines\`, \`text-decoration-skip-spaces\`, \`text-autospace-size\`, \`fit-tolerance\` | lambe text ki baareekiyan |
| \`stroke-color\`, \`path-length\`, \`color-rendering\`, \`buffered-rendering\` | SVG drawing ke liye |
| \`::field-content\` | field ka text wala hissa |
| \`:overscroll-open\`, \`::overscroll-backdrop\`, \`overscroll-container-type\` | ungli se kheenche jaane wale menu |
| \`target-counters()\` | suchi mein 2.1 jaise page number |
| \`@contents\`, \`@private\` | plan mein, \`@mixin\` ke saath |` },
    { exercise: { task: { en: 'The lines in the gaps do not touch the edges: `rule-inset: 8px`.', hi: 'Gap ki lines kinare na chhuen: `rule-inset: 8px`.' }, html: `<style data-cs>
@layer base {
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 0; list-style: none; rule: 2px solid teal; } .g li { padding: 14px; background: #eef4f2; }
}
</style>
<ul class="g"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul><p class="long">The boat leaves at six and nobody is awake. The captain counts the cups, the cat counts the captain. At seven the fog lifts, and there is the island, a little smaller than on the map.</p><h2 class="t">Island</h2><h3 class="t2">Tea first</h3>`, starter: '', test: 'return sheet(".g {\\n  rule-inset: 8px;\\n}");', solution: `.g {
  rule-inset: 8px;
}` } },
    { exercise: { task: { en: 'Only the ends at the crossings become shorter: `column-rule-inset-junction: 10px`, `row-rule-inset-junction: 10px`.', hi: 'Sirf crossing wale sire chhote: `column-rule-inset-junction: 10px`, `row-rule-inset-junction: 10px`.' }, html: `<style data-cs>
@layer base {
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 0; list-style: none; rule: 2px solid teal; } .g li { padding: 14px; background: #eef4f2; }
}
</style>
<ul class="g"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul><p class="long">The boat leaves at six and nobody is awake. The captain counts the cups, the cat counts the captain. At seven the fog lifts, and there is the island, a little smaller than on the map.</p><h2 class="t">Island</h2><h3 class="t2">Tea first</h3>`, starter: '', test: 'return sheet(".g {\\n  column-rule-inset-junction: 10px;\\n  row-rule-inset-junction: 10px;\\n}");', solution: `.g {
  column-rule-inset-junction: 10px;
  row-rule-inset-junction: 10px;
}` } },
    { exercise: { task: { en: 'Only the ends at the edge of the box: `column-rule-inset-cap: 6px`, and for the rows only at the beginning: `row-rule-inset-cap-start: 12px`.', hi: 'Sirf box ke kinare: `column-rule-inset-cap: 6px`, rows mein sirf shuru: `row-rule-inset-cap-start: 12px`.' }, html: `<style data-cs>
@layer base {
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 0; list-style: none; rule: 2px solid teal; } .g li { padding: 14px; background: #eef4f2; }
}
</style>
<ul class="g"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul><p class="long">The boat leaves at six and nobody is awake. The captain counts the cups, the cat counts the captain. At seven the fog lifts, and there is the island, a little smaller than on the map.</p><h2 class="t">Island</h2><h3 class="t2">Tea first</h3>`, starter: '', test: 'return sheet(".g {\\n  column-rule-inset-cap: 6px;\\n  row-rule-inset-cap-start: 12px;\\n}");', solution: `.g {
  column-rule-inset-cap: 6px;
  row-rule-inset-cap-start: 12px;
}` } },
    { exercise: { task: { en: 'The last cell is empty. Lines only where things stand on both sides: `column-rule-visibility-items: between`, `row-rule-visibility-items: between`.', hi: 'Aakhri cell khaali. Line sirf jahan dono taraf cheez: `column-rule-visibility-items: between`, `row-rule-visibility-items: between`.' }, html: `<style data-cs>
@layer base {
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 0; list-style: none; rule: 2px solid teal; } .g li { padding: 14px; background: #eef4f2; }
}
</style>
<ul class="g"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul><p class="long">The boat leaves at six and nobody is awake. The captain counts the cups, the cat counts the captain. At seven the fog lifts, and there is the island, a little smaller than on the map.</p><h2 class="t">Island</h2><h3 class="t2">Tea first</h3>`, starter: '', test: 'return sheet(".g {\\n  column-rule-visibility-items: between;\\n  row-rule-visibility-items: between;\\n}");', solution: `.g {
  column-rule-visibility-items: between;
  row-rule-visibility-items: between;
}` } },
    { exercise: { task: { en: 'The lines run through the crossings: `rule-break: none`.', hi: 'Lines crossing ke paar chalen: `rule-break: none`.' }, html: `<style data-cs>
@layer base {
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 0; list-style: none; rule: 2px solid teal; } .g li { padding: 14px; background: #eef4f2; }
}
</style>
<ul class="g"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul><p class="long">The boat leaves at six and nobody is awake. The captain counts the cups, the cat counts the captain. At seven the fog lifts, and there is the island, a little smaller than on the map.</p><h2 class="t">Island</h2><h3 class="t2">Tea first</h3>`, starter: '', test: 'return sheet(".g {\\n  rule-break: none;\\n}");', solution: `.g {
  rule-break: none;
}` } },
    { exercise: { task: { en: 'Words found by the search of the browser: ground `#ffe27a`, letters `black` (`::search-text`).', hi: 'Browser ki search se mile shabd: zameen `#ffe27a`, akshar `black` (`::search-text`).' }, html: `<style data-cs>
@layer base {
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 0; list-style: none; rule: 2px solid teal; } .g li { padding: 14px; background: #eef4f2; }
}
</style>
<ul class="g"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul><p class="long">The boat leaves at six and nobody is awake. The captain counts the cups, the cat counts the captain. At seven the fog lifts, and there is the island, a little smaller than on the map.</p><h2 class="t">Island</h2><h3 class="t2">Tea first</h3>`, starter: '', test: 'return sheet("::search-text {\\n  background-color: #ffe27a;\\n  color: black;\\n}");', solution: `::search-text {
  background-color: #ffe27a;
  color: black;
}` } },
    { exercise: { task: { en: '`.long` as pages to swipe: `columns: 1`, `height: 90px`, `overflow-x: auto`, `scroll-snap-type: x mandatory`, and each column snaps: `.long::column` with `scroll-snap-align: center`.', hi: '`.long` swipe wale pages: `columns: 1`, `height: 90px`, `overflow-x: auto`, `scroll-snap-type: x mandatory`, har column ruke: `.long::column`, `scroll-snap-align: center`.' }, html: `<style data-cs>
@layer base {
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 0; list-style: none; rule: 2px solid teal; } .g li { padding: 14px; background: #eef4f2; }
}
</style>
<ul class="g"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul><p class="long">The boat leaves at six and nobody is awake. The captain counts the cups, the cat counts the captain. At seven the fog lifts, and there is the island, a little smaller than on the map.</p><h2 class="t">Island</h2><h3 class="t2">Tea first</h3>`, starter: '', test: 'return sheet(".long {\\n  columns: 1;\\n  height: 90px;\\n  overflow-x: auto;\\n  scroll-snap-type: x mandatory;\\n}\\n.long::column {\\n  scroll-snap-align: center;\\n}");', solution: `.long {
  columns: 1;
  height: 90px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}
.long::column {
  scroll-snap-align: center;
}` } },
    { exercise: { task: { en: 'The ground of `.t` is `teal`, but only 30 % of it: `alpha(from teal / 30%)`. Before it, for others, `rgb(0 128 128 / 30%)`.', hi: '`.t` ki zameen `teal`, par sirf 30 %: `alpha(from teal / 30%)`. Pehle baaki ke liye `rgb(0 128 128 / 30%)`.' }, html: `<style data-cs>
@layer base {
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 0; list-style: none; rule: 2px solid teal; } .g li { padding: 14px; background: #eef4f2; }
}
</style>
<ul class="g"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul><p class="long">The boat leaves at six and nobody is awake. The captain counts the cups, the cat counts the captain. At seven the fog lifts, and there is the island, a little smaller than on the map.</p><h2 class="t">Island</h2><h3 class="t2">Tea first</h3>`, starter: '', test: 'return sheet(".t {\\n  background: rgb(0 128 128 / 30%);\\n  background: alpha(from teal / 30%);\\n}") && ck(["loose",["src:/rgb\\\\([\\\\s\\\\S]*alpha\\\\(\\\\s*from\\\\s+teal\\\\s*\\\\/\\\\s*30%\\\\s*\\\\)/","First rgb(), then alpha(from teal / 30%)","Pehle rgb(), phir alpha(from teal / 30%)"]]);', solution: `.t {
  background: rgb(0 128 128 / 30%);
  background: alpha(from teal / 30%);
}` } },
    { exercise: { task: { en: 'All titles in one word (planned): `:heading` with `color: teal`. Browsers without it need the old list, so write that first: `:is(h1, h2, h3)`.', hi: 'Saare title ek shabd mein (plan mein): `:heading`, `color: teal`. Jo browser nahi jaante unke liye pehle purani list: `:is(h1, h2, h3)`.' }, html: `<style data-cs>
@layer base {
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 0; list-style: none; rule: 2px solid teal; } .g li { padding: 14px; background: #eef4f2; }
}
</style>
<ul class="g"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul><p class="long">The boat leaves at six and nobody is awake. The captain counts the cups, the cat counts the captain. At seven the fog lifts, and there is the island, a little smaller than on the map.</p><h2 class="t">Island</h2><h3 class="t2">Tea first</h3>`, starter: '', test: 'return sheet(":is(h1, h2, h3) {\\n  color: teal;\\n}\\n:heading {\\n  color: teal;\\n}");', solution: `:is(h1, h2, h3) {
  color: teal;
}
:heading {
  color: teal;
}` } },
    { exercise: { task: { en: 'The upper corners in one word (planned): `border-top-radius: 20px` for `.g li`; before it, for today, `border-radius: 20px 20px 0 0`.', hi: 'Upar ke kone ek shabd mein (plan mein): `.g li` par `border-top-radius: 20px`; pehle aaj ke liye `border-radius: 20px 20px 0 0`.' }, html: `<style data-cs>
@layer base {
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 0; list-style: none; rule: 2px solid teal; } .g li { padding: 14px; background: #eef4f2; }
}
</style>
<ul class="g"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul><p class="long">The boat leaves at six and nobody is awake. The captain counts the cups, the cat counts the captain. At seven the fog lifts, and there is the island, a little smaller than on the map.</p><h2 class="t">Island</h2><h3 class="t2">Tea first</h3>`, starter: '', test: 'return sheet(".g li {\\n  border-radius: 20px 20px 0 0;\\n  border-top-radius: 20px;\\n}");', solution: `.g li {
  border-radius: 20px 20px 0 0;
  border-top-radius: 20px;
}` } },
    { exercise: { task: { en: 'Size and shape together (planned): `corner-top-left: 24px scoop` for `.t`; for Chrome today `border-top-left-radius: 24px` and `corner-top-left-shape: scoop`.', hi: 'Size aur shape saath (plan mein): `.t` par `corner-top-left: 24px scoop`; aaj ke Chrome ke liye `border-top-left-radius: 24px` aur `corner-top-left-shape: scoop`.' }, html: `<style data-cs>
@layer base {
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 0; list-style: none; rule: 2px solid teal; } .g li { padding: 14px; background: #eef4f2; }
}
</style>
<ul class="g"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul><p class="long">The boat leaves at six and nobody is awake. The captain counts the cups, the cat counts the captain. At seven the fog lifts, and there is the island, a little smaller than on the map.</p><h2 class="t">Island</h2><h3 class="t2">Tea first</h3>`, starter: '', test: 'return sheet(".t {\\n  border-top-left-radius: 24px;\\n  corner-top-left-shape: scoop;\\n  corner-top-left: 24px scoop;\\n}");', solution: `.t {
  border-top-left-radius: 24px;
  corner-top-left-shape: scoop;
  corner-top-left: 24px scoop;
}` } },
    { exercise: { task: { en: 'A picture made of one colour: `.t` with `background-image: image(gold)`.', hi: 'Ek rang ki picture: `.t` par `background-image: image(gold)`.' }, html: `<style data-cs>
@layer base {
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 0; list-style: none; rule: 2px solid teal; } .g li { padding: 14px; background: #eef4f2; }
}
</style>
<ul class="g"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul><p class="long">The boat leaves at six and nobody is awake. The captain counts the cups, the cat counts the captain. At seven the fog lifts, and there is the island, a little smaller than on the map.</p><h2 class="t">Island</h2><h3 class="t2">Tea first</h3>`, starter: '', test: 'return sheet(".t {\\n  background-image: image(gold);\\n}");', solution: `.t {
  background-image: image(gold);
}` } },
    { exercise: { task: { en: 'Read what a program has written: `transform: matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 40, 10, 0, 1)` only moves by 40 and 10. Write it for a human: `translate`.', hi: 'Program ka likha padho: `transform: matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 40, 10, 0, 1)` sirf 40 aur 10 khiskata hai. Insaan ke liye likho: `translate`.' }, html: `<style data-cs>
@layer base {
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 0; list-style: none; rule: 2px solid teal; } .g li { padding: 14px; background: #eef4f2; }
}
</style>
<ul class="g"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul><p class="long">The boat leaves at six and nobody is awake. The captain counts the cups, the cat counts the captain. At seven the fog lifts, and there is the island, a little smaller than on the map.</p><h2 class="t">Island</h2><h3 class="t2">Tea first</h3>`, starter: `.t {
  transform: matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 40, 10, 0, 1);
}`, test: 'return sheet(".t {\\n  translate: 40px 10px;\\n}");', solution: `.t {
  translate: 40px 10px;
}` } },
  ],
};
