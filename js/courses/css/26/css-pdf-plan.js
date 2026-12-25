export default {
  id: 'css-pdf-plan',
  title: { en: 'PDFs: calendars, planners, invitations', hi: 'PDF: calendar, planner, invitation' },
  blocks: [
    { en: `Paper has a fixed size. So the rules are strict, and that makes it easy:

1. \`@page\` gives the size, \`.sheet\` is exactly as large (0.2 mm less in height, so that no empty page follows).
2. Measures in \`mm\`, letters in \`pt\`.
3. \`print-color-adjust: exact\` brings the colours onto the paper.
4. \`zoom\` inside of \`@media screen\` only makes it small for your screen.

Press **Print / PDF** above the preview: that is your file.`, hi: `Kaagaz ka size fixed hai. Isliye niyam sakht, aur isse aasaan:

1. \`@page\` size deta hai, \`.sheet\` bilkul utni (height 0.2 mm kam, taaki khaali page na aaye).
2. Naap \`mm\` mein, akshar \`pt\` mein.
3. \`print-color-adjust: exact\` rang kaagaz tak laata hai.
4. \`@media screen\` ke andar \`zoom\` sirf screen ke liye chhota karta hai.

Preview ke upar **Print / PDF** dabao: wahi tumhari file hai.` },
    { h: { en: 'Calendar month: January 2027', hi: 'Calendar ka mahina: January 2027' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`14mm\` air inside, ground \`#eef7fb\`, letters \`#0b3954\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`h1\`**: outer distance \`0 0 10mm\`, letters \`#0c74a0\`, letters \`58pt\` big, line height \`1\`, distance between the letters \`-0.03em\`
- **\`ol\`**: a grid, seven equal columns, \`2mm\` between them, no margin, no padding, no points
- **\`li\`**: \`26mm\` high, \`2mm\` air inside, padding and border count into the width, corners \`2mm\`, ground \`#cfe7f2\`, letters \`14pt\` big
- **\`.d\`**: \`auto\` high, no ground, weight \`700\`
- **\`.me\`**: ground \`#0c74a0\`, letters \`#ffffff\`, weight \`800\`
- **\`.sheet > p\`**: outer distance \`12mm 0 0\`, letters \`16pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`14mm\` hawa, zameen \`#eef7fb\`, akshar \`#0b3954\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`h1\`**: bahar \`0 0 10mm\` doori, akshar \`#0c74a0\`, akshar \`58pt\` bade, line height \`1\`, aksharon ke beech \`-0.03em\`
- **\`ol\`**: ek grid, saat barabar column, beech mein \`2mm\`, bina margin, bina padding, bina points
- **\`li\`**: \`26mm\` ooncha, andar \`2mm\` hawa, padding aur border chaudai mein gine, kone \`2mm\`, zameen \`#cfe7f2\`, akshar \`14pt\` bade
- **\`.d\`**: \`auto\` ooncha, bina zameen, motai \`700\`
- **\`.me\`**: zameen \`#0c74a0\`, akshar \`#ffffff\`, motai \`800\`
- **\`.sheet > p\`**: bahar \`12mm 0 0\` doori, akshar \`16pt\` bade` }, html: `<section class="sheet">
  <h1>January 2027</h1>
  <ol>
    <li class="d">Mo</li>
    <li class="d">Tu</li>
    <li class="d">We</li>
    <li class="d">Th</li>
    <li class="d">Fr</li>
    <li class="d">Sa</li>
    <li class="d">Su</li>
    <li style="grid-column: 5">1</li>
    <li>2</li>
    <li>3</li>
    <li>4</li>
    <li>5</li>
    <li>6</li>
    <li>7</li>
    <li>8</li>
    <li>9</li>
    <li>10</li>
    <li>11</li>
    <li>12</li>
    <li>13</li>
    <li class="me">14</li>
    <li>15</li>
    <li>16</li>
    <li>17</li>
    <li>18</li>
    <li>19</li>
    <li>20</li>
    <li>21</li>
    <li>22</li>
    <li>23</li>
    <li>24</li>
    <li>25</li>
    <li>26</li>
    <li>27</li>
    <li>28</li>
    <li>29</li>
    <li>30</li>
    <li>31</li>
  </ol>
  <p>The 14th is the kite day. Look at the wind first.</p>
</section>`, starter: `@page {

}
body {

}
@media screen {
  body {

  }
}
.sheet {

}
h1 {

}
ol {

}
li {

}
.d {

}
.me {

}
.sheet > p {

}`, test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 14mm;\\n  background: #eef7fb;\\n  color: #0b3954;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0 0 10mm;\\n  color: #0c74a0;\\n  font-size: 58pt;\\n  line-height: 1;\\n  letter-spacing: -0.03em;\\n}\\nol {\\n  display: grid;\\n  grid-template-columns: repeat(7, 1fr);\\n  gap: 2mm;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  height: 26mm;\\n  padding: 2mm;\\n  box-sizing: border-box;\\n  border-radius: 2mm;\\n  background: #cfe7f2;\\n  font-size: 14pt;\\n}\\n.d {\\n  height: auto;\\n  background: none;\\n  font-weight: 700;\\n}\\n.me {\\n  background: #0c74a0;\\n  color: #ffffff;\\n  font-weight: 800;\\n}\\n.sheet > p {\\n  margin: 12mm 0 0;\\n  font-size: 16pt;\\n}");', solution: `@page {
  size: 210mm 297mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 14mm;
  background: #eef7fb;
  color: #0b3954;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0 0 10mm;
  color: #0c74a0;
  font-size: 58pt;
  line-height: 1;
  letter-spacing: -0.03em;
}
ol {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2mm;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  height: 26mm;
  padding: 2mm;
  box-sizing: border-box;
  border-radius: 2mm;
  background: #cfe7f2;
  font-size: 14pt;
}
.d {
  height: auto;
  background: none;
  font-weight: 700;
}
.me {
  background: #0c74a0;
  color: #ffffff;
  font-weight: 800;
}
.sheet > p {
  margin: 12mm 0 0;
  font-size: 16pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `gap`, `list-style`, `border-radius`, `font-weight`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `gap`, `list-style`, `border-radius`, `font-weight`' } } },
    { h: { en: 'Calendar month: March 2027', hi: 'Calendar ka mahina: March 2027' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`14mm\` air inside, ground \`#f1f5ee\`, letters \`#1e3a2b\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`h1\`**: outer distance \`0 0 10mm\`, letters \`#35703f\`, letters \`60pt\` big, line height \`1\`, distance between the letters \`-0.03em\`
- **\`ol\`**: a grid, seven equal columns, \`0mm\` between them, no margin, no padding, no points
- **\`li\`**: \`27mm\` high, \`2mm\` air inside, padding and border count into the width, corners \`0mm\`, ground \`#dbe8d6\`, letters \`14pt\` big
- **\`.d\`**: \`auto\` high, no ground, weight \`700\`
- **\`.me\`**: ground \`#35703f\`, letters \`#ffffff\`, weight \`800\`
- **\`.sheet > p\`**: outer distance \`12mm 0 0\`, letters \`16pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`14mm\` hawa, zameen \`#f1f5ee\`, akshar \`#1e3a2b\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`h1\`**: bahar \`0 0 10mm\` doori, akshar \`#35703f\`, akshar \`60pt\` bade, line height \`1\`, aksharon ke beech \`-0.03em\`
- **\`ol\`**: ek grid, saat barabar column, beech mein \`0mm\`, bina margin, bina padding, bina points
- **\`li\`**: \`27mm\` ooncha, andar \`2mm\` hawa, padding aur border chaudai mein gine, kone \`0mm\`, zameen \`#dbe8d6\`, akshar \`14pt\` bade
- **\`.d\`**: \`auto\` ooncha, bina zameen, motai \`700\`
- **\`.me\`**: zameen \`#35703f\`, akshar \`#ffffff\`, motai \`800\`
- **\`.sheet > p\`**: bahar \`12mm 0 0\` doori, akshar \`16pt\` bade` }, html: `<section class="sheet">
  <h1>March 2027</h1>
  <ol>
    <li class="d">Mo</li>
    <li class="d">Tu</li>
    <li class="d">We</li>
    <li class="d">Th</li>
    <li class="d">Fr</li>
    <li class="d">Sa</li>
    <li class="d">Su</li>
    <li style="grid-column: 1">1</li>
    <li>2</li>
    <li>3</li>
    <li>4</li>
    <li>5</li>
    <li>6</li>
    <li>7</li>
    <li>8</li>
    <li>9</li>
    <li>10</li>
    <li>11</li>
    <li>12</li>
    <li>13</li>
    <li>14</li>
    <li>15</li>
    <li>16</li>
    <li>17</li>
    <li>18</li>
    <li>19</li>
    <li class="me">20</li>
    <li>21</li>
    <li>22</li>
    <li>23</li>
    <li>24</li>
    <li>25</li>
    <li>26</li>
    <li>27</li>
    <li>28</li>
    <li>29</li>
    <li>30</li>
    <li>31</li>
  </ol>
  <p>On the 20th day and night are equally long.</p>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 14mm;\\n  background: #f1f5ee;\\n  color: #1e3a2b;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0 0 10mm;\\n  color: #35703f;\\n  font-size: 60pt;\\n  line-height: 1;\\n  letter-spacing: -0.03em;\\n}\\nol {\\n  display: grid;\\n  grid-template-columns: repeat(7, 1fr);\\n  gap: 0mm;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  height: 27mm;\\n  padding: 2mm;\\n  box-sizing: border-box;\\n  border-radius: 0mm;\\n  background: #dbe8d6;\\n  font-size: 14pt;\\n}\\n.d {\\n  height: auto;\\n  background: none;\\n  font-weight: 700;\\n}\\n.me {\\n  background: #35703f;\\n  color: #ffffff;\\n  font-weight: 800;\\n}\\n.sheet > p {\\n  margin: 12mm 0 0;\\n  font-size: 16pt;\\n}");', solution: `@page {
  size: 210mm 297mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 14mm;
  background: #f1f5ee;
  color: #1e3a2b;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0 0 10mm;
  color: #35703f;
  font-size: 60pt;
  line-height: 1;
  letter-spacing: -0.03em;
}
ol {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0mm;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  height: 27mm;
  padding: 2mm;
  box-sizing: border-box;
  border-radius: 0mm;
  background: #dbe8d6;
  font-size: 14pt;
}
.d {
  height: auto;
  background: none;
  font-weight: 700;
}
.me {
  background: #35703f;
  color: #ffffff;
  font-weight: 800;
}
.sheet > p {
  margin: 12mm 0 0;
  font-size: 16pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `gap`, `list-style`, `border-radius`, `font-weight`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `gap`, `list-style`, `border-radius`, `font-weight`' } } },
    { h: { en: 'Calendar month: June 2027', hi: 'Calendar ka mahina: June 2027' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`14mm\` air inside, ground \`#fff0f3\`, letters \`#5a1230\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`h1\`**: outer distance \`0 0 10mm\`, letters \`#c92a5f\`, letters \`62pt\` big, line height \`1\`, distance between the letters \`-0.03em\`
- **\`ol\`**: a grid, seven equal columns, \`3mm\` between them, no margin, no padding, no points
- **\`li\`**: \`28mm\` high, \`2mm\` air inside, padding and border count into the width, corners \`4mm\`, ground \`#ffd3de\`, letters \`14pt\` big
- **\`.d\`**: \`auto\` high, no ground, weight \`700\`
- **\`.me\`**: ground \`#c92a5f\`, letters \`#ffffff\`, weight \`800\`
- **\`.sheet > p\`**: outer distance \`12mm 0 0\`, letters \`16pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`14mm\` hawa, zameen \`#fff0f3\`, akshar \`#5a1230\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`h1\`**: bahar \`0 0 10mm\` doori, akshar \`#c92a5f\`, akshar \`62pt\` bade, line height \`1\`, aksharon ke beech \`-0.03em\`
- **\`ol\`**: ek grid, saat barabar column, beech mein \`3mm\`, bina margin, bina padding, bina points
- **\`li\`**: \`28mm\` ooncha, andar \`2mm\` hawa, padding aur border chaudai mein gine, kone \`4mm\`, zameen \`#ffd3de\`, akshar \`14pt\` bade
- **\`.d\`**: \`auto\` ooncha, bina zameen, motai \`700\`
- **\`.me\`**: zameen \`#c92a5f\`, akshar \`#ffffff\`, motai \`800\`
- **\`.sheet > p\`**: bahar \`12mm 0 0\` doori, akshar \`16pt\` bade` }, html: `<section class="sheet">
  <h1>June 2027</h1>
  <ol>
    <li class="d">Mo</li>
    <li class="d">Tu</li>
    <li class="d">We</li>
    <li class="d">Th</li>
    <li class="d">Fr</li>
    <li class="d">Sa</li>
    <li class="d">Su</li>
    <li style="grid-column: 2">1</li>
    <li>2</li>
    <li>3</li>
    <li>4</li>
    <li>5</li>
    <li>6</li>
    <li>7</li>
    <li>8</li>
    <li>9</li>
    <li>10</li>
    <li>11</li>
    <li>12</li>
    <li>13</li>
    <li>14</li>
    <li>15</li>
    <li>16</li>
    <li>17</li>
    <li>18</li>
    <li>19</li>
    <li>20</li>
    <li class="me">21</li>
    <li>22</li>
    <li>23</li>
    <li>24</li>
    <li>25</li>
    <li>26</li>
    <li>27</li>
    <li>28</li>
    <li>29</li>
    <li>30</li>
  </ol>
  <p>The longest day. Dinner outside.</p>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 14mm;\\n  background: #fff0f3;\\n  color: #5a1230;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0 0 10mm;\\n  color: #c92a5f;\\n  font-size: 62pt;\\n  line-height: 1;\\n  letter-spacing: -0.03em;\\n}\\nol {\\n  display: grid;\\n  grid-template-columns: repeat(7, 1fr);\\n  gap: 3mm;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  height: 28mm;\\n  padding: 2mm;\\n  box-sizing: border-box;\\n  border-radius: 4mm;\\n  background: #ffd3de;\\n  font-size: 14pt;\\n}\\n.d {\\n  height: auto;\\n  background: none;\\n  font-weight: 700;\\n}\\n.me {\\n  background: #c92a5f;\\n  color: #ffffff;\\n  font-weight: 800;\\n}\\n.sheet > p {\\n  margin: 12mm 0 0;\\n  font-size: 16pt;\\n}");', solution: `@page {
  size: 210mm 297mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 14mm;
  background: #fff0f3;
  color: #5a1230;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0 0 10mm;
  color: #c92a5f;
  font-size: 62pt;
  line-height: 1;
  letter-spacing: -0.03em;
}
ol {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 3mm;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  height: 28mm;
  padding: 2mm;
  box-sizing: border-box;
  border-radius: 4mm;
  background: #ffd3de;
  font-size: 14pt;
}
.d {
  height: auto;
  background: none;
  font-weight: 700;
}
.me {
  background: #c92a5f;
  color: #ffffff;
  font-weight: 800;
}
.sheet > p {
  margin: 12mm 0 0;
  font-size: 16pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `gap`, `list-style`, `border-radius`, `font-weight`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `gap`, `list-style`, `border-radius`, `font-weight`' } } },
    { h: { en: 'Calendar month: October 2027', hi: 'Calendar ka mahina: October 2027' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`14mm\` air inside, ground \`#f3f5f7\`, letters \`#1f2a36\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`h1\`**: outer distance \`0 0 10mm\`, letters \`#3f6483\`, letters \`64pt\` big, line height \`1\`, distance between the letters \`-0.03em\`
- **\`ol\`**: a grid, seven equal columns, \`1mm\` between them, no margin, no padding, no points
- **\`li\`**: \`29mm\` high, \`2mm\` air inside, padding and border count into the width, corners \`1mm\`, ground \`#dbe3ea\`, letters \`14pt\` big
- **\`.d\`**: \`auto\` high, no ground, weight \`700\`
- **\`.me\`**: ground \`#3f6483\`, letters \`#ffffff\`, weight \`800\`
- **\`.sheet > p\`**: outer distance \`12mm 0 0\`, letters \`16pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`14mm\` hawa, zameen \`#f3f5f7\`, akshar \`#1f2a36\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`h1\`**: bahar \`0 0 10mm\` doori, akshar \`#3f6483\`, akshar \`64pt\` bade, line height \`1\`, aksharon ke beech \`-0.03em\`
- **\`ol\`**: ek grid, saat barabar column, beech mein \`1mm\`, bina margin, bina padding, bina points
- **\`li\`**: \`29mm\` ooncha, andar \`2mm\` hawa, padding aur border chaudai mein gine, kone \`1mm\`, zameen \`#dbe3ea\`, akshar \`14pt\` bade
- **\`.d\`**: \`auto\` ooncha, bina zameen, motai \`700\`
- **\`.me\`**: zameen \`#3f6483\`, akshar \`#ffffff\`, motai \`800\`
- **\`.sheet > p\`**: bahar \`12mm 0 0\` doori, akshar \`16pt\` bade` }, html: `<section class="sheet">
  <h1>October 2027</h1>
  <ol>
    <li class="d">Mo</li>
    <li class="d">Tu</li>
    <li class="d">We</li>
    <li class="d">Th</li>
    <li class="d">Fr</li>
    <li class="d">Sa</li>
    <li class="d">Su</li>
    <li style="grid-column: 5">1</li>
    <li>2</li>
    <li>3</li>
    <li>4</li>
    <li>5</li>
    <li>6</li>
    <li>7</li>
    <li>8</li>
    <li class="me">9</li>
    <li>10</li>
    <li>11</li>
    <li>12</li>
    <li>13</li>
    <li>14</li>
    <li>15</li>
    <li>16</li>
    <li>17</li>
    <li>18</li>
    <li>19</li>
    <li>20</li>
    <li>21</li>
    <li>22</li>
    <li>23</li>
    <li>24</li>
    <li>25</li>
    <li>26</li>
    <li>27</li>
    <li>28</li>
    <li>29</li>
    <li>30</li>
    <li>31</li>
  </ol>
  <p>Two passes, one pair of boots, from the 9th.</p>
</section>`, starter: `@page {

}
body {

}
@media screen {
  body {

  }
}
.sheet {

}
h1 {

}
ol {

}
li {

}
.d {

}
.me {

}
.sheet > p {

}`, test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 14mm;\\n  background: #f3f5f7;\\n  color: #1f2a36;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0 0 10mm;\\n  color: #3f6483;\\n  font-size: 64pt;\\n  line-height: 1;\\n  letter-spacing: -0.03em;\\n}\\nol {\\n  display: grid;\\n  grid-template-columns: repeat(7, 1fr);\\n  gap: 1mm;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  height: 29mm;\\n  padding: 2mm;\\n  box-sizing: border-box;\\n  border-radius: 1mm;\\n  background: #dbe3ea;\\n  font-size: 14pt;\\n}\\n.d {\\n  height: auto;\\n  background: none;\\n  font-weight: 700;\\n}\\n.me {\\n  background: #3f6483;\\n  color: #ffffff;\\n  font-weight: 800;\\n}\\n.sheet > p {\\n  margin: 12mm 0 0;\\n  font-size: 16pt;\\n}");', solution: `@page {
  size: 210mm 297mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 14mm;
  background: #f3f5f7;
  color: #1f2a36;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0 0 10mm;
  color: #3f6483;
  font-size: 64pt;
  line-height: 1;
  letter-spacing: -0.03em;
}
ol {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1mm;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  height: 29mm;
  padding: 2mm;
  box-sizing: border-box;
  border-radius: 1mm;
  background: #dbe3ea;
  font-size: 14pt;
}
.d {
  height: auto;
  background: none;
  font-weight: 700;
}
.me {
  background: #3f6483;
  color: #ffffff;
  font-weight: 800;
}
.sheet > p {
  margin: 12mm 0 0;
  font-size: 16pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `gap`, `list-style`, `border-radius`, `font-weight`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `gap`, `list-style`, `border-radius`, `font-weight`' } } },
    { h: { en: 'Week planner: Week 12', hi: 'Hafte ka planner: Week 12' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`297mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`12mm\` air inside, ground \`#effaf5\`, letters \`#12403a\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex)
- **\`h1\`**: outer distance \`0 0 7mm\`, letters \`28pt\` big, line height \`1\`
- **\`main\`**: flex \`1\`, a grid, seven equal columns, \`3mm\` between them
- **\`main section\`**: \`4mm\` air inside, line above \`3mm solid #0f7f66\`, ground \`#cdeee2\`
- **\`main section:nth-last-child(-n + 2)\`**: ground \`#0f7f66\`, letters \`#ffffff\`
- **\`h2\`**: outer distance \`0 0 4mm\`, letters \`15pt\` big
- **\`main p\`**: no margin`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`297mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`12mm\` hawa, zameen \`#effaf5\`, akshar \`#12403a\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex)
- **\`h1\`**: bahar \`0 0 7mm\` doori, akshar \`28pt\` bade, line height \`1\`
- **\`main\`**: flex \`1\`, ek grid, saat barabar column, beech mein \`3mm\`
- **\`main section\`**: andar \`4mm\` hawa, upar line \`3mm solid #0f7f66\`, zameen \`#cdeee2\`
- **\`main section:nth-last-child(-n + 2)\`**: zameen \`#0f7f66\`, akshar \`#ffffff\`
- **\`h2\`**: bahar \`0 0 4mm\` doori, akshar \`15pt\` bade
- **\`main p\`**: bina margin` }, html: `<section class="sheet">
  <h1>Week 12</h1>
  <main>
    <section>
      <h2>Mon</h2>
      <p>Swim at six</p>
    </section>
    <section>
      <h2>Tue</h2>
      <p>Bank, really</p>
    </section>
    <section>
      <h2>Wed</h2>
      <p>Leela, dinner</p>
    </section>
    <section>
      <h2>Thu</h2>
      <p>Write</p>
    </section>
    <section>
      <h2>Fri</h2>
      <p>Send it</p>
    </section>
    <section>
      <h2>Sat</h2>
      <p>Market</p>
    </section>
    <section>
      <h2>Sun</h2>
      <p>Nothing</p>
    </section>
  </main>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 297mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  width: 297mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 12mm;\\n  background: #effaf5;\\n  color: #12403a;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n}\\nh1 {\\n  margin: 0 0 7mm;\\n  font-size: 28pt;\\n  line-height: 1;\\n}\\nmain {\\n  flex: 1;\\n  display: grid;\\n  grid-template-columns: repeat(7, 1fr);\\n  gap: 3mm;\\n}\\nmain section {\\n  padding: 4mm;\\n  border-top: 3mm solid #0f7f66;\\n  background: #cdeee2;\\n}\\nmain section:nth-last-child(-n + 2) {\\n  background: #0f7f66;\\n  color: #ffffff;\\n}\\nh2 {\\n  margin: 0 0 4mm;\\n  font-size: 15pt;\\n}\\nmain p {\\n  margin: 0;\\n}");', solution: `@page {
  size: 297mm 210mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.3;
  }
}
.sheet {
  width: 297mm;
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 12mm;
  background: #effaf5;
  color: #12403a;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
}
h1 {
  margin: 0 0 7mm;
  font-size: 28pt;
  line-height: 1;
}
main {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 3mm;
}
main section {
  padding: 4mm;
  border-top: 3mm solid #0f7f66;
  background: #cdeee2;
}
main section:nth-last-child(-n + 2) {
  background: #0f7f66;
  color: #ffffff;
}
h2 {
  margin: 0 0 4mm;
  font-size: 15pt;
}
main p {
  margin: 0;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `flex`, `grid-template-columns`, `gap`, `border-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `flex`, `grid-template-columns`, `gap`, `border-top`' } } },
    { h: { en: 'Week planner: Exam week', hi: 'Hafte ka planner: Exam week' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`297mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`12mm\` air inside, ground \`#15122b\`, letters \`#f5efff\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex)
- **\`h1\`**: outer distance \`0 0 7mm\`, letters \`29pt\` big, line height \`1\`
- **\`main\`**: flex \`1\`, a grid, four equal columns, \`5mm\` between them
- **\`main section\`**: \`4mm\` air inside, line above \`1mm solid #ff9d5c\`, ground \`#28224a\`
- **\`main section:nth-last-child(-n + 2)\`**: ground \`#ff9d5c\`, letters \`#1f0f02\`
- **\`h2\`**: outer distance \`0 0 4mm\`, letters \`15pt\` big
- **\`main p\`**: no margin`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`297mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`12mm\` hawa, zameen \`#15122b\`, akshar \`#f5efff\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex)
- **\`h1\`**: bahar \`0 0 7mm\` doori, akshar \`29pt\` bade, line height \`1\`
- **\`main\`**: flex \`1\`, ek grid, chaar barabar column, beech mein \`5mm\`
- **\`main section\`**: andar \`4mm\` hawa, upar line \`1mm solid #ff9d5c\`, zameen \`#28224a\`
- **\`main section:nth-last-child(-n + 2)\`**: zameen \`#ff9d5c\`, akshar \`#1f0f02\`
- **\`h2\`**: bahar \`0 0 4mm\` doori, akshar \`15pt\` bade
- **\`main p\`**: bina margin` }, html: `<section class="sheet">
  <h1>Exam week</h1>
  <main>
    <section>
      <h2>Mon</h2>
      <p>Grid, 40 tasks</p>
    </section>
    <section>
      <h2>Tue</h2>
      <p>SQL joins</p>
    </section>
    <section>
      <h2>Wed</h2>
      <p>Old papers</p>
    </section>
    <section>
      <h2>Thu</h2>
      <p>Weak points</p>
    </section>
    <section>
      <h2>Fri</h2>
      <p>Sleep early</p>
    </section>
    <section>
      <h2>Sat</h2>
      <p>Exam, 9:00</p>
    </section>
    <section>
      <h2>Sun</h2>
      <p>Soup and films</p>
    </section>
  </main>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 297mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  width: 297mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 12mm;\\n  background: #15122b;\\n  color: #f5efff;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n}\\nh1 {\\n  margin: 0 0 7mm;\\n  font-size: 29pt;\\n  line-height: 1;\\n}\\nmain {\\n  flex: 1;\\n  display: grid;\\n  grid-template-columns: repeat(4, 1fr);\\n  gap: 5mm;\\n}\\nmain section {\\n  padding: 4mm;\\n  border-top: 1mm solid #ff9d5c;\\n  background: #28224a;\\n}\\nmain section:nth-last-child(-n + 2) {\\n  background: #ff9d5c;\\n  color: #1f0f02;\\n}\\nh2 {\\n  margin: 0 0 4mm;\\n  font-size: 15pt;\\n}\\nmain p {\\n  margin: 0;\\n}");', solution: `@page {
  size: 297mm 210mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.3;
  }
}
.sheet {
  width: 297mm;
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 12mm;
  background: #15122b;
  color: #f5efff;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
}
h1 {
  margin: 0 0 7mm;
  font-size: 29pt;
  line-height: 1;
}
main {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 5mm;
}
main section {
  padding: 4mm;
  border-top: 1mm solid #ff9d5c;
  background: #28224a;
}
main section:nth-last-child(-n + 2) {
  background: #ff9d5c;
  color: #1f0f02;
}
h2 {
  margin: 0 0 4mm;
  font-size: 15pt;
}
main p {
  margin: 0;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `flex`, `grid-template-columns`, `gap`, `border-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `flex`, `grid-template-columns`, `gap`, `border-top`' } } },
    { h: { en: 'Week planner: Training', hi: 'Hafte ka planner: Training' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`297mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`12mm\` air inside, ground \`#fff8df\`, letters \`#3a3000\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex)
- **\`h1\`**: outer distance \`0 0 7mm\`, letters \`30pt\` big, line height \`1\`
- **\`main\`**: flex \`1\`, a grid, seven equal columns, \`0mm\` between them
- **\`main section\`**: \`4mm\` air inside, line above \`2mm solid #e0a400\`, ground \`#fbe9a6\`
- **\`main section:nth-last-child(-n + 2)\`**: ground \`#e0a400\`, letters \`#241d00\`
- **\`h2\`**: outer distance \`0 0 4mm\`, letters \`15pt\` big
- **\`main p\`**: no margin`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`297mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`12mm\` hawa, zameen \`#fff8df\`, akshar \`#3a3000\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex)
- **\`h1\`**: bahar \`0 0 7mm\` doori, akshar \`30pt\` bade, line height \`1\`
- **\`main\`**: flex \`1\`, ek grid, saat barabar column, beech mein \`0mm\`
- **\`main section\`**: andar \`4mm\` hawa, upar line \`2mm solid #e0a400\`, zameen \`#fbe9a6\`
- **\`main section:nth-last-child(-n + 2)\`**: zameen \`#e0a400\`, akshar \`#241d00\`
- **\`h2\`**: bahar \`0 0 4mm\` doori, akshar \`15pt\` bade
- **\`main p\`**: bina margin` }, html: `<section class="sheet">
  <h1>Training</h1>
  <main>
    <section>
      <h2>Mon</h2>
      <p>5 km, slow</p>
    </section>
    <section>
      <h2>Tue</h2>
      <p>Strong legs</p>
    </section>
    <section>
      <h2>Wed</h2>
      <p>Rest</p>
    </section>
    <section>
      <h2>Thu</h2>
      <p>8 km</p>
    </section>
    <section>
      <h2>Fri</h2>
      <p>Stretch</p>
    </section>
    <section>
      <h2>Sat</h2>
      <p>14 km</p>
    </section>
    <section>
      <h2>Sun</h2>
      <p>Eat</p>
    </section>
  </main>
</section>`, starter: `@page {

}
body {

}
@media screen {
  body {

  }
}
.sheet {

}
.sheet {

}
h1 {

}
main {

}
main section {

}
main section:nth-last-child(-n + 2) {

}
h2 {

}
main p {

}`, test: 'return sheet("@page {\\n  size: 297mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  width: 297mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 12mm;\\n  background: #fff8df;\\n  color: #3a3000;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n}\\nh1 {\\n  margin: 0 0 7mm;\\n  font-size: 30pt;\\n  line-height: 1;\\n}\\nmain {\\n  flex: 1;\\n  display: grid;\\n  grid-template-columns: repeat(7, 1fr);\\n  gap: 0mm;\\n}\\nmain section {\\n  padding: 4mm;\\n  border-top: 2mm solid #e0a400;\\n  background: #fbe9a6;\\n}\\nmain section:nth-last-child(-n + 2) {\\n  background: #e0a400;\\n  color: #241d00;\\n}\\nh2 {\\n  margin: 0 0 4mm;\\n  font-size: 15pt;\\n}\\nmain p {\\n  margin: 0;\\n}");', solution: `@page {
  size: 297mm 210mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.3;
  }
}
.sheet {
  width: 297mm;
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 12mm;
  background: #fff8df;
  color: #3a3000;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
}
h1 {
  margin: 0 0 7mm;
  font-size: 30pt;
  line-height: 1;
}
main {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0mm;
}
main section {
  padding: 4mm;
  border-top: 2mm solid #e0a400;
  background: #fbe9a6;
}
main section:nth-last-child(-n + 2) {
  background: #e0a400;
  color: #241d00;
}
h2 {
  margin: 0 0 4mm;
  font-size: 15pt;
}
main p {
  margin: 0;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `flex`, `grid-template-columns`, `gap`, `border-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `flex`, `grid-template-columns`, `gap`, `border-top`' } } },
    { h: { en: 'Week planner: Kitchen plan', hi: 'Hafte ka planner: Kitchen plan' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`297mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`12mm\` air inside, ground \`#faf6ee\`, letters \`#3b1f1b\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex)
- **\`h1\`**: outer distance \`0 0 7mm\`, letters \`31pt\` big, line height \`1\`
- **\`main\`**: flex \`1\`, a grid, four equal columns, \`3mm\` between them
- **\`main section\`**: \`4mm\` air inside, line above \`5mm solid #a4343a\`, ground \`#eddccf\`
- **\`main section:nth-last-child(-n + 2)\`**: ground \`#a4343a\`, letters \`#ffffff\`
- **\`h2\`**: outer distance \`0 0 4mm\`, letters \`15pt\` big
- **\`main p\`**: no margin`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`297mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`12mm\` hawa, zameen \`#faf6ee\`, akshar \`#3b1f1b\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex)
- **\`h1\`**: bahar \`0 0 7mm\` doori, akshar \`31pt\` bade, line height \`1\`
- **\`main\`**: flex \`1\`, ek grid, chaar barabar column, beech mein \`3mm\`
- **\`main section\`**: andar \`4mm\` hawa, upar line \`5mm solid #a4343a\`, zameen \`#eddccf\`
- **\`main section:nth-last-child(-n + 2)\`**: zameen \`#a4343a\`, akshar \`#ffffff\`
- **\`h2\`**: bahar \`0 0 4mm\` doori, akshar \`15pt\` bade
- **\`main p\`**: bina margin` }, html: `<section class="sheet">
  <h1>Kitchen plan</h1>
  <main>
    <section>
      <h2>Mon</h2>
      <p>Lemon rice</p>
    </section>
    <section>
      <h2>Tue</h2>
      <p>Soup</p>
    </section>
    <section>
      <h2>Wed</h2>
      <p>What is left</p>
    </section>
    <section>
      <h2>Thu</h2>
      <p>Dal</p>
    </section>
    <section>
      <h2>Fri</h2>
      <p>Fish</p>
    </section>
    <section>
      <h2>Sat</h2>
      <p>Guests, help</p>
    </section>
    <section>
      <h2>Sun</h2>
      <p>Pancakes</p>
    </section>
  </main>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 297mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  width: 297mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 12mm;\\n  background: #faf6ee;\\n  color: #3b1f1b;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n}\\nh1 {\\n  margin: 0 0 7mm;\\n  font-size: 31pt;\\n  line-height: 1;\\n}\\nmain {\\n  flex: 1;\\n  display: grid;\\n  grid-template-columns: repeat(4, 1fr);\\n  gap: 3mm;\\n}\\nmain section {\\n  padding: 4mm;\\n  border-top: 5mm solid #a4343a;\\n  background: #eddccf;\\n}\\nmain section:nth-last-child(-n + 2) {\\n  background: #a4343a;\\n  color: #ffffff;\\n}\\nh2 {\\n  margin: 0 0 4mm;\\n  font-size: 15pt;\\n}\\nmain p {\\n  margin: 0;\\n}");', solution: `@page {
  size: 297mm 210mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.3;
  }
}
.sheet {
  width: 297mm;
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 12mm;
  background: #faf6ee;
  color: #3b1f1b;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
}
h1 {
  margin: 0 0 7mm;
  font-size: 31pt;
  line-height: 1;
}
main {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 3mm;
}
main section {
  padding: 4mm;
  border-top: 5mm solid #a4343a;
  background: #eddccf;
}
main section:nth-last-child(-n + 2) {
  background: #a4343a;
  color: #ffffff;
}
h2 {
  margin: 0 0 4mm;
  font-size: 15pt;
}
main p {
  margin: 0;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `flex`, `grid-template-columns`, `gap`, `border-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `flex`, `grid-template-columns`, `gap`, `border-top`' } } },
    { h: { en: 'Invitation: Meera', hi: 'Invitation: Meera' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`12mm\` air inside, ground \`#fffdf6\`, letters \`#2b2620\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.f\`**: a grid, the content in the middle from top to bottom, \`8mm\` between them, \`100%\` high, padding and border count into the width, border \`0.5mm solid #8f6b20\`, corners \`74mm 74mm 0 0\`, text in the middle, \`outline: 0.2mm solid #8f6b20\`, \`outline-offset: 2mm\`
- **\`.f p\`**: no margin, letters \`14pt\` big
- **\`h1\`**: no margin, letters \`#8f6b20\`, letters \`36pt\` big, weight \`400\`, line height \`1.1\`
- **\`h1 i\`**: a line of its own (block), letters \`26pt\` big
- **\`.f small\`**: letters \`11pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`12mm\` hawa, zameen \`#fffdf6\`, akshar \`#2b2620\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.f\`**: ek grid, content upar-neeche se beech mein, beech mein \`8mm\`, \`100%\` ooncha, padding aur border chaudai mein gine, border \`0.5mm solid #8f6b20\`, kone \`74mm 74mm 0 0\`, text beech mein, \`outline: 0.2mm solid #8f6b20\`, \`outline-offset: 2mm\`
- **\`.f p\`**: bina margin, akshar \`14pt\` bade
- **\`h1\`**: bina margin, akshar \`#8f6b20\`, akshar \`36pt\` bade, motai \`400\`, line height \`1.1\`
- **\`h1 i\`**: apni alag line (block), akshar \`26pt\` bade
- **\`.f small\`**: akshar \`11pt\` bade` }, html: `<section class="sheet">
  <div class="f">
    <p>We marry, and we want you there</p>
    <h1>Meera<i>&amp;</i>Arjun</h1>
    <p>12 December 2027, four o'clock</p>
    <small>The garden behind the old post office</small>
  </div>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 148mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 12mm;\\n  background: #fffdf6;\\n  color: #2b2620;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.f {\\n  display: grid;\\n  align-content: center;\\n  gap: 8mm;\\n  height: 100%;\\n  box-sizing: border-box;\\n  border: 0.5mm solid #8f6b20;\\n  border-radius: 74mm 74mm 0 0;\\n  text-align: center;\\n  outline: 0.2mm solid #8f6b20;\\n  outline-offset: 2mm;\\n}\\n.f p {\\n  margin: 0;\\n  font-size: 14pt;\\n}\\nh1 {\\n  margin: 0;\\n  color: #8f6b20;\\n  font-size: 36pt;\\n  font-weight: 400;\\n  line-height: 1.1;\\n}\\nh1 i {\\n  display: block;\\n  font-size: 26pt;\\n}\\n.f small {\\n  font-size: 11pt;\\n}");', solution: `@page {
  size: 148mm 210mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 12mm;
  background: #fffdf6;
  color: #2b2620;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.f {
  display: grid;
  align-content: center;
  gap: 8mm;
  height: 100%;
  box-sizing: border-box;
  border: 0.5mm solid #8f6b20;
  border-radius: 74mm 74mm 0 0;
  text-align: center;
  outline: 0.2mm solid #8f6b20;
  outline-offset: 2mm;
}
.f p {
  margin: 0;
  font-size: 14pt;
}
h1 {
  margin: 0;
  color: #8f6b20;
  font-size: 36pt;
  font-weight: 400;
  line-height: 1.1;
}
h1 i {
  display: block;
  font-size: 26pt;
}
.f small {
  font-size: 11pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `gap`, `border`, `border-radius`, `text-align`, `outline`, `outline-offset`, `font-size`, `font-weight`, `line-height`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `gap`, `border`, `border-radius`, `text-align`, `outline`, `outline-offset`, `font-size`, `font-weight`, `line-height`' } } },
    { h: { en: 'Invitation: Tea', hi: 'Invitation: Tea' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`12mm\` air inside, ground \`#f9f1f8\`, letters \`#4a1942\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.f\`**: a grid, the content in the middle from top to bottom, \`9mm\` between them, \`100%\` high, padding and border count into the width, border \`0.5mm solid #a02c7c\`, sharp corners, text in the middle, \`outline: 0.2mm solid #a02c7c\`, \`outline-offset: 2mm\`
- **\`.f p\`**: no margin, letters \`14pt\` big
- **\`h1\`**: no margin, letters \`#a02c7c\`, letters \`38pt\` big, weight \`400\`, line height \`1.1\`
- **\`h1 i\`**: a line of its own (block), letters \`26pt\` big
- **\`.f small\`**: letters \`11pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`12mm\` hawa, zameen \`#f9f1f8\`, akshar \`#4a1942\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.f\`**: ek grid, content upar-neeche se beech mein, beech mein \`9mm\`, \`100%\` ooncha, padding aur border chaudai mein gine, border \`0.5mm solid #a02c7c\`, tez kone, text beech mein, \`outline: 0.2mm solid #a02c7c\`, \`outline-offset: 2mm\`
- **\`.f p\`**: bina margin, akshar \`14pt\` bade
- **\`h1\`**: bina margin, akshar \`#a02c7c\`, akshar \`38pt\` bade, motai \`400\`, line height \`1.1\`
- **\`h1 i\`**: apni alag line (block), akshar \`26pt\` bade
- **\`.f small\`**: akshar \`11pt\` bade` }, html: `<section class="sheet">
  <div class="f">
    <p>Grandmother is ninety</p>
    <h1>Tea<i>&amp;</i>Cake</h1>
    <p>Sunday, 3 October, from three</p>
    <small>Her kitchen. She baked. You cannot say no.</small>
  </div>
</section>`, starter: `@page {

}
body {

}
@media screen {
  body {

  }
}
.sheet {

}
.f {

}
.f p {

}
h1 {

}
h1 i {

}
.f small {

}`, test: 'return sheet("@page {\\n  size: 148mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 12mm;\\n  background: #f9f1f8;\\n  color: #4a1942;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.f {\\n  display: grid;\\n  align-content: center;\\n  gap: 9mm;\\n  height: 100%;\\n  box-sizing: border-box;\\n  border: 0.5mm solid #a02c7c;\\n  border-radius: 0;\\n  text-align: center;\\n  outline: 0.2mm solid #a02c7c;\\n  outline-offset: 2mm;\\n}\\n.f p {\\n  margin: 0;\\n  font-size: 14pt;\\n}\\nh1 {\\n  margin: 0;\\n  color: #a02c7c;\\n  font-size: 38pt;\\n  font-weight: 400;\\n  line-height: 1.1;\\n}\\nh1 i {\\n  display: block;\\n  font-size: 26pt;\\n}\\n.f small {\\n  font-size: 11pt;\\n}");', solution: `@page {
  size: 148mm 210mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 12mm;
  background: #f9f1f8;
  color: #4a1942;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.f {
  display: grid;
  align-content: center;
  gap: 9mm;
  height: 100%;
  box-sizing: border-box;
  border: 0.5mm solid #a02c7c;
  border-radius: 0;
  text-align: center;
  outline: 0.2mm solid #a02c7c;
  outline-offset: 2mm;
}
.f p {
  margin: 0;
  font-size: 14pt;
}
h1 {
  margin: 0;
  color: #a02c7c;
  font-size: 38pt;
  font-weight: 400;
  line-height: 1.1;
}
h1 i {
  display: block;
  font-size: 26pt;
}
.f small {
  font-size: 11pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `gap`, `border`, `border-radius`, `text-align`, `outline`, `outline-offset`, `font-size`, `font-weight`, `line-height`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `gap`, `border`, `border-radius`, `text-align`, `outline`, `outline-offset`, `font-size`, `font-weight`, `line-height`' } } },
    { h: { en: 'Invitation: Farida', hi: 'Invitation: Farida' } },
    { result: 10 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`12mm\` air inside, ground \`#15122b\`, letters \`#f5efff\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.f\`**: a grid, the content in the middle from top to bottom, \`10mm\` between them, \`100%\` high, padding and border count into the width, border \`0.5mm solid #ff9d5c\`, corners \`12mm\`, text in the middle, \`outline: 0.2mm solid #ff9d5c\`, \`outline-offset: 2mm\`
- **\`.f p\`**: no margin, letters \`14pt\` big
- **\`h1\`**: no margin, letters \`#ff9d5c\`, letters \`40pt\` big, weight \`400\`, line height \`1.1\`
- **\`h1 i\`**: a line of its own (block), letters \`26pt\` big
- **\`.f small\`**: letters \`11pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`12mm\` hawa, zameen \`#15122b\`, akshar \`#f5efff\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.f\`**: ek grid, content upar-neeche se beech mein, beech mein \`10mm\`, \`100%\` ooncha, padding aur border chaudai mein gine, border \`0.5mm solid #ff9d5c\`, kone \`12mm\`, text beech mein, \`outline: 0.2mm solid #ff9d5c\`, \`outline-offset: 2mm\`
- **\`.f p\`**: bina margin, akshar \`14pt\` bade
- **\`h1\`**: bina margin, akshar \`#ff9d5c\`, akshar \`40pt\` bade, motai \`400\`, line height \`1.1\`
- **\`h1 i\`**: apni alag line (block), akshar \`26pt\` bade
- **\`.f small\`**: akshar \`11pt\` bade` }, html: `<section class="sheet">
  <div class="f">
    <p>A concert for friends only</p>
    <h1>Farida<i>&amp;</i>the Lifts</h1>
    <p>Friday, nine in the evening</p>
    <small>Red Room, ring twice</small>
  </div>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 148mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 12mm;\\n  background: #15122b;\\n  color: #f5efff;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.f {\\n  display: grid;\\n  align-content: center;\\n  gap: 10mm;\\n  height: 100%;\\n  box-sizing: border-box;\\n  border: 0.5mm solid #ff9d5c;\\n  border-radius: 12mm;\\n  text-align: center;\\n  outline: 0.2mm solid #ff9d5c;\\n  outline-offset: 2mm;\\n}\\n.f p {\\n  margin: 0;\\n  font-size: 14pt;\\n}\\nh1 {\\n  margin: 0;\\n  color: #ff9d5c;\\n  font-size: 40pt;\\n  font-weight: 400;\\n  line-height: 1.1;\\n}\\nh1 i {\\n  display: block;\\n  font-size: 26pt;\\n}\\n.f small {\\n  font-size: 11pt;\\n}");', solution: `@page {
  size: 148mm 210mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 12mm;
  background: #15122b;
  color: #f5efff;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.f {
  display: grid;
  align-content: center;
  gap: 10mm;
  height: 100%;
  box-sizing: border-box;
  border: 0.5mm solid #ff9d5c;
  border-radius: 12mm;
  text-align: center;
  outline: 0.2mm solid #ff9d5c;
  outline-offset: 2mm;
}
.f p {
  margin: 0;
  font-size: 14pt;
}
h1 {
  margin: 0;
  color: #ff9d5c;
  font-size: 40pt;
  font-weight: 400;
  line-height: 1.1;
}
h1 i {
  display: block;
  font-size: 26pt;
}
.f small {
  font-size: 11pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `gap`, `border`, `border-radius`, `text-align`, `outline`, `outline-offset`, `font-size`, `font-weight`, `line-height`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `gap`, `border`, `border-radius`, `text-align`, `outline`, `outline-offset`, `font-size`, `font-weight`, `line-height`' } } },
    { h: { en: 'Invitation: Paint', hi: 'Invitation: Paint' } },
    { result: 11 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`12mm\` air inside, ground \`#effaf5\`, letters \`#12403a\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.f\`**: a grid, the content in the middle from top to bottom, \`11mm\` between them, \`100%\` high, padding and border count into the width, border \`0.5mm solid #0f7f66\`, corners \`0 40mm 0 40mm\`, text in the middle, \`outline: 0.2mm solid #0f7f66\`, \`outline-offset: 2mm\`
- **\`.f p\`**: no margin, letters \`14pt\` big
- **\`h1\`**: no margin, letters \`#0f7f66\`, letters \`42pt\` big, weight \`400\`, line height \`1.1\`
- **\`h1 i\`**: a line of its own (block), letters \`26pt\` big
- **\`.f small\`**: letters \`11pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`12mm\` hawa, zameen \`#effaf5\`, akshar \`#12403a\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.f\`**: ek grid, content upar-neeche se beech mein, beech mein \`11mm\`, \`100%\` ooncha, padding aur border chaudai mein gine, border \`0.5mm solid #0f7f66\`, kone \`0 40mm 0 40mm\`, text beech mein, \`outline: 0.2mm solid #0f7f66\`, \`outline-offset: 2mm\`
- **\`.f p\`**: bina margin, akshar \`14pt\` bade
- **\`h1\`**: bina margin, akshar \`#0f7f66\`, akshar \`42pt\` bade, motai \`400\`, line height \`1.1\`
- **\`h1 i\`**: apni alag line (block), akshar \`26pt\` bade
- **\`.f small\`**: akshar \`11pt\` bade` }, html: `<section class="sheet">
  <div class="f">
    <p>We have a house, it has no colour yet</p>
    <h1>Paint<i>&amp;</i>Pizza</h1>
    <p>Saturday, from ten</p>
    <small>Lake Road 7. Old clothes!</small>
  </div>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 148mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 12mm;\\n  background: #effaf5;\\n  color: #12403a;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.f {\\n  display: grid;\\n  align-content: center;\\n  gap: 11mm;\\n  height: 100%;\\n  box-sizing: border-box;\\n  border: 0.5mm solid #0f7f66;\\n  border-radius: 0 40mm 0 40mm;\\n  text-align: center;\\n  outline: 0.2mm solid #0f7f66;\\n  outline-offset: 2mm;\\n}\\n.f p {\\n  margin: 0;\\n  font-size: 14pt;\\n}\\nh1 {\\n  margin: 0;\\n  color: #0f7f66;\\n  font-size: 42pt;\\n  font-weight: 400;\\n  line-height: 1.1;\\n}\\nh1 i {\\n  display: block;\\n  font-size: 26pt;\\n}\\n.f small {\\n  font-size: 11pt;\\n}");', solution: `@page {
  size: 148mm 210mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 12mm;
  background: #effaf5;
  color: #12403a;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.f {
  display: grid;
  align-content: center;
  gap: 11mm;
  height: 100%;
  box-sizing: border-box;
  border: 0.5mm solid #0f7f66;
  border-radius: 0 40mm 0 40mm;
  text-align: center;
  outline: 0.2mm solid #0f7f66;
  outline-offset: 2mm;
}
.f p {
  margin: 0;
  font-size: 14pt;
}
h1 {
  margin: 0;
  color: #0f7f66;
  font-size: 42pt;
  font-weight: 400;
  line-height: 1.1;
}
h1 i {
  display: block;
  font-size: 26pt;
}
.f small {
  font-size: 11pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `gap`, `border`, `border-radius`, `text-align`, `outline`, `outline-offset`, `font-size`, `font-weight`, `line-height`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `gap`, `border`, `border-radius`, `text-align`, `outline`, `outline-offset`, `font-size`, `font-weight`, `line-height`' } } },
  ],
};
