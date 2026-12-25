export default {
  id: 'shadow-dom-css',
  title: { en: 'Styles with walls: Shadow DOM', hi: 'Deewar wali styles: Shadow DOM' },
  blocks: [
    { en: `A web component can have a wall around it: CSS from outside does not come in, CSS from inside does not go out. There are four doors:

| Door | For whom |
|---|---|
| variables \`--x\` | come through the wall by themselves |
| \`:host\`, \`:host(.big)\` | from inside: the element itself |
| \`::slotted(p)\` | from inside: what the page has put in |
| \`::part(name)\` | from outside: parts that got \`part="name"\` |`, hi: `Web component ke chaaro taraf deewar ho sakti hai: bahar ki CSS andar nahi, andar ki bahar nahi. Chaar darwaze:

| Darwaza | Kiske liye |
|---|---|
| variables \`--x\` | deewar ke paar khud aate hain |
| \`:host\`, \`:host(.big)\` | andar se: element khud |
| \`::slotted(p)\` | andar se: jo page ne daala |
| \`::part(name)\` | bahar se: jinke paas \`part="name"\` |` },
    { exercise: { task: { en: 'From outside: the tag turns `#dcf5ea` through its variable `--tag`.', hi: 'Bahar se: tag apne variable `--tag` se `#dcf5ea` ho.' }, html: '<price-tag><template shadowrootmode="open"><style>:host { display: inline-block; padding: 14px; background: var(--tag, #fff3d6); } b { font: 800 26px system-ui; }</style><b part="sum">₹350</b><slot></slot></template><i>today</i></price-tag>', starter: '', test: `return ck(["loose",["js:getComputedStyle($('price-tag')).backgroundColor === 'rgb(220, 245, 234)'","price-tag { --tag: #dcf5ea; }","price-tag { --tag: #dcf5ea; }"]]);`, solution: `price-tag {
  --tag: #dcf5ea;
}` } },
    { exercise: { task: { en: 'From outside: the part `sum` is `crimson`.', hi: 'Bahar se: hissa `sum` `crimson`.' }, html: '<price-tag><template shadowrootmode="open"><style>:host { display: inline-block; padding: 14px; background: var(--tag, #fff3d6); } b { font: 800 26px system-ui; }</style><b part="sum">₹350</b><slot></slot></template><i>today</i></price-tag>', starter: '', test: `return ck(["loose",["js:getComputedStyle($('price-tag').shadowRoot.querySelector('b')).color === 'rgb(220, 20, 60)'","price-tag::part(sum) { color: crimson; }","price-tag::part(sum) { color: crimson; }"]]);`, solution: `price-tag::part(sum) {
  color: crimson;
}` } },
    { exercise: { task: { en: 'Try the wall: `b { color: teal; }` outside does **not** reach the price. Prove it: write this rule, and additionally the `i` (it belongs to the page) in `teal`.', hi: 'Deewar aazmao: bahar ka `b { color: teal; }` price tak **nahi** pahunchta. Saabit karo: ye rule likho, aur `i` (page ka hai) `teal`.' }, html: '<price-tag><template shadowrootmode="open"><style>:host { display: inline-block; padding: 14px; background: var(--tag, #fff3d6); } b { font: 800 26px system-ui; }</style><b part="sum">₹350</b><slot></slot></template><i>today</i></price-tag>', starter: '', test: `return ck(["loose",["js:getComputedStyle($('i')).color === 'rgb(0, 128, 128)' && getComputedStyle($('price-tag').shadowRoot.querySelector('b')).color !== 'rgb(0, 128, 128)'","i should be teal","i teal hona chahiye"],["src:/(^|\\\\})\\\\s*b\\\\s*\\\\{\\\\s*color:\\\\s*teal/","Also write the rule for b and see that nothing happens","b ka rule bhi likho aur dekho ki kuch nahi hota"]]);`, solution: `b {
  color: teal;
}
i {
  color: teal;
}` } },
  ],
};
