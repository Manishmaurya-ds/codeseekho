export default {
  id: 'many-rules',
  title: { en: 'Many rules, one page', hi: 'Kai rules, ek page' },
  blocks: [
    { en: 'A page has many rules, and one element can be hit by several of them. Then all their lines are added up. Only if two lines say something different about the **same** property, one has to win: for equal selectors it is the **later** one.', hi: 'Page par kai rules hote hain, aur ek element par kai lag sakte hain. Tab unki saari lines jud jaati hain. Sirf jab do lines **ek hi** property ke baare mein alag kahein, ek jeet-ti hai: barabar selector mein **baad wali**.' },
    { title: { en: 'A list of selectors, and a later line that wins', hi: 'Selector ki list, aur baad ki line jo jeet-ti hai' }, code: `h1, h2 {
  color: darkorange;
}

p { color: gray; }
p { color: black; }`, html: `<h1>Night market</h1>
<h2>Friday</h2>
<p>From nine until the food is gone.</p>
<p>Bring your own plate.</p>` },
    { how: { en: `1. The comma means "and": \`h1\` and \`h2\` get the same colour.
2. Both \`p\` rules hit the paragraphs. The second comes later, so the letters are black.`, hi: `1. Comma yaani "aur": \`h1\` aur \`h2\` ko same rang.
2. Dono \`p\` rules paragraph par lagte hain. Doosra baad mein hai, isliye akshar kaale.` } },
    { exercise: { task: { en: '`h1`, `h2` and `p` are all `midnightblue`. Write **one** rule.', hi: '`h1`, `h2` aur `p` sab `midnightblue`. **Ek** rule likho.' }, html: `<h1>Night market</h1>
<h2>Friday</h2>
<p>From nine until the food is gone.</p>
<p>Bring your own plate.</p>`, starter: '', test: 'return sheet("h1, h2, p {\\n  color: midnightblue;\\n}");', solution: `h1, h2, p {
  color: midnightblue;
}` } },
    { exercise: { task: { en: 'Both headings get the background `gold`; only the `h2` gets `crimson` letters.', hi: 'Dono headings ka background `gold`; sirf `h2` ke akshar `crimson`.' }, html: `<h1>Night market</h1>
<h2>Friday</h2>
<p>From nine until the food is gone.</p>
<p>Bring your own plate.</p>`, starter: '', test: 'return sheet("h1, h2 {\\n  background: gold;\\n}\\nh2 {\\n  color: crimson;\\n}");', solution: `h1, h2 {
  background: gold;
}
h2 {
  color: crimson;
}` } },
    { exercise: { task: { en: 'The paragraphs should be `green`, but they are not. Do not delete anything, only change the order of the two rules.', hi: 'Paragraph `green` hone chahiye, par nahi hain. Kuch delete mat karo, sirf dono rules ka order badlo.' }, html: `<h1>Night market</h1>
<h2>Friday</h2>
<p>From nine until the food is gone.</p>
<p>Bring your own plate.</p>`, starter: `p {
  color: green;
}
p {
  color: red;
}`, test: 'return sheet("p {\\n  color: red;\\n}\\np {\\n  color: green;\\n}");', solution: `p {
  color: red;
}
p {
  color: green;
}` } },
    { quiz: [{ q: { en: 'What colour do the letters get?', hi: 'Aksharon ka rang kya hoga?' }, options: ['blue', 'orange', 'white'], answer: 1, code: `p { color: blue; }
p { background: white; }
p { color: orange; }`, why: { en: 'The last line about `color` wins. `background` is another property and stays, too.', hi: '`color` ki aakhri line jeet-ti hai. `background` alag property hai, wo bhi rehti hai.' } }] },
  ],
};
