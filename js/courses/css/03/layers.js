export default {
  id: 'layers',
  title: { en: 'Order without fighting: @layer', hi: 'Bina ladai ke order: @layer' },
  blocks: [
    { en: '`@layer` puts rules into drawers. The order of the drawers decides, **not** the weight of the selectors: a light rule in a later drawer beats a heavy one in an earlier drawer. That ends most fights in big projects.', hi: '`@layer` rules ko daraazon mein rakhta hai. Daraaz ka order tay karta hai, selector ka wazan **nahi**: baad ki daraaz ka halka rule pehle ki daraaz ke bhaari rule ko haraata hai. Bade projects ki zyadatar ladai yahin khatam.' },
    { title: { en: 'Three drawers, and the order is fixed in the first line', hi: 'Teen daraaz, order pehli line mein tay' }, code: `@layer reset, base, parts;

@layer base {
  #page a { color: royalblue; }
}

@layer parts {
  .button { color: white; background: crimson; padding: 10px 20px; }
}`, html: '<main id="page"><a class="button" href="#x">Book a seat</a> <a href="#y">Only a link</a></main>' },
    { how: { en: `1. The first line names the drawers from weak to strong.
2. \`#page a\` weighs 1-0-1, \`.button\` only 0-1-0. But \`parts\` comes after \`base\`, so the button is white.
3. Rules **outside** of all layers are stronger than every layer.`, hi: `1. Pehli line daraazon ke naam, kamzor se takatwar.
2. \`#page a\` ka wazan 1-0-1, \`.button\` ka sirf 0-1-0. Par \`parts\` \`base\` ke baad hai, isliye button white.
3. Jo rules kisi layer mein **nahi**, wo har layer se takatwar.` } },
    { exercise: { task: { en: 'Two layers, `base` then `theme` (name both in the first line). In `base`: `#page a` is `gray`. In `theme`: `a` is `teal`.', hi: 'Do layer, `base` phir `theme` (dono pehli line mein). `base` mein: `#page a` `gray`. `theme` mein: `a` `teal`.' }, html: '<main id="page"><a class="button" href="#x">Book a seat</a> <a href="#y">Only a link</a></main>', starter: '', test: `return sheet("@layer base, theme;\\n@layer base {\\n  #page a { color: gray; }\\n}\\n@layer theme {\\n  a { color: teal; }\\n}") && ck(["loose",["js:getComputedStyle($('a')).color === 'rgb(0, 128, 128)'","The links should be teal","Links teal hone chahiye"]]);`, solution: `@layer base, theme;
@layer base {
  #page a { color: gray; }
}
@layer theme {
  a { color: teal; }
}` } },
    { exercise: { task: { en: 'The links should be `green`, but they are red. Change **only the first line**.', hi: 'Links `green` hone chahiye, par laal hain. **Sirf pehli line** badlo.' }, html: '<main id="page"><a class="button" href="#x">Book a seat</a> <a href="#y">Only a link</a></main>', starter: `@layer theme, base;
@layer base { a { color: red; } }
@layer theme { a { color: green; } }`, test: `return ck(["loose",["js:getComputedStyle($('a')).color === 'rgb(0, 128, 0)' && /@layer base[\\\\s\\\\S]*red/.test(SRC)","The links should be green, only by the order of the layers","Links green hon, sirf layers ke order se"]]);`, solution: `@layer base, theme;
@layer base { a { color: red; } }
@layer theme { a { color: green; } }` } },
    { exercise: { task: { en: 'A file of somebody else goes into a layer when it is loaded: `@import url("shop.css") layer(shop);`. Below it, without a layer, `.button` is `purple`.', hi: 'Kisi aur ki file load hote waqt layer mein: `@import url("shop.css") layer(shop);`. Neeche, bina layer, `.button` `purple`.' }, html: '<main id="page"><a class="button" href="#x">Book a seat</a> <a href="#y">Only a link</a></main>', starter: '', test: 'return sheet("@import url(\\"shop.css\\") layer(shop);\\n.button {\\n  color: purple;\\n}");', solution: `@import url("shop.css") layer(shop);
.button {
  color: purple;
}` } },
    { exercise: { task: { en: 'Layers can stand in each other: write the layer `parts.buttons` with `.button` in `background: gold`.', hi: 'Layer ke andar layer: `parts.buttons` layer mein `.button` ka `background: gold`.' }, html: '<main id="page"><a class="button" href="#x">Book a seat</a> <a href="#y">Only a link</a></main>', starter: '', test: 'return sheet("@layer parts.buttons {\\n  .button { background: gold; }\\n}");', solution: `@layer parts.buttons {
  .button { background: gold; }
}` } },
    { exercise: { task: { en: 'In the layer `theme` the button is `red`; but for `.button:hover` go back to what the layers before say: `background: revert-layer`.', hi: '`theme` layer mein button `red`; par `.button:hover` par pehle ki layers wali baat: `background: revert-layer`.' }, html: '<main id="page"><a class="button" href="#x">Book a seat</a> <a href="#y">Only a link</a></main>', starter: '', test: 'return sheet("@layer theme {\\n  .button { background: red; }\\n  .button:hover { background: revert-layer; }\\n}");', solution: `@layer theme {
  .button { background: red; }
  .button:hover { background: revert-layer; }
}` } },
    { quiz: [{ q: { en: 'A rule stands outside of all layers, another one in the last layer. Both hit the same element. Who wins?', hi: 'Ek rule sab layers ke bahar, doosra aakhri layer mein. Dono same element par. Kaun jeetega?' }, options: [{ en: 'The one outside', hi: 'Bahar wala' }, { en: 'The one in the last layer', hi: 'Aakhri layer wala' }, { en: 'The heavier one', hi: 'Jo bhaari ho' }], answer: 0, why: { en: 'Unlayered rules are the strongest normal rules.', hi: 'Bina layer ke rules normal rules mein sabse takatwar.' } }] },
  ],
};
