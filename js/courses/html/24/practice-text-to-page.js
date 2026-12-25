export default {
  id: 'practice-text-to-page',
  title: { en: 'Practice: from plain text to a page', hi: 'Practice: saade text se page' },
  blocks: [
    { en: `In real life somebody sends you a text, and you make a page of it. Nobody says which tags to use. You decide:

1. What is the topic? \`h1\`.
2. Which lines are titles? \`h2\`, \`h3\`.
3. Is it a list? With an order (\`ol\`) or without (\`ul\`)?
4. Pairs of name and value? \`dl\` or a table.
5. Dates, addresses, quotations, contacts have their own elements.

The task tells you in brackets what is expected, so that the checker can help.`, hi: `Asal zindagi mein koi text bhejta hai, tum page banate ho. Koi nahi batata kaunse tags. Tum tay karo:

1. Topic kya hai? \`h1\`.
2. Kaunsi lines title hain? \`h2\`, \`h3\`.
3. List hai? Order wali (\`ol\`) ya bina (\`ul\`)?
4. Naam aur value ki jodi? \`dl\` ya table.
5. Date, address, quote, contact ke apne elements hain.

Task bracket mein batata hai kya chahiye, taaki checker madad kare.` },
    { title: { en: 'Example: a note becomes HTML', hi: 'Example: note se HTML' }, code: `<h1>School trip</h1>
<p>We leave on <time datetime="2027-02-10T07:30">10 February at 7:30</time>.</p>
<h2>Please bring</h2>
<ul>
  <li>water</li>
  <li>a hat</li>
</ul>` },
    { how: { en: 'The note was: "School trip. We leave on 10 February at 7:30. Please bring: water, a hat." The topic is the `h1`, "Please bring" is a title, the things are a list without order.', hi: 'Note tha: "School trip. We leave on 10 February at 7:30. Please bring: water, a hat." Topic `h1` hai, "Please bring" title, cheezein bina order ki list.' } },
    { exercise: { task: { en: 'A shop sign (topic, paragraph, bullet list).', hi: 'Shop ka board (topic, paragraph, bullet list).' }, starter: `Kamala Stores
We are open again.
Rice
Oil
Soap`, test: 'return same("\\u003ch1>Kamala Stores\\u003c/h1>\\n\\u003cp>We are open again.\\u003c/p>\\n\\u003cul>\\n  \\u003cli>Rice\\u003c/li>\\n  \\u003cli>Oil\\u003c/li>\\n  \\u003cli>Soap\\u003c/li>\\n\\u003c/ul>");', solution: `<h1>Kamala Stores</h1>
<p>We are open again.</p>
<ul>
  <li>Rice</li>
  <li>Oil</li>
  <li>Soap</li>
</ul>` } },
    { exercise: { task: { en: 'Instructions (topic, numbered list).', hi: 'Nirdesh (topic, number wali list).' }, starter: `How to charge the lamp
Plug in the cable
Wait two hours
Take the cable out`, test: 'return same("\\u003ch1>How to charge the lamp\\u003c/h1>\\n\\u003col>\\n  \\u003cli>Plug in the cable\\u003c/li>\\n  \\u003cli>Wait two hours\\u003c/li>\\n  \\u003cli>Take the cable out\\u003c/li>\\n\\u003c/ol>");', solution: `<h1>How to charge the lamp</h1>
<ol>
  <li>Plug in the cable</li>
  <li>Wait two hours</li>
  <li>Take the cable out</li>
</ol>` } },
    { exercise: { task: { en: 'Facts of a car (topic, table with row headings and values: 3 rows, 2 cells).', hi: 'Car ke facts (topic, row headings aur values ki table: 3 rows, 2 cells).' }, starter: `Tara 200
Seats 5
Boot 340 l
Doors 4`, test: 'return same("\\u003ch1>Tara 200\\u003c/h1>\\n\\u003ctable>\\n  \\u003ctr>\\u003cth>Seats\\u003c/th>\\u003ctd>5\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003cth>Boot\\u003c/th>\\u003ctd>340 l\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003cth>Doors\\u003c/th>\\u003ctd>4\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<h1>Tara 200</h1>
<table>
  <tr><th>Seats</th><td>5</td></tr>
  <tr><th>Boot</th><td>340 l</td></tr>
  <tr><th>Doors</th><td>4</td></tr>
</table>` } },
    { exercise: { task: { en: 'Two questions with answers (topic `Questions`, then a `dl`).', hi: 'Do sawaal-jawab (topic `Questions`, phir `dl`).' }, starter: `Questions
Is there parking? Yes, behind the hall.
May I bring food? No, but there is a kitchen.`, test: 'return same("\\u003ch1>Questions\\u003c/h1>\\n\\u003cdl>\\n  \\u003cdt>Is there parking?\\u003c/dt>\\n  \\u003cdd>Yes, behind the hall.\\u003c/dd>\\n  \\u003cdt>May I bring food?\\u003c/dt>\\n  \\u003cdd>No, but there is a kitchen.\\u003c/dd>\\n\\u003c/dl>");', solution: `<h1>Questions</h1>
<dl>
  <dt>Is there parking?</dt>
  <dd>Yes, behind the hall.</dd>
  <dt>May I bring food?</dt>
  <dd>No, but there is a kitchen.</dd>
</dl>` } },
    { exercise: { task: { en: 'A lost cat (topic, picture `pics/cat.svg` with the text `Orange cat`, paragraph, phone link in a paragraph).', hi: 'Khoyi billi (topic, picture `pics/cat.svg` text `Orange cat`, paragraph, paragraph mein phone link).' }, starter: `Have you seen Mishti?
She is orange and very shy.
Call 98000 00000`, test: `return ck(["h1=Have you seen Mishti?","img[src=\\"pics/cat.svg\\"][alt=\\"Orange cat\\"]","p=She is orange and very shy.","p a[href]",["js:/^tel:(\\\\+91)?9800000000$/.test(doc.querySelector('p a').getAttribute('href'))","The link should start the call: tel:+919800000000","Link call kare: tel:+919800000000"]]);`, solution: `<h1>Have you seen Mishti?</h1>
<img src="pics/cat.svg" alt="Orange cat">
<p>She is orange and very shy.</p>
<p><a href="tel:+919800000000">Call 98000 00000</a></p>` } },
    { exercise: { task: { en: 'A cinema programme (topic, two films as `h2`, the times as a paragraph with `time` elements in 24-hour form, separated by a comma and a space).', hi: 'Cinema programme (topic, do films `h2`, samay paragraph mein 24-ghante wale `time`, comma aur space se alag).' }, starter: `Raj Cinema
The Blue Kite
3 pm, 6 pm
Monsoon Express
9 pm`, test: 'return same("\\u003ch1>Raj Cinema\\u003c/h1>\\n\\u003ch2>The Blue Kite\\u003c/h2>\\n\\u003cp>\\u003ctime datetime=\\"15:00\\">3 pm\\u003c/time>, \\u003ctime datetime=\\"18:00\\">6 pm\\u003c/time>\\u003c/p>\\n\\u003ch2>Monsoon Express\\u003c/h2>\\n\\u003cp>\\u003ctime datetime=\\"21:00\\">9 pm\\u003c/time>\\u003c/p>");', solution: `<h1>Raj Cinema</h1>
<h2>The Blue Kite</h2>
<p><time datetime="15:00">3 pm</time>, <time datetime="18:00">6 pm</time></p>
<h2>Monsoon Express</h2>
<p><time datetime="21:00">9 pm</time></p>` } },
    { exercise: { task: { en: 'A menu with prices (topic `Juice Bar`, table with the head `Juice`, `Price` and three rows; use `thead` and `tbody`).', hi: 'Daam wala menu (topic `Juice Bar`, table: head `Juice`, `Price`, teen rows; `thead` aur `tbody`).' }, starter: `Juice Bar
Orange 60
Pineapple 70
Watermelon 50`, test: 'return same("\\u003ch1>Juice Bar\\u003c/h1>\\n\\u003ctable>\\n  \\u003cthead>\\u003ctr>\\u003cth>Juice\\u003c/th>\\u003cth>Price\\u003c/th>\\u003c/tr>\\u003c/thead>\\n  \\u003ctbody>\\n    \\u003ctr>\\u003ctd>Orange\\u003c/td>\\u003ctd>60\\u003c/td>\\u003c/tr>\\n    \\u003ctr>\\u003ctd>Pineapple\\u003c/td>\\u003ctd>70\\u003c/td>\\u003c/tr>\\n    \\u003ctr>\\u003ctd>Watermelon\\u003c/td>\\u003ctd>50\\u003c/td>\\u003c/tr>\\n  \\u003c/tbody>\\n\\u003c/table>");', solution: `<h1>Juice Bar</h1>
<table>
  <thead><tr><th>Juice</th><th>Price</th></tr></thead>
  <tbody>
    <tr><td>Orange</td><td>60</td></tr>
    <tr><td>Pineapple</td><td>70</td></tr>
    <tr><td>Watermelon</td><td>50</td></tr>
  </tbody>
</table>` } },
    { exercise: { task: { en: 'A book review (an `article`: title `h2`, paragraph with the author after `by `, a block quotation with a paragraph, a paragraph with the stars).', hi: 'Kitaab review (`article`: title `h2`, `by ` ke baad author wala paragraph, block quote mein paragraph, stars wala paragraph).' }, starter: `The River House
by Leela Nair
A quiet book that stays with you.
★★★★☆`, test: 'return same("\\u003carticle>\\n  \\u003ch2>The River House\\u003c/h2>\\n  \\u003cp>by Leela Nair\\u003c/p>\\n  \\u003cblockquote>\\u003cp>A quiet book that stays with you.\\u003c/p>\\u003c/blockquote>\\n  \\u003cp>★★★★☆\\u003c/p>\\n\\u003c/article>");', solution: `<article>
  <h2>The River House</h2>
  <p>by Leela Nair</p>
  <blockquote><p>A quiet book that stays with you.</p></blockquote>
  <p>★★★★☆</p>
</article>` } },
    { exercise: { task: { en: 'A family tree as nested bullet lists: `Dada` has `Papa` and `Bua`, `Papa` has `Me`.', hi: 'Parivaar nested bullet lists mein: `Dada` ke `Papa` aur `Bua`, `Papa` ka `Me`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\n  \\u003cli>Dada\\n    \\u003cul>\\n      \\u003cli>Papa\\n        \\u003cul>\\u003cli>Me\\u003c/li>\\u003c/ul>\\n      \\u003c/li>\\n      \\u003cli>Bua\\u003c/li>\\n    \\u003c/ul>\\n  \\u003c/li>\\n\\u003c/ul>");', solution: `<ul>
  <li>Dada
    <ul>
      <li>Papa
        <ul><li>Me</li></ul>
      </li>
      <li>Bua</li>
    </ul>
  </li>
</ul>` } },
    { exercise: { task: { en: 'A flight ticket as a table: caption `Boarding pass`; row 1 headings `From`, `To`, `Seat`; row 2 `DEL`, `BLR`, `14C`; row 3 `Gate 7 closes at 11:20` over all columns.', hi: 'Flight ticket table: caption `Boarding pass`; row 1 headings `From`, `To`, `Seat`; row 2 `DEL`, `BLR`, `14C`; row 3 `Gate 7 closes at 11:20` saare columns par.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ccaption>Boarding pass\\u003c/caption>\\n  \\u003ctr>\\u003cth>From\\u003c/th>\\u003cth>To\\u003c/th>\\u003cth>Seat\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>DEL\\u003c/td>\\u003ctd>BLR\\u003c/td>\\u003ctd>14C\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd colspan=\\"3\\">Gate 7 closes at 11:20\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <caption>Boarding pass</caption>
  <tr><th>From</th><th>To</th><th>Seat</th></tr>
  <tr><td>DEL</td><td>BLR</td><td>14C</td></tr>
  <tr><td colspan="3">Gate 7 closes at 11:20</td></tr>
</table>` } },
    { exercise: { task: { en: 'A contact card: `address` with the name as `strong`, a new line, the mail as a link, a new line, the web address `example.com` as a link to `https://example.com`.', hi: 'Contact card: `address` mein naam `strong`, nayi line, mail link, nayi line, `example.com` ka link `https://example.com`.' }, starter: `Joseph Kurian
joseph@example.com
example.com`, test: 'return same("\\u003caddress>\\n  \\u003cstrong>Joseph Kurian\\u003c/strong>\\u003cbr>\\n  \\u003ca href=\\"mailto:joseph@example.com\\">joseph@example.com\\u003c/a>\\u003cbr>\\n  \\u003ca href=\\"https://example.com\\">example.com\\u003c/a>\\n\\u003c/address>");', solution: `<address>
  <strong>Joseph Kurian</strong><br>
  <a href="mailto:joseph@example.com">joseph@example.com</a><br>
  <a href="https://example.com">example.com</a>
</address>` } },
    { exercise: { task: { en: 'A news page: `header` with the `h1` `Village News`; `main` with one `article` (`h2` `New well`, paragraph `The water is clean.`); `aside` with the paragraph `Next meeting: Sunday`; `footer` with `Printed by hand`.', hi: 'News page: `header` mein `h1` `Village News`; `main` mein ek `article` (`h2` `New well`, paragraph `The water is clean.`); `aside` mein paragraph `Next meeting: Sunday`; `footer` mein `Printed by hand`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cheader>\\u003ch1>Village News\\u003c/h1>\\u003c/header>\\n\\u003cmain>\\n  \\u003carticle>\\n    \\u003ch2>New well\\u003c/h2>\\n    \\u003cp>The water is clean.\\u003c/p>\\n  \\u003c/article>\\n\\u003c/main>\\n\\u003caside>\\u003cp>Next meeting: Sunday\\u003c/p>\\u003c/aside>\\n\\u003cfooter>Printed by hand\\u003c/footer>");', solution: `<header><h1>Village News</h1></header>
<main>
  <article>
    <h2>New well</h2>
    <p>The water is clean.</p>
  </article>
</main>
<aside><p>Next meeting: Sunday</p></aside>
<footer>Printed by hand</footer>` } },
  ],
};
