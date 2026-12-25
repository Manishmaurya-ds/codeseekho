export default {
  id: 'maths',
  title: { en: 'Formulas: MathML', hi: 'Formulas: MathML' },
  blocks: [
    { en: `Fractions, roots and powers need more than plain text. HTML has a small language for that: **MathML**. It sits between \`<math>\` and \`</math>\`, works in all modern browsers without any library, prints sharply in a PDF and can be read aloud by screen readers.

Three small tags are the letters of this language:

| Tag | Stands for | Example |
|---|---|---|
| \`<mi>\` | a name (identifier) | \`<mi>x</mi>\` |
| \`<mn>\` | a number | \`<mn>25</mn>\` |
| \`<mo>\` | a sign (operator) | \`<mo>+</mo>\` |

The others put them together:

| Tag | Builds |
|---|---|
| \`<mrow>\` | a group that belongs together |
| \`<mfrac>\` | a fraction: first the top, then the bottom |
| \`<msup>\`, \`<msub>\` | something raised, something lowered |
| \`<msqrt>\` | a square root |
| \`<mroot>\` | another root: first the inside, then the small number |
| \`<munderover>\` | something below and above, as with a sum |
| \`<mtable>\`, \`<mtr>\`, \`<mtd>\` | a matrix: table, row, cell |
| \`<mtext>\` | normal words inside a formula |`, hi: `Bhinn (fraction), root aur power ke liye saada text kaafi nahi. HTML mein iske liye chhoti si bhasha hai: **MathML**. Ye \`<math>\` aur \`</math>\` ke beech rehti hai, saare naye browsers mein bina library chalti hai, PDF mein saaf chhapti hai aur screen reader ise padh ke suna sakta hai.

Teen chhote tags is bhasha ke akshar hain:

| Tag | Kiske liye | Udaharan |
|---|---|---|
| \`<mi>\` | naam (identifier) | \`<mi>x</mi>\` |
| \`<mn>\` | number | \`<mn>25</mn>\` |
| \`<mo>\` | nishaan (operator) | \`<mo>+</mo>\` |

Baaki tags inhe jodte hain:

| Tag | Kya banata hai |
|---|---|
| \`<mrow>\` | group jo saath rehta hai |
| \`<mfrac>\` | bhinn: pehle upar wala, phir neeche wala |
| \`<msup>\`, \`<msub>\` | upar chadha hua, neeche utra hua |
| \`<msqrt>\` | square root |
| \`<mroot>\` | doosra root: pehle andar wala, phir chhota number |
| \`<munderover>\` | neeche aur upar kuch, jaise sum mein |
| \`<mtable>\`, \`<mtr>\`, \`<mtd>\` | matrix: table, row, cell |
| \`<mtext>\` | formula ke andar saade shabd |` },
    { title: { en: 'A fraction and a power', hi: 'Ek bhinn aur ek power' }, code: `<p>Half of the cake is
  <math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>.
</p>
<p>The area of a square is
  <math><msup><mi>a</mi><mn>2</mn></msup></math>.
</p>` },
    { how: { en: `1. \`<math>\` starts the formula in the middle of the sentence.
2. \`<mfrac>\` takes exactly two children: \`1\` goes to the top, \`2\` to the bottom. The line between them comes by itself.
3. \`<msup>\` also takes two: first the base \`a\`, then the small raised \`2\`.
4. \`a\` is a name, so it stands in \`<mi>\` and becomes italic. Numbers stand in \`<mn>\` and stay straight.`, hi: `1. \`<math>\` vaakya ke beech formula shuru karta hai.
2. \`<mfrac>\` ke theek do bachche: \`1\` upar jaata hai, \`2\` neeche. Beech ki line khud aati hai.
3. \`<msup>\` ke bhi do: pehle base \`a\`, phir upar wala chhota \`2\`.
4. \`a\` naam hai, isliye \`<mi>\` mein, aur tirchha dikhta hai. Number \`<mn>\` mein seedhe rehte hain.` } },
    { title: { en: 'The formula every student knows', hi: 'Woh formula jo har student jaanta hai' }, code: `<math display="block">
  <mi>x</mi>
  <mo>=</mo>
  <mfrac>
    <mrow>
      <mo>-</mo><mi>b</mi>
      <mo>±</mo>
      <msqrt>
        <msup><mi>b</mi><mn>2</mn></msup>
        <mo>-</mo>
        <mn>4</mn><mi>a</mi><mi>c</mi>
      </msqrt>
    </mrow>
    <mrow><mn>2</mn><mi>a</mi></mrow>
  </mfrac>
</math>` },
    { how: { en: `1. \`display="block"\` puts the formula on a line of its own, centred and a little bigger.
2. The top of the fraction has many parts. \`<mrow>\` ties them into one child, because \`<mfrac>\` accepts only two.
3. Everything inside \`<msqrt>\` stands under the root, and the root grows with it.
4. The bottom, \`2a\`, is a second \`<mrow>\`.`, hi: `1. \`display="block"\` formula ko apni line par, beech mein aur thoda bada rakhta hai.
2. Bhinn ke upar kai hisse hain. \`<mrow>\` unhe ek bachcha bana deta hai, kyunki \`<mfrac>\` sirf do leta hai.
3. \`<msqrt>\` ke andar sab kuch root ke neeche aata hai, aur root utna hi bada ho jaata hai.
4. Neeche ka \`2a\` doosra \`<mrow>\` hai.` } },
    { title: { en: 'A sum and a matrix', hi: 'Ek sum aur ek matrix' }, code: `<math display="block">
  <munderover>
    <mo>∑</mo>
    <mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow>
    <mn>10</mn>
  </munderover>
  <mi>i</mi><mo>=</mo><mn>55</mn>
</math>
<math display="block">
  <mi>A</mi><mo>=</mo>
  <mo>(</mo>
  <mtable>
    <mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr>
    <mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr>
  </mtable>
  <mo>)</mo>
</math>` },
    { how: { en: `1. \`<munderover>\` takes three children: the sign, what goes below, what goes above.
2. The matrix is a small table. \`<mtr>\` is a row, \`<mtd>\` a cell.
3. The brackets are signs in \`<mo>\`. They grow to the height of the matrix by themselves.`, hi: `1. \`<munderover>\` ke teen bachche: nishaan, neeche wala, upar wala.
2. Matrix chhoti table hai. \`<mtr>\` row, \`<mtd>\` cell.
3. Bracket \`<mo>\` mein nishaan hain. Woh matrix jitne lambe khud ho jaate hain.` } },
    { tip: { en: 'For one raised number in a normal text, as in 25 m², `<sup>` is enough. Use MathML when there are fractions, roots or several levels.', hi: 'Saade text mein ek upar wale number ke liye, jaise 25 m², `<sup>` kaafi hai. Bhinn, root ya kai level hon tab MathML lo.' } },
    { quiz: [{ q: { en: '? How many children does `<mfrac>` take?', hi: '`<mfrac>` ke kitne bachche hote hain?' }, options: [{ en: 'One', hi: 'Ek' }, { en: 'Two', hi: 'Do' }, { en: 'Three', hi: 'Teen' }, { en: 'As many as you like', hi: 'Jitne chaaho' }], answer: 1, why: { en: 'The top and the bottom. Longer parts go into an `<mrow>`.', hi: 'Upar aur neeche. Lambe hisse `<mrow>` mein.' } }, { q: { en: '? Which tag holds the `+` sign?', hi: '`+` nishaan kis tag mein aata hai?' }, options: ['`<mi>`', '`<mn>`', '`<mo>`', '`<msup>`'], answer: 2, why: { en: '`mo` means operator.', hi: '`mo` yaani operator.' } }, { q: { en: '? What does `display="block"` do?', hi: '`display="block"` kya karta hai?' }, options: [{ en: 'Hides the formula', hi: 'Formula chhupata hai' }, { en: 'Turns it into a picture', hi: 'Use picture banata hai' }, { en: 'Puts it on its own line, centred', hi: 'Use apni line par beech mein rakhta hai' }, { en: 'Makes it bold', hi: 'Mota karta hai' }], answer: 2, why: { en: 'Without it the formula flows with the sentence.', hi: 'Iske bina formula vaakya ke saath behta hai.' } }] },
    { exercise: { task: { en: 'Write the fraction three quarters (3 over 4) as a formula.', hi: 'Teen chauthai (3 upar, 4 neeche) formula mein likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmath>\\u003cmfrac>\\u003cmn>3\\u003c/mn>\\u003cmn>4\\u003c/mn>\\u003c/mfrac>\\u003c/math>");', solution: '<math><mfrac><mn>3</mn><mn>4</mn></mfrac></math>' } },
    { exercise: { task: { en: 'Write x to the power of 3 as a formula.', hi: 'x ki power 3 formula mein likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmath>\\u003cmsup>\\u003cmi>x\\u003c/mi>\\u003cmn>3\\u003c/mn>\\u003c/msup>\\u003c/math>");', solution: '<math><msup><mi>x</mi><mn>3</mn></msup></math>' } },
    { exercise: { task: { en: 'A lowered number: `v` with a small `0` below (the speed at the start).', hi: 'Neeche wala number: `v` ke neeche chhota `0` (shuru ki speed).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmath>\\u003cmsub>\\u003cmi>v\\u003c/mi>\\u003cmn>0\\u003c/mn>\\u003c/msub>\\u003c/math>");', solution: '<math><msub><mi>v</mi><mn>0</mn></msub></math>' } },
    { exercise: { task: { en: 'Write the square root of 16 with the sign `=` and the number 4 after it.', hi: '16 ka square root likho, uske baad nishaan `=` aur number 4.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmath>\\u003cmsqrt>\\u003cmn>16\\u003c/mn>\\u003c/msqrt>\\u003cmo>=\\u003c/mo>\\u003cmn>4\\u003c/mn>\\u003c/math>");', solution: '<math><msqrt><mn>16</mn></msqrt><mo>=</mo><mn>4</mn></math>' } },
    { exercise: { task: { en: 'Write the cube root of 27 (small number 3) with `=` and 3 after it.', hi: '27 ka cube root likho (chhota number 3), uske baad `=` aur 3.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmath>\\u003cmroot>\\u003cmn>27\\u003c/mn>\\u003cmn>3\\u003c/mn>\\u003c/mroot>\\u003cmo>=\\u003c/mo>\\u003cmn>3\\u003c/mn>\\u003c/math>");', solution: '<math><mroot><mn>27</mn><mn>3</mn></mroot><mo>=</mo><mn>3</mn></math>', hint: { en: 'First the inside, then the small number of the root.', hi: 'Pehle andar wala, phir root ka chhota number.' } } },
    { exercise: { task: { en: 'The famous one: E = mc². `E`, `m` and `c` are names.', hi: 'Mashhoor formula: E = mc². `E`, `m` aur `c` naam hain.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmath>\\u003cmi>E\\u003c/mi>\\u003cmo>=\\u003c/mo>\\u003cmi>m\\u003c/mi>\\u003cmsup>\\u003cmi>c\\u003c/mi>\\u003cmn>2\\u003c/mn>\\u003c/msup>\\u003c/math>");', solution: '<math><mi>E</mi><mo>=</mo><mi>m</mi><msup><mi>c</mi><mn>2</mn></msup></math>' } },
    { exercise: { task: { en: 'Pythagoras on a line of its own: a² + b² = c².', hi: 'Pythagoras apni line par: a² + b² = c².' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmath display=\\"block\\">\\n  \\u003cmsup>\\u003cmi>a\\u003c/mi>\\u003cmn>2\\u003c/mn>\\u003c/msup>\\n  \\u003cmo>+\\u003c/mo>\\n  \\u003cmsup>\\u003cmi>b\\u003c/mi>\\u003cmn>2\\u003c/mn>\\u003c/msup>\\n  \\u003cmo>=\\u003c/mo>\\n  \\u003cmsup>\\u003cmi>c\\u003c/mi>\\u003cmn>2\\u003c/mn>\\u003c/msup>\\n\\u003c/math>");', solution: `<math display="block">
  <msup><mi>a</mi><mn>2</mn></msup>
  <mo>+</mo>
  <msup><mi>b</mi><mn>2</mn></msup>
  <mo>=</mo>
  <msup><mi>c</mi><mn>2</mn></msup>
</math>` } },
    { exercise: { task: { en: 'The area of a circle: `A` = `π` `r`². Write π as the sign or as `&pi;`, it is a name.', hi: 'Gol ka area: `A` = `π` `r`². π ko nishaan ya `&pi;` likho, ye naam hai.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmath>\\u003cmi>A\\u003c/mi>\\u003cmo>=\\u003c/mo>\\u003cmi>π\\u003c/mi>\\u003cmsup>\\u003cmi>r\\u003c/mi>\\u003cmn>2\\u003c/mn>\\u003c/msup>\\u003c/math>");', solution: '<math><mi>A</mi><mo>=</mo><mi>π</mi><msup><mi>r</mi><mn>2</mn></msup></math>' } },
    { exercise: { task: { en: 'Speed as a fraction: `v` = `s` over `t`.', hi: 'Speed bhinn mein: `v` = `s` upar, `t` neeche.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmath>\\u003cmi>v\\u003c/mi>\\u003cmo>=\\u003c/mo>\\u003cmfrac>\\u003cmi>s\\u003c/mi>\\u003cmi>t\\u003c/mi>\\u003c/mfrac>\\u003c/math>");', solution: '<math><mi>v</mi><mo>=</mo><mfrac><mi>s</mi><mi>t</mi></mfrac></math>' } },
    { exercise: { task: { en: 'The mean of two numbers: `m` = (`a` + `b`) over 2, without brackets. The top needs a group.', hi: 'Do numbers ka average: `m` = (`a` + `b`) upar, 2 neeche, bina bracket. Upar wale ko group chahiye.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmath>\\u003cmi>m\\u003c/mi>\\u003cmo>=\\u003c/mo>\\u003cmfrac>\\u003cmrow>\\u003cmi>a\\u003c/mi>\\u003cmo>+\\u003c/mo>\\u003cmi>b\\u003c/mi>\\u003c/mrow>\\u003cmn>2\\u003c/mn>\\u003c/mfrac>\\u003c/math>");', solution: '<math><mi>m</mi><mo>=</mo><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mn>2</mn></mfrac></math>' } },
    { exercise: { task: { en: 'Words in a formula: `Profit` = `Income` − `Costs`, all three as text (`mtext`), the minus as `-`.', hi: 'Formula mein shabd: `Profit` = `Income` − `Costs`, teeno text (`mtext`), minus `-`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmath>\\u003cmtext>Profit\\u003c/mtext>\\u003cmo>=\\u003c/mo>\\u003cmtext>Income\\u003c/mtext>\\u003cmo>-\\u003c/mo>\\u003cmtext>Costs\\u003c/mtext>\\u003c/math>");', solution: '<math><mtext>Profit</mtext><mo>=</mo><mtext>Income</mtext><mo>-</mo><mtext>Costs</mtext></math>' } },
    { exercise: { task: { en: 'A formula in a sentence: the paragraph `The slope is 2/3.`, where 2/3 is a fraction.', hi: 'Vaakya mein formula: paragraph `The slope is 2/3.`, jisme 2/3 bhinn ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>The slope is \\u003cmath>\\u003cmfrac>\\u003cmn>2\\u003c/mn>\\u003cmn>3\\u003c/mn>\\u003c/mfrac>\\u003c/math>.\\u003c/p>");', solution: '<p>The slope is <math><mfrac><mn>2</mn><mn>3</mn></mfrac></math>.</p>' } },
    { exercise: { task: { en: 'A sum: ∑ with `k` = 1 below and `n` above, then the name `k`.', hi: 'Ek sum: ∑, neeche `k` = 1, upar `n`, phir naam `k`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmath>\\n  \\u003cmunderover>\\n    \\u003cmo>∑\\u003c/mo>\\n    \\u003cmrow>\\u003cmi>k\\u003c/mi>\\u003cmo>=\\u003c/mo>\\u003cmn>1\\u003c/mn>\\u003c/mrow>\\n    \\u003cmi>n\\u003c/mi>\\n  \\u003c/munderover>\\n  \\u003cmi>k\\u003c/mi>\\n\\u003c/math>");', solution: `<math>
  <munderover>
    <mo>∑</mo>
    <mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow>
    <mi>n</mi>
  </munderover>
  <mi>k</mi>
</math>` } },
    { exercise: { task: { en: 'A matrix with the rows 1 2 and 3 4 in round brackets.', hi: 'Gol bracket mein matrix: rows 1 2 aur 3 4.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmath>\\n  \\u003cmo>(\\u003c/mo>\\n  \\u003cmtable>\\n    \\u003cmtr>\\u003cmtd>\\u003cmn>1\\u003c/mn>\\u003c/mtd>\\u003cmtd>\\u003cmn>2\\u003c/mn>\\u003c/mtd>\\u003c/mtr>\\n    \\u003cmtr>\\u003cmtd>\\u003cmn>3\\u003c/mn>\\u003c/mtd>\\u003cmtd>\\u003cmn>4\\u003c/mn>\\u003c/mtd>\\u003c/mtr>\\n  \\u003c/mtable>\\n  \\u003cmo>)\\u003c/mo>\\n\\u003c/math>");', solution: `<math>
  <mo>(</mo>
  <mtable>
    <mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr>
    <mtr><mtd><mn>3</mn></mtd><mtd><mn>4</mn></mtd></mtr>
  </mtable>
  <mo>)</mo>
</math>` } },
    { exercise: { task: { en: 'Design works too: give every `math` the size 28 pixels and the colour `#5b2a86`.', hi: 'Design bhi chalta hai: har `math` ko size 28 pixel aur rang `#5b2a86` do.' }, starter: '<math><mi>y</mi><mo>=</mo><mn>2</mn><mi>x</mi></math>', test: 'return same("\\u003cstyle>\\n  math { font-size: 28px; color: #5b2a86; }\\n\\u003c/style>\\n\\u003cmath>\\u003cmi>y\\u003c/mi>\\u003cmo>=\\u003c/mo>\\u003cmn>2\\u003c/mn>\\u003cmi>x\\u003c/mi>\\u003c/math>");', solution: `<style>
  math { font-size: 28px; color: #5b2a86; }
</style>
<math><mi>y</mi><mo>=</mo><mn>2</mn><mi>x</mi></math>` } },
    { exercise: { task: { en: 'Repair it: the fraction has three children, so it breaks. The top should be `x + 1`, the bottom `2`.', hi: 'Theek karo: bhinn ke bahut bachche hain, isliye toot gaya. Upar `x + 1`, neeche `2`.' }, starter: '<math><mfrac><mi>x</mi><mo>+</mo><mn>1</mn><mn>2</mn></mfrac></math>', test: 'return same("\\u003cmath>\\u003cmfrac>\\u003cmrow>\\u003cmi>x\\u003c/mi>\\u003cmo>+\\u003c/mo>\\u003cmn>1\\u003c/mn>\\u003c/mrow>\\u003cmn>2\\u003c/mn>\\u003c/mfrac>\\u003c/math>");', solution: '<math><mfrac><mrow><mi>x</mi><mo>+</mo><mn>1</mn></mrow><mn>2</mn></mfrac></math>' } },
  ],
};
