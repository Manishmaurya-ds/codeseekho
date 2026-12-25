export default {
  id: 'practice-text',
  title: { en: 'Practice: text', hi: 'Practice: text' },
  blocks: [
    { en: `Short tasks, one after the other, from easy to tricky. Read the task twice, write the code, press **Check**. If the checker complains, it tells you the exact place.

**How to solve a task: an example.** "Write the paragraph \`Water boils at 100 °C.\` with \`100 °C\` as important text."

1. What is the outer element? A paragraph: \`<p> … </p>\`.
2. What is special inside? \`100 °C\` is important: \`<strong>100 °C</strong>\`.
3. Put it together from the outside to the inside, and close the inner element first.`, hi: `Chhote tasks, ek ke baad ek, aasaan se mushkil. Task do baar padho, code likho, **Check** dabao. Checker shikayat kare toh exact jagah batata hai.

**Task kaise solve karein: example.** "Paragraph \`Water boils at 100 °C.\` likho, \`100 °C\` zaroori text."

1. Bahar ka element? Paragraph: \`<p> … </p>\`.
2. Andar khaas kya? \`100 °C\` zaroori: \`<strong>100 °C</strong>\`.
3. Bahar se andar jodo, aur andar wala pehle band karo.` },
    { title: { en: 'The solved task', hi: 'Solve kiya task' }, code: '<p>Water boils at <strong>100 °C</strong>.</p>' },
    { how: { en: 'The full stop stands outside `strong`, because it belongs to the sentence.', hi: 'Full stop `strong` ke bahar hai, kyunki woh vaakya ka hai.' } },
    { h: { en: 'Level 1', hi: 'Level 1' } },
    { exercise: { task: { en: 'Write the main heading `Chandigarh`.', hi: 'Main heading `Chandigarh` likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1>Chandigarh\\u003c/h1>");', solution: '<h1>Chandigarh</h1>' } },
    { exercise: { task: { en: 'Write a heading of level 4: `Notes`.', hi: 'Level 4 ki heading `Notes` likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch4>Notes\\u003c/h4>");', solution: '<h4>Notes</h4>' } },
    { exercise: { task: { en: 'Write two paragraphs: `Doors open at six.` and `The play begins at seven.`', hi: 'Do paragraph: `Doors open at six.` aur `The play begins at seven.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Doors open at six.\\u003c/p>\\n\\u003cp>The play begins at seven.\\u003c/p>");', solution: `<p>Doors open at six.</p>
<p>The play begins at seven.</p>` } },
    { exercise: { task: { en: 'Write one paragraph with two lines: `Row 5` and `Seat 12`.', hi: 'Do lines ka ek paragraph: `Row 5` aur `Seat 12`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Row 5\\u003cbr>Seat 12\\u003c/p>");', solution: '<p>Row 5<br>Seat 12</p>' } },
    { exercise: { task: { en: 'Write the paragraph `Keep left` where the whole text is important.', hi: 'Paragraph `Keep left` likho, poora text zaroori.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cstrong>Keep left\\u003c/strong>\\u003c/p>");', solution: '<p><strong>Keep left</strong></p>' } },
    { exercise: { task: { en: 'Write the paragraph `That was my idea.` with `my` stressed.', hi: 'Paragraph `That was my idea.` likho, `my` par zor.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>That was \\u003cem>my\\u003c/em> idea.\\u003c/p>");', solution: '<p>That was <em>my</em> idea.</p>' } },
    { exercise: { task: { en: 'Write a level 2 heading `Part 2`, a dividing line and a paragraph `The next morning …`', hi: 'Level 2 heading `Part 2`, baantne wali line aur paragraph `The next morning …`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch2>Part 2\\u003c/h2>\\n\\u003chr>\\n\\u003cp>The next morning …\\u003c/p>");', solution: `<h2>Part 2</h2>
<hr>
<p>The next morning …</p>` } },
    { exercise: { task: { en: 'Write the paragraph `Chlorine is Cl2` with a low 2.', hi: 'Paragraph `Chlorine is Cl2` likho, 2 neeche.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Chlorine is Cl\\u003csub>2\\u003c/sub>\\u003c/p>");', solution: '<p>Chlorine is Cl<sub>2</sub></p>' } },
    { exercise: { task: { en: 'Write the paragraph `10 cm2` with a high 2.', hi: 'Paragraph `10 cm2` likho, 2 upar.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>10 cm\\u003csup>2\\u003c/sup>\\u003c/p>");', solution: '<p>10 cm<sup>2</sup></p>' } },
    { exercise: { task: { en: 'Highlight the whole paragraph text `New address!`', hi: 'Poore paragraph text `New address!` ko highlight karo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cmark>New address!\\u003c/mark>\\u003c/p>");', solution: '<p><mark>New address!</mark></p>' } },
    { h: { en: 'Level 2', hi: 'Level 2' } },
    { exercise: { task: { en: 'Write `h1` `Bus routes`, `h2` `Route 7`, paragraph `Market, College, Airport`, `h2` `Route 9`, paragraph `Lake, Zoo`.', hi: '`h1` `Bus routes`, `h2` `Route 7`, paragraph `Market, College, Airport`, `h2` `Route 9`, paragraph `Lake, Zoo` likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1>Bus routes\\u003c/h1>\\n\\u003ch2>Route 7\\u003c/h2>\\n\\u003cp>Market, College, Airport\\u003c/p>\\n\\u003ch2>Route 9\\u003c/h2>\\n\\u003cp>Lake, Zoo\\u003c/p>");', solution: `<h1>Bus routes</h1>
<h2>Route 7</h2>
<p>Market, College, Airport</p>
<h2>Route 9</h2>
<p>Lake, Zoo</p>` } },
    { exercise: { task: { en: 'Write the paragraph `Nani says eat slowly and smiles.` with `eat slowly` as a short quotation.', hi: 'Paragraph `Nani says eat slowly and smiles.` likho, `eat slowly` chhota quote.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Nani says \\u003cq>eat slowly\\u003c/q> and smiles.\\u003c/p>");', solution: '<p>Nani says <q>eat slowly</q> and smiles.</p>' } },
    { exercise: { task: { en: 'Write the paragraph `The ATM is broken.` and explain `ATM` as `Automated Teller Machine`.', hi: 'Paragraph `The ATM is broken.` likho, `ATM` ka poora naam `Automated Teller Machine`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>The \\u003cabbr title=\\"Automated Teller Machine\\">ATM\\u003c/abbr> is broken.\\u003c/p>");', solution: '<p>The <abbr title="Automated Teller Machine">ATM</abbr> is broken.</p>' } },
    { exercise: { task: { en: 'The old time `9:00` is deleted, the new time `10:30` inserted: paragraph `Start: 9:00 10:30`.', hi: 'Purana time `9:00` hataya, naya `10:30` joda: paragraph `Start: 9:00 10:30`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Start: \\u003cdel>9:00\\u003c/del> \\u003cins>10:30\\u003c/ins>\\u003c/p>");', solution: '<p>Start: <del>9:00</del> <ins>10:30</ins></p>' } },
    { exercise: { task: { en: 'Write the paragraph `Press Esc to close.` with the key marked.', hi: 'Paragraph `Press Esc to close.` likho, key marked.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Press \\u003ckbd>Esc\\u003c/kbd> to close.\\u003c/p>");', solution: '<p>Press <kbd>Esc</kbd> to close.</p>' } },
    { exercise: { task: { en: 'Write the paragraph `The tag <b> makes text bold.` so that the tag is visible, inside `code`.', hi: 'Paragraph `The tag <b> makes text bold.` likho, tag dikhe, `code` ke andar.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>The tag \\u003ccode>&lt;b&gt;\\u003c/code> makes text bold.\\u003c/p>");', solution: '<p>The tag <code>&lt;b&gt;</code> makes text bold.</p>' } },
    { exercise: { task: { en: 'Write a `pre` with a staircase: `#`, `##`, `###`, `####` in four lines.', hi: '`pre` mein seedhi: `#`, `##`, `###`, `####` chaar lines mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cpre>\\n#\\n##\\n###\\n####\\n\\u003c/pre>");', solution: `<pre>
#
##
###
####
</pre>` } },
    { exercise: { task: { en: 'Write the paragraph `Independence Day: 15 August` with `15 August` as a `time` in 2027.', hi: 'Paragraph `Independence Day: 15 August`, `15 August` ko 2027 ke `time` mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Independence Day: \\u003ctime datetime=\\"2027-08-15\\">15 August\\u003c/time>\\u003c/p>");', solution: '<p>Independence Day: <time datetime="2027-08-15">15 August</time></p>' } },
    { exercise: { task: { en: 'Write the paragraph `Dal & Rice, ₹80` with the entity for `&`.', hi: 'Paragraph `Dal & Rice, ₹80` likho, `&` ke liye entity.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Dal &amp; Rice, ₹80\\u003c/p>") && ck([["src:/&amp;/","Use the entity &amp;","Entity &amp; use karo"]]);', solution: '<p>Dal &amp; Rice, ₹80</p>' } },
    { exercise: { task: { en: 'Write a block quotation with the paragraph `Read a little every day.` and below it, outside, the paragraph `From Letters to a Student`, where `Letters to a Student` is the name of a work.', hi: 'Block quote mein paragraph `Read a little every day.`, neeche bahar paragraph `From Letters to a Student`, jisme `Letters to a Student` kaam ka naam.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cblockquote>\\u003cp>Read a little every day.\\u003c/p>\\u003c/blockquote>\\n\\u003cp>From \\u003ccite>Letters to a Student\\u003c/cite>\\u003c/p>");', solution: `<blockquote><p>Read a little every day.</p></blockquote>
<p>From <cite>Letters to a Student</cite></p>` } },
    { h: { en: 'Level 3', hi: 'Level 3' } },
    { exercise: { task: { en: 'Write Pythagoras in one paragraph: `a2 + b2 = c2`, all three 2s high, the letters as variables.', hi: 'Pythagoras ek paragraph mein: `a2 + b2 = c2`, teeno 2 upar, akshar variables.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cvar>a\\u003c/var>\\u003csup>2\\u003c/sup> + \\u003cvar>b\\u003c/var>\\u003csup>2\\u003c/sup> = \\u003cvar>c\\u003c/var>\\u003csup>2\\u003c/sup>\\u003c/p>");', solution: '<p><var>a</var><sup>2</sup> + <var>b</var><sup>2</sup> = <var>c</var><sup>2</sup></p>' } },
    { exercise: { task: { en: 'Write the chemical reaction in a paragraph: `2 H2 + O2 → 2 H2O` with low numbers after the letters.', hi: 'Chemical reaction paragraph mein: `2 H2 + O2 → 2 H2O`, akshar ke baad ke number neeche.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>2 H\\u003csub>2\\u003c/sub> + O\\u003csub>2\\u003c/sub> → 2 H\\u003csub>2\\u003c/sub>O\\u003c/p>");', solution: '<p>2 H<sub>2</sub> + O<sub>2</sub> → 2 H<sub>2</sub>O</p>' } },
    { exercise: { task: { en: 'An address with the right element, three lines: `Dr. Anita Paul`, `Clinic Road 3`, and a phone link `0361 222 333` to `tel:+91361222333`.', hi: 'Sahi element mein address, teen lines: `Dr. Anita Paul`, `Clinic Road 3`, aur phone link `0361 222 333` jo `tel:+91361222333` par.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003caddress>Dr. Anita Paul\\u003cbr>Clinic Road 3\\u003cbr>\\u003ca href=\\"tel:+91361222333\\">0361 222 333\\u003c/a>\\u003c/address>");', solution: '<address>Dr. Anita Paul<br>Clinic Road 3<br><a href="tel:+91361222333">0361 222 333</a></address>' } },
    { exercise: { task: { en: 'One sentence in two languages: paragraph `Good night is शुभ रात्रि in Hindi.` with the Hindi words in a `span` marked as Hindi.', hi: 'Do bhashaon ka vaakya: paragraph `Good night is शुभ रात्रि in Hindi.`, Hindi shabd Hindi mark wale `span` mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Good night is \\u003cspan lang=\\"hi\\">शुभ रात्रि\\u003c/span> in Hindi.\\u003c/p>");', solution: '<p>Good night is <span lang="hi">शुभ रात्रि</span> in Hindi.</p>' } },
    { exercise: { task: { en: 'Show this code on a page with all spaces: first line `def hi():`, second line `    print("Hi")` (four spaces).', hi: 'Ye code spaces ke saath dikhao: pehli line `def hi():`, doosri `    print("Hi")` (chaar space).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cpre>\\u003ccode>def hi():\\n    print(\\"Hi\\")\\u003c/code>\\u003c/pre>");', solution: `<pre><code>def hi():
    print("Hi")</code></pre>` } },
    { exercise: { task: { en: 'A sentence with four different elements: `Note: H2O freezes at 0 °C, not at 10 °C.` `Note:` is important, the 2 is low, `not` is stressed, `10 °C` is no longer true (`s`).', hi: 'Chaar elements wala vaakya: `Note: H2O freezes at 0 °C, not at 10 °C.` `Note:` zaroori, 2 neeche, `not` par zor, `10 °C` ab sach nahi (`s`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cstrong>Note:\\u003c/strong> H\\u003csub>2\\u003c/sub>O freezes at 0 °C, \\u003cem>not\\u003c/em> at \\u003cs>10 °C\\u003c/s>.\\u003c/p>");', solution: '<p><strong>Note:</strong> H<sub>2</sub>O freezes at 0 °C, <em>not</em> at <s>10 °C</s>.</p>' } },
    { exercise: { task: { en: 'Write a poem of four lines in one paragraph: `Rain`, `on the tin roof`, `a hundred small feet`, `dancing`. The last word is stressed.', hi: 'Chaar lines ki kavita ek paragraph mein: `Rain`, `on the tin roof`, `a hundred small feet`, `dancing`. Aakhri shabd par zor.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Rain\\u003cbr>on the tin roof\\u003cbr>a hundred small feet\\u003cbr>\\u003cem>dancing\\u003c/em>\\u003c/p>");', solution: '<p>Rain<br>on the tin roof<br>a hundred small feet<br><em>dancing</em></p>' } },
    { exercise: { task: { en: 'Write a recipe step: paragraph `Bake at 180 °C for 25 minutes.` where `180 °C` is important and `25 minutes` is a `time` with the duration for machines.', hi: 'Recipe step: paragraph `Bake at 180 °C for 25 minutes.`, `180 °C` zaroori aur `25 minutes` machine wali duration ke saath `time`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Bake at \\u003cstrong>180 °C\\u003c/strong> for \\u003ctime datetime=\\"PT25M\\">25 minutes\\u003c/time>.\\u003c/p>");', solution: '<p>Bake at <strong>180 °C</strong> for <time datetime="PT25M">25 minutes</time>.</p>' } },
    { exercise: { task: { en: 'Write a glossary entry in a paragraph: `A monsoon is a wind that changes with the season.` `monsoon` is the word being explained, `changes` is stressed.', hi: 'Shabd-arth paragraph: `A monsoon is a wind that changes with the season.` `monsoon` samjhaya shabd, `changes` par zor.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>A \\u003cdfn>monsoon\\u003c/dfn> is a wind that \\u003cem>changes\\u003c/em> with the season.\\u003c/p>");', solution: '<p>A <dfn>monsoon</dfn> is a wind that <em>changes</em> with the season.</p>' } },
    { exercise: { task: { en: 'Help text: `h2` `Lost your password?`, then the paragraph `Type your mail, press Enter and open the link we send.` with `Enter` as a key and `open the link` in bold without extra importance.', hi: 'Help text: `h2` `Lost your password?`, phir paragraph `Type your mail, press Enter and open the link we send.`, `Enter` key aur `open the link` bina extra zaroorat ke bold.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch2>Lost your password?\\u003c/h2>\\n\\u003cp>Type your mail, press \\u003ckbd>Enter\\u003c/kbd> and \\u003cb>open the link\\u003c/b> we send.\\u003c/p>");', solution: `<h2>Lost your password?</h2>
<p>Type your mail, press <kbd>Enter</kbd> and <b>open the link</b> we send.</p>` } },
  ],
};
