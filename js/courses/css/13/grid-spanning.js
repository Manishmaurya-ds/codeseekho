export default {
  id: 'grid-spanning',
  title: { en: 'Larger fields: span and line numbers', hi: 'Bade khaane: span aur line number' },
  blocks: [
    { en: 'The lines of a grid have **numbers**: three columns have the lines 1, 2, 3, 4. A child can go from line to line: `grid-column: 1 / 3`. Or simply over two fields: `span 2`. Negative numbers count from the end: `1 / -1` is the whole width.', hi: 'Grid ki lines ke **number** hote hain: teen column ki lines 1, 2, 3, 4. Bachcha line se line tak: `grid-column: 1 / 3`. Ya seedha do khaane: `span 2`. Negative number ant se: `1 / -1` poori chaudai.' },
    { title: { en: 'A big first field', hi: 'Bada pehla khaana' }, code: `.a {
  grid-column: 1 / 3;
  grid-row: span 2;
  background: crimson;
}`, html: `<style data-cs>
@layer base {
  .plan { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 60px; gap: 8px; background: #eef4ff; padding: 8px; }
  .plan b { display: grid; place-items: center; background: #1d6fd1; color: white; }
}
</style>
<div class="plan"><b class="a">A</b><b class="b">B</b><b class="c">C</b><b class="d">D</b><b class="e">E</b><b class="f">F</b></div>` },
    { how: { en: 'From line 1 to line 3 are two columns. `span 2` in the rows makes it two high. All others find their places by themselves.', hi: 'Line 1 se line 3 yaani do column. Row mein `span 2` yaani do oonchi. Baaki khud jagah dhoondh lete hain.' } },
    { exercise: { task: { en: 'A goes over the whole width: from the first to the last line (`1 / -1`).', hi: 'A poori chaudai: pehli se aakhri line (`1 / -1`).' }, html: `<style data-cs>
@layer base {
  .plan { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 60px; gap: 8px; background: #eef4ff; padding: 8px; }
  .plan b { display: grid; place-items: center; background: #1d6fd1; color: white; }
}
</style>
<div class="plan"><b class="a">A</b><b class="b">B</b><b class="c">C</b><b class="d">D</b><b class="e">E</b><b class="f">F</b></div>`, starter: '', test: 'return sheet(".a {\\n  grid-column: 1 / -1;\\n}");', solution: `.a {
  grid-column: 1 / -1;
}` } },
    { exercise: { task: { en: 'B is two columns wide, C two rows high (`span`).', hi: 'B do column chauda, C do row ooncha (`span`).' }, html: `<style data-cs>
@layer base {
  .plan { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 60px; gap: 8px; background: #eef4ff; padding: 8px; }
  .plan b { display: grid; place-items: center; background: #1d6fd1; color: white; }
}
</style>
<div class="plan"><b class="a">A</b><b class="b">B</b><b class="c">C</b><b class="d">D</b><b class="e">E</b><b class="f">F</b></div>`, starter: '', test: 'return sheet(".b {\\n  grid-column: span 2;\\n}\\n.c {\\n  grid-row: span 2;\\n}");', solution: `.b {
  grid-column: span 2;
}
.c {
  grid-row: span 2;
}` } },
    { exercise: { task: { en: 'F stands in the first field: column 1, row 1.', hi: 'F pehle khaane mein: column 1, row 1.' }, html: `<style data-cs>
@layer base {
  .plan { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 60px; gap: 8px; background: #eef4ff; padding: 8px; }
  .plan b { display: grid; place-items: center; background: #1d6fd1; color: white; }
}
</style>
<div class="plan"><b class="a">A</b><b class="b">B</b><b class="c">C</b><b class="d">D</b><b class="e">E</b><b class="f">F</b></div>`, starter: '', test: 'return sheet(".f {\\n  grid-column: 1;\\n  grid-row: 1;\\n}");', solution: `.f {
  grid-column: 1;
  grid-row: 1;
}` } },
    { exercise: { task: { en: 'In one line: `grid-area: row-start / column-start / row-end / column-end`. D from row 2, column 2 to row 4, column 4.', hi: 'Ek line mein: `grid-area: row-start / column-start / row-end / column-end`. D row 2, column 2 se row 4, column 4 tak.' }, html: `<style data-cs>
@layer base {
  .plan { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 60px; gap: 8px; background: #eef4ff; padding: 8px; }
  .plan b { display: grid; place-items: center; background: #1d6fd1; color: white; }
}
</style>
<div class="plan"><b class="a">A</b><b class="b">B</b><b class="c">C</b><b class="d">D</b><b class="e">E</b><b class="f">F</b></div>`, starter: '', test: 'return sheet(".d {\\n  grid-area: 2 / 2 / 4 / 4;\\n}");', solution: `.d {
  grid-area: 2 / 2 / 4 / 4;
}` } },
    { exercise: { task: { en: 'Four single names for A: `grid-column-start: 2`, `grid-column-end: 4`, `grid-row-start: 1`, `grid-row-end: 3`.', hi: 'A ke chaar alag naam: `grid-column-start: 2`, `grid-column-end: 4`, `grid-row-start: 1`, `grid-row-end: 3`.' }, html: `<style data-cs>
@layer base {
  .plan { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 60px; gap: 8px; background: #eef4ff; padding: 8px; }
  .plan b { display: grid; place-items: center; background: #1d6fd1; color: white; }
}
</style>
<div class="plan"><b class="a">A</b><b class="b">B</b><b class="c">C</b><b class="d">D</b><b class="e">E</b><b class="f">F</b></div>`, starter: '', test: 'return sheet(".a {\\n  grid-column-start: 2;\\n  grid-column-end: 4;\\n  grid-row-start: 1;\\n  grid-row-end: 3;\\n}");', solution: `.a {
  grid-column-start: 2;
  grid-column-end: 4;
  grid-row-start: 1;
  grid-row-end: 3;
}` } },
    { exercise: { task: { en: 'A and B share the same field, B lies on top: both `grid-area: 1 / 1`, B with `z-index: 1`.', hi: 'A aur B ek hi khaane mein, B upar: dono `grid-area: 1 / 1`, B par `z-index: 1`.' }, html: `<style data-cs>
@layer base {
  .plan { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 60px; gap: 8px; background: #eef4ff; padding: 8px; }
  .plan b { display: grid; place-items: center; background: #1d6fd1; color: white; }
}
</style>
<div class="plan"><b class="a">A</b><b class="b">B</b><b class="c">C</b><b class="d">D</b><b class="e">E</b><b class="f">F</b></div>`, starter: '', test: 'return sheet(".a, .b {\\n  grid-area: 1 / 1;\\n}\\n.b {\\n  z-index: 1;\\n}");', solution: `.a, .b {
  grid-area: 1 / 1;
}
.b {
  z-index: 1;
}` } },
    { exercise: { task: { en: 'Some fields are wide (B and E, `span 2`); the holes should be closed: `grid-auto-flow: dense` for `.plan`.', hi: 'Kuch khaane chaude (B aur E, `span 2`); chhed band hon: `.plan` par `grid-auto-flow: dense`.' }, html: `<style data-cs>
@layer base {
  .plan { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 60px; gap: 8px; background: #eef4ff; padding: 8px; }
  .plan b { display: grid; place-items: center; background: #1d6fd1; color: white; }
}
</style>
<div class="plan"><b class="a">A</b><b class="b">B</b><b class="c">C</b><b class="d">D</b><b class="e">E</b><b class="f">F</b></div>`, starter: '', test: 'return sheet(".plan {\\n  grid-auto-flow: dense;\\n}\\n.b, .e {\\n  grid-column: span 2;\\n}");', solution: `.plan {
  grid-auto-flow: dense;
}
.b, .e {
  grid-column: span 2;
}` } },
    { quiz: [{ q: { en: 'A grid has four columns. Which are the outer lines?', hi: 'Grid mein chaar column. Bahari lines kaunsi?' }, options: [{ en: '0 and 4', hi: '0 aur 4' }, { en: '1 and 4', hi: '1 aur 4' }, { en: '1 and 5', hi: '1 aur 5' }], answer: 2, why: { en: 'There is always one line more than there are columns.', hi: 'Lines column se hamesha ek zyada.' } }] },
  ],
};
