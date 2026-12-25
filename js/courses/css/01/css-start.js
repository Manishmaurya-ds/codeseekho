export default {
  id: 'css-start',
  title: { en: 'What is CSS?', hi: 'CSS kya hai?' },
  blocks: [
    { en: 'HTML says **what** is on the page: a title, a text, a picture. CSS says **how it looks**: colour, size, place, movement. Without CSS every website in the world would be black text on white, one thing below the other.', hi: 'HTML batata hai page par **kya** hai: title, text, picture. CSS batata hai wo **kaisa dikhe**: rang, size, jagah, harkat. CSS ke bina duniya ki har website safed par kaala text hoti, ek ke neeche ek.' },
    { en: 'In this course the HTML is already there. You write only the CSS. Above every editor you find **The HTML of this page**: open it to see which elements you can style.', hi: 'Is course mein HTML pehle se hai. Tum sirf CSS likhte ho. Har editor ke upar **Is page ka HTML** hai: kholo aur dekho kaunse elements ko style kar sakte ho.' },
    { title: { en: 'Two rules, and the page has a character', hi: 'Do rules, aur page ki apni pehchaan' }, code: `h1 {
  color: orange;
}

p {
  background: black;
  color: white;
}`, html: `<h1>Lamp and Moth</h1>
<p>We sell light. Some of it is second hand.</p>` },
    { how: { en: `1. \`h1\` says whom we mean: every \`<h1>\` on the page.
2. Between \`{\` and \`}\` stands what should happen.
3. \`color: orange;\` means: the letters are orange. \`background\` is the ground behind them.
4. Change \`orange\` to \`teal\` and press **Run**. Do it now, playing is the fastest way to learn CSS.`, hi: `1. \`h1\` batata hai kise: page ka har \`<h1>\`.
2. \`{\` aur \`}\` ke beech likha hai kya karna hai.
3. \`color: orange;\` yaani akshar orange. \`background\` unke peeche ki zameen.
4. \`orange\` ko \`teal\` karo aur **Run** dabao. Abhi karo, khelna CSS seekhne ka sabse tez tareeka hai.` } },
    { exercise: { task: { en: 'Make the title `teal`.', hi: 'Title ko `teal` karo.' }, html: `<h1>Lamp and Moth</h1>
<p>We sell light. Some of it is second hand.</p>`, starter: '', test: 'return sheet("h1 {\\n  color: teal;\\n}");', solution: `h1 {
  color: teal;
}` } },
    { exercise: { task: { en: 'The title is `crimson`, the paragraph has the background `lightyellow`.', hi: 'Title `crimson`, paragraph ka background `lightyellow`.' }, html: `<h1>Lamp and Moth</h1>
<p>We sell light. Some of it is second hand.</p>`, starter: '', test: 'return sheet("h1 {\\n  color: crimson;\\n}\\np {\\n  background: lightyellow;\\n}");', solution: `h1 {
  color: crimson;
}
p {
  background: lightyellow;
}` } },
    { exercise: { task: { en: 'The title is `white` on `darkgreen`: two lines in one rule.', hi: 'Title `white`, zameen `darkgreen`: ek rule mein do lines.' }, html: `<h1>Lamp and Moth</h1>
<p>We sell light. Some of it is second hand.</p>`, starter: '', test: 'return sheet("h1 {\\n  color: white;\\n  background: darkgreen;\\n}");', solution: `h1 {
  color: white;
  background: darkgreen;
}` } },
    { quiz: [{ q: { en: 'What does CSS do?', hi: 'CSS kya karta hai?' }, options: [{ en: 'It puts texts and pictures on the page', hi: 'Page par text aur pictures rakhta hai' }, { en: 'It decides how the page looks', hi: 'Tay karta hai ki page kaisa dikhe' }, { en: 'It saves the page on a server', hi: 'Page ko server par save karta hai' }], answer: 1, why: { en: 'The content is HTML, the look is CSS.', hi: 'Content HTML hai, dikhawat CSS.' } }, { q: { en: 'You see `p { color: red; }`. What becomes red?', hi: 'Likha hai `p { color: red; }`. Kya laal hoga?' }, options: [{ en: 'The background of the page', hi: 'Page ka background' }, { en: 'Only the first paragraph', hi: 'Sirf pehla paragraph' }, { en: 'The letters of every paragraph', hi: 'Har paragraph ke akshar' }], answer: 2, why: { en: '`p` means every `<p>`. `color` is always the colour of the letters.', hi: '`p` yaani har `<p>`. `color` hamesha aksharon ka rang.' } }] },
  ],
};
