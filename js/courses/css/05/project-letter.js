export default {
  id: 'project-letter',
  title: { en: 'Project: a beautiful letter', hi: 'Project: sundar chitthi' },
  blocks: [
    { en: 'Now everything together: a letter that people want to read to the end. Try the finished page first, then build it line by line.', hi: 'Ab sab ek saath: chitthi jo log ant tak padhna chahen. Pehle taiyaar page dekho, phir ek-ek line banao.' },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `.letter`: at most `420px` wide, in the middle (`margin: auto`), padding `28px`, background `#fffaf0`, text colour `#33261a`, font `18px/1.65 Georgia, serif`.', hi: '**Step 1.** `.letter`: zyada se zyada `420px` chaudi, beech mein (`margin: auto`), padding `28px`, background `#fffaf0`, text rang `#33261a`, font `18px/1.65 Georgia, serif`.' }, html: `<article class="letter">
  <p class="place">Fort Kochi, in the rain</p>
  <h1>Dear Leela, the mangoes are ripe</h1>
  <p class="first">Since Monday the whole street smells of them. The children throw stones, the monkeys throw back, and Mr Rao has moved his chair under the tree to guard it, with a book he never turns a page of.</p>
  <p>Come before Sunday. After that there will be only jam, and you know what I think of <s>your</s> my jam. The bus is <a href="#bus">number 42</a>, it takes long, and that is the best thing about it.</p>
  <p class="end">Yours, with sticky hands,<br>Asha</p>
</article>`, starter: '/* Step 1: write here */', test: 'return sheet(".letter {\\n  max-width: 420px;\\n  margin: auto;\\n  padding: 28px;\\n  background: #fffaf0;\\n  color: #33261a;\\n  font: 18px/1.65 Georgia, serif;\\n}");', solution: `.letter {
  max-width: 420px;
  margin: auto;
  padding: 28px;
  background: #fffaf0;
  color: #33261a;
  font: 18px/1.65 Georgia, serif;
}` } },
    { exercise: { task: { en: '**Step 2.** `.place` stands on the right, in capitals, `13px` big, with `2px` between the letters, colour `#a4551e`.', hi: '**Step 2.** `.place` right mein, bade akshar, `13px`, aksharon ke beech `2px`, rang `#a4551e`.' }, html: `<article class="letter">
  <p class="place">Fort Kochi, in the rain</p>
  <h1>Dear Leela, the mangoes are ripe</h1>
  <p class="first">Since Monday the whole street smells of them. The children throw stones, the monkeys throw back, and Mr Rao has moved his chair under the tree to guard it, with a book he never turns a page of.</p>
  <p>Come before Sunday. After that there will be only jam, and you know what I think of <s>your</s> my jam. The bus is <a href="#bus">number 42</a>, it takes long, and that is the best thing about it.</p>
  <p class="end">Yours, with sticky hands,<br>Asha</p>
</article>`, starter: `.letter {
  max-width: 420px;
  margin: auto;
  padding: 28px;
  background: #fffaf0;
  color: #33261a;
  font: 18px/1.65 Georgia, serif;
}
/* Step 2: write here */`, test: 'return sheet(".letter {\\n  max-width: 420px;\\n  margin: auto;\\n  padding: 28px;\\n  background: #fffaf0;\\n  color: #33261a;\\n  font: 18px/1.65 Georgia, serif;\\n}\\n.place {\\n  text-align: right;\\n  text-transform: uppercase;\\n  font-size: 13px;\\n  letter-spacing: 2px;\\n  color: #a4551e;\\n}");', solution: `.letter {
  max-width: 420px;
  margin: auto;
  padding: 28px;
  background: #fffaf0;
  color: #33261a;
  font: 18px/1.65 Georgia, serif;
}
.place {
  text-align: right;
  text-transform: uppercase;
  font-size: 13px;
  letter-spacing: 2px;
  color: #a4551e;
}` } },
    { exercise: { task: { en: '**Step 3.** The `h1`: size `34px`, weight 400, line height 1.15, balanced lines.', hi: '**Step 3.** `h1`: size `34px`, weight 400, line height 1.15, barabar lines.' }, html: `<article class="letter">
  <p class="place">Fort Kochi, in the rain</p>
  <h1>Dear Leela, the mangoes are ripe</h1>
  <p class="first">Since Monday the whole street smells of them. The children throw stones, the monkeys throw back, and Mr Rao has moved his chair under the tree to guard it, with a book he never turns a page of.</p>
  <p>Come before Sunday. After that there will be only jam, and you know what I think of <s>your</s> my jam. The bus is <a href="#bus">number 42</a>, it takes long, and that is the best thing about it.</p>
  <p class="end">Yours, with sticky hands,<br>Asha</p>
</article>`, starter: `.letter {
  max-width: 420px;
  margin: auto;
  padding: 28px;
  background: #fffaf0;
  color: #33261a;
  font: 18px/1.65 Georgia, serif;
}
.place {
  text-align: right;
  text-transform: uppercase;
  font-size: 13px;
  letter-spacing: 2px;
  color: #a4551e;
}
/* Step 3: write here */`, test: 'return sheet(".letter {\\n  max-width: 420px;\\n  margin: auto;\\n  padding: 28px;\\n  background: #fffaf0;\\n  color: #33261a;\\n  font: 18px/1.65 Georgia, serif;\\n}\\n.place {\\n  text-align: right;\\n  text-transform: uppercase;\\n  font-size: 13px;\\n  letter-spacing: 2px;\\n  color: #a4551e;\\n}\\nh1 {\\n  font-size: 34px;\\n  font-weight: 400;\\n  line-height: 1.15;\\n  text-wrap: balance;\\n}");', solution: `.letter {
  max-width: 420px;
  margin: auto;
  padding: 28px;
  background: #fffaf0;
  color: #33261a;
  font: 18px/1.65 Georgia, serif;
}
.place {
  text-align: right;
  text-transform: uppercase;
  font-size: 13px;
  letter-spacing: 2px;
  color: #a4551e;
}
h1 {
  font-size: 34px;
  font-weight: 400;
  line-height: 1.15;
  text-wrap: balance;
}` } },
    { exercise: { task: { en: '**Step 4.** The first letter of `.first`: 3 lines high, colour `#a4551e`, `10px` air on its right.', hi: '**Step 4.** `.first` ka pehla akshar: 3 line ooncha, rang `#a4551e`, right mein `10px` hawa.' }, html: `<article class="letter">
  <p class="place">Fort Kochi, in the rain</p>
  <h1>Dear Leela, the mangoes are ripe</h1>
  <p class="first">Since Monday the whole street smells of them. The children throw stones, the monkeys throw back, and Mr Rao has moved his chair under the tree to guard it, with a book he never turns a page of.</p>
  <p>Come before Sunday. After that there will be only jam, and you know what I think of <s>your</s> my jam. The bus is <a href="#bus">number 42</a>, it takes long, and that is the best thing about it.</p>
  <p class="end">Yours, with sticky hands,<br>Asha</p>
</article>`, starter: `.letter {
  max-width: 420px;
  margin: auto;
  padding: 28px;
  background: #fffaf0;
  color: #33261a;
  font: 18px/1.65 Georgia, serif;
}
.place {
  text-align: right;
  text-transform: uppercase;
  font-size: 13px;
  letter-spacing: 2px;
  color: #a4551e;
}
h1 {
  font-size: 34px;
  font-weight: 400;
  line-height: 1.15;
  text-wrap: balance;
}
/* Step 4: write here */`, test: 'return sheet(".letter {\\n  max-width: 420px;\\n  margin: auto;\\n  padding: 28px;\\n  background: #fffaf0;\\n  color: #33261a;\\n  font: 18px/1.65 Georgia, serif;\\n}\\n.place {\\n  text-align: right;\\n  text-transform: uppercase;\\n  font-size: 13px;\\n  letter-spacing: 2px;\\n  color: #a4551e;\\n}\\nh1 {\\n  font-size: 34px;\\n  font-weight: 400;\\n  line-height: 1.15;\\n  text-wrap: balance;\\n}\\n.first::first-letter {\\n  initial-letter: 3;\\n  color: #a4551e;\\n  margin-right: 10px;\\n}");', solution: `.letter {
  max-width: 420px;
  margin: auto;
  padding: 28px;
  background: #fffaf0;
  color: #33261a;
  font: 18px/1.65 Georgia, serif;
}
.place {
  text-align: right;
  text-transform: uppercase;
  font-size: 13px;
  letter-spacing: 2px;
  color: #a4551e;
}
h1 {
  font-size: 34px;
  font-weight: 400;
  line-height: 1.15;
  text-wrap: balance;
}
.first::first-letter {
  initial-letter: 3;
  color: #a4551e;
  margin-right: 10px;
}` } },
    { exercise: { task: { en: '**Step 5.** The link: colour `inherit`, a dotted line in `#a4551e`, 2 pixels thick, 4 pixels below the letters.', hi: '**Step 5.** Link: rang `inherit`, `#a4551e` ki dotted line, 2 pixel moti, aksharon se 4 pixel neeche.' }, html: `<article class="letter">
  <p class="place">Fort Kochi, in the rain</p>
  <h1>Dear Leela, the mangoes are ripe</h1>
  <p class="first">Since Monday the whole street smells of them. The children throw stones, the monkeys throw back, and Mr Rao has moved his chair under the tree to guard it, with a book he never turns a page of.</p>
  <p>Come before Sunday. After that there will be only jam, and you know what I think of <s>your</s> my jam. The bus is <a href="#bus">number 42</a>, it takes long, and that is the best thing about it.</p>
  <p class="end">Yours, with sticky hands,<br>Asha</p>
</article>`, starter: `.letter {
  max-width: 420px;
  margin: auto;
  padding: 28px;
  background: #fffaf0;
  color: #33261a;
  font: 18px/1.65 Georgia, serif;
}
.place {
  text-align: right;
  text-transform: uppercase;
  font-size: 13px;
  letter-spacing: 2px;
  color: #a4551e;
}
h1 {
  font-size: 34px;
  font-weight: 400;
  line-height: 1.15;
  text-wrap: balance;
}
.first::first-letter {
  initial-letter: 3;
  color: #a4551e;
  margin-right: 10px;
}
/* Step 5: write here */`, test: 'return sheet(".letter {\\n  max-width: 420px;\\n  margin: auto;\\n  padding: 28px;\\n  background: #fffaf0;\\n  color: #33261a;\\n  font: 18px/1.65 Georgia, serif;\\n}\\n.place {\\n  text-align: right;\\n  text-transform: uppercase;\\n  font-size: 13px;\\n  letter-spacing: 2px;\\n  color: #a4551e;\\n}\\nh1 {\\n  font-size: 34px;\\n  font-weight: 400;\\n  line-height: 1.15;\\n  text-wrap: balance;\\n}\\n.first::first-letter {\\n  initial-letter: 3;\\n  color: #a4551e;\\n  margin-right: 10px;\\n}\\na {\\n  color: inherit;\\n  text-decoration: underline dotted 2px #a4551e;\\n  text-underline-offset: 4px;\\n}");', solution: `.letter {
  max-width: 420px;
  margin: auto;
  padding: 28px;
  background: #fffaf0;
  color: #33261a;
  font: 18px/1.65 Georgia, serif;
}
.place {
  text-align: right;
  text-transform: uppercase;
  font-size: 13px;
  letter-spacing: 2px;
  color: #a4551e;
}
h1 {
  font-size: 34px;
  font-weight: 400;
  line-height: 1.15;
  text-wrap: balance;
}
.first::first-letter {
  initial-letter: 3;
  color: #a4551e;
  margin-right: 10px;
}
a {
  color: inherit;
  text-decoration: underline dotted 2px #a4551e;
  text-underline-offset: 4px;
}` } },
    { exercise: { task: { en: '**Step 6.** `.end`: on the right, slanted (`font-style: italic`), with `32px` of margin above.', hi: '**Step 6.** `.end`: right mein, tirchha (`font-style: italic`), upar `32px` margin.' }, html: `<article class="letter">
  <p class="place">Fort Kochi, in the rain</p>
  <h1>Dear Leela, the mangoes are ripe</h1>
  <p class="first">Since Monday the whole street smells of them. The children throw stones, the monkeys throw back, and Mr Rao has moved his chair under the tree to guard it, with a book he never turns a page of.</p>
  <p>Come before Sunday. After that there will be only jam, and you know what I think of <s>your</s> my jam. The bus is <a href="#bus">number 42</a>, it takes long, and that is the best thing about it.</p>
  <p class="end">Yours, with sticky hands,<br>Asha</p>
</article>`, starter: `.letter {
  max-width: 420px;
  margin: auto;
  padding: 28px;
  background: #fffaf0;
  color: #33261a;
  font: 18px/1.65 Georgia, serif;
}
.place {
  text-align: right;
  text-transform: uppercase;
  font-size: 13px;
  letter-spacing: 2px;
  color: #a4551e;
}
h1 {
  font-size: 34px;
  font-weight: 400;
  line-height: 1.15;
  text-wrap: balance;
}
.first::first-letter {
  initial-letter: 3;
  color: #a4551e;
  margin-right: 10px;
}
a {
  color: inherit;
  text-decoration: underline dotted 2px #a4551e;
  text-underline-offset: 4px;
}
/* Step 6: write here */`, test: 'return sheet(".letter {\\n  max-width: 420px;\\n  margin: auto;\\n  padding: 28px;\\n  background: #fffaf0;\\n  color: #33261a;\\n  font: 18px/1.65 Georgia, serif;\\n}\\n.place {\\n  text-align: right;\\n  text-transform: uppercase;\\n  font-size: 13px;\\n  letter-spacing: 2px;\\n  color: #a4551e;\\n}\\nh1 {\\n  font-size: 34px;\\n  font-weight: 400;\\n  line-height: 1.15;\\n  text-wrap: balance;\\n}\\n.first::first-letter {\\n  initial-letter: 3;\\n  color: #a4551e;\\n  margin-right: 10px;\\n}\\na {\\n  color: inherit;\\n  text-decoration: underline dotted 2px #a4551e;\\n  text-underline-offset: 4px;\\n}\\n.end {\\n  text-align: right;\\n  font-style: italic;\\n  margin-top: 32px;\\n}");', solution: `.letter {
  max-width: 420px;
  margin: auto;
  padding: 28px;
  background: #fffaf0;
  color: #33261a;
  font: 18px/1.65 Georgia, serif;
}
.place {
  text-align: right;
  text-transform: uppercase;
  font-size: 13px;
  letter-spacing: 2px;
  color: #a4551e;
}
h1 {
  font-size: 34px;
  font-weight: 400;
  line-height: 1.15;
  text-wrap: balance;
}
.first::first-letter {
  initial-letter: 3;
  color: #a4551e;
  margin-right: 10px;
}
a {
  color: inherit;
  text-decoration: underline dotted 2px #a4551e;
  text-underline-offset: 4px;
}
.end {
  text-align: right;
  font-style: italic;
  margin-top: 32px;
}` } },
  ],
};
