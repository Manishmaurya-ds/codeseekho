export default {
  id: 'css-mistakes',
  title: { en: 'When nothing happens: find your mistake', hi: 'Jab kuch na ho: galti dhoondho' },
  blocks: [
    { en: `CSS never shows an error message on the page. A wrong line is skipped, the rest goes on. That is kind, but you must learn to search. Here is the list that solves nine of ten cases:

1. Is the selector right? A class needs a dot, an id a \`#\`.
2. Colon, semicolon, braces?
3. Is the property spelled right? \`background-color\`, not \`background-colour\`.
4. Does the number have a unit? \`20px\`, not \`20\`.
5. Does another rule win? (More about that in the chapter on the cascade.)`, hi: `CSS page par kabhi error nahi dikhata. Galat line chhod di jaati hai, baaki chalta rehta hai. Achha hai, par dhoondhna seekhna padega. Ye list das mein se nau baar kaam aati hai:

1. Selector sahi? Class ko dot chahiye, id ko \`#\`.
2. Colon, semicolon, braces?
3. Property ki spelling? \`background-color\`, \`background-colour\` nahi.
4. Number ke saath unit? \`20px\`, \`20\` nahi.
5. Koi aur rule jeet raha hai? (Cascade wale chapter mein aur.)` },
    { tip: { en: 'On a computer press **F12** (or right click, "Inspect"). Click on an element: on the right you see all rules that hit it. Crossed out lines lost against another rule, lines with a yellow triangle are written wrong. You can even change them there and see what happens.', hi: 'Computer par **F12** dabao (ya right click, "Inspect"). Element par click: right mein uske saare rules. Kati hui lines doosre rule se haari hain, peele trikon wali galat likhi hain. Wahin badal kar dekh bhi sakte ho.' } },
    { exercise: { task: { en: 'One mistake is hiding here.', hi: 'Yahan ek galti chhupi hai.' }, html: `<h1 class="title">Paper Zoo</h1>
<p id="intro">Animals you can fold.</p>
<p class="price">₹120</p>`, starter: `title {
  color: purple;
}`, test: 'return sheet(".title {\\n  color: purple;\\n}");', solution: `.title {
  color: purple;
}` } },
    { exercise: { task: { en: 'And here?', hi: 'Aur yahan?' }, html: `<h1 class="title">Paper Zoo</h1>
<p id="intro">Animals you can fold.</p>
<p class="price">₹120</p>`, starter: `#intro {
  font-size: 22;
}`, test: 'return sheet("#intro {\\n  font-size: 22px;\\n}");', solution: `#intro {
  font-size: 22px;
}` } },
    { exercise: { task: { en: 'Two mistakes.', hi: 'Do galtiyan.' }, html: `<h1 class="title">Paper Zoo</h1>
<p id="intro">Animals you can fold.</p>
<p class="price">₹120</p>`, starter: `.price {
  colour: green;
  font-size: 24 px;
}`, test: 'return sheet(".price {\\n  color: green;\\n  font-size: 24px;\\n}");', solution: `.price {
  color: green;
  font-size: 24px;
}` } },
    { exercise: { task: { en: 'Three mistakes, three rules.', hi: 'Teen galtiyan, teen rules.' }, html: `<h1 class="title">Paper Zoo</h1>
<p id="intro">Animals you can fold.</p>
<p class="price">₹120</p>`, starter: `.title }
  color: teal;
}
#intro {
  background-colour: lavender;
}
price {
  color: crimson;
}`, test: 'return sheet(".title {\\n  color: teal;\\n}\\n#intro {\\n  background-color: lavender;\\n}\\n.price {\\n  color: crimson;\\n}");', solution: `.title {
  color: teal;
}
#intro {
  background-color: lavender;
}
.price {
  color: crimson;
}` } },
    { exercise: { task: { en: 'The comment swallows the second rule. Repair it.', hi: 'Comment doosra rule kha gaya. Theek karo.' }, html: `<h1 class="title">Paper Zoo</h1>
<p id="intro">Animals you can fold.</p>
<p class="price">₹120</p>`, starter: `/* the title
.title {
  color: navy;
}
/* the price */
.price {
  color: orangered;
}`, test: 'return sheet("/* the title */\\n.title {\\n  color: navy;\\n}\\n/* the price */\\n.price {\\n  color: orangered;\\n}");', solution: `/* the title */
.title {
  color: navy;
}
/* the price */
.price {
  color: orangered;
}` } },
    { quiz: [{ q: { en: 'You write `font-size: 18`. What does the browser do?', hi: '`font-size: 18` likha. Browser kya karta hai?' }, options: [{ en: 'It takes 18 pixels', hi: '18 pixel leta hai' }, { en: 'It shows an error on the page', hi: 'Page par error dikhata hai' }, { en: 'It skips the line', hi: 'Line chhod deta hai' }], answer: 2, why: { en: 'A length needs a unit (only 0 does not). The line is skipped without a word.', hi: 'Lambai ko unit chahiye (sirf 0 ko nahi). Line chupchaap chhod di jaati hai.' } }] },
  ],
};
