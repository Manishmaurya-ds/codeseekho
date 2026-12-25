export default {
  id: 'component-selectors',
  title: { en: 'Selectors for own elements', hi: 'Apne elements ke selectors' },
  blocks: [
    { en: `Web components are elements that somebody has built: \`<rating-stars>\`. Their inside is closed: normal rules do not get in. These selectors are the doors.

| Selector | Where you write it | Whom it chooses |
|---|---|---|
| \`:host\` | inside | the element itself |
| \`:host(.big)\` | inside | the element itself, if it has the class \`big\` |
| \`::slotted(b)\` | inside | a \`<b>\` that was put in from outside |
| \`::part(star)\` | outside | the inner element with \`part="star"\` |
| \`:state(rated)\` | both | the element while its own state \`rated\` is on |
| \`:defined\` | outside | elements that the browser knows by now |`, hi: `Web components wo elements jo kisi ne banaye: \`<rating-stars>\`. Andar band hota hai: normal rules andar nahi jaate. Ye selectors darwaze hain.

| Selector | Kahan likhte ho | Kise chunta hai |
|---|---|---|
| \`:host\` | andar | element khud |
| \`:host(.big)\` | andar | element khud, agar class \`big\` hai |
| \`::slotted(b)\` | andar | \`<b>\` jo bahar se andar rakha |
| \`::part(star)\` | bahar | andar ka element jiska \`part="star"\` |
| \`:state(rated)\` | dono | element jab uski apni state \`rated\` chalu |
| \`:defined\` | bahar | elements jinhe browser ab jaanta hai |` },
    { exercise: { task: { en: 'From outside: the part `sign` of the `price-tag` is `crimson` and `28px` big.', hi: 'Bahar se: `price-tag` ka part `sign` `crimson` aur `28px`.' }, html: `<price-tag><template shadowrootmode="open"><style>:host { display: inline-block; padding: 10px; background: #fff0c2; } ::slotted(b) { color: maroon; }</style><span part="sign">₹</span> <slot></slot></template><b>350</b></price-tag>
<not-ready>I am not defined yet.</not-ready>
<p>A normal text.</p>`, starter: '', test: 'return ck(["loose",["src:/price-tag::part\\\\(\\\\s*sign\\\\s*\\\\)/","Use price-tag::part(sign)","price-tag::part(sign) use karo"],"rule:price-tag::part(sign){color: crimson; font-size: 28px}"]);', solution: `price-tag::part(sign) {
  color: crimson;
  font-size: 28px;
}` } },
    { exercise: { task: { en: 'Elements that are not defined yet (`:not(:defined)`) are half invisible: `opacity: 0.4`.', hi: 'Jo elements abhi define nahi (`:not(:defined)`) aadhe gayab: `opacity: 0.4`.' }, html: `<price-tag><template shadowrootmode="open"><style>:host { display: inline-block; padding: 10px; background: #fff0c2; } ::slotted(b) { color: maroon; }</style><span part="sign">₹</span> <slot></slot></template><b>350</b></price-tag>
<not-ready>I am not defined yet.</not-ready>
<p>A normal text.</p>`, starter: '', test: 'return sheet(":not(:defined) {\\n  opacity: 0.4;\\n}",1) && ck(["loose",["src:/:defined/","Use :defined",":defined use karo"]]);', solution: `:not(:defined) {
  opacity: 0.4;
}` } },
    { exercise: { task: { en: 'Write the inside styles of such an element: `:host` is `inline-block` with a `2px solid teal` border, `:host(.big)` has `font-size: 30px`, and a `b` that was put in (`::slotted(b)`) is `teal`.', hi: 'Aise element ke andar ke styles likho: `:host` `inline-block`, `2px solid teal` border, `:host(.big)` `font-size: 30px`, aur andar rakha `b` (`::slotted(b)`) `teal`.' }, html: `<price-tag><template shadowrootmode="open"><style>:host { display: inline-block; padding: 10px; background: #fff0c2; } ::slotted(b) { color: maroon; }</style><span part="sign">₹</span> <slot></slot></template><b>350</b></price-tag>
<not-ready>I am not defined yet.</not-ready>
<p>A normal text.</p>`, starter: '', test: 'return ck(["loose","rule::host{display: inline-block; border: 2px solid teal}","rule::host(.big){font-size: 30px}","rule:::slotted(b){color: teal}"]);', solution: `:host {
  display: inline-block;
  border: 2px solid teal;
}
:host(.big) {
  font-size: 30px;
}
::slotted(b) {
  color: teal;
}` } },
    { exercise: { task: { en: 'A checkbox of your own shows its state: `my-box:state(on)` has the background `seagreen`.', hi: 'Tumhara apna checkbox apni state dikhaye: `my-box:state(on)` ka background `seagreen`.' }, html: `<price-tag><template shadowrootmode="open"><style>:host { display: inline-block; padding: 10px; background: #fff0c2; } ::slotted(b) { color: maroon; }</style><span part="sign">₹</span> <slot></slot></template><b>350</b></price-tag>
<not-ready>I am not defined yet.</not-ready>
<p>A normal text.</p>`, starter: '', test: 'return sheet("my-box:state(on) {\\n  background: seagreen;\\n}");', solution: `my-box:state(on) {
  background: seagreen;
}` } },
    { exercise: { task: { en: 'In a dark page (`:host-context(.dark)`) the element gets `white` letters.', hi: 'Dark page mein (`:host-context(.dark)`) element ke akshar `white`.' }, html: `<price-tag><template shadowrootmode="open"><style>:host { display: inline-block; padding: 10px; background: #fff0c2; } ::slotted(b) { color: maroon; }</style><span part="sign">₹</span> <slot></slot></template><b>350</b></price-tag>
<not-ready>I am not defined yet.</not-ready>
<p>A normal text.</p>`, starter: '', test: 'return ck(["loose","rule::host-context(.dark){color: white}"]);', solution: `:host-context(.dark) {
  color: white;
}` } },
  ],
};
