export default {
  id: 'maths-letters',
  title: { en: 'Formulas: math-style and math-depth', hi: 'Formula: math-style aur math-depth' },
  blocks: [
    { en: 'HTML can write formulas with `<math>`. CSS decides how big they are: `math-style: normal` takes room, `compact` keeps the lines low, `math-depth` makes a part smaller like a raised number.', hi: 'HTML `<math>` se formula likhta hai. CSS tay karta hai kitne bade: `math-style: normal` jagah leta hai, `compact` line neechi rakhta hai, `math-depth` hisse ko uthe number jaisa chhota karta hai.' },
    { exercise: { task: { en: 'The formula `.big` in its own line should stay low: `math-style: compact`.', hi: 'Apni line wala formula `.big` neecha rahe: `math-style: compact`.' }, html: `<style data-cs>
@layer base {
  p { font-size: 24px; }
}
</style>
<p>Half and half: <math class="sum"><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mn>2</mn></mfrac><mo>=</mo><mi class="deep">c</mi></math></p>
<math class="big" display="block"><mfrac><mi>x</mi><mn>3</mn></mfrac></math>`, starter: '', test: 'return sheet(".big {\\n  math-style: compact;\\n}");', solution: `.big {
  math-style: compact;
}` } },
    { exercise: { task: { en: '`.deep` stands one level deeper: `math-depth: add(1)`, and its letter size follows the depth: `font-size: math`.', hi: '`.deep` ek level gehra: `math-depth: add(1)`, aur akshar ka size gehraai ke hisaab se: `font-size: math`.' }, html: `<style data-cs>
@layer base {
  p { font-size: 24px; }
}
</style>
<p>Half and half: <math class="sum"><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mn>2</mn></mfrac><mo>=</mo><mi class="deep">c</mi></math></p>
<math class="big" display="block"><mfrac><mi>x</mi><mn>3</mn></mfrac></math>`, starter: '', test: 'return sheet(".deep {\\n  math-depth: add(1);\\n  font-size: math;\\n}");', solution: `.deep {
  math-depth: add(1);
  font-size: math;
}` } },
    { exercise: { task: { en: 'Raised numbers may use lower shapes in a tight line: `math-shift: compact` for `.sum`.', hi: 'Tang line mein uthe number neeche rahen: `.sum` par `math-shift: compact`.' }, html: `<style data-cs>
@layer base {
  p { font-size: 24px; }
}
</style>
<p>Half and half: <math class="sum"><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mn>2</mn></mfrac><mo>=</mo><mi class="deep">c</mi></math></p>
<math class="big" display="block"><mfrac><mi>x</mi><mn>3</mn></mfrac></math>`, starter: '', test: 'return sheet(".sum {\\n  math-shift: compact;\\n}");', solution: `.sum {
  math-shift: compact;
}` } },
    { exercise: { task: { en: 'The formula takes the big form: `math-style: normal`.', hi: 'Formula bada roop le: `math-style: normal`.' }, html: `<style data-cs>
@layer base {
  p { font-size: 24px; }
  .sum { math-style: compact; }
}
</style>
<p>Half and half: <math class="sum"><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mn>2</mn></mfrac><mo>=</mo><mi class="deep">c</mi></math></p>
<math class="big" display="block"><mfrac><mi>x</mi><mn>3</mn></mfrac></math>`, starter: '', test: 'return sheet(".sum {\\n  math-style: normal;\\n}");', solution: `.sum {
  math-style: normal;
}` } },
  ],
};
