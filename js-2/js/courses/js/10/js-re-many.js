export default {
  id: 'js-re-many',
  title: { en: 'How many? Quantifiers, greedy and lazy', hi: 'Kitne? Quantifiers, laalchi aur aalsi' },
  blocks: [
    { en: `| Sign | How often the thing before it |
|---|---|
| \`?\` | 0 or 1 |
| \`*\` | 0 or more |
| \`+\` | 1 or more |
| \`{3}\` | exactly 3 |
| \`{2,4}\` | 2 to 4 |
| \`{2,}\` | at least 2 |

They are **greedy**: they take as much as possible. In \`'<b>a</b> <b>c</b>'\` the pattern \`/<b>.*<\\/b>/\` takes everything up to the last \`</b>\`. With a \`?\` behind them they become **lazy** and take as little as possible: \`/<b>.*?<\\/b>/\`.`, hi: `| Sign | Usse pehle wali cheez kitni baar |
|---|---|
| \`?\` | 0 ya 1 |
| \`*\` | 0 ya zyada |
| \`+\` | 1 ya zyada |
| \`{3}\` | theek 3 |
| \`{2,4}\` | 2 se 4 |
| \`{2,}\` | kam se kam 2 |

Ye **laalchi** hain: jitna ho sake utna lete hain. \`'<b>a</b> <b>c</b>'\` mein \`/<b>.*<\\/b>/\` aakhri \`</b>\` tak sab le leta hai. Peeche \`?\` lagao toh **aalsi**: kam se kam: \`/<b>.*?<\\/b>/\`.` },
    { title: { en: 'Greedy and lazy', hi: 'Laalchi aur aalsi' }, code: `const html = '<b>one</b> and <b>two</b>';
console.log(html.match(/<b>.*<\\/b>/)[0]);
console.log(html.match(/<b>.*?<\\/b>/)[0]);
console.log(html.match(/<b>.*?<\\/b>/g));
console.log('color colour'.match(/colou?r/g));
console.log('goal gooooal'.match(/go+al/g));
console.log('7 42 2026 99999'.match(/\\b\\d{2,4}\\b/g));` },
    { exercise: { task: { en: `Write the function \`findPins\`. All groups of exactly 6 digits (\`\\b\` marks the edge of a word).

- \`findPins('pin 411001 or 400001, tel 9876543210')\` → \`["411001", "400001"]\`
- \`findPins('none')\` → \`[]\``, hi: `Function \`findPins\` likho. Theek 6 digits ke saare groups (\`\\b\` word ka kinara).

- \`findPins('pin 411001 or 400001, tel 9876543210')\` → \`["411001", "400001"]\`
- \`findPins('none')\` → \`[]\`` }, starter: `function findPins(text) {
  
}`, solution: `function findPins(text) {
  return text.match(/\\b\\d{6}\\b/g) ?? [];
}`, test: `return jsx({"f":"findPins","args":["'pin 411001 or 400001, tel 9876543210'","'none'"]},["[\\"411001\\", \\"400001\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`findTags\`. All words that begin with \`#\`: \`'#js and #web_dev'\`.

- \`findTags('#js and #web_dev')\` → \`["#js", "#web_dev"]\`
- \`findTags('no tags')\` → \`[]\``, hi: `Function \`findTags\` likho. \`#\` se shuru hone wale saare words: \`'#js and #web_dev'\`.

- \`findTags('#js and #web_dev')\` → \`["#js", "#web_dev"]\`
- \`findTags('no tags')\` → \`[]\`` }, starter: `function findTags(text) {
  
}`, solution: `function findTags(text) {
  return text.match(/#\\w+/g) ?? [];
}`, test: `return jsx({"f":"findTags","args":["'#js and #web_dev'","'no tags'","'a # b'"]},["[\\"#js\\", \\"#web_dev\\"]","[]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`quotedParts\`. Everything between double quotes, with the quotes, each pair on its own (lazy).

- \`quotedParts('say "hi" and "bye"')\` → \`["\\"hi\\"", "\\"bye\\""]\`
- \`quotedParts('x')\` → \`[]\``, hi: `Function \`quotedParts\` likho. Double quotes ke beech ka sab, quotes ke saath, har jodi alag (aalsi).

- \`quotedParts('say "hi" and "bye"')\` → \`["\\"hi\\"", "\\"bye\\""]\`
- \`quotedParts('x')\` → \`[]\`` }, starter: `function quotedParts(text) {
  
}`, solution: `function quotedParts(text) {
  return text.match(/".*?"/g) ?? [];
}`, test: `return jsx({"f":"quotedParts","args":["'say \\"hi\\" and \\"bye\\"'","'x'"]},["[\\"\\\\\\"hi\\\\\\"\\", \\"\\\\\\"bye\\\\\\"\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`maskNumbers\`. Each group of 4 or more digits becomes \`****\`.

- \`maskNumbers('card 12345678 pin 123')\` → \`"card **** pin 123"\`
- \`maskNumbers('1234')\` → \`"****"\``, hi: `Function \`maskNumbers\` likho. 4 ya zyada digits ka har group \`****\` bane.

- \`maskNumbers('card 12345678 pin 123')\` → \`"card **** pin 123"\`
- \`maskNumbers('1234')\` → \`"****"\`` }, starter: `function maskNumbers(text) {
  
}`, solution: `function maskNumbers(text) {
  return text.replace(/\\d{4,}/g, '****');
}`, test: `return jsx({"f":"maskNumbers","args":["'card 12345678 pin 123'","'1234'"]},["\\"card **** pin 123\\"","\\"****\\""]);` } },
    { exercise: { task: { en: `Write the function \`stripTags\`. Removes all HTML tags from a text.

- \`stripTags('<p>Hi <b>you</b></p>')\` → \`"Hi you"\`
- \`stripTags('plain')\` → \`"plain"\``, hi: `Function \`stripTags\` likho. Text se saare HTML tags hataye.

- \`stripTags('<p>Hi <b>you</b></p>')\` → \`"Hi you"\`
- \`stripTags('plain')\` → \`"plain"\`` }, starter: `function stripTags(html) {
  
}`, solution: `function stripTags(html) {
  return html.replace(/<[^>]+>/g, '');
}`, test: `return jsx({"f":"stripTags","args":["'<p>Hi <b>you</b></p>'","'plain'"]},["\\"Hi you\\"","\\"plain\\""]);` } },
    { exercise: { task: { en: `Write the function \`countWordsRe\`. The number of words (groups of \`\\w\`).

- \`countWordsRe('one, two; three!')\` → \`3\`
- \`countWordsRe('')\` → \`0\``, hi: `Function \`countWordsRe\` likho. Words ki ginti (\`\\w\` ke groups).

- \`countWordsRe('one, two; three!')\` → \`3\`
- \`countWordsRe('')\` → \`0\`` }, starter: `function countWordsRe(text) {
  
}`, solution: `function countWordsRe(text) {
  return (text.match(/\\w+/g) ?? []).length;
}`, test: `return jsx({"f":"countWordsRe","args":["'one, two; three!'","''","'a'"]},["3","0","1"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`linkTexts\`: finds every text in square brackets, each on its own.

- \`linkTexts('[a] x [b]')\` → \`["[a]", "[b]"]\`
- \`linkTexts('none')\` → \`[]\``, hi: `**Galti dhoondho.** \`linkTexts\`: square brackets ka har text alag dhoondhe.

- \`linkTexts('[a] x [b]')\` → \`["[a]", "[b]"]\`
- \`linkTexts('none')\` → \`[]\`` }, starter: `function linkTexts(text) {
  return text.match(/\\[.*\\]/g) ?? [];
}`, solution: `function linkTexts(text) {
  return text.match(/\\[.*?\\]/g) ?? [];
}`, test: `return jsx({"f":"linkTexts","args":["'[a] x [b]'","'none'"]},["[\\"[a]\\", \\"[b]\\"]","[]"]);` } },
    { quiz: [{ q: { en: `Which pattern fits \`'1'\`, \`'12'\` and \`'123'\`, but not \`''\`?`, hi: `Kaunsa \`'1'\`, \`'12'\`, \`'123'\` mein fit, par \`''\` mein nahi?` }, options: ['`/^\\d*$/`', '`/^\\d+$/`', '`/^\\d$/`'], answer: 1, why: { en: '`+` needs at least one.', hi: '`+` ko kam se kam ek chahiye.' } }] },
  ],
};
