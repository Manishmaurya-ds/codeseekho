export default {
  id: 'inheriting',
  title: { en: 'What children take from their parents', hi: 'Bachche parents se kya lete hain' },
  blocks: [
    { en: 'Some properties are **inherited**: you set them once, and everything inside takes them over. These are the properties of text: `color`, `font`, `line-height`, `text-align`, `letter-spacing`, `list-style`, `cursor`. Boxes are not inherited: imagine every child had the border of its parent!', hi: 'Kuch property **virasat** mein milti hain: ek baar lagao, andar sab le lete hain. Ye text ki property hain: `color`, `font`, `line-height`, `text-align`, `letter-spacing`, `list-style`, `cursor`. Box ki nahi: socho har bachche par parent ka border hota!' },
    { title: { en: 'One line for the whole article', hi: 'Poore article ke liye ek line' }, code: `.post {
  color: darkslateblue;
  border: 2px solid darkslateblue;
}`, html: '<article class="post"><h2>Rain at last</h2><p>The street is a river. <a href="#more">More</a></p><button>Share</button></article>' },
    { how: { en: 'The heading and the paragraph take over the colour. The border stays with the article. And the link and the button? The browser has its own rule for them, and **every** direct rule beats inheritance, even the lightest one.', hi: 'Heading aur paragraph rang le lete hain. Border article ke paas rehta hai. Aur link, button? Browser ka unke liye apna rule hai, aur **koi bhi** seedha rule virasat ko haraata hai, sabse halka bhi.' } },
    { en: `Four words work for **every** property:

| Word | It means |
|---|---|
| \`inherit\` | take the value of the parent, even if it is not inherited normally |
| \`initial\` | the first value from the CSS standard, as if there were no browser styles |
| \`unset\` | \`inherit\` for inherited properties, \`initial\` for all others |
| \`revert\` | back to the style of the browser |
| \`revert-layer\` | back to what the layers before this one say |`, hi: `Chaar shabd **har** property mein chalte hain:

| Shabd | Matlab |
|---|---|
| \`inherit\` | parent ki value lo, chahe normally virasat mein na mile |
| \`initial\` | CSS standard ki pehli value, jaise browser ka style hi na ho |
| \`unset\` | virasat wali property par \`inherit\`, baaki par \`initial\` |
| \`revert\` | browser ke style par wapas |
| \`revert-layer\` | is layer se pehle wali layers ki baat par wapas |` },
    { exercise: { task: { en: '`.post` is `darkgreen`. The link takes the colour of its text: `inherit`.', hi: '`.post` `darkgreen`. Link apne text ka rang le: `inherit`.' }, html: '<article class="post"><h2>Rain at last</h2><p>The street is a river. <a href="#more">More</a></p><button>Share</button></article>', starter: '', test: 'return sheet(".post {\\n  color: darkgreen;\\n}\\na {\\n  color: inherit;\\n}");', solution: `.post {
  color: darkgreen;
}
a {
  color: inherit;
}` } },
    { exercise: { task: { en: 'The button takes over **all** letters of the article: `font: inherit`. The article has `font: 20px Georgia`.', hi: 'Button article ke **saare** akshar le: `font: inherit`. Article par `font: 20px Georgia`.' }, html: '<article class="post"><h2>Rain at last</h2><p>The street is a river. <a href="#more">More</a></p><button>Share</button></article>', starter: '', test: 'return sheet(".post {\\n  font: 20px Georgia;\\n}\\nbutton {\\n  font: inherit;\\n}");', solution: `.post {
  font: 20px Georgia;
}
button {
  font: inherit;
}` } },
    { exercise: { task: { en: 'The paragraph takes the border of the article, which it normally does not: article `border: 3px dotted teal`, paragraph `border: inherit`.', hi: 'Paragraph article ka border le, jo normally nahi leta: article `border: 3px dotted teal`, paragraph `border: inherit`.' }, html: '<article class="post"><h2>Rain at last</h2><p>The street is a river. <a href="#more">More</a></p><button>Share</button></article>', starter: '', test: 'return sheet(".post {\\n  border: 3px dotted teal;\\n}\\np {\\n  border: inherit;\\n}");', solution: `.post {
  border: 3px dotted teal;
}
p {
  border: inherit;
}` } },
    { exercise: { task: { en: 'The `h2` should lose everything that makes it a heading: `all: unset`.', hi: '`h2` se heading wali har baat hatao: `all: unset`.' }, html: '<article class="post"><h2>Rain at last</h2><p>The street is a river. <a href="#more">More</a></p><button>Share</button></article>', starter: '', test: 'return sheet("h2 {\\n  all: unset;\\n}");', solution: `h2 {
  all: unset;
}` } },
    { exercise: { task: { en: 'The article is `crimson`. The `h2` gets the very first colour of CSS (`initial`: black).', hi: 'Article `crimson`. `h2` ko CSS ka sabse pehla rang (`initial`: kaala).' }, html: '<article class="post"><h2>Rain at last</h2><p>The street is a river. <a href="#more">More</a></p><button>Share</button></article>', starter: '', test: 'return sheet(".post {\\n  color: crimson;\\n}\\nh2 {\\n  color: initial;\\n}");', solution: `.post {
  color: crimson;
}
h2 {
  color: initial;
}` } },
    { exercise: { task: { en: 'Somebody took the look away from all elements: `* { all: unset }`. Give only the button back what the browser had for it: `all: revert`.', hi: 'Kisi ne saare elements ka look hata diya: `* { all: unset }`. Sirf button ko browser wala wapas do: `all: revert`.' }, html: '<article class="post"><h2>Rain at last</h2><p>The street is a river. <a href="#more">More</a></p><button>Share</button></article>', starter: '.post * { all: unset; }', test: 'return sheet(".post * { all: unset; }\\n.post button { all: revert; }");', solution: `.post * { all: unset; }
.post button { all: revert; }` } },
    { quiz: [{ q: { en: 'You set `padding: 20px` for `body`. Do the paragraphs get 20 pixels of padding, too?', hi: '`body` par `padding: 20px`. Kya paragraph ko bhi 20 pixel padding milegi?' }, options: [{ en: 'Yes, everything is inherited', hi: 'Haan, sab virasat mein milta hai' }, { en: 'No, `padding` is not inherited', hi: 'Nahi, `padding` virasat mein nahi milti' }, { en: 'Only the first one', hi: 'Sirf pehle ko' }], answer: 1, why: { en: 'Text is inherited, boxes are not.', hi: 'Text virasat mein milta hai, box nahi.' } }] },
  ],
};
