export default {
  id: 'css-master-type',
  title: { en: 'Master: Letters', hi: 'Master: Akshar' },
  blocks: [
    { en: 'Five words decide how a text looks: `font-size`, `font-weight`, `line-height`, `color`, `font-family`. Or all in one: `font: 700 32px/1.1 Georgia, serif`.', hi: 'Paanch shabd tay karte hain ki text kaisa dikhe: `font-size`, `font-weight`, `line-height`, `color`, `font-family`. Ya ek mein: `font: 700 32px/1.1 Georgia, serif`.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `h1 {
  margin: 0;
  color: #0f7f69;
  font-size: 55px;
  font-weight: 400;
  line-height: 1;
  font-family: Georgia, serif;
}
p {
  max-width: 51ch;
  font-size: 18px;
  line-height: 1.5;
  letter-spacing: 0.01em;
}`, html: `<h1>Fix One Thing</h1>
<p>48 hours for the smallest problem of the city</p>` },
    { how: { en: `- **\`h1\`**: no margin, letters \`#0f7f69\`, letters \`55px\` big, weight \`400\`, line height \`1\`, typeface \`Georgia, serif\`
- **\`p\`**: at most \`51ch\` wide, letters \`18px\` big, line height \`1.5\`, distance between the letters \`0.01em\``, hi: `- **\`h1\`**: bina margin, akshar \`#0f7f69\`, akshar \`55px\` bade, motai \`400\`, line height \`1\`, font \`Georgia, serif\`
- **\`p\`**: zyada se zyada \`51ch\` chauda, akshar \`18px\` bade, line height \`1.5\`, aksharon ke beech \`0.01em\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`h1\`**: no margin, letters \`#0f7ea8\`, letters \`34px\` big, weight \`800\`, line height \`1\`, typeface \`system-ui, sans-serif\`
- **\`p\`**: at most \`30ch\` wide, letters \`17px\` big, line height \`1.5\`, distance between the letters \`0.01em\``, hi: `Teen khaali jagah bharo. Plan:

- **\`h1\`**: bina margin, akshar \`#0f7ea8\`, akshar \`34px\` bade, motai \`800\`, line height \`1\`, font \`system-ui, sans-serif\`
- **\`p\`**: zyada se zyada \`30ch\` chauda, akshar \`17px\` bade, line height \`1.5\`, aksharon ke beech \`0.01em\`` }, html: `<h1>Swim before work</h1>
<p>Every morning at six, with towels and too much coffee.</p>`, starter: `h1 {
  margin: 0;
  ___: #0f7ea8;
  font-size: 34px;
  font-weight: 800;
  line-height: ___;
  font-family: system-ui, sans-serif;
}
p {
  max-width: 30ch;
  ___: 17px;
  line-height: 1.5;
  letter-spacing: 0.01em;
}`, test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #0f7ea8;\\n  font-size: 34px;\\n  font-weight: 800;\\n  line-height: 1;\\n  font-family: system-ui, sans-serif;\\n}\\np {\\n  max-width: 30ch;\\n  font-size: 17px;\\n  line-height: 1.5;\\n  letter-spacing: 0.01em;\\n}");', solution: `h1 {
  margin: 0;
  color: #0f7ea8;
  font-size: 34px;
  font-weight: 800;
  line-height: 1;
  font-family: system-ui, sans-serif;
}
p {
  max-width: 30ch;
  font-size: 17px;
  line-height: 1.5;
  letter-spacing: 0.01em;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`h1\`**: no margin, letters \`#b34a25\`, letters \`35px\` big, weight \`400\`, line height \`1.1\`, typeface \`Georgia, serif\`
- **\`p\`**: at most \`31ch\` wide, letters \`18px\` big, line height \`1.6\`, distance between the letters \`0.02em\``, hi: `Teen khaali jagah bharo. Plan:

- **\`h1\`**: bina margin, akshar \`#b34a25\`, akshar \`35px\` bade, motai \`400\`, line height \`1.1\`, font \`Georgia, serif\`
- **\`p\`**: zyada se zyada \`31ch\` chauda, akshar \`18px\` bade, line height \`1.6\`, aksharon ke beech \`0.02em\`` }, html: `<h1>Cook one thing well</h1>
<p>A course with twelve evenings, one pan, and people who also burn onions.</p>`, starter: `h1 {
  margin: 0;
  color: #b34a25;
  font-size: 35px;
  font-weight: ___;
  line-height: 1.1;
  font-family: Georgia, serif;
}
p {
  ___: 31ch;
  font-size: 18px;
  line-height: 1.6;
  letter-spacing: ___;
}`, test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #b34a25;\\n  font-size: 35px;\\n  font-weight: 400;\\n  line-height: 1.1;\\n  font-family: Georgia, serif;\\n}\\np {\\n  max-width: 31ch;\\n  font-size: 18px;\\n  line-height: 1.6;\\n  letter-spacing: 0.02em;\\n}");', solution: `h1 {
  margin: 0;
  color: #b34a25;
  font-size: 35px;
  font-weight: 400;
  line-height: 1.1;
  font-family: Georgia, serif;
}
p {
  max-width: 31ch;
  font-size: 18px;
  line-height: 1.6;
  letter-spacing: 0.02em;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`h1\`**: no margin, letters \`#d7261b\`, letters \`36px\` big, weight \`600\`, line height \`1.05\`, typeface \`system-ui, sans-serif\`
- **\`p\`**: at most \`32ch\` wide, letters \`19px\` big, line height \`1.7\`, distance between the letters \`0\``, hi: `Teen khaali jagah bharo. Plan:

- **\`h1\`**: bina margin, akshar \`#d7261b\`, akshar \`36px\` bade, motai \`600\`, line height \`1.05\`, font \`system-ui, sans-serif\`
- **\`p\`**: zyada se zyada \`32ch\` chauda, akshar \`19px\` bade, line height \`1.7\`, aksharon ke beech \`0\`` }, html: `<h1>Look up more often</h1>
<p>Walks for people who think they know this city.</p>`, starter: `h1 {
  margin: 0;
  ___: #d7261b;
  font-size: 36px;
  font-weight: 600;
  line-height: 1.05;
  ___: system-ui, sans-serif;
}
p {
  max-width: 32ch;
  font-size: 19px;
  line-height: ___;
  letter-spacing: 0;
}`, test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #d7261b;\\n  font-size: 36px;\\n  font-weight: 600;\\n  line-height: 1.05;\\n  font-family: system-ui, sans-serif;\\n}\\np {\\n  max-width: 32ch;\\n  font-size: 19px;\\n  line-height: 1.7;\\n  letter-spacing: 0;\\n}");', solution: `h1 {
  margin: 0;
  color: #d7261b;
  font-size: 36px;
  font-weight: 600;
  line-height: 1.05;
  font-family: system-ui, sans-serif;
}
p {
  max-width: 32ch;
  font-size: 19px;
  line-height: 1.7;
  letter-spacing: 0;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`h1\`**: no margin, letters \`#4a5f7d\`, letters \`37px\` big, weight \`900\`, line height \`1\`, typeface \`Georgia, serif\`
- **\`p\`**: at most \`33ch\` wide, letters \`20px\` big, line height \`1.5\`, distance between the letters \`0.01em\``, hi: `Teen khaali jagah bharo. Plan:

- **\`h1\`**: bina margin, akshar \`#4a5f7d\`, akshar \`37px\` bade, motai \`900\`, line height \`1\`, font \`Georgia, serif\`
- **\`p\`**: zyada se zyada \`33ch\` chauda, akshar \`20px\` bade, line height \`1.5\`, aksharon ke beech \`0.01em\`` }, html: `<h1>We measure the fog</h1>
<p>A small station on a hill, and a room for guests who like clouds.</p>`, starter: `h1 {
  ___: 0;
  color: #4a5f7d;
  font-size: 37px;
  font-weight: ___;
  line-height: 1;
  font-family: Georgia, serif;
}
p {
  max-width: 33ch;
  font-size: ___;
  line-height: 1.5;
  letter-spacing: 0.01em;
}`, test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #4a5f7d;\\n  font-size: 37px;\\n  font-weight: 900;\\n  line-height: 1;\\n  font-family: Georgia, serif;\\n}\\np {\\n  max-width: 33ch;\\n  font-size: 20px;\\n  line-height: 1.5;\\n  letter-spacing: 0.01em;\\n}");', solution: `h1 {
  margin: 0;
  color: #4a5f7d;
  font-size: 37px;
  font-weight: 900;
  line-height: 1;
  font-family: Georgia, serif;
}
p {
  max-width: 33ch;
  font-size: 20px;
  line-height: 1.5;
  letter-spacing: 0.01em;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`h1\`**: letters \`#4a5f7d\`, weight \`800\`, typeface \`system-ui, sans-serif\`
- **\`p\`**: letters \`17px\` big, distance between the letters \`0.02em\``, hi: `Ye lines abhi baaki hain:

- **\`h1\`**: akshar \`#4a5f7d\`, motai \`800\`, font \`system-ui, sans-serif\`
- **\`p\`**: akshar \`17px\` bade, aksharon ke beech \`0.02em\`` }, html: `<h1>The last telephone that still rings</h1>
<p>In a hotel by the river stands an old telephone. It rings on Thursdays.</p>`, starter: `h1 {
  margin: 0;
  font-size: 38px;
  line-height: 1.1;
}
p {
  max-width: 34ch;
  line-height: 1.6;
}`, test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #4a5f7d;\\n  font-size: 38px;\\n  font-weight: 800;\\n  line-height: 1.1;\\n  font-family: system-ui, sans-serif;\\n}\\np {\\n  max-width: 34ch;\\n  font-size: 17px;\\n  line-height: 1.6;\\n  letter-spacing: 0.02em;\\n}");', solution: `h1 {
  margin: 0;
  color: #4a5f7d;
  font-size: 38px;
  font-weight: 800;
  line-height: 1.1;
  font-family: system-ui, sans-serif;
}
p {
  max-width: 34ch;
  font-size: 17px;
  line-height: 1.6;
  letter-spacing: 0.02em;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`h1\`**: no margin, letters \`39px\` big, line height \`1.05\`
- **\`p\`**: at most \`35ch\` wide, line height \`1.7\``, hi: `Ye lines abhi baaki hain:

- **\`h1\`**: bina margin, akshar \`39px\` bade, line height \`1.05\`
- **\`p\`**: zyada se zyada \`35ch\` chauda, line height \`1.7\`` }, html: `<h1>Know what is in your kitchen</h1>
<p>Take a photo of the shelf. Pantry tells you what to cook before it goes bad.</p>`, starter: `h1 {
  color: #0f7f69;
  font-weight: 400;
  font-family: Georgia, serif;
}
p {
  font-size: 18px;
  letter-spacing: 0;
}`, test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #0f7f69;\\n  font-size: 39px;\\n  font-weight: 400;\\n  line-height: 1.05;\\n  font-family: Georgia, serif;\\n}\\np {\\n  max-width: 35ch;\\n  font-size: 18px;\\n  line-height: 1.7;\\n  letter-spacing: 0;\\n}");', solution: `h1 {
  margin: 0;
  color: #0f7f69;
  font-size: 39px;
  font-weight: 400;
  line-height: 1.05;
  font-family: Georgia, serif;
}
p {
  max-width: 35ch;
  font-size: 18px;
  line-height: 1.7;
  letter-spacing: 0;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`h1\`**: letters \`#8ea2ff\`, weight \`600\`, typeface \`system-ui, sans-serif\`
- **\`p\`**: letters \`19px\` big, distance between the letters \`0.01em\``, hi: `Ye lines abhi baaki hain:

- **\`h1\`**: akshar \`#8ea2ff\`, motai \`600\`, font \`system-ui, sans-serif\`
- **\`p\`**: akshar \`19px\` bade, aksharon ke beech \`0.01em\`` }, html: `<h1>See every rocket this month</h1>
<p>Countdown, weather and the best hill to stand on.</p>`, starter: `h1 {
  margin: 0;
  font-size: 40px;
  line-height: 1;
}
p {
  max-width: 36ch;
  line-height: 1.5;
}`, test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #8ea2ff;\\n  font-size: 40px;\\n  font-weight: 600;\\n  line-height: 1;\\n  font-family: system-ui, sans-serif;\\n}\\np {\\n  max-width: 36ch;\\n  font-size: 19px;\\n  line-height: 1.5;\\n  letter-spacing: 0.01em;\\n}");', solution: `h1 {
  margin: 0;
  color: #8ea2ff;
  font-size: 40px;
  font-weight: 600;
  line-height: 1;
  font-family: system-ui, sans-serif;
}
p {
  max-width: 36ch;
  font-size: 19px;
  line-height: 1.5;
  letter-spacing: 0.01em;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`h1\`**: no margin, letters \`41px\` big, line height \`1.1\`
- **\`p\`**: at most \`37ch\` wide, line height \`1.6\``, hi: `Ye lines abhi baaki hain:

- **\`h1\`**: bina margin, akshar \`41px\` bade, line height \`1.1\`
- **\`p\`**: zyada se zyada \`37ch\` chauda, line height \`1.6\`` }, html: `<h1>Honest rice, ugly bags</h1>
<p>We spend nothing on the bag. Look at it.</p>`, starter: `h1 {
  color: #3c7a45;
  font-weight: 900;
  font-family: Georgia, serif;
}
p {
  font-size: 20px;
  letter-spacing: 0.02em;
}`, test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #3c7a45;\\n  font-size: 41px;\\n  font-weight: 900;\\n  line-height: 1.1;\\n  font-family: Georgia, serif;\\n}\\np {\\n  max-width: 37ch;\\n  font-size: 20px;\\n  line-height: 1.6;\\n  letter-spacing: 0.02em;\\n}");', solution: `h1 {
  margin: 0;
  color: #3c7a45;
  font-size: 41px;
  font-weight: 900;
  line-height: 1.1;
  font-family: Georgia, serif;
}
p {
  max-width: 37ch;
  font-size: 20px;
  line-height: 1.6;
  letter-spacing: 0.02em;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`h1\`**: no margin, letters \`#8ea2ff\`, letters \`42px\` big, weight \`800\`, line height \`1.05\`, typeface \`system-ui, sans-serif\`
- **\`p\`**: at most \`38ch\` wide, letters \`17px\` big, line height \`1.7\`, distance between the letters \`0\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`h1\`**: bina margin, akshar \`#8ea2ff\`, akshar \`42px\` bade, motai \`800\`, line height \`1.05\`, font \`system-ui, sans-serif\`
- **\`p\`**: zyada se zyada \`38ch\` chauda, akshar \`17px\` bade, line height \`1.7\`, aksharon ke beech \`0\`` }, html: `<h1>Sleep under the real sky</h1>
<p>A glass dome in the desert, four beds, one telescope.</p>`, starter: `h1 {
  margin: 0;
  color: #8ea2ff;
  font-size: 42px;
  fon-weight: 800;
  line-height: 1.05;
  font-family: system-ui, sans-serif;
}
p {
  max-width: 38ch;
  font-size: 17px;
  line-height 1.7;
  letter-spacing: 0;
}`, test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #8ea2ff;\\n  font-size: 42px;\\n  font-weight: 800;\\n  line-height: 1.05;\\n  font-family: system-ui, sans-serif;\\n}\\np {\\n  max-width: 38ch;\\n  font-size: 17px;\\n  line-height: 1.7;\\n  letter-spacing: 0;\\n}");', solution: `h1 {
  margin: 0;
  color: #8ea2ff;
  font-size: 42px;
  font-weight: 800;
  line-height: 1.05;
  font-family: system-ui, sans-serif;
}
p {
  max-width: 38ch;
  font-size: 17px;
  line-height: 1.7;
  letter-spacing: 0;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`h1\`**: no margin, letters \`#5fd3a2\`, letters \`43px\` big, weight \`400\`, line height \`1\`, typeface \`Georgia, serif\`
- **\`p\`**: at most \`39ch\` wide, letters \`18px\` big, line height \`1.5\`, distance between the letters \`0.01em\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`h1\`**: bina margin, akshar \`#5fd3a2\`, akshar \`43px\` bade, motai \`400\`, line height \`1\`, font \`Georgia, serif\`
- **\`p\`**: zyada se zyada \`39ch\` chauda, akshar \`18px\` bade, line height \`1.5\`, aksharon ke beech \`0.01em\`` }, html: `<h1>Know before you climb</h1>
<p>Weather for each hour and each hundred metres.</p>`, starter: `h1 {
  margin: 0;
  color: #5fd3a2;
  font-size: 43px;
  font-weight: 400;
  line-height: "1";
  font-family: Georgia, serif;
}
p {
  max-width: 39ch;
  font-size: 18px;
  line-height: 1.5;
  letter-spacing = 0.01em;
}`, test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #5fd3a2;\\n  font-size: 43px;\\n  font-weight: 400;\\n  line-height: 1;\\n  font-family: Georgia, serif;\\n}\\np {\\n  max-width: 39ch;\\n  font-size: 18px;\\n  line-height: 1.5;\\n  letter-spacing: 0.01em;\\n}");', solution: `h1 {
  margin: 0;
  color: #5fd3a2;
  font-size: 43px;
  font-weight: 400;
  line-height: 1;
  font-family: Georgia, serif;
}
p {
  max-width: 39ch;
  font-size: 18px;
  line-height: 1.5;
  letter-spacing: 0.01em;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`h1\`**: no margin, letters \`#c92a5f\`, letters \`44px\` big, weight \`600\`, line height \`1.1\`, typeface \`system-ui, sans-serif\`
- **\`p\`**: at most \`40ch\` wide, letters \`19px\` big, line height \`1.6\`, distance between the letters \`0.02em\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`h1\`**: bina margin, akshar \`#c92a5f\`, akshar \`44px\` bade, motai \`600\`, line height \`1.1\`, font \`system-ui, sans-serif\`
- **\`p\`**: zyada se zyada \`40ch\` chauda, akshar \`19px\` bade, line height \`1.6\`, aksharon ke beech \`0.02em\`` }, html: `<h1>Hands, face, silence</h1>
<p>One treatment at a time, one person at a time.</p>`, starter: `h1 {
  margins: 0;
  color: #c92a5f;
  font-size: 44px;
  font-weight: 600;
  line-height: 1.1;
  font-family system-ui, sans-serif;
}
p {
  max-width: 40ch;
  font-size: 19px;
  line-height: 1.6;
  letter-spacing: 0.02em;
}`, test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #c92a5f;\\n  font-size: 44px;\\n  font-weight: 600;\\n  line-height: 1.1;\\n  font-family: system-ui, sans-serif;\\n}\\np {\\n  max-width: 40ch;\\n  font-size: 19px;\\n  line-height: 1.6;\\n  letter-spacing: 0.02em;\\n}");', solution: `h1 {
  margin: 0;
  color: #c92a5f;
  font-size: 44px;
  font-weight: 600;
  line-height: 1.1;
  font-family: system-ui, sans-serif;
}
p {
  max-width: 40ch;
  font-size: 19px;
  line-height: 1.6;
  letter-spacing: 0.02em;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`h1\`**: no margin, letters \`#d7261b\`, letters \`45px\` big, weight \`900\`, line height \`1.05\`, typeface \`Georgia, serif\`
- **\`p\`**: at most \`41ch\` wide, letters \`20px\` big, line height \`1.7\`, distance between the letters \`0\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`h1\`**: bina margin, akshar \`#d7261b\`, akshar \`45px\` bade, motai \`900\`, line height \`1.05\`, font \`Georgia, serif\`
- **\`p\`**: zyada se zyada \`41ch\` chauda, akshar \`20px\` bade, line height \`1.7\`, aksharon ke beech \`0\`` }, html: `<h1>Rent a table and an hour of peace</h1>
<p>No calls, no music. The rule is on the door and in our faces.</p>`, starter: `h1 {
  margin: 0;
  color: "#d7261b";
  font-size: 45px;
  font-weight: 900;
  line-height: 1.05;
  font-family: Georgia, serif;
}
p {
  max-width = 41ch;
  font-size: 20px;
  line-height: 1.7;
  letter-spacing: 0;
}`, test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #d7261b;\\n  font-size: 45px;\\n  font-weight: 900;\\n  line-height: 1.05;\\n  font-family: Georgia, serif;\\n}\\np {\\n  max-width: 41ch;\\n  font-size: 20px;\\n  line-height: 1.7;\\n  letter-spacing: 0;\\n}");', solution: `h1 {
  margin: 0;
  color: #d7261b;
  font-size: 45px;
  font-weight: 900;
  line-height: 1.05;
  font-family: Georgia, serif;
}
p {
  max-width: 41ch;
  font-size: 20px;
  line-height: 1.7;
  letter-spacing: 0;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`h1\`**: no margin, letters \`#0f7f69\`, letters \`46px\` big, weight \`800\`, line height \`1\`, typeface \`system-ui, sans-serif\`
- **\`p\`**: at most \`42ch\` wide, letters \`17px\` big, line height \`1.5\`, distance between the letters \`0.01em\``, hi: `Sab likho:

- **\`h1\`**: bina margin, akshar \`#0f7f69\`, akshar \`46px\` bade, motai \`800\`, line height \`1\`, font \`system-ui, sans-serif\`
- **\`p\`**: zyada se zyada \`42ch\` chauda, akshar \`17px\` bade, line height \`1.5\`, aksharon ke beech \`0.01em\`` }, html: `<h1>Fix One Thing</h1>
<p>48 hours for the smallest problem of the city</p>`, starter: '', test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #0f7f69;\\n  font-size: 46px;\\n  font-weight: 800;\\n  line-height: 1;\\n  font-family: system-ui, sans-serif;\\n}\\np {\\n  max-width: 42ch;\\n  font-size: 17px;\\n  line-height: 1.5;\\n  letter-spacing: 0.01em;\\n}");', solution: `h1 {
  margin: 0;
  color: #0f7f69;
  font-size: 46px;
  font-weight: 800;
  line-height: 1;
  font-family: system-ui, sans-serif;
}
p {
  max-width: 42ch;
  font-size: 17px;
  line-height: 1.5;
  letter-spacing: 0.01em;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`h1\`**: no margin, letters \`#4a5f7d\`, letters \`47px\` big, weight \`400\`, line height \`1.1\`, typeface \`Georgia, serif\`
- **\`p\`**: at most \`43ch\` wide, letters \`18px\` big, line height \`1.6\`, distance between the letters \`0.02em\``, hi: `Sab likho:

- **\`h1\`**: bina margin, akshar \`#4a5f7d\`, akshar \`47px\` bade, motai \`400\`, line height \`1.1\`, font \`Georgia, serif\`
- **\`p\`**: zyada se zyada \`43ch\` chauda, akshar \`18px\` bade, line height \`1.6\`, aksharon ke beech \`0.02em\`` }, html: `<h1>Small things that stay</h1>
<p>Bought once, repaired often, given to somebody later.</p>`, starter: '', test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #4a5f7d;\\n  font-size: 47px;\\n  font-weight: 400;\\n  line-height: 1.1;\\n  font-family: Georgia, serif;\\n}\\np {\\n  max-width: 43ch;\\n  font-size: 18px;\\n  line-height: 1.6;\\n  letter-spacing: 0.02em;\\n}");', solution: `h1 {
  margin: 0;
  color: #4a5f7d;
  font-size: 47px;
  font-weight: 400;
  line-height: 1.1;
  font-family: Georgia, serif;
}
p {
  max-width: 43ch;
  font-size: 18px;
  line-height: 1.6;
  letter-spacing: 0.02em;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`h1\`**: no margin, letters \`#b34a25\`, letters \`48px\` big, weight \`600\`, line height \`1.05\`, typeface \`system-ui, sans-serif\`
- **\`p\`**: at most \`44ch\` wide, letters \`19px\` big, line height \`1.7\`, distance between the letters \`0\``, hi: `Sab likho:

- **\`h1\`**: bina margin, akshar \`#b34a25\`, akshar \`48px\` bade, motai \`600\`, line height \`1.05\`, font \`system-ui, sans-serif\`
- **\`p\`**: zyada se zyada \`44ch\` chauda, akshar \`19px\` bade, line height \`1.7\`, aksharon ke beech \`0\`` }, html: `<h1>Breakfast that rings the bell</h1>
<p>We hang it on your door at half past six and run away.</p>`, starter: '', test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #b34a25;\\n  font-size: 48px;\\n  font-weight: 600;\\n  line-height: 1.05;\\n  font-family: system-ui, sans-serif;\\n}\\np {\\n  max-width: 44ch;\\n  font-size: 19px;\\n  line-height: 1.7;\\n  letter-spacing: 0;\\n}");', solution: `h1 {
  margin: 0;
  color: #b34a25;
  font-size: 48px;
  font-weight: 600;
  line-height: 1.05;
  font-family: system-ui, sans-serif;
}
p {
  max-width: 44ch;
  font-size: 19px;
  line-height: 1.7;
  letter-spacing: 0;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`h1\`**: no margin, letters \`#8a35a8\`, letters \`49px\` big, weight \`900\`, line height \`1\`, typeface \`Georgia, serif\`
- **\`p\`**: at most \`45ch\` wide, letters \`20px\` big, line height \`1.5\`, distance between the letters \`0.01em\``, hi: `Sab likho:

- **\`h1\`**: bina margin, akshar \`#8a35a8\`, akshar \`49px\` bade, motai \`900\`, line height \`1\`, font \`Georgia, serif\`
- **\`p\`**: zyada se zyada \`45ch\` chauda, akshar \`20px\` bade, line height \`1.5\`, aksharon ke beech \`0.01em\`` }, html: `<h1>A perfume that opens at night</h1>
<p>Jasmine, cedar, and the air after a storm.</p>`, starter: '', test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #8a35a8;\\n  font-size: 49px;\\n  font-weight: 900;\\n  line-height: 1;\\n  font-family: Georgia, serif;\\n}\\np {\\n  max-width: 45ch;\\n  font-size: 20px;\\n  line-height: 1.5;\\n  letter-spacing: 0.01em;\\n}");', solution: `h1 {
  margin: 0;
  color: #8a35a8;
  font-size: 49px;
  font-weight: 900;
  line-height: 1;
  font-family: Georgia, serif;
}
p {
  max-width: 45ch;
  font-size: 20px;
  line-height: 1.5;
  letter-spacing: 0.01em;
}`, hint: { en: 'Properties: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`', hi: 'Ye properties lagengi: `margin`, `color`, `font-size`, `font-weight`, `line-height`, `font-family`, `max-width`, `letter-spacing`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`h1\`, \`p\`

The numbers and colours, not in order: \`#0f7ea8\`, \`0\`, \`0.02em\`, \`1.1\`, \`1.6\`, \`17px\`, \`46ch\`, \`50px\`, \`800\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`h1\`, \`p\`

Number aur rang, bina kram ke: \`#0f7ea8\`, \`0\`, \`0.02em\`, \`1.1\`, \`1.6\`, \`17px\`, \`46ch\`, \`50px\`, \`800\`` }, html: `<h1>The last house before the lighthouse</h1>
<p>Eleven rooms, one long table, and a beach that nobody has found yet.</p>`, starter: '', test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #0f7ea8;\\n  font-size: 50px;\\n  font-weight: 800;\\n  line-height: 1.1;\\n  font-family: system-ui, sans-serif;\\n}\\np {\\n  max-width: 46ch;\\n  font-size: 17px;\\n  line-height: 1.6;\\n  letter-spacing: 0.02em;\\n}");', solution: `h1 {
  margin: 0;
  color: #0f7ea8;
  font-size: 50px;
  font-weight: 800;
  line-height: 1.1;
  font-family: system-ui, sans-serif;
}
p {
  max-width: 46ch;
  font-size: 17px;
  line-height: 1.6;
  letter-spacing: 0.02em;
}`, hint: { en: 'First step: **`h1`**: no margin, letters `#0f7ea8`, letters `50px` big, weight `800`, line height `1.1`, typeface `system-ui, sans-serif`', hi: 'Pehla kadam: **`h1`**: bina margin, akshar `#0f7ea8`, akshar `50px` bade, motai `800`, line height `1.1`, font `system-ui, sans-serif`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`h1\`, \`p\`

The numbers and colours, not in order: \`#5fd3a2\`, \`0\`, \`1.05\`, \`1.7\`, \`18px\`, \`400\`, \`47ch\`, \`51px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`h1\`, \`p\`

Number aur rang, bina kram ke: \`#5fd3a2\`, \`0\`, \`1.05\`, \`1.7\`, \`18px\`, \`400\`, \`47ch\`, \`51px\`` }, html: `<h1>A forest that you may borrow</h1>
<p>Six cabins between old trees. The wifi is at the gate and stays there.</p>`, starter: '', test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #5fd3a2;\\n  font-size: 51px;\\n  font-weight: 400;\\n  line-height: 1.05;\\n  font-family: Georgia, serif;\\n}\\np {\\n  max-width: 47ch;\\n  font-size: 18px;\\n  line-height: 1.7;\\n  letter-spacing: 0;\\n}");', solution: `h1 {
  margin: 0;
  color: #5fd3a2;
  font-size: 51px;
  font-weight: 400;
  line-height: 1.05;
  font-family: Georgia, serif;
}
p {
  max-width: 47ch;
  font-size: 18px;
  line-height: 1.7;
  letter-spacing: 0;
}`, hint: { en: 'First step: **`h1`**: no margin, letters `#5fd3a2`, letters `51px` big, weight `400`, line height `1.05`, typeface `Georgia, serif`', hi: 'Pehla kadam: **`h1`**: bina margin, akshar `#5fd3a2`, akshar `51px` bade, motai `400`, line height `1.05`, font `Georgia, serif`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`h1\`, \`p\`

The numbers and colours, not in order: \`#3c7a45\`, \`0\`, \`0.01em\`, \`1\`, \`1.5\`, \`19px\`, \`48ch\`, \`52px\`, \`600\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`h1\`, \`p\`

Number aur rang, bina kram ke: \`#3c7a45\`, \`0\`, \`0.01em\`, \`1\`, \`1.5\`, \`19px\`, \`48ch\`, \`52px\`, \`600\`` }, html: `<h1>Twelve trees that everybody walks past</h1>
<p>A botanist and a postman made a list. The postman knew more.</p>`, starter: '', test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #3c7a45;\\n  font-size: 52px;\\n  font-weight: 600;\\n  line-height: 1;\\n  font-family: system-ui, sans-serif;\\n}\\np {\\n  max-width: 48ch;\\n  font-size: 19px;\\n  line-height: 1.5;\\n  letter-spacing: 0.01em;\\n}");', solution: `h1 {
  margin: 0;
  color: #3c7a45;
  font-size: 52px;
  font-weight: 600;
  line-height: 1;
  font-family: system-ui, sans-serif;
}
p {
  max-width: 48ch;
  font-size: 19px;
  line-height: 1.5;
  letter-spacing: 0.01em;
}`, hint: { en: 'First step: **`h1`**: no margin, letters `#3c7a45`, letters `52px` big, weight `600`, line height `1`, typeface `system-ui, sans-serif`', hi: 'Pehla kadam: **`h1`**: bina margin, akshar `#3c7a45`, akshar `52px` bade, motai `600`, line height `1`, font `system-ui, sans-serif`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`h1\`, \`p\`

The numbers and colours, not in order: \`#b34a25\`, \`0\`, \`0.02em\`, \`1.1\`, \`1.6\`, \`20px\`, \`49ch\`, \`53px\`, \`900\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`h1\`, \`p\`

Number aur rang, bina kram ke: \`#b34a25\`, \`0\`, \`0.02em\`, \`1.1\`, \`1.6\`, \`20px\`, \`49ch\`, \`53px\`, \`900\`` }, html: `<h1>What a hammer knows</h1>
<p>A workshop with four hundred tools and one rule: put it back.</p>`, starter: '', test: 'return sheet("h1 {\\n  margin: 0;\\n  color: #b34a25;\\n  font-size: 53px;\\n  font-weight: 900;\\n  line-height: 1.1;\\n  font-family: Georgia, serif;\\n}\\np {\\n  max-width: 49ch;\\n  font-size: 20px;\\n  line-height: 1.6;\\n  letter-spacing: 0.02em;\\n}");', solution: `h1 {
  margin: 0;
  color: #b34a25;
  font-size: 53px;
  font-weight: 900;
  line-height: 1.1;
  font-family: Georgia, serif;
}
p {
  max-width: 49ch;
  font-size: 20px;
  line-height: 1.6;
  letter-spacing: 0.02em;
}`, hint: { en: 'First step: **`h1`**: no margin, letters `#b34a25`, letters `53px` big, weight `900`, line height `1.1`, typeface `Georgia, serif`', hi: 'Pehla kadam: **`h1`**: bina margin, akshar `#b34a25`, akshar `53px` bade, motai `900`, line height `1.1`, font `Georgia, serif`' } } },
  ],
};
