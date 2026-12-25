export default {
  id: 'scroll-distances',
  title: { en: 'All distances around snapping', hi: 'Snap ki saari doori' },
  blocks: [
    { en: '`scroll-margin` is air around a child (only for stopping), `scroll-padding` air inside of the parent. Both exist for every side and in reading direction.', hi: '`scroll-margin` bachche ke charon taraf hawa (sirf rukne ke liye), `scroll-padding` parent ke andar. Dono har side aur padhne ki disha mein.' },
    { exercise: { task: { en: 'Around each child 12 pixels: `scroll-margin: 12px`.', hi: 'Har bachche ke charon taraf 12 pixel: `scroll-margin: 12px`.' }, html: `<style data-cs>
@layer base {
  .film { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; background: #eef4ff; } .film b { flex: 0 0 60%; height: 110px; display: grid; place-items: center; background: #1d6fd1; color: white; scroll-snap-align: start; }
}
</style>
<div class="film"><b>1</b><b>2</b><b>3</b><b>4</b><b>5</b></div>`, starter: '', test: 'return sheet(".film b {\\n  scroll-margin: 12px;\\n}");', solution: `.film b {
  scroll-margin: 12px;
}` } },
    { exercise: { task: { en: 'Single sides: `scroll-margin-left: 20px`, `scroll-margin-right: 8px`, `scroll-margin-bottom: 4px`.', hi: 'Alag sides: `scroll-margin-left: 20px`, `scroll-margin-right: 8px`, `scroll-margin-bottom: 4px`.' }, html: `<style data-cs>
@layer base {
  .film { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; background: #eef4ff; } .film b { flex: 0 0 60%; height: 110px; display: grid; place-items: center; background: #1d6fd1; color: white; scroll-snap-align: start; }
}
</style>
<div class="film"><b>1</b><b>2</b><b>3</b><b>4</b><b>5</b></div>`, starter: '', test: 'return sheet(".film b {\\n  scroll-margin-left: 20px;\\n  scroll-margin-right: 8px;\\n  scroll-margin-bottom: 4px;\\n}");', solution: `.film b {
  scroll-margin-left: 20px;
  scroll-margin-right: 8px;
  scroll-margin-bottom: 4px;
}` } },
    { exercise: { task: { en: 'In reading direction: `scroll-margin-inline: 16px`, `scroll-margin-block: 6px`.', hi: 'Padhne ki disha: `scroll-margin-inline: 16px`, `scroll-margin-block: 6px`.' }, html: `<style data-cs>
@layer base {
  .film { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; background: #eef4ff; } .film b { flex: 0 0 60%; height: 110px; display: grid; place-items: center; background: #1d6fd1; color: white; scroll-snap-align: start; }
}
</style>
<div class="film"><b>1</b><b>2</b><b>3</b><b>4</b><b>5</b></div>`, starter: '', test: 'return sheet(".film b {\\n  scroll-margin-inline: 16px;\\n  scroll-margin-block: 6px;\\n}");', solution: `.film b {
  scroll-margin-inline: 16px;
  scroll-margin-block: 6px;
}` } },
    { exercise: { task: { en: 'Only the start: `scroll-margin-inline-start: 30px`, `scroll-margin-block-start: 10px`; the ends 0: `scroll-margin-inline-end: 0`, `scroll-margin-block-end: 0`.', hi: 'Sirf shuru: `scroll-margin-inline-start: 30px`, `scroll-margin-block-start: 10px`; ant 0: `scroll-margin-inline-end: 0`, `scroll-margin-block-end: 0`.' }, html: `<style data-cs>
@layer base {
  .film { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; background: #eef4ff; } .film b { flex: 0 0 60%; height: 110px; display: grid; place-items: center; background: #1d6fd1; color: white; scroll-snap-align: start; }
}
</style>
<div class="film"><b>1</b><b>2</b><b>3</b><b>4</b><b>5</b></div>`, starter: '', test: 'return sheet(".film b {\\n  scroll-margin-inline-start: 30px;\\n  scroll-margin-block-start: 10px;\\n  scroll-margin-inline-end: 0;\\n  scroll-margin-block-end: 0;\\n}");', solution: `.film b {
  scroll-margin-inline-start: 30px;
  scroll-margin-block-start: 10px;
  scroll-margin-inline-end: 0;
  scroll-margin-block-end: 0;
}` } },
    { exercise: { task: { en: 'The parent: `scroll-padding: 0 24px`.', hi: 'Parent: `scroll-padding: 0 24px`.' }, html: `<style data-cs>
@layer base {
  .film { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; background: #eef4ff; } .film b { flex: 0 0 60%; height: 110px; display: grid; place-items: center; background: #1d6fd1; color: white; scroll-snap-align: start; }
}
</style>
<div class="film"><b>1</b><b>2</b><b>3</b><b>4</b><b>5</b></div>`, starter: '', test: 'return sheet(".film {\\n  scroll-padding: 0 24px;\\n}");', solution: `.film {
  scroll-padding: 0 24px;
}` } },
    { exercise: { task: { en: 'Single sides of the parent: `scroll-padding-right: 10px`, `scroll-padding-bottom: 5px`, and in reading direction `scroll-padding-inline-start: 40px`.', hi: 'Parent ki alag sides: `scroll-padding-right: 10px`, `scroll-padding-bottom: 5px`, padhne ki disha mein `scroll-padding-inline-start: 40px`.' }, html: `<style data-cs>
@layer base {
  .film { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; background: #eef4ff; } .film b { flex: 0 0 60%; height: 110px; display: grid; place-items: center; background: #1d6fd1; color: white; scroll-snap-align: start; }
}
</style>
<div class="film"><b>1</b><b>2</b><b>3</b><b>4</b><b>5</b></div>`, starter: '', test: 'return sheet(".film {\\n  scroll-padding-right: 10px;\\n  scroll-padding-bottom: 5px;\\n  scroll-padding-inline-start: 40px;\\n}");', solution: `.film {
  scroll-padding-right: 10px;
  scroll-padding-bottom: 5px;
  scroll-padding-inline-start: 40px;
}` } },
    { exercise: { task: { en: '`scroll-padding-inline: 20px`, `scroll-padding-block: 8px`.', hi: '`scroll-padding-inline: 20px`, `scroll-padding-block: 8px`.' }, html: `<style data-cs>
@layer base {
  .film { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; background: #eef4ff; } .film b { flex: 0 0 60%; height: 110px; display: grid; place-items: center; background: #1d6fd1; color: white; scroll-snap-align: start; }
}
</style>
<div class="film"><b>1</b><b>2</b><b>3</b><b>4</b><b>5</b></div>`, starter: '', test: 'return sheet(".film {\\n  scroll-padding-inline: 20px;\\n  scroll-padding-block: 8px;\\n}");', solution: `.film {
  scroll-padding-inline: 20px;
  scroll-padding-block: 8px;
}` } },
    { exercise: { task: { en: 'The last three names: `scroll-padding-inline-end: 12px`, `scroll-padding-block-start: 6px`, `scroll-padding-block-end: 6px`.', hi: 'Aakhri teen naam: `scroll-padding-inline-end: 12px`, `scroll-padding-block-start: 6px`, `scroll-padding-block-end: 6px`.' }, html: `<style data-cs>
@layer base {
  .film { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; background: #eef4ff; } .film b { flex: 0 0 60%; height: 110px; display: grid; place-items: center; background: #1d6fd1; color: white; scroll-snap-align: start; }
}
</style>
<div class="film"><b>1</b><b>2</b><b>3</b><b>4</b><b>5</b></div>`, starter: '', test: 'return sheet(".film {\\n  scroll-padding-inline-end: 12px;\\n  scroll-padding-block-start: 6px;\\n  scroll-padding-block-end: 6px;\\n}");', solution: `.film {
  scroll-padding-inline-end: 12px;
  scroll-padding-block-start: 6px;
  scroll-padding-block-end: 6px;
}` } },
  ],
};
