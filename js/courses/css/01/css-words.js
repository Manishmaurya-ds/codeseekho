export default {
  id: 'css-words',
  title: { en: 'The parts of a rule', hi: 'Rule ke hisse' },
  blocks: [
    { en: 'Every rule has the same shape. Learn these four words, all books and all error messages use them.', hi: 'Har rule ka dhaancha ek jaisa hai. Ye chaar shabd seekho, saari kitaabein aur error message inhe use karte hain.' },
    { title: { en: 'One rule with names on it', hi: 'Ek rule, naam ke saath' }, code: `/* selector: whom do we mean?  */
h1 {
  /* property: value; */
  color: maroon;
  font-size: 40px;
}`, html: `<h1>Dosa Lane</h1>
<p>Crisp at seven in the morning.</p>
<button>Order</button>` },
    { how: { en: `1. **Selector**: \`h1\`. Whom do we mean?
2. **Property**: \`color\`. What do we change?
3. **Value**: \`maroon\`. How should it be?
4. **Declaration**: property, colon, value, semicolon: \`color: maroon;\`
5. The text between \`/*\` and \`*/\` is a **comment**: a note for people, the browser skips it.`, hi: `1. **Selector**: \`h1\`. Kise?
2. **Property**: \`color\`. Kya badalna hai?
3. **Value**: \`maroon\`. Kaisa ho?
4. **Declaration**: property, colon, value, semicolon: \`color: maroon;\`
5. \`/*\` aur \`*/\` ke beech **comment**: logon ke liye note, browser use chhod deta hai.` } },
    { warn: { en: 'Three signs decide everything: the colon `:` between property and value, the semicolon `;` at the end, the braces `{ }` around. If one is missing, the browser says nothing and simply skips the line. If your line does nothing, look at these three first.', hi: 'Teen nishaan sab tay karte hain: property aur value ke beech colon `:`, ant mein semicolon `;`, charon taraf braces `{ }`. Ek bhi na ho to browser chup rehta hai aur line chhod deta hai. Line kaam na kare to pehle ye teen dekho.' } },
    { exercise: { task: { en: 'The colon is missing. Repair it.', hi: 'Colon nahi hai. Theek karo.' }, html: `<h1>Dosa Lane</h1>
<p>Crisp at seven in the morning.</p>
<button>Order</button>`, starter: `h1 {
  color maroon;
}`, test: 'return sheet("h1 {\\n  color: maroon;\\n}");', solution: `h1 {
  color: maroon;
}` } },
    { exercise: { task: { en: 'The semicolon after the first line is missing. The browser now reads both lines as one.', hi: 'Pehli line ke baad semicolon nahi. Browser dono lines ko ek padhta hai.' }, html: `<h1>Dosa Lane</h1>
<p>Crisp at seven in the morning.</p>
<button>Order</button>`, starter: `p {
  color: navy
  background: lavender;
}`, test: 'return sheet("p {\\n  color: navy;\\n  background: lavender;\\n}");', solution: `p {
  color: navy;
  background: lavender;
}` } },
    { exercise: { task: { en: 'One brace is missing.', hi: 'Ek brace nahi hai.' }, html: `<h1>Dosa Lane</h1>
<p>Crisp at seven in the morning.</p>
<button>Order</button>`, starter: `button {
  color: white;
  background: tomato;

p {
  color: gray;
}`, test: 'return sheet("button {\\n  color: white;\\n  background: tomato;\\n}\\np {\\n  color: gray;\\n}");', solution: `button {
  color: white;
  background: tomato;
}
p {
  color: gray;
}` } },
    { exercise: { task: { en: 'The property is spelled wrong.', hi: 'Property ki spelling galat hai.' }, html: `<h1>Dosa Lane</h1>
<p>Crisp at seven in the morning.</p>
<button>Order</button>`, starter: `h1 {
  colr: purple;
  background: gold;
}`, test: 'return sheet("h1 {\\n  color: purple;\\n  background: gold;\\n}");', solution: `h1 {
  color: purple;
  background: gold;
}` } },
    { exercise: { task: { en: 'Switch the background off **without** deleting it: put the line into a comment `/* … */`. The colour stays.', hi: 'Background ko delete kiye **bina** band karo: line ko comment `/* … */` mein daalo. Rang rahe.' }, html: `<h1>Dosa Lane</h1>
<p>Crisp at seven in the morning.</p>
<button>Order</button>`, starter: `p {
  color: green;
  background: yellow;
}`, test: `return sheet("p {\\n  color: green;\\n  /* background: yellow; */\\n}") && ck(["loose",["js:getComputedStyle($('p')).backgroundColor === 'rgba(0, 0, 0, 0)'","The background is still there","Background abhi bhi hai"],["src:/background/","Do not delete the line, put it between /* and */","Line delete mat karo, /* aur */ ke beech rakho"]]);`, solution: `p {
  color: green;
  /* background: yellow; */
}` } },
    { exercise: { task: { en: 'Write one rule for the button: letters `black`, ground `orange`, letters `20px` big (`font-size`).', hi: 'Button ke liye ek rule: akshar `black`, zameen `orange`, akshar `20px` bade (`font-size`).' }, html: `<h1>Dosa Lane</h1>
<p>Crisp at seven in the morning.</p>
<button>Order</button>`, starter: '', test: 'return sheet("button {\\n  color: black;\\n  background: orange;\\n  font-size: 20px;\\n}");', solution: `button {
  color: black;
  background: orange;
  font-size: 20px;
}` } },
    { quiz: [{ q: { en: 'What is `font-size` in `p { font-size: 20px; }`?', hi: '`p { font-size: 20px; }` mein `font-size` kya hai?' }, options: [{ en: 'The selector', hi: 'Selector' }, { en: 'The property', hi: 'Property' }, { en: 'The value', hi: 'Value' }, { en: 'The declaration', hi: 'Declaration' }], answer: 1, why: { en: 'Selector `p`, property `font-size`, value `20px`.', hi: 'Selector `p`, property `font-size`, value `20px`.' } }, { q: { en: 'Which line is right?', hi: 'Kaunsi line sahi hai?' }, options: ['color = red;', 'color; red:', 'color: red;', 'color "red";'], answer: 2, why: { en: 'First a colon, at the end a semicolon, no quotes around the colour.', hi: 'Pehle colon, ant mein semicolon, rang ke charon taraf quote nahi.' } }] },
  ],
};
