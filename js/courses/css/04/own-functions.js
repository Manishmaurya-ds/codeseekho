export default {
  id: 'own-functions',
  title: { en: 'Your own CSS functions: @function', hi: 'Apne CSS functions: @function' },
  blocks: [
    { en: 'The newest idea: write a function yourself. It begins with two dashes, takes values in brackets, and gives back what stands behind `result`.', hi: 'Sabse naya idea: apna function likho. Do dash se shuru, bracket mein value, aur `result` ke peeche wali cheez wapas.' },
    { title: { en: 'A size that grows with the screen, as a function', hi: 'Screen ke saath badhta size, function mein' }, code: `@function --grow(--from, --to) {
  result: clamp(var(--from), 5vw, var(--to));
}

.big { font-size: --grow(28px, 60px); }
.small { font-size: --grow(16px, 20px); }`, html: '<h1 class="big">Slow boats</h1><p class="small">Four mornings on the river.</p>' },
    { how: { en: '`--from` and `--to` are the values that you give when you call it. The same recipe works for both sizes.', hi: '`--from` aur `--to` wo value jo tum call karte waqt dete ho. Ek recipe, dono size.' } },
    { exercise: { task: { en: 'Write `--half(--x)` that gives back half of `--x` (`calc(var(--x) / 2)`), and use it: the `.big` text is `--half(80px)`.', hi: '`--half(--x)` likho jo `--x` ka aadha de (`calc(var(--x) / 2)`), aur lagao: `.big` text `--half(80px)`.' }, html: '<h1 class="big">Slow boats</h1><p class="small">Four mornings on the river.</p>', starter: '', test: 'return ck(["loose",["src:/@function\\\\s+--half\\\\(\\\\s*--x\\\\s*\\\\)\\\\s*\\\\{\\\\s*result:\\\\s*calc\\\\(\\\\s*var\\\\(\\\\s*--x\\\\s*\\\\)\\\\s*\\\\/\\\\s*2\\\\s*\\\\);?\\\\s*\\\\}/","The function should be: @function --half(--x) { result: calc(var(--x) / 2); }","Function aisa ho: @function --half(--x) { result: calc(var(--x) / 2); }"],["src:/\\\\.big\\\\s*\\\\{\\\\s*font-size:\\\\s*--half\\\\(\\\\s*80px\\\\s*\\\\)/",".big needs font-size: --half(80px)",".big par font-size: --half(80px) chahiye"]]);', solution: `@function --half(--x) {
  result: calc(var(--x) / 2);
}
.big {
  font-size: --half(80px);
}` } },
    { exercise: { task: { en: 'A function without values, for a shade you need often: `--shade()` gives `0 8px 24px rgb(0 0 0 / 20%)`; use it as `box-shadow` of `.small`.', hi: 'Bina value ka function, aksar chahiye wali shadow: `--shade()` de `0 8px 24px rgb(0 0 0 / 20%)`; `.small` ki `box-shadow` banao.' }, html: '<h1 class="big">Slow boats</h1><p class="small">Four mornings on the river.</p>', starter: '', test: 'return ck(["loose",["src:/@function\\\\s+--shade\\\\(\\\\s*\\\\)\\\\s*\\\\{\\\\s*result:\\\\s*0 8px 24px rgb\\\\(0 0 0 \\\\/ (20%|0?\\\\.2)\\\\);?\\\\s*\\\\}/","The function --shade() should give 0 8px 24px rgb(0 0 0 / 20%)","Function --shade() 0 8px 24px rgb(0 0 0 / 20%) de"],["src:/\\\\.small\\\\s*\\\\{\\\\s*box-shadow:\\\\s*--shade\\\\(\\\\s*\\\\)/",".small needs box-shadow: --shade()",".small par box-shadow: --shade() chahiye"]]);', solution: `@function --shade() {
  result: 0 8px 24px rgb(0 0 0 / 20%);
}
.small {
  box-shadow: --shade();
}` } },
    { warn: { en: 'Only Chrome knows it so far. Give a normal line before it: browsers that do not know the function keep the first one.', hi: 'Abhi sirf Chrome jaanta hai. Pehle ek normal line do: jo browser function nahi jaanta wo pehli line rakhega.' } },
  ],
};
