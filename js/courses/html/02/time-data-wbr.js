export default {
  id: 'time-data-wbr',
  title: { en: 'Dates, values and long words', hi: 'Tareekh, values aur lambe shabd' },
  blocks: [
    { en: `People write dates in many ways. With \`<time>\` you show the date as you like and give machines the exact form in \`datetime\`:

- a date: \`2026-08-15\`
- a time: \`18:30\`
- both: \`2026-08-15T18:30\`
- a duration: \`PT45M\` (45 minutes), \`PT2H\` (2 hours), \`P3D\` (3 days)

\`<data value="…">\` does the same for other values, such as the number of an article.`, hi: `Log tareekh alag-alag tareeke se likhte hain. \`<time>\` mein tareekh jaise chaaho dikhao, aur \`datetime\` mein machine ke liye exact roop do:

- tareekh: \`2026-08-15\`
- samay: \`18:30\`
- dono: \`2026-08-15T18:30\`
- kitni der: \`PT45M\` (45 minute), \`PT2H\` (2 ghante), \`P3D\` (3 din)

\`<data value="…">\` baaki values ke liye wahi karta hai, jaise article number.` },
    { title: { en: 'Dates that machines understand', hi: 'Tareekh jo machine samjhe' }, code: `<p>The fair starts on <time datetime="2026-11-08">8 November</time>.</p>
<p>Doors open at <time datetime="18:30">half past six</time>.</p>
<p>The film lasts <time datetime="PT2H15M">two hours and a quarter</time>.</p>
<p><data value="A-117">Blue kurta</data></p>` },
    { how: { en: 'The page looks normal. Search engines and calendars read the exact values: year first, then month, then day.', hi: 'Page normal dikhta hai. Search engine aur calendar exact values padhte hain: pehle saal, phir mahina, phir din.' } },
    { en: 'Very long words can run out of the screen on a phone. `<wbr>` says: you may break here if you need to. `&shy;` does the same and adds a hyphen at the break.', hi: 'Bahut lambe shabd phone par screen se bahar jaate hain. `<wbr>` kehta hai: zaroorat ho toh yahan tod sakte ho. `&shy;` bhi wahi karta hai aur todne par hyphen lagata hai.' },
    { title: { en: 'Places where a word may break', hi: 'Shabd kahan toot sakta hai' }, code: `<p style="width: 160px; border: 1px solid gray">
  https://example.com/<wbr>photos/<wbr>summer/<wbr>2026/<wbr>beach
</p>
<p style="width: 160px; border: 1px solid gray">
  Super&shy;cali&shy;fragi&shy;listic
</p>` },
    { how: { en: `1. The address breaks after a slash, never in the middle of \`photos\`.
2. In the second box the browser adds a hyphen only where it really breaks.`, hi: `1. Address slash ke baad tootta hai, \`photos\` ke beech mein nahi.
2. Doosre box mein browser hyphen wahin lagata hai jahan sach mein tootta hai.` } },
    { quiz: [{ q: { en: '? How do you write 5 March 2026 in `datetime`?', hi: '`datetime` mein 5 March 2026 kaise likhte hain?' }, options: ['`05-03-2026`', '`5/3/2026`', '`2026-03-05`', '`March 5, 2026`'], answer: 2, why: { en: 'Year, month, day, with two digits for month and day.', hi: 'Saal, mahina, din; mahina aur din do digit mein.' } }, { q: { en: '? What does `<wbr>` do on a wide screen?', hi: 'Chaudi screen par `<wbr>` kya karta hai?' }, options: [{ en: 'Nothing', hi: 'Kuch nahi' }, { en: 'It breaks the line', hi: 'Line todta hai' }, { en: 'It adds a hyphen', hi: 'Hyphen lagata hai' }, { en: 'It adds a space', hi: 'Space lagata hai' }], answer: 0, why: { en: 'It only allows a break.', hi: 'Ye sirf todne ki ijazat deta hai.' } }] },
    { exercise: { task: { en: 'Write the paragraph `Republic Day is on 26 January.` with `26 January` as a `time` for the year 2027.', hi: 'Paragraph `Republic Day is on 26 January.` likho, `26 January` `time` mein, saal 2027.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Republic Day is on \\u003ctime datetime=\\"2027-01-26\\">26 January\\u003c/time>.\\u003c/p>");', solution: '<p>Republic Day is on <time datetime="2027-01-26">26 January</time>.</p>' } },
    { exercise: { task: { en: 'Write the paragraph `Lunch is at 1 pm.` with `1 pm` as a `time` in 24-hour form.', hi: 'Paragraph `Lunch is at 1 pm.` likho, `1 pm` 24-ghante wale roop ke saath `time` mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Lunch is at \\u003ctime datetime=\\"13:00\\">1 pm\\u003c/time>.\\u003c/p>");', solution: '<p>Lunch is at <time datetime="13:00">1 pm</time>.</p>' } },
    { exercise: { task: { en: 'Write the paragraph `Bake for 40 minutes.` with `40 minutes` as a duration.', hi: 'Paragraph `Bake for 40 minutes.` likho, `40 minutes` ko kitni der (duration) batao.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Bake for \\u003ctime datetime=\\"PT40M\\">40 minutes\\u003c/time>.\\u003c/p>");', solution: '<p>Bake for <time datetime="PT40M">40 minutes</time>.</p>' } },
    { exercise: { task: { en: 'Repair the date for machines. It is 9 December 2026.', hi: 'Machine wali tareekh theek karo. Ye 9 December 2026 hai.' }, starter: '<p>Exam: <time datetime="9-12-26">9 December</time></p>', test: 'return same("\\u003cp>Exam: \\u003ctime datetime=\\"2026-12-09\\">9 December\\u003c/time>\\u003c/p>");', solution: '<p>Exam: <time datetime="2026-12-09">9 December</time></p>' } },
    { exercise: { task: { en: 'Write the paragraph `Meeting: 3 May, 10:15` with everything after the colon and space in one `time` (2026, date and time together).', hi: 'Paragraph `Meeting: 3 May, 10:15` likho, colon aur space ke baad sab ek `time` mein (2026, tareekh aur samay saath).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Meeting: \\u003ctime datetime=\\"2026-05-03T10:15\\">3 May, 10:15\\u003c/time>\\u003c/p>");', solution: '<p>Meeting: <time datetime="2026-05-03T10:15">3 May, 10:15</time></p>' } },
    { exercise: { task: { en: 'Write the paragraph `Red shoes` where the text stands in a `data` element with the value `R-55`.', hi: 'Paragraph `Red shoes` likho jisme text `R-55` value wale `data` element mein ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cdata value=\\"R-55\\">Red shoes\\u003c/data>\\u003c/p>");', solution: '<p><data value="R-55">Red shoes</data></p>' } },
    { exercise: { task: { en: 'The mail address is too long for phones. Allow a break right after `@`.', hi: 'Mail address phone ke liye lamba hai. `@` ke turant baad todne ki ijazat do.' }, starter: '<p>customer.service.north@very-long-company-name.example</p>', test: 'return same("\\u003cp>customer.service.north@\\u003cwbr>very-long-company-name.example\\u003c/p>");', solution: '<p>customer.service.north@<wbr>very-long-company-name.example</p>' } },
    { exercise: { task: { en: 'Write an event: `h2` `Kite festival`, a paragraph `Date: 14 January` and a paragraph `Entry from 9 am` with both times marked (2027).', hi: 'Event likho: `h2` `Kite festival`, paragraph `Date: 14 January` aur paragraph `Entry from 9 am`, dono times marked (2027).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch2>Kite festival\\u003c/h2>\\n\\u003cp>Date: \\u003ctime datetime=\\"2027-01-14\\">14 January\\u003c/time>\\u003c/p>\\n\\u003cp>Entry from \\u003ctime datetime=\\"09:00\\">9 am\\u003c/time>\\u003c/p>");', solution: `<h2>Kite festival</h2>
<p>Date: <time datetime="2027-01-14">14 January</time></p>
<p>Entry from <time datetime="09:00">9 am</time></p>` } },
    { exercise: { task: { en: 'A holiday lasts 5 days. Write the paragraph `The trip takes 5 days.` with the duration for machines.', hi: 'Chhutti 5 din ki hai. Paragraph `The trip takes 5 days.` machine wali duration ke saath likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>The trip takes \\u003ctime datetime=\\"P5D\\">5 days\\u003c/time>.\\u003c/p>");', solution: '<p>The trip takes <time datetime="P5D">5 days</time>.</p>' } },
  ],
};
