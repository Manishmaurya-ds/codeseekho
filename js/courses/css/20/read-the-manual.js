export default {
  id: 'read-the-manual',
  title: { en: 'Read the official grammar of a property', hi: 'Property ki official grammar padho' },
  blocks: [
    { en: `In the documentation of every property stands a line like this:

\`[ inset? && <length>{2,4} && <color>? ]#\`

It looks wild but has only a few signs:

| Sign | Meaning |
|---|---|
| \`a b\` | both, in this order |
| \`a && b\` | both, any order |
| \`a \\|\\| b\` | one or both, any order |
| \`a \\| b\` | exactly one of them |
| \`a?\` | may be missing |
| \`a*\` | none, one or many |
| \`a+\` | one or many |
| \`a{2,4}\` | two to four times |
| \`a#\` | many, with commas |
| \`[ ]\` | belongs together |
| \`<length>\` | a kind of value, not the word itself |`, hi: `Har property ki documentation mein aisi line hoti hai:

\`[ inset? && <length>{2,4} && <color>? ]#\`

Dikhti darawni hai, par nishaan kam hain:

| Nishaan | Matlab |
|---|---|
| \`a b\` | dono, isi order mein |
| \`a && b\` | dono, koi bhi order |
| \`a \\|\\| b\` | ek ya dono, koi bhi order |
| \`a \\| b\` | inme se bilkul ek |
| \`a?\` | na bhi ho |
| \`a*\` | zero, ek ya bahut |
| \`a+\` | ek ya bahut |
| \`a{2,4}\` | do se chaar baar |
| \`a#\` | bahut, comma ke saath |
| \`[ ]\` | saath mein |
| \`<length>\` | value ki kism, shabd khud nahi |` },
    { quiz: [{ q: { en: 'Which value fits to `<length>{1,2}`?', hi: '`<length>{1,2}` mein kaunsi value fit?' }, options: ['`10px 20px 30px`', '`10px 20px`', '`red`'], answer: 1, why: { en: 'One or two lengths.', hi: 'Ek ya do length.' } }, { q: { en: 'The grammar says: either `none`, or `[ <length> || <color> ]`. Which one fits?', hi: 'Grammar kehti hai: ya `none`, ya `[ <length> || <color> ]`. Kaunsa fit hai?' }, options: ['`none 4px`', '`red 4px`', '`4px 4px`'], answer: 1, why: { en: 'Either `none`, or a length and/or a colour in any order.', hi: 'Ya `none`, ya length aur/ya rang kisi bhi order mein.' } }, { q: { en: 'What does `#` at the end mean?', hi: 'Ant mein `#` ka matlab?' }, options: [{ en: 'More of them are allowed, with commas between', hi: 'Aur bhi likh sakte ho, beech mein comma' }, { en: 'It is a hex colour', hi: 'Hex rang hai' }, { en: 'An id', hi: 'Ek id' }], answer: 0, why: { en: 'Like several shadows: `0 0 5px red, 0 0 9px blue`.', hi: 'Jaise kai shadow: `0 0 5px red, 0 0 9px blue`.' } }] },
    { exercise: { task: { en: 'Follow the grammar `[ inset? && <length>{2,4} && <color>? ]#`: write `box-shadow` with **two** shadows: the first inside with `0 0 0 4px` and `gold`, the second `0 10px 20px` and `silver`.', hi: 'Grammar `[ inset? && <length>{2,4} && <color>? ]#` ke hisaab se `box-shadow` mein **do** shadow: pehli andar `0 0 0 4px` `gold`, doosri `0 10px 20px` `silver`.' }, html: '<div class="box">Box</div>', starter: '', test: 'return sheet(".box {\\n  box-shadow: inset 0 0 0 4px gold, 0 10px 20px silver;\\n}");', solution: `.box {
  box-shadow: inset 0 0 0 4px gold, 0 10px 20px silver;
}` } },
    { exercise: { task: { en: 'Follow `<length-percentage>{1,4} [ / <length-percentage>{1,4} ]?` for `border-radius`: four different values `10px 20px 30px 40px`, then a slash and one value `50%`.', hi: '`border-radius` ke liye `<length-percentage>{1,4} [ / <length-percentage>{1,4} ]?`: chaar value `10px 20px 30px 40px`, slash, ek value `50%`.' }, html: '<div class="box">Box</div>', starter: '', test: 'return sheet(".box {\\n  border-radius: 10px 20px 30px 40px / 50%;\\n}");', solution: `.box {
  border-radius: 10px 20px 30px 40px / 50%;
}` } },
  ],
};
