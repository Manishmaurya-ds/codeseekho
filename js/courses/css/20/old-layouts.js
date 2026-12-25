export default {
  id: 'old-layouts',
  title: { en: 'How pages were built before: read old code', hi: 'Pehle page kaise bante the: purana code padho' },
  blocks: [
    { en: 'You will meet old projects. Then it helps to know what people did before flex and grid.', hi: 'Purane project milenge. Tab ye jaanna kaam aata hai ki flex aur grid se pehle log kya karte the.' },
    { exercise: { task: { en: '**Columns with float**: each `.col` floats left, is `50%` wide (`border-box`); the parent catches them with the "clearfix": `.wrap::after` with `content: ""`, `display: table`, `clear: both`.', hi: '**Float se column**: har `.col` left float, `50%` chauda (`border-box`); parent "clearfix" se pakde: `.wrap::after`, `content: ""`, `display: table`, `clear: both`.' }, html: `<style data-cs>
@layer base {
  .wrap { background: #eef4ff; } .col { background: gold; } .clip { position: absolute; background: tomato; width: 120px; height: 60px; } .long { width: 90px; }
}
</style>
<div class="wrap"><div class="col">One</div><div class="col">Two</div></div><div class="old-flex"><b>A</b><b>B</b><b>C</b></div><div class="clip">Cut me</div><p class="long">Verylongwordwithoutanyspace</p>`, starter: '', test: 'return sheet(".col {\\n  float: left;\\n  width: 50%;\\n  box-sizing: border-box;\\n}\\n.wrap::after {\\n  content: \\"\\";\\n  display: table;\\n  clear: both;\\n}");', solution: `.col {
  float: left;
  width: 50%;
  box-sizing: border-box;
}
.wrap::after {
  content: "";
  display: table;
  clear: both;
}` } },
    { exercise: { task: { en: `Translate this old code into today's: two equal columns with grid, \`10px\` apart.`, hi: 'Is purane code ko aaj ka banao: grid, do barabar column, `10px` doori.' }, html: `<style data-cs>
@layer base {
  .wrap { background: #eef4ff; } .col { background: gold; } .clip { position: absolute; background: tomato; width: 120px; height: 60px; } .long { width: 90px; }
}
</style>
<div class="wrap"><div class="col">One</div><div class="col">Two</div></div><div class="old-flex"><b>A</b><b>B</b><b>C</b></div><div class="clip">Cut me</div><p class="long">Verylongwordwithoutanyspace</p>`, starter: `.col {
  float: left;
  width: 48%;
  margin-right: 2%;
}`, test: 'return sheet(".wrap {\\n  display: grid;\\n  grid-template-columns: 1fr 1fr;\\n  gap: 10px;\\n}");', solution: `.wrap {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}` } },
    { exercise: { task: { en: 'Old names of the gap in grid still work: `grid-gap: 12px`. Write the wrap as grid with it.', hi: 'Grid ki doori ka purana naam ab bhi chalta hai: `grid-gap: 12px`. Wrap ko grid banao.' }, html: `<style data-cs>
@layer base {
  .wrap { background: #eef4ff; } .col { background: gold; } .clip { position: absolute; background: tomato; width: 120px; height: 60px; } .long { width: 90px; }
}
</style>
<div class="wrap"><div class="col">One</div><div class="col">Two</div></div><div class="old-flex"><b>A</b><b>B</b><b>C</b></div><div class="clip">Cut me</div><p class="long">Verylongwordwithoutanyspace</p>`, starter: '', test: 'return sheet(".wrap {\\n  display: grid;\\n  grid-gap: 12px;\\n}");', solution: `.wrap {
  display: grid;
  grid-gap: 12px;
}` } },
    { exercise: { task: { en: '… and the two single ones: `grid-row-gap: 20px`, `grid-column-gap: 6px`.', hi: '… aur do alag: `grid-row-gap: 20px`, `grid-column-gap: 6px`.' }, html: `<style data-cs>
@layer base {
  .wrap { background: #eef4ff; } .col { background: gold; } .clip { position: absolute; background: tomato; width: 120px; height: 60px; } .long { width: 90px; }
}
</style>
<div class="wrap"><div class="col">One</div><div class="col">Two</div></div><div class="old-flex"><b>A</b><b>B</b><b>C</b></div><div class="clip">Cut me</div><p class="long">Verylongwordwithoutanyspace</p>`, starter: '', test: 'return sheet(".wrap {\\n  display: grid;\\n  grid-row-gap: 20px;\\n  grid-column-gap: 6px;\\n}");', solution: `.wrap {
  display: grid;
  grid-row-gap: 20px;
  grid-column-gap: 6px;
}` } },
    { exercise: { task: { en: 'The flexbox of 2009: `.old-flex` with `display: -webkit-box`, `-webkit-box-pack: justify` (the old `space-between`) and `-webkit-box-align: center`.', hi: '2009 ka flexbox: `.old-flex` par `display: -webkit-box`, `-webkit-box-pack: justify` (purana `space-between`), `-webkit-box-align: center`.' }, html: `<style data-cs>
@layer base {
  .wrap { background: #eef4ff; } .col { background: gold; } .clip { position: absolute; background: tomato; width: 120px; height: 60px; } .long { width: 90px; }
}
</style>
<div class="wrap"><div class="col">One</div><div class="col">Two</div></div><div class="old-flex"><b>A</b><b>B</b><b>C</b></div><div class="clip">Cut me</div><p class="long">Verylongwordwithoutanyspace</p>`, starter: '', test: 'return sheet(".old-flex {\\n  display: -webkit-box;\\n  -webkit-box-pack: justify;\\n  -webkit-box-align: center;\\n}");', solution: `.old-flex {
  display: -webkit-box;
  -webkit-box-pack: justify;
  -webkit-box-align: center;
}` } },
    { exercise: { task: { en: 'Say it today: `flex`, `space-between`, `center`.', hi: 'Aaj ki bhasha mein: `flex`, `space-between`, `center`.' }, html: `<style data-cs>
@layer base {
  .wrap { background: #eef4ff; } .col { background: gold; } .clip { position: absolute; background: tomato; width: 120px; height: 60px; } .long { width: 90px; }
}
</style>
<div class="wrap"><div class="col">One</div><div class="col">Two</div></div><div class="old-flex"><b>A</b><b>B</b><b>C</b></div><div class="clip">Cut me</div><p class="long">Verylongwordwithoutanyspace</p>`, starter: `.old-flex {
  display: -webkit-box;
  -webkit-box-pack: justify;
  -webkit-box-align: center;
}`, test: 'return sheet(".old-flex {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n}") && ck(["loose",["!src:/webkit/","Without the old prefix","Purane prefix ke bina"]]);', solution: `.old-flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
}` } },
    { exercise: { task: { en: 'The old scissors: `clip: rect(0, 80px, 40px, 0)` (only for absolute boxes).', hi: 'Purani kainchi: `clip: rect(0, 80px, 40px, 0)` (sirf absolute box par).' }, html: `<style data-cs>
@layer base {
  .wrap { background: #eef4ff; } .col { background: gold; } .clip { position: absolute; background: tomato; width: 120px; height: 60px; } .long { width: 90px; }
}
</style>
<div class="wrap"><div class="col">One</div><div class="col">Two</div></div><div class="old-flex"><b>A</b><b>B</b><b>C</b></div><div class="clip">Cut me</div><p class="long">Verylongwordwithoutanyspace</p>`, starter: '', test: 'return sheet(".clip {\\n  clip: rect(0, 80px, 40px, 0);\\n}");', solution: `.clip {
  clip: rect(0, 80px, 40px, 0);
}` } },
    { exercise: { task: { en: 'The same today: `clip-path: inset(0 40px 20px 0)`.', hi: 'Wahi aaj: `clip-path: inset(0 40px 20px 0)`.' }, html: `<style data-cs>
@layer base {
  .wrap { background: #eef4ff; } .col { background: gold; } .clip { position: absolute; background: tomato; width: 120px; height: 60px; } .long { width: 90px; }
}
</style>
<div class="wrap"><div class="col">One</div><div class="col">Two</div></div><div class="old-flex"><b>A</b><b>B</b><b>C</b></div><div class="clip">Cut me</div><p class="long">Verylongwordwithoutanyspace</p>`, starter: '', test: 'return sheet(".clip {\\n  clip-path: inset(0 40px 20px 0);\\n}");', solution: `.clip {
  clip-path: inset(0 40px 20px 0);
}` } },
    { exercise: { task: { en: '`word-wrap: break-word` is the old name of `overflow-wrap`. Use the old one, because an old program wants it.', hi: '`word-wrap: break-word` `overflow-wrap` ka purana naam. Purane program ke liye purana hi likho.' }, html: `<style data-cs>
@layer base {
  .wrap { background: #eef4ff; } .col { background: gold; } .clip { position: absolute; background: tomato; width: 120px; height: 60px; } .long { width: 90px; }
}
</style>
<div class="wrap"><div class="col">One</div><div class="col">Two</div></div><div class="old-flex"><b>A</b><b>B</b><b>C</b></div><div class="clip">Cut me</div><p class="long">Verylongwordwithoutanyspace</p>`, starter: '', test: 'return ck(["loose",["src:/word-wrap:\\\\s*break-word/","word-wrap: break-word","word-wrap: break-word"]]);', solution: `.long {
  word-wrap: break-word;
}` } },
    { quiz: [{ q: { en: 'In an old file you read `filter: progid:DXImageTransform.Microsoft.gradient(…)`. What do you do?', hi: 'Purani file mein `filter: progid:DXImageTransform.Microsoft.gradient(…)` mila. Kya karoge?' }, options: [{ en: 'Delete it: it was for Internet Explorer 9 and older', hi: 'Hatao: Internet Explorer 9 aur purane ke liye tha' }, { en: 'Keep it: it makes things fast', hi: 'Rakho: tez karta hai' }, { en: 'Ask the visitor', hi: 'Visitor se poochho' }], answer: 0, why: { en: 'Nobody uses these browsers any more.', hi: 'Ye browser ab koi use nahi karta.' } }] },
  ],
};
