export default {
  id: 'css-charts',
  title: { en: 'Charts with CSS alone', hi: 'Sirf CSS se charts' },
  blocks: [
    { en: 'Whether the numbers come from SQL, Python or your head: a chart is boxes whose size depends on a number.', hi: 'Number SQL se aayen, Python se ya dimaag se: chart yaani boxes jinka size number par nirbhar.' },
    { exercise: { task: { en: '**Columns.** `.columns`: no points, no padding, flex, `gap: 10px`, everybody stands at the bottom (`align-items: flex-end`), `height: 160px`. Each `li`: `flex: 1`, `height: calc(var(--v) * 1%)`, ground `#e0562b`, corners `10px 10px 0 0`.', hi: '**Columns.** `.columns`: bina point, padding, flex, `gap: 10px`, sab neeche khade (`align-items: flex-end`), `height: 160px`. Har `li`: `flex: 1`, `height: calc(var(--v) * 1%)`, zameen `#e0562b`, kone `10px 10px 0 0`.' }, html: `<ol class="columns"><li style="--v: 40"><b>Mon</b></li><li style="--v: 75"><b>Tue</b></li><li style="--v: 55"><b>Wed</b></li><li style="--v: 90"><b>Thu</b></li></ol>
<div class="donut" style="--v: 68"><b>68 %</b></div>
<div class="pie" role="img" aria-label="Tea 50, coffee 30, lassi 20"></div>
<div class="heat"><i style="--v: 0.1"></i><i style="--v: 0.5"></i><i style="--v: 0.9"></i><i style="--v: 0.3"></i><i style="--v: 0.7"></i><i style="--v: 1"></i></div>`, starter: '', test: 'return sheet(".columns {\\n  list-style: none;\\n  padding: 0;\\n  display: flex;\\n  gap: 10px;\\n  align-items: flex-end;\\n  height: 160px;\\n}\\n.columns li {\\n  flex: 1;\\n  height: calc(var(--v) * 1%);\\n  background: #e0562b;\\n  border-radius: 10px 10px 0 0;\\n}");', solution: `.columns {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 10px;
  align-items: flex-end;
  height: 160px;
}
.columns li {
  flex: 1;
  height: calc(var(--v) * 1%);
  background: #e0562b;
  border-radius: 10px 10px 0 0;
}` } },
    { exercise: { task: { en: '**Donut.** `.donut`: `140px` by `140px`, round, a grid with everything in the middle, ground `radial-gradient(white 58%, transparent 60%), conic-gradient(#2952cc calc(var(--v) * 1%), #e3e7f0 0)`.', hi: '**Donut.** `.donut`: `140px` × `140px`, gol, grid, sab beech mein, zameen `radial-gradient(white 58%, transparent 60%), conic-gradient(#2952cc calc(var(--v) * 1%), #e3e7f0 0)`.' }, html: `<ol class="columns"><li style="--v: 40"><b>Mon</b></li><li style="--v: 75"><b>Tue</b></li><li style="--v: 55"><b>Wed</b></li><li style="--v: 90"><b>Thu</b></li></ol>
<div class="donut" style="--v: 68"><b>68 %</b></div>
<div class="pie" role="img" aria-label="Tea 50, coffee 30, lassi 20"></div>
<div class="heat"><i style="--v: 0.1"></i><i style="--v: 0.5"></i><i style="--v: 0.9"></i><i style="--v: 0.3"></i><i style="--v: 0.7"></i><i style="--v: 1"></i></div>`, starter: '', test: 'return sheet(".donut {\\n  width: 140px;\\n  height: 140px;\\n  border-radius: 50%;\\n  display: grid;\\n  place-items: center;\\n  background: radial-gradient(white 58%, transparent 60%), conic-gradient(#2952cc calc(var(--v) * 1%), #e3e7f0 0);\\n}");', solution: `.donut {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: radial-gradient(white 58%, transparent 60%), conic-gradient(#2952cc calc(var(--v) * 1%), #e3e7f0 0);
}` } },
    { exercise: { task: { en: '**Pie.** `.pie`: `140px` by `140px`, round, `conic-gradient` with `#2a9d8f` to `50%`, `#e9c46a` to `80%`, `#e76f51` for the rest (hard edges: each colour with `0` or its start).', hi: '**Pie.** `.pie`: `140px` × `140px`, gol, `conic-gradient`: `#2a9d8f` `50%` tak, `#e9c46a` `80%` tak, baaki `#e76f51` (tez kinare: har rang `0` ya apni shuruaat ke saath).' }, html: `<ol class="columns"><li style="--v: 40"><b>Mon</b></li><li style="--v: 75"><b>Tue</b></li><li style="--v: 55"><b>Wed</b></li><li style="--v: 90"><b>Thu</b></li></ol>
<div class="donut" style="--v: 68"><b>68 %</b></div>
<div class="pie" role="img" aria-label="Tea 50, coffee 30, lassi 20"></div>
<div class="heat"><i style="--v: 0.1"></i><i style="--v: 0.5"></i><i style="--v: 0.9"></i><i style="--v: 0.3"></i><i style="--v: 0.7"></i><i style="--v: 1"></i></div>`, starter: '', test: `return ck(["loose",["js:getComputedStyle($('.pie')).width === '140px' && getComputedStyle($('.pie')).height === '140px'",".pie should be 140px by 140px",".pie 140px × 140px ho"],["js:/50%|70px/.test(getComputedStyle($('.pie')).borderTopLeftRadius)",".pie should be round",".pie gol ho"],["js:/conic-gradient\\\\(rgb\\\\(42, 157, 143\\\\)( 0%| 0deg)?( 50%| 180deg)?.*rgb\\\\(233, 196, 106\\\\).*(80%|288deg).*rgb\\\\(231, 111, 81\\\\)/.test(getComputedStyle($('.pie')).backgroundImage)","conic-gradient(#2a9d8f 50%, #e9c46a 0 80%, #e76f51 0)","conic-gradient(#2a9d8f 50%, #e9c46a 0 80%, #e76f51 0)"]]);`, solution: `.pie {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: conic-gradient(#2a9d8f 50%, #e9c46a 0 80%, #e76f51 0);
}` } },
    { exercise: { task: { en: '**Heat map.** `.heat`: a grid with 3 columns of `44px`, `4px` apart. Each `i`: `aspect-ratio: 1`, corners `6px`, ground `color-mix(in oklch, #0b6e4f calc(var(--v) * 100%), #e6f4ea)`.', hi: '**Heat map.** `.heat`: grid, `44px` ke 3 column, `4px` doori. Har `i`: `aspect-ratio: 1`, kone `6px`, zameen `color-mix(in oklch, #0b6e4f calc(var(--v) * 100%), #e6f4ea)`.' }, html: `<ol class="columns"><li style="--v: 40"><b>Mon</b></li><li style="--v: 75"><b>Tue</b></li><li style="--v: 55"><b>Wed</b></li><li style="--v: 90"><b>Thu</b></li></ol>
<div class="donut" style="--v: 68"><b>68 %</b></div>
<div class="pie" role="img" aria-label="Tea 50, coffee 30, lassi 20"></div>
<div class="heat"><i style="--v: 0.1"></i><i style="--v: 0.5"></i><i style="--v: 0.9"></i><i style="--v: 0.3"></i><i style="--v: 0.7"></i><i style="--v: 1"></i></div>`, starter: '', test: 'return sheet(".heat {\\n  display: grid;\\n  grid-template-columns: repeat(3, 44px);\\n  gap: 4px;\\n}\\n.heat i {\\n  aspect-ratio: 1;\\n  border-radius: 6px;\\n  background: color-mix(in oklch, #0b6e4f calc(var(--v) * 100%), #e6f4ea);\\n}");', solution: `.heat {
  display: grid;
  grid-template-columns: repeat(3, 44px);
  gap: 4px;
}
.heat i {
  aspect-ratio: 1;
  border-radius: 6px;
  background: color-mix(in oklch, #0b6e4f calc(var(--v) * 100%), #e6f4ea);
}` } },
  ],
};
