export default {
  id: 'up-and-down',
  title: { en: 'Up and down in the line', hi: 'Line mein upar aur neeche' },
  blocks: [
    { en: 'Pictures, small signs and table cells stand on a line. `vertical-align` says how high. Remember: it works for things **inside a line** (and in table cells), not for boxes. For boxes there is Flex and Grid.', hi: 'Pictures, chhote nishaan aur table cells ek line par khade hote hain. `vertical-align` batata hai kitna oopar. Yaad rakho: ye **line ke andar** ki cheezon (aur table cells) ke liye hai, box ke liye nahi. Box ke liye Flex aur Grid.' },
    { title: { en: 'A picture in the middle of the line, numbers above and below', hi: 'Line ke beech picture, upar aur neeche number' }, code: `img { vertical-align: middle; }
.hoch { vertical-align: super; }
.tief { vertical-align: sub; }`, html: `<style data-cs>
@layer base {
  p { font-size: 24px; background: #eef4ff; padding: 10px; }
  b { font-size: 14px; }
}
</style>
<p>Pay <img src="pics/logo.svg" alt="" width="60"> here, x<b class="hoch">2</b> or H<b class="tief">2</b>O.</p>` },
    { how: { en: `1. The picture stands with its middle at the middle of the small letters.
2. \`super\` lifts, \`sub\` lowers.`, hi: `1. Picture ka beech chhote aksharon ke beech par.
2. \`super\` uthata hai, \`sub\` neeche karta hai.` } },
    { exercise: { task: { en: 'The picture stands with its foot on the bottom of the line (`text-bottom`).', hi: 'Picture ka pair text ke neeche wale kinare par (`text-bottom`).' }, html: `<style data-cs>
@layer base {
  p { font-size: 24px; background: #eef4ff; padding: 10px; }
  b { font-size: 14px; }
}
</style>
<p>Pay <img src="pics/logo.svg" alt="" width="60"> here, x<b class="hoch">2</b> or H<b class="tief">2</b>O.</p>`, starter: '', test: 'return sheet("img {\\n  vertical-align: text-bottom;\\n}");', solution: `img {
  vertical-align: text-bottom;
}` } },
    { exercise: { task: { en: 'The picture hangs from the top of the letters (`text-top`), the number `.hoch` stands 12 pixels higher.', hi: 'Picture aksharon ke upar se latke (`text-top`), number `.hoch` 12 pixel oopar.' }, html: `<style data-cs>
@layer base {
  p { font-size: 24px; background: #eef4ff; padding: 10px; }
  b { font-size: 14px; }
}
</style>
<p>Pay <img src="pics/logo.svg" alt="" width="60"> here, x<b class="hoch">2</b> or H<b class="tief">2</b>O.</p>`, starter: '', test: 'return sheet("img {\\n  vertical-align: text-top;\\n}\\n.hoch {\\n  vertical-align: 12px;\\n}");', solution: `img {
  vertical-align: text-top;
}
.hoch {
  vertical-align: 12px;
}` } },
    { exercise: { task: { en: 'The picture stands on the normal line (`baseline`), `.tief` sinks by a third of the letter height (`-0.3em`).', hi: 'Picture normal line par (`baseline`), `.tief` akshar ki height ke `-0.3em` neeche.' }, html: `<style data-cs>
@layer base {
  p { font-size: 24px; background: #eef4ff; padding: 10px; }
  b { font-size: 14px; }
}
</style>
<p>Pay <img src="pics/logo.svg" alt="" width="60"> here, x<b class="hoch">2</b> or H<b class="tief">2</b>O.</p>`, starter: '', test: 'return sheet("img {\\n  vertical-align: baseline;\\n}\\n.tief {\\n  vertical-align: -0.3em;\\n}");', solution: `img {
  vertical-align: baseline;
}
.tief {
  vertical-align: -0.3em;
}` } },
    { exercise: { task: { en: 'In the table: `.up` at the top, `.mid` in the middle, `.low` at the foot of the cell.', hi: 'Table mein: `.up` upar, `.mid` beech, `.low` cell ke neeche.' }, html: `<style data-cs>
@layer base {
  td { border: 1px solid #7b93b8; padding: 10px; }
}
</style>
<table><tr><td class="tall">A tall<br>cell with<br>three lines</td><td class="up">Up</td><td class="mid">Middle</td><td class="low">Low</td></tr></table>`, starter: '', test: 'return sheet(".up {\\n  vertical-align: top;\\n}\\n.mid {\\n  vertical-align: middle;\\n}\\n.low {\\n  vertical-align: bottom;\\n}");', solution: `.up {
  vertical-align: top;
}
.mid {
  vertical-align: middle;
}
.low {
  vertical-align: bottom;
}` } },
    { quiz: [{ q: { en: 'You want a box in the middle of the screen and write `vertical-align: middle`. Nothing happens. Why?', hi: 'Box ko screen ke beech lana hai, `vertical-align: middle` likha. Kuch nahi hua. Kyun?' }, options: [{ en: 'It works only inside a line of text or in a table cell', hi: 'Ye sirf text ki line ya table cell mein chalta hai' }, { en: 'The box needs a `height`', hi: 'Box ko `height` chahiye' }, { en: 'You need `!important`', hi: '`!important` chahiye' }], answer: 0, why: { en: 'For boxes use Flex or Grid: `display: grid; place-items: center`.', hi: 'Box ke liye Flex ya Grid: `display: grid; place-items: center`.' } }] },
    { en: 'A box with several lines can stand on its first or on its last line: `baseline-source: first` or `last`.', hi: 'Kai line wala box apni pehli ya aakhri line par khada ho sakta hai: `baseline-source: first` ya `last`.' },
    { exercise: { task: { en: 'The word `Total` stands next to the **last** line of `.sum`: `baseline-source` for `.sum`.', hi: 'Shabd `Total` `.sum` ki **aakhri** line ke barabar: `.sum` par `baseline-source`.' }, html: `<style data-cs>
@layer base {
  .sum { display: inline-block; background: #fff0c2; padding: 6px; }
}
</style>
<p>Total <span class="sum">Tea 20<br>Bread 40<br>= 60</span></p>`, starter: '', test: 'return sheet(".sum {\\n  baseline-source: last;\\n}");', solution: `.sum {
  baseline-source: last;
}` } },
    { exercise: { task: { en: 'Now next to the first line.', hi: 'Ab pehli line ke barabar.' }, html: `<style data-cs>
@layer base {
  .sum { display: inline-block; background: #fff0c2; padding: 6px; }
}
</style>
<p>Total <span class="sum">Tea 20<br>Bread 40<br>= 60</span></p>`, starter: '', test: 'return sheet(".sum {\\n  baseline-source: first;\\n}");', solution: `.sum {
  baseline-source: first;
}` } },
  ],
};
