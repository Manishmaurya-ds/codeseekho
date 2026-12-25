export default {
  id: 'formatting',
  title: { en: 'Text formatting', hi: 'Text formatting' },
  blocks: [
    { en: `These elements stand inside a paragraph and give single words a meaning or a look.

| Element | Meaning | Looks |
|---|---|---|
| \`<strong>\` | important | bold |
| \`<b>\` | just catches the eye, no extra importance | bold |
| \`<em>\` | stressed when you say it | italic |
| \`<i>\` | another voice: a foreign word, a name, a thought | italic |
| \`<mark>\` | highlighted, like with a yellow pen | yellow |
| \`<small>\` | small print | smaller |
| \`<del>\` | taken away | crossed out |
| \`<ins>\` | added | underlined |
| \`<s>\` | no longer true | crossed out |
| \`<u>\` | marked as unusual, e.g. a spelling mistake | underlined |
| \`<sub>\` | below the line: H₂O | small and low |
| \`<sup>\` | above the line: 10² | small and high |`, hi: `Ye elements paragraph ke andar aate hain aur kuch shabdon ko matlab ya roop dete hain.

| Element | Matlab | Dikhta hai |
|---|---|---|
| \`<strong>\` | zaroori | bold |
| \`<b>\` | sirf nazar kheenche, extra zaroori nahi | bold |
| \`<em>\` | bolte waqt zor | tirchha |
| \`<i>\` | alag awaaz: videshi shabd, naam, soch | tirchha |
| \`<mark>\` | highlight, jaise peele pen se | peela |
| \`<small>\` | chhoti jaankari | chhota |
| \`<del>\` | hataya gaya | kata hua |
| \`<ins>\` | joda gaya | underline |
| \`<s>\` | ab sach nahi | kata hua |
| \`<u>\` | ajeeb par nishaan, jaise spelling galti | underline |
| \`<sub>\` | line ke neeche: H₂O | chhota aur neeche |
| \`<sup>\` | line ke upar: 10² | chhota aur upar |` },
    { title: { en: 'All of them on one page', hi: 'Sab ek page par' }, code: `<p><strong>Warning:</strong> the plate is hot.</p>
<p>The <b>masala dosa</b> is our bestseller.</p>
<p>You <em>must</em> try it.</p>
<p>The word <i>namaste</i> is a greeting.</p>
<p>Please learn <mark>chapter 4</mark> for the test.</p>
<p><small>Prices include tax.</small></p>
<p>Sale: <del>₹900</del> <ins>₹600</ins></p>
<p>Water is H<sub>2</sub>O.</p>
<p>3<sup>2</sup> = 9</p>` },
    { how: { en: `1. \`strong\` and \`b\` look the same, and \`em\` and \`i\` too. A screen reader can tell them apart: \`strong\` and \`em\` carry meaning.
2. \`del\` and \`ins\` belong together: the old price goes, the new one comes.
3. \`sub\` lowers the 2, \`sup\` raises it.`, hi: `1. \`strong\` aur \`b\` ek jaise dikhte hain, \`em\` aur \`i\` bhi. Screen reader farq samajhta hai: \`strong\` aur \`em\` mein matlab hota hai.
2. \`del\` aur \`ins\` saath chalte hain: purana daam jaata hai, naya aata hai.
3. \`sub\` 2 ko neeche, \`sup\` upar karta hai.` } },
    { tip: { en: 'Rule of thumb: is the word really important? `strong`. Do you say it louder? `em`. Is it only about the look? Use CSS.', hi: 'Aasaan niyam: shabd sach mein zaroori hai? `strong`. Zor se bolte ho? `em`. Sirf dikhawat hai? CSS use karo.' } },
    { title: { en: 'Formulas and dates', hi: 'Formula aur tareekh' }, code: `<p>(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup></p>
<p>Glucose: C<sub>6</sub>H<sub>12</sub>O<sub>6</sub></p>
<p>The 1<sup>st</sup> prize goes to Meera.</p>
<p>x<sub>1</sub> and x<sub>2</sub> are the two solutions.</p>` },
    { how: { en: 'Only the small part goes into `sup` or `sub`, the letters before it stay outside.', hi: '`sup` ya `sub` mein sirf chhota hissa jaata hai, uske pehle ke akshar bahar rehte hain.' } },
    { quiz: [{ q: { en: '? Which one says "this is important"?', hi: '"Ye zaroori hai" kaunsa kehta hai?' }, options: ['`<b>`', '`<strong>`', '`<i>`', '`<small>`'], answer: 1, why: { en: '`b` only looks bold. `strong` also has the meaning.', hi: '`b` sirf bold dikhta hai. `strong` mein matlab bhi hai.' } }, { q: { en: '? How do you write H₂O?', hi: 'H₂O kaise likhte hain?' }, options: ['`H<sup>2</sup>O`', '`H<sub>2</sub>O`', '`<sub>H2O</sub>`', '`H<small>2</small>O`'], answer: 1, why: { en: '`sub` puts the 2 below the line.', hi: '`sub` 2 ko line ke neeche rakhta hai.' } }, { q: { en: '? Which pair fits a changed price?', hi: 'Badle hue daam ke liye kaunsi jodi sahi hai?' }, options: [{ en: '`<b>` and `<i>`', hi: '`<b>` aur `<i>`' }, { en: '`<del>` and `<ins>`', hi: '`<del>` aur `<ins>`' }, { en: '`<mark>` and `<small>`', hi: '`<mark>` aur `<small>`' }, { en: '`<sub>` and `<sup>`', hi: '`<sub>` aur `<sup>`' }], answer: 1, why: { en: 'Deleted and inserted.', hi: 'Hataya aur joda gaya.' } }] },
    { exercise: { task: { en: 'Write the paragraph `Do not open the door.` with `Do not` as important text.', hi: 'Paragraph `Do not open the door.` likho, `Do not` zaroori text ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cstrong>Do not\\u003c/strong> open the door.\\u003c/p>");', solution: '<p><strong>Do not</strong> open the door.</p>' } },
    { exercise: { task: { en: 'Highlight the word `Friday` like with a yellow pen.', hi: '`Friday` shabd ko peele pen jaisa highlight karo.' }, starter: '<p>The test is on Friday morning.</p>', test: 'return same("\\u003cp>The test is on \\u003cmark>Friday\\u003c/mark> morning.\\u003c/p>");', solution: '<p>The test is on <mark>Friday</mark> morning.</p>' } },
    { exercise: { task: { en: 'Write the paragraph `Carbon dioxide is CO2.` so that the 2 stands below the line.', hi: 'Paragraph `Carbon dioxide is CO2.` likho, 2 line ke neeche ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Carbon dioxide is CO\\u003csub>2\\u003c/sub>.\\u003c/p>");', solution: '<p>Carbon dioxide is CO<sub>2</sub>.</p>' } },
    { exercise: { task: { en: 'Write the paragraph `The room has 20 m2.` so that the 2 stands above the line.', hi: 'Paragraph `The room has 20 m2.` likho, 2 line ke upar ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>The room has 20 m\\u003csup>2\\u003c/sup>.\\u003c/p>");', solution: '<p>The room has 20 m<sup>2</sup>.</p>' } },
    { exercise: { task: { en: 'The price changed from `₹250` to `₹199`. Write the paragraph `Umbrella` with the old price deleted and the new one inserted, with a space between the parts.', hi: 'Daam `₹250` se `₹199` hua. Paragraph `Umbrella` likho jisme purana daam hataya aur naya joda gaya ho, beech mein space.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Umbrella \\u003cdel>₹250\\u003c/del> \\u003cins>₹199\\u003c/ins>\\u003c/p>");', solution: '<p>Umbrella <del>₹250</del> <ins>₹199</ins></p>' } },
    { exercise: { task: { en: 'Write the paragraph `Offer ends on Sunday.` as small print.', hi: '`Offer ends on Sunday.` paragraph ko chhoti jaankari (small print) ki tarah likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003csmall>Offer ends on Sunday.\\u003c/small>\\u003c/p>");', solution: '<p><small>Offer ends on Sunday.</small></p>' } },
    { exercise: { task: { en: 'Write the famous formula `E = mc2` in a paragraph, with the 2 raised.', hi: 'Mashhoor formula `E = mc2` paragraph mein likho, 2 upar ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>E = mc\\u003csup>2\\u003c/sup>\\u003c/p>");', solution: '<p>E = mc<sup>2</sup></p>' } },
    { exercise: { task: { en: 'Write sulphuric acid in a paragraph: `H2SO4`, with both numbers lowered.', hi: 'Paragraph mein sulphuric acid likho: `H2SO4`, dono numbers neeche.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>H\\u003csub>2\\u003c/sub>SO\\u003csub>4\\u003c/sub>\\u003c/p>");', solution: '<p>H<sub>2</sub>SO<sub>4</sub></p>' } },
    { exercise: { task: { en: 'The word `recieve` is spelled wrong. Mark it with the element for unusual text (`u`) in the paragraph `I recieve many letters.`', hi: '`recieve` ki spelling galat hai. Paragraph `I recieve many letters.` mein us par ajeeb text wala element (`u`) lagao.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>I \\u003cu>recieve\\u003c/u> many letters.\\u003c/p>");', solution: '<p>I <u>recieve</u> many letters.</p>' } },
    { exercise: { task: { en: '`Tickets available` is no longer true. Cross it out with `s`, and write after it, with a space, `Sold out` as important text.', hi: '`Tickets available` ab sach nahi. `s` se kaato, aur uske baad space dekar `Sold out` zaroori text likho.' }, starter: '<p>Tickets available</p>', test: 'return same("\\u003cp>\\u003cs>Tickets available\\u003c/s> \\u003cstrong>Sold out\\u003c/strong>\\u003c/p>");', solution: '<p><s>Tickets available</s> <strong>Sold out</strong></p>' } },
    { exercise: { task: { en: 'Somebody used `b` for a safety warning. Use the element with the right meaning.', hi: 'Kisi ne suraksha chetavni ke liye `b` lagaya. Sahi matlab wala element lagao.' }, starter: '<p><b>Danger: high voltage</b></p>', test: 'return same("\\u003cp>\\u003cstrong>Danger: high voltage\\u003c/strong>\\u003c/p>");', solution: '<p><strong>Danger: high voltage</strong></p>' } },
    { exercise: { task: { en: 'The formula is wrong: all of it is raised. Only the 3 may stand above the line.', hi: 'Formula galat hai: poora hi upar hai. Sirf 3 upar hona chahiye.' }, starter: '<p><sup>2 x 3</sup> = 8</p>', test: 'return same("\\u003cp>2\\u003csup>3\\u003c/sup> = 8\\u003c/p>");', solution: '<p>2<sup>3</sup> = 8</p>' } },
    { exercise: { task: { en: 'Write the paragraph `The Latin name of the mango is Mangifera indica.` with the Latin name in another voice (`i`).', hi: 'Paragraph `The Latin name of the mango is Mangifera indica.` likho, Latin naam alag awaaz (`i`) mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>The Latin name of the mango is \\u003ci>Mangifera indica\\u003c/i>.\\u003c/p>");', solution: '<p>The Latin name of the mango is <i>Mangifera indica</i>.</p>' } },
    { exercise: { task: { en: 'Combine: in the paragraph `Pay before 5 March to save 10%.`, `before 5 March` is important, and inside it `before` is stressed. `10%` is highlighted.', hi: 'Mila kar: paragraph `Pay before 5 March to save 10%.` mein `before 5 March` zaroori hai, uske andar `before` par zor hai. `10%` highlight ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Pay \\u003cstrong>\\u003cem>before\\u003c/em> 5 March\\u003c/strong> to save \\u003cmark>10%\\u003c/mark>.\\u003c/p>");', solution: '<p>Pay <strong><em>before</em> 5 March</strong> to save <mark>10%</mark>.</p>' } },
    { exercise: { task: { en: 'Write the winners as three paragraphs: `1st Zoya`, `2nd Aman`, `3rd Ira`, each with the letters after the number raised.', hi: 'Teen paragraph mein jeetne walon ko likho: `1st Zoya`, `2nd Aman`, `3rd Ira`, number ke baad ke akshar upar hon.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>1\\u003csup>st\\u003c/sup> Zoya\\u003c/p>\\n\\u003cp>2\\u003csup>nd\\u003c/sup> Aman\\u003c/p>\\n\\u003cp>3\\u003csup>rd\\u003c/sup> Ira\\u003c/p>");', solution: `<p>1<sup>st</sup> Zoya</p>
<p>2<sup>nd</sup> Aman</p>
<p>3<sup>rd</sup> Ira</p>` } },
  ],
};
