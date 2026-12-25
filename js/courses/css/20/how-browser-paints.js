export default {
  id: 'how-browser-paints',
  title: { en: 'From text to pixels: how a browser works', hi: 'Text se pixel tak: browser kaise kaam karta hai' },
  blocks: [
    { en: `Every page takes the same five steps:

1. **Read** the HTML and the CSS.
2. **Style**: which rule wins for which element?
3. **Layout**: how large is every box, and where does it stand?
4. **Paint**: colours, letters, shadows.
5. **Composite**: layers are put on top of each other, like sheets of glass.

If a value changes, the browser repeats only what it must. That is why some animations are smooth and others stutter.`, hi: `Har page paanch kadam leta hai:

1. HTML aur CSS **padhna**.
2. **Style**: kis element par kaunsa rule jeeta?
3. **Layout**: har box kitna bada, kahan?
4. **Paint**: rang, akshar, shadow.
5. **Composite**: layers ek doosre par, kaanch ki sheet jaise.

Value badle to browser sirf zaroori kadam dohrata hai. Isliye kuch animation smooth hoti hain, kuch atakti hain.` },
    { en: `| You change | The browser repeats | Good to animate? |
|---|---|---|
| \`width\`, \`height\`, \`top\`, \`margin\`, \`font-size\` | layout, paint, composite | no |
| \`color\`, \`background\`, \`box-shadow\` | paint, composite | small things only |
| \`transform\`, \`translate\`, \`scale\`, \`rotate\`, \`opacity\` | composite only | yes |`, hi: `| Kya badla | Browser kya dohrata hai | Animate karna theek? |
|---|---|---|
| \`width\`, \`height\`, \`top\`, \`margin\`, \`font-size\` | layout, paint, composite | nahi |
| \`color\`, \`background\`, \`box-shadow\` | paint, composite | sirf chhoti cheezein |
| \`transform\`, \`translate\`, \`scale\`, \`rotate\`, \`opacity\` | sirf composite | haan |` },
    { exercise: { task: { en: 'This card jumps up with `top` and makes the browser count again. Say the same with `translate`: on hover `0 -10px`, and `translate` changes in `0.3s`.', hi: 'Ye card `top` se uchhalta hai, browser ko dobara ginna padta hai. Wahi `translate` se: hover par `0 -10px`, `translate` `0.3s` mein.' }, html: `<style data-cs>
@layer base {
  .card { position: relative; display: inline-block; background: white; } .bar { width: 260px; height: 14px; background: #e3e7f0; margin-top: 30px; } .bar i { display: block; height: 100%; background: #3a5bd9; }
}
</style>
<a class="card" href="#x"><img src="photos/hills.jpg" alt="Hills" width="220"><b>Two passes</b></a><div class="bar"><i></i></div>`, starter: `.card {
  top: 0;
  transition: top 0.3s;
}
.card:hover {
  top: -10px;
}`, test: 'return sheet(".card {\\n  transition: translate 0.3s;\\n}\\n.card:hover {\\n  translate: 0 -10px;\\n}") && ck(["loose",["!src:/top/","Remove top: it makes the browser measure again","top hatao: usse browser dobara naapta hai"]]);', solution: `.card {
  transition: translate 0.3s;
}
.card:hover {
  translate: 0 -10px;
}` } },
    { exercise: { task: { en: 'A bar that grows with `width` is expensive. Grow it with `scale`: `.bar i` begins at the left (`transform-origin: left`) and the animation `fill 2s` goes from `scale: 0 1`.', hi: '`width` se badhne wali bar mehngi hai. `scale` se badhao: `.bar i` left se (`transform-origin: left`), animation `fill 2s`, `scale: 0 1` se.' }, html: `<style data-cs>
@layer base {
  .card { position: relative; display: inline-block; background: white; } .bar { width: 260px; height: 14px; background: #e3e7f0; margin-top: 30px; } .bar i { display: block; height: 100%; background: #3a5bd9; }
}
</style>
<a class="card" href="#x"><img src="photos/hills.jpg" alt="Hills" width="220"><b>Two passes</b></a><div class="bar"><i></i></div>`, starter: '', test: 'return sheet(".bar i {\\n  transform-origin: left;\\n  animation: fill 2s;\\n}\\n@keyframes fill {\\n  from {\\n    scale: 0 1;\\n  }\\n}");', solution: `.bar i {
  transform-origin: left;
  animation: fill 2s;
}
@keyframes fill {
  from {
    scale: 0 1;
  }
}` } },
    { quiz: [{ q: { en: 'Which change needs no new layout and no new paint?', hi: 'Kaunsa badlav na layout maange, na paint?' }, options: ['`margin-left: 40px`', '`translate: 40px 0`', '`font-size: 40px`'], answer: 1, why: { en: '`translate` only moves a finished layer.', hi: '`translate` sirf bani hui layer khiskata hai.' } }, { q: { en: 'A shadow should fade in on 200 cards. What is cheapest?', hi: '200 cards par shadow dheere aaye. Sabse sasta?' }, options: [{ en: 'Animate `box-shadow`', hi: '`box-shadow` animate karo' }, { en: 'Paint the shadow on `::after` and animate its `opacity`', hi: 'Shadow `::after` par, aur uski `opacity` animate' }, { en: 'Animate `height`', hi: '`height` animate karo' }], answer: 1, why: { en: 'The shadow is painted once, then only its layer becomes visible.', hi: 'Shadow ek baar paint hoti hai, phir sirf layer dikhti hai.' } }] },
  ],
};
