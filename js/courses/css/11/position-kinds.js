export default {
  id: 'position-kinds',
  title: { en: 'Five ways to stand', hi: 'Khade hone ke paanch tareeke' },
  blocks: [
    { en: `| Value | Where is the box? |
|---|---|
| \`static\` | in the normal flow (that is how every box starts) |
| \`relative\` | in the flow, but it can be pushed; and it becomes the **anchor** for its children |
| \`absolute\` | out of the flow, placed inside the next parent that is not \`static\` |
| \`fixed\` | out of the flow, placed in the window, stays while you scroll |
| \`sticky\` | in the flow, until it reaches an edge; then it sticks there |

\`top\`, \`right\`, \`bottom\`, \`left\` say how far from which edge. For \`static\` they do nothing. \`inset\` sets all four at once.`, hi: `| Value | Box kahan? |
|---|---|
| \`static\` | normal flow mein (har box aise hi shuru) |
| \`relative\` | flow mein, par khiskaya ja sakta hai; aur bachchon ka **anchor** ban jaata hai |
| \`absolute\` | flow se bahar, us parent mein jo \`static\` nahi |
| \`fixed\` | flow se bahar, window mein, scroll par bhi wahin |
| \`sticky\` | flow mein, jab tak kinare tak na pahunche; phir chipak jaata hai |

\`top\`, \`right\`, \`bottom\`, \`left\` batate hain kis kinare se kitna door. \`static\` par kuch nahi karte. \`inset\` chaaron ek saath.` },
    { title: { en: 'Pushed, but its place stays empty', hi: 'Khiska hua, par uski jagah khaali' }, code: `.box {
  position: relative;
  left: 40px;
  top: 12px;
}`, html: `<style data-cs>
@layer base {
  .frame { height: 220px; padding: 10px; border: 2px dashed #7b93b8; }
  .box { width: 90px; padding: 14px; background: #ffcf5c; }
}
</style>
<div class="frame">
  <p>Text before</p>
  <div class="box">Box</div>
  <p>Text after</p>
</div>` },
    { how: { en: 'The box moves 40 to the right and 12 down. The texts do not notice: they still leave room at the old place.', hi: 'Box 40 right, 12 neeche. Text ko pata nahi chalta: purani jagah khaali chhodte hain.' } },
    { exercise: { task: { en: '`.frame` becomes the anchor (`relative`), `.box` stands in its corner bottom right, 10 pixels from both edges.', hi: '`.frame` anchor bane (`relative`), `.box` uske neeche right kone mein, dono kinaron se 10 pixel.' }, html: `<style data-cs>
@layer base {
  .frame { height: 220px; padding: 10px; border: 2px dashed #7b93b8; }
  .box { width: 90px; padding: 14px; background: #ffcf5c; }
}
</style>
<div class="frame">
  <p>Text before</p>
  <div class="box">Box</div>
  <p>Text after</p>
</div>`, starter: '', test: 'return sheet(".frame {\\n  position: relative;\\n}\\n.box {\\n  position: absolute;\\n  right: 10px;\\n  bottom: 10px;\\n}");', solution: `.frame {
  position: relative;
}
.box {
  position: absolute;
  right: 10px;
  bottom: 10px;
}` } },
    { exercise: { task: { en: 'The box stands exactly in the middle of the frame: `absolute`, `inset: 0`, `margin: auto`, height `50px`.', hi: 'Box frame ke bilkul beech: `absolute`, `inset: 0`, `margin: auto`, height `50px`.' }, html: `<style data-cs>
@layer base {
  .frame { height: 220px; padding: 10px; border: 2px dashed #7b93b8; }
  .box { width: 90px; padding: 14px; background: #ffcf5c; }
}
</style>
<div class="frame">
  <p>Text before</p>
  <div class="box">Box</div>
  <p>Text after</p>
</div>`, starter: '', test: 'return sheet(".frame {\\n  position: relative;\\n}\\n.box {\\n  position: absolute;\\n  inset: 0;\\n  margin: auto;\\n  height: 50px;\\n}");', solution: `.frame {
  position: relative;
}
.box {
  position: absolute;
  inset: 0;
  margin: auto;
  height: 50px;
}` } },
    { exercise: { task: { en: 'The old way to the middle: `left: 50%`, `top: 50%`, and back by half of itself: `translate: -50% -50%`.', hi: 'Beech ka purana raasta: `left: 50%`, `top: 50%`, aur apne aadhe se wapas: `translate: -50% -50%`.' }, html: `<style data-cs>
@layer base {
  .frame { height: 220px; padding: 10px; border: 2px dashed #7b93b8; }
  .box { width: 90px; padding: 14px; background: #ffcf5c; }
}
</style>
<div class="frame">
  <p>Text before</p>
  <div class="box">Box</div>
  <p>Text after</p>
</div>`, starter: '', test: 'return sheet(".frame {\\n  position: relative;\\n}\\n.box {\\n  position: absolute;\\n  left: 50%;\\n  top: 50%;\\n  translate: -50% -50%;\\n}");', solution: `.frame {
  position: relative;
}
.box {
  position: absolute;
  left: 50%;
  top: 50%;
  translate: -50% -50%;
}` } },
    { exercise: { task: { en: 'The box covers the whole frame like a curtain: width `auto`, `inset: 0`.', hi: 'Box parde ki tarah poora frame dhake: width `auto`, `inset: 0`.' }, html: `<style data-cs>
@layer base {
  .frame { height: 220px; padding: 10px; border: 2px dashed #7b93b8; }
  .box { width: 90px; padding: 14px; background: #ffcf5c; }
}
</style>
<div class="frame">
  <p>Text before</p>
  <div class="box">Box</div>
  <p>Text after</p>
</div>`, starter: '', test: 'return sheet(".frame {\\n  position: relative;\\n}\\n.box {\\n  position: absolute;\\n  inset: 0;\\n  width: auto;\\n}");', solution: `.frame {
  position: relative;
}
.box {
  position: absolute;
  inset: 0;
  width: auto;
}` } },
    { exercise: { task: { en: '`inset` with four values goes clockwise: 20 from the top, 30 from the right, 40 from the bottom, 50 from the left, width `auto`.', hi: '`inset` chaar value, ghadi ki disha: upar 20, right 30, neeche 40, left 50, width `auto`.' }, html: `<style data-cs>
@layer base {
  .frame { height: 220px; padding: 10px; border: 2px dashed #7b93b8; }
  .box { width: 90px; padding: 14px; background: #ffcf5c; }
}
</style>
<div class="frame">
  <p>Text before</p>
  <div class="box">Box</div>
  <p>Text after</p>
</div>`, starter: '', test: 'return sheet(".frame {\\n  position: relative;\\n}\\n.box {\\n  position: absolute;\\n  inset: 20px 30px 40px 50px;\\n  width: auto;\\n}");', solution: `.frame {
  position: relative;
}
.box {
  position: absolute;
  inset: 20px 30px 40px 50px;
  width: auto;
}` } },
    { exercise: { task: { en: 'Pushed relative: 25 to the **left** (`right: 25px`) and 15 up (`bottom: 15px`).', hi: 'Relative khiska: 25 **left** (`right: 25px`), 15 upar (`bottom: 15px`).' }, html: `<style data-cs>
@layer base {
  .frame { height: 220px; padding: 10px; border: 2px dashed #7b93b8; }
  .box { width: 90px; padding: 14px; background: #ffcf5c; }
}
</style>
<div class="frame">
  <p>Text before</p>
  <div class="box">Box</div>
  <p>Text after</p>
</div>`, starter: '', test: 'return sheet(".box {\\n  position: relative;\\n  right: 25px;\\n  bottom: 15px;\\n}");', solution: `.box {
  position: relative;
  right: 25px;
  bottom: 15px;
}` } },
    { exercise: { task: { en: 'With the reading direction: `inset-inline-end: 10px` and `inset-block-start: 10px`, absolute in the frame.', hi: 'Padhne ki disha se: `inset-inline-end: 10px`, `inset-block-start: 10px`, frame mein absolute.' }, html: `<style data-cs>
@layer base {
  .frame { height: 220px; padding: 10px; border: 2px dashed #7b93b8; }
  .box { width: 90px; padding: 14px; background: #ffcf5c; }
}
</style>
<div class="frame">
  <p>Text before</p>
  <div class="box">Box</div>
  <p>Text after</p>
</div>`, starter: '', test: 'return sheet(".frame {\\n  position: relative;\\n}\\n.box {\\n  position: absolute;\\n  inset-inline-end: 10px;\\n  inset-block-start: 10px;\\n}");', solution: `.frame {
  position: relative;
}
.box {
  position: absolute;
  inset-inline-end: 10px;
  inset-block-start: 10px;
}` } },
    { exercise: { task: { en: '`inset-inline: 20px` (both ends of the line) and `inset-block: 40px`, width `auto`.', hi: '`inset-inline: 20px` (line ke dono sire), `inset-block: 40px`, width `auto`.' }, html: `<style data-cs>
@layer base {
  .frame { height: 220px; padding: 10px; border: 2px dashed #7b93b8; }
  .box { width: 90px; padding: 14px; background: #ffcf5c; }
}
</style>
<div class="frame">
  <p>Text before</p>
  <div class="box">Box</div>
  <p>Text after</p>
</div>`, starter: '', test: 'return sheet(".frame {\\n  position: relative;\\n}\\n.box {\\n  position: absolute;\\n  inset-inline: 20px;\\n  inset-block: 40px;\\n  width: auto;\\n}");', solution: `.frame {
  position: relative;
}
.box {
  position: absolute;
  inset-inline: 20px;
  inset-block: 40px;
  width: auto;
}` } },
    { exercise: { task: { en: '`inset-inline-start: 0` and `inset-block-end: 0`: the corner where the line starts, at the bottom.', hi: '`inset-inline-start: 0`, `inset-block-end: 0`: line ki shuruaat wala neeche ka kona.' }, html: `<style data-cs>
@layer base {
  .frame { height: 220px; padding: 10px; border: 2px dashed #7b93b8; }
  .box { width: 90px; padding: 14px; background: #ffcf5c; }
}
</style>
<div class="frame">
  <p>Text before</p>
  <div class="box">Box</div>
  <p>Text after</p>
</div>`, starter: '', test: 'return sheet(".frame {\\n  position: relative;\\n}\\n.box {\\n  position: absolute;\\n  inset-inline-start: 0;\\n  inset-block-end: 0;\\n}");', solution: `.frame {
  position: relative;
}
.box {
  position: absolute;
  inset-inline-start: 0;
  inset-block-end: 0;
}` } },
    { quiz: [{ q: { en: 'An absolute box jumps to the corner of the whole page instead of the card. What did you forget?', hi: 'Absolute box card ki jagah poore page ke kone mein chala gaya. Kya bhoole?' }, options: [{ en: '`z-index` on the box', hi: 'Box par `z-index`' }, { en: '`position: relative` on the card', hi: 'Card par `position: relative`' }, { en: '`float` on the card', hi: 'Card par `float`' }], answer: 1, why: { en: 'Without an anchor among the parents, the page itself is the anchor.', hi: 'Parents mein anchor na ho to page khud anchor.' } }] },
  ],
};
