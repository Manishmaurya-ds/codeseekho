export default {
  id: 'flex-wrapping',
  title: { en: 'Break into several lines: flex-wrap', hi: 'Kai lines mein: flex-wrap' },
  blocks: [
    { en: 'Normally Flex squeezes everything into **one** line. `flex-wrap: wrap` allows a new line when there is no more room. `align-content` then arranges the **lines** themselves. `flex-flow` is direction and wrap in one.', hi: 'Normally Flex sab ko **ek** line mein dabata hai. `flex-wrap: wrap` jagah khatam hone par nayi line deta hai. `align-content` phir khud **lines** ko sajata hai. `flex-flow` direction aur wrap ek saath.' },
    { exercise: { task: { en: 'The tags break into lines, with `10px` in all directions.', hi: 'Tags lines mein tooten, har taraf `10px`.' }, html: `<style data-cs>
@layer base {
  .tags { list-style: none; margin: 0; padding: 12px; background: #eef4ff; }
  .tags li { padding: 6px 14px; background: #1d6fd1; color: white; border-radius: 99px; }
}
</style>
<ul class="tags"><li>Tea</li><li>Slow boats</li><li>Mango</li><li>Rain on tin roofs</li><li>Chess</li><li>Night trains</li><li>Cats</li><li>Old radios</li></ul>`, starter: '', test: 'return sheet(".tags {\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 10px;\\n}");', solution: `.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}` } },
    { exercise: { task: { en: '`6px` between the lines, `20px` between the tags of a line: `gap: 6px 20px`.', hi: 'Lines ke beech `6px`, ek line ke tags ke beech `20px`: `gap: 6px 20px`.' }, html: `<style data-cs>
@layer base {
  .tags { list-style: none; margin: 0; padding: 12px; background: #eef4ff; }
  .tags li { padding: 6px 14px; background: #1d6fd1; color: white; border-radius: 99px; }
}
</style>
<ul class="tags"><li>Tea</li><li>Slow boats</li><li>Mango</li><li>Rain on tin roofs</li><li>Chess</li><li>Night trains</li><li>Cats</li><li>Old radios</li></ul>`, starter: '', test: 'return sheet(".tags {\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 6px 20px;\\n}");', solution: `.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 20px;
}` } },
    { exercise: { task: { en: 'The same with two names: `row-gap: 14px`, `column-gap: 8px`; and all lines in the middle.', hi: 'Wahi do naam se: `row-gap: 14px`, `column-gap: 8px`; saari lines beech mein.' }, html: `<style data-cs>
@layer base {
  .tags { list-style: none; margin: 0; padding: 12px; background: #eef4ff; }
  .tags li { padding: 6px 14px; background: #1d6fd1; color: white; border-radius: 99px; }
}
</style>
<ul class="tags"><li>Tea</li><li>Slow boats</li><li>Mango</li><li>Rain on tin roofs</li><li>Chess</li><li>Night trains</li><li>Cats</li><li>Old radios</li></ul>`, starter: '', test: 'return sheet(".tags {\\n  display: flex;\\n  flex-wrap: wrap;\\n  row-gap: 14px;\\n  column-gap: 8px;\\n  justify-content: center;\\n}");', solution: `.tags {
  display: flex;
  flex-wrap: wrap;
  row-gap: 14px;
  column-gap: 8px;
  justify-content: center;
}` } },
    { exercise: { task: { en: 'The box is `300px` high, the lines stand at the bottom: `align-content: flex-end`.', hi: 'Box `300px` ooncha, lines neeche: `align-content: flex-end`.' }, html: `<style data-cs>
@layer base {
  .tags { list-style: none; margin: 0; padding: 12px; background: #eef4ff; }
  .tags li { padding: 6px 14px; background: #1d6fd1; color: white; border-radius: 99px; }
}
</style>
<ul class="tags"><li>Tea</li><li>Slow boats</li><li>Mango</li><li>Rain on tin roofs</li><li>Chess</li><li>Night trains</li><li>Cats</li><li>Old radios</li></ul>`, starter: '', test: 'return sheet(".tags {\\n  display: flex;\\n  flex-wrap: wrap;\\n  height: 300px;\\n  align-content: flex-end;\\n}");', solution: `.tags {
  display: flex;
  flex-wrap: wrap;
  height: 300px;
  align-content: flex-end;
}` } },
    { exercise: { task: { en: 'The first line touches the top, the last the bottom of a `280px` high box: `align-content: space-between`, `gap: 8px`.', hi: 'Pehli line upar, aakhri neeche, box `280px` ooncha: `align-content: space-between`, `gap: 8px`.' }, html: `<style data-cs>
@layer base {
  .tags { list-style: none; margin: 0; padding: 12px; background: #eef4ff; }
  .tags li { padding: 6px 14px; background: #1d6fd1; color: white; border-radius: 99px; }
}
</style>
<ul class="tags"><li>Tea</li><li>Slow boats</li><li>Mango</li><li>Rain on tin roofs</li><li>Chess</li><li>Night trains</li><li>Cats</li><li>Old radios</li></ul>`, starter: '', test: 'return sheet(".tags {\\n  display: flex;\\n  flex-wrap: wrap;\\n  height: 280px;\\n  align-content: space-between;\\n  gap: 8px;\\n}");', solution: `.tags {
  display: flex;
  flex-wrap: wrap;
  height: 280px;
  align-content: space-between;
  gap: 8px;
}` } },
    { exercise: { task: { en: 'New lines are added **above**: `flex-flow: row wrap-reverse`, `gap: 10px`.', hi: 'Nayi lines **upar** judti hain: `flex-flow: row wrap-reverse`, `gap: 10px`.' }, html: `<style data-cs>
@layer base {
  .tags { list-style: none; margin: 0; padding: 12px; background: #eef4ff; }
  .tags li { padding: 6px 14px; background: #1d6fd1; color: white; border-radius: 99px; }
}
</style>
<ul class="tags"><li>Tea</li><li>Slow boats</li><li>Mango</li><li>Rain on tin roofs</li><li>Chess</li><li>Night trains</li><li>Cats</li><li>Old radios</li></ul>`, starter: '', test: 'return sheet(".tags {\\n  display: flex;\\n  flex-flow: row wrap-reverse;\\n  gap: 10px;\\n}");', solution: `.tags {
  display: flex;
  flex-flow: row wrap-reverse;
  gap: 10px;
}` } },
    { exercise: { task: { en: 'New: lines of about the same length instead of one short last line: `flex-wrap: balance`, `gap: 10px`.', hi: 'Naya: aakhri chhoti line ki jagah lagbhag barabar lines: `flex-wrap: balance`, `gap: 10px`.' }, html: `<style data-cs>
@layer base {
  .tags { list-style: none; margin: 0; padding: 12px; background: #eef4ff; }
  .tags li { padding: 6px 14px; background: #1d6fd1; color: white; border-radius: 99px; }
}
</style>
<ul class="tags"><li>Tea</li><li>Slow boats</li><li>Mango</li><li>Rain on tin roofs</li><li>Chess</li><li>Night trains</li><li>Cats</li><li>Old radios</li></ul>`, starter: '', test: 'return sheet(".tags {\\n  display: flex;\\n  flex-wrap: balance;\\n  gap: 10px;\\n}");', solution: `.tags {
  display: flex;
  flex-wrap: balance;
  gap: 10px;
}` } },
  ],
};
