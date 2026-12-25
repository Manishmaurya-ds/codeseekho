export default {
  id: 'pdf-four-colours',
  title: { en: 'One sheet, four colour styles', hi: 'Ek sheet, chaar rang' },
  blocks: [
    { en: 'A PDF with variables: change four lines, and the same document looks like from another company.', hi: 'Variable wala PDF: chaar lines badlo, wahi document doosri company ka lage.' },
    { exercise: { task: { en: '**Sea**: `--ground: #e3f2f7`, `--ink: #0b3c4d`, `--hot: #0e7fa8`, `--soft: #ffffff` for `.sheet`.', hi: '**Samundar**: `.sheet` par `--ground: #e3f2f7`, `--ink: #0b3c4d`, `--hot: #0e7fa8`, `--soft: #ffffff`.' }, html: `<style data-cs>
@layer base {
  @page { size: A5; margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; box-sizing: border-box; padding: 18mm; background: var(--ground); color: var(--ink); font: 12pt/1.5 system-ui; print-color-adjust: exact; }
  .sheet h1 { font-size: 40pt; line-height: 1; color: var(--hot); } .nums { display: flex; gap: 6mm; } .nums p { flex: 1; padding: 5mm; background: var(--soft); } .nums b { display: block; font-size: 22pt; }
  @media screen { body { zoom: 0.6; } }
}
</style>
<section class="sheet"><h1>Report 2027</h1><p class="lead">A quiet year with loud weeks.</p><div class="nums"><p><b>41</b>boats</p><p><b>1,200</b>guests</p><p><b>0</b>sunk</p></div></section>`, starter: '', test: `return ck(["loose",["js:getComputedStyle($('.sheet')).backgroundColor === 'rgb(227, 242, 247)' && getComputedStyle($('h1')).color === 'rgb(14, 127, 168)' && getComputedStyle($('.nums p')).backgroundColor === 'rgb(255, 255, 255)' && getComputedStyle($('.sheet')).color === 'rgb(11, 60, 77)'","One of the four colours is not right yet","Chaar mein se ek rang abhi sahi nahi"]]);`, solution: `.sheet {
  --ground: #e3f2f7;
  --ink: #0b3c4d;
  --hot: #0e7fa8;
  --soft: #ffffff;
}` } },
    { exercise: { task: { en: '**Night**: `#14121f`, `#efeaff`, `#ffb347`, `#231f36` (ground, ink, hot, soft).', hi: '**Raat**: `#14121f`, `#efeaff`, `#ffb347`, `#231f36` (ground, ink, hot, soft).' }, html: `<style data-cs>
@layer base {
  @page { size: A5; margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; box-sizing: border-box; padding: 18mm; background: var(--ground); color: var(--ink); font: 12pt/1.5 system-ui; print-color-adjust: exact; }
  .sheet h1 { font-size: 40pt; line-height: 1; color: var(--hot); } .nums { display: flex; gap: 6mm; } .nums p { flex: 1; padding: 5mm; background: var(--soft); } .nums b { display: block; font-size: 22pt; }
  @media screen { body { zoom: 0.6; } }
}
</style>
<section class="sheet"><h1>Report 2027</h1><p class="lead">A quiet year with loud weeks.</p><div class="nums"><p><b>41</b>boats</p><p><b>1,200</b>guests</p><p><b>0</b>sunk</p></div></section>`, starter: '', test: `return ck(["loose",["js:getComputedStyle($('.sheet')).backgroundColor === 'rgb(20, 18, 31)' && getComputedStyle($('h1')).color === 'rgb(255, 179, 71)' && getComputedStyle($('.nums p')).backgroundColor === 'rgb(35, 31, 54)' && getComputedStyle($('.sheet')).color === 'rgb(239, 234, 255)'","One of the four colours is not right yet","Chaar mein se ek rang abhi sahi nahi"]]);`, solution: `.sheet {
  --ground: #14121f;
  --ink: #efeaff;
  --hot: #ffb347;
  --soft: #231f36;
}` } },
    { exercise: { task: { en: '**Garden**: `#eef6e6`, `#20391a`, `#4b8a2f`, `#ffffff`.', hi: '**Bageecha**: `#eef6e6`, `#20391a`, `#4b8a2f`, `#ffffff`.' }, html: `<style data-cs>
@layer base {
  @page { size: A5; margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; box-sizing: border-box; padding: 18mm; background: var(--ground); color: var(--ink); font: 12pt/1.5 system-ui; print-color-adjust: exact; }
  .sheet h1 { font-size: 40pt; line-height: 1; color: var(--hot); } .nums { display: flex; gap: 6mm; } .nums p { flex: 1; padding: 5mm; background: var(--soft); } .nums b { display: block; font-size: 22pt; }
  @media screen { body { zoom: 0.6; } }
}
</style>
<section class="sheet"><h1>Report 2027</h1><p class="lead">A quiet year with loud weeks.</p><div class="nums"><p><b>41</b>boats</p><p><b>1,200</b>guests</p><p><b>0</b>sunk</p></div></section>`, starter: '', test: `return ck(["loose",["js:getComputedStyle($('.sheet')).backgroundColor === 'rgb(238, 246, 230)' && getComputedStyle($('h1')).color === 'rgb(75, 138, 47)' && getComputedStyle($('.sheet')).color === 'rgb(32, 57, 26)'","One of the four colours is not right yet","Chaar mein se ek rang abhi sahi nahi"]]);`, solution: `.sheet {
  --ground: #eef6e6;
  --ink: #20391a;
  --hot: #4b8a2f;
  --soft: #ffffff;
}` } },
    { exercise: { task: { en: '**Festival**: ground a gradient `linear-gradient(160deg, #ff7e5f, #feb47b)`, ink `#3d1208`, hot `#ffffff`, soft `rgb(255 255 255 / 40%)`.', hi: '**Festival**: ground gradient `linear-gradient(160deg, #ff7e5f, #feb47b)`, ink `#3d1208`, hot `#ffffff`, soft `rgb(255 255 255 / 40%)`.' }, html: `<style data-cs>
@layer base {
  @page { size: A5; margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; box-sizing: border-box; padding: 18mm; background: var(--ground); color: var(--ink); font: 12pt/1.5 system-ui; print-color-adjust: exact; }
  .sheet h1 { font-size: 40pt; line-height: 1; color: var(--hot); } .nums { display: flex; gap: 6mm; } .nums p { flex: 1; padding: 5mm; background: var(--soft); } .nums b { display: block; font-size: 22pt; }
  @media screen { body { zoom: 0.6; } }
}
</style>
<section class="sheet"><h1>Report 2027</h1><p class="lead">A quiet year with loud weeks.</p><div class="nums"><p><b>41</b>boats</p><p><b>1,200</b>guests</p><p><b>0</b>sunk</p></div></section>`, starter: '', test: `return ck(["loose",["js:getComputedStyle($('.sheet')).backgroundImage.includes('gradient') && getComputedStyle($('h1')).color === 'rgb(255, 255, 255)' && getComputedStyle($('.sheet')).color === 'rgb(61, 18, 8)'","The gradient or one of the colours is not right yet","Gradient ya koi rang abhi sahi nahi"]]);`, solution: `.sheet {
  --ground: linear-gradient(160deg, #ff7e5f, #feb47b);
  --ink: #3d1208;
  --hot: #ffffff;
  --soft: rgb(255 255 255 / 40%);
}` } },
  ],
};
